import { ErrorInvalidArgument } from "../error/errors.model.js";
import { Uid } from "../../utils/UiD.js";

export const MAX_GUESTS_PER_REQUEST = 20;
const MAX_NAME_LENGTH = 60;

export default class Guests {
  #id;
  #name;
  #lastName;

  constructor({ name, lastName } = {}) {
    this.#id = this.valilastNameId(Uid());
    this.#name = this.validateText(name, "name");
    this.#lastName = this.validateText(lastName, "lastName");
  }

  // Validaciones
  valilastNameId(id) {
    if (!id) {
      throw new ErrorInvalidArgument("ID is required");
    }
    return id;
  }

  validateText(value, field) {
    const text = typeof value === "string" ? value.trim() : "";
    if (!text || text.length > MAX_NAME_LENGTH) {
      throw new ErrorInvalidArgument(
        `${field} es obligatorio y debe tener entre 1 y ${MAX_NAME_LENGTH} caracteres`
      );
    }
    return text;
  }

  // Geters

  get id() {
    return this.#id;
  }
  get name() {
    return this.#name;
  }
  get lastName() {
    return this.#lastName;
  }

  // Method to access data without exposing private fields
  dto() {
    return {
      id: this.#id,
      name: this.#name,
      lastName: this.#lastName,
    };
  }
}

// Valida el body del RSVP: array de 1..20 invitados. Devuelve los dto ya limpios.
// Todos los de un mismo envío comparten groupId: el primero es quien confirma y el resto su familia.
export function parseGuestsPayload(body) {
  if (
    !Array.isArray(body) ||
    body.length < 1 ||
    body.length > MAX_GUESTS_PER_REQUEST
  ) {
    throw new ErrorInvalidArgument(
      `Se esperaba una lista de 1 a ${MAX_GUESTS_PER_REQUEST} invitados con { name, lastName }`
    );
  }
  const groupId = Uid();
  return body.map((item) => ({ ...new Guests(item ?? {}).dto(), groupId }));
}
