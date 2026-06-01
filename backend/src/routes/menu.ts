import { Router } from "express";
import { z } from "zod";
import { query } from "../db.js";
import { asyncHandler, fail, ok, requireAdmin } from "../http.js";
import { getMenuByQrSlug } from "../lib/menu.js";

export const menuRouter = Router();

const itemSchema = z.object({
  menu_id: z.string().uuid(),
  category_id: z.string().uuid().optional().nullable(),
  name: z.string().min(2),
  description: z.string().default(""),
  price: z.coerce.number().min(0),
  image_url: z.string().optional().nullable(),
  dietary_tags: z.array(z.string()).default([]),
  allergens: z.array(z.string()).default([]),
  spice_level: z.string().default("none"),
  availability: z.boolean().default(true),
  bestseller: z.boolean().default(false),
  chef_pick: z.boolean().default(false),
});

menuRouter.get(
  "/menu/:qrSlug",
  asyncHandler(async (req, res) => {
    const menu = await getMenuByQrSlug(String(req.params.qrSlug));
    if (!menu) return fail(res, 404, "Menu not found for QR slug");
    return ok(res, menu);
  })
);

menuRouter.post(
  "/admin/menu/items",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const body = itemSchema.parse(req.body);
    const result = await query(
      `
        INSERT INTO menu_items (
          menu_id, category_id, name, description, price, image_url, dietary_tags,
          allergens, spice_level, availability, bestseller, chef_pick
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
        RETURNING *
      `,
      [
        body.menu_id,
        body.category_id ?? null,
        body.name,
        body.description,
        body.price,
        body.image_url ?? null,
        body.dietary_tags,
        body.allergens,
        body.spice_level,
        body.availability,
        body.bestseller,
        body.chef_pick,
      ]
    );
    return ok(res, result.rows[0], 201);
  })
);

menuRouter.patch(
  "/admin/menu/items/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const body = itemSchema.partial().parse(req.body);
    const existing = await query("SELECT * FROM menu_items WHERE id = $1", [req.params.id]);
    if (!existing.rows[0]) return fail(res, 404, "Menu item not found");
    const merged = { ...existing.rows[0], ...body };
    const result = await query(
      `
        UPDATE menu_items SET
          category_id=$2, name=$3, description=$4, price=$5, image_url=$6,
          dietary_tags=$7, allergens=$8, spice_level=$9, availability=$10,
          bestseller=$11, chef_pick=$12, updated_at=now()
        WHERE id=$1
        RETURNING *
      `,
      [
        req.params.id,
        merged.category_id,
        merged.name,
        merged.description,
        merged.price,
        merged.image_url,
        merged.dietary_tags,
        merged.allergens,
        merged.spice_level,
        merged.availability,
        merged.bestseller,
        merged.chef_pick,
      ]
    );
    return ok(res, result.rows[0]);
  })
);

menuRouter.delete(
  "/admin/menu/items/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    await query("DELETE FROM menu_items WHERE id = $1", [req.params.id]);
    return ok(res, { deleted: true });
  })
);
