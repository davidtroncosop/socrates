// Metáfora: El Billete y el Vuelto — el billete completo es una barra apilada
// que se divide en Gasto + Vuelto; las ofertas se comparan con barras 3D.
export default {
  id: "problemas-compras",
  title: "Problemas: compras y vuelto",
  grade: "6° Básico",
  beats: [
    {
      say: "Vas al almacén con un billete de diez mil pesos y compras dos jugos de ochocientos más dos panes de setecientos. Primero calculamos el gasto total: mil seiscientos más mil cuatrocientos da tres mil pesos.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "2 jugos", value: 1600, display: "$1.600", color: "blue" },
          { label: "2 panes", value: 1400, display: "$1.400", color: "amber" },
          { label: "Gasto total", value: 3000, display: "$3.000", color: "green" },
        ],
        highlight: 2,
        badgeTitle: "Paso 1: gasto",
        badge: "1.600 + 1.400 = $3.000",
      },
      eq: "2 · 800 + 2 · 700 = {{$3.000}}",
    },
    {
      say: "Ahora mira tu billete de diez mil como una barra de diez bloques de mil. Tres bloques se van en el gasto, y los siete bloques que quedan libres son tu vuelto: siete mil pesos.",
      visual: {
        type: "bar",
        total: "Billete $10.000 (10 bloques de $1.000)",
        parts: 10,
        filled: 3,
        partLabel: "$1.000",
        caption: "Gasto $3.000 · Hueco restante = vuelto $7.000",
      },
      eq: "Vuelto = 10.000 − 3.000 = {{$7.000}}",
    },
    {
      say: "Gasto más vuelto siempre vuelve a armar el billete completo como en una balanza: tres mil de compra más siete mil de vuelto suman exactamente diez mil pesos.",
      visual: {
        type: "bars3d",
        stacked: true,
        series: ["Gasto ($3.000)", "Vuelto ($7.000)"],
        bars: [
          { label: "Billete $10.000", values: [3000, 7000], display: "$10.000" },
        ],
        badgeTitle: "Comprobación",
        badge: "3.000 + 7.000 = 10.000 ✓",
      },
      eq: "Gasto + Vuelto = Billete",
    },
    {
      say: "También puedes comprobar el equilibrio en la balanza: si tres cajas de un producto y cuatro mil de vuelto equilibran un billete de diez mil, cada caja vale dos mil.",
      visual: {
        type: "balance",
        x: 2,
        left: { bags: 3, balls: 4 },
        right: { balls: 10 },
        reveal: true,
      },
      eq: "3x + 4 = 10  →  x = {{2}} (en miles $)",
    },
    {
      say: "Para evaluar una oferta, compara siempre el total sin oferta contra el precio del paquete. Cuatro yogures sueltos a seiscientos cuestan dos mil cuatrocientos; si la oferta es cuatro por dos mil, te ahorras cuatrocientos pesos.",
      visual: {
        type: "bars3d",
        bars: [
          { label: "Sin oferta (4·600)", value: 2400, display: "$2.400", color: "slate" },
          { label: "Oferta 4 × 2.000", value: 2000, display: "$2.000", color: "green" },
        ],
        highlight: 1,
        badgeTitle: "Ahorro real",
        badge: "2.400 − 2.000 = $400",
      },
      eq: "2.400 − 2.000 = {{$400}} de ahorro",
    },
    {
      say: "Recuerda el billete y el vuelto: calcula primero el gasto total, resta al billete para hallar el vuelto, comprueba que gasto más vuelto reconstruya el billete y compara ofertas por el total.",
      visual: {
        type: "list",
        title: "El Billete y el Vuelto",
        items: [
          "🛒 Primero calcula el gasto: cantidad · precio y suma todo.",
          "📉 Vuelto = billete − gasto.",
          "⚖️ Comprueba siempre: gasto + vuelto = billete.",
          "💡 Ofertas: compara el total sin oferta menos el total con oferta.",
        ],
      },
      eq: "",
    },
  ],
};
