import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Fustat";
import { LEAD } from "./timeline.js";
import { C, clamp01 } from "./anim.js";
import { Balance } from "./visuals/Balance.jsx";
import { Screen } from "./visuals/Screen.jsx";
import { Cards, List, Lines, Marked, Method, Passage, Steps, Table } from "./visuals/Text.jsx";
import { Angles, Bars, Bell, Curve, Galton, Inscribed, Parabola, Pie, Plane, Poly, Sector, Tales, Trapezoid } from "./visuals/Geo.jsx";
import { Area, Bar, Chart, Circle, Freq, Grid100, NumberLine, Shape, Tokens, Triangle } from "./visuals/Math.jsx";
import { Bars3D, Blocks3D, GeometryProof, Planes3D, Pouring3D, ProbUrn3D } from "./visuals/Proofs.jsx";
import { FunctionMachine, PowerLadder, ProbSpace } from "./visuals/Concepts.jsx";
import { LongDivision } from "./visuals/LongDivision.jsx";

const { fontFamily } = loadFont("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });

export const VISUALS = {
  balance: Balance,
  cards: Cards,
  steps: Steps,
  list: List,
  method: Method,
  lines: Lines,
  table: Table,
  passage: Passage,
  numberline: NumberLine,
  tokens: Tokens,
  grid100: Grid100,
  bar: Bar,
  area: Area,
  circle: Circle,
  triangle: Triangle,
  chart: Chart,
  freq: Freq,
  shape: Shape,
  angles: Angles,
  pie: Pie,
  bars: Bars,
  poly: Poly,
  trapezoid: Trapezoid,
  plane: Plane,
  sector: Sector,
  tales: Tales,
  galton: Galton,
  parabola: Parabola,
  inscribed: Inscribed,
  bell: Bell,
  curve: Curve,
  screen: Screen,
  pouring3d: Pouring3D,
  geoproof: GeometryProof,
  bars3d: Bars3D,
  prob_urn3d: ProbUrn3D,
  blocks3d: Blocks3D,
  planes3d: Planes3D,
  powerladder: PowerLadder,
  machine: FunctionMachine,
  probspace: ProbSpace,
  longdiv: LongDivision,
};

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  x: ((i * 227 + 61) % 1840) + 40,
  y: ((i * 173 + 47) % 1000) + 40,
  r: 2 + (i % 4) * 1.2,
  speed: 0.25 + (i % 5) * 0.14,
  drift: (i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 5),
  phase: i * 0.85,
  opacity: 0.14 + (i % 5) * 0.08,
}));

function NightAtmosphere() {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 48) * 0.035;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #060b19 0%, #0d1b38 54%, #132850 100%)", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "52%",
          width: 1320,
          height: 1320,
          transform: `translate(-50%, -50%) scale(${pulse})`,
          background: "radial-gradient(circle, rgba(96, 165, 250, 0.22) 0%, rgba(56, 189, 248, 0.08) 44%, rgba(6, 11, 25, 0) 72%)",
          pointerEvents: "none",
        }}
      />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {PARTICLES.map((p, i) => {
          const py = ((p.y + frame * p.speed) % 1120) - 20;
          const px = p.x + Math.sin(frame / 60 + p.phase) * p.drift;
          return <circle key={i} cx={px} cy={py} r={p.r} fill="#ffffff" opacity={p.opacity} />;
        })}
      </svg>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 56%, rgba(2,6,18,0.48) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
}

// Subtítulo karaoke flotante sin caja pesada (palabra hablada en blanco puro bold).
function KaraokeCaption({ beat, t }) {
  const words = String(beat.caption ?? "").split(/\s+/).filter(Boolean);
  if (!words.length) return null;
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
    const size = Math.min(10, words.length - i);
    chunks.push([i, i + size]);
    i += size;
  }
  const [from, to] = chunks.find(([a, b]) => current >= a && current < b) ?? chunks.at(-1);
  const startAt = weights.slice(0, from).reduce((s, w) => s + w, 0);
  const startT = LEAD + (startAt / total) * beat.speak;
  const { fps } = useVideoConfig();
  const pop = spring({ frame: t - startT, fps, config: { damping: 18, stiffness: 165 } });
  const visible = interpolate(t, [LEAD - 5, LEAD + 2], [0, 1], clamp01);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "56px 150px 38px",
        background: "linear-gradient(180deg, rgba(6,11,25,0) 0%, rgba(6,11,25,0.72) 55%, rgba(6,11,25,0.92) 100%)",
        textAlign: "center",
        opacity: visible,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontSize: 42,
          lineHeight: 1.32,
          transform: `translateY(${10 * (1 - pop)}px)`,
          textShadow: "0 4px 20px rgba(0, 0, 0, 0.85), 0 2px 4px rgba(0, 0, 0, 0.7)",
        }}
      >
        {words.slice(from, to).map((w, i) => {
          const idx = from + i;
          const active = idx === current;
          return (
            <span
              key={idx}
              style={{
                color: active ? "#ffffff" : "rgba(255, 255, 255, 0.58)",
                fontWeight: active ? 800 : 500,
                marginRight: 11,
                display: "inline-block",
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

// Zona disponible para la visualización: bajo la ecuación (si hay) y sobre
// los subtítulos.
const areaFor = (beat) => ({ top: beat.eq ? 255 : 125, bottom: 185 });

function Visual({ visual, prev, t, beat }) {
  if (!visual) return null;
  const Component = VISUALS[visual.type];
  if (!Component) throw new Error(`Visualización desconocida: ${visual.type}`);
  return <Component prev={prev} cur={visual} t={t} beat={beat} area={areaFor(beat)} />;
}

function EquationLine({ prev, cur, t }) {
  if (prev.eq === cur.eq) return <div style={styles.eq}>{cur.eq && <Marked text={cur.eq} />}</div>;
  const out = interpolate(t, [0, 8], [1, 0], clamp01);
  const inn = interpolate(t, [6, 16], [0, 1], clamp01);
  return (
    <>
      <div style={{ ...styles.eq, opacity: out, transform: `translateY(${-20 * (1 - out)}px)` }}>{prev.eq && <Marked text={prev.eq} />}</div>
      <div style={{ ...styles.eq, opacity: inn, transform: `translateY(${20 * (1 - inn)}px)` }}>{cur.eq && <Marked text={cur.eq} />}</div>
    </>
  );
}

export function Lesson({ lesson, timeline }) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { beats } = timeline;
  const index = Math.max(0, beats.findLastIndex((b) => b.from <= frame));
  const cur = beats[index];
  const prev = beats[index - 1] ?? null;
  const t = frame - cur.from;
  const sameVisual = prev && prev.visual === cur.visual;
  const sameType = prev && prev.visual && cur.visual && prev.visual.type === cur.visual.type;
  const fadeOut = interpolate(t, [0, 10], [1, 0], clamp01);
  const fadeIn = interpolate(t, [6, 18], [0, 1], clamp01);

  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily, color: C.ink }}>
      <NightAtmosphere />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: 5,
          width: `${(frame / durationInFrames) * 100}%`,
          background: "linear-gradient(90deg, #60a5fa, #fbbf24)",
          zIndex: 20,
        }}
      />
      <div style={styles.header}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
          <span style={{ color: C.blue, fontWeight: 800, letterSpacing: 1 }}>socatres</span>
          <span style={{ color: "rgba(255,255,255,0.35)" }}>·</span>
          <span style={{ color: C.amberDark, fontWeight: 700 }}>Cree en ti</span>
        </span>
        <span style={{ color: C.muted, fontWeight: 600 }}>
          {lesson.grade} · {lesson.title}
        </span>
      </div>
      {sameVisual || sameType ? (
        <Visual visual={cur.visual} prev={sameVisual ? null : prev.visual} t={sameVisual ? 1000 : t} beat={cur} />
      ) : (
        <>
          {prev?.visual && (
            <AbsoluteFill style={{ opacity: fadeOut }}>
              <Visual visual={prev.visual} prev={null} t={1000} beat={prev} />
            </AbsoluteFill>
          )}
          <AbsoluteFill style={{ opacity: prev ? fadeIn : 1, transform: `translateY(${prev ? 16 * (1 - fadeIn) : 0}px)` }}>
            <Visual visual={cur.visual} prev={null} t={t} beat={cur} />
          </AbsoluteFill>
        </>
      )}
      <EquationLine prev={prev ?? cur} cur={cur} t={t} />
      <KaraokeCaption beat={cur} t={t} />
      {beats.map((b) => (
        <Sequence key={b.audio} from={b.from + LEAD} durationInFrames={b.duration - LEAD}>
          <Audio src={staticFile(`audio/${lesson.id}/${b.audio}`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}

const styles = {
  header: { position: "absolute", top: 34, left: 60, right: 60, display: "flex", justifyContent: "space-between", fontSize: 30, zIndex: 15 },
  eq: {
    position: "absolute",
    top: 108,
    left: 60,
    right: 60,
    textAlign: "center",
    fontSize: 84,
    fontWeight: 800,
    letterSpacing: 1.5,
    whiteSpace: "pre",
    color: "#ffffff",
    textShadow: "0 4px 26px rgba(0, 0, 0, 0.55)",
    zIndex: 12,
  },
};
