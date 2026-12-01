import test from "node:test";
import assert from "node:assert/strict";
import { lessonRule, ruledLessonIds, IDEA_EXTRAS } from "../public/lesson-notes.js";
import { UNIT_DEFINITIONS } from "../public/units.js";
import { seedCatalog } from "../public/content.js";

const mathIds = UNIT_DEFINITIONS.filter((u) => u.subject !== "lenguaje").flatMap((u) => u.lessonIds);

test("cada lección de matemática tiene una sola regla elegida para ella", () => {
  const ruled = ruledLessonIds();
  assert.equal(new Set(ruled).size, ruled.length, "ninguna lección aparece en dos reglas");
  assert.deepEqual(mathIds.filter((id) => !lessonRule(id)), []);
  assert.deepEqual(ruled.filter((id) => !mathIds.includes(id)), [], "solo lecciones que existen");
  // Las reglas de unidad que no correspondían ya no aparecen donde confundían.
  assert.doesNotMatch(lessonRule("porcentajes"), /balanza/);
  assert.doesNotMatch(lessonRule("esfera"), /SOH/);
  assert.doesNotMatch(lessonRule("fracciones-mult"), /nunca se suma/);
});

test("la segunda idea se separa de la idea clave y no se repite en ella", () => {
  const lessons = seedCatalog().lessons;
  for (const [id, extra] of Object.entries(IDEA_EXTRAS)) {
    const lesson = lessons.find((l) => l.id === id);
    assert.ok(lesson, id);
    assert.ok(!lesson.concept.includes(extra.slice(0, 40)), `${id} no repite su «Y además»`);
  }
});
