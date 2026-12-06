import test from "node:test";
import assert from "node:assert/strict";
import { parseGuestsPayload } from "../src/models/entities/Guests.model.js";
import { ErrorInvalidArgument } from "../src/models/error/errors.model.js";

const rejects = (body) =>
  assert.throws(() => parseGuestsPayload(body), ErrorInvalidArgument);

test("rechaza lo que no es un array o está vacío", () => {
  rejects([]);
  rejects({});
  rejects(null);
  rejects("x");
});

test("rechaza más de 20 invitados y acepta exactamente 20", () => {
  const guest = { name: "Ana", lastName: "Perez" };
  rejects(Array.from({ length: 21 }, () => guest));
  assert.equal(parseGuestsPayload(Array.from({ length: 20 }, () => guest)).length, 20);
});

test("nombre y apellido: obligatorios, string, 1..60", () => {
  rejects([{ name: "", lastName: "P" }]);
  rejects([{ name: "   ", lastName: "P" }]);
  rejects([{ name: "A" }]);
  rejects([{ name: "A", lastName: "" }]);
  rejects([{ name: 1, lastName: "P" }]);
  rejects([{ name: "a".repeat(61), lastName: "P" }]);
  rejects([{ name: "A", lastName: "p".repeat(61) }]);
  rejects([null]);
  assert.equal(parseGuestsPayload([{ name: "a".repeat(60), lastName: "P" }]).length, 1);
});

test("recorta espacios y genera un id por invitado", () => {
  const [a, b] = parseGuestsPayload([
    { name: "  Ana ", lastName: " Perez  " },
    { name: "Luis", lastName: "Gomez" },
  ]);
  assert.equal(a.name, "Ana");
  assert.equal(a.lastName, "Perez");
  assert.ok(a.id && b.id && a.id !== b.id);
});

test("los invitados de un mismo envío comparten groupId y otro envío tiene otro", () => {
  const family = parseGuestsPayload([
    { name: "Sofi", lastName: "Perez" },
    { name: "Mateo", lastName: "Perez" },
  ]);
  const [other] = parseGuestsPayload([{ name: "Luis", lastName: "Gomez" }]);
  assert.ok(family[0].groupId);
  assert.equal(family[0].groupId, family[1].groupId);
  assert.notEqual(other.groupId, family[0].groupId);
});
