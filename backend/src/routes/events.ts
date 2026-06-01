import { Router } from "express";
import { z } from "zod";
import { query } from "../db.js";
import { asyncHandler, ok } from "../http.js";

export const eventsRouter = Router();

const eventSchema = z.object({
  org_id: z.string().uuid(),
  qr_code_id: z.string().uuid().optional().nullable(),
  session_id: z.string().uuid().optional().nullable(),
  event_type: z.enum([
    "page_view",
    "item_view",
    "add_to_cart",
    "upsell_shown",
    "upsell_accepted",
    "order_submitted",
    "review_requested",
    "review_completed",
  ]),
  menu_item_id: z.string().uuid().optional().nullable(),
  metadata: z.record(z.unknown()).default({}),
});

eventsRouter.post(
  "/",
  asyncHandler(async (req, res) => {
    const body = eventSchema.parse(req.body);
    const result = await query(
      `
        INSERT INTO attribution_events (org_id, qr_code_id, session_id, event_type, menu_item_id, metadata)
        VALUES ($1,$2,$3,$4,$5,$6)
        RETURNING *
      `,
      [
        body.org_id,
        body.qr_code_id ?? null,
        body.session_id ?? null,
        body.event_type,
        body.menu_item_id ?? null,
        body.metadata,
      ]
    );
    return ok(res, result.rows[0], 201);
  })
);
