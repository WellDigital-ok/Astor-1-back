import { parseGuestsPayload } from "../../models/entities/Guests.model.js";
import { guestsRepository } from "../../repositories/guests.repository.js";
import { ErrorInvalidArgument } from "../../models/error/errors.model.js";

// POST /list (público): RSVP, crea los invitados en orden
export async function handlePost(req, res) {
  const guests = parseGuestsPayload(req.body);
  const created = [];
  for (const guest of guests) {
    created.push(await guestsRepository.add(guest));
  }
  res.status(201).json(created);
}

// GET /list (admin)
export async function handleGet(req, res) {
  const guests = await guestsRepository.findMany({}, { sort: { createdAt: 1 } });
  res.json(guests);
}

// DELETE /list/:id (admin)
export async function handleDelete(req, res) {
  await guestsRepository.deleteOne(req.params.id);
  res.status(204).end();
}

// DELETE /list?confirm=true (admin): vacía la lista
export async function handleDeleteAll(req, res) {
  if (req.query.confirm !== "true") {
    throw new ErrorInvalidArgument("Para vaciar la lista agregá ?confirm=true");
  }
  const deleted = await guestsRepository.deleteMany({});
  res.json({ deleted });
}
