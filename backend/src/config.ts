import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: Number(process.env.PORT ?? 10000),
  databaseUrl: process.env.DATABASE_URL ?? "",
  corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:3000",
  frontendUrl: process.env.FRONTEND_URL ?? process.env.CORS_ORIGIN ?? "http://localhost:3000",
  adminPin: process.env.ADMIN_PIN ?? "50605824",
  jwtSecret: process.env.JWT_SECRET ?? "dev-foodflow-secret",
  nodeEnv: process.env.NODE_ENV ?? "development",
};

export function requireDatabaseUrl() {
  if (!config.databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }
}
