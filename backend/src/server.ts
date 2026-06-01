import cors from "cors";
import express from "express";
import { config } from "./config.js";
import { errorHandler, ok } from "./http.js";
import { adminRouter } from "./routes/admin.js";
import { dashboardRouter } from "./routes/dashboard.js";
import { eventsRouter } from "./routes/events.js";
import { menuRouter } from "./routes/menu.js";
import { ordersRouter } from "./routes/orders.js";
import { orgsRouter } from "./routes/orgs.js";
import { qrRouter } from "./routes/qr.js";
import { scanRouter } from "./routes/scan.js";

const app = express();

app.use(cors({ origin: config.corsOrigin === "*" ? true : config.corsOrigin, credentials: true }));
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => ok(res, { status: "ok", service: "foodflow-api" }));
app.use("/api/admin", adminRouter);
app.use("/api/orgs", orgsRouter);
app.use("/api", menuRouter);
app.use("/api/admin/qr", qrRouter);
app.use("/api/scan", scanRouter);
app.use("/api/events", eventsRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/dashboard", dashboardRouter);

app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`FoodFlow API listening on ${config.port}`);
});
