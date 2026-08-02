import { test } from "node:test";
import assert from "node:assert/strict";
import { displayOrder } from "./tasks.js";

test("les tâches actives précèdent les tâches complétées", () => {
  const list = [
    { id: "1", text: "a", completed: true, rank: 1 },
    { id: "2", text: "b", completed: false, rank: 2 },
  ];

  const result = displayOrder(list);

  assert.deepEqual(
    result.map((task) => task.id),
    ["2", "1"],
  );
});

test("chaque groupe est trié par rang croissant", () => {
  const list = [
    { id: "1", text: "a", completed: false, rank: 3 },
    { id: "2", text: "b", completed: false, rank: 1 },
    { id: "3", text: "c", completed: true, rank: 5 },
    { id: "4", text: "d", completed: true, rank: 2 },
  ];

  const result = displayOrder(list);

  assert.deepEqual(
    result.map((task) => task.id),
    ["2", "1", "4", "3"],
  );
});

test("une liste vide reste vide", () => {
  assert.deepEqual(displayOrder([]), []);
});

test("ne modifie pas la liste reçue", () => {
  const list = [
    { id: "1", text: "a", completed: false, rank: 2 },
    { id: "2", text: "b", completed: false, rank: 1 },
  ];
  const copy = list.map((task) => ({ ...task }));

  displayOrder(list);

  assert.deepEqual(list, copy);
});
