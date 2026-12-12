// Metáfora: Las Vías de Dos Colores y las Letras F-Z-C — una transversal sobre paralelas pinta solo 2 colores que suman 180°.
export default {
  id: "angulos-paralelas",
  title: "Ángulos entre paralelas",
  grade: "6° Básico",
  beats: [
    {
      say: "Dos rectas paralelas son como rieles de tren que nunca se cruzan. Cuando otra recta, llamada transversal, las atraviesa, nacen ocho ángulos, pero hay un secreto increíble: en realidad solo existen dos medidas, como dos colores, azul y ámbar, que juntos suman ciento ochenta grados.",
      visual: {
        type: "angles",
        kind: "parallel",
        a: 50,
        badge: "8 ángulos · solo 2 medidas",
      },
      eq: "50° + 130° = {{180°}}",
    },
    {
      say: "Para reconocerlos en un segundo usa las tres letras mágicas: F, Z y C. La letra F marca los ángulos correspondientes, que calzan en la misma esquina y son iguales; y la letra Z marca los alternos internos, que también miden exactamente igual.",
      visual: {
        type: "angles",
        kind: "parallel",
        a: 50,
        highlight: "Z",
        badge: "Letras F y Z = mismo color (iguales)",
      },
      eq: "F (correspondientes) y Z (alternos) = {{iguales}}",
    },
    {
      say: "La letra C encierra los ángulos colaterales internos, que tienen distinto color y suman ciento ochenta grados. Por ejemplo, si uno mide setenta grados, su pareja en la C mide ciento ochenta menos setenta: ciento diez grados. Ojo: no supongas que dos ángulos son iguales solo porque se parecen; revisa si forman F, Z o C.",
      visual: {
        type: "angles",
        kind: "parallel",
        a: 70,
        highlight: "C",
        badge: "Letra C (colaterales): 70° + 110° = 180°",
      },
      eq: "180° − 70° = {{110°}}",
    },
    {
      say: "Y si armas un triángulo encerrado entre dos paralelas con ángulos de base cincuenta y sesenta grados, el ángulo de arriba completa los ciento ochenta grados del triángulo: setenta grados.",
      visual: {
        type: "angles",
        kind: "tri",
        a: 50,
        b: 60,
        labels: ["50°", "60°", "70°"],
      },
      eq: "180° − (50° + 60°) = {{70°}}",
    },
    {
      say: "Recuerda las vías de dos colores y las letras F, Z y C: una transversal sobre paralelas pinta solo dos medidas; F y Z son iguales, C suma ciento ochenta grados, y los tres ángulos de todo triángulo también suman ciento ochenta.",
      visual: {
        type: "list",
        title: "Las Vías de Dos Colores",
        items: [
          "🔵 Letra F (correspondientes) y Letra Z (alternos internos) = iguales.",
          "🟡 Letra C (colaterales internos) = suman 180°.",
          "📐 En cualquier triángulo los 3 ángulos siempre suman 180°.",
          "⚠️ Solo vale si las rectas son realmente paralelas.",
        ],
      },
      eq: "",
    },
  ],
};
