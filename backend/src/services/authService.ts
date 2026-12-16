import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { signToken } from "../utils/auth.js";

export async function register(name: string, email: string, password: string) {
  const existing = await User.findOne({ email });
  if (existing) throw new Error("EMAIL_EXISTS");
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash });
  return { user: toPublicUser(user), token: signToken(user.id, user.email) };
}

export async function login(email: string, password: string) {
  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user || !(await user.comparePassword(password))) throw new Error("INVALID_CREDENTIALS");
  return { user: toPublicUser(user), token: signToken(user.id, user.email) };
}

function toPublicUser(user: { _id: unknown; name: string; email: string }) {
  return { id: String(user._id), name: user.name, email: user.email };
}
