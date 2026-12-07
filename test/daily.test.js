import test from "node:test";
import assert from "node:assert/strict";
import { buildDailyPlan, xpToday, canConfirm, scheduleReview } from "../public/daily.js";
import { seedCatalog } from "../public/content.js";

const lessons = seedCatalog().lessons;
const now = Date.UTC(2026, 8, 23, 15);
const DAY = 86400000;
const base = { version: 1, diagnosed: true, completed: [], mastered: [], attempts: [], notes: [], reviews: [] };

test("nothing to practice until a lesson is completed", () => {
  assert.deepEqual(buildDailyPlan({ lessons, state: base, now }), []);
});

test("due reviews come first, then the weakest skills, then recall", () => {
  const state = {
    ...base,
    completed: ["equations", "signs", "enteros", "semejantes", "lectura-narraciones"],
    reviews: [
      { lesson: "lectura-narraciones", due: now - 1000 },
      { lesson: "semejantes", due: now + DAY },
    ],
    attempts: [
      { lesson: "signs", correct: false, at: now - DAY },
      { lesson: "signs", correct: false, at: now - DAY },
      { lesson: "enteros", correct: false, at: now - DAY },
      { lesson: "enteros", correct: true, at: now - DAY },
      { lesson: "equations", correct: true, at: now - 5 * DAY },
      { lesson: "equations", correct: true, at: now - 5 * DAY },
    ],
  };
  const plan = buildDailyPlan({ lessons, state, now });
  // 10 ejercicios: el repaso vencido (lectura pide dos), lo que más cuesta
  // (dos por lección) y el resto, recuerdo.
  assert.equal(plan.length, 10);
  const of = (origin) => plan.filter((i) => i.origin === origin).map((i) => i.lesson.id);
  assert.deepEqual(of("review"), ["lectura-narraciones", "lectura-narraciones"], "reading reviews ask two questions");
  assert.deepEqual(of("weak").sort(), ["enteros", "enteros", "signs", "signs"]);
  assert.equal(of("recall").length, 4);
  assert.equal(plan[0].origin, "review", "lo que toca repasar va primero");
  // Intercalado: nunca dos seguidos de la misma lección.
  for (let i = 1; i < plan.length; i++) assert.notEqual(plan[i].lesson.id, plan[i - 1].lesson.id);
  assert.ok(!plan.some((i) => i.lesson.id === "semejantes" && i.origin === "review"), "future reviews wait");
  for (const { question } of plan) assert.ok(question.length >= 5 && Number.isFinite(question[1]));
});

test("a single completed lesson still gives a short varied session", () => {
  const plan = buildDailyPlan({ lessons, state: { ...base, completed: ["equations"] }, now });
  assert.equal(plan.length, 3);
  assert.equal(new Set(plan.map((i) => i.question[0])).size, 3);
});

test("today's XP and mastery eligibility", () => {
  const state = {
    ...base,
    completed: ["equations"],
    attempts: [
      { lesson: "equations", correct: true, at: now - 60000 },
      { lesson: "equations", correct: false, at: now - 30000 },
      { lesson: "equations", correct: true, at: now - 3 * DAY },
    ],
  };
  assert.equal(xpToday(state, now), 10);
  assert.equal(canConfirm(state, "equations", now), false);
  assert.equal(canConfirm({ ...state, attempts: state.attempts.slice(2) }, "equations", now), true);
  assert.equal(canConfirm(state, "signs", now), false);
});

test("los repasos se espacian: 1, 3, 7, 14 y 30 días; con ayuda vuelven a mañana", () => {
  const state = { ...base, reviews: [] };
  const days = () => Math.round((state.reviews[0].due - now) / DAY);
  scheduleReview(state, "equations", { start: true, now });
  assert.equal(days(), 1);
  for (const expected of [3, 7, 14, 30, 30]) {
    scheduleReview(state, "equations", { success: true, now });
    assert.equal(days(), expected);
  }
  scheduleReview(state, "equations", { success: false, now });
  assert.equal(days(), 1);
  assert.equal(state.reviews.length, 1);
});
