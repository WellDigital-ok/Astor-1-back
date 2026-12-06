import { Router } from "express";
import { asyncHandler as ah } from "../../utils/asyncHandler.js";
import { requireAdmin } from "../../mid/auth.js";
import { handleGet, handlePut } from "../../controllers/api/controller.event.js";

export const eventRouter = Router();

eventRouter.get("/", ah(handleGet));
eventRouter.put("/", requireAdmin, ah(handlePut));
