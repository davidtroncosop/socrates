// Reel Top 10 #5: Porcentajes rápidos (estilo nocturno + truco del 10% + 3 ejemplos + reto final).
export default {
  id: "reel-porcentajes-cine",
  title: "Porcentajes rápidos en segundos",
  grade: "7°–8° Básico",
  beats: [
    {
      say: "¿Cómo calcular cualquier porcentaje mentalmente en tres segundos, sin calculadora? Hoy te enseño el truco del diez por ciento.",
      visual: {
        type: "heroEq",
        mood: "night",
        eyebrow: "Porcentajes sin calculadora",
        expr: "15 % de 200 = ?",
        sub: "El truco mental del [[10 %]]",
        pill: "Calcula en 3 segundos",
      },
    },
    {
      say: "Un porcentaje es solo tomar partes de cada cien. Para sacar el diez por ciento de cualquier número, simplemente quítale un cero al final o corre la coma un lugar a la izquierda.",
      visual: {
        type: "stepsCard",
        mood: "dusk",
        title: "El atajo del 10 %",
        steps: [
          { label: "10 % de 450", expr: "Quita un 0 → {{45}}", tone: "gold" },
          { label: "10 % de 200", expr: "Quita un 0 → {{20}}", tone: "blue" },
          { label: "5 %", expr: "Es la mitad del 10 %", tone: "green" },
        ],
        pill: "10 % = dividir por 10",
      },
    },
    {
      say: "Ejemplo uno, súper fácil: veinte por ciento de cuatrocientos cincuenta. El diez por ciento es cuarenta y cinco; como veinte es el doble, cuarenta y cinco por dos da noventa.",
      visual: {
        type: "stepsCard",
        mood: "emerald",
        title: "20 % de 450",
        steps: [
          { label: "10 %", expr: "45", tone: "blue" },
          { label: "20 % = × 2", expr: "45 × 2 = {{90}}", tone: "green" },
        ],
        pill: "Ejemplo 1 · Fácil",
      },
    },
    {
      say: "Ejemplo dos, nivel prueba: quince por ciento de doscientos. El diez por ciento es veinte, el cinco por ciento es la mitad, diez. Veinte más diez da treinta.",
      visual: {
        type: "stepsCard",
        mood: "night",
        title: "15 % de 200",
        steps: [
          { label: "10 %", expr: "20", tone: "blue" },
          { label: "5 % (mitad)", expr: "10", tone: "gold" },
          { label: "15 % total", expr: "20 + 10 = {{30}}", tone: "green" },
        ],
        pill: "Ejemplo 2 · Nivel prueba",
      },
    },
    {
      say: "Ojo con la trampa en descuentos: si una polera de veinte mil tiene veinticinco por ciento de descuento, el descuento es cinco mil, pero lo que pagas es veinte mil menos cinco mil: quince mil.",
      visual: {
        type: "trapBox",
        mood: "crimson",
        wrongNote: "No entregues el descuento como precio final",
        wrong: "Precio final = $5.000",
        rightNote: "Precio final = original − descuento",
        right: "20.000 − 5.000 = {{$15.000}}",
        pill: "⚠️ Lee si piden descuento o precio final",
      },
    },
    {
      say: "Ahora te toca a ti: ¿cuánto es el quince por ciento de trescientos? Déjalo en los comentarios y sigue practicando gratis en Socatres.",
      visual: {
        type: "challengeBox",
        mood: "dusk",
        expr: "15 % de 300 = ?",
        sub: "Saca 10 % + su mitad (5 %)",
        pill: "💬 Comenta tu respuesta",
      },
    },
  ],
};
