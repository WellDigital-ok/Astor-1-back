import rateLimit from "express-rate-limit";
import { ErrorTooManyRequests } from "../models/error/errors.model.js";

const FIFTEEN_MIN = 15 * 60 * 1000;

const limiter = (limit) =>
  rateLimit({
    windowMs: FIFTEEN_MIN,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res, next) => next(new ErrorTooManyRequests()),
  });

export const rsvpLimiter = limiter(30);
export const loginLimiter = limiter(10);
