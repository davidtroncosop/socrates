// Metáfora: La Fábrica de Varios Factores — compara cada magnitud contra la incógnita: directa igual, inversa al revés.
export default {
  id: "regla-de-tres-compuesta",
  title: "Regla de tres compuesta",
  grade: "7° Básico",
  beats: [
    {
      say: "Una regla de tres compuesta es un problema donde tres o más magnitudes proporcionales cambian al mismo tiempo. Imagina una fábrica con varios factores: si cambian a la vez las máquinas y las horas de trabajo, necesitas combinar el efecto de cada factor por separado.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚙️", title: "Factor 1", text: "Cantidad de máquinas o personas" },
          { icon: "⏱️", title: "Factor 2", text: "Horas o días de trabajo" },
          { icon: "🎯", title: "Incógnita x", text: "El resultado que cambia con ambos" },
        ],
      },
      eq: "",
    },
    {
      say: "Mira este caso directo: dos máquinas trabajando cinco horas fabrican treinta cajas. ¿Cuántas cajas fabricarán cuatro máquinas trabajando siete horas? Ordena los datos en tres columnas.",
      visual: {
        type: "table",
        headers: ["Máquinas", "Horas", "Cajas"],
        rows: [
          ["2", "5", "30"],
          ["4", "7", "x"],
        ],
      },
      eq: "2 → 4   ·   5 → 7   ·   30 → x",
    },
    {
      say: "Compara cada columna contra la incógnita. Más máquinas producen más cajas: relación directa, pasa igual como cuatro partido en dos. Más horas producen más cajas: también directa, pasa como siete partido en cinco. Multiplicas treinta por cuatro medios y por siete quintos: ochenta y cuatro cajas.",
      visual: {
        type: "machine",
        input: "30 cajas",
        ops: [
          { tag: "máquinas (D)", name: "· 4/2", out: "60" },
          { tag: "horas (D)", name: "· 7/5", out: "84 cajas" },
        ],
        label: "Directa: nuevo ÷ antiguo",
      },
      eq: "x = 30 · 4/2 · 7/5 = {{84}}",
    },
    {
      say: "Ahora sube el nivel con relaciones inversas: cuatro bombas trabajando nueve horas al día llenan un embalse en quince días. ¿Cuántos días tardarán seis bombas trabajando cinco horas al día?",
      visual: {
        type: "table",
        headers: ["Bombas (I)", "Horas/día (I)", "Días"],
        rows: [
          ["4", "9", "15"],
          ["6", "5", "x"],
        ],
      },
      eq: "x = 15 · 4/6 · 9/5 = {{18 días}}",
    },
    {
      say: "Cuidado con la trampa clásica: nunca pongas todas las fracciones en el mismo orden. Con más bombas se tarda menos tiempo, así que se invierte a cuatro sextos; con menos horas diarias se necesitan más días, así que se invierte a nueve quintos. Al multiplicar, quince por cuatro sextos da diez, y diez por nueve quintos da dieciocho días.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Trampa clásica", text: "Directa → nuevo ÷ antiguo · Inversa → antiguo ÷ nuevo" },
          { icon: "✅", title: "Revisa sentido", text: "4·9·15 = 540 h-bomba = 6·5·18" },
        ],
      },
      eq: "15 · 4/6 · 9/5 = {{18}}",
    },
    {
      say: "Recuerda la fábrica de varios factores: ordena en columnas, compara cada dato contra la incógnita para ver si es directa o inversa, arma cada fracción y multiplica todo de una vez.",
      visual: {
        type: "list",
        title: "La Fábrica de Varios Factores",
        items: [
          "📊 Ordena cada magnitud en una columna.",
          "⬆️ Directa (suben juntas): multiplica por nuevo ÷ antiguo.",
          "🔄 Inversa (una sube, la otra baja): multiplica por antiguo ÷ nuevo.",
          "✖️ Multiplica el dato de x por todas las razones y revisa sentido.",
        ],
      },
      eq: "",
    },
  ],
};
