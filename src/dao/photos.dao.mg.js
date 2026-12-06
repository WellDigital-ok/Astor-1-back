import mongoose from "mongoose";
import { DaoMongoose } from "./defaultDaoMongoose.js";

export const SchemaPhotos = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    caption: { type: String, default: "" },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    order: { type: Number, required: true },
    data: { type: Buffer, required: true }, // WebP ya procesado
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

const photosModel = mongoose.model("photos", SchemaPhotos);

export const photosDao = new DaoMongoose(photosModel);
