import * as dotenv from "dotenv";

dotenv.config({
  path: "src/config/.env",
});

//server
const PORT = process.env.PORT || 8080;

// Orígenes permitidos, separados por coma. Vacío = cualquiera.
const corsList = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);
const CORS_ORIGIN = corsList.length ? corsList : "*";

//DDBB
const MONGODB_CNX_STR =
  process.env.MONGODB_CNX_STR || "mongodb://127.0.0.1:27017/Astros";

//auth
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const JWT_SECRET = process.env.JWT_SECRET;

if (!ADMIN_PASSWORD || !JWT_SECRET) {
  throw new Error(
    "Faltan variables de entorno obligatorias: definí ADMIN_PASSWORD y JWT_SECRET en src/config/.env o en el entorno."
  );
}

//Google Places (opcional)
const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY || "";

export {
  PORT,
  MONGODB_CNX_STR,
  ADMIN_PASSWORD,
  JWT_SECRET,
  GOOGLE_MAPS_API_KEY,
  CORS_ORIGIN,
};
