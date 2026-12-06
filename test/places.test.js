import test from "node:test";
import assert from "node:assert/strict";
import { mapAutocomplete, mapPlace } from "../src/utils/places.mappers.js";

test("mapAutocomplete extrae placeId y texto de cada predicción", () => {
  const json = {
    suggestions: [
      { placePrediction: { placeId: "A1", text: { text: "Quincho Bartolo, Rosario" } } },
      { queryPrediction: { text: { text: "ignorada" } } },
      { placePrediction: { placeId: "B2", text: { text: "Otro lugar" } } },
    ],
  };
  assert.deepEqual(mapAutocomplete(json), [
    { placeId: "A1", description: "Quincho Bartolo, Rosario" },
    { placeId: "B2", description: "Otro lugar" },
  ]);
});

test("mapAutocomplete devuelve [] si Google no trae sugerencias", () => {
  assert.deepEqual(mapAutocomplete({}), []);
  assert.deepEqual(mapAutocomplete(undefined), []);
});

test("mapPlace arma el Venue del contrato", () => {
  const json = {
    id: "A1",
    displayName: { text: "Quincho Bartolo" },
    formattedAddress: "Calle 123, Rosario",
    location: { latitude: -32.9, longitude: -60.6 },
  };
  assert.deepEqual(mapPlace(json), {
    name: "Quincho Bartolo",
    address: "Calle 123, Rosario",
    placeId: "A1",
    lat: -32.9,
    lng: -60.6,
  });
});

test("mapPlace omite lat/lng si no hay location", () => {
  const venue = mapPlace({ id: "A1", displayName: { text: "X" }, formattedAddress: "Y" });
  assert.deepEqual(venue, { name: "X", address: "Y", placeId: "A1" });
});
