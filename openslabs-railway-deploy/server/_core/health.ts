/**
 * health.ts — Add this route to your Express server (server/_core/index.ts)
 *
 * Usage:
 *   import { healthRouter } from "./health";
 *   app.use(healthRouter);
 *
 * Railway uses GET /api/health to verify the app is running.
 */
import { Router } from "express";

export const healthRouter = Router();

healthRouter.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: Math.round(process.uptime()),
    env: process.env.NODE_ENV ?? "unknown",
  });
});
