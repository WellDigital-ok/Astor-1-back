import { settingsDao } from "../dao/settings.dao.mg.js";

export const settingsRepository = {
  get: () => settingsDao.get(),
  save: (patch) => settingsDao.save(patch),
};
