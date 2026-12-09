import test from "node:test";
import assert from "node:assert/strict";
import { lessonRule, ruledLessonIds, IDEA_EXTRAS } from "../public/lesson-notes.js";
import { UNIT_DEFINITIONS } from "../public/units.js";
import { seedCatalog } from "../public/content.js";

const allIds = UNIT_DEFINITIONS.flatMap((u) => u.lessonIds);
const langIds = UNIT_DEFINITIONS.filter((u) => u.subject === "lenguaje").flatMap((u) => u.lessonIds);

test("cada una de las 190 lecciones (matemática y lenguaje) tiene una regla propia, precisa y sin descalces", () => {
  const ruled = ruledLessonIds();
  const catalogIds = seedCatalog().lessons.map((l) => l.id);
  assert.equal(new Set(ruled).size, ruled.length, "ninguna lección aparece en dos reglas");
  assert.deepEqual(allIds.filter((id) => !lessonRule(id)), [], "todas las lecciones en unidades tienen regla");
  assert.deepEqual(catalogIds.filter((id) => !lessonRule(id)), [], "todas las lecciones del catálogo tienen regla");
  assert.deepEqual(ruled.filter((id) => !allIds.includes(id)), [], "solo lecciones que existen");

  // Ninguna regla vacía, sin códigos MINEDUC y ningún bucket sobregeneralizado (> 5 lecciones).
  const byRule = new Map();
  for (const id of ruled) {
    const rule = lessonRule(id);
    assert.equal(typeof rule, "string", `${id} tiene regla string`);
    assert.ok(rule.trim().length >= 25, `${id} tiene regla sustantiva`);
    assert.doesNotMatch(rule, /\b(OA\s*\d+|MA\d{2}|LE\d{2})\b/, `${id} sin códigos MINEDUC`);
    (byRule.get(rule) || byRule.set(rule, []).get(rule)).push(id);
  }
  const oversized = [...byRule.entries()].filter(([, ids]) => ids.length > 5);
  assert.deepEqual(oversized, [], "ningún bucket de regla supera 5 lecciones");

  // Cada una de las 10 lecciones de Lenguaje tiene una regla distinta y específica.
  assert.equal(langIds.length, 10);
  assert.equal(new Set(langIds.map((id) => lessonRule(id))).size, 10, "las 10 de Lenguaje tienen reglas únicas");

  // Sin descalces conocidos (ni los originales ni los 7 buckets desdoblados).
  assert.doesNotMatch(lessonRule("porcentajes"), /balanza/);
  assert.doesNotMatch(lessonRule("esfera"), /SOH/);
  assert.doesNotMatch(lessonRule("fracciones-mult"), /nunca se suma/);
  assert.match(lessonRule("jerarquia-mult"), /Abre primero las cajas/);
  assert.doesNotMatch(lessonRule("racionales-propiedades"), /Abre primero las cajas/);
  assert.match(lessonRule("pitagoras"), /hipotenusa/i);
  assert.doesNotMatch(lessonRule("pitagoras"), /cubitos/);
  assert.doesNotMatch(lessonRule("geometria-analitica"), /cubitos|borde/);
  assert.match(lessonRule("sueldo-impuestos"), /líquido/i);
  assert.match(lessonRule("ipc-uf"), /UF/);
  assert.match(lessonRule("probabilidad-sociedad"), /titulares|riesgo/i);
  assert.match(lessonRule("variacion-porcentual"), /100 %/);
  assert.match(lessonRule("recta-pendiente"), /Pendiente/);
  assert.match(lessonRule("sistemas-metodos"), /paralelas/);
  assert.match(lessonRule("rectas-ax-by"), /x = 0/);
  assert.match(lessonRule("base-division-resto"), /resto/i);
  assert.match(lessonRule("base-cero-uno"), /dividas por 0/i);
  assert.match(lessonRule("base-calendario"), /semana/i);
  assert.match(lessonRule("binomial"), /combinaciones|órdenes/i);
});

test("la segunda idea se separa de la idea clave y no se repite en ella", () => {
  const lessons = seedCatalog().lessons;
  for (const [id, extra] of Object.entries(IDEA_EXTRAS)) {
    const lesson = lessons.find((l) => l.id === id);
    assert.ok(lesson, id);
    assert.ok(!lesson.concept.includes(extra.slice(0, 40)), `${id} no repite su «Y además»`);
  }
});
