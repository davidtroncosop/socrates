// Metáfora: Zapatos y Calcetines — para deshacer, invierte el orden: primero te sacas zapatos y después calcetines.
export default {
  id: "funcion-inversa",
  title: "Función inversa",
  grade: "2° Medio",
  beats: [
    {
      say: "La función inversa es la función que deshace exactamente lo que hace la función original, devolviendo cada salida a su valor de entrada. Piensa en vestirte por la mañana con calcetines y zapatos: el orden importa. En efe de equis igual a dos equis más tres, entra un cuatro: primero se multiplica por dos y sale ocho; luego se le suma tres y sale once.",
      visual: {
        type: "machine",
        input: "4",
        ops: [
          { tag: "Paso 1", name: "× 2", out: "8" },
          { tag: "Paso 2", name: "+ 3", out: "11" },
        ],
        label: "f(4) = 2 · 4 + 3 = 11",
      },
      eq: "f(x) = 2x + 3",
    },
    {
      say: "La función inversa deshace igual que al volver a casa con zapatos y calcetines: entra el resultado once, primero le restas tres y después lo divides por dos para devolverte el cuatro original.",
      visual: {
        type: "machine",
        reverse: true,
        input: "11",
        ops: [
          { tag: "Deshace paso 2", name: "− 3", out: "8" },
          { tag: "Deshace paso 1", name: "÷ 2", out: "4" },
        ],
        label: "f⁻¹(11) = (11 − 3) ÷ 2 = 4",
      },
      eq: "f⁻¹(11) = {{4}}",
    },
    {
      say: "Fíjate en la regla de zapatos y calcetines: te sacas primero los zapatos y después los calcetines, porque lo último que hizo la función es siempre lo primero que deshaces.",
      visual: {
        type: "cards",
        items: [
          { icon: "🧦➡️👟", title: "Ida: f(x)", text: "Primero × 2, después + 3" },
          { icon: "👟➡️🧦", title: "Vuelta: f⁻¹(y)", text: "Primero − 3, después ÷ 2" },
        ],
      },
      eq: "",
    },
    {
      say: "Si lo escribes con fórmula: parte de y igual dos x más tres, resta tres y divide por dos. Así obtienes f inversa de x igual a x menos tres, dividido en dos. Ojo con la trampa: nunca confundas f a la menos uno con uno dividido por la función, ni deshagas las operaciones en el mismo orden en que entraron.",
      visual: { type: "lines", lines: ["y = 2x + 3", "y − 3 = 2x", "x = (y − 3) ÷ 2  ⇒  {{f⁻¹(x) = (x − 3) / 2}}"] },
      eq: "f⁻¹(x) = {{(x − 3) / 2}}",
    },
    {
      say: "Recuerda zapatos y calcetines: para deshacer una función, aplica las operaciones contrarias en el orden exacto opuesto, primero lo último y al final lo primero.",
      visual: {
        type: "list",
        title: "Zapatos y Calcetines",
        items: ["⚙️ Invierte cada operación (+ ↔ −, × ↔ ÷).", "👟 Deshace en orden inverso (primero zapatos, luego calcetines).", "🔁 Comprobación: f⁻¹(f(x)) = x.", "⚠️ Cuidado: f⁻¹(x) no significa 1/f(x), y nunca deshagas en el mismo orden."],
      },
      eq: "",
    },
  ],
};
