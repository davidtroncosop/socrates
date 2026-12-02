// Metáfora: dos máquinas conectadas en serie sobre una cinta; cambiar el orden cambia el resultado.
export default {
  id: "composicion",
  title: "Composición de funciones",
  grade: "Electivo",
  beats: [
    {
      say: "Componer dos funciones es conectar dos máquinas en fila: lo que sale de la primera entra directo a la segunda.",
      visual: {
        type: "machine",
        input: "3",
        ops: [
          { tag: "Máquina g", name: "× 2", out: "6" },
          { tag: "Máquina f", name: "+ 1", out: "7" },
        ],
        label: "f(g(3)): primero g(3) = 6, luego f(6) = 7",
      },
      eq: "f(g(3)) = {{7}}",
    },
    {
      say: "Atención al orden: f de g de tres se lee de adentro hacia afuera. La máquina más cercana al número actúa primero.",
      visual: { type: "cards", items: [{ icon: "🎯", title: "De adentro hacia afuera", text: "En f(g(x)), primero entra a g y su resultado entra a f" }] },
      eq: "f( [[g(3)]] ) = f(6) = 7",
    },
    {
      say: "¿Qué pasa si inviertes el orden de las máquinas? En g de f de tres, primero f suma uno y da cuatro; luego g duplica cuatro y sale ocho. ¡No es lo mismo!",
      visual: {
        type: "machine",
        input: "3",
        ops: [
          { tag: "Máquina f", name: "+ 1", out: "4" },
          { tag: "Máquina g", name: "× 2", out: "8" },
        ],
        label: "g(f(3)) = 8  ≠  f(g(3)) = 7",
      },
      eq: "g(f(3)) = {{8}}  ≠  7",
    },
    {
      say: "Probemos con f de x igual a x al cuadrado y g de x igual a x menos dos. Para f de g de cinco: primero g resta dos y da tres; después f eleva tres al cuadrado y da nueve.",
      visual: {
        type: "machine",
        input: "5",
        ops: [
          { tag: "g(x) = x − 2", name: "− 2", out: "3" },
          { tag: "f(x) = x²", name: "( )²", out: "9" },
        ],
        label: "f(g(5)) = (5 − 2)² = 9",
      },
      eq: "f(g(5)) = {{9}}",
    },
    {
      say: "Recuerda la cinta de dos máquinas: evalúa siempre primero la función de adentro y ten presente que cambiar el orden suele cambiar el resultado.",
      visual: {
        type: "list",
        title: "Composición de funciones",
        items: ["⚙️ Conecta dos máquinas en serie.", "🎯 Empieza por la de adentro: g en f(g(x)).", "🚫 En general, f(g(x)) ≠ g(f(x))."],
      },
      eq: "",
    },
  ],
};
