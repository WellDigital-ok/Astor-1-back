import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/config.js";
import { ErrorAuthothentication } from "../models/error/errors.model.js";

// Exige `Authorization: Bearer <jwt>` con role admin
export function requireAdmin(req, res, next) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  try {
    if (scheme !== "Bearer" || !token) throw new Error("sin token");
    const payload = jwt.verify(token, JWT_SECRET);
    if (payload.role !== "admin") throw new Error("rol inválido");
    next();
  } catch {
    next(new ErrorAuthothentication("Sesión inválida o vencida"));
  }
}
