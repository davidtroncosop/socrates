import { interpolate } from "remotion";
import { C, clamp01, ease, parseMarks, plainText, stagger } from "../anim.js";
import { LEAD } from "../timeline.js";
import { EditorialIcon, splitLeadingIcon } from "./Icons.jsx";

const MARK = {
  op: { color: C.amber },
  key: { color: C.green },
  cut: { color: C.muted, textDecoration: "line-through", textDecorationThickness: 4 },
};

// Renderiza automáticamente fracciones matemáticas como apiladas verticales (a/b → a sobre b)
// al estilo escolar/Daniel Carreón, evitando tocar URLs o unidades como km/h, m/s, alumnos/mes.
const FRAC_RE = /(\([^()]{1,22}\)|[−-]?\d+(?:[.,]\d+)?|[−-]?[a-zA-Z]{1,3}(?:²|³|ⁿ)?)\s*\/\s*(\([^()]{1,22}\)|\d+(?:[.,]\d+)?|[a-zA-Z]{1,3}(?:²|³|ⁿ)?)/g;
const UNIT_SKIP = /^(km\/h|m\/s|cm\/s|kg\/m|l\/s|g\/cm|n\/a|s\/n|y\/o|o\/y)$/i;

function InlineFrac({ n, d }) {
  const clean = (s) => (s.startsWith("(") && s.endsWith(")") ? s.slice(1, -1) : s);
  return (
    <span
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        verticalAlign: "middle",
        lineHeight: 0.96,
        margin: "0 0.14em",
        fontSize: "0.74em",
      }}
    >
      <span style={{ padding: "0 0.16em", borderBottom: "0.09em solid currentColor", paddingBottom: "0.06em" }}>
        {clean(n)}
      </span>
      <span style={{ padding: "0.08em 0.16em 0" }}>{clean(d)}</span>
    </span>
  );
}

function renderMathText(str) {
  const s = String(str);
  if (!s.includes("/") || /https?:\/\/|\.cl\/|\.dev\//.test(s)) return s;
  const out = [];
  let last = 0;
  FRAC_RE.lastIndex = 0;
  let m;
  while ((m = FRAC_RE.exec(s)) !== null) {
    const full = m[0];
    const before = s[m.index - 1] ?? "";
    const after = s[m.index + full.length] ?? "";
    // Evitar letras pegadas (palabras como "y/o", "km/h", "alumnos/mes") o fechas tipo 193/2019
    const isWordAdj = /[a-zA-ZáéíóúñÁÉÍÓÚÑ]/.test(before) || /[a-zA-ZáéíóúñÁÉÍÓÚÑ]/.test(after);
    const isYear = /^\d{4}$/.test(m[2]);
    if (isWordAdj || isYear || UNIT_SKIP.test(full.replace(/\s+/g, ""))) continue;
    if (m.index > last) out.push(s.slice(last, m.index));
    out.push(<InlineFrac key={m.index} n={m[1]} d={m[2]} />);
    last = m.index + full.length;
  }
  if (!out.length) return s;
  if (last < s.length) out.push(s.slice(last));
  return out;
}

// Ecuaciones y frases con [[operación]], {{comprobación}} y ~~cancelado~~.
export function Marked({ text }) {
  return parseMarks(text).map((part, i) => (
    <span key={i} style={MARK[part.kind]}>
      {renderMathText(part.text)}
    </span>
  ));
}

// Elementos nuevos (que no estaban en el paso anterior) entran escalonados.
const isNew = (prevList, item, key = (x) => JSON.stringify(x)) =>
  !(prevList ?? []).some((x) => key(x) === key(item));

const center = { position: "absolute", left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" };

// Tarjetas de metáfora: glassmorphism oscuro con borde luminoso.
export function Cards({ prev, cur, t, beat, area }) {
  const fresh = cur.items.filter((item) => isNew(prev?.items, item));
  const single = cur.items.length === 1;
  return (
    <div style={{ ...center, top: area.top, bottom: area.bottom, justifyContent: "center" }}>
      <div style={{ display: "flex", gap: 44, alignItems: "stretch" }}>
        {cur.items.map((item) => {
          const k = fresh.indexOf(item);
          const a = k === -1 ? 1 : stagger(t, k, fresh.length, beat.speak);
          return (
            <div
              key={item.title}
              style={{
                width: single ? 1280 : cur.items.length === 2 ? 720 : 530,
                background: C.surface,
                border: `2.5px solid ${C.soft}`,
                borderRadius: 36,
                boxShadow: "0 26px 64px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255,255,255,0.12)",
                padding: single ? "56px 70px" : "44px 40px",
                display: "flex",
                flexDirection: single ? "row" : "column",
                alignItems: "center",
                gap: single ? 56 : 18,
                textAlign: single ? "left" : "center",
                opacity: a,
                transform: `translateY(${30 * (1 - a)}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <EditorialIcon token={item.icon} size={single ? 176 : 124} />
              </div>
              <div>
                <div style={{ fontSize: single ? 64 : 48, fontWeight: 800, lineHeight: 1.15, color: C.ink }}>
                  <Marked text={item.title} />
                </div>
                {item.text && (
                  <div style={{ fontSize: single ? 42 : 36, color: "#cbd5e1", marginTop: 16, lineHeight: 1.35 }}>
                    <Marked text={item.text} />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Pasos en orden, con flechas: «primero esto, después esto».
export function Steps({ prev, cur, t, beat, area }) {
  const fresh = prev?.title === cur.title ? cur.steps.filter((s) => isNew(prev.steps, s)) : cur.steps;
  return (
    <div style={{ ...center, top: area.top, bottom: area.bottom, justifyContent: "center", gap: 56 }}>
      <div style={{ fontSize: 64, fontWeight: 800, color: C.ink }}>
        <Marked text={cur.title} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: cur.steps.length > 3 ? 22 : 36 }}>
        {cur.steps.map((step, i) => {
          const k = fresh.indexOf(step);
          const a = k === -1 ? 1 : stagger(t, k, fresh.length, beat.speak);
          return (
            <div key={i + step} style={{ display: "flex", alignItems: "center", gap: cur.steps.length > 3 ? 22 : 36, opacity: a, transform: `scale(${0.9 + 0.1 * a})` }}>
              {i > 0 && <div style={{ fontSize: cur.steps.length > 3 ? 56 : 80, color: C.amber }}>→</div>}
              <div
                style={{
                  position: "relative",
                  fontSize: [64, 64, 62, 50, 48][cur.steps.length] ?? 44,
                  fontWeight: 800,
                  background: C.surface,
                  border: `2.5px solid ${C.blue}`,
                  boxShadow: "0 18px 44px rgba(0,0,0,0.45)",
                  color: "#ffffff",
                  borderRadius: 28,
                  padding: cur.steps.length > 3 ? "28px 28px" : cur.steps.length > 2 ? "32px 38px" : "36px 50px",
                  whiteSpace: "nowrap",
                }}
              >
                <div style={{ position: "absolute", top: -22, left: -22, width: 52, height: 52, borderRadius: 26, background: "linear-gradient(135deg, #2563eb, #60a5fa)", color: "#fff", fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 18px rgba(37,99,235,0.5)" }}>
                  {i + 1}
                </div>
                <Marked text={step} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Lista para recordar (cierre de cada lección).
export function List({ prev, cur, t, beat, area }) {
  const fresh = prev?.title === cur.title ? cur.items.filter((s) => isNew(prev.items, s)) : cur.items;
  return (
    <div style={{ ...center, top: area.top, bottom: area.bottom, justifyContent: "center" }}>
      <div
        style={{
          background: C.surface,
          border: `2.5px solid rgba(251, 191, 36, 0.45)`,
          borderRadius: 38,
          boxShadow: "0 28px 70px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255,255,255,0.12)",
          padding: "50px 78px",
          maxWidth: 1560,
        }}
      >
        <div style={{ fontSize: 58, fontWeight: 800, marginBottom: 30, color: C.amberDark }}>{cur.title}</div>
        {cur.items.map((item) => {
          const k = fresh.indexOf(item);
          const a = k === -1 ? 1 : stagger(t, k, fresh.length, beat.speak);
          const { icon, rest } = splitLeadingIcon(item);
          return (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 42, fontWeight: 600, lineHeight: 1.38, margin: "22px 0", color: C.ink, opacity: a, transform: `translateX(${-24 * (1 - a)}px)` }}>
              {icon && <EditorialIcon token={icon} size={56} />}
              <div><Marked text={rest} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Desarrollo algebraico paso a paso: cada línea nueva entra debajo; se ven
// las últimas cinco.
const VISIBLE = 5;
export function Lines({ prev, cur, t, beat, area }) {
  const before = prev?.lines ?? [];
  const sameStart = before.length > 0 && before.every((l, i) => cur.lines[i] === l);
  const freshFrom = sameStart ? before.length : 0;
  const freshCount = cur.lines.length - freshFrom;
  const shownFrom = Math.max(0, cur.lines.length - VISIBLE);
  const prevFrom = sameStart ? Math.max(0, before.length - VISIBLE) : shownFrom;
  const shift = interpolate(ease(t, 0, 16), [0, 1], [prevFrom, shownFrom]);
  const size = cur.size ?? 72;
  const rowH = size * 1.65;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: area.top, bottom: area.bottom, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 24 - shift * rowH }}>
        {cur.lines.map((line, i) => {
          const a = i < freshFrom ? 1 : stagger(t, i - freshFrom, freshCount, beat.speak);
          const hidden = interpolate(i - shift, [-1, 0], [0, 1], clamp01);
          const last = i === cur.lines.length - 1;
          return (
            <div
              key={i}
              style={{
                height: rowH,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: size,
                fontWeight: last ? 800 : 700,
                color: last ? "#ffffff" : "#cbd5e1",
                opacity: a * hidden * (last ? 1 : 0.78),
                transform: `translateY(${24 * (1 - a)}px)`,
                whiteSpace: "pre",
                textShadow: last ? "0 4px 24px rgba(0,0,0,0.6)" : "none",
              }}
            >
              <Marked text={line} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Tabla con filas que aparecen y una flecha que relaciona dos filas.
export function Table({ prev, cur, t, beat, area }) {
  const before = prev?.rows ?? [];
  const freshIdx = cur.rows.map((_, i) => i).filter((i) => i >= before.length);
  const rowH = 118;
  const top = 290;
  const arrowIn = cur.arrow && JSON.stringify(cur.arrow) !== JSON.stringify(prev?.arrow) ? ease(t, LEAD + 4, LEAD + 20) : cur.arrow ? 1 : 0;
  const width = cur.width ?? 1040;
  return (
    <div style={{ position: "absolute", top, left: (1920 - width) / 2, width, borderRadius: 26, overflow: "visible", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
      <div style={{ display: "flex", background: "rgba(37, 99, 235, 0.35)", border: `2px solid ${C.soft}`, color: "#ffffff", borderRadius: "24px 24px 0 0", fontSize: 40, fontWeight: 800 }}>
        {cur.headers.map((h) => (
          <div key={h} style={{ flex: 1, padding: "22px 30px", textAlign: "center" }}>{h}</div>
        ))}
      </div>
      {cur.rows.map((row, i) => {
        const k = freshIdx.indexOf(i);
        const a = k === -1 ? 1 : stagger(t, k, freshIdx.length, beat.speak);
        const lit = cur.highlight === i;
        return (
          <div
            key={i}
            style={{
              display: "flex",
              height: rowH,
              alignItems: "center",
              background: lit ? C.greenSoft : i % 2 ? C.surface : C.surfaceAlt,
              borderLeft: `2px solid ${C.soft}`,
              borderRight: `2px solid ${C.soft}`,
              borderBottom: `1.5px solid ${C.soft}`,
              borderRadius: i === cur.rows.length - 1 ? "0 0 24px 24px" : 0,
              opacity: a,
              fontSize: 52,
              fontWeight: 700,
            }}
          >
            {row.map((cell, j) => {
              const old = before[i]?.[j];
              const swap = old !== undefined && old !== cell ? ease(t, LEAD, LEAD + 14) : 1;
              return (
                <div key={j} style={{ flex: 1, textAlign: "center", position: "relative", fontSize: String(cell).length > 22 ? 34 : 50 }}>
                  {swap < 1 && <span style={{ position: "absolute", left: 0, right: 0, opacity: 1 - swap }}>{old}</span>}
                  <span style={{ opacity: swap, color: lit && j > 0 ? C.green : C.ink }}>
                    <Marked text={String(cell)} />
                  </span>
                </div>
              );
            })}
          </div>
        );
      })}
      {cur.arrow && (
        <div style={{ position: "absolute", left: width + 30, top: 82 + cur.arrow.from * rowH + rowH / 2, height: (cur.arrow.to - cur.arrow.from) * rowH, opacity: arrowIn }}>
          <svg width={60} height={Math.abs((cur.arrow.to - cur.arrow.from) * rowH) + 20} style={{ overflow: "visible" }}>
            <path d={`M 0 0 C 50 0, 50 ${(cur.arrow.to - cur.arrow.from) * rowH}, 0 ${(cur.arrow.to - cur.arrow.from) * rowH}`} stroke={C.amber} strokeWidth={6} fill="none" />
            <path d={`M 0 ${(cur.arrow.to - cur.arrow.from) * rowH} l 16 -12 m -16 12 l 18 8`} stroke={C.amber} strokeWidth={6} fill="none" strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", left: 70, top: ((cur.arrow.to - cur.arrow.from) * rowH) / 2 - 34, fontSize: 52, fontWeight: 800, color: C.amber, whiteSpace: "nowrap" }}>
            {cur.arrow.label}
          </div>
        </div>
      )}
    </div>
  );
}

// Texto para leer (Lenguaje): resaltados luminosos legibles sobre vidrio oscuro.
const HL = {
  op: { background: "rgba(251, 191, 36, 0.34)" },
  key: { background: "rgba(96, 165, 250, 0.36)" },
  cut: { color: "#64748b", textDecoration: "line-through", textDecorationThickness: 3 },
};
export function Passage({ prev, cur, t, beat, area }) {
  const sameText = prev && plainText(prev.text) === plainText(cur.text);
  const known = new Set(sameText ? parseMarks(prev.text).filter((p) => p.kind !== "plain").map((p) => p.kind + p.text) : []);
  const parts = parseMarks(cur.text);
  const newMarks = parts.filter((p) => p.kind !== "plain" && !known.has(p.kind + p.text));
  const prevNotes = sameText ? (prev.notes ?? []) : [];
  const notes = cur.notes ?? [];
  const freshNotes = notes.filter((n) => isNew(prevNotes, n));
  const withNotes = notes.length > 0;
  const total = newMarks.length + freshNotes.length;
  return (
    <div style={{ position: "absolute", top: area.top + 10, bottom: area.bottom, left: 110, right: 110, display: "flex", gap: 50, alignItems: "center", justifyContent: "center" }}>
      <div style={{ flex: withNotes ? "0 0 1000px" : "0 1 1400px", background: C.surface, border: `2.5px solid ${C.soft}`, borderRadius: 32, boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45)", padding: "50px 60px" }}>
        {cur.label && <div style={{ fontSize: 30, fontWeight: 700, color: C.amberDark, marginBottom: 18, textTransform: "uppercase", letterSpacing: 2 }}>{cur.label}</div>}
        <div style={{ fontSize: withNotes ? 44 : 50, lineHeight: 1.55, fontWeight: 500, color: C.ink }}>
          {parts.map((part, i) => {
            if (part.kind === "plain") return <span key={i}>{part.text}</span>;
            const k = newMarks.indexOf(part);
            const a = k === -1 ? 1 : stagger(t, k, total, beat.speak);
            const style = HL[part.kind];
            return (
              <span
                key={i}
                style={{
                  ...(part.kind === "cut"
                    ? { color: a > 0.5 ? style.color : C.ink, textDecoration: a > 0.5 ? style.textDecoration : "none", textDecorationThickness: 3 }
                    : { backgroundImage: `linear-gradient(${style.background}, ${style.background})`, backgroundSize: `${a * 100}% 100%`, backgroundRepeat: "no-repeat", borderRadius: 8, padding: "2px 6px", color: "#ffffff" }),
                }}
              >
                {part.text}
              </span>
            );
          })}
        </div>
      </div>
      {withNotes && (
        <div style={{ flex: "0 0 560px", display: "flex", flexDirection: "column", gap: 26 }}>
          {notes.map((note, i) => {
            const k = freshNotes.indexOf(note);
            const a = k === -1 ? 1 : stagger(t, newMarks.length + k, total, beat.speak);
            return (
              <div key={note.label + i} style={{ background: i === notes.length - 1 && notes.length > 1 ? C.blueSoft : C.surface, border: `2px solid ${C.soft}`, borderRadius: 26, padding: "26px 32px", opacity: a, transform: `translateX(${40 * (1 - a)}px)` }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: C.blue, textTransform: "uppercase", letterSpacing: 1.5 }}>{note.label}</div>
                <div style={{ fontSize: 38, fontWeight: 600, marginTop: 8, lineHeight: 1.3, color: C.ink }}>
                  <Marked text={note.text} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// «Cómo se resuelve»: pasos del método numerados sobre vidrio oscuro luminoso.
export function Method({ prev, cur, t, beat, area }) {
  const n = cur.steps.length;
  const size = n >= 5 ? 34 : 38;
  return (
    <div style={{ ...center, top: area.top, bottom: area.bottom, justifyContent: "center" }}>
      <div style={{ background: C.surface, border: `2.5px solid rgba(96, 165, 250, 0.45)`, borderRadius: 36, boxShadow: "0 26px 64px rgba(0, 0, 0, 0.5)", padding: "40px 64px", width: 1560 }}>
        <div style={{ fontSize: 52, fontWeight: 800, marginBottom: 22, color: C.blueDark }}>{cur.title}</div>
        {cur.steps.map((step, k) => {
          const a = stagger(t, k, n, beat.speak);
          return (
            <div key={step} style={{ display: "flex", alignItems: "flex-start", gap: 22, fontSize: size, fontWeight: 600, lineHeight: 1.38, margin: "16px 0", color: C.ink, opacity: a, transform: `translateX(${-24 * (1 - a)}px)` }}>
              <div style={{ flex: "0 0 auto", width: size * 1.45, height: size * 1.45, borderRadius: "50%", background: "linear-gradient(135deg, #2563eb, #60a5fa)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: size * 0.8 }}>{k + 1}</div>
              <div style={{ paddingTop: size * 0.12 }}><Marked text={step} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
