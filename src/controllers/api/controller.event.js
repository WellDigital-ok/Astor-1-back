import EventSettings, { withDefaults } from "../../models/entities/EventSettings.model.js";
import { settingsRepository } from "../../repositories/settings.repository.js";
import { photosRepository } from "../../repositories/photos.repository.js";

// GET /event (público): ajustes + fotos sin binarios
export async function handleGet(req, res) {
  const [stored, photos] = await Promise.all([
    settingsRepository.get(),
    photosRepository.findMany({}, { sort: { order: 1 }, exclude: { data: 0 } }),
  ]);
  res.json({
    settings: withDefaults(stored),
    photos: photos.map(({ id, caption, width, height }) => ({ id, caption, width, height })),
  });
}

// PUT /event (admin): cambio parcial, devuelve los ajustes completos
export async function handlePut(req, res) {
  const patch = new EventSettings(req.body).dto();
  const stored = Object.keys(patch).length
    ? await settingsRepository.save(patch)
    : await settingsRepository.get();
  res.json(withDefaults(stored));
}
