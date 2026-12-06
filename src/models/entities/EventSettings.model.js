import { ErrorInvalidArgument } from "../error/errors.model.js";

export const DEFAULT_SETTINGS = {
  childName: "Astor",
  age: 2,
  headline: "Dos vueltas alrededor del sol",
  message: "Vení a mirar las estrellas con nosotros y festejar mis 2 añitos.",
  date: "2026-12-20",
  startTime: "13:00",
  endTime: "18:00",
  venue: { name: "Quincho Bartolo", address: "" },
  music: { url: "", startSeconds: 0, endSeconds: null },
};

const MUSIC_HOSTS = [
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtu.be",
  "open.spotify.com",
];
const MAX_SECONDS = 36000;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const PLACE_ID_RE = /^[A-Za-z0-9_-]{1,300}$/;

const fail = (msg) => {
  throw new ErrorInvalidArgument(msg);
};
const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

function text(value, field, min, max) {
  if (typeof value !== "string") fail(`${field} debe ser texto`);
  const t = value.trim();
  if (t.length < min || t.length > max) {
    fail(`${field} debe tener entre ${min} y ${max} caracteres`);
  }
  return t;
}

function integer(value, field, min, max) {
  if (!Number.isInteger(value) || value < min || value > max) {
    fail(`${field} debe ser un entero entre ${min} y ${max}`);
  }
  return value;
}

function number(value, field, min, max) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < min || value > max) {
    fail(`${field} debe ser un número entre ${min} y ${max}`);
  }
  return value;
}

function date(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    fail("date debe tener formato YYYY-MM-DD");
  }
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    fail("date no es una fecha real");
  }
  return value;
}

function time(value, field) {
  if (typeof value !== "string" || !TIME_RE.test(value)) {
    fail(`${field} debe tener formato HH:mm`);
  }
  return value;
}

function venue(value) {
  if (!isObject(value)) fail("venue debe ser un objeto");
  const out = {
    name: text(value.name, "venue.name", 1, 100),
    address: text(value.address ?? "", "venue.address", 0, 200),
  };
  if (value.placeId !== undefined) {
    if (typeof value.placeId !== "string" || !PLACE_ID_RE.test(value.placeId)) {
      fail("venue.placeId no es válido");
    }
    out.placeId = value.placeId;
  }
  if (value.lat !== undefined) out.lat = number(value.lat, "venue.lat", -90, 90);
  if (value.lng !== undefined) out.lng = number(value.lng, "venue.lng", -180, 180);
  return out;
}

function musicUrl(value) {
  if (typeof value !== "string") fail("music.url debe ser texto");
  if (value === "") return "";
  let url;
  try {
    url = new URL(value);
  } catch {
    fail("music.url no es una URL válida");
  }
  if (url.protocol !== "https:" || !MUSIC_HOSTS.includes(url.hostname)) {
    fail("music.url debe ser un link https de YouTube o Spotify");
  }
  return value;
}

function music(value) {
  if (!isObject(value)) fail("music debe ser un objeto");
  const url = musicUrl(value.url ?? "");
  const startSeconds = integer(value.startSeconds ?? 0, "music.startSeconds", 0, MAX_SECONDS);
  let endSeconds = value.endSeconds ?? null;
  if (endSeconds !== null) {
    endSeconds = integer(endSeconds, "music.endSeconds", 0, MAX_SECONDS);
    if (endSeconds <= startSeconds) fail("music.endSeconds debe ser mayor que startSeconds");
  }
  return { url, startSeconds, endSeconds };
}

const VALIDATORS = {
  childName: (v) => text(v, "childName", 1, 40),
  age: (v) => integer(v, "age", 0, 120),
  headline: (v) => text(v, "headline", 0, 80),
  message: (v) => text(v, "message", 0, 600),
  date,
  startTime: (v) => time(v, "startTime"),
  endTime: (v) => time(v, "endTime"),
  venue,
  music,
};

export default class EventSettings {
  #patch;

  // Valida un cambio parcial: sólo claves conocidas, cada una con su regla
  constructor(patch) {
    if (!isObject(patch)) fail("Se esperaba un objeto con los campos a cambiar");
    const clean = {};
    for (const [key, value] of Object.entries(patch)) {
      if (!Object.hasOwn(VALIDATORS, key)) fail(`Campo desconocido: ${key}`);
      clean[key] = VALIDATORS[key](value);
    }
    this.#patch = clean;
  }

  dto() {
    return { ...this.#patch };
  }
}

// Mezcla en profundidad los defaults con lo guardado (sin escribir nada)
export function withDefaults(stored = {}) {
  const merge = (base, extra) => {
    const out = { ...base };
    for (const [k, v] of Object.entries(extra ?? {})) {
      out[k] = isObject(v) && isObject(base[k]) ? merge(base[k], v) : v;
    }
    return out;
  };
  return merge(DEFAULT_SETTINGS, stored);
}
