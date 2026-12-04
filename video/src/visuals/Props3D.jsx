// Más escenas 3D: cuerpos geométricos (con su red y sus vistas), barras que
// crecen, la bolsa con bolitas, la balanza y la máquina reversible.
import { useMemo } from "react";
import * as THREE from "three";
import { interpolate } from "remotion";
import { C, clamp01, ease, lerp, progress, stagger } from "../anim.js";
import { Stage3D, Line3D, fit, drift, gridTexture } from "./Three.jsx";

const PAL = { blue: "#3b82f6", red: "#ef4444", green: "#22c55e", amber: "#f59e0b", purple: "#8b5cf6", pink: "#ec4899", teal: "#14b8a6", gray: "#94a3b8", sky: "#93c5fd", ink: "#1e293b" };
const col = (c, d = "blue") => PAL[c] ?? c ?? PAL[d];
const nice = (v) => String(v).replace("-", "−");
const mixNum = (same, prev, cur, k, d, p) => lerp(same ? prev[k] ?? d : cur[k] ?? d, cur[k] ?? d, p);

const Floor = () => (
  <>
    <fog attach="fog" args={[C.bg, 16, 46]} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
      <planeGeometry args={[400, 400]} />
      <meshStandardMaterial color="#e9eef5" roughness={1} />
    </mesh>
  </>
);

// ------------------------------------------------------- cuerpos geométricos

// cur: { shape: "prism"|"pyramid"|"cylinder"|"cone"|"sphere"|"cubes", n, r, h,
//   unfold: 0..1, mark: "faces"|"edges"|"vertices", view: "iso"|"front"|"top"|"side",
//   cubes: { w, d, h, layers }, color }
const FACE_COLORS = ["#60a5fa", "#f59e0b", "#22c55e", "#ec4899", "#8b5cf6", "#14b8a6", "#ef4444", "#a3e635", "#f97316", "#06b6d4"];

function basePolygon(n, r) {
  // Vértices en sentido antihorario; la arista 0 queda abajo y horizontal.
  return Array.from({ length: n }, (_, k) => {
    const a = -Math.PI / 2 - Math.PI / n + (2 * Math.PI * k) / n;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
}
const shapeGeo = (pts) => new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))));

function Face({ pts, color, opacity = 1 }) {
  const geo = useMemo(() => shapeGeo(pts), [JSON.stringify(pts)]);
  return (
    <group>
      <mesh geometry={geo}>
        <meshStandardMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.92 * opacity} roughness={0.65} />
      </mesh>
      {pts.map((p, i) => {
        const q = pts[(i + 1) % pts.length];
        return <Line3D key={i} from={[p[0], p[1], 0.004]} to={[q[0], q[1], 0.004]} color={C.beam} width={0.022} />;
      })}
    </group>
  );
}

function PolySolid({ shape, n, r, h, unfold, mark, colorOf }) {
  const base = basePolygon(n, r);
  const apothem = r * Math.cos(Math.PI / n);
  const L = 2 * r * Math.sin(Math.PI / n);
  const faces = [];
  base.forEach((v, i) => {
    const w = base[(i + 1) % n];
    const dx = w[0] - v[0];
    const dy = w[1] - v[1];
    const phi = Math.atan2(dy, dx);
    const mid = [(v[0] + w[0]) / 2, 0, -(v[1] + w[1]) / 2];
    let tilt;
    let pts;
    if (shape === "pyramid") {
      const slant = Math.hypot(h, apothem);
      tilt = lerp(-Math.atan2(apothem, h), Math.PI / 2, unfold);
      pts = [[-L / 2, 0], [L / 2, 0], [0, slant]];
    } else {
      tilt = (Math.PI / 2) * unfold;
      pts = [[-L / 2, 0], [L / 2, 0], [L / 2, h], [-L / 2, h]];
    }
    // La tapa de arriba (prisma) va pegada a la cara 0 y se abre con ella.
    const topPts = basePolygon(n, r).map(([x, y]) => [x, y + apothem]);
    faces.push(
      <group key={i} position={mid} rotation={[0, phi, 0]}>
        <group rotation={[tilt, 0, 0]}>
          <Face pts={pts} color={colorOf(i + 1)} />
          {shape === "prism" && i === 0 && (
            <group position={[0, h, 0]} rotation={[-(Math.PI / 2) * (1 - unfold), 0, 0]}>
              <Face pts={topPts} color={colorOf(n + 1)} />
            </group>
          )}
        </group>
      </group>,
    );
  });
  const marks = [];
  if (unfold < 0.02 && (mark === "edges" || mark === "vertices")) {
    const bottom = base.map(([x, y]) => [x, 0, -y]);
    const top = shape === "pyramid" ? [[0, h, 0]] : base.map(([x, y]) => [x, h, -y]);
    if (mark === "vertices")
      [...bottom, ...top].forEach((p, i) =>
        marks.push(
          <mesh key={`v${i}`} position={p}>
            <sphereGeometry args={[0.13, 20, 20]} />
            <meshStandardMaterial color={C.red} />
          </mesh>,
        ),
      );
    else {
      const edges = [];
      bottom.forEach((p, i) => edges.push([p, bottom[(i + 1) % n]]));
      if (shape === "pyramid") bottom.forEach((p) => edges.push([p, top[0]]));
      else {
        top.forEach((p, i) => edges.push([p, top[(i + 1) % n]]));
        bottom.forEach((p, i) => edges.push([p, top[i]]));
      }
      edges.forEach(([a, b], i) => marks.push(<Line3D key={`e${i}`} from={a} to={b} color={C.red} width={0.06} />));
    }
  }
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]}>
        <shapeGeometry args={[new THREE.Shape(base.map(([x, y]) => new THREE.Vector2(x, y)))]} />
        <meshStandardMaterial color={colorOf(0)} side={THREE.DoubleSide} />
      </mesh>
      {faces}
      {marks}
    </group>
  );
}

export function Solid3D({ prev, cur, t, beat, area }) {
  const same = prev?.type === "solid3d" && prev.shape === cur.shape;
  const p = same ? ease(t, 4, 60) : 1;
  const shape = cur.shape ?? "prism";
  const n = cur.n ?? 4;
  const r = cur.r ?? 1.5;
  const h = cur.h ?? 2;
  const unfold = mixNum(same, prev, cur, "unfold", 0, p);
  const faceMode = cur.mark === "faces";
  const colorOf = (i) => (faceMode ? FACE_COLORS[i % FACE_COLORS.length] : col(cur.color, "sky"));
  const speak = beat?.speak ?? 90;
  const labels = (cur.labels ?? []).map((l, i) => ({ ...l, o: stagger(t, i, (cur.labels ?? []).length, speak), size: l.size ?? 36 }));
  let body;
  let size = [2 * r, h];
  if (shape === "cubes") {
    const { w = 3, d = 2, h: hh = 2 } = cur.cubes ?? {};
    const layersPrev = same ? prev.cubes?.layers ?? hh : 0;
    const layers = cur.cubes?.layers ?? hh;
    const shown = lerp(layersPrev, layers, same ? p : ease(t, 6, Math.max(30, speak * 0.8)));
    const U = 0.62;
    const cubes = [];
    for (let z = 0; z < hh; z++)
      for (let y = 0; y < d; y++)
        for (let x = 0; x < w; x++) {
          const show = THREE.MathUtils.clamp(shown - z, 0, 1);
          if (show <= 0.01) continue;
          cubes.push(
            <mesh key={`${x}-${y}-${z}`} position={[(x - (w - 1) / 2) * U, (z + 0.5) * U + (1 - show) * 1.2, (y - (d - 1) / 2) * U]} scale={0.94}>
              <boxGeometry args={[U, U, U]} />
              <meshStandardMaterial color={x + y * w + z * w * d < (cur.cubes?.hl ?? 0) ? "#ef4444" : z % 2 ? "#60a5fa" : "#93c5fd"} transparent opacity={show} />
            </mesh>,
          );
        }
    body = <group>{cubes}</group>;
    size = [Math.max(w, d) * U * 1.3, hh * U * 1.2];
  } else if (shape === "cylinder" || shape === "cone" || shape === "sphere") {
    body = (
      <mesh position={[0, shape === "sphere" ? r : h / 2, 0]}>
        {shape === "cylinder" && <cylinderGeometry args={[r, r, h, 64]} />}
        {shape === "cone" && <coneGeometry args={[r, h, 64]} />}
        {shape === "sphere" && <sphereGeometry args={[r, 48, 48]} />}
        <meshStandardMaterial color={col(cur.color, "sky")} roughness={0.5} />
      </mesh>
    );
    if (shape === "sphere") size = [2 * r, 2 * r];
  } else {
    body = <PolySolid shape={shape} n={n} r={r} h={h} unfold={unfold} mark={cur.mark} colorOf={colorOf} />;
    // Desplegado ocupa más: cada cara queda tendida hacia afuera de la base.
    const ap = r * Math.cos(Math.PI / n);
    const net = shape === "pyramid" ? 2 * (ap + Math.hypot(h, ap)) : 2 * (ap + h) + 2 * ap;
    size = [lerp(2 * r, net, unfold), lerp(h, net * 0.75, unfold)];
  }
  const views = {
    iso: { yaw: -0.65, pitch: 0.48 },
    front: { yaw: 0, pitch: 0.02 },
    top: { yaw: 0, pitch: 1.5 },
    side: { yaw: Math.PI / 2 - 0.001, pitch: 0.02 },
  };
  const vPrev = views[(same ? prev.view : cur.view) ?? "iso"] ?? views.iso;
  const vCur = views[cur.view ?? "iso"] ?? views.iso;
  const pv = same ? p : 1;
  // Desplegado, se mira más desde arriba para ver la red completa.
  const pitch = lerp(lerp(vPrev.pitch, vCur.pitch, pv), 1.2, unfold * (cur.view ? 0 : 1));
  const spin = cur.spin ? (t / 240) * cur.spin : 0;
  const view = {
    target: [0, lerp(size[1] * 0.45, 0, unfold), 0],
    yaw: lerp(vPrev.yaw, vCur.yaw, pv) + (cur.view && cur.view !== "iso" ? 0 : drift(t, 0.1)),
    pitch,
    // Cerrado se mira desde arriba: necesita margen para la tapa.
    dist: fit(size[0], size[1], area, lerp(shape === "cubes" ? 1.6 : 2.0, 1.05, unfold)),
  };
  return (
    <Stage3D area={area} view={view} labels={labels}>
      <Floor />
      <group rotation={[0, spin, 0]}>{body}</group>
    </Stage3D>
  );
}

// ------------------------------------------------------------ barras en 3D

// cur: { bars: [{ id, label, value, color, text }], max, icons: true (pictograma),
//   compare: [idA, idB, texto] }
export function Bars3D({ prev, cur, t, beat, area }) {
  const same = prev?.type === "bars3d";
  const p = same ? progress(t) : 1;
  const speak = beat?.speak ?? 90;
  const bars = cur.bars ?? [];
  const max = cur.max ?? Math.max(1, ...bars.map((b) => b.value));
  const H = 3.6;
  const GAP = cur.gap ?? 2.4;
  const width = (bars.length - 1) * GAP;
  const labels = [];
  const meshes = [];
  bars.forEach((b, i) => {
    const old = same ? (prev.bars ?? []).find((o) => o.id === b.id) : null;
    const grow = old ? 1 : stagger(t, i, bars.length, speak);
    const value = old ? lerp(old.value, b.value, p) : b.value * grow;
    const x = i * GAP - width / 2;
    const hgt = (value / max) * H;
    if (cur.icons) {
      // Pictograma: una ficha por unidad de la clave.
      const n = Math.round(b.value / (cur.per ?? 1));
      for (let k = 0; k < n; k++) {
        const show = THREE.MathUtils.clamp(grow * n - k, 0, 1);
        if (show <= 0.01) continue;
        meshes.push(
          <mesh key={`${b.id}-${k}`} position={[x, 0.18 + k * 0.42 + (1 - show), 0]} scale={show}>
            <cylinderGeometry args={[0.42, 0.42, 0.3, 32]} />
            <meshStandardMaterial color={col(b.color)} />
          </mesh>,
        );
      }
    } else
      meshes.push(
        <mesh key={b.id} position={[x, Math.max(0.005, hgt) / 2, 0]}>
          <boxGeometry args={[0.95, Math.max(0.01, hgt), 0.95]} />
          <meshStandardMaterial color={col(b.color)} roughness={0.55} />
        </mesh>,
      );
    const top = cur.icons ? Math.round(b.value / (cur.per ?? 1)) * 0.42 + 0.1 : hgt;
    labels.push({ at: [x, -0.05, 0.75], text: b.label, o: grow, size: 30, plain: true, color: C.ink });
    if (b.text !== null) labels.push({ at: [x, top + 0.5, 0], text: b.text ?? nice(Math.round(value * 100) / 100), o: grow, size: 34, color: C.ink });
  });
  if (cur.compare) {
    const [a, b, text] = cur.compare;
    const ia = bars.findIndex((x) => x.id === a);
    const ib = bars.findIndex((x) => x.id === b);
    if (ia >= 0 && ib >= 0) {
      const ha = (bars[ia].value / max) * H;
      const hb = (bars[ib].value / max) * H;
      const xb = ib * GAP - width / 2;
      const o = ease(t, 10, 26);
      meshes.push(<Line3D key="cmp" from={[xb, Math.min(ha, hb), 0.5]} to={[xb, Math.min(ha, hb) + Math.abs(ha - hb) * o, 0.5]} color={C.red} width={0.06} />);
      meshes.push(<Line3D key="cmp2" from={[ia * GAP - width / 2, ha, 0.5]} to={[xb, ha, 0.5]} color={C.red} width={0.025} dashed />);
      labels.push({ at: [xb + 0.9, (ha + hb) / 2, 0.5], text, o, color: C.red, size: 34 });
    }
  }
  const view = { target: [0, H * 0.42, 0], yaw: -0.35 + drift(t, 0.08), pitch: 0.28, dist: fit(width + 1.8, H + 1, area, 1.0) };
  return (
    <Stage3D area={area} view={view} labels={labels}>
      <Floor />
      {meshes}
    </Stage3D>
  );
}

// --------------------------------------------------------- la bolsa (urna)

// cur: { balls: [{ color, n }], out: ["red", "blue"] (sacadas, en orden),
//   back: true (se devuelven) }
export function Urn3D({ prev, cur, t, beat, area }) {
  const same = prev?.type === "urn3d";
  const speak = beat?.speak ?? 90;
  const all = (cur.balls ?? []).flatMap(({ color, n }) => Array.from({ length: n }, () => color));
  const out = cur.out ?? [];
  const prevOut = same ? prev.out ?? [] : [];
  // Las sacadas salen de la bolsa (sin devolución): se quitan del contenido.
  const inside = [...all];
  if (!cur.back) for (const c of out) inside.splice(inside.indexOf(c), 1);
  const R = 0.22;
  const perRow = 4;
  const meshes = [];
  inside.forEach((c, i) => {
    const row = Math.floor(i / perRow);
    const k = i % perRow;
    meshes.push(
      <mesh key={`in-${i}-${c}`} position={[(k - (perRow - 1) / 2) * R * 2.1 + (row % 2) * 0.12, R + row * R * 1.9, ((i * 7) % 3 - 1) * 0.18]}>
        <sphereGeometry args={[R, 24, 24]} />
        <meshStandardMaterial color={col(c)} roughness={0.35} />
      </mesh>,
    );
  });
  const rows = Math.ceil(all.length / perRow);
  const jarH = rows * R * 1.9 + 0.6;
  out.forEach((c, i) => {
    const isNew = i >= prevOut.length;
    const q = isNew ? ease(t, 10 + (i - prevOut.length) * 25, 40 + (i - prevOut.length) * 25) : 1;
    const target = [1.9 + i * 0.75, R + 0.3, 0];
    const from = [0, jarH + 0.4, 0];
    const arc = Math.sin(q * Math.PI) * 0.8;
    meshes.push(
      <mesh key={`out-${i}`} position={[lerp(from[0], target[0], q), lerp(from[1], target[1], q) + arc, 0]}>
        <sphereGeometry args={[R * 1.15, 24, 24]} />
        <meshStandardMaterial color={col(c)} roughness={0.35} />
      </mesh>,
    );
  });
  const labels = (cur.labels ?? []).map((l, i) => ({ ...l, o: stagger(t, i, (cur.labels ?? []).length, speak), size: l.size ?? 34 }));
  const view = { target: [out.length ? 1 : 0, jarH * 0.45, 0], yaw: -0.25 + drift(t, 0.08), pitch: 0.3, dist: fit(out.length ? 5 + out.length * 0.6 : 3.2, jarH + 0.8, area, 1.35) };
  return (
    <Stage3D area={area} view={view} labels={labels}>
      <Floor />
      {/* La bolsa: un frasco transparente. */}
      <mesh position={[0, jarH / 2, 0]}>
        <cylinderGeometry args={[1.1, 1.0, jarH, 48, 1, true]} />
        <meshStandardMaterial color="#bfdbfe" transparent opacity={0.28} side={THREE.DoubleSide} />
      </mesh>
      {meshes}
    </Stage3D>
  );
}

// -------------------------------------------------------------- la balanza

// cur: { left: [item], right: [item], tilt: número opcional }
// item: { kind: "box", label, w } (caja con un número escondido) o
//       { kind: "weights", n } (pesas de 1) o { kind: "bag", label, w }
function itemsWeight(items) {
  return items.reduce((s, it) => s + (it.kind === "weights" ? it.n : it.w ?? 1), 0);
}
function PanItems({ items, side, t, prevItems, labels, beamAt, speak }) {
  const meshes = [];
  let x = 0;
  // Primero las cajas; las pesas, a su derecha (no encima).
  const boxes = items.filter((it) => it.kind !== "weights").length;
  const wStart = boxes ? -0.55 + boxes * 0.82 - 0.1 : -0.8;
  const pieces = items.flatMap((it, i) => (it.kind === "weights" ? Array.from({ length: it.n }, (_, k) => ({ ...it, k, i })) : [{ ...it, i }]));
  pieces.forEach((it, j) => {
    const key = `${side}-${it.i}-${it.k ?? 0}`;
    const fresh = !prevItems?.[it.i] || (it.kind === "weights" && (prevItems[it.i].n ?? 0) <= (it.k ?? 0));
    const o = fresh ? stagger(t, j, pieces.length, speak) : 1;
    if (o <= 0.01) return;
    if (it.kind === "weights") {
      const row = Math.floor((it.k ?? 0) / 5);
      const k = (it.k ?? 0) % 5;
      meshes.push(
        <mesh key={key} position={[beamAt[0] + wStart + k * 0.4, beamAt[1] + 0.2 + row * 0.38 + (1 - o), 0.25 - row * 0.05]} scale={o}>
          <sphereGeometry args={[0.18, 20, 20]} />
          <meshStandardMaterial color={C.amber} />
        </mesh>,
      );
    } else {
      const size = it.kind === "bag" ? 0.75 : 0.7;
      const pos = [beamAt[0] - 0.55 + x, beamAt[1] + size / 2 + 0.04 + (1 - o), -0.2];
      x += size + 0.12;
      meshes.push(
        <mesh key={key} position={pos} scale={o}>
          <boxGeometry args={[size, size, size]} />
          <meshStandardMaterial color={it.kind === "bag" ? "#f59e0b" : "#60a5fa"} roughness={0.6} />
        </mesh>,
      );
      labels.push({ at: [pos[0], pos[1], pos[2] + size / 2 + 0.02], text: it.label ?? "?", o, size: 40, color: C.ink });
    }
  });
  return meshes;
}
export function Balance3D({ prev, cur, t, beat, area }) {
  const same = prev?.type === "balance3d";
  const p = same ? progress(t) : 1;
  const speak = beat?.speak ?? 90;
  const left = cur.left ?? [];
  const right = cur.right ?? [];
  const diff = cur.tilt ?? Math.max(-1, Math.min(1, (itemsWeight(right) - itemsWeight(left)) / 6));
  const before = same ? prev.tilt ?? Math.max(-1, Math.min(1, (itemsWeight(prev.right ?? []) - itemsWeight(prev.left ?? [])) / 6)) : diff;
  const tilt = lerp(before, diff, p) * 0.22;
  const ARM = 2.6;
  const pivot = [0, 2.6, 0];
  const lp = [pivot[0] - ARM * Math.cos(tilt), pivot[1] - ARM * Math.sin(-tilt), 0];
  const rp = [pivot[0] + ARM * Math.cos(tilt), pivot[1] - ARM * Math.sin(tilt), 0];
  const panY = (pp) => [pp[0], pp[1] - 1.2, 0];
  const labels = [];
  const lMesh = PanItems({ items: left, side: "l", t, prevItems: same ? prev.left : null, labels, beamAt: panY(lp), speak });
  const rMesh = PanItems({ items: right, side: "r", t, prevItems: same ? prev.right : null, labels, beamAt: panY(rp), speak });
  for (const l of cur.labels ?? []) labels.push({ ...l, o: ease(t, 8, 22), size: l.size ?? 38 });
  const view = { target: [0, 1.6, 0], yaw: -0.18 + drift(t, 0.06), pitch: 0.18, dist: fit(7.6, 4.2, area, 1.2) };
  return (
    <Stage3D area={area} view={view} labels={labels}>
      <Floor />
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[0.09, 0.14, 2.6, 24]} />
        <meshStandardMaterial color={C.beam} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.8, 0.9, 0.12, 40]} />
        <meshStandardMaterial color={C.beam} />
      </mesh>
      <Line3D from={lp} to={rp} color={C.beam} width={0.08} />
      {[lp, rp].map((pp, i) => (
        <group key={i}>
          <Line3D from={pp} to={[pp[0] - 0.9, pp[1] - 1.2, 0]} color={C.muted} width={0.015} />
          <Line3D from={pp} to={[pp[0] + 0.9, pp[1] - 1.2, 0]} color={C.muted} width={0.015} />
          <mesh position={panY(pp)}>
            <cylinderGeometry args={[1.1, 0.9, 0.1, 40]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
        </group>
      ))}
      {lMesh}
      {rMesh}
    </Stage3D>
  );
}

// ------------------------------------------------------ la máquina reversible

// cur: { input, steps: [{ op, value }], back: false, show: k (cuántas etapas) }
// Una bolita con un número recorre las máquinas (o las devuelve, con `back`,
// mostrando la operación contraria).
export function Machine3D({ prev, cur, t, beat, area }) {
  const speak = beat?.speak ?? 90;
  const steps = cur.steps ?? [];
  const n = steps.length;
  const GAP = 3.1;
  const xs = steps.map((_, i) => (i - (n - 1) / 2) * GAP);
  const back = !!cur.back;
  const values = [cur.input, ...steps.map((s) => s.value)];
  const q = interpolate(t, [12, Math.max(30, speak)], [0, n], clamp01);
  const k = Math.min(n, Math.floor(q));
  const f = q - Math.floor(q);
  // Posición de la bolita: entre la entrada y la salida, pasando por cada máquina.
  const stops = [xs[0] - GAP * 0.75, ...xs.map((x) => x + GAP * 0.5)];
  const path = back ? [...stops].reverse() : stops;
  const vals = back ? [...values].reverse() : values;
  const bx = k >= n ? path[n] : lerp(path[k], path[k + 1], ease(f, 0, 1) || f);
  const shown = k >= n ? vals[n] : f > 0.5 ? vals[k + 1] : vals[k];
  const labels = [];
  const meshes = [];
  steps.forEach((s, i) => {
    meshes.push(
      <mesh key={`m${i}`} position={[xs[i], 0.8, 0]}>
        <boxGeometry args={[1.7, 1.6, 1.3]} />
        <meshStandardMaterial color={back ? "#c4b5fd" : "#93c5fd"} roughness={0.6} />
      </mesh>,
    );
    labels.push({ at: [xs[i], 0.85, 0.68], text: back ? s.inv ?? s.op : s.op, o: 1, size: 42, color: back ? "#6d28d9" : C.blueDark });
  });
  meshes.push(<Line3D key="rail" from={[path[0] - 0.4 * (back ? -1 : 1), 0.35, 0.9]} to={[path[n] + 0.4 * (back ? -1 : 1), 0.35, 0.9]} color={C.muted} width={0.03} />);
  meshes.push(
    <mesh key="ball" position={[bx, 0.62, 0.9]}>
      <sphereGeometry args={[0.32, 32, 32]} />
      <meshStandardMaterial color={C.amber} roughness={0.35} />
    </mesh>,
  );
  labels.push({ at: [bx, 1.35, 0.9], text: shown, o: 1, size: 44, color: C.ink });
  for (const l of cur.labels ?? []) labels.push({ ...l, o: ease(t, 8, 22), size: l.size ?? 36 });
  const view = { target: [0, 0.8, 0.3], yaw: -0.15 + drift(t, 0.05), pitch: 0.25, dist: fit(n * GAP + 4.2, 2.4, area, 1.2) };
  return (
    <Stage3D area={area} view={view} labels={labels}>
      <Floor />
      {meshes}
    </Stage3D>
  );
}
