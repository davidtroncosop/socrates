// Metáfora: La Bola de Nieve — cada porcentaje se aplica sobre la barra ya
// modificada del período anterior; encadenar cambios es multiplicar factores.
export default {
  id: "cambio-porcentual",
  title: "Cambio porcentual constante",
  grade: "2° Medio",
  beats: [
    {
      say: "El cambio porcentual constante consiste en aplicar el mismo porcentaje una y otra vez sobre el valor actualizado. Imagina una bola de nieve que crece un veinte por ciento cada año: si parte en dos mil pesos, el primer año sube a dos mil cuatrocientos, y el segundo año el veinte por ciento se calcula sobre dos mil cuatrocientos, llegando a dos mil ochocientos ochenta.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "Inicio", value: 2000, display: "$2.000", color: "blue" },
          { label: "Año 1 (+20%)", value: 2400, display: "$2.400", color: "amber" },
          { label: "Año 2 (+20%)", value: 2880, display: "$2.880", color: "green" },
        ],
        highlight: 2,
        badgeTitle: "Sobre lo nuevo",
        badge: "2.400 · 1,2 = 2.880",
      },
      eq: "2.000 · 1,2² = {{2.880}}",
    },
    {
      say: "Mira por qué no llega a dos mil ochocientos: el primer bloque ganado fue cuatrocientos, pero el segundo bloque es cuatrocientos ochenta porque la base ya era más grande. Por eso crecer veinte por ciento dos veces es multiplicar por uno coma dos al cuadrado.",
      visual: {
        type: "bars3d",
        stacked: true,
        series: ["Base anterior", "Aumento (+20 %)"],
        bars: [
          { label: "Año 1 (+400)", values: [2000, 400], display: "$2.400" },
          { label: "Año 2 (+480)", values: [2400, 480], display: "$2.880" },
        ],
        highlight: 1,
        badgeTitle: "Bola de nieve",
        badge: "+480 > +400",
      },
      eq: "",
    },
    {
      say: "Cuando algo baja un porcentaje constante ocurre lo mismo hacia abajo. Una bicicleta de cincuenta mil que pierde diez por ciento cada año se multiplica por cero coma nueve cada vez: cuarenta y cinco mil al primer año y cuarenta mil quinientos al segundo.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "Inicio", value: 50000, display: "$50.000", color: "blue" },
          { label: "Año 1 (−10%)", value: 45000, display: "$45.000", color: "amber" },
          { label: "Año 2 (−10%)", value: 40500, display: "$40.500", color: "red" },
        ],
        highlight: 2,
        badgeTitle: "Factor × 0,9",
        badge: "50.000 · 0,9²",
      },
      eq: "50.000 · 0,9² = {{40.500}}",
    },
    {
      say: "Cuidado con la trampa clásica: si algo de mil pesos sube diez por ciento llega a mil cien, y si luego baja diez por ciento sobre esos mil cien, pierde ciento diez y queda en novecientos noventa. No vuelve al inicio.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "Inicio", value: 1000, display: "$1.000", color: "blue" },
          { label: "+10 %", value: 1100, display: "$1.100", color: "green" },
          { label: "Luego −10 %", value: 990, display: "$990", color: "red" },
        ],
        highlight: 2,
        badgeTitle: "No vuelve a 1.000",
        badge: "1,1 · 0,9 = 0,99",
      },
      eq: "1.000 · 1,1 · 0,9 = {{990}}",
    },
    {
      say: "Nunca sumes porcentajes sucesivos: dos alzas seguidas de veinte por ciento multiplican uno coma dos por uno coma dos, igual a uno coma cuarenta y cuatro, es decir un cuarenta y cuatro por ciento total, no cuarenta.",
      visual: {
        type: "cards",
        items: [{ icon: "⚠️", title: "Multiplica factores, no sumes %", text: "1,2 · 1,2 = 1,44 (+44 %, no +40 %)" }],
      },
      eq: "",
    },
    {
      say: "Recuerda la bola de nieve: cada porcentaje se aplica sobre el valor nuevo; subir multiplica por uno más el porcentaje, bajar multiplica por uno menos el porcentaje, y en n períodos elevas el factor a n.",
      visual: {
        type: "list",
        title: "La Reacción en Cadena",
        items: [
          "🔁 Cada porcentaje se calcula sobre la cantidad nueva.",
          "📈 Subir p %: multiplica por (1 + p/100).",
          "📉 Bajar p %: multiplica por (1 − p/100).",
          "🚀 En n períodos iguales: Valor inicial · factorⁿ.",
        ],
      },
    },
  ],
};
