import { C, ease, lerp } from "../anim.js";
import { LEAD } from "../timeline.js";

const svgFill = { position: "absolute", inset: 0 };
const during = (t, beat, share = 0.65) => ease(t, LEAD, LEAD + Math.max(22, (beat?.speak ?? 50) * share));

// ============================================================================
// 1. PowerLadder: Escalera multiplicativa para potencias negativas y logaritmos
//    Props en cur:
//      base: "2" | "10" | "3"
//      steps: [{ expr: "2³", val: "8", arrow?: "× 10⁷" }, ...]
//      arrows: ["× 4", "× 2", ...] (opcional: etiqueta por salto entre step i e i+1)
//      focus: índice destacado (opcional)
//      direction: "down" ("÷ base") | "up" ("× base")
//      badgeTitle / badge: texto de resumen al costado (opcional)
// ============================================================================
export function PowerLadder({ prev, cur, t, beat }) {
  const p = during(t, beat, 0.7);
  const steps = cur.steps ?? [];
  const n = steps.length || 1;
  const rowH = Math.min(108, 560 / n);
  const startY = 260 + (560 - n * rowH) / 2;
  const xBox = cur.badge ? 460 : 620;
  const boxW = 660;
  const defaultOpLabel = cur.direction === "up" ? `× ${cur.base}` : `÷ ${cur.base}`;

  return (
    <svg width={1920} height={1080} style={svgFill}>
      {steps.map((s, i) => {
        const y = startY + i * rowH;
        const lit = cur.focus === undefined || cur.focus === i;
        const isFocus = cur.focus === i;
        const op = prev?.type === "powerladder" ? 1 : ease(t, LEAD + i * 6, LEAD + i * 6 + 16);
        const exprStr = String(s.expr ?? "");
        const valStr = String(s.val ?? "");
        const exprSize = exprStr.length > 14 ? 32 : exprStr.length > 10 ? 38 : 44;
        const valSize = valStr.length > 12 ? 34 : valStr.length > 8 ? 40 : 46;
        const arrowOverride = s.arrow !== undefined ? s.arrow : cur.arrows?.[i];
        const arrowLabel = arrowOverride !== undefined ? arrowOverride : defaultOpLabel;
        const showArrow = i < n - 1 && arrowLabel !== null && arrowLabel !== "";
        const isUp = cur.direction === "up";
        const arrowColor = isUp ? C.green : C.amber;
        const arrowTextColor = isUp ? C.green : C.amberDark;
        const ax = xBox + boxW + 24;
        const yTop = y + rowH * 0.42;
        const yBot = y + rowH * 1.38;
        return (
          <g key={exprStr + i} opacity={op * (lit ? 1 : 0.35)}>
            <rect
              x={xBox}
              y={y}
              width={boxW}
              height={rowH - 14}
              rx={18}
              fill={isFocus ? C.blueSoft : C.surface}
              stroke={isFocus ? C.blue : C.line}
              strokeWidth={isFocus ? 6 : 3}
            />
            <text x={xBox + 38} y={y + rowH * 0.54} fontSize={exprSize} fontWeight={800} fill={isFocus ? C.blueDark : C.ink}>
              {exprStr}
            </text>
            <text x={xBox + 335} y={y + rowH * 0.54} textAnchor="middle" fontSize={38} fontWeight={700} fill={C.muted}>
              =
            </text>
            <text x={xBox + 390} y={y + rowH * 0.54} fontSize={valSize} fontWeight={800} fill={isFocus ? C.blue : C.green}>
              {valStr}
            </text>

            {/* Flecha con punta entre peldaños i e i+1 */}
            {showArrow && (
              <g opacity={p}>
                <path
                  d={
                    isUp
                      ? `M ${ax} ${yBot} Q ${ax + 62} ${(yTop + yBot) / 2} ${ax + 4} ${yTop}`
                      : `M ${ax} ${yTop} Q ${ax + 62} ${(yTop + yBot) / 2} ${ax + 4} ${yBot}`
                  }
                  fill="none"
                  stroke={arrowColor}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                {isUp ? (
                  <path
                    d={`M ${ax + 4} ${yTop} l 18 4 M ${ax + 4} ${yTop} l 6 18`}
                    fill="none"
                    stroke={arrowColor}
                    strokeWidth={5}
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d={`M ${ax + 4} ${yBot} l 18 -4 M ${ax + 4} ${yBot} l 6 -18`}
                    fill="none"
                    stroke={arrowColor}
                    strokeWidth={5}
                    strokeLinecap="round"
                  />
                )}
                <text
                  x={ax + 68}
                  y={(yTop + yBot) / 2 + 12}
                  fontSize={String(arrowLabel).length > 5 ? 30 : 34}
                  fontWeight={800}
                  fill={arrowTextColor}
                >
                  {arrowLabel}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Tarjeta de conclusión / display del contador */}
      {cur.badge && (
        <g opacity={p} transform="translate(1340, 420)">
          <rect x={0} y={0} width={440} height={190} rx={26} fill={C.amberSoft} stroke={C.amber} strokeWidth={5} />
          <text x={220} y={76} textAnchor="middle" fontSize={36} fontWeight={800} fill={C.amberDark}>
            {cur.badgeTitle ?? "Clave"}
          </text>
          <text x={220} y={138} textAnchor="middle" fontSize={String(cur.badge).length > 15 ? 34 : 42} fontWeight={800} fill={C.ink}>
            {cur.badge}
          </text>
        </g>
      )}
    </svg>
  );
}

// ============================================================================
// 2. FunctionMachine: Cinta transportadora con 1 o 2 cajas-máquina
//    CONTRATO EXACTO DE ORDEN:
//      `ops` SIEMPRE va en ORDEN DE EJECUCIÓN:
//        - ops[0] es la PRIMERA operación que recibe `input` (su `.out` es el paso intermedio)
//        - ops[last] es la ÚLTIMA operación (su `.out` es la salida final `Sale`)
//      Cuando `reverse: true`, la cinta corre visualmente de DERECHA → IZQUIERDA:
//        Entra (derecha) → ops[0] (derecha) → ops[0].out (centro) → ops[1] (izquierda) → Sale (izquierda)
// ============================================================================
export function FunctionMachine({ prev, cur, t, beat }) {
  const p = during(t, beat, 0.72);
  const ops = cur.ops ?? [];
  const rev = !!cur.reverse;
  const cy = 540;
  const count = ops.length || 1;
  const spacing = count === 1 ? 0 : count === 2 ? 450 : 340;
  const startX = 960 - ((count - 1) * spacing) / 2;
  const boxCx = (i) => (rev ? startX + (count - 1 - i) * spacing : startX + i * spacing);
  const entryX = rev ? 1600 : 320;
  const exitX = rev ? 320 : 1600;
  const flowColor = rev ? C.amber : C.blue;
  const inputStr = String(cur.input ?? "");
  const outStr = ops.length > 0 && ops[ops.length - 1].out !== undefined ? String(ops[ops.length - 1].out) : null;
  const circleFont = (s) => (s.length > 7 ? 28 : s.length > 5 ? 34 : s.length > 3 ? 42 : 50);

  const arrowPoints =
    count === 1
      ? [(entryX + boxCx(0)) / 2, (boxCx(0) + exitX) / 2]
      : [(entryX + boxCx(0)) / 2, (boxCx(count - 1) + exitX) / 2];

  return (
    <svg width={1920} height={1080} style={svgFill}>
      {/* Cinta transportadora */}
      <rect x={240} y={cy + 95} width={1440} height={26} rx={13} fill={C.soft} stroke={C.line} strokeWidth={3} />
      {/* Línea de flujo y puntas direccionales (izquierda→derecha o derecha→izquierda) */}
      <line
        x1={entryX}
        y1={cy}
        x2={exitX}
        y2={cy}
        stroke={flowColor}
        strokeWidth={8}
        strokeDasharray="16 12"
        opacity={0.45}
      />
      {arrowPoints.map((ax, idx) => (
        <polygon
          key={idx}
          points={rev ? `${ax - 16},${cy} ${ax + 12},${cy - 14} ${ax + 12},${cy + 14}` : `${ax + 16},${cy} ${ax - 12},${cy - 14} ${ax - 12},${cy + 14}`}
          fill={flowColor}
          opacity={0.85}
        />
      ))}

      {/* Ficha de entrada */}
      <g opacity={ease(t, LEAD, LEAD + 16)}>
        <circle cx={entryX} cy={cy} r={80} fill={rev ? C.amberSoft : C.blueSoft} stroke={flowColor} strokeWidth={6} />
        <text x={entryX} y={cy + 15} textAnchor="middle" fontSize={circleFont(inputStr)} fontWeight={800} fill={C.ink}>
          {inputStr}
        </text>
        <text x={entryX} y={cy - 108} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.muted}>
          Entra
        </text>
      </g>

      {/* Cajas máquina (en orden de ejecución) */}
      {ops.map((op, i) => {
        const cx = boxCx(i);
        const stepP = ease(t, LEAD + 10 + i * 16, LEAD + 26 + i * 16);
        const nameStr = String(op.name ?? "");
        const midStr = op.out !== undefined ? String(op.out) : "";
        const midX = i < count - 1 ? (cx + boxCx(i + 1)) / 2 : 960;
        const midW = Math.max(120, midStr.length * 24 + 44);
        return (
          <g key={nameStr + i} opacity={stepP}>
            <rect
              x={cx - 135}
              y={cy - 92}
              width={270}
              height={184}
              rx={28}
              fill={rev ? C.amberSoft : C.surface}
              stroke={flowColor}
              strokeWidth={6}
            />
            {op.tag && (
              <text x={cx} y={cy - 42} textAnchor="middle" fontSize={String(op.tag).length > 14 ? 24 : 28} fontWeight={800} fill={C.muted}>
                {op.tag}
              </text>
            )}
            <text x={cx} y={cy + 20} textAnchor="middle" fontSize={nameStr.length > 7 ? 40 : 52} fontWeight={800} fill={rev ? C.amberDark : C.blueDark}>
              {nameStr}
            </text>
            {/* Valor intermedio entre máquina i y máquina i+1 */}
            {i < count - 1 && op.out !== undefined && (
              <g opacity={ease(t, LEAD + 22, LEAD + 36)}>
                <rect x={midX - midW / 2} y={cy - 44} width={midW} height={88} rx={20} fill={C.greenSoft} stroke={C.green} strokeWidth={4} />
                <text x={midX} y={cy + 14} textAnchor="middle" fontSize={midStr.length > 6 ? 32 : 40} fontWeight={800} fill={C.green}>
                  {midStr}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Ficha de salida */}
      {outStr !== null && (
        <g opacity={p}>
          <circle cx={exitX} cy={cy} r={82} fill={C.greenSoft} stroke={C.green} strokeWidth={6} />
          <text x={exitX} y={cy + 15} textAnchor="middle" fontSize={circleFont(outStr)} fontWeight={800} fill={C.green}>
            {outStr}
          </text>
          <text x={exitX} y={cy - 110} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.green}>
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
                fill={isTarget ? C.greenSoft : isKept ? C.blueSoft : C.surface}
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
            <rect x={midX - 60} y={y - 42} width={170} height={84} rx={20} fill={lit ? C.blueSoft : C.surface} stroke={lit ? C.blue : C.line} strokeWidth={4} />
            <text x={midX + 25} y={y + 13} textAnchor="middle" fontSize={36} fontWeight={800} fill={C.ink}>
              {b.label}
            </text>

            {b.end && (
              <>
                <line x1={midX + 110} y1={y} x2={endX - 80} y2={y} stroke={lit ? C.green : C.line} strokeWidth={lit ? 7 : 4} />
                <text x={(midX + 110 + endX - 80) / 2} y={y - 18} textAnchor="middle" fontSize={34} fontWeight={800} fill={C.green}>
                  {b.p2}
                </text>
                <rect x={endX - 80} y={y - 42} width={280} height={84} rx={20} fill={lit ? C.greenSoft : C.surface} stroke={lit ? C.green : C.line} strokeWidth={5} />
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
