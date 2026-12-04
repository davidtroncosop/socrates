// Escenas 3D (Three.js + React Three Fiber, a través de @remotion/three).
// Todo se anima con `t` (cuadros desde que empezó el paso), igual que las
// visualizaciones 2D: nada depende del reloj, así cada cuadro se renderiza
// siempre igual. Las etiquetas son HTML encima del lienzo: se proyecta su
// posición 3D a la pantalla, así se leen nítidas y con la letra de la app.
import { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { C, clamp01, ease, lerp, progress, stagger } from "../anim.js";
import { interpolate } from "remotion";

const W = 1920;
const H = 1080;

// ---------------------------------------------------------------- base común

// Cámara: mira a `target` desde una órbita (ángulo horizontal `yaw`,
// vertical `pitch`, distancia `dist`). La misma cuenta sirve para la cámara
// del lienzo y para proyectar las etiquetas.
function cameraPose({ target = [0, 0, 0], yaw = 0, pitch = 0.35, dist = 12 }) {
  const [tx, ty, tz] = target;
  return [tx + dist * Math.sin(yaw) * Math.cos(pitch), ty + dist * Math.sin(pitch), tz + dist * Math.cos(yaw) * Math.cos(pitch)];
}
const FOV = 35;

function CameraRig({ view }) {
  const camera = useThree((s) => s.camera);
  const pos = cameraPose(view);
  camera.position.set(...pos);
  camera.fov = FOV;
  camera.near = 0.1;
  camera.far = 200;
  camera.lookAt(...(view.target ?? [0, 0, 0]));
  camera.updateProjectionMatrix();
  return null;
}

function projector(view, width, height) {
  const cam = new THREE.PerspectiveCamera(FOV, width / height, 0.1, 200);
  cam.position.set(...cameraPose(view));
  cam.lookAt(...(view.target ?? [0, 0, 0]));
  cam.updateMatrixWorld();
  cam.updateProjectionMatrix();
  return ([x, y, z]) => {
    const v = new THREE.Vector3(x, y, z).project(cam);
    return [((v.x + 1) / 2) * width, ((1 - v.y) / 2) * height];
  };
}

// Lienzo 3D en la zona libre (bajo la ecuación y sobre los subtítulos), con
// etiquetas proyectadas. `labels`: [{ at: [x,y,z], text, color, size, o }].
export function Stage3D({ area, view, labels = [], children }) {
  const height = H - area.top - area.bottom;
  const project = projector(view, W, height);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: area.top, height }}>
      <ThreeCanvas width={W} height={height} flat gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>
        <CameraRig view={view} />
        <ambientLight intensity={1.6} />
        <directionalLight position={[6, 10, 8]} intensity={2.2} />
        <directionalLight position={[-8, 4, -6]} intensity={0.7} />
        {children}
      </ThreeCanvas>
      {labels
        .filter((l) => (l.o ?? 1) > 0.01)
        .map((l, i) => {
          const [x, y] = project(l.at);
          return (
            <div
              key={`${l.text}-${i}`}
              style={{
                position: "absolute",
                left: x,
                top: y,
                transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * (l.o ?? 1)})`,
                opacity: l.o ?? 1,
                fontSize: l.size ?? 40,
                fontWeight: 800,
                color: l.color ?? C.ink,
                background: l.plain ? "transparent" : "rgba(255,255,255,0.92)",
                padding: l.plain ? 0 : "4px 14px",
                borderRadius: 12,
                whiteSpace: "nowrap",
                boxShadow: l.plain ? "none" : "0 4px 14px rgba(15,23,42,0.12)",
              }}
            >
              {l.text}
            </div>
          );
        })}
    </div>
  );
}

// Distancia de cámara para que entren `width` × `height` (unidades de la escena).
export function fit(width, height, area, margin = 1.35) {
  const aspect = W / (H - area.top - area.bottom);
  const v = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  return Math.max((width / 2 / (v * aspect)) * margin, (height / 2 / v) * margin * 1.15, 2.2);
}

// Giro suave de la cámara durante el paso: da profundidad sin marear.
export const drift = (t, amp = 0.12, speed = 240) => amp * Math.sin((t / speed) * Math.PI);

// Textura de cuadrícula: una celda con borde, repetida `rx × ry` veces.
const textures = new Map();
export function gridTexture(color, rx, ry, line = "rgba(15,23,42,0.35)") {
  const key = `${color}|${rx}|${ry}|${line}`;
  if (textures.has(key)) return textures.get(key);
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d");
  g.fillStyle = color;
  g.fillRect(0, 0, size, size);
  g.strokeStyle = line;
  g.lineWidth = 4;
  g.strokeRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  textures.set(key, tex);
  return tex;
}

// Caja con cuadrícula de `cx × cy × cz` celdas (para contar a la vista).
function GridBox({ cells, unit, color, position, scale = 1, opacity = 1 }) {
  const [cx, cy, cz] = cells;
  // Caras de BoxGeometry: +x, −x, +y, −y, +z, −z.
  const faces = [
    [cz, cy],
    [cz, cy],
    [cx, cz],
    [cx, cz],
    [cx, cy],
    [cx, cy],
  ];
  return (
    <mesh position={position} scale={scale}>
      <boxGeometry args={[cx * unit, cy * unit, cz * unit]} />
      {faces.map(([rx, ry], i) => (
        <meshStandardMaterial key={i} attach={`material-${i}`} map={gridTexture(color, rx, ry)} transparent={opacity < 1} opacity={opacity} roughness={0.75} />
      ))}
    </mesh>
  );
}

// ------------------------------------------------- bloques de valor posicional

// cur: { groups: [{ key, kind: "cube"|"flat"|"rod"|"unit", n, label, color }] }
// Grupos con la misma `key` en el paso anterior se quedan; los nuevos caen
// pieza por pieza; los que ya no están se encogen.
const PIECE = {
  cube: { cells: [10, 10, 10], color: "#3b82f6" },
  flat: { cells: [10, 1, 10], color: "#22c55e" },
  rod: { cells: [1, 10, 1], color: "#f59e0b" },
  unit: { cells: [1, 1, 1], color: "#ef4444" },
};
const U = 0.17; // tamaño del cubito en la escena

function pieceLayout(kind, n) {
  // Posiciones de cada pieza dentro del grupo (en unidades de cubito) y ancho.
  const out = [];
  if (kind === "cube") {
    for (let i = 0; i < n; i++) out.push([(i % 3) * 11, Math.floor(i / 3) * 10.8, 0]);
    return { out, width: Math.min(n, 3) * 11 - 1 };
  }
  if (kind === "flat") {
    for (let i = 0; i < n; i++) out.push([0, i * 1.15, 0]);
    return { out, width: 10 };
  }
  if (kind === "rod") {
    for (let i = 0; i < n; i++) out.push([i * 1.6, 0, 0]);
    return { out, width: Math.max(1, (n - 1) * 1.6 + 1) };
  }
  for (let i = 0; i < n; i++) out.push([(i % 5) * 1.5, 0, -Math.floor(i / 5) * 1.5]);
  // Un grupo vacío conserva su lugar (por ejemplo, «0 centenas» o un plato vacío).
  return { out, width: Math.max(2, Math.min(n, 5) * 1.5 - 0.5) };
}

function arrange(groups) {
  const GAP = 11;
  const laid = groups.map((g) => ({ ...g, ...pieceLayout(g.kind, g.n) }));
  const total = laid.reduce((s, g) => s + g.width, 0) + GAP * Math.max(0, laid.length - 1);
  let x = -total / 2;
  return laid.map((g) => {
    const left = x;
    x += g.width + GAP;
    return { ...g, left };
  });
}

export function Blocks3D({ prev, cur, t, beat, area }) {
  const now = arrange(cur.groups ?? []);
  const before = prev?.type === "blocks3d" ? arrange(prev.groups ?? []) : [];
  const p = progress(t);
  const keys = new Set(now.map((g) => g.key));
  const speak = beat?.speak ?? 60;
  const meshes = [];
  const labels = [];
  const heightOf = (g) => (g.kind === "flat" ? g.n * 1.15 : g.kind === "cube" ? Math.ceil(g.n / 3) * 10.8 : PIECE[g.kind].cells[1]) * U;
  const sceneTall = Math.max(U, ...now.map(heightOf));
  now.forEach((g, gi) => {
    const old = before.find((b) => b.key === g.key);
    const def = PIECE[g.kind];
    g.out.forEach(([px, py, pz], i) => {
      const fresh = !old || i >= old.n;
      const appear = fresh ? stagger(t, gi + (i / Math.max(1, g.n)) * 0.8, now.length, speak) : 1;
      const xNow = g.left + px;
      const xOld = old ? old.left + px : xNow;
      const x = lerp(xOld, xNow, old ? p : 1);
      const cx = def.cells[0] / 2;
      const cy = def.cells[1] / 2;
      meshes.push(
        <GridBox
          key={`${g.key}-${i}`}
          cells={def.cells}
          unit={U}
          color={g.color ?? def.color}
          position={[(x + cx) * U, (py + cy) * U + (1 - appear) * 3, (pz - def.cells[2] / 2) * U]}
          scale={0.4 + 0.6 * appear}
          opacity={appear}
        />,
      );
    });
    // Platos: cada grupo sobre un plato (para repartir en grupos iguales).
    if (cur.plates) {
      const rows = Math.max(1, Math.ceil(g.n / 5));
      const gx = lerp(old ? old.left : g.left, g.left, old ? p : 1) + g.width / 2;
      meshes.push(
        <mesh key={`plate-${g.key}`} position={[gx * U, 0.005, (-(rows - 1) * 1.5) / 2 * U]} scale={[1, 1, Math.max(1, (rows * 1.5 + 1) / (g.width + 2))]}>
          <cylinderGeometry args={[(g.width / 2 + 1) * U, (g.width / 2 + 1.2) * U, 0.03, 40]} />
          <meshStandardMaterial color={g.plate ?? "#cbd5e1"} />
        </mesh>,
      );
    }
    if (g.label)
      // La etiqueta va justo bajo el grupo y a su misma profundidad: si quedara más
      // adelante, la cámara (que mira desde arriba) la bajaría hasta los subtítulos.
      labels.push({ at: [(g.left + g.width / 2) * U, -0.04 - sceneTall * 0.1, 0], text: g.label, o: stagger(t, gi, now.length, speak), color: C.ink, size: 38 });
  });
  // Lo que ya no está se encoge.
  before
    .filter((b) => !keys.has(b.key))
    .forEach((g) => {
      const def = PIECE[g.kind];
      const gone = 1 - interpolate(t, [0, 12], [0, 1], clamp01);
      if (gone <= 0) return;
      g.out.forEach(([px, py, pz], i) =>
        meshes.push(
          <GridBox key={`old-${g.key}-${i}`} cells={def.cells} unit={U} color={g.color ?? def.color}
            position={[(g.left + px + def.cells[0] / 2) * U, (py + def.cells[1] / 2) * U, (pz - def.cells[2] / 2) * U]} scale={gone} opacity={gone} />,
        ),
      );
    });
  // Encuadre según lo que hay: ancho total y altura de la pieza más alta.
  const width = now.length ? (now.at(-1).left + now.at(-1).width - now[0].left) * U : U;
  // Se encuadra con espacio abajo para las etiquetas.
  const view = { target: [0, sceneTall * 0.38, -0.5], yaw: -0.38 + drift(t), pitch: 0.42, dist: fit(width, sceneTall * 1.45, area, 1.5) };
  return (
    <Stage3D area={area} view={view} labels={labels}>
      {/* Piso que se funde con el fondo (niebla del color del video). */}
      <fog attach="fog" args={[C.bg, 14, 40]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -1]}>
        <planeGeometry args={[400, 400]} />
        <meshStandardMaterial color="#e9eef5" roughness={1} />
      </mesh>
      {meshes}
    </Stage3D>
  );
}

// ------------------------------------------------------- el cono que se abre

// cur: { r, h, open: 0..1 (desenrollar el manto), net: 0..1 (tapa a su lugar
// en la red), show: ["g","r","h","arc","cut"], labels: { g, r, h, arc } }
const SEG_A = 96;
const SEG_S = 18;

function coneSurface(r, h, openP) {
  const g = Math.hypot(r, h);
  const apex = new THREE.Vector3(0, h, 0);
  const phi = (2 * Math.PI * r) / g; // ángulo del sector desplegado
  const pos = [];
  const uv = [];
  for (let j = 0; j <= SEG_S; j++) {
    const s = (j / SEG_S) * g;
    for (let i = 0; i <= SEG_A; i++) {
      const u = i / SEG_A;
      // Sobre el cono: el corte (u = 0) queda mirando a la cámara.
      const th = Math.PI / 2 + u * 2 * Math.PI;
      const onCone = new THREE.Vector3((r / g) * s * Math.cos(th), h - (h / g) * s, (r / g) * s * Math.sin(th));
      // Desplegado: sector vertical frente a la cámara, abierto hacia abajo.
      const psi = -Math.PI / 2 + (u - 0.5) * phi;
      const flat = new THREE.Vector3(s * Math.cos(psi), h + s * Math.sin(psi), 0.01 * u);
      // Se abre desde el corte: lo cercano al corte se aplana primero.
      const local = THREE.MathUtils.clamp(openP * 1.6 - Math.abs(u - 0.5) * 0.6 + 0.0, 0, 1);
      const e = local * local * (3 - 2 * local);
      const v = onCone.lerp(flat, e);
      pos.push(v.x, v.y, v.z);
      uv.push(u, 1 - j / SEG_S);
    }
  }
  const index = [];
  for (let j = 0; j < SEG_S; j++)
    for (let i = 0; i < SEG_A; i++) {
      const a = j * (SEG_A + 1) + i;
      const b = a + SEG_A + 1;
      index.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(index);
  geo.computeVertexNormals();
  return { geo, g, phi, apex };
}

let hatTexture;
function partyHat() {
  if (hatTexture) return hatTexture;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 64;
  const c = canvas.getContext("2d");
  c.fillStyle = "#fbbf24";
  c.fillRect(0, 0, 512, 64);
  c.fillStyle = "#3b82f6";
  for (let i = 0; i < 8; i++) c.fillRect(i * 64 + 10, 0, 24, 64);
  hatTexture = new THREE.CanvasTexture(canvas);
  hatTexture.colorSpace = THREE.SRGBColorSpace;
  return hatTexture;
}

export function Line3D({ from, to, color, width = 0.06, dashed = false }) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const len = a.distanceTo(b);
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  if (!dashed)
    return (
      <mesh position={mid} quaternion={quat}>
        <cylinderGeometry args={[width, width, len, 12]} />
        <meshStandardMaterial color={color} />
      </mesh>
    );
  const n = Math.max(2, Math.round(len / 0.35));
  return Array.from({ length: n }, (_, i) => {
    const p0 = a.clone().lerp(b, i / n);
    const p1 = a.clone().lerp(b, (i + 0.55) / n);
    return <Line3D key={i} from={p0.toArray()} to={p1.toArray()} color={color} width={width * 0.8} />;
  });
}

export function Cone3D({ prev, cur, t, area }) {
  const same = prev?.type === "cone3d";
  const p = same ? progress(t) : 1;
  const mix = (k, d) => lerp(same ? prev[k] ?? d : cur[k] ?? d, cur[k] ?? d, p);
  const r = cur.r ?? 3;
  const h = cur.h ?? 4;
  // Abrir el gorro y bajar la tapa van lento (~2 s): es lo que hay que mirar.
  const slow = same ? ease(t, 4, 70) : 1;
  const mixSlow = (k, d) => lerp(same ? prev[k] ?? d : cur[k] ?? d, cur[k] ?? d, slow);
  const openP = mixSlow("open", 0);
  const netP = mixSlow("net", 0);
  const show = new Set(cur.show ?? []);
  const was = new Set(same ? prev.show ?? [] : []);
  const fade = (k) => (show.has(k) ? (was.has(k) ? 1 : ease(t, 8, 22)) : was.has(k) ? 1 - ease(t, 0, 10) : 0);
  const S = 0.62; // escala de la escena
  const { geo, g, phi } = useMemo(() => coneSurface(r, h, openP), [r, h, openP]);
  const labelText = { g: "g", r: "r", h: "h", arc: "2πr", ...(cur.labels ?? {}) };
  // Tapa: en el cono está horizontal abajo; en la red, vertical bajo el arco.
  const capY = lerp(0, h - g - r, netP);
  const capRot = lerp(-Math.PI / 2, 0, netP);
  const capZ = lerp(0, 0.02, netP);
  const cut = [0, -h / 2, 0];
  const labels = [
    { at: [r * 0.5 * S + 0.2, (h * 0.5) * S + 0.35, r * 0.5 * S], text: labelText.g, o: fade("g") * (1 - openP), color: C.red },
    { at: [0.12, h * 0.5 * S, 0.1], text: labelText.g, o: fade("g") * openP * (1 - netP * 0) * (openP > 0.95 ? 1 : 0), color: C.red, plain: true },
    { at: [(r * 0.5) * S, (capY + 0.4) * S, (capZ + 0.1) * S + (1 - netP) * 0.3], text: labelText.r, o: fade("r"), color: C.blue },
    { at: [-0.35, h * 0.5 * S, 0], text: labelText.h, o: fade("h") * (1 - openP), color: C.green },
    { at: [0, (h - g - 0.55) * S, 0.1], text: labelText.arc, o: fade("arc") * openP, color: C.amberDark },
  ];
  // Encuadre: el cono cerrado, el sector abierto o la red completa (con tapa).
  const sectorW = phi >= Math.PI ? 2 * g : 2 * g * Math.sin(phi / 2);
  const boxW = lerp(2 * r, sectorW, openP) * S;
  const boxH = (lerp(h, g, openP) + netP * 2 * r) * S;
  const centerY = (lerp(h / 2, h - g / 2, openP) - netP * r) * S;
  const view = {
    target: [0, centerY, 0],
    yaw: lerp(0.5, 0.0, openP) + drift(t, 0.08),
    pitch: lerp(0.38, 0.04, openP),
    dist: fit(boxW, boxH, area, 1.25),
  };
  // La tapa se ve en el cono cerrado y en la red; mientras se abre, se esconde.
  const capO = Math.max(1 - openP, netP);
  const cutEdge = [0, 0, r]; // punto de la base donde está el corte (mira a la cámara)
  return (
    <Stage3D area={area} view={view} labels={labels}>
      <group scale={S}>
        <mesh geometry={geo}>
          <meshStandardMaterial map={partyHat()} side={THREE.DoubleSide} roughness={0.6} />
        </mesh>
        {capO > 0.01 && (
          <mesh position={[0, capY, capZ]} rotation={[capRot, 0, 0]}>
            <circleGeometry args={[r, 64]} />
            <meshStandardMaterial color="#93c5fd" side={THREE.DoubleSide} transparent opacity={capO} />
          </mesh>
        )}
        {fade("cut") > 0.01 && openP < 0.05 && <Line3D from={[0, h, 0]} to={cutEdge} color={C.red} width={0.07} />}
        {fade("h") > 0.01 && openP < 0.5 && <Line3D from={[0, h, 0]} to={[0, 0.02, 0]} color={C.green} width={0.05} dashed />}
        {fade("r") > 0.01 && (
          <group position={[0, capY, capZ]} rotation={[capRot + Math.PI / 2, 0, 0]}>
            <Line3D from={[0, 0, 0.02]} to={[r, 0, 0.02]} color={C.blue} width={0.06} />
          </group>
        )}
        {fade("g") > 0.01 && openP > 0.95 && <Line3D from={[0, h, 0.03]} to={[g * Math.cos(-Math.PI / 2 - phi / 2), h + g * Math.sin(-Math.PI / 2 - phi / 2), 0.03]} color={C.red} width={0.06} />}
        {cut && null}
      </group>
    </Stage3D>
  );
}

// ------------------------------------------------- la recta como una escalera

// cur: { m, n, from, steps, points: [[x,y]], show: ["line","steps","ball",
// "rise","run","n","points"], x: [min,max], y: [min,max], rise, run }
export function Slope3D({ prev, cur, t, beat, area }) {
  const same = prev?.type === "slope3d";
  const p = same ? progress(t) : 1;
  const mix = (k, d) => lerp(same ? prev[k] ?? d : cur[k] ?? d, cur[k] ?? d, p);
  const m = mix("m", 1);
  const n = mix("n", 0);
  const [x0, x1] = cur.x ?? [-1, 5];
  const [y0, y1] = cur.y ?? [-2, 12];
  const BW = 9; // ancho del tablero en la escena
  const BH = 5.6;
  const sx = BW / (x1 - x0);
  const sy = BH / (y1 - y0);
  const X = (x) => (x - x0) * sx - BW / 2;
  const Y = (y) => (y - y0) * sy - BH / 2;
  const show = new Set(cur.show ?? []);
  const was = new Set(same ? prev.show ?? [] : []);
  const fade = (k) => (show.has(k) ? (was.has(k) ? 1 : ease(t, 8, 22)) : was.has(k) ? 1 - ease(t, 0, 10) : 0);
  const speak = beat?.speak ?? 90;
  const from = cur.from ?? 0;
  const steps = cur.steps ?? 3;
  const meshes = [];
  // Tablero (plano cartesiano) con cuadrícula.
  meshes.push(
    <mesh key="board" position={[0, 0, -0.06]}>
      <planeGeometry args={[BW + 0.6, BH + 0.6]} />
      <meshStandardMaterial map={gridTexture("#ffffff", x1 - x0, y1 - y0, "rgba(100,116,139,0.35)")} />
    </mesh>,
  );
  meshes.push(<Line3D key="ax" from={[X(x0) - 0.2, Y(0), 0]} to={[X(x1) + 0.2, Y(0), 0]} color={C.ink} width={0.025} />);
  meshes.push(<Line3D key="ay" from={[X(0), Y(y0) - 0.2, 0]} to={[X(0), Y(y1) + 0.2, 0]} color={C.ink} width={0.025} />);
  // Peldaños: bloques sólidos que salen del tablero. Cada uno avanza 1 (la
  // huella, azul) y el siguiente sube m (el borde, verde; rojo si baja).
  const stepO = fade("steps");
  const corners = Array.from({ length: steps + 1 }, (_, k) => m * (from + k) + n);
  const base = Math.min(...corners) - 1;
  const DEPTH = 0.7;
  for (let k = 0; k < steps; k++) {
    const xs = from + k;
    const appear = stepO * (show.has("steps") && !was.has("steps") ? stagger(t, k, steps, speak) : 1);
    if (appear < 0.01) continue;
    const yA = m * xs + n;
    const rise = m * 1;
    const top = Math.max(yA, yA + rise);
    const bottom = Math.min(yA, yA + rise);
    const blockH = (yA - base) * sy;
    meshes.push(
      <mesh key={`block${k}`} position={[X(xs + 0.5), Y(base) + (blockH * appear) / 2, DEPTH / 2]} scale={[1, appear, 1]}>
        <boxGeometry args={[sx * 0.98, Math.max(0.02, blockH), DEPTH]} />
        <meshStandardMaterial color="#dbeafe" roughness={0.8} transparent opacity={0.92 * appear} />
      </mesh>,
      <mesh key={`run${k}`} position={[X(xs + 0.5), Y(base) + blockH * appear, DEPTH / 2]} scale={[1, 1, 1]}>
        <boxGeometry args={[sx, 0.07, DEPTH + 0.02]} />
        <meshStandardMaterial color="#60a5fa" transparent opacity={appear} />
      </mesh>,
      <mesh key={`rise${k}`} position={[X(xs + 1), (Y(top) + Y(bottom)) / 2, DEPTH + 0.01]} scale={[1, appear, 1]}>
        <boxGeometry args={[0.09, Math.max(0.05, Math.abs(rise) * sy), 0.04]} />
        <meshStandardMaterial color={rise >= 0 ? "#22c55e" : "#ef4444"} transparent opacity={appear} />
      </mesh>,
    );
  }
  // La recta.
  const lineO = fade("line");
  if (lineO > 0.01) {
    const xa = x0;
    const xb = x1;
    const clampY = (x) => Math.min(y1, Math.max(y0, m * x + n));
    const xsA = m === 0 ? xa : Math.max(xa, Math.min(xb, ((m > 0 ? y0 : y1) - n) / m));
    const xsB = m === 0 ? xb : Math.max(xa, Math.min(xb, ((m > 0 ? y1 : y0) - n) / m));
    const reveal = show.has("line") && !was.has("line") ? ease(t, 6, 30) : 1;
    const xe = lerp(xsA, xsB, reveal);
    meshes.push(<Line3D key="line" from={[X(xsA), Y(clampY(xsA)), 0.12]} to={[X(xe), Y(clampY(xe)), 0.12]} color={C.blue} width={0.07} />);
  }
  // La bolita sube la escalera durante la frase.
  if (show.has("ball")) {
    const q = interpolate(t, [10, Math.max(20, speak)], [0, steps], clamp01);
    const k = Math.min(steps - 1, Math.floor(q));
    const f = q - k;
    const xs = from + k;
    const yA = m * xs + n;
    // Primero avanza (mitad del tiempo), luego sube.
    const bx = xs + Math.min(1, f * 2);
    const by = yA + m * Math.max(0, f * 2 - 1);
    meshes.push(
      <mesh key="ball" position={[X(bx), Y(by) + 0.24, DEPTH / 2]}>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial color={C.amber} roughness={0.4} />
      </mesh>,
    );
  }
  const labels = [];
  for (const [i, [px, py]] of (cur.points ?? []).entries()) {
    const o = fade("points") * (show.has("points") && !was.has("points") ? stagger(t, i, (cur.points ?? []).length, speak) : 1);
    meshes.push(
      <mesh key={`pt${i}`} position={[X(px), Y(py), 0.2]} scale={0.6 + 0.4 * o}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshStandardMaterial color={C.red} transparent opacity={o} />
      </mesh>,
    );
    labels.push({ at: [X(px) + 0.15, Y(py) + 0.42, 0.2], text: `(${px}, ${py})`.replace(/-/g, "−"), o, size: 32 });
  }
  if (cur.rise) labels.push({ at: [X(from + steps) + 0.55, Y(m * (from + steps / 2) + n), 0.3], text: cur.rise, o: fade("rise"), color: C.green, size: 34 });
  if (cur.run) labels.push({ at: [X(from + steps / 2), Y(m * from + n) - 0.42, 0.3], text: cur.run, o: fade("run"), color: C.blue, size: 34 });
  if (show.has("n") || was.has("n")) {
    const o = fade("n");
    meshes.push(
      <mesh key="n" position={[X(0), Y(n), 0.22]} scale={0.6 + 0.4 * o}>
        <sphereGeometry args={[0.15, 20, 20]} />
        <meshStandardMaterial color={C.green} transparent opacity={o} />
      </mesh>,
    );
    labels.push({ at: [X(0) - 0.85, Y(n), 0.3], text: cur.nLabel ?? `n = ${String(Math.round(n * 100) / 100).replace("-", "−")}`, o, color: C.green, size: 34 });
  }
  const view = { target: [0, 0, 0.3], yaw: -0.36 + drift(t, 0.1), pitch: 0.16, dist: fit(BW + 0.8, BH + 0.8, area, 1.12) };
  return (
    <Stage3D area={area} view={view} labels={labels}>
      {meshes}
    </Stage3D>
  );
}
