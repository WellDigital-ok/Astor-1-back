import mongoose from "mongoose";

const SETTINGS_KEY = "event";

const SchemaSettings = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    data: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { versionKey: false, minimize: false }
);

const settingsModel = mongoose.model("settings", SchemaSettings);

// Un único documento con los ajustes del evento
export const settingsDao = {
  async get() {
    const doc = await settingsModel.findOne({ key: SETTINGS_KEY }).lean();
    return doc?.data ?? {};
  },

  // Pisa sólo las claves del patch (upsert por la clave fija)
  async save(patch) {
    const $set = Object.fromEntries(
      Object.entries(patch).map(([k, v]) => [`data.${k}`, v])
    );
    const doc = await settingsModel
      .findOneAndUpdate(
        { key: SETTINGS_KEY },
        { $set },
        { new: true, upsert: true }
      )
      .lean();
    return doc.data;
  },
};
