import test from "node:test";
import assert from "node:assert/strict";
import { masteryOf, masteryCounts, setProficient, masteryDots, MASTERY_LEVELS, levelScore } from "../public/mastery.js";
import { loadState, mergeStates, freshState } from "../public/learning.js";

test("cada lección tiene uno de cinco niveles según lo que muestra el progreso", () => {
  const state = {
    attempts: [{ lesson: "a", correct: false, at: 1 }],
    archive: { last: { b: 5 } },
    completed: ["c", "d", "e"],
    proficient: ["d", "e"],
    mastered: ["e"],
  };
  assert.equal(masteryOf(state, "z").key, "new");
  assert.equal(masteryOf(state, "a").key, "attempted");
  assert.equal(masteryOf(state, "b").key, "attempted", "un intento ya resumido también cuenta");
  assert.equal(masteryOf(state, "c").key, "familiar");
  assert.equal(masteryOf(state, "d").key, "proficient");
  assert.equal(masteryOf(state, "e").key, "mastered");
  assert.deepEqual(masteryCounts(state, ["z", "a", "c", "d", "e"]), [1, 1, 1, 1, 1]);
  assert.deepEqual(MASTERY_LEVELS.map((m) => masteryDots(m.level)), ["○○○○", "●○○○", "●●○○", "●●●○", "●●●●"]);
});

test("competente se marca y se desmarca sin repetir", () => {
  const s = { proficient: ["a"] };
  setProficient(s, "a");
  setProficient(s, "b");
  assert.deepEqual(s.proficient, ["a", "b"]);
  setProficient(s, "a", false);
  assert.deepEqual(s.proficient, ["b"]);
});

test("lo competente se guarda, se limpia y se sincroniza con el dispositivo más reciente", () => {
  const lessons = [{ id: "a" }, { id: "b" }];
  const storage = new Map([["k", JSON.stringify({ ...freshState(), proficient: ["a", "a", "borrada"] })]]);
  const loaded = loadState({ getItem: (k) => storage.get(k) ?? null }, lessons, "k");
  assert.deepEqual(loaded.proficient, ["a"]);
  const older = { ...freshState(), proficient: ["a", "b"], attempts: [{ lesson: "a", correct: true, at: 1 }] };
  const newer = { ...freshState(), proficient: ["b"], attempts: [{ lesson: "a", correct: false, at: 2 }] };
  assert.deepEqual(mergeStates(older, newer).proficient, ["b"], "un repaso fallido en otro dispositivo baja el nivel");
});

test("el puntaje del nivel va de 0 a 100 según el dominio de sus lecciones", () => {
  const state = { attempts: [{ lesson: "a", correct: false, at: 1 }], completed: ["b", "c", "d"], proficient: ["c", "d"], mastered: ["d"] };
  assert.equal(levelScore(state, []), 0);
  assert.equal(levelScore(state, ["z"]), 0);
  assert.equal(levelScore(state, ["d"]), 100);
  assert.equal(levelScore(state, ["a", "b", "c", "d"]), Math.round((10 + 60 + 85 + 100) / 4));
});
