import { Router, type Response } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth.js";
import { User } from "../models/User.js";
import { login, register } from "../services/authService.js";
import { env } from "../config/env.js";

export const authRoutes = Router();
const credentialsSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  email: z.email(),
  password: z.string().min(8).max(72),
});

authRoutes.post("/register", async (req, res, next) => {
  try {
    const input = credentialsSchema.extend({ name: z.string().trim().min(2).max(80) }).parse(req.body);
    const result = await register(input.name, input.email, input.password);
    setCookie(res, result.token);
    res.status(201).json({ user: result.user });
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_EXISTS") {
      return res.status(409).json({ error: "Un compte existe déjà avec cet e-mail" });
    }
    next(error);
  }
});

authRoutes.post("/login", async (req, res, next) => {
  try {
    const input = credentialsSchema.omit({ name: true }).parse(req.body);
    const result = await login(input.email, input.password);
    setCookie(res, result.token);
    res.json({ user: result.user });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_CREDENTIALS") {
      return res.status(401).json({ error: "E-mail ou mot de passe incorrect" });
    }
    next(error);
  }
});

authRoutes.post("/logout", (_req, res) => {
  res.clearCookie("token", cookieOptions()).json({ message: "Déconnexion réussie" });
});

authRoutes.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user!.id);
    if (!user) return res.status(401).json({ error: "Compte introuvable" });
    res.json({ user: { id: user.id, name: user.name, email: user.email } });
  } catch (error) {
    next(error);
  }
});

function setCookie(res: Response, token: string) {
  res.cookie("token", token, cookieOptions());
}

function cookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: "lax" as const,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  };
}
