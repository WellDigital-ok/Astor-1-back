import { Router } from "express";
import multer from "multer";
import { asyncHandler as ah } from "../../utils/asyncHandler.js";
import { requireAdmin } from "../../mid/auth.js";
import { ErrorInvalidArgument } from "../../models/error/errors.model.js";
import {
  handleDelete,
  handleImage,
  handleOrder,
  handlePatch,
  handlePost,
} from "../../controllers/api/controller.photos.js";

const MAX_FILE_BYTES = 15 * 1024 * 1024;
const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "image/heic",
  "image/heif",
];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_BYTES, files: 1 },
  fileFilter: (req, file, cb) =>
    ALLOWED_TYPES.includes(file.mimetype)
      ? cb(null, true)
      : cb(new ErrorInvalidArgument("Formato no soportado, subí una imagen JPG, PNG o WebP")),
});

export const photosRouter = Router();

photosRouter.get("/:id/image", ah(handleImage));
photosRouter.post("/", requireAdmin, upload.single("file"), ah(handlePost));
photosRouter.put("/order", requireAdmin, ah(handleOrder));
photosRouter.patch("/:id", requireAdmin, ah(handlePatch));
photosRouter.delete("/:id", requireAdmin, ah(handleDelete));
