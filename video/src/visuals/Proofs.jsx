import { C, ease, lerp } from "../anim.js";
import { LEAD } from "../timeline.js";
import {
  ThreeBars3D,
  ThreeBlocks3D,
  ThreeBox3D,
  ThreeConeUnroll,
  ThreeCubeNetViews,
  ThreePlanes3D,
  ThreePouring3D,
  ThreeProbUrn3D,
  ThreeSolidsGallery,
  ThreeSphereUnroll,
  ThreeUnitCubes,
} from "./ThreeScenes.jsx";

const svgFill = { position: "absolute", inset: 0 };
const during = (t, beat, share = 0.65) => ease(t, LEAD, LEAD + Math.max(22, (beat?.speak ?? 50) * share));

// ============================================================================
// 1. Pouring3D: Recipientes de cristal translúcidos + trasvase animado
//    - scene: "archimedes" -> Cilindro (r, 2r) = Esfera azul (2/3) + 2 Conos amarillos (1/3)
//    - scene: "cones3"     -> 3 Conos llenan 1 Cilindro (1/3, 2/3, 3/3)
// ============================================================================

function GlassCylinder({ x, y, w, h, blueFrac = 0, amberFrac = 0, thirds = false, label, sublabel, highlightBlue = false }) {
  const rx = w / 2;
  const ry = Math.round(w * 0.14);
  const topY = y;
  const botY = y + h;
  const blueH = h * Math.max(0, Math.min(1, blueFrac));
  const amberH = h * Math.max(0, Math.min(1 - blueFrac, amberFrac));
  const blueTop = botY - blueH;
  const amberTop = blueTop - amberH;

  return (
    <g>
      {/* Fondo vidrio */}
      <rect x={x} y={topY} width={w} height={h} fill="#e2e8f0" fillOpacity={0.28} />
      <ellipse cx={x + rx} cy={botY} rx={rx} ry={ry} fill="#cbd5e1" fillOpacity={0.45} stroke={C.beam} strokeWidth={4} />

      {/* Capa inferior azul (Esfera o conos) */}
      {blueH > 1 && (
        <g>
          <rect
            x={x + 2}
            y={blueTop}
            width={w - 4}
            height={blueH}
            fill={highlightBlue ? C.blue : "#3b82f6"}
            fillOpacity={highlightBlue ? 0.88 : 0.78}
          />
          <ellipse cx={x + rx} cy={botY} rx={rx - 2} ry={ry - 1} fill={C.blueDark} fillOpacity={0.85} />
          <ellipse cx={x + rx} cy={blueTop} rx={rx - 2} ry={ry - 1} fill="#60a5fa" stroke={C.blueDark} strokeWidth={2.5} />
        </g>
      )}

      {/* Capa superior amarilla (2 Conos) */}
      {amberH > 1 && (
        <g>
          <rect x={x + 2} y={amberTop} width={w - 4} height={amberH} fill="#f59e0b" fillOpacity={0.82} />
          <ellipse cx={x + rx} cy={amberTop} rx={rx - 2} ry={ry - 1} fill="#fcd34d" stroke={C.amberDark} strokeWidth={2.5} />
        </g>
      )}

      {/* Marcas de tercios */}
      {thirds &&
        [1, 2].map((k) => {
          const ty = botY - (h * k) / 3;
          return (
            <g key={k}>
              <line x1={x} y1={ty} x2={x + w} y2={ty} stroke={C.beam} strokeWidth={3} strokeDasharray="10 8" opacity={0.55} />
              <text x={x - 20} y={ty + 11} textAnchor="end" fontSize={32} fontWeight={800} fill={C.muted}>
                {k}/3
              </text>
            </g>
          );
        })}

      {/* Paredes cristal y borde superior */}
      <line x1={x} y1={topY} x2={x} y2={botY} stroke={C.beam} strokeWidth={5} />
      <line x1={x + w} y1={topY} x2={x + w} y2={botY} stroke={C.beam} strokeWidth={5} />
      <line x1={x + 18} y1={topY + 24} x2={x + 18} y2={botY - 24} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.55} />
      <ellipse cx={x + rx} cy={topY} rx={rx} ry={ry} fill="#f8fafc" fillOpacity={0.35} stroke={C.beam} strokeWidth={5} />

      {label && (
        <text x={x + rx} y={botY + ry + 54} textAnchor="middle" fontSize={40} fontWeight={800} fill={C.ink}>
          {label}
        </text>
      )}
      {sublabel && (
        <text x={x + rx} y={botY + ry + 96} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.muted}>
          {sublabel}
        </text>
      )}
    </g>
  );
}

function GlassSphere({ cx, cy, R, fillFrac = 1, tilt = 0, label, sublabel }) {
  const clipId = `sph-clip-${Math.round(cx)}-${Math.round(cy)}`;
  const liqH = 2 * R * Math.max(0, Math.min(1, fillFrac));
  const liqY = cy + R - liqH;
  return (
    <g transform={tilt ? `rotate(${tilt} ${cx} ${cy})` : undefined}>
      <defs>
        <clipPath id={clipId}>
          <circle cx={cx} cy={cy} r={R - 3} />
        </clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={R} fill="#e2e8f0" fillOpacity={0.28} />
      {liqH > 1 && (
        <g clipPath={`url(#${clipId})`}>
          <rect x={cx - R} y={liqY} width={2 * R} height={liqH + 4} fill="#3b82f6" fillOpacity={0.82} />
          <ellipse cx={cx} cy={liqY} rx={R * 0.92} ry={R * 0.14} fill="#93c5fd" />
        </g>
      )}
      {/* Ecuador punteado para dar volumen 3D */}
      <ellipse cx={cx} cy={cy} rx={R} ry={R * 0.24} fill="none" stroke={C.blueDark} strokeWidth={3} strokeDasharray="9 8" opacity={0.4} />
      {/* Brillo de vidrio */}
      <path
        d={`M ${cx - R * 0.58} ${cy - R * 0.35} A ${R * 0.72} ${R * 0.72} 0 0 1 ${cx - R * 0.18} ${cy - R * 0.72}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth={10}
        strokeLinecap="round"
        opacity={0.75}
      />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.beam} strokeWidth={5} />
      {label && (
        <text x={cx} y={cy + R + 68} textAnchor="middle" fontSize={40} fontWeight={800} fill={C.blue}>
          {label}
        </text>
      )}
      {sublabel && (
        <text x={cx} y={cy + R + 110} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.muted}>
          {sublabel}
        </text>
      )}
    </g>
  );
}

function GlassHourglass({ cx, topY, w, h, fillFrac = 1, tilt = 0, label, sublabel }) {
  const rx = w / 2;
  const ry = Math.round(w * 0.13);
  const midY = topY + h / 2;
  const botY = topY + h;
  const clipId = `hg-clip-${Math.round(cx)}-${Math.round(topY)}`;
  const f = Math.max(0, Math.min(1, fillFrac));

  return (
    <g transform={tilt ? `rotate(${tilt} ${cx} ${midY})` : undefined}>
      <defs>
        <clipPath id={clipId}>
          <polygon points={`${cx - rx},${topY} ${cx + rx},${topY} ${cx},${midY} ${cx + rx},${botY} ${cx - rx},${botY} ${cx},${midY}`} />
        </clipPath>
      </defs>
      <polygon
        points={`${cx - rx},${topY} ${cx + rx},${topY} ${cx},${midY} ${cx + rx},${botY} ${cx - rx},${botY} ${cx},${midY}`}
        fill="#e2e8f0"
        fillOpacity={0.28}
      />
      {f > 0.01 && (
        <g clipPath={`url(#${clipId})`}>
          {/* Cono superior */}
          <rect x={cx - rx} y={midY - (h / 2) * f} width={w} height={(h / 2) * f + 2} fill="#f59e0b" fillOpacity={0.85} />
          {/* Cono inferior */}
          <rect x={cx - rx} y={botY - (h / 2) * f} width={w} height={(h / 2) * f + 2} fill="#f59e0b" fillOpacity={0.88} />
        </g>
      )}
      {/* Contorno de los dos conos unidos por la punta */}
      <polygon
        points={`${cx - rx},${topY} ${cx + rx},${topY} ${cx},${midY}`}
        fill="none"
        stroke={C.beam}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <polygon
        points={`${cx},${midY} ${cx + rx},${botY} ${cx - rx},${botY}`}
        fill="none"
        stroke={C.beam}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <ellipse cx={cx} cy={topY} rx={rx} ry={ry} fill="#fef3c7" fillOpacity={0.45} stroke={C.beam} strokeWidth={5} />
      <ellipse cx={cx} cy={botY} rx={rx} ry={ry} fill="none" stroke={C.beam} strokeWidth={5} />
      {label && (
        <text x={cx} y={botY + ry + 54} textAnchor="middle" fontSize={40} fontWeight={800} fill={C.amberDark}>
          {label}
        </text>
      )}
      {sublabel && (
        <text x={cx} y={botY + ry + 96} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.muted}>
          {sublabel}
        </text>
      )}
    </g>
  );
}

function SingleCone({ cx, topY, w, h, fillFrac = 1, tilt = 0, label }) {
  const rx = w / 2;
  const ry = Math.round(w * 0.14);
  const botY = topY + h;
  const clipId = `cone-clip-${Math.round(cx)}-${Math.round(topY)}`;
  const f = Math.max(0, Math.min(1, fillFrac));
  return (
    <g transform={tilt ? `rotate(${tilt} ${cx} ${topY + h / 2})` : undefined}>
      <defs>
        <clipPath id={clipId}>
          <polygon points={`${cx - rx},${topY} ${cx + rx},${topY} ${cx},${botY}`} />
        </clipPath>
      </defs>
      <polygon points={`${cx - rx},${topY} ${cx + rx},${topY} ${cx},${botY}`} fill="#e2e8f0" fillOpacity={0.32} />
      {f > 0.01 && (
        <rect
          clipPath={`url(#${clipId})`}
          x={cx - rx}
          y={botY - h * f}
          width={w}
          height={h * f + 2}
          fill="#3b82f6"
          fillOpacity={0.82}
        />
      )}
      <polygon points={`${cx - rx},${topY} ${cx + rx},${topY} ${cx},${botY}`} fill="none" stroke={C.beam} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={cx} cy={topY} rx={rx} ry={ry} fill="#eff6ff" fillOpacity={0.5} stroke={C.beam} strokeWidth={5} />
      {label && (
        <text x={cx} y={botY + 64} textAnchor="middle" fontSize={40} fontWeight={800} fill={C.blue}>
          {label}
        </text>
      )}
    </g>
  );
}

export function Pouring3D({ prev, cur, t, beat }) {
  return <ThreePouring3D prev={prev} cur={cur} t={t} beat={beat} />;
}

export function Bars3D({ prev, cur, t, beat }) {
  return <ThreeBars3D prev={prev} cur={cur} t={t} beat={beat} />;
}

export function ProbUrn3D({ prev, cur, t, beat }) {
  return <ThreeProbUrn3D prev={prev} cur={cur} t={t} beat={beat} />;
}

export function Blocks3D({ prev, cur, t, beat }) {
  return <ThreeBlocks3D prev={prev} cur={cur} t={t} beat={beat} />;
}

export function Planes3D({ prev, cur, t, beat }) {
  return <ThreePlanes3D prev={prev} cur={cur} t={t} beat={beat} />;
}

function _LegacyPouring3D({ prev, cur, t, beat }) {
  const p = during(t, beat, 0.7);
  const scene = cur.scene ?? "archimedes";

  if (scene === "archimedes") {
    const stage = cur.stage ?? "containers";
    const R = 145;
    const w = R * 2;
    const h = R * 2;
    const topY = 340;

    if (stage === "containers") {
      return (
        <svg width={1920} height={1080} style={svgFill}>
          {/* Cota común de altura 2r */}
          <g opacity={p}>
            <line x1={260} y1={topY} x2={260} y2={topY + h} stroke={C.muted} strokeWidth={4} strokeDasharray="8 6" />
            <line x1={244} y1={topY} x2={276} y2={topY} stroke={C.muted} strokeWidth={4} />
            <line x1={244} y1={topY + h} x2={276} y2={topY + h} stroke={C.muted} strokeWidth={4} />
            <text x={228} y={topY + h / 2 + 12} textAnchor="end" fontSize={42} fontWeight={800} fill={C.ink}>
              2r
            </text>
          </g>
          <g opacity={ease(t, LEAD, LEAD + 18)}>
            <GlassCylinder x={340} y={topY} w={w} h={h} blueFrac={0} amberFrac={0} label="Cilindro vacío" sublabel="radio r · alto 2r" />
          </g>
          <g opacity={ease(t, LEAD + 10, LEAD + 28)}>
            <GlassSphere cx={960} cy={topY + R} R={R} fillFrac={1} label="Esfera azul" sublabel="radio r · alto 2r" />
          </g>
          <g opacity={ease(t, LEAD + 20, LEAD + 38)}>
            <GlassHourglass cx={1435} topY={topY} w={w} h={h} fillFrac={1} label="2 Conos amarillos" sublabel="cada uno alto r" />
          </g>
        </svg>
      );
    }

    if (stage === "pour") {
      const pourP = during(t, beat, 0.78);
      const streamOp = pourP > 0.08 && pourP < 0.92 ? 0.9 : 0;
      return (
        <svg width={1920} height={1080} style={svgFill}>
          {/* Chorros líquidos entrando al cilindro */}
          {streamOp > 0 && (
            <g opacity={streamOp}>
              <path d="M 800 320 Q 650 280 510 380 L 510 610" fill="none" stroke="#3b82f6" strokeWidth={18} strokeLinecap="round" />
              <path d="M 1290 310 Q 930 220 465 380 L 465 480" fill="none" stroke="#f59e0b" strokeWidth={16} strokeLinecap="round" />
            </g>
          )}
          <GlassCylinder
            x={340}
            y={topY}
            w={w}
            h={h}
            blueFrac={(2 / 3) * pourP}
            amberFrac={(1 / 3) * pourP}
            thirds
            label="¡Encajan al borde!"
            sublabel={pourP > 0.85 ? "2/3 azul + 1/3 amarillo = 100%" : "Vaciando ambos recipientes…"}
          />
          <GlassSphere
            cx={960}
            cy={topY + R - 30 * Math.sin(pourP * Math.PI)}
            R={R * 0.92}
            fillFrac={1 - pourP}
            tilt={-26 * Math.sin(pourP * Math.PI)}
            label="Esfera"
          />
          <GlassHourglass
            cx={1435}
            topY={topY - 25 * Math.sin(pourP * Math.PI)}
            w={w * 0.92}
            h={h * 0.92}
            fillFrac={1 - pourP}
            tilt={-24 * Math.sin(pourP * Math.PI)}
            label="2 Conos"
          />
        </svg>
      );
    }

    // stage === "equation"
    const step = cur.step ?? "full"; // "cylinder" | "cones" | "sphere" | "full"
    return (
      <svg width={1920} height={1080} style={svgFill}>
        <GlassCylinder
          x={320}
          y={topY}
          w={w}
          h={h}
          blueFrac={2 / 3}
          amberFrac={1 / 3}
          thirds
          highlightBlue={step === "sphere" || step === "full"}
          label="Cilindro = 2πr³"
          sublabel="πr² · (2r)"
        />

        {/* Panel derecho con la deducción visual paso a paso */}
        <g transform="translate(740, 320)">
          <rect
            x={0}
            y={0}
            width={880}
            height={110}
            rx={22}
            fill={step === "cylinder" ? C.blueSoft : C.surface}
            stroke={step === "cylinder" ? C.blue : C.line}
            strokeWidth={step === "cylinder" ? 5 : 3}
          />
          <text x={36} y={68} fontSize={44} fontWeight={800} fill={C.ink}>
            Cilindro = π · r² · (2r) = 2πr³
          </text>

          <rect
            x={0}
            y={135}
            width={880}
            height={110}
            rx={22}
            fill={step === "cones" ? C.amberSoft : C.surface}
            stroke={step === "cones" ? C.amber : C.line}
            strokeWidth={step === "cones" ? 5 : 3}
            opacity={step === "cylinder" ? 0.35 : 1}
          />
          <text x={36} y={203} fontSize={44} fontWeight={800} fill={C.amberDark} opacity={step === "cylinder" ? 0.35 : 1}>
            2 Conos amarillos = 1/3 del Cilindro
          </text>

          <rect
            x={0}
            y={270}
            width={880}
            height={130}
            rx={24}
            fill={step === "sphere" || step === "full" ? C.blueSoft : C.surface}
            stroke={step === "sphere" || step === "full" ? C.blue : C.line}
            strokeWidth={step === "sphere" || step === "full" ? 6 : 3}
            opacity={step === "sphere" || step === "full" ? 1 : 0.3}
          />
          <text x={36} y={330} fontSize={42} fontWeight={800} fill={C.blueDark} opacity={step === "sphere" || step === "full" ? 1 : 0.3}>
            Esfera azul = 2/3 del Cilindro
          </text>
          <text x={36} y={382} fontSize={46} fontWeight={800} fill={C.blue} opacity={step === "sphere" || step === "full" ? p : 0}>
            V = (2/3) · 2πr³ = (4/3) · π · r³
          </text>
        </g>
      </svg>
    );
  }

  // scene === "cones3" (para cono.mjs)
  const pours = cur.pours ?? 0; // 0, 1, 2, 3
  const prevPours = prev?.scene === "cones3" ? (prev.pours ?? 0) : Math.max(0, pours - 1);
  const curFill = lerp(prevPours / 3, pours / 3, p);
  const tipping = pours > prevPours && p > 0.05 && p < 0.88;

  if (cur.stage === "compare") {
    return (
      <svg width={1920} height={1080} style={svgFill}>
        <GlassCylinder x={480} y={340} w={260} h={320} blueFrac={1 / 3} thirds label="Cono = 1/3" sublabel="✓ Correcto" highlightBlue />
        <g opacity={0.85}>
          <GlassCylinder x={1180} y={340} w={260} h={320} amberFrac={0.5} label="No es 1/2" sublabel="✗ Error común" />
          <line x1={1150} y1={330} x2={1470} y2={670} stroke={C.red} strokeWidth={12} strokeLinecap="round" opacity={p} />
          <line x1={1470} y1={330} x2={1150} y2={670} stroke={C.red} strokeWidth={12} strokeLinecap="round" opacity={p} />
        </g>
      </svg>
    );
  }

  return (
    <svg width={1920} height={1080} style={svgFill}>
      {/* Chorro al verter */}
      {tipping && (
        <path d="M 750 340 Q 900 280 1050 380 L 1050 640" fill="none" stroke="#3b82f6" strokeWidth={18} strokeLinecap="round" opacity={0.85} />
      )}
      <SingleCone
        cx={620}
        topY={tipping ? 300 : 350}
        w={250}
        h={310}
        fillFrac={tipping ? 1 - p : 1}
        tilt={tipping ? 36 * Math.sin(p * Math.PI) : 0}
        label={pours > 0 ? `Cono #${pours} de 3` : "Cono (r, h)"}
      />
      <GlassCylinder
        x={960}
        y={350}
        w={260}
        h={310}
        blueFrac={curFill}
        thirds
        highlightBlue={pours === 3}
        label={pours === 0 ? "Cilindro vacío (r, h)" : `Lleno: ${pours}/3 del cilindro`}
        sublabel={pours === 3 ? "3 conos = 1 cilindro exacto" : "Misma base y misma altura"}
      />
    </svg>
  );
}

// ============================================================================
// 2. GeometryProof: Demostraciones visuales por despliegue, corte o 3D
//    - kind: "sphere_unroll" -> Etiqueta cilíndrica (2πr · 2r = 4πr² = 4 círculos)
//    - kind: "euclides"      -> Altura parte triángulo rectángulo en 2 semejantes
//    - kind: "circle_proof"  -> Rueda desenrolla 2πr / Pizza en 12 cuñas -> rectángulo πr · r
//    - kind: "box3d"         -> Caja 3D transparente con Pitágoras en piso y diagonal espacial
// ============================================================================

export function GeometryProof({ prev, cur, t, beat }) {
  const p = during(t, beat, 0.72);
  const kind = cur.kind;

  if (kind === "sphere_unroll") {
    return <ThreeSphereUnroll cur={cur} t={t} beat={beat} />;
  }

  if (kind === "box3d") {
    return <ThreeBox3D cur={cur} t={t} beat={beat} />;
  }

  if (kind === "cone_unroll") {
    return <ThreeConeUnroll cur={cur} t={t} beat={beat} />;
  }

  if (kind === "solids_3d") {
    return <ThreeSolidsGallery cur={cur} t={t} beat={beat} />;
  }

  if (kind === "net_views_3d") {
    return <ThreeCubeNetViews cur={cur} t={t} beat={beat} />;
  }

  if (kind === "unit_cubes_3d") {
    return <ThreeUnitCubes cur={cur} t={t} beat={beat} />;
  }

  if (kind === "_legacy_sphere_unroll") {
    const stage = cur.stage ?? "wrap";
    if (stage === "wrap") {
      return (
        <svg width={1920} height={1080} style={svgFill}>
          {/* Esfera envuelta por cilindro justo */}
          <GlassSphere cx={640} cy={520} R={170} fillFrac={1} label="Esfera (radio r)" />
          <g opacity={p}>
            <rect x={470} y={350} width={340} height={340} fill="#f59e0b" fillOpacity={0.22} stroke={C.amberDark} strokeWidth={6} strokeDasharray="12 8" />
            <text x={845} y={530} fontSize={40} fontWeight={800} fill={C.amberDark}>alto = 2r</text>
          </g>
          {/* Rectángulo desplegado a la derecha */}
          <g transform={`translate(${lerp(980, 1060, p)}, 370)`} opacity={p}>
            <rect x={0} y={0} width={520 * p} height={280} rx={16} fill={C.amberSoft} stroke={C.amber} strokeWidth={6} />
            <text x={260} y={-24} textAnchor="middle" fontSize={40} fontWeight={800} fill={C.amberDark}>
              ancho = 2πr
            </text>
            <text x={260} y={135} textAnchor="middle" fontSize={44} fontWeight={800} fill={C.ink}>
              Etiqueta lateral
            </text>
            <text x={260} y={195} textAnchor="middle" fontSize={46} fontWeight={800} fill={C.blue}>
              2πr · 2r = 4πr²
            </text>
          </g>
        </svg>
      );
    }

    // stage === "four_circles"
    return (
      <svg width={1920} height={1080} style={svgFill}>
        <GlassSphere cx={430} cy={520} R={150} fillFrac={1} label="Superficie" />
        <text x={650} y={540} textAnchor="middle" fontSize={72} fontWeight={800} fill={C.ink}>=</text>
        {[0, 1, 2, 3].map((i) => {
          const op = ease(t, LEAD + i * 10, LEAD + i * 10 + 18);
          const cx = 820 + i * 245;
          return (
            <g key={i} opacity={op} transform={`scale(${0.8 + 0.2 * op})`} style={{ transformOrigin: `${cx}px 520px` }}>
              <circle cx={cx} cy={520} r={100} fill={C.blueSoft} stroke={C.blue} strokeWidth={6} />
              <line x1={cx} y1={520} x2={cx + 100} y2={520} stroke={C.blueDark} strokeWidth={4} strokeDasharray="6 5" />
              <text x={cx + 45} y={505} textAnchor="middle" fontSize={30} fontWeight={800} fill={C.blueDark}>r</text>
              <text x={cx} y={670} textAnchor="middle" fontSize={36} fontWeight={800} fill={C.ink}>πr²</text>
            </g>
          );
        })}
        <text x={1185} y={760} textAnchor="middle" fontSize={48} fontWeight={800} fill={C.blue} opacity={p}>
          4 círculos exactos = 4 · π · r²
        </text>
      </svg>
    );
  }

  if (kind === "euclides") {
    const stage = cur.stage ?? "whole";
    // Triángulo rectángulo principal: hipotenusa en y = 700, desde x=460 a x=1460 (c=1000)
    // p = 360 (x: 460..820), q = 640 (x: 820..1460), h = sqrt(360*640) = 480 -> vértice C = (820, 220)
    const A = [460, 700];
    const B = [1460, 700];
    const H = [820, 700];
    const V = [820, 320]; // escalado para encuadre cómodo (h visual = 380)

    if (stage === "split") {
      const sep = 150 * p;
      return (
        <svg width={1920} height={1080} style={svgFill}>
          {/* Subtriángulo izquierdo (p, h) */}
          <g transform={`translate(${-sep}, 0)`}>
            <polygon points={`${A[0]},${A[1]} ${H[0]},${H[1]} ${V[0]},${V[1]}`} fill={C.blueSoft} stroke={C.blue} strokeWidth={6} strokeLinejoin="round" />
            <rect x={H[0] - 28} y={H[1] - 28} width={28} height={28} fill="none" stroke={C.blue} strokeWidth={4} />
            <text x={(A[0] + H[0]) / 2} y={755} textAnchor="middle" fontSize={44} fontWeight={800} fill={C.blue}>p</text>
            <text x={H[0] + 34} y={(H[1] + V[1]) / 2} fontSize={44} fontWeight={800} fill={C.green}>h</text>
          </g>
          {/* Subtriángulo derecho (q, h) */}
          <g transform={`translate(${sep}, 0)`}>
            <polygon points={`${H[0]},${H[1]} ${B[0]},${B[1]} ${V[0]},${V[1]}`} fill={C.amberSoft} stroke={C.amber} strokeWidth={6} strokeLinejoin="round" />
            <rect x={H[0]} y={H[1] - 28} width={28} height={28} fill="none" stroke={C.amberDark} strokeWidth={4} />
            <text x={(H[0] + B[0]) / 2} y={755} textAnchor="middle" fontSize={44} fontWeight={800} fill={C.amberDark}>q</text>
            <text x={H[0] - 42} y={(H[1] + V[1]) / 2} textAnchor="end" fontSize={44} fontWeight={800} fill={C.green}>h</text>
          </g>
          <text x={960} y={830} textAnchor="middle" fontSize={46} fontWeight={800} fill={C.ink} opacity={p}>
            Dos triángulos semejantes → p / h = h / q  ⇒  h² = p · q
          </text>
        </svg>
      );
    }

    const cateto = stage === "cateto";
    return (
      <svg width={1920} height={1080} style={svgFill}>
        <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${V[0]},${V[1]}`} fill={C.surface} stroke={C.beam} strokeWidth={6} strokeLinejoin="round" />
        {/* Proyección p */}
        <line x1={A[0]} y1={A[1]} x2={H[0]} y2={H[1]} stroke={C.blue} strokeWidth={10} />
        {/* Proyección q */}
        <line x1={H[0]} y1={H[1]} x2={B[0]} y2={B[1]} stroke={cateto ? C.line : C.amber} strokeWidth={10} />
        {/* Altura h */}
        <line x1={H[0]} y1={H[1]} x2={V[0]} y2={V[1]} stroke={C.green} strokeWidth={8} strokeDasharray="12 8" opacity={p} />
        <rect x={H[0]} y={H[1] - 28} width={28} height={28} fill="none" stroke={C.green} strokeWidth={4} opacity={p} />

        {/* Cateto destacado si stage === "cateto" */}
        {cateto && <line x1={A[0]} y1={A[1]} x2={V[0]} y2={V[1]} stroke={C.red} strokeWidth={12} opacity={p} />}

        <text x={(A[0] + H[0]) / 2} y={760} textAnchor="middle" fontSize={46} fontWeight={800} fill={C.blue}>
          {cur.pLabel ?? "p"}
        </text>
        <text x={(H[0] + B[0]) / 2} y={760} textAnchor="middle" fontSize={46} fontWeight={800} fill={C.amberDark}>
          {cur.qLabel ?? "q"}
        </text>
        <text x={H[0] + 34} y={(H[1] + V[1]) / 2 + 12} fontSize={46} fontWeight={800} fill={C.green}>
          {cur.hLabel ?? "h"}
        </text>
        {cateto && (
          <>
            <text x={595} y={485} textAnchor="end" fontSize={48} fontWeight={800} fill={C.red}>a</text>
            <text x={960} y={825} textAnchor="middle" fontSize={46} fontWeight={800} fill={C.ink}>
              a² = p · c   (su trozo × hipotenusa completa)
            </text>
          </>
        )}
      </svg>
    );
  }

  if (kind === "circle_proof") {
    const stage = cur.stage ?? "unroll";
    if (stage === "unroll") {
      // Rueda rodando 1 vuelta completa: 1 diámetro = 300px, circunferencia = π * 300 ≈ 942px
      const d = 280;
      const r = d / 2;
      const x0 = 460;
      const trackLen = Math.PI * d;
      const rollX = x0 + trackLen * p;
      const angle = 360 * p;
      const groundY = 660;
      return (
        <svg width={1920} height={1080} style={svgFill}>
          {/* Regla con marcas 1d, 2d, 3d */}
          <line x1={x0} y1={groundY} x2={x0 + 1020} y2={groundY} stroke={C.line} strokeWidth={6} />
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <line x1={x0 + k * d} y1={groundY - 14} x2={x0 + k * d} y2={groundY + 18} stroke={C.muted} strokeWidth={4} />
              <text x={x0 + k * d} y={groundY + 58} textAnchor="middle" fontSize={36} fontWeight={700} fill={C.muted}>
                {k === 0 ? "0" : `${k}d`}
              </text>
            </g>
          ))}
          {/* Trazo desenrollado */}
          <line x1={x0} y1={groundY} x2={rollX} y2={groundY} stroke={C.blue} strokeWidth={12} strokeLinecap="round" />
          {/* Marca π·d */}
          {p > 0.85 && (
            <g opacity={(p - 0.85) / 0.15}>
              <circle cx={x0 + trackLen} cy={groundY} r={10} fill={C.red} />
              <text x={x0 + trackLen} y={groundY + 104} textAnchor="middle" fontSize={44} fontWeight={800} fill={C.blue}>
                3,14 · d = π · d = 2πr
              </text>
            </g>
          )}
          {/* Rueda girando */}
          <g transform={`translate(${rollX}, ${groundY - r}) rotate(${angle})`}>
            <circle cx={0} cy={0} r={r} fill={C.blueSoft} stroke={C.blue} strokeWidth={7} />
            <line x1={0} y1={0} x2={0} y2={r} stroke={C.red} strokeWidth={7} />
            <circle cx={0} cy={r} r={10} fill={C.red} />
            <circle cx={0} cy={0} r={8} fill={C.beam} />
          </g>
        </svg>
      );
    }

    // stage === "pizza_rect": 12 cuñas alternadas formando un rectángulo de base πr y alto r
    const n = 12;
    const R = 175;
    const half = n / 2;
    const wedgeW = (Math.PI * R) / half; // ~91.6px
    const startX = 960 - (half * wedgeW) / 2;
    const baseY = 640;
    const topY = baseY - R;

    return (
      <svg width={1920} height={1080} style={svgFill}>
        {/* Círculo de referencia a la izquierda */}
        <g opacity={0.9}>
          <circle cx={400} cy={550} r={140} fill={C.blueSoft} stroke={C.blue} strokeWidth={5} />
          {Array.from({ length: n }, (_, i) => {
            const a = (i * 2 * Math.PI) / n;
            return <line key={i} x1={400} y1={550} x2={400 + 140 * Math.cos(a)} y2={550 + 140 * Math.sin(a)} stroke="#ffffff" strokeWidth={3} />;
          })}
          <text x={400} y={740} textAnchor="middle" fontSize={36} fontWeight={800} fill={C.ink}>Círculo en 12 cuñas</text>
        </g>

        <text x={615} y={565} textAnchor="middle" fontSize={64} fontWeight={800} fill={C.muted}>→</text>

        {/* Cuñas intercaladas formando rectángulo πr × r */}
        <g transform="translate(220, 0)">
          {Array.from({ length: half }, (_, i) => {
            const x = startX + i * wedgeW;
            const slide = ease(t, LEAD + i * 5, LEAD + i * 5 + 18);
            return (
              <g key={i} opacity={slide}>
                {/* Cuña apuntando arriba (azul) */}
                <polygon
                  points={`${x},${baseY} ${x + wedgeW},${baseY} ${x + wedgeW / 2},${topY}`}
                  fill="#3b82f6"
                  stroke="#ffffff"
                  strokeWidth={3}
                />
                {/* Cuña apuntando abajo (ámbar) */}
                <polygon
                  points={`${x + wedgeW / 2},${topY} ${x + wedgeW * 1.5},${topY} ${x + wedgeW},${baseY}`}
                  fill="#f59e0b"
                  stroke="#ffffff"
                  strokeWidth={3}
                />
              </g>
            );
          })}
          {/* Cotas del rectángulo resultante */}
          <g opacity={p}>
            <line x1={startX} y1={baseY + 26} x2={startX + half * wedgeW} y2={baseY + 26} stroke={C.blue} strokeWidth={5} />
            <text x={startX + (half * wedgeW) / 2} y={baseY + 78} textAnchor="middle" fontSize={44} fontWeight={800} fill={C.blue}>
              base = mitad del borde = π · r
            </text>
            <line x1={startX - 28} y1={topY} x2={startX - 28} y2={baseY} stroke={C.amberDark} strokeWidth={5} />
            <text x={startX - 50} y={(topY + baseY) / 2 + 12} textAnchor="end" fontSize={44} fontWeight={800} fill={C.amberDark}>
              r
            </text>
            <text x={startX + (half * wedgeW) / 2} y={topY - 38} textAnchor="middle" fontSize={46} fontWeight={800} fill={C.green}>
              Área = (π · r) · r = π · r²
            </text>
          </g>
        </g>
      </svg>
    );
  }

  // kind === "box3d" (para pitagoras-3d.mjs)
  const stage = cur.stage ?? "floor";
  // Vértices isométricos de una caja (frente-izq, frente-der, fondo-der, fondo-izq)
  const FBL = [660, 740];
  const FBR = [1100, 740];
  const BBR = [1280, 610];
  const BBL = [840, 610];
  const H = 320;
  const FTL = [FBL[0], FBL[1] - H];
  const FTR = [FBR[0], FBR[1] - H];
  const BTR = [BBR[0], BBR[1] - H];
  const BTL = [BBL[0], BBL[1] - H];

  return (
    <svg width={1920} height={1080} style={svgFill}>
      {/* Aristas traseras punteadas */}
      <line x1={BBL[0]} y1={BBL[1]} x2={FBL[0]} y2={FBL[1]} stroke={C.muted} strokeWidth={4} strokeDasharray="10 8" />
      <line x1={BBL[0]} y1={BBL[1]} x2={BBR[0]} y2={BBR[1]} stroke={C.muted} strokeWidth={4} strokeDasharray="10 8" />
      <line x1={BBL[0]} y1={BBL[1]} x2={BTL[0]} y2={BTL[1]} stroke={C.muted} strokeWidth={4} strokeDasharray="10 8" />

      {/* Triángulo 1: Piso (azul) */}
      <polygon
        points={`${FBL.join(",")} ${FBR.join(",")} ${BBR.join(",")}`}
        fill={C.blueSoft}
        fillOpacity={0.75}
        stroke={C.blue}
        strokeWidth={6}
      />
      <line x1={FBL[0]} y1={FBL[1]} x2={BBR[0]} y2={BBR[1]} stroke={C.blue} strokeWidth={8} opacity={p} />

      {/* Triángulo 2: Interior vertical (rojo) */}
      {stage === "space" && (
        <g opacity={p}>
          <polygon
            points={`${FBL.join(",")} ${BBR.join(",")} ${BTR.join(",")}`}
            fill={C.redSoft}
            fillOpacity={0.65}
            stroke={C.red}
            strokeWidth={6}
          />
          <line x1={FBL[0]} y1={FBL[1]} x2={BTR[0]} y2={BTR[1]} stroke={C.red} strokeWidth={10} />
          <text x={925} y={530} textAnchor="end" fontSize={48} fontWeight={800} fill={C.red}>
            D = {cur.diagLabel ?? "13"}
          </text>
        </g>
      )}

      {/* Aristas frontales de la caja */}
      <polygon points={`${FBL.join(",")} ${FBR.join(",")} ${FTR.join(",")} ${FTL.join(",")}`} fill="none" stroke={C.beam} strokeWidth={5} />
      <polygon points={`${FTL.join(",")} ${FTR.join(",")} ${BTR.join(",")} ${BTL.join(",")}`} fill="none" stroke={C.beam} strokeWidth={5} />
      <line x1={FBR[0]} y1={FBR[1]} x2={BBR[0]} y2={BBR[1]} stroke={C.beam} strokeWidth={5} />
      <line x1={BBR[0]} y1={BBR[1]} x2={BTR[0]} y2={BTR[1]} stroke={C.beam} strokeWidth={5} />

      {/* Etiquetas dimensiones */}
      <text x={880} y={792} textAnchor="middle" fontSize={42} fontWeight={800} fill={C.ink}>
        {cur.aLabel ?? "4"}
      </text>
      <text x={1235} y={705} fontSize={42} fontWeight={800} fill={C.ink}>
        {cur.bLabel ?? "3"}
      </text>
      <text x={1315} y={465} fontSize={42} fontWeight={800} fill={C.amberDark}>
        {cur.cLabel ?? "12"}
      </text>
      <text x={990} y={660} textAnchor="middle" fontSize={38} fontWeight={800} fill={C.blueDark}>
        piso = {cur.floorLabel ?? "5"}
      </text>
    </svg>
  );
}
