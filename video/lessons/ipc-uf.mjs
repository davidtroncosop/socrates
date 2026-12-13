// Metáfora: La Canasta del Supermercado — el IPC mide cuánto sube la canasta; la UF se reajusta con esa subida.
export default {
  id: "ipc-uf",
  title: "IPC y UF",
  grade: "4° Medio",
  beats: [
    {
      say: "Imagina una gran canasta de supermercado con pan, luz, transporte y arriendos. El IPC mide qué porcentaje subió el precio total de esa misma canasta respecto al mes o año anterior.",
      visual: {
        type: "bars3d",
        ymax: 120,
        bars: [
          { label: "Año 1", value: 100, color: "blue" },
          { label: "Año 2 (+5%)", value: 105, color: "amber" },
          { label: "Año 3 (+5%)", value: 110.25, color: "green" },
        ],
        highlight: 2,
        badgeTitle: "Sobre lo nuevo",
        badge: "105 × 1,05 = 110,25",
      },
      eq: "IPC = variación % de la canasta",
    },
    {
      say: "Si un servicio costaba veinte mil pesos y el IPC sube un cinco por ciento, multiplicas veinte mil por uno coma cero cinco: ahora cuesta veintiún mil pesos. Ojo con la trampa: si el IPC sube dos veces seguidas un cinco por ciento, nunca sumes diez por ciento; cada alza se multiplica sobre el nuevo valor.",
      visual: {
        type: "lines",
        lines: [
          "Precio reajustado = precio · (1 + IPC)",
          "$20.000 · 1,05 = {{$21.000}}",
        ],
      },
      eq: "$20.000 + 5 % = {{$21.000}}",
    },
    {
      say: "Para que contratos largos no pierdan valor con la inflación, en Chile existe la UF, que se reajusta todos los días siguiendo el IPC. Para pasar de UF a pesos, multiplicas; para pasar de pesos a UF, divides.",
      visual: {
        type: "machine",
        input: "8 UF",
        ops: [{ tag: "UF = $38.000", name: "× 38.000", out: "$304.000" }],
        label: "UF → pesos (multiplica)  ·  pesos → UF (divide)",
      },
      eq: "8 UF · $38.000 = {{$304.000}}",
    },
    {
      say: "Y si tu sueldo sube un ocho por ciento en un año donde el IPC subió un tres por ciento, tu ganancia real de poder de compra es aproximadamente la resta: ocho menos tres, cinco por ciento.",
      visual: {
        type: "cards",
        items: [
          { icon: "🛒", title: "Aumento real ≈ subida − IPC", text: "Sueldo +8 % con inflación 3 %  ⇒  +5 % real aproximado" },
        ],
      },
      eq: "8 % − 3 % ≈ {{5 % real}}",
    },
    {
      say: "Recuerda la canasta del supermercado: el IPC mide cuánto se encarece la vida, la UF se reajusta con ese IPC, y tu aumento real descuenta la inflación.",
      visual: {
        type: "list",
        title: "La Canasta del Supermercado",
        items: [
          "🛒 Reajuste por IPC: multiplica por (1 + IPC/100).",
          "✖️ UF a pesos: multiplica por valor UF; pesos a UF: divide.",
          "📈 Aumento real aproximado ≈ aumento nominal − IPC.",
          "⚠️ Ojo: alzas seguidas de IPC se multiplican sobre el nuevo valor, no se suman.",
        ],
      },
      eq: "",
    },
  ],
};
