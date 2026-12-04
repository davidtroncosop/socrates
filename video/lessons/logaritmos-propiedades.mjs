// Metáfora (3D): un edificio donde cada piso multiplica por 2. El logaritmo
// dice en qué piso está un número: multiplicar es subir pisos (sumar).
const floors = (hl = []) => ({
  type: "bars3d", max: 5.4, gap: 1.6,
  bars: [1, 2, 4, 8, 16, 32].map((v, k) => ({ id: `p${k}`, label: `piso ${k}`, value: k + 0.25, text: String(v), color: hl.includes(k) ? "red" : "sky" })),
});

export default {
  id: "logaritmos-propiedades",
  title: "Propiedades de logaritmos y raíces",
  grade: "2° Medio",
  beats: [
    { say: "Imagina un edificio donde cada piso multiplica por dos: uno, dos, cuatro, ocho, dieciséis, treinta y dos.", visual: floors(), eq: "" },
    { say: "El logaritmo en base dos responde: ¿en qué piso está este número? El treinta y dos está en el piso cinco.", visual: floors([5]), eq: "log₂ 32 = {{5}}" },
    { say: "Multiplicar es subir pisos: cuatro por ocho es subir dos pisos y después tres más. Llegas al piso cinco: treinta y dos.", visual: floors([2, 3, 5]), eq: "log₂ (4 · 8) = 2 + 3 = {{5}}" },
    { say: "Dividir es bajar pisos: treinta y dos dividido en cuatro es bajar dos pisos, del cinco al tres. Ocho.", visual: floors([5, 3]), eq: "log₂ (32 ÷ 4) = 5 − 2 = {{3}}" },
    { say: "Y una potencia multiplica los pisos: cuatro al cubo es subir dos pisos, tres veces. Seis pisos.", visual: floors([2]), eq: "log₂ 4³ = 3 · 2 = {{6}}" },
    { say: "Con las raíces pasa algo parecido: una raíz dividida en otra es la raíz de la división.", visual: { type: "lines", lines: ["√75 ÷ √3", "= √(75 ÷ 3)", "= √25 = {{5}}"] }, eq: "" },
    {
      say: "Recuerda: el logaritmo de un producto es la suma de los logaritmos; el de una división, la resta; y el de una potencia, el exponente por el logaritmo.",
      visual: { type: "list", title: "Logaritmos", items: ["🏢 log: ¿en qué piso está?", "➕ log(a · b) = log a + log b · ➖ log(a ÷ b) = log a − log b", "✖️ log aᵏ = k · log a"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Multiplicar dos números es sumar sus pisos: el logaritmo de a por b es el logaritmo de a más el logaritmo de b.",
      caption: "Multiplicar dos números es sumar sus pisos: log(a · b) = log a + log b.",
      visual: { type: "cards", items: [{ icon: "🛗", title: "Multiplicar es Sumar Pisos", text: "Multiplicar dos números es sumar sus pisos: log(a · b) = log a + log b." }] },
      eq: "",
    },
  ],
};
