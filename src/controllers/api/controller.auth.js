import { createHash, timingSafeEqual } from "crypto";
import jwt from "jsonwebtoken";
import { ADMIN_PASSWORD, JWT_SECRET } from "../../config/config.js";
import { ErrorAuthothentication } from "../../models/error/errors.model.js";

const sha256 = (value) => createHash("sha256").update(value).digest();

// POST /auth/login (público, con rate limit)
export async function handleLogin(req, res) {
  const password = req.body?.password;
  const ok =
    typeof password === "string" &&
    timingSafeEqual(sha256(password), sha256(ADMIN_PASSWORD));
  if (!ok) throw new ErrorAuthothentication("Contraseña incorrecta");

  const token = jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token });
}
