// Metáfora: La Escalera de Medidas — al bajar a unidades más chicas caben más (multiplicas); al subir, divides.
export default {
  id: "base-longitud",
  title: "Medidas de longitud",
  grade: "Base",
  beats: [
    {
      say: "Imagina una escalera de medidas para medir largos: arriba están los kilómetros, más abajo los metros, luego centímetros y al final milímetros.",
      visual: { type: "lines", lines: ["1 km = 1.000 m", "1 m = 100 cm", "1 cm = 10 mm"] },
    },
    {
      say: "Cuando bajas la escalera hacia una unidad más chica, caben más pedacitos en el mismo largo, así que multiplicas. Cuando subes a una unidad más grande, caben menos y divides.",
      visual: { type: "cards", items: [{ icon: "⬇️", title: "Bajar: unidad más chica", text: "Caben más → multiplica" }, { icon: "⬆️", title: "Subir: unidad más grande", text: "Caben menos → divide" }] },
    },
    {
      say: "Pasemos tres kilómetros a metros: bajamos de una unidad grande a una chica, así que multiplicamos por mil. Tres mil metros.",
      visual: { type: "lines", lines: ["3 km → m", "3 · 1.000 = {{3.000 m}}"] },
    },
    {
      say: "Ahora doscientos cincuenta centímetros a metros: subimos a una unidad más grande, así que dividimos por cien. Dos coma cinco metros.",
      visual: { type: "lines", lines: ["250 cm → m", "250 ÷ 100 = {{2,5 m}}"] },
    },
    {
      say: "Ojo con el error más común: no todos los peldaños valen diez. De kilómetro a metro saltas mil, de metro a centímetro cien, y de centímetro a milímetro diez.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Revisa el tamaño del salto", text: "km → m: 1.000 · m → cm: 100 · cm → mm: 10" }] },
    },
    {
      say: "Recuerda la escalera de medidas: al bajar a unidades más chicas caben más y multiplicas; al subir, divides. Y revisa siempre si el salto es por mil, cien o diez.",
      visual: {
        type: "list",
        title: "La Escalera de Medidas",
        items: ["⬇️ Bajas a unidad más chica: caben más, multiplicas.", "⬆️ Subes a unidad más grande: caben menos, divides.", "📏 Saltos: km–m es 1.000 · m–cm es 100 · cm–mm es 10."],
      },
    },
  ],
};
