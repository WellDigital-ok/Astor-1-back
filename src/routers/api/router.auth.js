import { Router } from "express";
import { asyncHandler as ah } from "../../utils/asyncHandler.js";
import { loginLimiter } from "../../mid/rateLimit.js";
import { handleLogin } from "../../controllers/api/controller.auth.js";

export const authRouter = Router();

authRouter.post("/login", loginLimiter, ah(handleLogin));
