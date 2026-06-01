import { Router } from "express";
import { z } from "zod";
import { query } from "../db.js";
import { asyncHandler, fail, ok, requireAdmin } from "../http.js";

export const orgsRouter = Router();

const orgSchema = z.object({
  name: z.string().min(2),
  hotel_name: z.string().optional().nullable(),
  city: z.string().min(2),
  type: z.enum(["restaurant", "hotel", "food-tourism"]),
  status: z.string().default("pilot"),
  commission_rate: z.coerce.number().min(0).max(100).default(7),
});

orgsRouter.get(
  "/",
  asyncHandler(async (_req, res) => {
    const result = await query("SELECT * FROM organizations ORDER BY created_at DESC");
    return ok(res, result.rows);
  })
);

orgsRouter.post(
  "/",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const body = orgSchema.parse(req.body);
    const result = await query(
      `
        INSERT INTO organizations (name, hotel_name, city, type, status, commission_rate)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `,
      [body.name, body.hotel_name ?? null, body.city, body.type, body.status, body.commission_rate]
    );
    return ok(res, result.rows[0], 201);
  })
);

orgsRouter.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const result = await query("SELECT * FROM organizations WHERE id = $1", [req.params.id]);
    const org = result.rows[0];
    if (!org) return fail(res, 404, "Organization not found");
    return ok(res, org);
  })
);
