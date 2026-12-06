import { ErrorInvalidArgument } from "../error/errors.model.js";

export const MAX_PHOTOS = 60;
const MAX_CAPTION = 140;

// Epígrafe opcional de una foto (≤ 140 caracteres)
export function parseCaption(value) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string" || value.trim().length > MAX_CAPTION) {
    throw new ErrorInvalidArgument(
      `El epígrafe debe ser texto de hasta ${MAX_CAPTION} caracteres`
    );
  }
  return value.trim();
}

// Body de PUT /photos/order: { ids: string[] } con hasta 60 ids
export function parseOrderIds(body) {
  const ids = body?.ids;
  if (
    !Array.isArray(ids) ||
    ids.length > MAX_PHOTOS ||
    !ids.every((id) => typeof id === "string" && id)
  ) {
    throw new ErrorInvalidArgument(
      `ids debe ser una lista de hasta ${MAX_PHOTOS} identificadores`
    );
  }
  return ids;
}
