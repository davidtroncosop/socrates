// Graba el demo de la portada desde la app real, como en un celular:
//   1. el video de la lección y 2. el minijuego, en el sitio publicado (modo demo);
//   3. la foto del cuaderno y 4. la revisión del búho, en la app local con una
//      cuenta de prueba: el comentario del búho es la respuesta real de la IA.
//
// Requiere Google Chrome y la app local corriendo (`npm run dev`, con
// OPENROUTER_API_KEY en .dev.vars). Uso:
//   node video/demo-portada/grabar.mjs <carpeta-de-salida>
// Luego: python3 video/demo-portada/montar.py <carpeta-de-salida> public/
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9333;
const PUBLICADO = "https://socatres.pages.dev";
const LOCAL = process.env.LOCAL_URL ?? "http://localhost:8789";
const FOTO = fileURLToPath(new URL("./cuaderno.jpg", import.meta.url));
const out = process.argv[2];
if (!out) throw new Error("Uso: node grabar.mjs <carpeta-de-salida>");
mkdirSync(`${out}/cuadros`, { recursive: true });

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn(
  CHROME,
  ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${out}/perfil`, "--autoplay-policy=no-user-gesture-required", "--hide-scrollbars", "--mute-audio", "--no-first-run", "about:blank"],
  { stdio: "ignore" },
);
// Si algo falla, no dejar Chrome abierto.
process.on("exit", () => chrome.kill());
process.on("uncaughtException", (err) => {
  console.error(err);
  process.exit(1);
});
process.on("unhandledRejection", (err) => {
  console.error(err);
  process.exit(1);
});

// Protocolo de Chrome DevTools, mínimo.
let wsUrl;
for (let i = 0; i < 60 && !wsUrl; i++) {
  try {
    wsUrl = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((t) => t.type === "page")?.webSocketDebuggerUrl;
  } catch {}
  if (!wsUrl) await wait(250);
}
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let seq = 0;
const pending = new Map();
const frames = [];
let segment = null;
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.id && pending.has(m.id)) {
    const { res, rej } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? rej(new Error(m.error.message)) : res(m.result);
  } else if (m.method === "Page.screencastFrame") {
    send("Page.screencastFrameAck", { sessionId: m.params.sessionId });
    if (!segment) return;
    const name = `${segment}_${String(frames.length).padStart(5, "0")}.jpg`;
    writeFileSync(`${out}/cuadros/${name}`, Buffer.from(m.params.data, "base64"));
    frames.push({ name, segment, t: m.params.metadata.timestamp });
  }
};
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const id = ++seq;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
const js = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
  return r.result.value;
};
const until = async (expression, ms = 20000) => {
  for (const end = Date.now() + ms; Date.now() < end; await wait(150)) if (await js(expression).catch(() => false)) return;
  throw new Error(`No apareció: ${expression}`);
};
const go = async (url) => {
  await send("Page.navigate", { url });
  await until("document.readyState === 'complete'");
};

// Un toque visible (círculo que se expande) y luego el clic real.
const tap = async (selector) => {
  await until(`!!document.querySelector(${JSON.stringify(selector)})`);
  await js(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    el.scrollIntoView({ block: "center" });
    const r = el.getBoundingClientRect();
    const dot = document.createElement("div");
    dot.style.cssText = "position:fixed;z-index:99999;pointer-events:none;width:46px;height:46px;border-radius:50%;background:rgba(53,114,219,.35);border:2px solid rgba(53,114,219,.8);transform:translate(-50%,-50%) scale(.6);transition:transform .45s,opacity .45s;left:" + (r.left + r.width / 2) + "px;top:" + (r.top + r.height / 2) + "px";
    document.body.append(dot);
    requestAnimationFrame(() => { dot.style.transform = "translate(-50%,-50%) scale(1.25)"; dot.style.opacity = "0"; });
    setTimeout(() => dot.remove(), 600);
  })()`);
  await wait(320);
  await js(`document.querySelector(${JSON.stringify(selector)}).click()`);
};
// Rótulo de cada paso, arriba de la pantalla, con la letra de la app.
const caption = (text) =>
  js(`(() => {
    let c = document.getElementById("demo-rotulo");
    if (!c) {
      c = document.createElement("div");
      c.id = "demo-rotulo";
      c.style.cssText = "position:fixed;z-index:99998;left:50%;top:12px;transform:translateX(-50%);background:#252354;color:#fff;font:700 17px Fustat,system-ui,sans-serif;padding:9px 16px;border-radius:999px;box-shadow:0 6px 18px rgba(37,35,84,.25);white-space:nowrap";
      document.body.append(c);
    }
    c.textContent = ${JSON.stringify(text)};
  })()`);
const record = async (name) => {
  segment = name;
  await send("Page.startScreencast", { format: "jpeg", quality: 85, everyNthFrame: 1 });
};
const stop = async () => {
  await send("Page.stopScreencast");
  segment = null;
};

// Estado de un estudiante con la lección de ecuaciones disponible y sin hacer.
const prepare = (session) =>
  js(`(async () => {
    const { lessons } = await import("/learning.js");
    const { curriculumLessons } = await import("/curriculum.js");
    const ids = [...lessons, ...curriculumLessons].map((l) => l.id).filter((id) => id !== "equations");
    const s = ${JSON.stringify(session)};
    localStorage.setItem("socatres.demo-session.v1", JSON.stringify({ ...s, expiresAt: Date.now() + 86400000 }));
    const key = s.mode === "account" ? "socatres.v1." + s.userId : "socatres.v1";
    localStorage.setItem(key, JSON.stringify({ version: 1, diagnosed: true, grade: "7b", completed: ids, mastered: [], attempts: [], notes: [], reviews: [], watched: [] }));
  })()`);

await send("Page.enable");
await send("Runtime.enable");
await send("DOM.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });

// 1 y 2: video y minijuego, en el sitio publicado y en modo demo.
await go(`${PUBLICADO}/`);
await prepare({ mode: "demo", role: "student", name: "Estudiante demo" });
await go(`${PUBLICADO}/aprender#ruta`);
await tap('[data-action="lesson:equations"]');
await tap('[data-action="intro-next"]');
await caption("1 · Mira la idea en video");
await tap('[data-action="play-video:equations"]');
await until("document.querySelector('video')?.readyState >= 2");
// Sin sonido: el demo es mudo y así el navegador deja reproducir solo. Se
// graba recién cuando ya está reproduciendo (sin la espera de carga).
await js("(() => { const v = document.querySelector('video'); v.muted = true; v.currentTime = 29; return v.play(); })()");
await until("(() => { const v = document.querySelector('video'); return v.currentTime > 29.2 && !v.paused; })()");
await record("A");
await wait(2800);
await stop();
await js("document.querySelector('video')?.pause()");
await tap('[data-action="intro-next"]');
await caption("2 · Juega para entenderla");
await record("B");
await wait(700);
for (let i = 0; i < 3; i++) {
  await tap('[data-action="game:take"]');
  await wait(450);
}
await wait(1000);
await stop();

// 3 y 4: foto del cuaderno y revisión real del búho, con una cuenta local.
await go(`${LOCAL}/`);
const email = `demo-${Date.now()}@socatres.test`;
const user = await js(`fetch("/api/auth/register", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: "Sofía", email: "${email}", role: "student", age14: true, password: "clave-del-demo" }) }).then((r) => r.json()).then((b) => b.user)`);
await prepare({ mode: "account", userId: user.id, name: user.name, role: "student", isAdmin: false, managedByParent: false });
// Sin teclado numérico en pantalla: así caben la foto, la respuesta y el búho.
await send("Emulation.setTouchEmulationEnabled", { enabled: false });
await go(`${LOCAL}/aprender#ruta`);
// La pantalla del desafío final, con la foto como paso 1 (WORK_PHOTO.required
// es una opción real de la app; aquí se activa solo en este navegador).
await js("import('/work-photo.js').then((m) => { m.WORK_PHOTO.required = true; })");
await tap('[data-action="lesson:equations"]');
await tap('[data-action="begin-exercises"]');
await caption("3 · Resuelve en tu cuaderno");
await record("C");
await wait(400);
// «Foto» del cuaderno: la misma imagen que se sube, a pantalla completa y con
// un destello de cámara, para que se entienda qué se fotografió.
const photoUrl = `data:image/jpeg;base64,${readFileSync(FOTO).toString("base64")}`;
await js(`(() => {
  const o = document.createElement("div");
  o.id = "demo-camara";
  o.style.cssText = "position:fixed;inset:0;z-index:99997;background:#111 url(${photoUrl}) center/contain no-repeat;";
  const flash = document.createElement("div");
  flash.style.cssText = "position:absolute;inset:0;background:#fff;opacity:0;transition:opacity .12s";
  o.append(flash);
  document.body.append(o);
  setTimeout(() => { flash.style.opacity = "0.9"; }, 650);
  setTimeout(() => { flash.style.opacity = "0"; }, 800);
})()`);
await wait(1050);
await js("document.getElementById('demo-camara').remove()");
const { root } = await send("DOM.getDocument", { depth: -1, pierce: true });
const { nodeId } = await send("DOM.querySelector", { nodeId: root.nodeId, selector: "#work-photo-input" });
await send("DOM.setFileInputFiles", { nodeId, files: [FOTO] });
await until("!!document.querySelector('.work-photo-preview')");
// La foto queda arriba de la pantalla; debajo, la respuesta y la revisión.
// (scrollIntoView funciona aunque la app desplace un contenedor y no la ventana)
const showPhoto = "(() => { const el = document.querySelector('#work-photo-container'); el.style.scrollMarginTop = '64px'; el.scrollIntoView({ block: 'start' }); })()";
await js(showPhoto);
await wait(600);
await tap("#answer");
// Un clic programado no deja el cursor en el campo: hay que enfocarlo.
await js("document.querySelector('#answer').focus()");
for (const key of ["1", "7"]) {
  await send("Input.insertText", { text: key });
  await wait(260);
}
await wait(300);
if ((await js("document.querySelector('#answer').value")) !== "17") throw new Error("No se escribió la respuesta");
await tap("#check");
await js(showPhoto);
await caption("4 · El búho revisa tus pasos");
// Medio segundo de «Mirando tu desarrollo…» y corte directo a la respuesta.
await wait(500);
segment = null;
await until("document.querySelector('#work-review strong') !== null", 40000);
await js(showPhoto);
segment = "C";
await wait(1500);
await stop();

const review = await js("document.querySelector('#work-review')?.innerText ?? ''");
writeFileSync(`${out}/cuadros.json`, JSON.stringify({ frames, review }, null, 1));
console.log(`${frames.length} cuadros. El búho dijo:\n${review}`);
ws.close();
chrome.kill();
