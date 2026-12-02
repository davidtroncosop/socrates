// Metáfora: una cinta transportadora que corre hacia atrás deshaciendo cada operación en orden inverso.
export default {
  id: "funcion-inversa",
  title: "Función inversa",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina una función como una cinta transportadora con dos máquinas. En f de x igual a dos x más tres, entra un cuatro: primero se multiplica por dos y sale ocho; luego se le suma tres y sale once.",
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
      say: "La función inversa hace correr la cinta al revés: entra el resultado once y tiene que devolverte el cuatro original.",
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
      say: "Fíjate en el orden: igual que al llegar a casa te sacas primero los zapatos y después los calcetines, lo último que hizo la función es lo primero que deshaces.",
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
      say: "Si lo escribes con fórmula: parte de y igual dos x más tres, resta tres y divide por dos. Así obtienes f inversa de x igual a x menos tres, dividido en dos.",
      visual: { type: "lines", lines: ["y = 2x + 3", "y − 3 = 2x", "x = (y − 3) ÷ 2  ⇒  {{f⁻¹(x) = (x − 3) / 2}}"] },
      eq: "f⁻¹(x) = {{(x − 3) / 2}}",
    },
    {
      say: "Recuerda la cinta en reversa: la función inversa aplica las operaciones contrarias en el orden exacto opuesto.",
      visual: {
        type: "list",
        title: "Función inversa",
        items: ["⚙️ Invierte cada operación (+ ↔ −, × ↔ ÷).", "👟 Deshace en orden inverso (de lo último a lo primero).", "🔁 Comprobación: f⁻¹(f(x)) = x."],
      },
      eq: "",
    },
  ],
};
