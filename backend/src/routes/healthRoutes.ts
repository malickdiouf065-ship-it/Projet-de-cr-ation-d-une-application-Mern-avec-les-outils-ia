import { Router } from "express";
import mongoose from "mongoose";

export const healthRoutes = Router();
healthRoutes.get("/", (_req, res) => {
  const database = mongoose.connection.readyState === 1 ? "up" : "down";
  res.status(database === "up" ? 200 : 503).json({ status: database === "up" ? "ok" : "degraded", services: { database } });
});
