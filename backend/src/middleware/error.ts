import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    return res.status(400).json({ error: "Données invalides", details: error.issues });
  }
  if (error instanceof Error && error.message === "NOT_FOUND") {
    return res.status(404).json({ error: "Ressource introuvable" });
  }
  if (error instanceof Error && error.message === "FORBIDDEN") {
    return res.status(403).json({ error: "Accès interdit" });
  }
  console.error(error);
  res.status(500).json({ error: "Erreur interne du serveur" });
};
