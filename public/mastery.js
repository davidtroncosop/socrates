// Niveles de dominio por lección, al estilo de un mapa de habilidades:
//   0 Sin empezar · 1 Intentada · 2 Familiar · 3 Competente · 4 Dominada.
// Se calculan con lo que ya guarda el progreso:
//   Intentada:  hay algún intento (o uno ya resumido en el archivo).
//   Familiar:   la lección está completada (también por el diagnóstico).
//   Competente: la terminó con 3 de 4 ejercicios sin ayuda, la aprobó en una
//               prueba de unidad o resolvió un repaso sin ayuda (`proficient`).
//   Dominada:   dominio confirmado en un repaso espaciado (`mastered`).
export const MASTERY_LEVELS = [
  { level: 0, key: "new", label: "Sin empezar" },
  { level: 1, key: "attempted", label: "Intentada" },
  { level: 2, key: "familiar", label: "Familiar" },
  { level: 3, key: "proficient", label: "Competente" },
  { level: 4, key: "mastered", label: "Dominada" },
];

// Ejercicios sin ayuda necesarios al terminar una lección para quedar competente.
export const PROFICIENT_AFTER = 3;

export function masteryOf(state, lessonId) {
  if (state.mastered?.includes(lessonId)) return MASTERY_LEVELS[4];
  if (state.proficient?.includes(lessonId)) return MASTERY_LEVELS[3];
  if (state.completed?.includes(lessonId)) return MASTERY_LEVELS[2];
  if (state.attempts?.some((a) => a.lesson === lessonId) || state.archive?.last?.[lessonId]) return MASTERY_LEVELS[1];
  return MASTERY_LEVELS[0];
}

// Cuántas lecciones hay en cada nivel, de un grupo de lecciones.
export function masteryCounts(state, lessonIds) {
  const counts = [0, 0, 0, 0, 0];
  for (const id of lessonIds) counts[masteryOf(state, id).level]++;
  return counts;
}

// Marca o desmarca una lección como competente (sin repetir).
export function setProficient(state, lessonId, on = true) {
  const list = (state.proficient ?? []).filter((id) => id !== lessonId);
  state.proficient = on ? [...list, lessonId] : list;
  return state;
}

// Cuatro puntos que se llenan según el nivel: ●●○○ es Familiar.
export const masteryDots = (level) => "●".repeat(Math.max(0, level)) + "○".repeat(4 - Math.max(0, level));

// Puntaje de 0 a 100 de un grupo de lecciones, como el «93/100» de un curso:
// cada lección suma según su nivel de dominio, así que terminar da avance y
// afianzar lo terminado lo completa.
export const SCORE_BY_LEVEL = [0, 10, 60, 85, 100];
export function levelScore(state, lessonIds) {
  if (!lessonIds.length) return 0;
  const total = lessonIds.reduce((sum, id) => sum + SCORE_BY_LEVEL[masteryOf(state, id).level], 0);
  return Math.round(total / lessonIds.length);
}
