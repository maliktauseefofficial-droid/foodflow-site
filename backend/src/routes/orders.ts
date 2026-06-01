import { Router } from "express";
import { z } from "zod";
import { query, tx } from "../db.js";
import { asyncHandler, fail, ok } from "../http.js";

export const ordersRouter = Router();

const orderSchema = z.object({
  session_id: z.string().uuid().optional().nullable(),
  qr_slug: z.string().min(1),
  items: z.array(z.object({ menu_item_id: z.string().uuid(), quantity: z.coerce.number().int().positive() })).min(1),
  customer_name: z.string().optional().nullable(),
  customer_phone: z.string().optional().nullable(),
  order_type: z.string().default("table"),
});

ordersRouter.post(
  "/",
  asyncHandler(async (req, res) => {
    const body = orderSchema.parse(req.body);
    const qrResult = await query<{ id: string; org_id: string }>("SELECT id, org_id FROM qr_codes WHERE qr_slug = $1 AND is_active = true", [body.qr_slug]);
    const qr = qrResult.rows[0];
    if (!qr) return fail(res, 404, "QR code not found");

    const ids = body.items.map((item) => item.menu_item_id);
    const itemResult = await query<{ id: string; name: string; price: string }>(
      "SELECT id, name, price FROM menu_items WHERE id = ANY($1::uuid[]) AND availability = true",
      [ids]
    );
    if (itemResult.rows.length !== ids.length) return fail(res, 400, "One or more menu items are unavailable");

    const priceMap = new Map(itemResult.rows.map((item) => [item.id, Number(item.price)]));
    const subtotal = body.items.reduce((sum, item) => sum + (priceMap.get(item.menu_item_id) ?? 0) * item.quantity, 0);
    const tax = Number((subtotal * 0.13).toFixed(2));
    const total = Number((subtotal + tax).toFixed(2));
    const orderNumber = `FF-${Date.now().toString().slice(-6)}`;

    const order = await tx(async (client) => {
      const orderResult = await client.query(
        `
          INSERT INTO orders (
            order_number, org_id, qr_code_id, session_id, order_type, subtotal, tax,
            total, customer_name, customer_phone
          )
          VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
          RETURNING *
        `,
        [
          orderNumber,
          qr.org_id,
          qr.id,
          body.session_id ?? null,
          body.order_type,
          subtotal,
          tax,
          total,
          body.customer_name ?? null,
          body.customer_phone ?? null,
        ]
      );
      for (const item of body.items) {
        const unitPrice = priceMap.get(item.menu_item_id) ?? 0;
        await client.query(
          `
            INSERT INTO order_items (order_id, menu_item_id, quantity, unit_price, line_total)
            VALUES ($1,$2,$3,$4,$5)
          `,
          [orderResult.rows[0].id, item.menu_item_id, item.quantity, unitPrice, unitPrice * item.quantity]
        );
      }
      await client.query(
        `
          INSERT INTO attribution_events (org_id, qr_code_id, session_id, event_type, metadata)
          VALUES ($1,$2,$3,'order_submitted',$4)
        `,
        [qr.org_id, qr.id, body.session_id ?? null, { order_number: orderNumber, total }]
      );
      return orderResult.rows[0];
    });

    return ok(res, { order_number: order.order_number, order }, 201);
  })
);

ordersRouter.patch(
  "/:id/status",
  asyncHandler(async (req, res) => {
    const body = z.object({ status: z.enum(["new", "preparing", "ready", "completed", "cancelled"]) }).parse(req.body);
    const result = await query("UPDATE orders SET status = $2, updated_at = now() WHERE id = $1 RETURNING *", [req.params.id, body.status]);
    if (!result.rows[0]) return fail(res, 404, "Order not found");
    return ok(res, result.rows[0]);
  })
);
