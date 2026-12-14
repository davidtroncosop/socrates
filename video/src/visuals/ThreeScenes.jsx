import { useEffect, useLayoutEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { C, ease, lerp } from "../anim.js";
import { LEAD } from "../timeline.js";

const W = 1920;
const H = 1080;

const during = (t, beat, share = 0.72) => ease(t, LEAD, LEAD + Math.max(24, (beat?.speak ?? 55) * share));

function disposeObject(root) {
  root.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
      else obj.material.dispose();
    }
  });
}

function createStudioScene() {
  const scene = new THREE.Scene();

  // Iluminación de estudio clara acorde a la estética editorial de Socatres (#f8fafc)
  const hemi = new THREE.HemisphereLight(0xffffff, 0xdbeafe, 1.3);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xffffff, 1.35);
  key.position.set(7, 13, 9);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 35;
  key.shadow.camera.left = -9;
  key.shadow.camera.right = 9;
  key.shadow.camera.top = 7;
  key.shadow.camera.bottom = -7;
  key.shadow.bias = -0.0008;
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x93c5fd, 0.85);
  rim.position.set(-9, 6, -7);
  scene.add(rim);

  const fill = new THREE.DirectionalLight(0xfef3c7, 0.5);
  fill.position.set(5, 2, -8);
  scene.add(fill);

  // Plano receptor de sombra suave
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 20),
    new THREE.ShadowMaterial({ opacity: 0.13, color: 0x0f172a }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.55;
  floor.receiveShadow = true;
  scene.add(floor);

  return scene;
}

// Materiales reutilizables (estética cristal translúcido + líquidos vibrantes)
function makeGlassMat(opacity = 0.22) {
  return new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    transparent: true,
    opacity,
    roughness: 0.08,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
}

function makeLiquidMat(hex, emissiveHex, opacity = 0.86, boost = false) {
  return new THREE.MeshPhysicalMaterial({
    color: hex,
    emissive: emissiveHex,
    emissiveIntensity: boost ? 0.28 : 0.1,
    transparent: true,
    opacity,
    roughness: 0.14,
    metalness: 0.02,
    clearcoat: 0.85,
    clearcoatRoughness: 0.1,
  });
}

function makeRimMat(hex = 0x1e293b, opacity = 0.78) {
  return new THREE.MeshStandardMaterial({
    color: hex,
    transparent: opacity < 1,
    opacity,
    roughness: 0.35,
    metalness: 0.25,
  });
}

// Proyecta un punto 3D a coordenadas 2D de la composición 1920x1080
function projectTo2D(vec, camera) {
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();
  const v = vec.clone().project(camera);
  return {
    x: ((v.x + 1) / 2) * W,
    y: ((1 - v.y) / 2) * H,
  };
}

// Cilindro de cristal con capas de líquido azul (inferior) y ámbar (superior) + marcas de tercios
function buildGlassCylinder({
  radius = 1.05,
  height = 2.4,
  blueFrac = 0,
  amberFrac = 0,
  redFrac = 0,
  thirds = true,
  highlightBlue = false,
  highlightAmber = false,
  highlightShell = false,
}) {
  const group = new THREE.Group();
  const baseY = 0;

  // Líquido rojo (para el contraste "1/2 incorrecto")
  if (redFrac > 0.005) {
    const lh = height * Math.min(1, redFrac);
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.955, radius * 0.955, lh, 48),
      makeLiquidMat(0xef4444, 0x991b1b, 0.82),
    );
    body.position.y = baseY + lh / 2 + 0.01;
    body.castShadow = true;
    group.add(body);

    const meniscus = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.955, 48),
      new THREE.MeshBasicMaterial({ color: 0xfca5a5, side: THREE.DoubleSide }),
    );
    meniscus.rotation.x = -Math.PI / 2;
    meniscus.position.y = baseY + lh + 0.015;
    group.add(meniscus);
  }

  // Líquido azul inferior
  const clampedBlue = Math.max(0, Math.min(1, blueFrac));
  const blueH = height * clampedBlue;
  if (blueH > 0.01) {
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.955, radius * 0.955, blueH, 48),
      makeLiquidMat(highlightBlue ? 0x145ce6 : 0x2563eb, 0x1d4ed8, highlightBlue ? 0.92 : 0.84, highlightBlue),
    );
    body.position.y = baseY + blueH / 2 + 0.01;
    body.castShadow = true;
    group.add(body);

    const meniscus = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.955, 48),
      new THREE.MeshBasicMaterial({ color: 0x60a5fa, side: THREE.DoubleSide }),
    );
    meniscus.rotation.x = -Math.PI / 2;
    meniscus.position.y = baseY + blueH + 0.014;
    group.add(meniscus);
  }

  // Líquido ámbar superior
  const clampedAmber = Math.max(0, Math.min(1 - clampedBlue, amberFrac));
  const amberH = height * clampedAmber;
  if (amberH > 0.01) {
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.955, radius * 0.955, amberH, 48),
      makeLiquidMat(highlightAmber ? 0xf59e0b : 0xf59e0b, 0xb45309, highlightAmber ? 0.94 : 0.85, highlightAmber),
    );
    body.position.y = baseY + blueH + amberH / 2 + 0.012;
    body.castShadow = true;
    group.add(body);

    const meniscus = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.955, 48),
      new THREE.MeshBasicMaterial({ color: 0xfde68a, side: THREE.DoubleSide }),
    );
    meniscus.rotation.x = -Math.PI / 2;
    meniscus.position.y = baseY + blueH + amberH + 0.016;
    group.add(meniscus);
  }

  // Marcas de tercios (anillos finos alrededor del vidrio)
  if (thirds) {
    for (const k of [1, 2]) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.01, 0.016, 12, 64),
        makeRimMat(0x475569, 0.55),
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = baseY + (height * k) / 3;
      group.add(ring);
    }
  }

  // Pared de cristal translúcido (abierta arriba)
  const wall = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, height, 48, 1, true),
    makeGlassMat(highlightShell ? 0.32 : 0.2),
  );
  wall.position.y = baseY + height / 2;
  wall.renderOrder = 3;
  group.add(wall);

  // Base de cristal
  const baseDisc = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 48),
    makeGlassMat(0.32),
  );
  baseDisc.rotation.x = -Math.PI / 2;
  baseDisc.position.y = baseY + 0.005;
  baseDisc.receiveShadow = true;
  group.add(baseDisc);

  // Aros superior e inferior nítidos
  const rimColor = highlightShell ? 0x145ce6 : 0x1e293b;
  for (const ry of [baseY, baseY + height]) {
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.032, 16, 64),
      makeRimMat(rimColor, 0.9),
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = ry;
    group.add(rim);
  }

  return group;
}

// Cono de cristal con punta abajo (como copa medidora) y nivel de líquido
function buildGlassCone({ radius = 1.05, height = 2.4, fillFrac = 1, liquidHex = 0x2563eb, emissiveHex = 0x1d4ed8, tipDown = true }) {
  const group = new THREE.Group();
  const f = Math.max(0, Math.min(1, fillFrac));

  if (f > 0.01) {
    // En un cono, la altura del líquido proporcional al volumen f es f^(1/3)
    const hRatio = Math.cbrt(f);
    const lh = height * hRatio;
    const lr = radius * hRatio * 0.94;
    const liqGeo = tipDown
      ? new THREE.CylinderGeometry(lr, 0.01, lh, 48)
      : new THREE.CylinderGeometry(0.01, lr, lh, 48);
    const liq = new THREE.Mesh(liqGeo, makeLiquidMat(liquidHex, emissiveHex, 0.86));
    liq.position.y = lh / 2 + 0.01;
    liq.castShadow = true;
    group.add(liq);

    if (tipDown) {
      const top = new THREE.Mesh(
        new THREE.CircleGeometry(lr, 48),
        new THREE.MeshBasicMaterial({ color: liquidHex === 0x2563eb ? 0x60a5fa : 0xfde68a, side: THREE.DoubleSide }),
      );
      top.rotation.x = -Math.PI / 2;
      top.position.y = lh + 0.014;
      group.add(top);
    }
  }

  const shellGeo = tipDown
    ? new THREE.CylinderGeometry(radius, 0.008, height, 48, 1, true)
    : new THREE.CylinderGeometry(0.008, radius, height, 48, 1, true);
  const shell = new THREE.Mesh(shellGeo, makeGlassMat(0.22));
  shell.position.y = height / 2;
  shell.castShadow = true;
  shell.renderOrder = 3;
  group.add(shell);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(radius, 0.032, 16, 64),
    makeRimMat(0x1e293b, 0.9),
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = tipDown ? height : 0;
  group.add(rim);

  return group;
}

// Esfera de cristal con líquido azul (con corte suave según fillFrac)
function buildGlassSphere({ radius = 1.1, fillFrac = 1 }) {
  const group = new THREE.Group();
  const f = Math.max(0, Math.min(1, fillFrac));

  if (f > 0.02) {
    // Aproximación limpia: casquete esférico desde el polo sur hasta theta = PI * f
    const thetaLength = Math.PI * Math.min(0.98, Math.max(0.05, f));
    const liq = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 0.94, 48, 36, 0, Math.PI * 2, Math.PI - thetaLength, thetaLength),
      makeLiquidMat(0x2563eb, 0x1d4ed8, 0.86),
    );
    liq.castShadow = true;
    group.add(liq);

    if (f < 0.96) {
      const yCut = -radius * 0.94 * Math.cos(thetaLength);
      const rCut = radius * 0.94 * Math.sin(thetaLength);
      const disc = new THREE.Mesh(
        new THREE.CircleGeometry(rCut, 48),
        new THREE.MeshBasicMaterial({ color: 0x60a5fa, side: THREE.DoubleSide }),
      );
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = yCut;
      group.add(disc);
    }
  }

  const glass = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 48, 36),
    makeGlassMat(0.22),
  );
  glass.renderOrder = 3;
  group.add(glass);

  // Ecuador sutil para acentuar volumen 3D
  const eq = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 1.005, 0.018, 12, 64),
    makeRimMat(0x1e293b, 0.45),
  );
  eq.rotation.x = Math.PI / 2;
  group.add(eq);

  return group;
}

// Doble cono (reloj de arena) de Arquímedes con jugo amarillo
function buildTwinCones({ radius = 1.1, fillFrac = 1 }) {
  const group = new THREE.Group();
  const halfH = radius; // altura total = 2r

  const topCone = buildGlassCone({
    radius,
    height: halfH,
    fillFrac: Math.max(0, Math.min(1, (fillFrac - 0.5) * 2)),
    liquidHex: 0xf59e0b,
    emissiveHex: 0xb45309,
    tipDown: true,
  });
  topCone.position.y = 0;
  group.add(topCone);

  const botCone = buildGlassCone({
    radius,
    height: halfH,
    fillFrac: Math.max(0, Math.min(1, fillFrac * 2)),
    liquidHex: 0xf59e0b,
    emissiveHex: 0xb45309,
    tipDown: false,
  });
  botCone.position.y = -halfH;
  group.add(botCone);

  return group;
}

// Chorro de líquido en arco parabólico 3D
function buildStream(start, ctrl, end, hex, radius = 0.09) {
  const curve = new THREE.QuadraticBezierCurve3(start, ctrl, end);
  const geo = new THREE.TubeGeometry(curve, 24, radius, 12, false);
  const mat = makeLiquidMat(hex, hex, 0.88, true);
  return new THREE.Mesh(geo, mat);
}

// Hook compartido: administra un WebGLRenderer determinista por cuadro
function useThreeRenderer(renderFrame, deps) {
  const canvasRef = useRef(null);
  const rendererRef = useRef(null);
  const [overlay, setOverlay] = useState(null);

  useEffect(() => {
    return () => {
      if (rendererRef.current) {
        rendererRef.current.forceContextLoss();
        rendererRef.current.dispose();
        rendererRef.current = null;
      }
    };
  }, []);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!rendererRef.current) {
      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true,
      });
      renderer.setSize(W, H, false);
      renderer.setPixelRatio(1);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      rendererRef.current = renderer;
    }
    const renderer = rendererRef.current;
    const scene = createStudioScene();
    const camera = new THREE.PerspectiveCamera(34, W / H, 0.1, 60);
    const data = renderFrame(scene, camera);
    renderer.render(scene, camera);
    const gl = renderer.getContext();
    if (gl) gl.finish();
    disposeObject(scene);
    setOverlay(data ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { canvasRef, overlay };
}

function CalloutPill({ x, y, text, sub, color = C.ink, bg = C.surface, border = C.soft, align = "center" }) {
  const anchor = align === "left" ? "start" : align === "right" ? "end" : "middle";
  const w = Math.max(130, Math.max(text.length * 19, (sub?.length ?? 0) * 14.5) + 52);
  const bx = align === "left" ? x : align === "right" ? x - w : x - w / 2;
  return (
    <g>
      <rect x={bx} y={y - 30} width={w} height={sub ? 84 : 56} rx={16} fill={bg} stroke={border} strokeWidth={2.5} filter="url(#pill-shadow)" />
      <text x={align === "left" ? x + 22 : align === "right" ? x - 22 : x} y={y + 8} textAnchor={anchor} fontSize={32} fontWeight={800} fill={color}>
        {text}
      </text>
      {sub && (
        <text x={align === "left" ? x + 22 : align === "right" ? x - 22 : x} y={y + 40} textAnchor={anchor} fontSize={24} fontWeight={700} fill={C.muted}>
          {sub}
        </text>
      )}
    </g>
  );
}

// ============================================================================
// 1. ThreePouring3D: Escenas 3D reales para "cono" y "esfera" (Arquímedes)
// ============================================================================
export function ThreePouring3D({ prev, cur, t, beat }) {
  const frame = useCurrentFrame();
  const p = during(t, beat, 0.72);
  const drift = Math.sin(frame * 0.025) * 0.14;
  const hasEq = Boolean(beat?.eq);

  const { canvasRef, overlay } = useThreeRenderer(
    (scene, camera) => {
      const lookY = hasEq ? 0.15 : -0.15;
      camera.position.set(drift * 2.0, 2.35, hasEq ? 12.2 : 11.8);
      camera.lookAt(0, lookY, 0);

      // ----- ESCENA A: 3 Conos llenan 1 Cilindro (lección "cono") -----
      if (cur.scene === "cones3") {
        const R = 1.02;
        const CH = 2.35;
        const floorY = -1.55;

        if (cur.stage === "compare") {
          camera.position.set(drift * 1.4, 2.1, 12.2);
          camera.lookAt(0, -0.1, 0);

          const wrongCyl = buildGlassCylinder({ radius: R, height: CH, redFrac: 0.5, thirds: false });
          wrongCyl.position.set(-2.5, floorY, 0);
          scene.add(wrongCyl);

          const rightCyl = buildGlassCylinder({ radius: R, height: CH, blueFrac: 1 / 3, thirds: true, highlightBlue: true });
          rightCyl.position.set(2.0, floorY, 0);
          scene.add(rightCyl);

          const miniCone = buildGlassCone({ radius: R * 0.65, height: CH * 0.65, fillFrac: 1, tipDown: true });
          miniCone.position.set(3.8, floorY, 0.2);
          scene.add(miniCone);

          return {
            mode: "cones3-compare",
            leftPos: projectTo2D(new THREE.Vector3(-2.5, floorY - 0.55, 0), camera),
            leftMid: projectTo2D(new THREE.Vector3(-2.5, floorY + CH * 0.5, 1.1), camera),
            rightPos: projectTo2D(new THREE.Vector3(2.3, floorY - 0.55, 0), camera),
            rightMid: projectTo2D(new THREE.Vector3(2.0, floorY + CH * 0.33, 1.1), camera),
          };
        }

        const prevPours = prev?.scene === "cones3" ? (prev.pours ?? 0) : 0;
        const targetPours = cur.pours ?? 0;

        let cylFrac = targetPours / 3;
        let coneFrac = 1;
        let conePos = new THREE.Vector3(-2.35, floorY, 0);
        let coneTilt = 0;
        let pouring = false;
        let pourIndex = targetPours;

        if (targetPours === 0) {
          cylFrac = 0;
          coneFrac = 1;
          // Sutil elevación de presentación
          conePos.y = floorY + Math.sin(frame * 0.04) * 0.04;
        } else if (targetPours === 1 && prevPours === 0) {
          // 1er trasvase animado: sube -> vierte -> vuelve
          const moveIn = ease(t, LEAD, LEAD + 18);
          const pourP = ease(t, LEAD + 16, LEAD + 52);
          const moveOut = ease(t, LEAD + 54, LEAD + 70);
          const active = moveIn * (1 - moveOut);
          conePos.set(lerp(-2.35, 0.45, active), lerp(floorY, floorY + 2.55, active), 0);
          coneTilt = -1.25 * active;
          coneFrac = 1 - pourP;
          cylFrac = lerp(0, 1 / 3, pourP);
          pouring = pourP > 0.04 && pourP < 0.96;
          pourIndex = 1;
        } else if (targetPours === 3) {
          // 2do y 3er trasvase en secuencia dentro del beat
          const mid = LEAD + Math.max(24, (beat?.speak ?? 60) * 0.46);
          const end = LEAD + Math.max(46, (beat?.speak ?? 60) * 0.88);
          if (t < mid) {
            const local = ease(t, LEAD, mid);
            const active = Math.sin(local * Math.PI);
            conePos.set(lerp(-2.35, 0.45, active), lerp(floorY, floorY + 2.55, active), 0);
            coneTilt = -1.25 * active;
            coneFrac = 1 - local;
            cylFrac = lerp(1 / 3, 2 / 3, local);
            pouring = local > 0.1 && local < 0.9;
            pourIndex = 2;
          } else {
            const local = ease(t, mid, end);
            const active = Math.sin(local * Math.PI);
            conePos.set(lerp(-2.35, 0.45, active), lerp(floorY, floorY + 2.55, active), 0);
            coneTilt = -1.25 * active;
            coneFrac = 1 - local;
            cylFrac = lerp(2 / 3, 1, local);
            pouring = local > 0.1 && local < 0.9;
            pourIndex = 3;
          }
        }

        const cone = buildGlassCone({ radius: R, height: CH, fillFrac: coneFrac, tipDown: true });
        cone.position.copy(conePos);
        cone.rotation.z = coneTilt;
        scene.add(cone);

        const cyl = buildGlassCylinder({
          radius: R,
          height: CH,
          blueFrac: cylFrac,
          thirds: true,
          highlightBlue: cylFrac > 0.95,
        });
        cyl.position.set(1.95, floorY, 0);
        scene.add(cyl);

        if (pouring) {
          const stream = buildStream(
            new THREE.Vector3(1.45, floorY + CH + 0.55, 0),
            new THREE.Vector3(1.88, floorY + CH + 0.32, 0),
            new THREE.Vector3(1.95, floorY + Math.max(0.15, CH * cylFrac), 0),
            0x3b82f6,
            0.095,
          );
          scene.add(stream);
        }

        return {
          mode: "cones3",
          cylFrac,
          pourIndex,
          coneLabel: projectTo2D(new THREE.Vector3(-2.35, floorY - 0.42, 0), camera),
          cylLabel: projectTo2D(new THREE.Vector3(1.95, floorY - 0.42, 0), camera),
          third1: projectTo2D(new THREE.Vector3(3.35, floorY + CH / 3, 0), camera),
          third2: projectTo2D(new THREE.Vector3(3.35, floorY + (2 * CH) / 3, 0), camera),
          third3: projectTo2D(new THREE.Vector3(3.35, floorY + CH, 0), camera),
        };
      }

      // ----- ESCENA B: Arquímedes (Esfera + 2 Conos = Cilindro) -----
      const R = 1.05;
      const CH = 2 * R;
      const floorY = -1.55;
      const stage = cur.stage ?? "containers";

      if (stage === "containers") {
        camera.position.set(drift * 2.2, 2.15, 12.2);
        camera.lookAt(0, -0.15, 0);

        const sphere = buildGlassSphere({ radius: R, fillFrac: 1 });
        sphere.position.set(-3.45, floorY + R, 0);
        scene.add(sphere);

        const cyl = buildGlassCylinder({ radius: R, height: CH, blueFrac: 0, amberFrac: 0, thirds: true });
        cyl.position.set(0, floorY, 0);
        scene.add(cyl);

        const twin = buildTwinCones({ radius: R, fillFrac: 1 });
        twin.position.set(3.45, floorY + R, 0);
        scene.add(twin);

        return {
          mode: "arch-containers",
          pSphere: projectTo2D(new THREE.Vector3(-3.45, floorY - 0.55, 0), camera),
          pCyl: projectTo2D(new THREE.Vector3(0, floorY - 0.55, 0), camera),
          pCones: projectTo2D(new THREE.Vector3(3.45, floorY - 0.55, 0), camera),
          topH: projectTo2D(new THREE.Vector3(4.9, floorY + CH, 0), camera),
          botH: projectTo2D(new THREE.Vector3(4.9, floorY, 0), camera),
        };
      }

      if (stage === "pour") {
        camera.position.set(drift * 1.6, 2.25, 13.0);
        camera.lookAt(0, 0.05, 0);

        const moveIn = ease(t, LEAD, LEAD + 18);
        const pourP = ease(t, LEAD + 14, LEAD + Math.max(44, (beat?.speak ?? 70) * 0.72));
        const active = moveIn;

        const sphere = buildGlassSphere({ radius: R, fillFrac: 1 - pourP });
        sphere.position.set(lerp(-3.45, -2.1, active), lerp(floorY + R, floorY + CH + 0.65, active), 0);
        sphere.rotation.z = -0.52 * active;
        scene.add(sphere);

        const twin = buildTwinCones({ radius: R, fillFrac: 1 - pourP });
        twin.position.set(lerp(3.45, 2.1, active), lerp(floorY + R, floorY + CH + 0.65, active), 0);
        twin.rotation.z = 0.52 * active;
        scene.add(twin);

        const blueF = (2 / 3) * pourP;
        const amberF = (1 / 3) * pourP;
        const cyl = buildGlassCylinder({
          radius: R,
          height: CH,
          blueFrac: blueF,
          amberFrac: amberF,
          thirds: true,
          highlightBlue: pourP > 0.9,
        });
        cyl.position.set(0, floorY, 0);
        scene.add(cyl);

        if (pourP > 0.04 && pourP < 0.96) {
          scene.add(
            buildStream(
              new THREE.Vector3(-1.35, floorY + CH + 0.3, 0),
              new THREE.Vector3(-0.55, floorY + CH + 0.25, 0),
              new THREE.Vector3(-0.22, floorY + Math.max(0.15, CH * blueF), 0),
              0x3b82f6,
              0.09,
            ),
          );
          scene.add(
            buildStream(
              new THREE.Vector3(1.35, floorY + CH + 0.3, 0),
              new THREE.Vector3(0.55, floorY + CH + 0.25, 0),
              new THREE.Vector3(0.22, floorY + Math.max(0.25, CH * (blueF + amberF)), 0),
              0xf59e0b,
              0.085,
            ),
          );
        }

        return {
          mode: "arch-pour",
          pourP,
          pCyl: projectTo2D(new THREE.Vector3(0, floorY - 0.55, 0), camera),
        };
      }

      // stage === "equation"
      const step = cur.step ?? "full";
      camera.position.set(drift * 1.4, 2.15, 12.2);
      camera.lookAt(0, 0.05, 0);

      const cyl = buildGlassCylinder({
        radius: 1.2,
        height: 2.4,
        blueFrac: 2 / 3,
        amberFrac: 1 / 3,
        thirds: true,
        highlightShell: step === "cylinder",
        highlightAmber: step === "cones",
        highlightBlue: step === "sphere" || step === "full",
      });
      cyl.position.set(-2.95, floorY + 0.15, 0);
      cyl.rotation.y = frame * 0.012;
      scene.add(cyl);

      return {
        mode: "arch-eq",
        step,
        pCylBottom: projectTo2D(new THREE.Vector3(-2.95, floorY - 0.42, 0), camera),
        pBlueTag: projectTo2D(new THREE.Vector3(-4.45, floorY + 0.15 + (2.4 * 1) / 3, 0), camera),
        pAmberTag: projectTo2D(new THREE.Vector3(-4.45, floorY + 0.15 + (2.4 * 5) / 6, 0), camera),
      };
    },
    [cur, prev, t, beat, frame],
  );

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ width: W, height: H, display: "block" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <filter id="pill-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.1" />
          </filter>
        </defs>

        {overlay?.mode === "cones3" && (
          <>
            <CalloutPill x={overlay.coneLabel.x} y={overlay.coneLabel.y} text="Cono" sub="radio r · alto h" color={C.blueDark} border="#bfdbfe" />
            <CalloutPill x={overlay.cylLabel.x} y={overlay.cylLabel.y} text="Cilindro" sub="misma base y altura" color={C.ink} />
            <text x={overlay.third1.x} y={overlay.third1.y + 10} fontSize={34} fontWeight={800} fill={overlay.cylFrac >= 0.3 ? C.blue : C.muted}>
              1/3
            </text>
            <text x={overlay.third2.x} y={overlay.third2.y + 10} fontSize={34} fontWeight={800} fill={overlay.cylFrac >= 0.64 ? C.blue : C.muted}>
              2/3
            </text>
            <text x={overlay.third3.x} y={overlay.third3.y + 10} fontSize={34} fontWeight={800} fill={overlay.cylFrac >= 0.96 ? C.green : C.muted}>
              3/3 = 1
            </text>
          </>
        )}

        {overlay?.mode === "cones3-compare" && (
          <>
            <CalloutPill x={overlay.leftPos.x} y={overlay.leftPos.y} text="✗ No es la mitad (1/2)" color={C.red} bg={C.redSoft} border="#fecaca" />
            <CalloutPill x={overlay.rightPos.x} y={overlay.rightPos.y} text="✓ Es un tercio (1/3)" color={C.green} bg={C.greenSoft} border="#a7f3d0" />
          </>
        )}

        {overlay?.mode === "arch-containers" && (
          <>
            <CalloutPill x={overlay.pSphere.x} y={overlay.pSphere.y} text="Esfera azul" sub="radio r · alto 2r" color={C.blueDark} border="#bfdbfe" />
            <CalloutPill x={overlay.pCyl.x} y={overlay.pCyl.y} text="Cilindro vacío" sub="radio r · alto 2r" color={C.ink} />
            <CalloutPill x={overlay.pCones.x} y={overlay.pCones.y} text="2 Conos amarillos" sub="radio r · alto 2r" color={C.amberDark} border="#fde68a" />
            <line x1={overlay.topH.x} y1={overlay.topH.y} x2={overlay.botH.x} y2={overlay.botH.y} stroke={C.muted} strokeWidth={3} strokeDasharray="8 6" />
            <text x={overlay.topH.x + 18} y={(overlay.topH.y + overlay.botH.y) / 2 + 12} fontSize={34} fontWeight={800} fill={C.ink}>
              h = 2r
            </text>
          </>
        )}

        {overlay?.mode === "arch-pour" && (
          <CalloutPill
            x={overlay.pCyl.x}
            y={overlay.pCyl.y}
            text={overlay.pourP > 0.85 ? "Encajan exacto: 2/3 + 1/3 = 1 cilindro" : "Vaciando esfera + 2 conos al mismo tiempo…"}
            color={overlay.pourP > 0.85 ? C.green : C.blueDark}
            bg={overlay.pourP > 0.85 ? C.greenSoft : C.blueSoft}
            border={overlay.pourP > 0.85 ? "#a7f3d0" : "#bfdbfe"}
          />
        )}

        {overlay?.mode === "arch-eq" && (
          <>
            <CalloutPill x={overlay.pCylBottom.x} y={overlay.pCylBottom.y} text="Cilindro = 2πr³" sub="base πr² · alto 2r" color={C.ink} />
            <text x={overlay.pAmberTag.x} y={overlay.pAmberTag.y + 10} textAnchor="end" fontSize={34} fontWeight={800} fill={C.amberDark}>
              1/3 (2 conos)
            </text>
            <text x={overlay.pBlueTag.x} y={overlay.pBlueTag.y + 10} textAnchor="end" fontSize={34} fontWeight={800} fill={C.blueDark}>
              2/3 (esfera)
            </text>

            {/* Tarjetas de deducción a la derecha */}
            <g transform="translate(880, 310)">
              {[
                { key: "cylinder", title: "1. Cilindro completo", expr: "V = π·r² · 2r = 2πr³", color: C.ink, bg: C.surface, active: overlay.step === "cylinder" || overlay.step === "full" },
                { key: "cones", title: "2. Los 2 conos (amarillo)", expr: "Ocupan 1/3 del cilindro", color: C.amberDark, bg: C.amberSoft, active: overlay.step === "cones" || overlay.step === "full" },
                { key: "sphere", title: "3. La esfera (azul)", expr: "V = 2/3 · 2πr³ = 4/3 · π · r³", color: C.blueDark, bg: C.blueSoft, active: overlay.step === "sphere" || overlay.step === "full" },
              ].map((card, i) => {
                const isEmph = card.active;
                return (
                  <g key={card.key} transform={`translate(0, ${i * 172})`} opacity={isEmph ? 1 : 0.42}>
                    <rect
                      x={0}
                      y={0}
                      width={880}
                      height={146}
                      rx={26}
                      fill={isEmph ? card.bg : C.surface}
                      stroke={isEmph ? card.color : C.soft}
                      strokeWidth={isEmph ? 4 : 2.5}
                      filter="url(#pill-shadow)"
                    />
                    <text x={42} y={56} fontSize={30} fontWeight={700} fill={C.muted}>
                      {card.title}
                    </text>
                    <text x={42} y={114} fontSize={44} fontWeight={800} fill={card.color}>
                      {card.expr}
                    </text>
                  </g>
                );
              })}
            </g>
          </>
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// 2. ThreeSphereUnroll: Esfera 3D + Etiqueta cilíndrica que se desenrolla en 3D
// ============================================================================
function buildUnrollingSheet(radius, height, unroll) {
  // u in [0, 1] recorre la circunferencia completa 2*PI*r
  // Cuando unroll = 0: cilindro cerrado envuelto alrededor de la esfera
  // Cuando unroll = 1: rectángulo plano de ancho 2*PI*r y alto 2*r
  const segU = 64;
  const segV = 12;
  const geo = new THREE.BufferGeometry();
  const positions = [];
  const uvs = [];
  const indices = [];

  const arcLen = 2 * Math.PI * radius;
  const bend = Math.max(0.001, 1 - unroll);
  const effR = radius / bend;

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    const y = (v - 0.5) * height;
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const s = (u - 0.5) * arcLen;
      const theta = s / effR;
      const x = Math.sin(theta) * effR;
      const z = (Math.cos(theta) - 1) * effR + radius * bend;
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = a + (segU + 1);
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mat = new THREE.MeshPhysicalMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.1,
    transparent: true,
    opacity: 0.72,
    roughness: 0.25,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;

  // Borde perimetral nítido
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo, 35),
    new THREE.LineBasicMaterial({ color: 0x92400e }),
  );
  mesh.add(edges);
  return mesh;
}

export function ThreeSphereUnroll({ cur, t, beat }) {
  const frame = useCurrentFrame();
  const p = during(t, beat, 0.75);
  const stage = cur.stage ?? "wrap";

  const { canvasRef, overlay } = useThreeRenderer(
    (scene, camera) => {
      camera.position.set(Math.sin(frame * 0.025) * 0.4, 2.0, 12.6);
      camera.lookAt(0, 0.15, 0);
      const floorY = -1.55;

      if (stage === "wrap") {
        const R = 1.14;
        // Esfera azul a la izquierda
        const sphere = buildGlassSphere({ radius: R, fillFrac: 1 });
        sphere.position.set(lerp(0, -3.5, p), floorY + R + 0.4, 0);
        sphere.rotation.y = frame * 0.02;
        scene.add(sphere);

        // Etiqueta cilíndrica que se desenrolla en 3D hacia la derecha
        const sheet = buildUnrollingSheet(R * 1.03, 2 * R, p);
        sheet.position.set(lerp(0, 1.8, p), floorY + R + 0.4, 0);
        sheet.scale.setScalar(lerp(1, 0.65, p));
        scene.add(sheet);

        return {
          mode: "wrap",
          p,
          pSphere: projectTo2D(new THREE.Vector3(lerp(0, -3.5, p), floorY - 0.25, 0), camera),
          pSheetTop: projectTo2D(new THREE.Vector3(1.8, floorY + R + 0.4 + R * 0.65 + 0.35, 0), camera),
          pSheetRight: projectTo2D(new THREE.Vector3(1.8 + Math.PI * R * 0.65 + 0.28, floorY + R + 0.4, 0), camera),
          pSheetBottom: projectTo2D(new THREE.Vector3(1.8, floorY - 0.25, 0), camera),
        };
      }

      // stage === "four_circles": Esfera 3D + 4 discos circulares 3D (4 · πr²)
      const R = 1.12;
      const sphere = buildGlassSphere({ radius: R, fillFrac: 1 });
      sphere.position.set(-3.3, floorY + R + 0.45, 0);
      sphere.rotation.y = frame * 0.025;
      scene.add(sphere);

      const discR = 0.72;
      const centers = [
        [-0.25, 0.82],
        [1.55, 0.82],
        [-0.25, -0.82],
        [1.55, -0.82],
      ];
      centers.forEach(([cx, cy], idx) => {
        const local = ease(t, LEAD + idx * 7, LEAD + 22 + idx * 7);
        const disc = new THREE.Mesh(
          new THREE.CylinderGeometry(discR, discR, 0.13, 48),
          makeLiquidMat(0x2563eb, 0x1d4ed8, 0.88, true),
        );
        disc.rotation.x = Math.PI / 2 - 0.16;
        disc.rotation.z = Math.sin(frame * 0.03 + idx) * 0.08;
        disc.scale.setScalar(Math.max(0.01, local));
        disc.position.set(cx + 1.35, floorY + 1.85 + cy, 0);
        disc.castShadow = true;
        scene.add(disc);

        const rim = new THREE.Mesh(
          new THREE.TorusGeometry(discR, 0.032, 14, 48),
          makeRimMat(0xf59e0b, 0.95),
        );
        rim.rotation.x = Math.PI / 2;
        disc.add(rim);
      });

      return {
        mode: "four_circles",
        pSphere: projectTo2D(new THREE.Vector3(-3.3, floorY - 0.25, 0), camera),
        pCircles: projectTo2D(new THREE.Vector3(2.0, floorY - 0.25, 0), camera),
      };
    },
    [cur, t, beat, frame],
  );

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ width: W, height: H, display: "block" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <filter id="pill-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.1" />
          </filter>
        </defs>
        {overlay?.mode === "wrap" && (
          <>
            <CalloutPill x={overlay.pSphere.x} y={overlay.pSphere.y} text="Esfera (radio r)" color={C.blueDark} border="#bfdbfe" />
            {overlay.p > 0.35 && (
              <g opacity={Math.min(1, (overlay.p - 0.35) / 0.4)}>
                <text x={overlay.pSheetTop.x} y={overlay.pSheetTop.y} textAnchor="middle" fontSize={36} fontWeight={800} fill={C.amberDark}>
                  ancho = 2πr
                </text>
                <text x={overlay.pSheetRight.x} y={overlay.pSheetRight.y + 10} fontSize={36} fontWeight={800} fill={C.amberDark}>
                  alto = 2r
                </text>
                <CalloutPill x={overlay.pSheetBottom.x} y={overlay.pSheetBottom.y} text="Etiqueta = 2πr · 2r = 4πr²" color={C.amberDark} bg={C.amberSoft} border="#fde68a" />
              </g>
            )}
          </>
        )}
        {overlay?.mode === "four_circles" && (
          <>
            <CalloutPill x={overlay.pSphere.x} y={overlay.pSphere.y} text="Superficie de la esfera" color={C.blueDark} border="#bfdbfe" />
            <CalloutPill x={overlay.pCircles.x} y={overlay.pCircles.y} text="= 4 círculos de área πr²" color={C.green} bg={C.greenSoft} border="#a7f3d0" />
          </>
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// 3. ThreeBox3D: Caja transparente 3D real para Pitágoras en 3 dimensiones
// ============================================================================
function buildRod(a, b, radius, hex) {
  const curve = new THREE.LineCurve3(a, b);
  const geo = new THREE.TubeGeometry(curve, 1, radius, 12, false);
  const mat = new THREE.MeshStandardMaterial({
    color: hex,
    emissive: hex,
    emissiveIntensity: 0.22,
    roughness: 0.25,
    metalness: 0.1,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  return mesh;
}

function buildTriangleMesh(a, b, c, hex, opacity = 0.26) {
  const geo = new THREE.BufferGeometry().setFromPoints([a, b, c]);
  geo.computeVertexNormals();
  const mat = new THREE.MeshBasicMaterial({
    color: hex,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  return new THREE.Mesh(geo, mat);
}

export function ThreeBox3D({ cur, t, beat }) {
  const frame = useCurrentFrame();
  const p = during(t, beat, 0.72);
  const stage = cur.stage ?? "floor";
  const hasEq = Boolean(beat?.eq);

  const { canvasRef, overlay } = useThreeRenderer(
    (scene, camera) => {
      // Cámara en órbita suave para lucir la profundidad 3D
      const orbitAngle = stage === "space" ? lerp(0.58, 0.76, p) : 0.56 + Math.sin(frame * 0.02) * 0.05;
      const dist = hasEq ? 12.6 : 11.8;
      camera.position.set(Math.sin(orbitAngle) * dist, stage === "space" ? 3.8 : 4.4, Math.cos(orbitAngle) * dist);
      camera.lookAt(0, hasEq ? 0.25 : -0.1, 0);

      // Dimensiones visuales equilibradas (representan a=8, b=6, c=24)
      const bw = 3.5; // eje X (a = 8)
      const bd = 2.6; // eje Z (b = 6)
      const bh = 3.2; // eje Y (c = 24)
      const y0 = -1.55;

      // Vértices clave
      const A = new THREE.Vector3(-bw / 2, y0, bd / 2); // frente-izq-piso
      const B = new THREE.Vector3(bw / 2, y0, bd / 2); // frente-der-piso
      const Cpt = new THREE.Vector3(bw / 2, y0, -bd / 2); // fondo-der-piso
      const Dtop = new THREE.Vector3(bw / 2, y0 + bh, -bd / 2); // fondo-der-techo

      // Caja transparente de cristal + aristas nítidas
      const boxGeo = new THREE.BoxGeometry(bw, bh, bd);
      const glassBox = new THREE.Mesh(boxGeo, makeGlassMat(0.14));
      glassBox.position.set(0, y0 + bh / 2, 0);
      glassBox.renderOrder = 3;
      scene.add(glassBox);

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(boxGeo),
        new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.75 }),
      );
      edges.position.copy(glassBox.position);
      scene.add(edges);

      // Aristas destacadas del piso (a y b)
      scene.add(buildRod(A, B, 0.048, 0x1d4ed8));
      scene.add(buildRod(B, Cpt, 0.048, 0x1d4ed8));

      // Triángulo azul en el piso
      const floorDiagEnd = new THREE.Vector3().lerpVectors(A, Cpt, stage === "space" ? 1 : p);
      scene.add(buildTriangleMesh(A, B, floorDiagEnd, 0x2563eb, 0.24));
      if (A.distanceTo(floorDiagEnd) > 0.05) {
        scene.add(buildRod(A, floorDiagEnd, 0.062, 0x145ce6));
      }

      // Marcador ángulo recto 90° en B (piso)
      const sq = 0.36;
      const r1 = new THREE.Vector3(B.x - sq, y0 + 0.02, B.z);
      const r2 = new THREE.Vector3(B.x - sq, y0 + 0.02, B.z - sq);
      const r3 = new THREE.Vector3(B.x, y0 + 0.02, B.z - sq);
      scene.add(buildRod(r1, r2, 0.024, 0x1d4ed8));
      scene.add(buildRod(r2, r3, 0.024, 0x1d4ed8));

      // Etapa 2: Triángulo vertical rojo + diagonal espacial D = 26
      if (stage === "space") {
        const spaceEnd = new THREE.Vector3().lerpVectors(A, Dtop, p);
        scene.add(buildRod(Cpt, Dtop, 0.052, 0xdc2626));
        scene.add(buildTriangleMesh(A, Cpt, spaceEnd, 0xdc2626, 0.24));
        if (A.distanceTo(spaceEnd) > 0.05) {
          scene.add(buildRod(A, spaceEnd, 0.075, 0xdc2626));
        }

        // Esferas en extremos de la varilla espacial
        for (const pt of [A, spaceEnd]) {
          const dot = new THREE.Mesh(
            new THREE.SphereGeometry(0.13, 24, 24),
            new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.25 }),
          );
          dot.position.copy(pt);
          scene.add(dot);
        }

        // Marcador ángulo recto vertical en Cpt
        const uDir = new THREE.Vector3().subVectors(A, Cpt).normalize().multiplyScalar(0.38);
        const v1 = Cpt.clone().add(uDir);
        const v2 = v1.clone().add(new THREE.Vector3(0, 0.38, 0));
        const v3 = Cpt.clone().add(new THREE.Vector3(0, 0.38, 0));
        scene.add(buildRod(v1, v2, 0.024, 0xdc2626));
        scene.add(buildRod(v2, v3, 0.024, 0xdc2626));
      }

      return {
        pA: projectTo2D(new THREE.Vector3(0, y0 - 0.35, bd / 2 + 0.2), camera),
        pB: projectTo2D(new THREE.Vector3(bw / 2 + 0.45, y0 - 0.2, 0), camera),
        pC: projectTo2D(new THREE.Vector3(bw / 2 + 0.55, y0 + bh / 2, -bd / 2), camera),
        pFloorDiag: projectTo2D(new THREE.Vector3(-0.35, y0 + 0.15, -0.1), camera),
        pSpaceDiag: projectTo2D(new THREE.Vector3(-0.3, y0 + bh * 0.62, 0.0), camera),
      };
    },
    [cur, t, beat, frame],
  );

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ width: W, height: H, display: "block" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <filter id="pill-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.1" />
          </filter>
        </defs>
        {overlay && (
          <>
            <CalloutPill x={overlay.pA.x} y={overlay.pA.y} text={`a = ${cur.aLabel ?? "8"}`} color={C.blueDark} border="#bfdbfe" />
            <CalloutPill x={overlay.pB.x + 28} y={overlay.pB.y} text={`b = ${cur.bLabel ?? "6"}`} color={C.blueDark} border="#bfdbfe" />
            <CalloutPill
              x={overlay.pC.x + 30}
              y={overlay.pC.y}
              text={`c = ${cur.cLabel ?? "24"}`}
              color={stage === "space" ? C.red : C.ink}
              border={stage === "space" ? "#fecaca" : C.soft}
            />
            <CalloutPill
              x={overlay.pFloorDiag.x - 45}
              y={overlay.pFloorDiag.y + 10}
              text={`d_piso = ${cur.floorLabel ?? "?"}`}
              color={C.blueDark}
              bg={C.blueSoft}
              border="#93c5fd"
            />
            {stage === "space" && (
              <CalloutPill
                x={overlay.pSpaceDiag.x - 90}
                y={overlay.pSpaceDiag.y - 35}
                text={`D = ${cur.diagLabel ?? "26"}`}
                color={C.red}
                bg={C.redSoft}
                border="#fca5a5"
              />
            )}
          </>
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// 4. ThreeConeUnroll: Cono 3D ("El Gorro de Cumpleaños") para cono-area
//    - stage: "slant"  -> Cono de cristal con triángulo interno (r, h, g)
//    - stage: "unroll" -> Despliegue isométrico real en 3D del manto a sector π·r·g + base π·r²
// ============================================================================
function buildUnrollingConeMantle(r, h, unroll) {
  const g = Math.hypot(r, h);
  const segU = 56;
  const segV = 12;
  const curSin = lerp(r / g, 0.9999, unroll);
  const Ru = g * curSin;
  const Hu = g * Math.sqrt(Math.max(0, 1 - curSin * curSin));
  const sweep = (2 * Math.PI * r) / Ru;

  const geo = new THREE.BufferGeometry();
  const positions = [];
  const indices = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = Math.max(0.004, iv / segV);
    const y = (1 - v) * Hu - Hu / 2;
    const rad = v * Ru;
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const theta = (u - 0.5) * sweep;
      positions.push(Math.sin(theta) * rad, y, Math.cos(theta) * rad);
    }
  }
  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = a + (segU + 1);
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mat = new THREE.MeshPhysicalMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.1,
    transparent: true,
    opacity: 0.78,
    roughness: 0.22,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;

  // Borde del corte (generatriz) y arco inferior
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo, 30),
    new THREE.LineBasicMaterial({ color: 0x92400e }),
  );
  mesh.add(edges);
  return mesh;
}

export function ThreeConeUnroll({ cur, t, beat }) {
  const frame = useCurrentFrame();
  const p = during(t, beat, 0.75);
  const stage = cur.stage ?? "slant";
  const hasEq = Boolean(beat?.eq);

  const { canvasRef, overlay } = useThreeRenderer(
    (scene, camera) => {
      const R = 1.35;
      const CH = 2.25;
      const floorY = -1.55;

      if (stage === "slant") {
        const orbit = 0.35 + Math.sin(frame * 0.025) * 0.12;
        camera.position.set(Math.sin(orbit) * 11.6, 2.25, Math.cos(orbit) * 11.6);
        camera.lookAt(0, -0.35, 0);
        const sFloorY = -1.15;

        // Cono de cristal con punta arriba
        const shell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.01, R, CH, 48, 1, true),
          makeGlassMat(0.24),
        );
        shell.position.set(0, sFloorY + CH / 2, 0);
        shell.renderOrder = 3;
        scene.add(shell);

        const base = new THREE.Mesh(
          new THREE.CircleGeometry(R, 48),
          makeLiquidMat(0x2563eb, 0x1d4ed8, 0.45),
        );
        base.rotation.x = -Math.PI / 2;
        base.position.y = sFloorY + 0.01;
        scene.add(base);

        const rim = new THREE.Mesh(
          new THREE.TorusGeometry(R, 0.032, 16, 64),
          makeRimMat(0x1e293b, 0.88),
        );
        rim.rotation.x = Math.PI / 2;
        rim.position.y = sFloorY;
        scene.add(rim);

        // Triángulo rectángulo interno (r, h, g)
        const O = new THREE.Vector3(0, sFloorY + 0.02, 0);
        const RimPt = new THREE.Vector3(R, sFloorY + 0.02, 0);
        const Apex = new THREE.Vector3(0, sFloorY + CH, 0);
        scene.add(buildTriangleMesh(O, RimPt, Apex, 0xf59e0b, 0.28));
        scene.add(buildRod(O, RimPt, 0.055, 0x145ce6)); // r
        scene.add(buildRod(O, Apex, 0.055, 0x047857)); // h
        scene.add(buildRod(Apex, RimPt, 0.072, 0xd97706)); // generatriz g

        // Marcador 90° en O
        const s = 0.28;
        scene.add(buildRod(new THREE.Vector3(s, sFloorY + 0.02, 0), new THREE.Vector3(s, sFloorY + 0.02 + s, 0), 0.024, 0x1e293b));
        scene.add(buildRod(new THREE.Vector3(s, sFloorY + 0.02 + s, 0), new THREE.Vector3(0, sFloorY + 0.02 + s, 0), 0.024, 0x1e293b));

        return {
          mode: "slant",
          pR: projectTo2D(new THREE.Vector3(R * 0.55, sFloorY - 0.32, 0.2), camera),
          pH: projectTo2D(new THREE.Vector3(-0.65, sFloorY + CH * 0.5, 0), camera),
          pG: projectTo2D(new THREE.Vector3(R * 0.82, sFloorY + CH * 0.62, 0), camera),
        };
      }

      // stage === "unroll" (o "total"): Despliegue real del gorro + tapa circular
      const unrollP = stage === "total" ? 1 : p;
      camera.position.set(Math.sin(frame * 0.02) * 0.35, 2.2, 12.6);
      camera.lookAt(0, hasEq ? 0.15 : -0.1, 0);

      const mantle = buildUnrollingConeMantle(R, CH, unrollP);
      mantle.position.set(lerp(0, -1.65, unrollP), lerp(floorY + CH / 2, floorY + 2.35, unrollP), 0);
      mantle.rotation.x = lerp(0, Math.PI / 2 - 0.12, unrollP);
      mantle.scale.setScalar(lerp(1, 0.78, unrollP));
      scene.add(mantle);

      // Base circular (tapa) que se desliza a la derecha
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(R * 0.86, R * 0.86, 0.12, 48),
        makeLiquidMat(0x2563eb, 0x1d4ed8, 0.85, stage === "total"),
      );
      disc.position.set(lerp(0, 3.1, unrollP), lerp(floorY + 0.06, floorY + 1.55, unrollP), 0);
      disc.rotation.x = lerp(0, Math.PI / 2 - 0.14, unrollP);
      disc.castShadow = true;
      scene.add(disc);

      const discRim = new THREE.Mesh(
        new THREE.TorusGeometry(R * 0.86, 0.032, 14, 48),
        makeRimMat(0x1e293b, 0.85),
      );
      discRim.rotation.x = Math.PI / 2;
      disc.add(discRim);

      return {
        mode: "unroll",
        unrollP,
        pMantle: projectTo2D(new THREE.Vector3(-1.65, floorY - 0.25, 0), camera),
        pBase: projectTo2D(new THREE.Vector3(3.1, floorY - 0.25, 0), camera),
      };
    },
    [cur, t, beat, frame],
  );

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ width: W, height: H, display: "block" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <filter id="pill-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.1" />
          </filter>
        </defs>
        {overlay?.mode === "slant" && (
          <>
            <CalloutPill x={overlay.pR.x} y={overlay.pR.y} text={cur.rLabel ?? "r = 5"} color={C.blueDark} bg={C.blueSoft} border="#93c5fd" />
            <CalloutPill x={overlay.pH.x - 35} y={overlay.pH.y} text={cur.hLabel ?? "h = 12"} color={C.green} bg={C.greenSoft} border="#a7f3d0" />
            <CalloutPill x={overlay.pG.x + 75} y={overlay.pG.y} text={cur.gLabel ?? "g = 13"} color={C.amberDark} bg={C.amberSoft} border="#fde68a" />
          </>
        )}
        {overlay?.mode === "unroll" && overlay.unrollP > 0.35 && (
          <g opacity={Math.min(1, (overlay.unrollP - 0.35) / 0.4)}>
            <CalloutPill x={overlay.pMantle.x} y={overlay.pMantle.y} text="Manto lateral = π · r · g" sub="radio g · arco 2πr" color={C.amberDark} bg={C.amberSoft} border="#fde68a" />
            <CalloutPill x={overlay.pBase.x} y={overlay.pBase.y} text="Base = π · r²" sub="tapa circular" color={C.blueDark} bg={C.blueSoft} border="#bfdbfe" />
          </g>
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// 5. ThreeSolidsGallery: Poliedros vs Cuerpos Redondos + Caras/Aristas/Vértices (base-cuerpos)
// ============================================================================
export function ThreeSolidsGallery({ cur, t, beat }) {
  const frame = useCurrentFrame();
  const stage = cur.stage ?? "classify";
  const hasEq = Boolean(beat?.eq);

  const { canvasRef, overlay } = useThreeRenderer(
    (scene, camera) => {
      const floorY = -1.55;
      if (stage === "classify") {
        camera.position.set(0, 2.3, 13.4);
        camera.lookAt(0, -0.6, 0);

        // Izquierda: Poliedros (Cubo + Pirámide)
        const cubeGeo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
        const cube = new THREE.Mesh(cubeGeo, makeLiquidMat(0x2563eb, 0x1d4ed8, 0.85));
        cube.position.set(-4.0, floorY + 0.8, 0.2);
        cube.rotation.y = frame * 0.02 + 0.4;
        cube.castShadow = true;
        cube.add(new THREE.LineSegments(new THREE.EdgesGeometry(cubeGeo), new THREE.LineBasicMaterial({ color: 0x0f172a })));
        scene.add(cube);

        const pyrGeo = new THREE.ConeGeometry(1.05, 1.85, 4);
        const pyr = new THREE.Mesh(pyrGeo, makeLiquidMat(0x145ce6, 0x1d4ed8, 0.82));
        pyr.position.set(-1.7, floorY + 0.95, -0.2);
        pyr.rotation.y = frame * 0.02 + 0.7;
        pyr.castShadow = true;
        pyr.add(new THREE.LineSegments(new THREE.EdgesGeometry(pyrGeo), new THREE.LineBasicMaterial({ color: 0x0f172a })));
        scene.add(pyr);

        // Derecha: Cuerpos redondos (Cilindro + Cono + Esfera)
        const cyl = buildGlassCylinder({ radius: 0.72, height: 1.75, blueFrac: 0.82, thirds: false });
        cyl.position.set(1.3, floorY, 0.2);
        scene.add(cyl);

        const cone = buildGlassCone({ radius: 0.78, height: 1.8, fillFrac: 0.9, liquidHex: 0xf59e0b, emissiveHex: 0xb45309, tipDown: false });
        cone.position.set(3.0, floorY, -0.15);
        scene.add(cone);

        const sph = buildGlassSphere({ radius: 0.82, fillFrac: 1 });
        sph.position.set(4.65, floorY + 0.84, 0.2);
        scene.add(sph);

        return {
          mode: "classify",
          pLeft: projectTo2D(new THREE.Vector3(-2.85, floorY - 0.55, 0), camera),
          pRight: projectTo2D(new THREE.Vector3(3.0, floorY - 0.55, 0), camera),
        };
      }

      // stage === "parts": Prisma triangular (o cubo) con caras, aristas y vértices destacados
      const orbit = 0.55 + Math.sin(frame * 0.022) * 0.25;
      camera.position.set(Math.sin(orbit) * 11.2, 2.7, Math.cos(orbit) * 11.2);
      camera.lookAt(0, -0.5, 0);

      const isPrism = cur.solid === "prism";
      const solidGeo = isPrism ? new THREE.CylinderGeometry(1.55, 1.55, 2.3, 3) : new THREE.BoxGeometry(2.2, 2.2, 2.2);
      const mesh = new THREE.Mesh(solidGeo, makeLiquidMat(0x3b82f6, 0x1d4ed8, 0.34));
      mesh.position.set(0, floorY + 1.35, 0);
      mesh.castShadow = true;
      scene.add(mesh);

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(solidGeo),
        new THREE.LineBasicMaterial({ color: 0x0f172a }),
      );
      edges.position.copy(mesh.position);
      scene.add(edges);

      // Esferas rojas en los vértices únicos
      const posAttr = solidGeo.attributes.position;
      const seen = new Set();
      for (let i = 0; i < posAttr.count; i++) {
        const vx = Math.round(posAttr.getX(i) * 100) / 100;
        const vy = Math.round(posAttr.getY(i) * 100) / 100;
        const vz = Math.round(posAttr.getZ(i) * 100) / 100;
        if (isPrism && Math.hypot(vx, vz) < 0.05) continue;
        const key = `${vx},${vy},${vz}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 20, 20),
          new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.25 }),
        );
        dot.position.set(vx + mesh.position.x, vy + mesh.position.y, vz + mesh.position.z);
        scene.add(dot);
      }

      return {
        mode: "parts",
        isPrism,
        pBottom: projectTo2D(new THREE.Vector3(0, floorY - 0.5, 0), camera),
      };
    },
    [cur, t, beat, frame],
  );

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ width: W, height: H, display: "block" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <filter id="pill-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.1" />
          </filter>
        </defs>
        {overlay?.mode === "classify" && (
          <>
            <CalloutPill x={overlay.pLeft.x} y={overlay.pLeft.y} text="Poliedros (NO ruedan)" sub="todas sus caras son planas" color={C.blueDark} bg={C.blueSoft} border="#bfdbfe" />
            <CalloutPill x={overlay.pRight.x} y={overlay.pRight.y} text="Cuerpos redondos (SÍ ruedan)" sub="tienen alguna cara curva" color={C.amberDark} bg={C.amberSoft} border="#fde68a" />
          </>
        )}
        {overlay?.mode === "parts" && (
          <CalloutPill
            x={overlay.pBottom.x}
            y={overlay.pBottom.y}
            text={overlay.isPrism ? "Prisma triangular: 5 caras · 9 aristas · 6 vértices" : "Cubo: 6 caras · 12 aristas · 8 vértices"}
            sub="caras (azul) · aristas (líneas) · vértices (puntos rojos)"
            color={C.ink}
          />
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// 6. ThreeCubeNetViews: Red articulada 3D de un cubo + 3 Cámaras (base-redes-vistas)
// ============================================================================
function makeNetFace(size, hex) {
  const geo = new THREE.BoxGeometry(size, 0.06, size);
  const mesh = new THREE.Mesh(geo, makeLiquidMat(hex, 0x1d4ed8, 0.82));
  mesh.castShadow = true;
  mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x0f172a })));
  return mesh;
}

export function ThreeCubeNetViews({ cur, t, beat }) {
  const frame = useCurrentFrame();
  const p = during(t, beat, 0.72);
  const stage = cur.stage ?? "net";
  const hasEq = Boolean(beat?.eq);

  const { canvasRef, overlay } = useThreeRenderer(
    (scene, camera) => {
      const floorY = -1.55;

      if (stage === "net") {
        camera.position.set(Math.sin(frame * 0.02) * 0.7, 5.8, 11.6);
        camera.lookAt(0, -1.35, 0.5);

        const s = 1.25;
        const fold = (1 - p) * (Math.PI / 2); // 0 = red plana, PI/2 = cubo cerrado

        const base = new THREE.Group();
        base.position.set(0, floorY + 0.1, 0);
        base.add(makeNetFace(s, 0x2563eb));

        // Cara izquierda
        const leftPiv = new THREE.Group();
        leftPiv.position.set(-s / 2, 0, 0);
        leftPiv.rotation.z = -fold;
        const leftF = makeNetFace(s, 0x3b82f6);
        leftF.position.set(-s / 2, 0, 0);
        leftPiv.add(leftF);
        base.add(leftPiv);

        // Cara derecha
        const rightPiv = new THREE.Group();
        rightPiv.position.set(s / 2, 0, 0);
        rightPiv.rotation.z = fold;
        const rightF = makeNetFace(s, 0x3b82f6);
        rightF.position.set(s / 2, 0, 0);
        rightPiv.add(rightF);
        base.add(rightPiv);

        // Cara frente
        const frontPiv = new THREE.Group();
        frontPiv.position.set(0, 0, s / 2);
        frontPiv.rotation.x = -fold;
        const frontF = makeNetFace(s, 0x60a5fa);
        frontF.position.set(0, 0, s / 2);
        frontPiv.add(frontF);
        base.add(frontPiv);

        // Cara atrás + tapa encadenada
        const backPiv = new THREE.Group();
        backPiv.position.set(0, 0, -s / 2);
        backPiv.rotation.x = fold;
        const backF = makeNetFace(s, 0x60a5fa);
        backF.position.set(0, 0, -s / 2);
        backPiv.add(backF);

        const topPiv = new THREE.Group();
        topPiv.position.set(0, 0, -s);
        topPiv.rotation.x = fold;
        const topF = makeNetFace(s, 0xf59e0b);
        topF.position.set(0, 0, -s / 2);
        topPiv.add(topF);
        backPiv.add(topPiv);

        base.add(backPiv);
        scene.add(base);

        return {
          mode: "net",
          pBottom: projectTo2D(new THREE.Vector3(0, floorY - 0.55, 1.8), camera),
        };
      }

      // stage === "views": Muro en L / escalera de cubos 3D a la izquierda + 3 vistas ortogonales a la derecha
      const orbit = 0.5 + Math.sin(frame * 0.025) * 0.16;
      camera.position.set(Math.sin(orbit) * 11.4, 3.6, Math.cos(orbit) * 11.4);
      camera.lookAt(0.5, hasEq ? 0.15 : -0.1, 0);

      const u = 0.88;
      // Torre escalonada 3 de ancho × 2 de alto (4 cubos: base de 3 + 1 arriba izquierda)
      const coords = [
        [0, 0, 0],
        [1, 0, 0],
        [2, 0, 0],
        [0, 1, 0],
      ];
      const tower = new THREE.Group();
      tower.position.set(-3.2, floorY + u / 2, 0);
      coords.forEach(([cx, cy, cz]) => {
        const g = new THREE.BoxGeometry(u * 0.96, u * 0.96, u * 0.96);
        const m = new THREE.Mesh(g, makeLiquidMat(cy ? 0xf59e0b : 0x2563eb, cy ? 0xb45309 : 0x1d4ed8, 0.9));
        m.position.set((cx - 1) * u, cy * u, cz * u);
        m.castShadow = true;
        m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: 0x0f172a })));
        tower.add(m);
      });
      scene.add(tower);

      return {
        mode: "views",
        pTower: projectTo2D(new THREE.Vector3(-3.2, floorY - 0.5, 0), camera),
      };
    },
    [cur, t, beat, frame],
  );

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ width: W, height: H, display: "block" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <filter id="pill-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.1" />
          </filter>
        </defs>
        {overlay?.mode === "net" && (
          <CalloutPill x={overlay.pBottom.x} y={overlay.pBottom.y} text="Red del cubo: 6 cuadrados conectados" sub="al doblar las caras se cierra exacto sin superponerse" color={C.blueDark} bg={C.blueSoft} border="#bfdbfe" />
        )}
        {overlay?.mode === "views" && (
          <>
            <CalloutPill x={overlay.pTower.x} y={overlay.pTower.y} text="Cuerpo 3D (4 cubos)" color={C.ink} />
            <g transform="translate(1030, 300)">
              {/* Vista de Frente: L de 3 base + 1 arriba izq */}
              <g transform="translate(0, 0)">
                <rect x={0} y={0} width={250} height={240} rx={22} fill={C.surface} stroke={C.blue} strokeWidth={4} filter="url(#pill-shadow)" />
                <text x={125} y={44} textAnchor="middle" fontSize={28} fontWeight={800} fill={C.blueDark}>Frente</text>
                <rect x={44} y={145} width={52} height={52} fill="#3b82f6" stroke={C.beam} strokeWidth={3} />
                <rect x={96} y={145} width={52} height={52} fill="#3b82f6" stroke={C.beam} strokeWidth={3} />
                <rect x={148} y={145} width={52} height={52} fill="#3b82f6" stroke={C.beam} strokeWidth={3} />
                <rect x={44} y={93} width={52} height={52} fill="#f59e0b" stroke={C.beam} strokeWidth={3} />
              </g>
              {/* Vista desde Arriba: 3 cuadrados en fila */}
              <g transform="translate(280, 0)">
                <rect x={0} y={0} width={250} height={240} rx={22} fill={C.surface} stroke={C.green} strokeWidth={4} filter="url(#pill-shadow)" />
                <text x={125} y={44} textAnchor="middle" fontSize={28} fontWeight={800} fill={C.green}>Desde arriba</text>
                <rect x={44} y={115} width={52} height={52} fill="#f59e0b" stroke={C.beam} strokeWidth={3} />
                <rect x={96} y={115} width={52} height={52} fill="#3b82f6" stroke={C.beam} strokeWidth={3} />
                <rect x={148} y={115} width={52} height={52} fill="#3b82f6" stroke={C.beam} strokeWidth={3} />
              </g>
              {/* Vista de Lado: 2 cuadrados en columna */}
              <g transform="translate(560, 0)">
                <rect x={0} y={0} width={230} height={240} rx={22} fill={C.surface} stroke={C.amber} strokeWidth={4} filter="url(#pill-shadow)" />
                <text x={115} y={44} textAnchor="middle" fontSize={28} fontWeight={800} fill={C.amberDark}>De lado</text>
                <rect x={89} y={145} width={52} height={52} fill="#3b82f6" stroke={C.beam} strokeWidth={3} />
                <rect x={89} y={93} width={52} height={52} fill="#f59e0b" stroke={C.beam} strokeWidth={3} />
              </g>
            </g>
          </>
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// 7. ThreeUnitCubes: Cubitos 1×1×1 apilándose por pisos (base-volumen-cubitos)
// ============================================================================
export function ThreeUnitCubes({ cur, t, beat }) {
  const frame = useCurrentFrame();
  const p = during(t, beat, 0.72);
  const cols = cur.cols ?? 4;
  const rows = cur.rows ?? 3;
  const layers = cur.layers ?? 3;
  const hasEq = Boolean(beat?.eq);

  const { canvasRef, overlay } = useThreeRenderer(
    (scene, camera) => {
      const orbit = 0.62 + Math.sin(frame * 0.02) * 0.08;
      camera.position.set(Math.sin(orbit) * 12.0, 4.3, Math.cos(orbit) * 12.0);
      camera.lookAt(0, -0.45, 0);

      const u = 0.82;
      const floorY = -1.55;
      const palette = [0x2563eb, 0x3b82f6, 0xf59e0b, 0x10b981];

      for (let ly = 0; ly < layers; ly++) {
        const layerP = layers === 1 ? p : ly === 0 ? 1 : ease(t, LEAD + (ly - 1) * 16, LEAD + 22 + (ly - 1) * 16);
        if (layerP <= 0.01) continue;
        const dropOffset = (1 - layerP) * 2.2;
        const hex = palette[ly % palette.length];
        for (let ix = 0; ix < cols; ix++) {
          for (let iz = 0; iz < rows; iz++) {
            const g = new THREE.BoxGeometry(u * 0.94, u * 0.94, u * 0.94);
            const m = new THREE.Mesh(g, makeLiquidMat(hex, 0x0f172a, 0.88));
            m.position.set(
              (ix - (cols - 1) / 2) * u,
              floorY + u / 2 + ly * u + dropOffset,
              (iz - (rows - 1) / 2) * u,
            );
            m.castShadow = true;
            m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: 0x0f172a })));
            scene.add(m);
          }
        }
      }

      return {
        pLargo: projectTo2D(new THREE.Vector3(0, floorY - 0.35, (rows * u) / 2 + 0.3), camera),
        pAncho: projectTo2D(new THREE.Vector3((cols * u) / 2 + 0.55, floorY - 0.2, 0), camera),
        pAlto: projectTo2D(new THREE.Vector3((cols * u) / 2 + 0.65, floorY + (layers * u) / 2, -(rows * u) / 2), camera),
      };
    },
    [cur, t, beat, frame, cols, rows, layers],
  );

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ width: W, height: H, display: "block" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <filter id="pill-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.1" />
          </filter>
        </defs>
        {overlay && (
          <>
            <CalloutPill x={overlay.pLargo.x} y={overlay.pLargo.y} text={`largo = ${cols}`} color={C.blueDark} bg={C.blueSoft} border="#bfdbfe" />
            <CalloutPill x={overlay.pAncho.x + 25} y={overlay.pAncho.y} text={`ancho = ${rows}`} color={C.blueDark} bg={C.blueSoft} border="#bfdbfe" />
            <CalloutPill x={overlay.pAlto.x + 35} y={overlay.pAlto.y} text={`${layers} ${layers === 1 ? "piso" : "pisos"} (${cols * rows * layers} cubitos)`} color={C.amberDark} bg={C.amberSoft} border="#fde68a" />
          </>
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// Helpers compartidos para los primitivos 3D de datos, azar, bloques y planos
// ============================================================================
const PALETTE_3D = [
  { name: "blue", hex: 0x2563eb, emissive: 0x1d4ed8, css: C.blueDark, soft: C.blueSoft, border: "#bfdbfe" },
  { name: "amber", hex: 0xf59e0b, emissive: 0xb45309, css: C.amberDark, soft: C.amberSoft, border: "#fde68a" },
  { name: "green", hex: 0x10b981, emissive: 0x047857, css: C.green, soft: C.greenSoft, border: "#a7f3d0" },
  { name: "purple", hex: 0x7c3aed, emissive: 0x5b21b6, css: "#5b21b6", soft: "#f3e8ff", border: "#ddd6fe" },
  { name: "red", hex: 0xef4444, emissive: 0xb91c1c, css: C.red, soft: C.redSoft, border: "#fecaca" },
  { name: "slate", hex: 0x64748b, emissive: 0x334155, css: C.ink, soft: C.surfaceAlt, border: C.line },
];

function resolveColor3D(color, fallbackIndex = 0) {
  if (typeof color === "string") {
    const key = color.toLowerCase().trim();
    const named = PALETTE_3D.find((p) => p.name === key);
    if (named) return named;
    if (key === "orange" || key === "naranja" || key === "amarillo") return PALETTE_3D[1];
    if (key === "verde") return PALETTE_3D[2];
    if (key === "azul") return PALETTE_3D[0];
    if (key === "rojo") return PALETTE_3D[4];
    if (key === "morado" || key === "violeta") return PALETTE_3D[3];
    if (key.startsWith("#")) {
      const parsed = parseInt(key.slice(1), 16);
      if (Number.isFinite(parsed)) {
        return { name: key, hex: parsed, emissive: parsed, css: key, soft: C.surface, border: C.line };
      }
    }
  }
  if (typeof color === "number" && Number.isFinite(color)) {
    const css = `#${color.toString(16).padStart(6, "0")}`;
    return { name: css, hex: color, emissive: color, css, soft: C.surface, border: C.line };
  }
  return PALETTE_3D[fallbackIndex % PALETTE_3D.length];
}

function fmtNumCL(v) {
  if (typeof v !== "number" || !Number.isFinite(v)) return String(v ?? "");
  const abs = Math.abs(v);
  const rounded = Math.abs(v - Math.round(v)) < 1e-6 ? Math.round(v) : Number(v.toFixed(2));
  const [intPart, decPart] = String(Math.abs(rounded)).split(".");
  const withDots = abs >= 1000 ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".") : intPart;
  const sign = rounded < 0 ? "−" : "";
  return decPart ? `${sign}${withDots},${decPart}` : `${sign}${withDots}`;
}

const clampSafeY = (y, hasEq, maxY = 788) => Math.max(hasEq ? 285 : 185, Math.min(maxY, y));
const clampSafeX = (x) => Math.max(150, Math.min(W - 150, x));

// ============================================================================
// 8. ThreeBars3D (`bars3d`): Gráfico de barras 3D extruidas (simple, agrupado o apilado)
//    Props en cur:
//      bars: [{ label, value?, values?, display?, displays?, color?, sub? }, ...]
//      series?: string[]          (leyenda cuando hay múltiples series o barras apiladas)
//      stacked?: boolean          (apila `values` en una sola columna segmentada)
//      ymax?: number              (escala máxima; automático si se omite)
//      highlight?: number         (índice de barra destacada)
//      unit?: string              (sufijo opcional, ej. "%")
//      prefix?: string            (prefijo opcional, ej. "$")
//      badgeTitle?, badge?: string (tarjeta flotante superior derecha)
// ============================================================================
export function ThreeBars3D({ prev, cur, t, beat }) {
  const frame = useCurrentFrame();
  const hasEq = Boolean(beat?.eq);
  const bars = cur.bars ?? [];
  const series = cur.series ?? null;
  const stacked = Boolean(cur.stacked);
  const highlight = cur.highlight;
  const prefix = cur.prefix ?? "";
  const unit = cur.unit ?? "";

  const formatDisplay = (val, custom) => (custom !== undefined && custom !== null ? String(custom) : `${prefix}${fmtNumCL(val)}${unit}`);

  // Normaliza cada barra a arreglo de valores
  const normBars = bars.map((b, i) => {
    const vals = Array.isArray(b.values) ? b.values : [b.value ?? 0];
    const disps = Array.isArray(b.displays)
      ? b.displays
      : b.display !== undefined
        ? [b.display]
        : vals.map((v) => formatDisplay(v));
    return { ...b, vals, disps, idx: i };
  });

  const maxVal =
    cur.ymax ??
    Math.max(
      1,
      ...normBars.map((b) => (stacked ? b.vals.reduce((s, v) => s + Math.max(0, v), 0) : Math.max(0, ...b.vals))),
    ) * 1.15;

  const { canvasRef, overlay } = useThreeRenderer(
    (scene, camera) => {
      const orbit = 0.24 + Math.sin(frame * 0.018) * 0.06;
      const dist = hasEq ? 13.1 : 12.2;
      camera.position.set(Math.sin(orbit) * dist, 3.05, Math.cos(orbit) * dist);
      camera.lookAt(0, hasEq ? -0.18 : -0.38, 0);

      const floorY = -1.55;
      const maxH = hasEq ? 2.85 : 3.35;
      const n = Math.max(1, normBars.length);
      const totalSpan = Math.min(7.8, Math.max(3.6, n * 1.75));
      const catStep = n > 1 ? totalSpan / (n - 1) : 0;

      // Pedestal editorial limpio bajo las barras
      const pedW = totalSpan + 2.4;
      const pedGeo = new THREE.BoxGeometry(pedW, 0.16, 2.3);
      const pedMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55, metalness: 0.05 });
      const pedestal = new THREE.Mesh(pedGeo, pedMat);
      pedestal.position.set(0, floorY + 0.08, 0);
      pedestal.receiveShadow = true;
      scene.add(pedestal);

      // Líneas guía sutiles detrás de las barras
      const gridMat = new THREE.LineBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.65 });
      for (const frac of [0.25, 0.5, 0.75, 1]) {
        const gy = floorY + 0.16 + maxH * frac;
        const pts = [new THREE.Vector3(-pedW / 2 + 0.2, gy, -0.85), new THREE.Vector3(pedW / 2 - 0.2, gy, -0.85)];
        scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat));
      }

      const topLabels = [];
      const botLabels = [];
      const baseTopY = floorY + 0.16;

      normBars.forEach((b, ci) => {
        const cx = n === 1 ? 0 : -totalSpan / 2 + ci * catStep;
        const grow = ease(t, LEAD + ci * 7, LEAD + 26 + ci * 7);
        const isHi = highlight === ci;

        if (stacked) {
          const bw = Math.min(1.15, (totalSpan / Math.max(1, n)) * 0.64);
          let accH = 0;
          b.vals.forEach((v, si) => {
            const h = Math.max(0.06, (Math.max(0, v) / maxVal) * maxH * grow);
            const col = resolveColor3D(Array.isArray(b.colors) ? b.colors[si] : si === 0 && b.color ? b.color : undefined, si);
            const geo = new THREE.BoxGeometry(bw, h, bw * 0.78);
            const mesh = new THREE.Mesh(geo, makeLiquidMat(col.hex, col.emissive, 0.9, isHi));
            mesh.position.set(cx, baseTopY + accH + h / 2, 0);
            mesh.castShadow = true;
            mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.25 })));
            scene.add(mesh);
            accH += h;
          });
          const totalV = b.vals.reduce((s, v) => s + v, 0);
          const topPt = projectTo2D(new THREE.Vector3(cx, baseTopY + accH + 0.34, 0), camera);
          const col0 = resolveColor3D(b.color, ci);
          topLabels.push({
            x: clampSafeX(topPt.x),
            y: clampSafeY(topPt.y, hasEq),
            text: b.display ?? formatDisplay(totalV),
            color: isHi ? C.blueDark : col0.css,
            bg: isHi ? C.blueSoft : C.surface,
            border: isHi ? C.blue : C.soft,
          });
        } else {
          const m = b.vals.length;
          const groupW = Math.min(1.35, (totalSpan / Math.max(1, n)) * 0.72);
          const bw = m === 1 ? Math.min(1.05, groupW) : (groupW - (m - 1) * 0.14) / m;
          b.vals.forEach((v, si) => {
            const h = Math.max(0.06, (Math.max(0, v) / maxVal) * maxH * grow);
            const offset = m === 1 ? 0 : -groupW / 2 + bw / 2 + si * (bw + 0.14);
            const col = resolveColor3D(m === 1 ? b.color : undefined, m === 1 ? (isHi ? 1 : ci) : si);
            const geo = new THREE.BoxGeometry(bw, h, Math.min(0.82, bw * 0.85));
            const mesh = new THREE.Mesh(geo, makeLiquidMat(col.hex, col.emissive, isHi ? 0.96 : 0.88, isHi));
            mesh.position.set(cx + offset, baseTopY + h / 2, 0);
            mesh.castShadow = true;
            mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.28 })));
            scene.add(mesh);

            const topPt = projectTo2D(new THREE.Vector3(cx + offset, baseTopY + h + 0.32, 0), camera);
            topLabels.push({
              x: clampSafeX(topPt.x),
              y: clampSafeY(topPt.y, hasEq),
              text: b.disps[si] ?? formatDisplay(v),
              color: col.css,
              bg: isHi ? col.soft : C.surface,
              border: isHi ? col.css : col.border,
              compact: m > 1 || n > 5,
            });
          });
        }

        const botPt = projectTo2D(new THREE.Vector3(cx, floorY - 0.18, 1.15), camera);
        botLabels.push({
          x: clampSafeX(botPt.x),
          y: clampSafeY(botPt.y, hasEq, b.sub ? 768 : 792),
          text: b.label,
          sub: b.sub,
          isHi,
        });
      });

      return { topLabels, botLabels };
    },
    [cur, t, beat, frame, hasEq, stacked, maxVal],
  );

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ width: W, height: H, display: "block" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <filter id="pill-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.1" />
          </filter>
        </defs>

        {overlay?.topLabels.map((lbl, i) => {
          const fs = lbl.compact ? 26 : 30;
          const pw = Math.max(92, lbl.text.length * (lbl.compact ? 15.5 : 18) + 34);
          return (
            <g key={`t-${i}`}>
              <rect x={lbl.x - pw / 2} y={lbl.y - 24} width={pw} height={46} rx={14} fill={lbl.bg} stroke={lbl.border} strokeWidth={2.5} filter="url(#pill-shadow)" />
              <text x={lbl.x} y={lbl.y + 8} textAnchor="middle" fontSize={fs} fontWeight={800} fill={lbl.color}>
                {lbl.text}
              </text>
            </g>
          );
        })}

        {overlay?.botLabels.map((lbl, i) => (
          <g key={`b-${i}`}>
            <text x={lbl.x} y={lbl.y} textAnchor="middle" fontSize={normBars.length > 5 ? 26 : 31} fontWeight={800} fill={lbl.isHi ? C.blueDark : C.ink}>
              {lbl.text}
            </text>
            {lbl.sub && (
              <text x={lbl.x} y={lbl.y + 30} textAnchor="middle" fontSize={23} fontWeight={700} fill={C.muted}>
                {lbl.sub}
              </text>
            )}
          </g>
        ))}

        {/* Leyenda de series múltiples / apiladas */}
        {Array.isArray(series) && series.length > 0 && (
          <g transform={`translate(110, ${hasEq ? 275 : 165})`}>
            {series.map((sName, si) => {
              const col = resolveColor3D(undefined, si);
              return (
                <g key={sName} transform={`translate(0, ${si * 46})`}>
                  <rect x={0} y={0} width={28} height={28} rx={7} fill={col.css} />
                  <text x={40} y={24} fontSize={28} fontWeight={800} fill={C.ink}>
                    {sName}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {/* Tarjeta resumen opcional */}
        {cur.badge && (
          <g transform={`translate(${W - 430}, ${hasEq ? 275 : 170})`}>
            <rect x={0} y={0} width={350} height={cur.badgeTitle ? 114 : 76} rx={20} fill={C.amberSoft} stroke={C.amber} strokeWidth={3.5} filter="url(#pill-shadow)" />
            {cur.badgeTitle && (
              <text x={175} y={40} textAnchor="middle" fontSize={26} fontWeight={800} fill={C.amberDark}>
                {cur.badgeTitle}
              </text>
            )}
            <text x={175} y={cur.badgeTitle ? 86 : 48} textAnchor="middle" fontSize={String(cur.badge).length > 16 ? 26 : 32} fontWeight={800} fill={C.ink}>
              {cur.badge}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// 9. ThreeProbUrn3D (`prob_urn3d`): Frasco/urna de cristal 3D con bolitas exactas
//    Props en cur:
//      groups: [{ color: "green"|"amber"|"blue"|"red"|"#hex", count: number, label?: string, highlight?: boolean }, ...]
//      picked?: string | number   (color o índice de grupo: 1 bolita asciende fuera del frasco)
//      badgeTitle?, badge?: string (tarjeta lateral con conclusión, ej. "7 de 9 (más probable)")
//      caption?: string            (etiqueta bajo el frasco)
// ============================================================================
export function ThreeProbUrn3D({ cur, t, beat }) {
  const frame = useCurrentFrame();
  const hasEq = Boolean(beat?.eq);
  const groups = cur.groups ?? [
    { color: "green", count: 5, label: "5 verdes", highlight: true },
    { color: "amber", count: 1, label: "1 naranja" },
  ];
  const totalCount = groups.reduce((s, g) => s + Math.max(0, Math.round(g.count ?? 0)), 0);

  // Construye lista plana de bolitas con su grupo
  const balls = [];
  groups.forEach((g, gi) => {
    const col = resolveColor3D(g.color, gi);
    const cnt = Math.max(0, Math.round(g.count ?? 0));
    for (let k = 0; k < cnt; k++) balls.push({ gi, col });
  });

  // Determina si hay una bolita extraída flotando arriba del frasco
  let pickedIdx = -1;
  if (cur.picked !== undefined && cur.picked !== null) {
    if (typeof cur.picked === "number") {
      pickedIdx = balls.findIndex((b) => b.gi === cur.picked);
    } else {
      const targetCol = resolveColor3D(cur.picked, 0).hex;
      pickedIdx = balls.findIndex((b) => b.col.hex === targetCol);
    }
  }

  const { canvasRef, overlay } = useThreeRenderer(
    (scene, camera) => {
      const orbit = Math.sin(frame * 0.022) * 0.12;
      camera.position.set(orbit * 5.2, 2.25, hasEq ? 11.8 : 11.0);
      camera.lookAt(0.45, hasEq ? -0.22 : -0.38, 0);

      const floorY = -1.55;
      const urnX = -1.45;
      const urnR = 1.42;
      const urnH = 2.65;

      // Urna de cristal translúcida
      const urn = new THREE.Group();
      urn.position.set(urnX, floorY, 0);

      const wall = new THREE.Mesh(
        new THREE.CylinderGeometry(urnR, urnR * 0.96, urnH, 56, 1, true),
        makeGlassMat(0.22),
      );
      wall.position.y = urnH / 2;
      wall.renderOrder = 4;
      urn.add(wall);

      const base = new THREE.Mesh(new THREE.CircleGeometry(urnR * 0.96, 56), makeGlassMat(0.35));
      base.rotation.x = -Math.PI / 2;
      base.position.y = 0.01;
      base.receiveShadow = true;
      urn.add(base);

      for (const [ry, rr] of [
        [0.02, urnR * 0.96],
        [urnH, urnR],
      ]) {
        const rim = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.036, 16, 64), makeRimMat(0x1e293b, 0.88));
        rim.rotation.x = Math.PI / 2;
        rim.position.y = ry;
        urn.add(rim);
      }
      scene.add(urn);

      // Empaquetado determinista por capas sin solapamientos dentro del cilindro
      const rBall = totalCount <= 6 ? 0.39 : totalCount <= 12 ? 0.34 : totalCount <= 20 ? 0.29 : 0.24;
      const perRing = totalCount <= 6 ? 5 : totalCount <= 12 ? 6 : 7;
      const ringR = Math.min(urnR - rBall - 0.12, rBall * (1 / Math.sin(Math.PI / perRing)) * 0.98);
      const layerH = rBall * 1.72;

      let slot = 0;
      balls.forEach((ball, bi) => {
        const dropP = ease(t, LEAD + bi * 3, LEAD + 18 + bi * 3);
        const geo = new THREE.SphereGeometry(rBall, 36, 28);
        const isPicked = bi === pickedIdx;
        const mat = makeLiquidMat(ball.col.hex, ball.col.emissive, 0.94, isPicked);
        const sphere = new THREE.Mesh(geo, mat);
        sphere.castShadow = true;

        if (isPicked) {
          const riseP = ease(t, LEAD + 14, LEAD + 42);
          sphere.position.set(
            urnX,
            floorY + lerp(urnH * 0.65, urnH + 0.82, riseP) + Math.sin(frame * 0.06) * 0.06,
            0.1,
          );
          // Halo sutil alrededor de la bolita elegida
          const halo = new THREE.Mesh(
            new THREE.TorusGeometry(rBall * 1.35, 0.025, 12, 48),
            makeRimMat(ball.col.hex, 0.7),
          );
          halo.position.copy(sphere.position);
          halo.rotation.x = Math.PI / 2.4;
          scene.add(halo);
        } else {
          const layer = Math.floor(slot / (perRing + 1));
          const inLayer = slot % (perRing + 1);
          let bx = 0;
          let bz = 0;
          if (inLayer > 0) {
            const ang = ((inLayer - 1) / perRing) * Math.PI * 2 + layer * 0.55;
            bx = Math.cos(ang) * ringR;
            bz = Math.sin(ang) * ringR;
          }
          const targetY = floorY + rBall + 0.04 + layer * layerH;
          sphere.position.set(urnX + bx, targetY + (1 - dropP) * 2.2, bz);
          slot++;
        }
        scene.add(sphere);
      });

      return {
        pUrnBot: projectTo2D(new THREE.Vector3(urnX, floorY - 0.42, urnR * 0.8), camera),
        pPicked: pickedIdx >= 0 ? projectTo2D(new THREE.Vector3(urnX, floorY + urnH + 1.45, 0), camera) : null,
      };
    },
    [cur, t, beat, frame, hasEq, totalCount, pickedIdx],
  );

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ width: W, height: H, display: "block" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <filter id="pill-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.1" />
          </filter>
        </defs>

        {overlay && (
          <CalloutPill
            x={clampSafeX(overlay.pUrnBot.x)}
            y={clampSafeY(overlay.pUrnBot.y, hasEq)}
            text={cur.caption ?? `Total: ${totalCount} bolitas`}
            color={C.ink}
            bg={C.surface}
            border={C.line}
          />
        )}

        {/* Panel lateral derecho: conteos exactos por color + conclusión */}
        <g transform={`translate(1060, ${hasEq ? 285 : 225})`}>
          {groups.map((g, gi) => {
            const col = resolveColor3D(g.color, gi);
            const y = gi * 102;
            const txt = g.label ?? `${g.count} ${col.name}`;
            const isHi = Boolean(g.highlight);
            return (
              <g key={gi} transform={`translate(0, ${y})`}>
                <rect
                  x={0}
                  y={0}
                  width={680}
                  height={88}
                  rx={22}
                  fill={isHi ? col.soft : C.surface}
                  stroke={isHi ? col.css : C.soft}
                  strokeWidth={isHi ? 4.5 : 3}
                  filter="url(#pill-shadow)"
                />
                <circle cx={52} cy={44} r={24} fill={col.css} />
                <text x={98} y={56} fontSize={36} fontWeight={800} fill={isHi ? col.css : C.ink}>
                  {txt}
                </text>
                <text x={644} y={56} textAnchor="end" fontSize={34} fontWeight={800} fill={C.muted}>
                  {g.count}/{totalCount}
                </text>
              </g>
            );
          })}

          {cur.badge && (
            <g transform={`translate(0, ${groups.length * 102 + 16})`}>
              <rect x={0} y={0} width={680} height={126} rx={24} fill={C.amberSoft} stroke={C.amber} strokeWidth={4.5} filter="url(#pill-shadow)" />
              <text x={340} y={48} textAnchor="middle" fontSize={30} fontWeight={800} fill={C.amberDark}>
                {cur.badgeTitle ?? "Resultado"}
              </text>
              <text x={340} y={98} textAnchor="middle" fontSize={38} fontWeight={800} fill={C.ink}>
                {cur.badge}
              </text>
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}

// ============================================================================
// 10. ThreeBlocks3D (`blocks3d`): Bloques 3D para áreas, raíces, base 10 y mallas
//     Modos (`cur.mode`):
//       - "squares": cuadrados perfectos side×side (× copies) para `raices-simplificar`
//       - "regions": 4 losas 3D en cuadrícula 2×2 (cols, rows, cells, highlightCell)
//                    para `base-mult-dos-cifras`, `complejos-mult`, `base-division-larga`
//       - "base10":  potencias de 10 en 3D (powers: [0,1,2,3], focus) para `potencias-10`
//       - "grid":    arreglo general cols × rows × layers con highlightCount
// ============================================================================
export function ThreeBlocks3D({ cur, t, beat }) {
  const frame = useCurrentFrame();
  const hasEq = Boolean(beat?.eq);
  const mode = cur.mode ?? (cur.cells ? "regions" : cur.powers ? "base10" : cur.side ? "squares" : "grid");
  const p = during(t, beat, 0.7);

  const { canvasRef, overlay } = useThreeRenderer(
    (scene, camera) => {
      const floorY = -1.55;
      const orbit = 0.28 + Math.sin(frame * 0.02) * 0.06;

      // ----- MODO A: "squares" (ej. √50 = 2 cuadrados de 5×5 → lado 5 sale de la raíz) -----
      if (mode === "squares") {
        const side = Math.max(2, Math.min(8, cur.side ?? 5));
        const copies = Math.max(1, Math.min(3, cur.copies ?? 2));
        const extract = Boolean(cur.extractSide);
        camera.position.set(Math.sin(orbit) * 12.2, 5.1, Math.cos(orbit) * 12.2);
        camera.lookAt(0, hasEq ? -0.78 : -0.92, 0);

        const u = Math.min(0.62, 2.7 / side);
        const sqW = side * u;
        const gap = 1.0;
        const totalW = copies * sqW + (copies - 1) * gap;

        const sqCenters = [];
        for (let c = 0; c < copies; c++) {
          const sx = -totalW / 2 + sqW / 2 + c * (sqW + gap);
          sqCenters.push(sx);
          const col = resolveColor3D(c === 0 ? "blue" : "amber", c);
          for (let ix = 0; ix < side; ix++) {
            for (let iz = 0; iz < side; iz++) {
              const isEdge = extract && c === 0 && iz === side - 1;
              const tileH = isEdge ? 0.42 : 0.24;
              const lift = isEdge ? 0.14 * p : 0;
              const geo = new THREE.BoxGeometry(u * 0.91, tileH, u * 0.91);
              const mat = makeLiquidMat(isEdge ? 0x10b981 : col.hex, isEdge ? 0x047857 : col.emissive, 0.9, isEdge);
              const m = new THREE.Mesh(geo, mat);
              m.position.set(
                sx + (ix - (side - 1) / 2) * u,
                floorY + tileH / 2 + lift + (1 - p) * 0.8,
                (iz - (side - 1) / 2) * u,
              );
              m.castShadow = true;
              m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.25 })));
              scene.add(m);
            }
          }
        }

        return {
          mode: "squares",
          pSide: projectTo2D(new THREE.Vector3(sqCenters[0], floorY + 0.15, sqW / 2 + 0.65), camera),
          pCenters: sqCenters.map((sx, idx) => ({
            pos: projectTo2D(new THREE.Vector3(sx, floorY + 0.55, -sqW / 2 - 0.5), camera),
            label: cur.labels?.areas?.[idx] ?? `${side}×${side} = ${side * side}`,
          })),
          sideLabel: cur.labels?.side ?? `lado = ${side}`,
          totalLabel: cur.labels?.total ?? null,
        };
      }

      // ----- MODO B: "regions" (4 losas 3D en cuadrícula 2×2 para productos/complejos) -----
      if (mode === "regions") {
        camera.position.set(Math.sin(orbit * 0.75) * 11.4, 5.8, Math.cos(orbit * 0.75) * 11.4);
        camera.lookAt(0, hasEq ? -0.88 : -1.02, 0.15);

        const [cr0, cr1] = cur.colRatios ?? [0.64, 0.36];
        const [rr0, rr1] = cur.rowRatios ?? [0.64, 0.36];
        const Wtot = 5.4;
        const Dtot = 3.6;
        const w0 = Wtot * cr0;
        const w1 = Wtot * cr1;
        const d0 = Dtot * rr0;
        const d1 = Dtot * rr1;
        const gap = 0.14;
        const hi = cur.highlightCell;

        const cells = cur.cells ?? ["a·c", "a·d", "b·c", "b·d"];
        const specs = [
          { x: -Wtot / 2 + w0 / 2, z: -Dtot / 2 + d0 / 2, w: w0 - gap, d: d0 - gap, col: "blue" },
          { x: -Wtot / 2 + w0 + w1 / 2, z: -Dtot / 2 + d0 / 2, w: w1 - gap, d: d0 - gap, col: "amber" },
          { x: -Wtot / 2 + w0 / 2, z: -Dtot / 2 + d0 + d1 / 2, w: w0 - gap, d: d1 - gap, col: "amber" },
          { x: -Wtot / 2 + w0 + w1 / 2, z: -Dtot / 2 + d0 + d1 / 2, w: w1 - gap, d: d1 - gap, col: "green" },
        ];

        const cellPills = [];
        specs.forEach((sp, i) => {
          const reveal = ease(t, LEAD + i * 8, LEAD + 22 + i * 8);
          const isHi = hi === i;
          const h = isHi ? 0.56 : 0.3;
          const lift = isHi ? 0.18 * p : 0;
          const col = resolveColor3D(cur.cellColors?.[i] ?? sp.col, i);
          const geo = new THREE.BoxGeometry(sp.w, h, sp.d);
          const mesh = new THREE.Mesh(geo, makeLiquidMat(col.hex, col.emissive, 0.9, isHi));
          mesh.position.set(sp.x, floorY + h / 2 + lift + (1 - reveal) * 1.2, sp.z);
          mesh.castShadow = true;
          mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.32 })));
          scene.add(mesh);

          const pt = projectTo2D(new THREE.Vector3(sp.x, floorY + h + lift + 0.18, sp.z), camera);
          cellPills.push({ x: clampSafeX(pt.x), y: clampSafeY(pt.y, hasEq), text: String(cells[i] ?? ""), col, isHi });
        });

        const cols = cur.cols ?? ["a", "b"];
        const rows = cur.rows ?? ["c", "d"];
        const colHdrs = [
          { ...projectTo2D(new THREE.Vector3(-Wtot / 2 + w0 / 2, floorY + 0.35, -Dtot / 2 - 0.55), camera), text: String(cols[0]) },
          { ...projectTo2D(new THREE.Vector3(-Wtot / 2 + w0 + w1 / 2, floorY + 0.35, -Dtot / 2 - 0.55), camera), text: String(cols[1]) },
        ];
        const rowHdrs = [
          { ...projectTo2D(new THREE.Vector3(-Wtot / 2 - 0.72, floorY + 0.35, -Dtot / 2 + d0 / 2), camera), text: String(rows[0]) },
          { ...projectTo2D(new THREE.Vector3(-Wtot / 2 - 0.72, floorY + 0.35, -Dtot / 2 + d0 + d1 / 2), camera), text: String(rows[1]) },
        ];
        const pTotal = projectTo2D(new THREE.Vector3(0, floorY - 0.2, Dtot / 2 + 0.75), camera);

        return { mode: "regions", cellPills, colHdrs, rowHdrs, pTotal };
      }

      // ----- MODO C: "base10" (10⁰ = 1, 10¹ = 10, 10² = 100, 10³ = 1.000) -----
      if (mode === "base10") {
        const powers = cur.powers ?? [0, 1, 2, 3];
        const focus = cur.focus;
        camera.position.set(Math.sin(orbit) * 13.0, 3.5, Math.cos(orbit) * 13.0);
        camera.lookAt(0, hasEq ? -0.32 : -0.48, 0);

        const n = powers.length;
        const span = Math.min(8.2, Math.max(3.5, (n - 1) * 2.5));
        const items = [];

        powers.forEach((pw, i) => {
          const cx = n === 1 ? 0 : -span / 2 + (i / (n - 1)) * span;
          const isFocus = focus === i;
          const appear = ease(t, LEAD + i * 8, LEAD + 24 + i * 8);
          const col = resolveColor3D(undefined, i);
          const g = new THREE.Group();
          g.position.set(cx, floorY + (1 - appear) * 1.4, 0);

          if (pw <= 0) {
            // 1 cubito unidad
            const geo = new THREE.BoxGeometry(0.56, 0.56, 0.56);
            const m = new THREE.Mesh(geo, makeLiquidMat(col.hex, col.emissive, 0.92, isFocus));
            m.position.y = 0.28;
            m.castShadow = true;
            m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x0f172a })));
            g.add(m);
          } else if (pw === 1) {
            // Barra de 10 unidades apiladas verticalmente
            const sh = 0.22;
            for (let k = 0; k < 10; k++) {
              const geo = new THREE.BoxGeometry(0.46, sh * 0.92, 0.46);
              const m = new THREE.Mesh(geo, makeLiquidMat(col.hex, col.emissive, 0.9, isFocus));
              m.position.y = k * sh + sh / 2;
              m.castShadow = true;
              m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.3 })));
              g.add(m);
            }
          } else if (pw === 2) {
            // Placa 10×10 estilizada (5×5 visual de alta nitidez)
            const plate = new THREE.BoxGeometry(1.75, 1.75, 0.24);
            const m = new THREE.Mesh(plate, makeLiquidMat(col.hex, col.emissive, 0.88, isFocus));
            m.position.y = 0.88;
            m.castShadow = true;
            m.add(new THREE.LineSegments(new THREE.EdgesGeometry(plate), new THREE.LineBasicMaterial({ color: 0x0f172a })));
            g.add(m);
            // Rejilla 10×10 sobre la cara frontal
            const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
            for (let k = 1; k < 10; k++) {
              const off = -0.875 + (k / 10) * 1.75;
              g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(off, 0.01, 0.13), new THREE.Vector3(off, 1.75, 0.13)]), lineMat));
              g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.875, k * 0.175, 0.13), new THREE.Vector3(0.875, k * 0.175, 0.13)]), lineMat));
            }
          } else {
            // Cubo 10×10×10 (1.000)
            const cube = new THREE.BoxGeometry(1.9, 1.9, 1.9);
            const m = new THREE.Mesh(cube, makeLiquidMat(col.hex, col.emissive, 0.88, isFocus));
            m.position.y = 0.95;
            m.castShadow = true;
            m.add(new THREE.LineSegments(new THREE.EdgesGeometry(cube), new THREE.LineBasicMaterial({ color: 0x0f172a })));
            g.add(m);
          }

          scene.add(g);
          const sup = ["⁰", "¹", "²", "³", "⁴", "⁵"][pw] ?? `^${pw}`;
          const val = fmtNumCL(Math.pow(10, pw));
          const bot = projectTo2D(new THREE.Vector3(cx, floorY - 0.35, 1.05), camera);
          items.push({
            x: clampSafeX(bot.x),
            y: clampSafeY(bot.y, hasEq),
            text: `10${sup} = ${val}`,
            col,
            isFocus,
          });
        });

        return { mode: "base10", items };
      }

      // ----- MODO D: "grid" (arreglo general cols × rows × layers) -----
      const cols = Math.max(1, Math.min(8, cur.cols ?? 4));
      const rows = Math.max(1, Math.min(8, cur.rows ?? 3));
      const layers = Math.max(1, Math.min(5, cur.layers ?? 1));
      const hiCount = cur.highlightCount ?? 0;
      camera.position.set(Math.sin(orbit + 0.3) * 12.2, 4.3, Math.cos(orbit + 0.3) * 12.2);
      camera.lookAt(0, -0.75, 0);

      const u = Math.min(0.76, 4.2 / Math.max(cols, rows));
      let idx = 0;
      const mainCol = resolveColor3D(cur.color ?? "blue", 0);
      for (let ly = 0; ly < layers; ly++) {
        for (let iz = 0; iz < rows; iz++) {
          for (let ix = 0; ix < cols; ix++) {
            const isHi = hiCount > 0 && idx < hiCount;
            const col = isHi ? PALETTE_3D[1] : mainCol;
            const geo = new THREE.BoxGeometry(u * 0.92, u * 0.92, u * 0.92);
            const m = new THREE.Mesh(geo, makeLiquidMat(col.hex, col.emissive, 0.9, isHi));
            m.position.set(
              (ix - (cols - 1) / 2) * u,
              floorY + u / 2 + ly * u + (1 - p) * 1.4,
              (iz - (rows - 1) / 2) * u,
            );
            m.castShadow = true;
            m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.3 })));
            scene.add(m);
            idx++;
          }
        }
      }

      return {
        mode: "grid",
        pBot: projectTo2D(new THREE.Vector3(0, floorY - 0.35, (rows * u) / 2 + 0.6), camera),
        caption: cur.caption ?? `${cols} × ${rows}${layers > 1 ? ` × ${layers}` : ""} = ${cols * rows * layers}`,
      };
    },
    [cur, t, beat, frame, hasEq, mode, p],
  );

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ width: W, height: H, display: "block" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <filter id="pill-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.1" />
          </filter>
        </defs>

        {overlay?.mode === "squares" && (
          <>
            <CalloutPill x={clampSafeX(overlay.pSide.x)} y={clampSafeY(overlay.pSide.y, hasEq)} text={overlay.sideLabel} color={C.green} bg={C.greenSoft} border="#a7f3d0" />
            {overlay.pCenters.map((c, i) => (
              <CalloutPill key={i} x={clampSafeX(c.pos.x)} y={clampSafeY(c.pos.y, hasEq)} text={c.label} color={i === 0 ? C.blueDark : C.amberDark} bg={i === 0 ? C.blueSoft : C.amberSoft} border={i === 0 ? "#bfdbfe" : "#fde68a"} />
            ))}
            {overlay.totalLabel && (
              <CalloutPill x={960} y={785} text={overlay.totalLabel} color={C.ink} bg={C.surface} border={C.line} />
            )}
          </>
        )}

        {overlay?.mode === "regions" && (
          <>
            {overlay.colHdrs.map((h, i) => (
              <text key={`ch-${i}`} x={clampSafeX(h.x)} y={clampSafeY(h.y, hasEq)} textAnchor="middle" fontSize={38} fontWeight={800} fill={C.blueDark}>
                {h.text}
              </text>
            ))}
            {overlay.rowHdrs.map((h, i) => (
              <text key={`rh-${i}`} x={clampSafeX(h.x)} y={clampSafeY(h.y, hasEq)} textAnchor="end" fontSize={38} fontWeight={800} fill={C.amberDark}>
                {h.text}
              </text>
            ))}
            {overlay.cellPills.map((c, i) => (
              <CalloutPill
                key={`cp-${i}`}
                x={c.x}
                y={c.y}
                text={c.text}
                color={c.isHi ? C.red : c.col.css}
                bg={c.isHi ? C.redSoft : C.surface}
                border={c.isHi ? C.red : c.col.border}
              />
            ))}
            {cur.total && (
              <CalloutPill x={clampSafeX(overlay.pTotal.x)} y={clampSafeY(overlay.pTotal.y, hasEq)} text={cur.total} color={C.green} bg={C.greenSoft} border="#a7f3d0" />
            )}
          </>
        )}

        {overlay?.mode === "base10" &&
          overlay.items.map((it, i) => (
            <CalloutPill
              key={i}
              x={it.x}
              y={it.y}
              text={it.text}
              color={it.col.css}
              bg={it.isFocus ? it.col.soft : C.surface}
              border={it.isFocus ? it.col.css : it.col.border}
            />
          ))}

        {overlay?.mode === "grid" && (
          <CalloutPill x={clampSafeX(overlay.pBot.x)} y={clampSafeY(overlay.pBot.y, hasEq)} text={overlay.caption} color={C.blueDark} bg={C.blueSoft} border="#bfdbfe" />
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// 11. ThreePlanes3D (`planes3d`): Superficie/plano 3D (`funcion-dos-variables`)
//     y dos rectas en plano 3D con intersección (`sistemas`)
//     Modos (`cur.mode`, autodetectado):
//       - "surface": fn: { a, b, c? } -> z = a*x + b*y + c; point?: [x, y]; pointLabel?; axisLabels?
//       - "lines":   lines: [{ m, b, color?, label? }, ...]; min?, max?; intersection?: [x, y]; intersectionLabel?
// ============================================================================
export function ThreePlanes3D({ cur, t, beat }) {
  const frame = useCurrentFrame();
  const hasEq = Boolean(beat?.eq);
  const mode = cur.mode ?? (cur.lines ? "lines" : "surface");
  const p = during(t, beat, 0.72);

  const { canvasRef, overlay } = useThreeRenderer(
    (scene, camera) => {
      const floorY = -1.55;

      // ----- MODO A: "surface" (z = ax + by + c sobre rejilla xy) -----
      if (mode === "surface") {
        const fn = cur.fn ?? { a: 2, b: 1, c: 0 };
        const a = fn.a ?? 1;
        const b = fn.b ?? 1;
        const c = fn.c ?? 0;
        const maxX = cur.maxX ?? 5;
        const maxY = cur.maxY ?? 5;
        const evalZ = (x, y) => a * x + b * y + c;
        const corners = [evalZ(0, 0), evalZ(maxX, 0), evalZ(0, maxY), evalZ(maxX, maxY)];
        const minZ = Math.min(0, ...corners);
        const maxZ = cur.maxZ ?? Math.max(1, ...corners);
        const spanZ = Math.max(1, maxZ - minZ);

        const orbit = 0.68 + Math.sin(frame * 0.018) * 0.08;
        camera.position.set(Math.sin(orbit) * 13.2, 4.35, Math.cos(orbit) * 13.2);
        camera.lookAt(0, hasEq ? -0.45 : -0.58, 0);

        const S = 4.3;
        const Hmax = hasEq ? 2.25 : 2.65;
        const mapPt = (x, y, z) =>
          new THREE.Vector3(
            (x / maxX - 0.5) * S,
            floorY + 0.05 + ((z - minZ) / spanZ) * Hmax,
            (y / maxY - 0.5) * S,
          );

        // Piso cartesiano xy con grilla
        const floorGrid = new THREE.GridHelper(S, 5, 0x94a3b8, 0xcbd5e1);
        floorGrid.position.set(0, floorY + 0.02, 0);
        scene.add(floorGrid);

        // Ejes 3D (x, y, z)
        const origin = mapPt(0, 0, minZ);
        const xEnd = mapPt(maxX * 1.12, 0, minZ);
        const yEnd = mapPt(0, maxY * 1.12, minZ);
        const zEnd = mapPt(0, 0, minZ + spanZ * 1.05);
        const addAxis = (to, hex) => {
          const dir = new THREE.Vector3().subVectors(to, origin);
          const len = dir.length();
          const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, len, 12), makeRimMat(hex, 0.9));
          cyl.position.copy(origin).addScaledVector(dir, 0.5);
          cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
          scene.add(cyl);
        };
        addAxis(xEnd, 0x2563eb);
        addAxis(yEnd, 0xd97706);
        addAxis(zEnd, 0x047857);

        // Superficie 3D translúcida z = ax + by + c (animada subiendo desde el piso)
        const segs = 10;
        const surfGeo = new THREE.PlaneGeometry(1, 1, segs, segs);
        const posAttr = surfGeo.attributes.position;
        for (let i = 0; i < posAttr.count; i++) {
          const ux = posAttr.getX(i) + 0.5;
          const uy = posAttr.getY(i) + 0.5;
          const vx = ux * maxX;
          const vy = uy * maxY;
          const vz = lerp(minZ, evalZ(vx, vy), p);
          const pt = mapPt(vx, vy, vz);
          posAttr.setXYZ(i, pt.x, pt.y, pt.z);
        }
        surfGeo.computeVertexNormals();
        const surfMesh = new THREE.Mesh(
          surfGeo,
          new THREE.MeshPhysicalMaterial({
            color: 0x3b82f6,
            emissive: 0x1d4ed8,
            emissiveIntensity: 0.12,
            transparent: true,
            opacity: 0.48,
            roughness: 0.18,
            side: THREE.DoubleSide,
          }),
        );
        scene.add(surfMesh);
        scene.add(
          new THREE.LineSegments(
            new THREE.WireframeGeometry(surfGeo),
            new THREE.LineBasicMaterial({ color: 0x1d4ed8, transparent: true, opacity: 0.35 }),
          ),
        );

        // Punto destacado (x0, y0) → pilar vertical hasta la superficie
        let pPoint = null;
        let defaultPointLabel = null;
        if (Array.isArray(cur.point) && cur.point.length >= 2) {
          const [px, py] = cur.point;
          const pz = evalZ(px, py);
          const baseV = mapPt(px, py, minZ);
          const topV = mapPt(px, py, lerp(minZ, pz, p));
          const pillarH = Math.max(0.05, topV.y - baseV.y);
          const pillar = new THREE.Mesh(
            new THREE.CylinderGeometry(0.08, 0.08, pillarH, 20),
            makeLiquidMat(0xf59e0b, 0xb45309, 0.94, true),
          );
          pillar.position.set(baseV.x, baseV.y + pillarH / 2, baseV.z);
          pillar.castShadow = true;
          scene.add(pillar);

          const dot = new THREE.Mesh(
            new THREE.SphereGeometry(0.2, 28, 24),
            makeLiquidMat(0x10b981, 0x047857, 0.98, true),
          );
          dot.position.copy(topV);
          dot.castShadow = true;
          scene.add(dot);

          pPoint = projectTo2D(topV.clone().add(new THREE.Vector3(0, 0.45, 0)), camera);
          defaultPointLabel = `f(${fmtNumCL(px)}, ${fmtNumCL(py)}) = ${fmtNumCL(pz)}`;
        }

        const ax = cur.axisLabels ?? {};
        return {
          mode: "surface",
          pX: projectTo2D(xEnd.clone().add(new THREE.Vector3(0.55, 0, 0)), camera),
          pY: projectTo2D(yEnd.clone().add(new THREE.Vector3(0, 0, 0.55)), camera),
          pZ: projectTo2D(zEnd.clone().add(new THREE.Vector3(0, 0.08, 0)), camera),
          axisLabels: { x: ax.x ?? "x", y: ax.y ?? "y", z: ax.z ?? "z" },
          pPoint,
          pointLabel: cur.pointLabel ?? defaultPointLabel,
        };
      }

      // ----- MODO B: "lines" (dos rectas 3D en un plano cartesiano en perspectiva para `sistemas`) -----
      const lines = cur.lines ?? [
        { m: 1, b: 1, color: "blue", label: "y = x + 1" },
        { m: -1, b: 5, color: "amber", label: "y = 5 − x" },
      ];
      const min = cur.min ?? 0;
      const max = cur.max ?? 6;
      const span = Math.max(1, max - min);

      // Calcula intersección si no se entrega explícita
      let inter = cur.intersection ?? null;
      if (!inter && lines.length >= 2) {
        const dm = lines[0].m - lines[1].m;
        if (Math.abs(dm) > 1e-6) {
          const ix = (lines[1].b - lines[0].b) / dm;
          const iy = lines[0].m * ix + lines[0].b;
          inter = [Number(ix.toFixed(3)), Number(iy.toFixed(3))];
        }
      }

      const orbit = Math.sin(frame * 0.018) * 0.08;
      camera.position.set(orbit * 5.2, 5.4, hasEq ? 11.2 : 10.4);
      camera.lookAt(0, hasEq ? -0.88 : -1.02, 0.15);

      const S = 5.4;
      const map2D = (x, y, elev = 0.08) =>
        new THREE.Vector3(
          ((x - min) / span - 0.5) * S,
          floorY + elev,
          (0.5 - (y - min) / span) * S,
        );

      // Tablero cartesiano 3D
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(S + 0.5, 0.12, S + 0.5),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, metalness: 0.04 }),
      );
      board.position.set(0, floorY - 0.02, 0);
      board.receiveShadow = true;
      scene.add(board);

      const grid = new THREE.GridHelper(S, Math.min(10, Math.max(4, Math.round(span))), 0x94a3b8, 0xe2e8f0);
      grid.position.set(0, floorY + 0.05, 0);
      scene.add(grid);

      // Recorta cada recta a la caja [min, max] × [min, max] y la dibuja como tubo 3D
      const linePills = [];
      lines.forEach((ln, li) => {
        const col = resolveColor3D(ln.color, li);
        const pts = [];
        // Intersecciones con bordes de [min, max]
        const candidates = [
          [min, ln.m * min + ln.b],
          [max, ln.m * max + ln.b],
        ];
        if (Math.abs(ln.m) > 1e-6) {
          candidates.push([(min - ln.b) / ln.m, min], [(max - ln.b) / ln.m, max]);
        }
        candidates.forEach(([cx, cy]) => {
          if (cx >= min - 1e-4 && cx <= max + 1e-4 && cy >= min - 1e-4 && cy <= max + 1e-4) {
            if (!pts.some((q) => Math.hypot(q[0] - cx, q[1] - cy) < 1e-3)) pts.push([cx, cy]);
          }
        });
        if (pts.length >= 2) {
          pts.sort((u, v) => u[0] - v[0]);
          const startV = map2D(pts[0][0], pts[0][1], 0.14);
          const fullEndV = map2D(pts[1][0], pts[1][1], 0.14);
          const drawP = ease(t, LEAD + li * 10, LEAD + 28 + li * 10);
          const endV = startV.clone().lerp(fullEndV, Math.max(0.04, drawP));
          const tubeCurve = new THREE.LineCurve3(startV, endV);
          const tube = new THREE.Mesh(
            new THREE.TubeGeometry(tubeCurve, 12, 0.068, 14, false),
            makeLiquidMat(col.hex, col.emissive, 0.94, true),
          );
          tube.castShadow = true;
          scene.add(tube);

          if (ln.label) {
            const anchorV = li === 0 ? fullEndV : startV;
            const proj = projectTo2D(anchorV.clone().add(new THREE.Vector3(0, 0.4, 0)), camera);
            linePills.push({ x: clampSafeX(proj.x), y: clampSafeY(proj.y, hasEq), text: ln.label, col });
          }
        }
      });

      // Baliza 3D brillante en la intersección (solución del sistema)
      let pInter = null;
      if (inter && inter[0] >= min - 0.5 && inter[0] <= max + 0.5 && inter[1] >= min - 0.5 && inter[1] <= max + 0.5) {
        const popP = ease(t, LEAD + 22, LEAD + 40);
        const baseV = map2D(inter[0], inter[1], 0.08);
        const pinH = 1.25 * Math.max(0.05, popP);
        const pin = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.055, pinH, 16),
          makeLiquidMat(0x10b981, 0x047857, 0.92, true),
        );
        pin.position.set(baseV.x, baseV.y + pinH / 2, baseV.z);
        pin.castShadow = true;
        scene.add(pin);

        const beacon = new THREE.Mesh(
          new THREE.SphereGeometry(0.22 * Math.max(0.1, popP), 32, 24),
          makeLiquidMat(0x10b981, 0x047857, 0.98, true),
        );
        beacon.position.set(baseV.x, baseV.y + pinH, baseV.z);
        beacon.castShadow = true;
        scene.add(beacon);

        pInter = projectTo2D(new THREE.Vector3(baseV.x, baseV.y + pinH + 0.45, baseV.z), camera);
      }

      return {
        mode: "lines",
        linePills,
        pInter,
        interLabel: cur.intersectionLabel ?? (inter ? `Cruce: (${fmtNumCL(inter[0])}, ${fmtNumCL(inter[1])})` : cur.parallelLabel ?? null),
      };
    },
    [cur, t, beat, frame, hasEq, mode, p],
  );

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ width: W, height: H, display: "block" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <filter id="pill-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.1" />
          </filter>
        </defs>

        {overlay?.mode === "surface" && (
          <>
            <text x={clampSafeX(overlay.pX.x + 14)} y={clampSafeY(overlay.pX.y + 8, hasEq)} textAnchor="start" fontSize={34} fontWeight={800} fill={C.blueDark}>
              {overlay.axisLabels.x}
            </text>
            <text x={clampSafeX(overlay.pY.x - 14)} y={clampSafeY(overlay.pY.y + 10, hasEq)} textAnchor="end" fontSize={34} fontWeight={800} fill={C.amberDark}>
              {overlay.axisLabels.y}
            </text>
            <text x={clampSafeX(overlay.pZ.x + 28)} y={clampSafeY(overlay.pZ.y + 10, hasEq)} textAnchor="start" fontSize={34} fontWeight={800} fill={C.green}>
              {overlay.axisLabels.z}
            </text>
            {overlay.pPoint && overlay.pointLabel && (
              <CalloutPill
                x={clampSafeX(overlay.pPoint.x)}
                y={clampSafeY(overlay.pPoint.y, hasEq)}
                text={overlay.pointLabel}
                color={C.green}
                bg={C.greenSoft}
                border="#a7f3d0"
              />
            )}
            {cur.caption && (
              <CalloutPill x={960} y={785} text={cur.caption} color={C.ink} bg={C.surface} border={C.line} />
            )}
          </>
        )}

        {overlay?.mode === "lines" && (
          <>
            {overlay.linePills.map((lp, i) => (
              <CalloutPill key={i} x={lp.x} y={lp.y} text={lp.text} color={lp.col.css} bg={lp.col.soft} border={lp.col.border} />
            ))}
            {overlay.pInter && overlay.interLabel && (
              <CalloutPill
                x={clampSafeX(overlay.pInter.x)}
                y={clampSafeY(overlay.pInter.y, hasEq)}
                text={overlay.interLabel}
                color={C.green}
                bg={C.greenSoft}
                border="#a7f3d0"
              />
            )}
            {!overlay.pInter && overlay.interLabel && (
              <CalloutPill x={960} y={785} text={overlay.interLabel} color={C.red} bg={C.redSoft} border="#fecaca" />
            )}
          </>
        )}
      </svg>
    </div>
  );
}


