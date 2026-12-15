// El búho tutor en el cliente: la pregunta gancho antes del video, el resumen
// de avance que se manda para la frase de ánimo (solo números y títulos) y las
// frases locales que se usan sin cuenta, sin conexión o si la IA falla.

export const MAX_SUMMARY = 600;
export const MAX_QUESTION = 300;

// Pregunta gancho antes de la animación: despierta la curiosidad por la metáfora
// y la idea de cada lección. Las lecciones sin una propia usan su título.
export const HOOKS = {
  "algebra-producto": "¿(x + 5)(x + 2) tiene 2, 3 o 4 piezas?",
  angulos: "¿Puede un triángulo tener dos ángulos de 100°?",
  "angulos-paralelas": "Si un ángulo mide 50°, ¿cuántos de los 8 miden 130°?",
  "angulos-poligonos": "¿Cuántos triángulos salen desde una esquina de un heptágono?",
  "angulos-razones": "Partes un equilátero de lado 2 por la mitad. ¿Cuánto mide el cateto chico?",
  "arboles-probabilidad": "3 rojas y 2 azules, sin devolver: ¿la 2.ª roja es igual de probable?",
  "area-superficie": "Un cubo de arista 4: ¿cuántas caras iguales sumas?",
  "area-trapecio": "Bases 9 y 5: ¿qué largo tiene el paralelogramo de los gemelos?",
  "area-triangulos": "¿Un triángulo de base 9 y altura 4 ocupa más o menos de 20 baldosas?",
  "base-angulos-tipos": "¿Qué ángulo forman las manecillas a las 4:00?",
  "base-area": "Una figura en L: ¿cómo cuentas sus baldosas sin contarlas de a una?",
  "base-calendario": "Del 3 al 10 de mayo, ¿pasan 7 u 8 días?",
  "base-cero-uno": "Si 12 ÷ 0 fuera un número, ¿qué número por 0 daría 12?",
  "base-cuadriculas": "De B2 a E5 sin diagonales, ¿cuántas casillas recorres?",
  "base-cuerpos": "Un cubo tiene 6 caras y 8 vértices. ¿Cuántas aristas predices?",
  "base-decimales": "¿Cuántos centímetros son 0,7 m?",
  "base-decimales-comparar": "¿Quién saltó más lejos: 0,4 m o 0,38 m?",
  "base-diagrama-puntos": "Lanzas un dado 20 veces. ¿Esperas torres parejas o una ganadora?",
  "base-dividir": "Repartes $93 en monedas entre 3. ¿Cuánto recibe cada uno?",
  "base-division-larga": "Repartes $738 entre 3. ¿Qué haces con el billete de $100 que sobra?",
  "base-division-resto": "Repartes 26 láminas en 4 sobres. ¿Pueden sobrar 5?",
  "base-ecuaciones-cajitas": "Bajo la tapa hay un número: ×3 y +4 dan 19. ¿Qué deshaces primero?",
  "base-fracciones": "¿Qué es más: 1/3 o 1/4 de la misma barra?",
  "base-fracciones-equivalentes": "Una barra en mitades y otra en sextos: ¿cuántos sextos tapan una mitad?",
  "base-fracciones-recta": "¿5/3 queda antes o después del 1 en la huincha?",
  "base-graficos-barras": "Si cada ícono vale 5, ¿cuántos íconos dibujas para 35?",
  "base-longitud": "¿2,5 km son 250 m o 2.500 m?",
  "base-masa": "¿Cuántos paquetes de 250 g equilibran 1 kg?",
  "base-mult-dos-cifras": "¿Cuántas piezas aparecen al partir una cancha de 26 × 13?",
  "base-multiplicar": "¿Cómo calcularías 9 × 14 sin la tabla del 9?",
  "base-numeros-grandes": "¿Cuántos billetes de $1.000 hay en $1.000.000?",
  "base-numeros-mil": "El contador marca 0999. ¿Cuántas ruedas cambian al sumar 1?",
  "base-paralelas": "¿Puede una recta ser perpendicular a dos paralelas a la vez?",
  "base-patrones": "3, 7, 11… ¿Cuántos saltos hay del 1.º al 10.º término?",
  "base-perimetro": "Dos patios tienen 12 baldosas cada uno. ¿Necesitan la misma reja?",
  "base-posibilidad": "Una bolsa tiene solo 4 rojas. ¿Sacar azul es imposible o poco probable?",
  "base-rectangulos-disenar": "Con 16 m de reja, ¿qué jardín es más grande: 7 × 1 o 4 × 4?",
  "base-redes-vistas": "¿Cuántas caras de un cubo ves con una sola cámara de frente?",
  "base-redondeo": "En la loma entre 60 y 70, ¿hacia dónde cae una pelota puesta en 65?",
  "base-simetria": "¿Cuántos dobleces dejan las dos mitades de un cuadrado iguales?",
  "base-suma-resta": "Tienes 5 monedas de $10 y 2 de $1. ¿Puedes pagar $27 sin canjear?",
  "base-tiempo": "¿Cuánto dura una clase de 8:45 a 9:25?",
  "base-valor-posicional": "¿Qué vale más: 7 monedas de $10 o 30 de $1?",
  "base-volumen-cubitos": "Un piso tiene 12 cubitos. ¿Cuántos hay en 5 pisos?",
  binomial: "Con 20 intentos y p = 0,4, ¿cuántos éxitos esperas?",
  both: "5 bolsas + 3 = 2 bolsas + 18: ¿cuántas bolsas quitas de cada lado?",
  "cambio-porcentual": "Una ciudad de 2.000 crece 20 % dos años seguidos: ¿llega a 2.800?",
  "cambio-recursivo": "$100 sube 10 % y luego baja 10 %. ¿Vuelve a $100?",
  circulos: "¿Una rueda de radio 4 cm avanza más o menos de 25 cm en una vuelta?",
  "circunferencia-angulos": "Desde el centro ves un arco en 80°. ¿Y desde el borde?",
  "circunferencia-propiedades": "Desde un punto afuera trazas dos tangentes a un círculo: ¿miden siempre lo mismo?",
  "circunferencia-secantes": "¿Afuera del círculo el ángulo es mayor o menor que en el borde?",
  combinadas: "2(x + 3) = 14: ¿abres la caja o divides por 2 primero? Prueba ambas.",
  combinatoria: "4 poleras, 3 pantalones y 2 chaquetas: ¿más de 20 tenidas?",
  complejos: "Si ×(−1) es media vuelta, ¿qué giro repites dos veces para llegar ahí?",
  "complejos-division": "Si ×i gira 90° a la izquierda, ¿hacia dónde gira ÷i?",
  "complejos-mult": "(2 + i)(3 + 2i): ¿cuál de las 4 piezas cambia de signo?",
  "completar-cuadrado": "Con x² + 6x, ¿cuántas baldosas faltan para el cuadrado?",
  composicion: "f(x) = x + 4 y g(x) = 3x: ¿f(g(2)) = g(f(2))?",
  cono: "¿Cuántos conos de helado llenan el vaso cilíndrico que los envuelve?",
  "cono-area": "¿El manto del gorro usa la altura o la generatriz?",
  construcciones: "Dos casas junto a un camino: ¿dónde pones un paradero a igual distancia de ambas?",
  "crecimiento-exponencial": "2 bacterias que se triplican cada hora: ¿más de 50 en 3 horas?",
  credito: "12 cuotas de $10.000 por $100.000: ¿cuánto te cuesta el crédito?",
  cuartiles: "En una fila de 20 estudiantes, ¿cuántos quedan bajo Q1?",
  "decimales-mult": "0,3 · 4: ¿cuántas décimas tienes en total?",
  derivadas: "¿Qué pendiente tiene un suelo plano?",
  "despejar-formulas": "v = v₀ + a · t: ¿qué deshaces primero para hallar t?",
  "diagrama-cajon": "¿La caja más larga tiene más datos que la corta?",
  dispersion: "Notas 4 y 6 frente a 1 y 9: mismo promedio, ¿misma dispersión?",
  "doble-entrada": "¿El total de una fila puede ser menor que una de sus casillas?",
  "ecuacion-completar": "x² = 9: ¿una o dos soluciones?",
  "ecuacion-cuadratica": "x² − 5x + 6 = 0: ¿qué dos números multiplicados dan 6 y sumados 5?",
  "ecuacion-formula": "Si Δ < 0, ¿la parábola cruza el eje x?",
  "ecuaciones-fracciones": "x/3 − x/6 = 2: ¿por cuánto multiplicas todo?",
  "elegir-razon-trig": "Tienes el ángulo, el cateto adyacente y buscas la hipotenusa: ¿usas seno, coseno o tangente?",
  enteros: "Estás en el piso −5 y restas −12. ¿Subes o bajas?",
  "enteros-mult": "Saltas 3 veces hacia atrás, de a 4. ¿Dónde quedas?",
  equations: "Dos bolsas y 5 fichas pesan 19 fichas. ¿Qué sacas primero?",
  esfera: "¿Una pelota ocupa más o menos de la mitad de la lata que la contiene?",
  euclides: "Proyecciones 3 y 12: ¿la altura mide 6?",
  expresiones: "Si n = 6, ¿cuánto vale 4n + 3?",
  factorizacion: "Con x² + 5x + 6 en baldosas, ¿qué rectángulo armas?",
  "fracciones-complejas": "Si divides 1/2 entre 1/4 como torre de fracciones, ¿da más grande o más chico que 1?",
  "fracciones-mixtos": "Con 11 quintos de barra, ¿cuántas barras completas armas?",
  "fracciones-mult": "¿Cuántos tercios de barra caben en 2 barras?",
  "fracciones-suma": "¿1/2 + 1/3 da 2/5? Compáralo con media barra.",
  frecuencias: "5 goles en 10 partidos o 5 en 50: ¿quién es mejor goleador?",
  funcion: "Entrada $3.000 y $500 por juego: ¿cuánto pagas con 0 juegos?",
  "funcion-cuadratica": "Un balón pasa a igual altura en x = 0 y en x = 6. ¿Dónde está el punto más alto?",
  "funcion-dos-variables": "$3.000 por adulto y $1.500 por niño: ¿2 adultos y 4 niños pasan de $10.000?",
  "funcion-inversa": "f(x) = 3x + 2 da 14. ¿Qué número entró?",
  "funcion-potencia": "¿(−2)⁴ y (−2)³ quedan al mismo lado del eje x?",
  "funciones-trigonometricas": "Subes en el punto más a la derecha. ¿Qué altura tienes a 90°?",
  galton: "Con 3 filas, ¿cuántos caminos llegan a una casilla central?",
  "geometria-analitica": "¿(3, 4) está sobre la circunferencia de radio 5 centrada en el origen?",
  graficos: "¿Una barra el doble de alta significa siempre el doble?",
  "graficos-enganosos": "Barras de 48 y 50 con el eje desde 47: ¿una es el triple de la otra?",
  homotecia: "Un lado de 6 cm da una sombra de 15 cm. ¿Cuánto vale k?",
  "homotecia-propiedades": "Duplicas los lados de un cuadrado: ¿el área se duplica?",
  inecuaciones: "x + 4 > 9: ¿x = 5 sirve?",
  "inecuaciones-racionales": "2 < 5. ¿Sigue siendo cierto al multiplicar ambos por −1?",
  integrales: "A 60 km/h constantes por 2 h, ¿qué área hay bajo la recta?",
  "interes-compuesto": "Al 10 % compuesto, ¿tu dinero se duplica en 10 años o antes?",
  "interes-simple": "$100.000 al 5 % simple: ¿cuánto ganas el tercer año?",
  "inversa-formula": "Si f(2) = 5, ¿qué punto está en el gráfico de f⁻¹?",
  "ipc-uf": "Si la canasta sube 5 % dos años, ¿sube 10 % o un poco más?",
  irracionales: "¿√2 está más cerca de 1,4 o de 1,5?",
  isometrias: "Refleja (2, 3) en el eje y. ¿Cambia la x o la y?",
  "jerarquia-enteros": "¿−9 + 3 · 4 deja el ascensor sobre o bajo el piso 0?",
  "jerarquia-mult": "¿2 + 3 · 5 da 25 o 17?",
  "jerarquia-parentesis": "¿(2 + 5) · 3 y 2 + 5 · 3 dan lo mismo?",
  "jerarquia-potencias": "¿−3² y (−3)² dan lo mismo?",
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
  limites: "(x² − 4)/(x − 2) en x = 2 da 0/0. ¿A qué altura llega el puente?",
  "logaritmo-base": "¿Qué es mayor: log₂ 16 o log₄ 16?",
  logaritmos: "¿Cuántos pisos de ×3 hay entre 1 y 81?",
  "logaritmos-propiedades": "Si 8 está en el piso 3 y 4 en el piso 2, ¿en qué piso está 32?",
  "modelos-exp-log": "Un sismo de 7 y otro de 5: ¿el de 7 es 2 veces más fuerte o 100?",
  muestreo: "Preguntar solo al equipo de fútbol, ¿sirve para saber el deporte favorito del colegio?",
  "multiplos-divisores": "¿De cuántas formas armas un rectángulo con 13 baldosas?",
  normal: "Promedio 600 y desviación 50: ¿un puntaje de 700 es raro?",
  notables: "¿(x + 3)² es igual a x² + 9?",
  "notacion-cientifica": "¿En qué piso vive la distancia Tierra–Sol, 150.000.000 km?",
  "nubes-comparar": "¿Dos enjambres con el mismo centro son iguales?",
  "numero-e": "100 % anual pagado cada segundo: ¿llegas a triplicar tu dinero?",
  "parabola-canonica": "En (x − 3)², ¿el vértice se mueve a la derecha o a la izquierda?",
  patrones: "¿Cuántos fósforos necesitas para 10 triángulos en fila?",
  permutaciones: "Entre 5 corredores, ¿hay más podios o más equipos de 3?",
  pitagoras: "Catetos 5 y 12: ¿la hipotenusa mide 17?",
  "pitagoras-3d": "Caja de 6 × 8 × 24: ¿la diagonal del piso mide 10?",
  "plano-cartesiano": "¿(3, 2) y (2, 3) son el mismo punto?",
  porcentajes: "¿Qué es más: 25 % de 80 o 80 % de 25?",
  potencias: "2³ · 2⁴: ¿piso 7 o piso 12?",
  "potencias-10": "¿En qué piso está 100.000?",
  "potencias-negativas": "Si 2³ = 8 y 2² = 4, ¿cuánto vale 2⁰?",
  "potencias-racionales": "¿(2/3)⁻¹ es un número negativo?",
  "probabilidad-condicional": "Sabiendo que el dado salió par, ¿P(6) sigue siendo 1/6?",
  "probabilidad-experimental": "Salió rojo 5 veces seguidas. ¿Ahora es más probable negro?",
  "probabilidad-sociedad": "«El riesgo se duplicó»: ¿de 1 a 2 personas o de 30 a 60?",
  "probabilidad-teorica": "Ruleta con una tajada roja gigante: ¿rojo es 1/2 porque hay 2 colores?",
  problemas: "3 bolsas iguales y 4 fichas pesan 19. ¿Cuánto pesa una bolsa?",
  "problemas-ahorro": "Te faltan $10.000 y ahorras $3.000 por semana. ¿3 o 4 semanas?",
  "problemas-compras": "Gastas $1.400 con un billete de $5.000. ¿El vuelto es más o menos de la mitad?",
  "problemas-cuadraticas": "Un largo da −4 o 7: ¿cuál descartas?",
  "problemas-cuentas": "Cuenta de $30.000 + 10 % entre 3: ¿más o menos de $10.000 cada uno?",
  "problemas-pintar": "Pared de 18 m² y cada tarro cubre 4 m². ¿4 o 5 tarros?",
  "problemas-recetas": "Receta para 4 con 3 huevos. ¿Cuántos huevos para 6?",
  "problemas-viajes": "A 70 km/h, ¿alcanzas 240 km en 3 horas?",
  promedio: "Torres de 2, 5 y 8: ¿qué altura queda al nivelarlas?",
  "proporcion-inversa": "4 técnicos tardan 6 h. ¿Cuánto tardan 8?",
  proporciones: "2 kg de pan cuestan $4.400. ¿Cuánto cuestan 5 kg?",
  "regla-de-tres-compuesta": "Si 3 pintores pintan 6 muros en 2 días, ¿cuántos muros pintarán 6 pintores en 4 días?",
  racionales: "0,4x − 2 = 6: ¿por cuánto multiplicas para borrar la coma?",
  "racionales-mult": "−1/2 · 2/3: ¿queda a la izquierda o a la derecha del 0?",
  "racionales-operatoria": "¿(1/3)² es 2/3 o 1/9? Dibuja el cuadrado.",
  "racionales-propiedades": "¿Hay algún número entre 0,5 y 0,51?",
  raices: "√38: ¿más cerca de 6 o de 7?",
  "raices-enesimas": "Si 8 está 3 pisos arriba de 1, ¿qué número hay en el primer piso?",
  "raices-simplificar": "√75: ¿qué cuadrado perfecto se esconde?",
  razones: "Mezcla 2 de azul por 3 de amarillo. ¿Sumar 1 a cada uno cambia el color?",
  "recta-ajuste": "Si y = 2x + 3 predice 17, ¿cuántas horas estudió?",
  "recta-pendiente": "¿Es más empinada una escalera que sube 2 cada 4 o una que sube 1 cada 1?",
  "rectas-ax-by": "2x + y = 8: ¿por dónde cruza el eje y?",
  "reglas-probabilidad": "Moneda y dado: ¿P(cara y 6) es mayor o menor que 1/6?",
  "sectores-circulares": "Una tajada de 60°: ¿qué fracción de la pizza es?",
  "segmentos-circulares": "En una tajada de 90°, ¿el segmento es más o menos de la mitad?",
  semejantes: "¿Cuántas barras x deja 4x + 5y + 3x − 2y?",
  semejanza: "En un plano 1:200, ¿6 cm son 12 m reales?",
  signs: "−3(x − 4): ¿el −4 queda negativo o positivo?",
  sistemas: "2 completos + 1 jugo = $5.000; 2 completos + 3 jugos = $7.000. ¿Cuánto cuesta el jugo?",
  "sistemas-inecuaciones": "Si x debe ser mayor que 2 y menor o igual que 7, ¿qué enteros sirven?",
  "sistemas-metodos": "y = 2x + 1 e y = 2x + 3: ¿dónde se cruzan?",
  "sueldo-impuestos": "Un producto cuesta $23.800 con IVA: ¿el IVA son $4.522?",
  tales: "Un poste de 2 m da 3 m de sombra. ¿Qué sombra da un árbol de 6 m?",
  "tallo-hojas": "¿En qué piso viven más datos: 4 | 2 5 9 o 5 | 1 6?",
  teselados: "¿Tres octágonos regulares caben juntos en un vértice?",
  "triangulos-clasificar": "¿Palitos de 3, 4 y 8 cm cierran un triángulo?",
  trigonometria: "Triángulos 6-8-10 y 9-12-15: ¿tienen el mismo seno?",
  "trigonometria-aplicada": "A 20 m de un árbol ves la copa a 45°. ¿Cuánto mide?",
  "valor-absoluto": "¿|−7| y |7| están a la misma distancia del 0?",
  "variable-aleatoria": "Una ruleta paga 1, 1, 2 o 4. ¿Esperas ganar más o menos de 2 por giro?",
  "variacion-porcentual": "Una chaqueta sube 20 % y luego baja 20 %. ¿Vuelve al precio original?",
  vectores: "(1, 4) + (3, −2): ¿terminas arriba o abajo del inicio?",
  "vectores-trig": "Con θ = 90°, ¿cuánto mide la sombra horizontal?",
  volumen: "¿Un cilindro de r = 3 y h = 4 tiene más o menos de 100 cubitos?",
  racionalizacion: "Si multiplicas 6/√3 por √3/√3, ¿cambia el valor o solo desaparece la raíz abajo?",
  "ecuaciones-exponenciales": "En 2ˣ = 32, ¿cómo encuentras x si la incógnita está arriba en el exponente?",
  "cuadrilateros-propiedades": "En un paralelogramo un ángulo mide 70°: ¿cuánto mide el ángulo vecino?",
  "triangulos-propiedades": "Si dos ángulos internos de un triángulo miden 40° y 65°, ¿cuánto mide el exterior lejano?",
  "diagonales-poligonos": "En un hexágono (6 lados), ¿cuántas diagonales salen de una esquina y cuántas en total?",
  "cubos-notables": "En (x + 2)³, ¿da x³ + 8 o faltan las piezas de adentro del cubo?",
  "angulo-semi-inscrito": "Si una cuerda y una tangente se tocan en el borde con arco de 120°, ¿cuánto mide el ángulo?",
  "decimales-periodicos": "¿0,333… es 3/10 o 3/9? ¿Qué pasa si multiplicas por 10 y restas?",
  "cilindro-area": "Si despegas la etiqueta de una lata cilíndrica y la estiras, ¿qué figura plana queda?",
  "rotaciones-plano": "Si giras el punto (3, 1) un cuarto de vuelta (90°) en contra del reloj, ¿dónde cae?",
  "promedio-tablas": "Si 3 estudiantes sacaron nota 4 y 7 sacaron nota 6, ¿el promedio es 5 o más alto?",
  "problemas-sistemas": "Tienes 10 monedas entre $100 y $500 que suman $2.600: ¿qué dos ecuaciones armas?",
  "dominio-recorrido": "En f(x) = 1 / (x − 7), ¿por qué el 7 tiene la puerta cerrada?",
  "problemas-edades": "Si hoy Ana tiene el triple que Luis, ¿en 6 años la diferencia entre ambos cambia?",
  "areas-sombreadas": "Si recortas un círculo adentro de un cuadrado, ¿sumas o restas sus áreas?",
  "ecuaciones-logaritmicas": "En log₂(x + 3) = 4, ¿cómo sacas la x que está adentro del logaritmo?",
  "ecuaciones-valor-absoluto": "En |x − 3| = 7, ¿por qué siempre aparecen dos soluciones distintas?",
  "ecuaciones-trigonometricas": "En 2 · sen x = 1, ¿qué haces primero para encontrar el ángulo x?",
  "sistemas-3x3": "Con tres ecuaciones y tres letras (x, y, z), ¿cómo bajas el problema a uno de dos?",
  "inecuaciones-exponenciales": "En (1/2)ˣ > 1/16, ¿por qué el signo se da vuelta al bajar los exponentes?",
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
