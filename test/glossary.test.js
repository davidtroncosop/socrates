import test from "node:test";
import assert from "node:assert/strict";
import { SECTION_TERMS, sectionTerms, lessonTerms, termOf } from "../public/glossary.js";
import { UNIT_DEFINITIONS } from "../public/units.js";
import { seedCatalog } from "../public/content.js";
import { solvedIn } from "../public/generators.js";

const byId = new Map(seedCatalog().lessons.map((l) => [l.id, l]));
const mathUnits = UNIT_DEFINITIONS.filter((u) => u.subject === "matematica");

test("cada sección de matemática parte con sus palabras clave, cortas y con ejemplo", () => {
  for (const u of mathUnits) {
    const terms = sectionTerms(u.id);
    assert.ok(terms.length >= 5, `${u.id}: al menos 5 palabras`);
    assert.equal(terms.length, SECTION_TERMS[u.id].length, `${u.id}: todas las palabras existen`);
    assert.equal(new Set(terms.map((t) => t.key)).size, terms.length, `${u.id}: sin repetir`);
    for (const t of terms) {
      assert.ok(t.def.split(/\s+/).length <= 45, `${t.key}: definición corta`);
      assert.ok(t.example.length > 5, `${t.key}: tiene ejemplo`);
      assert.doesNotMatch(t.def + t.example, /undefined|NaN/);
    }
  }
  assert.deepEqual(Object.keys(SECTION_TERMS).filter((id) => !mathUnits.some((u) => u.id === id)), [], "solo secciones que existen");
  assert.equal(termOf("radio").example, "En una pizza de 30 cm de ancho, el radio mide 15 cm.");
  assert.equal(termOf("no-existe"), null);
});

test("ninguna tarjeta de palabras regala un ejercicio de su sección", () => {
  for (const u of mathUnits)
    for (const t of sectionTerms(u.id))
      for (const id of u.lessonIds) {
        const l = byId.get(id);
        for (const q of [...l.questions, l.review]) assert.equal(solvedIn(`${t.def} ${t.example}`, q), false, `${t.key} resuelve «${q[0]}» (${id})`);
      }
});

test("cada lección encuentra las palabras de su sección que usa, sin tildes y en plural", () => {
  const words = (unit, text) => lessonTerms(unit, text).map((t) => t.key);
  assert.deepEqual(words("unit-math-3-2", "Radio, perímetro y área de los círculos"), ["area", "perimetro", "circulo", "radio"]);
  assert.ok(words("unit-math-base-2", "Multiplicar con atajos").includes("multiplicacion"));
  assert.ok(words("unit-math-4-2", "La pendiente de una función afín").includes("pendiente"));
  assert.deepEqual(words("unit-math-3-2", "Nada que ver"), []);
  assert.deepEqual(words("no-existe", "radio"), []);
});
