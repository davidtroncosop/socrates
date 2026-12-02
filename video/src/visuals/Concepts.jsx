import { C, ease, lerp } from "../anim.js";
import { LEAD } from "../timeline.js";

const svgFill = { position: "absolute", inset: 0 };
const during = (t, beat, share = 0.65) => ease(t, LEAD, LEAD + Math.max(22, (beat?.speak ?? 50) * share));

// ============================================================================
// 1. PowerLadder: Escalera multiplicativa para potencias negativas y logaritmos
//    Props en cur:
//      base: "2" | "10" | "3"
//      steps: [{ exp: "3", expr: "2³", val: "8" }, ...]
//      focus: índice destacado (opcional)
//      direction: "down" ("÷ base") | "up" ("× base")
//      badge: texto de resumen al costado (opcional)
// ============================================================================
export function PowerLadder({ prev, cur, t, beat }) {
  const p = during(t, beat, 0.7);
  const steps = cur.steps ?? [];
  const n = steps.length || 1;
  const rowH = Math.min(108, 560 / n);
  const startY = 260 + (560 - n * rowH) / 2;
  const xBox = 540;
  const boxW = 620;
  const opLabel = cur.direction === "up" ? `× ${cur.base}` : `÷ ${cur.base}`;

  return (
    <svg width={1920} height={1080} style={svgFill}>
      {steps.map((s, i) => {
        const y = startY + i * rowH;
        const lit = cur.focus === undefined || cur.focus === i;
        const isFocus = cur.focus === i;
        const op = prev?.type === "powerladder" ? 1 : ease(t, LEAD + i * 6, LEAD + i * 6 + 16);
        return (
          <g key={s.expr + i} opacity={op * (lit ? 1 : 0.35)}>
            <rect
              x={xBox}
              y={y}
              width={boxW}
              height={rowH - 14}
              rx={18}
              fill={isFocus ? C.blueSoft : "#ffffff"}
              stroke={isFocus ? C.blue : C.line}
              strokeWidth={isFocus ? 6 : 3}
            />
            <text x={xBox + 44} y={y + rowH * 0.54} fontSize={44} fontWeight={800} fill={isFocus ? C.blueDark : C.ink}>
              {s.expr}
            </text>
            <text x={xBox + 275} y={y + rowH * 0.54} textAnchor="middle" fontSize={40} fontWeight={700} fill={C.muted}>
              =
            </text>
            <text x={xBox + 360} y={y + rowH * 0.54} fontSize={46} fontWeight={800} fill={isFocus ? C.blue : C.green}>
              {s.val}
            </text>

            {/* Flecha entre peldaños */}
            {i < n - 1 && (
              <g opacity={p}>
                <path
                  d={
                    cur.direction === "up"
                      ? `M ${xBox + boxW + 28} ${y + rowH + 22} Q ${xBox + boxW + 84} ${y + rowH - 8} ${xBox + boxW + 28} ${y + 30}`
                      : `M ${xBox + boxW + 28} ${y + 30} Q ${xBox + boxW + 84} ${y + rowH - 8} ${xBox + boxW + 28} ${y + rowH + 22}`
                  }
                  fill="none"
                  stroke={cur.direction === "up" ? C.green : C.amber}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                <text
                  x={xBox + boxW + 96}
                  y={y + rowH * 0.92}
                  fontSize={34}
                  fontWeight={800}
                  fill={cur.direction === "up" ? C.green : C.amberDark}
                >
                  {opLabel}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Tarjeta de conclusión / display del contador */}
      {cur.badge && (
        <g opacity={p} transform="translate(1320, 420)">
          <rect x={0} y={0} width={420} height={190} rx={26} fill={C.amberSoft} stroke={C.amber} strokeWidth={5} />
          <text x={210} y={76} textAnchor="middle" fontSize={36} fontWeight={800} fill={C.amberDark}>
            {cur.badgeTitle ?? "Clave"}
          </text>
          <text x={210} y={138} textAnchor="middle" fontSize={44} fontWeight={800} fill={C.ink}>
            {cur.badge}
          </text>
        </g>
      )}
    </svg>
  );
}

// ============================================================================
// 2. FunctionMachine: Cinta transportadora con 1 o 2 cajas-máquina
//    Props en cur:
//      input: "4"
//      ops: [{ name: "× 2", out: "8" }, { name: "+ 3", out: "11" }]
//      reverse: boolean (recorre derecha → izquierda para función inversa)
//      label: texto bajo la cinta
// ============================================================================
export function FunctionMachine({ prev, cur, t, beat }) {
  const p = during(t, beat, 0.72);
  const ops = cur.ops ?? [];
  const rev = !!cur.reverse;
  const cy = 540;
  const count = ops.length || 1;
  const spacing = count === 1 ? 0 : 420;
  const startX = 960 - ((count - 1) * spacing) / 2;

  return (
    <svg width={1920} height={1080} style={svgFill}>
      {/* Cinta transportadora */}
      <rect x={280} y={cy + 95} width={1360} height={26} rx={13} fill={C.soft} stroke={C.line} strokeWidth={3} />
      {/* Flechas de dirección sobre la cinta */}
      <line
        x1={rev ? 1560 : 360}
        y1={cy}
        x2={rev ? 360 : 1560}
        y2={cy}
        stroke={rev ? C.amber : C.blue}
        strokeWidth={8}
        strokeDasharray="16 12"
        opacity={0.45}
      />

      {/* Ficha de entrada */}
      <g opacity={ease(t, LEAD, LEAD + 16)}>
        <circle cx={rev ? 1560 : 360} cy={cy} r={74} fill={rev ? C.amberSoft : C.blueSoft} stroke={rev ? C.amber : C.blue} strokeWidth={6} />
        <text x={rev ? 1560 : 360} y={cy + 16} textAnchor="middle" fontSize={48} fontWeight={800} fill={C.ink}>
          {cur.input}
        </text>
        <text x={rev ? 1560 : 360} y={cy - 104} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.muted}>
          Entra
        </text>
      </g>

      {/* Cajas máquina */}
      {ops.map((op, i) => {
        const cx = rev ? startX + (count - 1 - i) * spacing : startX + i * spacing;
        const stepP = ease(t, LEAD + 10 + i * 16, LEAD + 26 + i * 16);
        return (
          <g key={op.name + i} opacity={stepP}>
            <rect
              x={cx - 135}
              y={cy - 92}
              width={270}
              height={184}
              rx={28}
              fill={rev ? "#fffbeb" : "#ffffff"}
              stroke={rev ? C.amber : C.blue}
              strokeWidth={6}
            />
            {op.tag && (
              <text x={cx} y={cy - 42} textAnchor="middle" fontSize={30} fontWeight={800} fill={C.muted}>
                {op.tag}
              </text>
            )}
            <text x={cx} y={cy + 20} textAnchor="middle" fontSize={54} fontWeight={800} fill={rev ? C.amberDark : C.blueDark}>
              {op.name}
            </text>
            {/* Valor intermedio si hay 2 máquinas */}
            {i < count - 1 && op.out !== undefined && (
              <g opacity={ease(t, LEAD + 22, LEAD + 36)}>
                <rect x={960 - 60} y={cy - 44} width={120} height={88} rx={20} fill={C.greenSoft} stroke={C.green} strokeWidth={4} />
                <text x={960} y={cy + 15} textAnchor="middle" fontSize={42} fontWeight={800} fill={C.green}>
                  {op.out}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Ficha de salida */}
      {ops.length > 0 && ops[ops.length - 1].out !== undefined && (
        <g opacity={p}>
          <circle cx={rev ? 360 : 1560} cy={cy} r={78} fill={C.greenSoft} stroke={C.green} strokeWidth={6} />
          <text x={rev ? 360 : 1560} y={cy + 16} textAnchor="middle" fontSize={50} fontWeight={800} fill={C.green}>
            {ops[ops.length - 1].out}
          </text>
          <text x={rev ? 360 : 1560} y={cy - 108} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.green}>
            Sale
          </text>
        </g>
      )}

      {cur.label && (
        <text x={960} y={760} textAnchor="middle" fontSize={44} fontWeight={800} fill={C.ink} opacity={p}>
          {cur.label}
        </text>
      )}
    </svg>
  );
}

// ============================================================================
// 3. ProbSpace: Filtro visual de espacio muestral y árbol de probabilidades
//    - kind: "filter" -> Muestra todos los casos, apaga los descartados por "sabiendo que…"
//    - kind: "tree"   -> Árbol de ramas (O suma ramas / Y multiplica a lo largo de la rama)
// ============================================================================
export function ProbSpace({ prev, cur, t, beat }) {
  const p = during(t, beat, 0.7);
  const kind = cur.kind ?? "filter";

  if (kind === "filter") {
    const items = cur.items ?? ["1", "2", "3", "4", "5", "6"];
    const keep = new Set(cur.keep ?? items.map((_, i) => i));
    const target = new Set(cur.target ?? []);
    const n = items.length;
    const size = Math.min(150, 1200 / n - 24);
    const totalW = n * size + (n - 1) * 28;
    const startX = 960 - totalW / 2;
    const y = 450;

    return (
      <svg width={1920} height={1080} style={svgFill}>
        {cur.heading && (
          <text x={960} y={360} textAnchor="middle" fontSize={44} fontWeight={800} fill={C.ink}>
            {cur.heading}
          </text>
        )}
        {items.map((txt, i) => {
          const x = startX + i * (size + 28);
          const isKept = keep.has(i);
          const isTarget = target.has(i);
          const op = isKept ? 1 : lerp(1, 0.16, p);
          return (
            <g key={txt + i} opacity={op}>
              <rect
                x={x}
                y={y}
                width={size}
                height={size}
                rx={24}
                fill={isTarget ? C.greenSoft : isKept ? C.blueSoft : "#f1f5f9"}
                stroke={isTarget ? C.green : isKept ? C.blue : C.line}
                strokeWidth={isTarget ? 7 : 4}
              />
              <text x={x + size / 2} y={y + size / 2 + 18} textAnchor="middle" fontSize={58} fontWeight={800} fill={isTarget ? C.green : C.ink}>
                {txt}
              </text>
            </g>
          );
        })}
        {cur.result && (
          <g opacity={p}>
            <rect x={610} y={660} width={700} height={104} rx={24} fill={C.greenSoft} stroke={C.green} strokeWidth={5} />
            <text x={960} y={726} textAnchor="middle" fontSize={46} fontWeight={800} fill={C.green}>
              {cur.result}
            </text>
          </g>
        )}
      </svg>
    );
  }

  // kind === "tree"
  const branches = cur.branches ?? [];
  const rootX = 420;
  const rootY = 540;
  const midX = 880;
  const endX = 1380;
  const n = branches.length || 1;

  return (
    <svg width={1920} height={1080} style={svgFill}>
      <circle cx={rootX} cy={rootY} r={44} fill={C.blueSoft} stroke={C.blue} strokeWidth={6} />
      <text x={rootX} y={rootY + 14} textAnchor="middle" fontSize={36} fontWeight={800} fill={C.blueDark}>
        {cur.root ?? "Inicio"}
      </text>

      {branches.map((b, i) => {
        const y = 350 + (n === 1 ? 190 : (i / (n - 1)) * 380);
        const lit = b.highlight !== false;
        const op = ease(t, LEAD + i * 8, LEAD + i * 8 + 18) * (lit ? 1 : 0.28);
        return (
          <g key={b.label + i} opacity={op}>
            <line x1={rootX + 44} y1={rootY} x2={midX - 60} y2={y} stroke={lit ? C.blue : C.line} strokeWidth={lit ? 7 : 4} />
            <text x={(rootX + midX) / 2 - 10} y={(rootY + y) / 2 - 16} textAnchor="middle" fontSize={34} fontWeight={800} fill={C.blue}>
              {b.p1}
            </text>
            <rect x={midX - 60} y={y - 42} width={170} height={84} rx={20} fill={lit ? C.blueSoft : "#ffffff"} stroke={lit ? C.blue : C.line} strokeWidth={4} />
            <text x={midX + 25} y={y + 13} textAnchor="middle" fontSize={36} fontWeight={800} fill={C.ink}>
              {b.label}
            </text>

            {b.end && (
              <>
                <line x1={midX + 110} y1={y} x2={endX - 80} y2={y} stroke={lit ? C.green : C.line} strokeWidth={lit ? 7 : 4} />
                <text x={(midX + 110 + endX - 80) / 2} y={y - 18} textAnchor="middle" fontSize={34} fontWeight={800} fill={C.green}>
                  {b.p2}
                </text>
                <rect x={endX - 80} y={y - 42} width={280} height={84} rx={20} fill={lit ? C.greenSoft : "#ffffff"} stroke={lit ? C.green : C.line} strokeWidth={5} />
                <text x={endX + 60} y={y + 13} textAnchor="middle" fontSize={36} fontWeight={800} fill={lit ? C.green : C.muted}>
                  {b.end}
                </text>
              </>
            )}
          </g>
        );
      })}

      {cur.footer && (
        <text x={960} y={810} textAnchor="middle" fontSize={44} fontWeight={800} fill={C.ink} opacity={p}>
          {cur.footer}
        </text>
      )}
    </svg>
  );
}
