// Metáfora: La Cadena de Eslabones — cada cambio se calcula sobre el resultado anterior.
export default {
  id: "cambio-recursivo",
  title: "Cambio porcentual paso a paso",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina una cadena de eslabones donde cada paso se calcula siempre sobre el resultado del eslabón anterior, nunca sobre el número inicial.",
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
      eq: "f(t + 1) = f(t) + 20 % · f(t)",
    },
    {
      say: "Partiendo en mil pesos con un aumento del veinte por ciento por paso: en el primer paso sube doscientos y llega a mil doscientos. En el segundo paso el veinte por ciento de mil doscientos es doscientos cuarenta, llegando a mil cuatrocientos cuarenta.",
      visual: {
        type: "lines",
        lines: [
          "f(0) = 1.000",
          "f(1) = 1.000 · 1,2 = [[1.200]]",
          "f(2) = 1.200 · 1,2 = {{1.440}}",
        ],
      },
      eq: "Cada paso multiplica por {{1,2}}",
    },
    {
      say: "Y si en vez de subir, baja un diez por ciento por paso, multiplicas por cero coma nueve. Para saber el porcentaje de cambio entre dos pasos, divide la diferencia por el valor anterior.",
      visual: {
        type: "lines",
        lines: [
          "Si pasa de 500 a 450:",
          "Cambio = (450 − 500) ÷ 500 = −50 ÷ 500",
          "= −0,10 = {{−10 %}}",
        ],
      },
      eq: "a = (nuevo − anterior) ÷ anterior",
    },
    {
      say: "Cuidado con la trampa clásica: subir diez por ciento y después bajar diez por ciento no te deja igual, porque el segundo diez por ciento se descuenta de un número más grande.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "+10 % y luego −10 % ≠ 0 %", text: "100 → 110 → 99 (pierdes 1 % al cambiar la base)" },
        ],
      },
      eq: "",
    },
    {
      say: "Recuerda la cadena de eslabones: cada cambio porcentual se calcula sobre el resultado del paso anterior, multiplicando por uno más o menos el porcentaje.",
      visual: {
        type: "list",
        title: "La Cadena de Eslabones",
        items: [
          "📈 Subir p % en cada paso = multiplicar por (1 + p/100).",
          "📉 Bajar p % en cada paso = multiplicar por (1 − p/100).",
          "➗ Tasa por paso: (valor nuevo − anterior) ÷ anterior.",
        ],
      },
      eq: "",
    },
  ],
};
