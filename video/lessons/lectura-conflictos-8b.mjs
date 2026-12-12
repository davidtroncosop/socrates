// Metáfora: El Motor y la Cuerda — la motivación mueve al personaje; el conflicto tensa dos fuerzas en direcciones opuestas.
const matias = "Matías advirtió que el cronómetro oficial falló a favor de su equipo. Aunque ganar significaba la copa, se acercó al árbitro y señaló la diferencia de segundos.";
const matiasMarked = "Matías advirtió que el cronómetro oficial falló a favor de su equipo. [[Aunque ganar significaba la copa]], {{se acercó al árbitro}} y señaló la diferencia de segundos.";

export default {
  id: "lectura-conflictos-8b",
  title: "Conflictos y motivaciones en el relato",
  grade: "8° Básico",
  beats: [
    {
      say: "En un relato, la motivación es la razón profunda que empuja a un personaje a actuar —sus valores, lealtades o miedos—, igual que un motor. Y el conflicto es el choque entre dos fuerzas que tiran en direcciones contrarias, como un tira y afloja con una cuerda.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚙️", title: "Motivación = el motor", text: "Valores, lealtades o miedos que impulsan al personaje" },
          { icon: "🪢", title: "Conflicto = la cuerda tirante", text: "Dos fuerzas que tiran en sentidos opuestos" },
        ],
      },
    },
    {
      say: "Lee: Matías advirtió que el cronómetro oficial falló a favor de su equipo. Aunque ganar significaba la copa, se acercó al árbitro y señaló la diferencia de segundos.",
      visual: { type: "passage", text: matias },
    },
    {
      say: "Mira la cuerda tensa: de un lado tira ganar la copa; del otro, su sentido de la justicia y ganar limpio.",
      visual: {
        type: "cards",
        items: [
          { icon: "🏆", title: "Tira hacia un lado", text: "Ganar la copa" },
          { icon: "⚖️", title: "Tira hacia el otro", text: "La justicia: ganar limpio" },
        ],
      },
    },
    {
      say: "¿Qué decide Matías? Se acerca al árbitro. La palabra aunque es una pista clave: le costó decidir porque sabía lo que perdía, y su decisión demuestra que su motor más fuerte es la justicia.",
      visual: {
        type: "passage",
        text: matiasMarked,
        notes: [
          { label: "Decisión", text: "Avisa del error al árbitro" },
          { label: "Motivación", text: "Valora más la justicia que ganar" },
        ],
      },
    },
    {
      say: "Otro caso: Valeria ganó una pasantía científica en el extranjero, pero su abuela enferma depende de sus cuidados. Cuidado con la trampa: no confundas un verdadero dilema con una decisión obvia; hay dilema cuando las dos cosas le importan al personaje y elegir una significa sacrificar la otra.",
      visual: {
        type: "passage",
        text: "Valeria fue seleccionada para una [[pasantía científica en el extranjero]], pero [[su abuela enferma dependía de sus cuidados]] diarios.",
        notes: [
          { label: "Dilema", text: "Su sueño profesional frente al cuidado de su abuela" },
          { label: "Ojo", text: "Las dos opciones le importan de verdad" },
        ],
      },
    },
    {
      say: "Recuerda el motor y la cuerda: la motivación es el motor que mueve al personaje, el conflicto tensa dos fuerzas opuestas, y en un dilema real lo que el personaje sacrifica revela qué valor pesa más.",
      visual: {
        type: "list",
        title: "El Motor y la Cuerda",
        items: [
          "⚙️ Motor: ¿qué valores, lealtades o miedos mueven al personaje?",
          "🪢 Cuerda: ¿qué dos fuerzas tiran en direcciones opuestas?",
          "⚠️ No confundas dilema con problema trivial: ambas opciones importan.",
        ],
      },
    },
  ],
};
