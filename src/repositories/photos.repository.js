import { photosDao } from "../dao/photos.dao.mg.js";
import { DefaultRepository } from "./DefaultRepository.js";

export const photosRepository = new DefaultRepository(photosDao);
