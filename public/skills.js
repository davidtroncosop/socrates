// Mapa de habilidades: qué necesita cada lección antes (solo lo directo; lo
// indirecto sale de recorrer el mapa). No bloquea lecciones: sirve para
// recomendar y para destrabar a quien se queda pegado (repaso relámpago).
// Las lecciones que bloquean de verdad siguen en PREREQUISITES (units.js).
export const SKILL_GRAPH = {
  // Bases (3° a 6° Básico)
  "base-valor-posicional": [],
  "base-numeros-mil": ["base-valor-posicional"],
  "base-numeros-grandes": ["base-numeros-mil"],
  "base-redondeo": ["base-valor-posicional"],
  "base-suma-resta": ["base-valor-posicional"],
  "base-ecuaciones-cajitas": ["base-suma-resta"],
  "base-patrones": ["base-suma-resta"],
  "base-multiplicar": ["base-suma-resta"],
  "base-cero-uno": ["base-multiplicar"],
  "base-mult-dos-cifras": ["base-multiplicar", "base-valor-posicional"],
  "base-dividir": ["base-multiplicar"],
  "base-division-resto": ["base-dividir"],
  "base-division-larga": ["base-dividir", "base-mult-dos-cifras"],
  "base-fracciones": ["base-dividir"],
  "base-fracciones-equivalentes": ["base-fracciones", "base-multiplicar"],
  "base-fracciones-recta": ["base-fracciones"],
  "base-decimales": ["base-valor-posicional", "base-fracciones"],
  "base-decimales-comparar": ["base-decimales"],
  "base-longitud": ["base-multiplicar", "base-decimales"],
  "base-masa": ["base-multiplicar", "base-fracciones"],
  "base-tiempo": ["base-multiplicar"],
  "base-calendario": ["base-suma-resta", "base-tiempo"],
  "base-perimetro": ["base-suma-resta"],
  "base-area": ["base-multiplicar", "base-perimetro"],
  "base-rectangulos-disenar": ["base-area", "base-perimetro"],
  "base-volumen-cubitos": ["base-area"],
  "base-angulos-tipos": ["base-suma-resta"],
  "base-paralelas": ["base-angulos-tipos"],
  "base-simetria": ["base-cuadriculas"],
  "base-cuadriculas": ["base-suma-resta"],
  "base-cuerpos": [],
  "base-redes-vistas": ["base-cuerpos"],
  "base-graficos-barras": ["base-suma-resta", "base-multiplicar"],
  "base-diagrama-puntos": ["base-graficos-barras"],
  "base-posibilidad": [],

  // Jerarquía de operaciones
  "jerarquia-mult": ["base-multiplicar", "base-suma-resta"],
  "jerarquia-parentesis": ["jerarquia-mult"],
  "jerarquia-enteros": ["jerarquia-parentesis", "enteros"],
  "jerarquia-potencias": ["jerarquia-parentesis", "potencias"],

  // Fracciones, razones y decimales
  "multiplos-divisores": ["base-multiplicar", "base-dividir"],
  "fracciones-mixtos": ["base-fracciones", "base-division-resto"],
  "fracciones-suma": ["base-fracciones-equivalentes", "multiplos-divisores"],
  "decimales-mult": ["base-decimales", "base-mult-dos-cifras"],
  razones: ["base-fracciones-equivalentes"],
  "fracciones-mult": ["fracciones-suma", "base-multiplicar"],

  // Álgebra y balanza
  patrones: ["base-patrones"],
  expresiones: ["patrones", "jerarquia-mult"],
  equations: ["base-ecuaciones-cajitas", "expresiones"],
  enteros: ["base-suma-resta"],
  semejantes: ["expresiones", "enteros"],
  proporciones: ["razones", "base-dividir"],
  "proporcion-inversa": ["proporciones"],
  "regla-de-tres-compuesta": ["proporciones", "proporcion-inversa"],
  porcentajes: ["fracciones-mult", "proporciones"],
  "variacion-porcentual": ["porcentajes"],
  inecuaciones: ["equations"],

  // Distribución, signos y racionales
  "enteros-mult": ["enteros", "base-multiplicar"],
  signs: ["equations", "enteros"],
  "algebra-producto": ["semejantes", "enteros-mult"],
  both: ["signs", "semejantes"],
  "racionales-mult": ["fracciones-mult", "enteros-mult"],
  "fracciones-complejas": ["fracciones-suma", "fracciones-mult", "racionales-mult"],
  racionales: ["equations", "decimales-mult"],
  combinadas: ["both", "algebra-producto"],
  "ecuaciones-fracciones": ["combinadas", "fracciones-suma"],
  "inecuaciones-racionales": ["inecuaciones", "racionales-mult"],

  // Geometría y medición
  angulos: ["base-angulos-tipos"],
  "angulos-paralelas": ["angulos", "base-paralelas"],
  "triangulos-clasificar": ["angulos"],
  "triangulos-propiedades": ["triangulos-clasificar", "angulos"],
  teselados: ["angulos-poligonos"],
  "angulos-poligonos": ["angulos", "base-multiplicar"],
  "diagonales-poligonos": ["angulos-poligonos"],
  "cuadrilateros-propiedades": ["angulos-poligonos", "angulos-paralelas"],
  construcciones: ["triangulos-clasificar"],
  "plano-cartesiano": ["base-cuadriculas", "enteros"],
  isometrias: ["plano-cartesiano", "base-simetria"],
  "rotaciones-plano": ["isometrias", "plano-cartesiano"],
  "area-superficie": ["base-area", "base-redes-vistas"],
  "area-triangulos": ["base-area"],
  "area-trapecio": ["area-triangulos"],
  circulos: ["decimales-mult", "base-perimetro"],
  "areas-sombreadas": ["area-triangulos", "circulos"],
  volumen: ["base-volumen-cubitos", "circulos"],
  "cilindro-area": ["circulos", "volumen"],
  pitagoras: ["raices", "area-triangulos"],
  "pitagoras-3d": ["pitagoras"],

  // Datos y probabilidad
  graficos: ["base-graficos-barras", "porcentajes"],
  "tallo-hojas": ["base-diagrama-puntos"],
  "graficos-enganosos": ["graficos"],
  frecuencias: ["fracciones-suma", "porcentajes"],
  promedio: ["base-dividir", "base-suma-resta"],
  "promedio-tablas": ["promedio", "frecuencias"],
  cuartiles: ["promedio"],
  "diagrama-cajon": ["cuartiles"],
  muestreo: ["porcentajes", "frecuencias"],
  "probabilidad-experimental": ["frecuencias", "base-posibilidad"],
  "probabilidad-teorica": ["probabilidad-experimental", "base-fracciones"],
  combinatoria: ["base-multiplicar"],

  // Potencias, funciones y modelamiento
  "potencias-10": ["base-multiplicar", "base-valor-posicional"],
  potencias: ["potencias-10", "enteros-mult"],
  raices: ["potencias"],
  "potencias-negativas": ["potencias", "fracciones-mult"],
  "potencias-racionales": ["potencias-negativas", "fracciones-mult"],
  "notacion-cientifica": ["potencias-negativas", "potencias-10"],
  "crecimiento-exponencial": ["potencias", "porcentajes"],
  "racionales-propiedades": ["racionales-mult"],
  "decimales-periodicos": ["racionales-propiedades", "base-fracciones-equivalentes"],
  "racionales-operatoria": ["racionales-propiedades", "jerarquia-enteros"],
  funcion: ["plano-cartesiano", "expresiones"],
  "recta-pendiente": ["funcion", "racionales-mult"],
  notables: ["algebra-producto", "potencias"],
  factorizacion: ["notables"],
  "cubos-notables": ["notables", "factorizacion"],
  "completar-cuadrado": ["factorizacion"],
  "despejar-formulas": ["both"],
  problemas: ["both", "expresiones"],
  sistemas: ["both"],
  "sistemas-metodos": ["sistemas", "combinadas"],
  "problemas-sistemas": ["sistemas-metodos", "problemas"],
  "problemas-edades": ["problemas", "both"],
  "sistemas-3x3": ["sistemas-metodos"],
  "funcion-dos-variables": ["funcion"],
  "rectas-ax-by": ["recta-pendiente", "despejar-formulas"],

  // Semejanza, círculo y azar (1° Medio)
  "sectores-circulares": ["circulos", "fracciones-mult"],
  "segmentos-circulares": ["sectores-circulares", "area-triangulos"],
  cono: ["volumen"],
  "cono-area": ["cono", "pitagoras", "sectores-circulares"],
  homotecia: ["proporciones", "plano-cartesiano"],
  "homotecia-propiedades": ["homotecia", "potencias"],
  vectores: ["plano-cartesiano", "pitagoras"],
  tales: ["homotecia", "proporciones"],
  semejanza: ["tales"],
  euclides: ["semejanza", "raices"],
  "doble-entrada": ["frecuencias"],
  "recta-ajuste": ["recta-pendiente", "doble-entrada"],
  "nubes-comparar": ["recta-ajuste", "promedio"],
  "reglas-probabilidad": ["probabilidad-teorica", "fracciones-mult"],
  "arboles-probabilidad": ["reglas-probabilidad"],
  galton: ["reglas-probabilidad", "combinatoria"],

  // 2° Medio
  irracionales: ["raices"],
  "raices-simplificar": ["irracionales", "multiplos-divisores"],
  racionalizacion: ["raices-simplificar", "notables"],
  "raices-enesimas": ["raices-simplificar", "potencias-racionales"],
  "ecuaciones-exponenciales": ["potencias", "potencias-negativas", "equations"],
  logaritmos: ["potencias"],
  "logaritmo-base": ["logaritmos"],
  "funcion-cuadratica": ["funcion", "notables"],
  "ecuacion-cuadratica": ["factorizacion", "raices"],
  "funcion-inversa": ["funcion", "despejar-formulas"],
  "cambio-porcentual": ["crecimiento-exponencial", "variacion-porcentual"],
  esfera: ["circulos", "potencias"],
  trigonometria: ["pitagoras", "razones"],
  "elegir-razon-trig": ["trigonometria"],
  "trigonometria-aplicada": ["elegir-razon-trig", "despejar-formulas"],
  "ecuacion-formula": ["ecuacion-cuadratica", "raices-simplificar"],
  "ecuacion-completar": ["completar-cuadrado", "ecuacion-cuadratica"],
  "problemas-cuadraticas": ["ecuacion-cuadratica", "problemas"],
  "parabola-canonica": ["funcion-cuadratica", "completar-cuadrado"],
  "inversa-formula": ["funcion-inversa", "despejar-formulas"],
  "dominio-recorrido": ["inversa-formula", "raices"],
  "vectores-trig": ["vectores", "trigonometria"],
  "angulos-razones": ["trigonometria"],
  "cambio-recursivo": ["cambio-porcentual"],
  "logaritmos-propiedades": ["logaritmo-base", "raices-simplificar"],
  "ecuaciones-logaritmicas": ["logaritmos-propiedades", "equations"],
  "variable-aleatoria": ["probabilidad-teorica"],
  permutaciones: ["combinatoria"],
  "probabilidad-sociedad": ["probabilidad-teorica", "porcentajes"],

  // 3° Medio
  complejos: ["raices", "semejantes"],
  "complejos-mult": ["complejos", "algebra-producto"],
  "complejos-division": ["complejos-mult"],
  dispersion: ["promedio", "raices"],
  "probabilidad-condicional": ["reglas-probabilidad", "doble-entrada"],
  "modelos-exp-log": ["logaritmos", "crecimiento-exponencial"],
  "inecuaciones-exponenciales": ["ecuaciones-exponenciales", "inecuaciones"],
  "numero-e": ["modelos-exp-log"],
  "circunferencia-propiedades": ["angulos", "circulos", "pitagoras"],
  "circunferencia-angulos": ["circunferencia-propiedades"],
  "angulo-semi-inscrito": ["circunferencia-propiedades", "circunferencia-angulos"],
  "circunferencia-secantes": ["circunferencia-angulos", "raices"],

  // 4° Medio
  "interes-simple": ["porcentajes"],
  "interes-compuesto": ["interes-simple", "cambio-porcentual"],
  credito: ["interes-compuesto"],
  "sueldo-impuestos": ["porcentajes"],
  "ipc-uf": ["variacion-porcentual"],
  binomial: ["permutaciones", "reglas-probabilidad"],
  normal: ["dispersion"],
  "funcion-potencia": ["potencias-negativas", "funcion"],
  "funciones-trigonometricas": ["trigonometria"],
  "ecuaciones-trigonometricas": ["funciones-trigonometricas", "angulos-razones"],
  "geometria-analitica": ["recta-pendiente", "pitagoras"],
  "sistemas-inecuaciones": ["inecuaciones-racionales", "sistemas"],

  // Electivo
  "valor-absoluto": ["enteros", "funcion"],
  "ecuaciones-valor-absoluto": ["valor-absoluto", "equations"],
  composicion: ["funcion"],
  limites: ["factorizacion", "composicion"],
  derivadas: ["limites", "recta-pendiente"],
  integrales: ["derivadas", "area-trapecio"],

  // Problemas de la vida diaria
  "problemas-compras": ["base-suma-resta", "base-multiplicar"],
  "problemas-ahorro": ["base-division-resto"],
  "problemas-pintar": ["base-area", "base-division-resto"],
  "problemas-recetas": ["proporciones"],
  "problemas-cuentas": ["porcentajes"],
  "problemas-viajes": ["base-tiempo", "proporciones"],
};

// Habilidades previas de una lección, de la más cercana a la más lejana.
export function prerequisitesOf(lessonId, depth = 3) {
  const out = [];
  let level = [lessonId];
  for (let d = 0; d < depth && level.length; d++) {
    const nextLevel = [];
    for (const id of level)
      for (const p of SKILL_GRAPH[id] ?? [])
        if (p !== lessonId && !out.includes(p)) {
          out.push(p);
          nextLevel.push(p);
        }
    level = nextLevel;
  }
  return out;
}

// Pistas del mensaje de error que apuntan a una habilidad previa. Se usan solo
// si esa habilidad está en el camino de la lección.
const ERROR_SKILLS = [
  [/signo|negativ/i, ["enteros", "enteros-mult", "signs"]],
  [/fracci|denominador|numerador|mínimo común/i, ["fracciones-suma", "base-fracciones-equivalentes", "fracciones-mult"]],
  [/potencia|exponente|al cuadrado|r²|r³/i, ["potencias", "potencias-negativas"]],
  [/raíz|raiz/i, ["raices"]],
  [/paréntesis|distribu/i, ["algebra-producto", "combinadas"]],
  [/primero la multiplicación|orden de las operaciones|antes de multiplicar|sumaste antes/i, ["jerarquia-mult", "jerarquia-parentesis"]],
  [/decimal|la coma/i, ["base-decimales", "decimales-mult"]],
  [/ambos lados|despej|operación contraria|deshacer|último paso|divide ambos/i, ["equations", "both"]],
  [/porcentaje|%/i, ["porcentajes"]],
  [/pitágoras|hipotenusa/i, ["pitagoras"]],
];

// Qué habilidad previa repasar cuando el estudiante se traba en `lessonId`.
// Primero la que apunta el error (si está en su camino); si no, la habilidad
// directa que menos domina. Devuelve null si ya domina todo lo previo.
export function remedyFor(lessonId, message, { completed = [], mastered = [] } = {}, available = () => true) {
  const path = prerequisitesOf(lessonId).filter(available);
  if (!path.length) return null;
  const notMastered = (id) => !mastered.includes(id);
  if (message)
    for (const [pattern, skills] of ERROR_SKILLS)
      if (pattern.test(message)) {
        // La más cercana a la lección entre las que apunta el error.
        const hit = path.find((id) => skills.includes(id) && notMastered(id));
        if (hit) return hit;
      }
  const direct = (SKILL_GRAPH[lessonId] ?? []).filter(available);
  return direct.find((id) => !completed.includes(id)) ?? direct.find(notMastered) ?? null;
}
