// Metáfora: La Trigonometría al Revés — le das la razón de lados y sen⁻¹, cos⁻¹ o tan⁻¹ te devuelve el ángulo.
export default {
  id: "angulos-razones",
  title: "Ángulos a partir de razones",
  grade: "2° Medio",
  beats: [
    {
      say: "Normalmente la trigonometría toma un ángulo y te entrega una razón de lados: seno de treinta grados da cero coma cinco. Hoy hacemos el viaje al revés.",
      visual: {
        type: "machine",
        input: "30°",
        ops: [{ tag: "Directa", name: "sen(α)", out: "0,5" }],
        label: "Del ángulo hacia la razón de lados",
      },
      eq: "sen(30°) = 0,5",
    },
    {
      say: "Si ya conoces los lados y buscas el ángulo, inviertes la máquina con seno inverso, coseno inverso o tangente inversa: entra cero coma cinco y sale treinta grados.",
      visual: {
        type: "machine",
        reverse: true,
        input: "0,5",
        ops: [{ tag: "Inversa", name: "sen⁻¹", out: "30°" }],
        label: "De la razón de lados hacia el ángulo",
      },
      eq: "sen⁻¹(0,5) = {{30°}}",
    },
    {
      say: "En un triángulo rectángulo con cateto opuesto seis e hipotenusa doce, la razón opuesto sobre hipotenusa es seis doceavos, cero coma cinco. Por lo tanto el ángulo alfa mide treinta grados.",
      visual: {
        type: "triangle",
        a: 6,
        b: 10,
        c: 12,
        show: ["tri"],
        labels: { a: "opuesto = 6", b: "adyacente", c: "hip = 12" },
      },
      eq: "sen α = 6/12 = 0,5  ⇒  α = {{30°}}",
    },
    {
      say: "Y recuerda que los dos ángulos agudos de un triángulo rectángulo siempre suman noventa grados. Si uno mide treinta grados, el otro mide automáticamente sesenta grados.",
      visual: {
        type: "angles",
        kind: "tri",
        a: 30,
        b: 90,
        labels: ["30°", "90°", "60°"],
      },
      eq: "α + β = {{90°}}",
    },
    {
      say: "Recuerda la trigonometría al revés: cuando conoces dos lados y quieres encontrar los grados del ángulo, aplica la función inversa seno menos uno, coseno menos uno o tangente menos uno.",
      visual: {
        type: "list",
        title: "La Trigonometría al Revés",
        items: [
          "🔁 Conoces lados y buscas ángulo → usa sen⁻¹, cos⁻¹ o tan⁻¹.",
          "📐 Valores clave: sen 30° = cos 60° = 0,5  ·  tan 45° = 1.",
          "➕ En todo triángulo rectángulo, los dos agudos suman 90°.",
        ],
      },
      eq: "",
    },
  ],
};
