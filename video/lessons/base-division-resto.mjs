// Metáfora v2 (Monedas): las láminas que sobran. 23 láminas repartidas en 4
// sobres: 5 a cada uno y sobran 3. El resto es menor que 4.
const deal = (groups) => ({ type: "blocks3d", plates: true, groups });
const env = (n, each) => Array.from({ length: n }, (_, i) => ({ key: `s${i}`, kind: "unit", n: each, label: String(each), color: "#3b82f6", plate: "#fde68a" }));

export default {
  id: "base-division-resto",
  title: "División con resto",
  grade: "6° Básico",
  beats: [
    { say: "Tenemos veintitrés láminas para repartir en cuatro sobres, todos con la misma cantidad.", visual: deal([{ key: "todas", kind: "unit", n: 23, label: "23 láminas", color: "#3b82f6" }]), eq: "23 ÷ 4" },
    { say: "Repartimos una a cada sobre, otra vuelta, y otra… Después de cinco vueltas, cada sobre tiene cinco láminas.", visual: deal([...env(4, 5), { key: "resto", kind: "unit", n: 3, label: "sobran 3", color: "#ef4444", plate: "#fecaca" }]) },
    { say: "Sobran tres: ese es el resto. Siempre es menor que cuatro, porque con cuatro alcanzaría para otra vuelta.", eq: "23 ÷ 4 = 5, resto {{3}}" },
    { say: "Comprobación: cuatro sobres de cinco láminas, más las tres que sobran, son veintitrés.", eq: "4 · 5 + 3 = {{23}}" },
    { say: "Lee bien la pregunta: si preguntan cuántas tiene cada sobre, son cinco y el resto queda fuera. Si hay que guardarlas todas en paquetes de cuatro, el resto necesita uno más.", eq: "" },
    {
      say: "Recuerda: reparte en partes iguales, lo que no alcanza para otra vuelta es el resto, y siempre es menor que el divisor.",
      visual: { type: "list", title: "División con resto", items: ["✉️ Reparte en partes iguales", "🧩 Resto: lo que no alcanza para otra vuelta", "📏 El resto es menor que el divisor"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Veintitrés láminas en cuatro sobres: cinco a cada uno, y sobran tres. El resto siempre es menor que cuatro; si no, cabía otra vuelta.",
      caption: "23 láminas en 4 sobres: 5 a cada uno y sobran 3. El resto siempre es menor que 4; si no, cabía otra vuelta.",
      visual: { type: "cards", items: [{ icon: "🪙", title: "Las Láminas que Sobran", text: "23 láminas en 4 sobres: 5 a cada uno y sobran 3. El resto siempre es menor que 4; si no, cabía otra vuelta." }] },
      eq: "",
    },
  ],
};
