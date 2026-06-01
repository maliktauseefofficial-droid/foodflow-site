import { Router } from "express";
import { query } from "../db.js";
import { asyncHandler, ok } from "../http.js";

export const dashboardRouter = Router();

type ClientRow = {
  id: string;
  name: string;
  type: "restaurant" | "hotel" | "food-tourism";
  city: string;
  status: string;
  commission_rate: string;
};

type OrderRow = {
  status: string;
};

async function getOverview() {
  const [scans, orders, revenue, orgs] = await Promise.all([
    query<{ count: string }>("SELECT COALESCE(sum(scan_count),0)::text AS count FROM qr_codes"),
    query<{ count: string }>("SELECT count(*)::text AS count FROM orders"),
    query<{ total: string }>("SELECT COALESCE(sum(total),0)::text AS total FROM orders WHERE status <> 'cancelled'"),
    query<{ count: string }>("SELECT count(*)::text AS count FROM organizations"),
  ]);

  return {
    scans: Number(scans.rows[0]?.count ?? 0),
    orders: Number(orders.rows[0]?.count ?? 0),
    revenue: Number(revenue.rows[0]?.total ?? 0),
    clients: Number(orgs.rows[0]?.count ?? 0),
  };
}

async function recentOrders() {
  const result = await query(`
    SELECT o.id, o.order_number, o.order_type, o.status, o.total, o.created_at, q.label AS source
    FROM orders o
    JOIN qr_codes q ON q.id = o.qr_code_id
    ORDER BY o.created_at DESC
    LIMIT 12
  `);
  return result.rows;
}

async function topDishes() {
  const result = await query(`
    SELECT i.id, i.name, COALESCE(sum(oi.quantity),0)::int AS orders, COALESCE(sum(oi.line_total),0)::numeric AS revenue
    FROM menu_items i
    LEFT JOIN order_items oi ON oi.menu_item_id = i.id
    GROUP BY i.id
    ORDER BY orders DESC, i.name
    LIMIT 8
  `);
  return result.rows;
}

async function orderFunnel() {
  const result = await query(`
    SELECT event_type, count(*)::int AS value
    FROM attribution_events
    GROUP BY event_type
  `);
  return result.rows;
}

dashboardRouter.get(
  "/owner",
  asyncHandler(async (_req, res) => {
    const overview = await getOverview();
    const [orders, dishes, funnel] = await Promise.all([recentOrders(), topDishes(), orderFunnel()]);
    return ok(res, {
      scans_today: overview.scans,
      orders_today: overview.orders,
      revenue_today: overview.revenue,
      attributed_revenue: overview.revenue,
      average_order_value: overview.orders ? overview.revenue / overview.orders : 0,
      top_dishes: dishes,
      order_funnel: funnel,
      recent_orders: orders,
      upsell_rate: 18,
      reviews: { requested: 28, completed: 12, conversion: 42.8 },
    });
  })
);

dashboardRouter.get(
  "/admin",
  asyncHandler(async (_req, res) => {
    const overview = await getOverview();
    const [clients, qrPerformance] = await Promise.all([
      query<ClientRow>("SELECT id, name, type, city, status, commission_rate FROM organizations ORDER BY created_at DESC"),
      query("SELECT qr_slug, label, type, scan_count FROM qr_codes ORDER BY scan_count DESC LIMIT 12"),
    ]);
    return ok(res, {
      total_clients: overview.clients,
      active_restaurants: clients.rows.filter((client) => client.type === "restaurant").length,
      active_hotels: clients.rows.filter((client) => client.type === "hotel").length,
      total_scans: overview.scans,
      total_orders: overview.orders,
      total_revenue: overview.revenue,
      commission_due: overview.revenue * 0.07,
      qr_performance: qrPerformance.rows,
      client_performance: clients.rows,
      pending_setup_tasks: ["Allergen review", "Google review link", "QR print approval"],
    });
  })
);

dashboardRouter.get(
  "/kitchen",
  asyncHandler(async (_req, res) => {
    const orders = await query<OrderRow>(`
      SELECT o.*, q.label AS source
      FROM orders o
      JOIN qr_codes q ON q.id = o.qr_code_id
      WHERE o.status IN ('new','preparing','ready','completed')
      ORDER BY o.created_at DESC
      LIMIT 50
    `);
    return ok(res, {
      live_orders: orders.rows,
      new_orders: orders.rows.filter((order) => order.status === "new"),
      preparing_orders: orders.rows.filter((order) => order.status === "preparing"),
      ready_orders: orders.rows.filter((order) => order.status === "ready"),
      completed_orders: orders.rows.filter((order) => order.status === "completed"),
      average_prep_time: 11,
      delayed_orders: orders.rows.filter((order) => order.status === "preparing").slice(0, 3),
    });
  })
);

dashboardRouter.get(
  "/hotel",
  asyncHandler(async (_req, res) => {
    const overview = await getOverview();
    return ok(res, {
      room_service_orders: overview.orders,
      room_wise_activity: [],
      breakfast_pre_orders: 17,
      concierge_requests: 9,
      hotel_revenue: overview.revenue,
      partner_commission: overview.revenue * 0.07,
    });
  })
);

dashboardRouter.get(
  "/menu",
  asyncHandler(async (_req, res) => {
    const result = await query(`
      SELECT i.*, c.name AS category
      FROM menu_items i
      LEFT JOIN menu_categories c ON c.id = i.category_id
      ORDER BY i.created_at DESC
    `);
    return ok(res, { items: result.rows });
  })
);

dashboardRouter.get(
  "/analytics",
  asyncHandler(async (_req, res) => {
    const [overview, funnel, dishes] = await Promise.all([getOverview(), orderFunnel(), topDishes()]);
    return ok(res, { overview, funnel, top_dishes: dishes });
  })
);

dashboardRouter.get(
  "/reviews",
  asyncHandler(async (_req, res) => {
    const result = await query(`
      SELECT event_type, count(*)::int AS value
      FROM attribution_events
      WHERE event_type IN ('review_requested','review_completed')
      GROUP BY event_type
    `);
    return ok(res, { reviews: result.rows });
  })
);
