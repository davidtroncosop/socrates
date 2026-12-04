// Metáfora (3D): desarmar una caja de regalo hasta dejarla plana (su red) y
// mirar un muro de cubitos de frente y desde arriba.
const solid = (more) => ({ type: "solid3d", ...more });

export default {
  id: "base-redes-vistas",
  title: "Redes y vistas de cuerpos",
  grade: "6° Básico",
  beats: [
    {
      say: "Esta caja de regalo es un prisma: tiene dos bases iguales, abajo y arriba, y caras rectangulares a los lados.",
      visual: solid({ shape: "prism", n: 4, r: 1.3, h: 1.6, mark: "faces", unfold: 0 }),
      eq: "",
    },
    {
      say: "Si la desarmamos y la dejamos plana, queda su red.",
      visual: solid({ shape: "prism", n: 4, r: 1.3, h: 1.6, mark: "faces", unfold: 1 }),
    },
    {
      say: "Contemos: dos cuadrados, que son las bases, y cuatro rectángulos, uno por cada lado de la base. Seis figuras.",
      eq: "2 bases + 4 lados = {{6 figuras}}",
    },
    {
      say: "Una pirámide es distinta: tiene una sola base, y triángulos que se juntan en la punta.",
      visual: solid({ shape: "pyramid", n: 3, r: 1.5, h: 2, mark: "faces", unfold: 0 }),
      eq: "",
    },
    {
      say: "Al desarmarla, queda la base y un triángulo por cada lado. Esta, de base triangular, da cuatro triángulos.",
      visual: solid({ shape: "pyramid", n: 3, r: 1.5, h: 2, mark: "faces", unfold: 1 }),
      eq: "1 base + 3 lados = {{4 figuras}}",
    },
    {
      say: "Ahora las vistas. Este muro de cubitos tiene cuatro de largo, dos de fondo y tres de alto.",
      visual: solid({ shape: "cubes", cubes: { w: 4, d: 2, h: 3 }, view: "iso" }),
      eq: "",
    },
    {
      say: "De frente, se ve un rectángulo de cuatro por tres cuadrados.",
      visual: solid({ shape: "cubes", cubes: { w: 4, d: 2, h: 3 }, view: "front" }),
      eq: "De frente:  4 × 3",
    },
    {
      say: "Y desde arriba, un rectángulo de cuatro por dos: solo vemos el techo.",
      visual: solid({ shape: "cubes", cubes: { w: 4, d: 2, h: 3 }, view: "top" }),
      eq: "Desde arriba:  4 × 2",
    },
    { say: "Y la tercera cámara, de lado: un rectángulo de dos por tres. Tres cámaras, tres dibujos distintos del mismo muro.", visual: { type: "solid3d", shape: "cubes", cubes: { w: 4, d: 2, h: 3 }, view: "side" }, eq: "De lado:  2 × 3" },
    {
      say: "Recuerda: la red es el cuerpo desarmado y plano, y cada vista muestra solo lo que se ve desde ese lado.",
      visual: { type: "list", title: "Redes y vistas", items: ["📦 Prisma: 2 bases + un rectángulo por lado", "🔺 Pirámide: 1 base + un triángulo por lado", "👀 De frente, de lado o desde arriba: se ve distinto"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Un cuerpo se ve distinto de frente, de lado y desde arriba: dibuja lo que ve cada cámara.",
      visual: { type: "cards", items: [{ icon: "📷", title: "Las Tres Cámaras", text: "Un cuerpo se ve distinto de frente, de lado y desde arriba: dibuja lo que ve cada cámara." }] },
      eq: "",
    },
  ],
};
