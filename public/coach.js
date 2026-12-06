// El búho tutor en el cliente: la pregunta gancho antes del video, el resumen
// de avance que se manda para la frase de ánimo (solo números y títulos) y las
// frases locales que se usan sin cuenta, sin conexión o si la IA falla.

export const MAX_SUMMARY = 600;
export const MAX_QUESTION = 300;

// Pregunta gancho antes de la animación: despierta la curiosidad por la metáfora
// y la idea de cada lección. Las lecciones sin una propia usan su título.
export const HOOKS = {
  "algebra-producto": "¿Sabes cómo el plano de una casa de 4 piezas multiplica dos paréntesis?",
  angulos: "¿Sabes por qué las tres puntas de cualquier triángulo siempre llenan un abanico de 180°?",
  "angulos-paralelas": "¿Sabes por qué dos colores bastan para encontrar todos los ángulos entre paralelas?",
  "angulos-poligonos": "¿Sabes cómo partir un polígono en triángulos revela cuánto suman sus ángulos?",
  "angulos-razones": "¿Sabes qué hace tan especiales a los ángulos de 30°, 45° y 60°?",
  "arboles-probabilidad": "¿Sabes por qué un árbol recuerda qué bolita salió cuando no la devuelves?",
  "area-superficie": "¿Sabes qué aparece cuando abres una caja de cartón con tijera para medirla?",
  "area-trapecio": "¿Sabes qué figura aparece al juntar dos trapecios gemelos, uno dado vuelta?",
  "area-triangulos": "¿Sabes por qué el área de cualquier triángulo siempre se divide por 2?",
  "base-angulos-tipos": "¿Sabes cómo las manecillas del reloj muestran si un ángulo es agudo u obtuso?",
  "base-area": "¿Sabes por qué medir un área es como contar baldosas en un piso?",
  "base-calendario": "¿Sabes por qué en una cinta del tiempo contamos los saltos y no las rayitas?",
  "base-cero-uno": "¿Sabes por qué el 1 funciona como espejo y el 0 como un hoyo?",
  "base-cuadriculas": "¿Sabes cómo encontrar un punto en una cuadrícula igual que en batalla naval?",
  "base-cuerpos": "¿Sabes cómo distinguir con un solo empujón si un cuerpo rueda o no?",
  "base-decimales": "¿Sabes por qué una huincha de medir explica tan bien los números con coma?",
  "base-decimales-comparar": "¿Sabes por qué 0,5 le gana a 0,45 aunque tenga menos cifras?",
  "base-diagrama-puntos": "¿Sabes cómo una lluvia de puntos muestra al instante qué dato gana?",
  "base-dividir": "¿Sabes por qué dividir es igual que repartir cartas alrededor de la mesa?",
  "base-division-larga": "¿Sabes cómo repartir billetes de $100 y cambiar lo que sobra resuelve la división?",
  "base-division-resto": "¿Sabes por qué las láminas que sobran siempre son menos que los sobres?",
  "base-ecuaciones-cajitas": "¿Sabes cómo destapar el número escondido bajo la tapa sin adivinar?",
  "base-fracciones": "¿Sabes qué te dice cada número cuando cortas una pizza en partes iguales?",
  "base-fracciones-equivalentes": "¿Sabes por qué cortar tu pizza en más trozos no cambia cuánto comes?",
  "base-fracciones-recta": "¿Sabes cómo ubicar cualquier fracción en la huincha que va del 0 al 1?",
  "base-graficos-barras": "¿Sabes por qué mirar la clave del pictograma primero evita caer en trampas?",
  "base-longitud": "¿Sabes por qué al bajar la escalera de medidas siempre caben más unidades?",
  "base-masa": "¿Sabes cuántos clips de 1 gramo equilibran un paquete de azúcar de 1 kilo?",
  "base-mult-dos-cifras": "¿Sabes cómo partir un rectángulo en cuatro piezas facilita multiplicar por dos cifras?",
  "base-multiplicar": "¿Sabes qué atajo te ahorra memorizar las tablas más difíciles, como la del 9?",
  "base-numeros-grandes": "¿Sabes para qué sirven los puntos cada tres cifras en los números millonarios?",
  "base-numeros-mil": "¿Sabes qué pasa en un cuentakilómetros cuando una rueda salta del 9 al 0?",
  "base-paralelas": "¿Sabes qué tienen en común las vías del tren y la esquina del cuaderno?",
  "base-patrones": "¿Sabes cómo un detective descubre el número que sigue mirando los saltos?",
  "base-perimetro": "¿Sabes por qué el perímetro es la reja del patio y nunca lo de adentro?",
  "base-posibilidad": "¿Sabes cómo ubicar un juego de azar en el termómetro entre imposible y seguro?",
  "base-rectangulos-disenar": "¿Sabes por qué la misma reja puede encerrar jardines de tamaños muy distintos?",
  "base-redes-vistas": "¿Sabes por qué tres cámaras distintas ven formas diferentes del mismo cuerpo?",
  "base-redondeo": "¿Sabes hacia qué lado rueda la pelota en la loma del 5 al redondear?",
  "base-simetria": "¿Sabes cómo una mariposa de témpera explica cualquier eje de simetría?",
  "base-suma-resta": "¿Sabes qué pasa en el banco del canje cuando «pides prestado» al restar?",
  "base-tiempo": "¿Sabes por qué 1,5 horas son 90 minutos y nunca 150?",
  "base-valor-posicional": "¿Sabes por qué el mismo 4 vale distinto según la moneda que representa?",
  "base-volumen-cubitos": "¿Sabes cómo contar cubitos por pisos te da el volumen de cualquier caja?",
  binomial: "¿Sabes qué pasa con la campana de Galton si lanzas una moneda cargada?",
  both: "¿Sabes qué hacer cuando la x aparece en los dos platillos de la balanza?",
  "cambio-porcentual": "¿Sabes por qué un porcentaje repetido actúa como una reacción en cadena?",
  "cambio-recursivo": "¿Sabes por qué subir 10 % y luego bajar 10 % no te deja igual?",
  circulos: "¿Sabes qué tienen en común una rueda girando y una pizza con pi?",
  "circunferencia-angulos": "¿Sabes por qué el faro del centro ve el doble de ángulo que el borde?",
  "circunferencia-secantes": "¿Sabes cómo medir el ángulo de un foco que mira la circunferencia desde afuera?",
  combinadas: "¿Sabes cómo desarmar la mochila paso a paso cuando una ecuación trae paréntesis?",
  combinatoria: "¿Sabes cuántas tenidas distintas armas combinando las poleras y pantalones de tu clóset?",
  complejos: "¿Sabes por qué girar dos veces 90° explica que i² valga −1?",
  "complejos-division": "¿Sabes cómo el filtro del conjugado limpia la letra i del denominador?",
  "complejos-mult": "¿Sabes cómo multiplicar complejos funciona como una brújula que gira y estira?",
  "completar-cuadrado": "¿Sabes qué esquina le falta a x² + 6x para cerrar un cuadrado perfecto?",
  composicion: "¿Sabes en qué orden atraviesa un número dos máquinas conectadas en serie?",
  cono: "¿Sabes cuántos conos llenos de agua necesitas para llenar justo un cilindro igual?",
  "cono-area": "¿Sabes qué figura plana aparece al desenrollar un gorro de cumpleaños?",
  construcciones: "¿Sabes dónde nacen los cuatro centros especiales al cruzar rectas en un triángulo?",
  "crecimiento-exponencial": "¿Sabes por qué unas bacterias que se duplican terminan explotando tan rápido?",
  credito: "¿Sabes por qué una cuota chica puede esconder un precio total gigante?",
  cuartiles: "¿Sabes cómo cortar una fila por estatura en cuatro grupos revela los cuartiles?",
  "decimales-mult": "¿Sabes hacia dónde resbala la coma en su tobogán al multiplicar por 10?",
  derivadas: "¿Sabes por qué la derivada funciona igual que el velocímetro de un auto?",
  "despejar-formulas": "¿Sabes cómo desvestir una letra sacando sus capas en el orden inverso?",
  "diagrama-cajon": "¿Sabes qué mitad de los datos guarda la caja y qué muestran sus bigotes?",
  dispersion: "¿Sabes por qué dos cursos con igual promedio pueden tener notas muy distintas?",
  "doble-entrada": "¿Sabes cómo leer una tabla de doble entrada igual que un cruce de calles?",
  "ecuacion-completar": "¿Sabes por qué al sacar raíz en una ecuación nunca debes olvidar el ±?",
  "ecuacion-cuadratica": "¿Sabes por qué un balón lanzado puede aterrizar en dos, uno o ningún punto?",
  "ecuacion-formula": "¿Sabes cómo el semáforo del discriminante te avisa cuántas soluciones existen?",
  "ecuaciones-fracciones": "¿Sabes cómo el borrador del MCM hace desaparecer todas las fracciones de una ecuación?",
  enteros: "¿Sabes por qué los números negativos se parecen a un ascensor con subterráneos?",
  "enteros-mult": "¿Sabes por qué menos por menos da más al multiplicar dos negativos?",
  equations: "¿Sabes la lógica que hay detrás de una ecuación?",
  esfera: "¿Sabes qué fracción del cilindro ocupa una esfera según el truco de Arquímedes?",
  euclides: "¿Sabes qué secreto esconden los dos triángulos gemelos que nacen de la altura?",
  expresiones: "¿Sabes por qué una letra en álgebra funciona como un sobre con número adentro?",
  factorizacion: "¿Sabes cómo descubrir las medidas de un rectángulo mirando sus piezas al revés?",
  "fracciones-mixtos": "¿Sabes cuántas pizzas enteras armas y cuántos trozos sobran con 7/4?",
  "fracciones-mult": "¿Sabes cómo se ve un trozo de otro trozo al multiplicar fracciones?",
  "fracciones-suma": "¿Sabes por qué solo puedes sumar trozos de pizza del mismo tamaño?",
  frecuencias: "¿Sabes cómo imaginar un curso de 100 personas aclara cualquier tabla de frecuencia?",
  funcion: "¿Sabes por qué una función afín funciona igual que la entrada a un parque?",
  "funcion-cuadratica": "¿Sabes por qué el arco de un balón siempre dibuja una parábola?",
  "funcion-dos-variables": "¿Sabes cómo funciona una máquina de precios que recibe adultos y niños aparte?",
  "funcion-inversa": "¿Sabes qué tienen que ver tus zapatos y calcetines con la función inversa?",
  "funcion-potencia": "¿Sabes cómo el exponente decide si la curva tiene forma de U o S?",
  "funciones-trigonometricas": "¿Sabes qué ola dibuja tu altura mientras das vueltas en la rueda de la fortuna?",
  galton: "¿Sabes por qué una lluvia de bolitas al azar siempre forma una campana?",
  "geometria-analitica": "¿Sabes cómo Pitágoras sirve de compás para escribir una circunferencia en el plano?",
  graficos: "¿Sabes por qué un gráfico sin leer sus ejes es un mapa sin leyenda?",
  "graficos-enganosos": "¿Sabes cómo un eje recortado puede hacer que una diferencia chica parezca gigante?",
  homotecia: "¿Sabes cómo una linterna agranda o achica una sombra sin deformar la figura?",
  "homotecia-propiedades": "¿Sabes por qué si los lados crecen al triple, el área crece nueve veces?",
  inecuaciones: "¿Sabes por qué una balanza chueca tiene infinitas respuestas en vez de una?",
  "inecuaciones-racionales": "¿Sabes por qué una desigualdad se da vuelta al multiplicar por un negativo?",
  integrales: "¿Sabes cómo sumar barras finísimas bajo el velocímetro calcula la distancia recorrida?",
  "interes-compuesto": "¿Sabes por qué el interés compuesto crece como una bola de nieve bancaria?",
  "interes-simple": "¿Sabes por qué el interés simple sube siempre el mismo escalón cada período?",
  "inversa-formula": "¿Sabes qué le hace el espejo de la diagonal y = x a una función?",
  "ipc-uf": "¿Sabes cómo la canasta del supermercado hace subir el IPC y la UF?",
  irracionales: "¿Sabes por qué la diagonal de un cuadrado de lado 1 no calza en fracciones?",
  isometrias: "¿Sabes cómo mover, reflejar o girar una figura usando un molde sin deformarla?",
  "jerarquia-enteros": "¿Sabes cómo combinar el orden PAPOMUDAS con el ascensor de los números negativos?",
  "jerarquia-mult": "¿Sabes por qué hay que abrir los paquetes de multiplicación antes de sumar?",
  "jerarquia-parentesis": "¿Sabes por qué los paréntesis funcionan como cajas que se abren primero?",
  "jerarquia-potencias": "¿Sabes por qué el imán de la potencia se pega solo a su base?",
  "lectura-argumentos": "¿Sabes qué pasa con la mesa de una postura si fallan sus patas?",
  "lectura-conflictos-8b": "¿Sabes qué mueve a un personaje y qué cuerda tensa el conflicto del relato?",
  "lectura-critica-1m": "¿Sabes cómo descubrir el truco de magia detrás de una falacia argumentativa?",
  "lectura-estrategias-5b": "¿Sabes cómo hacer la maleta del texto para resumir solo lo esencial?",
  "lectura-figuras-8b": "¿Sabes cómo un disfraz y un megáfono dan fuerza a las figuras poéticas?",
  "lectura-interpretacion": "¿Sabes cómo leer la encrucijada de un dilema apoyándote en pistas del texto?",
  "lectura-medios": "¿Sabes distinguir cuándo un medio te abre una ventana y cuándo una vitrina?",
  "lectura-narraciones": "¿Sabes cómo seguir el dominó de hechos igual que un detective en un relato?",
  "lectura-noliterarios-6b": "¿Sabes qué preguntas hacer al pedirle el carnet a una fuente informativa?",
  "lectura-simbolos-1m": "¿Sabes cómo un objeto común se vuelve la llave de un símbolo literario?",
  limites: "¿Sabes cómo saber adónde lleva un puente aunque justo ahí tenga un hoyo?",
  "logaritmo-base": "¿Sabes cómo cambia el salto del ascensor al cambiar la base del logaritmo?",
  logaritmos: "¿Sabes cómo un logaritmo cuenta cuántos pisos subió una multiplicación?",
  "logaritmos-propiedades": "¿Sabes por qué multiplicar dos números equivale a sumar sus pisos en logaritmos?",
  "modelos-exp-log": "¿Sabes cómo se conectan el ascensor exprés exponencial y el contador logarítmico?",
  muestreo: "¿Sabes por qué hay que revolver la sopa antes de probar una cucharada?",
  "multiplos-divisores": "¿Sabes cómo una rana saltarina y unos rectángulos separan múltiplos, divisores y primos?",
  normal: "¿Sabes qué porcentaje de un curso cabe cerca del promedio en la campana?",
  notables: "¿Sabes por qué (a + b)² nunca es a² + b² al dibujar el cuadrado?",
  "notacion-cientifica": "¿Sabes cómo el zoom del universo escribe desde un virus hasta una galaxia?",
  "nubes-comparar": "¿Sabes cómo comparar dos enjambres de puntos para ver cuál grupo rinde mejor?",
  "numero-e": "¿Sabes qué número mágico aparece si el banco te pagara interés cada segundo?",
  "parabola-canonica": "¿Sabes qué botón del control remoto mueve el vértice de una parábola?",
  patrones: "¿Sabes cómo una máquina de mesas y sillas revela la regla del patrón?",
  permutaciones: "¿Sabes qué diferencia contar un podio de elegir un equipo sin orden?",
  pitagoras: "¿Sabes cómo tres cuadrados llenos de agua demuestran que a² + b² = c²?",
  "pitagoras-3d": "¿Sabes cómo aplicar Pitágoras dos veces calcula la diagonal interior de una caja?",
  "plano-cartesiano": "¿Sabes por qué en el plano primero caminas por el pasillo y luego subes?",
  porcentajes: "¿Sabes qué significa pintar casillas en una cuadrícula de 100 al calcular porcentajes?",
  potencias: "¿Sabes por qué juntar filas de factores suma los exponentes al multiplicar potencias?",
  "potencias-10": "¿Sabes cómo cada potencia de 10 hace un zoom que agrega ceros?",
  "potencias-negativas": "¿Sabes por qué bajar el ascensor al piso 0 hace que 2⁰ valga 1?",
  "potencias-racionales": "¿Sabes qué volteo hace un exponente negativo sobre una fracción sin cambiar signos?",
  "probabilidad-condicional": "¿Sabes cómo una lupa apaga los casos imposibles cuando ya sabes una pista?",
  "probabilidad-experimental": "¿Sabes por qué una ruleta se calma tras muchos giros pero nunca tiene memoria?",
  "probabilidad-sociedad": "¿Sabes cómo traducir titulares que prometen «duplicar el riesgo» a números reales?",
  "probabilidad-teorica": "¿Sabes cómo contar puertas ganadoras mide qué tan probable es un resultado?",
  problemas: "¿Sabes cómo pasar un problema en palabras directo a una balanza equilibrada?",
  "problemas-ahorro": "¿Sabes cómo ver en tu alcancía cuántas semanas faltan para llegar a tu meta?",
  "problemas-compras": "¿Sabes cómo organizar tus compras y el billete para calcular el vuelto sin fallar?",
  "problemas-cuadraticas": "¿Sabes cómo el filtro de la realidad descarta la solución imposible de una cuadrática?",
  "problemas-cuentas": "¿Sabes cómo sumar el 10 % de propina y repartir la boleta parejo?",
  "problemas-pintar": "¿Sabes cómo calcular cajas de cerámica o pintura para que nunca te falte material?",
  "problemas-recetas": "¿Sabes cómo ajustar cada ingrediente de una receta cuando llegan más invitados?",
  "problemas-viajes": "¿Sabes cómo contar bloques de kilómetros por hora resuelve cualquier viaje y horario?",
  promedio: "¿Sabes por qué el promedio equivale a nivelar todas las torres a igual altura?",
  "proporcion-inversa": "¿Sabes por qué el doble de pintores tarda justo la mitad de los días?",
  proporciones: "¿Sabes cómo el precio de uno te resuelve cualquier regla de tres?",
  racionales: "¿Sabes cómo borrar las comas de una ecuación usando la lupa del ×10?",
  "racionales-mult": "¿Sabes qué decides primero al multiplicar fracciones o decimales con signo negativo?",
  "racionales-operatoria": "¿Sabes por qué conviene pasar todo a un idioma común antes de operar?",
  "racionales-propiedades": "¿Sabes cómo los conjuntos numéricos encajan igual que unas muñecas rusas?",
  raices: "¿Sabes cómo encontrar el lado de un cuadrado de baldosas revela su raíz?",
  "raices-enesimas": "¿Sabes qué significan los medios pisos del ascensor cuando el exponente es fracción?",
  "raices-simplificar": "¿Sabes cómo sacar un cuadrado perfecto escondido dentro de una raíz?",
  razones: "¿Sabes cómo mezclar pintura para agrandar una receta sin cambiar el color?",
  "recta-ajuste": "¿Sabes cómo trazar una recta por el medio de un enjambre de puntos?",
  "recta-pendiente": "¿Sabes qué te dice la escalera de la pendiente sobre una recta?",
  "rectas-ax-by": "¿Sabes cómo dos puertas en los ejes bastan para dibujar ax + by = c?",
  "reglas-probabilidad": "¿Sabes cuándo las ramas de un árbol multiplican («y») y cuándo suman («o»)?",
  "sectores-circulares": "¿Sabes cómo el ángulo de una tajada de pizza dice qué fracción ocupa?",
  "segmentos-circulares": "¿Sabes qué queda cuando le das un mordisco recto a una tajada de pizza?",
  semejantes: "¿Sabes por qué 3x + 2x se juntan como manzanas, pero 3x + 2y no?",
  semejanza: "¿Sabes por qué una fotocopia ampliada cambia el tamaño sin deformar las medidas?",
  signs: "¿Sabes por qué un signo menos da media vuelta a todo el paréntesis?",
  sistemas: "¿Sabes cómo dos bandejas de almuerzo revelan el precio de cada plato?",
  "sistemas-metodos": "¿Sabes cuáles son los tres destinos posibles cuando dibujas dos rectas juntas?",
  "sueldo-impuestos": "¿Sabes qué descuentos transforman tu sueldo bruto en el líquido que llega?",
  tales: "¿Sabes cómo la sombra del sol permite medir un árbol sin subirte?",
  "tallo-hojas": "¿Sabes cómo un árbol de decenas y hojas ordena muchos datos al instante?",
  teselados: "¿Sabes qué suma de ángulos exige un rompecabezas para cubrir sin huecos?",
  "triangulos-clasificar": "¿Sabes cómo elegir el nombre y el apellido de cualquier triángulo?",
  trigonometria: "¿Sabes por qué las sombras de un triángulo rectángulo mantienen siempre sus razones?",
  "trigonometria-aplicada": "¿Sabes cómo un topógrafo con láser mide una altura usando solo la tangente?",
  "valor-absoluto": "¿Sabes por qué una distancia sin signo hace rebotar el gráfico en V?",
  "variable-aleatoria": "¿Sabes cómo un marcador convierte resultados del azar en números que puedes contar?",
  "variacion-porcentual": "¿Sabes cómo un aumento estira y un descuento recorta la barra del 100 %?",
  vectores: "¿Sabes cómo unir flechas de viaje cola con punta suma dos vectores?",
  "vectores-trig": "¿Sabes cómo una flecha inclinada proyecta sus dos sombras con seno y coseno?",
  volumen: "¿Sabes cómo calcular el volumen de un edificio multiplicando su piso por pisos?",
};
export const HOOK_PROMISE = "¡Enseguida te voy a mostrar!";
export function hookFor(lesson, title = lesson?.title) {
  return HOOKS[lesson?.id] ?? `¿Sabes la lógica que hay detrás de «${title}»?`;
}

const DAY = 86400000;
// Día local en AAAA-MM-DD: la frase cambia a medianoche del estudiante.
export const localDay = (ms = Date.now()) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

// Resumen del avance para la frase de ánimo. Solo números y títulos.
export function progressSummary({ state, lessons, streak, dueReviews, next, title = (l) => l.title, now = Date.now() }) {
  const byId = new Map(lessons.map((l) => [l.id, l]));
  const week = state.attempts.filter((a) => a.at > now - 7 * DAY);
  const wrong = new Map();
  for (const a of state.attempts)
    if (!a.correct && a.at > now - 14 * DAY) wrong.set(a.lesson, (wrong.get(a.lesson) ?? 0) + 1);
  const [hardId, hardCount] = [...wrong].sort((a, b) => b[1] - a[1])[0] ?? [];
  const last = [...state.attempts].sort((a, b) => b.at - a.at)[0];
  const name = (id) => (byId.has(id) ? title(byId.get(id)) : "");
  return {
    streak,
    completed: state.completed.length,
    mastered: state.mastered.length,
    daysThisWeek: new Set(week.map((a) => localDay(a.at))).size,
    correctThisWeek: week.filter((a) => a.correct).length,
    wrongThisWeek: week.filter((a) => !a.correct).length,
    dueReviews,
    practicedToday: state.attempts.some((a) => localDay(a.at) === localDay(now)),
    lastLesson: last ? name(last.lesson) : "",
    nextLesson: next ? title(next) : "",
    hardLesson: hardCount >= 2 ? name(hardId) : "",
  };
}

// Frase local, en positivo y con un paso concreto. Cambia de un día a otro.
export function localEncouragement(p, day = localDay()) {
  const pick = (list) => list[[...day].reduce((n, c) => n + c.charCodeAt(0), 0) % list.length];
  const step = p.dueReviews
    ? "Hoy te espera un repaso corto."
    : p.nextLesson
      ? `Hoy puedes seguir con «${p.nextLesson}».`
      : "Hoy basta con un ejercicio.";
  if (!p.completed && !p.correctThisWeek)
    return pick([
      "Qué bueno que estás aquí. Aprender va de a un paso, y el primero es el más valiente.",
      "Te damos la bienvenida. Aquí no hay apuro ni notas: vamos a entender cada idea con calma.",
    ]);
  if (p.practicedToday)
    return pick([
      "Ya practicaste hoy: tu cerebro está guardando lo que aprendiste. Si quieres, puedes seguir un poquito más.",
      "Hoy ya diste tu paso. Cada día que practicas, las ideas se te quedan más firmes.",
    ]);
  if (p.hardLesson)
    return `Equivocarse en «${p.hardLesson}» es parte de aprender: cada error te muestra qué mirar. ${step}`;
  if (p.streak > 1) return `Llevas ${p.streak} días seguidos practicando, ¡eso es constancia! ${step}`;
  return pick([
    `Ya terminaste ${p.completed} ${p.completed === 1 ? "lección" : "lecciones"}, y eso lo lograste tú. ${step}`,
    `Lo que aprendiste sigue contigo. ${step}`,
  ]);
}
