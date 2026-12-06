import { Router } from "express";
import { asyncHandler as ah } from "../../utils/asyncHandler.js";
import { requireAdmin } from "../../mid/auth.js";
import { rsvpLimiter } from "../../mid/rateLimit.js";
import {
  handleDelete,
  handleDeleteAll,
  handleGet,
  handlePost,
} from "../../controllers/api/controller.all.guests.js";

export const guestsRouter = Router();

guestsRouter.post("/", rsvpLimiter, ah(handlePost));
guestsRouter.get("/", requireAdmin, ah(handleGet));
guestsRouter.delete("/", requireAdmin, ah(handleDeleteAll));
guestsRouter.delete("/:id", requireAdmin, ah(handleDelete));
