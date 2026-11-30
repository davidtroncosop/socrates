import test from "node:test";
import assert from "node:assert/strict";
import { SKILL_GRAPH, prerequisitesOf, remedyFor } from "../public/skills.js";
import { seedCatalog } from "../public/content.js";

const mathIds = seedCatalog()
  .lessons.filter((l) => l.subject !== "lenguaje")
  .map((l) => l.id);

test("el mapa de habilidades cubre todas las lecciones de matemática, sin referencias rotas", () => {
  assert.deepEqual(mathIds.filter((id) => !(id in SKILL_GRAPH)), [], "lecciones sin entrada en el mapa");
  assert.deepEqual(Object.keys(SKILL_GRAPH).filter((id) => !mathIds.includes(id)), [], "entradas que no son lecciones");
  for (const [id, prereqs] of Object.entries(SKILL_GRAPH))
    for (const p of prereqs) {
      assert.ok(mathIds.includes(p), `${id} pide «${p}», que no existe`);
      assert.notEqual(p, id, `${id} no puede pedirse a sí misma`);
    }
});

test("el mapa no tiene ciclos", () => {
  const state = {};
  const visit = (id, path) => {
    if (state[id] === "done") return;
    assert.notEqual(state[id], "open", `ciclo: ${[...path, id].join(" → ")}`);
    state[id] = "open";
    for (const p of SKILL_GRAPH[id]) visit(p, [...path, id]);
    state[id] = "done";
  };
  for (const id of Object.keys(SKILL_GRAPH)) visit(id, []);
});

test("las habilidades previas van de la más cercana a la más lejana", () => {
  const path = prerequisitesOf("ecuaciones-fracciones");
  assert.deepEqual(path.slice(0, 2), ["combinadas", "fracciones-suma"]);
  assert.ok(path.includes("both"), "incluye lo indirecto");
  assert.ok(path.indexOf("both") > path.indexOf("combinadas"));
});

test("el repaso sigue al error cuando apunta a una habilidad del camino", () => {
  const nothing = { completed: [], mastered: [] };
  // Un error de fracciones en ecuaciones con fracciones lleva a sumar fracciones.
  assert.equal(remedyFor("ecuaciones-fracciones", "Busca el mínimo común denominador.", nothing), "fracciones-suma");
  // Un error de signos lleva a la lección de signos más cercana, aunque no sea
  // un requisito directo.
  assert.equal(remedyFor("ecuaciones-fracciones", "Tu resultado tiene el signo contrario.", nothing), "signs");
  // Si el error apunta a algo fuera del camino, se usa la habilidad directa.
  assert.equal(remedyFor("base-area", "Revisa el signo.", nothing), "base-multiplicar");
  // Lo dominado no se vuelve a repasar: si ya domina sumar fracciones, un error
  // de denominadores lleva a la siguiente habilidad de fracciones del camino.
  assert.equal(remedyFor("ecuaciones-fracciones", "Revisa el denominador.", { completed: ["fracciones-suma"], mastered: ["fracciones-suma"] }), "base-fracciones-equivalentes");
  // Sin pista en el error: la habilidad directa que todavía no completa.
  assert.equal(remedyFor("ecuaciones-fracciones", "", { completed: ["combinadas"], mastered: [] }), "fracciones-suma");
  // Si todo está dominado, no hay repaso.
  assert.equal(remedyFor("base-numeros-mil", "", { completed: ["base-valor-posicional"], mastered: ["base-valor-posicional"] }), null);
  assert.equal(remedyFor("base-valor-posicional", "", nothing), null, "sin habilidades previas");
});
