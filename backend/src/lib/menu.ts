import { query } from "../db.js";

export async function getMenuByQrSlug(qrSlug: string) {
  const qrResult = await query<{
    qr_code_id: string;
    qr_slug: string;
    label: string;
    type: string;
    table_number: string | null;
    room_number: string | null;
    org_id: string;
    org_name: string;
    org_type: string;
    commission_rate: string;
    menu_id: string;
    menu_name: string;
  }>(
    `
      SELECT
        q.id AS qr_code_id,
        q.qr_slug,
        q.label,
        q.type,
        q.table_number,
        q.room_number,
        o.id AS org_id,
        o.name AS org_name,
        o.type AS org_type,
        o.commission_rate,
        m.id AS menu_id,
        m.name AS menu_name
      FROM qr_codes q
      JOIN organizations o ON o.id = q.org_id
      JOIN menus m ON m.org_id = o.id AND m.is_active = true
      WHERE q.qr_slug = $1 AND q.is_active = true
      LIMIT 1
    `,
    [qrSlug]
  );

  const context = qrResult.rows[0];
  if (!context) return null;

  const categories = await query(
    `
      SELECT
        c.id,
        c.name,
        c.sort_order,
        COALESCE(json_agg(
          json_build_object(
            'id', i.id,
            'name', i.name,
            'description', i.description,
            'price', i.price,
            'image_url', i.image_url,
            'dietary_tags', i.dietary_tags,
            'allergens', i.allergens,
            'spice_level', i.spice_level,
            'availability', i.availability,
            'bestseller', i.bestseller,
            'chef_pick', i.chef_pick
          ) ORDER BY i.created_at
        ) FILTER (WHERE i.id IS NOT NULL), '[]') AS items
      FROM menu_categories c
      LEFT JOIN menu_items i ON i.category_id = c.id
      WHERE c.menu_id = $1
      GROUP BY c.id
      ORDER BY c.sort_order, c.name
    `,
    [context.menu_id]
  );

  return {
    qr: {
      id: context.qr_code_id,
      slug: context.qr_slug,
      label: context.label,
      type: context.type,
      table_number: context.table_number,
      room_number: context.room_number,
    },
    org: {
      id: context.org_id,
      name: context.org_name,
      type: context.org_type,
      commission_rate: Number(context.commission_rate),
    },
    menu: {
      id: context.menu_id,
      name: context.menu_name,
      categories: categories.rows,
    },
  };
}
