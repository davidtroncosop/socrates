import test from "node:test";
import assert from "node:assert/strict";
import {
  CONTENT_KEY,
  seedCatalog,
  validateCatalog,
  mergeCatalog,
  readCatalog,
  writeCatalog,
  formQuestion,
} from "../public/content.js";
import { loadState } from "../public/learning.js";
test("initial catalog supplies complete independent reviews", () => {
  const catalog = validateCatalog(seedCatalog());
  assert.equal(catalog.lessons.length, 190);
  for (const l of catalog.lessons) {
    assert.equal(l.questions.length, 4);
    assert.notEqual(l.review[0], l.questions[3][0]);
  }
});
test("imports merge as drafts without overwriting current lessons", () => {
  const current = seedCatalog(),
    incoming = seedCatalog();
  incoming.lessons = incoming.lessons.slice(0, 1);
  incoming.lessons[0].id = "new-lesson";
  const merged = mergeCatalog(current, incoming);
  assert.equal(merged.lessons.length, current.lessons.length + 1);
  assert.equal(merged.lessons.at(-1).status, "draft");
  assert.equal(current.lessons.length, seedCatalog().lessons.length);
  assert.throws(() => mergeCatalog(current, seedCatalog()), /Ya existe/);
});
test("invalid import data is rejected before writing storage", () => {
  for (const mutate of [
    (c) => c.lessons[0].questions.pop(),
    (c) => (c.lessons[0].review = null),
    (c) => (c.lessons[0].questions[0][1] = Infinity),
    (c) => (c.lessons[0].questions[0][1] = "7"),
    (c) => (c.lessons[0].id = 'bad"id'),
    (c) => (c.lessons[0].title = " "),
    (c) => (c.lessons[0].status = "invalid"),
    (c) => c.lessons.push(c.lessons[0]),
  ]) {
    let wrote = false;
    const c = seedCatalog();
    mutate(c);
    assert.throws(() =>
      writeCatalog(
        {
          setItem() {
            wrote = true;
          },
        },
        c,
      ),
    );
    assert.equal(wrote, false);
  }
});
test("catalog round trips, including intentionally empty catalogs", () => {
  const memory = new Map();
  const storage = {
    getItem: (k) => memory.get(k) ?? null,
    setItem: (k, v) => memory.set(k, v),
  };
  const c = seedCatalog();
  c.lessons[0].title = "Nuevo título";
  writeCatalog(storage, c);
  assert.deepEqual(readCatalog(storage), c);
  writeCatalog(storage, { version: 1, lessons: [] });
  assert.deepEqual(readCatalog(storage).lessons, []);
  assert.ok(memory.has(CONTENT_KEY));
});
test("failed persistence reports failure and corrupt catalogs are not silently replaced", () => {
  assert.throws(
    () =>
      writeCatalog(
        {
          setItem() {
            throw Error("Quota");
          },
        },
        seedCatalog(),
      ),
    /Quota/,
  );
  assert.throws(() => readCatalog({ getItem: () => "{bad" }));
});
test("numeric authoring accepts fractions and rejects malformed answers", () => {
  const data = new Map([
    ["q-0", "x + 1 = 1.5"],
    ["q-1", "1/2"],
    ["q-2", "Encuentra x"],
    ["q-3", "Resta 1"],
    ["q-4", "x = 0.5"],
  ]);
  assert.equal(formQuestion(data, "q")[1], 0.5);
  data.set("q-1", "");
  assert.throws(() => formQuestion(data, "q"), /numérica/);
});
test("progress for custom and withdrawn lessons survives reload", () => {
  const c = seedCatalog();
  c.lessons.push({ ...c.lessons[0], id: "custom", status: "draft" });
  const saved = {
    version: 1,
    completed: ["custom"],
    mastered: ["custom"],
    reviews: [{ lesson: "custom", due: 1 }],
    attempts: [],
    notes: [],
  };
  const state = loadState({ getItem: () => JSON.stringify(saved) }, c.lessons);
  assert.deepEqual(state.completed, ["custom"]);
  assert.equal(state.reviews[0].lesson, "custom");
});

test("existing catalogs receive new lessons once, preserving edits and withdrawals", () => {
  const old = seedCatalog();
  old.lessons = old.lessons.slice(0, 12);
  old.lessons[0].title = "Mi título editado";
  const memory = new Map([[CONTENT_KEY, JSON.stringify(old)]]);
  const storage = { getItem: k => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, v) };
  const upgraded = readCatalog(storage);
  assert.equal(upgraded.lessons.length, seedCatalog().lessons.length);
  assert.equal(upgraded.lessons[0].title, "Mi título editado");
  upgraded.lessons = upgraded.lessons.filter(l => l.id !== "circulos");
  upgraded.lessons.find(l => l.id === "lectura-medios").status = "draft";
  writeCatalog(storage, upgraded);
  assert.deepEqual(readCatalog(storage), upgraded);
});

test("legacy catalogs gain subject and grade from titles without duplicating them", () => {
  const legacy = seedCatalog();
  for (const l of legacy.lessons) {
    delete l.subject;
    delete l.grade;
  }
  legacy.lessons[0].title = "8° Básico / 1° Medio · Modelamiento";
  legacy.lessons[1].title = "5° Básico · Resumen";
  const migrated = validateCatalog(legacy).lessons;
  assert.equal(migrated[0].grade, "1m");
  assert.equal(migrated[0].title, "Modelamiento");
  assert.equal(migrated[1].grade, "5b");
  assert.equal(migrated[1].title, "Resumen");
  assert.ok(migrated.every((l) => ["matematica", "lenguaje"].includes(l.subject)));
  assert.equal(migrated.find((l) => l.id === "lectura-narraciones").subject, "lenguaje");
  const bad = seedCatalog();
  bad.lessons[0].grade = "9b";
  assert.throws(() => validateCatalog(bad), /curso/);
});

test("lesson videos are validated and optional", () => {
  const c = seedCatalog();
  c.lessons[0].video = { id: "dQw4w9WgXcQ", title: "La balanza", start: 0 };
  assert.deepEqual(validateCatalog(c).lessons[0].video, { id: "dQw4w9WgXcQ", title: "La balanza" });
  assert.equal("video" in validateCatalog(c).lessons[1], false);
  c.lessons[0].video = { id: "x", title: "t" };
  assert.throws(() => validateCatalog(c), /Lección 1: el enlace/);
});

test("catalogs saved before the order-of-operations unit receive it once", () => {
  const before = seedCatalog();
  before.lessons = before.lessons.filter((l) => !l.id.startsWith("jerarquia-"));
  const memory = new Map([
    [CONTENT_KEY, JSON.stringify(before)],
    ["socatres.curriculum.2026-09", "1"],
  ]);
  const storage = { getItem: (k) => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, v) };
  const upgraded = readCatalog(storage);
  assert.deepEqual(
    upgraded.lessons.filter((l) => l.id.startsWith("jerarquia-")).map((l) => l.id),
    ["jerarquia-mult", "jerarquia-parentesis", "jerarquia-enteros", "jerarquia-potencias"],
  );
  // Si el administrador retira una, no vuelve a aparecer.
  upgraded.lessons = upgraded.lessons.filter((l) => l.id !== "jerarquia-enteros");
  writeCatalog(storage, upgraded);
  assert.equal(readCatalog(storage).lessons.some((l) => l.id === "jerarquia-enteros"), false);
});

test("central catalogs published before new curriculum lessons receive them", async () => {
  const { withNewCurriculum } = await import("../public/content.js");
  const old = seedCatalog();
  old.lessons = old.lessons.filter((l) => !l.id.startsWith("jerarquia-"));
  const before = Date.parse("2026-10-01");
  const ids = (c) => c.lessons.map((l) => l.id).filter((id) => id.startsWith("jerarquia-"));
  assert.equal(ids(withNewCurriculum(old, before)).length, 4, "published before: added");
  const after = Date.parse("2026-11-01");
  assert.equal(ids(withNewCurriculum(old, after)).length, 0, "published after without them: the admin removed them");
  const full = seedCatalog();
  assert.equal(withNewCurriculum(full, before).lessons.length, full.lessons.length, "never duplicates");
});

test("redesigned high-school lessons never duplicate their examples or video worked examples", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const { pathToFileURL } = await import("node:url");

  const audited = [
    "esfera",
    "cono",
    "euclides",
    "homotecia",
    "potencias-negativas",
    "sistemas",
    "logaritmos",
    "logaritmo-base",
    "cambio-porcentual",
    "normal",
    "funcion-potencia",
    "integrales",
  ];
  const catalog = seedCatalog();
  const norm = (s) => String(s || "").toLowerCase().replace(/[−–—]/g, "-").replace(/\./g, "").replace(/\s+/g, " ").trim();

  for (const id of audited) {
    const lesson = catalog.lessons.find((l) => l.id === id);
    assert.ok(lesson, `missing lesson ${id}`);
    const exText = norm(lesson.examples);
    const vidFile = path.resolve("video/lessons", `${id}.mjs`);
    let vidText = "";
    if (fs.existsSync(vidFile)) {
      const mod = (await import(pathToFileURL(vidFile).href)).default;
      assert.ok(Array.isArray(mod.beats) && mod.beats.length >= 4, `video ${id} has beats`);
      vidText = norm(mod.beats.map((b) => `${b.say || ""} ${b.eq || ""}`).join(" "));
    }
    for (const q of [...lesson.questions, lesson.review]) {
      const expr = norm(q[0]);
      if (expr.length >= 5) {
        assert.equal(exText.includes(expr), false, `${id}: question "${q[0]}" repeats examples`);
        assert.equal(vidText.includes(expr), false, `${id}: question "${q[0]}" repeats video`);
      }
    }
  }
});

test("all video lesson visual types exist in Lesson.jsx VISUALS registry", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const { pathToFileURL } = await import("node:url");

  const lessonJsx = fs.readFileSync(path.resolve("video/src/Lesson.jsx"), "utf8");
  const regMatch = lessonJsx.match(/export const VISUALS = \{([\s\S]*?)\};/);
  assert.ok(regMatch, "VISUALS map found in Lesson.jsx");
  const registered = new Set([...regMatch[1].matchAll(/^\s*([a-zA-Z0-9_]+)\s*:/gm)].map((m) => m[1]));

  const dir = path.resolve("video/lessons");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mjs") && f !== "index.mjs");
  for (const f of files) {
    const mod = (await import(pathToFileURL(path.join(dir, f)).href)).default;
    for (const b of mod.beats || []) {
      if (b.visual?.type) {
        assert.ok(registered.has(b.visual.type), `${f}: unknown visual type "${b.visual.type}"`);
      }
    }
  }
});

test("math videos show the lesson's grade and none is text-only", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const { pathToFileURL } = await import("node:url");
  const GRADE = { "5b": "5° Básico", "6b": "6° Básico", "7b": "7° Básico", "8b": "8° Básico", "1m": "1° Medio", "2m": "2° Medio", "3m": "3° Medio", "4m": "4° Medio" };
  // Rótulos sin curso: las lecciones base de 6° y los electivos de 3° y 4° medio.
  const LABEL = { "6b": "Base", "3m": "Electivo", "4m": "Electivo" };
  const TEXT = new Set(["lines", "cards", "list", "steps", "table", "passage"]);
  for (const l of seedCatalog().lessons.filter((l) => l.subject === "matematica")) {
    const file = path.resolve("video/lessons", `${l.id}.mjs`);
    if (!fs.existsSync(file)) continue;
    const video = (await import(pathToFileURL(file).href)).default;
    assert.ok([GRADE[l.grade], LABEL[l.grade]].includes(video.grade), `${l.id}: el video dice «${video.grade}» y la lección es ${l.grade}`);
    assert.ok(video.beats.some((b) => b.visual && !TEXT.has(b.visual.type)), `${l.id}: el video es solo texto`);
  }
});

test("public/video-corpus.js está al día con los guiones de video", async () => {
  const { readBeats } = await import("../scripts/video-corpus.mjs");
  const { numbersIn } = await import("../public/generators.js");
  const { videoCorpus } = await import("../public/video-corpus.js");
  const beats = await readBeats();
  const round = (n) => Math.round(n * 1e6) / 1e6;
  for (const [id, list] of Object.entries(beats))
    assert.deepEqual(videoCorpus[id], list.map((t) => [...new Set(numbersIn(t).map(round))]), `${id}: corre node scripts/video-corpus.mjs`);
});

test("Ola 1A critical lessons have zero example/video collisions and preserve pedagogical fixes", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const { pathToFileURL } = await import("node:url");
  const { solvedIn } = await import("../public/generators.js");

  const ola1a = [
    "base-graficos-barras",
    "base-posibilidad",
    "base-fracciones-recta",
    "angulos-paralelas",
    "base-simetria",
    "base-cuerpos",
    "despejar-formulas",
    "inversa-formula",
    "potencias-negativas",
    "segmentos-circulares",
    "notacion-cientifica",
    "logaritmos-propiedades",
    "ipc-uf",
    "racionales-propiedades",
    "ecuacion-cuadratica",
  ];
  const catalog = seedCatalog();
  const norm = (s) =>
    String(s || "")
      .toLowerCase()
      .replace(/[−–—]/g, "-")
      .replace(/\s+/g, " ")
      .trim();

  for (const id of ola1a) {
    const lesson = catalog.lessons.find((l) => l.id === id);
    assert.ok(lesson, `missing Ola 1A lesson ${id}`);
    const vidFile = path.resolve("video/lessons", `${id}.mjs`);
    let beatTexts = [];
    if (fs.existsSync(vidFile)) {
      const mod = (await import(pathToFileURL(vidFile).href)).default;
      const visualText = (v) => {
        if (!v) return "";
        const parts = [];
        for (const k of ["title", "caption", "label", "total", "result", "heading", "badge", "badgeTitle"]) {
          if (typeof v[k] === "string") parts.push(v[k]);
        }
        for (const arrKey of ["lines", "steps"]) {
          if (Array.isArray(v[arrKey])) parts.push(...v[arrKey].map((x) => (typeof x === "string" ? x : `${x.expr || ""} ${x.val || ""}`)));
        }
        if (Array.isArray(v.items)) {
          parts.push(...v.items.map((x) => (typeof x === "string" ? x : `${x.title || ""} ${x.text || ""}`)));
        }
        if (Array.isArray(v.rows)) {
          parts.push(...v.rows.flat().map(String));
        }
        if (Array.isArray(v.arrows)) {
          parts.push(...v.arrows.map((a) => a.label || ""));
        }
        if (Array.isArray(v.bars)) {
          parts.push(...v.bars.map((b) => `${b.label || ""} ${(b.values || []).join(" ")}`));
        }
        return parts.join(" ");
      };
      beatTexts = (mod.beats || []).map((b) => `${b.say || ""} ${b.eq || ""} ${visualText(b.visual)}`);
    }
    const exNorm = norm(lesson.examples);
    const vidNorm = norm(beatTexts.join(" "));
    for (const q of [...lesson.questions, lesson.review]) {
      assert.equal(solvedIn(lesson.examples, q), false, `${id}: "${q[0]}" colisiona con examples`);
      assert.equal(solvedIn(lesson.concept, q), false, `${id}: "${q[0]}" colisiona con concept`);
      for (const bt of beatTexts) {
        assert.equal(solvedIn(bt, q), false, `${id}: "${q[0]}" colisiona con beat de video`);
      }
      const expr = norm(String(q[0]).split("\n")[0]);
      if (expr.length >= 6) {
        assert.equal(exNorm.includes(expr), false, `${id}: "${q[0]}" aparece literal en examples`);
        assert.equal(vidNorm.includes(expr), false, `${id}: "${q[0]}" aparece literal en video`);
      }
    }
  }

  // Regresiones específicas de app corregidas en Ola 1A.
  const potNeg = catalog.lessons.find((l) => l.id === "potencias-negativas");
  assert.doesNotMatch(potNeg.questions[1][2], /1\/3/, "potencias-negativas Q2 no regala 1/3");

  const seg = catalog.lessons.find((l) => l.id === "segmentos-circulares");
  assert.doesNotMatch(seg.questions[3][0], /Segmento circular de 180°/i);
  assert.doesNotMatch(seg.review[0], /Segmento circular de 180°/i);

  const racProp = catalog.lessons.find((l) => l.id === "racionales-propiedades");
  assert.doesNotMatch(racProp.questions[3][0], /aumentada en/i, "racionales-propiedades Q4 no es ecuación lineal");
  assert.doesNotMatch(racProp.review[0], /aumentada en/i, "racionales-propiedades Rev no es ecuación lineal");

  const sim = catalog.lessons.find((l) => l.id === "base-simetria");
  assert.doesNotMatch(JSON.stringify(sim.questions[0][5]), /diagonales/i, "base-simetria Q1 triángulo sin 'diagonales'");

  const cuerpos = catalog.lessons.find((l) => l.id === "base-cuerpos");
  assert.doesNotMatch(JSON.stringify(cuerpos.questions), /Cuántas vértices/i, "base-cuerpos género correcto");
  assert.match(cuerpos.concept, /Euler/i, "base-cuerpos incluye Euler en concept");

  const pos = catalog.lessons.find((l) => l.id === "base-posibilidad");
  for (const q of [...pos.questions, pos.review]) {
    assert.ok(Array.isArray(q[5]) && q[5].length >= 1, `base-posibilidad "${q[0]}" tiene mistakes`);
  }

  const cuad = catalog.lessons.find((l) => l.id === "ecuacion-cuadratica");
  assert.match(cuad.concept, /−b/, "ecuacion-cuadratica aclara que las soluciones suman −b");

  const rac = catalog.lessons.find((l) => l.id === "racionales");
  assert.doesNotMatch(rac.review[0], /0\.5/, "racionales review usa coma decimal chilena");
});
