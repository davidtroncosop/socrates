// Metáfora v2 (Balanza): el borrador de fracciones. Se multiplica CADA
// término de la balanza por el m.c.m. y las fracciones desaparecen.
// x/2 + x/3 = 10 (distinto de los ejercicios).
const bal = (left, right) => ({ type: "balance3d", left, right });
const box = (label, w = 3) => ({ kind: "box", label, w });

export default {
  id: "ecuaciones-fracciones",
  title: "Ecuaciones con fracciones",
  grade: "1° Medio",
  beats: [
    { say: "La mitad de un número, más su tercera parte, da diez. En la balanza: x medios y x tercios a un lado, y diez al otro.", visual: bal([box("x/2"), box("x/3")], [box("10", 6)]), eq: "x/2 + x/3 = 10" },
    { say: "Sumar fracciones cuesta. Mejor usamos un borrador: multiplicamos cada término de la balanza por seis, el mínimo común múltiplo de dos y tres.", eq: "[[6 ·]] x/2 + [[6 ·]] x/3 = [[6 ·]] 10" },
    { say: "¡Las fracciones desaparecen! Seis por x medios es tres x, seis por x tercios es dos x, y seis por diez es sesenta. La balanza sigue en equilibrio.", visual: bal([box("3x"), box("2x")], [box("60", 6)]), eq: "3x + 2x = 60" },
    { say: "Ahora es una ecuación de siempre: cinco x es sesenta, así que x es doce.", visual: bal([box("5x", 6)], [box("60", 6)]), eq: "5x = 60  →  x = {{12}}" },
    { say: "Ojo: si hay un número suelto sin fracción, también se multiplica por seis. El borrador pasa por todos los términos.", visual: { type: "lines", lines: ["x/2 + 4 = 7", "[[6 ·]] x/2 + [[6 ·]] 4 = [[6 ·]] 7", "3x + 24 = 42"] }, eq: "" },
    { say: "Comprueba la primera: la mitad de doce es seis y la tercera parte es cuatro. Seis más cuatro, diez.", eq: "6 + 4 = 10 {{✓}}" },
    {
      say: "Recuerda: multiplica cada término por el mínimo común múltiplo de los denominadores, y queda una ecuación sin fracciones.",
      visual: { type: "list", title: "Ecuaciones con fracciones", items: ["🔢 Busca el m.c.m. de los denominadores", "🧽 Multiplica TODOS los términos, también los sueltos", "✅ Resuelve y comprueba"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Multiplica todo por el MCM, incluso los enteros sueltos, y las fracciones desaparecen.",
      visual: { type: "cards", items: [{ icon: "⚖️", title: "El Borrador de Fracciones", text: "Multiplica todo por el MCM, incluso los enteros sueltos, y las fracciones desaparecen." }] },
      eq: "",
    },
  ],
};
