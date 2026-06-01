import { pool, tx } from "./db.js";
import { config } from "./config.js";
import type { PoolClient } from "pg";

type OrgType = "restaurant" | "hotel";
type QrType = "table" | "room" | "lobby";

const assetBase = config.frontendUrl.replace(/\/$/, "");

const foodImages = {
  poutine: `${assetBase}/images/food/cozy_poutine_with_creamy_sauce.png`,
  biryani: `${assetBase}/images/food/rustic_biryani_with_lamb_and_herbs.png`,
  shawarma: `${assetBase}/images/food/grilled_shawarma_wrap_with_vibrant_fillings.png`,
  paneer: `${assetBase}/images/food/grilled_wrap_with_vibrant_fillings.png`,
  burger: `${assetBase}/images/food/gourmet_cheeseburger_close_up_on_dark_slate.png`,
  breakfast: `${assetBase}/images/hotel/luxurious_breakfast_in_bed_experience.png`,
};

async function insertOrg(
  client: PoolClient,
  input: { name: string; hotelName?: string; city: string; type: OrgType; status: string; commissionRate: number }
) {
  const result = await client.query<{ id: string }>(
    `
      INSERT INTO organizations (name, hotel_name, city, type, status, commission_rate)
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING id
    `,
    [input.name, input.hotelName ?? null, input.city, input.type, input.status, input.commissionRate]
  );
  return result.rows[0].id;
}

async function insertMenu(client: PoolClient, orgId: string, name: string) {
  const result = await client.query<{ id: string }>(
    "INSERT INTO menus (org_id, name, is_active) VALUES ($1,$2,true) RETURNING id",
    [orgId, name]
  );
  return result.rows[0].id;
}

async function insertCategory(client: PoolClient, menuId: string, name: string, sortOrder: number) {
  const result = await client.query<{ id: string }>(
    "INSERT INTO menu_categories (menu_id, name, sort_order) VALUES ($1,$2,$3) RETURNING id",
    [menuId, name, sortOrder]
  );
  return result.rows[0].id;
}

async function insertItem(
  client: PoolClient,
  input: {
    menuId: string;
    categoryId: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    dietaryTags: string[];
    allergens: string[];
    spiceLevel: string;
    bestseller?: boolean;
    chefPick?: boolean;
  }
) {
  const result = await client.query<{ id: string }>(
    `
      INSERT INTO menu_items (
        menu_id, category_id, name, description, price, image_url, dietary_tags,
        allergens, spice_level, availability, bestseller, chef_pick
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,true,$10,$11)
      RETURNING id
    `,
    [
      input.menuId,
      input.categoryId,
      input.name,
      input.description,
      input.price,
      input.imageUrl,
      input.dietaryTags,
      input.allergens,
      input.spiceLevel,
      input.bestseller ?? false,
      input.chefPick ?? false,
    ]
  );
  return result.rows[0].id;
}

async function insertQr(
  client: PoolClient,
  input: { orgId: string; slug: string; label: string; type: QrType; table?: string; room?: string; scans: number }
) {
  const result = await client.query<{ id: string }>(
    `
      INSERT INTO qr_codes (org_id, qr_slug, label, type, table_number, room_number, scan_count)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING id
    `,
    [input.orgId, input.slug, input.label, input.type, input.table ?? null, input.room ?? null, input.scans]
  );
  return result.rows[0].id;
}

async function insertSession(client: PoolClient, orgId: string, qrCodeId: string) {
  const result = await client.query<{ id: string }>(
    "INSERT INTO customer_sessions (org_id, qr_code_id, user_agent, locale) VALUES ($1,$2,$3,$4) RETURNING id",
    [orgId, qrCodeId, "FoodFlow seed browser", "en-CA"]
  );
  return result.rows[0].id;
}

async function insertEvent(
  client: PoolClient,
  input: { orgId: string; qrCodeId: string; sessionId: string; eventType: string; menuItemId?: string; metadata?: Record<string, unknown> }
) {
  await client.query(
    `
      INSERT INTO attribution_events (org_id, qr_code_id, session_id, event_type, menu_item_id, metadata)
      VALUES ($1,$2,$3,$4,$5,$6)
    `,
    [input.orgId, input.qrCodeId, input.sessionId, input.eventType, input.menuItemId ?? null, input.metadata ?? {}]
  );
}

async function insertOrder(
  client: PoolClient,
  input: {
    orderNumber: string;
    orgId: string;
    qrCodeId: string;
    sessionId: string;
    orderType: string;
    status: string;
    customerName: string;
    customerPhone: string;
    items: Array<{ menuItemId: string; quantity: number; price: number }>;
  }
) {
  const subtotal = input.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const tax = Number((subtotal * 0.13).toFixed(2));
  const total = Number((subtotal + tax).toFixed(2));
  const order = await client.query<{ id: string }>(
    `
      INSERT INTO orders (
        order_number, org_id, qr_code_id, session_id, order_type, status,
        subtotal, tax, total, customer_name, customer_phone
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      RETURNING id
    `,
    [
      input.orderNumber,
      input.orgId,
      input.qrCodeId,
      input.sessionId,
      input.orderType,
      input.status,
      subtotal,
      tax,
      total,
      input.customerName,
      input.customerPhone,
    ]
  );

  for (const item of input.items) {
    await client.query(
      `
        INSERT INTO order_items (order_id, menu_item_id, quantity, unit_price, line_total)
        VALUES ($1,$2,$3,$4,$5)
      `,
      [order.rows[0].id, item.menuItemId, item.quantity, item.price, item.quantity * item.price]
    );
  }
}

async function main() {
  await tx(async (client) => {
    await client.query(`
      TRUNCATE
        order_items,
        orders,
        attribution_events,
        customer_sessions,
        qr_codes,
        menu_items,
        menu_categories,
        menus,
        organizations
      RESTART IDENTITY CASCADE
    `);

    const restaurantOrg = await insertOrg(client, {
      name: "Spice Route Kitchen",
      city: "Toronto",
      type: "restaurant",
      status: "live",
      commissionRate: 7,
    });
    const hotelOrg = await insertOrg(client, {
      name: "Downtown Boutique Hotel",
      hotelName: "Downtown Boutique Hotel",
      city: "Toronto",
      type: "hotel",
      status: "pilot",
      commissionRate: 7,
    });

    const restaurantMenu = await insertMenu(client, restaurantOrg, "Spice Route Smart Menu");
    const hotelMenu = await insertMenu(client, hotelOrg, "Room Service Smart Menu");

    const signatures = await insertCategory(client, restaurantMenu, "Signature mains", 1);
    const handhelds = await insertCategory(client, restaurantMenu, "Fast casual", 2);
    const hotelBreakfast = await insertCategory(client, hotelMenu, "Room service", 1);

    const poutine = await insertItem(client, {
      menuId: restaurantMenu,
      categoryId: signatures,
      name: "Butter Chicken Poutine",
      description: "Crisp fries, cheese curds, butter chicken gravy, herbs, and a premium QR upsell pairing.",
      price: 18,
      imageUrl: foodImages.poutine,
      dietaryTags: ["Halal option", "Bestseller"],
      allergens: ["Dairy"],
      spiceLevel: "medium",
      bestseller: true,
    });
    const biryani = await insertItem(client, {
      menuId: restaurantMenu,
      categoryId: signatures,
      name: "Lamb Biryani",
      description: "Slow-cooked lamb, saffron rice, fried onions, mint, and hospitality plating.",
      price: 24,
      imageUrl: foodImages.biryani,
      dietaryTags: ["Chef pick", "Dinner"],
      allergens: [],
      spiceLevel: "medium",
      chefPick: true,
    });
    const shawarma = await insertItem(client, {
      menuId: restaurantMenu,
      categoryId: handhelds,
      name: "Chicken Shawarma Wrap",
      description: "Grilled chicken, pickles, garlic sauce, crisp vegetables, and tracked add-ons.",
      price: 16,
      imageUrl: foodImages.shawarma,
      dietaryTags: ["Lunch", "Fast casual"],
      allergens: ["Sesame"],
      spiceLevel: "mild",
    });
    const paneer = await insertItem(client, {
      menuId: restaurantMenu,
      categoryId: handhelds,
      name: "Paneer Tikka Wrap",
      description: "Charred paneer, green chutney, onions, peppers, and vegetarian filter support.",
      price: 15,
      imageUrl: foodImages.paneer,
      dietaryTags: ["Vegetarian", "Popular"],
      allergens: ["Dairy"],
      spiceLevel: "hot",
    });
    const burger = await insertItem(client, {
      menuId: hotelMenu,
      categoryId: hotelBreakfast,
      name: "Gourmet Cheeseburger",
      description: "Double patty, cheddar, pickles, tomato, signature sauce, and hotel routing.",
      price: 19,
      imageUrl: foodImages.burger,
      dietaryTags: ["Room service", "Bestseller"],
      allergens: ["Dairy", "Gluten"],
      spiceLevel: "none",
      bestseller: true,
    });
    const breakfast = await insertItem(client, {
      menuId: hotelMenu,
      categoryId: hotelBreakfast,
      name: "Luxury Breakfast Tray",
      description: "Croissant, eggs, fruit, tea, juice, and pre-order flow for hotel guests.",
      price: 28,
      imageUrl: foodImages.breakfast,
      dietaryTags: ["Breakfast", "Room service"],
      allergens: ["Egg", "Gluten"],
      spiceLevel: "none",
      chefPick: true,
    });

    const tableQr = await insertQr(client, { orgId: restaurantOrg, slug: "table-7", label: "Table 7", type: "table", table: "7", scans: 248 });
    const roomQr = await insertQr(client, { orgId: hotelOrg, slug: "room-204", label: "Room 204", type: "room", room: "204", scans: 143 });
    const lobbyQr = await insertQr(client, { orgId: hotelOrg, slug: "lobby-qr", label: "Lobby QR", type: "lobby", scans: 91 });

    const tableSession = await insertSession(client, restaurantOrg, tableQr);
    const roomSession = await insertSession(client, hotelOrg, roomQr);
    const lobbySession = await insertSession(client, hotelOrg, lobbyQr);

    for (const item of [poutine, biryani, shawarma, paneer]) {
      await insertEvent(client, { orgId: restaurantOrg, qrCodeId: tableQr, sessionId: tableSession, eventType: "item_view", menuItemId: item });
    }
    await insertEvent(client, { orgId: restaurantOrg, qrCodeId: tableQr, sessionId: tableSession, eventType: "qr_scan", metadata: { source: "table" } });
    await insertEvent(client, { orgId: restaurantOrg, qrCodeId: tableQr, sessionId: tableSession, eventType: "add_to_cart", menuItemId: poutine });
    await insertEvent(client, { orgId: restaurantOrg, qrCodeId: tableQr, sessionId: tableSession, eventType: "upsell_accepted", menuItemId: biryani });
    await insertEvent(client, { orgId: hotelOrg, qrCodeId: roomQr, sessionId: roomSession, eventType: "qr_scan", metadata: { source: "room" } });
    await insertEvent(client, { orgId: hotelOrg, qrCodeId: lobbyQr, sessionId: lobbySession, eventType: "qr_scan", metadata: { source: "lobby" } });
    await insertEvent(client, { orgId: hotelOrg, qrCodeId: roomQr, sessionId: roomSession, eventType: "review_requested" });
    await insertEvent(client, { orgId: hotelOrg, qrCodeId: roomQr, sessionId: roomSession, eventType: "review_completed" });

    await insertOrder(client, {
      orderNumber: "FF-1048",
      orgId: restaurantOrg,
      qrCodeId: tableQr,
      sessionId: tableSession,
      orderType: "table",
      status: "preparing",
      customerName: "Aisha",
      customerPhone: "+1 416 555 0118",
      items: [
        { menuItemId: poutine, quantity: 2, price: 18 },
        { menuItemId: biryani, quantity: 1, price: 24 },
      ],
    });
    await insertOrder(client, {
      orderNumber: "FF-2041",
      orgId: hotelOrg,
      qrCodeId: roomQr,
      sessionId: roomSession,
      orderType: "room",
      status: "ready",
      customerName: "Guest 204",
      customerPhone: "+1 416 555 0204",
      items: [
        { menuItemId: burger, quantity: 1, price: 19 },
        { menuItemId: breakfast, quantity: 1, price: 28 },
      ],
    });
    await insertOrder(client, {
      orderNumber: "FF-1092",
      orgId: restaurantOrg,
      qrCodeId: tableQr,
      sessionId: tableSession,
      orderType: "table",
      status: "completed",
      customerName: "Omar",
      customerPhone: "+1 416 555 0192",
      items: [{ menuItemId: shawarma, quantity: 3, price: 16 }],
    });
  });

  console.log("Seeded FoodFlow demo organizations, menus, QRs, sessions, events, and orders.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
