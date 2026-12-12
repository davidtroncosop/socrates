import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { seedCatalog, validateCatalog } from "../public/content.js";
import { curriculumLessons } from "../public/curriculum.js";
import { forStudent } from "../public/learning.js";
import { METAPHORS } from "../public/metaphors.js";
import { FAMILY_ICON, iconOf, toneOf } from "../public/home.js";
import { HOOKS, hookFor } from "../public/coach.js";
import { lessonRule, ruledLessonIds } from "../public/lesson-notes.js";
import { diagnoseMistake } from "../public/mistakes.js";
import { lessons as videoLessons } from "../video/lessons/index.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MINEDUC_CODE = /\b(OA\s*\d+|MA\d{2}|LE\d{2}|FG-)\b/i;
const MINEDUC_FOOTER = "Actividad original de socatres; practica aspectos del objetivo, no su cobertura completa.";

const catalog = validateCatalog(seedCatalog());
const lessons = catalog.lessons;
const lessonIds = lessons.map((l) => l.id);
const lessonIdSet = new Set(lessonIds);
const byId = new Map(lessons.map((l) => [l.id, l]));
const videoById = new Map(videoLessons.map((v) => [v.id, v]));

const wordCount = (text) => text.trim().split(/\s+/).filter(Boolean).length;
const videoSpokenAndVisible = (v) =>
  v.beats
    .map((b) => [b.say, b.caption ?? "", b.eq ?? "", b.visual?.title ?? "", JSON.stringify(b.visual?.items ?? ""), JSON.stringify(b.visual?.lines ?? "")].join(" "))
    .join("\n");

test("catálogo base y currículo (191/191): validación limpia, 179 pies MINEDUC intactos y cero fugas en forStudent()", () => {
  assert.equal(lessons.length, 191);
  assert.equal(lessons.filter((l) => l.subject === "matematica").length, 181);
  assert.equal(lessons.filter((l) => l.subject === "lenguaje").length, 10);
  assert.equal(curriculumLessons.length, 179);

  for (const l of curriculumLessons) {
    assert.ok(l.concept.includes(MINEDUC_FOOTER), `${l.id}: falta pie legal MINEDUC`);
    assert.match(
      l.concept,
      /(Referencia curricular|Fuente:|Bases Curriculares|curriculumnacional\.cl|Decreto 193\/2019|MINEDUC)/i,
      `${l.id}: falta referencia curricular MINEDUC`,
    );
  }

  for (const l of lessons) {
    const clean = forStudent(l.concept);
    assert.ok(clean.trim().length > 20, `${l.id}: concepto visible vacío`);
    assert.doesNotMatch(clean, MINEDUC_CODE, `${l.id}: fuga de código MINEDUC en forStudent(concept)`);
    assert.ok(!clean.includes(MINEDUC_FOOTER), `${l.id}: fuga de pie legal en forStudent(concept)`);
    assert.ok(!clean.includes("curriculumnacional.cl"), `${l.id}: fuga de URL curricular en forStudent(concept)`);
  }
});

test("METAPHORS (190/190): cobertura exacta, nombres únicos de 2–8 palabras, hooks ≤15 palabras, sin códigos MINEDUC y familias válidas", () => {
  const mIds = Object.keys(METAPHORS);
  assert.deepEqual(
    lessonIds.filter((id) => !(id in METAPHORS)),
    [],
    "no faltan IDs en METAPHORS",
  );
  assert.deepEqual(
    mIds.filter((id) => !lessonIdSet.has(id)),
    [],
    "no hay IDs huérfanos en METAPHORS",
  );

  const seenNames = new Map();
  for (const id of lessonIds) {
    const m = METAPHORS[id];
    assert.equal(typeof m.name, "string", `${id}: name debe ser string`);
    const nw = wordCount(m.name);
    assert.ok(nw >= 2 && nw <= 8, `${id}: name debe tener 2–8 palabras (tiene ${nw}): «${m.name}»`);
    assert.ok(!seenNames.has(m.name), `${id}: name duplicado con ${seenNames.get(m.name)}: «${m.name}»`);
    seenNames.set(m.name, id);
    assert.doesNotMatch(m.name, MINEDUC_CODE, `${id}: código MINEDUC en name`);

    assert.equal(typeof m.hook, "string", `${id}: hook debe ser string`);
    assert.ok(m.hook.trim().length > 0, `${id}: hook vacío`);
    const hw = wordCount(m.hook);
    assert.ok(hw <= 15, `${id}: hook supera 15 palabras (${hw}): «${m.hook}»`);
    assert.doesNotMatch(m.hook, MINEDUC_CODE, `${id}: código MINEDUC en hook`);

    assert.ok(m.family in FAMILY_ICON, `${id}: family «${m.family}» no existe en FAMILY_ICON`);
    assert.ok(iconOf(id).length > 0, `${id}: iconOf vacío`);
    assert.ok(toneOf(id).length > 0, `${id}: toneOf vacío`);
  }
  assert.equal(seenNames.size, 191);
});

test("HOOKS en coach.js (191/191): ganchos de predicción únicos, ≤22 palabras, con una pregunta en español y sin códigos MINEDUC", () => {
  const hIds = Object.keys(HOOKS);
  assert.deepEqual(
    lessonIds.filter((id) => !(id in HOOKS)),
    [],
    "no faltan IDs en HOOKS",
  );
  assert.deepEqual(
    hIds.filter((id) => !lessonIdSet.has(id)),
    [],
    "no hay IDs huérfanos en HOOKS",
  );

  const seen = new Map();
  for (const l of lessons) {
    const h = hookFor(l, "__FALLBACK__");
    assert.ok(!h.includes("__FALLBACK__"), `${l.id}: usa fallback`);
    assert.ok(!h.startsWith("¿Sabes la lógica que hay detrás de «"), `${l.id}: fallback genérico`);
    // Gancho de predicción: puede partir con un dato, pero siempre pregunta.
    assert.match(h, /¿[^?]+\?/, `${l.id}: debe traer una pregunta en español`);
    const wc = wordCount(h);
    assert.ok(wc <= 22, `${l.id}: hook supera 22 palabras (${wc}): «${h}»`);
    assert.doesNotMatch(h, MINEDUC_CODE, `${l.id}: código MINEDUC en HOOKS`);
    assert.ok(!seen.has(h), `${l.id}: hook duplicado con ${seen.get(h)}`);
    seen.set(h, l.id);
  }
  assert.equal(seen.size, 191);
});

test("lesson-notes.js (191/191): regla memorable no vacía por lección, sin códigos MINEDUC y ningún bucket > 5", () => {
  const ruled = ruledLessonIds();
  assert.equal(new Set(ruled).size, ruled.length, "sin IDs duplicados en RULE_OF");
  assert.deepEqual(
    lessonIds.filter((id) => !lessonRule(id)),
    [],
    "todas las 191 lecciones tienen regla",
  );
  assert.deepEqual(
    ruled.filter((id) => !lessonIdSet.has(id)),
    [],
    "sin IDs huérfanos en lesson-notes.js",
  );

  const buckets = new Map();
  for (const id of lessonIds) {
    const rule = lessonRule(id);
    assert.ok(typeof rule === "string" && rule.trim().length >= 25, `${id}: regla vacía o demasiado corta`);
    assert.doesNotMatch(rule, MINEDUC_CODE, `${id}: código MINEDUC en regla`);
    (buckets.get(rule) ?? buckets.set(rule, []).get(rule)).push(id);
  }
  const oversized = [...buckets.entries()].filter(([, ids]) => ids.length > 5);
  assert.deepEqual(oversized, [], "ningún bucket de regla supera 5 lecciones");

  const langRules = lessons.filter((l) => l.subject === "lenguaje").map((l) => lessonRule(l.id));
  assert.equal(new Set(langRules).size, 10, "las 10 lecciones de Lenguaje tienen reglas únicas");
});

test("antídotos de error frecuente (mistakes): 948/950 declarados, equations Q1/Q3 cubiertos por mistakes.js y cero colisiones", () => {
  const withoutMistakes = [];
  for (const l of lessons) {
    const exercises = [
      ...l.questions.map((q, idx) => [`q${idx + 1}`, q]),
      ["review", l.review],
    ];
    for (const [label, q] of exercises) {
      const m = q[5];
      if (!Array.isArray(m) || m.length === 0) {
        withoutMistakes.push(`${l.id}:${label}`);
        continue;
      }
      const seenAnswers = [];
      for (const [ans, msg] of m) {
        assert.ok(Math.abs(ans - q[1]) >= 1e-8, `${l.id}:${label}: mistake ${ans} colisiona con respuesta correcta ${q[1]}`);
        assert.ok(
          !seenAnswers.some((prev) => Math.abs(prev - ans) < 1e-8),
          `${l.id}:${label}: respuesta de mistake duplicada (${ans})`,
        );
        seenAnswers.push(ans);
        assert.ok(typeof msg === "string" && msg.trim().length > 0 && msg.length <= 300, `${l.id}:${label}: mensaje inválido`);
        assert.doesNotMatch(msg, MINEDUC_CODE, `${l.id}:${label}: código MINEDUC en mistake`);
      }
    }
  }

  // equations Q1 y Q3 quedan en longitud 5 por test/csv.test.js y están cubiertas por los detectores genéricos.
  assert.deepEqual(withoutMistakes, ["equations:q1", "equations:q3"]);
  const eq = byId.get("equations");
  assert.equal(eq.questions[0].length, 5);
  assert.equal(eq.questions[2].length, 5);
  assert.ok(diagnoseMistake(eq.questions[0], "17"), "equations Q1 (x + 5 = 12) cubierta por detector genérico");
  assert.ok(diagnoseMistake(eq.questions[2], "12"), "equations Q3 (2x + 3 = 15) cubierta por detector genérico");
});

test("guiones de video (190/190): importación limpia, estructura, visual.type válidos en Lesson.jsx y cierre Recuerda", async () => {
  const lessonJsx = fs.readFileSync(path.join(ROOT, "video/src/Lesson.jsx"), "utf8");
  const visualsBlock = lessonJsx.match(/export const VISUALS = \{([\s\S]*?)\};/)?.[1];
  assert.ok(visualsBlock, "se encontró export const VISUALS en video/src/Lesson.jsx");
  const validVisuals = new Set([...visualsBlock.matchAll(/^\s*([a-z0-9_]+)\s*:/gm)].map((m) => m[1]));
  assert.ok(validVisuals.size >= 30);

  const files = fs
    .readdirSync(path.join(ROOT, "video/lessons"))
    .filter((f) => f.endsWith(".mjs") && f !== "index.mjs")
    .sort();
  assert.equal(files.length, 191, "existen exactamente 191 archivos en video/lessons/*.mjs");
  assert.equal(videoLessons.length, 191, "video/lessons/index.mjs exporta 191 lecciones");
  assert.equal(videoById.size, 191, "sin IDs duplicados en video/lessons/index.mjs");
  assert.deepEqual(
    lessonIds.filter((id) => !videoById.has(id)),
    [],
    "todas las 191 lecciones del catálogo tienen video",
  );
  assert.deepEqual(
    videoLessons.map((v) => v.id).filter((id) => !lessonIdSet.has(id)),
    [],
    "sin videos huérfanos en video/lessons/index.mjs",
  );

  for (const file of files) {
    const id = path.basename(file, ".mjs");
    const mod = await import(`../video/lessons/${file}`);
    const v = mod.default;
    assert.ok(v && v.id === id, `${file}: id (${v?.id}) coincide con nombre de archivo`);
    assert.ok(Array.isArray(v.beats) && v.beats.length >= 4, `${id}: beats.length >= 4 (tiene ${v.beats?.length})`);
    assert.ok(typeof v.beats[0].say === "string" && v.beats[0].say.trim().length >= 15, `${id}: beats[0].say sustantivo`);

    for (let i = 0; i < v.beats.length; i++) {
      const b = v.beats[i];
      assert.ok(typeof b.say === "string" && b.say.trim().length >= 15, `${id} beat ${i}: say vacío o demasiado corto`);
      assert.doesNotMatch(b.say, MINEDUC_CODE, `${id} beat ${i}: código MINEDUC en say`);
      if (b.visual) {
        assert.ok(validVisuals.has(b.visual.type), `${id} beat ${i}: visual.type inválido «${b.visual.type}»`);
        if (b.visual.type === "cards") assert.ok(Array.isArray(b.visual.items) && b.visual.items.length > 0, `${id} beat ${i}: cards sin items`);
        if (b.visual.type === "list") assert.ok(Array.isArray(b.visual.items) && b.visual.items.length > 0, `${id} beat ${i}: list sin items`);
        if (b.visual.type === "lines") assert.ok(Array.isArray(b.visual.lines) && b.visual.lines.length > 0, `${id} beat ${i}: lines sin lines`);
        if (b.visual.type === "steps") assert.ok(Array.isArray(b.visual.steps) && b.visual.steps.length > 0, `${id} beat ${i}: steps sin steps`);
        if (b.visual.type === "table") {
          assert.ok(Array.isArray(b.visual.headers) && Array.isArray(b.visual.rows), `${id} beat ${i}: table sin headers/rows`);
        }
      }
    }

    const last = v.beats[v.beats.length - 1];
    assert.match(last.say.trim(), /^Recuerda\b/i, `${id}: último beat debe cerrar con «Recuerda…»`);
  }
});

test("cero contradicciones P0, P1 y P2 entre catálogo, metáforas, ganchos, reglas y guiones de video", () => {
  // P0.1: racionales = decimales / Lupa del ×10 (sin fracciones)
  const racConcept = forStudent(byId.get("racionales").concept);
  const racVideo = videoSpokenAndVisible(videoById.get("racionales"));
  assert.doesNotMatch(METAPHORS.racionales.name + " " + METAPHORS.racionales.hook, /fracci/i);
  assert.doesNotMatch(HOOKS.racionales, /fracci/i);
  assert.doesNotMatch(racConcept, /fracci/i);
  assert.doesNotMatch(racVideo, /fracci/i);
  assert.match(racConcept, /×10|decimal/i);
  assert.match(racVideo, /por diez|×10|decimal/i);

  // P0.2: angulos-razones = Medio Equilátero y Medio Cuadrado: 30°–45°–60° deducidos (sin Trigonometría al Revés)
  const angConcept = forStudent(byId.get("angulos-razones").concept);
  const angVideo = videoById.get("angulos-razones");
  const angVideoText = videoSpokenAndVisible(angVideo);
  assert.equal(METAPHORS["angulos-razones"].name, "Medio Equilátero y Medio Cuadrado");
  assert.match(angVideoText, /equil[aá]tero/i);
  assert.match(angVideoText, /cuadrado/i);
  assert.match(angConcept, /30°.*45°.*60°|30°–45°–60°/s);
  assert.equal(angVideo.beats.at(-1).visual?.title, METAPHORS["angulos-razones"].name);
  assert.match(angVideoText, /30°/);
  assert.match(angVideoText, /45°/);
  assert.match(angVideoText, /60°/);
  assert.doesNotMatch(angVideoText, /trigonometr[ií]a al rev[eé]s/i);

  // P0.3: parabola-canonica = El Control Remoto del Vértice con notación (d, e) y sin (h, k) visible/hablado
  const parConcept = forStudent(byId.get("parabola-canonica").concept);
  const parVideo = videoById.get("parabola-canonica");
  const parVideoText = videoSpokenAndVisible(parVideo);
  assert.match(METAPHORS["parabola-canonica"].hook, /a\(x[−-]d\)²\+e/);
  assert.match(parConcept, /\(d,\s*e\)/);
  assert.doesNotMatch(parConcept, /\(h,\s*k\)|\(x\s*[−-]\s*h\)/i);
  assert.match(parVideoText, /\(d,\s*e\)/);
  assert.doesNotMatch(parVideoText, /\(h,\s*k\)|\(x\s*[−-]\s*h\)|menos hache|más ka|signo de h/i);
  assert.equal(parVideo.beats.at(-1).visual?.title, METAPHORS["parabola-canonica"].name);

  // P0.4: signs = Las Medias Vueltas
  assert.equal(METAPHORS.signs.name, "Las Medias Vueltas");
  assert.match(forStudent(byId.get("signs").concept), /medias?\s+vueltas?/i);
  assert.match(videoSpokenAndVisible(videoById.get("signs")), /medias?\s+vueltas?/i);
  assert.equal(videoById.get("signs").beats.at(-1).visual?.title, METAPHORS.signs.name);

  // P0.5: funcion = La Entrada al Parque
  assert.equal(METAPHORS.funcion.name, "La Entrada al Parque");
  assert.match(forStudent(byId.get("funcion").concept), /parque/i);
  assert.match(videoSpokenAndVisible(videoById.get("funcion")), /parque/i);
  assert.equal(videoById.get("funcion").beats.at(-1).visual?.title, METAPHORS.funcion.name);

  // P0.6: circulos = La Rueda y la Pizza
  assert.equal(METAPHORS.circulos.name, "La Rueda y la Pizza");
  assert.match(forStudent(byId.get("circulos").concept), /rueda.*pizza|pizza.*rueda/is);
  assert.match(videoSpokenAndVisible(videoById.get("circulos")), /rueda/i);
  assert.match(videoSpokenAndVisible(videoById.get("circulos")), /pizza/i);
  assert.equal(videoById.get("circulos").beats.at(-1).visual?.title, METAPHORS.circulos.name);

  // P1: los 8 guiones realineados conservan título exacto de cierre y metáfora canónica
  const p1Aligned = [
    ["ecuacion-completar", /ra[ií]z.*doble signo|doble signo/i, /cerrar la esquina/i],
    ["complejos-division", /girar al rev[eé]s/i, /filtro del conjugado|conjugado limpiador/i],
    ["logaritmos-propiedades", /pisos que se suman/i, /multiplicar es sumar pisos/i],
    ["funcion-inversa", /zapatos.*calcetines/i, /cinta en reversa/i],
    ["expresiones", /sobre/i, /como una caja que guarda/i],
    ["porcentajes", /cuadr[ií]cula de cien|cuadr[ií]cula de 100/i, /barra de chocolate/i],
    ["base-cero-uno", /espejo del uno.*hoyo del cero|espejo del 1/i, null],
    ["base-ecuaciones-cajitas", /n[uú]mero bajo la tapa/i, /recuerda la caja con tapa/i],
  ];
  for (const [id, mustMatch, mustNotMatch] of p1Aligned) {
    const v = videoById.get(id);
    const txt = videoSpokenAndVisible(v);
    assert.equal(v.beats.at(-1).visual?.title, METAPHORS[id].name, `${id}: título de cierre debe coincidir con METAPHORS`);
    assert.match(txt, mustMatch, `${id}: el guión debe reflejar su metáfora canónica`);
    if (mustNotMatch) assert.doesNotMatch(txt, mustNotMatch, `${id}: no debe conservar metáfora antigua`);
  }

  // P2: geometria-analitica usa centro (a, b) de manera consistente en currículo, regla y video
  const geoConcept = forStudent(byId.get("geometria-analitica").concept);
  const geoRule = lessonRule("geometria-analitica");
  const geoVideoText = videoSpokenAndVisible(videoById.get("geometria-analitica"));
  assert.match(geoConcept, /\(x\s*[−-]\s*a\)²\s*\+\s*\(y\s*[−-]\s*b\)²\s*=\s*r²/);
  assert.match(geoRule, /\(x\s*[−-]\s*a\)²\s*\+\s*\(y\s*[−-]\s*b\)²\s*=\s*r²/);
  assert.match(geoVideoText, /\(x\s*[−-]\s*a\)²\s*\+\s*\(y\s*[−-]\s*b\)²/);
  assert.doesNotMatch(geoVideoText, /\(x\s*[−-]\s*h\)²|hache coma ka/i);
});

test("UI memorable (public/app.js y public/styles.css): todas las clases del flujo están declaradas y estilizadas", () => {
  const appSrc = fs.readFileSync(path.join(ROOT, "public/app.js"), "utf8");
  const cssSrc = fs.readFileSync(path.join(ROOT, "public/styles.css"), "utf8");
  const requiredClasses = [
    "metaphor-chip",
    "memorable-rule-box",
    "aside-metaphor",
    "aside-metaphor-name",
    "aside-metaphor-hook",
    "stuck-metaphor",
    "takeaway-card",
    "takeaway-icon",
    "takeaway-body",
    "takeaway-eyebrow",
    "takeaway-name",
    "takeaway-hook",
    "review-metaphor-cue",
  ];
  for (const cls of requiredClasses) {
    assert.ok(appSrc.includes(cls), `public/app.js debe renderizar .${cls}`);
    assert.ok(cssSrc.includes(`.${cls}`), `public/styles.css debe definir .${cls}`);
  }
});

test("métodos (instrucción explícita): 3–5 pasos, un ejemplo resuelto alineado y sin regalar ningún ejercicio", async () => {
  const { METHODS } = await import("../public/methods.js");
  const { solvedIn, methodText } = await import("../public/generators.js");
  for (const [id, m] of Object.entries(METHODS)) {
    const l = byId.get(id);
    assert.ok(l && l.subject === "matematica", `${id}: lección de matemática`);
    assert.ok(m.steps.length >= 3 && m.steps.length <= 5, `${id}: 3 a 5 pasos`);
    assert.equal(m.example.lines.length, m.steps.length, `${id}: una línea del ejemplo por paso`);
    for (const t of [...m.steps, ...m.example.lines]) {
      assert.ok(t.trim().length > 3 && t.length <= 220, `${id}: texto de paso inválido: «${t}»`);
      assert.doesNotMatch(t, MINEDUC_CODE, `${id}: código MINEDUC`);
    }
    const text = methodText(id);
    for (const q of [...l.questions, l.review]) assert.equal(solvedIn(text, q), false, `${id}: el método resuelve «${q[0]}»`);
  }
});

test("IDEA_VISUALS cubre los temas clave de Media y Finanzas, y fracciones-suma está unificada a barra de chocolate", async () => {
  const { IDEA_VISUALS } = await import("../public/idea-visuals.js");
  const expected = [
    "potencias-10", "raices-enesimas", "crecimiento-exponencial", "modelos-exp-log",
    "irracionales", "probabilidad-condicional", "funciones-trigonometricas",
    "recta-pendiente", "sistemas-metodos", "inecuaciones", "sistemas-inecuaciones",
    "credito", "interes-simple", "interes-compuesto", "ipc-uf", "sueldo-impuestos",
  ];
  for (const id of expected) {
    assert.equal(typeof IDEA_VISUALS[id], "function", `${id}: debe existir en IDEA_VISUALS`);
    const html = IDEA_VISUALS[id]();
    assert.match(html, /<figure class="idea-visual"/, `${id}: figura válida`);
    assert.match(html, /<svg class="idea-svg"/, `${id}: SVG válido`);
    assert.doesNotMatch(html, /undefined|NaN/, `${id}: sin valores rotos`);
  }
  const fracConcept = forStudent(byId.get("fracciones-suma").concept);
  const fracVideo = videoSpokenAndVisible(videoById.get("fracciones-suma"));
  assert.doesNotMatch(fracConcept, /pizza/i, "fracciones-suma concept unificado a barra de chocolate");
  assert.doesNotMatch(fracVideo, /pizza/i, "fracciones-suma video unificado a barra de chocolate");
  assert.match(fracConcept, /barra/i);
  assert.match(fracVideo, /barra/i);
});
