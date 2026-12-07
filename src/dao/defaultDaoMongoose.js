import { ErrorNotFound } from "../models/error/errors.model.js";

function toPojo(object) {
  return JSON.parse(JSON.stringify(object));
}

export class DaoMongoose {
  #modelDb;
  constructor(mongooseModel) {
    this.#modelDb = mongooseModel;
  }

  async add(element) {
    const pojo = toPojo(await this.#modelDb.create(element));
    delete pojo._id;
    return pojo;
  }

  async findOne(condition) {
    const serched = await this.#modelDb
      .findOne(condition)
      .select({ _id: 0 })
      .lean();
    if (!serched) throw new ErrorNotFound("No encontrado");
    return serched;
  }

  async findOneById(condition) {
    const serched = await this.#modelDb
      .findOne({ id: condition })
      .select({ _id: 0 })
      .lean();
    if (!serched) throw new ErrorNotFound("No encontrado");
    return serched;
  }

  // options: { sort, exclude } — exclude es una proyección de exclusión, ej. { data: 0 }
  async findMany(condition, { sort, exclude } = {}) {
    let query = this.#modelDb.find(condition).select({ _id: 0, ...exclude });
    if (sort) query = query.sort(sort);
    return query.lean();
  }

  async updateOne(condition, data) {
    const updater = await this.#modelDb
      .findOneAndUpdate({ id: condition }, data, {
        new: true,
        projection: { _id: 0 },
      })
      .lean();
    if (!updater) throw new ErrorNotFound("No encontrado");
    delete updater._id;
    return updater;
  }

  async updateMany(condition, data) {
    await this.#modelDb.updateMany(condition, data);
  }

  async deleteOne(condition) {
    const deleted = await this.#modelDb
      .findOneAndDelete({ id: condition }, { projection: { _id: 0 } })
      .lean();
    if (!deleted) throw new ErrorNotFound("No encontrado");
    delete deleted._id;
    return deleted;
  }

  async deleteMany(condition) {
    await this.#modelDb.deleteMany(condition);
  }
}
