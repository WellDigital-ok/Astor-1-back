import test from "node:test";
import assert from "node:assert/strict";
import EventSettings, {
  DEFAULT_SETTINGS,
  withDefaults,
} from "../src/models/entities/EventSettings.model.js";
import { ErrorInvalidArgument } from "../src/models/error/errors.model.js";

const validate = (patch) => new EventSettings(patch).dto();
const rejects = (patch) =>
  assert.throws(() => validate(patch), ErrorInvalidArgument);

const goodVenue = { name: "Quincho", address: "Calle 1", placeId: "ChIJ_abc-1", lat: -34.6, lng: -58.4 };

test("acepta un patch válido completo y recorta textos", () => {
  const patch = {
    childName: "  Astor ",
    age: 3,
    headline: "Hola",
    message: "Venite",
    date: "2026-12-20",
    startTime: "13:00",
    endTime: "18:30",
    venue: goodVenue,
    music: { url: "https://youtu.be/abc", startSeconds: 5, endSeconds: 60 },
  };
  const out = validate(patch);
  assert.equal(out.childName, "Astor");
  assert.deepEqual(out.venue, goodVenue);
  assert.deepEqual(out.music, patch.music);
});

test("acepta patch parcial y vacío", () => {
  assert.deepEqual(validate({ age: 0 }), { age: 0 });
  assert.deepEqual(validate({}), {});
});

test("rechaza lo que no es un objeto o tiene claves desconocidas", () => {
  rejects(null);
  rejects([]);
  rejects("x");
  rejects({ foo: 1 });
  rejects({ __proto__x: 1, age: 1 });
});

test("childName: 1..40", () => {
  rejects({ childName: "" });
  rejects({ childName: "   " });
  rejects({ childName: "a".repeat(41) });
  rejects({ childName: 5 });
});

test("age: entero 0..120", () => {
  rejects({ age: -1 });
  rejects({ age: 121 });
  rejects({ age: 2.5 });
  rejects({ age: "2" });
});

test("headline <= 80 y message <= 600", () => {
  rejects({ headline: "a".repeat(81) });
  rejects({ message: "a".repeat(601) });
  assert.deepEqual(validate({ headline: "a".repeat(80), message: "" }).message, "");
});

test("date: formato y fecha real", () => {
  rejects({ date: "2026-13-01" });
  rejects({ date: "2026-02-30" });
  rejects({ date: "20/12/2026" });
  rejects({ date: "2026-1-1" });
  rejects({ date: 20261220 });
});

test("startTime / endTime: HH:mm", () => {
  rejects({ startTime: "24:00" });
  rejects({ startTime: "9:00" });
  rejects({ endTime: "12:60" });
  rejects({ endTime: "12:00:00" });
});

test("venue: reglas de cada campo", () => {
  rejects({ venue: "x" });
  rejects({ venue: { name: "", address: "" } });
  rejects({ venue: { name: "a".repeat(101) } });
  rejects({ venue: { name: "ok", address: "a".repeat(201) } });
  rejects({ venue: { name: "ok", placeId: "con espacios" } });
  rejects({ venue: { name: "ok", placeId: "a".repeat(301) } });
  rejects({ venue: { name: "ok", lat: 91 } });
  rejects({ venue: { name: "ok", lng: -181 } });
  rejects({ venue: { name: "ok", lat: "1" } });
  assert.deepEqual(validate({ venue: { name: "ok" } }).venue, { name: "ok", address: "" });
});

test("music: hosts permitidos", () => {
  for (const url of [
    "https://youtube.com/watch?v=1",
    "https://www.youtube.com/watch?v=1",
    "https://m.youtube.com/watch?v=1",
    "https://music.youtube.com/watch?v=1",
    "https://youtu.be/1",
    "https://open.spotify.com/track/1",
    "",
  ]) {
    assert.equal(validate({ music: { url, startSeconds: 0, endSeconds: null } }).music.url, url);
  }
});

test("music: rechaza host ajeno, http y basura", () => {
  const m = (url) => ({ music: { url, startSeconds: 0, endSeconds: null } });
  rejects(m("https://evil.com/watch?v=1"));
  rejects(m("https://youtube.com.evil.com/x"));
  rejects(m("http://youtube.com/x"));
  rejects(m("javascript:alert(1)"));
  rejects(m("no es url"));
  rejects(m(5));
});

test("music: segundos", () => {
  const m = (startSeconds, endSeconds) => ({ music: { url: "", startSeconds, endSeconds } });
  rejects(m(-1, null));
  rejects(m(36001, null));
  rejects(m(1.5, null));
  rejects(m(10, 10)); // end <= start
  rejects(m(10, 5));
  rejects(m(0, 36001));
  rejects(m(0, 1.5));
  assert.deepEqual(validate(m(10, 36000)).music.endSeconds, 36000);
  assert.deepEqual(validate(m(0, null)).music.endSeconds, null);
});

test("withDefaults mezcla en profundidad sin mutar los defaults", () => {
  const before = structuredClone(DEFAULT_SETTINGS);
  const merged = withDefaults({ age: 3, music: { url: "https://youtu.be/1" } });
  assert.equal(merged.age, 3);
  assert.equal(merged.childName, DEFAULT_SETTINGS.childName);
  assert.deepEqual(merged.music, { url: "https://youtu.be/1", startSeconds: 0, endSeconds: null });
  assert.deepEqual(DEFAULT_SETTINGS, before);
  assert.deepEqual(withDefaults({}), DEFAULT_SETTINGS);
});
