// Metáfora (3D): barras de precios que suben con el IPC; la UF se reajusta
// con el IPC y se convierte multiplicando o dividiendo por su valor del día.
// Los valores de la UF son de ejemplo.
const price = (values) => ({ type: "bars3d", max: 4600, bars: values.map(([label, v, color]) => ({ id: label, label, value: v, color, text: `$${v.toLocaleString("es-CL")}` })) });

export default {
  id: "ipc-uf",
  title: "IPC y UF",
  grade: "4° Medio",
  beats: [
    { say: "El IPC mide cuánto suben los precios en un período: eso es la inflación. Es como medir cuánto más cuesta la misma canasta. Si un almuerzo cuesta cuatro mil pesos, y el IPC del año es cinco por ciento…", visual: price([["antes", 4000, "sky"]]), eq: "IPC = 5 %" },
    { say: "…sube el cinco por ciento de cuatro mil, doscientos pesos: queda en cuatro mil doscientos.", visual: price([["antes", 4000, "sky"], ["después", 4200, "red"]]), eq: "4.000 + 5 % · 4.000 = {{4.200}}" },
    { say: "La UF es una unidad que se reajusta con el IPC, para no perder valor. Se usa en arriendos, créditos y seguros.", visual: { type: "lines", lines: ["UF: sube con el IPC", "Arriendos · créditos · seguros"] }, eq: "" },
    { say: "De UF a pesos, se multiplica por el valor del día. Con la UF a treinta y ocho mil, un arriendo de quince UF son quinientos setenta mil pesos.", visual: { type: "lines", lines: ["UF → pesos:  [[·]] valor de la UF", "15 · 38.000 = {{$570.000}}"] } },
    { say: "De pesos a UF, se divide: setecientos sesenta mil pesos son veinte UF.", visual: { type: "lines", lines: ["UF → pesos:  [[·]] valor de la UF", "15 · 38.000 = {{$570.000}}", "pesos → UF:  [[÷]] valor de la UF", "760.000 ÷ 38.000 = {{20 UF}}"] } },
    { say: "Y si tu sueldo sube menos que el IPC, en realidad alcanza para menos: el aumento real es, más o menos, la diferencia.", visual: { type: "lines", lines: ["Sueldo + 4 %   ·   IPC 6 %", "Aumento real ≈ 4 − 6 = {{−2 %}}"] } },
    {
      say: "Recuerda: el IPC mide la inflación; la UF se reajusta con él. De UF a pesos, multiplica; de pesos a UF, divide.",
      visual: { type: "list", title: "IPC y UF", items: ["📈 IPC: cuánto suben los precios", "🏠 UF: se reajusta con el IPC", "✖️ UF → $ · ➗ $ → UF"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "El IPC mide cuánto más cuesta la misma canasta; la UF se reajusta con esa subida.",
      visual: { type: "cards", items: [{ icon: "📊", title: "La Canasta del Supermercado", text: "El IPC mide cuánto más cuesta la misma canasta; la UF se reajusta con esa subida." }] },
      eq: "",
    },
  ],
};
