// Metáfora: La Cadena de Eslabones — cada cambio porcentual se calcula sobre el resultado del paso anterior.
const ESLABONES = [
  { expr: "Inicio f(0)", val: "$1.000" },
  { expr: "Paso 1 (× 1,2)", val: "$1.200" },
  { expr: "Paso 2 (× 1,2)", val: "$1.440" },
];

export default {
  id: "cambio-recursivo",
  title: "Cambio porcentual paso a paso",
  grade: "2° Medio",
  beats: [
    {
      say: "Un cambio porcentual recursivo es aquel donde cada paso se calcula siempre sobre el resultado del paso anterior, nunca sobre el número inicial, exactamente como una cadena de eslabones unidos uno tras otro.",
      visual: {
        type: "bars",
        ymax: 1600,
        ystep: 400,
        bars: [
          { label: "Inicio", values: [1000] },
          { label: "Paso 1", values: [1200] },
          { label: "Paso 2", values: [1440] },
        ],
      },
      eq: "f(t + 1) = f(t) · (1 + r)",
    },
    {
      say: "Partiendo en mil pesos con un aumento del veinte por ciento por paso, cada eslabón multiplica por uno coma dos: primero llegas a mil doscientos, y el segundo veinte por ciento se calcula sobre mil doscientos, llegando a mil cuatrocientos cuarenta.",
      visual: { type: "powerladder", base: "1,2", direction: "up", steps: ESLABONES, focus: 2, badgeTitle: "Cadena de eslabones", badge: "Cada paso × 1,2" },
      eq: "1.000 → 1.200 → {{1.440}}",
    },
    {
      say: "Si en vez de subir baja un diez por ciento por paso, multiplicas por cero coma nueve. Y para hallar el porcentaje de cambio entre dos pasos, divide siempre la diferencia por el valor anterior.",
      visual: {
        type: "lines",
        lines: [
          "Si pasa de 500 a 450:",
          "Cambio = (450 − 500) ÷ 500 = −50 ÷ 500",
          "= −0,10 = {{−10 %}}",
        ],
      },
      eq: "tasa = (nuevo − anterior) ÷ anterior",
    },
    {
      say: "Cuidado con la trampa clásica: subir diez por ciento y luego bajar diez por ciento jamás te devuelve al inicio, porque el segundo diez por ciento se descuenta sobre una base más grande. Cien sube a ciento diez, y luego baja a noventa y nueve.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "+10 % y luego −10 % ≠ 0 %", text: "100 → 110 → 99 (pierdes 1 % al cambiar la base)" },
        ],
      },
      eq: "",
    },
    {
      say: "Recuerda la cadena de eslabones: cada cambio porcentual actúa sobre el valor del eslabón anterior multiplicando por uno más o menos la tasa, y subir y bajar el mismo porcentaje nunca se cancelan.",
      visual: {
        type: "list",
        title: "La Cadena de Eslabones",
        items: [
          "📈 Subir p % en cada paso = multiplicar por (1 + p/100).",
          "📉 Bajar p % en cada paso = multiplicar por (1 − p/100).",
          "⚠️ +10 % y luego −10 % no vuelve al origen (cambia la base).",
          "➗ Tasa por paso: (valor nuevo − anterior) ÷ anterior.",
        ],
      },
      eq: "",
    },
  ],
};
