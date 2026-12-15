// Dibujos de la idea clave de cada lección: lo que dice el concepto, a la
// vista. Solo arman HTML y SVG, así se prueban y revisan sin abrir la app.
import { escape } from "./ui.js";

const coin = (v) => `<span class="coin coin-${v}">$${v}</span>`;
const coinRow = (v, n, label = `${n} × $${v} = ${(n * v).toLocaleString("es-CL")}`) =>
  `<div class="coin-row coin-row-${v}"><span class="coin-stack">${coin(v).repeat(n)}</span><span class="coin-total">${label}</span></div>`;
export const IDEA_VISUALS = {
  "base-valor-posicional": () => `<figure class="idea-visual" aria-label="482 en monedas: 4 de $100, 8 de $10 y 2 de $1">
      <div class="idea-number" aria-hidden="true"><span class="d-100">4</span><span class="d-10">8</span><span class="d-1">2</span></div>
      ${coinRow(100, 4)}${coinRow(10, 8)}${coinRow(1, 2)}
      <figcaption>400 + 80 + 2 = 482</figcaption>
    </figure>`,
  "base-suma-resta": () => `<figure class="idea-visual" aria-label="10 monedas de $1 se cambian por una de $10">
      ${coinRow(1, 10, "10 × $1")}
      <div class="idea-swap" aria-hidden="true">⇩ se cambian por</div>
      ${coinRow(10, 1, "1 × $10")}
      <figcaption>Eso es llevar. Al restar se hace al revés: una de $10 se cambia por 10 de $1.</figcaption>
    </figure>`,
  "base-fracciones": () => `<figure class="idea-visual" aria-label="Una barra cortada en 4 partes iguales con 3 pintadas: 3/4">
      ${fractionBar(3, 4)}
      <figcaption>Cortada en 4 partes iguales (abajo), se toman 3 (arriba): 3/4.</figcaption>
    </figure>`,
  "base-fracciones-equivalentes": () => `<figure class="idea-visual" aria-label="1/2, 2/4 y 4/8 pintan el mismo largo">
      ${fractionBar(1, 2)}${fractionBar(2, 4)}${fractionBar(4, 8)}
      <figcaption>1/2 = 2/4 = 4/8: la misma cantidad, cortada distinto.</figcaption>
    </figure>`,
  "base-fracciones-recta": () => `<figure class="idea-visual" aria-label="Recta del 0 al 1 dividida en 7 partes, con 3/7 marcado">
      <div class="idea-line" style="--parts:7">${Array.from({ length: 8 }, (_, i) =>
        `<span class="idea-tick${i === 3 ? " mark" : ""}" style="left:${(i / 7) * 100}%"></span>${
          i === 0 || i === 3 || i === 7 ? `<span class="idea-tick-label${i === 3 ? " mark" : ""}" style="left:${(i / 7) * 100}%">${i === 0 ? "0" : i === 7 ? "1" : "3/7"}</span>` : ""
        }`,
      ).join("")}<span class="idea-line-fill" style="width:${(3 / 7) * 100}%"></span></div>
      <figcaption>Del 0 al 1 en 7 partes iguales; se avanzan 3.</figcaption>
    </figure>`,
  "base-area": () => `<figure class="idea-visual" aria-label="Rectángulo de 5 por 3 cuadraditos: 15">
      <div class="idea-grid" style="--cols:5">${'<span class="idea-cell"></span>'.repeat(15)}</div>
      <figcaption>3 filas de 5 cuadraditos: 5 · 3 = 15.</figcaption>
    </figure>`,
  "base-volumen-cubitos": () => `<figure class="idea-visual" aria-label="Piso de 6 por 2 cubitos, repetido en 4 capas: 48">
      <div class="idea-layers">${Array.from({ length: 4 }, (_, i) =>
        `<div class="idea-layer"><div class="idea-grid small" style="--cols:6">${'<span class="idea-cell"></span>'.repeat(12)}</div><small>capa ${i + 1}</small></div>`,
      ).join("")}</div>
      <figcaption>12 cubitos por capa y 4 capas: 12 · 4 = 48.</figcaption>
    </figure>`,
  notables: () => `<figure class="idea-visual" aria-label="Cuadrado de lado x + 4 dividido en x², dos franjas de 4x y un cuadradito de 16">
      <div class="idea-square">
        <span class="sq-big">x²</span><span class="sq-strip">4x</span>
        <span class="sq-strip">4x</span><span class="sq-small">16</span>
      </div>
      <figcaption>(x + 4)² = x² + 4x + 4x + 16 = x² + 8x + 16.</figcaption>
    </figure>`,
  "base-multiplicar": () => figure("4 grupos de 3 puntos: 12", groupsOfDots(4, 3), "4 grupos de 3: 4 · 3 = 12."),
  "base-dividir": () => figure("12 puntos repartidos en 3 grupos de 4", groupsOfDots(3, 4), "12 repartidos entre 3: a cada grupo le tocan 4, porque 3 · 4 = 12."),
  "base-perimetro": () =>
    figure(
      "Rectángulo de 5 por 3 con el borde marcado: 16",
      svg("0 0 200 135", `<rect x="25" y="20" width="150" height="90" class="sv-soft sv-edge" />
        <text x="100" y="12" class="sv-label">5</text><text x="100" y="130" class="sv-label">5</text>
        <text x="12" y="70" class="sv-label">3</text><text x="188" y="70" class="sv-label">3</text>`),
      "Una vuelta completa al borde: 5 + 3 + 5 + 3 = 16.",
    ),
  "base-angulos-tipos": () =>
    figure(
      "Ángulos agudo de 35°, recto de 90°, obtuso de 135° y llano de 180°",
      `<div class="idea-angles">${[
        [35, "agudo"],
        [90, "recto"],
        [135, "obtuso"],
        [180, "llano"],
      ]
        .map(([deg, name]) => `<div>${angleSvg(deg)}<small><b>${deg}°</b> ${name}</small></div>`)
        .join("")}</div>`,
      "Menos de 90°, agudo; 90°, recto; entre 90° y 180°, obtuso; 180°, llano.",
    ),
  "jerarquia-mult": () =>
    figure(
      "En 3 + 4 · 2, la multiplicación va primero",
      `<div class="idea-chips"><span>3 +</span><span class="chip-box">4 · 2</span><span>→</span><span>3 +</span><span class="chip-box">8</span><span>→</span><span class="chip-result">11</span></div>`,
      "El paquete 4 · 2 se abre primero; después se suma.",
    ),
  enteros: () =>
    figure(
      "Ascensor: desde el piso −8 sube 15 pisos y llega al 7",
      svg("0 0 210 185", `<line x1="70" y1="10" x2="70" y2="170" class="sv-axis" />
        <rect x="70" y="90" width="120" height="80" class="sv-under" /><text x="150" y="134" class="sv-note">subterráneos</text>
        ${[-8, 0, 7].map((v) => `<line x1="64" y1="${90 - v * 8}" x2="76" y2="${90 - v * 8}" class="sv-axis" /><text x="56" y="${94 - v * 8}" class="sv-label end">${v < 0 ? "−" + -v : v}</text>`).join("")}
        <line x1="96" y1="154" x2="96" y2="40" class="sv-arrow" marker-end="url(#sv-ah-enteros)" /><text x="104" y="100" class="sv-label start accent">+15</text>
        ${arrowHead("sv-ah-enteros")}`),
      "Partir en −8 y subir 15 pisos deja en el piso 7: −8 + 15 = 7.",
    ),
  porcentajes: () =>
    figure(
      "Cuadrícula de 100 con 25 pintados: 25 %",
      `<div class="idea-grid pct" style="--cols:10">${Array.from({ length: 100 }, (_, i) => `<span class="idea-cell${i < 25 ? " on" : ""}"></span>`).join("")}</div>`,
      "25 de cada 100 cuadraditos: 25 %, que es un cuarto.",
    ),
  promedio: () =>
    figure(
      "Barras de 4, 5 y 6: al emparejarlas quedan todas en 5",
      `<div class="idea-bars">${[4, 5, 6].map((n) => `<span style="height:${n * 20}px" data-v="${n}"></span>`).join("")}<i style="bottom:${5 * 20}px">promedio 5</i></div>`,
      "Lo que le sobra al 6 se lo pasa al 4: las tres quedan en 5.",
    ),
  "probabilidad-teorica": () =>
    figure(
      "Caras de un dado del 1 al 6; las pares, 2, 4 y 6, marcadas",
      `<div class="idea-chips dice">${[1, 2, 3, 4, 5, 6].map((n) => `<span class="${n % 2 ? "" : "chip-box"}">${n}</span>`).join("")}</div>`,
      "Número par: 3 casos favorables de 6 posibles, 3/6 = 1/2.",
    ),
  combinatoria: () =>
    figure(
      "Tabla de 3 poleras por 2 pantalones: 6 tenidas",
      `<table class="idea-table"><tr><th></th><th>Jeans</th><th>Buzo</th></tr>${["roja", "azul", "verde"]
        .map((c) => `<tr><th>Polera ${c}</th><td>✓</td><td>✓</td></tr>`)
        .join("")}</table>`,
      "Cada polera va con los 2 pantalones: 3 · 2 = 6 tenidas.",
    ),
  "graficos-enganosos": () =>
    figure(
      "Las mismas barras de 98 y 100: con el eje desde 96 parecen el doble; desde 0, casi iguales",
      `<div class="idea-charts">${[
        ["Eje desde 96", 96],
        ["Eje desde 0", 0],
      ]
        .map(
          ([name, from]) =>
            `<div><div class="idea-bars small">${[98, 100].map((v) => `<span style="height:${((v - from) / (100 - from)) * 90}px" data-v="${v}"></span>`).join("")}</div><small>${name}</small></div>`,
        )
        .join("")}</div>`,
      "Los mismos datos: la diferencia real es solo 2.",
    ),
  angulos: () =>
    figure(
      "Triángulo con ángulos de 50°, 60° y 70°",
      svg("0 0 240 175", `<polygon points="20,160 220,160 138.5,18.8" class="sv-soft" />
        <text x="50" y="152" class="sv-label">50°</text><text x="192" y="152" class="sv-label">60°</text><text x="136" y="50" class="sv-label">70°</text>`),
      "50° + 60° + 70° = 180°: los tres ángulos de un triángulo siempre suman 180°.",
    ),
  "plano-cartesiano": () =>
    figure(
      "Plano cartesiano: el punto (3, 2) se mueve con el vector (4, −1) hasta (7, 1)",
      svg("0 0 280 165", `${Array.from({ length: 9 }, (_, i) => `<line x1="${20 + i * 30}" y1="20" x2="${20 + i * 30}" y2="140" class="sv-grid" />`).join("")}
        ${Array.from({ length: 5 }, (_, j) => `<line x1="20" y1="${140 - j * 30}" x2="260" y2="${140 - j * 30}" class="sv-grid" />`).join("")}
        <line x1="20" y1="140" x2="265" y2="140" class="sv-axis" /><line x1="20" y1="140" x2="20" y2="15" class="sv-axis" />
        ${[0, 2, 4, 6, 8].map((x) => `<text x="${20 + x * 30}" y="156" class="sv-note">${x}</text>`).join("")}
        <line x1="110" y1="80" x2="222" y2="108" class="sv-arrow" marker-end="url(#sv-ah-plano)" />
        <circle cx="110" cy="80" r="5" class="sv-dot" /><circle cx="230" cy="110" r="5" class="sv-dot accent" />
        <text x="104" y="70" class="sv-label end">(3, 2)</text><text x="236" y="100" class="sv-label start accent">(7, 1)</text>
        ${arrowHead("sv-ah-plano")}`),
      "Desde (3, 2): 4 a la derecha y 1 hacia abajo. Llega a (3 + 4, 2 − 1) = (7, 1).",
    ),
  circulos: () =>
    figure(
      "Rueda y pizza de radio 3 y diámetro 6: el borde es el perímetro y lo de adentro es el área",
      svg("0 0 240 190", `<circle cx="105" cy="92" r="68" class="sv-soft" />
        <circle cx="105" cy="92" r="68" class="sv-edge thin" />
        <line x1="105" y1="92" x2="173" y2="92" class="sv-edge" /><text x="139" y="84" class="sv-label accent">r = 3</text>
        <line x1="105" y1="24" x2="105" y2="160" class="sv-dash" /><text x="99" y="54" class="sv-label end">d = 6</text>
        <text x="105" y="132" class="sv-note">pizza = área (π·r²)</text>
        <text x="105" y="180" class="sv-note">vuelta de rueda = borde (2·π·r)</text>
        <circle cx="105" cy="92" r="3.5" class="sv-dot" />`),
      "Radio r = 3 (cuerda) y diámetro d = 6: el borde es una vuelta de rueda (2·π·r) y lo de adentro es la pizza completa (π·r²).",
    ),
  "sectores-circulares": () =>
    figure(
      "Círculo con un sector de 90°: un cuarto",
      svg("0 0 180 180", `<circle cx="90" cy="90" r="70" class="sv-soft" />
        <path d="M90,90 L160,90 A70,70 0 0,0 90,20 Z" class="sv-fill" /><text x="112" y="76" class="sv-label">90°</text>`),
      "90° de 360° es 1/4: el sector tiene un cuarto del área del círculo.",
    ),
  pitagoras: () =>
    figure(
      "Triángulo rectángulo de catetos 3 y 4 e hipotenusa 5, con un cuadrado sobre cada lado: 9, 16 y 25",
      svg("-10 -100 320 350", `<polygon points="90,30 90,120 0,120 0,30" class="sv-sq a" /><text x="45" y="81" class="sv-big">9</text>
        <polygon points="90,120 210,120 210,240 90,240" class="sv-sq b" /><text x="150" y="186" class="sv-big">16</text>
        <polygon points="90,30 210,120 300,0 180,-90" class="sv-sq c" /><text x="195" y="21" class="sv-big">25</text>
        <polygon points="90,30 90,120 210,120" class="sv-tri" />
        <text x="98" y="82" class="sv-label lg start">3</text><text x="150" y="114" class="sv-label lg">4</text><text x="138" y="72" class="sv-label lg end">5</text>`),
      "El cuadrado de la hipotenusa es igual a los otros dos juntos: 9 + 16 = 25.",
    ),
  trigonometria: () =>
    figure(
      "Triángulo rectángulo mirado desde el ángulo α: opuesto 3, adyacente 4, hipotenusa 5",
      svg("0 0 300 165", `<polygon points="40,130 200,130 200,10" class="sv-tri" />
        <polyline points="188,130 188,118 200,118" class="sv-axis" />
        <text x="66" y="124" class="sv-label accent">α</text>
        <text x="120" y="150" class="sv-label">adyacente 4</text>
        <text x="208" y="75" class="sv-label start">opuesto 3</text>
        <text x="110" y="60" class="sv-label end">hipotenusa 5</text>`),
      "Desde α: seno = 3/5, coseno = 4/5 y tangente = 3/4.",
    ),
  tales: () =>
    figure(
      "Dos rectas cortadas por tres paralelas: trozos 2 y 4 en una, 3 y x en la otra",
      svg("0 0 210 185", `${[50, 90, 170].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="185" class="sv-dash" />`).join("")}
        <line x1="10" y1="175" x2="200" y2="127.5" class="sv-axis" /><line x1="10" y1="175" x2="200" y2="4" class="sv-axis" />
        <text x="70" y="176" class="sv-label">2</text><text x="130" y="161" class="sv-label">4</text>
        <text x="64" y="118" class="sv-label end">3</text><text x="124" y="64" class="sv-label end accent">x</text>`),
      "Si 2 pasa a 4 (el doble), 3 pasa a 6: x = 6.",
    ),
  "base-redondeo": () =>
    figure(
      "Recta del 40 al 50: el 47 queda más cerca del 50",
      svg("0 0 280 90", `<line x1="20" y1="60" x2="260" y2="60" class="sv-axis" />
        ${Array.from({ length: 11 }, (_, i) => `<line x1="${20 + i * 24}" y1="${i % 5 ? 55 : 50}" x2="${20 + i * 24}" y2="${i % 5 ? 65 : 70}" class="sv-axis" />`).join("")}
        ${[40, 45, 50].map((v) => `<text x="${20 + (v - 40) * 24}" y="86" class="sv-label">${v}</text>`).join("")}
        <path d="M188,52 Q224,14 258,48" class="sv-arrow" fill="none" marker-end="url(#sv-ah-redondeo)" />
        <circle cx="188" cy="60" r="6" class="sv-dot accent" /><text x="188" y="40" class="sv-label end accent">47</text>
        ${arrowHead("sv-ah-redondeo")}`),
      "Al 47 le faltan 3 para el 50 y le sobran 7 desde el 40: se redondea a 50.",
    ),
  "base-numeros-grandes": () =>
    figure(
      "7.050.300 separado en millones, miles y unidades",
      `<table class="idea-table places"><tr><th class="p-m">Millones</th><th class="p-k">Miles</th><th class="p-u">Unidades</th></tr><tr><td class="p-m">7</td><td class="p-k">050</td><td class="p-u">300</td></tr></table>`,
      "Grupos de tres cifras desde la derecha: siete millones, cincuenta mil, trescientos.",
    ),
  "base-decimales": () =>
    figure(
      "Un metro en 10 tramos de 10 cm, con la mitad pintada: 0,5 m = 50 cm",
      fractionBar(5, 10, "0,5 m"),
      "1 metro = 100 cm. La mitad, 0,5 m, son 50 cm.",
    ),
  "base-longitud": () =>
    figure(
      "Escalera de unidades: km, m, cm y mm",
      `<div class="idea-chips units"><span class="chip-box">km</span><small>· 1.000</small><span class="chip-box">m</span><small>· 100</small><span class="chip-box">cm</span><small>· 10</small><span class="chip-box">mm</span></div>`,
      "Hacia la derecha (unidades más chicas) se multiplica; hacia la izquierda, se divide.",
    ),
  "base-tiempo": () =>
    figure(
      "De 9:40 a 10:00 son 20 minutos y de 10:00 a 10:15, 15 minutos más",
      svg("0 0 300 90", `<line x1="20" y1="55" x2="280" y2="55" class="sv-axis" />
        ${[[20, "9:40"], [160, "10:00"], [265, "10:15"]].map(([x, t]) => `<line x1="${x}" y1="47" x2="${x}" y2="63" class="sv-axis" /><text x="${x}" y="82" class="sv-label">${t}</text>`).join("")}
        <path d="M24,42 Q90,12 156,42" class="sv-edge thin" fill="none" /><text x="90" y="20" class="sv-label accent">20 min</text>
        <path d="M164,42 Q212,16 261,42" class="sv-edge thin" fill="none" /><text x="212" y="22" class="sv-label accent">15 min</text>`),
      "Primero hasta la hora en punto, después lo que sigue: 20 + 15 = 35 minutos.",
    ),
  "base-simetria": () =>
    figure(
      "Figura con un eje de simetría vertical: las dos mitades calzan",
      svg("0 0 200 150", `<polygon points="100,20 40,70 55,70 55,130 100,130" class="sv-fill" />
        <polygon points="100,20 160,70 145,70 145,130 100,130" class="sv-soft" />
        <line x1="100" y1="5" x2="100" y2="145" class="sv-dash" /><text x="106" y="14" class="sv-note" text-anchor="start">eje</text>`),
      "Al doblar por la línea punteada, una mitad cae justo sobre la otra.",
    ),
  "base-paralelas": () =>
    figure(
      "Dos rectas paralelas y una perpendicular que las corta en ángulo recto",
      svg("0 0 240 130", `<line x1="10" y1="40" x2="230" y2="40" class="sv-axis" /><line x1="10" y1="90" x2="230" y2="90" class="sv-axis" />
        <line x1="185" y1="10" x2="185" y2="120" class="sv-edge thin" />
        <polyline points="185,28 197,28 197,40" class="sv-edge thin" fill="none" /><polyline points="185,78 197,78 197,90" class="sv-edge thin" fill="none" />
        <text x="12" y="32" class="sv-note" text-anchor="start">paralelas: nunca se juntan</text><text x="179" y="118" class="sv-note" text-anchor="end">perpendicular</text>`),
      "Las paralelas van en la misma dirección; la perpendicular las corta formando ángulos de 90°.",
    ),
  "fracciones-suma": () =>
    figure(
      "1/2 es igual a 2/4; con 1/4 más se llega a 3/4",
      `${fractionBar(1, 2)}${fractionBar(2, 4)}${fractionBar(3, 4)}`,
      "La mitad son 2 cuartos; 2/4 + 1/4 = 3/4. El número de abajo no se suma.",
    ),
  "fracciones-mixtos": () =>
    figure(
      "7 cuartos: un entero completo de 4 cuartos y 3 cuartos más",
      `${fractionBar(4, 4, "1 entero")}${fractionBar(3, 4)}`,
      "Con 4 de los 7 cuartos se arma 1 entero y sobran 3: 7/4 = 1 3/4.",
    ),
  razones: () =>
    figure(
      "Por cada 2 rojas hay 3 azules; con el doble, 4 rojas y 6 azules",
      `<div class="idea-ratio">${[1, 2].map((k) => `<div>${'<i class="dot"></i>'.repeat(2 * k)}<b>:</b>${'<i class="dot blue"></i>'.repeat(3 * k)}<small>${2 * k} : ${3 * k}</small></div>`).join("")}</div>`,
      "Si las rojas se duplican, las azules también: 2 : 3 es lo mismo que 4 : 6.",
    ),
  "proporcion-inversa": () =>
    figure(
      "2 pintores por 6 días y 4 pintores por 3 días: el mismo trabajo de 12",
      `<div class="idea-layers">${[
        [6, 2, "2 pintores · 6 días"],
        [3, 4, "4 pintores · 3 días"],
      ]
        .map(([cols, rows, name]) => `<div class="idea-layer"><div class="idea-grid" style="--cols:${cols}">${'<span class="idea-cell"></span>'.repeat(cols * rows)}</div><small>${name}</small></div>`)
        .join("")}</div>`,
      "El doble de pintores tarda la mitad: 2 · 6 = 4 · 3 = 12.",
    ),
  "area-triangulos": () =>
    figure(
      "Triángulo de base 6 y altura 4 dentro de un rectángulo de 6 por 4",
      svg("0 0 230 175", `<rect x="25" y="20" width="180" height="120" class="sv-soft" />
        <polygon points="25,140 205,140 115,20" class="sv-fill" />
        <line x1="115" y1="20" x2="115" y2="140" class="sv-dash" />
        <text x="115" y="160" class="sv-label">base 6</text><text x="122" y="84" class="sv-label start">altura 4</text>`),
      "El triángulo ocupa la mitad del rectángulo: 6 · 4 ÷ 2 = 12 cm².",
    ),
  "area-trapecio": () =>
    figure(
      "Dos trapecios iguales, uno dado vuelta, forman un paralelogramo de base 8 + 4",
      svg("0 0 300 125", `<polygon points="20,85 180,85 120,25 40,25" class="sv-fill" />
        <polygon points="180,85 260,85 280,25 120,25" class="sv-soft" />
        <text x="100" y="104" class="sv-label">8</text><text x="80" y="18" class="sv-label">4</text>
        <text x="220" y="104" class="sv-label">4</text><text x="200" y="18" class="sv-label">8</text>
        <text x="150" y="122" class="sv-note">base del paralelogramo: 8 + 4 = 12</text>`),
      "El paralelogramo mide (8 + 4) · 3 = 36; cada trapecio es la mitad: 18.",
    ),
  volumen: () =>
    figure(
      "Piso de 4 por 3 cubitos, repetido en 2 capas: 24",
      `<div class="idea-layers">${[1, 2].map((i) => `<div class="idea-layer"><div class="idea-grid small" style="--cols:4">${'<span class="idea-cell"></span>'.repeat(12)}</div><small>capa ${i}</small></div>`).join("")}</div>`,
      "Área de la base 4 · 3 = 12 y altura 2 capas: 12 · 2 = 24 cm³.",
    ),
  raices: () =>
    figure(
      "49 baldosas forman un cuadrado de 7 por 7",
      `<div class="idea-grid small" style="--cols:7">${'<span class="idea-cell"></span>'.repeat(49)}</div>`,
      "49 baldosas en un cuadrado: cada lado tiene 7. √49 = 7.",
    ),
  logaritmos: () =>
    figure(
      "2 · 2 · 2 = 8: el 2 se multiplica 3 veces, así que log₂ 8 = 3",
      `<div class="idea-chips"><span class="chip-box">2</span><span>·</span><span class="chip-box">2</span><span>·</span><span class="chip-box">2</span><span>= 8</span></div><p class="idea-under">3 veces</p>`,
      "El logaritmo cuenta las veces: log₂ 8 = 3.",
    ),
  isometrias: () =>
    figure(
      "El punto (3, 2), su reflejo en el eje y en (−3, 2) y su giro de 180° en (−3, −2)",
      plot([-4, 4], [-3, 3], (X, Y) => `<line x1="${X(0)}" y1="${Y(-3)}" x2="${X(0)}" y2="${Y(3)}" class="sv-edge thin" />
        ${dot(X, Y, 3, 2, "", "(3, 2)", "start")}${dot(X, Y, -3, 2, "accent", "(−3, 2)", "end")}${dot(X, Y, -3, -2, "accent", "(−3, −2)", "end")}`, { ux: 26 }),
      "Reflejar en el eje y cambia el signo de la x; girar 180° cambia el de las dos.",
    ),
  funcion: () =>
    figure(
      "Gráfico de f(x) = 2x + 5: entrada fija al parque de 5 y suma 2 por cada juego",
      plot([0, 4], [0, 13], (X, Y) => `<line x1="${X(0)}" y1="${Y(5)}" x2="${X(4)}" y2="${Y(13)}" class="sv-edge thin" />
        ${dot(X, Y, 0, 5, "", "entrada 5", "start")}${[1, 2].map((x) => dot(X, Y, x, 2 * x + 5, "")).join("")}${dot(X, Y, 3, 11, "accent", "3 juegos: 11", "end")}`, { ux: 50, uy: 11, ey: 5 }),
      "Entrada fija al parque 5 (n) más 2 por cada juego (m): con 3 juegos, f(3) = 2 · 3 + 5 = 11.",
    ),
  sistemas: () =>
    figure(
      "Las rectas x + y = 10 y x − y = 4 se cortan en (7, 3)",
      plot([0, 10], [0, 10], (X, Y) => `<line x1="${X(0)}" y1="${Y(10)}" x2="${X(10)}" y2="${Y(0)}" class="sv-axis" />
        <line x1="${X(4)}" y1="${Y(0)}" x2="${X(10)}" y2="${Y(6)}" class="sv-edge thin" />
        <text x="${X(3.4)}" y="${Y(7.8)}" class="sv-note" text-anchor="start">x + y = 10</text><text x="${X(9.8)}" y="${Y(6.6)}" class="sv-note" text-anchor="end">x − y = 4</text>
        ${dot(X, Y, 7, 3, "accent", "(7, 3)", "start")}`, { ux: 20, ex: 2, ey: 2 }),
      "El punto donde se cortan cumple las dos pistas a la vez: x = 7 e y = 3.",
    ),
  "funcion-cuadratica": () =>
    figure(
      "Parábola f(x) = x² − 6x + 5 con vértice en (3, −4) y corte en el eje y en 5",
      plot([0, 6], [-5, 6], (X, Y) => `<polyline points="${Array.from({ length: 61 }, (_, i) => i / 10)
        .filter((x) => x * x - 6 * x + 5 <= 6)
        .map((x) => `${X(x)},${Y(x * x - 6 * x + 5)}`)
        .join(" ")}" class="sv-edge thin" fill="none" />
        ${dot(X, Y, 3, -4, "accent", "vértice (3, −4)", "start")}${dot(X, Y, 0, 5, "", "5", "start")}`, { ux: 36, uy: 14, ey: 2 }),
      "a = 1 es positivo: abre hacia arriba. El vértice está en x = 6 ÷ 2 = 3.",
    ),
  "diagrama-cajon": () =>
    figure(
      "Diagrama de cajón con mínimo 3, Q1 10, mediana 15, Q3 21 y máximo 40",
      svg("0 0 280 100", `<line x1="20" y1="85" x2="260" y2="85" class="sv-axis" />
        ${[0, 10, 20, 30, 40].map((v) => `<text x="${20 + v * 6}" y="99" class="sv-note">${v}</text>`).join("")}
        <line x1="38" y1="45" x2="80" y2="45" class="sv-axis" /><line x1="146" y1="45" x2="260" y2="45" class="sv-axis" />
        <line x1="38" y1="35" x2="38" y2="55" class="sv-axis" /><line x1="260" y1="35" x2="260" y2="55" class="sv-axis" />
        <rect x="80" y="25" width="66" height="40" class="sv-fill" /><line x1="110" y1="25" x2="110" y2="65" class="sv-axis" />
        <text x="113" y="18" class="sv-note">RIC = 21 − 10 = 11</text>`),
      "La caja va de Q1 = 10 a Q3 = 21 y guarda la mitad central de los datos.",
    ),
  "arboles-probabilidad": () =>
    figure(
      "Árbol: primera bolita verde 3/10 o negra 7/10; si fue verde, la segunda es verde 2/9 o negra 7/9",
      svg("0 0 300 160", `<line x1="20" y1="80" x2="120" y2="40" class="sv-edge thin" /><line x1="20" y1="80" x2="120" y2="125" class="sv-axis" />
        <line x1="140" y1="40" x2="240" y2="15" class="sv-edge thin" /><line x1="140" y1="40" x2="240" y2="65" class="sv-axis" />
        <text x="130" y="45" class="sv-label accent">V</text><text x="130" y="130" class="sv-label">N</text>
        <text x="250" y="20" class="sv-label accent start">V</text><text x="250" y="70" class="sv-label start">N</text>
        <text x="62" y="50" class="sv-note">3/10</text><text x="62" y="118" class="sv-note">7/10</text>
        <text x="190" y="18" class="sv-note">2/9</text><text x="190" y="66" class="sv-note">7/9</text>`),
      "Dos verdes es multiplicar por la rama: 3/10 · 2/9 = 6/90 = 1/15.",
    ),
  "potencias-10": () =>
    figure(
      "Ascensor de potencias de 10: 10⁰ = 1, 10¹ = 10, 10² = 100, 10³ = 1.000",
      svg(
        "0 0 290 155",
        `${[
          [0, "10⁰", "1", 122],
          [1, "10¹", "10", 88],
          [2, "10²", "100", 54],
          [3, "10³", "1.000", 20],
        ]
          .map(
            ([p, exp, val, y]) =>
              `<rect x="26" y="${y}" width="180" height="26" rx="6" class="${p === 3 ? "sv-fill" : "sv-soft"}" />
               <text x="62" y="${y + 18}" class="sv-label">${exp}</text>
               <text x="112" y="${y + 18}" class="sv-note">=</text>
               <text x="160" y="${y + 18}" class="sv-label${p === 3 ? " accent" : ""}">${val}</text>`,
          )
          .join("")}
        <line x1="226" y1="132" x2="226" y2="26" class="sv-arrow" marker-end="url(#sv-ah-p10)" />
        <text x="236" y="84" class="sv-label start accent">× 10</text>
        <text x="236" y="100" class="sv-note" text-anchor="start">por piso</text>
        ${arrowHead("sv-ah-p10")}`,
      ),
      "Cada piso que sube el exponente multiplica por 10 y agrega un cero al lugar posicional.",
    ),
  "raices-enesimas": () =>
    figure(
      "Triángulo de potencia, raíz y logaritmo: 2³ = 8, raíz cúbica de 8 = 2 y log base 2 de 8 = 3",
      svg(
        "0 0 300 175",
        `<polygon points="150,24 46,144 254,144" class="sv-soft" />
        <circle cx="150" cy="24" r="18" class="sv-sq b" /><text x="150" y="30" class="sv-label">2</text>
        <circle cx="46" cy="144" r="18" class="sv-sq c" /><text x="46" y="150" class="sv-label">3</text>
        <circle cx="254" cy="144" r="18" class="sv-sq a" /><text x="254" y="150" class="sv-label accent">8</text>
        <text x="150" y="64" class="sv-note">base</text>
        <text x="46" y="172" class="sv-note">exponente</text>
        <text x="254" y="172" class="sv-note">resultado</text>
        <text x="72" y="78" class="sv-label end">2³ = 8</text>
        <text x="228" y="78" class="sv-label start">∛8 = 2</text>
        <text x="150" y="132" class="sv-label accent">log₂ 8 = 3</text>`,
      ),
      "Potencia, raíz enésima y logaritmo son tres formas de mirar la misma relación: 8^(1/3) = ∛8 = 2.",
    ),
  "crecimiento-exponencial": () =>
    figure(
      "Comparación entre suma pareja (+2) y crecimiento exponencial (×2): 1, 2, 4, 8, 16",
      plot(
        [0, 4],
        [0, 16],
        (X, Y) => `<polyline points="${[0, 1, 2, 3, 4].map((t) => `${X(t)},${Y(1 + 2 * t)}`).join(" ")}" class="sv-dash" fill="none" />
          <polyline points="${Array.from({ length: 41 }, (_, i) => i / 10).map((t) => `${X(t)},${Y(2 ** t)}`).join(" ")}" class="sv-edge thin" fill="none" />
          ${[0, 1, 2, 3, 4].map((t) => dot(X, Y, t, 2 ** t, t === 4 ? "accent" : "")).join("")}
          <text x="${X(3.9)}" y="${Y(10)}" class="sv-note" text-anchor="end">lineal (+2)</text>
          <text x="${X(2.9)}" y="${Y(14)}" class="sv-label accent">× 2 cada paso</text>`,
        { ux: 48, uy: 8.5, ey: 4 },
      ),
      "Sumar 2 avanza parejo; multiplicar por 2 despega rápido: 1 → 2 → 4 → 8 → 16.",
    ),
  "modelos-exp-log": () =>
    figure(
      "El acordeón logarítmico pliega cada salto de ×10 en un paso de +1",
      svg(
        "0 0 300 135",
        `<text x="150" y="16" class="sv-note">Escala real (multiplica × 10)</text>
        <line x1="28" y1="36" x2="272" y2="36" class="sv-axis" />
        ${[
          [28, "1"],
          [109, "10"],
          [190, "100"],
          [272, "1.000"],
        ]
          .map(([x, lbl], i) => `<circle cx="${x}" cy="36" r="5" class="sv-dot" /><text x="${x}" y="55" class="sv-label">${lbl}</text>${i < 3 ? `<text x="${x + 40}" y="30" class="sv-note">×10</text>` : ""}`)
          .join("")}
        <text x="150" y="76" class="sv-label accent">⇩ log₁₀ pliega cada ×10 en +1</text>
        <line x1="28" y1="98" x2="272" y2="98" class="sv-edge thin" />
        ${[
          [28, "0"],
          [109, "1"],
          [190, "2"],
          [272, "3"],
        ]
          .map(([x, lbl], i) => `<circle cx="${x}" cy="98" r="5" class="sv-dot accent" /><text x="${x}" y="118" class="sv-label accent">${lbl}</text>${i < 3 ? `<text x="${x + 40}" y="92" class="sv-note">+1</text>` : ""}`)
          .join("")}`,
      ),
      "Cada paso +1 en Richter o pH es un salto de × 10 en el tamaño real.",
    ),
  irracionales: () =>
    figure(
      "Cuadrado de lado 1 con diagonal √2 girada con arco hasta la recta numérica en 1,414",
      svg(
        "0 0 280 145",
        `<line x1="26" y1="110" x2="262" y2="110" class="sv-axis" />
        <rect x="40" y="30" width="80" height="80" class="sv-sq b" />
        <line x1="40" y1="110" x2="120" y2="30" class="sv-edge thin" />
        <path d="M120,30 A113.1,113.1 0 0,1 153.1,110" class="sv-dash" fill="none" />
        <circle cx="40" cy="110" r="4" class="sv-dot" /><text x="40" y="130" class="sv-label">0</text>
        <circle cx="120" cy="110" r="4" class="sv-dot" /><text x="120" y="130" class="sv-label">1</text>
        <circle cx="153.1" cy="110" r="5.5" class="sv-dot accent" /><text x="160" y="130" class="sv-label accent">√2</text>
        <circle cx="200" cy="110" r="4" class="sv-dot" /><text x="200" y="130" class="sv-label">2</text>
        <text x="72" y="64" class="sv-label accent">√2</text>
        <text x="30" y="74" class="sv-note">1</text>
        <text x="80" y="104" class="sv-note">1</text>`,
      ),
      "La diagonal del cuadrado 1 × 1 cae en √2 ≈ 1,414…: tiene lugar exacto en la recta, pero no es fracción.",
    ),
  "probabilidad-condicional": () =>
    figure(
      "De 100 personas, la lupa apaga las 60 que no cumplen B y mira solo las 40 de B: 12 cumplen A y B",
      svg(
        "0 0 300 130",
        `<rect x="18" y="24" width="160" height="72" rx="6" class="sv-under" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5 4" />
        <text x="98" y="56" class="sv-note">Descartados (no B)</text>
        <text x="98" y="74" class="sv-note">60 personas · se apagan</text>
        <rect x="184" y="24" width="98" height="72" rx="6" class="sv-sq b" />
        <rect x="184" y="24" width="98" height="28" rx="6" class="sv-fill" />
        <text x="233" y="43" class="sv-label accent">A y B: 12</text>
        <text x="233" y="74" class="sv-label">Solo B: 28</text>
        <text x="233" y="114" class="sv-label accent">Nuevo total B = 40</text>`,
      ),
      "Sabiendo que pasó B, se apaga el resto: P(A | B) = 12 ÷ 40 = 3/10 (30 %).",
    ),
  "funciones-trigonometricas": () =>
    figure(
      "La rueda de la fortuna de radio 1 dibuja la altura del seno al girar de 0° a 360°",
      svg(
        "0 0 310 140",
        `<circle cx="62" cy="70" r="42" class="sv-soft" />
        <line x1="12" y1="70" x2="112" y2="70" class="sv-grid" /><line x1="62" y1="20" x2="62" y2="120" class="sv-grid" />
        <circle cx="62" cy="28" r="5" class="sv-dot accent" />
        <line x1="62" y1="28" x2="165" y2="28" class="sv-dash" />
        <text x="62" y="18" class="sv-note">90° (1)</text><text x="62" y="132" class="sv-note">270° (−1)</text>
        <line x1="128" y1="70" x2="298" y2="70" class="sv-axis" /><line x1="128" y1="20" x2="128" y2="120" class="sv-axis" />
        <polyline points="${Array.from({ length: 37 }, (_, i) => `${(128 + i * 4.5).toFixed(1)},${(70 - 42 * Math.sin((i * 10 * Math.PI) / 180)).toFixed(1)}`).join(" ")}" class="sv-edge thin" fill="none" />
        <circle cx="168.5" cy="28" r="5" class="sv-dot accent" />
        <text x="168.5" y="18" class="sv-note">90°</text><text x="209" y="86" class="sv-note">180°</text><text x="290" y="86" class="sv-note">360°</text>`,
      ),
      "Al girar la rueda, la altura sube a 1 en 90°, vuelve a 0 en 180° y baja a −1 en 270°.",
    ),
  "recta-pendiente": () =>
    figure(
      "Escalera de la pendiente en y = 2x + 1: corta en 1 y sube 2 por cada paso a la derecha",
      plot(
        [0, 3],
        [0, 7],
        (X, Y) => `<line x1="${X(0)}" y1="${Y(1)}" x2="${X(3)}" y2="${Y(7)}" class="sv-edge thin" />
          <polyline points="${X(1)},${Y(3)} ${X(2)},${Y(3)} ${X(2)},${Y(5)}" class="sv-dash" fill="none" />
          <text x="${X(1.5)}" y="${Y(2.2)}" class="sv-note">Δx = 1</text>
          <text x="${X(2.15)}" y="${Y(4)}" class="sv-label start accent">Δy = +2</text>
          ${dot(X, Y, 0, 1, "accent", "n = 1", "start")}${dot(X, Y, 1, 3)}${dot(X, Y, 2, 5)}`,
        { ux: 54, uy: 18, ey: 2 },
      ),
      "n = 1 es el corte en el eje y; la pendiente m = Δy ÷ Δx = 2 ÷ 1 = 2.",
    ),
  "sistemas-metodos": () =>
    figure(
      "Los tres destinos de dos rectas: se cruzan (1 solución), paralelas (0) o coincidentes (infinitas)",
      svg(
        "0 0 306 112",
        `<g transform="translate(8,8)">
          <rect x="0" y="0" width="88" height="74" rx="6" class="sv-under" stroke="#cbd5e1" />
          <line x1="12" y1="62" x2="76" y2="14" class="sv-axis" /><line x1="12" y1="20" x2="76" y2="58" class="sv-edge thin" />
          <circle cx="44" cy="39" r="4.5" class="sv-dot accent" />
          <text x="44" y="92" class="sv-label">1 solución</text>
        </g>
        <g transform="translate(109,8)">
          <rect x="0" y="0" width="88" height="74" rx="6" class="sv-under" stroke="#cbd5e1" />
          <line x1="12" y1="54" x2="76" y2="16" class="sv-axis" /><line x1="12" y1="68" x2="76" y2="30" class="sv-edge thin" />
          <text x="44" y="92" class="sv-label">0 (paralelas)</text>
        </g>
        <g transform="translate(210,8)">
          <rect x="0" y="0" width="88" height="74" rx="6" class="sv-under" stroke="#cbd5e1" />
          <line x1="12" y1="60" x2="76" y2="16" class="sv-edge" /><line x1="12" y1="60" x2="76" y2="16" class="sv-axis" stroke-dasharray="6 4" />
          <text x="44" y="92" class="sv-label accent">∞ (la misma)</text>
        </g>`,
      ),
      "Distinta pendiente → se cruzan (1). Igual pendiente y distinto corte → paralelas (0). Misma recta → infinitas.",
    ),
  inecuaciones: () =>
    figure(
      "Recta numérica con el rayo x > 4: círculo abierto en 4 porque el borde queda fuera",
      svg(
        "0 0 280 86",
        `<line x1="20" y1="48" x2="260" y2="48" class="sv-axis" />
        ${[0, 2, 4, 6, 8, 10].map((v) => `<line x1="${28 + v * 22}" y1="43" x2="${28 + v * 22}" y2="53" class="sv-axis" /><text x="${28 + v * 22}" y="70" class="sv-note">${v}</text>`).join("")}
        <line x1="122" y1="48" x2="254" y2="48" class="sv-arrow" marker-end="url(#sv-ah-inec)" />
        <circle cx="116" cy="48" r="6" fill="#ffffff" stroke="#e45735" stroke-width="3" />
        <text x="184" y="26" class="sv-label accent">x > 4 (el 4 no entra)</text>
        ${arrowHead("sv-ah-inec")}`,
      ),
      "Una desigualdad marca un rayo infinito: círculo abierto para > o <; relleno para ≥ o ≤.",
    ),
  "sistemas-inecuaciones": () =>
    figure(
      "Intersección de x > 2 y x ≤ 7 en la recta numérica: tramo sombreado entre 2 abierto y 7 cerrado",
      svg(
        "0 0 290 128",
        `<rect x="74" y="20" width="110" height="72" class="sv-sq a" opacity="0.55" />
        <line x1="22" y1="92" x2="268" y2="92" class="sv-axis" />
        ${[0, 2, 4, 6, 7, 8, 10].map((v) => `<line x1="${30 + v * 22}" y1="87" x2="${30 + v * 22}" y2="97" class="sv-axis" /><text x="${30 + v * 22}" y="114" class="sv-note">${v}</text>`).join("")}
        <line x1="80" y1="36" x2="260" y2="36" class="sv-arrow" marker-end="url(#sv-ah-si1)" />
        <circle cx="74" cy="36" r="5" fill="#ffffff" stroke="#e45735" stroke-width="2.5" />
        <text x="234" y="28" class="sv-note">x > 2</text>
        <line x1="184" y1="62" x2="28" y2="62" class="sv-axis" />
        <circle cx="184" cy="62" r="5" class="sv-dot" />
        <text x="48" y="54" class="sv-note">x ≤ 7</text>
        <line x1="80" y1="92" x2="184" y2="92" class="sv-edge" />
        <circle cx="74" cy="92" r="5" fill="#ffffff" stroke="#e45735" stroke-width="2.5" />
        <circle cx="184" cy="92" r="5" class="sv-dot accent" />
        <text x="129" y="84" class="sv-label accent">2 < x ≤ 7</text>
        ${arrowHead("sv-ah-si1")}`,
      ),
      "Solo sirve la zona donde se cruzan las dos flechas: enteros 3, 4, 5, 6 y 7.",
    ),
  "regla-de-tres-compuesta": () =>
    figure(
      "Tabla de regla de tres compuesta: cada magnitud se compara con la incógnita para decidir si multiplica directa o inversa",
      svg(
        "0 0 290 132",
        `<rect x="14" y="16" width="80" height="72" rx="8" class="sv-sq b" />
        <text x="54" y="36" class="sv-note">Factor 1</text>
        <text x="54" y="58" class="sv-label">Directa</text>
        <text x="54" y="77" class="sv-note">nuevo ÷ ant.</text>
        <rect x="105" y="16" width="80" height="72" rx="8" class="sv-sq c" />
        <text x="145" y="36" class="sv-note">Factor 2</text>
        <text x="145" y="58" class="sv-label">Inversa</text>
        <text x="145" y="77" class="sv-note">ant. ÷ nuevo</text>
        <rect x="196" y="16" width="80" height="72" rx="8" class="sv-fill" />
        <text x="236" y="36" class="sv-note">Incógnita</text>
        <text x="236" y="60" class="sv-label accent">x = dato ·</text>
        <text x="236" y="77" class="sv-note">razón₁ · razón₂</text>
        <text x="145" y="114" class="sv-note">Compara cada columna contra x antes de multiplicar</text>`,
      ),
      "Cada magnitud actúa como un factor independiente: directa pasa igual, inversa se invierte.",
    ),
  "fracciones-complejas": () =>
    figure(
      "Sándwich de fracciones: extremos (a y d) se multiplican arriba y medios (b y c) se multiplican abajo",
      svg(
        "0 0 290 136",
        `<text x="72" y="34" class="sv-label accent">a</text>
        <line x1="56" y1="42" x2="88" y2="42" class="sv-axis" />
        <text x="72" y="61" class="sv-label">b</text>
        <line x1="40" y1="70" x2="104" y2="70" class="sv-edge" />
        <text x="72" y="92" class="sv-label">c</text>
        <line x1="56" y1="100" x2="88" y2="100" class="sv-axis" />
        <text x="72" y="120" class="sv-label accent">d</text>
        <path d="M 94 28 C 132 28, 132 114, 94 114" fill="none" stroke="#e45735" stroke-width="2.5" />
        <path d="M 90 56 C 112 56, 112 88, 90 88" fill="none" stroke="#3b82f6" stroke-width="2.5" />
        <text x="150" y="75" class="sv-label">=</text>
        <text x="220" y="58" class="sv-label accent">a · d  (extremos)</text>
        <line x1="170" y1="70" x2="272" y2="70" class="sv-edge" />
        <text x="220" y="94" class="sv-label">b · c  (medios)</text>`,
      ),
      "Deja una fracción arriba y una abajo; luego multiplica los extremos arriba y los medios abajo.",
    ),
  credito: () =>
    figure(
      "Comparación entre $100.000 recibidos y $120.000 pagados en cuotas: $20.000 de costo real",
      svg(
        "0 0 280 140",
        `<rect x="46" y="42" width="66" height="76" rx="4" class="sv-sq b" />
        <text x="79" y="84" class="sv-label">$100.000</text>
        <text x="79" y="133" class="sv-note">Recibes</text>
        <rect x="164" y="42" width="66" height="76" rx="4" class="sv-sq b" />
        <rect x="164" y="16" width="66" height="26" rx="4" class="sv-fill" />
        <text x="197" y="34" class="sv-label accent">+$20.000</text>
        <text x="197" y="84" class="sv-label">$100.000</text>
        <text x="197" y="133" class="sv-note">Pagas ($120.000)</text>`,
      ),
      "Costo del crédito = total de cuotas − monto recibido. Compara siempre la CAE.",
    ),
  "interes-simple": () =>
    figure(
      "Interés simple de 10 % sobre $100: siempre suma los mismos $10 cada año (100, 110, 120, 130)",
      svg(
        "0 0 280 140",
        `<line x1="26" y1="114" x2="262" y2="114" class="sv-axis" />
        ${[
          [0, 100, 44],
          [1, 110, 102],
          [2, 120, 160],
          [3, 130, 218],
        ]
          .map(([yr, v, x]) => {
            const hBase = 64;
            const hExtra = yr * 11;
            return `<rect x="${x}" y="${114 - hBase}" width="38" height="${hBase}" class="sv-sq b" />
              ${yr ? `<rect x="${x}" y="${114 - hBase - hExtra}" width="38" height="${hExtra}" class="sv-sq c" />` : ""}
              <text x="${x + 19}" y="${108 - hBase - hExtra}" class="sv-note">${v}</text>
              <text x="${x + 19}" y="130" class="sv-note">Año ${yr}</text>`;
          })
          .join("")}`,
      ),
      "El interés simple suma siempre el mismo bloque (+$10) porque se calcula solo sobre el capital inicial.",
    ),
  "interes-compuesto": () =>
    figure(
      "Interés compuesto de 10 % sobre $100: el interés genera nuevo interés (100, 110, 121, 133,1)",
      svg(
        "0 0 280 145",
        `<line x1="26" y1="116" x2="262" y2="116" class="sv-axis" />
        ${[
          [0, "100", 60, 42],
          [1, "110", 69, 100],
          [2, "121", 80, 158],
          [3, "133,1", 93, 216],
        ]
          .map(
            ([yr, lbl, h, x]) =>
              `<rect x="${x}" y="${116 - h}" width="38" height="${h}" rx="3" class="${yr === 3 ? "sv-fill" : "sv-sq b"}" />
               <text x="${x + 19}" y="${110 - h}" class="sv-note">${lbl}</text>
               <text x="${x + 19}" y="132" class="sv-note">Año ${yr}</text>`,
          )
          .join("")}
        <text x="150" y="16" class="sv-label accent">× 1,10 cada año sobre lo nuevo</text>`,
      ),
      "Cada período multiplicas por (1 + tasa) sobre el monto acumulado: 100 → 110 → 121 → 133,1.",
    ),
  "ipc-uf": () =>
    figure(
      "Canasta del IPC subiendo 5 % por año sobre el valor nuevo: 100 → 105 → 110,25",
      svg(
        "0 0 280 140",
        `<line x1="26" y1="114" x2="256" y2="114" class="sv-axis" />
        ${[
          ["Año 1", "100", 68, 48, "sv-sq b"],
          ["Año 2 (+5%)", "105", 76, 122, "sv-sq c"],
          ["Año 3 (+5%)", "110,25", 86, 196, "sv-fill"],
        ]
          .map(
            ([yr, lbl, h, x, cls]) =>
              `<rect x="${x}" y="${114 - h}" width="44" height="${h}" rx="4" class="${cls}" />
               <text x="${x + 22}" y="${108 - h}" class="sv-label">${lbl}</text>
               <text x="${x + 22}" y="130" class="sv-note">${yr}</text>`,
          )
          .join("")}`,
      ),
      "El IPC sube sobre la canasta nueva (105 × 1,05 = 110,25) y la UF se reajusta con esa variación.",
    ),
  "sueldo-impuestos": () =>
    figure(
      "Barra del sueldo bruto dividida en descuentos legales (AFP, salud, impuesto) y sueldo líquido",
      svg(
        "0 0 300 105",
        `<text x="150" y="18" class="sv-label">Sueldo bruto (100 %)</text>
        <rect x="20" y="28" width="206" height="36" rx="4" class="sv-sq b" />
        <rect x="226" y="28" width="34" height="36" class="sv-sq c" />
        <rect x="260" y="28" width="20" height="36" rx="4" class="sv-fill" />
        <text x="123" y="51" class="sv-label">Líquido (~80 %)</text>
        <text x="243" y="51" class="sv-note">AFP</text>
        <text x="270" y="51" class="sv-note">Sal.</text>
        <text x="150" y="88" class="sv-note">Líquido = Bruto − descuentos   ·   Precio con IVA = Neto × 1,19</text>`,
      ),
      "Los descuentos se restan del bruto para obtener el líquido; el IVA (19 %) se suma sobre el neto.",
    ),
};
// Marco común de los dibujos de la idea clave.
const figure = (label, body, caption) =>
  `<figure class="idea-visual" aria-label="${escape(label)}">${body}<figcaption>${escape(caption)}</figcaption></figure>`;
// Cada dibujo crece hasta 1,3 veces su tamaño de diseño, no más.
const svg = (viewBox, inner) =>
  `<svg class="idea-svg" viewBox="${viewBox}" style="max-width:${Math.round(viewBox.split(" ")[2] * 1.3)}px" aria-hidden="true">${inner}</svg>`;
const arrowHead = (id) =>
  `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" class="sv-head" /></marker></defs>`;
function groupsOfDots(groups, each) {
  return `<div class="idea-groups">${`<span class="idea-group">${'<i class="dot"></i>'.repeat(each)}</span>`.repeat(groups)}</div>`;
}
// Un ángulo con su arco, abierto desde una semirrecta horizontal.
function angleSvg(deg) {
  const rad = (deg * Math.PI) / 180;
  const at = (r) => `${(55 + r * Math.cos(rad)).toFixed(1)},${(65 - r * Math.sin(rad)).toFixed(1)}`;
  const len = deg === 180 ? 50 : 60;
  return svg("0 0 130 75", `<line x1="55" y1="65" x2="125" y2="65" class="sv-axis" />
    <line x1="55" y1="65" x2="${at(len).split(",")[0]}" y2="${at(len).split(",")[1]}" class="sv-axis" />
    ${deg === 90 ? `<polyline points="67,65 67,53 55,53" class="sv-edge thin" />` : `<path d="M71,65 A16,16 0 0,0 ${at(16)}" class="sv-edge thin" />`}`);
}
// Barra de fracción: arriba las partes tomadas, abajo en cuántas se cortó.
function fractionBar(taken, parts, label = `${taken}/${parts}`) {
  return `<div class="idea-bar" style="--parts:${parts}">${Array.from({ length: parts }, (_, i) =>
    `<span class="${i < taken ? "on" : ""}"></span>`,
  ).join("")}<b>${label}</b></div>`;
}
// Plano con cuadrícula: X e Y pasan de unidades a puntos del dibujo.
function plot([x0, x1], [y0, y1], draw, { ux = 24, uy = ux, ex = 1, ey = 1 } = {}) {
  const pad = 24;
  const X = (x) => +(pad + (x - x0) * ux).toFixed(1);
  const Y = (y) => +(pad + (y1 - y) * uy).toFixed(1);
  const ax = Y(y0 <= 0 && y1 >= 0 ? 0 : y0);
  const ay = X(x0 <= 0 && x1 >= 0 ? 0 : x0);
  let body = "";
  for (let x = x0; x <= x1; x++) body += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" class="sv-grid" />`;
  for (let y = y0; y <= y1; y++) body += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" class="sv-grid" />`;
  body += `<line x1="${X(x0)}" y1="${ax}" x2="${X(x1)}" y2="${ax}" class="sv-axis" /><line x1="${ay}" y1="${Y(y0)}" x2="${ay}" y2="${Y(y1)}" class="sv-axis" />`;
  for (let x = x0; x <= x1; x++) if (x % ex === 0 && x !== 0) body += `<text x="${X(x)}" y="${ax + 15}" class="sv-note">${x < 0 ? "−" + -x : x}</text>`;
  for (let y = y0; y <= y1; y++) if (y % ey === 0 && y !== 0) body += `<text x="${ay - 6}" y="${Y(y) + 4}" class="sv-note" text-anchor="end">${y < 0 ? "−" + -y : y}</text>`;
  return svg(`0 0 ${X(x1) + pad} ${Y(y0) + pad}`, body + draw(X, Y));
}
const dot = (X, Y, x, y, cls = "", label = "", anchor = "start") =>
  `<circle cx="${X(x)}" cy="${Y(y)}" r="5" class="sv-dot ${cls}" />${
    label ? `<text x="${X(x) + (anchor === "end" ? -8 : 8)}" y="${Y(y) - 8}" class="sv-label ${anchor} ${cls}">${label}</text>` : ""
  }`;
