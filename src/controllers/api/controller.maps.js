import * as places from "../../services/places.service.js";
import { mapAutocomplete, mapPlace } from "../../utils/places.mappers.js";
import { ErrorInvalidArgument } from "../../models/error/errors.model.js";

const PLACE_ID_RE = /^[A-Za-z0-9_-]{1,300}$/;

// GET /maps/autocomplete?input= (admin)
export async function handleAutocomplete(req, res) {
  const input = typeof req.query.input === "string" ? req.query.input.trim() : "";
  if (input.length < 3 || input.length > 120) {
    throw new ErrorInvalidArgument("input debe tener entre 3 y 120 caracteres");
  }
  res.json(mapAutocomplete(await places.autocomplete(input)));
}

// GET /maps/place/:placeId (admin)
export async function handlePlace(req, res) {
  const { placeId } = req.params;
  if (!PLACE_ID_RE.test(placeId)) {
    throw new ErrorInvalidArgument("placeId no es válido");
  }
  res.json(mapPlace(await places.getPlace(placeId)));
}
