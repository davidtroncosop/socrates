// Pizarra 3D: recta numérica o plano cartesiano sobre un tablero, con
// elementos que salen del tablero (baldosas, barras, figuras extruidas) o
// que se doblan en el espacio (reflejos). Sirve para la mayoría de las
// lecciones de geometría, álgebra y datos.
//
// cur: { type: "board3d", x: [min,max], y: [min,max], axes: "xy"|"x"|false,
//   grid: true, ticks: { x: [...], y: [...] }, items: [ { id, kind, ... } ] }
// Un elemento con el mismo `id` en el paso anterior se mueve hacia su nueva
// forma; los nuevos aparecen mientras la voz los nombra; los que ya no están
// se desvanecen.
import { useMemo } from "react";
import * as THREE from "three";
import { interpolate } from "remotion";
import { C, clamp01, ease, lerp, progress, stagger } from "../anim.js";
import { Stage3D, Line3D, fit, drift, gridTexture } from "./Three.jsx";

const PALETTE = {
  blue: "#3b82f6",
  red: "#ef4444",
  green: "#22c55e",
  amber: "#f59e0b",
  purple: "#8b5cf6",
  pink: "#ec4899",
  teal: "#14b8a6",
  ink: "#1e293b",
  gray: "#94a3b8",
  sky: "#93c5fd",
  lime: "#a3e635",
};
const col = (c, d = "blue") => PALETTE[c] ?? c ?? PALETTE[d];
const LABEL = { blue: C.blueDark, red: C.red, green: C.green, amber: C.amberDark, purple: "#6d28d9", pink: "#be185d", teal: "#0f766e" };
const labelColor = (c) => LABEL[c] ?? C.ink;
const nice = (v) => String(Math.round(v * 100) / 100).replace("-", "−").replace(".", ",");

// Mezcla numérica profunda (números, listas y objetos con la misma forma).
function mixDeep(a, b, p) {
  if (typeof a === "number" && typeof b === "number") return lerp(a, b, p);
  if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) return b.map((v, i) => mixDeep(a[i], v, p));
  if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(b)) {
    const out = {};
    for (const k of Object.keys(b)) out[k] = k in a ? mixDeep(a[k], b[k], p) : b[k];
    return out;
  }
  return b;
}

// Tubo suave por varios puntos (curvas, arcos, recorridos).
function Tube({ points, color, width = 0.05, reveal = 1, opacity = 1 }) {
  const n = Math.max(2, Math.round(points.length * reveal));
  const pts = points.slice(0, n).map((p) => new THREE.Vector3(...p));
  const geo = useMemo(() => {
    if (pts.length < 2) return null;
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, Math.max(8, pts.length * 2), width, 10, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(pts.map((p) => p.toArray().map((v) => Math.round(v * 1000)))), width]);
  if (!geo) return null;
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={color} transparent={opacity < 1} opacity={opacity} />
    </mesh>
  );
}

// Figura plana extruida (sale del tablero `h` unidades).
function Prism2D({ pts, color, h = 0.12, z = 0, opacity = 1, outline = true }) {
  const geo = useMemo(() => {
    const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    return new THREE.ExtrudeGeometry(shape, { depth: Math.max(0.005, h), bevelEnabled: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(pts.map((p) => p.map((v) => Math.round(v * 1000)))), h]);
  return (
    <group position={[0, 0, z]}>
      <mesh geometry={geo}>
        <meshStandardMaterial color={color} transparent opacity={0.88 * opacity} roughness={0.7} />
      </mesh>
      {outline &&
        pts.map((p, i) => {
          const q = pts[(i + 1) % pts.length];
          return <Line3D key={i} from={[p[0], p[1], h + 0.005]} to={[q[0], q[1], h + 0.005]} color={C.beam} width={0.018} />;
        })}
    </group>
  );
}

function Arrow({ from, to, color, width = 0.045, head = 0.22 }) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const dir = b.clone().sub(a);
  const len = dir.length();
  if (len < 1e-3) return null;
  dir.normalize();
  const tip = b.clone();
  const base = b.clone().sub(dir.clone().multiplyScalar(Math.min(head, len * 0.5)));
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  return (
    <group>
      <Line3D from={from} to={base.toArray()} color={color} width={width} />
      <mesh position={base.clone().add(tip).multiplyScalar(0.5)} quaternion={quat}>
        <coneGeometry args={[width * 2.8, Math.min(head, len * 0.5), 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

const arcPoints = (cx, cy, r, from, to, z, n = 48) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = THREE.MathUtils.degToRad(lerp(from, to, i / n));
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
  });
const sectorPoints = (cx, cy, r, from, to, n = 48) => [[cx, cy], ...arcPoints(cx, cy, r, from, to, 0, n).map(([x, y]) => [x, y])];

export function Board3D({ prev, cur, t, beat, area }) {
  const same = prev?.type === "board3d";
  const p = same ? progress(t) : 1;
  const speak = beat?.speak ?? 90;
  const range = same ? mixDeep({ x: prev.x ?? [-1, 6], y: prev.y ?? [-1, 6] }, { x: cur.x ?? [-1, 6], y: cur.y ?? [-1, 6] }, p) : { x: cur.x ?? [-1, 6], y: cur.y ?? [-1, 6] };
  const [x0, x1] = range.x;
  const [y0, y1] = range.y;
  const lineOnly = cur.axes === "x";
  // Misma escala en x e y (las figuras no se deforman); la recta numérica usa
  // solo el ancho.
  const MAXW = 11;
  const MAXH = lineOnly ? 3 : 6.4;
  // La recta usa todo el ancho, aunque el tramo sea corto (zoom).
  const s = lineOnly ? MAXW / (x1 - x0) : Math.min(MAXW / (x1 - x0), MAXH / (y1 - y0));
  const BW = (x1 - x0) * s;
  const BH = lineOnly ? 2.4 : (y1 - y0) * s;
  const X = (x) => (x - x0) * s - BW / 2;
  // En la recta numérica, la altura sobre la línea no depende del ancho: así
  // las marcas, flechas y rótulos quedan cerca de la recta.
  const Y = (y) => (lineOnly ? (y ?? 0) * 0.9 - 0.3 : (y - y0) * s - BH / 2);
  const P = ([x, y], z = 0.06) => [X(x), Y(y), z];

  const prevItems = same ? prev.items ?? [] : [];
  const curItems = cur.items ?? [];
  const fresh = curItems.filter((it) => !prevItems.some((o) => o.id === it.id));
  const appearOf = (it) => {
    const k = fresh.indexOf(it);
    return k < 0 ? 1 : stagger(t, k, fresh.length, speak);
  };
  const gone = 1 - interpolate(t, [0, 10], [0, 1], clamp01);

  const meshes = [];
  const labels = [];
  const label = (at, text, color, o, size = 34, plain = false) => text != null && text !== "" && labels.push({ at, text, color, o, size, plain });

  // Tablero.
  const showGrid = cur.grid !== false;
  meshes.push(
    <mesh key="board" position={[0, lineOnly ? -0.3 : 0, -0.07]}>
      <planeGeometry args={[BW + 0.5, BH + 0.5]} />
      <meshStandardMaterial
        map={showGrid ? gridTexture("#ffffff", Math.max(1, Math.round(x1 - x0)), lineOnly ? 1 : Math.max(1, Math.round(y1 - y0)), "rgba(100,116,139,0.28)") : null}
        color={showGrid ? "#ffffff" : "#f8fafc"}
        roughness={1}
      />
    </mesh>,
  );
  if (cur.axes !== false) {
    meshes.push(<Arrow key="ax" from={[X(x0) - 0.15, Y(lineOnly ? 0 : Math.min(Math.max(0, y0), y1)), 0.01]} to={[X(x1) + 0.35, Y(lineOnly ? 0 : Math.min(Math.max(0, y0), y1)), 0.01]} color={C.beam} width={0.022} head={0.2} />);
    if (!lineOnly && x0 <= 0 && x1 >= 0)
      meshes.push(<Arrow key="ay" from={[X(0), Y(y0) - 0.15, 0.01]} to={[X(0), Y(y1) + 0.35, 0.01]} color={C.beam} width={0.022} head={0.2} />);
  }
  // Marcas del eje x: un número, o { at, text } para escribir otra cosa (1/6, «posible»…).
  for (const tick of cur.ticks?.x ?? []) {
    const v = typeof tick === "object" ? tick.at : tick;
    const text = typeof tick === "object" ? tick.text : nice(v);
    meshes.push(<Line3D key={`tx${v}`} from={[X(v), Y(0) - 0.09, 0.01]} to={[X(v), Y(0) + 0.09, 0.01]} color={C.beam} width={0.015} />);
    label([X(v), Y(0) - 0.38, 0.02], text, C.muted, 1, typeof tick === "object" ? 30 : 28, true);
  }
  for (const [i, v] of (cur.tickLabels ?? []).entries()) label([X(v.at), Y(0) - 0.38, 0.02], v.text, C.muted, 1, 28, true);
  for (const v of cur.ticks?.y ?? []) label([X(0) - 0.32, Y(v), 0.02], nice(v), C.muted, 1, 28, true);

  const render = (it, o, key) => {
    const c = col(it.color);
    const lc = labelColor(it.color);
    switch (it.kind) {
      case "point": {
        const at = P(it.at, 0.14);
        meshes.push(
          <mesh key={key} position={at} scale={0.5 + 0.5 * o}>
            <sphereGeometry args={[it.size ?? 0.14, 24, 24]} />
            <meshStandardMaterial color={col(it.color, "red")} transparent opacity={o} />
          </mesh>,
        );
        label([at[0] + (it.dx ?? 0.1), at[1] + (it.dy ?? 0.42), 0.2], it.label, labelColor(it.color ?? "red"), o, it.labelSize ?? 32);
        break;
      }
      case "seg":
      case "vec": {
        const a = P(it.from, 0.08);
        const b = P(it.to, 0.08);
        const reveal = o;
        const end = [lerp(a[0], b[0], reveal), lerp(a[1], b[1], reveal), 0.08];
        if (it.kind === "vec" || it.arrow) meshes.push(<Arrow key={key} from={a} to={end} color={c} width={it.width ?? 0.045} />);
        else meshes.push(<Line3D key={key} from={a} to={end} color={c} width={it.width ?? 0.04} dashed={it.dashed} />);
        if (it.label) label([(a[0] + b[0]) / 2 + (it.dx ?? 0), (a[1] + b[1]) / 2 + (it.dy ?? 0.35), 0.2], it.label, lc, o);
        break;
      }
      case "line": {
        // y = m x + n, o vertical en x = it.x.
        let A, B;
        if (it.x !== undefined) {
          A = [it.x, y0];
          B = [it.x, y1];
        } else {
          const m = it.m ?? 0;
          const n = it.n ?? 0;
          const xs = [x0, x1];
          if (m !== 0) xs.push((y0 - n) / m, (y1 - n) / m);
          const inside = xs.filter((x) => x >= x0 - 1e-9 && x <= x1 + 1e-9 && m * x + n >= y0 - 1e-9 && m * x + n <= y1 + 1e-9).sort((u, v) => u - v);
          if (inside.length < 2) break;
          A = [inside[0], m * inside[0] + n];
          B = [inside.at(-1), m * inside.at(-1) + n];
        }
        const a = P(A, 0.06);
        const b = P(B, 0.06);
        meshes.push(<Line3D key={key} from={a} to={[lerp(a[0], b[0], o), lerp(a[1], b[1], o), 0.06]} color={c} width={it.width ?? 0.05} dashed={it.dashed} />);
        if (it.label) {
          const at = it.labelAt ? P(it.labelAt, 0.2) : [b[0] - 0.4, b[1] + 0.35, 0.2];
          label(at, it.label, lc, o);
        }
        break;
      }
      case "parabola": {
        // y = a (x − d)² + e
        const { a = 1, d = 0, e = 0 } = it;
        const pts = [];
        for (let i = 0; i <= 120; i++) {
          const x = lerp(x0, x1, i / 120);
          const y = a * (x - d) ** 2 + e;
          if (y >= y0 - 0.01 && y <= y1 + 0.01) pts.push(P([x, y], 0.07));
        }
        if (pts.length > 2) meshes.push(<Tube key={key} points={pts} color={c} width={it.width ?? 0.05} reveal={o} />);
        if (it.label) label(it.labelAt ? P(it.labelAt, 0.2) : P([d, e], 0.2), it.label, lc, o);
        break;
      }
      case "poly": {
        const pts = it.pts.map(([x, y]) => [X(x), Y(y)]);
        const h = (it.h ?? 0.12) * (it.grow ? o : 1);
        let node = <Prism2D key={`${key}-p`} pts={pts} color={c} h={h} z={0.01} opacity={it.grow ? 1 : o} outline={it.outline !== false} />;
        // Doblar como un espejo alrededor de x = axisX (o y = axisY).
        if (it.flip !== undefined) {
          const ang = Math.PI * it.flip;
          if (it.axisX !== undefined)
            node = (
              <group key={`${key}-f`} position={[X(it.axisX), 0, 0]} rotation={[0, ang, 0]}>
                <group position={[-X(it.axisX), 0, 0]}>{node}</group>
              </group>
            );
          else
            node = (
              <group key={`${key}-f`} position={[0, Y(it.axisY ?? 0), 0]} rotation={[ang, 0, 0]}>
                <group position={[0, -Y(it.axisY ?? 0), 0]}>{node}</group>
              </group>
            );
        }
        meshes.push(<group key={key}>{node}</group>);
        if (it.label) {
          const cx = it.labelAt ? X(it.labelAt[0]) : pts.reduce((sum, q) => sum + q[0], 0) / pts.length;
          const cy = it.labelAt ? Y(it.labelAt[1]) : pts.reduce((sum, q) => sum + q[1], 0) / pts.length;
          label([cx, cy, h + 0.15], it.label, lc, o * (it.flip ? 1 - Math.min(1, it.flip * 2) * 0 : 1), it.labelSize ?? 34);
        }
        break;
      }
      case "tiles": {
        // Rectángulo de cuadraditos de 1 × 1 que salen del tablero fila por fila.
        const { x = 0, y = 0, w = 1, h = 1, height = 0.14 } = it;
        const total = Math.round(w) * Math.round(h);
        for (let r = 0; r < Math.round(h); r++)
          for (let q = 0; q < Math.round(w); q++) {
            const idx = r * Math.round(w) + q;
            const k = it.byRow ? r / Math.max(1, Math.round(h)) : idx / Math.max(1, total);
            const show = THREE.MathUtils.clamp((o - k * 0.85) / 0.15, 0, 1);
            if (show <= 0.01) continue;
            meshes.push(
              <mesh key={`${key}-${idx}`} position={[X(x + q + 0.5), Y(y + r + 0.5), 0.01 + (height * show) / 2]} scale={[0.92, 0.92, show]}>
                <boxGeometry args={[s, s, height]} />
                <meshStandardMaterial color={c} roughness={0.7} />
              </mesh>,
            );
          }
        if (it.label) label(it.labelAt ? P(it.labelAt, 0.4) : [X(x + w / 2), Y(y + h / 2), height + 0.3], it.label, lc, o, it.labelSize ?? 36);
        break;
      }
      case "circle": {
        const [cx, cy] = it.c;
        const r = it.r;
        if (it.fill) meshes.push(<Prism2D key={`${key}-f`} pts={sectorPoints(X(cx), Y(cy), r * s, 0, 360, 72).slice(1)} color={c} h={0.04} opacity={o * 0.6} outline={false} />);
        meshes.push(<Tube key={key} points={arcPoints(X(cx), Y(cy), r * s, it.from ?? 0, it.to ?? 360, 0.08, 96)} color={c} width={it.width ?? 0.04} reveal={o} />);
        if (it.label) label(it.labelAt ? P(it.labelAt, 0.2) : [X(cx), Y(cy) + r * s + 0.4, 0.2], it.label, lc, o);
        break;
      }
      case "sector":
      case "angle": {
        // Sector (o marca de ángulo) de centro `at`, entre `from` y `to` grados.
        const [cx, cy] = it.at ?? it.c;
        const r = (it.r ?? (it.kind === "angle" ? 0.6 : 1)) * (it.kind === "angle" ? 1 : s);
        const to = lerp(it.from ?? 0, it.to ?? 90, it.sweep ? o : 1);
        meshes.push(<Prism2D key={key} pts={sectorPoints(X(cx), Y(cy), r, it.from ?? 0, to, 40)} color={c} h={it.h ?? 0.05} z={0.02} opacity={o} outline={it.kind === "sector"} />);
        if (it.label) {
          const mid = THREE.MathUtils.degToRad(((it.from ?? 0) + to) / 2);
          const lr = it.labelR ?? r * 1.55;
          label([X(cx) + lr * Math.cos(mid), Y(cy) + lr * Math.sin(mid), 0.25], it.label, lc, o, it.labelSize ?? 32);
        }
        break;
      }
      case "ray": {
        // Rayo desde `at` con dirección `deg` (gira suave entre pasos).
        const [cx, cy] = it.at;
        const len = (it.len ?? 3) * s;
        const a = THREE.MathUtils.degToRad(it.deg ?? 0);
        meshes.push(<Arrow key={key} from={[X(cx), Y(cy), 0.08]} to={[X(cx) + len * o * Math.cos(a), Y(cy) + len * o * Math.sin(a), 0.08]} color={c} width={it.width ?? 0.05} />);
        break;
      }
      case "bar": {
        // Barra 3D sobre el eje x, de alto `h` (en unidades del eje y).
        const hgt = (it.h ?? 1) * o;
        const w = (it.w ?? 0.6) * s;
        meshes.push(
          <mesh key={key} position={[X(it.x), Y(0) + (hgt * s) / 2, 0.3]}>
            <boxGeometry args={[w, Math.max(0.01, hgt * s), 0.6]} />
            <meshStandardMaterial color={c} roughness={0.6} />
          </mesh>,
        );
        if (it.label !== undefined) label([X(it.x), Y(0) + hgt * s + 0.38, 0.4], it.label, lc, o, 32);
        break;
      }
      case "dots": {
        // Columna de puntos (diagrama de puntos): `n` bolitas sobre `x`.
        for (let i = 0; i < it.n; i++) {
          const show = THREE.MathUtils.clamp((o * it.n - i) / 1, 0, 1);
          if (show <= 0.01) continue;
          meshes.push(
            <mesh key={`${key}-${i}`} position={[X(it.x), Y(0) + (i + 0.6) * s * 0.55 + (1 - show) * 0.6, 0.25]} scale={show}>
              <sphereGeometry args={[s * 0.22, 20, 20]} />
              <meshStandardMaterial color={c} />
            </mesh>,
          );
        }
        break;
      }
      case "box": {
        // Diagrama de cajón sobre la recta: [mín, Q1, mediana, Q3, máx] en altura `at`.
        const [mn, q1, md, q3, mx] = it.q;
        const yy = it.at ?? 1;
        const hh = 0.7;
        meshes.push(
          <mesh key={`${key}-c`} position={[(X(q1) + X(q3)) / 2, Y(yy), 0.2]} scale={[o, 1, 1]}>
            <boxGeometry args={[Math.max(0.01, X(q3) - X(q1)), hh, 0.4]} />
            <meshStandardMaterial color={c} transparent opacity={0.75} />
          </mesh>,
          <Line3D key={`${key}-m`} from={[X(md), Y(yy) - hh / 2, 0.42]} to={[X(md), Y(yy) + hh / 2, 0.42]} color={C.beam} width={0.04} />,
          <Line3D key={`${key}-w1`} from={[X(mn), Y(yy), 0.2]} to={[lerp(X(md), X(q1), o), Y(yy), 0.2]} color={C.beam} width={0.025} />,
          <Line3D key={`${key}-w2`} from={[lerp(X(md), X(q3), o), Y(yy), 0.2]} to={[X(mx), Y(yy), 0.2]} color={C.beam} width={0.025} />,
        );
        break;
      }
      case "walker": {
        // Una bolita recorre `path` durante la frase.
        const path = it.path;
        const q = interpolate(t, [10, Math.max(20, speak)], [0, path.length - 1], clamp01);
        const k = Math.min(path.length - 2, Math.floor(q));
        const f = q - k;
        const at = [lerp(path[k][0], path[k + 1][0], f), lerp(path[k][1], path[k + 1][1], f)];
        meshes.push(
          <mesh key={key} position={P(at, 0.25)}>
            <sphereGeometry args={[it.size ?? 0.2, 24, 24]} />
            <meshStandardMaterial color={col(it.color, "amber")} />
          </mesh>,
        );
        // El rastro va en tramos rectos: en una cuadrícula se dobla en ángulo recto.
        if (it.trail) {
          const done = path.slice(0, k + 1).concat([at]);
          done.slice(1).forEach((q2, j) => meshes.push(<Line3D key={`${key}-t${j}`} from={P(done[j], 0.1)} to={P(q2, 0.1)} color={col(it.color, "amber")} width={0.04} />));
        }
        break;
      }
      case "block": {
        // Caja que sale del tablero: edificios, torres, cajas (x, y, w, h en
        // unidades; `d` de profundidad).
        const { x = 0, y = 0, w = 1, h = 1, d = 0.8 } = it;
        const hh = h * s * o;
        meshes.push(
          <mesh key={key} position={[X(x + w / 2), Y(y) + hh / 2, d / 2]}>
            <boxGeometry args={[w * s, Math.max(0.01, hh), d]} />
            <meshStandardMaterial color={c} roughness={0.7} />
          </mesh>,
        );
        if (it.label) label([X(x + w / 2), Y(y) + hh / 2, d + 0.2], it.label, lc, o);
        break;
      }
      case "text": {
        label(it.at ? P(it.at, 0.3) : [0, 0, 0.3], it.text, lc, o, it.size ?? 38, it.plain);
        break;
      }
      default:
        throw new Error(`board3d: elemento desconocido «${it.kind}»`);
    }
  };

  for (const it of curItems) {
    const old = prevItems.find((o) => o.id === it.id);
    const shape = old && old.kind === it.kind ? mixDeep(old, it, p) : it;
    render(shape, appearOf(it), `c-${it.id}`);
  }
  if (gone > 0.01) for (const it of prevItems.filter((o) => !curItems.some((c2) => c2.id === o.id))) render(it, gone, `g-${it.id}`);

  const view = {
    target: [0, lineOnly ? 0 : 0, 0.2],
    yaw: (cur.yaw ?? (lineOnly ? -0.2 : -0.3)) + drift(t, 0.08),
    pitch: cur.pitch ?? (lineOnly ? 0.2 : 0.14),
    dist: fit(BW + 1, BH + 1, area, cur.zoom ? 1 / cur.zoom : lineOnly ? 1.15 : BH > BW * 0.6 ? 0.86 : 1.05),
  };
  return (
    <Stage3D area={area} view={view} labels={labels}>
      {meshes}
    </Stage3D>
  );
}
