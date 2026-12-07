// «Práctica del día»: una sesión corta que mezcla lo que toca repasar, lo que
// más cuesta y un recuerdo de lo ya aprendido. Solo lecciones completadas: lo
// nuevo se aprende en su lección, con la explicación inicial.
import { getSubject } from "./learning.js";
import { generateQuestions } from "./generators.js";

const DAY = 86400000;
export const XP_PER_CORRECT = 10;
export const GOALS = [
  { xp: 30, label: "Relajada", minutes: 5 },
  { xp: 50, label: "Regular", minutes: 10 },
  { xp: 80, label: "Intensa", minutes: 15 },
];
export const DEFAULT_GOAL = 50;
const MIN_SIZE = 3;
// Tamaño de la práctica del día: más ejercicios y mezclados (la práctica
// intercalada mejora el recuerdo a semanas; Rohrer et al., 2020).
export const DAILY_SIZE = 10;

// Repaso espaciado: cada repaso resuelto sin ayuda aleja el siguiente
// (1, 3, 7, 14 y 30 días); con ayuda, vuelve a mañana. Repartir la práctica
// rinde más que repetir mucho de una vez (Rohrer y Taylor, 2006).
export const REVIEW_DAYS = [1, 3, 7, 14, 30];
// Confirmar el dominio deja el siguiente repaso a 7 días o más (minStep 2).
export function scheduleReview(state, lessonId, { success = false, start = false, step, minStep = 0, now = Date.now() } = {}) {
  const prev = state.reviews.find((r) => r.lesson === lessonId);
  const next = Math.max(
    minStep,
    step ?? (start ? 0 : success ? Math.min((prev?.step ?? 0) + 1, REVIEW_DAYS.length - 1) : 0),
  );
  state.reviews = state.reviews.filter((r) => r.lesson !== lessonId);
  state.reviews.push({ lesson: lessonId, due: now + REVIEW_DAYS[next] * DAY, step: next });
  return next;
}

const dayKey = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};

// XP de hoy según la hora local del dispositivo.
export function xpToday(state, now = Date.now()) {
  const today = dayKey(now);
  return (
    state.attempts.filter((a) => a.correct && dayKey(a.at) === today).length *
    XP_PER_CORRECT
  );
}

// Confirmar dominio exige que la última práctica de la lección tenga 24 h.
export const canConfirm = (state, lessonId, now = Date.now()) =>
  state.completed.includes(lessonId) &&
  state.attempts
    .filter((a) => a.lesson === lessonId)
    .every((a) => a.at <= now - DAY);

// Un repaso son 3 ejercicios: uno de aplicación y dos de desafío.
export const REVIEW_LEVELS = [2, 3, 3];
function reviewQuestions(lesson, rng) {
  return (
    generateQuestions(lesson.id, REVIEW_LEVELS, rng) ??
    (getSubject(lesson) === "lenguaje"
      ? [lesson.review, lesson.questions[3]]
      : [lesson.review])
  );
}
const practiceQuestion = (lesson, level, rng) =>
  generateQuestions(lesson.id, [level], rng)?.[0] ?? lesson.questions[level];

export function buildDailyPlan({ lessons, state, now = Date.now(), rng = Math.random, size = DAILY_SIZE }) {
  const byId = new Map(lessons.map((l) => [l.id, l]));
  const done = state.completed.filter((id) => byId.has(id));
  const items = [];
  const used = new Set();
  const add = (lesson, question, origin) => items.push({ lesson, question, origin });

  // 1. Repasos vencidos (máximo dos lecciones); pueden confirmar dominio.
  for (const r of state.reviews
    .filter((r) => r.due <= now && byId.has(r.lesson))
    .sort((a, b) => a.due - b.due)
    .slice(0, 2)) {
    const lesson = byId.get(r.lesson);
    used.add(lesson.id);
    for (const q of reviewQuestions(lesson, rng)) add(lesson, q, "review");
  }

  // 2. Lo que más cuesta: más errores en los últimos 14 días.
  const recent = state.attempts.filter((a) => a.at >= now - 14 * DAY);
  const errorRate = (id) => {
    const tries = recent.filter((a) => a.lesson === id);
    return tries.length >= 2 ? tries.filter((a) => !a.correct).length / tries.length : 0;
  };
  // Dos ejercicios por lección (más peso a lo que cuesta), hasta 3 lecciones.
  for (const id of done
    .filter((id) => !used.has(id) && errorRate(id) > 0)
    .sort((a, b) => errorRate(b) - errorRate(a))
    .slice(0, 3)) {
    used.add(id);
    for (const level of [1, 2]) if (items.length < size) add(byId.get(id), practiceQuestion(byId.get(id), level, rng), "weak");
  }

  // 3. Recuerdo: lo practicado hace más tiempo.
  const lastSeen = (id) =>
    Math.max(
      state.archive?.last?.[id] ?? 0,
      ...state.attempts.filter((a) => a.lesson === id).map((a) => a.at),
    );
  const pool = done.filter((id) => !used.has(id)).sort((a, b) => lastSeen(a) - lastSeen(b));
  for (const level of [1, 2, 0])
    for (const id of pool)
      if (items.length < size) add(byId.get(id), practiceQuestion(byId.get(id), level, rng), "recall");
  // Con pocas lecciones, al menos 3 ejercicios aunque se repita una lección.
  for (const level of [1, 2])
    for (const id of done)
      if (items.length < MIN_SIZE) add(byId.get(id), practiceQuestion(byId.get(id), level, rng), "recall");

  // Intercalado: que no salgan seguidos los ejercicios de una misma lección.
  return interleave(items);
}

function interleave(items) {
  const out = [];
  const rest = [...items];
  while (rest.length) {
    const i = rest.findIndex((x) => x.lesson.id !== out.at(-1)?.lesson.id);
    out.push(rest.splice(i === -1 ? 0 : i, 1)[0]);
  }
  return out;
}
