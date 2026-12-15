import { AbsoluteFill, Easing, interpolate, spring, useVideoConfig } from "remotion";
import { C, clamp01 } from "../anim.js";

// División larga paso a paso en formato escolar chileno:
//   7 3 8 : 3 = 2 4 6
//  -6
//   1 3  (flecha ↓ bajando el 3)
//  -1 2
//     1 8 (flecha ↓ bajando el 8)
//    -1 8
//       0 //
// Acompañada a la derecha por la tabla de multiplicar del divisor iluminando el múltiplo activo.

const COL_X0 = 195;
const COL_STEP = 96;
const colX = (c) => COL_X0 + c * COL_STEP;

function drawAlignedNumber(str, endCol, y, fill, opacity = 1, fontSize = 62, prefix = "") {
  const digits = String(str).split("");
  const startCol = endCol - (digits.length - 1);
  return (
    <g opacity={opacity}>
      {prefix && (
        <text
          x={colX(startCol) - 56}
          y={y}
          textAnchor="middle"
          fontSize={fontSize * 0.85}
          fontWeight={800}
          fill={fill}
        >
          {prefix}
        </text>
      )}
      {digits.map((ch, idx) => (
        <text
          key={idx}
          x={colX(startCol + idx)}
          y={y}
          textAnchor="middle"
          fontSize={fontSize}
          fontWeight={800}
          fill={fill}
        >
          {ch}
        </text>
      ))}
    </g>
  );
}

function PartsDiagram({ cur, t, fps }) {
  const pop = (d) => spring({ frame: t - d, fps, config: { damping: 16, stiffness: 135 } });
  const p0 = pop(2);
  const p1 = pop(14);
  const p2 = pop(26);
  const p3 = pop(38);
  const p4 = pop(50);

  const dividend = String(cur.dividend ?? "738");
  const divisor = String(cur.divisor ?? "3");
  const quotient = String(cur.quotient ?? "246");
  const remainder = String(cur.remainder ?? "0");

  return (
    <svg width={1640} height={600} viewBox="0 0 1640 600" style={{ maxHeight: "100%", maxWidth: "96%" }}>
      <rect
        x={100}
        y={32}
        width={1440}
        height={536}
        rx={42}
        fill="rgba(9, 16, 36, 0.74)"
        stroke="rgba(148, 197, 255, 0.28)"
        strokeWidth={2.5}
      />

      {/* Ecuación protagonista en formato chileno */}
      <g opacity={p0} transform={`translate(0 ${(1 - p0) * 18})`}>
        <text x={500} y={322} textAnchor="middle" fontSize={114} fontWeight={800} fill="#93c5fd">
          {dividend}
        </text>
        <text x={685} y={316} textAnchor="middle" fontSize={100} fontWeight={800} fill="rgba(255,255,255,0.72)">
          :
        </text>
        <text x={800} y={322} textAnchor="middle" fontSize={114} fontWeight={800} fill="#fbbf24">
          {divisor}
        </text>
        <text x={935} y={316} textAnchor="middle" fontSize={100} fontWeight={800} fill="rgba(255,255,255,0.72)">
          =
        </text>
        <text x={1135} y={322} textAnchor="middle" fontSize={114} fontWeight={800} fill="#34d399">
          {quotient}
        </text>
        {/* Línea sutil y resto debajo del dividendo */}
        <line x1={430} y1={356} x2={570} y2={356} stroke="rgba(255,255,255,0.28)" strokeWidth={4} strokeDasharray="8 8" />
        <text x={535} y={442} textAnchor="middle" fontSize={84} fontWeight={800} fill="#fb7185">
          {remainder}
        </text>
        <text x={592} y={440} textAnchor="start" fontSize={54} fontWeight={800} fill="rgba(251,113,133,0.7)">
          //
        </text>
      </g>

      {/* Etiqueta 1: Dividendo */}
      <g opacity={p1} transform={`translate(0 ${(1 - p1) * -14})`}>
        <rect x={210} y={76} width={360} height={96} rx={24} fill="rgba(30, 58, 138, 0.55)" stroke="#60a5fa" strokeWidth={2.5} />
        <text x={390} y={118} textAnchor="middle" fontSize={32} fontWeight={800} fill="#93c5fd">DIVIDENDO</text>
        <text x={390} y={154} textAnchor="middle" fontSize={24} fontWeight={600} fill="#e2e8f0">El total que repartes</text>
        <line x1={440} y1={172} x2={480} y2={224} stroke="#60a5fa" strokeWidth={4} strokeLinecap="round" />
        <circle cx={480} cy={224} r={6} fill="#60a5fa" />
      </g>

      {/* Etiqueta 2: Divisor */}
      <g opacity={p2} transform={`translate(0 ${(1 - p2) * -14})`}>
        <rect x={635} y={76} width={330} height={96} rx={24} fill="rgba(120, 53, 15, 0.55)" stroke="#fbbf24" strokeWidth={2.5} />
        <text x={800} y={118} textAnchor="middle" fontSize={32} fontWeight={800} fill="#fde68a">DIVISOR</text>
        <text x={800} y={154} textAnchor="middle" fontSize={24} fontWeight={600} fill="#e2e8f0">En cuántas partes</text>
        <line x1={800} y1={172} x2={800} y2={224} stroke="#fbbf24" strokeWidth={4} strokeLinecap="round" />
        <circle cx={800} cy={224} r={6} fill="#fbbf24" />
      </g>

      {/* Etiqueta 3: Cociente */}
      <g opacity={p3} transform={`translate(0 ${(1 - p3) * -14})`}>
        <rect x={1025} y={76} width={400} height={96} rx={24} fill="rgba(6, 78, 59, 0.58)" stroke="#34d399" strokeWidth={2.5} />
        <text x={1225} y={118} textAnchor="middle" fontSize={32} fontWeight={800} fill="#6ee7b7">COCIENTE</text>
        <text x={1225} y={154} textAnchor="middle" fontSize={24} fontWeight={600} fill="#e2e8f0">Lo que toca a cada uno</text>
        <line x1={1180} y1={172} x2={1145} y2={224} stroke="#34d399" strokeWidth={4} strokeLinecap="round" />
        <circle cx={1145} cy={224} r={6} fill="#34d399" />
      </g>

      {/* Etiqueta 4: Resto */}
      <g opacity={p4} transform={`translate(0 ${(1 - p4) * 14})`}>
        <rect x={715} y={422} width={450} height={96} rx={24} fill="rgba(136, 19, 55, 0.55)" stroke="#fb7185" strokeWidth={2.5} />
        <text x={940} y={464} textAnchor="middle" fontSize={32} fontWeight={800} fill="#fda4af">RESTO (o residuo)</text>
        <text x={940} y={500} textAnchor="middle" fontSize={24} fontWeight={600} fill="#e2e8f0">Lo que sobra (siempre &lt; divisor)</text>
        <line x1={715} y1={462} x2={640} y2={436} stroke="#fb7185" strokeWidth={4} strokeLinecap="round" />
        <circle cx={640} cy={436} r={6} fill="#fb7185" />
      </g>
    </svg>
  );
}

export function LongDivision({ cur, t, area }) {
  const { fps } = useVideoConfig();

  if (cur.mode === "parts") {
    return (
      <AbsoluteFill style={{ top: area.top - 24, bottom: area.bottom - 10, height: "auto", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <PartsDiagram cur={cur} t={t} fps={fps} />
      </AbsoluteFill>
    );
  }

  const dividend = String(cur.dividend ?? "738");
  const digits = dividend.split("");
  const divisor = Number(cur.divisor ?? 3);
  const steps = cur.steps ?? [];
  const activeStep = cur.activeStep ?? steps.length - 1;
  const showTable = cur.showTable !== false;

  // Fases suaves para el paso activo (bajar cifra -> tabla/cociente -> resta/resto)
  const dropP = interpolate(t, [4, 24], [0, 1], { ...clamp01, easing: Easing.out(Easing.cubic) });
  const quotP = spring({ frame: t - 20, fps, config: { damping: 16, stiffness: 140 } });
  const subP = spring({ frame: t - 36, fps, config: { damping: 16, stiffness: 140 } });
  const remP = spring({ frame: t - 52, fps, config: { damping: 16, stiffness: 140 } });

  const sepX = COL_X0 + digits.length * COL_STEP + 6;
  const divX = sepX + 78;
  const eqX = divX + 82;
  const qX0 = eqX + 78;

  const activeMult = steps[activeStep]?.mult ?? null;
  const stepGap = 148;
  const headerY = 122;
  const firstSubY = 198;

  return (
    <AbsoluteFill style={{ top: area.top - 24, bottom: area.bottom - 10, height: "auto", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={1660} height={630} viewBox="0 0 1660 630" style={{ maxHeight: "100%", maxWidth: "96%" }}>
        {/* Panel izquierdo: cuaderno chileno paso a paso */}
        <rect
          x={24}
          y={16}
          width={showTable ? 1100 : 1612}
          height={598}
          rx={38}
          fill="rgba(9, 16, 36, 0.76)"
          stroke="rgba(148, 197, 255, 0.30)"
          strokeWidth={2.5}
        />

        {/* Líneas guía suaves tipo hoja de cuaderno */}
        {[154, 232, 310, 388, 466, 544].map((gy) => (
          <line key={gy} x1={56} y1={gy} x2={showTable ? 1090 : 1600} y2={gy} stroke="rgba(148,197,255,0.08)" strokeWidth={1.5} />
        ))}

        {/* Dividendo cifra por cifra con marca superior (comilla escolar chilena) */}
        {digits.map((ch, c) => {
          const isCurrentCol = steps[activeStep]?.col === c;
          const used = steps.some((st, idx) => idx <= activeStep && st.col === c);
          return (
            <g key={c}>
              {used && (
                <path
                  d={`M ${colX(c) - 24} 58 Q ${colX(c)} 42 ${colX(c) + 24} 58`}
                  fill="none"
                  stroke={isCurrentCol ? "#fbbf24" : "rgba(96,165,250,0.55)"}
                  strokeWidth={isCurrentCol ? 6 : 4}
                  strokeLinecap="round"
                />
              )}
              <text
                x={colX(c)}
                y={headerY}
                textAnchor="middle"
                fontSize={76}
                fontWeight={800}
                fill={isCurrentCol ? "#fde68a" : "#ffffff"}
              >
                {ch}
              </text>
            </g>
          );
        })}

        {/* : divisor = */}
        <text x={sepX} y={headerY - 4} textAnchor="middle" fontSize={68} fontWeight={800} fill="rgba(255,255,255,0.72)">:</text>
        <text x={divX} y={headerY} textAnchor="middle" fontSize={76} fontWeight={800} fill="#fbbf24">{divisor}</text>
        <text x={eqX} y={headerY - 4} textAnchor="middle" fontSize={68} fontWeight={800} fill="rgba(255,255,255,0.72)">=</text>

        {/* Dígitos del cociente apareciendo a la derecha */}
        {steps.map((st, idx) => {
          if (idx > activeStep) return null;
          const isCur = idx === activeStep;
          const op = isCur ? quotP : 1;
          const qColor = st.zeroTrap ? "#fb7185" : isCur ? "#fde68a" : "#34d399";
          return (
            <g key={`q-${idx}`} opacity={op} transform={`translate(0 ${(1 - op) * -18})`}>
              {st.zeroTrap && (
                <rect
                  x={qX0 + idx * 72 - 34}
                  y={headerY - 64}
                  width={68}
                  height={82}
                  rx={16}
                  fill="rgba(244, 63, 94, 0.25)"
                  stroke="#fb7185"
                  strokeWidth={3}
                />
              )}
              <text x={qX0 + idx * 72} y={headerY} textAnchor="middle" fontSize={76} fontWeight={800} fill={qColor}>
                {st.qDigit}
              </text>
            </g>
          );
        })}

        {/* Escalera de restas y flechas bajando las cifras */}
        {steps.map((st, idx) => {
          if (idx > activeStep) return null;
          const isCur = idx === activeStep;
          const subY = firstSubY + idx * stepGap;
          const barY = subY + 18;
          const remY = subY + 80;
          const prevRemY = firstSubY + (idx - 1) * stepGap + 80;

          const curDrop = isCur ? dropP : 1;
          const curSub = isCur ? subP : 1;
          const curRem = isCur ? remP : 1;
          const isLastDone = cur.done && idx === steps.length - 1;

          // Longitud de la línea de resta alineada al ancho de take/sub
          const widthCols = Math.max(String(st.take).length, String(st.sub).length);
          const barLeft = colX(st.col - (widthCols - 1)) - 42;
          const barRight = colX(st.col) + 40;

          return (
            <g key={`st-${idx}`}>
              {/* Flecha animada bajando la cifra desde el dividendo */}
              {idx > 0 && st.broughtDown !== undefined && (
                <g opacity={curDrop}>
                  <line
                    x1={colX(st.col)}
                    y1={headerY + 18}
                    x2={colX(st.col)}
                    y2={headerY + 18 + (prevRemY - 56 - (headerY + 18)) * curDrop}
                    stroke="#fbbf24"
                    strokeWidth={4}
                    strokeDasharray="9 7"
                    strokeLinecap="round"
                  />
                  <polygon
                    points={`${colX(st.col)},${headerY + 18 + (prevRemY - 56 - (headerY + 18)) * curDrop + 10} ${colX(st.col) - 9},${headerY + 18 + (prevRemY - 56 - (headerY + 18)) * curDrop - 6} ${colX(st.col) + 9},${headerY + 18 + (prevRemY - 56 - (headerY + 18)) * curDrop - 6}`}
                    fill="#fbbf24"
                  />
                  <text
                    x={colX(st.col)}
                    y={prevRemY}
                    textAnchor="middle"
                    fontSize={62}
                    fontWeight={800}
                    fill={isCur ? "#fde68a" : "#93c5fd"}
                    opacity={curDrop}
                  >
                    {st.broughtDown}
                  </text>
                </g>
              )}

              {/* Resta parcial */}
              {drawAlignedNumber(st.sub, st.col, subY, isCur ? "#fda4af" : "rgba(253,164,175,0.78)", curSub, 58, "−")}

              {/* Barra horizontal de resta */}
              <line
                x1={barLeft}
                y1={barY}
                x2={barLeft + (barRight - barLeft) * curSub}
                y2={barY}
                stroke="rgba(226,232,240,0.65)"
                strokeWidth={4}
                strokeLinecap="round"
              />

              {/* Resto parcial (o final con //) */}
              {drawAlignedNumber(
                st.rem,
                st.col,
                remY,
                isLastDone ? "#34d399" : isCur ? "#ffffff" : "#93c5fd",
                curRem,
                62,
              )}

              {isLastDone && (
                <text x={colX(st.col) + 50} y={remY - 2} fontSize={44} fontWeight={800} fill="#34d399" opacity={curRem}>
                  //
                </text>
              )}

              {/* Nota lateral de cada paso dentro del cuaderno */}
              {st.sideNote && (
                <g opacity={curSub}>
                  <rect
                    x={sepX + 8}
                    y={subY - 38}
                    width={540}
                    height={56}
                    rx={16}
                    fill={st.zeroTrap ? "rgba(136, 19, 55, 0.55)" : isCur ? "rgba(30, 58, 138, 0.58)" : "rgba(15, 23, 42, 0.45)"}
                    stroke={st.zeroTrap ? "#fb7185" : isCur ? "#60a5fa" : "rgba(148,163,184,0.22)"}
                    strokeWidth={2}
                  />
                  <text
                    x={sepX + 28}
                    y={subY - 1}
                    fontSize={27}
                    fontWeight={700}
                    fill={st.zeroTrap ? "#fecdd3" : isCur ? "#ffffff" : "rgba(226,232,240,0.75)"}
                  >
                    {st.sideNote}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Sello de comprobación al final */}
        {cur.check && (
          <g opacity={remP}>
            <rect x={sepX + 8} y={530} width={540} height={60} rx={18} fill="rgba(6, 78, 59, 0.65)" stroke="#34d399" strokeWidth={2.5} />
            <text x={sepX + 278} y={570} textAnchor="middle" fontSize={30} fontWeight={800} fill="#6ee7b7">
              {cur.check}
            </text>
          </g>
        )}

        {/* Panel derecho: Tabla de multiplicar del divisor */}
        {showTable && (
          <g>
            <rect
              x={1152}
              y={16}
              width={484}
              height={598}
              rx={38}
              fill="rgba(9, 16, 36, 0.78)"
              stroke="rgba(251, 191, 36, 0.35)"
              strokeWidth={2.5}
            />
            <text x={1394} y={76} textAnchor="middle" fontSize={36} fontWeight={800} fill="#fde68a">
              Tabla del {divisor}
            </text>
            <line x1={1200} y1={96} x2={1588} y2={96} stroke="rgba(251,191,36,0.25)" strokeWidth={2} />
            {Array.from({ length: 9 }, (_, i) => {
              const k = i + 1;
              const y = 148 + i * 53;
              const isHit = activeMult === k;
              return (
                <g key={k}>
                  {isHit && (
                    <rect
                      x={1184}
                      y={y - 36}
                      width={420}
                      height={48}
                      rx={14}
                      fill="rgba(245, 158, 11, 0.28)"
                      stroke="#fbbf24"
                      strokeWidth={2.5}
                    />
                  )}
                  <text
                    x={1394}
                    y={y}
                    textAnchor="middle"
                    fontSize={isHit ? 36 : 31}
                    fontWeight={isHit ? 800 : 600}
                    fill={isHit ? "#ffffff" : "rgba(203, 213, 225, 0.72)"}
                  >
                    {divisor} × {k} = {divisor * k}
                  </text>
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
}
