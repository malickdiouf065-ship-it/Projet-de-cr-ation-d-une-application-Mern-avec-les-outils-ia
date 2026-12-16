import type { NextFunction, Request, Response } from "express";
import { Types } from "mongoose";
import { verifyToken } from "../utils/auth.js";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ error: "Authentification requise" });

  try {
    const payload = verifyToken(token);
    if (!Types.ObjectId.isValid(payload.sub)) throw new Error("Invalid subject");
    req.user = { id: new Types.ObjectId(payload.sub), email: payload.email };
    next();
  } catch {
    res.status(401).json({ error: "Jeton invalide ou expiré" });
  }
}
