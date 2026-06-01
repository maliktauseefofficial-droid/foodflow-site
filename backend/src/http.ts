import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { ZodError } from "zod";
import { config } from "./config.js";

export type ApiResponse<T> = {
  ok: boolean;
  data?: T;
  error?: string;
};

export function ok<T>(res: Response, data: T, status = 200) {
  return res.status(status).json({ ok: true, data } satisfies ApiResponse<T>);
}

export function fail(res: Response, status: number, error: string) {
  return res.status(status).json({ ok: false, error } satisfies ApiResponse<never>);
}

export function asyncHandler(
  handler: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction) {
  void _next;
  if (error instanceof ZodError) {
    return fail(res, 400, error.errors.map((issue) => issue.message).join(", "));
  }
  console.error(error);
  return fail(res, 500, "Internal server error");
}

export function signAdminToken() {
  return jwt.sign({ role: "admin", service: "foodflow-api" }, config.jwtSecret, {
    expiresIn: "12h",
  });
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : "";

  try {
    jwt.verify(token, config.jwtSecret);
    return next();
  } catch {
    return fail(res, 401, "Admin token required");
  }
}
