// Metáfora: El Traductor — traduce cada frase del problema a una máquina de
// operaciones y luego la monta en la balanza para despejar y comprobar.
export default {
  id: "problemas",
  title: "Modelamiento y problemas reales",
  grade: "1° Medio",
  beats: [
    {
      say: "Un problema en palabras es un mensaje codificado. Para resolverlo, actúa como un traductor: primero eliges qué es la equis, traduces cada frase a una operación y luego la llevas a la balanza.",
      visual: {
        type: "cards",
        items: [{ icon: "💡", title: "El traductor matemático", text: "Palabras → máquina de operaciones → balanza en equilibrio" }],
      },
    },
    {
      say: "Escucha esta historia: Martín tiene el doble de monedas que su hermana, y encontró cuatro más. En total tiene dieciséis. Si equis son las monedas de su hermana, primero pasa por multiplicar por dos y luego por sumar cuatro hasta salir dieciséis. Ojo con la trampa: nunca confundas el doble, que es multiplicar por dos, con sumar dos, ni olvides revisar qué pregunta exactamente el problema.",
      visual: {
        type: "machine",
        input: "x",
        ops: [
          { tag: "el doble", name: "× 2", out: "2x" },
          { tag: "4 más", name: "+ 4", out: "16" },
        ],
        label: "«El doble más 4 da 16»  →  2x + 4 = 16",
      },
      eq: "2x + 4 = 16",
    },
    {
      say: "Ahora montamos la traducción en la balanza: dos bolsas misteriosas y cuatro bolitas en el plato izquierdo equilibran dieciséis bolitas en el derecho.",
      visual: {
        type: "balance",
        x: 6,
        left: { bags: 2, balls: 4 },
        right: { balls: 16 },
      },
      eq: "2x + 4 = 16",
    },
    {
      say: "Sacamos cuatro bolitas de cada lado y repartimos las doce restantes en dos grupos iguales: cada bolsa vale seis. Comprobamos en la historia: el doble de seis es doce, más cuatro son dieciséis.",
      visual: {
        type: "balance",
        x: 6,
        left: { bags: 2 },
        right: { balls: 12 },
        groups: true,
        reveal: true,
      },
      eq: "2x = 12  →  x = {{6}}",
    },
    {
      say: "También sirve cuando comparas dos opciones: tres paquetes iguales más dos gramos equilibran a un paquete más diez gramos. Igualar dos ofertas se traduce con el signo igual.",
      visual: {
        type: "balance",
        x: 4,
        left: { bags: 3, balls: 2 },
        right: { bags: 1, balls: 10 },
      },
      eq: "3x + 2 = x + 10",
    },
    {
      say: "Quitamos una bolsa y dos bolitas de ambos platos: dos bolsas pesan ocho gramos, así que cada paquete pesa cuatro gramos. Tres por cuatro más dos es catorce, igual que cuatro más diez.",
      visual: {
        type: "balance",
        x: 4,
        left: { bags: 2 },
        right: { balls: 8 },
        groups: true,
        reveal: true,
      },
      eq: "2x = 8  →  x = {{4}}",
    },
    {
      say: "Recuerda los cuatro pasos del traductor: define qué es equis, arma las operaciones frase por frase, despeja en la balanza y comprueba que tu respuesta tenga sentido en la historia.",
      visual: {
        type: "list",
        title: "De Palabras a Balanza",
        items: [
          "🎯 Define x: exactamente lo que te preguntan.",
          "⚙️ Traduce cada frase a operaciones y al signo =.",
          "⚖️ Resuelve manteniendo la balanza en equilibrio.",
          "🔁 Vuelve a la historia y comprueba si tiene sentido.",
          "⚠️ Ojo con la trampa: no confundas «el doble» (× 2) con sumar 2, ni respondas x si te piden 2x.",
        ],
      },
      eq: "",
    },
  ],
};
