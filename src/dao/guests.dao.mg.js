import mongoose from "mongoose";
import { DaoMongoose } from "./defaultDaoMongoose.js";

export const SchemaGuests = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    lastName: { type: String },
    groupId: { type: String }, // familia que confirmó junta (los viejos no lo tienen)
  },
  { versionKey: false, timestamps: true }
);

const guestsModel = mongoose.model("guests", SchemaGuests);

export const nmg = new DaoMongoose(guestsModel);
