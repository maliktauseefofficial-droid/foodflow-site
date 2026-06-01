import { Router } from "express";
import { z } from "zod";
import { tx } from "../db.js";
import { asyncHandler, fail, ok } from "../http.js";
import { getMenuByQrSlug } from "../lib/menu.js";

export const scanRouter = Router();

scanRouter.post(
  "/",
  asyncHandler(async (req, res) => {
    const body = z
      .object({
        qrSlug: z.string().min(1),
        userAgent: z.string().optional(),
        locale: z.string().optional(),
      })
      .parse(req.body);

    const menu = await getMenuByQrSlug(body.qrSlug);
    if (!menu) return fail(res, 404, "QR slug not found");

    const session = await tx(async (client) => {
      const sessionResult = await client.query(
        `
          INSERT INTO customer_sessions (org_id, qr_code_id, user_agent, locale)
          VALUES ($1,$2,$3,$4)
          RETURNING *
        `,
        [menu.org.id, menu.qr.id, body.userAgent ?? req.headers["user-agent"] ?? null, body.locale ?? null]
      );
      await client.query("UPDATE qr_codes SET scan_count = scan_count + 1 WHERE id = $1", [menu.qr.id]);
      await client.query(
        `
          INSERT INTO attribution_events (org_id, qr_code_id, session_id, event_type, metadata)
          VALUES ($1,$2,$3,'qr_scan',$4)
        `,
        [menu.org.id, menu.qr.id, sessionResult.rows[0].id, { locale: body.locale ?? null }]
      );
      return sessionResult.rows[0];
    });

    return ok(res, { session_id: session.id, org_id: menu.org.id, menu });
  })
);
