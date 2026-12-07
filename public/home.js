// Inicio del estudiante, pensado para el celular: el nivel con su puntaje,
// una tarjeta para continuar, «Tu práctica» (tarjetas que se deslizan) y
// «Seleccionado para ti» (videos). La ruta completa queda tras «Ver todo».
// Este módulo solo arma el HTML; los datos los calcula app.js.
import { escape, button } from "./ui.js";
import { METAPHORS } from "./metaphors.js";

// Ícono de cada familia visual («Imágenes de la casa», auditoría v2).
export const FAMILY_ICON = {
  Monedas: "🪙",
  Chocolate: "🍫",
  Pizza: "🍕",
  "Agua y Moldes": "💧",
  Ascensor: "🛗",
  Balanza: "⚖️",
  Cajas: "📦",
  Baldosas: "🟦",
  Máquina: "⚙️",
  Cinta: "📏",
  Barra: "📊",
  Azar: "🎲",
  Datos: "📈",
  Sombra: "🔦",
  Giros: "🕐",
  Funciones: "📉",
  Zoom: "🔍",
  Mapa: "🗺️",
  Lectura: "📖",
  Otras: "✨",
};
export const metaphorOf = (id) => METAPHORS[id] ?? null;
export const iconOf = (id) => FAMILY_ICON[metaphorOf(id)?.family] ?? "✨";
// Tono de color de la ilustración según la familia (clases tone-*).
const TONES = { Monedas: "gold", Chocolate: "brown", Pizza: "coral", "Agua y Moldes": "sky", Ascensor: "indigo", Balanza: "teal", Cajas: "amber", Baldosas: "blue", Máquina: "slate", Cinta: "green", Barra: "violet", Azar: "pink", Datos: "cyan", Sombra: "indigo", Giros: "coral", Funciones: "blue", Zoom: "violet", Mapa: "green", Lectura: "amber", Otras: "teal" };
export const toneOf = (id) => TONES[metaphorOf(id)?.family] ?? "blue";

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

function art(icon, tone, ring = true) {
  return `<span class="home-art tone-${tone}" aria-hidden="true"><span class="home-art-blob"></span>${ring ? '<span class="home-art-ring"></span>' : ""}<span class="home-art-icon">${icon}</span></span>`;
}

// practice: [{ kicker, title, lines: [[icono, texto]], icon, tone, action, cta, disabled }]
function practiceCard(c) {
  return `<article class="home-card${c.disabled ? " is-locked" : ""}">
    <div class="home-card-top">
      <div class="home-card-text">
        <p class="home-kicker">${escape(c.kicker)}</p>
        <h3>${escape(c.title)}</h3>
        <ul class="home-card-lines">${c.lines.map(([i, t]) => `<li><span aria-hidden="true">${i}</span>${escape(t)}</li>`).join("")}</ul>
      </div>
      ${art(c.icon, c.tone)}
    </div>
    <button class="home-card-cta" data-action="${escape(c.action)}"${c.disabled ? " disabled" : ""}>${escape(c.cta)}</button>
  </article>`;
}

// videos: [{ id, title, subtitle, reason, duration, icon, tone }]
function videoCard(v) {
  return `<button class="home-video" data-action="watch:${escape(v.id)}" aria-label="Ver el video: ${escape(v.title)}">
    <span class="home-video-thumb tone-${v.tone}">
      <span class="home-video-icon" aria-hidden="true">${v.icon}</span>
      <span class="home-video-play" aria-hidden="true">▶</span>
      ${v.duration ? `<span class="home-video-time">${mmss(v.duration)}</span>` : ""}
    </span>
    <span class="home-video-reason">${escape(v.reason)}</span>
    <span class="home-video-title">${escape(v.title)}</span>
    ${v.subtitle ? `<span class="home-video-sub">${escape(v.subtitle)}</span>` : ""}
  </button>`;
}

// level: { label, title, score, done, total } · cont: { text, action, cta } ·
// extras: [{ icon, text, action, badge }] · top: HTML de avisos (demo, prueba gratis)
export function homeView({ top = "", level, cont, practice, videos, extras = [], focus = "", diag = "", goal = "" }) {
  return `<div class="home">
    ${top}
    ${
      level
        ? `<section class="home-level" aria-label="Tu nivel">
      <div class="home-level-head">
        <div>
          <p class="home-kicker">${escape(level.label)}</p>
          <h1>${escape(level.title)}</h1>
        </div>
        <span class="home-score${level.score >= 80 ? " high" : ""}" title="Puntaje del nivel según tu dominio">${level.score}/100</span>
      </div>
      <div class="home-bar" role="progressbar" aria-label="Puntaje del nivel" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${level.score}">
        <span style="width:${level.score}%"></span><i style="left:${level.score}%"></i>
      </div>
      <p class="home-level-foot">${level.done} de ${level.total} lecciones del nivel</p>
      ${diag}
    </section>`
        : ""
    }
    ${
      cont
        ? `<section class="home-continue" id="next-step" aria-label="Tu siguiente paso">
      <span class="home-continue-art" aria-hidden="true"><span></span><span></span><span></span></span>
      <div>
        ${cont.coach ? `<p class="home-coach">🦉 <span id="coach-message">${escape(cont.coach)}</span></p>` : ""}
        <p>${escape(cont.text)}</p>
        <button class="home-link" data-action="${escape(cont.action)}">${escape(cont.cta)}</button>
      </div>
    </section>`
        : ""
    }
    ${focus}
    <section class="home-section" aria-labelledby="home-practice">
      <div class="home-section-head">
        <h2 id="home-practice">Tu práctica</h2>
        ${button("Ver todo", "ver-ruta", "home-see-all")}
      </div>
      <div class="home-rail" role="list">${practice.map((c) => `<div role="listitem">${practiceCard(c)}</div>`).join("")}</div>
      ${goal}
    </section>
    ${
      videos.length
        ? `<section class="home-section" aria-labelledby="home-videos">
      <div class="home-section-head">
        <h2 id="home-videos">Seleccionado para ti</h2>
        ${button("Ver todo", "ver-ruta", "home-see-all")}
      </div>
      <div class="home-rail home-rail-videos" role="list">${videos.map((v) => `<div role="listitem">${videoCard(v)}</div>`).join("")}</div>
    </section>`
        : ""
    }
    ${
      extras.length
        ? `<section class="home-section" aria-labelledby="home-more">
      <div class="home-section-head"><h2 id="home-more">También para ti</h2></div>
      <div class="home-extras">${extras
        .map((e) => `<button class="home-extra" data-action="${escape(e.action)}"><span aria-hidden="true">${e.icon}</span><span>${escape(e.text)}</span>${e.badge ? `<b>${escape(String(e.badge))}</b>` : ""}</button>`)
        .join("")}</div>
    </section>`
        : ""
    }
  </div>`;
}
