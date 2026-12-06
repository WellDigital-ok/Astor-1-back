import sharp from "sharp";
import { Uid } from "../../utils/UiD.js";
import { photosRepository } from "../../repositories/photos.repository.js";
import {
  MAX_PHOTOS,
  parseCaption,
  parseOrderIds,
} from "../../models/entities/Photo.model.js";
import { ErrorInvalidArgument } from "../../models/error/errors.model.js";

const NO_BINARY = { data: 0 };
const toPublic = ({ id, caption, width, height }) => ({ id, caption, width, height });

async function toWebp(buffer) {
  try {
    return await sharp(buffer)
      .rotate()
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer({ resolveWithObject: true });
  } catch {
    throw new ErrorInvalidArgument("No se pudo leer la imagen, probá con JPG o PNG");
  }
}

// GET /photos/:id/image (público)
export async function handleImage(req, res) {
  const photo = await photosRepository.findOneById(req.params.id);
  // lean() devuelve el Buffer envuelto en un Binary de BSON
  const { data } = photo;
  const bytes = Buffer.isBuffer(data) ? data : data.buffer.subarray(0, data.position);
  res
    .set("Content-Type", "image/webp")
    .set("Cache-Control", "public, max-age=31536000, immutable")
    .send(Buffer.from(bytes));
}

// POST /photos (admin)
export async function handlePost(req, res) {
  if (!req.file) throw new ErrorInvalidArgument("Falta el archivo en el campo 'file'");
  const caption = parseCaption(req.body.caption);

  const photos = await photosRepository.findMany({}, { exclude: NO_BINARY });
  if (photos.length >= MAX_PHOTOS) {
    throw new ErrorInvalidArgument(`Se alcanzó el máximo de ${MAX_PHOTOS} fotos`);
  }
  const order = photos.reduce((max, p) => Math.max(max, p.order), 0) + 1;

  const { data, info } = await toWebp(req.file.buffer);
  const created = await photosRepository.add({
    id: Uid(),
    caption,
    width: info.width,
    height: info.height,
    order,
    data,
  });
  res.status(201).json(toPublic(created));
}

// PATCH /photos/:id (admin)
export async function handlePatch(req, res) {
  await photosRepository.updateOne(req.params.id, {
    caption: parseCaption(req.body?.caption),
  });
  res.status(204).end();
}

// PUT /photos/order (admin)
export async function handleOrder(req, res) {
  const ids = parseOrderIds(req.body);
  await Promise.all(ids.map((id, order) => photosRepository.updateOne(id, { order })));
  res.status(204).end();
}

// DELETE /photos/:id (admin)
export async function handleDelete(req, res) {
  await photosRepository.deleteOne(req.params.id);
  res.status(204).end();
}
