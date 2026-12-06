import { GOOGLE_MAPS_API_KEY } from "../config/config.js";
import {
  ErrorBadGateway,
  ErrorServiceUnavailable,
} from "../models/error/errors.model.js";

const BASE_URL = "https://places.googleapis.com/v1";
const TIMEOUT_MS = 8000;

async function callGoogle(url, init) {
  if (!GOOGLE_MAPS_API_KEY) {
    throw new ErrorServiceUnavailable("Falta GOOGLE_MAPS_API_KEY en el .env del back");
  }
  let res;
  try {
    res = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { ...init.headers, "X-Goog-Api-Key": GOOGLE_MAPS_API_KEY },
    });
  } catch (error) {
    console.error("Google Places no respondió:", error);
    throw new ErrorBadGateway("No se pudo contactar a Google Maps");
  }
  if (!res.ok) {
    console.error("Google Places error", res.status, await res.text());
    throw new ErrorBadGateway("Google Maps rechazó la consulta");
  }
  return res.json();
}

export function autocomplete(input) {
  return callGoogle(`${BASE_URL}/places:autocomplete`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      input,
      includedRegionCodes: ["ar"],
      languageCode: "es",
    }),
  });
}

export function getPlace(placeId) {
  return callGoogle(
    `${BASE_URL}/places/${encodeURIComponent(placeId)}?languageCode=es`,
    {
      headers: { "X-Goog-FieldMask": "id,displayName,formattedAddress,location" },
    }
  );
}
