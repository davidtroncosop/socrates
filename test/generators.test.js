import test from "node:test";
import assert from "node:assert/strict";
import { generators, generateQuestions, freshQuestions, lessonSources, polish, solvedIn } from "../public/generators.js";
import { validateCatalog } from "../public/content.js";

// Solo para pruebas: convierte la notación escolar a JavaScript y evalúa.
const SUP_MAP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };
const js = (expr) =>
  expr
    .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, (s) => `**(${[...s].map((c) => SUP_MAP[c]).join("")})`)
    .replace(/−/g, "-")
    .replace(/[·×]/g, "*")
    .replace(/÷/g, "/")
    .replace(/\^/g, "**")
    .replace(/\[/g, "(")
    .replace(/\]/g, ")")
    .replace(/(\d)\s*(x|\()/g, "$1*$2")
    .replace(/\)\s*\(/g, ")*(")
    .replace(/(^|[^\w)])-x/g, "$1-1*x");
const evaluate = (expr, x) => Function("x", `return (${js(expr)});`)(x);

// Preguntas de las bases escritas con palabras.
function baseAnswer(expr, id, prompt) {
  let m;
  if (["razones", "fracciones-mixtos", "decimales-mult", "patrones", "expresiones", "angulos", "area-superficie", "graficos"].includes(id)) {
    const answer = lote3Answer(expr, id);
    assert.notEqual(answer, null, `${id}: sin cálculo para «${expr}»`);
    return answer;
  }
  if (LOTE17.includes(id)) {
    const answer = lote17Answer(expr, id);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return Math.round(answer * 1e9) / 1e9;
  }
  if (LOTE16.includes(id)) {
    const answer = lote16Answer(expr, id);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return Math.round(answer * 1e9) / 1e9;
  }
  if (LOTE15.includes(id)) {
    const answer = lote15Answer(expr, id);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return answer;
  }
  if (LOTE14.includes(id)) {
    const answer = lote14Answer(expr, id);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return Math.round(answer * 1e9) / 1e9;
  }
  if (LOTE13.includes(id)) {
    const answer = lote13Answer(expr, id);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return answer;
  }
  if (LOTE12.includes(id)) {
    const answer = lote12Answer(expr, id, prompt);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return answer;
  }
  if (LOTE11.includes(id)) {
    const answer = lote11Answer(expr, id, prompt);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return answer;
  }
  if (LOTE10.includes(id)) {
    const answer = lote10Answer(expr, id, prompt);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return answer;
  }
  if (LOTE9.includes(id)) {
    const answer = lote9Answer(expr, id);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return answer;
  }
  if (LOTE8.includes(id)) {
    const answer = lote8Answer(expr, id);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return answer;
  }
  if (LOTE7.includes(id)) {
    const answer = lote7Answer(expr, id);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return answer;
  }
  if (LOTE6.includes(id)) {
    const answer = lote6Answer(expr, id);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return answer;
  }
  if (LOTE5.includes(id)) {
    const answer = lote5Answer(expr, id, prompt);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return answer;
  }
  if (LOTE4.includes(id)) {
    const answer = lote4Answer(expr, id);
    assert.ok(answer !== null && answer !== undefined, `${id}: sin cálculo para «${expr}»`);
    return answer;
  }
  if ((m = expr.match(/^¿Cuánto vale el (\d) en (\d+)\?$/))) return m[1] * 10 ** [...m[2]].reverse().indexOf(m[1]);
  if ((m = expr.match(/^¿En cuántas partes se corta la pizza en \d+\/(\d+)\?$/))) return Number(m[1]);
  if ((m = expr.match(/^(\d+)\/(\d+) de (\d+)$/))) return (m[1] / m[2]) * m[3];
  if ((m = expr.match(/^1\/2 = \?\/(\d+)$/))) return m[1] / 2;
  if ((m = expr.match(/^([\d,]+) m = \? cm$/))) return Math.round(Number(m[1].replace(",", ".")) * 100);
  if ((m = expr.match(/^(\d+) láminas ÷ (\d+) amigos$/))) return m[1] % m[2];
  // Dividir por una fracción: la fracción va completa (no de izquierda a derecha).
  if ((m = expr.match(/^(\d+)(?:\/(\d+))? ÷ (\d+)\/(\d+)$/))) return (m[1] / (m[2] ?? 1)) / (m[3] / m[4]);
  // Lote 1: se recalcula cada respuesta de forma independiente.
  const ordinals = ["primer", "segundo", "tercer", "cuarto", "quinto", "sexto", "séptimo", "octavo"];
  if ((m = expr.match(/^¿Cuál es el (\S+) múltiplo de (\d+)\?$/))) return (ordinals.indexOf(m[1]) + 1) * m[2];
  if ((m = expr.match(/^¿Cuántos divisores tiene el (\d+)\?$/))) return Array.from({ length: +m[1] }, (_, i) => i + 1).filter((d) => m[1] % d === 0).length;
  const prime = (n) => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every((d) => n % d);
  if ((m = expr.match(/^¿Cuál es el único número primo entre (\d+) y (\d+)\?$/))) {
    const found = Array.from({ length: m[2] - m[1] - 1 }, (_, i) => +m[1] + 1 + i).filter(prime);
    assert.equal(found.length, 1, expr);
    return found[0];
  }
  if ((m = expr.match(/^Buses cada (\d+) y cada (\d+) minutos$/))) {
    let t = 1;
    while (t % m[1] || t % m[2]) t++;
    return t;
  }
  const nums = (text) => text.split(/, | y /).map(Number);
  if ((m = expr.match(/^Promedio de (.+)$/))) return nums(m[1]).reduce((a, b) => a + b, 0) / nums(m[1]).length;
  if ((m = expr.match(/^Notas: (.+)$/))) {
    const notes = m[1].split("; ").map((v) => Number(v.replace(",", ".")));
    return notes.reduce((a, b) => a + b, 0) / notes.length;
  }
  if ((m = expr.match(/^Mediana de (.+)$/))) return [...nums(m[1])].sort((a, b) => a - b)[Math.floor(nums(m[1]).length / 2)];
  if ((m = expr.match(/^Moda de (.+)$/))) {
    const counts = new Map();
    for (const v of nums(m[1])) counts.set(v, (counts.get(v) ?? 0) + 1);
    const top = Math.max(...counts.values());
    const modes = [...counts].filter(([, c]) => c === top);
    assert.equal(modes.length, 1, `${expr}: una sola moda`);
    return modes[0][0];
  }
  if ((m = expr.match(/^Rectángulo de (\d+) cm por (\d+) cm$/))) return m[1] * m[2];
  if ((m = expr.match(/^Paralelogramo: base (\d+) cm, altura (\d+) cm$/))) return m[1] * m[2];
  if ((m = expr.match(/^Triángulo: base (\d+) c?m, altura (\d+) c?m$/))) return (m[1] * m[2]) / 2;
  // Lote 2.
  if ((m = expr.match(/^√(\d+)$/))) return Math.sqrt(m[1]);
  if ((m = expr.match(/^Entero más cercano a √(\d+)$/))) {
    assert.ok(!Number.isInteger(Math.sqrt(m[1])), expr);
    return Math.round(Math.sqrt(m[1]));
  }
  if ((m = expr.match(/^Cuadrado de (\d+) m²$/))) return Math.sqrt(m[1]);
  if ((m = expr.match(/^Caja de (\d+) cm, (\d+) cm y (\d+) cm$/))) return m[1] * m[2] * m[3];
  if ((m = expr.match(/^Prisma: base de (\d+) cm², altura (\d+) cm$/))) return m[1] * m[2];
  if ((m = expr.match(/^Prisma triangular: triángulo de base (\d+) cm y altura (\d+) cm, largo (\d+) cm$/))) return (m[1] * m[2] * m[3]) / 2;
  if ((m = expr.match(/^Cilindro: radio (\d+) cm, altura (\d+) cm$/))) return 3.14 * m[1] * m[1] * m[2];
  if (id === "combinatoria") {
    if ((m = expr.match(/^Candado: (\d+) ruedas con (\d+) números$/))) return m[2] ** m[1];
    return expr.match(/\d+/g).reduce((a, b) => a * b, 1);
  }
  if ((m = expr.match(/^(\d+)([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/)))
    return m[1] ** Number(m[2].replace("⁻", "-").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)));
  return null;
}

// Lote 3 (6° Básico): cada respuesta se recalcula desde el enunciado.
function lote3Answer(expr, id) {
  let m;
  const n = (v) => Number(v.replace(/\./g, "").replace(",", "."));
  if (id === "razones") {
    if ((m = expr.match(/^Razón (\d+) : (\d+) con (\d+) \D+$/))) return (m[2] * m[3]) / m[1];
    if ((m = expr.match(/^(\d+) : (\d+) = (\d+) : \?$/))) return (m[2] * m[3]) / m[1];
    if ((m = expr.match(/^(\d+) jugos cuestan \$([\d.]+); ¿(\d+) jugos\?$/))) return (n(m[2]) * m[3]) / m[1];
  }
  if (id === "fracciones-mixtos") {
    if ((m = expr.match(/^¿Cuántos enteros completos hay en (\d+)\/(\d+)\?$/))) return Math.floor(m[1] / m[2]);
    if ((m = expr.match(/^(\d+)\/(\d+) = (\d+) enteros? y ¿cuántos .+\?$/))) return m[1] - m[3] * m[2];
    if ((m = expr.match(/^(\d+) (\d+)\/(\d+) = \?\/\d+$/))) return m[1] * m[3] + Number(m[2]);
    if ((m = expr.match(/^(\d+) mitades de naranja$/))) return m[1] / 2;
  }
  if (id === "decimales-mult") return evaluate(expr.replace(/(\d),(\d)/g, "$1.$2"), 0);
  if (id === "patrones") {
    if ((m = expr.match(/^(\d+), (\d+), (\d+), (\d+), \?$/))) return 2 * m[4] - m[3];
    if ((m = expr.match(/^Regla: · (\d+) \+ (\d+) con entrada (\d+)$/))) return m[1] * m[3] + Number(m[2]);
    if ((m = expr.match(/^Tabla 1 → (\d+), 2 → (\d+), 3 → (\d+); ¿(\d+) → \?$/))) return Number(m[1]) + (m[2] - m[1]) * (m[4] - 1);
    if ((m = expr.match(/^Mesas: 1 → 4, 2 → 6, 3 → 8; ¿(\d+) → \?$/))) return 4 + 2 * (m[1] - 1);
  }
  if (id === "expresiones") {
    if ((m = expr.match(/^Si n = (\d+): (.+)$/))) return evaluate(m[2].replace(/n/g, "x"), Number(m[1]));
    for (let v = 0; v <= 100; v++) {
      const [left, right] = expr.split(" = ");
      if (evaluate(left.replace(/n/g, "x"), v) === Number(right)) return v;
    }
  }
  if (id === "angulos") {
    const nums = (expr.match(/\d+(?=°)/g) ?? []).map(Number);
    if (expr.startsWith("Opuesto")) return nums[0];
    if (expr.includes("= 180°")) return 180 - nums[0];
    if (expr.startsWith("Triángulo")) return 180 - nums[0] - nums[1];
    if (expr.startsWith("Cuadrilátero")) return 360 - nums[0] - nums[1] - nums[2];
  }
  if (id === "area-superficie") {
    if ((m = expr.match(/^Cubo de arista (\d+) cm$/))) return 6 * m[1] ** 2;
    if ((m = expr.match(/^Caja de (\d+) cm, (\d+) cm y (\d+) cm$/))) return 2 * (m[1] * m[2] + m[1] * m[3] + m[2] * m[3]);
  }
  if (id === "graficos") {
    const parts = { mitad: 2, tercio: 3, cuarto: 4, quinto: 5 };
    if ((m = expr.match(/^(?:la |un )?(mitad|tercio|cuarto|quinto) de (\d+)$/i))) return m[2] / parts[m[1].toLowerCase()];
    if ((m = expr.match(/^Barras: (\d+) y (\d+)$/))) return m[1] - m[2];
    if ((m = expr.match(/^Barras: (.+)$/))) return Math.max(...m[1].split(/, | y /).map(Number));
  }
  return null;
}

// Lote 4 (7° Básico).
const LOTE4 = ["potencias-10", "inecuaciones", "angulos-poligonos", "area-trapecio", "plano-cartesiano", "frecuencias", "probabilidad-teorica", "muestreo", "proporcion-inversa"];
function lote4Answer(expr, id) {
  let m;
  const n = (v) => Number(v.replace(/\./g, "").replace(",", "."));
  const supNum = (v) => Number(v.replace("⁻", "-").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)));
  if (id === "potencias-10") {
    if ((m = expr.match(/^(?:(\d+) · )?10([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/))) return (m[1] ? Number(m[1]) : 1) * 10 ** supNum(m[2]);
    if ((m = expr.match(/^([\d.]+) = (?:(\d+) · )?10\^\?$/))) return Math.round(Math.log10(n(m[1]) / (m[2] ? Number(m[2]) : 1)));
  }
  if (id === "inecuaciones") {
    // Prueba enteros: el menor que cumple (> y ≥) o el mayor (<, ≤).
    const [left, op, right] = expr.split(/ ([<>]=?|≥|≤) /);
    const ok = (x) => {
      const v = evaluate(left, x);
      const r = Number(right.replace("−", "-"));
      return { ">": v > r, "≥": v >= r, "<": v < r, "≤": v <= r }[op];
    };
    const range = Array.from({ length: 4001 }, (_, i) => i - 2000);
    return op === ">" || op === "≥" ? range.find(ok) : range.findLast(ok);
  }
  if (id === "angulos-poligonos") {
    const sides = { pentágono: 5, hexágono: 6, octágono: 8, decágono: 10, dodecágono: 12 };
    const k = sides[expr.match(/(\S+?)(?: regular)?$/)[1]];
    if (expr.startsWith("Suma")) return (k - 2) * 180;
    if (expr.startsWith("Ángulo exterior")) return 360 / k;
    return ((k - 2) * 180) / k;
  }
  if (id === "area-trapecio" && (m = expr.match(/^Trapecio: bases (\d+) c?m y (\d+) c?m, altura (\d+) c?m$/))) return ((+m[1] + +m[2]) * m[3]) / 2;
  if (id === "area-trapecio" && (m = expr.match(/^Trapecio: bases (\d+) c?m y (\d+) c?m, área (\d+) c?m²: altura$/))) return (2 * m[3]) / (+m[1] + +m[2]);
  if (id === "plano-cartesiano") {
    const val = (v) => Number(v.replace("−", "-"));
    if ((m = expr.match(/^Punto \((\d+), (\d+)\): ¿(x|y)\?$/))) return m[3] === "x" ? +m[1] : +m[2];
    if ((m = expr.match(/^\((\d+), (\d+)\) \+ vector \((−?\d+), (−?\d+)\): ¿(x|y)\?$/))) return m[5] === "x" ? +m[1] + val(m[3]) : +m[2] + val(m[4]);
    if ((m = expr.match(/^De \((\d+), (\d+)\) a \((\d+), \2\)$/))) return m[3] - m[1];
  }
  if (id === "frecuencias") {
    if ((m = expr.match(/^\D+: (\d+) de (\d+), en %$/))) return (m[1] * 100) / m[2];
    if ((m = expr.match(/^\D+: (\d+) de (\d+)$/))) return m[1] / m[2];
    if ((m = expr.match(/^Frecuencias (\d+), (\d+), (\d+): total$/))) return +m[1] + +m[2] + +m[3];
  }
  if (id === "probabilidad-teorica") {
    const faces = [1, 2, 3, 4, 5, 6];
    const events = { "un número par": (f) => f % 2 === 0, "un número impar": (f) => f % 2, "un número mayor que 4": (f) => f > 4,
      "un número menor que 3": (f) => f < 3, "un múltiplo de 3": (f) => f % 3 === 0 };
    if ((m = expr.match(/^Dado: sacar (\d)$/))) return 1 / 6;
    if ((m = expr.match(/^Dado de (\d+) caras: sacar (\d+)$/))) return 1 / m[1];
    if ((m = expr.match(/^Ruleta de (\d+) partes, (\d+) \w+: P\(no \w+\)$/))) return (m[1] - m[2]) / m[1];
    if ((m = expr.match(/^Dado: sacar par$/))) return 0.5;
    if ((m = expr.match(/^Dado: sacar (.+)$/))) return faces.filter(events[m[1]]).length / 6;
    if ((m = expr.match(/^Bolsa: (\d+) \D+ y (\d+) \D+$/))) return m[1] / (+m[1] + +m[2]);
    if (expr === "Moneda: sacar cara") return 0.5;
  }
  if (id === "muestreo") {
    if ((m = expr.match(/^Muestra: (\d+) de (\d+); \D+ de (\d+)$/))) return (m[1] / m[2]) * m[3];
    if ((m = expr.match(/^Muestra: (\d+) de 100$/))) return +m[1];
    if ((m = expr.match(/^Muestra: (\d+) % de (\d+)$/))) return (m[1] * m[2]) / 100;
  }
  if (id === "proporcion-inversa" && (m = expr.match(/^(\d+) [^,]+, (\d+) [^;]+; (\d+) \D+$/))) return (m[1] * m[2]) / m[3];
  return null;
}

// Lote 5 (8° Básico).
const LOTE5 = ["enteros-mult", "racionales-mult", "variacion-porcentual", "algebra-producto", "isometrias", "cuartiles"];
function lote5Answer(expr, id, prompt) {
  let m;
  const n = (v) => Number(v.replace(/\./g, "").replace(",", "."));
  const val = (v) => Number(v.replace("−", "-"));
  // Cada fracción va agrupada: −3/4 ÷ 1/2 es (−3/4) ÷ (1/2).
  if (id === "enteros-mult" || id === "racionales-mult") return evaluate(expr.replace(/(\d),(\d)/g, "$1.$2").replace(/(\d+)\/(\d+)/g, "($1/$2)"), 0);
  if (id === "variacion-porcentual") {
    if ((m = expr.match(/^\$([\d.]+) con (\d+) % de (descuento|aumento)$/))) return n(m[1]) * (1 + (m[3] === "aumento" ? 1 : -1) * (m[2] / 100));
    if ((m = expr.match(/^De (\d+) a (\d+): ¿% de aumento\?$/))) return ((m[2] - m[1]) * 100) / m[1];
    if ((m = expr.match(/^\$([\d.]+) · ([\d,]+)$/))) {
      // El factor debe coincidir con el descuento del enunciado.
      const off = Number(prompt.match(/(\d+) % de descuento/)[1]);
      assert.equal(n(m[2]), 1 - off / 100, expr);
      return Math.round(n(m[1]) * n(m[2]));
    }
  }
  if (id === "algebra-producto") {
    // Compara las dos expresiones en varios x para despejar «?».
    const [left, right] = expr.split(" = ");
    const at = (x, q) => [evaluate(left, x), evaluate(right.replace("?", `(${q})`).replace(/\)x/g, ")*x"), x)];
    const [l0, r0] = at(3, 0);
    const [l1, r1] = at(3, 1);
    const q = (l0 - r0) / (r1 - r0 - (l1 - l0));
    for (const x of [-2, 0, 5]) {
      const [l, r] = at(x, q);
      assert.ok(Math.abs(l - r) < 1e-9, `${expr} con ? = ${q}`);
    }
    return q;
  }
  if (id === "isometrias") {
    if ((m = expr.match(/^\((−?\d+), (−?\d+)\) reflejado en el eje y: ¿x\?$/))) return -val(m[1]);
    if ((m = expr.match(/^\((−?\d+), (−?\d+)\) reflejado en el eje x: ¿y\?$/))) return -val(m[2]);
    if ((m = expr.match(/^\((−?\d+), (−?\d+)\) rotado 180°: ¿(x|y)\?$/))) return -val(m[3] === "x" ? m[1] : m[2]);
    if ((m = expr.match(/^\((−?\d+), (−?\d+)\) trasladado con \((−?\d+), (−?\d+)\): ¿y\?$/))) return val(m[2]) + val(m[4]);
    if ((m = expr.match(/^\((−?\d+), (−?\d+)\) reflejado en eje y y trasladado con \((−?\d+), (−?\d+)\): ¿x\?$/))) return -val(m[1]) + val(m[3]);
  }
  if (id === "cuartiles") {
    if ((m = expr.match(/^Percentil (\d+) de (\d+)$/))) return (m[1] * m[2]) / 100;
    if ((m = expr.match(/^Q(\d) de (.+)$/))) {
      const data = m[2].split(", ").map(Number).sort((a, b) => a - b);
      const median = (list) => (list.length % 2 ? list[(list.length - 1) / 2] : (list[list.length / 2 - 1] + list[list.length / 2]) / 2);
      const half = Math.floor(data.length / 2);
      return { 1: median(data.slice(0, half)), 2: median(data), 3: median(data.slice(data.length - half)) }[m[1]];
    }
  }
  return null;
}

// Lote 6 (1° Medio).
const LOTE6 = ["racionales-operatoria", "crecimiento-exponencial", "funcion-dos-variables", "sectores-circulares", "cono", "homotecia", "tales", "semejanza", "doble-entrada", "reglas-probabilidad", "galton"];
function lote6Answer(expr, id) {
  let m;
  const n = (v) => Number(v.replace(/\./g, "").replace(",", "."));
  const sup = (v) => v.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (d) => "^" + [...d].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join(""));
  const calc = (e) => evaluate(sup(e).replace(/(\d),(\d)/g, "$1.$2").replace(/(\d+)\/(\d+)/g, "($1/$2)"), 0);
  if (id === "racionales-operatoria") {
    if ((m = expr.match(/^(\d+)\/(\d+) de ([\d,]+)$/))) return (m[1] / m[2]) * n(m[3]);
    return calc(expr);
  }
  if (id === "crecimiento-exponencial") return calc(expr);
  if (id === "funcion-dos-variables") {
    if ((m = expr.match(/^f\((\d+), (\d+)\) con f\(x, y\) = (\d+)x \+ (\d+)y$/))) return m[3] * m[1] + m[4] * m[2];
    if ((m = expr.match(/^(\d+)x \+ (\d+)y = (\d+) con x = (\d+)$/))) return (m[3] - m[1] * m[4]) / m[2];
  }
  if (id === "sectores-circulares") {
    if ((m = expr.match(/^¿Qué parte del círculo es (\d+)°\?$/))) return m[1] / 360;
    if ((m = expr.match(/^Sector de (\d+)°, radio (\d+) cm$/))) return (3.14 * m[2] ** 2 * m[1]) / 360;
    if ((m = expr.match(/^Arco de (\d+)°, radio (\d+) cm$/))) return (2 * 3.14 * m[2] * m[1]) / 360;
  }
  if (id === "cono") {
    if ((m = expr.match(/^Cono: radio (\d+) cm, altura (\d+) cm$/))) return (3.14 * m[1] ** 2 * m[2]) / 3;
    if ((m = expr.match(/^Cilindro de (\d+) cm³$/))) return m[1] / 3;
    if ((m = expr.match(/^Cono de (\d+)π cm³ y radio (\d+) cm: ¿altura\?$/))) return (3 * m[1]) / m[2] ** 2;
  }
  if (id === "homotecia") {
    if ((m = expr.match(/^(?:Segmento|Lado) de (\d+) cm, k = (.+)$/))) return m[1] * calc(m[2]);
    if ((m = expr.match(/^\((\d+), (\d+)\) con k = (\d+): ¿y\?$/))) return m[2] * m[3];
    if ((m = expr.match(/^De (\d+) cm a (\d+) cm: ¿k\?$/))) return m[2] / m[1];
    if ((m = expr.match(/^Lado de (\d+) cm, imagen de (\d+) cm: k$/))) return m[2] / m[1];
    if ((m = expr.match(/^Triángulo de área (\d+) cm², k = (\d+): ¿nueva área\?$/))) return m[1] * m[2] ** 2;
  }
  if (id === "tales") {
    if ((m = expr.match(/^(\d+)\/(\d+) = (\d+)\/x$/))) return (m[3] * m[2]) / m[1];
    if ((m = expr.match(/^(\d+)\/x = (\d+)\/(\d+)$/))) return (m[1] * m[3]) / m[2];
    if ((m = expr.match(/^Sombra: (\d+) m → (\d+) m; edificio con sombra de (\d+) m$/))) return (m[1] * m[3]) / m[2];
  }
  if (id === "semejanza") {
    if ((m = expr.match(/^Triángulos semejantes: (\d+) → (\d+), (\d+) → \?$/))) return (m[3] * m[2]) / m[1];
    if ((m = expr.match(/^Triángulo de lados ([\d, y]+) con k = ([\d,]+): lado mayor$/))) return Math.max(...m[1].match(/\d+/g).map(Number)) * Number(m[2].replace(",", "."));
    if ((m = expr.match(/^(Plano|Maqueta|Mapa) 1 : (\d+), (\d+) cm$/))) return (m[3] * m[2]) / (m[1] === "Mapa" ? 100000 : 100);
  }
  if (id === "doble-entrada") {
    if ((m = expr.match(/^\S+ fútbol (\d+) de (\d+)$/))) return (m[1] * 100) / m[2];
    if ((m = expr.match(/^Total (\d+), fútbol (\d+)$/))) return m[1] - m[2];
    if ((m = expr.match(/(\d+), .+ (\d+)$/))) return +m[1] + +m[2];
  }
  if (id === "reglas-probabilidad") {
    const faces = [1, 2, 3, 4, 5, 6];
    const event = (name) => (name === "par" ? (f) => f % 2 === 0 : name === "impar" ? (f) => f % 2 === 1 : (f) => f === Number(name));
    if ((m = expr.match(/^Dado: (\w+) o (\d)$/))) return faces.filter((f) => event(m[1])(f) || event(m[2])(f)).length / 6;
    if ((m = expr.match(/^Moneda y dado: (cara|sello) y (\d)$/))) return 1 / 12;
    if ((m = expr.match(/^Dado: (\d), (\d) o (\d)$/))) return new Set(m.slice(1)).size / 6;
    if ((m = expr.match(/^Moneda y ruleta de (\d) colores: (cara|sello) y \w+$/))) return 1 / (2 * m[1]);
    if ((m = expr.match(/^Dado de (\d) caras: par o (\d)$/))) {
      const all = Array.from({ length: +m[1] }, (_, i) => i + 1);
      return all.filter((f) => f % 2 === 0 || f === +m[2]).length / all.length;
    }
    if ((m = expr.match(/^(\d) monedas: todas cara$/))) return 1 / 2 ** m[1];
    if (expr === "Dos monedas: dos caras") return 0.25;
    if (expr === "Dos dados: dos 6") return 1 / 36;
  }
  if (id === "galton") {
    if ((m = expr.match(/^Galton: (\d) filas, ¿caminos\?$/))) return 2 ** m[1];
    if ((m = expr.match(/^Galton: (\d) filas, extremo \w+$/))) return 1 / 2 ** m[1];
    // Casillas con exactamente una vuelta a la derecha: n caminos de 2ⁿ.
    if ((m = expr.match(/^Galton: (\d) filas, (casilla central izquierda|segunda casilla desde la izquierda)$/))) return m[1] / 2 ** m[1];
    // Centro: caminos con la mitad a cada lado, C(n, n/2), de 2ⁿ.
    if ((m = expr.match(/^Galton: (\d) filas, centro$/))) {
      const n = Number(m[1]), c = (k) => (k <= 1 ? 1 : k * c(k - 1));
      return c(n) / (c(n / 2) ** 2) / 2 ** n;
    }
  }
  return null;
}

// Lote 7 (2° Medio).
const LOTE7 = ["raices-simplificar", "raices-enesimas", "logaritmos", "funcion-cuadratica", "ecuacion-cuadratica", "funcion-inversa", "cambio-porcentual", "esfera", "trigonometria", "vectores", "variable-aleatoria", "permutaciones"];
function lote7Answer(expr, id) {
  let m;
  const n = (v) => Number(v.replace(/\./g, "").replace(",", "."));
  const val = (v) => Number(v.replace("−", "-"));
  const supd = (v) => Number([...v].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join(""));
  const subd = (v) => Number([...v].map((c) => "₀₁₂₃₄₅₆₇₈₉".indexOf(c)).join(""));
  if (id === "raices-simplificar") {
    if ((m = expr.match(/^√(\d+) = \?√(\d+)$/))) return Math.sqrt(m[1] / m[2]);
    if ((m = expr.match(/^√(\d+) · √(\d+)$/))) return Math.sqrt(m[1] * m[2]);
    if ((m = expr.match(/^√(\d+) \+ √(\d+) = \?√(\d+)$/))) return Math.sqrt(m[1] / m[3]) + Math.sqrt(m[2] / m[3]);
  }
  if (id === "raices-enesimas") {
    if ((m = expr.match(/^([∛∜])(\d+)$/))) return Math.round(Number(m[2]) ** (1 / (m[1] === "∛" ? 3 : 4)));
    if ((m = expr.match(/^(\d+)\^\((\d+)\/(\d+)\)$/))) return Math.round(Number(m[1]) ** (1 / m[3])) ** m[2];
  }
  if (id === "logaritmos") {
    if ((m = expr.match(/^log (\d+)$/))) return Math.round(Math.log10(m[1]));
    if ((m = expr.match(/^log([₀-₉]+) (\d+)$/))) return Math.round(Math.log(m[2]) / Math.log(subd(m[1])));
    if ((m = expr.match(/^log([₀-₉]+) (\d+) \+ log([₀-₉]+) (\d+)$/)))
      return Math.round(Math.log(m[2]) / Math.log(subd(m[1]))) + Math.round(Math.log(m[4]) / Math.log(subd(m[3])));
  }
  if (id === "funcion-cuadratica") {
    if ((m = expr.match(/^f\((−?\d+)\) con f\(x\) = (.+)$/))) return evaluate(m[2], val(m[1]));
    if ((m = expr.match(/^Vértice de (.+): ¿x\?$/))) {
      const f = (x) => evaluate(m[1], x);
      const b = (f(1) - f(-1)) / 2;
      const a = f(1) - f(0) - b;
      return -b / (2 * a);
    }
    if ((m = expr.match(/^f\(x\) = (.+): corte con eje y$/))) return evaluate(m[1], 0);
    if ((m = expr.match(/^Altura: h\(t\) = (.+); h\((\d+)\)$/))) return evaluate(m[1].replace(/t/g, "x"), Number(m[2]));
  }
  if (id === "ecuacion-cuadratica") {
    const [eq, which] = expr.split(", ");
    const [left, right] = eq.split(" = ");
    const roots = [];
    for (let x = -50; x <= 50; x++) if (Math.abs(evaluate(left, x) - evaluate(right, x)) < 1e-9) roots.push(x);
    if (which === "solución positiva") return roots.find((r) => r > 0);
    if (which === "solución mayor") return Math.max(...roots);
    if (which === "solución distinta de 0") return roots.find((r) => r !== 0);
  }
  if (id === "funcion-inversa" && (m = expr.match(/^f\(x\) = (.+); f⁻¹\((\d+)\)$/))) {
    const f = m[1].replace("x/2", "(x/2)");
    for (let x = -100; x <= 200; x += 0.5) if (Math.abs(evaluate(f, x) - Number(m[2])) < 1e-9) return x;
  }
  if (id === "cambio-porcentual") {
    if ((m = expr.match(/^(\d+) · ([\d,]+)([²³⁴]?)$/))) return Math.round(Number(m[1]) * n(m[2]) ** (m[3] ? supd(m[3]) : 1) * 100) / 100;
    if ((m = expr.match(/^(\d+) · ([\d,]+) · ([\d,]+)$/))) return Math.round(Number(m[1]) * n(m[2]) * n(m[3]) * 100) / 100;
  }
  if (id === "esfera") {
    if ((m = expr.match(/^Semiesfera: radio (\d+) cm, volumen$/))) return ((4 / 3) * 3.14 * m[1] ** 3) / 2;
    if ((m = expr.match(/^Esfera de área ([\d.,]+) cm²: ¿radio\?$/))) return Math.round(Math.sqrt(n(m[1]) / (4 * 3.14)) * 100) / 100;
    if ((m = expr.match(/^\D+: radio (\d+) cm, volumen$/))) return (4 / 3) * 3.14 * m[1] ** 3;
    if ((m = expr.match(/^\D+: radio (\d+) cm, área$/))) return 4 * 3.14 * m[1] ** 2;
    // Cono de radio r y altura r: (1/3 · π · r³) ÷ (4/3 · π · r³) = 1/4 de la esfera.
    if ((m = expr.match(/^Esfera de ([\d.]+) cm³; cono de igual radio y altura igual al radio: volumen$/))) return (Number(m[1].replace(/\./g, "")) * (1 / 3)) / (4 / 3);
  }
  if (id === "trigonometria") {
    if ((m = expr.match(/^Triángulo (\d+)-(\d+)-(\d+): (seno|coseno|tangente)$/))) {
      const [a, b, c] = [+m[1], +m[2], +m[3]];
      assert.equal(a * a + b * b, c * c, expr);
      return { seno: a / c, coseno: b / c, tangente: a / b }[m[4]];
    }
    if ((m = expr.match(/^Hipotenusa (\d+), sen 30° = 0,5: opuesto$/))) return m[1] * Math.sin(Math.PI / 6);
  }
  if (id === "vectores") {
    if ((m = expr.match(/^\((−?\d+), (−?\d+)\) \+ \((−?\d+), (−?\d+)\): ¿(x|y)\?$/))) return m[5] === "x" ? val(m[1]) + val(m[3]) : val(m[2]) + val(m[4]);
    if ((m = expr.match(/^Módulo de \((\d+), (\d+)\)$/))) return Math.hypot(m[1], m[2]);
    if ((m = expr.match(/^(\d+) · \((−?\d+), (−?\d+)\): ¿y\?$/))) return m[1] * val(m[3]);
  }
  if (id === "variable-aleatoria") {
    if ((m = expr.match(/^(\d) monedas: P\(X = (\d)( caras?)?\)$/))) {
      let count = 0;
      for (let mask = 0; mask < 2 ** m[1]; mask++) if (mask.toString(2).split("1").length - 1 === Number(m[2])) count++;
      return count / 2 ** m[1];
    }
    if ((m = expr.match(/^2 dados: P\(suma = (\d+)\)$/))) {
      let count = 0;
      for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === Number(m[1])) count++;
      return count / 36;
    }
    if ((m = expr.match(/^Dado(?: de (\d+) caras)?: valor esperado$/))) return (Number(m[1] ?? 6) + 1) / 2;
  }
  if (id === "permutaciones") {
    const f = (k) => (k <= 1 ? 1 : k * f(k - 1));
    if ((m = expr.match(/^(\d)!$/))) return f(m[1]);
    if ((m = expr.match(/^Podio de 3 entre (\d)$/))) return m[1] * (m[1] - 1) * (m[1] - 2);
    if ((m = expr.match(/^Elegir 2 de (\d)$/))) return (m[1] * (m[1] - 1)) / 2;
    if ((m = expr.match(/^P\(Ana primera de (\d)\)$/))) return 1 / m[1];
  }
  return null;
}

// Lote 8 (3° Medio). Los complejos se calculan con pares [real, imaginaria].
const LOTE8 = ["complejos", "complejos-mult", "dispersion", "probabilidad-condicional", "modelos-exp-log", "circunferencia-angulos"];
function lote8Answer(expr, id) {
  let m;
  const val = (v) => Number(v.replace("−", "-"));
  const cplx = (t) => {
    const c = t.match(/^(−?\d+) ([+−]) (\d*)i$/);
    return [val(c[1]), (c[2] === "−" ? -1 : 1) * (c[3] === "" ? 1 : Number(c[3]))];
  };
  const part = (z, name) => (name === "real" ? z[0] : z[1]);
  if (id === "complejos" || id === "complejos-mult") {
    if ((m = expr.match(/^\((.+)\) ([+−]) \((.+)\): parte (real|imaginaria)$/))) {
      const [x, y] = [cplx(m[1]), cplx(m[3])];
      const k = m[2] === "+" ? 1 : -1;
      return part([x[0] + k * y[0], x[1] + k * y[1]], m[4]);
    }
    if ((m = expr.match(/^\((.+)\)\((.+)\)(?:: parte (real|imaginaria))?$/))) {
      const [x, y] = [cplx(m[1]), cplx(m[2])];
      const z = [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]];
      if (!m[3]) assert.equal(z[1], 0, `${expr}: el producto por el conjugado es real`);
      return m[3] ? part(z, m[3]) : z[0];
    }
    // iⁿ con n par: (i²)^(n/2) = (−1)^(n/2).
    if ((m = expr.match(/^i([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/)))
      return (-1) ** (Number([...m[1]].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join("")) / 2);
    if ((m = expr.match(/^Módulo de (\d+) \+ (\d+)i$/))) return Math.hypot(m[1], m[2]);
    if ((m = expr.match(/^Conjugado de (.+): parte imaginaria$/))) return -cplx(m[1])[1];
  }
  if (id === "dispersion") {
    if ((m = expr.match(/^Rango de (.+)$/))) {
      const d = m[1].split(", ").map(Number);
      return Math.max(...d) - Math.min(...d);
    }
    if ((m = expr.match(/^Varianza de (.+)$/))) {
      const d = m[1].split(", ").map(Number);
      const mean = d.reduce((a, b) => a + b, 0) / d.length;
      return d.reduce((a, b) => a + (b - mean) ** 2, 0) / d.length;
    }
    if ((m = expr.match(/^Desviación estándar con varianza (\d+)$/))) return Math.sqrt(m[1]);
    if ((m = expr.match(/^Curso A: desviación (\d+); curso B: desviación (\d+)$/))) return Math.min(m[1], m[2]);
  }
  if (id === "probabilidad-condicional") {
    const conds = { par: (f) => f % 2 === 0, impar: (f) => f % 2 === 1, "mayor que 2": (f) => f > 2, "mayor que 3": (f) => f > 3, "menor que 4": (f) => f < 4 };
    if ((m = expr.match(/^Fútbol: (\d+); de ellos mujeres: (\d+)$/))) return m[2] / m[1];
    if ((m = expr.match(/^Dado: (par|impar) sabiendo que salió (.+)$/))) {
      const cases = [1, 2, 3, 4, 5, 6].filter(conds[m[2]]);
      return cases.filter(conds[m[1]]).length / cases.length;
    }
    if ((m = expr.match(/^Dado: (\d) sabiendo que salió (.+)$/))) {
      const cases = [1, 2, 3, 4, 5, 6].filter(conds[m[2]]);
      assert.ok(cases.includes(Number(m[1])), expr);
      return 1 / cases.length;
    }
    if ((m = expr.match(/^Tabla: (\d+) vacunados, (\d+) enfermos$/))) return m[2] / m[1];
    if ((m = expr.match(/^(?:Fichas: (\d) rojas? y (\d) azul(?:es)?, sin devolver|Dos fichas rojas sin devolver)$/))) {
      const [r, a] = m[1] ? [+m[1], +m[2]] : [2, 2];
      return (r - 1) / (r + a - 1);
    }
  }
  if (id === "modelos-exp-log") {
    if ((m = expr.match(/^(\d+) → (\d+) duplicando$/))) return Math.log2(m[2] / m[1]);
    if ((m = expr.match(/^f\(t\) = (\d+) · (\d+)ᵗ; f\((\d+)\)$/))) return m[1] * m[2] ** m[3];
    if ((m = expr.match(/^Richter: magnitud (\d+) vs (\d+)$/))) return 10 ** (m[1] - m[2]);
    if ((m = expr.match(/^pH con \[H⁺\] = 10⁻([⁰¹²³⁴⁵⁶⁷⁸⁹])$/))) return "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(m[1]);
  }
  if (id === "circunferencia-angulos") {
    if ((m = expr.match(/^Del centro (\d+)°: inscrito$/))) return m[1] / 2;
    if ((m = expr.match(/^Inscrito (\d+)°: del centro$/))) return m[1] * 2;
    if (expr === "Inscrito en un diámetro") return 90;
    if ((m = expr.match(/^Cuerdas: (\d+) · (\d+) = (\d+) · x$/))) return (m[1] * m[2]) / m[3];
  }
  return null;
}

// Lote 9 (4° Medio).
const LOTE9 = ["credito", "sueldo-impuestos", "binomial", "normal", "funcion-potencia", "funciones-trigonometricas"];
function lote9Answer(expr, id) {
  let m;
  const n = (v) => Number(v.replace(/\./g, "").replace(",", "."));
  const val = (v) => Number(v.replace("−", "-"));
  if (id === "credito") {
    if ((m = expr.match(/^(\d+) cuotas de \$([\d.]+) por \$([\d.]+)$/))) return m[1] * n(m[2]) - n(m[3]);
    if ((m = expr.match(/^Costo \$([\d.]+) de \$([\d.]+): %$/))) return (n(m[1]) * 100) / n(m[2]);
    if ((m = expr.match(/^CAE (\d+) % vs (\d+) %: ¿cuál conviene\?$/))) return Math.min(m[1], m[2]);
  }
  if (id === "sueldo-impuestos") {
    if ((m = expr.match(/^IVA de \$([\d.]+)$/))) return Math.round(n(m[1]) * 0.19);
    if ((m = expr.match(/^Precio con IVA de \$([\d.]+) neto$/))) return Math.round(n(m[1]) * 1.19);
    if ((m = expr.match(/^Salud 7 % de \$([\d.]+)$/))) return Math.round(n(m[1]) * 0.07);
    if ((m = expr.match(/^Bruto \$([\d.]+), descuentos (\d+) %$/))) return Math.round((n(m[1]) * (100 - m[2])) / 100);
  }
  if (id === "binomial") {
    const choose = (a, b) => { let r = 1; for (let i = 0; i < b; i++) r = (r * (a - i)) / (i + 1); return r; };
    if ((m = expr.match(/^(\d) monedas: (?:exactamente )?(\d) caras?$/))) return choose(+m[1], +m[2]) / 2 ** m[1];
    if ((m = expr.match(/^Esperanza: (\d+) \D+, p = ([\d,]+)$/))) return Math.round(m[1] * n(m[2]) * 100) / 100;
  }
  if (id === "normal") {
    if ((m = expr.match(/^Promedio (\d+), desv\. (\d+): % entre (\d+) y (\d+)$/))) {
      const k = (m[4] - m[1]) / m[2];
      if (Number(m[3]) === Number(m[1])) return { 1: 34, 2: 47.5 }[k];
      assert.equal((m[1] - m[3]) / m[2], k, expr);
      return { 1: 68, 2: 95 }[k];
    }
    if ((m = expr.match(/^z de (\d+) con promedio (\d+) y desv\. (\d+)$/))) return (m[1] - m[2]) / m[3];
    if (expr === "% sobre el promedio") return 50;
  }
  if (id === "funcion-potencia") {
    if ((m = expr.match(/^f\((−?\d+)\) con f\(x\) = (.+)$/))) return evaluate(m[2].replace(/(\d+)\/x/, "$1/(x)"), val(m[1]));
    if ((m = expr.match(/^f\(x\) = (\d+)x³ = (\d+): ¿x\?$/))) return Math.round((m[2] / m[1]) ** (1 / 3));
  }
  if (id === "funciones-trigonometricas") {
    const rad = (d) => (d * Math.PI) / 180;
    if ((m = expr.match(/^(sen|cos) (\d+)°$/))) return Math.round((m[1] === "sen" ? Math.sin : Math.cos)(rad(m[2])));
    if ((m = expr.match(/^Amplitud de (\d+) · sen\(x\)$/))) return +m[1];
    if ((m = expr.match(/^Valor (máximo|mínimo) de (sen|cos)\(x\)$/))) return m[1] === "máximo" ? 1 : -1;
    if ((m = expr.match(/^(Máximo|Mínimo) de (\d+) · sen\(t\) \+ (\d+)$/))) return +m[3] + (m[1] === "Máximo" ? 1 : -1) * m[2];
    if ((m = expr.match(/^Período de sen\((\d+)x\)$/))) return 360 / m[1];
  }
  return null;
}

// Lote 10: temas que faltaban y electivo de cálculo.
const LOTE10 = ["tallo-hojas", "teselados", "construcciones", "pitagoras-3d", "graficos-enganosos", "euclides", "recta-ajuste", "probabilidad-sociedad", "valor-absoluto", "composicion", "limites", "derivadas", "integrales"];
function lote10Answer(expr, id, prompt) {
  let m;
  const n = (v) => Number(v.replace(/\./g, "").replace(",", "."));
  const digits = (v, set) => Number([...v].map((c) => set.indexOf(c)).join(""));
  if (id === "tallo-hojas") {
    const rows = [...expr.matchAll(/(\d) \| ([\d ]+?)(?= y |:|$)/g)].map(([, st, lv]) => lv.trim().split(" ").map((l) => st * 10 + Number(l)));
    const data = rows.flat().sort((a, b) => a - b);
    if (expr.includes("¿cuántos datos?")) return data.length;
    if (expr.endsWith("mayor dato")) return data.at(-1);
    if (expr.endsWith("menor dato")) return data[0];
    if (expr.endsWith("mediana")) return data[(data.length - 1) / 2];
  }
  if (id === "teselados") {
    if ((m = expr.match(/^Ángulos de 90° y (\d) figuras$/))) return 90 * m[1];
    if ((m = expr.match(/^(\d+) cuadrados \+ \? triángulos equiláteros$/))) return (360 - 90 * m[1]) / 60;
    if ((m = expr.match(/^([\d° +]+)\+ \? = 360°$/))) return 360 - m[1].match(/\d+/g).reduce((s, x) => s + +x, 0);
    const ang = Number(prompt.match(/(\d+)°/)[1]);
    if (/en una esquina$/.test(expr) && !/4 baldosas/.test(prompt)) return 360 / ang;
    if ((m = prompt.match(/Si juntas (\d+)/))) return 360 - m[1] * ang;
    if ((m = expr.match(/^Ángulos de 90° y (\d) figuras$/))) return 90 * m[1];
  }
  if (id === "construcciones") {
    if ((m = expr.match(/^Simetral de (\d+) cm$/))) return m[1] / 2;
    if ((m = expr.match(/^Bisectriz de (\d+)°$/))) return m[1] / 2;
    if (expr.startsWith("Simetral: ¿ángulo")) return 90;
    if ((m = expr.match(/^Transversal de (\d+) cm: hasta el centro$/))) return (2 * m[1]) / 3;
  }
  if (id === "pitagoras-3d") {
    if ((m = expr.match(/^Piso de (\d+) por (\d+): diagonal$/))) return Math.hypot(m[1], m[2]);
    if ((m = expr.match(/^Caja (\d+), (\d+) y (\d+): diagonal$/))) return Math.hypot(m[1], m[2], m[3]);
    if ((m = expr.match(/^Cubo de arista (\d+): diagonal²$/))) return 3 * m[1] ** 2;
  }
  if (id === "graficos-enganosos") {
    if ((m = expr.match(/^Barras (\d+) y (\d+): diferencia$/))) return m[2] - m[1];
    if ((m = expr.match(/^Eje desde (\d+): altura de (?:A \()?(\d+)\)?$/))) return m[2] - m[1];
    if ((m = expr.match(/^Ventas (\d+) y (\d+): % de aumento$/))) return ((m[2] - m[1]) * 100) / m[1];
    if (expr.startsWith("Eje que parte en")) return 0;
    if ((m = expr.match(/^Eje desde (\d+): barras de (\d+) y (\d+), ¿veces más alta\?$/))) return (m[3] - m[1]) / (m[2] - m[1]);
  }
  if (id === "euclides") {
    if ((m = expr.match(/^p = (\d+), q = (\d+): altura$/))) return Math.sqrt(m[1] * m[2]);
    if ((m = expr.match(/^p = (\d+), c = (\d+): cateto$/))) return Math.sqrt(m[1] * m[2]);
    if ((m = expr.match(/^altura (\d+), p = (\d+): q$/))) return m[1] ** 2 / m[2];
    if ((m = expr.match(/^altura (\d+), p = (\d+): hipotenusa$/))) return Number(m[2]) + m[1] ** 2 / m[2];
  }
  if (id === "recta-ajuste") {
    if ((m = expr.match(/^y = (.+) con x = (\d+)$/))) return evaluate(m[1].replace(/(\d),(\d)/g, "$1.$2"), Number(m[2]));
    if ((m = expr.match(/^Pendiente de \((\d+), (\d+)\) a \((\d+), (\d+)\)$/))) return (m[4] - m[2]) / (m[3] - m[1]);
    if ((m = expr.match(/^y = (\d+)x \+ (\d+); y = (\d+): ¿x\?$/))) return (m[3] - m[2]) / m[1];
  }
  if (id === "probabilidad-sociedad") {
    if ((m = expr.match(/^1 de cada (\d+) en %$/))) return 100 / m[1];
    if ((m = expr.match(/^(\d+) % de (\d+)$/))) return (m[1] * m[2]) / 100;
    if ((m = expr.match(/^De (\d+) % a (\d+) %: ¿cuántas veces\?$/))) return m[2] / m[1];
    if ((m = expr.match(/^(\d+) % de lluvia: no llueve$/))) return 100 - m[1];
  }
  if (id === "valor-absoluto") {
    if ((m = expr.match(/^\|(.+)\|$/))) return Math.abs(evaluate(m[1], 0));
    if ((m = expr.match(/^f\((\d+)\) con f\(x\) = \|x − (\d+)\|$/))) return Math.abs(m[1] - m[2]);
    if ((m = expr.match(/^Estacionamiento: (\d+) horas?$/))) {
      const [, first, next] = prompt.match(/\$([\d.]+) la primera hora y \$([\d.]+)/);
      return n(first) + (m[1] - 1) * n(next);
    }
  }
  if (id === "composicion" && (m = expr.match(/^f\(x\) = (.+), g\(x\) = (.+): ([fg])\(([fg])\((\d+)\)\)$/))) {
    const F = { f: (v) => evaluate(m[1], v), g: (v) => evaluate(m[2], v) };
    return F[m[3]](F[m[4]](Number(m[5])));
  }
  if (id === "limites") {
    if ((m = expr.match(/^lím x→(\d+) de \((.+) \+ (\d+)\)$/))) return evaluate(m[2], Number(m[1])) + Number(m[3]);
    if ((m = expr.match(/^lím x→(\d+) de \(x² − (\d+)\)\/\(x − \1\)$/))) {
      const x = Number(m[1]) + 1e-7;
      return Math.round(((x * x - m[2]) / (x - m[1])) * 1e4) / 1e4;
    }
    if (expr === "lím x→∞ de 1/x") return 0;
  }
  if (id === "derivadas") {
    // Derivada numérica, redondeada.
    const d = (f, x) => Math.round(((f(x + 1e-5) - f(x - 1e-5)) / 2e-5) * 1000) / 1000;
    if ((m = expr.match(/^f\(x\) = (.+): f'\((\d+)\)$/))) return d((x) => evaluate(m[1], x), Number(m[2]));
    if ((m = expr.match(/^f\(x\) = (.+): f'\(x\)$/))) return d((x) => evaluate(m[1], x), 1.7);
  }
  if (id === "integrales") {
    if ((m = expr.match(/^∫([₀-₉]+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+) (.+) dx$/))) {
      const [a, b] = [digits(m[1], "₀₁₂₃₄₅₆₇₈₉"), digits(m[2], "⁰¹²³⁴⁵⁶⁷⁸⁹")];
      let area = 0;
      const steps = 1000;
      for (let i = 0; i < steps; i++) area += evaluate(m[3], a + ((b - a) * (i + 0.5)) / steps) * ((b - a) / steps);
      return Math.round(area * 1000) / 1000;
    }
    if ((m = expr.match(/^Velocidad (\d+) km\/h por (\d+) h$/))) return m[1] * m[2];
    if ((m = expr.match(/^Velocidad de 0 a (\d+) m\/s en (\d+) s$/))) return (m[1] * m[2]) / 2;
  }
  return null;
}

// Lote 11: interés simple y compuesto, base de un logaritmo y número e.
const LOTE11 = ["interes-simple", "interes-compuesto", "logaritmo-base", "numero-e"];
function lote11Answer(expr, id, prompt) {
  let m;
  const n = (v) => Number(v.replace(/\./g, "").replace(",", "."));
  const r2 = (v) => Math.round(v * 100) / 100;
  const supd = (v) => Number(v.replace("⁻", "-").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)));
  const subd = (v) => Number([...v].map((c) => "₀₁₂₃₄₅₆₇₈₉".indexOf(c)).join(""));
  if (id === "interes-simple") {
    if ((m = expr.match(/^Simple: \$([\d.]+) al (\d+) % (?:mensual )?por (\d+) (?:años|meses)(, total)?$/))) {
      const i = (n(m[1]) * m[2] * m[3]) / 100;
      return m[4] ? n(m[1]) + i : i;
    }
    if ((m = expr.match(/^Simple: \$([\d.]+) con \$([\d.]+) al (\d+) %: ¿años\?$/))) return n(m[1]) / ((n(m[2]) * m[3]) / 100);
  }
  if (id === "interes-compuesto") {
    if ((m = expr.match(/^Compuesto: (interés de )?\$([\d.]+) al (\d+) % por (\d+) años$/))) {
      const total = r2(n(m[2]) * (1 + m[3] / 100) ** m[4]);
      return m[1] ? r2(total - n(m[2])) : total;
    }
    if ((m = expr.match(/^\$([\d.]+) al (\d+) % por (\d+) años: compuesto − simple$/))) {
      const [P, r, t] = [n(m[1]), m[2] / 100, Number(m[3])];
      return r2(P * (1 + r) ** t - P * (1 + r * t));
    }
  }
  if (id === "logaritmo-base") {
    if ((m = expr.match(/^log (\d+)$/))) return Math.round(Math.log10(m[1]));
    if ((m = expr.match(/^log ([\d,]+)$/))) return Math.round(Math.log10(n(m[1])));
    if ((m = expr.match(/^log([₀-₉]+) (\d+)(?: = log \2 ÷ log \d+)?$/))) return Math.round(Math.log(m[2]) / Math.log(subd(m[1])));
  }
  if (id === "numero-e") {
    if ((m = expr.match(/^ln\(e([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\)$/))) return supd(m[1]);
    if (expr === "ln 1") return 0;
    if (expr === "ln e") return 1;
    if (expr === "ln(1/e)") return -1;
    if ((m = expr.match(/^e\^\(ln (\d+)\)$/))) return Number(m[1]);
    if ((m = expr.match(/^\(1 \+ 1\/(\d)\)([²³⁴])$/))) return r2((1 + 1 / m[1]) ** supd(m[2]));
    if ((m = expr.match(/^e([²³]) con e ≈ 2,7$/))) return r2(2.7 ** supd(m[1]));
  }
  return null;
}

// Lote 12: bases de 3° a 5° Básico y problemas de la vida diaria.
const LOTE12 = ["base-mult-dos-cifras", "base-division-larga", "base-redondeo", "base-longitud", "base-tiempo", "base-masa", "base-perimetro", "base-fracciones-equivalentes",
  "problemas-compras", "problemas-ahorro", "problemas-recetas", "problemas-cuentas", "problemas-viajes", "problemas-pintar"];
function lote12Answer(expr, id, prompt) {
  let m;
  const n = (v) => Number(v.replace(/\$/g, "").replace(/\./g, "").replace(",", "."));
  const frac = (v) => { const [a, b] = v.split("/").map(Number); return a / b; };
  switch (id) {
    case "base-mult-dos-cifras":
      if ((m = expr.match(/^(?:Cajas: )?(\d+) · (\d+)$/))) return m[1] * m[2];
      break;
    case "base-division-larga":
      if ((m = expr.match(/^(\d+) ÷ (\d)$/))) { assert.equal(m[1] % m[2], 0, expr); return m[1] / m[2]; }
      if ((m = expr.match(/^Resto de (\d+) ÷ (\d)$/))) return m[1] % m[2];
      break;
    case "base-redondeo":
      if ((m = expr.match(/^(\d+) a la decena$/))) return Math.round(m[1] / 10) * 10;
      if ((m = expr.match(/^(\d+) a la centena$/))) return Math.round(m[1] / 100) * 100;
      if ((m = expr.match(/^Estimar (\d+) \+ (\d+)$/))) return Math.round(m[1] / 100) * 100 + Math.round(m[2] / 100) * 100;
      break;
    case "base-longitud": {
      const f = { km: 100000, m: 100, cm: 1, mm: 0.1 };
      if ((m = expr.match(/^([\d.,]+) (km|m|cm|mm) = \? (km|m|cm|mm)$/))) return Math.round(((n(m[1]) * f[m[2]]) / f[m[3]]) * 1000) / 1000;
      if ((m = expr.match(/^Caminar ([\d.]+) m: ¿km\?$/))) return n(m[1]) / 1000;
      break;
    }
    case "base-tiempo":
      if ((m = expr.match(/^(\d+) horas? = \? minutos$/))) return m[1] * 60;
      if ((m = expr.match(/^De (\d+):(\d+) a (\d+):(\d+)$/))) return m[3] * 60 + Number(m[4]) - (m[1] * 60 + Number(m[2]));
      if ((m = expr.match(/^(\d+) de la tarde en formato 24 h$/))) return Number(m[1]) + 12;
      if ((m = expr.match(/^(\d+) minutos en horas$/))) return m[1] / 60;
      break;
    case "base-masa":
      if ((m = expr.match(/^(\d+) kg = \? g$/))) return m[1] * 1000;
      const KILOS = { "Medio kilo": 500, "Un cuarto de kilo": 250, "Tres cuartos de kilo": 750, "Un kilo y medio": 1500, "Dos kilos y medio": 2500, "Un kilo y cuarto": 1250 };
      if ((m = expr.match(/^(.+) en gramos$/)) && KILOS[m[1]]) return KILOS[m[1]];
      if ((m = expr.match(/^(\d+) g \+ (\d+) g en kg$/))) return (+m[1] + +m[2]) / 1000;
      if ((m = expr.match(/^(\d+) kg − (\d+) g en g$/))) return m[1] * 1000 - m[2];
      break;
    case "base-perimetro":
      if ((m = expr.match(/^(?:Rectángulo de|Huerto de) (\d+) c?m por (\d+) c?m: (?:perímetro|malla)$/))) return 2 * (+m[1] + +m[2]);
      if ((m = expr.match(/^Cuadrado de lado (\d+) cm: perímetro$/))) return 4 * m[1];
      if ((m = expr.match(/^Triángulo de (\d+), (\d+) y (\d+) cm: perímetro$/))) return +m[1] + +m[2] + +m[3];
      break;
    case "base-fracciones-equivalentes":
      if ((m = expr.match(/^(\d+)\/(\d+) = \?\/(\d+)$/))) return (m[1] * m[3]) / m[2];
      if ((m = expr.match(/^(\d+)\/(\d+) = (\d+)\/\?$/))) return (m[3] * m[2]) / m[1];
      break;
    case "problemas-compras":
      if ((m = expr.match(/^(\d+) · (\d+) \+ (\d+)$/))) return m[1] * m[2] + Number(m[3]);
      if ((m = expr.match(/^Vuelto de (\$[\d.]+) con (\$[\d.]+)$/))) return n(m[1]) - n(m[2]);
      if ((m = expr.match(/^Oferta (\d) × (\$[\d.]+) o 1 × (\$[\d.]+)$/))) return m[1] * n(m[3]) - n(m[2]);
      if ((m = expr.match(/^Cuadernos: (\d+) de (\$[\d.]+)$/))) return m[1] * n(m[2]);
      break;
    case "problemas-ahorro":
      if ((m = expr.match(/^Meta ([\d.]+), tienes ([\d.]+)$/))) return n(m[1]) - n(m[2]);
      if ((m = expr.match(/^Faltan ([\d.]+), ahorras ([\d.]+)$/))) return Math.ceil(n(m[1]) / n(m[2]));
      if ((m = expr.match(/^Ahorro diario (\d+) por (\d+) días$/))) return m[1] * m[2];
      break;
    case "problemas-recetas":
      if ((m = expr.match(/^(?:Receta para|Para) (\d+) con ([\d/]+) (?:huevos?|g de harina|taza de azúcar|ml de leche|papas); para (\d+)$/))) return (frac(m[2].includes("/") ? m[2] : m[2] + "/1") * m[3]) / m[1];
      break;
    case "problemas-cuentas":
      if ((m = expr.match(/^Propina 10 % de ([\d.]+)$/))) return n(m[1]) / 10;
      if ((m = expr.match(/^([\d.]+) entre (\d+)$/))) return n(m[1]) / m[2];
      if ((m = expr.match(/^Luz: ([\d.]+) con (\d+) % de aumento$/))) return n(m[1]) * (1 + m[2] / 100);
      if ((m = expr.match(/^Agua: (\d+) m³ a \$(\d+)$/))) return m[1] * m[2];
      if ((m = expr.match(/^Agua: (\d+) m³ a \$(\d+) \+ cargo fijo \$([\d.]+)$/))) return m[1] * m[2] + n(m[3]);
      break;
    case "problemas-viajes":
      if ((m = expr.match(/^(\d+) km\/h por (\d+) h$/))) return m[1] * m[2];
      if ((m = expr.match(/^(\d+) km a (\d+) km\/h$/))) return m[1] / m[2];
      if ((m = expr.match(/^(\d+) km a (\d+) km\/h: ¿minutos\?$/))) return (m[1] / m[2]) * 60;
      if ((m = expr.match(/^Sale (\d+):(\d+), dura (\d+) h (\d+) min: ¿minutos de (?:llegada|la hora de llegada)\?$/))) return (Number(m[2]) + Number(m[4])) % 60;
      if ((m = expr.match(/^Bicicleta (\d+) km\/h, (\d+) km$/))) return m[2] / m[1];
      break;
    case "problemas-pintar":
      if ((m = expr.match(/^Pared (\d+) m por (\d+) m: área$/))) return m[1] * m[2];
      if ((m = expr.match(/^(\d+) m², tarro de (\d+) m²: tarros$/))) return Math.ceil(m[1] / m[2]);
      if ((m = expr.match(/^Piso (\d+) m por (\d+) m, caja de (\d+) m²: cajas$/))) return Math.ceil((m[1] * m[2]) / m[3]);
      if ((m = expr.match(/^Pieza (\d+) m por (\d+) m, baldosa de 1 m²: baldosas$/))) return m[1] * m[2];
      break;
  }
  return null;
}

// Lote 13: temas que faltaban de 3° Básico a 3° Medio. «ecuaciones-fracciones»
// se comprueba reemplazando x en la ecuación (más abajo).
const LOTE13 = ["base-area", "base-cuerpos", "base-simetria", "base-angulos-tipos", "base-graficos-barras", "base-division-resto", "base-fracciones-recta",
  "base-ecuaciones-cajitas", "factorizacion", "notacion-cientifica", "irracionales", "recta-pendiente", "despejar-formulas", "diagrama-cajon", "geometria-analitica"];
function lote13Answer(expr, id) {
  let m;
  const n = (v) => Number(v.replace(/−/g, "-").replace(/\./g, "").replace(",", "."));
  const sup = (v) => Number(v.replace("⁻", "-").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)));
  const P = "\\((−?\\d+), (−?\\d+)\\)";
  const SIDES = { triangular: 3, cuadrada: 4, pentagonal: 5, hexagonal: 6, octogonal: 8 };
  switch (id) {
    case "base-area":
      if ((m = expr.match(/^Rectángulo de (\d+) por (\d+) cuadraditos: área$/))) return m[1] * m[2];
      if ((m = expr.match(/^Cuadrado de lado (\d+) cm: área$/))) return m[1] ** 2;
      if ((m = expr.match(/^Rectángulo de (\d+) cm² con base (\d+) cm: altura$/))) return m[1] / m[2];
      if ((m = expr.match(/^Figura en L: (\d+) por (\d+) más (\d+) por (\d+)$/))) return m[1] * m[2] + m[3] * m[4];
      break;
    case "base-cuerpos": {
      if ((m = expr.match(/^Cubo: ¿(caras|aristas|vértices)\?$/))) return { caras: 6, aristas: 12, vértices: 8 }[m[1]];
      if ((m = expr.match(/^Prisma de base (\w+): ¿(caras|aristas|vértices)\?$/))) { const s = SIDES[m[1]]; return { caras: s + 2, aristas: 3 * s, vértices: 2 * s }[m[2]]; }
      if ((m = expr.match(/^Pirámide de base (\w+): ¿(caras|aristas|vértices)\?$/))) { const s = SIDES[m[1]]; return { caras: s + 1, aristas: 2 * s, vértices: s + 1 }[m[2]]; }
      if ((m = expr.match(/^Poliedro con (\d+) caras y (\d+) vértices: ¿aristas\?$/))) return +m[1] + +m[2] - 2;
      break;
    }
    case "base-simetria": {
      const AXES = { "un cuadrado": 4, "un rectángulo que no es cuadrado": 2, "un triángulo equilátero": 3, "un rombo que no es cuadrado": 2, "un triángulo isósceles que no es equilátero": 1 };
      if ((m = expr.match(/^Ejes de simetría de un polígono regular de (\d+) lados$/))) return Number(m[1]);
      if ((m = expr.match(/^Ejes de simetría de (.+)$/)) && AXES[m[1]]) return AXES[m[1]];
      if ((m = expr.match(/^Reflejo de (\d+) con el espejo en (\d+)$/))) return 2 * m[2] - m[1];
      if ((m = expr.match(/^Mitad pintada: (\d+) cuadraditos; figura completa$/))) return 2 * m[1];
      break;
    }
    case "base-angulos-tipos": {
      const TURN = { "Un cuarto de vuelta": 90, "Media vuelta": 180, "Tres cuartos de vuelta": 270, "Un tercio de vuelta": 120, "Un sexto de vuelta": 60 };
      if ((m = expr.match(/^Le falta a (\d+)° para un ángulo recto$/))) return 90 - m[1];
      if ((m = expr.match(/^Le falta a (\d+)° para un ángulo llano$/))) return 180 - m[1];
      if ((m = expr.match(/^(.+) en grados$/)) && TURN[m[1]]) return TURN[m[1]];
      if ((m = expr.match(/^Reloj a las (\d+):00: ángulo entre las manecillas$/))) return Math.min(30 * m[1], 360 - 30 * m[1]);
      break;
    }
    case "base-graficos-barras":
      if ((m = expr.match(/^Pictograma: cada ícono vale (\d+); hay (\d+) íconos?$/))) return m[1] * m[2];
      if ((m = expr.match(/^Barras: lunes (\d+), martes (\d+): diferencia$/))) return Math.abs(m[1] - m[2]);
      if ((m = expr.match(/^Barras: (\d+), (\d+) y (\d+): total$/))) return +m[1] + +m[2] + +m[3];
      if ((m = expr.match(/^Pictograma: cada ícono vale (\d+); total (\d+): ¿íconos\?$/))) return m[2] / m[1];
      break;
    case "base-division-resto":
      if ((m = expr.match(/^(\d+) estudiantes en grupos de (\d+): grupos completos$/))) return Math.floor(m[1] / m[2]);
      if ((m = expr.match(/^(\d+) estudiantes en grupos de (\d+): sobran$/))) return m[1] % m[2];
      if ((m = expr.match(/^(\d+) personas, autos de (\d+) asientos: autos$/))) return Math.ceil(m[1] / m[2]);
      if ((m = expr.match(/^Cociente (\d+), divisor (\d+), resto (\d+): dividendo$/))) { assert.ok(+m[3] < +m[2], expr); return m[1] * m[2] + +m[3]; }
      break;
    case "base-fracciones-recta":
      if ((m = expr.match(/^Recta de 0 a 1 en (\d+) partes: marca (\d+)$/))) return m[2] / m[1];
      if ((m = expr.match(/^1 y (\d+)\/(\d+) = \?\/(\d+)$/))) return +m[2] + +m[1];
      if ((m = expr.match(/^Más a la derecha: (\d+)\/(\d+) o (\d+)\/(\d+)$/))) return Math.max(m[1] / m[2], m[3] / m[4]);
      if ((m = expr.match(/^Punto medio entre 0 y (\d+)\/(\d+)$/))) return m[1] / m[2] / 2;
      break;
    case "base-ecuaciones-cajitas":
      if ((m = expr.match(/^□ \+ (\d+) = (\d+)$/))) return m[2] - m[1];
      if ((m = expr.match(/^□ − (\d+) = (\d+)$/))) return +m[2] + +m[1];
      if ((m = expr.match(/^(\d+) · □ = (\d+)$/))) return m[2] / m[1];
      if ((m = expr.match(/^□ ÷ (\d+) = (\d+)$/))) return m[2] * m[1];
      break;
    case "factorizacion": {
      if ((m = expr.match(/^(\d*)x \+ (\d+) = \?\((\d*)x \+ (\d+)\)$/))) {
        const k = m[2] / m[4];
        assert.equal(Number(m[1] || 1), k * Number(m[3] || 1), expr);
        return k;
      }
      if ((m = expr.match(/^x² \+ (\d+)x \+ (\d+) = \(x \+ (\d+)\)\(x \+ \?\)$/))) { const q = m[2] / m[3]; assert.equal(+m[3] + q, +m[1], expr); return q; }
      if ((m = expr.match(/^x² − (\d+) = \(x \+ \?\)\(x − \?\)$/))) return Math.sqrt(m[1]);
      if ((m = expr.match(/^x² \+ (\d+)x \+ (\d+) = \(x \+ \?\)²$/))) { assert.equal((m[1] / 2) ** 2, +m[2], expr); return m[1] / 2; }
      break;
    }
    case "notacion-cientifica":
      if ((m = expr.match(/^([\d.]+) = ([\d,]+) · 10\^\?$/))) return Math.round(Math.log10(n(m[1]) / n(m[2])));
      if ((m = expr.match(/^([\d,]+) · 10([⁰¹²³⁴⁵⁶⁷⁸⁹]+) = \?$/))) return Math.round(n(m[1]) * 10 ** sup(m[2]));
      if ((m = expr.match(/^(0,\d+) = ([\d,]+) · 10\^\?$/))) return Math.round(Math.log10(Number(m[1].replace(",", ".")) / n(m[2])));
      if ((m = expr.match(/^\(([\d,]+) · 10([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\) · \((\d+) · 10([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\) = ([\d,]+) · 10\^\?$/))) {
        assert.ok(Math.abs(n(m[1]) * n(m[3]) - n(m[5])) < 1e-9, expr);
        return sup(m[2]) + sup(m[4]);
      }
      break;
    case "irracionales":
      if ((m = expr.match(/^√(\d+) está entre \? y el siguiente entero$/))) return Math.floor(Math.sqrt(m[1]));
      if ((m = expr.match(/^√(\d+) al entero más cercano$/))) return Math.round(Math.sqrt(m[1]));
      if ((m = expr.match(/^√(\d+) · √(\d+)$/))) return Math.sqrt(m[1] * m[2]);
      if ((m = expr.match(/^Enteros entre √(\d+) y √(\d+)$/))) {
        let count = 0;
        for (let k = 0; k * k < +m[2]; k++) if (k * k > +m[1]) count++;
        return count;
      }
      break;
    case "recta-pendiente": {
      if ((m = expr.match(new RegExp(`^Pendiente de ${P} a ${P}$`)))) { const [x1, y1, x2, y2] = m.slice(1).map(n); return (y2 - y1) / (x2 - x1); }
      if ((m = expr.match(new RegExp(`^y = (−?\\d*)x \\+ n pasa por ${P}: ¿n\\?$`)))) {
        const k = m[1] === "" ? 1 : m[1] === "−" ? -1 : n(m[1]);
        return n(m[3]) - k * n(m[2]);
      }
      if ((m = expr.match(new RegExp(`^Recta por ${P} y ${P}: ¿n en y = mx \\+ n\\?$`)))) {
        const [x1, y1, x2, y2] = m.slice(1).map(n);
        return y1 - ((y2 - y1) / (x2 - x1)) * x1;
      }
      if ((m = expr.match(/^Cruce de y = (.+) e y = (.+): ¿x\?$/))) {
        const line = (s) => [evaluate(s, 1) - evaluate(s, 0), evaluate(s, 0)];
        const [[m1, a], [m2, b]] = [line(m[1]), line(m[2])];
        return (b - a) / (m1 - m2);
      }
      break;
    }
    case "despejar-formulas":
      if ((m = expr.match(/^A = b · h; A = (\d+), b = (\d+): h$/))) return m[1] / m[2];
      if ((m = expr.match(/^v = d ÷ t; v = (\d+), d = (\d+): t$/))) return m[2] / m[1];
      if ((m = expr.match(/^P = 2\(a \+ b\); P = (\d+), a = (\d+): b$/))) return m[1] / 2 - m[2];
      if ((m = expr.match(/^F = 1,8C \+ 32; F = (\d+): C$/))) return Math.round(((m[1] - 32) / 1.8) * 1e9) / 1e9;
      break;
    case "diagrama-cajon": {
      const PCT = { "sobre Q3": 25, "bajo la mediana": 50, "entre Q1 y Q3": 50, "bajo Q3": 75, "bajo Q1": 25 };
      if ((m = expr.match(/^Cajón: mín (\d+), Q1 (\d+), mediana (\d+), Q3 (\d+), máx (\d+): (rango intercuartil|rango)$/))) {
        const [min, q1, med, q3, max] = m.slice(1, 6).map(Number);
        assert.ok(min < q1 && q1 < med && med < q3 && q3 < max, expr);
        return m[6] === "rango" ? max - min : q3 - q1;
      }
      if ((m = expr.match(/^Cajón: % de los datos (.+)$/))) return PCT[m[1]];
      if ((m = expr.match(/^Q1 (\d+), Q3 (\d+): límite para datos atípicos$/))) return +m[2] + 1.5 * (m[2] - m[1]);
      break;
    }
    case "geometria-analitica":
      if ((m = expr.match(new RegExp(`^Distancia entre ${P} y ${P}$`))) || (m = expr.match(new RegExp(`^Centro ${P} y pasa por ${P}: radio$`)))) {
        const [x1, y1, x2, y2] = m.slice(1).map(n);
        return Math.hypot(x2 - x1, y2 - y1);
      }
      if ((m = expr.match(new RegExp(`^Punto medio de ${P} y ${P}: ¿x\\?$`)))) return (n(m[1]) + n(m[3])) / 2;
      if ((m = expr.match(/^\(x [+−] \d+\)² \+ \(y [+−] \d+\)² = (\d+): radio$/))) return Math.sqrt(m[1]);
      break;
  }
  return null;
}

// Lote 14: objetivos que faltaban según las Bases Curriculares.
const LOTE14 = ["base-calendario", "base-redes-vistas", "base-diagrama-puntos", "base-numeros-grandes", "base-decimales-comparar", "base-paralelas", "base-posibilidad",
  "base-volumen-cubitos", "base-cuadriculas", "base-cero-uno", "base-patrones", "triangulos-clasificar", "angulos-paralelas", "trigonometria-aplicada", "complejos-division",
  "circunferencia-secantes", "ipc-uf"];
function lote14Answer(expr, id) {
  let m;
  const n = (v) => Number(String(v).replace(/−/g, "-").replace(/\$/g, "").replace(/\.(?=\d{3})/g, "").replace(",", "."));
  const SIDES = { triangular: 3, cuadrada: 4, pentagonal: 5, hexagonal: 6, octogonal: 8 };
  const stem = expr.split("\n")[0];
  // Seguro (1), posible (2) o imposible (3) según la probabilidad.
  const chance = (p) => (p === 1 ? 1 : p === 0 ? 3 : 2);
  const cplx = (s) => {
    const t = s.replace(/−/g, "-").replace(/\s/g, "");
    const mm = t.match(/^(-?\d+)?([+-]\d*)?i?$/);
    if (!t.includes("i")) return [Number(t), 0];
    const re = /^(-?\d+)([+-]\d*)i$/.exec(t);
    if (re) return [Number(re[1]), re[2] === "+" ? 1 : re[2] === "-" ? -1 : Number(re[2])];
    const im = /^(-?\d*)i$/.exec(t);
    return [0, im[1] === "" ? 1 : im[1] === "-" ? -1 : Number(im[1])];
  };
  switch (id) {
    case "base-calendario":
      if ((m = stem.match(/^Del (\d+) al (\d+) de marzo: ¿cuántos días después\?$/))) return m[2] - m[1];
      if ((m = stem.match(/^(\d+) semanas = \? días$/))) return 7 * m[1];
      if ((m = stem.match(/^Línea de tiempo: de (\d+) a (\d+)$/))) return m[2] - m[1];
      if ((m = stem.match(/^(\d+) semanas? y (\d+) días?: ¿cuántos días\?$/))) return 7 * m[1] + Number(m[2]);
      break;
    case "base-redes-vistas":
      if ((m = stem.match(/^Red de un prisma de base (\w+): figuras$/))) return SIDES[m[1]] + 2;
      if ((m = stem.match(/^Red de una pirámide de base (\w+): figuras$/))) return SIDES[m[1]] + 1;
      if ((m = stem.match(/^Muro de (\d+) por (\d+) cubos: vista de frente$/))) return m[1] * m[2];
      if ((m = stem.match(/^Muro de (\d+) por (\d+) cubos: vista desde arriba$/))) return Number(m[1]);
      break;
    case "base-diagrama-puntos": {
      const data = (stem.match(/^Dado: ([\d, ]+)\./)?.[1] ?? "").split(", ").map(Number);
      const freq = (v) => data.filter((x) => x === v).length;
      const vals = [...new Set(data)];
      if ((m = stem.match(/¿Puntos sobre el (\d)\?$/))) return freq(Number(m[1]));
      if (/¿Qué número salió más\?$/.test(stem)) return vals.reduce((a, b) => (freq(b) > freq(a) ? b : a));
      if (/¿Qué número salió menos\?$/.test(stem)) return vals.reduce((a, b) => (freq(b) < freq(a) ? b : a));
      if ((m = stem.match(/¿Cuántos resultados mayores que (\d)\?$/))) return data.filter((x) => x > Number(m[1])).length;
      break;
    }
    case "base-numeros-grandes": {
      if ((m = stem.match(/^¿Cuánto vale el (\d) en ([\d.]+)\?$/))) {
        const digits = m[2].replace(/\./g, "");
        assert.equal(digits.split(m[1]).length, 2, `${expr}: la cifra no se repite`);
        return m[1] * 10 ** (digits.length - 1 - digits.indexOf(m[1]));
      }
      if ((m = stem.match(/^(\d) mill(?:ón|ones) (\d+) mil (\d+)$/))) return m[1] * 1e6 + m[2] * 1000 + Number(m[3]);
      if ((m = stem.match(/^([\d.]+) redondeado al millón$/))) return Math.round(n(m[1]) / 1e6) * 1e6;
      if ((m = stem.match(/^¿Cuántos miles completos hay en ([\d.]+)\?$/))) return Math.floor(n(m[1]) / 1000);
      break;
    }
    case "base-decimales-comparar":
      if ((m = stem.match(/^(\d+)\/(\d+) como decimal$/))) return m[1] / m[2];
      if ((m = stem.match(/^Mayor: ([\d,]+) o ([\d,]+)$/))) return Math.max(n(m[1]), n(m[2]));
      if ((m = stem.match(/^Menor: (.+)$/))) return Math.min(...m[1].split(", ").map(n));
      if ((m = stem.match(/^([\d,]+) = \?\/(\d+)$/))) return Math.round(n(m[1]) * m[2]);
      break;
    case "base-paralelas": {
      const PAR = { "un cuadrado": 2, "un rectángulo": 2, "un trapecio que no es paralelogramo": 1, "un triángulo": 0, "un hexágono regular": 3, "un paralelogramo": 2 };
      const RIGHT = { "un cuadrado": 4, "un rectángulo": 4, "un triángulo rectángulo": 1, "un trapecio rectángulo": 2, "un rombo que no es cuadrado": 0 };
      if ((m = stem.match(/^Pares de lados paralelos en (.+)$/))) return PAR[m[1]];
      if ((m = stem.match(/^Ángulos rectos en (.+)$/))) return RIGHT[m[1]];
      if ((m = stem.match(/^Prisma de base (\w+): aristas paralelas a una arista de pie$/))) return SIDES[m[1]] - 1;
      if ((m = stem.match(/^Rectas que se cortan en (\d+)°: falta para ser perpendiculares$/))) return 90 - m[1];
      break;
    }
    case "base-posibilidad":
      if ((m = stem.match(/^Bolsa con (\d+) rojas? y (\d+) azul(?:es)?: sacar una roja$/))) return chance(m[1] / (+m[1] + +m[2]));
      if ((m = stem.match(/^Dado: sacar un número menor que (\d)$/))) return chance([1, 2, 3, 4, 5, 6].filter((v) => v < m[1]).length / 6);
      if ((m = stem.match(/^Bolsa A: (\d+) rojas? de (\d+); bolsa B: (\d+) rojas? de (\d+)\./))) {
        const [a, b] = [m[1] / m[2], m[3] / m[4]];
        return a > b ? 1 : a < b ? 2 : 3;
      }
      if ((m = stem.match(/^Ruleta de (\d+) partes iguales, (\d+) rojas?:/))) return +m[2] > m[1] - m[2] ? 1 : +m[2] < m[1] - m[2] ? 2 : 3;
      break;
    case "base-volumen-cubitos":
      if ((m = stem.match(/^Caja de (\d+) por (\d+) por (\d+) cubitos$/))) return m[1] * m[2] * m[3];
      if ((m = stem.match(/^Cubo de (\d+) cubitos por lado$/))) return m[1] ** 3;
      if ((m = stem.match(/^Caja A: (\d+)·(\d+)·(\d+); caja B: (\d+)·(\d+)·(\d+): diferencia$/))) return Math.abs(m[1] * m[2] * m[3] - m[4] * m[5] * m[6]);
      if ((m = stem.match(/^Caja de (\d+) cubitos con piso de (\d+) por (\d+): capas$/))) return m[1] / (m[2] * m[3]);
      break;
    case "base-cuadriculas":
      if ((m = stem.match(/^Desde la columna (\d+): (\d+) a la derecha$/))) return +m[1] + +m[2];
      if ((m = stem.match(/^Desde la fila (\d+): (\d+) hacia (arriba|abajo)$/))) {
        const r = m[3] === "arriba" ? +m[1] + +m[2] : m[1] - m[2];
        assert.ok(r >= 1, `${expr}: las filas parten en 1`);
        return r;
      }
      if ((m = stem.match(/^De \((\d+), (\d+)\) a \((\d+), (\d+)\): pasos mínimos$/))) return Math.abs(m[3] - m[1]) + Math.abs(m[4] - m[2]);
      if ((m = stem.match(/^Mapa: cada cuadrado (\d+) m; (\d+) cuadrados?$/))) return m[1] * m[2];
      break;
    case "base-cero-uno":
      if ((m = stem.match(/^(\d+) · (\d+)$/))) return m[1] * m[2];
      if ((m = stem.match(/^(\d+) ÷ (\d+)$/))) return m[1] / m[2];
      break;
    case "base-patrones": {
      if ((m = stem.match(/^([\d, ]+), \?$/))) {
        const s = m[1].split(", ").map(Number);
        const [d, r] = [s[1] - s[0], s[1] / s[0]];
        if (s[2] - s[1] === d) return s.at(-1) + d;
        assert.equal(s[2] / s[1], r, expr);
        return s.at(-1) * r;
      }
      if ((m = stem.match(/^(\d+), (\d+), (\d+), …: número en la posición (\d+)$/))) return +m[1] + (m[4] - 1) * (m[2] - m[1]);
      break;
    }
    case "triangulos-clasificar": {
      if ((m = stem.match(/^Triángulo de lados (\d+), (\d+), (\d+) cm$/))) {
        const distinct = new Set(m.slice(1, 4)).size;
        return distinct === 1 ? 1 : distinct === 2 ? 2 : 3;
      }
      if ((m = stem.match(/^Triángulo con ángulos (\d+)°, (\d+)°, (\d+)°$/))) {
        assert.equal(+m[1] + +m[2] + +m[3], 180, expr);
        const big = Math.max(m[1], m[2], m[3]);
        return big < 90 ? 1 : big === 90 ? 2 : 3;
      }
      if ((m = stem.match(/^¿Se arma un triángulo con (\d+), (\d+) y (\d+) cm\?$/))) {
        const [a, b, c] = m.slice(1, 4).map(Number).sort((x, y) => x - y);
        return a + b > c ? 1 : 2;
      }
      if ((m = stem.match(/^Lados de (\d+) y (\d+) cm: tercer lado más largo \(entero\)$/))) return +m[1] + +m[2] - 1;
      break;
    }
    case "angulos-paralelas":
      if ((m = stem.match(/^Paralelas cortadas por una transversal: ángulo de (\d+)°; su (correspondiente|alterno interno|colateral interno)$/))) return m[2] === "colateral interno" ? 180 - m[1] : Number(m[1]);
      if ((m = stem.match(/^Triángulo entre paralelas: ángulos de (\d+)° y (\d+)° en la base; ¿ángulo de arriba\?$/))) { const r = 180 - m[1] - m[2]; assert.ok(r > 0, expr); return r; }
      break;
    case "trigonometria-aplicada":
      if ((m = stem.match(/^Elevación con tan = ([\d,]+), a (\d+) m: altura$/))) return n(m[1]) * m[2];
      if ((m = stem.match(/^Rampa de (\d+) m inclinada 30° \(sen 30° = 0,5\): altura$/))) return m[1] * Math.sin(Math.PI / 6);
      if ((m = stem.match(/^Escalera de (\d+) m a 60° del suelo \(cos 60° = 0,5\): distancia al muro$/))) return m[1] * Math.cos(Math.PI / 3);
      if ((m = stem.match(/^Poste de (\d+) m, tan del ángulo del sol = ([\d,]+): sombra$/))) return m[1] / n(m[2]);
      break;
    case "complejos-division": {
      const div = ([a, b], [c, d]) => [(a * c + b * d) / (c * c + d * d), (b * c - a * d) / (c * c + d * d)];
      if ((m = stem.match(/^\((.+)\) ÷ (\d+): parte real$/))) return div(cplx(m[1]), [Number(m[2]), 0])[0];
      if ((m = stem.match(/^\((.+)\) ÷ i: parte real$/))) return div(cplx(m[1]), [0, 1])[0];
      if ((m = stem.match(/^(\d+) ÷ \((.+)\): parte (real|imaginaria)$/))) return div([Number(m[1]), 0], cplx(m[2]))[m[3] === "real" ? 0 : 1];
      break;
    }
    case "circunferencia-secantes":
      if ((m = stem.match(/^Secantes: PA = (\d+), PB = (\d+), PC = (\d+): PD$/))) return (m[1] * m[2]) / m[3];
      if ((m = stem.match(/^Tangente: PA = (\d+), PB = (\d+): PT$/))) return Math.sqrt(m[1] * m[2]);
      if ((m = stem.match(/^Cuerdas que se cortan: arcos de (\d+)° y (\d+)°: ángulo$/))) return (+m[1] + +m[2]) / 2;
      if ((m = stem.match(/^Secantes desde fuera: arcos de (\d+)° y (\d+)°: ángulo$/))) return (m[1] - m[2]) / 2;
      if ((m = stem.match(/^Cuadrilátero inscrito: un ángulo de (\d+)°; el opuesto$/))) return 180 - m[1];
      break;
    case "ipc-uf":
      if ((m = stem.match(/^\$([\d.]+) con IPC de (\d+) %$/))) return n(m[1]) * (1 + m[2] / 100);
      if ((m = stem.match(/^(\d+) UF con UF = \$([\d.]+)$/))) return m[1] * n(m[2]);
      if ((m = stem.match(/^\$([\d.]+) en UF \(UF = \$([\d.]+)\)$/))) return n(m[1]) / n(m[2]);
      if ((m = stem.match(/^Sueldo sube (\d+) %, IPC (\d+) %: aumento real aproximado$/))) return m[1] - m[2];
      break;
  }
  return null;
}

// Lote 17: profundización de 2° Medio (indicadores del Programa de Estudio).
const LOTE17 = ["ecuacion-formula", "ecuacion-completar", "problemas-cuadraticas", "parabola-canonica", "inversa-formula", "vectores-trig", "angulos-razones", "cambio-recursivo", "logaritmos-propiedades"];
function lote17Answer(expr, id) {
  let m;
  const n = (v) => Number(String(v).replace(/−/g, "-").replace(/\.(?=\d{3})/g, "").replace(",", "."));
  const stem = expr.split("\n")[0];
  // «2x² − 8x − 24» → [2, −8, −24].
  const parseQuad = (s) => {
    const t = s.replace(/−/g, "-").replace(/\s/g, "");
    const a = t.match(/^([+-]?\d*)x²/);
    const b = t.match(/([+-]\d*)x(?!²)/);
    const c = t.match(/([+-]\d+)$/);
    const k = (v) => (v === "" || v === "+" ? 1 : v === "-" ? -1 : Number(v));
    return [a ? k(a[1]) : 0, b ? k(b[1]) : 0, c && !/x/.test(c[0]) ? Number(c[1]) : 0];
  };
  const roots = (a, b, c) => {
    const d = b * b - 4 * a * c;
    return [(-b + Math.sqrt(d)) / (2 * a), (-b - Math.sqrt(d)) / (2 * a)];
  };
  const SUBS = (s) => Number([...s].map((c) => "₀₁₂₃₄₅₆₇₈₉".indexOf(c)).join(""));
  const SUPS = (s) => Number([...s].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join(""));
  switch (id) {
    case "ecuacion-formula": {
      if ((m = stem.match(/^Δ de (.+) = 0$/))) { const [a, b, c] = parseQuad(m[1]); return b * b - 4 * a * c; }
      if ((m = stem.match(/^(.+) = 0$/))) { const [a, b, c] = parseQuad(m[1]); const d = b * b - 4 * a * c; return d > 0 ? 1 : d === 0 ? 2 : 3; }
      if ((m = stem.match(/^(.+) = 0: solución (mayor|menor)$/))) { const r = roots(...parseQuad(m[1])); return m[2] === "mayor" ? Math.max(...r) : Math.min(...r); }
      break;
    }
    case "ecuacion-completar": {
      if ((m = stem.match(/^\(x ([+−]) (\d+)\)² = (\d+): solución mayor$/))) return (m[1] === "+" ? -1 : 1) * m[2] + Math.sqrt(m[3]);
      if ((m = stem.match(/^\((\d)x ([+−]) (\d+)\)² = (\d+): solución mayor$/))) { const b = (m[2] === "+" ? 1 : -1) * m[3]; return Math.max((Math.sqrt(m[4]) - b) / m[1], (-Math.sqrt(m[4]) - b) / m[1]); }
      if ((m = stem.match(/^x² \+ (\d+)x = (.+): solución mayor$/))) return Math.max(...roots(1, Number(m[1]), -n(m[2])));
      if ((m = stem.match(/^x² − (\d+)x ([+−]) (\d+) = 0 → \(x − (\d+)\)² = \?$/))) { const c = (m[2] === "+" ? 1 : -1) * m[3]; assert.equal(m[1] / 2, Number(m[4]), expr); return (m[1] / 2) ** 2 - c; }
      break;
    }
    case "problemas-cuadraticas":
      if ((m = stem.match(/^Rectángulo: largo = ancho \+ (\d+), área (\d+) cm²: ancho$/))) return Math.max(...roots(1, Number(m[1]), -m[2]));
      if ((m = stem.match(/^Dos números consecutivos multiplicados dan (\d+): el menor \(positivo\)$/))) return Math.max(...roots(1, 1, -m[1]));
      if ((m = stem.match(/^Cuadrado: si al lado le sumas (\d+), el área es (\d+): lado original$/))) return Math.sqrt(m[2]) - m[1];
      if ((m = stem.match(/^Pelota: h\(t\) = −5t² \+ (\d+)t; ¿cuándo vuelve al suelo\?$/))) return m[1] / 5;
      break;
    case "parabola-canonica": {
      if ((m = stem.match(/^y = (−?\d*)\(x ([+−]) (\d+)\)²(?: [+−] \d+)?: x del vértice$/))) return (m[2] === "+" ? -1 : 1) * m[3];
      if ((m = stem.match(/^y = (.+): y del vértice$/))) { const [a, b, c] = parseQuad(m[1]); const x = -b / (2 * a); return a * x * x + b * x + c; }
      if ((m = stem.match(/^y = (.+): ¿hacia dónde abre\?$/))) return parseQuad(m[1])[0] > 0 ? 1 : 2;
      if ((m = stem.match(/^h\(t\) = −5t² \+ (\d+)t: altura máxima$/))) { const t = m[1] / 10; return -5 * t * t + m[1] * t; }
      break;
    }
    case "inversa-formula":
      if ((m = stem.match(/^f\(x\) = (\d+)x [+−] \d+: pendiente de f⁻¹$/))) return 1 / m[1];
      if ((m = stem.match(/^f\(x\) = (\d+)x ([+−]) (\d+) → f⁻¹\(x\) = \(x ([+−]) (\d+)\) ÷ \?$/))) { assert.notEqual(m[2], m[4], expr); assert.equal(m[3], m[5], expr); return Number(m[1]); }
      if ((m = stem.match(/^f\(x\) = x² ([+−]) (\d+), x ≥ 0: f⁻¹\((.+)\)$/))) return Math.sqrt(n(m[3]) - (m[1] === "+" ? 1 : -1) * m[2]);
      if ((m = stem.match(/^\((.+), (.+)\) está en f: ¿x del punto en f⁻¹\?$/))) return n(m[2]);
      break;
    case "vectores-trig":
      if ((m = stem.match(/^Vector de módulo (\d+) a 60° del eje x \(cos 60° = 0,5\): componente x$/))) return m[1] * Math.cos(Math.PI / 3);
      if ((m = stem.match(/^Vector de módulo (\d+) a 30° del eje x \(sen 30° = 0,5\): componente y$/))) return m[1] * Math.sin(Math.PI / 6);
      if ((m = stem.match(/^Componentes (\d+) y (\d+): módulo del vector$/))) return Math.hypot(m[1], m[2]);
      if ((m = stem.match(/^Proyección de un vector de módulo (\d+) sobre una recta a (\d+)° \(cos \d+° = [\d,]+\)$/))) return Math.round(m[1] * Math.cos((m[2] * Math.PI) / 180) * 1e9) / 1e9;
      break;
    case "angulos-razones": {
      const deg = (r) => Math.round((r * 180) / Math.PI);
      const val = { "0,5": 0.5, "1": 1, "√3/2": Math.sqrt(3) / 2, "√2/2": Math.SQRT2 / 2 };
      if ((m = stem.match(/^(sen|cos|tan) α = (.+), α agudo: ¿α\?$/))) return deg({ sen: Math.asin, cos: Math.acos, tan: Math.atan }[m[1]](val[m[2]]));
      if ((m = stem.match(/^Triángulo rectángulo con cateto opuesto (\d+) e hipotenusa (\d+): ¿α\?$/))) return deg(Math.asin(m[1] / m[2]));
      if ((m = stem.match(/^Triángulo rectángulo con cateto adyacente (\d+) e hipotenusa (\d+): ¿α\?$/))) return deg(Math.acos(m[1] / m[2]));
      if ((m = stem.match(/^Triángulo rectángulo con los dos catetos de (\d+): ¿α\?$/))) return deg(Math.atan(1));
      if ((m = stem.match(/^Triángulo rectángulo con un ángulo de (\d+)°: el otro agudo$/))) return 90 - m[1];
      if ((m = stem.match(/^Ángulo de 60°, cateto adyacente (\d+) \(cos 60° = 0,5\): hipotenusa$/))) return Math.round(m[1] / Math.cos(Math.PI / 3));
      break;
    }
    case "cambio-recursivo": {
      if ((m = stem.match(/^f\(t \+ 1\) = f\(t\) ([+−]) (\d+) % · f\(t\); f\(0\) = ([\d.]+): f\((\d)\)$/))) {
        let v = n(m[3]);
        for (let t = 0; t < Number(m[4]); t++) v += (m[1] === "+" ? 1 : -1) * (Number(m[2]) / 100) * v;
        return Math.round(v * 1e6) / 1e6;
      }
      if ((m = stem.match(/^f\(t \+ 1\) − f\(t\) = a · f\(t\); de ([\d.]+) pasa a ([\d.]+): ¿a en %\?$/))) return Math.round(((n(m[2]) - n(m[1])) / n(m[1])) * 100);
      break;
    }
    case "logaritmos-propiedades": {
      const log = (b, x) => Math.round((Math.log(x) / Math.log(b)) * 1e9) / 1e9;
      if ((m = stem.match(/^log([₀-₉]+) (\d+) \+ log[₀-₉]+ (\d+)$/))) return log(SUBS(m[1]), m[2] * m[3]);
      if ((m = stem.match(/^log([₀-₉]+) (\d+) − log[₀-₉]+ (\d+)$/))) return log(SUBS(m[1]), m[2] / m[3]);
      if ((m = stem.match(/^log([₀-₉]+) \((\d+)\)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/))) return log(SUBS(m[1]), m[2] ** SUPS(m[3]));
      if ((m = stem.match(/^√(\d+) ÷ √(\d+)$/))) return Math.sqrt(m[1] / m[2]);
      break;
    }
  }
  return null;
}

// Lote 16: profundización de 1° Medio (indicadores del Programa de Estudio).
const LOTE16 = ["sistemas-metodos", "rectas-ax-by", "completar-cuadrado", "cono-area", "potencias-racionales", "racionales-propiedades", "segmentos-circulares", "homotecia-propiedades", "arboles-probabilidad"];
function lote16Answer(expr, id) {
  let m;
  const n = (v) => Number(String(v).replace(/−/g, "-").replace(/\$/g, "").replace(/\.(?=\d{3})/g, "").replace(",", "."));
  const stem = expr.split("\n")[0];
  const supd = (s) => Number(s.replace("⁻", "-").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)));
  const r2 = (v) => Math.round(v * 100) / 100;
  // «−2x», «x», «3y»: coeficiente de una letra en un lado de la ecuación.
  const coefOf = (side, letter) => {
    const t = side.replace(/−/g, "-").replace(/\s/g, "");
    const mm = t.match(new RegExp(`([+-]?\\d*)${letter}`));
    if (!mm) return 0;
    return mm[1] === "" || mm[1] === "+" ? 1 : mm[1] === "-" ? -1 : Number(mm[1]);
  };
  const constOf = (side) => {
    const t = side.replace(/−/g, "-").replace(/\s/g, "").replace(/[+-]?\d*[xy]/g, "");
    return t ? Number(t) : 0;
  };
  switch (id) {
    case "sistemas-metodos": {
      if ((m = stem.match(/^y = (.+) ; (.+) \+ y = (.+)$/))) {
        const [mm, b, a, c] = [coefOf(m[1], "x"), constOf(m[1]), coefOf(m[2], "x"), n(m[3])];
        return (c - b) / (a + mm);
      }
      if ((m = stem.match(/^y = (.+) ; y = (.+)$/))) return (constOf(m[2]) - constOf(m[1])) / (coefOf(m[1], "x") - coefOf(m[2], "x"));
      if ((m = stem.match(/^(.+) = (\d+) ; (.+) = (\d+)$/))) {
        const [a1, b1, c1, a2, b2, c2] = [coefOf(m[1], "x"), coefOf(m[1], "y"), Number(m[2]), coefOf(m[3], "x"), coefOf(m[3], "y"), Number(m[4])];
        if (a1 * b2 - a2 * b1 !== 0) return 1;
        return a1 * c2 === a2 * c1 ? 3 : 2;
      }
      if ((m = stem.match(/^Adultos \$([\d.]+), niños \$([\d.]+): (\d+) personas pagan \$([\d.]+); ¿adultos\?$/))) {
        const [p, q, tot, pay] = [n(m[1]), n(m[2]), Number(m[3]), n(m[4])];
        return (pay - q * tot) / (p - q);
      }
      break;
    }
    case "rectas-ax-by": {
      const parse = (eq) => { const [l, r] = eq.split(" = "); return [coefOf(l, "x"), coefOf(l, "y"), n(r)]; };
      if ((m = stem.match(/^(.+): pendiente$/))) { const [a, b] = parse(m[1]); return -a / b; }
      if ((m = stem.match(/^(.+): corte con el eje y$/))) { const [, b, c] = parse(m[1]); return c / b; }
      if ((m = stem.match(/^(.+): y cuando x = (.+)$/))) { const [a, b, c] = parse(m[1]); return (c - a * n(m[2])) / b; }
      if ((m = stem.match(/^Paralela a (.+) por \((.+), (.+)\): ¿nuevo c\?$/))) { const [a, b] = parse(m[1]); return a * n(m[2]) + b * n(m[3]); }
      break;
    }
    case "completar-cuadrado":
      if ((m = stem.match(/^x² ([+−]) (\d+)x \+ \? = \(x [+−] (\d+)\)²$/))) { assert.equal(m[2] / 2, Number(m[3]), expr); return (m[2] / 2) ** 2; }
      if ((m = stem.match(/^x² \+ (\d+)x ([+−]) (\d+) = \(x \+ (\d+)\)² \+ \?$/))) return (m[2] === "+" ? 1 : -1) * m[3] - (m[1] / 2) ** 2;
      if ((m = stem.match(/^\(x \+ (\d+)\)² − \(x − (\d+)\)²: coeficiente de x$/))) return 2 * m[1] + 2 * m[2];
      break;
    case "cono-area": {
      if ((m = stem.match(/^Cono: radio (\d+) cm, altura (\d+) cm: generatriz$/))) return Math.hypot(m[1], m[2]);
      if ((m = stem.match(/^Cono: radio (\d+) cm, generatriz (\d+) cm: área lateral$/))) return r2(3.14 * m[1] * m[2]);
      if ((m = stem.match(/^Cono: radio (\d+) cm: área de la base$/))) return r2(3.14 * m[1] ** 2);
      if ((m = stem.match(/^Cono: radio (\d+) cm, altura (\d+) cm: área total$/))) { const g = Math.hypot(m[1], m[2]); return r2(3.14 * m[1] * g + 3.14 * m[1] ** 2); }
      break;
    }
    case "potencias-racionales": {
      if ((m = stem.match(/^\((\d+)\/(\d+)\)([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/))) return (m[1] / m[2]) ** supd(m[3]);
      if ((m = stem.match(/^\((\d+)\/(\d+)\)([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+) · \((\d+)\/(\d+)\)([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/))) return (m[1] / m[2]) ** supd(m[3]) * (m[4] / m[5]) ** supd(m[6]);
      if ((m = stem.match(/^\(\((\d+)\/(\d+)\)([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)\)([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/))) return ((m[1] / m[2]) ** supd(m[3])) ** supd(m[4]);
      break;
    }
    case "racionales-propiedades": {
      if ((m = stem.match(/^¿El conjunto más pequeño al que pertenece (.+)\?$/))) {
        const t = m[1].replace(/−/g, "-");
        const v = t.includes("/") ? t.split("/").reduce((a, b) => a / b) : n(t);
        return Number.isInteger(v) ? (v > 0 ? 1 : 2) : 3;
      }
      if ((m = stem.match(/^(\d+)\/(\d+) · (\d+) \+ (\d+)\/(\d+) · (\d+)$/))) return (m[1] / m[2]) * m[3] + (m[4] / m[5]) * m[6];
      if ((m = stem.match(/^(\d+) \+ (\d+)\/(\d+) \+ (\d+) \+ (\d+)\/(\d+)$/))) return Number(m[1]) + m[2] / m[3] + Number(m[4]) + m[5] / m[6];
      if ((m = stem.match(/^La (mitad|tercera parte|cuarta parte) de un número, aumentada en (\d+), es (\d+)$/))) {
        const k = { mitad: 2, "tercera parte": 3, "cuarta parte": 4 }[m[1]];
        return (m[3] - m[2]) * k;
      }
      break;
    }
    case "segmentos-circulares": {
      if ((m = stem.match(/^Sector de (\d+)°, radio (\d+) cm: perímetro$/))) return r2((2 * 3.14 * m[2] * m[1]) / 360 + 2 * m[2]);
      if ((m = stem.match(/^Semicírculo de radio (\d+) cm: perímetro$/))) return r2(3.14 * m[1] + 2 * m[1]);
      if ((m = stem.match(/^Segmento circular de 90°, radio (\d+) cm: área$/))) return r2((3.14 * m[1] ** 2) / 4 - m[1] ** 2 / 2);
      if ((m = stem.match(/^Semicírculo menos triángulo inscrito, radio (\d+) cm: área$/))) return r2((3.14 * m[1] ** 2) / 2 - m[1] ** 2);
      break;
    }
    case "homotecia-propiedades":
      if ((m = stem.match(/^Área (\d+) cm², homotecia k = ([\d,]+): nueva área$/))) return m[1] * n(m[2]) ** 2;
      if ((m = stem.match(/^\((.+), (.+)\) con centro \(0, 0\) y k = −(\d+): ¿x\?$/))) return -m[3] * n(m[1]);
      if ((m = stem.match(/^Área de (\d+) a (\d+) cm²: ¿k\?$/))) return Math.sqrt(m[2] / m[1]);
      if ((m = stem.match(/^Perímetro (\d+) cm y área (\d+) cm²; k = ([\d,]+): nuevo perímetro$/))) return m[1] * n(m[3]);
      break;
    case "arboles-probabilidad": {
      if ((m = stem.match(/^Bolsa: (\d+) rojas y (\d+) azules; saco 2 (sin devolver|devolviendo): (.+)$/))) {
        const [r, a] = [Number(m[1]), Number(m[2])];
        const tot = r + a;
        const back = m[3] === "devolviendo";
        // Probabilidad de sacar dos del mismo color (rama doble del árbol).
        const both = (k) => (k / tot) * ((back ? k : k - 1) / (back ? tot : tot - 1));
        if (m[4] === "ambas rojas") return both(r);
        if (m[4] === "una de cada color") return 1 - both(r) - both(a);
        if (m[4] === "al menos una roja") return 1 - both(a);
      }
      break;
    }
  }
  return null;
}

// Lote 15: objetivos que estaban cubiertos a medias.
const LOTE15 = ["base-numeros-mil", "base-rectangulos-disenar", "inecuaciones-racionales", "sistemas-inecuaciones", "regla-de-tres-compuesta", "fracciones-complejas", "elegir-razon-trig", "circunferencia-propiedades", "racionalizacion", "ecuaciones-exponenciales", "cuadrilateros-propiedades", "triangulos-propiedades", "diagonales-poligonos", "cubos-notables", "angulo-semi-inscrito", "decimales-periodicos", "cilindro-area", "rotaciones-plano", "promedio-tablas", "problemas-sistemas", "dominio-recorrido", "problemas-edades", "areas-sombreadas", "ecuaciones-logaritmicas", "ecuaciones-valor-absoluto", "ecuaciones-trigonometricas", "sistemas-3x3", "inecuaciones-exponenciales", "problemas", "circulos", "probabilidad-experimental", "nubes-comparar"];
function lote15Answer(expr, id) {
  let m;
  const n = (v) => Number(String(v).replace(/−/g, "-").replace(/\.(?=\d{3})/g, "").replace(",", "."));
  const stem = expr.split("\n")[0];
  // Prueba enteros en un rango amplio: el menor (o el mayor) que cumple.
  const integers = Array.from({ length: 401 }, (_, i) => i - 200);
  const holds = (f, op, r) => (x) => ({ ">": f(x) > r, "≥": f(x) >= r, "<": f(x) < r, "≤": f(x) <= r })[op];
  switch (id) {
    case "base-numeros-mil":
      if ((m = stem.match(/^De (\d+) en \d+: ([\d., ]+), \?$/))) { const s = m[2].split(", ").map(n); assert.equal(s[1] - s[0], Number(m[1]), expr); return s.at(-1) + Number(m[1]); }
      if ((m = stem.match(/^(\d) mil (\d+)$/))) return m[1] * 1000 + Number(m[2]);
      if ((m = stem.match(/^Mayor: ([\d.]+) o ([\d.]+)$/))) return Math.max(n(m[1]), n(m[2]));
      if ((m = stem.match(/^¿Cuántas centenas completas hay en ([\d.]+)\?$/))) return Math.floor(n(m[1]) / 100);
      break;
    case "base-rectangulos-disenar":
      if ((m = stem.match(/^Perímetro (\d+) cm y largo (\d+) cm: ancho$/))) return m[1] / 2 - m[2];
      if ((m = stem.match(/^Área (\d+) cm² y largo (\d+) cm: perímetro$/))) return 2 * (+m[2] + m[1] / m[2]);
      if ((m = stem.match(/^Rectángulos de lados enteros con área (\d+) cm²$/))) {
        let c = 0;
        for (let s = 1; s * s <= m[1]; s++) if (m[1] % s === 0) c++;
        return c;
      }
      if ((m = stem.match(/^Perímetro (\d+) cm: mayor área con lados enteros$/))) {
        let best = 0;
        for (let a = 1; a < m[1] / 2; a++) best = Math.max(best, a * (m[1] / 2 - a));
        return best;
      }
      break;
    case "inecuaciones-racionales": {
      if ((m = stem.match(/^x\/(\d) \+ (\d+) > (\d+): menor entero$/))) return integers.find(holds((x) => x / m[1] + Number(m[2]), ">", Number(m[3])));
      if ((m = stem.match(/^([\d,]+)x − (\d+) ≤ ([\d,−-]+): mayor entero$/))) return integers.findLast(holds((x) => n(m[1]) * x - m[2], "≤", n(m[3]) + 1e-9));
      if ((m = stem.match(/^−x\/(\d) > (\d+): mayor entero$/))) return integers.findLast(holds((x) => -x / m[1], ">", Number(m[2])));
      if ((m = stem.match(/^\(x ([+−]) (\d+)\)\/(\d) ≥ (\d+): menor entero$/))) {
        const b = (m[1] === "+" ? 1 : -1) * m[2];
        return integers.find(holds((x) => (x + b) / m[3], "≥", Number(m[4])));
      }
      break;
    }
    case "sistemas-inecuaciones": {
      if ((m = stem.match(/^x > (\d+) y x < (\d+): ¿cuántos enteros sirven\?$/))) {
        return integers.filter((x) => x > Number(m[1]) && x < Number(m[2])).length;
      }
      if ((m = stem.match(/^x − (\d+) > (\d+) y (\d+)x ≤ (\d+): ¿cuántos enteros sirven\?$/))) {
        return integers.filter((x) => x - Number(m[1]) > Number(m[2]) && Number(m[3]) * x <= Number(m[4])).length;
      }
      if ((m = stem.match(/^x \+ (\d+) ≥ (\d+) y (\d+)x ≤ (\d+): menor entero$/))) {
        return integers.find((x) => x + Number(m[1]) >= Number(m[2]) && Number(m[3]) * x <= Number(m[4]));
      }
      if ((m = stem.match(/^(\d+)x − (\d+) > ([−-]?\d+) y −x ≥ −(\d+): mayor entero$/))) {
        return integers.findLast((x) => Number(m[1]) * x - Number(m[2]) > n(m[3]) && -x >= -Number(m[4]));
      }
      if ((m = stem.match(/^Mínimo (\d+) cuadernos \(x ≥ \d+\) y presupuesto \$([\d.]+) a \$([\d.]+) c\/u \([\d.]+x ≤ [\d.]+\): mayor entero$/))) {
        const [minQ, budget, price] = [Number(m[1]), n(m[2]), n(m[3])];
        return integers.findLast((x) => x >= minQ && price * x <= budget);
      }
      break;
    }
    case "regla-de-tres-compuesta": {
      if ((m = stem.match(/^(\d+) (?:obreros|máquinas|hornos) en (\d+) (?:días|h) (?:cavan|hacen|hornean) (\d+) (?:m|cajas|panes); ¿cuánt[oa]s (?:m|cajas|panes) (?:cavan|hacen|hornean) (\d+) (?:obreros|máquinas|hornos) en (\d+) (?:días|h)\?$/))) {
        return (Number(m[3]) * Number(m[4]) * Number(m[5])) / (Number(m[1]) * Number(m[2]));
      }
      if ((m = stem.match(/^(\d+) pintores pintan (\d+) muros en (\d+) días; ¿cuántos días tardan (\d+) pintores en pintar (\d+) muros\?$/))) {
        return (Number(m[3]) * Number(m[1]) * Number(m[5])) / (Number(m[4]) * Number(m[2]));
      }
      if ((m = stem.match(/^(\d+) costureras en (\d+) días cosen (\d+) camisas; ¿cuántos días tardan (\d+) costureras en coser (\d+) camisas\?$/))) {
        return (Number(m[2]) * Number(m[1]) * Number(m[5])) / (Number(m[4]) * Number(m[3]));
      }
      if ((m = stem.match(/^(\d+) bombas trabajando (\d+) h diarias vacían (?:un estanque|una piscina) en (\d+) días; ¿cuántos días tardan (\d+) bombas trabajando (\d+) h diarias\?$/))) {
        return (Number(m[1]) * Number(m[2]) * Number(m[3])) / (Number(m[4]) * Number(m[5]));
      }
      break;
    }
    case "fracciones-complejas": {
      if ((m = stem.match(/^\((\d+)\/(\d+)\) \/ \((\d+)\/(\d+)\)$/))) {
        return (Number(m[1]) * Number(m[4])) / (Number(m[2]) * Number(m[3]));
      }
      if ((m = stem.match(/^(\d+) \/ \((\d+)\/(\d+)\)$/))) {
        return (Number(m[1]) * Number(m[3])) / Number(m[2]);
      }
      if ((m = stem.match(/^\((\d+)\/(\d+) \+ (\d+)\/(\d+)\) \/ \((\d+)\/(\d+)\)$/))) {
        const top = Number(m[1]) / Number(m[2]) + Number(m[3]) / Number(m[4]);
        const bot = Number(m[5]) / Number(m[6]);
        return Math.round((top / bot) * 1e9) / 1e9;
      }
      if ((m = stem.match(/^\((\d+) \+ 1\/(\d+)\) \/ \(1 − (\d+)\/(\d+)\)$/))) {
        const top = Number(m[1]) + 1 / Number(m[2]);
        const bot = 1 - Number(m[3]) / Number(m[4]);
        return Math.round((top / bot) * 1e9) / 1e9;
      }
      break;
    }
    case "elegir-razon-trig": {
      if ((m = stem.match(/^Ángulo (?:de \d+°|α conocido); conoces (el cateto opuesto|el cateto adyacente|la hipotenusa)(?: \(\d+ cm\))? y buscas (el cateto opuesto|el cateto adyacente|la hipotenusa)$/))) {
        const pair = new Set([m[1], m[2]]);
        if (pair.has("el cateto opuesto") && pair.has("la hipotenusa")) return 1;
        if (pair.has("el cateto adyacente") && pair.has("la hipotenusa")) return 2;
        return 3;
      }
      if (/^Rampa de \d+ m inclinada \d+° sobre el suelo; buscas su altura vertical$/.test(stem)) return 1;
      if (/^Escalera de \d+ m apoyada a \d+° del suelo; buscas la distancia del pie al muro$/.test(stem)) return 2;
      if (/^Árbol con sombra de \d+ m y sol a \d+° sobre el suelo; buscas la altura del árbol$/.test(stem)) return 3;
      if ((m = stem.match(/Hipotenusa = (\d+), ¿opuesto\?$/))) return Number(m[1]) * 0.6;
      if ((m = stem.match(/Hipotenusa = (\d+), ¿adyacente\?$/))) return Number(m[1]) * 0.8;
      if ((m = stem.match(/Adyacente = (\d+), ¿opuesto\?$/))) return Number(m[1]) * 0.75;
      if ((m = stem.match(/Opuesto = (\d+), ¿hipotenusa\?$/))) return Number(m[1]) / 0.6;
      if ((m = stem.match(/Adyacente = (\d+), ¿hipotenusa\?$/))) return Number(m[1]) / 0.8;
      if ((m = stem.match(/Opuesto = (\d+), ¿adyacente\?$/))) return Number(m[1]) / 0.75;
      break;
    }
    case "circunferencia-propiedades": {
      if ((m = stem.match(/^Desde un punto exterior P, la tangente PA mide (\d+) cm: ¿cuánto mide la otra tangente PB\?$/))) return Number(m[1]);
      if ((m = stem.match(/^En una circunferencia, los arcos AB y CD miden ambos \d+°; si la cuerda AB mide (\d+) cm, ¿cuánto mide la cuerda CD\?$/))) return Number(m[1]);
      if ((m = stem.match(/^Cuerdas paralelas AB y CD: arco AC = (\d+)°: ¿cuánto mide el arco BD\?$/))) return Number(m[1]);
      if ((m = stem.match(/^Radio OT y tangente PT forman ángulo recto en T; si ∠OPT = (\d+)°, ¿cuánto mide ∠POT\?$/))) return 90 - Number(m[1]);
      if ((m = stem.match(/^Radio OT = (\d+) cm y tangente PT = (\d+) cm \(ángulo recto en T\): distancia OP del centro a P$/))) return Math.hypot(Number(m[1]), Number(m[2]));
      break;
    }
    case "racionalizacion": {
      if ((m = stem.match(/^(\d+) \/ √(\d+) = \?√\d+$/))) return Number(m[1]) / Number(m[2]);
      if ((m = stem.match(/^(\d+) \/ \((\d+)√(\d+)\) = \?√\d+$/))) return Number(m[1]) / (Number(m[2]) * Number(m[3]));
      if ((m = stem.match(/^(\d+) \/ \(√(\d+) [−+] √(\d+)\) = \?\(√\d+ [−+] √\d+\)$/))) return Number(m[1]) / (Number(m[2]) - Number(m[3]));
      break;
    }
    case "ecuaciones-exponenciales": {
      if ((m = stem.match(/^(\d+)ˣ = (\d+)$/))) return Math.round((Math.log(Number(m[2])) / Math.log(Number(m[1]))) * 1e6) / 1e6;
      if ((m = stem.match(/^(\d+)\^\(x ([+−]) (\d+)\) = (\d+)$/))) {
        const e = Math.round(Math.log(Number(m[4])) / Math.log(Number(m[1])));
        return m[2] === "+" ? e - Number(m[3]) : e + Number(m[3]);
      }
      if ((m = stem.match(/^(\d+)\^\(2x ([+−]) (\d+)\) = (\d+)$/))) {
        const e = Math.round(Math.log(Number(m[4])) / Math.log(Number(m[1])));
        return (m[2] === "+" ? e - Number(m[3]) : e + Number(m[3])) / 2;
      }
      break;
    }
    case "cuadrilateros-propiedades": {
      if ((m = stem.match(/^Cuadrilátero con ángulos (\d+)°, (\d+)° y (\d+)°: cuarto ángulo$/))) return 360 - Number(m[1]) - Number(m[2]) - Number(m[3]);
      if ((m = stem.match(/^Paralelogramo con un ángulo de (\d+)°: ángulo vecino$/))) return 180 - Number(m[1]);
      if ((m = stem.match(/^Trapecio de bases (\d+) cm y (\d+) cm: base media$/))) return (Number(m[1]) + Number(m[2])) / 2;
      if ((m = stem.match(/^Trapecio con base media (\d+) cm y base menor (\d+) cm: base mayor$/))) return 2 * Number(m[1]) - Number(m[2]);
      break;
    }
    case "triangulos-propiedades": {
      if ((m = stem.match(/^Triángulo con ángulos interiores de (\d+)° y (\d+)°: ángulo exterior opuesto$/))) return Number(m[1]) + Number(m[2]);
      if ((m = stem.match(/^Triángulo isósceles con ángulo superior de (\d+)°: cada ángulo de la base$/))) return (180 - Number(m[1])) / 2;
      if ((m = stem.match(/^Triángulo isósceles con ángulos basales de (\d+)°: ángulo superior$/))) return 180 - 2 * Number(m[1]);
      if ((m = stem.match(/^Ángulo exterior de (\d+)° y un interior lejano de (\d+)°: el otro interior lejano$/))) return Number(m[1]) - Number(m[2]);
      break;
    }
    case "diagonales-poligonos": {
      if ((m = stem.match(/^Diagonales desde un vértice de un polígono de (\d+) lados$/))) return Number(m[1]) - 3;
      if ((m = stem.match(/^Total de diagonales de un polígono de (\d+) lados$/))) return (Number(m[1]) * (Number(m[1]) - 3)) / 2;
      if ((m = stem.match(/^Desde un vértice salen (\d+) diagonales: total de diagonales del polígono$/))) {
        const d = Number(m[1]);
        return ((d + 3) * d) / 2;
      }
      break;
    }
    case "cubos-notables": {
      if ((m = stem.match(/^En \(x \+ (\d+)\)³, ¿cuál es el coeficiente de x²\?$/))) return 3 * Number(m[1]);
      if ((m = stem.match(/^En \(x \+ (\d+)\)³, ¿cuál es el coeficiente de x\?$/))) return 3 * Number(m[1]) * Number(m[1]);
      if ((m = stem.match(/^x³ − \d+ = \(x − (\d+)\)\(x² \+ \?x \+ \d+\)$/))) return Number(m[1]);
      if ((m = stem.match(/^x³ \+ \d+ = \(x \+ (\d+)\)\(x² − \d+x \+ \?\)$/))) return Number(m[1]) * Number(m[1]);
      break;
    }
    case "angulo-semi-inscrito": {
      if ((m = stem.match(/^Ángulo semi-inscrito: arco de (\d+)°: ¿cuánto mide el ángulo\?$/))) return Number(m[1]) / 2;
      if ((m = stem.match(/^Ángulo semi-inscrito de (\d+)°: ¿cuánto mide el arco que abarca\?$/))) return Number(m[1]) * 2;
      if ((m = stem.match(/^Un ángulo semi-inscrito y uno inscrito abarcan el mismo arco; si el inscrito mide (\d+)°, ¿cuánto mide el semi-inscrito\?$/))) return Number(m[1]);
      if ((m = stem.match(/^Arco de (\d+)° entre cuerda y tangente: ángulo semi-inscrito del otro lado \(suplementario\)$/))) return 180 - Number(m[1]) / 2;
      break;
    }
    case "decimales-periodicos": {
      if ((m = stem.match(/^(\d+),(\d)̄ = \?\/9$/))) return Number(m[1]) * 10 + Number(m[2]) - Number(m[1]);
      if ((m = stem.match(/^(\d+),(\d)(\d)̄ = \?\/90$/))) {
        const e = Number(m[1]), a = Number(m[2]), p = Number(m[3]);
        return e * 100 + a * 10 + p - (e * 10 + a);
      }
      break;
    }
    case "cilindro-area": {
      if ((m = stem.match(/^Cilindro de radio (\d+) cm y altura (\d+) cm: área lateral \(π = 3,14\)$/))) return Math.round(2 * 3.14 * Number(m[1]) * Number(m[2]) * 100) / 100;
      if ((m = stem.match(/^Cilindro de radio (\d+) cm: área de las dos tapas juntas \(π = 3,14\)$/))) return Math.round(2 * 3.14 * Number(m[1]) ** 2 * 100) / 100;
      if ((m = stem.match(/^Cilindro de radio (\d+) cm y altura (\d+) cm: área total \(π = 3,14\)$/))) return Math.round(2 * 3.14 * Number(m[1]) * (Number(m[1]) + Number(m[2])) * 100) / 100;
      if ((m = stem.match(/^Cilindro sin tapa superior de radio (\d+) cm y altura (\d+) cm: área exterior \(π = 3,14\)$/))) return Math.round((3.14 * Number(m[1]) ** 2 + 2 * 3.14 * Number(m[1]) * Number(m[2])) * 100) / 100;
      break;
    }
    case "rotaciones-plano": {
      if ((m = stem.match(/^\((−?\d+), (−?\d+)\) rotado (90|270)° antihorario.*: ¿nueva ([xy])\?$/))) {
        const [x, y] = [n(m[1]), n(m[2])];
        if (m[3] === "90") return m[4] === "x" ? -y : x;
        return m[4] === "x" ? y : -x;
      }
      break;
    }
    case "promedio-tablas": {
      if ((m = stem.match(/^Intervalo \[(\d+), (\d+)\[: marca de clase$/))) return (Number(m[1]) + Number(m[2])) / 2;
      if ((m = stem.match(/^Tabla de frecuencias: valor (\d+) \(f = (\d+)\) y valor (\d+) \(f = (\d+)\): promedio$/)))
        return Math.round(((Number(m[1]) * Number(m[2]) + Number(m[3]) * Number(m[4])) / (Number(m[2]) + Number(m[4]))) * 100) / 100;
      if ((m = stem.match(/^Tabla de frecuencias: valor (\d+) \(f = (\d+)\), valor (\d+) \(f = (\d+)\) y valor (\d+) \(f = (\d+)\): promedio$/)))
        return Math.round(((Number(m[1]) * Number(m[2]) + Number(m[3]) * Number(m[4]) + Number(m[5]) * Number(m[6])) / (Number(m[2]) + Number(m[4]) + Number(m[6]))) * 100) / 100;
      if ((m = stem.match(/^Intervalos: \[(\d+), (\d+)\[ \(f = (\d+)\) y \[(\d+), (\d+)\[ \(f = (\d+)\): promedio usando marcas de clase$/))) {
        const m1 = (Number(m[1]) + Number(m[2])) / 2;
        const m2 = (Number(m[4]) + Number(m[5])) / 2;
        return Math.round(((m1 * Number(m[3]) + m2 * Number(m[6])) / (Number(m[3]) + Number(m[6]))) * 100) / 100;
      }
      break;
    }
    case "problemas-sistemas": {
      if ((m = stem.match(/^Monedas de \$100 y \$500: (\d+) monedas suman \$([\d.]+): ¿cuántas son de \$(100|500)\?$/))) {
        const y = (n(m[2]) - 100 * Number(m[1])) / 400;
        return m[3] === "500" ? y : Number(m[1]) - y;
      }
      if ((m = stem.match(/^Billetes de \$1\.000 y \$5\.000: (\d+) billetes suman \$([\d.]+): ¿cuántos son de \$5\.000\?$/))) {
        return (n(m[2]) - 1000 * Number(m[1])) / 4000;
      }
      if ((m = stem.match(/^Granja con gallinas \(2 patas\) y conejos \(4 patas\): (\d+) cabezas y (\d+) patas: ¿cuántos conejos hay\?$/))) {
        return (Number(m[2]) - 2 * Number(m[1])) / 2;
      }
      if ((m = stem.match(/^Entradas adulto \(\$3\.000\) y niño \(\$1\.000\): (\d+) personas pagan \$([\d.]+): ¿cuántos adultos entraron\?$/))) {
        return (n(m[2]) - 1000 * Number(m[1])) / 2000;
      }
      break;
    }
    case "dominio-recorrido": {
      if ((m = stem.match(/^f\(x\) = \d+ \/ \(x ([+−]) (\d+)\): valor prohibido de x$/))) return m[1] === "−" ? Number(m[2]) : -Number(m[2]);
      if ((m = stem.match(/^f\(x\) = \d+ \/ \((\d+)x ([+−]) (\d+)\): valor prohibido de x$/))) return (m[2] === "−" ? Number(m[3]) : -Number(m[3])) / Number(m[1]);
      if ((m = stem.match(/^g\(x\) = √\(x − (\d+)\): menor valor de x en el dominio$/))) return Number(m[1]);
      if ((m = stem.match(/^h\(x\) = x² \+ (\d+): menor valor del recorrido \(y del dominio de h⁻¹\)$/))) return Number(m[1]);
      break;
    }
    case "problemas-edades": {
      if ((m = stem.match(/^Hoy Sofía tiene (\d+) años más que Pedro y sus edades suman (\d+): ¿edad actual de Pedro\?$/))) return (Number(m[2]) - Number(m[1])) / 2;
      if ((m = stem.match(/^Hoy [A-Za-zÁÉÍÓÚáéíóúñ]+ tiene el triple de la edad de [A-Za-zÁÉÍÓÚáéíóúñ]+; en (\d+) años (?:[A-Za-zÁÉÍÓÚáéíóúñ]+ )?tendrá el doble: ¿edad actual de [A-Za-zÁÉÍÓÚáéíóúñ]+\?$/))) return Number(m[1]);
      if ((m = stem.match(/^Hoy un padre tiene (\d+) años y su hijo (\d+): ¿en cuántos años el padre tendrá el doble de la edad del hijo\?$/))) return Number(m[1]) - 2 * Number(m[2]);
      if ((m = stem.match(/^Hace (\d+) años Camila tenía el doble de la edad de Diego; hoy sus edades suman (\d+): ¿edad actual de Diego\?$/))) return (Number(m[2]) - 2 * Number(m[1])) / 3 + Number(m[1]);
      break;
    }
    case "areas-sombreadas": {
      if ((m = stem.match(/^Rectángulo de (\d+) cm por (\d+) cm con un cuadrado blanco de lado (\d+) cm adentro: área sombreada$/))) return Number(m[1]) * Number(m[2]) - Number(m[3]) ** 2;
      if ((m = stem.match(/^Rectángulo de (\d+) cm por (\d+) cm menos triángulo de base (\d+) cm y altura (\d+) cm: área sombreada$/))) return Number(m[1]) * Number(m[2]) - (Number(m[3]) * Number(m[4])) / 2;
      if ((m = stem.match(/^Cuadrado de lado (\d+) cm con círculo inscrito de radio (\d+) cm adentro: área de las esquinas sombreadas \(π = 3,14\)$/))) return Math.round((Number(m[1]) ** 2 - 3.14 * Number(m[2]) ** 2) * 100) / 100;
      if ((m = stem.match(/^Corona circular de radio mayor R = (\d+) cm y radio menor r = (\d+) cm: área sombreada \(π = 3,14\)$/))) return Math.round(3.14 * (Number(m[1]) ** 2 - Number(m[2]) ** 2) * 100) / 100;
      break;
    }
    case "ecuaciones-logaritmicas": {
      const subVal = { "₂": 2, "₃": 3, "₄": 4, "₅": 5 };
      if ((m = stem.match(/^log([₂₃₄₅])\(x\) = (\d+)$/))) return subVal[m[1]] ** Number(m[2]);
      if ((m = stem.match(/^log([₂₃₄₅])\(x ([+−]) (\d+)\) = (\d+)$/))) return subVal[m[1]] ** Number(m[4]) + (m[2] === "+" ? -Number(m[3]) : Number(m[3]));
      if ((m = stem.match(/^log([₂₃₄₅])\((\d+)x ([+−]) (\d+)\) = (\d+)$/))) return (subVal[m[1]] ** Number(m[5]) + (m[3] === "−" ? Number(m[4]) : -Number(m[4]))) / Number(m[2]);
      if ((m = stem.match(/^log\(x\) \+ log\((\d+)\) = log\((\d+)\)$/))) return Number(m[2]) / Number(m[1]);
      break;
    }
    case "ecuaciones-valor-absoluto": {
      if ((m = stem.match(/^\|x ([+−]) (\d+)\| = (\d+): solución (mayor|menor)$/))) {
        const center = m[1] === "−" ? Number(m[2]) : -Number(m[2]);
        return m[4] === "mayor" ? center + Number(m[3]) : center - Number(m[3]);
      }
      if ((m = stem.match(/^\|(\d+)x ([+−]) (\d+)\| = (\d+): solución (mayor|menor)$/))) {
        const [a, b, c] = [Number(m[1]), m[2] === "+" ? Number(m[3]) : -Number(m[3]), Number(m[4])];
        return m[5] === "mayor" ? (c - b) / a : (-c - b) / a;
      }
      break;
    }
    case "ecuaciones-trigonometricas": {
      const solveTrig = (fn, ratio) => {
        if (fn === "sen" && Math.abs(ratio - 0.5) < 1e-9) return 30;
        if (fn === "cos" && Math.abs(ratio - 0.5) < 1e-9) return 60;
        if (fn === "tan" && Math.abs(ratio - 1) < 1e-9) return 45;
        return null;
      };
      if ((m = stem.match(/^(\d+) · (sen|cos|tan) x = (\d+) \(x en \[0°, 90°\]\): ¿valor de x en grados\?$/))) return solveTrig(m[2], Number(m[3]) / Number(m[1]));
      if ((m = stem.match(/^(?:(\d+) · )?(sen|cos|tan) x − (\d+) = 0 \(x en \[0°, 90°\]\): ¿valor de x en grados\?$/))) return solveTrig(m[2], Number(m[3]) / Number(m[1] || 1));
      if ((m = stem.match(/^(\d+) · (sen|cos|tan) x \+ (\d+) = (\d+) \(x en \[0°, 90°\]\): ¿valor de x en grados\?$/))) return solveTrig(m[2], (Number(m[4]) - Number(m[3])) / Number(m[1]));
      if ((m = stem.match(/^(\d+) · sen x = (\d+): segunda solución en \[90°, 180°\] en grados$/))) return 180 - solveTrig("sen", Number(m[2]) / Number(m[1]));
      if ((m = stem.match(/^(\d+) · cos x = (\d+): segunda solución en \[270°, 360°\] en grados$/))) return 360 - solveTrig("cos", Number(m[2]) / Number(m[1]));
      if ((m = stem.match(/^(\d+) · tan x = (\d+): segunda solución en \[180°, 270°\] en grados$/))) return 180 + solveTrig("tan", Number(m[2]) / Number(m[1]));
      break;
    }
    case "sistemas-3x3": {
      if ((m = stem.match(/^z = (\d+) ; y \+ z = (\d+) ; x \+ y \+ z = (\d+): ¿cuánto vale x\?$/))) return Number(m[3]) - Number(m[2]);
      if ((m = stem.match(/^x = (\d+) ; (\d+)x \+ y = (\d+) ; x \+ y \+ z = (\d+): ¿cuánto vale z\?$/))) return Number(m[4]) - Number(m[1]) - (Number(m[3]) - Number(m[2]) * Number(m[1]));
      if ((m = stem.match(/^x \+ y = (\d+) ; y \+ z = (\d+) ; x \+ z = (\d+): ¿cuánto vale x \+ y \+ z\?$/))) return (Number(m[1]) + Number(m[2]) + Number(m[3])) / 2;
      if ((m = stem.match(/^x \+ y = (\d+) ; y \+ z = (\d+) ; x \+ z = (\d+): ¿cuánto vale ([xyz])\?$/))) {
        const sum = (Number(m[1]) + Number(m[2]) + Number(m[3])) / 2;
        return m[4] === "x" ? sum - Number(m[2]) : m[4] === "y" ? sum - Number(m[3]) : sum - Number(m[1]);
      }
      break;
    }
    case "inecuaciones-exponenciales": {
      if ((m = stem.match(/^(\d+)ˣ > (\d+): menor número entero que cumple$/))) return integers.find((x) => Number(m[1]) ** x > Number(m[2]));
      if ((m = stem.match(/^(\d+)ˣ ≤ (\d+): mayor número entero que cumple$/))) return integers.findLast((x) => Number(m[1]) ** x <= Number(m[2]));
      if ((m = stem.match(/^(\d+)\^\(x \+ (\d+)\) > (\d+): menor número entero que cumple$/))) return integers.find((x) => Number(m[1]) ** (x + Number(m[2])) > Number(m[3]));
      if ((m = stem.match(/^\(1\/(\d+)\)ˣ (>|≥) 1\/(\d+): mayor número entero que cumple$/))) {
        const [b, op, val] = [Number(m[1]), m[2], Number(m[3])];
        return integers.findLast((x) => (op === ">" ? b ** x < val : b ** x <= val));
      }
      break;
    }
    case "problemas": {
      const mult = { doble: 2, triple: 3, cuádruple: 4 };
      if ((m = stem.match(/^El (doble|triple|cuádruple) de un número (aumentado|disminuido) en (\d+) es (\d+)$/))) {
        const [k, b, res] = [mult[m[1]], Number(m[3]), Number(m[4])];
        return m[2] === "aumentado" ? (res - b) / k : (res + b) / k;
      }
      if ((m = stem.match(/^Plan A: \$(\d+) por hora \+ \$(\d+); Plan B: \$(\d+) por hora \+ \$(\d+)$/))) {
        return (Number(m[4]) - Number(m[2])) / (Number(m[1]) - Number(m[3]));
      }
      if ((m = stem.match(/^(\d+) (?:paquetes|cajas) ([+−]) (\d+) (?:g|kg) equilibran (\d+) (?:paquetes|cajas) ([+−]) (\d+) (?:g|kg)$/))) {
        const b1 = (m[2] === "+" ? 1 : -1) * Number(m[3]);
        const b2 = (m[5] === "+" ? 1 : -1) * Number(m[6]);
        return (b2 - b1) / (Number(m[1]) - Number(m[4]));
      }
      break;
    }
    case "circulos": {
      if ((m = stem.match(/^Radio: (\d+) cm$/))) return 2 * Number(m[1]);
      if ((m = stem.match(/^Diámetro: (\d+) cm$/))) return Number(m[1]) / 2;
      if ((m = stem.match(/^Una rueda tiene radio (\d+) cm\. Usa π = 3,14\.$/))) return Math.round(2 * 3.14 * Number(m[1]) * 100) / 100;
      if ((m = stem.match(/^Un jardín circular tiene radio (\d+) m\. Usa π = 3,14\.$/))) return Math.round(3.14 * Number(m[1]) ** 2 * 100) / 100;
      if ((m = stem.match(/^Una mesa circular tiene diámetro (\d+) dm\. Usa π = 3,14\.$/))) return Math.round(3.14 * (Number(m[1]) / 2) ** 2 * 100) / 100;
      break;
    }
    case "probabilidad-experimental": {
      if ((m = stem.match(/^En (\d+) lanzamientos de moneda se obtienen (\d+) caras\.$/))) return Math.round((Number(m[2]) / Number(m[1])) * 100) / 100;
      if ((m = stem.match(/^En (\d+) giros de una ruleta, (\d+) terminan en azul\.$/))) return Math.round((Number(m[2]) * 100) / Number(m[1]));
      if ((m = stem.match(/^En (\d+) lanzamientos de dado, (\d+) muestran un seis\.$/))) return Math.round((Number(m[2]) / Number(m[1])) * 100) / 100;
      if ((m = stem.match(/^En (\d+) giros se obtiene amarillo (\d+) veces\.$/))) return Math.round((Number(m[2]) / Number(m[1])) * 100) / 100;
      if ((m = stem.match(/^Se registran (\d+) rojas, (\d+) azules y (\d+) verdes en una bolsa con reposición\.$/))) {
        return Math.round((Number(m[2]) / (Number(m[1]) + Number(m[2]) + Number(m[3]))) * 100) / 100;
      }
      break;
    }
    case "nubes-comparar": {
      if ((m = stem.match(/^Grupo A: y = ([\d,]*)x \+ 2; grupo B: y = ([\d,]*)x \+ 2\./))) {
        const [a, b] = [n(m[1] || "1"), n(m[2] || "1")];
        return a > b ? 1 : a < b ? 2 : 3;
      }
      if ((m = stem.match(/^A: y = ([\d,]*)x \+ (\d+); B: y = ([\d,]*)x \+ (\d+); con x = (\d+), diferencia$/))) {
        const x = Number(m[5]);
        return Math.round(Math.abs(n(m[1] || "1") * x + Number(m[2]) - (n(m[3] || "1") * x + Number(m[4]))) * 100) / 100;
      }
      if ((m = stem.match(/^Puntos: ((?:\(\d+, \d+\) ?)+)\. ¿Qué relación muestran\?$/))) {
        const ys = [...m[1].matchAll(/\(\d+, (\d+)\)/g)].map((p) => Number(p[1]));
        return ys.at(-1) > ys[0] ? 1 : ys.at(-1) < ys[0] ? 2 : 3;
      }
      if ((m = stem.match(/^Horas de estudio grupo A: ([\d, ]+); grupo B: ([\d, ]+)\. Diferencia de promedios$/))) {
        const mean = (s) => { const v = s.split(", ").map(Number); return v.reduce((p, q) => p + q) / v.length; };
        return Math.abs(mean(m[1]) - mean(m[2]));
      }
      break;
    }
  }
  return null;
}

// Sistemas 2×2: resuelve por determinantes y devuelve el valor de cada letra.
function solveSystem(expr) {
  const letters = [...new Set(expr.match(/[a-z]/g))];
  const coefs = expr.split(" ; ").map((eq) => {
    const [left, right] = eq.split(" = ");
    const f = (a, b) => Function(...letters, `return (${js(left).replace(/(\d)([a-z])/g, "$1*$2")});`)(a, b);
    return [f(1, 0) - f(0, 0), f(0, 1) - f(0, 0), Number(right) - f(0, 0)];
  });
  const [[a, b, c], [d, e, f]] = coefs;
  const det = a * e - b * d;
  assert.notEqual(det, 0, expr);
  return { [letters[0]]: (c * e - b * f) / det, [letters[1]]: (a * f - c * d) / det };
}
function checkAnswer(id, [expr, answer, prompt]) {
  if (id === "sistemas") {
    const values = solveSystem(expr);
    const asked = prompt.match(/^Encuentra (\w)\.$/)?.[1] ?? "c";
    return assert.equal(values[asked], answer, `${id}: ${expr} → ${asked}`);
  }
  const base = baseAnswer(expr, id, prompt);
  if (base !== null) return assert.ok(Math.abs(base - answer) < 1e-9, `${id}: ${expr} ≠ ${answer}`);
  if (id === "base-decimales") expr = expr.replace(/(\d),(\d)/g, "$1.$2");
  if (/ % de /.test(expr)) {
    const [p, base] = expr.split(" % de ").map(Number);
    return assert.equal(answer, (p * base) / 100, expr);
  }
  if (/^Catetos|^Hipotenusa|cuadernos|^En |^Si x|^f\(/.test(expr)) return;
  if (expr.includes("=")) {
    const [left, right] = expr.replace(/ y f\(x\)/, " =").replace(/^f\(x\) = /, "").split(" = ");
    const diff = evaluate(left, answer) - evaluate(right, answer);
    return assert.ok(Math.abs(diff) < 1e-9, `${id}: ${expr} con x = ${answer}`);
  }
  assert.ok(Math.abs(evaluate(expr, 1) - answer) < 1e-9, `${id}: ${expr} ≠ ${answer}`);
}

test("every generator yields valid, exact questions at every level", () => {
  let seed = 1;
  const rng = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  for (const id of Object.keys(generators))
    for (let run = 0; run < 150; run++) {
      const questions = generateQuestions(id, [0, 1, 2, 3], rng);
      validateCatalog({
        version: 1,
        lessons: [
          {
            id: "prueba",
            title: "t",
            description: "d",
            concept: "c",
            examples: "e",
            status: "draft",
            questions,
            review: questions[3],
          },
        ],
      });
      for (const q of questions) {
        // Respuestas exactas: enteros, salvo la lección de decimales (hasta centésimas).
        // Respuestas exactas: enteros, salvo decimales (hasta centésimas) y fracciones.
        if (id.startsWith("fracciones-") || ["base-fracciones-recta", "base-decimales-comparar", "inversa-formula", "potencias-racionales", "arboles-probabilidad", "potencias-negativas","probabilidad-teorica", "frecuencias", "racionales-mult", "racionales-operatoria", "sectores-circulares", "reglas-probabilidad", "galton", "trigonometria", "variable-aleatoria", "permutaciones", "ecuacion-cuadratica", "funcion-cuadratica", "vectores", "complejos", "complejos-mult", "probabilidad-condicional", "dispersion", "binomial", "funcion-potencia", "funciones-trigonometricas", "normal", "limites", "graficos-enganosos", "logaritmo-base", "numero-e", "base-longitud", "base-tiempo", "base-masa", "problemas-recetas"].includes(id)) assert.ok((q[1] > 0 || ["inversa-formula", "racionales-mult", "ecuacion-cuadratica", "funcion-cuadratica", "vectores", "complejos", "complejos-mult", "funcion-potencia", "funciones-trigonometricas", "normal", "limites", "graficos-enganosos", "logaritmo-base", "numero-e"].includes(id)) && Number.isFinite(q[1]), `${id}: ${q[0]} → ${q[1]}`);
        else assert.ok(Math.abs(q[1] * 100 - Math.round(q[1] * 100)) < 1e-6 && (["base-decimales", "volumen", "cono-area", "cilindro-area", "areas-sombreadas", "circulos", "probabilidad-experimental", "segmentos-circulares", "decimales-mult", "fracciones-mixtos", "crecimiento-exponencial", "cono", "homotecia", "cambio-porcentual", "esfera", "funcion-inversa", "ecuaciones-exponenciales", "promedio-tablas"].includes(id) || Number.isInteger(q[1])), `${id}: ${q[0]} → ${q[1]}`);
        assert.doesNotMatch(q.join(" "), /NaN|undefined|\+ -|--/, id);
        checkAnswer(id, q);
      }
    }
});

test("function and notable-product generators match their definitions", () => {
  for (let i = 0; i < 100; i++) {
    const [image, inverse] = generateQuestions("funcion", [0, 3]);
    const [, k, rule] = image[0].match(/^f\((−?\d+)\) con f\(x\) = (.+)$/);
    assert.equal(evaluate(rule, Number(k.replace("−", "-"))), image[1]);
    const [, f, y] = inverse[0].match(/^f\(x\) = (.+) y f\(x\) = (.+)$/);
    assert.equal(evaluate(f, inverse[1]), Number(y.replace("−", "-")));
    const [mid, free, diff, sub] = generateQuestions("notables", [0, 1, 2, 3]);
    const a = Number(mid[0].match(/\+ (\d+)/)[1]);
    assert.equal(mid[1], 2 * a);
    assert.equal(free[1], Number(free[0].match(/− (\d+)/)[1]) ** 2);
    assert.equal(diff[1], -(Number(diff[0].match(/\+ (\d+)/)[1]) ** 2));
    const [, x, b] = sub[0].match(/x = (\d+).*\(x \+ (\d+)\)/).map(Number);
    assert.equal(sub[1], (x + b) ** 2 - (x - b) ** 2);
  }
});

test("lessons without a generator fall back to curated content", () => {
  assert.equal(generateQuestions("lectura-narraciones", [0]), null);
});

test("curated curriculum questions match the generator checks", async () => {
  const { curriculumLessons } = await import("../public/curriculum.js");
  for (const lesson of curriculumLessons.filter((l) => l.since && generators[l.id]))
    for (const q of [...lesson.questions, lesson.review])
      try {
        checkAnswer(lesson.id, q);
      } catch (error) {
        throw new Error(`${lesson.id}: «${q[0]}» → ${error.message}`);
      }
});

test("la sesión no repite el ejercicio que la idea clave o el ejemplo ya resolvieron", async () => {
  const { lessons } = await import("../public/learning.js");
  const { curriculumLessons } = await import("../public/curriculum.js");
  const { IDEA_EXTRAS } = await import("../public/lesson-notes.js");
  const { videoCorpus } = await import("../public/video-corpus.js");
  const q482 = ["¿Cuánto vale el 4 en 482?", 400];
  assert.ok(solvedIn("En 482, el 4 está en el lugar de las centenas: vale 4 · 100 = 400.", q482), "«En 482, el 4 vale 400» resuelve «¿Cuánto vale el 4 en 482?»");
  assert.ok(!solvedIn("En 375, el 3 está en el lugar de las centenas: vale 3 · 100 = 300.", q482));
  assert.ok(solvedIn([482, 4, 100, 400], q482), "también acepta los números de un beat de video");
  assert.ok(solvedIn("3 km = 3 · 1.000 = 3.000 m.", ["3 km = ? m", 3000]), "detecta dato único < 10 con respuesta distintiva");
  assert.ok(solvedIn("Un círculo de radio 3 cm tiene área 28,26 cm².", ["Círculo de radio 3 cm: área", 28.26]));
  assert.ok(solvedIn("4! = 4 · 3 · 2 · 1 = 24", ["4!", 24]));
  assert.ok(!solvedIn("Bolsa con 5 bolitas, respuesta 1", ["Bolsa con 5 rojas\n1. Seguro\n2. Posible\n3. Imposible", 1]), "no da falso positivo en alternativa con 1 dato pequeño");
  const extraFiltered = freshQuestions(
    { id: "base-longitud", concept: "", examples: "" },
    [["3 km = ? m", 3000, "", "", ""]],
    [0],
    () => 0.4,
    ["3 km son 3.000 m."],
  );
  assert.notEqual(extraFiltered[0][0], "3 km = ? m", "freshQuestions también filtra textos extra (video/notas)");
  for (const l of [...lessons, ...curriculumLessons].filter((l) => generators[l.id])) {
    let s = 11;
    const rng = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let k = 0; k < 20; k++) {
      const base = k === 0 ? l.questions : generateQuestions(l.id, [0, 1, 2, 3], rng);
      const seen = [IDEA_EXTRAS[l.id], ...(videoCorpus[l.id] ?? [])];
      const qs = freshQuestions(l, base, [0, 1, 2, 3], rng, seen);
      const sources = lessonSources(l, IDEA_EXTRAS[l.id], videoCorpus[l.id]);
      for (const q of qs) {
        assert.ok(!sources.some((t) => solvedIn(t, q)), `${l.id}: «${q[0]}» ya está resuelto en la lección o en su video`);
      }
      assert.equal(new Set(qs.map((q) => q[0])).size, qs.length, `${l.id}: ejercicios repetidos en la sesión`);
    }
  }
});

test("el texto generado no trae plurales con 1, guiones como signo ni pasos repetidos", () => {
  assert.equal(polish("Bolsa: 1 rojas y 1 azules"), "Bolsa: 1 roja y 1 azul");
  assert.equal(polish("¿A qué altura está a los 1 segundos?"), "¿A qué altura está a los 1 segundo?");
  assert.equal(polish("x − 7 ≥ -2"), "x − 7 ≥ −2");
  assert.equal(polish("Las partes del medio son 1x y 6x."), "Las partes del medio son x y 6x.");
  assert.equal(polish("x = 8; x = 8."), "x = 8.");
  assert.equal(polish("10 cajas de 1,5 litros; 21x"), "10 cajas de 1,5 litros; 21x");
});
