import { Router } from "express";
import QRCode from "qrcode";
import { z } from "zod";
import { config } from "../config.js";
import { query } from "../db.js";
import { asyncHandler, ok, requireAdmin } from "../http.js";

export const qrRouter = Router();

const qrSchema = z.object({
  org_id: z.string().uuid(),
  location_id: z.string().optional().nullable(),
  qr_slug: z.string().min(3).optional(),
  label: z.string().min(2),
  type: z.enum(["table", "room", "lobby", "campaign"]),
  table_number: z.string().optional().nullable(),
  room_number: z.string().optional().nullable(),
});

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
}

qrRouter.post(
  "/",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const body = qrSchema.parse(req.body);
    const qrSlug = body.qr_slug ?? `${slugify(body.label)}-${Math.random().toString(36).slice(2, 7)}`;
    const publicUrl = `${config.frontendUrl.replace(/\/$/, "")}/m/${qrSlug}`;
    const qrPngBase64 = await QRCode.toDataURL(publicUrl, { margin: 1, width: 640 });
    const result = await query<Record<string, unknown>>(
      `
        INSERT INTO qr_codes (org_id, location_id, qr_slug, label, type, table_number, room_number)
        VALUES ($1,$2,$3,$4,$5,$6,$7)
        RETURNING *
      `,
      [
        body.org_id,
        body.location_id ?? null,
        qrSlug,
        body.label,
        body.type,
        body.table_number ?? null,
        body.room_number ?? null,
      ]
    );
    return ok(res, { ...result.rows[0], public_url: publicUrl, qr_png_base64: qrPngBase64 }, 201);
  })
);

qrRouter.get(
  "/",
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const result = await query(`
      SELECT q.*, o.name AS org_name
      FROM qr_codes q
      JOIN organizations o ON o.id = q.org_id
      ORDER BY q.created_at DESC
    `);
    return ok(res, result.rows);
  })
);
