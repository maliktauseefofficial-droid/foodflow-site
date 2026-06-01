import { Router } from "express";
import { z } from "zod";
import { config } from "../config.js";
import { asyncHandler, fail, ok, requireAdmin, signAdminToken } from "../http.js";

export const adminRouter = Router();

adminRouter.post(
  "/login",
  asyncHandler(async (req, res) => {
    const body = z.object({ pin: z.string().min(1) }).parse(req.body);
    if (body.pin !== config.adminPin) return fail(res, 401, "Invalid admin PIN");
    return ok(res, { token: signAdminToken(), expires_in: "12h" });
  })
);

adminRouter.get(
  "/verify",
  requireAdmin,
  asyncHandler(async (_req, res) => ok(res, { role: "admin" }))
);
