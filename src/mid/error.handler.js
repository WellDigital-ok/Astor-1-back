import {
  ErrorInvalidQuantity,
  ErrorAuthothentication,
  ErrorDuplicatedElement,
  ErrorInvalidArgument,
  ErrorNotFound,
  ErrorPermissions,
  ErrorPayloadTooLarge,
  ErrorTooManyRequests,
  ErrorBadGateway,
  ErrorServiceUnavailable,
} from "../models/error/errors.model.js";

// Traduce errores de librerías (multer, body-parser) a errores propios.
function normalize(error) {
  if (error.code === "LIMIT_FILE_SIZE") {
    return new ErrorPayloadTooLarge("La imagen supera el máximo de 15 MB");
  }
  if (error.name === "MulterError") {
    return new ErrorInvalidArgument("Archivo inválido en el formulario");
  }
  if (error.type === "entity.parse.failed") {
    return new ErrorInvalidArgument("El cuerpo no es un JSON válido");
  }
  if (error.type === "entity.too.large") {
    return new ErrorPayloadTooLarge("El cuerpo de la petición es demasiado grande");
  }
  return error;
}

const STATUS = [
  [ErrorInvalidArgument, 400],
  [ErrorNotFound, 404],
  [ErrorAuthothentication, 401],
  [ErrorPermissions, 403],
  [ErrorDuplicatedElement, 404],
  [ErrorInvalidQuantity, 404],
  [ErrorPayloadTooLarge, 413],
  [ErrorTooManyRequests, 429],
  [ErrorBadGateway, 502],
  [ErrorServiceUnavailable, 503],
];

export function apiErrorHandler(rawError, req, res, next) {
  const error = normalize(rawError);
  const known = STATUS.find(([Clase]) => error instanceof Clase);

  if (!known) {
    // No exponemos detalles internos al cliente
    console.error(rawError);
    return res.status(500).json({
      estado: "error",
      tipo: "INTERNAL_ERROR",
      description: "Error interno del servidor",
    });
  }

  res.status(known[1]).json({
    estado: "error",
    tipo: error.tipo,
    description: error.description,
  });
}
