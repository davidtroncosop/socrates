import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Fustat";
import { LEAD } from "./timeline.js";
import { clamp01 } from "./anim.js";
import { Marked } from "./visuals/Text.jsx";

const { fontFamily } = loadFont("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });

// Estilo cinematográfico nocturno (inspirado en plX4Z4sOEhA):
// - Fondo degradado atmosférico con halo radial y partículas suaves flotantes
// - Subtítulos karaoke flotantes SIN caja oscura (palabra hablada en blanco puro bold)
// - Píldoras glassmorphism con borde dorado/luminoso
// - Un solo protagonista geométrico brillante con Ken Burns suave

const PALETTES = {
  night: {
    bg: "linear-gradient(180deg, #060b19 0%, #0d1b38 52%, #132850 100%)",
    halo: "radial-gradient(circle, rgba(96, 165, 250, 0.34) 0%, rgba(56, 189, 248, 0.12) 42%, rgba(6, 11, 25, 0) 72%)",
    accent: "#60a5fa",
    accent2: "#fbbf24",
    pillBorder: "rgba(251, 191, 36, 0.55)",
  },
  dusk: {
    bg: "linear-gradient(180deg, #1b102c 0%, #441c3c 48%, #c26a3b 90%, #1d1229 100%)",
    halo: "radial-gradient(circle, rgba(253, 186, 116, 0.44) 0%, rgba(251, 146, 60, 0.16) 44%, rgba(27, 16, 44, 0) 74%)",
    accent: "#fcd34d",
    accent2: "#f97316",
    pillBorder: "rgba(253, 224, 71, 0.65)",
  },
  emerald: {
    bg: "linear-gradient(180deg, #05131a 0%, #0b2936 52%, #123e4a 100%)",
    halo: "radial-gradient(circle, rgba(52, 211, 153, 0.32) 0%, rgba(16, 185, 129, 0.10) 44%, rgba(5, 19, 26, 0) 72%)",
    accent: "#34d399",
    accent2: "#60a5fa",
    pillBorder: "rgba(52, 211, 153, 0.6)",
  },
  crimson: {
    bg: "linear-gradient(180deg, #160812 0%, #341023 50%, #1b0d24 100%)",
    halo: "radial-gradient(circle, rgba(248, 113, 113, 0.30) 0%, rgba(251, 191, 36, 0.10) 45%, rgba(22, 8, 18, 0) 72%)",
    accent: "#fb7185",
    accent2: "#34d399",
    pillBorder: "rgba(251, 113, 133, 0.65)",
  },
};

const PARTICLES = Array.from({ length: 34 }, (_, i) => ({
  x: ((i * 197 + 43) % 1000) + 40,
  y: ((i * 311 + 89) % 1840) + 40,
  r: 2.5 + (i % 5) * 1.4,
  speed: 0.35 + (i % 6) * 0.18,
  drift: (i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 7),
  phase: i * 0.9,
  opacity: 0.18 + (i % 5) * 0.1,
}));

function Atmosphere({ mood = "night", t }) {
  const frame = useCurrentFrame();
  const pal = PALETTES[mood] ?? PALETTES.night;
  const pulse = 1 + Math.sin(frame / 42) * 0.045;
  return (
    <AbsoluteFill style={{ background: pal.bg, overflow: "hidden" }}>
      {/* Halo radial principal estilo luna/atardecer */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "52%",
          width: 980,
          height: 980,
          transform: `translate(-50%, -50%) scale(${pulse})`,
          background: pal.halo,
          pointerEvents: "none",
        }}
      />
      {/* Partículas suaves flotantes */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {PARTICLES.map((p, i) => {
          const py = ((p.y + frame * p.speed) % 1980) - 30;
          const px = p.x + Math.sin(frame / 55 + p.phase) * p.drift;
          return <circle key={i} cx={px} cy={py} r={p.r} fill="#ffffff" opacity={p.opacity} />;
        })}
      </svg>
      {/* Viñeta editorial sutil en los bordes */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(2,6,18,0.52) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
}

// Subtítulo flotante SIN caja negra: palabras en gris translúcido y palabra hablada en blanco puro negrita.
function CinemaCaption({ beat, t }) {
  const words = beat.caption.split(/\s+/).filter(Boolean);
  const weights = words.map((w) => w.length + 2);
  const total = weights.reduce((s, w) => s + w, 0);
  const p = interpolate(t, [LEAD, LEAD + beat.speak], [0, 1], clamp01) * total;
  let acc = 0;
  let current = words.length - 1;
  for (let i = 0; i < words.length; i++) {
    acc += weights[i];
    if (p < acc) {
      current = i;
      break;
    }
  }
  const chunks = [];
  for (let i = 0; i < words.length; ) {
    const size = Math.min(4, words.length - i);
    chunks.push([i, i + size]);
    i += size;
  }
  const [from, to] = chunks.find(([a, b]) => current >= a && current < b) ?? chunks.at(-1);
  const startAt = weights.slice(0, from).reduce((s, w) => s + w, 0);
  const startT = LEAD + (startAt / total) * beat.speak;
  const { fps } = useVideoConfig();
  const pop = spring({ frame: t - startT, fps, config: { damping: 18, stiffness: 170 } });
  const visible = interpolate(t, [LEAD - 5, LEAD + 2], [0, 1], clamp01);

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: 265,
        textAlign: "center",
        opacity: visible,
        transform: `translateY(${14 * (1 - pop)}px)`,
        zIndex: 20,
      }}
    >
      <div
        style={{
          fontSize: 64,
          lineHeight: 1.24,
          letterSpacing: -0.5,
          textShadow: "0 6px 28px rgba(0, 0, 0, 0.72), 0 2px 6px rgba(0, 0, 0, 0.5)",
        }}
      >
        {words.slice(from, to).map((w, i) => {
          const idx = from + i;
          const active = idx === current;
          return (
            <span
              key={idx}
              style={{
                color: active ? "#ffffff" : "rgba(255, 255, 255, 0.56)",
                fontWeight: active ? 800 : 500,
                display: "inline-block",
                transform: active ? "scale(1.04)" : "scale(1)",
                marginRight: 16,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
}

// Píldora flotante glassmorphism (como `+1.600 años` en el Short de referencia)
function GlassPill({ text, mood = "night", t, delay = 10 }) {
  const { fps } = useVideoConfig();
  const pal = PALETTES[mood] ?? PALETTES.night;
  const s = spring({ frame: t - delay, fps, config: { damping: 16, stiffness: 135 } });
  if (!text) return null;
  return (
    <div
      style={{
        position: "absolute",
        bottom: 220,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: s,
        transform: `translateY(${28 * (1 - s)}px) scale(${0.92 + 0.08 * s})`,
        zIndex: 18,
      }}
    >
      <div
        style={{
          background: "rgba(9, 14, 28, 0.80)",
          border: `2.5px solid ${pal.pillBorder}`,
          boxShadow: "0 18px 48px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.16)",
          borderRadius: 999,
          padding: "20px 44px",
          fontSize: 42,
          fontWeight: 800,
          color: "#fef3c7",
          letterSpacing: 0.3,
        }}
      >
        {text}
      </div>
    </div>
  );
}

function Frac({ n, d, size = 132, color = "#ffffff", nColor, dColor, barColor = "rgba(255,255,255,0.8)", minWidth }) {
  const barW = minWidth ?? size * 0.92;
  const barH = Math.max(4, Math.round(size * 0.075));
  const gap = Math.max(4, Math.round(size * 0.09));
  return (
    <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", lineHeight: 0.98, verticalAlign: "middle" }}>
      <span style={{ fontSize: size, fontWeight: 800, color: nColor ?? color, padding: "0 8px", whiteSpace: "nowrap" }}>{n}</span>
      <div style={{ width: "100%", minWidth: barW, height: barH, borderRadius: 99, background: barColor, margin: `${gap}px 0` }} />
      <span style={{ fontSize: size, fontWeight: 800, color: dColor ?? color, padding: "0 8px", whiteSpace: "nowrap" }}>{d}</span>
    </div>
  );
}

function popAt(t, fps, delay = 0) {
  return spring({ frame: t - delay, fps, config: { damping: 15, stiffness: 130 } });
}

function usePop(t, delay = 0) {
  const { fps } = useVideoConfig();
  return popAt(t, fps, delay);
}

function HookScene({ v, t }) {
  const a = usePop(t, 4);
  const b = usePop(t, 14);
  const q = usePop(t, 24);
  return (
    <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 46 }}>
      {/* Luna / círculo luminoso de fondo */}
      <div
        style={{
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: "radial-gradient(circle at 38% 35%, rgba(255,255,255,0.18), rgba(96,165,250,0.08) 55%, rgba(15,23,42,0.28) 100%)",
          border: "2px solid rgba(148, 197, 255, 0.28)",
          boxShadow: "0 0 110px rgba(59, 130, 246, 0.28)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 44,
          transform: `scale(${0.86 + 0.14 * a})`,
          opacity: a,
        }}
      >
        <div style={{ opacity: a, transform: `translateY(${24 * (1 - a)}px)` }}>
          <Frac n={v.left[0]} d={v.left[1]} size={136} color="#93c5fd" barColor="#60a5fa" />
        </div>
        <span style={{ fontSize: 112, fontWeight: 800, color: "#ffffff", opacity: b }}>+</span>
        <div style={{ opacity: b, transform: `translateY(${24 * (1 - b)}px)` }}>
          <Frac n={v.right[0]} d={v.right[1]} size={136} color="#fcd34d" barColor="#fbbf24" />
        </div>
        <span style={{ fontSize: 112, fontWeight: 800, color: "#ffffff", opacity: q }}>=</span>
        <span style={{ fontSize: 160, fontWeight: 800, color: "#fb7185", opacity: q, transform: `scale(${0.6 + 0.4 * q})`, textShadow: "0 0 40px rgba(251,113,133,0.6)" }}>?</span>
      </div>
    </div>
  );
}

function BarsCompareScene({ v, t }) {
  const a = usePop(t, 4);
  const b = usePop(t, 18);
  const renderBar = (n, parts, fillGrad, stroke, accent, desc, pop) => (
    <div style={{ width: 820, opacity: pop, transform: `translateY(${34 * (1 - pop)}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 18 }}>
        <Frac n={n} d={parts} size={42} color={accent} barColor={accent} />
        <span style={{ fontSize: 40, fontWeight: 700, color: "rgba(255,255,255,0.92)" }}>{desc}</span>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${parts}, 1fr)`,
          gap: 14,
          padding: 16,
          borderRadius: 30,
          background: "rgba(10, 15, 30, 0.56)",
          border: `2px solid ${stroke}`,
          boxShadow: "0 20px 55px rgba(0, 0, 0, 0.45)",
        }}
      >
        {Array.from({ length: parts }, (_, i) => (
          <div
            key={i}
            style={{
              height: 160,
              borderRadius: 20,
              background: i < n ? fillGrad : "rgba(255,255,255,0.06)",
              border: i < n ? `2px solid ${stroke}` : "2px dashed rgba(255,255,255,0.22)",
              boxShadow: i < n ? `0 0 36px ${stroke}` : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Frac
              n={1}
              d={parts}
              size={44}
              color={i < n ? "#ffffff" : "rgba(255,255,255,0.32)"}
              barColor={i < n ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.24)"}
            />
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 58, alignItems: "center" }}>
      {renderBar(v.a.n, v.a.d, "linear-gradient(135deg, #2563eb, #60a5fa)", "rgba(96,165,250,0.8)", "#93c5fd", "trozo grande", a)}
      {renderBar(v.b.n, v.b.d, "linear-gradient(135deg, #d97706, #fbbf24)", "rgba(251,191,36,0.85)", "#fcd34d", "trozo mediano", b)}
    </div>
  );
}

function SmileTrickScene({ v, t }) {
  const [n1, d1] = v.a;
  const [n2, d2] = v.b;
  const base = usePop(t, 2);
  const smileP = interpolate(t, [14, 34], [0, 1], { ...clamp01, easing: Easing.out(Easing.cubic) });
  const cross1 = interpolate(t, [34, 52], [0, 1], { ...clamp01, easing: Easing.out(Easing.cubic) });
  const cross2 = interpolate(t, [48, 66], [0, 1], { ...clamp01, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "relative", width: 880, height: 740, opacity: base }}>
      <svg width={880} height={740} viewBox="0 0 880 740">
        {/* Tarjeta oscura central */}
        <rect x={40} y={40} width={800} height={660} rx={52} fill="rgba(10, 17, 36, 0.62)" stroke="rgba(148, 197, 255, 0.28)" strokeWidth={3} />
        {/* Fracción izquierda */}
        <text x={250} y={240} textAnchor="middle" fontSize={140} fontWeight={800} fill="#93c5fd">{n1}</text>
        <line x1={170} y1={285} x2={330} y2={285} stroke="#60a5fa" strokeWidth={12} strokeLinecap="round" />
        <text x={250} y={425} textAnchor="middle" fontSize={140} fontWeight={800} fill="#93c5fd">{d1}</text>

        {/* Signo + */}
        <text x={440} y={320} textAnchor="middle" fontSize={110} fontWeight={800} fill="#ffffff">+</text>

        {/* Fracción derecha */}
        <text x={630} y={240} textAnchor="middle" fontSize={140} fontWeight={800} fill="#fcd34d">{n2}</text>
        <line x1={550} y1={285} x2={710} y2={285} stroke="#fbbf24" strokeWidth={12} strokeLinecap="round" />
        <text x={630} y={425} textAnchor="middle" fontSize={140} fontWeight={800} fill="#fcd34d">{d2}</text>

        {/* Línea cruzada 1: n1 -> d2 */}
        <line
          x1={300}
          y1={205}
          x2={300 + (580 - 300) * cross1}
          y2={205 + (370 - 205) * cross1}
          stroke="#38bdf8"
          strokeWidth={11}
          strokeLinecap="round"
          opacity={cross1 > 0.02 ? 0.92 : 0}
        />
        {/* Línea cruzada 2: d1 -> n2 */}
        <line
          x1={300}
          y1={370}
          x2={300 + (580 - 300) * cross2}
          y2={370 + (205 - 370) * cross2}
          stroke="#fbbf24"
          strokeWidth={11}
          strokeLinecap="round"
          opacity={cross2 > 0.02 ? 0.92 : 0}
        />
        {/* La SONRISA abajo: d1 -> d2 */}
        <path
          d="M 250 475 Q 440 615 630 475"
          fill="none"
          stroke="#34d399"
          strokeWidth={14}
          strokeLinecap="round"
          strokeDasharray={460}
          strokeDashoffset={460 * (1 - smileP)}
        />
        {smileP > 0.7 && (
          <text x={440} y={625} textAnchor="middle" fontSize={48} fontWeight={800} fill="#6ee7b7" opacity={(smileP - 0.7) / 0.3}>
            Abajo: {d1} × {d2} = {d1 * d2}
          </text>
        )}
        {cross2 > 0.7 && (
          <text x={440} y={118} textAnchor="middle" fontSize={48} fontWeight={800} opacity={(cross2 - 0.7) / 0.3}>
            <tspan fill="#38bdf8">{n1}×{d2}</tspan>
            <tspan fill="#ffffff"> + </tspan>
            <tspan fill="#fbbf24">{d1}×{n2}</tspan>
            <tspan fill="#ffffff"> = {n1 * d2 + d1 * n2}</tspan>
          </text>
        )}
      </svg>
    </div>
  );
}

function BarMergeScene({ v, t }) {
  const { fps } = useVideoConfig();
  const head = usePop(t, 4);
  const mid = usePop(t, 24);
  const res = usePop(t, 46);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 54, width: 920 }}>
      {/* Ecuación completa con fracciones apiladas reales estilo Daniel Carreón */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          padding: "26px 40px",
          borderRadius: 38,
          background: "rgba(6, 18, 28, 0.65)",
          border: "2px solid rgba(52, 211, 153, 0.35)",
          opacity: head,
        }}
      >
        <Frac n={1} d={2} size={66} color="#93c5fd" barColor="#60a5fa" />
        <span style={{ fontSize: 64, fontWeight: 800, color: "#ffffff" }}>+</span>
        <Frac n={1} d={3} size={66} color="#fcd34d" barColor="#fbbf24" />
        <span style={{ fontSize: 64, fontWeight: 800, color: "#ffffff", opacity: mid }}>=</span>
        <div style={{ opacity: mid, transform: `scale(${0.88 + 0.12 * mid})` }}>
          <Frac
            n={
              <span>
                <span style={{ color: "#60a5fa" }}>{v.first}</span>
                <span style={{ color: "#ffffff" }}> + </span>
                <span style={{ color: "#fbbf24" }}>{v.second}</span>
              </span>
            }
            d={v.total}
            size={66}
            dColor="#6ee7b7"
            barColor="#34d399"
            minWidth={170}
          />
        </div>
        <span style={{ fontSize: 64, fontWeight: 800, color: "#ffffff", opacity: res }}>=</span>
        <div style={{ opacity: res, transform: `scale(${0.85 + 0.15 * res})` }}>
          <Frac n={v.result[0]} d={v.result[1]} size={76} color="#ffffff" barColor="#34d399" />
        </div>
      </div>

      {/* Barra de 6 trozos encendiéndose con fracciones apiladas adentro */}
      <div
        style={{
          width: 860,
          display: "grid",
          gridTemplateColumns: `repeat(${v.total}, 1fr)`,
          gap: 12,
          padding: 18,
          borderRadius: 32,
          background: "rgba(6, 18, 28, 0.72)",
          border: "2.5px solid rgba(52, 211, 153, 0.45)",
          boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
        }}
      >
        {Array.from({ length: v.total }, (_, i) => {
          const isFirst = i < v.first;
          const isSecond = i >= v.first && i < v.first + v.second;
          const p = popAt(t, fps, 12 + i * 5);
          const bg = isFirst
            ? "linear-gradient(180deg, #3b82f6, #1d4ed8)"
            : isSecond
              ? "linear-gradient(180deg, #fbbf24, #d97706)"
              : "rgba(255,255,255,0.06)";
          return (
            <div
              key={i}
              style={{
                height: 185,
                borderRadius: 18,
                background: bg,
                border: isFirst || isSecond ? "2px solid rgba(255,255,255,0.45)" : "2px dashed rgba(255,255,255,0.2)",
                transform: `scale(${0.75 + 0.25 * p})`,
                opacity: p,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: isFirst ? "0 0 28px rgba(59,130,246,0.55)" : isSecond ? "0 0 28px rgba(251,191,36,0.55)" : "none",
              }}
            >
              <Frac
                n={1}
                d={v.total}
                size={38}
                color={isFirst || isSecond ? "#ffffff" : "rgba(255,255,255,0.28)"}
                barColor={isFirst || isSecond ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.22)"}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function WorkedStepsScene({ v, t }) {
  const [n1, d1] = v.a;
  const [n2, d2] = v.b;
  const den = d1 * d2;
  const p1 = n1 * d2;
  const p2 = d1 * n2;
  const sum = p1 + p2;

  const head = usePop(t, 2);
  const s1 = usePop(t, 20); // denominador
  const s2 = usePop(t, 52); // cruzado arriba
  const s3 = usePop(t, 84); // resultado final

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 44, width: 920 }}>
      {/* Desarrollo principal en fracciones apiladas horizontales estilo Daniel Carreón */}
      <div
        style={{
          width: "100%",
          padding: "46px 36px",
          borderRadius: 46,
          background: "rgba(9, 15, 32, 0.72)",
          border: "2.5px solid rgba(148, 197, 255, 0.35)",
          boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 26,
          opacity: head,
        }}
      >
        <Frac n={n1} d={d1} size={86} color="#93c5fd" barColor="#60a5fa" />
        <span style={{ fontSize: 72, fontWeight: 800, color: "#ffffff" }}>+</span>
        <Frac n={n2} d={d2} size={86} color="#fcd34d" barColor="#fbbf24" />
        <span style={{ fontSize: 72, fontWeight: 800, color: "#ffffff", opacity: s1 }}>=</span>

        {/* Fracción intermedia que se va armando paso a paso */}
        <div style={{ opacity: s1, transform: `scale(${0.86 + 0.14 * s1})` }}>
          <Frac
            n={
              <span style={{ opacity: s2 }}>
                <span style={{ color: "#38bdf8" }}>{p1}</span>
                <span style={{ color: "#ffffff" }}> + </span>
                <span style={{ color: "#fbbf24" }}>{p2}</span>
              </span>
            }
            d={den}
            size={80}
            dColor="#6ee7b7"
            barColor="#ffffff"
            minWidth={200}
          />
        </div>

        <span style={{ fontSize: 72, fontWeight: 800, color: "#ffffff", opacity: s3 }}>=</span>

        {/* Resultado final apilado luminoso */}
        <div
          style={{
            opacity: s3,
            transform: `scale(${0.82 + 0.18 * s3})`,
            padding: "16px 26px",
            borderRadius: 28,
            background: "rgba(6, 78, 59, 0.55)",
            border: "3px solid rgba(52, 211, 153, 0.85)",
            boxShadow: "0 0 42px rgba(16, 185, 129, 0.38)",
          }}
        >
          <Frac n={sum} d={den} size={86} color="#ffffff" barColor="#34d399" />
        </div>
      </div>

      {/* Notas paso a paso debajo, codificadas por color */}
      <div style={{ display: "flex", gap: 22, width: "100%", justifyContent: "center" }}>
        <div
          style={{
            flex: 1,
            padding: "22px 24px",
            borderRadius: 28,
            background: "rgba(9, 15, 32, 0.68)",
            border: "2px solid rgba(52, 211, 153, 0.6)",
            textAlign: "center",
            opacity: s1,
            transform: `translateY(${24 * (1 - s1)}px)`,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, color: "#6ee7b7", letterSpacing: 1 }}>1. ABAJO</div>
          <div style={{ fontSize: 40, fontWeight: 800, color: "#ffffff", marginTop: 6 }}>{d1} × {d2} = {den}</div>
        </div>
        <div
          style={{
            flex: 1,
            padding: "22px 24px",
            borderRadius: 28,
            background: "rgba(9, 15, 32, 0.68)",
            border: "2px solid rgba(96, 165, 250, 0.6)",
            textAlign: "center",
            opacity: s2,
            transform: `translateY(${24 * (1 - s2)}px)`,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, color: "#93c5fd", letterSpacing: 1 }}>2. CRUZADO</div>
          <div style={{ fontSize: 38, fontWeight: 800, marginTop: 6 }}>
            <span style={{ color: "#38bdf8" }}>{n1}×{d2}={p1}</span>
            <span style={{ color: "rgba(255,255,255,0.5)" }}> · </span>
            <span style={{ color: "#fbbf24" }}>{d1}×{n2}={p2}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrapCompareScene({ v, t }) {
  const w = usePop(t, 6);
  const strike = interpolate(t, [22, 34], [0, 1], clamp01);
  const r = usePop(t, 42);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 46, width: 880 }}>
      {/* Tarjeta de error con fracciones apiladas reales y tachado rojo limpio */}
      <div
        style={{
          position: "relative",
          padding: "36px 44px",
          borderRadius: 40,
          background: "rgba(69, 10, 26, 0.72)",
          border: "3px solid rgba(251, 113, 133, 0.75)",
          boxShadow: "0 24px 60px rgba(225, 29, 72, 0.25)",
          opacity: w,
          transform: `scale(${0.9 + 0.1 * w})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 800, color: "#fda4af", letterSpacing: 1.2, textTransform: "uppercase" }}>✗ {v.wrongNote}</div>
        <div style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 32, padding: "4px 24px" }}>
          <Frac n={1} d={4} size={74} color="#fecdd3" barColor="#fb7185" />
          <span style={{ fontSize: 66, fontWeight: 800, color: "#fecdd3" }}>+</span>
          <Frac n={3} d={8} size={74} color="#fecdd3" barColor="#fb7185" />
          <span style={{ fontSize: 66, fontWeight: 800, color: "#fecdd3" }}>=</span>
          <Frac n={4} d={12} size={74} color="#fecdd3" barColor="#fb7185" />
          {/* Línea roja tachando la igualdad incorrecta */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              width: `${100 * strike}%`,
              height: 12,
              borderRadius: 99,
              background: "#f43f5e",
              boxShadow: "0 0 24px rgba(244,63,94,0.8)",
              transform: "translateY(-50%) rotate(-4deg)",
            }}
          />
        </div>
      </div>

      {/* Tarjeta correcta con fracciones apiladas reales */}
      <div
        style={{
          padding: "36px 44px",
          borderRadius: 40,
          background: "rgba(6, 78, 59, 0.65)",
          border: "3px solid rgba(52, 211, 153, 0.85)",
          boxShadow: "0 24px 60px rgba(16, 185, 129, 0.28)",
          opacity: r,
          transform: `translateY(${34 * (1 - r)}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 800, color: "#6ee7b7", letterSpacing: 1.2, textTransform: "uppercase" }}>✓ {v.rightNote}</div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 32 }}>
          <Frac n={2} d={8} size={78} color="#93c5fd" barColor="#60a5fa" />
          <span style={{ fontSize: 68, fontWeight: 800, color: "#ffffff" }}>+</span>
          <Frac n={3} d={8} size={78} color="#fcd34d" barColor="#fbbf24" />
          <span style={{ fontSize: 68, fontWeight: 800, color: "#ffffff" }}>=</span>
          <Frac n={5} d={8} size={86} color="#ffffff" barColor="#34d399" />
        </div>
      </div>
    </div>
  );
}

function ChallengeScene({ v, t }) {
  const a = usePop(t, 4);
  const b = usePop(t, 18);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 48 }}>
      <div
        style={{
          width: 720,
          height: 520,
          borderRadius: 56,
          background: "rgba(18, 12, 34, 0.66)",
          border: "3px solid rgba(253, 224, 71, 0.65)",
          boxShadow: "0 0 110px rgba(251, 191, 36, 0.30)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          opacity: a,
          transform: `scale(${0.86 + 0.14 * a})`,
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 800, color: "#fde68a", letterSpacing: 2, textTransform: "uppercase" }}>Tu turno</div>
        <div style={{ display: "flex", alignItems: "center", gap: 38 }}>
          <Frac n={v.a[0]} d={v.a[1]} size={126} color="#93c5fd" barColor="#60a5fa" />
          <span style={{ fontSize: 100, fontWeight: 800, color: "#ffffff" }}>+</span>
          <Frac n={v.b[0]} d={v.b[1]} size={126} color="#fcd34d" barColor="#fbbf24" />
          <span style={{ fontSize: 100, fontWeight: 800, color: "#ffffff" }}>=</span>
          <span style={{ fontSize: 148, fontWeight: 800, color: "#fde047", textShadow: "0 0 36px rgba(250,204,21,0.7)" }}>?</span>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          opacity: b,
          transform: `translateY(${24 * (1 - b)}px)`,
        }}
      >
        <Img src={staticFile("promo/logo.png")} style={{ width: 74, height: 74, objectFit: "contain" }} />
        <span style={{ fontSize: 46, fontWeight: 800, color: "#ffffff" }}>{v.url}</span>
      </div>
    </div>
  );
}

// --- Escenas reutilizables para toda la serie Top 10 (ecuaciones, PAPOMUDAS, signos,
//     porcentajes, regla de 3, división, cuadrática carita feliz/triste, Pitágoras, SOH-CAH-TOA) ---

function HeroEqScene({ v, t }) {
  const a = usePop(t, 4);
  const b = usePop(t, 16);
  const sz = v.size ?? (String(v.expr ?? "").length > 12 ? 78 : 104);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 38 }}>
      <div
        style={{
          width: 780,
          minHeight: 540,
          padding: "56px 52px",
          borderRadius: 64,
          background: "radial-gradient(circle at 38% 32%, rgba(255,255,255,0.16), rgba(96,165,250,0.08) 58%, rgba(10,16,32,0.52) 100%)",
          border: "2.5px solid rgba(148, 197, 255, 0.34)",
          boxShadow: "0 0 110px rgba(59, 130, 246, 0.28)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
          textAlign: "center",
          opacity: a,
          transform: `scale(${0.86 + 0.14 * a})`,
        }}
      >
        {v.eyebrow && (
          <div style={{ fontSize: 34, fontWeight: 800, color: "#fde68a", letterSpacing: 2, textTransform: "uppercase" }}>
            {v.eyebrow}
          </div>
        )}
        <div style={{ fontSize: sz, fontWeight: 800, color: "#ffffff", lineHeight: 1.15, textShadow: "0 6px 28px rgba(0,0,0,0.55)" }}>
          <Marked text={v.expr} />
        </div>
        {v.sub && (
          <div style={{ fontSize: 42, fontWeight: 700, color: "#cbd5e1", opacity: b, lineHeight: 1.3 }}>
            <Marked text={v.sub} />
          </div>
        )}
      </div>
    </div>
  );
}

function BalanceNightScene({ v, t }) {
  const a = usePop(t, 4);
  const tilt = interpolate(t, [0, 24], [v.tiltFrom ?? 0, v.tiltTo ?? 0], { ...clamp01, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36, width: 900, opacity: a }}>
      {v.eq && (
        <div style={{ fontSize: 72, fontWeight: 800, color: "#ffffff", textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>
          <Marked text={v.eq} />
        </div>
      )}
      <svg width={880} height={470} viewBox="0 0 880 470">
        {/* Base y poste luminoso */}
        <rect x={426} y={190} width={28} height={225} rx={12} fill="#cbd5e1" />
        <rect x={290} y={405} width={300} height={24} rx={12} fill="#cbd5e1" />
        {/* Brazo de la balanza */}
        <g transform={`rotate(${tilt} 440 190)`}>
          <line x1={130} y1={190} x2={750} y2={190} stroke="#e2e8f0" strokeWidth={14} strokeLinecap="round" />
          {/* Platillo izquierdo */}
          <line x1={180} y1={190} x2={125} y2={290} stroke="#94a3b8" strokeWidth={5} />
          <line x1={180} y1={190} x2={235} y2={290} stroke="#94a3b8" strokeWidth={5} />
          <rect x={60} y={290} width={240} height={22} rx={11} fill="#60a5fa" />
          <rect x={68} y={198} width={224} height={86} rx={24} fill="rgba(37, 99, 235, 0.34)" stroke="#60a5fa" strokeWidth={3} />
          <text x={180} y={256} textAnchor="middle" fontSize={48} fontWeight={800} fill="#ffffff">{v.left}</text>
          {/* Platillo derecho */}
          <line x1={700} y1={190} x2={645} y2={290} stroke="#94a3b8" strokeWidth={5} />
          <line x1={700} y1={190} x2={755} y2={290} stroke="#94a3b8" strokeWidth={5} />
          <rect x={580} y={290} width={240} height={22} rx={11} fill="#fbbf24" />
          <rect x={588} y={198} width={224} height={86} rx={24} fill="rgba(245, 158, 11, 0.30)" stroke="#fbbf24" strokeWidth={3} />
          <text x={700} y={256} textAnchor="middle" fontSize={48} fontWeight={800} fill="#ffffff">{v.right}</text>
        </g>
        {/* Pivote = */}
        <circle cx={440} cy={190} r={42} fill="#1e3a5f" stroke="#93c5fd" strokeWidth={5} />
        <text x={440} y={208} textAnchor="middle" fontSize={54} fontWeight={800} fill="#ffffff">=</text>
      </svg>
      {v.note && (
        <div style={{ fontSize: 40, fontWeight: 700, color: "#93c5fd", textAlign: "center" }}>
          <Marked text={v.note} />
        </div>
      )}
    </div>
  );
}

function StepsCardScene({ v, t }) {
  const { fps } = useVideoConfig();
  const head = usePop(t, 2);
  const tones = {
    blue: { border: "rgba(96,165,250,0.75)", tag: "#60a5fa", bg: "rgba(15, 29, 62, 0.78)" },
    gold: { border: "rgba(251,191,36,0.75)", tag: "#fbbf24", bg: "rgba(38, 25, 12, 0.72)" },
    green: { border: "rgba(52,211,153,0.85)", tag: "#34d399", bg: "rgba(6, 56, 44, 0.72)" },
    red: { border: "rgba(251,113,133,0.8)", tag: "#fb7185", bg: "rgba(56, 12, 24, 0.72)" },
  };
  const compact = (v.steps?.length ?? 0) >= 4;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: compact ? 22 : 30, width: 880 }}>
      {v.title && (
        <div style={{ fontSize: compact ? 54 : 64, fontWeight: 800, color: "#ffffff", textAlign: "center", opacity: head, marginBottom: 6 }}>
          <Marked text={v.title} />
        </div>
      )}
      {(v.steps ?? []).map((st, i) => {
        const p = popAt(t, fps, 12 + i * 18);
        const pal = tones[st.tone] ?? tones.blue;
        return (
          <div
            key={i + st.label}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
              padding: compact ? "22px 36px" : "28px 42px",
              borderRadius: 32,
              background: pal.bg,
              border: `2.5px solid ${pal.border}`,
              boxShadow: "0 18px 48px rgba(0,0,0,0.45)",
              opacity: p,
              transform: `translateX(${(i % 2 === 0 ? -1 : 1) * 52 * (1 - p)}px)`,
            }}
          >
            <span style={{ fontSize: compact ? 30 : 34, fontWeight: 800, color: pal.tag, textTransform: "uppercase", letterSpacing: 1.2, flexShrink: 0 }}>
              {st.label}
            </span>
            <span style={{ fontSize: compact ? 46 : 54, fontWeight: 800, color: "#ffffff", textAlign: "right" }}>
              <Marked text={st.expr} />
            </span>
          </div>
        );
      })}
    </div>
  );
}

function TrapBoxScene({ v, t }) {
  const w = usePop(t, 6);
  const strike = interpolate(t, [22, 36], [0, 1], clamp01);
  const r = usePop(t, 42);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 42, width: 880 }}>
      <div
        style={{
          padding: "36px 44px",
          borderRadius: 40,
          background: "rgba(69, 10, 26, 0.74)",
          border: "3px solid rgba(251, 113, 133, 0.78)",
          boxShadow: "0 24px 60px rgba(225, 29, 72, 0.25)",
          opacity: w,
          transform: `scale(${0.9 + 0.1 * w})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 800, color: "#fda4af", letterSpacing: 1.2, textTransform: "uppercase" }}>✗ {v.wrongNote}</div>
        <div style={{ position: "relative", display: "inline-block", padding: "6px 22px", fontSize: 64, fontWeight: 800, color: "#fecdd3" }}>
          <Marked text={v.wrong} />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              width: `${100 * strike}%`,
              height: 11,
              borderRadius: 99,
              background: "#f43f5e",
              boxShadow: "0 0 22px rgba(244,63,94,0.8)",
              transform: "translateY(-50%) rotate(-3deg)",
            }}
          />
        </div>
      </div>
      <div
        style={{
          padding: "36px 44px",
          borderRadius: 40,
          background: "rgba(6, 78, 59, 0.68)",
          border: "3px solid rgba(52, 211, 153, 0.85)",
          boxShadow: "0 24px 60px rgba(16, 185, 129, 0.28)",
          opacity: r,
          transform: `translateY(${34 * (1 - r)}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 800, color: "#6ee7b7", letterSpacing: 1.2, textTransform: "uppercase" }}>✓ {v.rightNote}</div>
        <div style={{ fontSize: 66, fontWeight: 800, color: "#ffffff" }}>
          <Marked text={v.right} />
        </div>
      </div>
    </div>
  );
}

function ParabolaNightScene({ v, t }) {
  const happy = (v.a ?? 1) > 0;
  const p = interpolate(t, [0, 26], [0, 1], { ...clamp01, easing: Easing.out(Easing.cubic) });
  const eyes = usePop(t, 22);
  const W = 820;
  const H = 560;
  const pts = [];
  for (let i = 0; i <= 80 * p; i++) {
    const u = -1 + (2 * i) / 80; // -1..1
    const x = W / 2 + u * 310;
    const y = happy ? H - 90 - u * u * 390 : 120 + u * u * 390;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const stroke = happy ? "#34d399" : "#fb7185";
  const eyeY = happy ? 245 : 70;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34, width: 880 }}>
      {v.eq && (
        <div style={{ fontSize: 64, fontWeight: 800, color: "#ffffff", textAlign: "center" }}>
          <Marked text={v.eq} />
        </div>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <rect x={8} y={8} width={W - 16} height={H - 16} rx={44} fill="rgba(10, 17, 36, 0.72)" stroke={stroke} strokeWidth={3} />
        <line x1={48} y1={happy ? H - 180 : H - 110} x2={W - 48} y2={happy ? H - 180 : H - 110} stroke="rgba(203,213,225,0.4)" strokeWidth={4} />
        <line x1={W / 2} y1={36} x2={W / 2} y2={H - 36} stroke="rgba(203,213,225,0.4)" strokeWidth={4} />
        <polyline points={pts.join(" ")} fill="none" stroke={stroke} strokeWidth={13} strokeLinecap="round" />
        {/* Ojos carita feliz / triste */}
        <g opacity={eyes}>
          <circle cx={W / 2 - 76} cy={eyeY} r={22} fill={stroke} stroke="#070e1f" strokeWidth={6} />
          <circle cx={W / 2 + 76} cy={eyeY} r={22} fill={stroke} stroke="#070e1f" strokeWidth={6} />
        </g>
        {v.vertexLabel && (
          <g opacity={eyes}>
            <circle cx={W / 2} cy={happy ? H - 90 : 120} r={14} fill="#fbbf24" />
            <text x={W / 2} y={happy ? H - 36 : 360} textAnchor="middle" fontSize={36} fontWeight={800} fill="#fde68a">
              {v.vertexLabel}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

function TriangleNightScene({ v, t }) {
  const p = usePop(t, 4);
  const lbl = usePop(t, 18);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36, width: 880, opacity: p }}>
      {v.eq && (
        <div style={{ fontSize: 64, fontWeight: 800, color: "#ffffff", textAlign: "center" }}>
          <Marked text={v.eq} />
        </div>
      )}
      <svg width={820} height={540} viewBox="0 0 820 540">
        <rect x={10} y={10} width={800} height={520} rx={44} fill="rgba(10, 17, 36, 0.72)" stroke="rgba(148,197,255,0.34)" strokeWidth={3} />
        {/* Triángulo rectángulo luminoso */}
        <polygon points="210,410 610,410 210,120" fill="rgba(37, 99, 235, 0.20)" stroke="#e2e8f0" strokeWidth={9} strokeLinejoin="round" />
        {/* Ángulo recto */}
        <rect x={210} y={372} width={38} height={38} fill="none" stroke="#93c5fd" strokeWidth={5} />
        {/* Arco del ángulo α si es trigonometría */}
        {v.angleLabel && (
          <g>
            <path d="M 520 410 A 90 90 0 0 1 537 357" fill="none" stroke="#fbbf24" strokeWidth={7} strokeLinecap="round" />
            <text x={486} y={392} textAnchor="middle" fontSize={40} fontWeight={800} fill="#fde68a">{v.angleLabel}</text>
          </g>
        )}
        {/* Etiquetas de lados */}
        <g opacity={lbl}>
          <text x={182} y={278} textAnchor="end" fontSize={42} fontWeight={800} fill="#60a5fa">{v.a}</text>
          <text x={410} y={472} textAnchor="middle" fontSize={42} fontWeight={800} fill="#fbbf24">{v.b}</text>
          <text x={450} y={232} textAnchor="start" fontSize={42} fontWeight={800} fill="#34d399">{v.c}</text>
        </g>
      </svg>
    </div>
  );
}

function ChallengeBoxScene({ v, t }) {
  const a = usePop(t, 4);
  const b = usePop(t, 18);
  const sz = v.size ?? (String(v.expr ?? "").length > 14 ? 72 : 96);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 44 }}>
      <div
        style={{
          width: 780,
          minHeight: 490,
          padding: "50px 48px",
          borderRadius: 56,
          background: "rgba(18, 12, 34, 0.72)",
          border: "3px solid rgba(253, 224, 71, 0.72)",
          boxShadow: "0 0 110px rgba(251, 191, 36, 0.30)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          textAlign: "center",
          opacity: a,
          transform: `scale(${0.86 + 0.14 * a})`,
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 800, color: "#fde68a", letterSpacing: 2, textTransform: "uppercase" }}>Tu turno</div>
        <div style={{ fontSize: sz, fontWeight: 800, color: "#ffffff", lineHeight: 1.2 }}>
          <Marked text={v.expr} />
        </div>
        {v.sub && (
          <div style={{ fontSize: 38, fontWeight: 700, color: "#cbd5e1" }}>
            <Marked text={v.sub} />
          </div>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: b, transform: `translateY(${24 * (1 - b)}px)` }}>
        <Img src={staticFile("promo/logo.png")} style={{ width: 74, height: 74, objectFit: "contain" }} />
        <span style={{ fontSize: 46, fontWeight: 800, color: "#ffffff" }}>{v.url ?? "socatres.pages.dev"}</span>
      </div>
    </div>
  );
}

const SCENES = {
  hook: HookScene,
  barsCompare: BarsCompareScene,
  smileTrick: SmileTrickScene,
  barMerge: BarMergeScene,
  workedSteps: WorkedStepsScene,
  trapCompare: TrapCompareScene,
  challenge: ChallengeScene,
  heroEq: HeroEqScene,
  balanceNight: BalanceNightScene,
  stepsCard: StepsCardScene,
  trapBox: TrapBoxScene,
  parabolaNight: ParabolaNightScene,
  triangleNight: TriangleNightScene,
  challengeBox: ChallengeBoxScene,
};

export function CinemaReel({ lesson, timeline }) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { beats } = timeline;
  const index = Math.max(0, beats.findLastIndex((b) => b.from <= frame));
  const beat = beats[index];
  const t = frame - beat.from;
  const Scene = SCENES[beat.visual.type];
  const fadeIn = interpolate(t, [0, 12], [0, 1], clamp01);
  // Ken Burns suave y continuo sobre cada escena
  const kenBurns = interpolate(t, [0, beat.duration], [1, 1.045], clamp01);

  return (
    <AbsoluteFill style={{ fontFamily, color: "#ffffff", overflow: "hidden" }}>
      <Atmosphere mood={beat.visual.mood} t={t} />

      {/* Barra de progreso finísima superior */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: 6,
          width: `${(frame / durationInFrames) * 100}%`,
          background: "linear-gradient(90deg, #60a5fa, #fbbf24)",
          zIndex: 30,
        }}
      />

      {/* Marca discreta superior */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 16,
          opacity: 0.78,
          zIndex: 20,
        }}
      >
        <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: 1.5, color: "#93c5fd" }}>SOCATRES</span>
        <span style={{ fontSize: 30, color: "rgba(255,255,255,0.45)" }}>·</span>
        <span style={{ fontSize: 30, fontWeight: 700, color: "#fde68a" }}>Cree en ti</span>
      </div>

      {/* Subtítulo karaoke flotante sin caja (estilo plX4Z4sOEhA) */}
      <CinemaCaption beat={beat} t={t} />

      {/* Escena protagonista centrada con Ken Burns suave */}
      <AbsoluteFill
        style={{
          top: 470,
          bottom: 320,
          height: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: fadeIn,
          transform: `scale(${kenBurns})`,
          zIndex: 10,
        }}
      >
        <Scene key={index} v={beat.visual} t={t} beat={beat} />
      </AbsoluteFill>

      {/* Píldora flotante glassmorphism */}
      <GlassPill text={beat.visual.pill} mood={beat.visual.mood} t={t} />

      {beats.map((b) => (
        <Sequence key={b.audio} from={b.from + LEAD} durationInFrames={b.duration - LEAD}>
          <Audio src={staticFile(`audio/${lesson.id}/${b.audio}`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
