import test from "node:test";
import assert from "node:assert/strict";
import { DaoMongoose } from "../src/dao/defaultDaoMongoose.js";

// Modelo falso que registra cómo se arma la consulta
function fakeModel() {
  const calls = {};
  const query = {
    select(p) { calls.select = p; return query; },
    sort(s) { calls.sort = s; return query; },
    lean() { return Promise.resolve([]); },
  };
  return { calls, model: { find(c) { calls.find = c; return query; } } };
}

test("findMany aplica sort y exclude (el orden de las fotos depende de esto)", async () => {
  const { calls, model } = fakeModel();
  await new DaoMongoose(model).findMany({}, { sort: { order: 1 }, exclude: { data: 0 } });
  assert.deepEqual(calls.sort, { order: 1 });
  assert.deepEqual(calls.select, { _id: 0, data: 0 });
});

test("findMany sin opciones sigue ocultando _id y no ordena", async () => {
  const { calls, model } = fakeModel();
  await new DaoMongoose(model).findMany({ a: 1 });
  assert.deepEqual(calls.find, { a: 1 });
  assert.deepEqual(calls.select, { _id: 0 });
  assert.equal(calls.sort, undefined);
});
