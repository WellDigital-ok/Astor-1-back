import { Router } from "express";
import { asyncHandler as ah } from "../../utils/asyncHandler.js";
import { requireAdmin } from "../../mid/auth.js";
import {
  handleAutocomplete,
  handlePlace,
} from "../../controllers/api/controller.maps.js";

export const mapsRouter = Router();

mapsRouter.use(requireAdmin);
mapsRouter.get("/autocomplete", ah(handleAutocomplete));
mapsRouter.get("/place/:placeId", ah(handlePlace));
