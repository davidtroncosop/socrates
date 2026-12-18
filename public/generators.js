// Variantes generadas para practicar de nuevo y repasar sin repetir ejercicios.
// Cada generador recibe rng (0 ≤ n < 1) y un nivel 0–3 (las cuatro fases de la
// lección) y devuelve [expresión, respuesta, instrucción, pista, explicación].
// Las respuestas son siempre exactas; los datos se eligen para que lo sean.
import { METHODS } from "./methods.js";

const int = (rng, min, max) => min + Math.floor(rng() * (max - min + 1));
const pick = (rng, list) => list[Math.floor(rng() * list.length)];
const nonZero = (rng, min, max) => {
  const n = int(rng, min, max);
  return n === 0 ? max : n;
};
const num = (n) => (n < 0 ? "−" + Math.abs(n) : String(n));
const paren = (n) => (n < 0 ? `(${num(n)})` : String(n));
// «+ 3», «− 3»: término que continúa una expresión.
const plus = (n) => (n < 0 ? `− ${Math.abs(n)}` : `+ ${n}`);
// «3x», «−x», «x»: coeficiente delante de x.
const coef = (a) => (a === 1 ? "x" : a === -1 ? "−x" : num(a) + "x");
const linear = (a, b) => (b === 0 ? coef(a) : `${coef(a)} ${plus(b)}`);
const balance = "⚖️ Mantén el equilibrio: aplica la misma operación a ambos lados.";

function equations(rng, level) {
  const x = int(rng, 2, 12);
  if (level === 0) {
    const b = int(rng, 2, 15);
    return [
      `x + ${b} = ${x + b}`,
      x,
      "Encuentra x aplicando la operación inversa.",
      `${balance} Resta ${b} en ambos lados.`,
      `x = ${x + b} − ${b} = ${x}. Comprobación: ${x} + ${b} = ${x + b}.`,
    ];
  }
  if (level === 1) {
    const a = int(rng, 2, 9);
    return [
      `${a}x = ${a * x}`,
      x,
      `x está multiplicada por ${a}. Encuentra su valor.`,
      `${balance} Divide ambos lados entre ${a}.`,
      `x = ${a * x} ÷ ${a} = ${x}. Comprobación: ${a} × ${x} = ${a * x}.`,
    ];
  }
  const a = int(rng, 2, 9);
  const b = level === 2 ? int(rng, 1, 15) : -int(rng, 1, 15);
  const c = a * x + b;
  return [
    `${linear(a, b)} = ${num(c)}`,
    x,
    "Resuelve en dos pasos en tu cuaderno.",
    `${balance} Primero ${b > 0 ? "resta" : "suma"} ${Math.abs(b)} en ambos lados (${a}x = ${a * x}); luego divide entre ${a}.`,
    `${a}x = ${a * x}; x = ${x}. Comprobación: ${a}(${x}) ${plus(b)} = ${num(c)}.`,
  ];
}

function enteros(rng, level) {
  const size = [10, 15, 25, 40][level];
  const terms = Array.from({ length: level < 2 ? 2 : 3 }, () =>
    nonZero(rng, -size, size),
  );
  if (!terms.some((t) => t < 0)) terms[0] = -terms[0];
  const answer = terms.reduce((a, b) => a + b, 0);
  const expr = terms.map((t, i) => (i === 0 ? num(t) : "+ " + paren(t))).join(" ");
  return [
    expr,
    answer,
    "Calcula el resultado combinando los números enteros.",
    "Sumar un negativo equivale a restar su valor absoluto. Opera de izquierda a derecha.",
    `${expr} = ${num(answer)}.`,
    [
      [
        terms.reduce((a, b) => a + Math.abs(b), 0),
        "Sumaste los números sin sus signos. Un número negativo resta: ubícalo en la recta numérica.",
      ],
    ],
  ];
}

function semejantes(rng, level) {
  const count = level + 2;
  const terms = [int(rng, 5, 15)];
  for (let i = 1; i < count; i++) terms.push(nonZero(rng, -9, 9));
  const answer = terms.reduce((a, b) => a + b, 0);
  if (answer === 0) return semejantes(rng, level);
  const expr = terms
    .map((t, i) => (i === 0 ? coef(t) : `${t < 0 ? "−" : "+"} ${coef(Math.abs(t))}`))
    .join(" ");
  return [
    expr,
    answer,
    "Reduce los términos semejantes y escribe el coeficiente final de x.",
    "Todos los términos tienen x: suma y resta solo sus coeficientes.",
    `${terms.map(paren).join(" + ")} = ${num(answer)}; queda ${coef(answer)}.`,
    [
      [
        terms.reduce((a, b) => a + Math.abs(b), 0),
        "Sumaste todos los coeficientes. Los términos con signo − se restan.",
      ],
    ],
  ];
}

function proporciones(rng, level) {
  if (level < 2) {
    const k = int(rng, 2, 9),
      x = int(rng, 3, 15);
    return [
      `${k}x = ${k * x}`,
      x,
      `En una proporción directa la constante es ${k}. Encuentra x.`,
      `Divide ${k * x} entre ${k}.`,
      `x = ${k * x} ÷ ${k} = ${x}.`,
    ];
  }
  const price = pick(rng, [300, 450, 500, 600, 750, 800, 1200]);
  const a = int(rng, 2, 5),
    b = int(rng, a + 1, 9);
  return [
    `${a} cuadernos cuestan $${a * price}.`,
    b * price,
    `¿Cuánto cuestan ${b} cuadernos? Escribe solo el número.`,
    `Encuentra primero el precio de un cuaderno: $${a * price} ÷ ${a}.`,
    `Un cuaderno cuesta $${price}; ${b} cuestan ${b} × ${price} = $${b * price}.`,
    [
      [price, `Ese es el precio de un cuaderno. Ahora multiplícalo por ${b}.`],
      [a * price + (b - a), "En una proporción directa no se suma la diferencia: se mantiene el precio por unidad."],
    ],
  ];
}

function signs(rng, level) {
  if (level === 0) {
    const a = -int(rng, 2, 9),
      b = -int(rng, 2, 9);
    return [
      `${num(a)} × ${paren(b)}`,
      a * b,
      "Calcula el producto.",
      "Dos factores negativos dan un producto positivo.",
      `${num(a)} × ${paren(b)} = ${a * b}.`,
      [[a + b, "Sumaste los números. Aquí se multiplican: (−) × (−) = (+)."]],
    ];
  }
  if (level === 1) {
    const a = -int(rng, 2, 6),
      b = int(rng, 1, 5),
      c = int(rng, b + 1, 12);
    return [
      `${num(a)} × (${b} − ${c})`,
      a * (b - c),
      "Resuelve primero el paréntesis.",
      `${b} − ${c} = ${num(b - c)}. Luego multiplica por ${num(a)}.`,
      `${num(a)} × ${paren(b - c)} = ${num(a * (b - c))}.`,
      [[a * (b + c), `Dentro del paréntesis es una resta: ${b} − ${c} = ${num(b - c)}.`]],
    ];
  }
  const a = level === 2 ? int(rng, 2, 6) : -int(rng, 2, 6);
  const b = int(rng, 1, 9),
    x = nonZero(rng, -6, 12);
  const c = a * (x - b);
  return [
    `${num(a)}(x − ${b}) = ${num(c)}`,
    x,
    "Distribuye o divide primero: elige tu estrategia y encuentra x.",
    `Divide ambos lados entre ${num(a)}: x − ${b} = ${num(x - b)}.`,
    `x − ${b} = ${num(x - b)}; entonces x = ${num(x)}.`,
  ];
}

function both(rng, level) {
  const x = nonZero(rng, level < 2 ? 1 : -6, 12);
  const c = int(rng, 1, 5),
    a = c + int(rng, 1, 4);
  const b = int(rng, -12, 12),
    d = (a - c) * x + b;
  return [
    `${linear(a, b)} = ${linear(c, d)}`,
    x,
    "Agrupa las x en un lado y los números en el otro.",
    `${balance} Resta ${coef(c)} en ambos lados: ${linear(a - c, b)} = ${num(d)}.`,
    `${coef(a - c)} = ${num(d - b)}; x = ${num(x)}.`,
  ];
}

function combinadas(rng, level) {
  const a = int(rng, 2, 5),
    b = nonZero(rng, -6, 6),
    c = level < 2 ? 0 : int(rng, 1, a - 1),
    x = nonZero(rng, -5, 10);
  const d = a * (x + b) - c * x;
  const left = `${a}(x ${plus(b)})`;
  const right = c ? linear(c, d) : num(d);
  return [
    `${left} = ${right}`,
    x,
    "Distribuye el paréntesis, reduce y despeja x.",
    `Distribuye: ${linear(a, a * b)} = ${right}.`,
    a - c === 1 ? `x = ${num(x)}.` : `${coef(a - c)} = ${num(d - a * b)}; x = ${num(x)}.`,
  ];
}

function racionales(rng, level) {
  const x = int(rng, 2, 12) * 2;
  if (level < 2) {
    const b = int(rng, 1, 9);
    return [
      `0.5x + ${b} = ${x / 2 + b}`,
      x,
      "Resuelve la ecuación con decimales.",
      `Resta ${b} y divide entre 0.5 (equivale a multiplicar por 2).`,
      `0.5x = ${x / 2}; x = ${x}.`,
    ];
  }
  const d = pick(rng, [2, 3, 4]),
    q = int(rng, 2, 9),
    b = int(rng, 1, 9);
  return [
    `x/${d} + ${b} = ${q + b}`,
    q * d,
    "Resuelve la ecuación con una fracción.",
    `${balance} Resta ${b} en ambos lados y luego multiplica por ${d}.`,
    `x/${d} = ${q}; x = ${q} × ${d} = ${q * d}.`,
  ];
}

function potencias(rng, level) {
  const base = pick(rng, level < 2 ? [2, 3] : [2, 3, 5]);
  const max = base === 2 ? 8 : base === 3 ? 5 : 3;
  if (level % 2 === 0) {
    const m = int(rng, 1, max - 1),
      n = int(rng, 1, max - m);
    return [
      `${base}^${m} · ${base}^${n}`,
      base ** (m + n),
      "Aplica la suma de exponentes y calcula el valor.",
      `Misma base: suma los exponentes, ${m} + ${n} = ${m + n}.`,
      `${base}^${m + n} = ${base ** (m + n)}.`,
      [
        [base ** (m * n), "Multiplicaste los exponentes. Al multiplicar potencias de igual base, los exponentes se suman."],
        [base * (m + n), `Una potencia no es base × exponente: ${base}^${m + n} es ${base} multiplicado por sí mismo ${m + n} veces.`],
      ],
    ];
  }
  const n = int(rng, 1, max - 1),
    m = int(rng, n + 1, max + n);
  return [
    `${base}^${m} ÷ ${base}^${n}`,
    base ** (m - n),
    "Aplica la resta de exponentes y calcula el valor.",
    `Misma base: resta los exponentes, ${m} − ${n} = ${m - n}.`,
    `${base}^${m - n} = ${base ** (m - n)}.`,
    [
      [base * (m - n), `Una potencia no es base × exponente: ${base}^${m - n} es ${base} multiplicado por sí mismo ${m - n} veces.`],
      [base ** (m + n), "Sumaste los exponentes. Al dividir potencias de igual base, se restan."],
    ],
  ];
}

function funcion(rng, level) {
  const m = nonZero(rng, -5, 6),
    n = nonZero(rng, -9, 9);
  const k = int(rng, -4, 8);
  const y = m * k + n;
  if (level < 3)
    return [
      `f(${num(k)}) con f(x) = ${linear(m, n)}`,
      y,
      `Calcula la imagen de ${num(k)}.`,
      `Reemplaza x por ${num(k)}: ${num(m)} · ${paren(k)} ${plus(n)}.`,
      `f(${num(k)}) = ${num(m * k)} ${plus(n)} = ${num(y)}.`,
      [
        [m * k, `Calculaste ${num(m)} · ${paren(k)}, pero falta ${n < 0 ? "restar" : "sumar"} ${Math.abs(n)}.`],
        [m + k + n, "Sumaste los números. En f(x) = mx + n, m multiplica a x."],
      ],
    ];
  return [
    `f(x) = ${linear(m, n)} y f(x) = ${num(y)}`,
    k,
    "¿Para qué valor de x la función toma ese valor?",
    `${balance} Plantea ${linear(m, n)} = ${num(y)} y despeja x.`,
    `${coef(m)} = ${num(y - n)}; x = ${num(k)}.`,
  ];
}

function notables(rng, level) {
  const a = int(rng, 2, 12);
  if (level === 0)
    return [
      `En (x + ${a})^2, ¿cuál es el coeficiente de x?`,
      2 * a,
      "Calcula el coeficiente del término del medio.",
      `El término del medio es 2 · x · ${a}.`,
      `(x + ${a})² = x² + ${2 * a}x + ${a * a}; el coeficiente es ${2 * a}.`,
      [
        [a, `Falta el doble: el término del medio es 2 · x · ${a}.`],
        [a * a, "Ese es el término libre (a²). El coeficiente de x es 2a."],
      ],
    ];
  if (level === 1)
    return [
      `En (x − ${a})^2, ¿cuál es el término libre?`,
      a * a,
      "Calcula el término que no tiene x.",
      `El último término es el cuadrado de ${a}, siempre positivo.`,
      `(x − ${a})² = x² − ${2 * a}x + ${a * a}; el término libre es ${a * a}.`,
      [
        [-(a * a), "El cuadrado de un número negativo es positivo: (−a)² = a²."],
        [2 * a, "Ese es el coeficiente del término del medio. El término libre es a²."],
      ],
    ];
  if (level === 2)
    return [
      `En (x + ${a})(x − ${a}), ¿cuál es el término libre?`,
      -a * a,
      "Suma por su diferencia: calcula el término sin x.",
      "(x + a)(x − a) = x² − a².",
      `(x + ${a})(x − ${a}) = x² − ${a * a}; el término libre es −${a * a}.`,
      [[a * a, "En la suma por su diferencia el término libre es −a²: (+a)(−a) es negativo."]],
    ];
  const x = int(rng, 2, 9);
  return [
    `Si x = ${x}, calcula (x + ${a})^2 − (x − ${a})^2`,
    4 * a * x,
    "Usa productos notables antes de reemplazar.",
    "Desarrolla ambos cuadrados: los términos x² y a² se cancelan.",
    `La diferencia es 4 · ${a} · x = ${4 * a} · ${x} = ${4 * a * x}.`,
  ];
}

function porcentajes(rng, level) {
  const p = pick(rng, [[10, 20, 50], [5, 25, 30], [15, 40, 75], [12, 35, 60]][level]);
  const base = pick(rng, [20, 40, 60, 80, 120, 200, 400]);
  const value = (p * base) / 100;
  if (!Number.isInteger(value)) return porcentajes(rng, level);
  return [
    `${p} % de ${base}`,
    value,
    "Calcula la cantidad. Escribe solo el número.",
    `Multiplica ${base} por ${p} y divide entre 100.`,
    `${base} × ${p} ÷ 100 = ${value}.`,
    [
      [p * base, "Olvidaste dividir entre 100: p % significa p de cada 100."],
      [base - value, "Eso es lo que queda después de descontar. Se pide el porcentaje, no el resto."],
    ],
  ];
}

function pitagoras(rng, level) {
  const [a, b, c] = pick(rng, [
    [3, 4, 5],
    [5, 12, 13],
    [8, 15, 17],
    [6, 8, 10],
  ]);
  const k = level < 2 ? 1 : int(rng, 2, 3);
  if (level % 2 === 0)
    return [
      `Catetos ${a * k} y ${b * k}`,
      c * k,
      "Calcula la hipotenusa del triángulo rectángulo.",
      "Usa a² + b² = c² y saca raíz cuadrada.",
      `${(a * k) ** 2} + ${(b * k) ** 2} = ${(c * k) ** 2}; c = ${c * k}.`,
      [
        [(a + b) * k, "No se suman los lados: se suman sus cuadrados y después se saca la raíz."],
        [(c * k) ** 2, "Ese es c². Falta sacar la raíz cuadrada."],
      ],
    ];
  return [
    `Hipotenusa ${c * k} y un cateto ${a * k}`,
    b * k,
    "Calcula el otro cateto.",
    "Despeja: b² = c² − a².",
    `${(c * k) ** 2} − ${(a * k) ** 2} = ${(b * k) ** 2}; b = ${b * k}.`,
    [
      [(b * k) ** 2, "Ese es b². Falta sacar la raíz cuadrada."],
      [(c - a) * k, "No se restan los lados: se restan sus cuadrados y después se saca la raíz."],
    ],
  ];
}

// Jerarquía de operaciones (cajas: paréntesis, potencias, × ÷, + −). El error típico es operar de
// izquierda a derecha sin respetar la prioridad: se anticipa en cada nivel.
const SUP = { 2: "²", 3: "³" };
const order = "Calcula respetando la jerarquía de operaciones.";
const ifInt = (value, message) => (Number.isInteger(value) ? [[value, message]] : []);

function jerarquiaMult(rng, level) {
  if (level === 0) {
    const [a, b, c] = [int(rng, 2, 20), int(rng, 2, 9), int(rng, 2, 9)];
    return [
      `${a} + ${b} · ${c}`, a + b * c, order,
      `📦 Primero el paquete: ${b} · ${c}. Después suma lo suelto.`,
      `${b} · ${c} = ${b * c}; ${a} + ${b * c} = ${a + b * c}.`,
      [[(a + b) * c, `Sumaste primero (${a} + ${b}). La multiplicación va antes: ${b} · ${c} = ${b * c}.`]],
    ];
  }
  if (level === 1) {
    const c = int(rng, 2, 9);
    const q = int(rng, 2, 9);
    const a = q + int(rng, 1, 20);
    return [
      `${a} − ${c * q} ÷ ${c}`, a - q, order,
      `La división va antes que la resta: calcula ${c * q} ÷ ${c}.`,
      `${c * q} ÷ ${c} = ${q}; ${a} − ${q} = ${a - q}.`,
      ifInt((a - c * q) / c, `Restaste antes de dividir. Primero ${c * q} ÷ ${c} = ${q}.`),
    ];
  }
  if (level === 2) {
    const [a, b, c, d] = [int(rng, 2, 9), int(rng, 2, 9), int(rng, 2, 9), int(rng, 2, 9)];
    return [
      `${a} · ${b} + ${c} · ${d}`, a * b + c * d,
      "Hay dos multiplicaciones: resuélvelas antes de sumar.",
      `Calcula cada paquete por separado: ${a} · ${b} y ${c} · ${d}.`,
      `${a * b} + ${c * d} = ${a * b + c * d}.`,
      [[(a * b + c) * d, `Operaste de izquierda a derecha. Primero las dos multiplicaciones: ${a * b} y ${c * d}.`]],
    ];
  }
  const [b, c, d] = [int(rng, 2, 6), int(rng, 2, 6), int(rng, 1, 9)];
  const a = b * c + int(rng, 2, 15);
  return [
    `${a} − ${b} · ${c} + ${d}`, a - b * c + d, order,
    "Primero la multiplicación; después resta y suma, de izquierda a derecha.",
    `${b} · ${c} = ${b * c}; ${a} − ${b * c} = ${a - b * c}; ${a - b * c} + ${d} = ${a - b * c + d}.`,
    [
      [(a - b) * c + d, `Operaste de izquierda a derecha: primero va ${b} · ${c} = ${b * c}.`],
      [a - (b * c + d), `La resta y la suma van de izquierda a derecha: ${a} − ${b * c} = ${a - b * c} y después + ${d}.`],
    ],
  ];
}

function jerarquiaParentesis(rng, level) {
  if (level === 0) {
    const [a, b, c] = [int(rng, 2, 9), int(rng, 2, 9), int(rng, 2, 9)];
    return [
      `(${a} + ${b}) · ${c}`, (a + b) * c, order,
      `📦 Primero lo que está dentro del paréntesis: ${a} + ${b}.`,
      `${a} + ${b} = ${a + b}; ${a + b} · ${c} = ${(a + b) * c}.`,
      [[a + b * c, `Ignoraste el paréntesis. Lo de adentro va primero: ${a} + ${b} = ${a + b}.`]],
    ];
  }
  if (level === 1) {
    const b = int(rng, 1, 5);
    const c = int(rng, 1, 5);
    const q = int(rng, 2, 9);
    const a = (b + c) * q;
    return [
      `${a} ÷ (${b} + ${c})`, q, order,
      "Resuelve el paréntesis antes de dividir.",
      `${b} + ${c} = ${b + c}; ${a} ÷ ${b + c} = ${q}.`,
      ifInt(a / b + c, `Dividiste antes de resolver el paréntesis. Primero ${b} + ${c} = ${b + c}.`),
    ];
  }
  if (level === 2) {
    const [a, c, d] = [int(rng, 2, 9), int(rng, 1, 6), int(rng, 1, 9)];
    const b = c + int(rng, 2, 8);
    return [
      `${a} · (${b} − ${c}) + ${d}`, a * (b - c) + d, order,
      "Paréntesis, después la multiplicación y al final la suma.",
      `${b} − ${c} = ${b - c}; ${a} · ${b - c} = ${a * (b - c)}; ${a * (b - c)} + ${d} = ${a * (b - c) + d}.`,
      [
        [a * b - c + d, `Ignoraste el paréntesis: primero ${b} − ${c} = ${b - c}.`],
        [a * (b - c + d), `El + ${d} está fuera del paréntesis: se suma al final.`],
      ],
    ];
  }
  const [a, b, d] = [int(rng, 2, 5), int(rng, 1, 9), int(rng, 1, 6)];
  const c = d + int(rng, 1, 8);
  return [
    `${a} · [${b} + (${c} − ${d})]`, a * (b + c - d),
    "Hay un paréntesis dentro de un corchete. Calcula desde adentro hacia afuera.",
    `Abre las cajas desde la más chica: primero ${c} − ${d}, después el corchete.`,
    `${c} − ${d} = ${c - d}; ${b} + ${c - d} = ${b + c - d}; ${a} · ${b + c - d} = ${a * (b + c - d)}.`,
    [[a * b + c - d, `El ${a} multiplica a todo el corchete, no solo al ${b}.`]],
  ];
}

function jerarquiaEnteros(rng, level) {
  if (level === 0) {
    const [a, b, c] = [int(rng, 5, 20), int(rng, 2, 6), int(rng, 2, 6)];
    return [
      `−${a} + ${b} · ${c}`, -a + b * c, order,
      `📦 Primero el paquete ${b} · ${c}; después sube desde el −${a}.`,
      `${b} · ${c} = ${b * c}; −${a} + ${b * c} = ${num(-a + b * c)}.`,
      [[(-a + b) * c, `Sumaste −${a} + ${b} antes de multiplicar. Primero ${b} · ${c} = ${b * c}.`]],
    ];
  }
  if (level === 1) {
    const [b, c] = [int(rng, 2, 6), int(rng, 3, 7)];
    const a = int(rng, 1, b * c - 1);
    return [
      `${a} − ${b} · ${c}`, a - b * c, order,
      `Multiplica primero: ${b} · ${c} = ${b * c}. ¿Qué pasa si al ${a} le quitas ${b * c}?`,
      `${b} · ${c} = ${b * c}; ${a} − ${b * c} = ${num(a - b * c)}.`,
      [
        [(a - b) * c, `Restaste primero. La multiplicación va antes: ${b} · ${c} = ${b * c}.`],
        [b * c - a, `${a} − ${b * c} queda bajo cero: es ${num(a - b * c)}.`],
      ],
    ];
  }
  if (level === 2) {
    const [a, b] = [int(rng, 2, 12), int(rng, 1, 8)];
    const c = b + int(rng, 1, 9);
    return [
      `−${a} − (${b} − ${c})`, -a - (b - c), order,
      `Primero el paréntesis: ${b} − ${c} = ${num(b - c)}. Después, restar un negativo es quitar una deuda.`,
      `${b} − ${c} = ${num(b - c)}; −${a} − (${num(b - c)}) = −${a} + ${c - b} = ${num(-a - (b - c))}.`,
      [[-a + (b - c), `Restar un negativo es sumar: −${a} − (${num(b - c)}) = −${a} + ${c - b}.`]],
    ];
  }
  const [a, c] = [int(rng, 2, 9), int(rng, 2, 4)];
  const b = a + int(rng, 1, 6);
  const d = (b - a) * c + int(rng, 1, 8);
  return [
    `(−${a} + ${b}) · ${c} − ${d}`, (b - a) * c - d, order,
    "Paréntesis, multiplicación y al final la resta.",
    `−${a} + ${b} = ${b - a}; ${b - a} · ${c} = ${(b - a) * c}; ${(b - a) * c} − ${d} = ${num((b - a) * c - d)}.`,
    [
      [-a + b * c - d, `Ignoraste el paréntesis: primero −${a} + ${b} = ${b - a}.`],
      [d - (b - a) * c, `${(b - a) * c} − ${d} queda bajo cero: es ${num((b - a) * c - d)}.`],
    ],
  ];
}

function jerarquiaPotencias(rng, level) {
  if (level === 0) {
    const [a, b] = [int(rng, 1, 9), int(rng, 2, 6)];
    return [
      `${a} + ${b}²`, a + b * b, order,
      `La potencia va antes que la suma: ${b}² = ${b} · ${b}.`,
      `${b}² = ${b * b}; ${a} + ${b * b} = ${a + b * b}.`,
      [
        [(a + b) ** 2, `Sumaste antes de elevar. La potencia solo afecta al ${b}: ${b}² = ${b * b}.`],
        [a + 2 * b, `${b}² no es ${b} · 2: es ${b} · ${b} = ${b * b}.`],
      ],
    ];
  }
  if (level === 1) {
    const [a, b] = [int(rng, 2, 5), int(rng, 2, 4)];
    return [
      `${a} · ${b}³`, a * b ** 3, order,
      `Primero la potencia: ${b}³ = ${b} · ${b} · ${b}.`,
      `${b}³ = ${b ** 3}; ${a} · ${b ** 3} = ${a * b ** 3}.`,
      [
        [(a * b) ** 3, `Multiplicaste antes de elevar. Primero ${b}³ = ${b ** 3}.`],
        [a * b * 3, `${b}³ no es ${b} · 3: es ${b} · ${b} · ${b} = ${b ** 3}.`],
      ],
    ];
  }
  if (level === 2) {
    const [a, b] = [int(rng, 1, 4), int(rng, 1, 4)];
    const c = int(rng, 1, 9);
    return [
      `(${a} + ${b})${SUP[2]} − ${c}`, (a + b) ** 2 - c, order,
      "Paréntesis, potencia y al final la resta.",
      `${a} + ${b} = ${a + b}; ${a + b}² = ${(a + b) ** 2}; ${(a + b) ** 2} − ${c} = ${num((a + b) ** 2 - c)}.`,
      [[a + b * b - c, `El exponente afecta a todo el paréntesis: primero ${a} + ${b} = ${a + b}.`]],
    ];
  }
  const [a, b, d] = [int(rng, 2, 4), int(rng, 2, 3), int(rng, 1, 4)];
  const c = d + int(rng, 1, 5);
  return [
    `${a} · ${b}² − (${c} − ${d})`, a * b * b - (c - d),
    "Calcula paso a paso: abre primero las cajas (paréntesis y potencias).",
    `Paréntesis (${c} − ${d}), potencia (${b}²), multiplicación y al final la resta.`,
    `${c} − ${d} = ${c - d}; ${b}² = ${b * b}; ${a} · ${b * b} = ${a * b * b}; ${a * b * b} − ${c - d} = ${num(a * b * b - (c - d))}.`,
    [[(a * b) ** 2 - (c - d), `Multiplicaste antes de elevar. Primero ${b}² = ${b * b}.`]],
  ];
}

// Bases (para todos los cursos). Cada nivel anticipa el error típico.
const comma = (n) => String(Math.round(n * 100) / 100).replace(".", ",");
const PLACE = [1, 10, 100];

function baseValorPosicional(rng, level) {
  if (level === 0) {
    // Una cifra que no se repita, para que la pregunta no sea ambigua.
    const digits = [int(rng, 1, 9), int(rng, 0, 9), int(rng, 0, 9)];
    const place = int(rng, 0, 2);
    const d = digits[2 - place] || 5;
    digits[2 - place] = d;
    for (let i = 0; i < 3; i++) if (i !== 2 - place && digits[i] === d) digits[i] = (d % 9) + 1 === d ? 0 : (d % 9) + 1;
    if (digits[0] === 0) digits[0] = d === 1 ? 2 : 1;
    const n = Number(digits.join(""));
    const names = ["unidades", "decenas", "centenas"];
    return [
      `¿Cuánto vale el ${d} en ${n}?`, d * PLACE[place],
      `Escribe cuánto vale el ${d} según su lugar.`,
      `💰 Cuenta los lugares desde la derecha: unidades, decenas, centenas.`,
      `El ${d} está en las ${names[place]}: ${d} · ${PLACE[place]} = ${d * PLACE[place]}.`,
      [[d, `Esa es la cifra, pero vale según su lugar: está en las ${names[place]}.`]],
    ];
  }
  if (level === 1) {
    const [a, b, c] = [int(rng, 1, 9), int(rng, 1, 9), int(rng, 1, 9)];
    return [
      `${a * 100} + ${b * 10} + ${c}`, a * 100 + b * 10 + c,
      "Junta las monedas en un solo número.",
      `${a} monedas de $100, ${b} de $10 y ${c} de $1.`,
      `${a * 100} + ${b * 10} + ${c} = ${a * 100 + b * 10 + c}.`,
      [[a + b + c, "No se suman las cifras: cada una va en su lugar."]],
    ];
  }
  if (level === 2) {
    const n = int(rng, 11, 99);
    return [
      `${n} · 10`, n * 10, "Multiplica por 10.",
      "Por 10, todo sube un lugar: se agrega un cero a la derecha.",
      `${n} · 10 = ${n * 10}.`,
      [[n + 10, `Sumaste 10. Multiplicar por 10 es tener 10 veces lo mismo: ${n * 10}.`], [n * 100, `Por 10 se agrega un solo cero: ${n * 10}.`]],
    ];
  }
  const [a, b, c] = [int(rng, 2, 8), int(rng, 10, 19), int(rng, 1, 9)];
  return [
    `${a} · 100 + ${b} · 10 + ${c}`, a * 100 + b * 10 + c,
    `Tienes ${a} monedas de $100, ${b} de $10 y ${c} de $1. ¿Cuánto dinero tienes?`,
    `${b} monedas de $10 son $${b * 10}.`,
    `${a * 100} + ${b * 10} + ${c} = ${a * 100 + b * 10 + c}.`,
    [[Number(`${a}${b}${c}`), `No se escriben las cantidades una al lado de la otra: ${b} monedas de $10 son $${b * 10}.`]],
  ];
}

// Cifras por lugar (unidades primero) para calcular los errores de columna.
const columns = (n, size) => Array.from({ length: size }, (_, i) => Math.floor(n / 10 ** i) % 10);
const noCarrySum = (a, b, size) =>
  columns(a, size).reduce((t, d, i) => t + ((d + columns(b, size)[i]) % 10) * 10 ** i, 0);
const absDiff = (a, b, size) =>
  columns(a, size).reduce((t, d, i) => t + Math.abs(d - columns(b, size)[i]) * 10 ** i, 0);

function baseSumaResta(rng, level) {
  if (level === 0) {
    const [a0, b0] = [int(rng, 3, 9), int(rng, 3, 9)];
    const fix0 = a0 + b0 < 10 ? 10 - a0 - b0 : 0;
    const a = int(rng, 1, 4) * 10 + a0;
    const b = int(rng, 1, 4) * 10 + Math.min(9, b0 + fix0);
    return [
      `${a} + ${b}`, a + b, "Suma con canje.",
      "Si las unidades suman 10 o más, deja las unidades y lleva 1 decena.",
      `${a} + ${b} = ${a + b}.`,
      [[noCarrySum(a, b, 2), "Olvidaste la decena que llevabas."]],
    ];
  }
  if (level === 1) {
    // Las unidades siempre suman 10 o más: hay canje.
    const a0 = int(rng, 3, 9);
    const a = int(rng, 1, 4) * 100 + int(rng, 1, 8) * 10 + a0;
    const b = int(rng, 1, 4) * 100 + int(rng, 1, 8) * 10 + int(rng, 10 - a0, 9);
    return [
      `${a} + ${b}`, a + b, "Suma con canje.",
      "Suma cada lugar por separado. Si juntas 10 o más, lleva 1 al lugar siguiente.",
      `${a} + ${b} = ${a + b}.`,
      [[noCarrySum(a, b, 3), "Olvidaste lo que llevabas de un lugar al siguiente."]],
    ];
  }
  if (level === 2) {
    const a = int(rng, 4, 9) * 10 + int(rng, 0, 4);
    const b = int(rng, 1, Math.floor(a / 10) - 1) * 10 + int(rng, (a % 10) + 1, 9);
    return [
      `${a} − ${b}`, a - b, "Resta con canje.",
      "Si las unidades no alcanzan, cambia una decena por 10 unidades.",
      `${a} − ${b} = ${a - b}.`,
      [[absDiff(a, b, 2), "Restaste al revés en las unidades. Cuando no alcanza, cambia una decena por 10 unidades."]],
    ];
  }
  const a = int(rng, 3, 9) * 100 + int(rng, 0, 5);
  const b = int(rng, 1, Math.floor(a / 100) - 1) * 100 + int(rng, 1, 9) * 10 + int(rng, (a % 10) + 1, 9);
  return [
    `${a} − ${b}`, a - b, "Resta con canje, aunque haya un cero.",
    "En las decenas hay 0: primero cambia una centena por 10 decenas, y después una decena por 10 unidades.",
    `${a} − ${b} = ${a - b}.`,
    [[absDiff(a, b, 3), "Restaste el número chico del grande en cada lugar. Cuando no alcanza, hay que cambiar."]],
  ];
}

function baseMultiplicar(rng, level) {
  if (level === 0) {
    const n = int(rng, 3, 9);
    return [`${n} · 4`, n * 4, "Usa el atajo del doble del doble.", `${n} · 2 = ${n * 2}. Ahora el doble de ${n * 2}.`, `${n} · 2 = ${n * 2} y el doble es ${n * 4}.`,
      [[n + 4, `Sumaste. Multiplicar es juntar ${n} grupos de 4: ${n * 4}.`]]];
  }
  if (level === 1) {
    const n = int(rng, 12, 24);
    return [`5 · ${n}`, 5 * n, "Usa el atajo de la mitad.", `${n} · 10 = ${n * 10}. Ahora la mitad.`, `5 · ${n} es la mitad de ${n * 10}: ${5 * n}.`,
      [[5 + n, `Sumaste. Por 5 es la mitad de por 10: ${5 * n}.`], [10 * n, `Eso es por 10. Por 5 es la mitad: ${5 * n}.`]]];
  }
  if (level === 2) {
    const n = int(rng, 3, 9);
    return [`9 · ${n}`, 9 * n, "Usa el atajo de por 10 menos una vez.", `10 · ${n} = ${10 * n}. Ahora quita un ${n}.`, `9 · ${n} = ${10 * n} − ${n} = ${9 * n}.`,
      [[10 * n, `Eso es 10 · ${n}. Por 9 es una vez menos: ${9 * n}.`], [9 + n, `Sumaste. Multiplicar es juntar 9 grupos de ${n}: ${9 * n}.`]]];
  }
  const [a, b] = [int(rng, 6, 9), int(rng, 6, 9)];
  return [`${a} · ${b}`, a * b, "Elige el atajo que quieras.", "Por ejemplo: el doble, la mitad de por 10, o por 10 menos una vez.", `${a} · ${b} = ${a * b}.`,
    [[a + b, `Sumaste. Multiplicar es juntar ${a} grupos de ${b}: ${a * b}.`]]];
}

function baseDividir(rng, level) {
  if (level <= 1) {
    const b = level === 0 ? int(rng, 2, 5) : int(rng, 6, 9);
    const q = int(rng, 3, 9);
    return [`${b * q} ÷ ${b}`, q, "Reparte en partes iguales.", `¿Qué número por ${b} da ${b * q}?`, `${b} · ${q} = ${b * q}, así que ${b * q} ÷ ${b} = ${q}.`,
      [[b * q - b, `Restaste ${b}. Dividir es repartir: ¿qué número por ${b} da ${b * q}?`], [b * q * b, "Multiplicaste. Dividir es lo contrario."]]];
  }
  if (level === 2) {
    const b = int(rng, 3, 6);
    const q = int(rng, 4, 9);
    const r = int(rng, 1, b - 1);
    const n = b * q + r;
    return [`${n} láminas ÷ ${b} amigos`, r, `Reparte ${n} láminas entre ${b} amigos, todos con la misma cantidad. ¿Cuántas sobran?`,
      `${b} · ${q} = ${b * q}. ¿Cuánto falta de ${b * q} a ${n}?`, `A cada amigo le tocan ${q} (${b} · ${q} = ${b * q}) y sobran ${n} − ${b * q} = ${r}.`,
      [[q, `${q} es lo que le toca a cada uno. La pregunta es cuántas sobran: ${r}.`]]];
  }
  const b = int(rng, 2, 4);
  const q = int(rng, 11, Math.floor(99 / b));
  return [`${b * q} ÷ ${b}`, q, "Divide por partes.", `Reparte primero las decenas y después las unidades.`, `${b * q} ÷ ${b} = ${q}, porque ${b} · ${q} = ${b * q}.`,
    [[b * q * b, "Multiplicaste. Dividir es repartir en partes iguales."]]];
}

function baseFracciones(rng, level) {
  if (level === 0) {
    const b = int(rng, 3, 9);
    const a = int(rng, 1, b - 1);
    return [`¿En cuántas partes se corta la pizza en ${a}/${b}?`, b, "Mira el número de abajo.", "🍕 El número de abajo dice en cuántas partes iguales se corta.",
      `En ${a}/${b} la pizza se corta en ${b} partes y se toman ${a}.`,
      [[a, `El ${a} es cuántas partes tomas. El número de abajo, ${b}, dice en cuántas se corta.`]]];
  }
  if (level === 1) {
    const b = int(rng, 2, 6);
    const k = int(rng, 2, 9);
    return [`1/${b} de ${b * k}`, k, "Calcula la parte.", `Divide en ${b} partes iguales.`, `${b * k} ÷ ${b} = ${k}.`,
      [[b * k * b, `Multiplicaste. Es dividir en ${b} partes: ${k}.`], [b * k - b, `Restaste. Es dividir en ${b} partes iguales: ${k}.`]]];
  }
  if (level === 2) {
    const b = int(rng, 3, 6);
    const a = int(rng, 2, b - 1);
    const k = int(rng, 2, 9);
    return [`${a}/${b} de ${b * k}`, a * k, "Calcula la parte.", `Divide ${b * k} en ${b} partes y toma ${a}.`, `${b * k} ÷ ${b} = ${k}; ${a} · ${k} = ${a * k}.`,
      [[k, `Esa es una sola parte. Toma ${a}: ${a * k}.`], [a * b * k, `Te faltó dividir en ${b} partes.`]]];
  }
  const k = int(rng, 2, 6);
  return [`1/2 = ?/${2 * k}`, k, "Encuentra la fracción equivalente.", `${2 * k} partes forman el entero. ¿Cuántas son la mitad?`, `La mitad de ${2 * k} es ${k}: 1/2 = ${k}/${2 * k}.`,
    [[2, `La mitad no son 2 partes: ${2 * k} forman el entero, y la mitad son ${k}.`]]];
}

function baseDecimales(rng, level) {
  if (level === 0) {
    const d = int(rng, 1, 9);
    return [`0,${d} m = ? cm`, d * 10, "Convierte a centímetros.", "📏 Un metro tiene 100 cm.", `0,${d} · 100 = ${d * 10} cm.`,
      [[d, `Para pasar de metros a centímetros se multiplica por 100: ${d * 10}.`]]];
  }
  if (level === 1) {
    const cm = int(rng, 11, 99);
    const m = 1 + cm / 100;
    return [`${comma(m)} m = ? cm`, 100 + cm, "Convierte a centímetros.", `1 m son 100 cm, y 0,${String(cm).padStart(2, "0")} m son ${cm} cm.`, `${comma(m)} · 100 = ${100 + cm} cm.`,
      [[Math.round((100 + cm)) / 10, `Para pasar de metros a centímetros se multiplica por 100: ${100 + cm}.`]]];
  }
  if (level === 2) {
    const a = int(rng, 1, 5) + int(rng, 1, 9) / 10;
    const b = int(rng, 1, 5) + int(rng, 11, 99) / 100;
    const sum = Math.round((a + b) * 100) / 100;
    return [`${comma(a)} + ${comma(b)}`, sum, "Suma con la coma debajo de la coma.", `Escribe ${comma(a)}0 + ${comma(b)}.`, `${comma(a)}0 + ${comma(b)} = ${comma(sum)}.`,
      [[Math.round((Math.trunc(a) + Math.trunc(b) + (Math.round((a % 1) * 10) + Math.round((b % 1) * 100)) / 100) * 100) / 100, `El ${comma(a)} tiene décimas: escríbelo como ${comma(a)}0 y suma con la coma debajo de la coma.`]]];
  }
  const n = int(rng, 2, 9);
  const d = int(rng, 1, 9);
  const diff = Math.round((n - d / 10) * 10) / 10;
  return [`${n} − 0,${d}`, diff, "Resta con la coma debajo de la coma.", `Escribe ${n} como ${n},0.`, `${n},0 − 0,${d} = ${comma(diff)}.`,
    [[Math.abs(d - n), `Escribe ${n} como ${n},0: ${n},0 − 0,${d} = ${comma(diff)}.`]]];
}

// Lote 1 (6° y 7° Básico): múltiplos, fracciones, promedio y área.
const frac = (a, b) => `${a}/${b}`;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const divisorsOf = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
const isPrime = (n) => n > 1 && divisorsOf(n).length === 2;
const shuffle = (rng, list) => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

function multiplosDivisores(rng, level) {
  if (level === 0) {
    const [n, k] = [int(rng, 3, 9), int(rng, 3, 8)];
    const ord = ["", "primer", "segundo", "tercer", "cuarto", "quinto", "sexto", "séptimo", "octavo"][k];
    return [`¿Cuál es el ${ord} múltiplo de ${n}?`, n * k, `Recorre la tabla del ${n}.`, `🦘 Salta de ${n} en ${n}.`,
      `Los múltiplos de ${n} son ${Array.from({ length: k }, (_, i) => n * (i + 1)).join(", ")}: el ${ord} es ${n * k}.`,
      [[n + k, `Sumaste. El ${ord} múltiplo es ${n} · ${k} = ${n * k}.`], [n * (k - 1), `Ese es el anterior. Cuenta de ${n} en ${n} hasta el ${ord}.`]]];
  }
  if (level === 1) {
    const n = pick(rng, [12, 18, 20, 24, 28, 30]);
    const ds = divisorsOf(n);
    return [`¿Cuántos divisores tiene el ${n}?`, ds.length, `Busca todos los números que dividen a ${n} sin que sobre nada.`,
      "Busca parejas que multiplicadas den el número.", `Los divisores de ${n} son ${ds.join(", ")}: son ${ds.length}.`,
      [[ds.length - 2, `Te faltaron el 1 y el ${n}: también lo dividen.`]]];
  }
  if (level === 2) {
    // Intervalos con un solo primo.
    const starts = [];
    for (let a = 8; a < 90; a++) {
      const primes = Array.from({ length: 5 }, (_, i) => a + 1 + i).filter(isPrime);
      if (primes.length === 1) starts.push([a, primes[0]]);
    }
    const [a, p] = pick(rng, starts);
    return [`¿Cuál es el único número primo entre ${a} y ${a + 6}?`, p, "Un primo solo se divide por 1 y por sí mismo.",
      "Descarta los pares y los que terminan en 5. ¿Qué queda?", `El ${p} solo se divide por 1 y por ${p}.`, []];
  }
  const pairs = [[4, 6], [6, 8], [6, 9], [4, 10], [8, 12], [6, 10], [9, 12], [10, 15]];
  const [a, b] = pick(rng, pairs);
  const lcm = (a * b) / gcd(a, b);
  return [`Buses cada ${a} y cada ${b} minutos`, lcm,
    `Dos buses salen juntos. Uno pasa cada ${a} minutos y el otro cada ${b}. ¿En cuántos minutos vuelven a pasar juntos?`,
    "Escribe los múltiplos de cada uno y busca el primero que se repite.", `El primer múltiplo común de ${a} y ${b} es ${lcm}.`,
    [[a + b, `Sumaste. Busca el primer múltiplo común: ${lcm}.`], [a * b, `${a * b} también es común, pero hay uno antes: ${lcm}.`]]];
}

function fraccionesSuma(rng, level) {
  if (level <= 1) {
    const d = int(rng, 5, 9);
    let a = int(rng, 1, d - 2);
    let b = int(rng, 1, d - 1 - a);
    if (level === 1 && a < b) [a, b] = [b, a];
    if (level === 1 && a === b) a = Math.min(d - 1, a + 1);
    const top = level === 0 ? a + b : a - b;
    return [`${frac(a, d)} ${level === 0 ? "+" : "−"} ${frac(b, d)}`, top / d,
      `${level === 0 ? "Suma" : "Resta"} las fracciones. Puedes responder como fracción, por ejemplo ${frac(1, d)}.`,
      "🍕 Las partes ya son del mismo tamaño: opera solo los de arriba.", `${frac(a, d)} ${level === 0 ? "+" : "−"} ${frac(b, d)} = ${frac(top, d)}.`,
      level === 0 ? [[top / (2 * d), `Sumaste también los de abajo. El de abajo dice el tamaño de las partes: se queda en ${d}.`]] : []];
  }
  const b = int(rng, 2, 5);
  const a = int(rng, 1, b - 1);
  // En la resta, lo que se quita es menor: el resultado es positivo.
  const c = level === 2 ? int(rng, 1, b) : int(rng, 1, Math.min(b, 2 * a - 1));
  const total = level === 2 ? (2 * a + c) / (2 * b) : (2 * a - c) / (2 * b);
  return [`${frac(a, b)} ${level === 2 ? "+" : "−"} ${frac(c, 2 * b)}`, total, `${level === 2 ? "Suma" : "Resta"} las fracciones.`,
    `Corta cada parte de ${frac(1, b)} en dos: ${frac(a, b)} = ${frac(2 * a, 2 * b)}.`,
    `${frac(a, b)} = ${frac(2 * a, 2 * b)}; ${frac(2 * a, 2 * b)} ${level === 2 ? "+" : "−"} ${frac(c, 2 * b)} = ${frac(level === 2 ? 2 * a + c : 2 * a - c, 2 * b)}.`,
    level === 2 ? [[(a + c) / (3 * b), "Sumaste arriba y abajo por separado. Primero haz partes del mismo tamaño."]] : []];
}

function fraccionesMult(rng, level) {
  if (level === 0) {
    const [a, b] = [int(rng, 2, 5), int(rng, 2, 5)];
    return [`${frac(1, a)} · ${frac(1, b)}`, 1 / (a * b), "Multiplica las fracciones.", "🍕 Arriba por arriba y abajo por abajo.",
      `1 · 1 = 1 y ${a} · ${b} = ${a * b}: ${frac(1, a * b)}.`, [[2 / (a + b), "Sumaste. Para multiplicar: arriba por arriba y abajo por abajo."]]];
  }
  if (level === 1) {
    const [b, d] = [int(rng, 3, 6), int(rng, 3, 6)];
    const [a, c] = [int(rng, 1, b - 1), int(rng, 1, d - 1)];
    return [`${frac(a, b)} · ${frac(c, d)}`, (a * c) / (b * d), "Multiplica las fracciones.", `Arriba: ${a} · ${c}. Abajo: ${b} · ${d}.`,
      `${a * c}/${b * d}.`, [[(a * d) / (b * c), "Eso es dividir (cruzaste los números). Para multiplicar: arriba por arriba y abajo por abajo."]]];
  }
  if (level === 2) {
    const [n, k] = [int(rng, 2, 6), int(rng, 2, 4)];
    return [`${n} ÷ ${frac(1, k)}`, n * k, `¿Cuántos trozos de ${frac(1, k)} caben en ${n} pizzas?`, `Cada pizza tiene ${k} trozos.`,
      `${n} · ${k} = ${n * k} trozos.`, [[n / k, `Eso es repartir ${n} en ${k}. Dividir por ${frac(1, k)} es contar cuántos trozos caben: ${n * k}.`]]];
  }
  const b = int(rng, 4, 8);
  const a = int(rng, 2, b - 1);
  return [`${frac(a, b)} ÷ ${frac(1, b)}`, a, `¿Cuántas veces cabe ${frac(1, b)} en ${frac(a, b)}?`, `${frac(a, b)} son ${a} trozos de ${frac(1, b)}.`,
    `Cabe ${a} veces.`, [[a / (b * b), "Multiplicaste. Dividir es contar cuántas veces cabe."]]];
}

function promedio(rng, level) {
  if (level === 0 || level === 3) {
    const n = level === 0 ? 3 : 4;
    const mean = int(rng, 3, 9);
    const data = Array.from({ length: n - 1 }, () => int(rng, Math.max(1, mean - 3), mean + 3));
    data.push(mean * n - data.reduce((a, b) => a + b, 0));
    if (data.at(-1) < 1) return promedio(rng, level);
    const sum = mean * n;
    return [`Promedio de ${data.join(", ")}`, mean, "Calcula el promedio.", `📊 Suma los ${n} datos y divide por ${n}.`,
      `${data.join(" + ")} = ${sum}; ${sum} ÷ ${n} = ${mean}.`,
      [[sum, `Esa es la suma. Falta repartirla en ${n}: ${mean}.`], ...(n === 4 ? [[sum / 3, "Son 4 datos: divide por 4, no por 3."]] : [])]];
  }
  if (level === 1) {
    const data = shuffle(rng, shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5));
    const median = [...data].sort((a, b) => a - b)[2];
    return [`Mediana de ${data.join(", ")}`, median, "Encuentra el dato del medio.", "Primero ordénalos de menor a mayor.",
      `Ordenados: ${[...data].sort((a, b) => a - b).join(", ")}. El del medio es ${median}.`,
      [[data[2], "Tomaste el del medio sin ordenar. Ordena primero."]]];
  }
  const [m, o] = shuffle(rng, [2, 3, 4, 5, 6, 7, 8]).slice(0, 2);
  // El sexto dato es distinto de los otros dos: una sola moda.
  const other = pick(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== m && v !== o));
  const data = shuffle(rng, [m, m, m, o, o, other]);
  return [`Moda de ${data.join(", ")}`, m, "Encuentra el dato que más se repite.", "Cuenta cuántas veces aparece cada número.",
    `El ${m} aparece 3 veces: es la moda.`, [[o, `El ${o} aparece 2 veces; el ${m} aparece 3. La moda es ${m}.`]]];
}

function areaTriangulos(rng, level) {
  if (level === 0) {
    const [w, h] = [int(rng, 3, 9), int(rng, 2, 7)];
    return [`Rectángulo de ${w} cm por ${h} cm`, w * h, "Calcula el área en cm².", `🟦 Cuenta cuadraditos: ${w} por fila y ${h} filas.`,
      `${w} · ${h} = ${w * h} cm².`, [[2 * (w + h), "Ese es el perímetro. El área es base por altura."], [w + h, "Sumaste los lados. El área es base por altura."]]];
  }
  if (level === 2) {
    const [b, h] = [int(rng, 4, 12), int(rng, 2, 8)];
    return [`Paralelogramo: base ${b} cm, altura ${h} cm`, b * h, "Calcula el área en cm².", "Mueve el triángulo de un lado al otro: queda un rectángulo.",
      `${b} · ${h} = ${b * h} cm².`, [[(b * h) / 2, "Dividiste por 2, pero eso es para triángulos. El paralelogramo es base por altura."]]];
  }
  const b = 2 * int(rng, 2, 7);
  const h = int(rng, 3, 9);
  const unit = level === 3 ? "m" : "cm";
  return [`Triángulo: base ${b} ${unit}, altura ${h} ${unit}`, (b * h) / 2, `Calcula el área en ${unit}².`, "Es la mitad de un rectángulo: base por altura, dividido en 2.",
    `${b} · ${h} = ${b * h}; ${b * h} ÷ 2 = ${(b * h) / 2} ${unit}².`,
    [[b * h, "Ese es el rectángulo completo. El triángulo es la mitad."], [b + h, "Sumaste base y altura. Es base por altura, dividido en 2."]]];
}

function raices(rng, level) {
  if (level <= 1) {
    const n = level === 0 ? int(rng, 2, 9) : int(rng, 10, 15);
    return [`√${n * n}`, n, "Calcula la raíz cuadrada.", `🟦 ¿Qué número por sí mismo da ${n * n}?`,
      `${n} · ${n} = ${n * n}, así que √${n * n} = ${n}.`, [[(n * n) / 2, `Dividiste por 2. Busca un número que por sí mismo dé ${n * n}: ${n} · ${n}.`]]];
  }
  if (level === 2) {
    // √k está más cerca de n si k ≤ n² + n, y de n + 1 si no.
    const n = int(rng, 3, 11);
    const low = rng() < 0.5;
    const k = low ? n * n + int(rng, 1, n) : n * n + int(rng, n + 1, 2 * n);
    const near = low ? n : n + 1;
    return [`Entero más cercano a √${k}`, near, `√${k} no es exacta. ¿A qué número entero está más cerca?`,
      `${n} · ${n} = ${n * n} y ${n + 1} · ${n + 1} = ${(n + 1) ** 2}. ¿A cuál está más cerca el ${k}?`,
      `${k} está más cerca de ${near * near} = ${near} · ${near}. Por eso √${k} es casi ${near}.`,
      [[low ? n + 1 : n, `Compara las distancias: ${k} está más cerca de ${near * near}.`]]];
  }
  const n = int(rng, 4, 15);
  return [`Cuadrado de ${n * n} m²`, n, `Un patio cuadrado tiene ${n * n} m² de área. ¿Cuánto mide cada lado, en metros?`,
    `El área es lado · lado. ¿Qué número por sí mismo da ${n * n}?`, `${n} · ${n} = ${n * n}: cada lado mide ${n} m.`,
    [[(n * n) / 4, "Dividiste por 4, como si fuera el perímetro. El área es lado · lado."], [(n * n) / 2, "Dividiste por 2. Busca un número que por sí mismo dé el área."]]];
}

// Decimales con coma, como se escriben en Chile.
const dec = (n) => String(n).replace(".", ",");

function volumen(rng, level) {
  if (level === 0) {
    const [a, b, c] = [int(rng, 2, 6), int(rng, 2, 6), int(rng, 2, 5)];
    return [`Caja de ${a} cm, ${b} cm y ${c} cm`, a * b * c, "Calcula el volumen en cm³.",
      `🧊 Piso: ${a} · ${b} cubitos. Luego multiplica por las ${c} capas.`, `${a} · ${b} = ${a * b}; ${a * b} · ${c} = ${a * b * c} cm³.`,
      [[a + b + c, `Sumaste las medidas. Multiplica: ${a} · ${b} · ${c}.`]]];
  }
  if (level === 1) {
    const [base, h] = [int(rng, 6, 20), int(rng, 2, 9)];
    return [`Prisma: base de ${base} cm², altura ${h} cm`, base * h, "Calcula el volumen en cm³.", "Área de la base por la altura.",
      `${base} · ${h} = ${base * h} cm³.`, [[base + h, "Sumaste. Es área de la base por altura."]]];
  }
  if (level === 2) {
    const [b, h, l] = [2 * int(rng, 1, 4), int(rng, 2, 6), int(rng, 2, 10)];
    return [`Prisma triangular: triángulo de base ${b} cm y altura ${h} cm, largo ${l} cm`, (b * h * l) / 2, "Calcula el volumen en cm³.",
      `Primero el área del triángulo: ${b} · ${h} ÷ 2. Después por el largo.`, `${b} · ${h} ÷ 2 = ${(b * h) / 2} cm²; ${(b * h) / 2} · ${l} = ${(b * h * l) / 2} cm³.`,
      [[b * h * l, "Falta dividir por 2 el triángulo de la base."]]];
  }
  const [r, h] = [int(rng, 1, 4), int(rng, 2, 10)];
  const base = (314 * r * r) / 100;
  const v = Math.round(314 * r * r * h) / 100;
  return [`Cilindro: radio ${r} cm, altura ${h} cm`, v, "Un vaso tiene forma de cilindro. Calcula su volumen en cm³. Usa π = 3,14.",
    `Base: 3,14 · ${r} · ${r}. Después por la altura.`, `3,14 · ${r} · ${r} = ${dec(base)} cm²; ${dec(base)} · ${h} = ${dec(v)} cm³.`,
    [[Math.round(314 * r * h) / 100, "Usaste el radio una sola vez. La base es 3,14 · r · r."]]];
}

function combinatoria(rng, level) {
  if (level <= 1) {
    const [a, b] = level === 0 ? [int(rng, 2, 6), int(rng, 2, 5)] : [int(rng, 3, 8), int(rng, 2, 3)];
    if (level === 0)
      return [`${a} poleras y ${b} pantalones`, a * b, "¿Cuántas tenidas distintas puedes armar con una polera y un pantalón?",
        `👕 Cada polera puede ir con los ${b} pantalones.`, `${a} · ${b} = ${a * b} tenidas.`, [[a + b, `Sumaste. Cada polera va con cada pantalón: ${a} · ${b}.`]]];
    return [`${a} sabores y ${b} conos`, a * b, `En una heladería hay ${a} sabores y ${b} tipos de cono. Eliges un sabor y un cono. ¿Cuántos helados distintos hay?`,
      "Cada sabor puede ir en cada cono.", `${a} · ${b} = ${a * b} helados.`, [[a + b, `Sumaste. Cada sabor va en cada cono: ${a} · ${b}.`]]];
  }
  if (level === 2) {
    const [a, b, c] = [int(rng, 2, 4), int(rng, 2, 4), int(rng, 2, 3)];
    return [`${a} panes, ${b} rellenos y ${c} bebidas`, a * b * c, "Un combo tiene un pan, un relleno y una bebida. ¿Cuántos combos distintos hay?",
      "Multiplica las tres elecciones.", `${a} · ${b} · ${c} = ${a * b * c} combos.`,
      [[a + b + c, "Sumaste. Multiplica las tres elecciones."], [a * b, `Te faltó multiplicar por las ${c} bebidas.`]]];
  }
  const [k, n] = [int(rng, 2, 3), pick(rng, [4, 5, 6, 10])];
  const ruedas = n === 10 ? "del 0 al 9" : `del 1 al ${n}`;
  return [`Candado: ${k} ruedas con ${n} números`, n ** k, `Un candado tiene ${k} ruedas y cada una va ${ruedas}. ¿Cuántas claves distintas hay?`,
    `Cada rueda tiene ${n} opciones: ${Array(k).fill(n).join(" · ")}.`, `${Array(k).fill(n).join(" · ")} = ${n ** k} claves.`,
    [[k * n, `Cada rueda multiplica las opciones: ${Array(k).fill(n).join(" · ")}.`]]];
}

// Exponentes escritos arriba: 2⁻³.
const sup = (n) => String(n).replace("-", "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);

function potenciasNegativas(rng, level) {
  if (level === 0) {
    const a = int(rng, 2, 12);
    return [`${a}${sup(0)}`, 1, "Calcula la potencia.", "🔽 Un número elevado a 0 da 1.", `${a}¹ = ${a} y al bajar un paso se divide por ${a}: ${a}⁰ = 1.`,
      [[0, "Elevado a 0 no da 0: da 1."], [a, `Ese es ${a}¹. Baja un paso más y divide por ${a}: 1.`]]];
  }
  const [a, k] = level === 1 ? [int(rng, 2, 9), 1] : level === 2 ? [int(rng, 2, 5), 2] : [pick(rng, [2, 10]), int(rng, 2, 3)];
  const p = a ** k;
  const sample = p === 3 ? "1/5" : "1/3";
  return [`${a}${sup(-k)}`, 1 / p, `Calcula la potencia. Puedes responder como fracción, por ejemplo ${sample}.`,
    k === 1 ? `Sigue el patrón: ${a}¹ = ${a}, ${a}⁰ = 1, ${a}⁻¹ = 1 ÷ ${a}.` : `Da vuelta la potencia: ${a}${sup(-k)} = 1/${a}${sup(k)}.`,
    k === 1 ? `${a}⁻¹ = 1/${a}.` : `${a}${sup(k)} = ${p}, así que ${a}${sup(-k)} = 1/${p}.`,
    [[-p, "El exponente negativo no da un número negativo: da una fracción."], [-a * k, "No se multiplica la base por el exponente."]]];
}

// Miles con punto, como se escriben en Chile.
const pesos = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

function sistemas(rng, level) {
  if (level <= 1) {
    const x = int(rng, 3, 12);
    const y = int(rng, 1, x - 1);
    const askY = level === 1;
    return [`x + y = ${x + y} ; x − y = ${x - y}`, askY ? y : x, `Encuentra ${askY ? "y" : "x"}.`,
      askY ? "Primero encuentra x sumando las ecuaciones. Después reemplaza." : "🧩 Suma las dos ecuaciones: la y desaparece.",
      `2x = ${x + y} + ${x - y} = ${2 * x}, así que x = ${x}; ${x} + y = ${x + y}, y = ${y}.`,
      [[askY ? x : y, `Ese es el valor de ${askY ? "x" : "y"}.`], ...(askY ? [] : [[2 * x, `Falta dividir por 2: x = ${x}.`]])]];
  }
  if (level === 2) {
    const [x, y] = [int(rng, 2, 9), int(rng, 1, 9)];
    return [`2x + y = ${2 * x + y} ; x + y = ${x + y}`, x, "Encuentra x.", "Resta las ecuaciones: la y desaparece.",
      `(2x + y) − (x + y) = ${2 * x + y} − ${x + y}, así que x = ${x}. Comprobación: y = ${y}.`, [[y, `Ese es y. Se pide x: x = ${x}.`]]];
  }
  const c = 500 * int(rng, 3, 6);
  const j = 500 * int(rng, 1, 3);
  return [`c + j = ${c + j} ; 2c + j = ${2 * c + j}`, c,
    `1 completo (c) y 1 jugo (j) cuestan $${pesos(c + j)}. 2 completos y 1 jugo cuestan $${pesos(2 * c + j)}. ¿Cuánto cuesta un completo?`,
    "Compara: la segunda compra tiene 1 completo más.", `(2c + j) − (c + j) = ${2 * c + j} − ${c + j}, así que c = ${c}. El completo cuesta $${pesos(c)}.`,
    [[j, "Ese es el precio del jugo. El completo es la diferencia."], [3 * c + 2 * j, "Sumaste las compras. Réstalas: la diferencia es 1 completo."]]];
}

// Lote 3: 6° Básico.

function razones(rng, level) {
  if (level <= 1) {
    const [a, b] = level === 0 ? pick(rng, [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]) : [int(rng, 2, 4), 1];
    const k = int(rng, 2, 5);
    if (level === 0)
      return [`Razón ${a} : ${b} con ${a * k} rojas`, b * k, `Por cada ${a} bolitas rojas hay ${b} azules. Si hay ${a * k} rojas, ¿cuántas azules hay?`,
        `⚖️ ¿Cuántas veces cabe ${a} en ${a * k}? Las azules aumentan las mismas veces.`, `${a * k} = ${a} · ${k}, así que las azules son ${b} · ${k} = ${b * k}.`,
        [[b + (a * k - a), `Sumaste lo mismo a cada lado. Las razones se multiplican: ${b} · ${k} = ${b * k}.`]]];
    return [`Razón ${a} : 1 con ${a * k} tazas`, k, `Una receta usa ${a} tazas de harina por cada 1 de leche. Con ${a * k} tazas de harina, ¿cuántas de leche?`,
      `¿Cuántas veces cabe ${a} en ${a * k}?`, `${a * k} = ${a} · ${k}, así que la leche es 1 · ${k} = ${k} tazas.`,
      [[a * k - a + 1, `Restaste lo mismo a cada lado. Se divide: ${a * k} ÷ ${a} = ${k}.`]]];
  }
  if (level === 2) {
    const [a, b] = pick(rng, [[3, 2], [2, 3], [4, 3], [3, 4], [5, 2], [5, 3]]);
    const k = int(rng, 2, 6);
    return [`${a * k} : ${b * k} = ${a} : ?`, b, `Simplifica la razón ${a * k} : ${b * k} a ${a} : ?`, "Divide los dos números por el mismo número.",
      `${a * k} ÷ ${k} = ${a} y ${b * k} ÷ ${k} = ${b}. La razón es ${a} : ${b}.`, [[b * k - (a * k - a), "Restaste lo mismo a cada lado. Se divide por el mismo número."]]];
  }
  const [n, price] = [pick(rng, [2, 3, 4]), pick(rng, [1000, 1200, 1500, 2000])];
  const k = int(rng, 2, 4);
  return [`${n} jugos cuestan $${pesos(price)}; ¿${n * k} jugos?`, price * k, `Por cada ${n} jugos pagas $${pesos(price)}. ¿Cuánto pagas por ${n * k} jugos?`,
    `${n * k} jugos son ${k} veces ${n} jugos.`, `${n * k} = ${n} · ${k}, así que pagas ${pesos(price)} · ${k} = $${pesos(price * k)}.`,
    [[price * n * k, `Multiplicaste por ${n * k}, pero el precio es por ${n} jugos: ${pesos(price)} · ${k}.`]]];
}

function fraccionesMixtos(rng, level) {
  const d = int(rng, 3, 6);
  const whole = int(rng, 1, 3);
  // Lo que sobra no se simplifica (sin 2/4): es más claro.
  const r = pick(rng, Array.from({ length: d - 1 }, (_, i) => i + 1).filter((v) => gcd(v, d) === 1));
  const top = whole * d + r;
  const enteros = whole === 1 ? "1 entero" : `${whole} enteros`;
  if (level === 0)
    return [`¿Cuántos enteros completos hay en ${frac(top, d)}?`, whole, "Responde cuántos enteros completos se arman.", `🍕 Con ${d} partes se arma 1 entero.`,
      `${top} ÷ ${d} = ${whole} y sobran ${r}: hay ${enteros} y ${frac(r, d)}.`, [[r, `Ese es lo que sobra. Los enteros son ${whole}.`]]];
  if (level === 1)
    return [`${frac(top, d)} = ${enteros} y ¿cuántos de 1/${d}?`, r, "Responde cuántas partes sobran.", `Cada entero usa ${d} partes. ¿Cuántas quedan?`,
      `${top} − ${whole * d} = ${r}: ${frac(top, d)} = ${whole} ${frac(r, d)}.`, [[top, `Ese es el total. Quita las ${whole * d} partes de los enteros: quedan ${r}.`]]];
  if (level === 2)
    return [`${whole} ${frac(r, d)} = ?/${d}`, top, `Escribe ${whole} ${frac(r, d)} como fracción impropia. ¿Cuántas partes de 1/${d} son?`, `Cada entero tiene ${d} partes.`,
      `${whole} · ${d} = ${whole * d}; ${whole * d} + ${r} = ${top}: ${frac(top, d)}.`,
      [[whole + r, `Sumaste ${whole} + ${r}. Cada entero tiene ${d} partes: ${whole} · ${d} + ${r}.`], [whole * d, r === 1 ? "Te faltó sumar la parte que sobra." : `Te faltó sumar las ${r} partes que sobran.`]]];
  const n = 2 * int(rng, 2, 7) + 1;
  return [`${n} mitades de naranja`, n / 2, `Tienes ${n} mitades de naranja. ¿Cuántas naranjas son? Puedes responder con decimal o fracción.`, "Con 2 mitades se arma 1 naranja.",
    `${n} ÷ 2 = ${(n - 1) / 2} y sobra 1 mitad: ${dec(n / 2)} naranjas.`, [[(n - 1) / 2, "Te faltó la mitad que sobra."], [n, "Esas son las mitades. Con 2 se arma una naranja."]]];
}

function decimalesMult(rng, level) {
  if (level === 0) {
    const [a, b] = [int(rng, 2, 9), int(rng, 2, 9)];
    return [`0,${a} · ${b}`, (a * b) / 10, "Multiplica.", `🪙 Piensa en ${a} décimas, ${b} veces: ${a * b} décimas.`, `${a} · ${b} = ${a * b}; con un decimal: ${dec((a * b) / 10)}.`,
      [[a * b, `Falta la coma: 0,${a} tiene un decimal.`], [(a * b) / 100, "Pusiste dos decimales. 0," + a + " tiene solo uno."]]];
  }
  if (level === 1) {
    const x = int(rng, 11, 99);
    const k = pick(rng, [10, 100]);
    return [`${dec(x / 10)} · ${k}`, (x * k) / 10, "Multiplica.", `Por ${k}, la coma se corre ${k === 10 ? "un lugar" : "dos lugares"} a la derecha.`,
      `${dec(x / 10)} · ${k} = ${(x * k) / 10}.`, [[x / 10, "Por " + k + " el número crece: la coma se corre a la derecha."], [x / (k === 10 ? 100 : 1000), "La coma va a la derecha, no a la izquierda."]]];
  }
  if (level === 2) {
    const [q, k] = [int(rng, 11, 29), int(rng, 2, 5)];
    return [`${dec((q * k) / 10)} ÷ ${k}`, q / 10, "Divide.", `Reparte ${dec((q * k) / 10)} en ${k} partes iguales.`, `${q * k} ÷ ${k} = ${q}; con un decimal: ${dec(q / 10)}.`,
      [[q, "Falta la coma: el resultado tiene un decimal."]]];
  }
  const [x, k] = [pick(rng, [15, 25, 12, 35, 45]), int(rng, 2, 6)];
  return [`${k} · ${dec(x / 10)}`, (x * k) / 10, `Compras ${k} botellas de ${dec(x / 10)} litros. ¿Cuántos litros son en total?`, `Multiplica ${x} · ${k} y pon la coma.`,
    `${x} · ${k} = ${x * k}; con un decimal: ${dec((x * k) / 10)} litros.`, [[x * k, "Falta la coma: el resultado tiene un decimal."]]];
}

function patrones(rng, level) {
  if (level === 0) {
    const [a, d] = [int(rng, 1, 9), int(rng, 2, 9)];
    const seq = Array.from({ length: 4 }, (_, i) => a + i * d);
    return [`${seq.join(", ")}, ?`, a + 4 * d, "¿Qué número sigue?", "🔎 ¿Cuánto aumenta cada vez?", `Cada vez se suma ${d}: ${seq[3]} + ${d} = ${a + 4 * d}.`,
      [[seq[3] + 1, `El salto es ${d}, no 1.`]]];
  }
  if (level === 1) {
    const [m, b, x] = [int(rng, 2, 5), int(rng, 1, 9), int(rng, 3, 12)];
    return [`Regla: · ${m} + ${b} con entrada ${x}`, m * x + b, `La regla es «multiplica por ${m} y suma ${b}». Si la entrada es ${x}, ¿cuál es la salida?`,
      `Primero ${x} · ${m}, después suma ${b}.`, `${x} · ${m} = ${m * x}; ${m * x} + ${b} = ${m * x + b}.`,
      [[m * x, `Te faltó sumar ${b}.`], [m * (x + b), `Primero se multiplica y después se suma ${b}.`]]];
  }
  if (level === 2) {
    const [m, b] = [int(rng, 2, 5), int(rng, 1, 5)];
    const x = int(rng, 8, 12);
    const row = (k) => `${k} → ${m * k + b}`;
    return [`Tabla ${row(1)}, ${row(2)}, ${row(3)}; ¿${x} → ?`, m * x + b,
      `La tabla tiene entrada y salida: ${row(1)}, ${row(2)}, ${row(3)}. ¿Qué salida tiene la entrada ${x}?`,
      `La salida sube ${m} cada vez: es ${m} · entrada + ${b}.`, `${m} · ${x} + ${b} = ${m * x + b}.`,
      [[m * 3 + b + m, `Sumaste ${m} una sola vez. La regla es ${m} · entrada + ${b}.`], [(m + b) * x, `La regla es ${m} · entrada + ${b}.`]]];
  }
  const n = int(rng, 4, 9);
  return [`Mesas: 1 → 4, 2 → 6, 3 → 8; ¿${n} → ?`, 2 * n + 2, `1 mesa tiene 4 sillas, 2 mesas juntas 6, 3 mesas 8. ¿Cuántas sillas tienen ${n} mesas juntas?`,
    "Cada mesa nueva suma 2 sillas.", `Cada mesa suma 2: ${n} mesas tienen 2 · ${n} + 2 = ${2 * n + 2} sillas.`,
    [[4 * n, "No son 4 sillas por mesa: al juntarlas, cada mesa nueva suma solo 2."]]];
}

function expresiones(rng, level) {
  if (level <= 1) {
    const n = int(rng, 2, 9);
    if (level === 0) {
      const [m, b] = [int(rng, 2, 5), int(rng, 1, 9)];
      return [`Si n = ${n}: ${m}n + ${b}`, m * n + b, `Reemplaza n por ${n} y calcula.`, `🔤 ${m}n es ${m} · n: ${m} · ${n}.`, `${m} · ${n} + ${b} = ${m * n} + ${b} = ${m * n + b}.`,
        [[Number(`${m}${n}`) + b, `${m}n no es «${m} y ${n} pegados». Es ${m} · ${n}.`], [m + n + b, `${m}n es ${m} por n, no ${m} más n.`]]];
    }
    const b = int(rng, 2, 9);
    return [`Si n = ${n}: n + ${b}`, n + b, `Juan tiene n láminas y Ana tiene n + ${b}. Si Juan tiene ${n}, ¿cuántas tiene Ana?`, `Reemplaza n por ${n}.`, `${n} + ${b} = ${n + b} láminas.`,
      [[n * b, `n + ${b} es sumar, no multiplicar.`]]];
  }
  const n = int(rng, 2, 12);
  if (level === 2) {
    const b = int(rng, 3, 12);
    return [`n + ${b} = ${n + b}`, n, `Un número más ${b} es ${n + b}. ¿Cuál es el número?`, `⚖️ Quita ${b} de los dos lados.`, `${n + b} − ${b} = ${n}. Comprobación: ${n} + ${b} = ${n + b}.`,
      [[n + 2 * b, `Sumaste ${b}. Para deshacer «+ ${b}», resta ${b}.`]]];
  }
  const b = int(rng, 1, 9);
  return [`2n + ${b} = ${2 * n + b}`, n, `El doble de un número, más ${b}, es ${2 * n + b}. ¿Cuál es el número?`, `Primero quita ${b}; después divide por 2.`,
    `${2 * n + b} − ${b} = ${2 * n}; ${2 * n} ÷ 2 = ${n}. Comprobación: 2 · ${n} + ${b} = ${2 * n + b}.`,
    [[2 * n, "Ese es el doble. Divide por 2."], [(2 * n + b) / 2 - b, `Primero quita el ${b} y después divide por 2.`]]];
}

function angulos(rng, level) {
  if (level === 0) {
    const a = 5 * int(rng, 5, 30);
    return [`Opuesto a ${a}°`, a, `Dos rectas se cruzan. Un ángulo mide ${a}°. ¿Cuánto mide el ángulo opuesto por el vértice?`, "📐 Los ángulos opuestos son iguales.",
      `Opuestos por el vértice: los dos miden ${a}°.`, [[180 - a, "Ese es el ángulo de al lado (suman 180°). El opuesto es igual."]]];
  }
  if (level === 1) {
    const a = 5 * int(rng, 4, 32);
    return [`${a}° + ? = 180°`, 180 - a, `Dos ángulos juntos forman una recta. Uno mide ${a}°. ¿Cuánto mide el otro?`, "Una recta mide 180°.", `180 − ${a} = ${180 - a}°.`,
      [[180 + a, "Sumaste. Juntos suman 180°."], [90 - a, "Usaste 90°. Una recta mide 180°."]]];
  }
  if (level === 2) {
    const a = 5 * int(rng, 6, 16);
    const b = 5 * int(rng, 6, 34 - a / 5);
    return [`Triángulo: ${a}°, ${b}° y ?`, 180 - a - b, `Un triángulo tiene ángulos de ${a}° y ${b}°. ¿Cuánto mide el tercero?`, "Los tres ángulos suman 180°.",
      `${a} + ${b} = ${a + b}; 180 − ${a + b} = ${180 - a - b}°.`, [[360 - a - b, "Usaste 360°, que es para cuadriláteros. En un triángulo suman 180°."], [a + b, "Esa es la suma de los dos. Resta de 180."]]];
  }
  const [a, b, c] = [5 * int(rng, 14, 22), 5 * int(rng, 14, 22), 5 * int(rng, 14, 22)];
  return [`Cuadrilátero: ${a}°, ${b}°, ${c}° y ?`, 360 - a - b - c, `Un cuadrilátero tiene ángulos de ${a}°, ${b}° y ${c}°. ¿Cuánto mide el cuarto?`,
    "Los cuatro ángulos suman 360°.", `${a} + ${b} + ${c} = ${a + b + c}; 360 − ${a + b + c} = ${360 - a - b - c}°.`,
    [[180 - a - b - c, "Usaste 180°, pero los cuadriláteros suman 360°."]]];
}

function areaSuperficie(rng, level) {
  if (level % 2 === 0) {
    const a = level === 0 ? int(rng, 2, 6) : int(rng, 5, 10);
    return [`Cubo de arista ${a} cm`, 6 * a * a, "Calcula el área de la superficie en cm².", `📦 6 caras iguales, cada una de ${a} · ${a}.`,
      `${a} · ${a} = ${a * a} cm²; 6 · ${a * a} = ${6 * a * a} cm².`, [[a ** 3, "Ese es el volumen. Para envolver, suma las 6 caras."], [a * a, "Esa es una sola cara. Son 6."]]];
  }
  const [x, y, z] = level === 1 ? [int(rng, 3, 6), int(rng, 2, 5), int(rng, 1, 4)] : [int(rng, 6, 12), int(rng, 3, 6), int(rng, 2, 5)];
  const half = x * y + x * z + y * z;
  return [`Caja de ${x} cm, ${y} cm y ${z} cm`, 2 * half,
    level === 1 ? "Calcula el área de la superficie en cm²." : `Quieres envolver un regalo en una caja de ${x} cm, ${y} cm y ${z} cm. ¿Cuántos cm² de papel necesitas como mínimo?`,
    `Tres pares de caras: ${x} · ${y}, ${x} · ${z} y ${y} · ${z}. Cada una va dos veces.`,
    `${x * y} + ${x * z} + ${y * z} = ${half}; ${half} · 2 = ${2 * half} cm².`, [[x * y * z, "Ese es el volumen. Para envolver, suma las 6 caras."], [half, "Contaste 3 caras. Cada una tiene su pareja."]]];
}

function graficos(rng, level) {
  if (level <= 1) {
    const [name, parts] = level === 0 ? ["la mitad", 2] : pick(rng, [["un cuarto", 4], ["un tercio", 3], ["un quinto", 5]]);
    const total = parts * int(rng, 4, 20);
    return [`${name[0].toUpperCase() + name.slice(1)} de ${total}`, total / parts, `En un gráfico circular de ${total} estudiantes, ${name} del círculo eligió fútbol. ¿Cuántos eligieron fútbol?`,
      `🥧 ${name[0].toUpperCase() + name.slice(1)} del círculo es dividir el total en ${parts}.`, `${total} ÷ ${parts} = ${total / parts} estudiantes.`,
      [[total, "Ese es el total. Divide en partes iguales."], ...(parts !== 2 ? [[total / 2, "Esa es la mitad."]] : [])]];
  }
  if (level === 2) {
    const b = int(rng, 4, 15);
    const a = b + int(rng, 1, 9);
    return [`Barras: ${a} y ${b}`, a - b, `En un gráfico de barras dobles, el 6°A tiene ${a} votos por fútbol y el 6°B tiene ${b}. ¿Cuántos votos más tiene el 6°A?`,
      "Resta las dos barras.", `${a} − ${b} = ${a - b} votos más.`, [[a + b, "Sumaste. «Cuántos más» es la diferencia."]]];
  }
  const values = shuffle(rng, [3, 5, 6, 8, 9, 11, 12, 14, 15, 17]).slice(0, 4);
  const max = Math.max(...values);
  const fruits = ["manzana", "plátano", "pera", "naranja"];
  return [`Barras: ${values.slice(0, 3).join(", ")} y ${values[3]}`, max,
    `Un gráfico de barras muestra las frutas favoritas: ${fruits.map((f, i) => `${f} ${values[i]}`).join(", ")}. ¿Cuántos votos tiene la barra más alta?`,
    "La barra más alta es el número mayor.", `La barra más alta tiene ${max} votos.`, [[Math.min(...values), "Esa es la barra más baja."]]];
}

// Lote 4: 7° Básico.

function potencias10(rng, level) {
  const k = int(rng, 2, 7);
  const zeros = "1" + "0".repeat(k);
  if (level === 0)
    return [`10${sup(k)}`, 10 ** k, "Calcula la potencia.", `🔟 El ${k} dice cuántos ceros van después del 1.`, `10${sup(k)} = ${pesos(10 ** k)} (${k} ceros).`,
      [[10 * k, `No es 10 · ${k}. Es un 1 con ${k} ceros.`], [10 + k, "No se suma. Es un 1 con ceros."]]];
  if (level === 1) {
    const a = int(rng, 2, 9);
    const j = int(rng, 2, 5);
    return [`${a} · 10${sup(j)}`, a * 10 ** j, "Calcula.", `Primero 10${sup(j)} = ${pesos(10 ** j)}. Después por ${a}.`, `${a} · ${pesos(10 ** j)} = ${pesos(a * 10 ** j)}.`,
      [[a * 10 * j, `10${sup(j)} no es ${10 * j}. Es ${pesos(10 ** j)}.`]]];
  }
  if (level === 2)
    return [`${pesos(Number(zeros))} = 10^?`, k, `¿A qué número hay que elevar 10 para obtener ${pesos(Number(zeros))}?`, "Cuenta los ceros.", `${pesos(Number(zeros))} tiene ${k} ceros: 10${sup(k)}.`,
      [[k + 1, "Contaste también el 1. Solo se cuentan los ceros."]]];
  const a = int(rng, 2, 9);
  const j = int(rng, 4, 8);
  return [`${pesos(a * 10 ** j)} = ${a} · 10^?`, j, `Escribe ${pesos(a * 10 ** j)} como ${a} · 10^?. ¿Cuál es el exponente?`, `${pesos(a * 10 ** j)} es ${a} por ${pesos(10 ** j)}.`,
    `${pesos(10 ** j)} = 10${sup(j)}, así que ${pesos(a * 10 ** j)} = ${a} · 10${sup(j)}.`, [[a, `El ${a} va adelante; el exponente cuenta los ceros.`], [j + 1, "Solo se cuentan los ceros."]]];
}

function inecuaciones(rng, level) {
  if (level === 0) {
    const [b, x] = [int(rng, 2, 9), int(rng, 1, 12)];
    return [`x + ${b} > ${x + b}`, x + 1, "¿Cuál es el menor número entero que cumple la inecuación?", `⚖️ Resta ${b} en los dos lados: x > ${x}.`,
      `x > ${x}. El ${x} no sirve (${x} + ${b} = ${x + b}, no es mayor). El menor entero es ${x + 1}.`, [[x, `${x} + ${b} = ${x + b}, que no es mayor que ${x + b}.`]]];
  }
  if (level === 1) {
    const [a, x] = [int(rng, 2, 6), int(rng, 2, 10)];
    return [`${a}x < ${a * x}`, x - 1, "¿Cuál es el mayor número entero que cumple la inecuación?", `Divide los dos lados por ${a}: x < ${x}.`,
      `x < ${x}. El ${x} no sirve (${a} · ${x} = ${a * x}, no es menor). El mayor entero es ${x - 1}.`, [[x, `${a} · ${x} = ${a * x}, que no es menor que ${a * x}.`]]];
  }
  if (level === 2) {
    const [b, x] = [int(rng, 2, 9), int(rng, 3, 15)];
    return [`x − ${b} ≥ ${x - b}`, x, "¿Cuál es el menor número entero que cumple la inecuación? (≥ es «mayor o igual»)", `Suma ${b} en los dos lados.`,
      `x ≥ ${x}. Como vale el igual, el ${x} sirve.`, [[x + 1, "≥ incluye el igual: el borde sirve."], [x - 2 * b, `Para deshacer «− ${b}» se suma ${b}.`]]];
  }
  const [price, n] = [pick(rng, [300, 400, 500, 600, 800]), int(rng, 3, 9)];
  const money = price * n + int(rng, 0, price / 100 - 1) * 100;
  return [`${price}x ≤ ${money}`, n, `Cada helado cuesta $${pesos(price)} y tienes $${pesos(money)}. ¿Cuántos helados puedes comprar como máximo?`, `Divide los dos lados por ${price}.`,
    `x ≤ ${pesos(money)} ÷ ${price}. Puedes comprar hasta ${n} helados.`, [[money - price, `Restaste. Divide por ${price}.`], [n + 1, `${n + 1} helados costarían $${pesos(price * (n + 1))}: no alcanza.`]]];
}

const POLY = { 5: "pentágono", 6: "hexágono", 8: "octágono", 10: "decágono", 12: "dodecágono" };

function angulosPoligonos(rng, level) {
  const n = pick(rng, level === 0 ? [5, 6, 8, 10] : [5, 6, 8, 10, 12]);
  const sum = (n - 2) * 180;
  if (level <= 1)
    return [`Suma de ángulos de un ${POLY[n]}`, sum, `¿Cuánto suman los ángulos interiores de un ${POLY[n]} (${n} lados)?`, `🔺 Desde una esquina se forman ${n} − 2 = ${n - 2} triángulos.`,
      `${n - 2} · 180 = ${pesos(sum)}°.`, [[n * 180, `Usaste ${n} triángulos. Son ${n} − 2 = ${n - 2}.`], [360, "Eso suman los cuadriláteros."]]];
  if (level === 2)
    return [`Ángulo de un ${POLY[n]} regular`, sum / n, `Un ${POLY[n]} regular tiene ${n} ángulos iguales. ¿Cuánto mide cada uno?`, `Primero la suma (${pesos(sum)}°), después reparte en ${n}.`,
      `${pesos(sum)} ÷ ${n} = ${sum / n}°.`, [[sum, `Esa es la suma de los ${n}. Reparte en ${n}.`], [360 / n, `Ese es el ángulo exterior (360 ÷ ${n}).`]]];
  return [`Ángulo exterior de un ${POLY[n]} regular`, 360 / n, `¿Cuánto mide cada ángulo exterior de un ${POLY[n]} regular (${n} lados)?`, "Los exteriores de cualquier polígono suman 360°.",
    `360 ÷ ${n} = ${360 / n}°.`, [[sum / n, `Ese es el interior. El exterior es 360 ÷ ${n}.`]]];
}

function areaTrapecio(rng, level) {
  const unit = level >= 2 ? "m" : "cm";
  let b = int(rng, 2, 9);
  const B = b + int(rng, 2, 8);
  const h = int(rng, 2, 9);
  if (((B + b) * h) % 2) b += 1;
  if (b >= B) return areaTrapecio(rng, level);
  const area = ((B + b) * h) / 2;
  return [`Trapecio: bases ${B} ${unit} y ${b} ${unit}, altura ${h} ${unit}`, area,
    level === 3 ? `Un jardín tiene forma de trapecio con bases de ${B} m y ${b} m, y ${h} m de altura. ¿Cuántos m² tiene?` : `Calcula el área en ${unit}².`,
    "🔁 Suma las bases, multiplica por la altura y divide por 2.", `(${B} + ${b}) · ${h} ÷ 2 = ${(B + b) * h} ÷ 2 = ${area} ${unit}².`,
    [[(B + b) * h, "Falta dividir por 2: dos trapecios forman el paralelogramo."], [B * b * h, "Primero suma las bases."]]];
}

function planoCartesiano(rng, level) {
  const [x, y] = [int(rng, 1, 9), int(rng, 1, 9)];
  if (level === 0) {
    const askX = rng() < 0.5;
    return [`Punto (${x}, ${y}): ¿${askX ? "x" : "y"}?`, askX ? x : y, `En el punto (${x}, ${y}), ¿cuánto se ${askX ? "camina a la derecha" : "sube"}?`,
      "📍 El primer número es lo que caminas; el segundo, lo que subes.", `En (${x}, ${y}) se caminan ${x} a la derecha y se suben ${y}.`,
      [[askX ? y : x, "Ese es el otro número. Primero se camina, después se sube."]]];
  }
  const [a, b] = level === 1 ? [int(rng, 1, 6), int(rng, 1, 6)] : [nonZero(rng, -5, 5), nonZero(rng, -5, 5)];
  if (level <= 2) {
    const askX = level === 1 || rng() < 0.5;
    const v = askX ? x + a : y + b;
    return [`(${x}, ${y}) + vector (${num(a)}, ${num(b)}): ¿${askX ? "x" : "y"}?`, v,
      `Mueves el punto (${x}, ${y}) con el vector (${num(a)}, ${num(b)}). ¿Cuál es la nueva coordenada ${askX ? "x" : "y"}?`,
      askX ? `Suma el primer número del vector a la x: ${x} + ${paren(a)}.` : `Suma el segundo número del vector a la y: ${y} + ${paren(b)}.`,
      `El punto llega a (${num(x + a)}, ${num(y + b)}).`, [[askX ? y + b : x + a, "Esa es la otra coordenada."], [askX ? x - a : y - b, "Se suma el vector, no se resta."]]];
  }
  const x2 = x + int(rng, 2, 8);
  return [`De (${x}, ${y}) a (${x2}, ${y})`, x2 - x, `En un mapa, la casa está en (${x}, ${y}) y el colegio en (${x2}, ${y}). ¿Cuántas cuadras hay de una a otra?`,
    "Están a la misma altura: compara las x.", `${x2} − ${x} = ${x2 - x} cuadras.`, [[x2 + x, "Sumaste. La distancia es la diferencia."]]];
}

function frecuencias(rng, level) {
  if (level === 2) {
    const f = [int(rng, 2, 9), int(rng, 2, 12), int(rng, 2, 15)];
    return [`Frecuencias ${f[0]}, ${f[1]}, ${f[2]}: total`, f[0] + f[1] + f[2], `En una tabla, las frecuencias son ${f[0]} (a pie), ${f[1]} (auto) y ${f[2]} (bus). ¿Cuántos estudiantes hay en total?`,
      "Suma todas las frecuencias.", `${f.join(" + ")} = ${f[0] + f[1] + f[2]}.`, [[Math.max(...f), "Esa es la mayor. El total es la suma."]]];
  }
  // Totales que dividen a 100: el porcentaje es entero.
  const total = pick(rng, [10, 20, 25, 50]);
  const part = int(rng, 1, total - 1);
  const pct = (part * 100) / total;
  if (level === 0)
    return [`Bus: ${part} de ${total}`, part / total, `De ${total} estudiantes, ${part} llegan en bus. ¿Cuál es la frecuencia relativa? Responde como decimal o fracción.`,
      "📋 Divide las veces por el total.", `${part} ÷ ${total} = ${dec(part / total)}.`, [[part, "Esa es la frecuencia absoluta."], [total / part, "Dividiste al revés."]]];
  return [`${level === 1 ? "Bus" : "Auto"}: ${part} de ${total}, en %`, pct, `De ${total} personas, ${part} viajan en ${level === 1 ? "bus" : "auto"}. ¿Qué porcentaje es?`,
    `${part} ÷ ${total} y después · 100.`, `${part} ÷ ${total} = ${dec(part / total)} = ${dec(pct)} %.`, [[part, "Ese es el número de personas."]]];
}

function probabilidadTeorica(rng, level) {
  if (level === 0) {
    const face = int(rng, 1, 6);
    return [`Dado: sacar ${face}`, 1 / 6, `Lanzas un dado. ¿Cuál es la probabilidad de sacar un ${face}? Responde como fracción.`, "🎲 Casos favorables: 1. Casos posibles: 6.",
      "1 caso favorable de 6: 1/6.", [[face, "La probabilidad es una fracción: casos favorables ÷ posibles."]]];
  }
  if (level === 1) {
    const [name, cases] = pick(rng, [["un número par", [2, 4, 6]], ["un número impar", [1, 3, 5]], ["un número mayor que 4", [5, 6]], ["un número menor que 3", [1, 2]], ["un múltiplo de 3", [3, 6]]]);
    return [`Dado: sacar ${name}`, cases.length / 6, `Lanzas un dado. ¿Cuál es la probabilidad de sacar ${name}?`, `Casos favorables: ${cases.join(", ")}.`,
      `${cases.length} casos de 6: ${cases.length}/6.`, [[cases.length, "Esos son los casos favorables. Divide por 6."]]];
  }
  const [a, b] = [int(rng, 1, 7), int(rng, 1, 7)];
  return [`Bolsa: ${a} rojas y ${b} azules`, a / (a + b), `Una bolsa tiene ${a} bolitas rojas y ${b} azules. ¿Cuál es la probabilidad de sacar una roja?`,
    "Casos posibles: todas las bolitas.", `${a} rojas de ${a + b} bolitas: ${a}/${a + b}.`, [[a / b, "Dividiste rojas por azules. Se divide por el total."]]];
}

function muestreo(rng, level) {
  if (level === 1) {
    const p = 5 * int(rng, 2, 18);
    return [`Muestra: ${p} de 100`, p, `En una muestra de 100 personas, ${p} prefieren el té. ¿Qué porcentaje prefiere té?`, "De 100, el número ya es el porcentaje.",
      `${p} de 100 = ${p} %.`, [[p / 100, `Eso es la fracción; en porcentaje es ${p}.`]]];
  }
  if (level === 2) {
    const p = 10 * int(rng, 1, 9);
    const N = 1000 * int(rng, 1, 5);
    return [`Muestra: ${p} % de ${N}`, (p * N) / 100, `Si el ${p} % de una muestra prefiere té, ¿cuántos de ${pesos(N)} personas lo preferirían aproximadamente?`, `${p} % es ${p} de cada 100.`,
      `${pesos(N)} · ${dec(p / 100)} = ${pesos((p * N) / 100)}.`, [[(p * N) / 1000, `Eso sería el ${dec(p / 10)} %.`]]];
  }
  const k = pick(rng, [2, 4, 5, 10]);
  const n = k * int(rng, 4, 10);
  const yes = n / k;
  const N = n * int(rng, 2, 12);
  return [`Muestra: ${yes} de ${n}; colegio de ${N}`, N / k,
    `En una muestra de ${n} estudiantes, ${yes} usan lentes. Si el colegio tiene ${N} estudiantes, ¿cuántos usarían lentes aproximadamente?`,
    `🥄 ${yes} de ${n} es 1 de cada ${k}.`, `${yes} ÷ ${n} = 1/${k}; ${N} ÷ ${k} = ${N / k}.`, [[N - n + yes, `Sumaste o restaste. Usa la proporción: 1 de cada ${k}.`]]];
}

function proporcionInversa(rng, level) {
  const contexts = [
    (a, t, b) => [`${a} pintores, ${t} días; ${b} pintores`, `${a} pintores tardan ${t} días en pintar una casa. ¿Cuántos días tardan ${b} pintores?`, "días"],
    (a, t, b) => [`${a} amigos, ${t} trozos; ${b} amigos`, `${a} amigos se reparten una pizza y cada uno recibe ${t} trozos. Si fueran ${b} amigos, ¿cuántos trozos recibiría cada uno?`, "trozos"],
    (a, t, b) => [`${a} llaves, ${t} horas; ${b} llaves`, `${a} llaves llenan un estanque en ${t} horas. ¿Cuántas horas tardan ${b} llaves?`, "horas"],
  ];
  // La pizza tiene 18, 20 o 24 trozos (la de 12 es la del ejemplo); lo demás,
  // un total múltiplo de las dos cantidades.
  const pizza = pick(rng, [[18, [2, 3, 6, 9]], [20, [2, 4, 5, 10]], [24, [2, 3, 4, 6, 8]]]);
  const [a, b] = level === 1 ? shuffle(rng, pizza[1]).slice(0, 2) : (() => {
    const first = int(rng, 2, 6);
    return [first, level === 0 ? 2 * first : pick(rng, [2, 3, 4, 6, 8, 12].filter((v) => v !== first))];
  })();
  const total = level === 1 ? pizza[0] : a * b * int(rng, 1, 3);
  const t = total / a;
  const [expr, prompt, unit] = contexts[level % 3](a, t, b);
  return [expr, total / b, prompt, `🔄 El total se mantiene: ${a} · ${t} = ${total}.`, `${a} · ${t} = ${total}; ${total} ÷ ${b} = ${total / b} ${unit}.`,
    [[(t * b) / a, "Con más, se tarda menos (y con menos, más). El producto se mantiene."], [t + b - a, "No se suma ni se resta: el producto se mantiene."]]];
}

// Lote 5: 8° Básico.

function enterosMult(rng, level) {
  const [a, b] = [int(rng, 2, 9), int(rng, 2, 9)];
  const sign = (n) => (n < 0 ? "negativo" : "positivo");
  if (level === 0 || level === 1) {
    const [x, y] = level === 0 ? (rng() < 0.5 ? [-a, b] : [a, -b]) : [-a, -b];
    return [`${paren(x)} · ${paren(y)}`, x * y, "Multiplica.", level === 0 ? "➖➕ Signos distintos: el resultado es negativo." : "Signos iguales: el resultado es positivo.",
      `${a} · ${b} = ${a * b}; signos ${level === 0 ? "distintos" : "iguales"}: ${num(x * y)}.`, [[-x * y, `El resultado es ${sign(x * y)}.`], [x + y, "Sumaste. Es multiplicar."]]];
  }
  if (level === 2) {
    const [x, y] = rng() < 0.5 ? [-a * b, b] : [-a * b, -b];
    return [`${paren(x)} ÷ ${paren(y)}`, x / y, "Divide.", y < 0 ? "Signos iguales: positivo." : "Signos distintos: negativo.",
      `${a * b} ÷ ${b} = ${a}; signos ${y < 0 ? "iguales" : "distintos"}: ${num(x / y)}.`, [[-x / y, `El resultado es ${sign(x / y)}.`]]];
  }
  const c = int(rng, 2, 5);
  const negs = int(rng, 1, 3);
  const f = [a, b, c].map((v, i) => (i < negs ? -v : v));
  const r = f[0] * f[1] * f[2];
  return [f.map(paren).join(" · "), r, "Multiplica los tres.", `Ve de a dos: primero ${paren(f[0])} · ${paren(f[1])}.`,
    `${paren(f[0])} · ${paren(f[1])} = ${num(f[0] * f[1])}; ${num(f[0] * f[1])} · ${paren(f[2])} = ${num(r)}.`,
    [[-r, `Cuenta los signos menos: ${negs}. ${negs % 2 ? "Uno queda sin pareja: negativo." : "Se cancelan de a dos: positivo."}`]]];
}

function racionalesMult(rng, level) {
  if (level === 0 || level === 2) {
    const [b, d] = [int(rng, 2, 5), int(rng, 2, 6)];
    const [a, c] = [int(rng, 1, b - 1), int(rng, 1, d - 1)];
    const s1 = -1;
    const s2 = level === 2 ? -1 : 1;
    const r = (s1 * s2 * a * c) / (b * d);
    const f2 = `${s2 < 0 ? "(−" : ""}${frac(c, d)}${s2 < 0 ? ")" : ""}`;
    return [`−${frac(a, b)} · ${f2}`, r, "Multiplica. Responde como fracción.", `Arriba por arriba, abajo por abajo, y signos ${s2 < 0 ? "iguales" : "distintos"}.`,
      `${a} · ${c} = ${a * c}, ${b} · ${d} = ${b * d}; signos ${s2 < 0 ? "iguales" : "distintos"}: ${r < 0 ? "−" : ""}${a * c}/${b * d}.`,
      [[-r, `El resultado es ${r < 0 ? "negativo" : "positivo"}.`]]];
  }
  if (level === 1) {
    const k = 2 * int(rng, 1, 9);
    return [`−0,5 · (−${k})`, k / 2, "Multiplica.", "0,5 es la mitad. Y menos por menos…", `La mitad de ${k} es ${k / 2}; signos iguales: +${k / 2}.`, [[-k / 2, "Menos por menos da más."]]];
  }
  const [step, hours] = [pick(rng, [0.5, 1.5, 2.5, 3.5]), int(rng, 2, 6)];
  return [`−${dec(step)} · ${hours}`, -step * hours, `La temperatura baja ${dec(step)} °C cada hora. ¿Cuánto cambia en ${hours} horas?`, `Baja: es un número negativo, −${dec(step)}.`,
    `−${dec(step)} · ${hours} = ${num(-step * hours).replace(".", ",")} °C.`, [[step * hours, "La temperatura baja: el cambio es negativo."]]];
}

function variacionPorcentual(rng, level) {
  const price = 1000 * int(rng, 2, 20);
  const p = pick(rng, [10, 20, 25, 30, 40, 50]);
  const delta = (price * p) / 100;
  if (level === 0)
    return [`$${pesos(price)} con ${p} % de descuento`, price - delta, "¿Cuánto pagas?", `🏷️ El ${p} % de ${pesos(price)} es ${pesos(delta)}. Réstalo.`,
      `${pesos(price)} − ${pesos(delta)} = $${pesos(price - delta)}.`, [[delta, "Ese es el descuento. Pagas lo que queda."], [price + delta, "Es descuento: se resta."]]];
  if (level === 1)
    return [`$${pesos(price)} con ${p} % de aumento`, price + delta, `Un producto de $${pesos(price)} sube un ${p} %. ¿Cuánto cuesta ahora?`, `El ${p} % de ${pesos(price)} es ${pesos(delta)}. Súmalo.`,
      `${pesos(price)} + ${pesos(delta)} = $${pesos(price + delta)}.`, [[delta, "Ese es el aumento. Súmalo al precio."], [price - delta, "Es aumento: se suma."]]];
  if (level === 2) {
    // Cantidades cuyo 10, 20, 25 y 50 % es entero.
    const before = pick(rng, [20, 40, 80, 100, 200]);
    const pct = pick(rng, [10, 20, 25, 50]);
    const up = (before * pct) / 100;
    return [`De ${before} a ${before + up}: ¿% de aumento?`, pct, `Un club tenía ${before} socios y ahora tiene ${before + up}. ¿En qué porcentaje aumentó?`,
      `Aumentó ${up}. ¿Qué porcentaje es ${up} de ${before}?`, `${up} ÷ ${before} = ${dec(pct / 100)} = ${pct} %.`,
      [[up, "Ese es el aumento en socios. Pásalo a porcentaje."], [Math.round((up * 100) / (before + up) * 100) / 100, "Comparaste con el número nuevo. Se compara con lo que había antes."]]];
  }
  const q = pick(rng, [5, 15, 35, 45]);
  const pay = (price * (100 - q)) / 100;
  return [`$${pesos(price)} · ${dec((100 - q) / 100)}`, pay, `Algo de $${pesos(price)} tiene ${q} % de descuento. ¿Cuánto pagas? (Pagas el ${100 - q} %.)`, `Multiplica por ${dec((100 - q) / 100)}.`,
    `${pesos(price)} · ${dec((100 - q) / 100)} = $${pesos(pay)}.`, [[price - pay, "Ese es el descuento. Pagas el resto."]]];
}

function algebraProducto(rng, level) {
  const [a, b] = [int(rng, 1, 9), int(rng, 1, 9)];
  if (level === 0) {
    const k = int(rng, 2, 9);
    return [`${k}(x + ${a}) = ${k}x + ?`, k * a, "Multiplica. ¿Qué número va en lugar de «?»?", `🟦 El ${k} multiplica a cada parte del paréntesis.`, `${k} · ${a} = ${k * a}: ${k}x + ${k * a}.`,
      [[a, `Falta multiplicar el ${a} por ${k}.`], [k + a, `Sumaste. Es ${k} · ${a}.`]]];
  }
  if (level === 1)
    return [`(x + ${a})(x + ${b}) = x² + ?x + ${a * b}`, a + b, "Multiplica. ¿Cuánto vale el número que va delante de x?", `Las partes del medio son ${b}x y ${a}x.`,
      `${b}x + ${a}x = ${a + b}x.`, [[a * b, "Ese es el último término. El del medio es la suma."]]];
  if (level === 2) {
    const k = int(rng, 2, 6);
    const [m, c] = [int(rng, 1, 5), int(rng, 1, 9)];
    return [`${k * m}x + ${k * c} = ${k}(${coef(m)} + ?)`, c, "Factoriza. ¿Qué número va en lugar de «?»?", `Divide ${k * c} por ${k}.`,
      `${k * c} ÷ ${k} = ${c}: ${k}(${coef(m)} + ${c}).`, [[k * c, `Hay que sacar el ${k} también del ${k * c}.`]]];
  }
  return [`(x + ${a})(x + ${b}) = x² + ${a + b}x + ?`, a * b, "Multiplica. ¿Cuál es el último número?", "Multiplica los dos números de los paréntesis.",
    `${a} · ${b} = ${a * b}.`, [[a + b, `Sumaste. El último número es ${a} · ${b}.`]]];
}

function isometrias(rng, level) {
  const [x, y] = [nonZero(rng, -7, 7), nonZero(rng, -7, 7)];
  const pt = `(${num(x)}, ${num(y)})`;
  if (level === 0)
    return [`${pt} reflejado en el eje y: ¿x?`, -x, `Reflejas el punto ${pt} en el eje y, como en un espejo. ¿Cuál es la nueva x?`, "🪞 En el eje y, la x cambia de signo.",
      `${pt} → (${num(-x)}, ${num(y)}).`, [[x, "En el espejo del eje y, la x cambia de signo."], [-y, "Cambiaste la y. En el eje y cambia la x."]]];
  if (level === 1)
    return [`${pt} reflejado en el eje x: ¿y?`, -y, `Reflejas el punto ${pt} en el eje x. ¿Cuál es la nueva y?`, "En el eje x, la y cambia de signo.",
      `${pt} → (${num(x)}, ${num(-y)}).`, [[y, "En el espejo del eje x, la y cambia de signo."], [-x, "Cambiaste la x. En el eje x cambia la y."]]];
  if (level === 2) {
    const askX = rng() < 0.5;
    return [`${pt} rotado 180°: ¿${askX ? "x" : "y"}?`, askX ? -x : -y, `Rotas el punto ${pt} media vuelta (180°) alrededor del origen. ¿Cuál es la nueva ${askX ? "x" : "y"}?`,
      "Media vuelta cambia el signo de las dos coordenadas.", `${pt} → (${num(-x)}, ${num(-y)}).`, [[askX ? x : y, "Media vuelta cambia los dos signos."]]];
  }
  const [a, b] = [nonZero(rng, -5, 5), nonZero(rng, -5, 5)];
  return [`${pt} trasladado con (${num(a)}, ${num(b)}): ¿y?`, y + b, `Trasladas el punto ${pt} con el vector (${num(a)}, ${num(b)}). ¿Cuál es la nueva y?`,
    "Suma el segundo número del vector a la y.", `${num(y)} + ${paren(b)} = ${num(y + b)}. El punto llega a (${num(x + a)}, ${num(y + b)}).`,
    [[y - b, "Se suma el vector, no se resta."], [x + a, "Esa es la nueva x."]]];
}

function cuartiles(rng, level) {
  if (level === 3) {
    const [p, n] = [pick(rng, [10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), pick(rng, [100, 200, 300, 400])];
    return [`Percentil ${p} de ${n}`, (p * n) / 100, `En una prueba de ${n} estudiantes, Ana quedó en el percentil ${p}. ¿Cuántos estudiantes sacaron menos que ella, aproximadamente?`,
      `El percentil ${p} supera al ${p} % del grupo.`, `${p} % de ${n} = ${(p * n) / 100} estudiantes.`, [[p, `${p} es el percentil, no la cantidad.`], [n - (p * n) / 100, "Esos quedaron sobre ella."]]];
  }
  const data = shuffle(rng, Array.from({ length: 20 }, (_, i) => i + 1)).slice(0, 7).sort((a, b) => a - b);
  const [k, name, hint] = [
    [3, "el cuartil 2 (la mediana)", "Los datos ya están ordenados: busca el del medio."],
    [1, "el cuartil 1", "Toma la mitad de abajo (los 3 primeros) y busca su mediana."],
    [5, "el cuartil 3", "Toma la mitad de arriba (los 3 últimos) y busca su mediana."],
  ][level];
  return [`Q${level === 0 ? 2 : level === 1 ? 1 : 3} de ${data.join(", ")}`, data[k], `¿Cuál es ${name}?`, `📏 ${hint}`,
    `Ordenados: ${data.join(", ")}. ${name[0].toUpperCase() + name.slice(1)} es ${data[k]}.`,
    [[data[3], "Esa es la mediana (Q2)."], [level === 1 ? data[0] : data[6], "Ese es un extremo, no el cuartil."]]];
}

// Lote 6: 1° Medio.

const PI = 3.14;
// Redondea a centésimas para evitar errores de coma flotante con π = 3,14.
const cents = (n) => Math.round(n * 100) / 100;

function racionalesOperatoria(rng, level) {
  if (level === 0) {
    const [d, txt] = pick(rng, [[0.5, "0,5"], [0.25, "0,25"], [0.75, "0,75"]]);
    const k = pick(rng, [2, 4, 8].filter((v) => v !== 2 || d === 0.5));
    const a = int(rng, 1, k - 1);
    return [`${txt} + ${frac(a, k)}`, d + a / k, "Calcula. Puedes responder como fracción o decimal.", `🔁 Pasa ${txt} a fracción.`,
      `${txt} = ${d * 4}/4; ${txt} + ${frac(a, k)} = ${dec(d + a / k)}.`, []];
  }
  if (level === 1) {
    const a = int(rng, 2, 5), b = pick(rng, [2, 3, 4, 5, 6].filter((v) => v !== a));
    const g = gcd(b + 2, 2 * b);
    return [`1/2 + 1/${a} · ${a}/${b}`, 0.5 + 1 / b, "Calcula respetando el orden de las operaciones.", `Primero la multiplicación: 1/${a} · ${a}/${b}.`,
      `1/${a} · ${a}/${b} = ${a}/${a * b} = 1/${b}; 1/2 + 1/${b} = ${b}/${2 * b} + 2/${2 * b} = ${frac((b + 2) / g, (2 * b) / g)}.`, [[(0.5 + 1 / a) * (a / b), "Sumaste antes de multiplicar."]]];
  }
  if (level === 2) {
    const [b, k] = [int(rng, 2, 4), int(rng, 1, 4)];
    const m = b * b * k;
    return [`(1/${b})² · ${m}`, k, "Calcula.", `Primero la potencia: (1/${b})² = 1/${b * b}.`, `1/${b * b} · ${m} = ${k}.`,
      [[(2 * m) / b, "Elevar al cuadrado no es multiplicar por 2."], [m / b, `(1/${b})² es 1/${b * b}, no 1/${b}.`]]];
  }
  const [num_, den] = pick(rng, [[3, 4], [1, 4], [1, 2], [2, 5], [3, 5]]);
  const tenths = den * int(rng, 1, 6);
  return [`${num_}/${den} de ${dec(tenths / 10)}`, cents((num_ * tenths) / den / 10), `Una botella tiene ${dec(tenths / 10)} litros y tomas ${num_}/${den}. ¿Cuántos litros tomaste?`,
    `«de» es multiplicar: ${num_}/${den} · ${dec(tenths / 10)}.`, num_ === 1 ? `${dec(tenths / 10)} ÷ ${den} = ${dec(cents((num_ * tenths) / den / 10))} litros.` : `${dec(tenths / 10)} ÷ ${den} = ${dec(tenths / den / 10)}; · ${num_} = ${dec(cents((num_ * tenths) / den / 10))} litros.`,
    [[cents(tenths / den / 10), `Ese es 1/${den}.`]]];
}

function crecimientoExponencial(rng, level) {
  if (level === 0) {
    const [a, n] = [int(rng, 2, 6), int(rng, 2, 5)];
    return [`${a} · 2${sup(n)}`, a * 2 ** n, `Hay ${a} bacterias y se duplican cada hora. ¿Cuántas hay después de ${n} horas?`, `📈 Se multiplica por 2, ${n} veces.`,
      Array.from({ length: n + 1 }, (_, i) => a * 2 ** i).join(" → ") + ".", [[a + 2 * n, "Se duplica: se multiplica por 2, no se suma."], [a * 2 * n, `2${sup(n)} no es 2 · ${n}.`]]];
  }
  if (level === 1) {
    const [b, n] = [pick(rng, [2, 3]), int(rng, 3, 5)];
    return [`${b}${sup(n)}`, b ** n, `Una cadena de mensajes: cada persona lo manda a ${b} nuevas. ¿Cuántas personas nuevas lo reciben en el paso ${n}?`,
      `${b} multiplicado ${n} veces.`, `${b}${sup(n)} = ${b ** n}.`, [[b * n, `No es ${b} · ${n}. Es ${b} multiplicado ${n} veces.`]]];
  }
  if (level === 2) {
    const n = int(rng, 2, 4);
    const start = 2 ** n * int(rng, 5, 50);
    return [`${start} · (1/2)${sup(n)}`, start / 2 ** n, `Un remedio se reduce a la mitad cada 6 horas. Si hay ${start} mg, ¿cuánto queda después de ${n} mitades?`,
      `${start} → ${start / 2} → …`, Array.from({ length: n + 1 }, (_, i) => start / 2 ** i).join(" → ") + " mg.",
      [[start / 2 ** (n - 1), "Te faltó una mitad."], [start / (2 * n), `No se divide por ${2 * n}: se parte por la mitad ${n} veces.`]]];
  }
  const p = 1000 * int(rng, 1, 5);
  return [`${p} · 1,1²`, cents(p * 1.21), `Tienes $${pesos(p)} y cada año aumenta un 10 % (se multiplica por 1,1). ¿Cuánto tienes después de 2 años?`,
    `${pesos(p)} · 1,1 = ${pesos(p * 1.1)}; y otra vez · 1,1.`, `${pesos(p)} → ${pesos(cents(p * 1.1))} → ${pesos(cents(p * 1.21))}.`, [[p * 1.2, "El segundo año el 10 % es del monto nuevo, no del inicial."]]];
}

function funcionDosVariables(rng, level) {
  if (level <= 1) {
    const [a, b] = level === 0 ? [pick(rng, [1500, 2000, 2500, 3000]), pick(rng, [500, 1000, 1500])] : [int(rng, 2, 9), int(rng, 2, 9)];
    let [x, y] = [int(rng, 1, 5), int(rng, 1, 5)];
    if (x === y) y += 1;
    const v = a * x + b * y;
    return [`f(${x}, ${y}) con f(x, y) = ${a}x + ${b}y`, v,
      level === 0 ? `Entradas: adulto $${pesos(a)} (x), niño $${pesos(b)} (y). ¿Cuánto pagan ${x} adultos y ${y} niños?` : `Calcula f(${x}, ${y}).`,
      `🎟️ Reemplaza x por ${x} e y por ${y}.`, `${a} · ${x} + ${b} · ${y} = ${a * x} + ${b * y} = ${v}.`, [[a * y + b * x, "Cruzaste los valores: x va con el primer número."]]];
  }
  const [a, b] = level === 2 ? [int(rng, 2, 5), int(rng, 2, 5)] : [pick(rng, [400, 500, 600]), pick(rng, [200, 300])];
  const [x, y] = [int(rng, 1, 6), int(rng, 1, 6)];
  const c = a * x + b * y;
  return [`${a}x + ${b}y = ${c} con x = ${x}`, y,
    level === 2 ? `Si ${a}x + ${b}y = ${c} y x = ${x}, ¿cuánto vale y?` : `Empanadas a $${a} (x) y bebidas a $${b} (y). Pagaste $${pesos(c)} y compraste ${x} empanadas. ¿Cuántas bebidas compraste?`,
    `Reemplaza x: ${a * x} + ${b}y = ${c}.`, `${b}y = ${c - a * x}; y = ${y}.`, [[b * y, `Ese es ${b}y. Divide por ${b}.`]]];
}

const SECTOR = { 60: ["un sexto", 6], 90: ["un cuarto", 4], 120: ["un tercio", 3], 180: ["la mitad", 2] };

function sectoresCirculares(rng, level) {
  const angle = pick(rng, level === 0 ? [90, 180] : [60, 90, 120, 180]);
  const [name, parts] = SECTOR[angle];
  if (level === 1)
    return [`¿Qué parte del círculo es ${angle}°?`, angle / 360, `¿Qué fracción del círculo es un sector de ${angle}°? Responde como fracción.`, "Un círculo completo tiene 360°.",
      `${angle} ÷ 360 = 1/${parts}.`, [[360 / angle, "Dividiste al revés."]]];
  // Radios con resultado exacto en centésimas: π · r² ÷ partes y 2 · π · r ÷ partes.
  const radii = level === 3 ? { 2: [1, 2, 3, 5], 3: [3, 6, 9], 4: [2, 4, 6, 10], 6: [3, 6, 9] } : { 2: [1, 2, 3, 4, 5], 3: [3, 6], 4: [2, 4, 6], 6: [6] };
  const r = pick(rng, radii[parts]);
  if (level === 3)
    return [`Arco de ${angle}°, radio ${r} cm`, cents((2 * PI * r) / parts), `¿Cuánto mide el borde curvo (el arco) de un sector de ${angle}° y radio ${r} cm? Usa π = 3,14.`,
      `El borde completo mide 2 · π · r. Toma ${name}.`, `2 · 3,14 · ${r} = ${dec(cents(2 * PI * r))}; ${name} es ${dec(cents((2 * PI * r) / parts))} cm.`,
      [[cents(2 * PI * r), "Ese es el borde completo."], [cents((PI * r * r) / parts), "Esa es el área. El arco es el borde."]]];
  return [`Sector de ${angle}°, radio ${r} cm`, cents((PI * r * r) / parts), "Calcula el área del sector en cm². Usa π = 3,14.", `🍕 ${angle}° es ${name} del círculo.`,
    `3,14 · ${r} · ${r} = ${dec(cents(PI * r * r))}; ${name} es ${dec(cents((PI * r * r) / parts))} cm².`, [[cents(PI * r * r), "Ese es el círculo completo."]]];
}

function cono(rng, level) {
  if (level === 1) {
    const v = 3 * int(rng, 5, 40);
    return [`Cilindro de ${v} cm³`, v / 3, `Un cilindro tiene ${v} cm³. ¿Cuál es el volumen de un cono con la misma base y la misma altura?`, "Tres conos llenan el cilindro.",
      `${v} ÷ 3 = ${v / 3} cm³.`, [[v / 2, "No es la mitad: es un tercio."], [v * 3, "El cono es más chico."]]];
  }
  const r = int(rng, 1, 4);
  const h = 3 * int(rng, 1, 4);
  const cyl = cents(PI * r * r * h);
  return [`Cono: radio ${r} cm, altura ${h} cm`, cents(cyl / 3), level === 3 ? `Un cono de helado tiene radio ${r} cm y altura ${h} cm. ¿Cuántos cm³ caben? Usa π = 3,14.` : "Calcula el volumen en cm³. Usa π = 3,14.",
    "🍦 Calcula el cilindro y divide en 3.", `3,14 · ${r} · ${r} · ${h} = ${dec(cyl)}; ÷ 3 = ${dec(cents(cyl / 3))} cm³.`, [[cyl, "Ese es el cilindro. El cono es un tercio."]]];
}

function homotecia(rng, level) {
  if (level === 0 || level === 2) {
    const [l, k] = level === 0 ? [int(rng, 2, 9), int(rng, 2, 5)] : [2 * int(rng, 2, 10), 0.5];
    return [`Segmento de ${l} cm, k = ${k === 0.5 ? "1/2" : k}`, l * k, `Un segmento mide ${l} cm. Le aplicas una homotecia de razón ${k === 0.5 ? "1/2" : k}. ¿Cuánto mide ahora?`,
      k === 0.5 ? "k = 1/2 es la mitad." : `🔦 k = ${k}: todo se multiplica por ${k}.`, `${l} · ${k === 0.5 ? "1/2" : k} = ${l * k} cm.`,
      [[k === 0.5 ? l * 2 : l + k, k === 0.5 ? "k = 1/2 achica." : "La homotecia multiplica, no suma."]]];
  }
  if (level === 1) {
    const [x, y, k] = [int(rng, 1, 6), int(rng, 1, 6), int(rng, 2, 4)];
    return [`(${x}, ${y}) con k = ${k}: ¿y?`, y * k, `Aplicas una homotecia desde el origen con k = ${k} al punto (${x}, ${y}). ¿Cuál es la nueva y?`, `Multiplica cada coordenada por ${k}.`,
      `(${x}, ${y}) → (${x * k}, ${y * k}).`, [[y + k, "Se multiplica, no se suma."], [x * k, "Esa es la nueva x."]]];
  }
  const [a, k] = [int(rng, 2, 6), int(rng, 2, 6)];
  return [`De ${a} cm a ${a * k} cm: ¿k?`, k, `Un dibujo de ${a} cm se proyecta y mide ${a * k} cm. ¿Cuál es la razón k?`, `¿Por cuánto se multiplicó ${a}?`,
    `${a * k} ÷ ${a} = ${k}.`, [[a * k - a, "Restaste. k es cuántas veces."]]];
}

function tales(rng, level) {
  const [a, k] = [int(rng, 2, 6), int(rng, 2, 4)];
  const c = int(rng, 2, 9);
  if (level <= 1)
    return [`${a}/${a * k} = ${c}/x`, c * k, level === 0 ? `Tres paralelas cortan dos rectas. En una, los trozos miden ${a} y ${a * k}. En la otra, el primero mide ${c}. ¿Cuánto mide el segundo?` : `Encuentra x en la proporción de Tales ${a}/${a * k} = ${c}/x.`,
      `📐 ${a * k} es ${k} veces ${a}. El otro trozo también.`, `x = ${c} · ${k} = ${c * k}.`, [[c + a * k - a, "Sumaste. Es proporción: se multiplica."]]];
  if (level === 2)
    return [`${c}/x = ${c * k}/${a * k}`, a, `Encuentra x en ${c}/x = ${c * k}/${a * k}.`, `${c * k} es ${k} veces ${c}. Entonces ${a * k} es ${k} veces x.`,
      `x = ${a * k} ÷ ${k} = ${a}.`, [[a * k * k, "Al revés: divide."]]];
  const [h, sh] = shuffle(rng, [1, 2, 3, 4]).slice(0, 2);
  const m = int(rng, 3, 10);
  return [`Sombra: ${h} m → ${sh} m; edificio con sombra de ${sh * m} m`, h * m,
    `Un poste de ${h} m da una sombra de ${sh} m. A la misma hora, un edificio da una sombra de ${sh * m} m. ¿Cuánto mide el edificio?`,
    `La sombra del edificio es ${m} veces la del poste.`, `${sh * m} = ${sh} · ${m}, así que el edificio mide ${h} · ${m} = ${h * m} m.`,
    [[h + sh * m - sh, "Sumaste. Es proporción: se multiplica."], [(sh * sh * m) / h, "Cruzaste los datos: la altura va con la altura."]]];
}

function semejanza(rng, level) {
  if (level === 1) {
    const [a, c] = shuffle(rng, [2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2);
    const k = int(rng, 2, 4);
    return [`Triángulos semejantes: ${a} → ${a * k}, ${c} → ?`, c * k, `Dos triángulos son semejantes. Un lado de ${a} cm corresponde a uno de ${a * k} cm. ¿Cuánto mide el lado que corresponde a uno de ${c} cm?`,
      `${a * k} es ${k} veces ${a}.`, `${c} · ${k} = ${c * k} cm.`, [[c + a * k - a, "Sumaste. En la semejanza todo se multiplica."]]];
  }
  const [scale, unit, factor, label] = [[100, "metros", 100, "1 : 100"], [100, "metros", 100, "1 : 100"], [50, "metros", 100, "1 : 50"], [100000, "km", 100000, "1 : 100.000"]][level];
  const cm = level === 2 ? 2 * int(rng, 5, 30) : int(rng, 2, 12);
  const real = (cm * scale) / factor;
  const what = level === 3 ? `En un mapa a escala ${label}, dos pueblos están a ${cm} cm. ¿Cuántos km los separan?` : level === 2 ? `Una maqueta a escala ${label} tiene una torre de ${cm} cm. ¿Cuántos metros mide la torre real?` : `En un plano a escala ${label}, una pieza mide ${cm} cm. ¿Cuántos metros mide en la realidad?`;
  return [`${level === 3 ? "Mapa" : level === 2 ? "Maqueta" : "Plano"} ${label.replace(".", "")}, ${cm} cm`, real, what, `🗺️ 1 cm son ${pesos(scale)} cm reales.`,
    `${cm} · ${pesos(scale)} = ${pesos(cm * scale)} cm = ${dec(real)} ${unit}.`, [[cm * scale, `Esos son centímetros. Pásalo a ${unit}.`]]];
}

function dobleEntrada(rng, level) {
  const [a, b] = [int(rng, 3, 15), int(rng, 3, 15)];
  if (level === 0)
    return [`1°A: fútbol ${a}, básquetbol ${b}`, a + b, `En una tabla, el 1°A tiene ${a} estudiantes que prefieren fútbol y ${b} básquetbol. ¿Cuál es el total de la fila 1°A?`, "📋 Suma la fila.",
      `${a} + ${b} = ${a + b}.`, [[a * b, "Multiplicaste. El total es la suma."]]];
  if (level === 1)
    return [`Fútbol: 1°A ${a}, 1°B ${b}`, a + b, `En la columna de fútbol, el 1°A tiene ${a} y el 1°B ${b}. ¿Cuántos prefieren fútbol en total?`, "Suma la columna.",
      `${a} + ${b} = ${a + b}.`, [[Math.abs(a - b), "Restaste. El total es la suma."]]];
  if (level === 2) {
    const total = pick(rng, [20, 25, 50]);
    const part = int(rng, 1, total - 1);
    return [`1°B: fútbol ${part} de ${total}`, (part * 100) / total, `En el 1°B hay ${total} estudiantes y ${part} prefieren fútbol. ¿Qué porcentaje del 1°B prefiere fútbol?`,
      `${part} de ${total}.`, `${part} ÷ ${total} = ${dec(part / total)} = ${dec((part * 100) / total)} %.`, [[part, "Esa es la cantidad. Pásala a porcentaje."]]];
  }
  const total = a + b + int(rng, 10, 30);
  return [`Total ${total}, fútbol ${a + b}`, total - a - b, `En total hay ${total} estudiantes y ${a + b} prefieren fútbol. Si el resto prefiere básquetbol, ¿cuántos prefieren básquetbol?`,
    "Resta del total.", `${total} − ${a + b} = ${total - a - b}.`, [[total + a + b, "Sumaste. El resto es la resta."]]];
}

function reglasProbabilidad(rng, level) {
  if (level === 0) {
    const [x, y] = shuffle(rng, [1, 2, 3, 4, 5, 6]).slice(0, 2).sort();
    return [`Dado: ${x} o ${y}`, 1 / 3, `Lanzas un dado. ¿Cuál es la probabilidad de sacar ${x} o ${y}? Responde como fracción.`, "🎲 «O» se suma: 1/6 + 1/6.",
      "1/6 + 1/6 = 2/6 = 1/3.", [[1 / 36, "Multiplicaste. «O» se suma."]]];
  }
  if (level === 1) {
    const face = int(rng, 1, 6);
    const side = pick(rng, ["cara", "sello"]);
    return [`Moneda y dado: ${side} y ${face}`, 1 / 12, `Lanzas una moneda y un dado. ¿Cuál es la probabilidad de ${side} y un ${face}?`, "«Y» se multiplica: 1/2 · 1/6.",
      "1/2 · 1/6 = 1/12.", [[2 / 3, "Sumaste. «Y» se multiplica."]]];
  }
  if (level === 2) {
    const n = int(rng, 2, 4);
    return [`${n} monedas: todas cara`, 1 / 2 ** n, `Lanzas ${n} monedas. ¿Cuál es la probabilidad de que todas salgan cara?`, `1/2 multiplicado ${n} veces.`,
      `(1/2)${sup(n)} = 1/${2 ** n}.`, [[n / 2, "Sumaste. «Y» se multiplica."], [1 / (2 * n), `No es 1/(2 · ${n}): es 1/2 multiplicado ${n} veces.`]]];
  }
  const odd = rng() < 0.5;
  const face = pick(rng, odd ? [2, 4, 6] : [1, 3, 5]);
  return [`Dado: ${odd ? "impar" : "par"} o ${face}`, 2 / 3, `Lanzas un dado. ¿Cuál es la probabilidad de sacar un ${odd ? "impar" : "par"} o un ${face}?`,
    `${odd ? "Impar" : "Par"}: 3/6. Un ${face}: 1/6. Súmalas.`, "3/6 + 1/6 = 4/6 = 2/3.", [[1 / 12, "Multiplicaste. «O» se suma."]]];
}

function galton(rng, level) {
  const n = level === 3 ? int(rng, 4, 6) : level === 2 ? 2 : int(rng, 2, 5);
  if (level === 0 || level === 3)
    return [`Galton: ${n} filas, ¿caminos?`, 2 ** n, `Una bolita pasa por ${n} filas de clavos y en cada una va a la izquierda o a la derecha. ¿Cuántos caminos posibles hay?`,
      `🔻 En cada fila hay 2 opciones: ${Array(n).fill(2).join(" · ")}.`, `2${sup(n)} = ${2 ** n} caminos.`, [[2 * n, "Sumaste. Se multiplica."]]];
  if (level === 1) {
    const side = pick(rng, ["izquierdo", "derecho"]);
    return [`Galton: ${n} filas, extremo ${side}`, 1 / 2 ** n, `Con ${n} filas, ¿cuál es la probabilidad de llegar al extremo ${side}? Responde como fracción.`,
      `Hay que ir siempre a la ${side === "izquierdo" ? "izquierda" : "derecha"}: 1 camino.`, `1 camino de ${2 ** n}: 1/${2 ** n}.`, [[1 / n, `Hay ${2 ** n} caminos, no ${n}.`]]];
  }
  const rows = pick(rng, [2, 4]);
  const center = fact(rows) / (fact(rows / 2) * fact(rows / 2));
  return [`Galton: ${rows} filas, centro`, center / 2 ** rows, `Con ${rows} filas, ¿cuál es la probabilidad de caer en el centro? Responde como fracción.`,
    rows === 2 ? "Caminos: II, ID, DI, DD. ¿Cuántos llegan al centro?" : "Al centro llegan los caminos con 2 izquierdas y 2 derechas. ¿Cuántos son?",
    rows === 2 ? "ID y DI: 2 de 4 = 1/2." : "IIDD, IDID, IDDI, DIID, DIDI, DDII: 6 de 16 = 3/8.", [[1 / 2 ** rows, `Al centro llegan ${center} caminos, no 1.`]]];
}

// Lote 7: 2° Medio.

function raicesSimplificar(rng, level) {
  const inner = pick(rng, [2, 3, 5, 6, 7]);
  const k = int(rng, 2, 6);
  if (level === 0 || level === 2)
    return [`√${k * k * inner} = ?√${inner}`, k, `Simplifica √${k * k * inner}. ¿Qué número va delante de √${inner}?`, `🔍 ${k * k * inner} = ${k * k} · ${inner}, y ${k * k} es un cuadrado.`,
      `√${k * k * inner} = √${k * k} · √${inner} = ${k}√${inner}.`, [[k * k, `Sacaste el ${k * k} sin su raíz. √${k * k} = ${k}.`]]];
  if (level === 1) {
    const [a, m] = [pick(rng, [2, 3, 5]), int(rng, 2, 5)];
    return [`√${a} · √${a * m * m}`, a * m, "Calcula.", `Junta las raíces: √(${a} · ${a * m * m}).`, `√${a * a * m * m} = ${a * m}.`,
      [[a * a * m * m, "Falta la raíz."]]];
  }
  const [p, q] = [int(rng, 2, 4), int(rng, 1, 3)];
  return [`√${p * p * 2} + √${q * q * 2} = ?√2`, p + q, `Simplifica y suma: √${p * p * 2} + √${q * q * 2}. ¿Qué número va delante de √2?`,
    `√${p * p * 2} = ${p}√2 y √${q * q * 2} = ${q}√2.`, `${p}√2 + ${q}√2 = ${p + q}√2.`, [[(p * p + q * q) * 2, "No se suma adentro de la raíz. Simplifica primero."]]];
}

const ROOT = { 3: "∛", 4: "∜" };

function raicesEnesimas(rng, level) {
  if (level <= 1) {
    const b = level === 0 ? int(rng, 2, 5) : int(rng, 3, 6);
    const n = level === 0 ? 3 : pick(rng, b <= 4 ? [3, 4] : [3]);
    return [`${ROOT[n]}${b ** n}`, b, `Calcula la raíz ${n === 3 ? "cúbica" : "cuarta"}.`, `🧊 ¿Qué número multiplicado ${n} veces da ${b ** n}?`,
      `${Array(n).fill(b).join(" · ")} = ${b ** n}.`, [[b ** n / n, `No es dividir por ${n}.`]]];
  }
  if (level === 2) {
    const [b, n] = pick(rng, [[4, 2], [5, 2], [6, 2], [7, 2], [9, 2], [2, 3], [3, 3], [4, 3]]);
    return [`${b ** n}^(1/${n})`, b, `Calcula. El exponente 1/${n} es la raíz ${n === 2 ? "cuadrada" : "cúbica"}.`, `${b ** n}^(1/${n}) = ${n === 2 ? "√" : "∛"}${b ** n}.`,
      `${n === 2 ? "√" : "∛"}${b ** n} = ${b}.`, [[b ** n / n, `No es dividir por ${n}.`]]];
  }
  const [b, m] = [int(rng, 2, 5), 2];
  return [`${b ** 3}^(${m}/3)`, b ** m, "Calcula.", `Primero la raíz cúbica de ${b ** 3}; después al cuadrado.`, `∛${b ** 3} = ${b}; ${b}² = ${b * b}.`,
    [[(b ** 3 * m) / 3, `No es ${b ** 3} · 2/3.`], [b, "Falta elevar al cuadrado."]]];
}

const SUB = (n) => String(n).replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[d]);

function logaritmos(rng, level) {
  if (level === 1) {
    const k = int(rng, 1, 6);
    return [`log ${10 ** k}`, k, "Calcula. Sin base escrita, la base es 10.", `${pesos(10 ** k)} es un 1 con ${k} ceros.`, `10${sup(k)} = ${pesos(10 ** k)}, así que log ${pesos(10 ** k)} = ${k}.`,
      [[10 ** (k - 1), "Dividiste por 10. Cuenta los ceros."]]];
  }
  if (level === 3 && rng() < 0.4) {
    const b = int(rng, 2, 9);
    return [`log${SUB(b)} 1`, 0, "Calcula.", `¿A qué exponente hay que elevar ${b} para obtener 1?`, `${b}⁰ = 1, así que log${SUB(b)} 1 = 0.`,
      [[1, `${b}¹ = ${b}, no 1.`], [b, "El logaritmo es el exponente, no la base."]]];
  }
  const b = pick(rng, [2, 3, 5]);
  const k = int(rng, 2, b === 2 ? 6 : b === 3 ? 4 : 3);
  return [`log${SUB(b)} ${b ** k}`, k, "Calcula.", `🔁 ¿Cuántas veces multiplicas ${b} para llegar a ${b ** k}?`, `${b}${sup(k)} = ${b ** k}, así que log${SUB(b)} ${b ** k} = ${k}.`,
    [[b ** k / b, `Dividiste por ${b}. Cuenta las veces que se multiplica.`]]];
}

function funcionCuadratica(rng, level) {
  if (level === 0) {
    const [x, c] = [int(rng, 2, 6), nonZero(rng, -9, 9)];
    return [`f(${x}) con f(x) = x² ${plus(c)}`, x * x + c, `Calcula f(${x}).`, `📈 Reemplaza x por ${x}: ${x}² ${plus(c)}.`, `${x}² = ${x * x}; ${x * x} ${plus(c)} = ${num(x * x + c)}.`,
      [[2 * x + c, `${x}² no es ${x} · 2.`]]];
  }
  if (level === 1) {
    const [h, c] = [int(rng, 1, 6), nonZero(rng, -9, 9)];
    return [`Vértice de x² − ${2 * h}x ${plus(c)}: ¿x?`, h, `¿En qué x está el vértice de f(x) = x² − ${2 * h}x ${plus(c)}?`, `x = −b ÷ (2a), con a = 1 y b = −${2 * h}.`,
      `x = ${2 * h} ÷ 2 = ${h}.`, [[-h, "Cuidado con el signo: −b es positivo."], [2 * h, "Falta dividir por 2a = 2."]]];
  }
  if (level === 2) {
    const [a, b, c] = [nonZero(rng, -5, 5), nonZero(rng, -9, 9), nonZero(rng, -12, 12)];
    return [`f(x) = ${coef(a).replace("x", "x²")} ${plus(b).replace(/(\d+)$/, "$1x").replace(/^([+−]) 1x$/, "$1 x")} ${plus(c)}: corte con eje y`, c,
      "¿En qué valor corta el eje y esta parábola?", "En el eje y, x = 0.", `f(0) = ${num(c)}.`, [[a, "Ese es a. Con x = 0 queda solo c."]]];
  }
  // Mientras la pelota está en el aire: t ≤ v ÷ 5.
  const v = pick(rng, [10, 20, 30]);
  const t = int(rng, 1, v / 5);
  return [`Altura: h(t) = −5t² + ${v}t; h(${t})`, -5 * t * t + v * t, `Una pelota se lanza hacia arriba y su altura es h(t) = −5t² + ${v}t metros. ¿A qué altura está a los ${t} segundos?`,
    `Reemplaza t por ${t}.`, `−5 · ${t * t} + ${v} · ${t} = ${num(-5 * t * t)} + ${v * t} = ${-5 * t * t + v * t} m.`, [[5 * t * t + v * t, "−5 · t² es negativo."]]];
}

function ecuacionCuadratica(rng, level) {
  if (level === 0) {
    const r = int(rng, 2, 12);
    return [`x² = ${r * r}, solución positiva`, r, `Resuelve x² = ${r * r}. Escribe la solución positiva.`, `🔁 ¿Qué número al cuadrado da ${r * r}?`, `x = ${r} o x = −${r}. La positiva es ${r}.`,
      [[(r * r) / 2, "No es dividir por 2."]]];
  }
  if (level === 1) {
    const [p, q] = [int(rng, 1, 9), int(rng, 1, 9)];
    return [`(x − ${p})(x + ${q}) = 0, solución positiva`, p, "Resuelve. Escribe la solución positiva.", "Uno de los paréntesis vale 0.",
      `x − ${p} = 0 → x = ${p}; x + ${q} = 0 → x = −${q}. La positiva es ${p}.`, [[-p, `Si x − ${p} = 0, entonces x = ${p}.`], [q, `x + ${q} = 0 da x = −${q}.`]]];
  }
  if (level === 2) {
    const [p, q] = shuffle(rng, [1, 2, 3, 4, 5, 6, 7]).slice(0, 2).sort((a, b) => a - b);
    return [`x² − ${p + q}x + ${p * q} = 0, solución mayor`, q, "Resuelve. Escribe la solución mayor.", `Busca dos números que sumen −${p + q} y multipliquen ${p * q} (las soluciones suman ${p + q}).`,
      `−${p} y −${q}: (x − ${p})(x − ${q}) = 0. Las soluciones son ${p} y ${q}; la mayor es ${q}.`, [[p, "Esa es la menor."], [p * q, `Ese es el número sin x (${p * q}). Las soluciones son ${p} y ${q}.`]]];
  }
  const b = int(rng, 2, 9);
  return [`x² + ${b}x = 0, solución distinta de 0`, -b, `Resuelve x² + ${b}x = 0. Una solución es 0; ¿cuál es la otra?`, `Saca x factor común: x(x + ${b}) = 0.`,
    `x = 0 o x + ${b} = 0 → x = −${b}.`, [[b, "Cuidado con el signo."]]];
}

function funcionInversa(rng, level) {
  const x = int(rng, 1, 10);
  if (level === 0) {
    const [a, b] = [int(rng, 2, 5), int(rng, 1, 9)];
    const y = a * x + b;
    return [`f(x) = ${a}x + ${b}; f⁻¹(${y})`, x, `La máquina f(x) = ${a}x + ${b} entregó ${y}. ¿Qué número entró? Es decir, calcula f⁻¹(${y}).`,
      `⚙️ Deshaz al revés: primero resta ${b}, después divide por ${a}.`, `${y} − ${b} = ${y - b}; ${y - b} ÷ ${a} = ${x}.`, [[a * y + b, "Aplicaste f otra vez. La inversa deshace."]]];
  }
  if (level === 1) {
    const b = int(rng, 2, 9);
    return [`f(x) = x − ${b}; f⁻¹(${x})`, x + b, `Calcula f⁻¹(${x}) para f(x) = x − ${b}.`, `La inversa de restar ${b} es sumar ${b}.`, `${x} + ${b} = ${x + b}.`,
      [[x - b, `Restaste otra vez. La inversa suma ${b}.`]]];
  }
  if (level === 2) {
    const a = int(rng, 2, 6);
    return [`f(x) = ${a}x; f⁻¹(${a * x})`, x, `Calcula f⁻¹(${a * x}) para f(x) = ${a}x.`, `La inversa de multiplicar por ${a} es dividir por ${a}.`, `${a * x} ÷ ${a} = ${x}.`,
      [[a * a * x, "Multiplicaste. La inversa divide."]]];
  }
  const [b, y] = [int(rng, 1, 5), int(rng, 2, 9)];
  return [`f(x) = x/2 + ${b}; f⁻¹(${y + b})`, 2 * y, `Calcula f⁻¹(${y + b}) para f(x) = x/2 + ${b}.`, `Primero resta ${b}, después multiplica por 2.`, `${y + b} − ${b} = ${y}; ${y} · 2 = ${2 * y}.`,
    [[(y + b) / 2 + b, "Aplicaste f. La inversa deshace."], [2 * (y + b) - b, "Al revés: primero resta, después multiplica."]]];
}

function cambioPorcentual(rng, level) {
  if (level === 0) {
    const p = 1000 * int(rng, 1, 9);
    return [`${p} · 1,1²`, cents(p * 1.21), `Un pueblo tiene ${pesos(p)} habitantes y crece 10 % cada año. ¿Cuántos tiene después de 2 años?`, `📈 ${pesos(p)} · 1,1; y otra vez · 1,1.`,
      `${pesos(p)} → ${pesos(cents(p * 1.1))} → ${pesos(cents(p * 1.21))}.`, [[p * 1.2, "El segundo año el 10 % es del número nuevo."]]];
  }
  if (level === 1) {
    const p = 10000 * int(rng, 1, 9);
    const q = pick(rng, [10, 20, 50]);
    const f = (100 - q) / 100;
    return [`${p} · ${dec(f)}²`, cents(p * f * f), `Un celular de $${pesos(p)} pierde el ${q} % de su valor cada año. ¿Cuánto vale después de 2 años?`, `Cada año se multiplica por ${dec(f)}.`,
      `${pesos(p)} → ${pesos(cents(p * f))} → ${pesos(cents(p * f * f))}.`, [[p * (1 - (2 * q) / 100), `El segundo año baja el ${q} % del valor nuevo.`]]];
  }
  if (level === 2) {
    const p = 100 * int(rng, 1, 9);
    const q = pick(rng, [10, 20, 25, 50]);
    return [`${p} · ${dec(1 + q / 100)}`, cents(p * (1 + q / 100)), `Una planta mide ${p} mm y crece un ${q} % cada semana. ¿Cuánto mide después de 1 semana?`, `Crecer ${q} % es multiplicar por ${dec(1 + q / 100)}.`,
      `${p} · ${dec(1 + q / 100)} = ${dec(cents(p * (1 + q / 100)))} mm.`, [[p + q, `El ${q} % de ${p} no es ${q}.`]]];
  }
  const [p, n] = [100 * int(rng, 1, 9), int(rng, 2, 4)];
  return [`${p} · 2${sup(n)}`, p * 2 ** n, `Un video tiene ${p} visitas y cada día se duplican. ¿Cuántas tiene después de ${n} días?`, `Por 2, ${n} veces.`,
    Array.from({ length: n + 1 }, (_, i) => pesos(p * 2 ** i)).join(" → ") + ".", [[p * (n + 1), "Se multiplica por 2, no se suma."]]];
}

function esfera(rng, level) {
  if (level === 0 || level === 2) {
    const r = pick(rng, level === 0 ? [3, 6] : [6, 9, 12]);
    const v = cents((4 / 3) * PI * r ** 3);
    return [`Esfera: radio ${r} cm, volumen`, v, "Calcula el volumen en cm³. Usa π = 3,14.", `⚽ 4/3 · 3,14 · ${r} · ${r} · ${r}.`,
      `${r}³ = ${r ** 3}; 4/3 · ${r ** 3} = ${(4 * r ** 3) / 3}; · 3,14 = ${dec(v)} cm³.`, [[cents(PI * r * r * 4), "Esa es el área (r²). El volumen usa r³."]]];
  }
  // Relación de volúmenes: un cono con el mismo radio y altura igual al radio
  // cabe cuatro veces en la esfera (1/3 · π · r³ frente a 4/3 · π · r³).
  if (level === 3 && rng() < 0.5) {
    const v = 4 * int(rng, 10, 300);
    return [`Esfera de ${pesos(v)} cm³; cono de igual radio y altura igual al radio: volumen`, v / 4, `Una esfera tiene ${pesos(v)} cm³ de volumen. Un cono tiene el mismo radio y su altura es igual a ese radio. ¿Cuál es el volumen del cono?`,
      "Compara las fórmulas: esfera 4/3 · π · r³ y cono 1/3 · π · r² · r.", `El cono es 1/3 · π · r³: la cuarta parte de la esfera. ${pesos(v)} ÷ 4 = ${pesos(v / 4)} cm³.`,
      [[v / 3, "El cono es 1/3 del cilindro, pero 1/4 de la esfera."], [v / 2, "Compara bien: 1/3 frente a 4/3 es la cuarta parte."]]];
  }
  const r = level === 1 ? int(rng, 1, 5) : pick(rng, [2, 3, 4, 5, 10, 15, 20]);
  const a = cents(4 * PI * r * r);
  return [`${level === 3 ? "Pelota" : "Esfera"}: radio ${r} cm, área`, a, level === 3 ? `¿Cuánto cuero se necesita para cubrir una pelota de radio ${r} cm? Usa π = 3,14.` : "Calcula el área de la superficie en cm². Usa π = 3,14.",
    `4 · 3,14 · ${r} · ${r}.`, `4 · 3,14 · ${r * r} = ${dec(a)} cm².`, [[cents(4 * PI * r * 2), "r² es r · r, no r · 2."]]];
}

const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];

function trigonometria(rng, level) {
  if (level === 3) {
    const [h, [ang, s]] = [2 * int(rng, 2, 15), pick(rng, [[30, 0.5]])];
    return [`Hipotenusa ${h}, sen ${ang}° = ${dec(s)}: opuesto`, h * s, `Una escalera de ${h} m forma ${ang}° con el suelo. ¿A qué altura llega? (sen ${ang}° = ${dec(s)})`,
      "Opuesto = hipotenusa · seno.", `${h} · ${dec(s)} = ${h * s} m.`, [[h / s, "Dividiste. Opuesto = hipotenusa · seno."]]];
  }
  const [a, b, c] = pick(rng, TRIPLES);
  const [name, val, hint] = [["seno", a / c, "Seno = opuesto ÷ hipotenusa."], ["coseno", b / c, "Coseno = adyacente ÷ hipotenusa."], ["tangente", a / b, "Tangente = opuesto ÷ adyacente."]][level];
  return [`Triángulo ${a}-${b}-${c}: ${name}`, val, `En un triángulo rectángulo de catetos ${a} y ${b} e hipotenusa ${c}, ¿cuál es el ${name} del ángulo opuesto al lado ${a}? Responde como fracción o decimal.`,
    `📐 ${hint}`, `${name[0].toUpperCase() + name.slice(1)}: ${level === 0 ? `${a}/${c}` : level === 1 ? `${b}/${c}` : `${a}/${b}`}.`,
    [[level === 2 ? b / a : level === 0 ? b / c : a / c, "Revisa qué lado va arriba: SOH-CAH-TOA."], [level === 0 ? a / b : c / a, "Revisa qué lados usa esta razón."]]];
}

function vectores(rng, level) {
  const [a, b, c, d] = [nonZero(rng, -6, 6), nonZero(rng, -6, 6), nonZero(rng, -6, 6), nonZero(rng, -6, 6)];
  if (level <= 1) {
    const askX = level === 0;
    return [`(${num(a)}, ${num(b)}) + (${num(c)}, ${num(d)}): ¿${askX ? "x" : "y"}?`, askX ? a + c : b + d, `Suma los vectores. ¿Cuál es la componente ${askX ? "x" : "y"} del resultado?`,
      askX ? `➡️ Suma las x: ${num(a)} + ${paren(c)}.` : `Suma las y: ${num(b)} + ${paren(d)}.`, `(${num(a + c)}, ${num(b + d)}).`,
      [[askX ? b + d : a + c, "Esa es la otra componente."], [askX ? a + d : b + c, "Sumaste en cruz."]]];
  }
  if (level === 2) {
    const [p, q, r] = pick(rng, TRIPLES);
    return [`Módulo de (${p}, ${q})`, r, `¿Cuánto mide el vector (${p}, ${q})?`, `Pitágoras: √(${p}² + ${q}²).`, `√(${p * p} + ${q * q}) = √${r * r} = ${r}.`,
      [[p + q, "No se suman directo: Pitágoras."], [r * r, "Falta la raíz."]]];
  }
  const k = int(rng, 2, 5);
  return [`${k} · (${num(a)}, ${num(b)}): ¿y?`, k * b, `Multiplica el vector (${num(a)}, ${num(b)}) por ${k}. ¿Cuál es la componente y?`, `Multiplica cada componente por ${k}.`,
    `${k} · (${num(a)}, ${num(b)}) = (${num(k * a)}, ${num(k * b)}).`, [[b + k, `Sumaste ${k}. Se multiplica.`], [k * a, "Esa es la x."]]];
}

function variableAleatoria(rng, level) {
  if (level === 0 || level === 3) {
    // El video ya resuelve las 3 monedas completas: el desafío usa 4.
    const n = level === 0 ? 2 : 4;
    const k = int(rng, 0, n);
    const w = n === 2 ? [1, 2, 1][k] : [1, 4, 6, 4, 1][k];
    return [`${n} monedas: P(X = ${k})`, w / 2 ** n, `Lanzas ${n} monedas y X es el número de caras. ¿Cuál es P(X = ${k})?`, `🪙 Hay ${2 ** n} casos. ¿En cuántos hay ${k} caras?`,
      `${w} de ${2 ** n} = ${w}/${2 ** n}.`, [[1 / 2 ** n, `Hay ${w} casos con ${k} caras.`], [1 / (n + 1), "Los valores de X no son igual de probables: cuenta los casos."]]];
  }
  if (level === 1) {
    const s = int(rng, 2, 12);
    const w = 6 - Math.abs(7 - s);
    return [`2 dados: P(suma = ${s})`, w / 36, `Lanzas 2 dados y X es la suma. ¿Cuál es P(X = ${s})? Responde como fracción.`, "Hay 36 casos. Cuenta los pares que suman.",
      `${w} de 36 = ${w}/36.`, [[1 / 11, "Las sumas no son igual de probables. Cuenta los 36 casos."]]];
  }
  const faces = pick(rng, [6, 8, 10]);
  return [`Dado de ${faces} caras: valor esperado`, (faces + 1) / 2, `¿Cuál es el valor esperado al lanzar un dado de ${faces} caras (del 1 al ${faces})?`, `Promedio de 1 a ${faces}.`,
    `${(faces * (faces + 1)) / 2} ÷ ${faces} = ${dec((faces + 1) / 2)}.`, [[(faces * (faces + 1)) / 2, `Esa es la suma. Divide por ${faces}.`], [faces / 2, "Promedia todas las caras."]]];
}

const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));

function permutaciones(rng, level) {
  if (level === 0) {
    const n = int(rng, 3, 6);
    return [`${n}!`, fact(n), `¿De cuántas formas se pueden ordenar ${n} personas en una fila?`, `🔢 ${Array.from({ length: n }, (_, i) => n - i).join(" · ")}.`,
      `${Array.from({ length: n }, (_, i) => n - i).join(" · ")} = ${fact(n)}.`, [[n * n, "Cada lugar tiene una opción menos."], [(n * (n + 1)) / 2, "Sumaste. Se multiplica."]]];
  }
  if (level === 1) {
    const n = int(rng, 4, 8);
    return [`Podio de 3 entre ${n}`, n * (n - 1) * (n - 2), `En una carrera hay ${n} corredores. ¿De cuántas formas puede quedar el podio (1°, 2° y 3°)?`, `${n} · ${n - 1} · ${n - 2}.`,
      `${n} · ${n - 1} · ${n - 2} = ${n * (n - 1) * (n - 2)}.`, [[n ** 3, "Un corredor no puede repetir lugar."], [(n * (n - 1) * (n - 2)) / 6, "En el podio importa el orden."]]];
  }
  if (level === 2) {
    const n = int(rng, 4, 9);
    return [`Elegir 2 de ${n}`, (n * (n - 1)) / 2, `¿De cuántas formas puedes elegir 2 amigos de ${n} para un equipo (el orden no importa)?`, `${n} · ${n - 1}, pero cada pareja se contó 2 veces.`,
      `${n * (n - 1)} ÷ 2 = ${(n * (n - 1)) / 2}.`, [[n * (n - 1), "Cada pareja se contó dos veces: divide por 2."]]];
  }
  const n = int(rng, 3, 5);
  return [`P(Ana primera de ${n})`, 1 / n, `${n} amigos, entre ellos Ana, se ordenan al azar. ¿Cuál es la probabilidad de que Ana quede primera?`, `Órdenes: ${n}!. ¿En cuántos Ana va primera?`,
    `${fact(n - 1)} de ${fact(n)} = 1/${n}.`, [[1 / fact(n), `Ana va primera en ${fact(n - 1)} órdenes, no en 1.`]]];
}

// Lote 8: 3° Medio.

// «3 + 2i», «3 − i», «−2 + 5i».
const cx = (a, b) => `${num(a)} ${b < 0 ? "−" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}i`;

function complejos(rng, level) {
  const [a, b, c, d] = [int(rng, 1, 9), int(rng, 1, 9), int(rng, 1, 9), int(rng, 1, 9)];
  if (level === 0)
    return [`(${cx(a, b)}) + (${cx(c, d)}): parte real`, a + c, "Suma los complejos. ¿Cuál es la parte real del resultado?", `🍎 Junta los números sin i: ${a} + ${c}.`,
      `${a + c} + ${b + d}i. La parte real es ${a + c}.`, [[b + d, "Esa es la parte imaginaria."], [a + b + c + d, "Junta reales con reales, no todo."]]];
  if (level === 1) {
    const [p, q] = [a + c, b + d];
    return [`(${cx(p, q)}) − (${cx(c, d)}): parte imaginaria`, b, "Resta los complejos. ¿Cuál es la parte imaginaria del resultado?", `Resta los que tienen i: ${q} − ${d}.`,
      `${cx(a, b)}. La parte imaginaria es ${b}.`, [[a, "Esa es la parte real."], [q + d, `Es resta, no suma: ${q} − ${d}.`]]];
  }
  if (level === 2) {
    const k = pick(rng, [4, 6, 8, 10, 12]);
    const v = (k / 2) % 2 === 0 ? 1 : -1;
    return [`i${sup(k)}`, v, `¿Cuánto vale i${sup(k)}? (Recuerda: i² = −1)`, `Agrupa de a dos: i${sup(k)} = (i²)${sup(k / 2)}.`, `i${sup(k)} = (i²)${sup(k / 2)} = (−1)${sup(k / 2)} = ${num(v)}.`,
      [[-v, "Revisa los signos: (−1) elevado a un número par da 1 y a uno impar da −1."]]];
  }
  const [p, q, r] = pick(rng, TRIPLES);
  return [`Módulo de ${p} + ${q}i`, r, `¿Cuál es el módulo de ${p} + ${q}i (su distancia al 0)?`, `√(${p}² + ${q}²).`, `√(${p * p} + ${q * q}) = ${r}.`,
    [[p + q, "No se suman directo: Pitágoras."], [r * r, "Falta la raíz."]]];
}

function complejosMult(rng, level) {
  const [a, b, c, d] = [int(rng, 1, 5), int(rng, 1, 4), int(rng, 1, 5), int(rng, 1, 4)];
  if (level <= 1) {
    const [re, im] = [a * c - b * d, a * d + b * c];
    const real = level === 0;
    return [`(${cx(a, b)})(${cx(c, d)}): parte ${real ? "real" : "imaginaria"}`, real ? re : im, `Multiplica. ¿Cuál es la parte ${real ? "real" : "imaginaria"} del resultado?`,
      `🔁 ${a * c} + ${a * d}i + ${b * c}i + ${b * d}i², y i² = −1.`, `${a * c} − ${b * d} + ${im}i = ${cx(re, im)}.`,
      real ? [[a * c, `Falta el i² = −1: ${a * c} − ${b * d}.`], [a * c + b * d, "i² es −1, no +1."]] : [[a * d, "Hay dos términos con i: súmalos."]]];
  }
  if (level === 2)
    return [`Conjugado de ${cx(a, b)}: parte imaginaria`, -b, `¿Cuál es la parte imaginaria del conjugado de ${cx(a, b)}?`, "El conjugado cambia el signo de la parte imaginaria.",
      `Conjugado: ${cx(a, -b)}. La parte imaginaria es −${b}.`, [[b, "El conjugado cambia el signo."], [-a, "Solo cambia la parte imaginaria."]]];
  return [`(${cx(a, b)})(${cx(a, -b)})`, a * a + b * b, "Multiplica un complejo por su conjugado.", `${a * a} − ${b * b}i², y i² = −1.`, `${a * a} + ${b * b} = ${a * a + b * b}.`,
    [[a * a - b * b, "i² = −1, así que −b²i² es positivo."]]];
}

function dispersion(rng, level) {
  if (level === 0) {
    const data = shuffle(rng, Array.from({ length: 20 }, (_, i) => i + 1)).slice(0, 5);
    const [mx, mn] = [Math.max(...data), Math.min(...data)];
    return [`Rango de ${data.join(", ")}`, mx - mn, "Calcula el rango.", "📏 Mayor menos menor.", `${mx} − ${mn} = ${mx - mn}.`, [[mx + mn, "Sumaste. Es la resta."]]];
  }
  if (level === 1) {
    // Datos simétricos alrededor del promedio: varianza entera.
    const m = int(rng, 4, 9);
    const devs = pick(rng, [[-2, 2, -1, 1], [-3, 3, -1, 1], [-2, 2, 0, 0], [-3, 3, -2, 2], [-1, 1, -1, 1]]);
    const data = devs.map((d) => m + d).sort((a, b) => a - b);
    const v = devs.reduce((s, d) => s + d * d, 0) / devs.length;
    return [`Varianza de ${data.join(", ")}`, v, `El promedio es ${m}. Calcula la varianza: el promedio de las diferencias al cuadrado.`, `Diferencias: ${devs.map(num).join(", ")}. Elévalas al cuadrado.`,
      `${devs.map((d) => d * d).join(" + ")} = ${v * 4}; ${v * 4} ÷ 4 = ${dec(v)}.`, [[v * 4, "Esa es la suma. Divide por los 4 datos."], [0, "Sin elevar al cuadrado, las diferencias se cancelan."]]];
  }
  if (level === 2) {
    const sd = int(rng, 1, 9);
    return [`Desviación estándar con varianza ${sd * sd}`, sd, `Si la varianza es ${sd * sd}, ¿cuál es la desviación estándar?`, "Es la raíz de la varianza.", `√${sd * sd} = ${sd}.`,
      [[sd ** 4, "Elevaste al cuadrado. Es la raíz."], [(sd * sd) / 2, "No es la mitad: es la raíz."]]];
  }
  const [lo, hi] = [int(rng, 1, 3), int(rng, 4, 8)];
  const aFirst = rng() < 0.5;
  const [sa, sb] = aFirst ? [lo, hi] : [hi, lo];
  return [`Curso A: desviación ${sa}; curso B: desviación ${sb}`, lo, `Dos cursos tienen el mismo promedio. El A tiene desviación estándar ${sa} y el B, ${sb}. ¿Cuál es la desviación estándar del curso más parejo?`,
    "Menos desviación = datos más juntos.", `El más parejo es el ${aFirst ? "A" : "B"}, con desviación ${lo}: sus datos están más cerca del promedio.`, [[hi, "Esa es la del curso más repartido. El más parejo tiene la menor."]]];
}

function probabilidadCondicional(rng, level) {
  if (level === 0) {
    const total = int(rng, 6, 20);
    const both = int(rng, 1, total - 1);
    return [`Fútbol: ${total}; de ellos mujeres: ${both}`, both / total, `En un curso, ${total} estudiantes juegan fútbol y ${both} de ellos son mujeres. Si eliges a alguien que juega fútbol, ¿cuál es la probabilidad de que sea mujer? Responde como fracción.`,
      `🔍 Mira solo a los que juegan fútbol: ${total}.`, `${both} ÷ ${total} = ${both}/${total}.`, [[both / 40, "Dividiste por todo el curso. El total es solo los que juegan."]]];
  }
  if (level === 1) {
    const [cond, cases, face] = pick(rng, [["par", [2, 4, 6], 6], ["par", [2, 4, 6], 4], ["impar", [1, 3, 5], 5], ["mayor que 3", [4, 5, 6], 6], ["menor que 4", [1, 2, 3], 2]]);
    return [`Dado: ${face} sabiendo que salió ${cond}`, 1 / cases.length, `Lanzas un dado y te dicen que salió ${cond}. ¿Cuál es la probabilidad de que sea ${face}?`,
      `Ahora solo quedan ${cases.join(", ")}.`, `1 de ${cases.length}: 1/${cases.length}.`, [[1 / 6, "Ya sabes algo: solo quedan esos casos."]]];
  }
  if (level === 2) {
    // Totales con decimales exactos.
    const n = pick(rng, [10, 20, 25, 50, 100]);
    const k = int(rng, 1, n / 5);
    return [`Tabla: ${n} vacunados, ${k} enfermos`, k / n, `De ${n} personas vacunadas, ${k} se enfermaron. ¿Cuál es la probabilidad de enfermarse sabiendo que se vacunó?`, "Divide por los vacunados.",
      `${k} ÷ ${n} = ${dec(k / n)}.`, [[n / k, "Dividiste al revés."]]];
  }
  const [r, a] = [int(rng, 2, 4), int(rng, 1, 4)];
  return [`Fichas: ${r} rojas y ${a} azules, sin devolver`, (r - 1) / (r + a - 1), `Una caja tiene ${r} fichas rojas y ${a} azules. Sacas una roja y no la devuelves. ¿Cuál es la probabilidad de que la segunda sea roja? Responde como fracción.`,
    `Quedan ${r + a - 1} fichas: ¿cuántas rojas?`, `Quedan ${r - 1} rojas de ${r + a - 1}: ${r - 1}/${r + a - 1}.`, [[r / (r + a), "No la devolviste: hay una roja menos y una ficha menos."]]];
}

function modelosExpLog(rng, level) {
  if (level === 0) {
    const [start, n] = [pick(rng, [50, 100, 200, 300]), int(rng, 2, 5)];
    return [`${start} → ${start * 2 ** n} duplicando`, n, `Una colonia de ${start} bacterias se duplica cada hora. ¿En cuántas horas llega a ${pesos(start * 2 ** n)}?`,
      `📈 ${pesos(start * 2 ** n)} ÷ ${start} = ${2 ** n}. ¿Cuántas veces duplicas para llegar a ${2 ** n}?`, `2${sup(n)} = ${2 ** n}: ${n} horas.`,
      [[2 ** (n - 1), `Dividiste ${2 ** n} ÷ 2. Cuenta las duplicaciones.`]]];
  }
  if (level === 1) {
    const [a, b, t] = [pick(rng, [10, 20, 50, 100]), int(rng, 2, 4), int(rng, 2, 3)];
    return [`f(t) = ${a} · ${b}ᵗ; f(${t})`, a * b ** t, `Una población sigue f(t) = ${a} · ${b}ᵗ. ¿Cuánto vale después de ${t} períodos?`, `${b}${sup(t)} = ${b ** t}.`,
      `${a} · ${b ** t} = ${pesos(a * b ** t)}.`, [[a * b * t, `${b}${sup(t)} no es ${b} · ${t}.`], [(a * b) ** t, "Primero la potencia y después por " + a + "."]]];
  }
  if (level === 2) {
    const [m1, d] = [int(rng, 3, 6), int(rng, 1, 3)];
    return [`Richter: magnitud ${m1 + d} vs ${m1}`, 10 ** d, `En la escala de Richter, cada punto multiplica la amplitud por 10. ¿Cuántas veces mayor es la amplitud de un sismo de ${m1 + d} que uno de ${m1}?`,
      `Son ${d} punto${d > 1 ? "s" : ""}: ${Array(d).fill(10).join(" · ")}.`, `10${sup(d)} = ${pesos(10 ** d)} veces.`, [[10 * d, "Se multiplica por 10 en cada punto, no se suma."]].filter(([v]) => v !== 10 ** d)];
  }
  const k = int(rng, 2, 9);
  return [`pH con [H⁺] = 10⁻${sup(k)}`, k, `El pH es −log[H⁺]. Si [H⁺] = 10${sup(-k)}, ¿cuál es el pH?`, `log 10${sup(-k)} = −${k}.`, `pH = −(−${k}) = ${k}.`,
    [[-k, "El pH lleva un signo menos delante."]]];
}

function circunferenciaAngulos(rng, level) {
  if (level === 0) {
    const c = 2 * int(rng, 15, 85);
    return [`Del centro ${c}°: inscrito`, c / 2, `Un ángulo del centro mide ${c}°. ¿Cuánto mide un ángulo inscrito que abarca el mismo arco?`, "⭕ El inscrito es la mitad del del centro.",
      `${c} ÷ 2 = ${c / 2}°.`, [[c * 2, "Al revés: el inscrito es la mitad."]]];
  }
  if (level === 1) {
    const i = int(rng, 15, 85);
    return [`Inscrito ${i}°: del centro`, 2 * i, `Un ángulo inscrito mide ${i}°. ¿Cuánto mide el ángulo del centro que abarca el mismo arco?`, "El del centro es el doble.",
      `${i} · 2 = ${2 * i}°.`, [[i / 2, "Al revés: el del centro es el doble."]]];
  }
  if (level === 2)
    return ["Inscrito en un diámetro", 90, "Un ángulo inscrito abarca un diámetro (media circunferencia). ¿Cuánto mide?", "El ángulo del centro de un diámetro es 180°.",
      "180 ÷ 2 = 90°.", [[180, "Ese es el del centro. El inscrito es la mitad."]]];
  const [a, x] = [int(rng, 2, 9), int(rng, 2, 9)];
  const options = [2, 3, 4, 6].filter((v) => (v * x) % a === 0 && v !== a);
  if (!options.length) return circunferenciaAngulos(rng, level);
  const c = pick(rng, options);
  const b = (c * x) / a;
  if (b === x || b === c) return circunferenciaAngulos(rng, level);
  return [`Cuerdas: ${a} · ${b} = ${c} · x`, (a * b) / c, `Dos cuerdas se cortan. Una queda en trozos de ${a} y ${b}; la otra en trozos de ${c} y x. ¿Cuánto mide x?`, `${a} · ${b} = ${c} · x.`,
    `${a * b} = ${c}x → x = ${(a * b) / c}.`, [[a + b - c, "No se suma: los productos son iguales."], [a * b, `Ese es el producto. Divide por ${c}.`]]];
}

// Lote 9: 4° Medio.

function interesSimple(rng, level) {
  const P = 50000 * int(rng, 1, 8);
  if (level === 2) {
    const [r, m] = [int(rng, 1, 3), int(rng, 3, 12)];
    const month = (P * r) / 100;
    return [`Simple: $${pesos(P)} al ${r} % mensual por ${m} meses`, month * m, `Un préstamo de $${pesos(P)} cobra ${r} % de interés simple mensual. ¿Cuánto interés se paga en ${m} meses?`,
      `Interés de un mes: ${pesos(P)} · ${dec(r / 100)}.`, `${pesos(month)} por mes; ${pesos(month)} · ${m} = $${pesos(month * m)}.`, [[month, "Ese es un mes. Multiplica por los meses."]]];
  }
  if (level === 3) {
    const [r, t] = [int(rng, 2, 8), int(rng, 2, 6)];
    const year = (100000 * r) / 100;
    return [`Simple: $${pesos(year * t)} con $100.000 al ${r} %: ¿años?`, t, `¿Cuántos años necesitas para ganar $${pesos(year * t)} de interés simple con $100.000 al ${r} % anual?`,
      `Interés por año: ${pesos(year)}.`, `${pesos(year * t)} ÷ ${pesos(year)} = ${t} años.`, [[r, `${r} es la tasa. Divide el interés total por el de un año.`]]];
  }
  const [r, t] = [int(rng, 2, 8), int(rng, 2, 5)];
  const i = (P * r * t) / 100;
  if (level === 0)
    return [`Simple: $${pesos(P)} al ${r} % por ${t} años`, i, `Depositas $${pesos(P)} al ${r} % de interés simple anual. ¿Cuánto interés ganas en ${t} años?`,
      `💰 Interés de un año: ${pesos(P)} · ${dec(r / 100)}.`, `${pesos((P * r) / 100)} por año; · ${t} = $${pesos(i)}.`, [[(P * r) / 100, "Ese es un año."], [P + i, "Ese es el total. Pide solo el interés."]]];
  return [`Simple: $${pesos(P)} al ${r} % por ${t} años, total`, P + i, `Depositas $${pesos(P)} al ${r} % de interés simple anual. ¿Cuánto tienes en total después de ${t} años?`,
    `Interés por año: ${pesos((P * r) / 100)}. Después súmale el capital.`, `${pesos(i)} de interés; ${pesos(P)} + ${pesos(i)} = $${pesos(P + i)}.`, [[i, "Ese es solo el interés. Súmale el depósito."]]];
}

function interesCompuesto(rng, level) {
  const P = 50000 * int(rng, 1, 8);
  const r = pick(rng, [10, 20]);
  const f = 1 + r / 100;
  if (level === 3) {
    const simple = P * (1 + (3 * r) / 100);
    const comp = cents(P * f ** 3);
    return [`$${pesos(P)} al ${r} % por 3 años: compuesto − simple`, cents(comp - simple), `Con $${pesos(P)} al ${r} % anual por 3 años, ¿cuánto más da el interés compuesto que el simple?`,
      `Simple: ${pesos(simple)}. Compuesto: ${pesos(P)} · ${dec(f)} · ${dec(f)} · ${dec(f)}.`, `Compuesto ${pesos(comp)} − simple ${pesos(simple)} = $${pesos(cents(comp - simple))}.`,
      [[cents(comp - P), "Ese es el interés compuesto. Pide la diferencia con el simple."]]];
  }
  const total = cents(P * f * f);
  if (level === 1)
    return [`Compuesto: interés de $${pesos(P)} al ${r} % por 2 años`, cents(total - P), `Depositas $${pesos(P)} al ${r} % de interés compuesto anual. ¿Cuánto interés ganas en 2 años?`,
      `Total: ${pesos(P)} · ${dec(f)} · ${dec(f)}. Réstale el capital.`, `${pesos(total)} − ${pesos(P)} = $${pesos(cents(total - P))}.`,
      [[total, "Ese es el total. El interés es total menos capital."], [(P * 2 * r) / 100, "Eso sería interés simple."]]];
  return [`Compuesto: $${pesos(P)} al ${r} % por 2 años`, total, level === 0 ? `Depositas $${pesos(P)} al ${r} % de interés compuesto anual. ¿Cuánto tienes después de 2 años?` : `Una deuda de $${pesos(P)} crece ${r} % compuesto anual y no se paga nada en 2 años. ¿Cuánto se debe?`,
    `📈 Multiplica por ${dec(f)} dos veces.`, `${pesos(P)} → ${pesos(cents(P * f))} → ${pesos(total)}.`, [[P * (1 + (2 * r) / 100), "Eso es interés simple. En el compuesto, el segundo año el interés es sobre el monto nuevo."]]];
}

function logaritmoBase(rng, level) {
  if (level === 0) {
    const k = int(rng, 2, 7);
    return [`log ${10 ** k}`, k, "Calcula. Sin base escrita, la base es 10.", `🔟 Cuenta los ceros de ${pesos(10 ** k)}.`, `${pesos(10 ** k)} = 10${sup(k)}, así que el logaritmo es ${k}.`,
      [[10 ** (k - 1), "Dividiste por 10. Cuenta los ceros."], [k + 1, "Contaste también el 1. Solo los ceros."]]];
  }
  if (level === 1) {
    const [b, k] = pick(rng, [[4, 2], [4, 3], [6, 2], [7, 2], [8, 2], [9, 2], [6, 3]]);
    return [`log${SUB(b)} ${b ** k}`, k, `Calcula. Aquí la base es ${b}.`, `¿Cuántos ${b} multiplico para llegar a ${b ** k}?`, `${Array(k).fill(b).join(" · ")} = ${b ** k}: log${SUB(b)} ${b ** k} = ${k}.`,
      [[b ** k / b, `Dividiste ${b ** k} ÷ ${b}. Cuenta las veces.`]]];
  }
  if (level === 2) {
    const k = int(rng, 1, 4);
    const v = 10 ** -k;
    return [`log ${dec(Number(v.toFixed(k)))}`, -k, "Calcula. Sin base escrita, la base es 10.", `${dec(Number(v.toFixed(k)))} = 1/${pesos(10 ** k)} = 10${sup(-k)}.`, `log = −${k}.`,
      [[k, "Los números menores que 1 tienen logaritmo negativo."]]];
  }
  const [b, k] = pick(rng, [[2, 3], [2, 4], [3, 2], [5, 2], [2, 5], [3, 3]]);
  const [la, lb] = [Math.log10(b ** k), Math.log10(b)];
  const r3 = (x) => Math.round(x * 1000) / 1000;
  return [`log${SUB(b)} ${b ** k} = log ${b ** k} ÷ log ${b}`, k, `Tu calculadora dice log ${b ** k} ≈ ${dec(r3(la))} y log ${b} ≈ ${dec(r3(lb))}. Calcula log${SUB(b)} ${b ** k} con el cambio de base (redondea al entero).`,
    `Divide: log ${b ** k} ÷ log ${b}.`, `${dec(r3(la))} ÷ ${dec(r3(lb))} ≈ ${k}. Comprueba: ${b}${sup(k)} = ${b ** k}.`, [[r3(la - lb), "Restaste. El cambio de base divide."]]];
}

function numeroE(rng, level) {
  if (level === 0) {
    const k = int(rng, 2, 9);
    return [`ln(e${sup(k)})`, k, "Calcula. ln es el logaritmo en base e.", `🔁 ¿A qué exponente elevo e para obtener e${sup(k)}?`, `ln(e${sup(k)}) = ${k}.`,
      [[1, `ln(e) = 1, pero ln(e${sup(k)}) = ${k}.`]]];
  }
  if (level === 1) {
    const k = int(rng, 2, 9);
    return pick(rng, [
      ["ln 1", 0, "Calcula.", "¿A qué exponente elevo e para obtener 1?", "e⁰ = 1, así que ln 1 = 0.", [[1, "e¹ = e, no 1: ln 1 = 0."]]],
      ["ln e", 1, "Calcula.", "¿A qué exponente elevo e para obtener e?", "e¹ = e, así que ln e = 1.", [[0, "ln 1 = 0, pero ln e = 1."]]],
      ["ln(1/e)", -1, "Calcula.", "1/e es e elevado a un exponente negativo.", "1/e = e⁻¹, así que ln(1/e) = −1.", [[1, "Revisa el signo: 1/e = e⁻¹."]]],
      [`e^(ln ${k})`, k, "Calcula.", "e^x y ln x se deshacen entre sí.", `e^(ln ${k}) = ${k}.`, [[1, `Se deshacen: queda ${k}.`]]],
    ]);
  }
  if (level === 2) {
    const n = pick(rng, [2, 4]);
    const v = cents((1 + 1 / n) ** n);
    return [`(1 + 1/${n})${sup(n)}`, v, `Un banco paga 100 % al año, pero en ${n} partes iguales. ¿En cuánto se convierte $1 al año? Redondea a 2 decimales.`,
      `Cada parte se multiplica por ${dec(1 + 1 / n)}.`, `${dec(1 + 1 / n)} multiplicado ${n} veces ≈ ${dec(v)}.`, [[2, "Eso es con un solo pago."]]];
  }
  const k = pick(rng, [2, 3]);
  return [`e${sup(k)} con e ≈ 2,7`, cents(2.7 ** k), `Usa e ≈ 2,7 para calcular e${sup(k)}. Redondea a 2 decimales.`, `2,7 multiplicado ${k} veces.`, `${Array(k).fill("2,7").join(" · ")} = ${dec(cents(2.7 ** k))}.`,
    [[cents(2.7 * k), `e${sup(k)} es multiplicar e por sí mismo, no por ${k}.`]]];
}

function credito(rng, level) {
  if (level === 2) {
    const [a, b] = shuffle(rng, [18, 22, 25, 28, 32, 35, 40]).slice(0, 2);
    return [`CAE ${a} % vs ${b} %: ¿cuál conviene?`, Math.min(a, b), `Dos créditos iguales tienen CAE de ${a} % y ${b} %. Escribe la CAE del que conviene.`, "Menor CAE, crédito más barato.",
      `Conviene el de ${Math.min(a, b)} %.`, [[Math.max(a, b), "Una CAE mayor cuesta más."]]];
  }
  const n = pick(rng, [6, 10, 12, 24]);
  const loan = 10000 * int(rng, 5, 30);
  const extra = loan * pick(rng, [0.1, 0.2, 0.25, 0.3]);
  const cuota = (loan + extra) / n;
  if (!Number.isInteger(cuota)) return credito(rng, level);
  if (level === 1)
    return [`Costo $${pesos(extra)} de $${pesos(loan)}: %`, (extra * 100) / loan, `Si un crédito de $${pesos(loan)} costó $${pesos(extra)}, ¿qué porcentaje de lo prestado pagaste de más?`,
      `${pesos(extra)} de ${pesos(loan)}.`, `${pesos(extra)} ÷ ${pesos(loan)} = ${dec(extra / loan)} = ${(extra * 100) / loan} %.`, [[extra / loan, "Pásalo a porcentaje: por 100."]]];
  return [`${n} cuotas de $${pesos(cuota)} por $${pesos(loan)}`, extra, level === 3 ? `Una tienda vende algo de $${pesos(loan)} en ${n} cuotas de $${pesos(cuota)}. ¿Cuánto pagas de más?` : `Te prestan $${pesos(loan)} y pagas ${n} cuotas de $${pesos(cuota)}. ¿Cuánto te costó el crédito?`,
    `💳 Total pagado: ${n} · ${pesos(cuota)}. Réstale lo prestado.`, `${pesos(loan + extra)} − ${pesos(loan)} = $${pesos(extra)}.`, [[loan + extra, "Eso es todo lo pagado. El costo es lo que pagaste de más."]]];
}

function sueldoImpuestos(rng, level) {
  if (level <= 1) {
    const neto = 1000 * int(rng, 2, 50);
    const iva = (neto * 19) / 100;
    if (level === 0)
      return [`IVA de $${pesos(neto)}`, iva, `Un producto vale $${pesos(neto)} sin IVA. ¿Cuánto es el IVA (19 %)?`, `🧾 19 % de ${pesos(neto)}.`, `${pesos(neto)} · 0,19 = $${pesos(iva)}.`,
        [[neto + iva, "Ese es el precio con IVA. Pide solo el IVA."], [iva / 10, `19 % de ${pesos(neto)} es ${pesos(iva)}.`]]];
    return [`Precio con IVA de $${pesos(neto)} neto`, neto + iva, `Un producto vale $${pesos(neto)} neto. ¿Cuál es el precio final con IVA?`, "Multiplica por 1,19.", `${pesos(neto)} · 1,19 = $${pesos(neto + iva)}.`,
      [[iva, "Ese es solo el IVA. Súmalo."]]];
  }
  const bruto = 50000 * int(rng, 8, 30);
  if (level === 2)
    return [`Salud 7 % de $${pesos(bruto)}`, (bruto * 7) / 100, `Con un sueldo bruto de $${pesos(bruto)}, ¿cuánto se descuenta para salud (7 %)?`, `7 % de ${pesos(bruto)}.`, `${pesos(bruto)} · 0,07 = $${pesos((bruto * 7) / 100)}.`,
      [[(bruto * 7) / 1000, `7 % de ${pesos(bruto)} es ${pesos((bruto * 7) / 100)}.`]]];
  const d = pick(rng, [17, 18, 19, 20]);
  return [`Bruto $${pesos(bruto)}, descuentos ${d} %`, (bruto * (100 - d)) / 100, `Sueldo bruto $${pesos(bruto)}. Si los descuentos (AFP y salud) suman el ${d} %, ¿cuál es el sueldo líquido?`, `Quedas con el ${100 - d} %.`,
    `${pesos(bruto)} · ${dec((100 - d) / 100)} = $${pesos((bruto * (100 - d)) / 100)}.`, [[(bruto * d) / 100, "Esos son los descuentos. El líquido es lo que queda."]]];
}

function binomial(rng, level) {
  if (level === 0 || level === 2) {
    const n = level === 0 ? int(rng, 3, 4) : int(rng, 2, 5);
    const k = level === 0 ? int(rng, 1, n - 1) : n;
    const ways = fact(n) / (fact(k) * fact(n - k));
    return [`${n} monedas: ${level === 0 ? `exactamente ${k} ${k === 1 ? "cara" : "caras"}` : `${n} caras`}`, ways / 2 ** n, `Lanzas ${n} monedas. ¿Cuál es la probabilidad de ${level === 0 ? `exactamente ${k} ${k === 1 ? "cara" : "caras"}` : `${n} caras`}? Responde como fracción.`,
      `🪙 Cuenta los órdenes con ${k} caras. Total: ${2 ** n}.`, `${ways} de ${2 ** n} = ${ways}/${2 ** n}.`, level === 0 ? [[1 / 2 ** n, `Hay ${ways} órdenes con ${k} ${k === 1 ? "cara" : "caras"}, no 1.`]] : [[0.5, `Cada moneda es 1/2, pero son ${n}: (1/2)${sup(n)}.`]]];
  }
  const [n, p] = level === 1 ? [10 * int(rng, 1, 5), pick(rng, [0.1, 0.2, 0.3, 0.4])] : [4 * int(rng, 3, 10), 0.25];
  return [`Esperanza: ${n} ${level === 1 ? "tiros" : "preguntas"}, p = ${dec(p)}`, cents(n * p), level === 1 ? `Un jugador acierta el ${Math.round(p * 100)} % de sus tiros. ¿Cuántos aciertos espera en ${n} tiros?` : `En una prueba de ${n} preguntas con 4 alternativas, alguien responde al azar. ¿Cuántas espera acertar?`,
    "n · p.", `${n} · ${dec(p)} = ${cents(n * p)}.`, [[n * p * 10, `${dec(p)} · ${n} = ${cents(n * p)}.`]]];
}

function normal(rng, level) {
  const [mu, sd] = pick(rng, [[170, 10], [50, 5], [100, 15], [60, 8]]);
  if (level === 0 || level === 2) {
    const k = level === 0 ? 1 : 2;
    return [`Promedio ${mu}, desv. ${sd}: % entre ${mu - k * sd} y ${mu + k * sd}`, k === 1 ? 68 : 95, `Una medida tiene promedio ${mu} y desviación estándar ${sd}. ¿Qué porcentaje está entre ${mu - k * sd} y ${mu + k * sd}?`,
      `🔔 Es ${k} desviación${k > 1 ? "es" : ""} a cada lado.`, `Entre −${k} y +${k} desviaciones está el ${k === 1 ? 68 : 95} %.`, [[k === 1 ? 95 : 68, "Cuenta cuántas desviaciones hay a cada lado."]]];
  }
  if (level === 1) {
    const z = pick(rng, [-2, -1, 1, 2, 3]);
    return [`z de ${mu + z * sd} con promedio ${mu} y desv. ${sd}`, z, `¿Cuál es el valor z de ${mu + z * sd} (promedio ${mu}, desviación ${sd})?`, `(${mu + z * sd} − ${mu}) ÷ ${sd}.`,
      `${num(z * sd)} ÷ ${sd} = ${num(z)}.`, [[z * sd, `Falta dividir por la desviación (${sd}).`]]];
  }
  return ["% sobre el promedio", 50, "En una distribución normal, ¿qué porcentaje de los datos está sobre el promedio?", "La campana es simétrica.", "La mitad: 50 %.",
    [[68, "La campana es simétrica: la mitad está sobre el promedio."]]];
}

function funcionPotencia(rng, level) {
  if (level === 0) {
    const [a, x] = [int(rng, 2, 5), int(rng, 2, 3)];
    return [`f(${x}) con f(x) = ${a}x³`, a * x ** 3, `Calcula f(${x}).`, `📈 Primero la potencia: ${x}³ = ${x ** 3}.`, `${a} · ${x ** 3} = ${a * x ** 3}.`,
      [[a * x * 3, `${x}³ no es ${x} · 3.`], [(a * x) ** 3, `Primero ${x}³ y después por ${a}.`]]];
  }
  if (level === 1) {
    const x = int(rng, 2, 9);
    return [`f(−${x}) con f(x) = x²`, x * x, `Calcula f(−${x}).`, `(−${x})² = (−${x}) · (−${x}).`, `(−${x}) · (−${x}) = ${x * x}.`,
      [[-x * x, "Menos por menos da más."], [-2 * x, `(−${x})² no es −${x} · 2.`]]];
  }
  if (level === 2) {
    const x = int(rng, 2, 5);
    return [`f(−${x}) con f(x) = x³`, -(x ** 3), `Calcula f(−${x}).`, `(−${x}) · (−${x}) · (−${x}).`, `${x * x} · (−${x}) = −${x ** 3}.`,
      [[x ** 3, "Son tres signos menos: queda negativo."]]];
  }
  const [x, k] = [int(rng, 2, 6), int(rng, 2, 6)];
  return [`f(${x}) con f(x) = ${x * k}/x`, k, `Calcula f(${x}) para f(x) = ${x * k} · x⁻¹ = ${x * k}/x.`, "x⁻¹ = 1/x.", `${x * k} ÷ ${x} = ${k}.`,
    [[x * x * k, "x⁻¹ es 1/x: divide."]]];
}

function funcionesTrigonometricas(rng, level) {
  if (level === 0) {
    const [ang, v, name] = pick(rng, [[90, 1, "sen"], [0, 0, "sen"], [270, -1, "sen"], [0, 1, "cos"], [180, -1, "cos"], [90, 0, "cos"]]);
    return [`${name} ${ang}°`, v, `¿Cuánto vale ${name} ${ang}°?`, "🎡 Piensa en la rueda: el seno es la altura y el coseno, el avance horizontal.", `${name} ${ang}° = ${num(v)}.`,
      [[ang, "El seno y el coseno van de −1 a 1."]]];
  }
  if (level === 1) {
    const A = int(rng, 2, 9);
    return [`Amplitud de ${A} · sen(x)`, A, `¿Cuál es la amplitud de f(x) = ${A} · sen(x)?`, "El número delante del seno.", `Sube hasta ${A} y baja hasta −${A}: amplitud ${A}.`,
      [[2 * A, "La amplitud es cuánto sube desde el centro."]]];
  }
  if (level === 2) {
    const [A, D] = [int(rng, 2, 4), int(rng, 5, 9)];
    const max = rng() < 0.5;
    return [`${max ? "Máximo" : "Mínimo"} de ${A} · sen(t) + ${D}`, max ? D + A : D - A, `Una marea sigue h(t) = ${A} · sen(t) + ${D} metros. ¿Cuál es la altura ${max ? "máxima" : "mínima"}?`,
      `El seno ${max ? "llega hasta 1" : "baja hasta −1"}.`, `${A} · ${max ? 1 : -1} + ${D} = ${max ? D + A : D - A} m.`, [[D, "Ese es el centro."]]];
  }
  const b = pick(rng, [2, 3, 4]);
  return [`Período de sen(${b}x)`, 360 / b, `¿Cuál es el período (en grados) de f(x) = sen(${b}x)?`, `El ${b} hace que vaya ${b} veces más rápido.`, `360° ÷ ${b} = ${360 / b}°.`,
    [[360 * b, "Al revés: va más rápido, se repite antes."]]];
}

// Lote 10: temas que faltaban y electivo de cálculo.

function talloHojas(rng, level) {
  const stem = int(rng, 1, 8);
  const leaves = shuffle(rng, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort((a, b) => a - b);
  const row = `${stem} | ${leaves.join(" ")}`;
  const data = leaves.map((l) => stem * 10 + l);
  if (level === 0 || level === 2) {
    const max = level === 0;
    return [`${row}: ${max ? "mayor" : "menor"} dato`, max ? data[2] : data[0], `En la fila ${row}, ¿cuál es el dato ${max ? "mayor" : "menor"}?`,
      "🌿 El tallo es la decena y la hoja, la unidad.", `Los datos son ${data.join(", ")}.`, [[max ? leaves[2] : leaves[0], "La hoja sola es la unidad. Júntala con el tallo."], [stem, "Ese es el tallo."]]];
  }
  if (level === 1) {
    const a = int(rng, 1, 4);
    const b = int(rng, 1, 4);
    const r1 = `${stem} | ${shuffle(rng, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, a).sort((x, y) => x - y).join(" ")}`;
    const r2 = `${stem + 1} | ${shuffle(rng, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, b).sort((x, y) => x - y).join(" ")}`;
    return [`Tallos ${r1} y ${r2}: ¿cuántos datos?`, a + b, `Un diagrama tiene las filas ${r1} y ${r2}. ¿Cuántos datos hay en total?`, "Cuenta las hojas: cada una es un dato.",
      `${a} + ${b} = ${a + b} datos.`, [[2, "Esos son los tallos. Cada hoja es un dato."]]];
  }
  return [`Edades ${row}: mediana`, data[1], `Las edades de un grupo son ${row}. ¿Cuál es la mediana?`, `Los datos ordenados son ${data.join(", ")}.`,
    `El del medio es ${data[1]}.`, [[leaves[1], "Junta tallo y hoja."], [data[2], "Ese es el mayor."]]];
}

const TILES = [["Cuadrados", 90], ["Triángulos equiláteros", 60], ["Hexágonos", 120]];

function teselados(rng, level) {
  if (level <= 2) {
    const [name, ang] = TILES[level];
    return [`${name} en una esquina`, 360 / ang, `En un teselado de ${name.toLowerCase()} (ángulos de ${ang}°), ¿cuántas figuras se juntan en cada esquina?`, "🧱 Alrededor de un punto hay 360°.",
      `360 ÷ ${ang} = ${360 / ang}.`, [[360 / ang - 1, `Con ${360 / ang - 1} quedaría un hueco.`]]];
  }
  const [name, ang, k] = pick(rng, [["pentágono regular", 108, 3], ["octágono regular", 135, 2]]);
  return [`${name[0].toUpperCase() + name.slice(1)}: ¿falta o sobra?`, 360 - k * ang, `Un ${name} tiene ángulos de ${ang}°. Si juntas ${k} en una esquina, ¿cuántos grados faltan para completar 360°?`,
    `${k} · ${ang} = ${k * ang}.`, `360 − ${k * ang} = ${360 - k * ang}°.`, [[k * ang, "Esa es la suma. Lo que falta es la resta."]]];
}

function construcciones(rng, level) {
  if (level === 0) {
    const l = 2 * int(rng, 2, 15);
    return [`Simetral de ${l} cm`, l / 2, `La simetral corta un segmento de ${l} cm. ¿Cuánto mide cada parte?`, "📐 La simetral corta justo por la mitad.", `${l} ÷ 2 = ${l / 2} cm.`,
      [[l * 2, "La simetral divide en dos partes iguales."]]];
  }
  if (level === 1) {
    const a = 2 * int(rng, 15, 85);
    return [`Bisectriz de ${a}°`, a / 2, `La bisectriz parte un ángulo de ${a}°. ¿Cuánto mide cada parte?`, "La bisectriz divide el ángulo en dos iguales.", `${a} ÷ 2 = ${a / 2}°.`,
      [[a * 2, "La bisectriz divide, no duplica."]]];
  }
  if (level === 2)
    return ["Simetral: ¿ángulo con el segmento?", 90, "¿Qué ángulo forma la simetral con el segmento que corta?", "La simetral es perpendicular.", "Forma un ángulo recto: 90°.",
      [[180, "Perpendicular es una esquina recta: 90°."]]];
  const t = 3 * int(rng, 2, 8);
  return [`Transversal de ${t} cm: hasta el centro`, (2 * t) / 3, `Una transversal de gravedad mide ${t} cm. El centro de gravedad está a 2/3 desde el vértice. ¿A cuántos cm del vértice está?`,
    `2/3 de ${t}.`, `${t} ÷ 3 = ${t / 3}; · 2 = ${(2 * t) / 3} cm.`, [[t / 3, "Ese es 1/3. Desde el vértice son 2/3."], [t / 2, "No es la mitad: 2/3."]]];
}

const BOXES = [[3, 4, 12, 13], [2, 3, 6, 7], [1, 2, 2, 3], [2, 6, 9, 11], [4, 4, 7, 9], [2, 10, 11, 15], [6, 6, 7, 11]];

function pitagoras3d(rng, level) {
  if (level === 0) {
    const [a, b, c] = pick(rng, TRIPLES);
    return [`Piso de ${a} por ${b}: diagonal`, c, `El piso de una caja mide ${a} por ${b}. ¿Cuánto mide la diagonal del piso?`, `📦 Pitágoras: √(${a}² + ${b}²).`, `√(${a * a} + ${b * b}) = ${c}.`,
      [[a + b, "No se suman directo: Pitágoras."]]];
  }
  if (level === 3) {
    const a = int(rng, 1, 5);
    return [`Cubo de arista ${a}: diagonal²`, 3 * a * a, `En un cubo de arista ${a}, ¿cuánto vale el cuadrado de la diagonal?`, `${a}² + ${a}² + ${a}².`, `${a * a} · 3 = ${3 * a * a}.`,
      [[2 * a * a, "Ese es el de una cara. En el cubo son tres."]]];
  }
  const [a, b, c, d] = pick(rng, BOXES);
  return [`Caja ${a}, ${b} y ${c}: diagonal`, d, `¿Cuánto mide la diagonal de una caja de ${a}, ${b} y ${c}?`, `√(${a}² + ${b}² + ${c}²).`, `√(${a * a} + ${b * b} + ${c * c}) = √${d * d} = ${d}.`,
    [[a + b + c, "No se suman directo."], [d * d, "Falta la raíz."]]];
}

function graficosEnganosos(rng, level) {
  const a = int(rng, 40, 98);
  const d = int(rng, 1, 4);
  if (level === 0)
    return [`Barras ${a} y ${a + d}: diferencia`, d, `Un gráfico muestra la barra A en ${a} y la B en ${a + d}, y la B se ve mucho más alta. ¿Cuál es la diferencia real?`, "🔍 Resta los valores, no compares las alturas.",
      `${a + d} − ${a} = ${d}.`, [[a, "Resta los valores."]]];
  if (level === 1) {
    const base = a - int(rng, 1, 4);
    return [`Eje desde ${base}: altura de ${a}`, a - base, `En un gráfico el eje parte en ${base}. ¿Cuántas unidades de alto se dibuja una barra de ${a}?`, `La barra se dibuja desde ${base}.`,
      `${a} − ${base} = ${a - base}.`, [[a, `Se dibuja desde ${base}, no desde 0.`]]];
  }
  if (level === 2) {
    const [before, pct] = [pick(rng, [20, 40, 50, 80, 100, 200]), pick(rng, [5, 10, 20, 25])];
    const up = (before * pct) / 100;
    if (!Number.isInteger(up)) return graficosEnganosos(rng, level);
    return [`Ventas ${before} y ${before + up}: % de aumento`, pct, `Un gráfico muestra ventas de ${before} y ${before + up}, con barras que parecen triplicarse. ¿En qué porcentaje aumentaron de verdad?`,
      `Aumentó ${up} de ${before}.`, `${up} ÷ ${before} = ${pct} %.`, [[up, "Esa es la diferencia. Pásala a porcentaje."], [200, "Las barras engañan. Calcula con los números."]]];
  }
  return ["Eje que parte en: ¿qué valor es honesto?", 0, "Para que la altura de las barras se pueda comparar, ¿en qué valor debe partir el eje?", "Si parte en cero, la altura es proporcional al valor.",
    "En 0.", [[1, "Debe partir en 0."]]];
}

function euclides(rng, level) {
  const [p, q] = pick(rng, [[4, 9], [2, 8], [1, 9], [1, 4], [4, 16], [3, 12], [2, 18], [9, 16], [1, 16], [5, 20]]);
  const h = Math.sqrt(p * q);
  if (level === 0)
    return [`p = ${p}, q = ${q}: altura`, h, `La altura parte la hipotenusa en trozos de ${p} y ${q}. ¿Cuánto mide la altura?`, "📐 altura² = p · q.", `altura² = ${p * q}, altura = ${h}.`,
      [[p * q, "Ese es altura². Saca la raíz."], [p + q, "No se suman: se multiplican."]]];
  if (level === 1)
    return [`altura ${h}, p = ${p}: hipotenusa`, p + q, `La altura mide ${h} y uno de los trozos de la hipotenusa mide ${p}. ¿Cuánto mide la hipotenusa completa?`, "Primero encuentra el otro trozo con altura² = p · q; después súmalos.",
      `${h}² = ${h * h} = ${p} · q → q = ${q}; hipotenusa = ${p} + ${q} = ${p + q}.`, [[q, "Ese es solo el otro trozo: falta sumar p."]]];
  if (level === 2) {
    const [p, q] = pick(rng, [[1, 3], [2, 6], [4, 5], [1, 8], [3, 9], [9, 7], [9, 16], [16, 9], [4, 12], [2, 16]]);
    const c = p + q;
    const cat = Math.sqrt(p * c);
    return [`p = ${p}, c = ${c}: cateto`, cat, `Un trozo de la hipotenusa mide ${p} y la hipotenusa completa, ${c}. ¿Cuánto mide el cateto que está sobre ese trozo?`, "cateto² = p · c.",
      `cateto² = ${p * c}, cateto = ${cat}.`, [[p * c, "Ese es el cateto². Saca la raíz."]]];
  }
  return [`altura ${h}, p = ${p}: q`, q, `La altura mide ${h} y un trozo de la hipotenusa mide ${p}. ¿Cuánto mide el otro trozo?`, `${h}² = ${p} · q.`, `${h * h} = ${p}q, q = ${q}.`,
    [[h / p, `altura² es ${h * h}, no ${h}.`]]];
}

function rectaAjuste(rng, level) {
  if (level === 2) {
    const [x1, y1, m] = [int(rng, 0, 4), int(rng, 0, 6), int(rng, 1, 4)];
    const dx = int(rng, 1, 4);
    return [`Pendiente de (${x1}, ${y1}) a (${x1 + dx}, ${y1 + m * dx})`, m, `Una recta de ajuste pasa por (${x1}, ${y1}) y (${x1 + dx}, ${y1 + m * dx}). ¿Cuál es su pendiente?`,
      "Cuánto sube y ÷ cuánto avanza x.", `${m * dx} ÷ ${dx} = ${m}.`, [[1 / m, "Al revés: lo que sube ÷ lo que avanza."], [m * dx, "Falta dividir por lo que avanza x."]]];
  }
  if (level === 1) {
    const x = 2 * int(rng, 1, 6);
    const b = int(rng, 2, 4);
    return [`y = 0,5x + ${b} con x = ${x}`, x / 2 + b, `Nota y horas de estudio: y = 0,5x + ${b}. ¿Qué nota estimas para ${x} horas?`, `0,5 · ${x} + ${b}.`, `${x / 2} + ${b} = ${x / 2 + b}.`,
      [[0.5 + b, `0,5 · ${x} = ${x / 2}.`]]];
  }
  const [m, b, x] = [int(rng, 2, 5), level === 3 ? 0 : int(rng, 1, 9), int(rng, 2, 9)];
  return [`y = ${m}x${b ? ` + ${b}` : ""} con x = ${x}`, m * x + b, `La recta de ajuste es y = ${m}x${b ? ` + ${b}` : ""}. ¿Qué y estimas para x = ${x}?`, `Reemplaza x por ${x}.`,
    `${m} · ${x}${b ? ` + ${b}` : ""} = ${m * x + b}.`, [[m + x + b, `${m}x es ${m} · ${x}.`]]];
}

function probabilidadSociedad(rng, level) {
  if (level === 0) {
    const k = pick(rng, [2, 4, 5, 10, 20]);
    return [`1 de cada ${k} en %`, 100 / k, `Una noticia dice «1 de cada ${k} jóvenes hace deporte». ¿Qué porcentaje es?`, `📰 1 ÷ ${k}.`, `1 ÷ ${k} = ${dec(1 / k)} = ${100 / k} %.`,
      [[k, `1 de cada ${k} es 1 ÷ ${k}.`], [1 / k, "Pásalo a porcentaje."]]];
  }
  if (level === 1) {
    const [p, n] = [pick(rng, [1, 2, 3, 5]), pick(rng, [100, 200, 500, 1000])];
    return [`${p} % de ${n}`, (p * n) / 100, `Un riesgo es de ${p} %. ¿Cuántas personas de ${pesos(n)} se verían afectadas aproximadamente?`, `${p} de cada 100.`, `${pesos(n)} · ${dec(p / 100)} = ${(p * n) / 100}.`,
      [[p, `${p} % no son ${p} ${p === 1 ? "persona" : "personas"}: es una parte de cada 100.`]]];
  }
  if (level === 2) {
    const [a, k] = [int(rng, 1, 5), int(rng, 2, 4)];
    return [`De ${a} % a ${a * k} %: ¿cuántas veces?`, k, `Un riesgo sube de ${a} % a ${a * k} %. ¿Cuántas veces mayor es ahora?`, `${a * k} ÷ ${a}.`, `${k} veces.`,
      [[a * k - a, `Sube ${a * k - a} puntos, pero es ${k} veces.`]]];
  }
  const p = 10 * int(rng, 1, 9);
  return [`${p} % de lluvia: no llueve`, 100 - p, `El pronóstico dice ${p} % de probabilidad de lluvia. ¿Cuál es la probabilidad (en %) de que no llueva?`, "Las dos suman 100 %.",
    `100 − ${p} = ${100 - p} %.`, [[p, "Esa es la de lluvia."]]];
}

function valorAbsoluto(rng, level) {
  if (level === 0) {
    const n = int(rng, 2, 30);
    return [`|−${n}|`, n, "Calcula el valor absoluto.", "📏 Es la distancia al cero.", `−${n} está a ${n} del cero.`, [[-n, "Una distancia nunca es negativa."]]];
  }
  if (level === 1) {
    const [a, b] = [int(rng, 1, 9), int(rng, 10, 20)];
    return [`|${a} − ${b}|`, b - a, "Calcula.", `Primero lo de adentro: ${a} − ${b}.`, `|−${b - a}| = ${b - a}.`, [[a - b, "El valor absoluto quita el signo."], [a + b, "Primero resta adentro."]]];
  }
  if (level === 2) {
    const [c, x] = [int(rng, 3, 9), int(rng, 0, 2)];
    return [`f(${x}) con f(x) = |x − ${c}|`, c - x, `Calcula f(${x}).`, `|${x} − ${c}|.`, `|${num(x - c)}| = ${c - x}.`, [[x - c, "El valor absoluto es positivo."]]];
  }
  const [first, next, h] = [pick(rng, [800, 1000, 1200]), pick(rng, [300, 400, 500]), int(rng, 2, 6)];
  return [`Estacionamiento: ${h} horas`, first + (h - 1) * next, `Un estacionamiento cobra $${pesos(first)} la primera hora y $${next} cada hora siguiente. ¿Cuánto pagas por ${h} horas?`,
    `Primer tramo: 1 hora. Segundo tramo: ${h - 1} horas más.`, `${pesos(first)} + ${h - 1} · ${next} = $${pesos(first + (h - 1) * next)}.`,
    [[first * h, "Solo la primera hora cuesta " + pesos(first) + "."], [first + h * next, `Después de la primera quedan ${h - 1} horas.`]]];
}

function composicion(rng, level) {
  const x = int(rng, 1, 5);
  const [a, b] = [int(rng, 1, 5), int(rng, 2, 4)];
  const defs = [
    [`f(x) = x + ${a}, g(x) = ${b}x: f(g(${x}))`, (v) => v + a, (v) => b * v, "f(g"],
    [`f(x) = x + ${a}, g(x) = ${b}x: g(f(${x}))`, (v) => v + a, (v) => b * v, "g(f"],
    [`f(x) = x², g(x) = x − ${a}: f(g(${x + a}))`, (v) => v * v, (v) => v - a, "f(g"],
    [`f(x) = ${b}x, g(x) = x + ${a}: f(g(${x}))`, (v) => b * v, (v) => v + a, "f(g"],
  ];
  const [expr, f, g, order] = defs[level];
  const input = level === 2 ? x + a : x;
  const right = order === "f(g" ? f(g(input)) : g(f(input));
  const wrong = order === "f(g" ? g(f(input)) : f(g(input));
  const inner = order === "f(g" ? "g" : "f";
  return [expr, right, `Calcula ${order}(${input})).`, `⚙️ Primero ${inner}(${input}), después la otra función.`, `${inner}(${input}) = ${order === "f(g" ? g(input) : f(input)}; resultado ${right}.`,
    [[wrong, "Aplicaste las funciones en el otro orden. Primero la de adentro."]]];
}

function limites(rng, level) {
  if (level === 0 || level === 3) {
    const [m, b, c] = [int(rng, 1, 5), int(rng, 1, 9), int(rng, 1, 6)];
    const lin = m === 1 ? "x" : `${m}x`;
    return [`lím x→${c} de (${lin} + ${b})`, m * c + b, "Calcula el límite.", `🎯 La función es continua: reemplaza x por ${c}.`, `${m} · ${c} + ${b} = ${m * c + b}.`,
      [[m * c, `Falta sumar ${b}.`]]];
  }
  if (level === 1) {
    const a = int(rng, 1, 6);
    return [`lím x→${a} de (x² − ${a * a})/(x − ${a})`, 2 * a, "Calcula el límite.", `Factoriza: x² − ${a * a} = (x − ${a})(x + ${a}).`, `Se cancela (x − ${a}): queda x + ${a} → ${2 * a}.`,
      [[0, "0 ÷ 0 no es 0: factoriza."], [a, `Queda x + ${a} con x → ${a}.`]]];
  }
  return ["lím x→∞ de 1/x", 0, "¿A qué se acerca 1/x cuando x crece sin parar?", "1/10, 1/100, 1/1.000…", "Se acerca a 0.", [[1, "1/x se hace cada vez más chico."]]];
}

function derivadas(rng, level) {
  if (level === 0) {
    const x = int(rng, 2, 9);
    return [`f(x) = x²: f'(${x})`, 2 * x, `Calcula la derivada de f(x) = x² en x = ${x}.`, "📈 La derivada de x² es 2x.", `f'(x) = 2x; f'(${x}) = ${2 * x}.`,
      [[x * x, `Ese es f(${x}).`], [x, "La derivada de x² es 2x, no x."]]];
  }
  if (level === 1) {
    const [m, b] = [int(rng, 2, 9), int(rng, 1, 9)];
    return [`f(x) = ${m}x + ${b}: f'(x)`, m, `¿Cuál es la derivada de f(x) = ${m}x + ${b}?`, `La derivada de ${m}x es ${m}; la de ${b} es 0.`, `f'(x) = ${m}.`,
      [[m + b, "La derivada de un número solo es 0."], [b, "La derivada de un número solo es 0."]]];
  }
  if (level === 2) {
    const [a, x] = [int(rng, 2, 5), int(rng, 1, 4)];
    return [`f(x) = ${a}x²: f'(${x})`, 2 * a * x, `Calcula f'(${x}) para f(x) = ${a}x².`, `f'(x) = ${a} · 2x = ${2 * a}x.`, `f'(${x}) = ${2 * a * x}.`,
      [[a * x, `Baja el 2 multiplicando: ${a} · 2x = ${2 * a}x.`], [a * x * x, `Ese es f(${x}).`]]];
  }
  const x = int(rng, 1, 4);
  return [`f(x) = x³: f'(${x})`, 3 * x * x, `Calcula f'(${x}) para f(x) = x³.`, "f'(x) = 3x².", `3 · ${x * x} = ${3 * x * x}.`, [[x ** 3, `Ese es f(${x}).`], [3 * x, "Es 3x², no 3x."]]];
}

const SUBS = (n) => String(n).replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[d]);
const SUPS = (n) => String(n).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);

function integrales(rng, level) {
  if (level === 0) {
    const [c, b] = [int(rng, 2, 9), int(rng, 2, 9)];
    return [`∫${SUBS(0)}${SUPS(b)} ${c} dx`, c * b, `Calcula el área bajo f(x) = ${c} entre x = 0 y x = ${b}.`, `🟦 Es un rectángulo de alto ${c} y ancho ${b}.`, `${c} · ${b} = ${c * b}.`,
      [[c + b, "Es un rectángulo: alto por ancho."]]];
  }
  if (level <= 2) {
    const b = 2 * int(rng, 1, 5);
    return [`∫${SUBS(0)}${SUPS(b)} x dx`, (b * b) / 2, `Calcula el área bajo f(x) = x entre 0 y ${b}.`, `Es un triángulo de base ${b} y altura ${b}.`, `${b} · ${b} ÷ 2 = ${(b * b) / 2}.`,
      [[b * b, "Es un triángulo: falta dividir por 2."]]];
  }
  const [v, t] = [pick(rng, [40, 50, 60, 80, 90, 100]), int(rng, 2, 5)];
  return [`Velocidad ${v} km/h por ${t} h`, v * t, `Un auto va a ${v} km/h constante durante ${t} horas. ¿Qué distancia recorre? (Es el área bajo la velocidad.)`, `Rectángulo de alto ${v} y ancho ${t}.`,
    `${v} · ${t} = ${v * t} km.`, [[v + t, "Es un área: se multiplica."], [v / t, "Multiplica, no dividas."]]];
}

// Lote 12: bases de 3° a 5° Básico y problemas de la vida diaria.

function baseMultDosCifras(rng, level) {
  const a = int(rng, 11, level < 2 ? 25 : 45);
  const [t, u] = [int(rng, 1, level < 2 ? 2 : 4), int(rng, 1, 9)];
  const b = 10 * t + u;
  const [p1, p2] = [a * 10 * t, a * u];
  if (level === 3)
    return [`Cajas: ${a} · ${b}`, a * b, `Hay ${a} cajas con ${b} lápices cada una. ¿Cuántos lápices hay?`, `${a} · ${10 * t} y ${a} · ${u}.`, `${p1} + ${p2} = ${a * b} lápices.`,
      [[a + b, "Sumaste. Son grupos iguales: se multiplica."], [p1, `Falta ${a} · ${u} = ${p2}.`]]];
  return [`${a} · ${b}`, a * b, "Multiplica por partes.", `🧱 Separa ${b} en ${10 * t} y ${u}: ${a} · ${10 * t} y ${a} · ${u}.`, `${a} · ${10 * t} = ${p1}; ${a} · ${u} = ${p2}; ${p1} + ${p2} = ${a * b}.`,
    [[p2, `Multiplicaste solo por ${u}. Falta ${a} · ${10 * t}.`], [p1, `Falta ${a} · ${u} = ${p2}.`], [a + b, "Sumaste. Es multiplicar."]]];
}

function baseDivisionLarga(rng, level) {
  if (level === 3) {
    const [d, q] = [int(rng, 3, 9), int(rng, 20, 99)];
    const rest = int(rng, 1, d - 1);
    const n = d * q + rest;
    return [`Resto de ${n} ÷ ${d}`, rest, `Hay ${n} caramelos para repartir en bolsas de ${d}. ¿Cuántos sobran?`, `${n} ÷ ${d}: ¿cuántas bolsas completas y cuánto sobra?`,
      `${d} · ${q} = ${d * q}, sobran ${rest}.`, [[q, "Esas son las bolsas. Lo que sobra es el resto."]]];
  }
  const d = int(rng, 2, 9);
  const q = level === 2 ? 100 * int(rng, 1, 9) + int(rng, 1, 9) : int(rng, 112, Math.floor(999 / d));
  const n = d * q;
  if (n > 999) return baseDivisionLarga(rng, level);
  return [`${n} ÷ ${d}`, q, "Divide paso a paso.", `📦 Reparte de izquierda a derecha: primero las centenas.`, `${n} ÷ ${d} = ${q}. Comprueba: ${q} · ${d} = ${n}.`,
    level === 2 ? [[Number(String(q).replace("0", "")), "Cuando no alcanza, se escribe un 0 en el resultado."]] : [[q - 10, "Revisa el paso de las decenas: lo que sobra se junta con la cifra siguiente."]]];
}

function baseRedondeo(rng, level) {
  if (level <= 1) {
    const tens = int(rng, 1, 9);
    const u = level === 0 ? int(rng, 5, 9) : int(rng, 1, 4);
    const n = tens * 10 + u;
    const r = Math.round(n / 10) * 10;
    return [`${n} a la decena`, r, "Redondea a la decena.", `🎯 Mira la unidad: ${u}. ¿Es 5 o más?`, `${u} ${u >= 5 ? "es 5 o más: sube" : "es menos de 5: se queda"}: ${r}.`,
      [[u >= 5 ? r - 10 : r + 10, u >= 5 ? "Con 5 o más se sube." : "Con menos de 5 se queda."]]];
  }
  if (level === 2) {
    const n = int(rng, 101, 949);
    const r = Math.round(n / 100) * 100;
    return [`${n} a la centena`, r, "Redondea a la centena.", `Mira la decena: ${Math.floor(n / 10) % 10}.`, `${n} → ${r}.`,
      [[Math.round(n / 10) * 10, "Eso es a la decena."], [r === Math.floor(n / 100) * 100 ? r + 100 : r - 100, "Revisa la cifra de las decenas."]]];
  }
  const [a, b] = [100 * int(rng, 1, 5) + pick(rng, [-3, -2, -1, 1, 2, 3]), 100 * int(rng, 1, 4) + pick(rng, [-2, -1, 1, 2, 4])];
  const est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
  return [`Estimar ${a} + ${b}`, est, "Estima la suma redondeando a la centena.", `${a} ≈ ${Math.round(a / 100) * 100} y ${b} ≈ ${Math.round(b / 100) * 100}.`, `${est}.`,
    [[a + b, "Esa es la suma exacta. La estimación usa números redondos."]]];
}

function baseLongitud(rng, level) {
  if (level === 0) {
    const k = int(rng, 2, 9);
    return [`${k} km = ? m`, 1000 * k, "Convierte a metros.", "📏 1 km = 1.000 m. De grande a chica: multiplica.", `${k} · 1.000 = ${pesos(1000 * k)} m.`, [[100 * k, "1 km son 1.000 m, no 100."]]];
  }
  if (level === 1) {
    const k = int(rng, 2, 9);
    return [`${k} m = ? cm`, 100 * k, "Convierte a centímetros.", "1 m = 100 cm.", `${k} · 100 = ${100 * k} cm.`, [[10 * k, "1 m son 100 cm."]]];
  }
  if (level === 2) {
    const cm = 10 * int(rng, 11, 99);
    return [`${cm} cm = ? m`, cm / 100, "Convierte a metros.", "De chica a grande: divide por 100.", `${cm} ÷ 100 = ${dec(cm / 100)} m.`, [[cm / 10, "Se divide por 100, no por 10."], [cm * 100, "De chica a grande se divide."]]];
  }
  const m = 100 * int(rng, 11, 49);
  return [`Caminar ${pesos(m)} m: ¿km?`, m / 1000, `Caminas ${pesos(m)} m hasta el colegio. ¿Cuántos kilómetros son?`, "1.000 m = 1 km.", `${pesos(m)} ÷ 1.000 = ${dec(m / 1000)} km.`, [[m / 100, "Se divide por 1.000."]]];
}

function baseTiempo(rng, level) {
  if (level === 0) {
    const h = int(rng, 2, 6);
    return [`${h} horas = ? minutos`, 60 * h, "Convierte a minutos.", "⏰ 1 hora = 60 minutos.", `${h} · 60 = ${60 * h} minutos.`, [[100 * h, "Una hora tiene 60 minutos, no 100."]]];
  }
  if (level === 1) {
    const [h, m] = [int(rng, 8, 16), 5 * int(rng, 7, 11)];
    const after = 5 * int(rng, 1, 6);
    const dur = 60 - m + after;
    return [`De ${h}:${m} a ${h + 1}:${String(after).padStart(2, "0")}`, dur, `Una clase empieza a las ${h}:${m} y termina a las ${h + 1}:${String(after).padStart(2, "0")}. ¿Cuántos minutos dura?`,
      `Hasta las ${h + 1}:00 hay ${60 - m} minutos.`, `${60 - m} + ${after} = ${dur} minutos.`, [[100 - m + after, "El tiempo no va de 100 en 100: una hora tiene 60 minutos."]]];
  }
  if (level === 2) {
    const h = int(rng, 1, 11);
    return [`${h} de la tarde en formato 24 h`, h + 12, `¿Cómo se escribe las ${h} de la tarde en formato de 24 horas? (Escribe solo la hora.)`, "Después del mediodía se suma 12.", `${h} + 12 = ${h + 12}.`,
      [[h, "En 24 horas, la tarde se cuenta después de 12."]]];
  }
  const mins = pick(rng, [90, 150, 45, 30, 210]);
  return [`${mins} minutos en horas`, mins / 60, `Una película dura ${mins} minutos. ¿Cuántas horas son? (Usa decimales: media hora es 0,5.)`, "60 minutos son 1 hora.", `${mins} ÷ 60 = ${dec(mins / 60)} horas.`,
    [[mins / 100, "No se divide por 100: una hora tiene 60 minutos."]]];
}

function baseMasa(rng, level) {
  if (level === 0) {
    const k = int(rng, 2, 9);
    return [`${k} kg = ? g`, 1000 * k, "Convierte a gramos.", "⚖️ 1 kg = 1.000 g.", `${k} · 1.000 = ${pesos(1000 * k)} g.`, [[100 * k, "1 kg son 1.000 g."]]];
  }
  if (level === 1) {
    const [name, frac_] = pick(rng, [["Medio kilo", 0.5], ["Un cuarto de kilo", 0.25], ["Tres cuartos de kilo", 0.75], ["Un kilo y medio", 1.5], ["Dos kilos y medio", 2.5], ["Un kilo y cuarto", 1.25]]);
    return [`${name} en gramos`, 1000 * frac_, `¿Cuántos gramos son ${name.toLowerCase()}?`, `Parte de 1.000 g.`, `${dec(frac_)} · 1.000 = ${pesos(1000 * frac_)} g.`, [[100 * frac_, "1 kg son 1.000 g."]]];
  }
  if (level === 2) {
    const [a, b] = [50 * int(rng, 4, 18), 50 * int(rng, 4, 18)];
    return [`${a} g + ${b} g en kg`, (a + b) / 1000, `Compras ${a} g de pan y ${b} g de queso. ¿Cuántos kilos son en total?`, "Suma los gramos y divide por 1.000.", `${pesos(a + b)} g = ${dec((a + b) / 1000)} kg.`,
      [[a + b, "Eso son gramos. Pásalo a kilos."]]];
  }
  const [k, g] = [int(rng, 2, 5), 50 * int(rng, 2, 18)];
  return [`${k} kg − ${g} g en g`, 1000 * k - g, `Tienes ${k} kg de harina y usas ${g} g. ¿Cuántos gramos quedan?`, `Primero pasa ${k} kg a gramos.`, `${pesos(1000 * k)} − ${g} = ${pesos(1000 * k - g)} g.`,
    [[k - g, "Primero pasa todo a gramos."]]];
}

function basePerimetro(rng, level) {
  if (level === 0 || level === 3) {
    const [l, w] = [int(rng, 3, 12), int(rng, 2, 9)];
    if (level === 3)
      return [`Huerto de ${l} m por ${w} m: malla`, 2 * (l + w), `Quieres poner malla alrededor de un huerto de ${l} m por ${w} m. ¿Cuántos metros de malla necesitas?`, `Es el perímetro: (${l} + ${w}) · 2.`,
        `${l + w} · 2 = ${2 * (l + w)} m.`, [[l * w, "Ese es el área. La malla va por el borde."], [l + w, "Eso es medio borde."]]];
    return [`Rectángulo de ${l} cm por ${w} cm: perímetro`, 2 * (l + w), "Calcula el perímetro en cm.", `🚶 Suma los 4 lados: ${l} + ${w} + ${l} + ${w}.`, `${2 * (l + w)} cm.`,
      [[l * w, "Ese es el área. El perímetro suma el borde."], [l + w, "Faltan los otros dos lados."]]];
  }
  if (level === 1) {
    const a = int(rng, 3, 12);
    return [`Cuadrado de lado ${a} cm: perímetro`, 4 * a, "Calcula el perímetro en cm.", "4 lados iguales.", `${a} · 4 = ${4 * a} cm.`, [[a * a, "Ese es el área."]]];
  }
  const [a, b, c] = pick(rng, [[3, 4, 5], [5, 5, 6], [6, 8, 10], [4, 4, 4], [5, 12, 13], [7, 7, 3]]);
  return [`Triángulo de ${a}, ${b} y ${c} cm: perímetro`, a + b + c, "Calcula el perímetro en cm.", "Suma los 3 lados.", `${a} + ${b} + ${c} = ${a + b + c} cm.`, [[a * b * c, "Multiplicaste. El perímetro suma."]]];
}

function baseFraccionesEquivalentes(rng, level) {
  const b = int(rng, 2, 5);
  const a = int(rng, 1, b - 1);
  const k = int(rng, 2, 5);
  if (gcd(a, b) !== 1) return baseFraccionesEquivalentes(rng, level);
  if (level <= 1)
    return [`${a}/${b} = ?/${b * k}`, a * k, "¿Qué número va arriba?", `🍕 Abajo, ${b} se multiplicó por ${k}. Haz lo mismo arriba.`, `${a} · ${k} = ${a * k}: ${a}/${b} = ${a * k}/${b * k}.`,
      [[a + b * k - b, "No se suma: se multiplica."]]];
  return [`${a * k}/${b * k} = ${a}/?`, b, "Simplifica. ¿Qué número va abajo?", `Arriba se dividió por ${k}.`, `${b * k} ÷ ${k} = ${b}: ${a * k}/${b * k} = ${a}/${b}.`,
    [[b * k - (a * k - a), "Se divide, no se resta."]]];
}

function problemasCompras(rng, level) {
  if (level === 0) {
    const [n, p, q] = [int(rng, 2, 6), 50 * int(rng, 4, 10), 100 * int(rng, 8, 20)];
    return [`${n} · ${p} + ${q}`, n * p + q, `Compras ${n} panes de $${p} y una leche de $${pesos(q)}. ¿Cuánto pagas?`, `🛒 Primero los panes: ${n} · ${p}.`, `${pesos(n * p)} + ${pesos(q)} = $${pesos(n * p + q)}.`,
      [[p + q, `Son ${n} panes: ${n} · ${p}.`]]];
  }
  if (level === 1) {
    const bill = pick(rng, [5000, 10000, 20000]);
    const total = 100 * int(rng, 10, bill / 100 - 5);
    return [`Vuelto de $${pesos(bill)} con $${pesos(total)}`, bill - total, `Gastas $${pesos(total)} y pagas con $${pesos(bill)}. ¿Cuánto vuelto recibes?`, "Billete menos total.", `${pesos(bill)} − ${pesos(total)} = $${pesos(bill - total)}.`,
      [[bill + total, "Sumaste. El vuelto es la resta."]]];
  }
  if (level === 2) {
    const [unit, n] = [100 * int(rng, 3, 8), 3];
    const offer = unit * n - 100 * int(rng, 1, 4);
    return [`Oferta ${n} × $${pesos(offer)} o 1 × $${unit}`, unit * n - offer, `Un jugo cuesta $${unit}, o ${n} por $${pesos(offer)}. ¿Cuánto ahorras comprando ${n} con la oferta?`, `Sin oferta: ${n} · ${unit}.`,
      `${pesos(unit * n)} − ${pesos(offer)} = $${pesos(unit * n - offer)}.`, [[offer - unit, `Sin oferta ${n} jugos cuestan ${pesos(unit * n)}.`]]];
  }
  const [n, p] = [int(rng, 2, 6), 50 * int(rng, 15, 40)];
  return [`Cuadernos: ${n} de $${pesos(p)}`, n * p, `Compras ${n} cuadernos de $${pesos(p)}. ¿Cuánto pagas?`, `${pesos(p)} · ${n}.`, `$${pesos(n * p)}.`, [[p + n, `Son ${n} cuadernos: se multiplica.`]]];
}

function problemasAhorro(rng, level) {
  const save = 1000 * int(rng, 2, 6);
  if (level === 0) {
    const [meta, have] = [5000 * int(rng, 4, 10), 1000 * int(rng, 2, 9)];
    return [`Meta ${pesos(meta)}, tienes ${pesos(have)}`, meta - have, `Quieres algo de $${pesos(meta)} y tienes $${pesos(have)}. ¿Cuánto te falta?`, "🐷 Meta menos lo que tienes.", `${pesos(meta)} − ${pesos(have)} = $${pesos(meta - have)}.`,
      [[meta + have, "Sumaste. Lo que falta es la resta."]]];
  }
  if (level === 1) {
    const weeks = int(rng, 3, 9);
    return [`Faltan ${pesos(save * weeks)}, ahorras ${pesos(save)}`, weeks, `Te faltan $${pesos(save * weeks)} y ahorras $${pesos(save)} por semana. ¿Cuántas semanas necesitas?`, "Divide lo que falta por lo de cada semana.",
      `${pesos(save * weeks)} ÷ ${pesos(save)} = ${weeks} semanas.`, [[save * weeks - save, "Restaste. Es una división."]]];
  }
  if (level === 2) {
    const weeks = int(rng, 3, 8);
    const falta = save * weeks + 1000 * int(rng, 1, save / 1000 - 1);
    return [`Faltan ${pesos(falta)}, ahorras ${pesos(save)}`, weeks + 1, `Te faltan $${pesos(falta)} y ahorras $${pesos(save)} por semana. ¿Cuántas semanas necesitas para completar?`,
      `${pesos(falta)} ÷ ${pesos(save)} no es exacto. ¿Alcanza con ${weeks}?`, `Con ${weeks} semanas juntas ${pesos(save * weeks)}: falta. Necesitas ${weeks + 1}.`, [[weeks, `Con ${weeks} semanas aún falta: necesitas una más.`]]];
  }
  const [daily, days] = [100 * int(rng, 2, 10), pick(rng, [7, 14, 30])];
  return [`Ahorro diario ${daily} por ${days} días`, daily * days, `Ahorras $${daily} cada día durante ${days} días. ¿Cuánto juntas?`, `${daily} · ${days}.`, `$${pesos(daily * days)}.`, [[daily + days, "Sumaste. Es multiplicar."]]];
}

function problemasRecetas(rng, level) {
  if (level === 0) {
    const [base, eggs, k] = [int(rng, 2, 4), int(rng, 1, 3), int(rng, 2, 3)];
    return [`Receta para ${base} con ${eggs} huevo${eggs > 1 ? "s" : ""}; para ${base * k}`, eggs * k, `Una receta para ${base} personas lleva ${eggs} huevo${eggs > 1 ? "s" : ""}. ¿Cuántos huevos necesitas para ${base * k} personas?`,
      `🍳 ${base * k} personas es ${k} veces ${base}.`, `${eggs} · ${k} = ${eggs * k} huevos.`, [[eggs + base * k - base, "No se suma: se multiplica."]]];
  }
  if (level === 1) {
    const [k, per] = [int(rng, 2, 4), 50 * int(rng, 1, 4)];
    const small = int(rng, 1, 3);
    return [`Para ${small * k} con ${per * small * k} g de harina; para ${small}`, per * small, `Una receta para ${small * k} personas usa ${per * small * k} g de harina. ¿Cuánta harina necesitas para ${small} persona${small > 1 ? "s" : ""}?`,
      `${small * k} personas es ${k} veces ${small}: divide por ${k}.`, `${per * small * k} ÷ ${k} = ${per * small} g.`, [[per * small * k * k, "Se divide, no se multiplica."]]];
  }
  if (level === 2) {
    const [base, k] = [int(rng, 2, 6), int(rng, 2, 4)];
    return [`Para ${base} con 1/2 taza de azúcar; para ${base * k}`, k / 2, `Una receta para ${base} personas usa 1/2 taza de azúcar. ¿Cuántas tazas para ${base * k} personas?`, `${base * k} es ${k} veces ${base}.`, `1/2 · ${k} = ${dec(k / 2)} tazas.`,
      [[0.5, `Hay que multiplicar por ${k}.`]]];
  }
  const [n, per] = [int(rng, 3, 6), 50 * int(rng, 2, 6)];
  return [`Para ${n} con ${per * n} ml de leche; para 1`, per, `Una receta para ${n} personas usa ${per * n} ml de leche. ¿Cuánta leche es por persona?`, `Divide por ${n}.`, `${per * n} ÷ ${n} = ${per} ml.`,
    [[per * n * n, `Se reparte entre ${n}: se divide.`]]];
}

function problemasCuentas(rng, level) {
  if (level === 0) {
    const bill = 1000 * int(rng, 8, 60);
    return [`Propina 10 % de ${pesos(bill)}`, bill / 10, `La cuenta del restorán es $${pesos(bill)}. ¿Cuánto es la propina del 10 %?`, "🧾 El 10 % es dividir por 10.", `${pesos(bill)} ÷ 10 = $${pesos(bill / 10)}.`,
      [[bill / 100, "10 % es dividir por 10, no por 100."]]];
  }
  if (level === 1) {
    const [n, each] = [int(rng, 2, 6), 100 * int(rng, 30, 120)];
    return [`${pesos(n * each)} entre ${n}`, each, `Una cuenta de $${pesos(n * each)} la pagan ${n} personas por igual. ¿Cuánto paga cada una?`, `Divide por ${n}.`, `${pesos(n * each)} ÷ ${n} = $${pesos(each)}.`,
      [[n * each * n, "Se reparte: se divide."]]];
  }
  if (level === 2) {
    const [bill, pct] = [10000 * int(rng, 1, 5), pick(rng, [5, 10, 20])];
    const up = (bill * pct) / 100;
    return [`Luz: ${pesos(bill)} con ${pct} % de aumento`, bill + up, `La cuenta de la luz era $${pesos(bill)} y sube ${pct} %. ¿Cuánto será?`, `${pct} % de ${pesos(bill)} es ${pesos(up)}.`, `${pesos(bill)} + ${pesos(up)} = $${pesos(bill + up)}.`,
      [[up, "Ese es el aumento. Súmalo a la cuenta."]]];
  }
  const [m3, price] = [int(rng, 8, 25), 100 * int(rng, 5, 12)];
  return [`Agua: ${m3} m³ a $${price}`, m3 * price, `Una familia gastó ${m3} m³ de agua y cada m³ cuesta $${price}. ¿Cuánto paga?`, `${m3} · ${price}.`, `$${pesos(m3 * price)}.`, [[m3 + price, "Sumaste. Se multiplica."]]];
}

function problemasViajes(rng, level) {
  if (level === 0) {
    const [v, t] = [10 * int(rng, 4, 11), int(rng, 2, 5)];
    return [`${v} km/h por ${t} h`, v * t, `Un bus va a ${v} km/h durante ${t} horas. ¿Cuántos km recorre?`, "🚌 Distancia = velocidad · tiempo.", `${v} · ${t} = ${v * t} km.`, [[v + t, "Sumaste. Se multiplica."]]];
  }
  if (level === 1 || level === 3) {
    const [v, t] = level === 1 ? [10 * int(rng, 5, 12), int(rng, 2, 6)] : [5 * int(rng, 2, 4), int(rng, 2, 5)];
    return [`${v * t} km a ${v} km/h`, t, `Un viaje de ${v * t} km a ${v} km/h, ¿cuántas horas dura?`, "Tiempo = distancia ÷ velocidad.", `${v * t} ÷ ${v} = ${t} horas.`, [[v * t * v, "Tiempo = distancia ÷ velocidad: se divide."]]];
  }
  const [h, m] = [int(rng, 7, 15), 5 * int(rng, 4, 11)];
  const [dh, dm] = [int(rng, 1, 3), 5 * int(rng, 3, 11)];
  const total = m + dm;
  const arrive = total % 60;
  return [`Sale ${h}:${String(m).padStart(2, "0")}, dura ${dh} h ${dm} min: ¿minutos de llegada?`, arrive,
    `Un bus sale a las ${h}:${String(m).padStart(2, "0")} y el viaje dura ${dh} ${dh === 1 ? "hora" : "horas"} y ${dm} minutos. ¿Cuántos minutos marca el reloj al llegar?`,
    `Suma los minutos: ${m} + ${dm}. Si pasa de 60, se completa una hora más.`, `${m} + ${dm} = ${total} minutos${total >= 60 ? `: es 1 hora y ${arrive} minutos` : ""}. Llega a las ${h + dh + Math.floor(total / 60)}:${String(arrive).padStart(2, "0")}.`,
    total >= 60 ? [[total, `${total} minutos es 1 hora y ${arrive} minutos.`]] : []];
}

function problemasPintar(rng, level) {
  if (level === 0) {
    const [l, h] = [int(rng, 3, 8), int(rng, 2, 4)];
    return [`Pared ${l} m por ${h} m: área`, l * h, `Quieres pintar una pared de ${l} m de largo y ${h} m de alto. ¿Cuántos m² tiene?`, "🎨 Área = largo · alto.", `${l} · ${h} = ${l * h} m².`,
      [[2 * (l + h), "Ese es el perímetro. Para pintar se usa el área."], [l + h, "Sumaste. Es multiplicar."]]];
  }
  if (level === 1) {
    const cover = pick(rng, [4, 5, 6]);
    const area = cover * int(rng, 2, 5) + int(rng, 1, cover - 1);
    const tins = Math.ceil(area / cover);
    return [`${area} m², tarro de ${cover} m²: tarros`, tins, `Cada tarro pinta ${cover} m². ¿Cuántos tarros necesitas para ${area} m²?`, `${area} ÷ ${cover} no es exacto. ¿Alcanza con ${tins - 1}?`,
      `Con ${tins - 1} tarros pintas ${cover * (tins - 1)} m²: falta. Compras ${tins}.`, [[tins - 1, "Con esos tarros falta pintar: compra uno más."]]];
  }
  const [l, w] = [int(rng, 3, 8), int(rng, 2, 6)];
  if (level === 2) {
    const box = pick(rng, [1, 2]);
    if ((l * w) % box) return problemasPintar(rng, level);
    return [`Piso ${l} m por ${w} m, caja de ${box} m²: cajas`, (l * w) / box, `Un piso mide ${l} m por ${w} m. Cada caja de baldosas cubre ${box} m². ¿Cuántas cajas necesitas?`, `Área: ${l} · ${w}. Después ÷ ${box}.`,
      `${l * w} ÷ ${box} = ${(l * w) / box} cajas.`, [[(2 * (l + w)) / box, "Usaste el perímetro. Se usa el área."]]];
  }
  return [`Pieza ${l} m por ${w} m, baldosa de 1 m²: baldosas`, l * w, `Una pieza mide ${l} m por ${w} m. Cada baldosa mide 1 m². ¿Cuántas baldosas necesitas?`, `Área: ${l} · ${w}.`, `${l * w} baldosas.`,
    [[2 * (l + w), "Ese es el perímetro. Para el piso, el área."]]];
}

// Lote 13: temas que faltaban de 3° Básico a 3° Medio.
// Coordenadas «(x, y)» con signo menos tipográfico.
const pt = (x, y) => `(${num(x)}, ${num(y)})`;

function baseArea(rng, level) {
  if (level === 0) {
    const [a, b] = [int(rng, 2, 9), int(rng, 2, 9)];
    return [`Rectángulo de ${a} por ${b} cuadraditos: área`, a * b, `Un rectángulo mide ${a} cuadraditos de largo y ${b} de alto. ¿Cuántos cuadraditos cubren su superficie?`,
      `🟦 Son ${b} filas iguales de cuadraditos.`, `${b} filas de ${a} cuadraditos: ${a} · ${b} = ${a * b}.`,
      [[2 * (a + b), "Ese es el perímetro (el borde). El área cuenta los cuadraditos de adentro."], [a + b, "Se multiplica: son filas iguales de cuadraditos."]]];
  }
  if (level === 1) {
    const n = int(rng, 3, 12);
    return [`Cuadrado de lado ${n} cm: área`, n * n, `¿Cuál es el área de un cuadrado de ${n} cm de lado, en cm²?`, "En un cuadrado, el largo y el ancho miden lo mismo.", `${n} · ${n} = ${n * n} cm².`,
      [[4 * n, "Ese es el perímetro. El área es lado · lado."], [2 * n, "Es lado · lado, no lado · 2."]]];
  }
  if (level === 2) {
    const [b, h] = [int(rng, 2, 9), int(rng, 3, 12)];
    return [`Rectángulo de ${b * h} cm² con base ${b} cm: altura`, h, `Un rectángulo tiene ${b * h} cm² de área y su base mide ${b} cm. ¿Cuánto mide su altura?`,
      "Área = base · altura. ¿Qué número multiplicado por la base da el área?", `${b * h} ÷ ${b} = ${h} cm. Comprobación: ${b} · ${h} = ${b * h}.`,
      [[b * h - b, "Se divide el área por la base, no se resta."]]];
  }
  const [a, b, c, d] = [int(rng, 4, 9), int(rng, 2, 4), int(rng, 2, 4), int(rng, 2, 5)];
  return [`Figura en L: ${a} por ${b} más ${c} por ${d}`, a * b + c * d, `Una figura en forma de L se arma con un rectángulo de ${a} cm por ${b} cm y otro de ${c} cm por ${d} cm. ¿Cuál es su área en cm²?`,
    "Calcula el área de cada rectángulo por separado y después júntalas.", `${a} · ${b} = ${a * b}; ${c} · ${d} = ${c * d}; ${a * b} + ${c * d} = ${a * b + c * d} cm².`,
    [[a * b, "Falta sumar el área del otro rectángulo."], [a * b * c * d, "Las áreas se suman, no se multiplican."]]];
}

const BASE_NAME = { 3: "triangular", 4: "cuadrada", 5: "pentagonal", 6: "hexagonal", 8: "octogonal" };
function baseCuerpos(rng, level) {
  const what = pick(rng, ["caras", "aristas", "vértices"]);
  const cuantas = what === "vértices" ? "¿Cuántos" : "¿Cuántas";
  if (level === 0) {
    const [v, why] = { caras: [6, "arriba, abajo y 4 a los lados: 6 caras."], aristas: [12, "4 arriba, 4 abajo y 4 de pie: 12 aristas."], vértices: [8, "4 esquinas arriba y 4 abajo: 8 vértices."] }[what];
    return [`Cubo: ¿${what}?`, v, `${cuantas} ${what} tiene un cubo?`, "🎲 Piensa en un dado y recórrelo de arriba hacia abajo.", `Un cubo tiene ${why}`,
      [[6, "Esas son las caras."], [12, "Esas son las aristas (los bordes)."], [8, "Esos son los vértices (las esquinas)."]].filter(([n]) => n !== v)];
  }
  const n = pick(rng, [3, 4, 5, 6, 8]);
  if (level === 1) {
    const [v, hint, why] = {
      caras: [n + 2, "Cuenta las dos bases y una cara lateral por cada lado de la base.", `2 bases + ${n} caras laterales = ${n + 2} caras.`],
      aristas: [3 * n, "Cuenta los bordes de la base de arriba, los de abajo y los que van de pie.", `${n} arriba + ${n} abajo + ${n} de pie = ${3 * n} aristas.`],
      vértices: [2 * n, "Cuenta las esquinas de la base de arriba y las de abajo.", `${n} arriba + ${n} abajo = ${2 * n} vértices.`],
    }[what];
    return [`Prisma de base ${BASE_NAME[n]}: ¿${what}?`, v, `Un prisma tiene dos bases iguales y caras laterales con forma de rectángulo. ${cuantas} ${what} tiene un prisma de base ${BASE_NAME[n]} (${n} lados)?`,
      `📦 ${hint}`, why, [[n, `La base tiene ${n} lados, pero el prisma tiene más ${what}.`]]];
  }
  if (level === 2) {
    const [v, hint, why] = {
      caras: [n + 1, "Cuenta la base y un triángulo por cada lado de la base.", `1 base + ${n} triángulos = ${n + 1} caras.`],
      aristas: [2 * n, "Cuenta los bordes de la base y los que suben hasta la punta.", `${n} en la base + ${n} hasta la punta = ${2 * n} aristas.`],
      vértices: [n + 1, "Cuenta las esquinas de la base y la punta.", `${n} esquinas + 1 punta = ${n + 1} vértices.`],
    }[what];
    return [`Pirámide de base ${BASE_NAME[n]}: ¿${what}?`, v, `Una pirámide tiene una base y caras con forma de triángulo que se juntan en una punta. ${cuantas} ${what} tiene una pirámide de base ${BASE_NAME[n]} (${n} lados)?`,
      `🔺 ${hint}`, why, [[n, `La base tiene ${n} lados, pero la pirámide tiene más ${what}.`]]];
  }
  const prism = rng() < 0.5;
  const [c, v, a] = prism ? [n + 2, 2 * n, 3 * n] : [n + 1, n + 1, 2 * n];
  return [`Poliedro con ${c} caras y ${v} vértices: ¿aristas?`, a, "En todo poliedro se cumple la fórmula de Euler: caras + vértices − aristas = 2. ¿Cuántas aristas tiene?",
    "Reemplaza en la fórmula y despeja las aristas.", `${c} + ${v} − aristas = 2, así que aristas = ${c + v} − 2 = ${a}.`, [[c + v, "Falta restar 2."], [c + v + 2, "Se resta 2, no se suma."]]];
}

const SYMMETRIC = [
  ["un cuadrado", 4, "por la mitad de los lados (2) y por las diagonales (2)", [2, "Además de las mitades de los lados, las dos diagonales también son ejes de simetría."]],
  ["un rectángulo que no es cuadrado", 2, "solo por la mitad de los lados: las diagonales no calzan", [4, "En un rectángulo no cuadrado, las diagonales no calzan al doblar."]],
  ["un triángulo equilátero", 3, "desde cada vértice hasta la mitad del lado opuesto", [1, "Los 3 lados son iguales: tiene 3 ejes, uno desde cada vértice."]],
  ["un rombo que no es cuadrado", 2, "solo por sus dos diagonales", [4, "En un rombo no cuadrado, solo las dos diagonales calzan al doblar."]],
  ["un triángulo isósceles que no es equilátero", 1, "solo por la línea que baja desde el vértice entre los lados iguales", [3, "Solo el triángulo equilátero tiene 3 ejes; el isósceles tiene 1 eje que baja entre sus dos lados iguales."]],
];
function baseSimetria(rng, level) {
  if (level === 0) {
    const [name, v, why, wrong] = pick(rng, SYMMETRIC);
    return [`Ejes de simetría de ${name}`, v, `¿Cuántos ejes de simetría tiene ${name}? Un eje de simetría divide la figura en dos mitades que calzan al doblarla.`,
      "🪞 Imagina que doblas la figura: ¿por cuántas líneas distintas calzan las dos mitades?", `Tiene ${v}: ${why}.`, [wrong, [0, "Sí tiene: prueba doblándola por la mitad."]]];
  }
  if (level === 1) {
    const n = int(rng, 5, 10);
    return [`Ejes de simetría de un polígono regular de ${n} lados`, n, `Un polígono regular tiene todos sus lados y ángulos iguales. ¿Cuántos ejes de simetría tiene uno de ${n} lados?`,
      "Compara con el triángulo equilátero (3 lados) y el cuadrado (4 lados): ¿qué relación ves?", `Tiene ${n} ejes, tantos como lados.`, [[2 * n, `Cada eje pasa por dos puntos de la figura: se cuentan ${n} ejes.`]]];
  }
  if (level === 2) {
    const [e, d] = [int(rng, 4, 12), int(rng, 1, 4)];
    const a = e - d;
    return [`Reflejo de ${a} con el espejo en ${e}`, e + d, `En una recta numérica hay un espejo en el ${e}. ¿En qué número queda el reflejo del punto ${a}?`,
      `¿A cuántos pasos del espejo está el ${a}? El reflejo queda a los mismos pasos, al otro lado.`, `${a} está a ${d} pasos del espejo: ${e} + ${d} = ${e + d}.`,
      [[a + e, "No se suman: se cuentan los pasos hasta el espejo."], [e, "Ese es el espejo. El reflejo queda al otro lado."]]];
  }
  const k = int(rng, 3, 15);
  return [`Mitad pintada: ${k} cuadraditos; figura completa`, 2 * k, `Un dibujo simétrico tiene ${k} cuadraditos pintados a la izquierda del eje. Al completarlo, ¿cuántos cuadraditos pintados tiene en total?`,
    "El lado derecho es el reflejo del izquierdo.", `${k} + ${k} = ${2 * k} cuadraditos.`, [[k, "Falta el otro lado del eje."]]];
}

const TURNS = [["un cuarto de vuelta", 90, "360 ÷ 4"], ["media vuelta", 180, "360 ÷ 2"], ["tres cuartos de vuelta", 270, "3 · 90"], ["un tercio de vuelta", 120, "360 ÷ 3"], ["un sexto de vuelta", 60, "360 ÷ 6"]];
function baseAngulosTipos(rng, level) {
  if (level === 0) {
    const a = 5 * int(rng, 2, 16);
    return [`Le falta a ${a}° para un ángulo recto`, 90 - a, `Un ángulo recto mide 90°. ¿Cuántos grados le faltan a un ángulo de ${a}° para ser recto?`,
      "📐 Un ángulo recto es la esquina de una hoja de cuaderno.", `90 − ${a} = ${90 - a}°.`, [[180 - a, "Eso le falta para un ángulo llano (180°). El recto mide 90°."]]];
  }
  if (level === 1) {
    const a = 10 * int(rng, 2, 17);
    return [`Le falta a ${a}° para un ángulo llano`, 180 - a, `Un ángulo llano mide 180°: es media vuelta, una línea recta. ¿Cuántos grados le faltan a un ángulo de ${a}°?`,
      "Un ángulo llano forma una línea recta.", `180 − ${a} = ${180 - a}°.`, [[Math.abs(90 - a), "Eso es respecto del recto (90°). El llano mide 180°."]]];
  }
  if (level === 2) {
    const [name, v, how] = pick(rng, TURNS);
    return [`${name[0].toUpperCase() + name.slice(1)} en grados`, v, `¿Cuántos grados gira algo que da ${name}?`, "🔄 Una vuelta completa son 360°.", `${how} = ${v}°.`,
      [[360, "Esa es la vuelta completa."]]];
  }
  const h = int(rng, 1, 11);
  const k = Math.min(h, 12 - h);
  return [`Reloj a las ${h}:00: ángulo entre las manecillas`, 30 * k, `A las ${h}:00, ¿cuántos grados mide el ángulo menor entre las manecillas del reloj?`,
    "🕒 Entre dos números seguidos del reloj hay 360 ÷ 12 = 30°.", `Hay ${k} espacios de 30° entre las manecillas: ${k} · 30 = ${30 * k}°.`,
    h > 6 ? [[30 * h, "Ese es el ángulo mayor. Se pide el menor."]] : [[h, "Cada espacio entre dos números del reloj vale 30°, no 1°."]]];
}

function baseGraficosBarras(rng, level) {
  if (level === 0) {
    const [k, n] = [pick(rng, [2, 5, 10]), int(rng, 2, 8)];
    return [`Pictograma: cada ícono vale ${k}; hay ${n} íconos`, k * n, `En un pictograma, cada 🍎 representa ${k} manzanas. Si hay ${n} 🍎 dibujadas, ¿cuántas manzanas son?`,
      "Cada dibujo vale más de uno: fíjate en la clave del pictograma.", `${n} · ${k} = ${k * n} manzanas.`, [[n, `Cada 🍎 vale ${k}, no 1.`]]];
  }
  if (level === 1) {
    const a = 5 * int(rng, 2, 12);
    let b = 5 * int(rng, 2, 12);
    if (b === a) b = a + 5;
    return [`Barras: lunes ${a}, martes ${b}: diferencia`, Math.abs(a - b), `En un gráfico de barras, el lunes se vendieron ${a} helados y el martes ${b}. ¿Cuántos helados más se vendieron el día con más ventas?`,
      "📊 Compara la barra más alta con la más baja.", `${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)} helados.`, [[a + b, "Ese es el total. Se pide la diferencia."]]];
  }
  if (level === 2) {
    const [a, b, c] = [5 * int(rng, 2, 10), 5 * int(rng, 2, 10), 5 * int(rng, 2, 10)];
    return [`Barras: ${a}, ${b} y ${c}: total`, a + b + c, `Un gráfico de barras muestra los libros leídos por tres cursos: ${a}, ${b} y ${c}. ¿Cuántos libros leyeron en total?`,
      "Junta lo que muestra cada barra.", `${a} + ${b} + ${c} = ${a + b + c} libros.`, [[Math.max(a, b, c), "Esa es solo la barra más alta."]]];
  }
  const [k, n] = [pick(rng, [2, 4, 5, 10]), int(rng, 3, 9)];
  return [`Pictograma: cada ícono vale ${k}; total ${k * n}: ¿íconos?`, n, `En un pictograma, cada ⭐ representa ${k} estudiantes. Para mostrar ${k * n} estudiantes, ¿cuántas ⭐ hay que dibujar?`,
    `¿Cuántas veces cabe ${k} en ${k * n}?`, `${k * n} ÷ ${k} = ${n} ⭐.`, [[k * n, `Cada ⭐ vale ${k}: hay que dividir.`]]];
}

function baseDivisionResto(rng, level) {
  if (level === 3) {
    const [d, q] = [int(rng, 3, 9), int(rng, 4, 15)];
    const r = int(rng, 1, d - 1);
    return [`Cociente ${q}, divisor ${d}, resto ${r}: dividendo`, d * q + r, `En una división, el cociente es ${q}, el divisor es ${d} y el resto es ${r}. ¿Qué número se dividió?`,
      "Dividendo = divisor · cociente + resto.", `${d} · ${q} + ${r} = ${d * q} + ${r} = ${d * q + r}.`, [[d * q, "Falta sumar el resto."]]];
  }
  const g = int(rng, 3, 6);
  const q = int(rng, 3, 9);
  const r = int(rng, 1, g - 1);
  const n = g * q + r;
  if (level === 0)
    return [`${n} estudiantes en grupos de ${g}: grupos completos`, q, `${n} estudiantes se ordenan en grupos de ${g}. ¿Cuántos grupos completos se forman?`,
      `¿Cuántas veces cabe ${g} en ${n}?`, `${g} · ${q} = ${g * q} y sobran ${r}: ${q} grupos completos.`, [[q + 1, `El último grupo tendría solo ${r}: no está completo.`]]];
  if (level === 1)
    return [`${n} estudiantes en grupos de ${g}: sobran`, r, `${n} estudiantes se ordenan en grupos de ${g}. ¿Cuántos estudiantes quedan sin grupo completo?`,
      "Primero arma todos los grupos completos que puedas.", `${g} · ${q} = ${g * q}; ${n} − ${g * q} = ${r}.`, [[q, "Esos son los grupos. Se pide cuántos sobran."]]];
  return [`${n} personas, autos de ${g} asientos: autos`, q + 1, `${n} personas van a un paseo en autos de ${g} asientos. ¿Cuántos autos se necesitan para que viajen todas?`,
    "Si sobran personas, igual necesitan un auto para ellas.", `${n} ÷ ${g} = ${q} y sobran ${r}: hace falta un auto más, ${q + 1} autos.`, [[q, `Quedarían ${r} personas sin auto.`]]];
}

function baseFraccionesRecta(rng, level) {
  if (level === 0) {
    const b = pick(rng, [3, 4, 5, 6, 8]);
    const n = int(rng, 1, b - 1);
    return [`Recta de 0 a 1 en ${b} partes: marca ${n}`, n / b, `La recta del 0 al 1 está dividida en ${b} partes iguales. ¿Qué fracción marca la raya número ${n}, contando desde el 0? Responde como fracción.`,
      `📏 Cada parte es un ${b === 3 ? "tercio" : b === 4 ? "cuarto" : b === 5 ? "quinto" : b === 6 ? "sexto" : "octavo"} del entero.`, `${n} partes de 1/${b}: ${n}/${b}.`, [[n, "Cada raya vale una parte del entero, no 1."]]];
  }
  if (level === 1) {
    const b = pick(rng, [2, 3, 4, 5]);
    const a = int(rng, 1, b - 1);
    return [`1 y ${a}/${b} = ?/${b}`, b + a, `Un punto de la recta está en 1 y ${a}/${b}. Escríbelo como una sola fracción con denominador ${b}.`,
      `El 1 entero también se puede escribir con ${b} en el denominador.`, `1 = ${b}/${b}; ${b}/${b} + ${a}/${b} = ${a + b}/${b}.`, [[a + 1, `El 1 entero son ${b}/${b}, no 1/${b}.`]]];
  }
  if (level === 2) {
    const sameDen = rng() < 0.5;
    const [p, q] = sameDen
      ? (() => { const b = pick(rng, [5, 7, 8, 9]); const [x, y] = shuffle(rng, [1, 2, 3, 4]).slice(0, 2); return [[x, b], [y, b]]; })()
      : (() => { const a = int(rng, 1, 3); const [x, y] = shuffle(rng, [4, 5, 6, 8]).slice(0, 2); return [[a, x], [a, y]]; })();
    const big = p[0] / p[1] > q[0] / q[1] ? p : q;
    const small = big === p ? q : p;
    return [`Más a la derecha: ${p[0]}/${p[1]} o ${q[0]}/${q[1]}`, big[0] / big[1], `En la recta numérica, ¿cuál de las dos fracciones queda más a la derecha? Escríbela.`,
      sameDen ? "Las dos tienen partes del mismo tamaño: ¿cuál toma más partes?" : "Toman la misma cantidad de partes: ¿cuáles partes son más grandes?",
      sameDen ? `Mismo denominador: ${big[0]} partes son más que ${small[0]}. Queda a la derecha ${big[0]}/${big[1]}.` : `Mismo numerador: las partes de 1/${big[1]} son más grandes que las de 1/${small[1]}. Queda a la derecha ${big[0]}/${big[1]}.`,
      [[small[0] / small[1], "Esa queda más a la izquierda: es la menor."]]];
  }
  const [a, b] = pick(rng, [[1, 2], [1, 3], [3, 4], [2, 5], [3, 5], [1, 4]]);
  return [`Punto medio entre 0 y ${a}/${b}`, a / (2 * b), `¿Qué fracción está justo en la mitad entre 0 y ${a}/${b}? Responde como fracción.`,
    "Partir cada parte en dos deja el doble de partes, cada una más chica.", `Con partes de 1/${2 * b}, ${a}/${b} = ${2 * a}/${2 * b}; la mitad es ${a}/${2 * b}.`,
    [[a / b, "Esa es la fracción completa. Se pide su mitad."]]];
}

function baseEcuacionesCajitas(rng, level) {
  const [a, x] = [int(rng, 2, 9), int(rng, 2, 12)];
  if (level === 0)
    return [`□ + ${a} = ${x + a}`, x, "¿Qué número va en la cajita?", `Haz la operación contraria: ¿qué le falta a ${a} para llegar a ${x + a}?`, `${x + a} − ${a} = ${x}. Comprobación: ${x} + ${a} = ${x + a}.`,
      [[x + 2 * a, "Se resta para encontrar lo que falta."]]];
  if (level === 1)
    return [`□ − ${a} = ${x}`, x + a, "¿Qué número va en la cajita?", "Haz la operación contraria: si le quitaron algo, súmaselo de vuelta.", `${x} + ${a} = ${x + a}. Comprobación: ${x + a} − ${a} = ${x}.`,
      [[x - a, "Si al número le quitaron algo, hay que sumárselo de vuelta."]]];
  if (level === 2)
    return [`${a} · □ = ${a * x}`, x, "¿Qué número va en la cajita?", `¿Qué número multiplicado por ${a} da ${a * x}?`, `${a * x} ÷ ${a} = ${x}. Comprobación: ${a} · ${x} = ${a * x}.`,
      [[a * x - a, "Se divide, no se resta."]]];
  return [`□ ÷ ${a} = ${x}`, a * x, "¿Qué número va en la cajita?", "Haz la operación contraria: si lo repartieron, júntalo de nuevo.", `${x} · ${a} = ${a * x}. Comprobación: ${a * x} ÷ ${a} = ${x}.`,
    [[x + a, "Se multiplica para deshacer la división."]]];
}

function factorizacion(rng, level) {
  if (level === 0) {
    const k = int(rng, 2, 7);
    let [a, b] = [int(rng, 1, 6), int(rng, 1, 9)];
    while (gcd(a, b) !== 1) b++;
    return [`${coef(k * a)} + ${k * b} = ?(${coef(a)} + ${b})`, k, "Factor común: ¿qué número va delante del paréntesis?", "Busca el número más grande que divide a los dos términos.",
      `${coef(k * a)} = ${k} · ${coef(a)} y ${k * b} = ${k} · ${b}: ${k}(${coef(a)} + ${b}).`, [[k * a, `Ese es el primer término completo. Busca lo que tienen en común.`]]];
  }
  if (level === 1) {
    const [p, q] = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2);
    return [`x² + ${p + q}x + ${p * q} = (x + ${p})(x + ?)`, q, "Factoriza el trinomio: ¿qué número falta?", "Busca dos números que sumados den el término del medio y multiplicados den el último.",
      `${p} + ${q} = ${p + q} y ${p} · ${q} = ${p * q}: (x + ${p})(x + ${q}).`, [[p + q, "Ese es el término del medio. Busca el número que falta."], [p * q, "Ese es el último término."]]];
  }
  if (level === 2) {
    const a = int(rng, 2, 12);
    return [`x² − ${a * a} = (x + ?)(x − ?)`, a, "Factoriza la diferencia de cuadrados: ¿qué número va en los dos paréntesis?", "Diferencia de cuadrados: x² − b² = (x + b)(x − b).",
      `${a * a} = ${a}²: x² − ${a * a} = (x + ${a})(x − ${a}).`, [[(a * a) / 2, "No es la mitad: busca qué número al cuadrado da ese valor."]]];
  }
  const a = int(rng, 2, 9);
  return [`x² + ${2 * a}x + ${a * a} = (x + ?)²`, a, "Escribe el trinomio como un cuadrado de binomio: ¿qué número falta?", "Cuadrado de binomio: (x + b)² = x² + 2bx + b².",
    `${a * a} = ${a}² y 2 · ${a} = ${2 * a}: (x + ${a})².`, [[2 * a, "Ese es el doble. El número es la mitad del término del medio."], [a * a, "Ese es el cuadrado. Busca su raíz."]]];
}

function notacionCientifica(rng, level) {
  if (level === 0 || level === 1) {
    const m = pick(rng, [1.2, 2.5, 3, 4.5, 6.8, 7, 9.1]);
    const e = level === 0 ? int(rng, 3, 8) : int(rng, 2, 5);
    const n = Math.round(m * 10 ** e);
    if (level === 0)
      return [`${pesos(n)} = ${dec(m)} · 10^?`, e, "Escribe el número en notación científica: ¿cuál es el exponente?", "Cuenta cuántos lugares se mueve la coma hasta dejar una sola cifra antes de ella.",
        `La coma se mueve ${e} lugares: ${pesos(n)} = ${dec(m)} · 10${sup(e)}.`, [[String(n).length, "Contaste todas las cifras. Cuenta los lugares que se mueve la coma."]]];
    return [`${dec(m)} · 10${sup(e)} = ?`, n, "Escribe el número sin potencia.", `Multiplicar por 10${sup(e)} mueve la coma ${e} lugares a la derecha.`, `${dec(m)} · 10${sup(e)} = ${pesos(n)}.`,
      [[m * 10 * e, `10${sup(e)} no es 10 · ${e}: es ${e} veces 10.`]]];
  }
  if (level === 2) {
    const m = pick(rng, [2, 3, 4.5, 6, 8, 1.5]);
    const e = -int(rng, 2, 5);
    const digits = String(m).replace(".", "");
    const small = `0,${"0".repeat(-e - 1)}${digits}`;
    return [`${small} = ${dec(m)} · 10^?`, e, "Escribe el número en notación científica: ¿cuál es el exponente?", "Para números menores que 1, la coma se mueve a la derecha y el exponente es negativo.",
      `La coma se mueve ${-e} lugares a la derecha: ${small} = ${dec(m)} · 10${sup(e)}.`, [[-e, "Para un número menor que 1, el exponente es negativo."]]];
  }
  const [a, b] = pick(rng, [[2, 3], [2, 4], [3, 3], [2, 2], [1.5, 4], [4, 2]]);
  const [p, q] = [int(rng, 2, 6), int(rng, 2, 6)];
  return [`(${dec(a)} · 10${sup(p)}) · (${b} · 10${sup(q)}) = ${dec(a * b)} · 10^?`, p + q, "Multiplica en notación científica: ¿cuál es el exponente del resultado?", "Multiplica los números por un lado y junta las potencias de 10 por otro.",
    `${dec(a)} · ${b} = ${dec(a * b)} y 10${sup(p)} · 10${sup(q)} = 10${sup(p + q)}.`, [[p * q, "Al multiplicar potencias de igual base, los exponentes se suman."]]];
}

function irracionales(rng, level) {
  const nonSquare = (lo, hi) => {
    let n = int(rng, lo, hi);
    while (Number.isInteger(Math.sqrt(n))) n++;
    return n;
  };
  if (level === 0) {
    const n = nonSquare(3, 99);
    const f = Math.floor(Math.sqrt(n));
    return [`√${n} está entre ? y el siguiente entero`, f, `√${n} no es un número entero. ¿Entre qué enteros seguidos está? Escribe el menor.`, `Busca los cuadrados perfectos más cercanos a ${n}, uno menor y uno mayor.`,
      `${f}² = ${f * f} y ${f + 1}² = ${(f + 1) ** 2}: √${n} está entre ${f} y ${f + 1}.`, [[Math.floor(n / 2), "No es la mitad: busca qué número al cuadrado se acerca."]]];
  }
  if (level === 1) {
    const n = nonSquare(3, 99);
    const r = Math.round(Math.sqrt(n));
    const f = Math.floor(Math.sqrt(n));
    return [`√${n} al entero más cercano`, r, `Aproxima √${n} al entero más cercano.`, `Ubica √${n} entre dos enteros y decide a cuál está más cerca.`,
      `√${n} ≈ ${dec(cents(Math.sqrt(n)))}: está entre ${f} y ${f + 1}, más cerca de ${r}.`, [[r === f ? f + 1 : f, `√${n} ≈ ${dec(cents(Math.sqrt(n)))}: revisa a qué entero está más cerca.`]]];
  }
  if (level === 2) {
    const [k, s, t] = [pick(rng, [2, 3, 5, 6, 7]), int(rng, 1, 4), int(rng, 1, 4)];
    const [a, b] = [k * s * s, k * t * t];
    return [`√${a} · √${b}`, k * s * t, "Multiplica las raíces. El resultado es un número entero.", "√a · √b = √(a · b).", `√${a} · √${b} = √${a * b} = ${k * s * t}.`,
      [[a * b, "Falta sacar la raíz."]]];
  }
  const a = nonSquare(2, 30);
  const b = nonSquare(a + 15, a + 80);
  const count = Math.floor(Math.sqrt(b)) - Math.floor(Math.sqrt(a));
  return [`Enteros entre √${a} y √${b}`, count, `¿Cuántos números enteros hay entre √${a} y √${b}?`, "Ubica cada raíz entre dos enteros y cuenta los enteros que quedan al medio.",
    `√${a} está entre ${Math.floor(Math.sqrt(a))} y ${Math.floor(Math.sqrt(a)) + 1}; √${b}, entre ${Math.floor(Math.sqrt(b))} y ${Math.floor(Math.sqrt(b)) + 1}. Al medio: del ${Math.floor(Math.sqrt(a)) + 1} al ${Math.floor(Math.sqrt(b))}, ${count} enteros.`,
    [[b - a - 1, "Se cuentan los enteros entre las raíces, no entre los números de adentro."]]];
}

function rectaPendiente(rng, level) {
  if (level === 3) {
    const [m1, m2] = shuffle(rng, [-3, -2, -1, 1, 2, 3]).slice(0, 2);
    const [x0, a] = [int(rng, -4, 4), int(rng, -6, 6)];
    const b = (m1 - m2) * x0 + a;
    return [`Cruce de y = ${linear(m1, a)} e y = ${linear(m2, b)}: ¿x?`, x0, "¿En qué valor de x se cruzan las dos rectas?", "En el cruce, las dos rectas tienen el mismo y: iguala las expresiones.",
      `${linear(m1, a)} = ${linear(m2, b)} → ${coef(m1 - m2)} = ${num(b - a)} → x = ${num(x0)}.`, [[-x0, "Revisa el signo al despejar x."]]];
  }
  const m = nonZero(rng, -3, 3);
  const [x1, y1, dx] = [int(rng, -3, 3), int(rng, -4, 4), int(rng, 1, 4)];
  const [x2, y2] = [x1 + dx, y1 + m * dx];
  const n = y1 - m * x1;
  if (level === 0)
    return [`Pendiente de ${pt(x1, y1)} a ${pt(x2, y2)}`, m, "Calcula la pendiente de la recta que pasa por los dos puntos.", "Pendiente = cuánto sube (o baja) ÷ cuánto avanza: (y₂ − y₁) ÷ (x₂ − x₁).",
      `(${num(y2)} − ${paren(y1)}) ÷ (${num(x2)} − ${paren(x1)}) = ${num(m * dx)} ÷ ${dx} = ${num(m)}.`, [[-m, "Revisa el orden: resta en el mismo orden arriba y abajo."], [m * dx, `Falta dividir por lo que avanza (${dx}).`]]];
  if (level === 1)
    return [`y = ${coef(m)} + n pasa por ${pt(x1, y1)}: ¿n?`, n, `La recta y = ${coef(m)} + n pasa por el punto ${pt(x1, y1)}. ¿Cuánto vale n?`, `Reemplaza x = ${num(x1)} e y = ${num(y1)} en la recta y despeja n.`,
      `${num(y1)} = ${m}·${paren(x1)} + n → ${num(y1)} = ${num(m * x1)} + n → n = ${num(n)}.`, [[y1 + m * x1, "Al despejar n, el término pasa al otro lado con el signo contrario."]]];
  return [`Recta por ${pt(x1, y1)} y ${pt(x2, y2)}: ¿n en y = mx + n?`, n, `Una recta pasa por ${pt(x1, y1)} y ${pt(x2, y2)}. Si su ecuación es y = mx + n, ¿cuánto vale n?`, "Primero calcula la pendiente m; después reemplaza un punto para despejar n.",
    `m = ${num(m * dx)} ÷ ${dx} = ${num(m)}; ${num(y1)} = ${m}·${paren(x1)} + n → n = ${num(n)}.`, [[m, "Esa es la pendiente m. Se pide n."]]];
}

function despejarFormulas(rng, level) {
  if (level === 0) {
    const [b, h] = [int(rng, 2, 12), int(rng, 2, 12)];
    return [`A = b · h; A = ${b * h}, b = ${b}: h`, h, `El área de un rectángulo es A = b · h. Si A = ${b * h} cm² y b = ${b} cm, ¿cuánto mide h?`, "Reemplaza los datos y despeja h como en una ecuación.",
      `${b * h} = ${b} · h → h = ${b * h} ÷ ${b} = ${h} cm.`, [[b * h - b, "h está multiplicada: se divide."]]];
  }
  if (level === 1) {
    const [v, t] = [10 * int(rng, 3, 12), int(rng, 2, 6)];
    return [`v = d ÷ t; v = ${v}, d = ${v * t}: t`, t, `La rapidez es v = d ÷ t. Si un bus va a ${v} km/h y recorre ${v * t} km, ¿cuántas horas viaja?`, "t está dividiendo: despeja con cuidado, t = d ÷ v.",
      `t = ${v * t} ÷ ${v} = ${t} horas.`, [[v * t * v, "Se divide la distancia por la rapidez."]]];
  }
  if (level === 2) {
    const [a, b] = [int(rng, 2, 15), int(rng, 2, 15)];
    return [`P = 2(a + b); P = ${2 * (a + b)}, a = ${a}: b`, b, `El perímetro de un rectángulo es P = 2(a + b). Si P = ${2 * (a + b)} cm y a = ${a} cm, ¿cuánto mide b?`, "Primero divide por 2; después resta a.",
      `${2 * (a + b)} ÷ 2 = ${a + b}; ${a + b} − ${a} = ${b} cm.`, [[2 * (a + b) - 2 * a - a, "Primero se divide por 2 y después se resta a."], [2 * (a + b) - a, "Falta dividir por 2."]]];
  }
  const c = 5 * int(rng, 0, 8);
  const f = (9 * c) / 5 + 32;
  return [`F = 1,8C + 32; F = ${f}: C`, c, `Para pasar de grados Celsius a Fahrenheit se usa F = 1,8C + 32. Si un termómetro marca ${f} °F, ¿cuántos °C son?`, "Primero resta 32; después divide por 1,8.",
    `${f} − 32 = ${f - 32}; ${f - 32} ÷ 1,8 = ${c} °C.`, [[cents((f - 32) * 1.8), "Se divide por 1,8, no se multiplica."], [cents(f / 1.8), "Primero hay que restar 32."]]];
}

const QUARTER = [["sobre Q3", 25], ["bajo la mediana", 50], ["entre Q1 y Q3", 50], ["bajo Q3", 75], ["bajo Q1", 25]];
function diagramaCajon(rng, level) {
  const min = int(rng, 1, 10);
  const q1 = min + 2 * int(rng, 1, 5);
  const med = q1 + 2 * int(rng, 1, 5);
  const q3v = med + 2 * int(rng, 1, 5);
  const max = q3v + int(rng, 2, 12);
  const box = `mín ${min}, Q1 ${q1}, mediana ${med}, Q3 ${q3v}, máx ${max}`;
  if (level === 0)
    return [`Cajón: ${box}: rango intercuartil`, q3v - q1, `Un diagrama de cajón muestra: ${box}. ¿Cuál es el rango intercuartil (el largo de la caja)?`, "📦 La caja va de Q1 a Q3.",
      `RIC = Q3 − Q1 = ${q3v} − ${q1} = ${q3v - q1}.`, [[max - min, "Ese es el rango (de mínimo a máximo). El RIC es el largo de la caja."]]];
  if (level === 1)
    return [`Cajón: ${box}: rango`, max - min, `Un diagrama de cajón muestra: ${box}. ¿Cuál es el rango de los datos?`, "El rango va de un bigote al otro.",
      `Rango = máx − mín = ${max} − ${min} = ${max - min}.`, [[q3v - q1, "Ese es el rango intercuartil (la caja). El rango va de extremo a extremo."]]];
  if (level === 2) {
    const [which, v] = pick(rng, QUARTER);
    return [`Cajón: % de los datos ${which}`, v, `En un diagrama de cajón, ¿qué porcentaje de los datos queda ${which}?`, "Los cuartiles parten los datos en cuatro grupos, cada uno con la cuarta parte de los datos.",
      `Cada tramo tiene el 25 % de los datos: ${which} hay ${v} %.`, [[100 - v, "Revisa hacia qué lado del cuartil se pregunta."]]];
  }
  const ric = 2 * int(rng, 2, 8);
  const a = int(rng, 5, 30);
  const lim = a + ric + 1.5 * ric;
  return [`Q1 ${a}, Q3 ${a + ric}: límite para datos atípicos`, lim, `Un dato se considera atípico si supera Q3 + 1,5 · RIC. Si Q1 = ${a} y Q3 = ${a + ric}, ¿desde qué valor un dato es atípico?`,
    "Primero calcula el RIC (Q3 − Q1); después multiplícalo por 1,5 y súmalo a Q3.", `RIC = ${ric}; 1,5 · ${ric} = ${1.5 * ric}; ${a + ric} + ${1.5 * ric} = ${lim}.`,
    [[a + ric + ric, "Se suma 1,5 veces el RIC, no una vez."], [1.5 * ric, "Falta sumarlo a Q3."]]];
}

function geometriaAnalitica(rng, level) {
  const [p, q, r] = pick(rng, TRIPLES);
  const [sx, sy] = [pick(rng, [1, -1]), pick(rng, [1, -1])];
  const [dx, dy] = rng() < 0.5 ? [sx * p, sy * q] : [sx * q, sy * p];
  const [x1, y1] = [int(rng, -5, 5), int(rng, -5, 5)];
  if (level === 0)
    return [`Distancia entre ${pt(x1, y1)} y ${pt(x1 + dx, y1 + dy)}`, r, "¿Cuál es la distancia entre los dos puntos?", "📐 Es la hipotenusa de un triángulo rectángulo: d = √((x₂ − x₁)² + (y₂ − y₁)²).",
      `Avanza ${Math.abs(dx)} y sube o baja ${Math.abs(dy)}: √(${dx * dx} + ${dy * dy}) = √${r * r} = ${r}.`, [[Math.abs(dx) + Math.abs(dy), "No se suman los lados: se usa Pitágoras."]]];
  if (level === 1) {
    const [a, b] = [int(rng, -8, 8), int(rng, -8, 8)];
    const c = a + 2 * int(rng, 1, 6);
    return [`Punto medio de ${pt(a, b)} y ${pt(c, b + 2)}: ¿x?`, (a + c) / 2, "¿Cuál es la coordenada x del punto medio?", "El punto medio promedia las coordenadas: (x₁ + x₂) ÷ 2.",
      `(${num(a)} + ${paren(c)}) ÷ 2 = ${num(a + c)} ÷ 2 = ${num((a + c) / 2)}.`, [[a + c, "Falta dividir por 2."], [(c - a) / 2, "Se suman las coordenadas, no se restan."]]];
  }
  if (level === 2) {
    const [a, b] = [nonZero(rng, -6, 6), nonZero(rng, -6, 6)];
    return [`(x ${plus(-a)})² + (y ${plus(-b)})² = ${r * r}: radio`, r, "Esta es la ecuación de una circunferencia. ¿Cuánto mide su radio?", "En (x − a)² + (y − b)² = r², el número de la derecha es el radio al cuadrado.",
      `r² = ${r * r}, así que r = ${r}. El centro es ${pt(a, b)}.`, [[r * r, "Ese es el radio al cuadrado. Saca la raíz."]]];
  }
  return [`Centro ${pt(x1, y1)} y pasa por ${pt(x1 + dx, y1 + dy)}: radio`, r, `Una circunferencia tiene centro ${pt(x1, y1)} y pasa por el punto ${pt(x1 + dx, y1 + dy)}. ¿Cuánto mide su radio?`,
    "El radio es la distancia del centro a cualquier punto de la circunferencia.", `√(${dx * dx} + ${dy * dy}) = √${r * r} = ${r}.`, [[r * r, "Falta sacar la raíz."]]];
}

function ecuacionesFracciones(rng, level) {
  if (level === 0) {
    const [a, b, c] = [nonZero(rng, -6, 9), int(rng, 2, 6), int(rng, 2, 9)];
    const x = b * c - a;
    return [`(x ${plus(a)})/${b} = ${c}`, x, "Resuelve la ecuación.", `Multiplica los dos lados por ${b} para sacar la fracción.`, `x ${plus(a)} = ${b * c}; x = ${num(x)}.`,
      [[c - a, `Primero multiplica por ${b}; después despeja.`]]];
  }
  if (level === 1) {
    const [[b, c], k] = [pick(rng, [[1, 2], [2, 3], [3, 4], [1, 3], [3, 5], [2, 5]]), int(rng, 2, 5)];
    const a = c * k;
    return [`x/${a} = ${b}/${c}`, k * b, "Resuelve la proporción.", `Multiplica los dos lados por ${a}.`, `x = ${a} · ${b}/${c} = ${a * b}/${c} = ${k * b}.`,
      [[(a * c) / b, "Revisa: x se despeja multiplicando por su denominador."]].filter(([v]) => Number.isInteger(v) && v !== k * b)];
  }
  const [a, b] = pick(rng, [[2, 3], [2, 4], [3, 6], [2, 6], [4, 12], [3, 4]]);
  const l = (a * b) / gcd(a, b);
  const x = l * int(rng, 1, 4);
  if (level === 2)
    return [`x/${a} + x/${b} = ${x / a + x / b}`, x, "Resuelve la ecuación.", `Multiplica todo por ${l}, el mínimo común múltiplo de ${a} y ${b}.`,
      `${l / a}x + ${l / b}x = ${l * (x / a + x / b)} → ${(l / a) + (l / b)}x = ${l * (x / a + x / b)} → x = ${x}.`, [[x / a + x / b, "Ese es el lado derecho. Despeja x."]]];
  return [`x/${a} − x/${b} = ${x / a - x / b}`, x, "Resuelve la ecuación.", `Multiplica todo por ${l}, el mínimo común múltiplo de ${a} y ${b}.`,
    `${l / a}x − ${l / b}x = ${l * (x / a - x / b)} → ${l / a - l / b === 1 ? `x = ${x}` : `${coef(l / a - l / b)} = ${l * (x / a - x / b)} → x = ${x}`}.`, [[x / a - x / b, "Ese es el lado derecho. Despeja x."]]];
}

// Lote 14: objetivos que faltaban según las Bases Curriculares.
const CHANCE = "\n1. Seguro\n2. Posible\n3. Imposible";

function baseCalendario(rng, level) {
  if (level === 0) {
    const a = int(rng, 1, 15);
    const b = a + int(rng, 3, 14);
    return [`Del ${a} al ${b} de marzo: ¿cuántos días después?`, b - a, `Hoy es ${a} de marzo. ¿Cuántos días faltan para el ${b} de marzo?`, "📅 Cuenta los días que avanzas desde hoy, sin contar el día de hoy.",
      `${b} − ${a} = ${b - a} días.`, [[b - a + 1, "Contaste también el día de partida."]]];
  }
  if (level === 1) {
    const w = int(rng, 2, 9);
    return [`${w} semanas = ? días`, 7 * w, `¿Cuántos días son ${w} semanas?`, "Una semana tiene 7 días.", `${w} · 7 = ${7 * w} días.`, [[w + 7, "Se multiplica: son 7 días por cada semana."]]];
  }
  if (level === 2) {
    const y1 = int(rng, 1990, 2018);
    return [`Línea de tiempo: de ${y1} a 2026`, 2026 - y1, `En una línea de tiempo, un hecho ocurrió en ${y1}. ¿Cuántos años pasaron hasta 2026?`, "Resta el año menor al año mayor.",
      `2026 − ${y1} = ${2026 - y1} años.`, [[2026 - y1 + 1, "Revisa la resta: no se cuenta un año extra."]]];
  }
  const [k, d] = [int(rng, 1, 6), int(rng, 1, 6)];
  return [`${k} semanas y ${d} días: ¿cuántos días?`, 7 * k + d, `Unas vacaciones duran ${k} semanas y ${d} días. ¿Cuántos días son en total?`, "Pasa las semanas a días y suma los días sueltos.",
    `${k} · 7 = ${7 * k}; ${7 * k} + ${d} = ${7 * k + d} días.`, [[k + d, "Las semanas tienen 7 días cada una."]]];
}

function baseRedesVistas(rng, level) {
  const n = pick(rng, [3, 4, 5, 6, 8]);
  if (level === 0)
    return [`Red de un prisma de base ${BASE_NAME[n]}: figuras`, n + 2, `Si recortas y despliegas un prisma de base ${BASE_NAME[n]} (${n} lados), ¿cuántas figuras tiene su red?`, "📦 La red tiene las dos bases y un rectángulo por cada lado de la base.",
      `2 bases + ${n} rectángulos = ${n + 2} figuras.`, [[n, "Faltan las dos bases."], [n + 1, "Un prisma tiene dos bases, no una."]]];
  if (level === 1)
    return [`Red de una pirámide de base ${BASE_NAME[n]}: figuras`, n + 1, `Si despliegas una pirámide de base ${BASE_NAME[n]} (${n} lados), ¿cuántas figuras tiene su red?`, "🔺 La red tiene la base y un triángulo por cada lado de la base.",
      `1 base + ${n} triángulos = ${n + 1} figuras.`, [[n + 2, "La pirámide tiene una sola base."]]];
  const [a, b] = [int(rng, 3, 8), int(rng, 2, 5)];
  if (level === 2)
    return [`Muro de ${a} por ${b} cubos: vista de frente`, a * b, `Un muro tiene ${a} cubos de largo, ${b} de alto y 1 de fondo. Mirándolo de frente, ¿cuántos cuadrados ves?`, "De frente ves cada fila y cada columna de cubos.",
      `${b} filas de ${a} cuadrados: ${a * b}.`, [[a, "Esa es la vista desde arriba."]]];
  return [`Muro de ${a} por ${b} cubos: vista desde arriba`, a, `Un muro tiene ${a} cubos de largo, ${b} de alto y 1 de fondo. Mirándolo desde arriba, ¿cuántos cuadrados ves?`, "Desde arriba solo ves la última fila de cubos.",
    `Desde arriba se ve una fila de ${a} cuadrados.`, [[a * b, "Esa es la vista de frente."]]];
}

function baseDiagramaPuntos(rng, level) {
  const values = shuffle(rng, [1, 2, 3, 4, 5, 6]).slice(0, 4).sort((x, y) => x - y);
  const counts = shuffle(rng, [1, 2, 3, 4]);
  const data = values.flatMap((v, i) => Array(counts[i]).fill(v));
  const list = data.join(", ");
  const most = values[counts.indexOf(4)],
    least = values[counts.indexOf(1)];
  if (level === 0) {
    const i = int(rng, 0, 3);
    return [`Dado: ${list}. ¿Puntos sobre el ${values[i]}?`, counts[i], `Lanzaste un dado varias veces y anotaste: ${list}. En un diagrama de puntos, ¿cuántos puntos van sobre el ${values[i]}?`, "Cada vez que sale un número, se dibuja un punto sobre él.",
      `El ${values[i]} salió ${counts[i]} ${counts[i] === 1 ? "vez" : "veces"}: ${counts[i]} ${counts[i] === 1 ? "punto" : "puntos"}.`, [[values[i], "Ese es el número. Se pide cuántas veces salió."]]];
  }
  if (level === 1)
    return [`Dado: ${list}. ¿Qué número salió más?`, most, `Anotaste los resultados de un dado: ${list}. ¿Qué número salió más veces?`, "Busca la columna de puntos más alta.", `El ${most} salió 4 veces: es el que más salió.`,
      [[4, "Eso es cuántas veces salió. Se pide qué número fue."]]];
  if (level === 2)
    return [`Dado: ${list}. ¿Qué número salió menos?`, least, `Anotaste los resultados de un dado: ${list}. De los que salieron, ¿cuál salió menos veces?`, "Busca la columna de puntos más baja.", `El ${least} salió una sola vez.`,
      [[most, "Ese es el que más salió."]]];
  const cut = values[1];
  const over = data.filter((v) => v > cut).length;
  return [`Dado: ${list}. ¿Cuántos resultados mayores que ${cut}?`, over, `Anotaste los resultados de un dado: ${list}. ¿Cuántos resultados son mayores que ${cut}?`, `Cuenta los puntos de las columnas que están a la derecha del ${cut}.`,
    `Mayores que ${cut}: ${data.filter((v) => v > cut).join(", ")}. Son ${over}.`, [[data.filter((v) => v >= cut).length, `«Mayor que ${cut}» no incluye al ${cut}.`]]];
}

function baseNumerosGrandes(rng, level) {
  if (level === 0) {
    const digits = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 7);
    const n = Number(digits.join(""));
    const place = int(rng, 3, 6);
    const d = digits[6 - place];
    const names = { 3: "unidades de mil", 4: "decenas de mil", 5: "centenas de mil", 6: "millones" };
    return [`¿Cuánto vale el ${d} en ${pesos(n)}?`, d * 10 ** place, `Escribe cuánto vale el ${d} según su lugar.`, "Cuenta los lugares desde la derecha: unidades, decenas, centenas, unidades de mil…",
      `El ${d} está en las ${names[place]}: ${d} · ${pesos(10 ** place)} = ${pesos(d * 10 ** place)}.`, [[d, "Esa es la cifra; vale según su lugar."]]];
  }
  if (level === 1) {
    const [m, k, u] = [int(rng, 1, 9), int(rng, 1, 99), int(rng, 1, 999)];
    const n = m * 1e6 + k * 1000 + u;
    return [`${m} ${m === 1 ? "millón" : "millones"} ${k} mil ${u}`, n, "Escribe el número con cifras.", "Arma el número por grupos de tres cifras: millones, miles y lo que queda.",
      `${m} ${m === 1 ? "millón" : "millones"} = ${pesos(m * 1e6)}; ${k} mil = ${pesos(k * 1000)}; total: ${pesos(n)}.`, [[Number(`${m}${k}${u}`), "Cada grupo lleva tres cifras: completa con ceros."]]];
  }
  if (level === 2) {
    const m = int(rng, 1, 9);
    const rest = 100000 * int(rng, 1, 9) + 1000 * int(rng, 0, 99);
    const n = m * 1e6 + rest;
    const r = Math.round(n / 1e6) * 1e6;
    return [`${pesos(n)} redondeado al millón`, r, `Redondea ${pesos(n)} al millón más cercano.`, "Mira la cifra de las centenas de mil: si es 5 o más, sube al millón siguiente.",
      `Las centenas de mil son ${Math.floor(rest / 100000)}: queda ${pesos(r)}.`, [[m * 1e6 === r ? (m + 1) * 1e6 : m * 1e6, "Revisa la cifra de las centenas de mil."]]];
  }
  const n = 1000 * int(rng, 1200, 9800) + int(rng, 0, 999);
  return [`¿Cuántos miles completos hay en ${pesos(n)}?`, Math.floor(n / 1000), `¿Cuántos miles completos caben en ${pesos(n)}?`, "Tapa las tres últimas cifras: lo que queda son los miles.",
    `${pesos(n)} tiene ${pesos(Math.floor(n / 1000))} miles y sobran ${n % 1000}.`, [[n % 1000, "Eso es lo que sobra, no los miles."]]];
}

const FRAC_DEC = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10], [1, 8], [3, 8]];
function baseDecimalesComparar(rng, level) {
  if (level === 0) {
    const [a, b] = pick(rng, FRAC_DEC);
    return [`${a}/${b} como decimal`, a / b, `Escribe ${a}/${b} como número decimal.`, `Divide ${a} entre ${b}, o busca una fracción igual con denominador 10, 100 o 1000.`,
      `${a}/${b} = ${a} ÷ ${b} = ${dec(a / b)}.`, [[Number(`${a}.${b}`), `${a}/${b} no se escribe «${a},${b}»: hay que dividir.`]]];
  }
  if (level === 1 || level === 2) {
    const sets = [[0.5, 0.45], [0.3, 0.25], [0.7, 0.65], [0.08, 0.1], [1.2, 1.15], [0.4, 0.375], [2.05, 2.5], [0.9, 0.89]];
    const [x, y] = shuffle(rng, pick(rng, sets));
    if (level === 1)
      return [`Mayor: ${dec(x)} o ${dec(y)}`, Math.max(x, y), "¿Cuál de los dos números es mayor? Escríbelo.", "Compara cifra por cifra desde la coma: primero los décimos, después los centésimos.",
        `${dec(Math.max(x, y))} > ${dec(Math.min(x, y))}: ${dec(Math.max(x, y))} tiene más décimos.`, [[Math.min(x, y), "Tener más cifras no lo hace mayor: compara los décimos."]]];
    const z = cents(Math.min(x, y) + 0.01 * int(rng, 1, 3));
    const three = shuffle(rng, [x, y, z]);
    return [`Menor: ${three.map(dec).join(", ")}`, Math.min(...three), "¿Cuál es el menor de los tres? Escríbelo.", "Compara primero los enteros, después los décimos y al final los centésimos.",
      `Ordenados: ${[...three].sort((p, q) => p - q).map(dec).join(" < ")}.`, [[Math.max(...three), "Ese es el mayor."]]];
  }
  const [num_, den] = pick(rng, [[35, 100], [8, 100], [125, 1000], [45, 100], [6, 100], [375, 1000]]);
  return [`${dec(num_ / den)} = ?/${den}`, num_, `Escribe ${dec(num_ / den)} como fracción con denominador ${den}.`, `Lee el decimal en ${den === 100 ? "centésimos" : "milésimos"}.`,
    `${dec(num_ / den)} son ${num_} ${den === 100 ? "centésimos" : "milésimos"}: ${num_}/${den}.`, [[num_ / 10, "Cuenta bien las cifras después de la coma."]]];
}

const PARALLEL = [["un cuadrado", 2], ["un rectángulo", 2], ["un trapecio que no es paralelogramo", 1], ["un triángulo", 0], ["un hexágono regular", 3], ["un paralelogramo", 2]];
const RIGHT = [["un cuadrado", 4], ["un rectángulo", 4], ["un triángulo rectángulo", 1], ["un trapecio rectángulo", 2], ["un rombo que no es cuadrado", 0]];
function baseParalelas(rng, level) {
  if (level === 0) {
    const [name, v] = pick(rng, PARALLEL);
    return [`Pares de lados paralelos en ${name}`, v, `¿Cuántos pares de lados paralelos tiene ${name}? Las rectas paralelas nunca se juntan, como los rieles del tren.`, "Busca lados que vayan en la misma dirección, sin juntarse nunca.",
      `${name[0].toUpperCase() + name.slice(1)} tiene ${v} ${v === 1 ? "par" : "pares"} de lados paralelos.`, [[4, "Se cuentan pares de lados, no lados."]]];
  }
  if (level === 1) {
    const [name, v] = pick(rng, RIGHT);
    return [`Ángulos rectos en ${name}`, v, `Dos lados perpendiculares forman un ángulo recto (90°). ¿Cuántos ángulos rectos tiene ${name}?`, "📐 Un ángulo recto es como la esquina de una hoja.",
      `${name[0].toUpperCase() + name.slice(1)} tiene ${v} ${v === 1 ? "ángulo recto" : "ángulos rectos"}.`, [[2, "Revisa cada esquina."]]];
  }
  if (level === 2) {
    const n = pick(rng, [3, 4, 5, 6, 8]);
    return [`Prisma de base ${BASE_NAME[n]}: aristas paralelas a una arista de pie`, n - 1, `En un prisma de base ${BASE_NAME[n]}, las aristas de pie son paralelas entre sí. Sin contar la arista elegida, ¿cuántas son paralelas a ella?`, "Cuenta todas las aristas que van de pie y quita la elegida.",
      `Hay ${n} aristas de pie; sin la elegida quedan ${n - 1}.`, [[n, "No se cuenta la arista elegida."]]];
  }
  const a = 10 * int(rng, 1, 8);
  return [`Rectas que se cortan en ${a}°: falta para ser perpendiculares`, 90 - a, `Dos rectas se cortan formando un ángulo de ${a}°. ¿Cuántos grados más tendría que abrirse para que fueran perpendiculares?`, "Las rectas perpendiculares forman 90°.",
    `90 − ${a} = ${90 - a}°.`, [[180 - a, "Perpendicular es 90°, no 180°."]]];
}

function basePosibilidad(rng, level) {
  const label = (p) => (p === 1 ? 1 : p === 0 ? 3 : 2);
  const why = ["", "pasa siempre: es seguro", "puede pasar o no: es posible", "nunca puede pasar: es imposible"];
  const chanceMistakes = (ans, detail) => [[1, `No pasa siempre: ${detail}`], [2, `No es algo que a veces pasa y a veces no: ${detail}`], [3, `Sí puede ocurrir: ${detail}`]].filter(([v]) => v !== ans);
  if (level === 0) {
    const [r, a] = pick(rng, [[int(rng, 1, 6), 0], [0, int(rng, 1, 6)], [int(rng, 1, 6), int(rng, 1, 6)]]);
    const ans = label(r / (r + a));
    const detail = `con ${r} rojas y ${a} azules, ${why[ans]}.`;
    return [`Bolsa con ${r} rojas y ${a} azules: sacar una roja${CHANCE}`, ans, "Sacar una bolita roja sin mirar, ¿es seguro, posible o imposible?", "Seguro: pasa siempre. Imposible: nunca pasa. Posible: a veces sí y a veces no.",
      `Con ${r} rojas y ${a} azules, sacar roja ${why[ans]}.`, chanceMistakes(ans, detail)];
  }
  if (level === 1) {
    const k = int(rng, 1, 8);
    const ans = label((Math.min(k, 7) - 1) / 6);
    const info = k === 1 ? "ninguna cara del dado (1 a 6) es menor que 1" : k >= 7 ? `todas las caras del dado (1 a 6) son menores que ${k}` : `las caras 1 a ${k - 1} sirven y las demás no`;
    return [`Dado: sacar un número menor que ${k}${CHANCE}`, ans, `Al lanzar un dado (1 a 6), sacar un número menor que ${k}, ¿es seguro, posible o imposible?`, `Piensa qué caras del dado son menores que ${k}.`,
      `${k === 1 ? "Ninguna cara es menor que 1" : k >= 7 ? "Todas las caras son menores que " + k : `Las caras 1 a ${k - 1} sirven y las demás no`}: ${why[ans].split(": ")[1]}.`,
      chanceMistakes(ans, `${info} (${why[ans].split(": ")[1]}).`)];
  }
  if (level === 2) {
    const same = rng() < 0.5;
    const [a, n, b, m] = same ? (() => { const t = int(rng, 6, 12); const [x, y] = shuffle(rng, [1, 2, 3, 4, 5]).slice(0, 2); return [x, t, y, t]; })() : (() => { const r = int(rng, 2, 5); const [x, y] = shuffle(rng, [6, 8, 10, 12]).slice(0, 2); return [r, x, r, y]; })();
    const ans = a / n > b / m ? 1 : a / n < b / m ? 2 : 3;
    const reason = same ? `con el mismo total, ${a > b ? "A" : "B"} tiene más rojas` : `con las mismas rojas, ${n < m ? "A" : "B"} tiene menos bolitas en total`;
    return [`Bolsa A: ${a} rojas de ${n}; bolsa B: ${b} rojas de ${m}. ¿Dónde es más probable sacar roja?\n1. Bolsa A\n2. Bolsa B\n3. Es igual de probable`, ans,
      "Compara sin calcular: ¿en qué bolsa es más probable sacar una roja?", same ? "Las bolsas tienen el mismo total: gana la que tiene más rojas." : "Las bolsas tienen las mismas rojas: gana la que tiene menos bolitas en total.",
      `${same ? `Con el mismo total, ${a > b ? "A tiene más rojas" : "B tiene más rojas"}` : `Con las mismas rojas, ${n < m ? "A tiene menos bolitas" : "B tiene menos bolitas"}`}: es más probable en la bolsa ${ans === 1 ? "A" : "B"}.`,
      [[1, `Revisa: ${reason}.`], [2, `Revisa: ${reason}.`], [3, `No son iguales: ${reason}.`]].filter(([v]) => v !== ans)];
  }
  const t = pick(rng, [4, 6, 8, 10]);
  const p = int(rng, 1, t - 1);
  const ans = p > t - p ? 1 : p < t - p ? 2 : 3;
  const redTxt = p === 1 ? "1 parte roja" : `${p} partes rojas`;
  const msg = `${redTxt} y ${t - p} de otro color: ${ans === 3 ? "es igual de probable" : ans === 1 ? "es más probable rojo" : "es más probable que no salga rojo"}.`;
  return [`Ruleta de ${t} partes iguales, ${p} rojas: ¿qué es más probable?\n1. Que salga rojo\n2. Que no salga rojo\n3. Es igual de probable`, ans,
    "Compara sin calcular.", "Compara cuántas partes son rojas y cuántas no.", msg,
    [[1, `Compara las partes: ${msg}`], [2, `Compara las partes: ${msg}`], [3, `Compara las partes: ${msg}`]].filter(([v]) => v !== ans)];
}

function baseVolumenCubitos(rng, level) {
  if (level === 0) {
    const [a, b, c] = [int(rng, 2, 5), int(rng, 2, 4), int(rng, 2, 4)];
    return [`Caja de ${a} por ${b} por ${c} cubitos`, a * b * c, `Una caja mide ${a} cubitos de largo, ${b} de ancho y ${c} de alto. ¿Cuántos cubitos caben?`, "🧊 Cuenta los cubitos de una capa y multiplica por las capas.",
      `Una capa: ${a} · ${b} = ${a * b}; ${c} capas: ${a * b} · ${c} = ${a * b * c} cubitos.`, [[a + b + c, "Se multiplica: son capas de filas de cubitos."], [a * b, "Esa es una sola capa."]]];
  }
  if (level === 1) {
    const n = int(rng, 2, 5);
    return [`Cubo de ${n} cubitos por lado`, n ** 3, `Un cubo grande tiene ${n} cubitos en cada arista. ¿Cuántos cubitos lo forman?`, `Largo, ancho y alto miden ${n}.`, `${n} · ${n} · ${n} = ${n ** 3} cubitos.`,
      [[3 * n, `Es ${n} · ${n} · ${n}, no 3 · ${n}.`], [n * n, "Esa es una sola capa."]]];
  }
  if (level === 2) {
    const [a, b, c, d] = [int(rng, 2, 5), int(rng, 2, 4), int(rng, 2, 4), int(rng, 2, 5)];
    const [v1, v2] = [a * b * c, d * b * c];
    if (v1 === v2) return baseVolumenCubitos(rng, level);
    return [`Caja A: ${a}·${b}·${c}; caja B: ${d}·${b}·${c}: diferencia`, Math.abs(v1 - v2), `La caja A mide ${a} por ${b} por ${c} cubitos y la caja B, ${d} por ${b} por ${c}. ¿Cuántos cubitos más tiene la más grande?`, "Calcula los cubitos de cada caja y réstalos.",
      `A: ${v1} cubitos; B: ${v2} cubitos; diferencia: ${Math.abs(v1 - v2)}.`, [[v1 + v2, "Se pide la diferencia, no el total."]]];
  }
  const [a, b, h] = [int(rng, 2, 5), int(rng, 2, 4), int(rng, 2, 6)];
  return [`Caja de ${a * b * h} cubitos con piso de ${a} por ${b}: capas`, h, `Una caja tiene ${a * b * h} cubitos y su piso es de ${a} por ${b} cubitos. ¿Cuántas capas tiene?`, "Primero cuenta los cubitos de una capa (el piso).",
    `El piso tiene ${a * b} cubitos; ${a * b * h} ÷ ${a * b} = ${h} capas.`, [[a * b, "Ese es el piso. Se piden las capas."]]];
}

function baseCuadriculas(rng, level) {
  const [x, y] = [int(rng, 1, 5), int(rng, 1, 5)];
  if (level === 0) {
    const dx = int(rng, 1, 5);
    return [`Desde la columna ${x}: ${dx} a la derecha`, x + dx, `En una cuadrícula estás en la columna ${x}, fila ${y}. Avanzas ${dx} casillas a la derecha. ¿En qué columna quedas?`, "Hacia la derecha la columna aumenta; la fila no cambia.",
      `${x} + ${dx} = columna ${x + dx}.`, [[y, "Esa es la fila. Se pide la columna."]]];
  }
  if (level === 1) {
    // Las filas parten en 1: hacia abajo solo se baja hasta la fila 1.
    const up = y === 1 || rng() < 0.5;
    const dy = up ? int(rng, 1, 5) : int(rng, 1, y - 1);
    const fy = up ? y + dy : y - dy;
    return [`Desde la fila ${y}: ${dy} hacia ${up ? "arriba" : "abajo"}`, fy, `Estás en la columna ${x}, fila ${y}. Te mueves ${dy} casillas hacia ${up ? "arriba" : "abajo"}. ¿En qué fila quedas?`, `Hacia arriba la fila aumenta; hacia abajo, disminuye.`,
      `${y} ${up ? "+" : "−"} ${dy} = fila ${fy}.`, [[up ? y - dy : y + dy, "Revisa la dirección: arriba suma, abajo resta."]]];
  }
  if (level === 2) {
    const [x2, y2] = [x + int(rng, 1, 5), y + int(rng, 1, 5)];
    return [`De ${pt(x, y)} a ${pt(x2, y2)}: pasos mínimos`, x2 - x + y2 - y, `En una cuadrícula solo puedes caminar por los lados (no en diagonal). ¿Cuántos pasos como mínimo hay de ${pt(x, y)} a ${pt(x2, y2)}?`, "Cuenta los pasos hacia el lado y los pasos hacia arriba, y súmalos.",
      `${x2 - x} hacia el lado + ${y2 - y} hacia arriba = ${x2 - x + y2 - y} pasos.`, [[Math.max(x2 - x, y2 - y), "Sin diagonales: hay que sumar los dos tramos."]]];
  }
  const [k, n] = [pick(rng, [10, 50, 100]), int(rng, 3, 9)];
  return [`Mapa: cada cuadrado ${k} m; ${n} cuadrados`, k * n, `En un mapa, cada cuadrado de la cuadrícula representa ${k} metros. Si caminas ${n} cuadrados, ¿cuántos metros caminas?`, "Cada cuadrado vale lo mismo: multiplica.",
    `${n} · ${k} = ${k * n} metros.`, [[n, `Cada cuadrado vale ${k} m, no 1.`]]];
}

function baseCeroUno(rng, level) {
  const n = int(rng, 2, 999);
  if (level === 0) {
    const zeroFirst = rng() < 0.5;
    return [zeroFirst ? `0 · ${n}` : `${n} · 0`, 0, "Calcula.", "Multiplicar por 0 es tener cero grupos.", `${zeroFirst ? `0 · ${n}` : `${n} · 0`} = 0: cualquier número por 0 da 0.`, [[n, "Multiplicar por 0 no deja el número igual: da 0."]]];
  }
  if (level === 1) {
    const oneFirst = rng() < 0.5;
    return [oneFirst ? `1 · ${n}` : `${n} · 1`, n, "Calcula.", "Multiplicar por 1 es tener un solo grupo.", `${oneFirst ? `1 · ${n}` : `${n} · 1`} = ${n}: por 1, el número queda igual.`, [[1, "Por 1 el número no cambia."], [0, "Eso pasa al multiplicar por 0, no por 1."]]];
  }
  if (level === 2)
    return [`0 ÷ ${n}`, 0, "Calcula.", `Repartir 0 entre ${n} grupos: ¿cuánto le toca a cada uno?`, `0 ÷ ${n} = 0: si no hay nada que repartir, a cada uno le toca 0.`, [[n, "Si no hay nada, no se puede repartir nada."]]];
  return rng() < 0.5
    ? [`${n} ÷ ${n}`, 1, "Calcula.", "Un número dividido por sí mismo: ¿cuántas veces cabe?", `${n} ÷ ${n} = 1: cabe exactamente una vez.`, [[0, "Cabe una vez, no cero."], [n, "Dividir por sí mismo da 1."]]]
    : [`${n} ÷ 1`, n, "Calcula.", "Repartir en un solo grupo: todo queda junto.", `${n} ÷ 1 = ${n}: dividir por 1 deja el número igual.`, [[1, "Dividir por 1 deja el número igual."]]];
}

function basePatrones(rng, level) {
  const [a, d] = [int(rng, 2, 20), int(rng, 2, 10)];
  if (level === 0)
    return [`${a}, ${a + d}, ${a + 2 * d}, ?`, a + 3 * d, "¿Qué número sigue?", "Mira cuánto aumenta de un número al siguiente.", `Siempre se suma ${d}: ${a + 2 * d} + ${d} = ${a + 3 * d}.`,
      [[a + 2 * d + 1, `No se suma 1: se suma ${d} cada vez.`]]];
  if (level === 1) {
    const s = a + 4 * d;
    return [`${s}, ${s - d}, ${s - 2 * d}, ?`, s - 3 * d, "¿Qué número sigue?", "Mira cuánto disminuye de un número al siguiente.", `Siempre se resta ${d}: ${s - 2 * d} − ${d} = ${s - 3 * d}.`,
      [[s - d, "Ya pasaste ese número: el patrón va bajando."]]];
  }
  if (level === 2) {
    const [b, k] = [int(rng, 1, 5), pick(rng, [2, 3])];
    return [`${b}, ${b * k}, ${b * k * k}, ?`, b * k ** 3, "¿Qué número sigue?", "No se suma lo mismo: mira por cuánto se multiplica.", `Cada número se multiplica por ${k}: ${b * k * k} · ${k} = ${b * k ** 3}.`,
      [[b * k * k + (b * k * k - b * k), "Aquí no se suma lo mismo: se multiplica."]]];
  }
  const n = int(rng, 6, 12);
  return [`${a}, ${a + d}, ${a + 2 * d}, …: número en la posición ${n}`, a + (n - 1) * d, `El patrón sigue igual. ¿Qué número está en la posición ${n}?`, `Desde el primero, ¿cuántos saltos de ${d} hay hasta la posición ${n}?`,
    `Hay ${n - 1} saltos de ${d}: ${a} + ${n - 1} · ${d} = ${a + (n - 1) * d}.`, [[a + n * d, `Desde la posición 1 a la ${n} hay ${n - 1} saltos, no ${n}.`]]];
}

function triangulosClasificar(rng, level) {
  if (level === 0) {
    const kind = int(rng, 1, 3);
    const s = int(rng, 3, 9);
    const sides = kind === 1 ? [s, s, s] : kind === 2 ? shuffle(rng, [s, s, s + int(rng, 1, 3)]) : shuffle(rng, [s, s + 1, s + 2]);
    return [`Triángulo de lados ${sides.join(", ")} cm\n1. Equilátero\n2. Isósceles\n3. Escaleno`, kind, "¿Cómo se llama este triángulo según sus lados?", "Equilátero: 3 lados iguales. Isósceles: 2 iguales. Escaleno: todos distintos.",
      `Tiene ${kind === 1 ? "los 3 lados iguales: equilátero" : kind === 2 ? "2 lados iguales: isósceles" : "todos los lados distintos: escaleno"}.`, []];
  }
  if (level === 1) {
    const kind = int(rng, 1, 3);
    const a = kind === 2 ? 90 : kind === 1 ? 10 * int(rng, 5, 8) : 10 * int(rng, 10, 14);
    const b = kind === 1 ? 10 * int(rng, Math.max(2, 10 - a / 10 + 1), 8) : 10 * int(rng, 2, Math.min(5, (170 - a) / 10));
    const c = 180 - a - b;
    const angles = shuffle(rng, [a, b, c]);
    const real = Math.max(...angles) > 90 ? 3 : Math.max(...angles) === 90 ? 2 : 1;
    return [`Triángulo con ángulos ${angles.join("°, ")}°\n1. Acutángulo\n2. Rectángulo\n3. Obtusángulo`, real, "¿Cómo se llama este triángulo según sus ángulos?", "Mira el ángulo más grande: menos de 90°, justo 90° o más de 90°.",
      `El mayor ángulo mide ${Math.max(...angles)}°: ${real === 1 ? "todos son agudos, acutángulo" : real === 2 ? "tiene un ángulo recto, rectángulo" : "tiene un ángulo obtuso, obtusángulo"}.`, []];
  }
  if (level === 2) {
    const [a, b] = [int(rng, 2, 8), int(rng, 2, 8)];
    const ok = rng() < 0.5;
    const c = ok ? int(rng, Math.abs(a - b) + 1, a + b - 1) : a + b + int(rng, 0, 4);
    return [`¿Se arma un triángulo con ${a}, ${b} y ${c} cm?\n1. Sí\n2. No`, ok ? 1 : 2, "¿Se puede armar un triángulo con esos tres lados?", "Los dos lados más cortos, juntos, deben ser más largos que el tercero.",
      ok ? "Los dos más cortos suman más que el más largo: sí se puede." : `${a} + ${b} = ${a + b}, que no supera a ${c}: no alcanza para cerrar el triángulo.`, []];
  }
  const [a, b] = [int(rng, 3, 9), int(rng, 3, 9)];
  return [`Lados de ${a} y ${b} cm: tercer lado más largo (entero)`, a + b - 1, `Un triángulo tiene lados de ${a} cm y ${b} cm. Si el tercer lado mide un número entero de cm, ¿cuál es su largo máximo?`, "El tercer lado debe ser menor que la suma de los otros dos.",
    `Debe ser menor que ${a} + ${b} = ${a + b}: el mayor entero es ${a + b - 1}.`, [[a + b, `Igual a ${a + b} no alcanza: debe ser menor.`]]];
}

function angulosParalelas(rng, level) {
  const a = 5 * int(rng, 7, 29);
  if (level === 0)
    return [`Paralelas cortadas por una transversal: ángulo de ${a}°; su correspondiente`, a, "¿Cuánto mide su ángulo correspondiente?", "Los ángulos correspondientes están en la misma posición en cada paralela.",
      `Entre paralelas, los ángulos correspondientes son iguales: ${a}°.`, [[180 - a, "Ese es su suplementario. Los correspondientes son iguales."]]];
  if (level === 1)
    return [`Paralelas cortadas por una transversal: ángulo de ${a}°; su alterno interno`, a, "¿Cuánto mide su ángulo alterno interno?", "Los alternos internos están entre las paralelas, a lados distintos de la transversal.",
      `Entre paralelas, los ángulos alternos internos son iguales: ${a}°.`, [[180 - a, "Ese es su suplementario. Los alternos internos son iguales."]]];
  if (level === 2)
    return [`Paralelas cortadas por una transversal: ángulo de ${a}°; su colateral interno`, 180 - a, "¿Cuánto mide su ángulo colateral interno (al mismo lado, entre las paralelas)?", "Los colaterales internos suman 180°.",
      `180 − ${a} = ${180 - a}°.`, [[a, "Los colaterales internos no son iguales: suman 180°."]]];
  // Los dos ángulos de la base suman menos de 180°.
  const [p, q] = [5 * int(rng, 7, 17), 5 * int(rng, 7, 17)];
  return [`Triángulo entre paralelas: ángulos de ${p}° y ${q}° en la base; ¿ángulo de arriba?`, 180 - p - q, `Un triángulo tiene su base en una recta y su vértice en una paralela a ella. Los ángulos de la base miden ${p}° y ${q}°. ¿Cuánto mide el ángulo de arriba?`,
    "Los ángulos de un triángulo suman 180° (se ve con los alternos internos en la paralela de arriba).", `180 − ${p} − ${q} = ${180 - p - q}°.`, [[p + q, "Esa es la suma de los dos. Falta restarla de 180°."]]];
}

function trigonometriaAplicada(rng, level) {
  if (level === 0) {
    const [t, d] = [pick(rng, [0.5, 0.75, 1, 1.5, 2]), 4 * int(rng, 2, 10)];
    return [`Elevación con tan = ${dec(t)}, a ${d} m: altura`, t * d, `Estás a ${d} m de un árbol y miras su punta con un ángulo de elevación cuya tangente es ${dec(t)}. ¿Cuánto mide el árbol?`, "📐 tan = opuesto ÷ adyacente: la altura es el opuesto y la distancia, el adyacente.",
      `altura = tan · distancia = ${dec(t)} · ${d} = ${dec(t * d)} m.`, [[cents(d / t), "Se multiplica la distancia por la tangente, no se divide."]]];
  }
  if (level === 1) {
    const L = 2 * int(rng, 2, 12);
    return [`Rampa de ${L} m inclinada 30° (sen 30° = 0,5): altura`, L / 2, `Una rampa de ${L} m de largo sube con una inclinación de 30°. Con sen 30° = 0,5, ¿qué altura alcanza?`, "sen = opuesto ÷ hipotenusa: la rampa es la hipotenusa.",
      `altura = 0,5 · ${L} = ${L / 2} m.`, [[2 * L, "Se multiplica por 0,5: queda la mitad."]]];
  }
  if (level === 2) {
    const L = 2 * int(rng, 2, 8);
    return [`Escalera de ${L} m a 60° del suelo (cos 60° = 0,5): distancia al muro`, L / 2, `Una escalera de ${L} m se apoya en un muro formando 60° con el suelo. Con cos 60° = 0,5, ¿a qué distancia del muro está su pie?`, "cos = adyacente ÷ hipotenusa: la escalera es la hipotenusa.",
      `distancia = 0,5 · ${L} = ${L / 2} m.`, [[L, "Esa es la escalera. La distancia es el lado adyacente."]]];
  }
  const t = pick(rng, [0.5, 1, 2]);
  const h = t === 2 ? 2 * int(rng, 2, 10) : int(rng, 2, 12);
  return [`Poste de ${h} m, tan del ángulo del sol = ${dec(t)}: sombra`, h / t, `Un poste mide ${h} m. Los rayos del sol llegan con un ángulo cuya tangente es ${dec(t)}. ¿Cuánto mide su sombra?`, "tan = altura ÷ sombra: despeja la sombra.",
    `sombra = altura ÷ tan = ${h} ÷ ${dec(t)} = ${dec(h / t)} m.`, [[cents(h * t), "La sombra se despeja dividiendo por la tangente."]]];
}

function complejosDivision(rng, level) {
  const k = int(rng, 2, 5);
  if (level === 0) {
    const [a, b] = [k * nonZero(rng, -6, 6), k * nonZero(rng, -6, 6)];
    return [`(${cx(a, b)}) ÷ ${k}: parte real`, a / k, `Divide el número complejo por ${k}. ¿Cuál es la parte real del resultado?`, `Dividir por un número real es dividir cada parte por ${k}.`,
      `${num(a)} ÷ ${k} = ${num(a / k)} y ${num(b)} ÷ ${k} = ${num(b / k)}: ${cx(a / k, b / k)}.`, [[b / k, "Esa es la parte imaginaria."]]];
  }
  if (level === 1) {
    const [p, q] = [nonZero(rng, -9, 9), nonZero(rng, -9, 9)];
    return [`(${cx(p, q)}) ÷ i: parte real`, q, "Divide por i. ¿Cuál es la parte real del resultado?", "Multiplica arriba y abajo por −i (el conjugado de i): i · (−i) = 1.",
      `(${cx(p, q)}) · (−i) = ${cx(q, -p)}, porque i² = −1.`, [[p, "Al dividir por i, las partes cambian de lugar."]]];
  }
  const [a, b] = [int(rng, 1, 4), nonZero(rng, -4, 4)];
  const c = k * (a * a + b * b);
  if (level === 2)
    return [`${c} ÷ (${cx(a, b)}): parte real`, k * a, "Divide. ¿Cuál es la parte real del resultado?", "Multiplica arriba y abajo por el conjugado: abajo queda a² + b².",
      `${c} · (${cx(a, -b)}) ÷ (${a * a} + ${b * b}) = ${k}(${cx(a, -b)}) = ${cx(k * a, -k * b)}.`, [[c / a, "No se divide parte por parte: hay que usar el conjugado."]]];
  return [`${c} ÷ (${cx(a, b)}): parte imaginaria`, -k * b, "Divide. ¿Cuál es la parte imaginaria del resultado?", "Multiplica arriba y abajo por el conjugado: abajo queda a² + b².",
    `${c} · (${cx(a, -b)}) ÷ ${a * a + b * b} = ${cx(k * a, -k * b)}.`, [[k * b, "El conjugado cambia el signo de la parte imaginaria."]]];
}

function circunferenciaSecantes(rng, level) {
  if (level === 0) {
    const a = int(rng, 2, 6);
    const b = a + int(rng, 3, 10);
    const pc = pick(rng, [2, 3, 4, 6].filter((v) => (a * b) % v === 0 && v !== a));
    if (!pc) return circunferenciaSecantes(rng, level);
    return [`Secantes: PA = ${a}, PB = ${b}, PC = ${pc}: PD`, (a * b) / pc, `Desde un punto P salen dos secantes. La primera corta la circunferencia en A y B (PA = ${a}, PB = ${b}); la segunda, en C y D (PC = ${pc}). ¿Cuánto mide PD?`, "Teorema de las secantes: PA · PB = PC · PD.",
      `${a} · ${b} = ${a * b} = ${pc} · PD, así que PD = ${(a * b) / pc}.`, [[b - a + pc, "No se suma ni se resta: los productos son iguales."]]];
  }
  if (level === 1) {
    const t = int(rng, 3, 12);
    const a = pick(rng, [1, 2, 3, 4].filter((v) => (t * t) % v === 0 && t * t / v > v));
    return [`Tangente: PA = ${a}, PB = ${(t * t) / a}: PT`, t, `Desde P sale una tangente que toca la circunferencia en T y una secante que la corta en A y B (PA = ${a}, PB = ${(t * t) / a}). ¿Cuánto mide PT?`, "Tangente y secante: PT² = PA · PB.",
      `PT² = ${a} · ${(t * t) / a} = ${t * t}, así que PT = ${t}.`, [[t * t, "Ese es PT². Saca la raíz."]]];
  }
  if (level === 2) {
    const [x, y] = [2 * int(rng, 15, 70), 2 * int(rng, 10, 50)];
    return [`Cuerdas que se cortan: arcos de ${x}° y ${y}°: ángulo`, (x + y) / 2, `Dos cuerdas se cortan dentro de la circunferencia. Los arcos que encierra el ángulo y su opuesto miden ${x}° y ${y}°. ¿Cuánto mide el ángulo?`, "Ángulo interior: la mitad de la suma de los arcos.",
      `(${x} + ${y}) ÷ 2 = ${(x + y) / 2}°.`, [[x + y, "Falta dividir por 2."], [(x - y) / 2, "Para un ángulo interior se suman los arcos."]]];
  }
  if (rng() < 0.5) {
    const a = 5 * int(rng, 10, 26);
    return [`Cuadrilátero inscrito: un ángulo de ${a}°; el opuesto`, 180 - a, `Un cuadrilátero tiene sus cuatro vértices en una circunferencia. Uno de sus ángulos mide ${a}°. ¿Cuánto mide el ángulo opuesto?`, "En un cuadrilátero inscrito, los ángulos opuestos suman 180°.",
      `180 − ${a} = ${180 - a}°.`, [[a, "Los opuestos no son iguales: suman 180°."]]];
  }
  const y = 2 * int(rng, 10, 40);
  const x = y + 4 * int(rng, 5, 25);
  return [`Secantes desde fuera: arcos de ${x}° y ${y}°: ángulo`, (x - y) / 2, `Dos secantes salen de un punto fuera de la circunferencia y encierran arcos de ${x}° y ${y}°. ¿Cuánto mide el ángulo que forman?`, "Ángulo exterior: la mitad de la diferencia de los arcos.",
    `(${x} − ${y}) ÷ 2 = ${(x - y) / 2}°.`, [[(x + y) / 2, "Para un ángulo exterior se restan los arcos."], [x - y, "Falta dividir por 2."]]];
}

function ipcUf(rng, level) {
  const uf = pick(rng, [38000, 39000, 40000]);
  if (level === 0) {
    const [p, r] = [1000 * int(rng, 2, 30), pick(rng, [2, 3, 4, 5, 10])];
    return [`$${pesos(p)} con IPC de ${r} %`, (p * (100 + r)) / 100, `Un producto costaba $${pesos(p)}. Si el IPC (la inflación) del año fue ${r} % y el precio subió igual, ¿cuánto cuesta ahora?`, `Calcula el ${r} % del precio y súmalo.`,
      `${r} % de ${pesos(p)} = ${pesos((p * r) / 100)}; ${pesos(p)} + ${pesos((p * r) / 100)} = $${pesos((p * (100 + r)) / 100)}.`, [[(p * r) / 100, "Ese es solo el aumento: súmalo al precio."]]];
  }
  if (level === 1) {
    const k = int(rng, 2, 20);
    return [`${k} UF con UF = $${pesos(uf)}`, k * uf, `Un arriendo cuesta ${k} UF. Si la UF vale $${pesos(uf)} (valor de ejemplo), ¿cuántos pesos son?`, "Cada UF vale lo mismo en pesos ese día: multiplica.",
      `${k} · ${pesos(uf)} = $${pesos(k * uf)}.`, [[k + uf, "Se multiplica, no se suma."]]];
  }
  if (level === 2) {
    const k = int(rng, 2, 30);
    return [`$${pesos(k * uf)} en UF (UF = $${pesos(uf)})`, k, `Con la UF a $${pesos(uf)} (valor de ejemplo), ¿cuántas UF son $${pesos(k * uf)}?`, "Divide los pesos por el valor de una UF.",
      `${pesos(k * uf)} ÷ ${pesos(uf)} = ${k} UF.`, [[k * uf * uf, "Para pasar de pesos a UF se divide."]]];
  }
  const b = int(rng, 2, 6);
  const a = b + int(rng, 1, 6);
  return [`Sueldo sube ${a} %, IPC ${b} %: aumento real aproximado`, a - b, `Tu sueldo subió ${a} % en el año y el IPC fue ${b} %. Aproximadamente, ¿en qué porcentaje subió lo que puedes comprar?`, "La inflación se come parte del aumento: resta los porcentajes.",
    `${a} % − ${b} % ≈ ${a - b} %. Lo demás del aumento solo compensa la subida de precios.`, [[a, "Parte de ese aumento se lo come la inflación."], [a + b, "La inflación resta, no suma."]]];
}

// Lote 15: objetivos que estaban cubiertos a medias.
function baseNumerosMil(rng, level) {
  if (level === 0) {
    const step = pick(rng, [10, 100]);
    const end = step * (10 * int(rng, 2, 9) + 10) - step;
    const seq = [end - 2 * step, end - step, end];
    return [`De ${step} en ${step}: ${seq.map(pesos).join(", ")}, ?`, end + step, `Cuenta de ${step} en ${step}. ¿Qué número sigue?`, `Suma ${step} al último número; fíjate en el cambio de ${step === 10 ? "centena" : "unidad de mil"}.`,
      `${pesos(end)} + ${step} = ${pesos(end + step)}.`, [[end + 1, `Se cuenta de ${step} en ${step}, no de 1 en 1.`]]];
  }
  if (level === 1) {
    // A veces sin centenas («7 mil 58»): ahí se practica el 0.
    const [m, rest] = [int(rng, 1, 9), rng() < 0.5 ? int(rng, 1, 99) : int(rng, 100, 999)];
    const n = m * 1000 + rest;
    return [`${m} mil ${rest}`, n, "Escribe el número con cifras.", "Los miles van primero y después tres cifras más; si falta un lugar, va un 0.",
      `${m} mil = ${pesos(m * 1000)}; ${pesos(m * 1000)} + ${rest} = ${pesos(n)}.`, [[Number(`${m}${rest}`), "Después de los miles van siempre tres cifras: completa con 0."]]];
  }
  if (level === 2) {
    // Mismos miles y centenas: se decide en las decenas (las unidades distraen).
    const base = 1000 * int(rng, 1, 9) + 100 * int(rng, 0, 9);
    const [d1, d2] = shuffle(rng, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2);
    const [a, b] = [base + 10 * d1 + int(rng, 0, 9), base + 10 * d2 + int(rng, 0, 9)];
    return [`Mayor: ${pesos(a)} o ${pesos(b)}`, Math.max(a, b), "¿Cuál de los dos números es mayor? Escríbelo.", "Compara cifra por cifra desde la izquierda: miles, centenas, decenas y unidades.",
      `Los miles y las centenas son iguales; ${pesos(Math.max(a, b))} tiene más decenas.`, [[Math.min(a, b), "Ese es el menor."]]];
  }
  const n = int(rng, 1100, 9899);
  return [`¿Cuántas centenas completas hay en ${pesos(n)}?`, Math.floor(n / 100), `¿Cuántas centenas completas caben en ${pesos(n)}?`, "Tapa las dos últimas cifras: lo que queda son las centenas.",
    `${pesos(n)} tiene ${Math.floor(n / 100)} centenas y sobran ${n % 100}.`, [[Math.floor(n / 100) % 10, "Esa es solo la cifra de las centenas; cuenta también las que forman los miles."]]];
}

function baseRectangulosDisenar(rng, level) {
  if (level === 0) {
    const [a, b] = [int(rng, 3, 15), int(rng, 2, 12)];
    return [`Perímetro ${2 * (a + b)} cm y largo ${a} cm: ancho`, b, `Un rectángulo tiene ${2 * (a + b)} cm de perímetro y su largo mide ${a} cm. ¿Cuánto mide su ancho?`, "El perímetro tiene dos largos y dos anchos: la mitad es un largo más un ancho.",
      `${2 * (a + b)} ÷ 2 = ${a + b}; ${a + b} − ${a} = ${b} cm.`, [[2 * (a + b) - a, "Primero divide el perímetro en 2."], [2 * (a + b) - 2 * a, "Quedan dos anchos: divide por 2."]]];
  }
  if (level === 1) {
    const [a, b] = [int(rng, 3, 12), int(rng, 2, 9)];
    return [`Área ${a * b} cm² y largo ${a} cm: perímetro`, 2 * (a + b), `Un rectángulo tiene ${a * b} cm² de área y su largo mide ${a} cm. ¿Cuál es su perímetro?`, "Primero encuentra el ancho con el área; después da la vuelta completa.",
      `Ancho: ${a * b} ÷ ${a} = ${b}; perímetro: 2 · (${a} + ${b}) = ${2 * (a + b)} cm.`, [[a + b, "Falta la otra mitad de la vuelta."], [a * b, "Esa es el área."]]];
  }
  if (level === 2) {
    const A = pick(rng, [12, 16, 18, 20, 24, 30, 36]);
    const pairs = [];
    for (let s = 1; s * s <= A; s++) if (A % s === 0) pairs.push(`${s} por ${A / s}`);
    return [`Rectángulos de lados enteros con área ${A} cm²`, pairs.length, `¿Cuántos rectángulos distintos, con lados enteros en cm, tienen ${A} cm² de área? (El de 2 por 3 y el de 3 por 2 cuentan como uno.)`, `Busca pares de números que multiplicados den ${A}.`,
      `${pairs.join("; ")}: ${pairs.length} rectángulos.`, [[pairs.length * 2, "Un rectángulo girado es el mismo: no lo cuentes dos veces."]]];
  }
  const s = int(rng, 5, 15);
  const [a, b] = [Math.floor(s / 2), Math.ceil(s / 2)];
  return [`Perímetro ${2 * s} cm: mayor área con lados enteros`, a * b, `Con ${2 * s} cm de cuerda armas rectángulos de lados enteros. ¿Cuál es el área más grande que puedes encerrar?`, "Largo y ancho suman la mitad del perímetro; el área crece mientras más parecidos son.",
    `Largo + ancho = ${s}; lo más parejo es ${a} y ${b}: ${a} · ${b} = ${a * b} cm².`, [[s, "Esa es la suma de los lados, no el área."], [(s - 1), "Un rectángulo muy flaco encierra poco: hazlo más parejo."]]];
}

function inecuacionesRacionales(rng, level) {
  if (level === 0) {
    const [a, b, k] = [int(rng, 2, 5), int(rng, 1, 9), int(rng, 1, 6)];
    const c = b + k;
    return [`x/${a} + ${b} > ${c}: menor entero`, a * k + 1, "¿Cuál es el menor número entero que cumple la inecuación?", `Resta ${b} y multiplica por ${a} en ambos lados.`,
      `x/${a} > ${k} → x > ${a * k}. El menor entero es ${a * k + 1}.`, [[a * k, `x debe ser mayor que ${a * k}: ${a * k} no sirve.`]]];
  }
  if (level === 1) {
    const [k, kTxt] = pick(rng, [[0.5, "0,5"], [0.25, "0,25"], [1.5, "1,5"]]);
    const [b, x] = [int(rng, 1, 6), k === 1.5 ? 2 * int(rng, 1, 6) : int(rng, 2, 12)];
    const c = cents(k * x - b);
    return [`${kTxt}x − ${b} ≤ ${dec(c)}: mayor entero`, x, "¿Cuál es el mayor número entero que cumple la inecuación?", `Suma ${b} y divide por ${kTxt} en ambos lados.`,
      `${kTxt}x ≤ ${dec(cents(c + b))} → x ≤ ${x}. El mayor entero es ${x}.`, [[x + 1, `x puede ser igual a ${x}, pero no mayor.`]]];
  }
  if (level === 2) {
    const [a, c] = [int(rng, 2, 5), int(rng, 1, 6)];
    return [`−x/${a} > ${c}: mayor entero`, -a * c - 1, "¿Cuál es el mayor número entero que cumple la inecuación?", `Multiplica por −${a}: al multiplicar por un negativo, el signo de la desigualdad se da vuelta.`,
      `x < −${a * c}. El mayor entero es ${num(-a * c - 1)}.`, [[-a * c, `x debe ser menor que −${a * c}: −${a * c} no sirve.`], [a * c + 1, "Al multiplicar por un negativo se da vuelta la desigualdad."]]];
  }
  const [a, c, b] = [int(rng, 2, 5), int(rng, 1, 6), nonZero(rng, -6, 6)];
  return [`(x ${plus(b)})/${a} ≥ ${c}: menor entero`, a * c - b, "¿Cuál es el menor número entero que cumple la inecuación?", `Multiplica por ${a} y después despeja x.`,
    `x ${plus(b)} ≥ ${a * c} → x ≥ ${num(a * c - b)}. Como puede ser igual, el menor entero es ${num(a * c - b)}.`, [[a * c - b + 1, "Con «≥» el borde también sirve."]]];
}

function sistemasInecuaciones(rng, level) {
  if (level === 0) {
    const a = int(rng, 1, 7);
    const span = int(rng, 3, 7);
    const b = a + span + 1;
    return [
      `x > ${a} y x < ${b}: ¿cuántos enteros sirven?`,
      span,
      "Cuenta los números enteros que cumplen las dos desigualdades a la vez.",
      `Con > y < estrictos, los bordes ${a} y ${b} no entran: cuenta solo los enteros entre medio.`,
      `Sirven los enteros desde ${a + 1} hasta ${b - 1}: son ${span} enteros.`,
      [[span + 1, `Ni ${a} ni ${b} entran cuando los signos son estrictos (> y <).`], [span + 2, `Los bordes ${a} y ${b} quedan fuera.`]],
    ];
  }
  if (level === 1) {
    const [a, lo, gap, c] = [int(rng, 2, 7), int(rng, 3, 9), int(rng, 3, 6), int(rng, 2, 4)];
    const hi = lo + gap;
    const b = lo + a;
    const d = c * hi;
    return [
      `x + ${a} ≥ ${b} y ${c}x ≤ ${d}: menor entero`,
      lo,
      "Resuelve cada inecuación y encuentra el menor entero que cumple las dos.",
      `Despeja x + ${a} ≥ ${b} y ${c}x ≤ ${d} por separado, luego mira el borde izquierdo de la intersección.`,
      `x ≥ ${lo} y x ≤ ${hi}. Como ${lo} está incluido (≥), el menor entero es ${lo}.`,
      [[lo + 1, `Con «≥», el borde ${lo} sí está incluido.`], [hi, `${hi} es el mayor entero de la zona; se pide el menor.`]],
    ];
  }
  if (level === 2) {
    const [a, lo, hi] = [int(rng, 2, 4), int(rng, 2, 6), int(rng, 8, 14)];
    const b = int(rng, 1, 5);
    const c = a * lo - b;
    return [
      `${a}x − ${b} > ${c} y −x ≥ −${hi}: mayor entero`,
      hi,
      "Encuentra el mayor entero que cumple ambas condiciones. Ojo con el signo negativo.",
      `Al multiplicar −x ≥ −${hi} por −1, la desigualdad se da vuelta: x ≤ ${hi}.`,
      `x > ${lo} y x ≤ ${hi}. El mayor entero de la intersección es ${hi}.`,
      [[hi - 1, `Al dar vuelta −x ≥ −${hi} queda x ≤ ${hi}: el ${hi} sí está incluido.`], [lo + 1, `${lo + 1} es el menor entero de la zona; se pide el mayor.`]],
    ];
  }
  const [minQty, price, extra] = [int(rng, 2, 5), pick(rng, [1000, 1500, 2000, 2500]), int(rng, 2, 5)];
  const maxQty = minQty + extra;
  const budget = maxQty * price + Math.floor(price / 2);
  const priceFmt = price.toLocaleString("es-CL");
  const budgetFmt = budget.toLocaleString("es-CL");
  return [
    `Mínimo ${minQty} cuadernos (x ≥ ${minQty}) y presupuesto $${budgetFmt} a $${priceFmt} c/u (${priceFmt}x ≤ ${budgetFmt}): mayor entero`,
    maxQty,
    "¿Cuál es la mayor cantidad entera de cuadernos que cumple ambas condiciones?",
    `Divide ${budgetFmt} por ${priceFmt} y quédate con el mayor entero que no pase el presupuesto.`,
    `x ≥ ${minQty} y x ≤ ${dec(budget / price)}. Como deben ser enteros, el máximo es ${maxQty}.`,
    [[maxQty + 1, `${maxQty + 1} cuadernos pasan el presupuesto de $${budgetFmt}.`], [minQty, `${minQty} es el mínimo exigido; se pide el máximo posible.`]],
  ];
}

function nubesComparar(rng, level) {
  if (level === 0) {
    const [m1, m2] = shuffle(rng, [0.5, 1, 1.5, 2, 3]).slice(0, 2);
    const ans = m1 > m2 ? 1 : 2;
    return [`Grupo A: y = ${dec(m1)}x + 2; grupo B: y = ${dec(m2)}x + 2. ¿En qué grupo y crece más rápido?\n1. Grupo A\n2. Grupo B\n3. Igual`, ans, "Cada recta resume la nube de puntos de un grupo. Compara sin calcular.", "La pendiente dice cuánto sube y por cada unidad de x.",
      `La pendiente de ${ans === 1 ? "A" : "B"} (${dec(Math.max(m1, m2))}) es mayor: ahí y crece más rápido.`, []];
  }
  if (level === 1) {
    const [m1, n1, m2, n2] = [pick(rng, [0.5, 1, 2]), int(rng, 1, 6), pick(rng, [0.5, 1, 2]), int(rng, 1, 6)];
    const x = 2 * int(rng, 2, 6);
    const diff = cents(Math.abs(m1 * x + n1 - (m2 * x + n2)));
    if (!diff) return nubesComparar(rng, level);
    return [`A: y = ${dec(m1)}x + ${n1}; B: y = ${dec(m2)}x + ${n2}; con x = ${x}, diferencia`, diff, `Las rectas de ajuste de dos grupos son A: y = ${dec(m1)}x + ${n1} y B: y = ${dec(m2)}x + ${n2}. Para x = ${x}, ¿cuánto se diferencian sus predicciones?`, "Calcula la predicción de cada grupo y réstalas (la mayor menos la menor).",
      `A: ${dec(cents(m1 * x + n1))}; B: ${dec(cents(m2 * x + n2))}; diferencia: ${dec(diff)}.`, [[cents(m1 * x + n1 + m2 * x + n2), "Se pide la diferencia, no la suma."]]];
  }
  if (level === 2) {
    const up = rng() < 0.5;
    const xs = [1, 2, 3, 4, 5];
    const ys = xs.map((x) => (up ? 2 * x + int(rng, 0, 1) : 12 - 2 * x + int(rng, 0, 1)));
    return [`Puntos: ${xs.map((x, i) => `(${x}, ${ys[i]})`).join(" ")}. ¿Qué relación muestran?\n1. Positiva: sube\n2. Negativa: baja\n3. Ninguna`, up ? 1 : 2, "Mira la nube de puntos de izquierda a derecha.", "Si al aumentar x, y también tiende a aumentar, la relación es positiva.",
      `Al avanzar x, y tiende a ${up ? "subir: relación positiva" : "bajar: relación negativa"}.`, []];
  }
  // Tres datos por grupo, con suma múltiplo de 3 para que el promedio sea entero.
  const group = () => {
    const g = [int(rng, 2, 9), int(rng, 2, 9), int(rng, 2, 9)];
    const r = g.reduce((p, q) => p + q) % 3;
    if (r) g[2] += 3 - r;
    return g;
  };
  const [A, B] = [group(), group()];
  const [ma, mb] = [A.reduce((p, q) => p + q) / 3, B.reduce((p, q) => p + q) / 3];
  if (ma === mb) return nubesComparar(rng, level);
  return [`Horas de estudio grupo A: ${A.join(", ")}; grupo B: ${B.join(", ")}. Diferencia de promedios`, Math.abs(ma - mb), "Para comparar dos grupos, compara sus promedios. ¿Cuánto se diferencian?", "Calcula el promedio de cada grupo y réstalos.",
    `A: ${A.join(" + ")} = ${ma * 3}, ÷ 3 = ${ma}; B: ${B.join(" + ")} = ${mb * 3}, ÷ 3 = ${mb}; diferencia: ${Math.abs(ma - mb)}.`, [[Math.abs(ma - mb) * 3, "Falta dividir por la cantidad de datos."]]];
}

// Lote 16: profundización de 1° Medio según los indicadores del Programa de Estudio.
const SOLUTIONS = "\n1. Una solución\n2. Ninguna solución\n3. Infinitas soluciones";

function sistemasMetodos(rng, level) {
  if (level === 0) {
    const [m, b, a, x] = [int(rng, 2, 4), nonZero(rng, -5, 5), int(rng, 1, 4), int(rng, -3, 6)];
    const y = m * x + b;
    const c = a * x + y;
    return [`y = ${linear(m, b)} ; ${coef(a)} + y = ${num(c)}`, x, "Resuelve por sustitución. ¿Cuánto vale x?", "La primera ecuación ya dice cuánto es y: reemplázala en la segunda.",
      `${coef(a)} + ${linear(m, b)} = ${num(c)} → ${coef(a + m)} ${plus(b)} = ${num(c)} → x = ${num(x)}.`, [[y, "Ese es el valor de y. Se pide x."]]];
  }
  if (level === 1) {
    const [m1, m2] = shuffle(rng, [-3, -2, -1, 1, 2, 3, 4]).slice(0, 2);
    const [x, b1] = [int(rng, -4, 5), int(rng, -6, 6)];
    const b2 = (m1 - m2) * x + b1;
    return [`y = ${linear(m1, b1)} ; y = ${linear(m2, b2)}`, x, "Resuelve por igualación. ¿Cuánto vale x?", "Las dos ecuaciones dicen cuánto es y: iguálalas.",
      `${linear(m1, b1)} = ${linear(m2, b2)} → ${coef(m1 - m2)} = ${num(b2 - b1)} → x = ${num(x)}.`, [[m1 * x + b1, "Ese es el valor de y. Se pide x."]]];
  }
  if (level === 2) {
    const [a, b] = [int(rng, 1, 4), int(rng, 1, 4)];
    const c = int(rng, 2, 12);
    const k = int(rng, 2, 3);
    const kind = int(rng, 1, 3);
    const second = kind === 1 ? `${coef(a)} − ${b === 1 ? "" : b}y = ${c + 1}` : kind === 2 ? `${coef(k * a)} + ${k * b}y = ${k * c + 1}` : `${coef(k * a)} + ${k * b}y = ${k * c}`;
    return [`${coef(a)} + ${b === 1 ? "" : b}y = ${c} ; ${second}${SOLUTIONS}`, kind, "¿Cuántas soluciones tiene el sistema?", "Compara las dos rectas: si la segunda es la primera multiplicada, son la misma recta; si solo los lados izquierdos son proporcionales, son paralelas.",
      kind === 1 ? "Las rectas tienen pendientes distintas: se cortan en un solo punto." : kind === 2 ? `Los lados izquierdos son el doble o el triple, pero el derecho no: rectas paralelas, no se cortan.` : "La segunda ecuación es la primera multiplicada: es la misma recta, infinitas soluciones.", []];
  }
  const [p, q] = [500 * int(rng, 3, 8), 500 * int(rng, 1, 2)];
  const [adults, kids] = [int(rng, 1, 5), int(rng, 1, 5)];
  return [`Adultos $${pesos(p)}, niños $${pesos(q)}: ${adults + kids} personas pagan $${pesos(adults * p + kids * q)}; ¿adultos?`, adults, `Una entrada de adulto cuesta $${pesos(p)} y la de niño, $${pesos(q)}. Un grupo de ${adults + kids} personas pagó $${pesos(adults * p + kids * q)}. ¿Cuántos adultos había?`,
    "Plantea: a + n = total de personas y a · precio adulto + n · precio niño = total pagado.", `a + n = ${adults + kids}; ${p}a + ${q}n = ${adults * p + kids * q} → ${p - q}a = ${adults * p + kids * q - q * (adults + kids)} → a = ${adults}.`, [[kids, "Esos son los niños."]]];
}

function rectasAxBy(rng, level) {
  const b = int(rng, 1, 3);
  const k = nonZero(rng, -3, 3);
  const a = -k * b;
  const n = int(rng, -5, 5);
  const c = b * n;
  const eq = `${coef(a)} + ${b === 1 ? "" : b}y = ${num(c)}`;
  if (level === 0)
    return [`${eq}: pendiente`, k, "¿Cuál es la pendiente de la recta?", `Despeja y: ${b === 1 ? "" : b}y = ${coef(-a)} ${plus(c)}${b > 1 ? `, y divide por ${b}` : ""}.`, `y = ${linear(k, n)}: la pendiente es ${num(k)} (= −a ÷ b).`,
      [[a, "Ese es el coeficiente de x antes de despejar."], [-k, "Revisa el signo al pasar el término de x."]]];
  if (level === 1)
    return [`${eq}: corte con el eje y`, n, "¿En qué valor corta la recta al eje y?", "En el eje y, x = 0.", `Con x = 0: ${b === 1 ? "" : b}y = ${num(c)} → y = ${num(n)}.`, [[c, `Falta dividir por ${b}.`]].filter(() => b > 1)];
  if (level === 2) {
    const x = int(rng, -4, 4);
    return [`${eq}: y cuando x = ${num(x)}`, k * x + n, `En la recta ${eq}, ¿cuánto vale y cuando x = ${num(x)}?`, "Reemplaza x y despeja y.", `${num(a * x)} + ${b === 1 ? "" : b}y = ${num(c)} → y = ${num(k * x + n)}.`,
      [[c - a * x, `Falta dividir por ${b}.`]].filter(() => b > 1)];
  }
  const [x, y] = [int(rng, -4, 4), int(rng, -4, 4)];
  return [`Paralela a ${eq} por ${pt(x, y)}: ¿nuevo c?`, a * x + b * y, `Las rectas ${coef(a)} + ${b === 1 ? "" : b}y = c forman un haz de paralelas. ¿Qué valor de c tiene la que pasa por ${pt(x, y)}?`, "Todas las del haz tienen los mismos a y b: reemplaza el punto para encontrar c.",
    `${num(a)} · ${paren(x)} + ${b} · ${paren(y)} = ${num(a * x + b * y)}.`, [[c, "Esa es la c de la recta original."]]];
}

function completarCuadrado(rng, level) {
  const a = int(rng, 2, 9);
  if (level === 0)
    return [`x² + ${2 * a}x + ? = (x + ${a})²`, a * a, "¿Qué número completa el cuadrado de binomio?", `El último término es el cuadrado de la mitad de ${2 * a}.`, `(${2 * a} ÷ 2)² = ${a}² = ${a * a}.`,
      [[2 * a, "Ese es el término del medio."], [a, "Falta elevar al cuadrado."]]];
  if (level === 1)
    return [`x² − ${2 * a}x + ? = (x − ${a})²`, a * a, "¿Qué número completa el cuadrado de binomio?", "El signo del medio no cambia el último término: siempre es positivo.", `(${2 * a} ÷ 2)² = ${a * a}: x² − ${2 * a}x + ${a * a} = (x − ${a})².`,
      [[-a * a, "El último término de un cuadrado de binomio es positivo."]]];
  if (level === 2) {
    const c = int(rng, -10, 30);
    return [`x² + ${2 * a}x ${plus(c)} = (x + ${a})² + ?`, c - a * a, "Completa el cuadrado: ¿qué número va al final?", `(x + ${a})² = x² + ${2 * a}x + ${a * a}: lo que sobra o falta para llegar a ${num(c)}.`,
      `${num(c)} − ${a * a} = ${num(c - a * a)}: x² + ${2 * a}x ${plus(c)} = (x + ${a})² ${plus(c - a * a)}.`, [[c + a * a, `Se resta ${a * a}, no se suma.`]]];
  }
  const b = int(rng, 1, 9);
  return [`(x + ${a})² − (x − ${b})²: coeficiente de x`, 2 * a + 2 * b, "Desarrolla y reduce. ¿Cuál es el coeficiente de x?", "Desarrolla cada cuadrado de binomio y resta con cuidado: el signo menos afecta a todo el segundo paréntesis.",
    `x² + ${2 * a}x + ${a * a} − (x² − ${2 * b}x + ${b * b}) = ${2 * a + 2 * b}x ${plus(a * a - b * b)}.`, [[2 * a - 2 * b, "El menos delante del paréntesis cambia el signo de −" + 2 * b + "x."]]];
}

const CONE = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5]];
function conoArea(rng, level) {
  const [r, h, g] = pick(rng, CONE);
  if (level === 0)
    return [`Cono: radio ${r} cm, altura ${h} cm: generatriz`, g, `Un cono tiene radio ${r} cm y altura ${h} cm. ¿Cuánto mide su generatriz (el borde inclinado)?`, "Radio, altura y generatriz forman un triángulo rectángulo: usa Pitágoras.",
      `g = √(${r}² + ${h}²) = √${g * g} = ${g} cm.`, [[r + h, "No se suman: se usa Pitágoras."]]];
  if (level === 1)
    return [`Cono: radio ${r} cm, generatriz ${g} cm: área lateral`, cents(PI * r * g), "Calcula el área lateral (el manto) en cm². Usa π = 3,14.", "Al desplegarlo, el manto es un sector circular: su área es π · r · g.",
      `3,14 · ${r} · ${g} = ${dec(cents(PI * r * g))} cm².`, [[cents(PI * r * r), "Esa es la base. El manto usa la generatriz."]]];
  if (level === 2)
    return [`Cono: radio ${r} cm: área de la base`, cents(PI * r * r), "Calcula el área de la base del cono en cm². Usa π = 3,14.", "La base es un círculo.", `3,14 · ${r}² = 3,14 · ${r * r} = ${dec(cents(PI * r * r))} cm².`,
      [[cents(2 * PI * r), "Ese es el perímetro de la base."]]];
  return [`Cono: radio ${r} cm, altura ${h} cm: área total`, cents(PI * r * (g + r)), `Un cono tiene radio ${r} cm y altura ${h} cm. ¿Cuál es el área total de su superficie? Usa π = 3,14.`, "Primero la generatriz con Pitágoras; después suma el manto (π · r · g) y la base (π · r²).",
    `g = ${g}; 3,14 · ${r} · ${g} + 3,14 · ${r * r} = ${dec(cents(PI * r * g))} + ${dec(cents(PI * r * r))} = ${dec(cents(PI * r * (g + r)))} cm².`, [[cents(PI * r * g), "Falta sumar la base."], [cents(PI * r * h + PI * r * r), "El manto usa la generatriz, no la altura."]]];
}

function potenciasRacionales(rng, level) {
  const [a, b] = pick(rng, [[1, 2], [2, 3], [3, 4], [1, 3], [2, 5], [3, 2], [4, 3]]);
  const f = `${a}/${b}`;
  if (level === 0)
    return [`(${f})²`, (a * a) / (b * b), "Calcula. Responde como fracción.", "Se eleva el numerador y también el denominador.", `(${f})² = ${a * a}/${b * b}.`, [[(2 * a) / b, "Elevar al cuadrado no es multiplicar por 2."]]];
  if (level === 1)
    return [`(${f})⁻¹`, b / a, "Calcula. Responde como fracción.", "Exponente −1: se da vuelta la fracción.", `(${f})⁻¹ = ${a === 1 ? b : `${b}/${a}`}.`, [[-a / b, "El exponente negativo no cambia el signo: da vuelta la fracción."]]];
  if (level === 2) {
    const [m, n] = pick(rng, [[3, -1], [2, 1], [4, -2], [-1, 3], [1, 1], [5, -3]]);
    const e = m + n;
    return [`(${f})${sup(m)} · (${f})${sup(n)}`, (a / b) ** e, "Calcula. Responde como fracción.", "Misma base: suma los exponentes.", `(${f})${sup(m)} · (${f})${sup(n)} = (${f})${sup(e)} = ${a ** e}/${b ** e}.`,
      [[(a / b) ** (m * n), "Al multiplicar potencias de igual base, los exponentes se suman."]]];
  }
  const [m, n] = pick(rng, [[2, -1], [-1, 2], [-1, -1], [2, 1]]);
  const e = m * n;
  return [`((${f})${sup(m)})${sup(n)}`, (a / b) ** e, "Calcula. Responde como fracción.", "Potencia de potencia: multiplica los exponentes.", `(${f})${sup(e)} = ${e < 0 ? `(${b}/${a})${sup(-e)}` : `${a ** e}/${b ** e}`} = ${e < 0 ? `${b ** -e}/${a ** -e}` : `${a ** e}/${b ** e}`}.`,
    [[(a / b) ** (m + n), "En potencia de potencia los exponentes se multiplican."]]];
}

const NUMBER_SETS = "\n1. Naturales\n2. Enteros\n3. Racionales";
function racionalesPropiedades(rng, level) {
  if (level === 0) {
    const [text, set, why] = pick(rng, [
      [String(int(rng, 2, 40)), 1, "es un número para contar: natural"],
      [`−${int(rng, 2, 30)}`, 2, "es negativo y sin decimales: entero"],
      [`${2 * int(rng, 2, 9)}/2`, 1, "al simplificar da un número natural"],
      [`−${3 * int(rng, 2, 6)}/3`, 2, "al simplificar da un entero negativo"],
      [`${dec((10 * int(rng, 1, 9) + int(rng, 1, 9)) / 10)}`, 3, "tiene decimales: es racional, no entero"],
      [`${int(rng, 1, 4)}/${pick(rng, [5, 7, 9])}`, 3, "es una fracción que no da un entero: racional"],
    ]);
    return [`¿El conjunto más pequeño al que pertenece ${text}?${NUMBER_SETS}`, set, "¿Cuál es el conjunto numérico más pequeño al que pertenece el número?", "Primero simplifica si es fracción. Los naturales son 1, 2, 3…; los enteros agregan el 0 y los negativos; los racionales, las fracciones.",
      `${text} ${why}.`, []];
  }
  if (level === 1) {
    const b = pick(rng, [2, 3, 4, 5]);
    // Fracción irreducible: nada de «2/4».
    const a = pick(rng, [1, 2, 3, 4].filter((v) => v < b && gcd(v, b) === 1));
    const total = b * int(rng, 2, 6);
    const p = int(rng, 1, total - 1);
    return [`${a}/${b} · ${p} + ${a}/${b} · ${total - p}`, (a * total) / b, "Calcula usando la propiedad distributiva.", `Saca ${a}/${b} como factor común: ${a}/${b} · (${p} + ${total - p}).`,
      `${a}/${b} · ${total} = ${(a * total) / b}.`, [[(a * total) / (b * 2), "Revisa: el factor común multiplica a la suma completa."]]];
  }
  if (level === 2) {
    const [x, y, d] = [int(rng, 2, 9), int(rng, 2, 9), pick(rng, [3, 5, 7])];
    const u = int(rng, 1, d - 1);
    return [`${x} + ${u}/${d} + ${y} + ${d - u}/${d}`, x + y + 1, "Calcula agrupando de forma conveniente (conmutativa y asociativa).", "Junta las fracciones que suman un entero.", `(${x} + ${y}) + (${u}/${d} + ${d - u}/${d}) = ${x + y} + 1 = ${x + y + 1}.`,
      [[x + y, `Las fracciones también suman: ${u}/${d} + ${d - u}/${d} = 1.`]]];
  }
  const b = pick(rng, [3, 4, 5]);
  const a = pick(rng, [2, 3, 4].filter((v) => v < b && gcd(v, b) === 1));
  const total = b * int(rng, 3, 7);
  const p = int(rng, 2, total - 2);
  return [`${a}/${b} · ${p} + ${a}/${b} · ${total - p}`, (a * total) / b, "Calcula usando la propiedad distributiva.", `Saca ${a}/${b} como factor común: ${a}/${b} · (${p} + ${total - p}).`,
    `${a}/${b} · ${total} = ${(a * total) / b}.`, [[total, `Falta multiplicar ${total} por ${a}/${b}.`], [(a * total) / (b * 2), "Revisa: el factor común multiplica a la suma completa."]]];
}

const SECTOR_SIZE = { 60: 6, 90: 4, 120: 3, 180: 2 };
function segmentosCirculares(rng, level) {
  if (level === 0) {
    const angle = pick(rng, [60, 90, 120]);
    const r = angle === 90 ? int(rng, 2, 10) : 3 * int(rng, 1, 4);
    const arc = cents((2 * PI * r) / SECTOR_SIZE[angle]);
    return [`Sector de ${angle}°, radio ${r} cm: perímetro`, cents(arc + 2 * r), "Calcula el perímetro del sector (el arco más los dos radios). Usa π = 3,14.", "El borde de un sector tiene tres partes: el arco y dos radios.",
      `Arco: 2 · 3,14 · ${r} ÷ ${SECTOR_SIZE[angle]} = ${dec(arc)}; más 2 · ${r}: ${dec(cents(arc + 2 * r))} cm.`, [[arc, "Falta sumar los dos radios."]]];
  }
  if (level === 1) {
    const r = int(rng, 2, 12);
    return [`Semicírculo de radio ${r} cm: perímetro`, cents(PI * r + 2 * r), "Calcula el perímetro del semicírculo (la curva y el diámetro). Usa π = 3,14.", "La curva es la mitad del perímetro del círculo; el lado recto es el diámetro.",
      `3,14 · ${r} + 2 · ${r} = ${dec(cents(PI * r))} + ${2 * r} = ${dec(cents(PI * r + 2 * r))} cm.`, [[cents(PI * r), "Falta el diámetro."]]];
  }
  if (level === 2) {
    const r = 2 * int(rng, 1, 6);
    return [`Segmento circular de 90°, radio ${r} cm: área`, cents((PI / 4 - 0.5) * r * r), "Calcula el área del segmento circular (el sector menos el triángulo). Usa π = 3,14.", "Sector de 90°: un cuarto del círculo. El triángulo tiene los dos radios como catetos.",
      `Sector: 3,14 · ${r * r} ÷ 4 = ${dec(cents((PI * r * r) / 4))}; triángulo: ${r} · ${r} ÷ 2 = ${(r * r) / 2}; segmento: ${dec(cents((PI / 4 - 0.5) * r * r))} cm².`, [[cents((PI * r * r) / 4), "Falta restar el triángulo."]]];
  }
  const r = int(rng, 2, 10);
  return [`Semicírculo menos triángulo inscrito, radio ${r} cm: área`, cents((PI / 2 - 1) * r * r), "Un semicírculo tiene inscrito el triángulo de base el diámetro y altura el radio. Calcula el área que queda entre los dos. Usa π = 3,14.", "Área del semicírculo menos área del triángulo (base 2r, altura r).",
    `Semicírculo: 3,14 · ${r * r} ÷ 2 = ${dec(cents((PI * r * r) / 2))}; triángulo: ${2 * r} · ${r} ÷ 2 = ${r * r}; queda ${dec(cents((PI / 2 - 1) * r * r))} cm².`, [[cents((PI * r * r) / 2), "Falta restar el triángulo."]]];
}

function homoteciaPropiedades(rng, level) {
  if (level === 0) {
    const k = pick(rng, [2, 3, 0.5]);
    const A = k === 0.5 ? 4 * int(rng, 2, 12) : int(rng, 2, 12);
    return [`Área ${A} cm², homotecia k = ${dec(k)}: nueva área`, A * k * k, `Una figura de ${A} cm² se transforma con una homotecia de razón ${dec(k)}. ¿Cuál es el área de la imagen?`, "Los largos se multiplican por k; el área, por k².",
      `${A} · ${dec(k)}² = ${A} · ${dec(k * k)} = ${dec(A * k * k)} cm².`, [[A * k, "Los largos se multiplican por k, pero el área por k²."]]];
  }
  if (level === 1) {
    const [k, x, y] = [int(rng, 2, 3), nonZero(rng, -5, 5), nonZero(rng, -5, 5)];
    return [`${pt(x, y)} con centro (0, 0) y k = −${k}: ¿x?`, -k * x, `Aplica una homotecia de centro (0, 0) y razón −${k} al punto ${pt(x, y)}. ¿Cuál es la coordenada x de la imagen?`, "Con k negativo, la imagen queda al otro lado del centro: multiplica cada coordenada por k.",
      `x' = −${k} · ${paren(x)} = ${num(-k * x)}.`, [[k * x, "Con k negativo, la imagen queda al otro lado: cambia el signo."]]];
  }
  if (level === 2) {
    const [k, A] = [int(rng, 2, 5), int(rng, 2, 9)];
    return [`Área de ${A} a ${A * k * k} cm²: ¿k?`, k, `Con una homotecia, el área de una figura pasa de ${A} cm² a ${A * k * k} cm². ¿Cuál es la razón k (positiva)?`, "El área se multiplica por k²: busca k² y saca la raíz.",
      `k² = ${A * k * k} ÷ ${A} = ${k * k}, así que k = ${k}.`, [[k * k, "Ese es k². Saca la raíz."]]];
  }
  const [k, P] = [pick(rng, [2, 3, 0.5]), 2 * int(rng, 4, 15)];
  const A = int(rng, 5, 40);
  return [`Perímetro ${P} cm y área ${A} cm²; k = ${dec(k)}: nuevo perímetro`, P * k, `Una figura tiene ${P} cm de perímetro y ${A} cm² de área. Se le aplica una homotecia de razón ${dec(k)}. ¿Cuál es el perímetro de la imagen?`, "El perímetro es un largo: se multiplica por k.",
    `${P} · ${dec(k)} = ${dec(P * k)} cm.`, [[P * k * k, "El perímetro se multiplica por k, no por k²."]]];
}

// «20/110» → «20/110 = 2/11»; si no se simplifica, queda igual.
const simplified = (p, q) => {
  const g = gcd(p, q);
  return g > 1 ? `${p}/${q} = ${p / g}/${q / g}` : `${p}/${q}`;
};
function arbolesProbabilidad(rng, level) {
  const [r, a] = [int(rng, 2, 6), int(rng, 2, 6)];
  const n = r + a;
  const all = n * (n - 1);
  if (level === 0)
    return [`Bolsa: ${r} rojas y ${a} azules; saco 2 sin devolver: ambas rojas`, (r * (r - 1)) / all, "¿Cuál es la probabilidad? Responde como fracción.", "En el árbol, sigue la rama roja–roja y multiplica: la segunda vez queda una bolita menos.",
      `${r}/${n} · ${r - 1}/${n - 1} = ${simplified(r * (r - 1), all)}.`, [[(r * r) / (n * n), "Sin devolver, la segunda vez quedan una roja y una bolita menos."]]];
  if (level === 1)
    return [`Bolsa: ${r} rojas y ${a} azules; saco 2 devolviendo: ambas rojas`, (r * r) / (n * n), "¿Cuál es la probabilidad? Responde como fracción.", "Devolviendo, la bolsa queda igual para la segunda extracción: multiplica por la rama.",
      `${r}/${n} · ${r}/${n} = ${simplified(r * r, n * n)}.`, [[(r * (r - 1)) / all, "Como se devuelve, la bolsa no cambia."]]];
  if (level === 2)
    return [`Bolsa: ${r} rojas y ${a} azules; saco 2 sin devolver: una de cada color`, (2 * r * a) / all, "¿Cuál es la probabilidad? Responde como fracción.", "Hay dos ramas que sirven: roja–azul y azul–roja. Multiplica en cada una y suma.",
      `${r}/${n} · ${a}/${n - 1} + ${a}/${n} · ${r}/${n - 1} = ${simplified(2 * r * a, all)}.`, [[(r * a) / all, "Falta la otra rama: azul primero y roja después."]]];
  return [`Bolsa: ${r} rojas y ${a} azules; saco 2 sin devolver: al menos una roja`, 1 - (a * (a - 1)) / all, "¿Cuál es la probabilidad? Responde como fracción.", "«Al menos una roja» es todo menos «ninguna roja»: calcula azul–azul y réstalo de 1.",
    `1 − ${a}/${n} · ${a - 1}/${n - 1} = 1 − ${a * (a - 1)}/${all} = ${simplified(all - a * (a - 1), all)}.`, [[(a * (a - 1)) / all, "Esa es la de ninguna roja. Réstala de 1."]]];
}

// Lote 17: profundización de 2° Medio según los indicadores del Programa de Estudio.
// «2x² − 6x + 4», sin términos en cero.
const quad = (a, b, c) =>
  [a === 1 ? "x²" : a === -1 ? "−x²" : `${num(a)}x²`, b ? `${b < 0 ? "−" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}x` : "", c ? plus(c) : ""]
    .filter(Boolean)
    .join(" ");
const COUNT_SOLUTIONS = "\n1. Dos soluciones\n2. Una solución\n3. Ninguna solución real";

function ecuacionFormula(rng, level) {
  const a = level === 3 ? 2 : pick(rng, [1, 1, 2]);
  const [r1, r2] = shuffle(rng, [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]).slice(0, 2);
  const [b, c] = [-a * (r1 + r2), a * r1 * r2];
  const delta = b * b - 4 * a * c;
  if (level === 0)
    return [`Δ de ${quad(a, b, c)} = 0`, delta, "Calcula el discriminante Δ = b² − 4ac.", `Aquí a = ${a}, b = ${num(b)} y c = ${num(c)}.`,
      `Δ = ${paren(b)}² − 4 · ${a} · ${paren(c)} = ${b * b} ${plus(-4 * a * c)} = ${delta}.`, [[b * b + 4 * a * c, "Revisa el signo: es b² MENOS 4ac."], [b - 4 * a * c, "b va al cuadrado."]]];
  if (level === 1) {
    const kind = int(rng, 1, 3);
    const r = int(rng, 1, 6);
    const [pa, pb, pc] = kind === 1 ? [a, b, c] : kind === 2 ? [1, -2 * r, r * r] : [1, pick(rng, [0, 2, -2]), r * r + 2];
    const d = pb * pb - 4 * pa * pc;
    return [`${quad(pa, pb, pc)} = 0${COUNT_SOLUTIONS}`, kind, "¿Cuántas soluciones reales tiene la ecuación?", "Calcula Δ = b² − 4ac: si es positivo hay dos, si es cero hay una y si es negativo, ninguna.",
      `Δ = ${d}: ${d > 0 ? "positivo, dos soluciones" : d === 0 ? "cero, una sola solución" : "negativo, ninguna solución real"}.`, []];
  }
  const big = level === 2;
  return [`${quad(a, b, c)} = 0: solución ${big ? "mayor" : "menor"}`, big ? Math.max(r1, r2) : Math.min(r1, r2), "Resuelve con la fórmula general.", `x = (−b ± √Δ) ÷ 2a, con Δ = ${delta}.`,
    `√${delta} = ${Math.sqrt(delta)}; x = (${num(-b)} ± ${Math.sqrt(delta)}) ÷ ${2 * a}: ${num(Math.max(r1, r2))} y ${num(Math.min(r1, r2))}.`,
    [[big ? Math.min(r1, r2) : Math.max(r1, r2), `Esa es la ${big ? "menor" : "mayor"}.`], [-(big ? Math.max(r1, r2) : Math.min(r1, r2)), "Revisa el signo de −b."]]];
}

function ecuacionCompletar(rng, level) {
  if (level === 0) {
    const [p, q] = [nonZero(rng, -6, 6), int(rng, 1, 9)];
    return [`(x ${plus(-p)})² = ${q * q}: solución mayor`, p + q, "Resuelve sacando raíz en los dos lados.", "Si algo al cuadrado da un número, ese algo es la raíz positiva o la negativa.",
      `x ${plus(-p)} = ±${q}: x = ${num(p + q)} o x = ${num(p - q)}.`, [[p - q, "Esa es la menor."], [q, `Falta despejar x: suma ${num(p)}.`]]];
  }
  if (level === 1) {
    const [a, m, x1] = [int(rng, 2, 3), nonZero(rng, -3, 3), int(rng, 1, 6)];
    const b = a * m;
    const k = a * (x1 + m);
    const x2 = -x1 - 2 * m;
    if (k <= 0 || x1 === x2) return ecuacionCompletar(rng, level);
    return [`(${a}x ${plus(b)})² = ${k * k}: solución mayor`, Math.max(x1, x2), "Resuelve sacando raíz en los dos lados.", `${a}x ${plus(b)} = ${k} o ${a}x ${plus(b)} = −${k}.`,
      `x = (${k} ${plus(-b)}) ÷ ${a} = ${num(x1)} o x = (−${k} ${plus(-b)}) ÷ ${a} = ${num(x2)}.`, [[Math.min(x1, x2), "Esa es la menor."]]];
  }
  if (level === 2) {
    const [p, s] = [int(rng, 1, 6), int(rng, 1, 9)];
    if (s === p) return ecuacionCompletar(rng, level);
    const c = s * s - p * p;
    return [`x² + ${2 * p}x = ${num(c)}: solución mayor`, s - p, "Resuelve completando el cuadrado.", `Suma ${p * p} en los dos lados para formar (x + ${p})².`,
      `(x + ${p})² = ${num(c)} + ${p * p} = ${s * s} → x + ${p} = ±${s} → x = ${num(s - p)} o x = ${num(-s - p)}.`, [[-s - p, "Esa es la menor."]]];
  }
  const [p, c] = [int(rng, 1, 8), nonZero(rng, -10, 20)];
  return [`x² − ${2 * p}x ${plus(c)} = 0 → (x − ${p})² = ?`, p * p - c, "Completa el cuadrado: ¿qué número queda a la derecha?", `(x − ${p})² = x² − ${2 * p}x + ${p * p}: pasa lo que sobra al otro lado.`,
    `x² − ${2 * p}x + ${p * p} = ${p * p} ${plus(-c)} → (x − ${p})² = ${num(p * p - c)}.`, [[p * p + c, `Al pasar ${num(c)} al otro lado cambia de signo.`]]];
}

function problemasCuadraticas(rng, level) {
  if (level === 0) {
    const [w, d] = [int(rng, 2, 12), int(rng, 1, 6)];
    return [`Rectángulo: largo = ancho + ${d}, área ${w * (w + d)} cm²: ancho`, w, `El largo de un rectángulo mide ${d} cm más que su ancho y su área es ${w * (w + d)} cm². ¿Cuánto mide el ancho?`, `Con ancho x: x(x + ${d}) = ${w * (w + d)}, es decir x² + ${d}x − ${w * (w + d)} = 0.`,
      `x² + ${d}x − ${w * (w + d)} = (x − ${w})(x + ${w + d}) = 0: el ancho es ${w} cm (la otra solución es negativa).`, [[w + d, "Ese es el largo."]]];
  }
  if (level === 1) {
    const n = int(rng, 3, 20);
    return [`Dos números consecutivos multiplicados dan ${n * (n + 1)}: el menor (positivo)`, n, `Dos números enteros positivos consecutivos multiplicados dan ${n * (n + 1)}. ¿Cuál es el menor?`, "Con el menor x, el siguiente es x + 1: x(x + 1) = el producto.",
      `x² + x − ${n * (n + 1)} = 0 → (x − ${n})(x + ${n + 1}) = 0 → x = ${n}. Comprobación: ${n} · ${n + 1} = ${n * (n + 1)}.`, [[n + 1, "Ese es el mayor."]]];
  }
  if (level === 2) {
    const [s, k] = [int(rng, 2, 10), int(rng, 1, 5)];
    return [`Cuadrado: si al lado le sumas ${k}, el área es ${(s + k) ** 2}: lado original`, s, `Si al lado de un cuadrado le sumas ${k} cm, su área queda en ${(s + k) ** 2} cm². ¿Cuánto mide el lado original?`, `(x + ${k})² = ${(s + k) ** 2}: saca raíz.`,
      `x + ${k} = ${s + k} → x = ${s} cm.`, [[s + k, `Ese es el lado nuevo: resta ${k}.`]]];
  }
  const v = 5 * int(rng, 2, 8);
  return [`Pelota: h(t) = −5t² + ${v}t; ¿cuándo vuelve al suelo?`, v / 5, `Una pelota se lanza hacia arriba y su altura es h(t) = −5t² + ${v}t metros. ¿A los cuántos segundos vuelve al suelo?`, "Vuelve al suelo cuando h(t) = 0. Saca t como factor común.",
    `−5t² + ${v}t = t(−5t + ${v}) = 0 → t = 0 (al lanzarla) o t = ${v} ÷ 5 = ${v / 5} s.`, [[v / 10, "Ese es el momento de la altura máxima: la mitad del vuelo."], [0, "En t = 0 recién se lanza."]]];
}

function parabolaCanonica(rng, level) {
  if (level === 0) {
    const [a, d, e] = [pick(rng, [1, 2, 3, -1, -2]), nonZero(rng, -6, 6), int(rng, -9, 9)];
    return [`y = ${a === 1 ? "" : a === -1 ? "−" : num(a)}(x ${plus(-d)})²${e ? ` ${plus(e)}` : ""}: x del vértice`, d, "La parábola está en forma canónica. ¿Cuál es la coordenada x del vértice?", "En y = a(x − d)² + e, el vértice es (d, e).",
      `x ${plus(-d)} = 0 cuando x = ${num(d)}: el vértice es ${pt(d, e)}.`, [[-d, "Cuidado con el signo: (x − d) se anula en x = d."]]];
  }
  if (level === 1) {
    const [p, c] = [nonZero(rng, -6, 6), int(rng, -10, 20)];
    return [`y = ${quad(1, -2 * p, c)}: y del vértice`, c - p * p, "¿Cuál es la coordenada y del vértice?", "Completa el cuadrado para llevarla a la forma y = (x − d)² + e.",
      `y = (x ${plus(-p)})²${c - p * p ? ` ${plus(c - p * p)}` : ""}: el vértice es ${pt(p, c - p * p)}.`, [[c, "Ese es el corte con el eje y."], [p, "Esa es la x del vértice."]]];
  }
  if (level === 2) {
    const a = pick(rng, [2, 1, 3, -1, -2, -3]);
    return [`y = ${quad(a, int(rng, -6, 6), int(rng, -9, 9))}: ¿hacia dónde abre?\n1. Hacia arriba: tiene un mínimo\n2. Hacia abajo: tiene un máximo`, a > 0 ? 1 : 2,
      "¿Hacia dónde abre la parábola?", "Mira el signo de a, el número que acompaña a x².", `a = ${num(a)} es ${a > 0 ? "positivo: abre hacia arriba y el vértice es un mínimo" : "negativo: abre hacia abajo y el vértice es un máximo"}.`, []];
  }
  const v = 10 * int(rng, 2, 6);
  return [`h(t) = −5t² + ${v}t: altura máxima`, (v * v) / 20, `Una pelota sigue la altura h(t) = −5t² + ${v}t metros. ¿Cuál es su altura máxima?`, "La altura máxima está en el vértice: t = −b ÷ (2a).",
    `t = ${v} ÷ 10 = ${v / 10} s; h(${v / 10}) = −5 · ${(v / 10) ** 2} + ${v} · ${v / 10} = ${(v * v) / 20} m.`, [[v / 10, "Ese es el tiempo, no la altura."]]];
}

function inversaFormula(rng, level) {
  const [a, b] = [int(rng, 2, 6), nonZero(rng, -9, 9)];
  if (level === 0)
    return [`f(x) = ${a}x ${plus(b)}: pendiente de f⁻¹`, 1 / a, "¿Cuál es la pendiente de la función inversa? Responde como fracción.", "Despeja x en y = ax + b y fíjate qué número multiplica a y.",
      `f⁻¹(x) = (x ${plus(-b)}) ÷ ${a}: su pendiente es 1/${a}.`, [[a, "Esa es la pendiente de f. La inversa la da vuelta."], [-a, "La inversa no cambia el signo: da vuelta la fracción."]]];
  if (level === 1)
    return [`f(x) = ${a}x ${plus(b)} → f⁻¹(x) = (x ${plus(-b)}) ÷ ?`, a, "Completa la fórmula de la inversa.", "Escribe y = ax + b y despeja x: primero lo que suma, después lo que multiplica.",
      `y ${plus(-b)} = ${a}x → x = (y ${plus(-b)}) ÷ ${a}.`, [[b, "Lo que se suma ya pasó restando. Falta el número que multiplica."]]];
  if (level === 2) {
    const [c, r] = [nonZero(rng, -5, 9), int(rng, 1, 9)];
    return [`f(x) = x² ${plus(c)}, x ≥ 0: f⁻¹(${num(r * r + c)})`, r, `La función f(x) = x² ${plus(c)} con x ≥ 0 tiene inversa. ¿Cuánto vale f⁻¹(${num(r * r + c)})?`, "Busca el x ≥ 0 tal que f(x) da ese valor: resta y saca raíz.",
      `x² ${plus(c)} = ${num(r * r + c)} → x² = ${r * r} → x = ${r}.`, [[r * r, "Falta sacar la raíz."]]];
  }
  const [p, q] = [int(rng, -6, 8), int(rng, -6, 8)];
  if (p === q) return inversaFormula(rng, level);
  return [`${pt(p, q)} está en f: ¿x del punto en f⁻¹?`, q, `El punto ${pt(p, q)} pertenece al gráfico de f. Al reflejar en la recta y = x, ¿cuál es la coordenada x del punto correspondiente en f⁻¹?`, "La inversa intercambia las coordenadas: (a, b) pasa a (b, a).",
    `${pt(p, q)} se refleja en ${pt(q, p)}: x = ${num(q)}.`, [[p, "Esa es la x original. Se intercambian."]]];
}

function vectoresTrig(rng, level) {
  const m = 2 * int(rng, 2, 15);
  if (level === 0)
    return [`Vector de módulo ${m} a 60° del eje x (cos 60° = 0,5): componente x`, m / 2, "¿Cuánto mide la componente horizontal del vector?", "La componente x es módulo · cos(ángulo).",
      `${m} · cos 60° = ${m} · 0,5 = ${m / 2}.`, [[m, "Ese es el módulo completo. Multiplica por el coseno."]]];
  if (level === 1)
    return [`Vector de módulo ${m} a 30° del eje x (sen 30° = 0,5): componente y`, m / 2, "¿Cuánto mide la componente vertical del vector?", "La componente y es módulo · sen(ángulo).",
      `${m} · sen 30° = ${m} · 0,5 = ${m / 2}.`, [[m, "Ese es el módulo completo. Multiplica por el seno."]]];
  if (level === 2) {
    const [p, q, r] = pick(rng, TRIPLES);
    return [`Componentes ${p} y ${q}: módulo del vector`, r, `Al componer un desplazamiento de ${p} hacia el este y ${q} hacia el norte, ¿cuánto mide el desplazamiento total?`, "Las componentes son los catetos: usa Pitágoras.",
      `√(${p}² + ${q}²) = √${r * r} = ${r}.`, [[p + q, "Los vectores no se suman como números: usa Pitágoras."]]];
  }
  const [ang, cos, txt] = pick(rng, [[60, 0.5, "0,5"], [0, 1, "1"], [90, 0, "0"]]);
  return [`Proyección de un vector de módulo ${m} sobre una recta a ${ang}° (cos ${ang}° = ${txt})`, m * cos, `Un vector de módulo ${m} forma un ángulo de ${ang}° con una recta. ¿Cuánto mide su proyección perpendicular sobre la recta?`, "La proyección mide módulo · cos(ángulo entre el vector y la recta).",
    `${m} · ${txt} = ${m * cos}.`, [[ang === 90 ? m : 0, ang === 90 ? "A 90° la sombra sobre la recta es un punto: 0." : "Multiplica por el coseno."]].filter(([v]) => v !== m * cos)];
}

const NOTABLE_RATIOS = [["sen α = 0,5", 30], ["cos α = 0,5", 60], ["tan α = 1", 45], ["sen α = √3/2", 60], ["cos α = √3/2", 30], ["sen α = √2/2", 45]];
function angulosRazones(rng, level) {
  if (level === 0) {
    const [ratio, angle] = pick(rng, NOTABLE_RATIOS);
    return [`${ratio}, α agudo: ¿α?`, angle, "¿Cuántos grados mide el ángulo agudo α?", "Recuerda los ángulos notables: 30°, 45° y 60°.", `${ratio} corresponde a α = ${angle}°.`,
      [[90 - angle, "Ese es el complemento: revisa si es seno o coseno."]].filter(([v]) => v !== angle)];
  }
  const k = int(rng, 2, 12);
  if (level === 1) {
    const [text, angle, why] = pick(rng, [
      [`cateto opuesto ${k} e hipotenusa ${2 * k}`, 30, "sen α = 1/2"],
      [`cateto adyacente ${k} e hipotenusa ${2 * k}`, 60, "cos α = 1/2"],
      [`los dos catetos de ${k}`, 45, "tan α = 1"],
    ]);
    return [`Triángulo rectángulo con ${text}: ¿α?`, angle, "¿Cuánto mide el ángulo agudo α?", "Arma la razón con los lados que te dan y compárala con los ángulos notables.", `${why}, así que α = ${angle}°.`,
      [[90 - angle, "Ese es el otro ángulo agudo."]].filter(([v]) => v !== angle)];
  }
  if (level === 2) {
    const a = 5 * int(rng, 4, 14);
    return [`Triángulo rectángulo con un ángulo de ${a}°: el otro agudo`, 90 - a, "¿Cuánto mide el otro ángulo agudo?", "En un triángulo rectángulo, los dos ángulos agudos suman 90°.",
      `90 − ${a} = ${90 - a}°.`, [[180 - a, "El ángulo recto ya usa 90°: los agudos suman 90°."]]];
  }
  return [`Ángulo de 60°, cateto adyacente ${k} (cos 60° = 0,5): hipotenusa`, 2 * k, "¿Cuánto mide la hipotenusa?", "cos = adyacente ÷ hipotenusa: despeja la hipotenusa.",
    `hipotenusa = ${k} ÷ 0,5 = ${2 * k}.`, [[k / 2, "Se divide por 0,5, no se multiplica."]]];
}

function cambioRecursivo(rng, level) {
  if (level === 3) {
    const [f0, p] = [100 * int(rng, 2, 30), pick(rng, [5, 10, 20, 25, 50])];
    const up = rng() < 0.5;
    const f1 = (f0 * (100 + (up ? p : -p))) / 100;
    return [`f(t + 1) − f(t) = a · f(t); de ${pesos(f0)} pasa a ${pesos(f1)}: ¿a en %?`, up ? p : -p, "¿Qué porcentaje de cambio constante representa a? (negativo si baja)", "a = (f(1) − f(0)) ÷ f(0).",
      `(${pesos(f1)} − ${pesos(f0)}) ÷ ${pesos(f0)} = ${num((up ? p : -p) / 100).replace(".", ",")} = ${num(up ? p : -p)} %.`, [[up ? -p : p, "Revisa el signo: ¿subió o bajó?"]]];
  }
  const [f0, p] = [1000 * int(rng, 1, 9), pick(rng, [10, 20, 50])];
  const up = level !== 2;
  const step = (v) => (v * (100 + (up ? p : -p))) / 100;
  const f1 = step(f0),
    f2 = step(f1);
  const rule = `f(t + 1) = f(t) ${up ? "+" : "−"} ${p} % · f(t)`;
  if (level === 0)
    return [`${rule}; f(0) = ${pesos(f0)}: f(1)`, f1, "Usa la regla para calcular el siguiente valor.", `Calcula el ${p} % de ${pesos(f0)} y ${up ? "súmalo" : "réstalo"}.`,
      `f(1) = ${pesos(f0)} + ${pesos((f0 * p) / 100)} = ${pesos(f1)}.`, [[(f0 * p) / 100, "Ese es solo el cambio: súmalo a f(0)."]]];
  return [`${rule}; f(0) = ${pesos(f0)}: f(2)`, f2, "Aplica la regla dos veces.", "Cada paso usa el valor anterior, no el inicial.",
    `f(1) = ${pesos(f1)}; f(2) = ${pesos(f1)} ${up ? "+" : "−"} ${pesos(Math.abs(f2 - f1))} = ${pesos(f2)}.`, [[up ? f0 + 2 * ((f0 * p) / 100) : f0 - 2 * ((f0 * p) / 100), "El porcentaje se calcula sobre el valor nuevo, no siempre sobre el inicial."]]];
}

function logaritmosPropiedades(rng, level) {
  const base = pick(rng, [2, 3]);
  if (level === 0) {
    const [m, n] = base === 2 ? [int(rng, 1, 4), int(rng, 1, 4)] : [int(rng, 1, 3), int(rng, 1, 2)];
    return [`log${SUB(base)} ${base ** m} + log${SUB(base)} ${base ** n}`, m + n, "Calcula usando las propiedades de los logaritmos.", "La suma de logaritmos de igual base es el logaritmo del producto.",
      `log${SUB(base)} (${base ** m} · ${base ** n}) = log${SUB(base)} ${base ** (m + n)} = ${m + n}.`, [[m * n, "Se suman los exponentes, no se multiplican."]]];
  }
  if (level === 1) {
    const n = base === 2 ? int(rng, 1, 3) : 1;
    const m = n + int(rng, 1, base === 2 ? 4 : 3);
    return [`log${SUB(base)} ${base ** m} − log${SUB(base)} ${base ** n}`, m - n, "Calcula usando las propiedades de los logaritmos.", "La resta de logaritmos de igual base es el logaritmo del cociente.",
      `log${SUB(base)} (${base ** m} ÷ ${base ** n}) = log${SUB(base)} ${base ** (m - n)} = ${m - n}.`, [[m / n, "La resta de logaritmos viene del cociente: se restan los exponentes."]].filter(([v]) => Number.isFinite(v) && v !== m - n)];
  }
  if (level === 2) {
    const [m, k] = [int(rng, 2, 3), int(rng, 2, 4)];
    return [`log${SUB(base)} (${base ** m})${sup(k)}`, m * k, "Calcula usando las propiedades de los logaritmos.", "El exponente de adentro sale multiplicando: log(aᵏ) = k · log a.",
      `${k} · log${SUB(base)} ${base ** m} = ${k} · ${m} = ${m * k}.`, [[m + k, "El exponente sale multiplicando, no sumando."]]];
  }
  const [a, k] = [pick(rng, [2, 3, 5, 6, 7]), int(rng, 2, 9)];
  return [`√${a * k * k} ÷ √${a}`, k, "Calcula. El resultado es entero.", "√a ÷ √b = √(a ÷ b).", `√(${a * k * k} ÷ ${a}) = √${k * k} = ${k}.`, [[k * k, "Falta sacar la raíz."]]];
}

function reglaDeTresCompuesta(rng, level) {
  if (level === 0 || level === 1) {
    const rate = int(rng, 2, 5);
    const a1 = int(rng, 2, 5);
    const a2 = pick(rng, [2, 3, 4, 5, 6].filter((v) => v !== a1));
    const b1 = int(rng, 2, 5);
    const b2 = pick(rng, [2, 3, 4, 5, 6].filter((v) => v !== b1));
    const c1 = rate * a1 * b1;
    const ans = rate * a2 * b2;
    const expr = level === 0
      ? `${a1} obreros en ${b1} días cavan ${c1} m; ¿cuántos m cavan ${a2} obreros en ${b2} días?`
      : `${a1} máquinas en ${b1} h hacen ${c1} cajas; ¿cuántas cajas hacen ${a2} máquinas en ${b2} h?`;
    const unit = level === 0 ? "m" : "cajas";
    return [
      expr,
      ans,
      "Ambas magnitudes son directas respecto al resultado.",
      `Multiplica ${c1} por (${a2}/${a1}) y por (${b2}/${b1}).`,
      `${c1} · (${a2}/${a1}) · (${b2}/${b1}) = ${ans} ${unit}.`,
      [
        [rate * a2 * b1, "Ajustaste la primera magnitud, pero faltó multiplicar por el cambio de la segunda."],
        [rate * a1 * b2, "Ajustaste la segunda magnitud, pero faltó multiplicar por el cambio de la primera."],
      ],
    ];
  }
  if (level === 2) {
    const rate = int(rng, 1, 3);
    const p1 = int(rng, 2, 5);
    const p2 = pick(rng, [2, 3, 4, 5, 6].filter((v) => v !== p1));
    const d1 = int(rng, 2, 5);
    const d2 = pick(rng, [2, 3, 4, 5, 6, 7, 8].filter((v) => v !== d1));
    const m1 = rate * p1 * d1;
    const m2 = rate * p2 * d2;
    return [
      `${p1} pintores pintan ${m1} muros en ${d1} días; ¿cuántos días tardan ${p2} pintores en pintar ${m2} muros?`,
      d2,
      "Pintores vs días es inversa; muros vs días es directa.",
      `Multiplica ${d1} · (${p1}/${p2}) · (${m2}/${m1}).`,
      `${d1} · (${p1}/${p2}) · (${m2}/${m1}) = ${d2} días.`,
      [
        [Math.round(d1 * (p2 / p1) * (m2 / m1)), "Más pintores tardan menos días: esa razón es inversa y se da vuelta."],
        [Math.round(d1 * (m2 / m1)), "Ajustaste los muros, pero faltó el factor inverso de los pintores."],
      ],
    ];
  }
  const a = int(rng, 2, 5);
  const b = pick(rng, [2, 3, 4, 5, 6].filter((v) => v !== a));
  const c = int(rng, 2, 4);
  const d = pick(rng, [2, 3, 4, 5].filter((v) => v !== c));
  const h1 = c * 2;
  const h2 = d * 2;
  const d1 = b * d;
  const d2 = a * c;
  return [
    `${a} bombas trabajando ${h1} h diarias vacían un estanque en ${d1} días; ¿cuántos días tardan ${b} bombas trabajando ${h2} h diarias?`,
    d2,
    "Ambas magnitudes (bombas y horas diarias) son inversas respecto a los días.",
    `Multiplica ${d1} · (${a}/${b}) · (${h1}/${h2}).`,
    `${d1} · (${a}/${b}) · (${h1}/${h2}) = ${d2} días (total fijo: ${a * h1 * d1} horas-bomba).`,
    [
      [a * d, "Ajustaste las bombas, pero faltó aplicar el factor inverso de las horas diarias."],
      [b * c, "Ajustaste las horas diarias, pero faltó aplicar el factor inverso de las bombas."],
    ],
  ];
}

function fraccionesComplejas(rng, level) {
  if (level === 0) {
    const c = pick(rng, [1, 2, 3]);
    const p = int(rng, 2, 5);
    const a = c * p;
    const b = pick(rng, [2, 3, 5, 7].filter((v) => a % v !== 0));
    const q = int(rng, 2, 4);
    const d = b * q;
    const ans = p * q;
    return [
      `(${a}/${b}) / (${c}/${d})`,
      ans,
      "Aplica el sándwich de fracciones: extremos arriba, medios abajo.",
      `Multiplica extremos (${a} · ${d}) arriba y medios (${b} · ${c}) abajo.`,
      `(${a} · ${d}) / (${b} · ${c}) = ${a * d}/${b * c} = ${ans}.`,
      [
        [p, "Faltó multiplicar también por el extremo inferior."],
        [q, "Faltó multiplicar también por el extremo superior."],
      ],
    ];
  }
  if (level === 1) {
    const a = pick(rng, [2, 3, 4, 5]);
    const b = pick(rng, [2, 3, 4, 5, 6, 7].filter((v) => v % a !== 0 && a % v !== 0));
    const k = int(rng, 2, 6);
    const n = a * k;
    const ans = k * b;
    return [
      `${n} / (${a}/${b})`,
      ans,
      "Escribe el entero sobre 1 y aplica extremos sobre medios.",
      `${n} / (${a}/${b}) = (${n}/1) / (${a}/${b}) = (${n} · ${b}) / ${a}.`,
      `(${n} · ${b}) / ${a} = ${n * b}/${a} = ${ans}.`,
      [
        [k, `Dividiste ${n} ÷ ${a} = ${k}, pero faltó multiplicar por el extremo inferior (${b}).`],
        [n * a, `El ${a} va abajo dividiendo; el que multiplica arriba es ${b}.`],
      ],
    ];
  }
  if (level === 2) {
    const c = pick(rng, [1, 2, 3]);
    const k = int(rng, 2, 4);
    const s = c * k;
    const d = pick(rng, [3, 4, 5, 7].filter((v) => s % v !== 0));
    const p = int(rng, 1, s - 1);
    const q = s - p;
    const m = int(rng, 2, 4);
    const e = d * m;
    const ans = k * m;
    return [
      `(${p}/${d} + ${q}/${d}) / (${c}/${e})`,
      ans,
      "Suma primero el numerador; luego aplica extremos sobre medios.",
      `Arriba: ${p}/${d} + ${q}/${d} = ${s}/${d}. Ahora divide (${s}/${d}) / (${c}/${e}).`,
      `(${s} · ${e}) / (${d} · ${c}) = ${s * e}/${d * c} = ${ans}.`,
      [
        [k, "Simplificaste los numeradores, pero faltó multiplicar por el factor del denominador inferior."],
        [ans * c, `Faltó dividir por el medio (${c}).`],
      ],
    ];
  }
  const b = pick(rng, [2, 3, 4]);
  const w = int(rng, 1, 3);
  const numTop = w * b + 1;
  const m = int(rng, 2, 4);
  const d = b * m;
  const rem = rng() < 0.5 && numTop < d ? numTop : 1;
  const r = d - rem;
  const ans = (numTop * m) / rem;
  return [
    `(${w} + 1/${b}) / (1 − ${r}/${d})`,
    ans,
    "Resuelve primero arriba y abajo hasta dejar una fracción en cada piso.",
    `Arriba: ${w} + 1/${b} = ${numTop}/${b}. Abajo: 1 − ${r}/${d} = ${rem}/${d}. Luego haz el sándwich.`,
    `(${numTop}/${b}) / (${rem}/${d}) = (${numTop} · ${d}) / (${b} · ${rem}) = ${ans}.`,
    [
      [m, "Revisa los extremos: multiplica el numerador de arriba por el denominador de abajo."],
      [numTop, "Faltó aplicar el denominador de la fracción de abajo."],
    ],
  ];
}

function elegirRazonTrig(rng, level) {
  if (level === 0) {
    const ratio = int(rng, 1, 3);
    const angle = pick(rng, [25, 30, 35, 40, 45, 50, 55, 60]);
    const len = int(rng, 4, 24);
    const swap = rng() < 0.5;
    const pairs = {
      1: {
        a: "el cateto opuesto",
        b: "la hipotenusa",
        tag: "Opuesto (O) e Hipotenusa (H)",
        rule: "SOH: seno = opuesto ÷ hipotenusa",
        name: "seno",
        mistakes: [
          [2, "Coseno une adyacente e hipotenusa (CAH). Aquí participan opuesto e hipotenusa: seno (1)."],
          [3, "Tangente une opuesto y adyacente (TOA). Aquí participa la hipotenusa con el opuesto: seno (1)."],
        ],
      },
      2: {
        a: "el cateto adyacente",
        b: "la hipotenusa",
        tag: "Adyacente (A) e Hipotenusa (H)",
        rule: "CAH: coseno = adyacente ÷ hipotenusa",
        name: "coseno",
        mistakes: [
          [1, "Seno une opuesto e hipotenusa (SOH). Aquí participan adyacente e hipotenusa: coseno (2)."],
          [3, "Tangente une opuesto y adyacente (TOA), sin hipotenusa. Aquí participan A y H: coseno (2)."],
        ],
      },
      3: {
        a: "el cateto opuesto",
        b: "el cateto adyacente",
        tag: "Opuesto (O) y Adyacente (A)",
        rule: "TOA: tangente = opuesto ÷ adyacente",
        name: "tangente",
        mistakes: [
          [1, "Seno necesita la hipotenusa (SOH). Aquí solo participan opuesto y adyacente: tangente (3)."],
          [2, "Coseno necesita la hipotenusa (CAH). Aquí no está la hipotenusa: tangente (3)."],
        ],
      },
    };
    const p = pairs[ratio];
    const [known, wanted] = swap ? [p.b, p.a] : [p.a, p.b];
    return [
      `Ángulo de ${angle}°; conoces ${known} (${len} cm) y buscas ${wanted}\n1. Seno\n2. Coseno\n3. Tangente`,
      ratio,
      "¿Qué razón trigonométrica une el dato conocido con el lado que buscas?",
      `🎯 Tacha el tercer lado. Quedan ${p.tag}: revisa SOH-CAH-TOA.`,
      `${p.rule}. Como participan ${p.tag}, corresponde ${p.name} (${ratio}).`,
      p.mistakes,
    ];
  }
  if (level === 1) {
    const angle = pick(rng, [25, 30, 35, 40, 50, 55, 60]);
    const len = int(rng, 5, 22);
    const scenes = [
      {
        ratio: 1,
        stem: `Rampa de ${len} m inclinada ${angle}° sobre el suelo; buscas su altura vertical`,
        hint: "La rampa es la hipotenusa (H) y la altura está frente al ángulo (O).",
        exp: "Participan altura (O) y rampa (H): con O y H se usa seno (1).",
        mistakes: [
          [2, "Coseno usaría el piso horizontal (adyacente). La altura es el opuesto (O) junto a la rampa (H): seno (1)."],
          [3, "Tangente no usa la hipotenusa; aquí conoces el largo de la rampa (H): seno (1)."],
        ],
      },
      {
        ratio: 2,
        stem: `Escalera de ${len} m apoyada a ${angle}° del suelo; buscas la distancia del pie al muro`,
        hint: "La escalera es la hipotenusa (H) y el suelo junto al ángulo es el adyacente (A).",
        exp: "Participan distancia al muro (A) y escalera (H): con A y H se usa coseno (2).",
        mistakes: [
          [1, "Seno calcularía la altura en el muro (opuesto). La distancia en el suelo es adyacente (A): coseno (2)."],
          [3, "Tangente no usa la hipotenusa; aquí conoces el largo de la escalera (H): coseno (2)."],
        ],
      },
      {
        ratio: 3,
        stem: `Árbol con sombra de ${len} m y sol a ${angle}° sobre el suelo; buscas la altura del árbol`,
        hint: "La sombra es el adyacente (A) y la altura del árbol es el opuesto (O). No conoces la hipotenusa.",
        exp: "Participan altura (O) y sombra (A), sin hipotenusa: se usa tangente (3).",
        mistakes: [
          [1, "Seno necesita la hipotenusa, pero aquí solo tienes sombra (A) y buscas altura (O): tangente (3)."],
          [2, "Coseno necesita la hipotenusa; con sombra (A) y altura (O) va tangente (3)."],
        ],
      },
    ];
    const sc = pick(rng, scenes);
    return [
      `${sc.stem}\n1. Seno\n2. Coseno\n3. Tangente`,
      sc.ratio,
      "Identifica las dos etiquetas (O, A o H) y elige la razón correcta.",
      `🎯 ${sc.hint}`,
      sc.exp,
      sc.mistakes,
    ];
  }
  if (level === 2) {
    const mode = int(rng, 0, 2);
    const k = int(rng, 2, 12);
    if (mode === 0) {
      const H = 5 * k;
      const ans = 3 * k;
      return [
        `Ángulo α (sen α = 0,6 · cos α = 0,8 · tan α = 0,75). Hipotenusa = ${H}, ¿opuesto?`,
        ans,
        "Elige la razón correcta según los lados que participan y calcula el cateto opuesto.",
        "🎯 Participan Opuesto e Hipotenusa → seno (sen α = opuesto ÷ hipotenusa).",
        `Con O y H se usa seno: opuesto = ${H} · 0,6 = ${ans}.`,
        [
          [4 * k, `Usaste coseno (${H} · 0,8 = ${4 * k}). Para opuesto con hipotenusa (O y H) va seno: ${H} · 0,6 = ${ans}.`],
          [cents(H * 0.75), `Usaste tangente (${H} · 0,75). Tangente no usa hipotenusa; con O y H va seno: ${ans}.`],
        ],
      ];
    }
    if (mode === 1) {
      const H = 5 * k;
      const ans = 4 * k;
      return [
        `Ángulo α (sen α = 0,6 · cos α = 0,8 · tan α = 0,75). Hipotenusa = ${H}, ¿adyacente?`,
        ans,
        "Elige la razón correcta según los lados que participan y calcula el cateto adyacente.",
        "🎯 Participan Adyacente e Hipotenusa → coseno (cos α = adyacente ÷ hipotenusa).",
        `Con A y H se usa coseno: adyacente = ${H} · 0,8 = ${ans}.`,
        [
          [3 * k, `Usaste seno (${H} · 0,6 = ${3 * k}). Para adyacente con hipotenusa (A y H) va coseno: ${H} · 0,8 = ${ans}.`],
          [cents(H * 0.75), `Usaste tangente (${H} · 0,75). Con adyacente e hipotenusa (A y H) va coseno: ${ans}.`],
        ],
      ];
    }
    const A = 4 * k;
    const ans = 3 * k;
    return [
      `Ángulo α (sen α = 0,6 · cos α = 0,8 · tan α = 0,75). Adyacente = ${A}, ¿opuesto?`,
      ans,
      "Elige la razón correcta según los lados que participan y calcula el cateto opuesto.",
      "🎯 Participan Opuesto y Adyacente (sin hipotenusa) → tangente (tan α = opuesto ÷ adyacente).",
      `Con O y A se usa tangente: opuesto = ${A} · 0,75 = ${ans}.`,
      [
        [cents(A * 0.6), `Usaste seno (${A} · 0,6). Sin hipotenusa (O y A) va tangente: ${A} · 0,75 = ${ans}.`],
        [cents(A * 0.8), `Usaste coseno (${A} · 0,8). Coseno requiere hipotenusa; con O y A va tangente: ${A} · 0,75 = ${ans}.`],
      ],
    ];
  }
  const mode = int(rng, 0, 2);
  const k = int(rng, 2, 12);
  if (mode === 0) {
    const O = 3 * k;
    const ans = 5 * k;
    return [
      `Ángulo α (sen α = 0,6 · cos α = 0,8 · tan α = 0,75). Opuesto = ${O}, ¿hipotenusa?`,
      ans,
      "Elige la razón correcta y despeja la hipotenusa.",
      "🎯 Participan Opuesto e Hipotenusa → seno (0,6 = opuesto ÷ hipotenusa). Despeja dividiendo.",
      `Con O y H se usa seno: hipotenusa = ${O} ÷ 0,6 = ${ans}.`,
      [
        [cents(O * 0.6), `Multiplicaste ${O} · 0,6. La hipotenusa va abajo en seno = O ÷ H, así que se divide: ${O} ÷ 0,6 = ${ans}.`],
        [4 * k, `Usaste tangente (${O} ÷ 0,75 = ${4 * k}). Aquí buscas la hipotenusa con el opuesto (O y H): seno, ${O} ÷ 0,6 = ${ans}.`],
      ],
    ];
  }
  if (mode === 1) {
    const A = 4 * k;
    const ans = 5 * k;
    return [
      `Ángulo α (sen α = 0,6 · cos α = 0,8 · tan α = 0,75). Adyacente = ${A}, ¿hipotenusa?`,
      ans,
      "Elige la razón correcta y despeja la hipotenusa.",
      "🎯 Participan Adyacente e Hipotenusa → coseno (0,8 = adyacente ÷ hipotenusa). Despeja dividiendo.",
      `Con A y H se usa coseno: hipotenusa = ${A} ÷ 0,8 = ${ans}.`,
      [
        [cents(A * 0.8), `Multiplicaste ${A} · 0,8. La hipotenusa va abajo en cos = A ÷ H, así que se divide: ${A} ÷ 0,8 = ${ans}.`],
        [cents(A / 0.6), `Usaste seno (${A} ÷ 0,6). Tienes el adyacente y buscas la hipotenusa (A y H): coseno, ${A} ÷ 0,8 = ${ans}.`],
      ],
    ];
  }
  const O = 3 * k;
  const ans = 4 * k;
  return [
    `Ángulo α (sen α = 0,6 · cos α = 0,8 · tan α = 0,75). Opuesto = ${O}, ¿adyacente?`,
    ans,
    "Elige la razón correcta y despeja el cateto adyacente.",
    "🎯 Participan Opuesto y Adyacente (sin hipotenusa) → tangente (0,75 = opuesto ÷ adyacente). Despeja dividiendo.",
    `Con O y A se usa tangente: adyacente = ${O} ÷ 0,75 = ${ans}.`,
    [
      [5 * k, `Usaste seno (${O} ÷ 0,6 = ${5 * k}). No participa la hipotenusa; con O y A va tangente: ${O} ÷ 0,75 = ${ans}.`],
      [cents(O * 0.75), `Multiplicaste ${O} · 0,75. El adyacente va abajo en tan = O ÷ A, así que se divide: ${O} ÷ 0,75 = ${ans}.`],
    ],
  ];
}

function circunferenciaPropiedades(rng, level) {
  if (level === 0) {
    if (rng() < 0.5) {
      const d = int(rng, 4, 28);
      return [
        `Desde un punto exterior P, la tangente PA mide ${d} cm: ¿cuánto mide la otra tangente PB?`,
        d,
        "Aplica la propiedad de las dos tangentes trazadas desde un mismo punto exterior.",
        "⭕ Por simetría de la circunferencia, las dos tangentes desde un mismo punto exterior tienen la misma longitud.",
        `Las dos tangentes desde P son congruentes: PB = PA = ${d} cm.`,
        [
          [d * 2, `No se duplica: ambas tangentes desde P miden lo mismo (${d} cm).`],
          [cents(d / 2), `No se divide por 2: las dos tangentes desde P son iguales (${d} cm).`],
        ],
      ];
    }
    const deg = int(rng, 35, 130);
    const d = int(rng, 5, 24);
    return [
      `En una circunferencia, los arcos AB y CD miden ambos ${deg}°; si la cuerda AB mide ${d} cm, ¿cuánto mide la cuerda CD?`,
      d,
      "Aplica la relación entre arcos iguales y cuerdas en una misma circunferencia.",
      "⭕ En una misma circunferencia, a arcos iguales corresponden cuerdas iguales.",
      `Como los dos arcos miden ${deg}°, sus cuerdas son iguales: CD = AB = ${d} cm.`,
      [
        [deg, `${deg}° es la medida del arco en grados; la cuerda CD mide lo mismo que AB: ${d} cm.`],
        [d * 2, `No se duplica: arcos congruentes determinan cuerdas congruentes (${d} cm).`],
      ],
    ];
  }
  if (level === 1) {
    const arc = int(rng, 25, 125);
    return [
      `Cuerdas paralelas AB y CD: arco AC = ${arc}°: ¿cuánto mide el arco BD?`,
      arc,
      "Calcula la medida en grados del otro arco comprendido entre las cuerdas paralelas.",
      "⭕ Dos cuerdas paralelas encierran arcos congruentes entre sí.",
      `Los arcos comprendidos entre cuerdas paralelas son iguales: arco BD = ${arc}°.`,
      [
        [180 - arc, `180° − ${arc}° sería suplementario, pero los arcos entre cuerdas paralelas son congruentes: ${arc}°.`],
        [arc * 2, `No se duplica: ambos arcos laterales entre cuerdas paralelas miden lo mismo (${arc}°).`],
      ],
    ];
  }
  if (level === 2) {
    const ang = int(rng, 18, 72);
    const ans = 90 - ang;
    return [
      `Radio OT y tangente PT forman ángulo recto en T; si ∠OPT = ${ang}°, ¿cuánto mide ∠POT?`,
      ans,
      "Encuentra el ángulo central ∠POT en el triángulo rectángulo OTP.",
      "⭕ El radio al punto de tangencia siempre forma 90° en T, así que los dos ángulos agudos suman 90°.",
      `Como ∠OTP = 90°, ∠POT = 90° − ${ang}° = ${ans}°.`,
      [
        [ang, `Los ángulos agudos suman 90°, no son iguales: 90° − ${ang}° = ${ans}°.`],
        [180 - ang, `Restaste de 180° sin descontar los 90° del punto de tangencia: 90° − ${ang}° = ${ans}°.`],
      ],
    ];
  }
  const [r, pt, op] = pick(rng, [
    [3, 4, 5],
    [6, 8, 10],
    [9, 12, 15],
    [12, 16, 20],
    [15, 20, 25],
    [5, 12, 13],
    [10, 24, 26],
    [18, 24, 30],
  ]);
  return [
    `Radio OT = ${r} cm y tangente PT = ${pt} cm (ángulo recto en T): distancia OP del centro a P`,
    op,
    "Usa que el radio es perpendicular a la tangente en T para calcular OP en cm.",
    "⭕ En el triángulo rectángulo OTP (recto en T), OP es la hipotenusa: aplica Pitágoras.",
    `OP = √(${r}² + ${pt}²) = √(${r * r} + ${pt * pt}) = √${op * op} = ${op} cm.`,
    [
      [r + pt, `Sumaste ${r} + ${pt}. Como OT ⊥ PT, se aplica Pitágoras: √(${r}² + ${pt}²) = ${op} cm.`],
      [Math.abs(pt - r), `Restaste los catetos. OP es la hipotenusa: √(${r}² + ${pt}²) = ${op} cm.`],
    ],
  ];
}

function racionalizacion(rng, level) {
  if (level === 0) {
    const b = pick(rng, [2, 3, 5, 7]);
    const k = int(rng, 2, 9);
    const top = k * b;
    return [
      `${top} / √${b} = ?√${b}`,
      k,
      `Racionaliza el denominador. ¿Qué número va delante de √${b}?`,
      `🧹 Multiplica arriba y abajo por √${b}: abajo queda ${b} y simplificas ${top} ÷ ${b}.`,
      `(${top} · √${b}) / ${b} = ${k}√${b}.`,
      [
        [top, `Olvidaste dividir ${top} por el ${b} que quedó abajo: ${top} ÷ ${b} = ${k}.`],
        [top * b, `El ${b} queda dividiendo abajo, no multiplicando: ${top} ÷ ${b} = ${k}.`],
      ],
    ];
  }
  if (level === 1) {
    const b = pick(rng, [2, 3, 5, 7]);
    const c = pick(rng, [2, 3, 4]);
    const k = int(rng, 2, 7);
    const top = k * c * b;
    return [
      `${top} / (${c}√${b}) = ?√${b}`,
      k,
      `Racionaliza y simplifica. ¿Qué número va delante de √${b}?`,
      `🧹 Multiplica arriba y abajo por √${b}: abajo queda ${c} · ${b} = ${c * b}. Divide ${top} ÷ ${c * b}.`,
      `${top}√${b} / ${c * b} = ${k}√${b}.`,
      [
        [k * c, `Dividiste por ${b} pero olvidaste el factor ${c} del denominador: ${top} ÷ ${c * b} = ${k}.`],
        [k * b, `Dividiste por ${c} pero faltó dividir por ${b}: ${top} ÷ ${c * b} = ${k}.`],
      ],
    ];
  }
  const [a, b] = pick(rng, [
    [5, 2],
    [7, 3],
    [11, 2],
    [10, 3],
    [11, 5],
    [13, 6],
    [10, 6],
    [13, 5],
  ]);
  const diff = a - b;
  const k = int(rng, 2, 7);
  const top = k * diff;
  if (level === 2) {
    return [
      `${top} / (√${a} − √${b}) = ?(√${a} + √${b})`,
      k,
      `Racionaliza con el conjugado (√${a} + √${b}). ¿Qué número queda delante del paréntesis?`,
      `🧹 Abajo queda (√${a} − √${b})(√${a} + √${b}) = ${a} − ${b} = ${diff}. Divide ${top} ÷ ${diff}.`,
      `${top}(√${a} + √${b}) / ${diff} = ${k}(√${a} + √${b}).`,
      [
        [diff, `${diff} es el denominador (${a} − ${b}). Falta dividir ${top} ÷ ${diff} = ${k}.`],
        [top, `Olvidaste dividir por ${a} − ${b} = ${diff}: ${top} ÷ ${diff} = ${k}.`],
      ],
    ];
  }
  return [
    `${top} / (√${a} + √${b}) = ?(√${a} − √${b})`,
    k,
    `Racionaliza con el conjugado (√${a} − √${b}). ¿Qué número queda delante del paréntesis?`,
    `🧹 Abajo queda (√${a} + √${b})(√${a} − √${b}) = ${a} − ${b} = ${diff}. Divide ${top} ÷ ${diff}.`,
    `${top}(√${a} − √${b}) / ${diff} = ${k}(√${a} − √${b}).`,
    [
      [diff, `${diff} es el denominador (${a} − ${b}). Falta simplificar ${top} ÷ ${diff} = ${k}.`],
      [top, `Olvidaste dividir por ${diff}: ${top} ÷ ${diff} = ${k}.`],
    ],
  ];
}

function ecuacionesExponenciales(rng, level) {
  if (level === 0) {
    const [b, e] = pick(rng, [
      [2, 3],
      [2, 4],
      [2, 5],
      [2, 6],
      [2, 7],
      [3, 2],
      [3, 3],
      [3, 4],
      [3, 5],
      [5, 2],
      [5, 3],
      [5, 4],
    ]);
    const val = b ** e;
    return [
      `${b}ˣ = ${val}`,
      e,
      "Encuentra el valor de x igualando las bases.",
      `🪜 Escribe ${val} como potencia de ${b}.`,
      `${val} = ${b}^${e}, así que x = ${e}.`,
      [
        [val / b, `Dividiste ${val} ÷ ${b}. Aquí x es un exponente: ${b}^${e} = ${val}, así que x = ${e}.`],
        [e - 1, `${b}^${e - 1} = ${b ** (e - 1)}, todavía falta multiplicar por ${b} una vez más: x = ${e}.`],
      ],
    ];
  }
  if (level === 1) {
    const [b, e] = pick(rng, [
      [2, 4],
      [2, 5],
      [2, 6],
      [3, 3],
      [3, 4],
      [3, 5],
      [5, 3],
      [5, 4],
    ]);
    const plus = rng() < 0.5;
    const k = int(rng, 1, Math.min(3, e - 1));
    const ans = plus ? e - k : e + k;
    const val = b ** e;
    return [
      `${b}^(x ${plus ? "+" : "−"} ${k}) = ${val}`,
      ans,
      `Reescribe ${val} en base ${b} y despeja x.`,
      `🪜 ${val} = ${b}^${e}. Iguala exponentes: x ${plus ? "+" : "−"} ${k} = ${e}.`,
      `x ${plus ? "+" : "−"} ${k} = ${e} → x = ${ans}.`,
      [
        [e, `${e} es el exponente completo. Falta despejar x: x = ${ans}.`],
        [plus ? e + k : e - k, `Hiciste la operación al revés al despejar: x ${plus ? "+" : "−"} ${k} = ${e} → x = ${ans}.`],
      ],
    ];
  }
  if (level === 2) {
    const [b, e] = pick(rng, [
      [2, 5],
      [2, 7],
      [3, 3],
      [3, 5],
      [5, 3],
    ]);
    const plus = rng() < 0.5;
    const k = pick(rng, [1, 3]);
    const numE = plus ? e - k : e + k;
    const ans = numE / 2;
    const val = b ** e;
    return [
      `${b}^(2x ${plus ? "+" : "−"} ${k}) = ${val}`,
      ans,
      `Lleva ambos lados a base ${b} y despeja x.`,
      `🪜 ${val} = ${b}^${e}. Iguala exponentes: 2x ${plus ? "+" : "−"} ${k} = ${e}.`,
      `2x = ${numE} → x = ${ans}.`,
      [
        [numE, `${numE} es el valor de 2x. Falta dividir por 2: x = ${ans}.`],
        [e, `${e} es el exponente total (2x ${plus ? "+" : "−"} ${k} = ${e}). Despeja x = ${ans}.`],
      ],
    ];
  }
  const [b, e] = pick(rng, [
    [2, 3],
    [2, 5],
    [2, 7],
    [3, 3],
    [3, 5],
    [5, 3],
  ]);
  const base2 = b * b;
  const val = b ** e;
  const ans = e / 2;
  return [
    `${base2}ˣ = ${val}`,
    ans,
    `Lleva ambos lados a base ${b} y encuentra x.`,
    `🪜 ${base2} = ${b}² y ${val} = ${b}^${e}, así que ${b}^(2x) = ${b}^${e}.`,
    `2x = ${e} → x = ${dec(ans)}.`,
    [
      [e, `${e} es el valor de 2x (porque ${base2} = ${b}²). Divide por 2: x = ${dec(ans)}.`],
      [cents(val / base2), `Dividiste ${val} ÷ ${base2}. Pasa todo a base ${b}: 2x = ${e} → x = ${dec(ans)}.`],
    ],
  ];
}

function cuadrilaterosPropiedades(rng, level) {
  if (level === 0) {
    const a = int(rng, 60, 120);
    const b = int(rng, 60, 120);
    const c = int(rng, 60, Math.min(125, 315 - a - b));
    const ans = 360 - a - b - c;
    return [
      `Cuadrilátero con ángulos ${a}°, ${b}° y ${c}°: cuarto ángulo`,
      ans,
      "¿Cuánto mide el cuarto ángulo interior en grados?",
      "🔷 Los cuatro ángulos de todo cuadrilátero suman 360°.",
      `${a}° + ${b}° + ${c}° = ${a + b + c}°; 360° − ${a + b + c}° = ${ans}°.`,
      [
        [a + b + c, `${a + b + c}° es la suma de los tres ángulos conocidos. Resta de 360°: ${ans}°.`],
        [Math.abs(180 - ans), `Recuerda que un cuadrilátero suma 360° (dos triángulos): 360° − ${a + b + c}° = ${ans}°.`],
      ],
    ];
  }
  if (level === 1) {
    const a = int(rng, 35, 145);
    const ans = 180 - a;
    return [
      `Paralelogramo con un ángulo de ${a}°: ángulo vecino`,
      ans,
      "¿Cuánto mide el ángulo consecutivo (vecino) en grados?",
      "🔷 En un paralelogramo, dos ángulos vecinos suman 180°.",
      `180° − ${a}° = ${ans}°.`,
      [
        [a, `El ángulo opuesto mide ${a}°; el vecino suma 180° con él: 180° − ${a}° = ${ans}°.`],
        [360 - a, `Restaste de 360° en vez de 180°: dos ángulos vecinos suman 180° (${ans}°).`],
      ],
    ];
  }
  if (level === 2) {
    const b = 2 * int(rng, 3, 12);
    const B = b + 2 * int(rng, 2, 10);
    const ans = (B + b) / 2;
    return [
      `Trapecio de bases ${B} cm y ${b} cm: base media`,
      ans,
      "Calcula la longitud de la base media del trapecio en cm.",
      "🔷 La base media es el promedio de las dos bases: (B + b) ÷ 2.",
      `(${B} + ${b}) ÷ 2 = ${B + b} ÷ 2 = ${ans} cm.`,
      [
        [B + b, `Sumaste ${B} + ${b} = ${B + b}, pero faltó dividir por 2: ${ans} cm.`],
        [B - b, `Restaste las bases. La base media es el promedio: (${B} + ${b}) ÷ 2 = ${ans} cm.`],
      ],
    ];
  }
  const b = int(rng, 5, 16);
  const m = b + int(rng, 3, 12);
  const ans = 2 * m - b;
  return [
    `Trapecio con base media ${m} cm y base menor ${b} cm: base mayor`,
    ans,
    "Encuentra la longitud de la base mayor en cm.",
    `🔷 Si (B + ${b}) ÷ 2 = ${m}, entonces B + ${b} = ${2 * m}. Despeja B.`,
    `B = 2 · ${m} − ${b} = ${2 * m} − ${b} = ${ans} cm.`,
    [
      [m + b, `Sumaste ${m} + ${b}. Primero duplica la base media (${2 * m}) y resta ${b}: ${ans} cm.`],
      [cents((m + b) / 2), `Promediaste ${m} y ${b}, pero ${m} ya es el promedio: B = 2 · ${m} − ${b} = ${ans} cm.`],
    ],
  ];
}

function triangulosPropiedades(rng, level) {
  if (level === 0) {
    const a = int(rng, 25, 80);
    const b = int(rng, 25, Math.min(85, 155 - a));
    const ans = a + b;
    return [
      `Triángulo con ángulos interiores de ${a}° y ${b}°: ángulo exterior opuesto`,
      ans,
      "¿Cuánto mide el ángulo exterior no adyacente, en grados?",
      "📐 El ángulo exterior suma los dos ángulos interiores lejanos.",
      `${a}° + ${b}° = ${ans}°.`,
      [
        [180 - ans, `${180 - ans}° es el tercer ángulo interior. El exterior suma los dos interiores lejanos: ${ans}°.`],
        [Math.abs(a - b), `Restaste los ángulos en vez de sumarlos: ${a}° + ${b}° = ${ans}°.`],
      ],
    ];
  }
  if (level === 1) {
    const top = 2 * int(rng, 15, 70);
    const ans = (180 - top) / 2;
    return [
      `Triángulo isósceles con ángulo superior de ${top}°: cada ángulo de la base`,
      ans,
      "¿Cuánto mide cada uno de los dos ángulos iguales de la base, en grados?",
      `📐 Resta ${top}° a 180° y divide por 2.`,
      `(180° − ${top}°) ÷ 2 = ${180 - top}° ÷ 2 = ${ans}°.`,
      [
        [180 - top, `${180 - top}° es la suma de los dos ángulos basales juntos. Divide por 2: ${ans}°.`],
        [top, `${top}° es el ángulo superior; los otros dos son iguales y valen ${ans}°.`],
      ],
    ];
  }
  if (level === 2) {
    const base = int(rng, 30, 80);
    const ans = 180 - 2 * base;
    return [
      `Triángulo isósceles con ángulos basales de ${base}°: ángulo superior`,
      ans,
      "¿Cuánto mide el ángulo superior en grados?",
      `📐 Los dos ángulos iguales suman 2 · ${base}° = ${2 * base}°. Resta de 180°.`,
      `180° − 2 · ${base}° = 180° − ${2 * base}° = ${ans}°.`,
      [
        [180 - base, `Restaste solo un ${base}°. Hay dos ángulos basales iguales: 180° − ${2 * base}° = ${ans}°.`],
        [2 * base, `${2 * base}° es la suma de los dos ángulos de la base. Falta restar de 180°: ${ans}°.`],
      ],
    ];
  }
  const a = int(rng, 25, 75);
  const ans = int(rng, 25, Math.min(80, 155 - a));
  const ext = a + ans;
  return [
    `Ángulo exterior de ${ext}° y un interior lejano de ${a}°: el otro interior lejano`,
    ans,
    "¿Cuánto mide el otro ángulo interior no adyacente, en grados?",
    `📐 Como exterior = interior₁ + interior₂, despeja restando: ${ext}° − ${a}°.`,
    `${ext}° − ${a}° = ${ans}°.`,
    [
      [180 - ext, `${180 - ext}° es el interior vecino al exterior, no el otro interior lejano: ${ext}° − ${a}° = ${ans}°.`],
      [ext + a, `Sumaste en vez de restar: ya tienes el exterior (${ext}°), así que resta ${a}°: ${ans}°.`],
    ],
  ];
}

function diagonalesPoligonos(rng, level) {
  if (level === 0) {
    const n = int(rng, 5, 16);
    const ans = n - 3;
    return [
      `Diagonales desde un vértice de un polígono de ${n} lados`,
      ans,
      "¿Cuántas diagonales salen desde una sola esquina?",
      "🕸️ Descuenta el mismo vértice y sus 2 vecinos: n − 3.",
      `${n} − 3 = ${ans} diagonales desde un vértice.`,
      [
        [n, `${n} es el total de vértices. Descuenta el vértice y sus 2 vecinos: ${n} − 3 = ${ans}.`],
        [n - 2, `Descontaste 2 en vez de 3 (son el propio vértice y sus 2 vecinos): ${n} − 3 = ${ans}.`],
      ],
    ];
  }
  if (level === 1 || level === 2) {
    const n = level === 1 ? int(rng, 4, 9) : int(rng, 10, 16);
    const ans = (n * (n - 3)) / 2;
    return [
      `Total de diagonales de un polígono de ${n} lados`,
      ans,
      "¿Cuántas diagonales tiene el polígono en total?",
      `🕸️ Usa n · (n − 3) ÷ 2 con n = ${n}.`,
      `${n} · (${n} − 3) ÷ 2 = ${n} · ${n - 3} ÷ 2 = ${ans} diagonales.`,
      [
        [n * (n - 3), `Faltó dividir por 2 para no contar cada diagonal dos veces: ${n * (n - 3)} ÷ 2 = ${ans}.`],
        [n - 3, `${n - 3} salen desde un solo vértice. En total son ${n} · ${n - 3} ÷ 2 = ${ans}.`],
      ],
    ];
  }
  const d = int(rng, 2, 11);
  const n = d + 3;
  const ans = (n * d) / 2;
  return [
    `Desde un vértice salen ${d} diagonales: total de diagonales del polígono`,
    ans,
    "Primero halla cuántos lados tiene (n = d + 3) y luego calcula el total de diagonales.",
    `🕸️ Si n − 3 = ${d}, entonces n = ${n}. Total: ${n} · ${d} ÷ 2.`,
    `n = ${d} + 3 = ${n} lados; total = ${n} · ${d} ÷ 2 = ${ans} diagonales.`,
    [
      [n, `${n} es el número de lados del polígono. El total de diagonales es ${n} · ${d} ÷ 2 = ${ans}.`],
      [n * d, `Olvidaste dividir por 2 para no repetir diagonales: ${n * d} ÷ 2 = ${ans}.`],
    ],
  ];
}

function cubosNotables(rng, level) {
  if (level === 0) {
    const a = int(rng, 2, 9);
    return [
      `En (x + ${a})³, ¿cuál es el coeficiente de x²?`,
      3 * a,
      `Calcula el número que acompaña a x² en (x + ${a})³.`,
      `🧊 El término de x² es 3 · ${a} · x².`,
      `3 · ${a} = ${3 * a}.`,
      [
        [a, `Faltó multiplicar por 3: hay 3 bloques de ${a}x², así que 3 · ${a} = ${3 * a}.`],
        [3 * a * a, `${3 * a * a} es el coeficiente de x (3 · ${a}²). El de x² es 3 · ${a} = ${3 * a}.`],
      ],
    ];
  }
  if (level === 1) {
    const a = int(rng, 2, 8);
    return [
      `En (x + ${a})³, ¿cuál es el coeficiente de x?`,
      3 * a * a,
      `Calcula el número que acompaña a x en (x + ${a})³.`,
      `🧊 El término de x es 3 · ${a}² · x.`,
      `3 · ${a}² = 3 · ${a * a} = ${3 * a * a}.`,
      [
        [3 * a, `${3 * a} es el coeficiente de x². Para x se eleva ${a} al cuadrado: 3 · ${a * a} = ${3 * a * a}.`],
        [a * a, `Faltó multiplicar por 3: 3 · ${a * a} = ${3 * a * a}.`],
      ],
    ];
  }
  if (level === 2) {
    const a = int(rng, 2, 9);
    return [
      `x³ − ${a ** 3} = (x − ${a})(x² + ?x + ${a * a})`,
      a,
      "Factoriza la diferencia de cubos: ¿qué número va en lugar de «?»?",
      "🧊 En a³ − b³ = (a − b)(a² + ab + b²), el término del medio es solo a·b (sin factor 2).",
      `x³ − ${a}³ = (x − ${a})(x² + ${a}x + ${a * a}): el número es ${a}.`,
      [
        [2 * a, `En diferencia de cubos el término central es a·b (${a}x), NO 2ab (${2 * a}x).`],
        [a * a, `${a * a} es el último término (b²). El coeficiente central es ${a}.`],
      ],
    ];
  }
  const a = int(rng, 2, 9);
  return [
    `x³ + ${a ** 3} = (x + ${a})(x² − ${a}x + ?)`,
    a * a,
    "Factoriza la suma de cubos: ¿qué número falta al final?",
    `🧊 En a³ + b³ = (a + b)(a² − ab + b²), al final va b² = ${a}².`,
    `x³ + ${a}³ = (x + ${a})(x² − ${a}x + ${a * a}): falta ${a * a}.`,
    [
      [a, `Al final va b², no b: ${a}² = ${a * a}.`],
      [2 * a, `Multiplicaste ${a} · 2 en vez de elevar al cuadrado: ${a}² = ${a * a}.`],
    ],
  ];
}

function anguloSemiInscrito(rng, level) {
  if (level === 0) {
    const arc = 2 * int(rng, 20, 86);
    const ans = arc / 2;
    return [
      `Ángulo semi-inscrito: arco de ${arc}°: ¿cuánto mide el ángulo?`,
      ans,
      "Calcula la medida del ángulo semi-inscrito en grados.",
      "🌗 El ángulo semi-inscrito mide la mitad del arco que encierra.",
      `${arc}° ÷ 2 = ${ans}°.`,
      [
        [arc, `${arc}° es el arco. El semi-inscrito en el borde mide la mitad: ${ans}°.`],
        [arc * 2, `Duplicaste en vez de dividir por 2: ${arc}° ÷ 2 = ${ans}°.`],
      ],
    ];
  }
  if (level === 1) {
    const ang = int(rng, 20, 84);
    const ans = ang * 2;
    return [
      `Ángulo semi-inscrito de ${ang}°: ¿cuánto mide el arco que abarca?`,
      ans,
      "Calcula la medida del arco en grados.",
      "🌗 Como el ángulo es la mitad del arco, el arco es el doble del ángulo.",
      `${ang}° · 2 = ${ans}°.`,
      [
        [cents(ang / 2), `Dividiste por 2. El arco mide el doble del ángulo: ${ang}° · 2 = ${ans}°.`],
        [ang, `${ang}° es el ángulo en el borde; el arco mide el doble: ${ans}°.`],
      ],
    ];
  }
  if (level === 2) {
    const ang = int(rng, 22, 82);
    return [
      `Un ángulo semi-inscrito y uno inscrito abarcan el mismo arco; si el inscrito mide ${ang}°, ¿cuánto mide el semi-inscrito?`,
      ang,
      "Compara ambos ángulos que miran el mismo arco.",
      "🌗 Tanto el inscrito como el semi-inscrito miden arco ÷ 2.",
      `Ambos miden la mitad del mismo arco, así que son iguales: ${ang}°.`,
      [
        [ang * 2, `${ang * 2}° es la medida del arco; el semi-inscrito mide la mitad, igual que el inscrito: ${ang}°.`],
        [cents(ang / 2), `Dividiste de nuevo por 2. Ambos valen arco ÷ 2, así que miden igual: ${ang}°.`],
      ],
    ];
  }
  const arc = 2 * int(rng, 25, 84);
  const semi = arc / 2;
  const ans = 180 - semi;
  return [
    `Arco de ${arc}° entre cuerda y tangente: ángulo semi-inscrito del otro lado (suplementario)`,
    ans,
    "Halla primero el ángulo semi-inscrito sobre el arco dado y luego su suplementario sobre la tangente.",
    `🌗 Sobre el arco de ${arc}° hay ${semi}°. Los dos ángulos sobre la tangente suman 180°.`,
    `${semi}° de un lado y 180° − ${semi}° = ${ans}° del otro lado.`,
    [
      [semi, `${semi}° es el ángulo del lado del arco de ${arc}°. Se pide el del otro lado: 180° − ${semi}° = ${ans}°.`],
      [180 - arc, `Restaste 180° − ${arc}° sin dividir primero el arco por 2: 180° − ${semi}° = ${ans}°.`],
    ],
  ];
}

function decimalesPeriodicos(rng, level) {
  if (level === 0) {
    const d = int(rng, 1, 8);
    return [
      `0,${d}̄ = ?/9`,
      d,
      `Escribe 0,${d}${d}${d}… como fracción con denominador 9. ¿Qué número va arriba?`,
      "🔁 Es periódico puro con parte entera 0: arriba va la cifra que se repite.",
      `0,${d}̄ = ${d}/9: arriba va ${d}.`,
      [
        [10, `Con 10 abajo sería 0,${d} finito; al repetirse infinito va ${d}/9.`],
        [d === 1 ? 2 : d - 1, `No se resta nada porque la parte entera es 0: ${d}/9.`],
      ],
    ];
  }
  if (level === 1) {
    const e = int(rng, 1, 4);
    const d = int(rng, 1, 8);
    const full = 10 * e + d;
    const ans = full - e;
    return [
      `${e},${d}̄ = ?/9`,
      ans,
      `Escribe ${e},${d}${d}${d}… como fracción con denominador 9. ¿Qué número va arriba?`,
      `🔁 Al número sin coma (${full}) réstale la parte entera (${e}).`,
      `(${full} − ${e}) / 9 = ${ans}/9: arriba va ${ans}.`,
      [
        [full, `Olvidaste restar la parte entera (${e}): ${full} − ${e} = ${ans}.`],
        [e + d, `Sumaste ${e} + ${d}. Junta ${full} y resta ${e}: ${ans}/9.`],
      ],
    ];
  }
  if (level === 2) {
    const a = int(rng, 1, 8);
    const p = pick(rng, [1, 2, 3, 4, 5, 6, 7, 8].filter((v) => v !== a));
    const full = 10 * a + p;
    const ans = full - a;
    return [
      `0,${a}${p}̄ = ?/90`,
      ans,
      `Escribe 0,${a}${p}${p}${p}… como fracción con denominador 90. ¿Qué número va arriba?`,
      `🔁 Es semiperiódico: al número sin coma (${full}) réstale el anteperíodo (${a}).`,
      `(${full} − ${a}) / 90 = ${ans}/90: arriba va ${ans}.`,
      [
        [full, `Olvidaste restar el anteperíodo (${a}): ${full} − ${a} = ${ans}.`],
        [full - p, `Restaste el período (${p}) en vez del anteperíodo (${a}): ${full} − ${a} = ${ans}.`],
      ],
    ];
  }
  const e = int(rng, 1, 3);
  const a = int(rng, 1, 8);
  const p = pick(rng, [1, 2, 3, 4, 5, 6, 7, 8].filter((v) => v !== a));
  const full = 100 * e + 10 * a + p;
  const noRep = 10 * e + a;
  const ans = full - noRep;
  return [
    `${e},${a}${p}̄ = ?/90`,
    ans,
    `Escribe ${e},${a}${p}${p}${p}… como fracción con denominador 90. ¿Qué número va arriba?`,
    `🔁 Al número completo sin coma (${full}) réstale todo lo que no se repite (${noRep}).`,
    `(${full} − ${noRep}) / 90 = ${ans}/90: arriba va ${ans}.`,
    [
      [full, `Faltó restar lo no periódico (${noRep}): ${full} − ${noRep} = ${ans}.`],
      [full - e, `Restaste solo la parte entera (${e}), pero también hay que restar el anteperíodo (${noRep}): ${ans}.`],
    ],
  ];
}

function cilindroArea(rng, level) {
  if (level === 0) {
    const r = int(rng, 2, 8);
    const h = int(rng, 3, 12);
    const ans = cents(2 * 3.14 * r * h);
    return [
      `Cilindro de radio ${r} cm y altura ${h} cm: área lateral (π = 3,14)`,
      ans,
      "Calcula el área lateral (la etiqueta) en cm². Usa π = 3,14.",
      `🥫 Área lateral = 2 · π · r · h = 2 · 3,14 · ${r} · ${h}.`,
      `2 · 3,14 · ${r} · ${h} = ${dec(ans)} cm².`,
      [
        [cents(3.14 * r * h), `Faltó multiplicar por 2: el perímetro del círculo es 2 · π · r → ${dec(ans)} cm².`],
        [cents(2 * 3.14 * r * (r + h)), `Sumaste las dos tapas (área total). Aquí se pide solo el área lateral: ${dec(ans)} cm².`],
      ],
    ];
  }
  if (level === 1) {
    const r = int(rng, 2, 9);
    const ans = cents(2 * 3.14 * r * r);
    return [
      `Cilindro de radio ${r} cm: área de las dos tapas juntas (π = 3,14)`,
      ans,
      "Calcula el área de las dos bases circulares juntas en cm². Usa π = 3,14.",
      `🥫 Cada tapa mide π · r² = 3,14 · ${r * r}; como son dos, multiplica por 2.`,
      `2 · 3,14 · ${r}² = ${dec(ans)} cm².`,
      [
        [cents(3.14 * r * r), `Esa es una sola tapa. El cilindro tiene dos tapas: ${dec(ans)} cm².`],
        [cents(2 * 3.14 * r), `Calculaste el perímetro (2 · π · r) en vez del área de dos círculos (2 · π · r² = ${dec(ans)} cm²).`],
      ],
    ];
  }
  if (level === 2) {
    const r = int(rng, 2, 7);
    const h = int(rng, 3, 10);
    const tapas = cents(2 * 3.14 * r * r);
    const lat = cents(2 * 3.14 * r * h);
    const ans = cents(tapas + lat);
    return [
      `Cilindro de radio ${r} cm y altura ${h} cm: área total (π = 3,14)`,
      ans,
      "Calcula el área total (etiqueta más las dos tapas) en cm². Usa π = 3,14.",
      `🥫 Dos tapas: ${dec(tapas)} cm². Lateral: ${dec(lat)} cm². Suma ambas.`,
      `${dec(tapas)} + ${dec(lat)} = ${dec(ans)} cm².`,
      [
        [lat, `${dec(lat)} cm² es solo el área lateral. Falta sumar las dos tapas: ${dec(ans)} cm².`],
        [cents(3.14 * r * r + lat), `Sumaste una sola tapa en vez de las dos: el área total es ${dec(ans)} cm².`],
      ],
    ];
  }
  const r = int(rng, 2, 7);
  const h = int(rng, 4, 10);
  const base = cents(3.14 * r * r);
  const lat = cents(2 * 3.14 * r * h);
  const ans = cents(base + lat);
  return [
    `Cilindro sin tapa superior de radio ${r} cm y altura ${h} cm: área exterior (π = 3,14)`,
    ans,
    "Un vaso cilíndrico abierto arriba tiene solo 1 base y su etiqueta lateral. Calcula su área en cm². Usa π = 3,14.",
    `🥫 Una base: ${dec(base)} cm². Lateral: ${dec(lat)} cm². Suma ambas.`,
    `${dec(base)} + ${dec(lat)} = ${dec(ans)} cm².`,
    [
      [cents(2 * base + lat), `Sumaste dos tapas, pero el cilindro está abierto arriba (solo 1 base): ${dec(ans)} cm².`],
      [lat, `${dec(lat)} cm² es solo el área lateral; falta sumar la base inferior: ${dec(ans)} cm².`],
    ],
  ];
}

function rotacionesPlano(rng, level) {
  const x = nonZero(rng, -8, 8);
  const y = pick(rng, [-8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8].filter((v) => Math.abs(v) !== Math.abs(x)));
  const pt = `(${num(x)}, ${num(y)})`;
  if (level === 0) {
    return [
      `${pt} rotado 90° antihorario alrededor del origen: ¿nueva x?`,
      -y,
      `Rotas ${pt} un cuarto de vuelta (90° antihorario). ¿Cuál es la nueva coordenada x?`,
      "🧭 En 90° antihorario: (x, y) → (−y, x). La nueva x es −y.",
      `${pt} → (${num(-y)}, ${num(x)}): la nueva x es ${num(-y)}.`,
      [
        [y, `Faltó cambiar el signo de y: (x, y) → (−y, x), así que x = ${num(-y)}.`],
        [-x, `${num(-x)} sería en 180°; en 90° las coordenadas se intercambian: x = ${num(-y)}.`],
      ],
    ];
  }
  if (level === 1) {
    return [
      `${pt} rotado 90° antihorario alrededor del origen: ¿nueva y?`,
      x,
      `Rotas ${pt} un cuarto de vuelta (90° antihorario). ¿Cuál es la nueva coordenada y?`,
      "🧭 En 90° antihorario: (x, y) → (−y, x). La nueva y es la antigua x.",
      `${pt} → (${num(-y)}, ${num(x)}): la nueva y es ${num(x)}.`,
      [
        [-y, `${num(-y)} es la nueva coordenada x. La nueva y es ${num(x)}.`],
        [-x, `En 90° antihorario (x, y) → (−y, x): la nueva y conserva el signo de x (${num(x)}).`],
      ],
    ];
  }
  if (level === 2) {
    return [
      `${pt} rotado 270° antihorario (o 90° horario) alrededor del origen: ¿nueva y?`,
      -x,
      `Rotas ${pt} 270° antihorario (90° horario). ¿Cuál es la nueva coordenada y?`,
      "🧭 En 270° antihorario: (x, y) → (y, −x). La nueva y es −x.",
      `${pt} → (${num(y)}, ${num(-x)}): la nueva y es ${num(-x)}.`,
      [
        [x, `Faltó cambiar el signo de x: en 270° antihorario (x, y) → (y, −x), así que y = ${num(-x)}.`],
        [y, `${num(y)} es la nueva coordenada x. La nueva y es ${num(-x)}.`],
      ],
    ];
  }
  return [
    `${pt} rotado 270° antihorario (o 90° horario) alrededor del origen: ¿nueva x?`,
    y,
    `Rotas ${pt} 270° antihorario (90° horario). ¿Cuál es la nueva coordenada x?`,
    "🧭 En 270° antihorario: (x, y) → (y, −x). La nueva x es la antigua y.",
    `${pt} → (${num(y)}, ${num(-x)}): la nueva x es ${num(y)}.`,
    [
      [-y, `En 270° antihorario (x, y) → (y, −x): la nueva x conserva el signo de y (${num(y)}).`],
      [-x, `${num(-x)} es la nueva coordenada y. La nueva x es ${num(y)}.`],
    ],
  ];
}

function promedioTablas(rng, level) {
  if (level === 0) {
    const a = 2 * int(rng, 2, 25);
    const w = 2 * int(rng, 3, 12);
    const b = a + w;
    const ans = (a + b) / 2;
    return [
      `Intervalo [${a}, ${b}[: marca de clase`,
      ans,
      `¿Cuál es la marca de clase (punto medio) del intervalo [${a}, ${b}[?`,
      "📊 Suma los extremos del intervalo y divide por 2.",
      `(${a} + ${b}) ÷ 2 = ${a + b} ÷ 2 = ${ans}.`,
      [
        [w, `${w} es la amplitud (${b} − ${a}). La marca de clase es el punto medio: ${ans}.`],
        [a + b, `Sumaste ${a} + ${b} = ${a + b}, pero faltó dividir por 2: ${ans}.`],
      ],
    ];
  }
  if (level === 1) {
    const [f1, f2] = pick(rng, [
      [2, 6],
      [3, 5],
      [2, 8],
      [3, 7],
      [4, 6],
      [1, 3],
      [2, 3],
    ]);
    const v1 = int(rng, 2, 10);
    const v2 = v1 + int(rng, 2, 8);
    const total = f1 + f2;
    const sum = v1 * f1 + v2 * f2;
    const ans = cents(sum / total);
    return [
      `Tabla de frecuencias: valor ${v1} (f = ${f1}) y valor ${v2} (f = ${f2}): promedio`,
      ans,
      "Calcula el promedio ponderado usando las frecuencias.",
      `📊 Suma ${v1}·${f1} + ${v2}·${f2} = ${sum} y divide por el total de datos (${f1} + ${f2} = ${total}).`,
      `${sum} ÷ ${total} = ${dec(ans)}.`,
      [
        [cents((v1 + v2) / 2), `Promediaste ${v1} y ${v2} ignorando las frecuencias. Con los pesos el promedio es ${dec(ans)}.`],
        [cents(sum / 2), `Dividiste por 2 filas en vez de por ${total} datos: ${sum} ÷ ${total} = ${dec(ans)}.`],
      ],
    ];
  }
  if (level === 2) {
    const [f1, f2, f3] = pick(rng, [
      [2, 5, 3],
      [3, 4, 3],
      [2, 3, 5],
      [4, 2, 4],
      [1, 4, 5],
    ]);
    const v1 = int(rng, 2, 6);
    const v2 = v1 + int(rng, 2, 5);
    const v3 = v2 + int(rng, 2, 5);
    const sum = v1 * f1 + v2 * f2 + v3 * f3;
    const ans = cents(sum / 10);
    return [
      `Tabla de frecuencias: valor ${v1} (f = ${f1}), valor ${v2} (f = ${f2}) y valor ${v3} (f = ${f3}): promedio`,
      ans,
      "Calcula el promedio usando la tabla de frecuencias.",
      `📊 Suma ${v1}·${f1} + ${v2}·${f2} + ${v3}·${f3} = ${sum} y divide por el total de datos (10).`,
      `${sum} ÷ 10 = ${dec(ans)}.`,
      [
        [sum, `${sum} es la suma total de los datos. Falta dividir por las 10 observaciones: ${dec(ans)}.`],
        [cents((v1 + v2 + v3) / 3), `Promediaste los 3 valores ignorando sus frecuencias: el promedio ponderado es ${dec(ans)}.`],
      ],
    ];
  }
  const a = 2 * int(rng, 0, 10);
  const w = pick(rng, [6, 8, 10, 12]);
  const [f1, f2] = pick(rng, [
    [2, 8],
    [3, 7],
    [4, 6],
    [6, 4],
    [7, 3],
  ]);
  const m1 = a + w / 2;
  const m2 = a + w + w / 2;
  const sum = m1 * f1 + m2 * f2;
  const ans = cents(sum / 10);
  return [
    `Intervalos: [${a}, ${a + w}[ (f = ${f1}) y [${a + w}, ${a + 2 * w}[ (f = ${f2}): promedio usando marcas de clase`,
    ans,
    "Calcula la marca de clase de cada intervalo y obtén el promedio ponderado.",
    `📊 Marcas de clase: ${m1} (f = ${f1}) y ${m2} (f = ${f2}). Calcula (${m1}·${f1} + ${m2}·${f2}) ÷ 10.`,
    `(${m1 * f1} + ${m2 * f2}) ÷ 10 = ${sum} ÷ 10 = ${dec(ans)}.`,
    [
      [cents((m1 + m2) / 2), `Promediaste las marcas ${m1} y ${m2} sin pesar las frecuencias (${f1} y ${f2}): da ${dec(ans)}.`],
      [sum, `${sum} es la suma ponderada; divide por el total de datos (10): ${dec(ans)}.`],
    ],
  ];
}

function problemasSistemas(rng, level) {
  const money = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, ".");
  if (level === 0) {
    const x = int(rng, 2, 10);
    const y = pick(rng, [2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== x));
    const total = x + y;
    const plata = 100 * x + 500 * y;
    return [
      `Monedas de $100 y $500: ${total} monedas suman $${money(plata)}: ¿cuántas son de $500?`,
      y,
      "Plantea las dos ecuaciones (cantidad y plata) y calcula cuántas monedas son de $500.",
      `🪙 x + y = ${total} y x + 5y = ${plata / 100}. Resta ambas: 4y = ${4 * y}.`,
      `4y = ${4 * y} → y = ${y} monedas de $500 (y ${x} de $100).`,
      [
        [x, `${x} son las monedas de $100. Se preguntan las de $500: ${y}.`],
        [y + 1, `Con ${y + 1} de $500 y ${x - 1} de $100 tendrías $${money(plata + 400)}. Son ${y} de $500.`],
      ],
    ];
  }
  if (level === 1) {
    const x = int(rng, 2, 10);
    const y = pick(rng, [2, 3, 4, 5, 6, 7, 8].filter((v) => v !== x));
    const total = x + y;
    const plata = 1000 * x + 5000 * y;
    return [
      `Billetes de $1.000 y $5.000: ${total} billetes suman $${money(plata)}: ¿cuántos son de $5.000?`,
      y,
      "Arma la ecuación de billetes y la de dinero para hallar cuántos son de $5.000.",
      `🪙 x + y = ${total} y x + 5y = ${plata / 1000}. Resta ambas: 4y = ${4 * y}.`,
      `4y = ${4 * y} → y = ${y} billetes de $5.000 (y ${x} de $1.000).`,
      [
        [x, `${x} son los billetes de $1.000. Los de $5.000 son ${y}.`],
        [y + 1, `Con ${y + 1} de $5.000 sumarían $${money(plata + 4000)}. Son ${y} billetes de $5.000.`],
      ],
    ];
  }
  if (level === 2) {
    const g = int(rng, 3, 12);
    const c = pick(rng, [2, 3, 4, 5, 6, 7, 8, 9, 10].filter((v) => v !== g));
    const cab = g + c;
    const patas = 2 * g + 4 * c;
    return [
      `Granja con gallinas (2 patas) y conejos (4 patas): ${cab} cabezas y ${patas} patas: ¿cuántos conejos hay?`,
      c,
      "Plantea la ecuación de cabezas y la de patas para calcular cuántos conejos hay.",
      `🪙 g + c = ${cab} y 2g + 4c = ${patas} (o g + 2c = ${patas / 2}). Resta ambas: c = ${patas / 2} − ${cab}.`,
      `c = ${c} conejos (y ${g} gallinas: ${c} · 4 + ${g} · 2 = ${patas} patas).`,
      [
        [g, `${g} son las gallinas. Se preguntan los conejos: ${c}.`],
        [c + 1, `Con ${c + 1} conejos y ${g - 1} gallinas habría ${patas + 2} patas. Hay ${c} conejos.`],
      ],
    ];
  }
  const a = int(rng, 2, 10);
  const ni = pick(rng, [2, 3, 4, 5, 6, 7, 8, 9, 10].filter((v) => v !== a));
  const total = a + ni;
  const plata = 3000 * a + 1000 * ni;
  return [
    `Entradas adulto ($3.000) y niño ($1.000): ${total} personas pagan $${money(plata)}: ¿cuántos adultos entraron?`,
    a,
    "Plantea la ecuación de personas y la de dinero para hallar cuántos adultos entraron.",
    `🪙 a + n = ${total} y 3a + n = ${plata / 1000}. Resta ambas: 2a = ${2 * a}.`,
    `2a = ${2 * a} → a = ${a} adultos (y ${ni} niños).`,
    [
      [ni, `${ni} son los niños. Se preguntan los adultos: ${a}.`],
      [a + 1, `Con ${a + 1} adultos y ${ni - 1} niños pagarían $${money(plata + 2000)}. Entraron ${a} adultos.`],
    ],
  ];
}

function dominioRecorrido(rng, level) {
  if (level === 0) {
    const a = int(rng, 2, 16);
    return [
      `f(x) = 1 / (x − ${a}): valor prohibido de x`,
      a,
      "¿Qué número NO pertenece al dominio porque hace cero el denominador?",
      `🚧 Iguala el denominador a cero: x − ${a} = 0.`,
      `Si x = ${a}, el denominador es ${a} − ${a} = 0: valor prohibido x = ${a}.`,
      [
        [-a, `Con x = −${a} queda −${2 * a} (sí existe). El denominador se anula en x = ${a}.`],
        [0, `Con x = 0 queda 1 / (−${a}), que sí existe. El cero ocurre en x = ${a}.`],
      ],
    ];
  }
  if (level === 1) {
    const [k, a] = [int(rng, 2, 9), int(rng, 2, 15)];
    return [
      `f(x) = ${k} / (x + ${a}): valor prohibido de x`,
      -a,
      "¿Qué valor de x queda fuera del dominio?",
      `🚧 Iguala el denominador a cero: x + ${a} = 0.`,
      `x + ${a} = 0 → x = −${a} hace cero el denominador.`,
      [
        [a, `Con x = ${a} queda ${2 * a} (no es cero). El denominador se anula en x = −${a}.`],
        [k, `${k} está en el numerador y no restringe el dominio. Mira el denominador: x = −${a}.`],
      ],
    ];
  }
  if (level === 2) {
    const a = int(rng, 2, 16);
    return [
      `g(x) = √(x − ${a}): menor valor de x en el dominio`,
      a,
      "¿Cuál es el valor mínimo de x para que la raíz cuadrada sea un número real?",
      `🚧 Lo de adentro de la raíz debe ser mayor o igual que 0: x − ${a} ≥ 0.`,
      `x − ${a} ≥ 0 → x ≥ ${a}: el menor valor permitido es ${a}.`,
      [
        [-a, `Con x = −${a} queda √(−${2 * a}), que no es real. El mínimo es x = ${a}.`],
        [0, `Con x = 0 queda √(−${a}), que no es real. Debe ser x ≥ ${a}.`],
      ],
    ];
  }
  const c = int(rng, 2, 18);
  return [
    `h(x) = x² + ${c}: menor valor del recorrido (y del dominio de h⁻¹)`,
    c,
    "Como x² ≥ 0 siempre, ¿cuál es el menor valor de salida que produce h(x)?",
    `🚧 El mínimo de x² es 0 (en x = 0), así que el mínimo de x² + ${c} es 0 + ${c}.`,
    `h(x) ≥ ${c} para todo x: el recorrido (y dominio de h⁻¹) parte en ${c}.`,
    [
      [0, `0 es el valor de x donde ocurre el mínimo, pero la salida es h(0) = 0² + ${c} = ${c}.`],
      [c + 1, `Con x = 0 se obtiene ${c}, que es menor que ${c + 1}.`],
    ],
  ];
}

function problemasEdades(rng, level) {
  if (level === 0) {
    const d = int(rng, 2, 12);
    const x = int(rng, 5, 22);
    const sum = 2 * x + d;
    return [
      `Hoy Sofía tiene ${d} años más que Pedro y sus edades suman ${sum}: ¿edad actual de Pedro?`,
      x,
      "Plantea la ecuación con x = edad actual de Pedro y resuelve.",
      `⏳ Pedro tiene x y Sofía tiene x + ${d}: x + (x + ${d}) = ${sum}.`,
      `2x + ${d} = ${sum} → 2x = ${2 * x} → x = ${x} años (Sofía tiene ${x + d}).`,
      [
        [x + d, `${x + d} es la edad de Sofía. Se pregunta la edad de Pedro: ${x} años.`],
        [Math.floor(sum / 2), `Como Sofía tiene ${d} años más, las edades no son iguales: Pedro tiene ${x} y Sofía ${x + d}.`],
      ],
    ];
  }
  if (level === 1) {
    const k = int(rng, 3, 18);
    return [
      `Hoy Ana tiene el triple de la edad de Luis; en ${k} años Ana tendrá el doble: ¿edad actual de Luis?`,
      k,
      `Usa x para la edad actual de Luis (Ana tiene 3x) y suma ${k} años a ambos.`,
      `⏳ En ${k} años: Luis tendrá x + ${k} y Ana 3x + ${k}. Ecuación: 3x + ${k} = 2(x + ${k}).`,
      `3x + ${k} = 2x + ${2 * k} → x = ${k} años (Ana tiene ${3 * k}).`,
      [
        [3 * k, `${3 * k} es la edad actual de Ana. Se pregunta la edad actual de Luis: ${k} años.`],
        [2 * k, `${2 * k} es la edad futura de Luis en ${k} años. Hoy tiene ${k} años.`],
      ],
    ];
  }
  if (level === 2) {
    const h = int(rng, 4, 15);
    const k = int(rng, 5, 24);
    const p = 2 * h + k;
    return [
      `Hoy un padre tiene ${p} años y su hijo ${h}: ¿en cuántos años el padre tendrá el doble de la edad del hijo?`,
      k,
      `Suma k años a ambos (${p} + k y ${h} + k) y resuelve ${p} + k = 2(${h} + k).`,
      `⏳ Plantea ${p} + k = 2(${h} + k) = ${2 * h} + 2k.`,
      `${p} − ${2 * h} = k → k = ${k} años (tendrán ${p + k} y ${h + k}).`,
      [
        [h + k, `${h + k} es la edad futura del hijo. Los años que deben pasar son ${k}.`],
        [p - h, `${p - h} es la diferencia de edad entre ambos. Deben pasar ${k} años.`],
      ],
    ];
  }
  const t = int(rng, 2, 9);
  const k = int(rng, 5, 16);
  const sum = 3 * k + 2 * t;
  return [
    `Hace ${t} años Camila tenía el doble de la edad de Diego; hoy sus edades suman ${sum}: ¿edad actual de Diego?`,
    k + t,
    `Si hace ${t} años tenían 2k y k, hoy tienen 2k + ${t} y k + ${t} y suman ${sum}.`,
    `⏳ (2k + ${t}) + (k + ${t}) = ${sum} → 3k + ${2 * t} = ${sum} → k = ${k} (hace ${t} años). Hoy Diego tiene k + ${t}.`,
    `k = ${k} hace ${t} años, así que hoy Diego tiene ${k} + ${t} = ${k + t} años (y Camila ${2 * k + t}).`,
    [
      [k, `${k} es la edad que tenía Diego hace ${t} años. Hoy tiene ${k} + ${t} = ${k + t} años.`],
      [2 * k + t, `${2 * k + t} es la edad actual de Camila. Diego tiene ${k + t} años.`],
    ],
  ];
}

function areasSombreadas(rng, level) {
  if (level === 0) {
    const w = int(rng, 8, 18);
    const h = int(rng, 6, 12);
    const s = int(rng, 2, Math.min(h - 1, 7));
    const ans = w * h - s * s;
    return [
      `Rectángulo de ${w} cm por ${h} cm con un cuadrado blanco de lado ${s} cm adentro: área sombreada`,
      ans,
      "Calcula el área sombreada restando el hueco al rectángulo, en cm².",
      `✂️ Rectángulo: ${w} · ${h} = ${w * h}. Cuadrado blanco: ${s}² = ${s * s}. Resta ${w * h} − ${s * s}.`,
      `${w * h} − ${s * s} = ${ans} cm².`,
      [
        [w * h + s * s, `Sumaste las áreas en vez de restar el hueco blanco: ${w * h} − ${s * s} = ${ans} cm².`],
        [w * h - s, `Restaste el lado (${s}) en vez del área del cuadrado (${s * s}): ${ans} cm².`],
      ],
    ];
  }
  if (level === 1) {
    const w = 2 * int(rng, 4, 10);
    const h = int(rng, 6, 14);
    const th = int(rng, 2, h - 1);
    const tri = (w * th) / 2;
    const ans = w * h - tri;
    return [
      `Rectángulo de ${w} cm por ${h} cm menos triángulo de base ${w} cm y altura ${th} cm: área sombreada`,
      ans,
      "Calcula el área que queda tras recortar el triángulo, en cm².",
      `✂️ Rectángulo: ${w} · ${h} = ${w * h}. Triángulo: ${w} · ${th} ÷ 2 = ${tri}. Resta ${w * h} − ${tri}.`,
      `${w * h} − ${tri} = ${ans} cm².`,
      [
        [w * h - w * th, `No dividiste por 2 el área del triángulo (restaste ${w * th} en vez de ${tri}): ${ans} cm².`],
        [w * h + tri, `Sumaste ambas áreas en vez de restar el triángulo blanco: ${ans} cm².`],
      ],
    ];
  }
  if (level === 2) {
    const r = int(rng, 2, 12);
    const L = 2 * r;
    const sq = L * L;
    const circ = cents(PI * r * r);
    const ans = cents(sq - circ);
    return [
      `Cuadrado de lado ${L} cm con círculo inscrito de radio ${r} cm adentro: área de las esquinas sombreadas (π = 3,14)`,
      ans,
      "Calcula el área que sobra fuera del círculo, en cm². Usa π = 3,14.",
      `✂️ Cuadrado: ${L}² = ${sq}. Círculo: 3,14 · ${r}² = ${dec(circ)}. Resta ${sq} − ${dec(circ)}.`,
      `${sq} − ${dec(circ)} = ${dec(ans)} cm².`,
      [
        [circ, `${dec(circ)} cm² es el área del círculo blanco. Las esquinas sombreadas son ${sq} − ${dec(circ)} = ${dec(ans)} cm².`],
        [cents(sq - 2 * PI * r), `Restaste el perímetro del círculo en vez de su área: ${dec(ans)} cm².`],
      ],
    ];
  }
  const r = int(rng, 2, 7);
  const R = r + int(rng, 2, 6);
  const diff = R * R - r * r;
  const ans = cents(PI * diff);
  return [
    `Corona circular de radio mayor R = ${R} cm y radio menor r = ${r} cm: área sombreada (π = 3,14)`,
    ans,
    "Calcula el área del anillo (círculo grande menos círculo chico) en cm². Usa π = 3,14.",
    `✂️ Usa π · (R² − r²) = 3,14 · (${R * R} − ${r * r}) = 3,14 · ${diff}.`,
    `3,14 · ${diff} = ${dec(ans)} cm².`,
    [
      [cents(PI * (R - r) * (R - r)), `Calculaste π · (${R} − ${r})² en vez de π · (${R}² − ${r}²) = ${dec(ans)} cm².`],
      [cents(PI * R * R), `${dec(cents(PI * R * R))} es el círculo grande completo; falta restar el hueco de radio ${r}: ${dec(ans)} cm².`],
    ],
  ];
}

function ecuacionesLogaritmicas(rng, level) {
  const bases = [
    [2, "₂", [3, 4, 5, 6]],
    [3, "₃", [2, 3, 4]],
    [4, "₄", [2, 3]],
    [5, "₅", [2, 3]],
  ];
  if (level === 0) {
    const [b, sub, exps] = pick(rng, bases);
    const e = pick(rng, exps);
    const ans = b ** e;
    return [
      `log${sub}(x) = ${e}`,
      ans,
      "Pasa el logaritmo a potencia y encuentra x.",
      `🔓 log${sub}(x) = ${e} significa x = ${b}^${e}.`,
      `x = ${b}^${e} = ${ans}.`,
      [
        [b * e, `Multiplicaste ${b} · ${e} = ${b * e}. La base ${b} se eleva a ${e}: ${ans}.`],
        [e ** b, `Invertiste base y exponente (${e}^${b}): la base es ${b}, así que x = ${ans}.`],
      ],
    ];
  }
  if (level === 1) {
    const [b, sub, exps] = pick(rng, bases.slice(0, 3));
    const e = pick(rng, exps);
    const p = b ** e;
    const a = int(rng, 2, Math.min(9, p - 2));
    const x = p - a;
    return [
      `log${sub}(x + ${a}) = ${e}`,
      x,
      "Libera el paréntesis pasando a potencia y despeja x.",
      `🔓 x + ${a} = ${b}^${e} = ${p}. Ahora resta ${a}.`,
      `x + ${a} = ${p} → x = ${x}.`,
      [
        [p, `${p} es el valor de x + ${a}. Falta restar ${a}: x = ${x}.`],
        [p + a, `Sumaste ${a} en vez de restar ${a}: x = ${p} − ${a} = ${x}.`],
      ],
    ];
  }
  if (level === 2) {
    const [b, sub, exps] = pick(rng, [
      [2, "₂", [3, 4, 5]],
      [3, "₃", [2, 3]],
    ]);
    const e = pick(rng, exps);
    const p = b ** e;
    const m = pick(rng, [2, 3]);
    const x = Math.ceil((p + 1) / m) + int(rng, 0, 4);
    const a = m * x - p;
    return [
      `log${sub}(${m}x − ${a}) = ${e}`,
      x,
      `Pasa a potencia de base ${b} y despeja x.`,
      `🔓 ${m}x − ${a} = ${b}^${e} = ${p}. Suma ${a} y divide por ${m}.`,
      `${m}x = ${p + a} → x = ${x}.`,
      [
        [p + a, `${p + a} es el valor de ${m}x. Falta dividir por ${m}: x = ${x}.`],
        [Math.max(1, x - a), `Cuidado con los signos al despejar: ${m}x = ${p} + ${a} = ${p + a} → x = ${x}.`],
      ],
    ];
  }
  const k = int(rng, 2, 9);
  const x = int(rng, 3, 15);
  const prod = k * x;
  return [
    `log(x) + log(${k}) = log(${prod})`,
    x,
    "Junta la suma de logaritmos en un solo producto y despeja x.",
    `🔓 log(x) + log(${k}) = log(${k}x). Como los dos lados tienen log, ${k}x = ${prod}.`,
    `${k}x = ${prod} → x = ${x}.`,
    [
      [prod - k, `Restaste ${prod} − ${k}. La suma de logaritmos es multiplicación: ${k}x = ${prod} → x = ${x}.`],
      [prod * k, `Multiplicaste ${prod} · ${k} en vez de dividir: x = ${x}.`],
    ],
  ];
}

function ecuacionesValorAbsoluto(rng, level) {
  if (level === 0) {
    const a = int(rng, 2, 12);
    const c = int(rng, 3, 14);
    const ans = a + c;
    return [
      `|x − ${a}| = ${c}: solución mayor`,
      ans,
      `Abre los dos casos de |x − ${a}| = ${c} y escribe la solución mayor.`,
      `↔️ Caso 1: x − ${a} = ${c} → x = ${ans}. Caso 2: x − ${a} = −${c} → x = ${num(a - c)}.`,
      `Las soluciones son ${ans} y ${num(a - c)}; la mayor es ${ans}.`,
      [
        [a - c, `${num(a - c)} es la solución menor. Se pide la mayor: ${ans}.`],
        [Math.abs(c - a), `Restaste en vez de sumar ${a}: x = ${c} + ${a} = ${ans}.`],
      ],
    ];
  }
  if (level === 1) {
    const a = int(rng, 2, 10);
    const c = a + int(rng, 2, 10);
    const ans = a - c;
    return [
      `|x − ${a}| = ${c}: solución menor`,
      ans,
      `Usa el camino negativo (x − ${a} = −${c}) y escribe la solución menor.`,
      `↔️ Plantea x − ${a} = −${c} y suma ${a} en ambos lados.`,
      `x = −${c} + ${a} = ${num(ans)}.`,
      [
        [-c - a, `Restaste ${a} en vez de sumar ${a}: −${c} + ${a} = ${num(ans)}.`],
        [a + c, `${a + c} es la solución mayor. La menor es ${num(ans)}.`],
      ],
    ];
  }
  if (level === 2) {
    const a = int(rng, 2, 11);
    const c = int(rng, 3, 14);
    const ans = -c - a;
    return [
      `|x + ${a}| = ${c}: solución menor`,
      ans,
      "Abre los dos caminos y escribe la solución menor.",
      `↔️ Caso 1: x + ${a} = ${c} → x = ${num(c - a)}. Caso 2: x + ${a} = −${c} → x = ${num(ans)}.`,
      `x = −${c} − ${a} = ${num(ans)} es la solución menor.`,
      [
        [c - a, `${num(c - a)} es la solución mayor. La menor sale de x + ${a} = −${c} → ${num(ans)}.`],
        [-c + a, `Sumaste ${a} en vez de restar ${a}: −${c} − ${a} = ${num(ans)}.`],
      ],
    ];
  }
  const b = pick(rng, [1, 3, 5, 7]);
  const x = int(rng, 5, 13);
  const c = 2 * x - b;
  const x2 = (b - c) / 2;
  return [
    `|2x − ${b}| = ${c}: solución mayor`,
    x,
    `Resuelve los dos casos de |2x − ${b}| = ${c} y escribe la solución mayor.`,
    `↔️ Caso 1: 2x − ${b} = ${c} → 2x = ${c + b} → x = ${x}. Caso 2: 2x − ${b} = −${c} → x = ${num(x2)}.`,
    `Las soluciones son ${x} y ${num(x2)}; la mayor es ${x}.`,
    [
      [x2, `${num(x2)} es la solución menor. Se pide la mayor: ${x}.`],
      [c + b, `${c + b} es el valor de 2x. Falta dividir por 2: x = ${x}.`],
    ],
  ];
}

function ecuacionesTrigonometricas(rng, level) {
  const cases = [
    ["sen", 0.5, 30, "sen 30° = 0,5"],
    ["cos", 0.5, 60, "cos 60° = 0,5"],
    ["tan", 1, 45, "tan 45° = 1"],
  ];
  if (level === 0) {
    const [fn, ratio, ang, note] = pick(rng, cases);
    const k = pick(rng, [2, 4, 6, 8, 10]);
    const rhs = k * ratio;
    return [
      `${k} · ${fn} x = ${rhs} (x en [0°, 90°]): ¿valor de x en grados?`,
      ang,
      `Despeja ${fn} x e identifica el ángulo agudo en grados.`,
      `🌊 Divide por ${k}: ${fn} x = ${dec(ratio)}.`,
      `${note} → x = ${ang}°.`,
      [
        [90 - ang === ang ? 90 : 90 - ang, `Revisa cuál razón es: ${note}, así que x = ${ang}°.`],
        [45 === ang ? 60 : 45, `Recuerda los ángulos notables: ${note}.`],
      ],
    ];
  }
  if (level === 1) {
    const [fn, ratio, ang, note] = pick(rng, cases);
    const k = pick(rng, [2, 4, 6, 8, 10, 12]);
    const rhs = k * ratio;
    return [
      `${k} · ${fn} x − ${rhs} = 0 (x en [0°, 90°]): ¿valor de x en grados?`,
      ang,
      `Despeja ${fn} x y encuentra el ángulo agudo en grados.`,
      `🌊 ${k} · ${fn} x = ${rhs} → ${fn} x = ${dec(ratio)}.`,
      `${note} → x = ${ang}°.`,
      [
        [90 - ang === ang ? 90 : 90 - ang, `Cuidado al confundir seno y coseno: ${note} → x = ${ang}°.`],
        [ang * 2, `El ángulo agudo en [0°, 90°] es ${ang}°, no ${ang * 2}°.`],
      ],
    ];
  }
  if (level === 2) {
    const k = pick(rng, [2, 4, 6, 8, 10]);
    const variant = pick(rng, [
      [`${k} · sen x = ${k / 2}: segunda solución en [90°, 180°] en grados`, 150, 30, "180° − 30° = 150°", 120],
      [`${k} · cos x = ${k / 2}: segunda solución en [270°, 360°] en grados`, 300, 60, "360° − 60° = 300°", 330],
      [`${k} · tan x = ${k}: segunda solución en [180°, 270°] en grados`, 225, 45, "180° + 45° = 225°", 135],
    ]);
    return [
      variant[0],
      variant[1],
      "Despeja la razón trigonométrica y usa la simetría en la vuelta completa.",
      `🌊 En [0°, 90°] el ángulo base es ${variant[2]}°. Aplica simetría: ${variant[3]}.`,
      `${variant[3]}.`,
      [
        [variant[2], `${variant[2]}° está en el primer cuadrante. En el tramo pedido da ${variant[1]}°.`],
        [variant[4], `Revisa el ángulo base (${variant[2]}°): ${variant[3]}.`],
      ],
    ];
  }
  const [fn, ratio, ang, note] = pick(rng, cases);
  const k = pick(rng, [2, 4, 6, 8]);
  const b = int(rng, 1, 9);
  const rhs = k * ratio;
  return [
    `${k} · ${fn} x + ${b} = ${b + rhs} (x en [0°, 90°]): ¿valor de x en grados?`,
    ang,
    `Resta ${b}, despeja ${fn} x e identifica el ángulo en grados.`,
    `🌊 ${k} · ${fn} x = ${rhs} → ${fn} x = ${dec(ratio)}.`,
    `${note} → x = ${ang}°.`,
    [
      [90 - ang === ang ? 90 : 90 - ang, `${note}, así que x = ${ang}°.`],
      [rhs, `${rhs} es el resultado de restar ${b}, no el ángulo en grados: x = ${ang}°.`],
    ],
  ];
}

function sistemas3x3(rng, level) {
  if (level === 0) {
    const [x, y, z] = [int(rng, 2, 12), int(rng, 2, 12), int(rng, 2, 10)];
    return [
      `z = ${z} ; y + z = ${y + z} ; x + y + z = ${x + y + z}: ¿cuánto vale x?`,
      x,
      `Sube la escalera reemplazando desde z = ${z} para encontrar x.`,
      `🪜 Como y + z = ${y + z}, reemplaza directo en x + (y + z) = ${x + y + z}.`,
      `x + ${y + z} = ${x + y + z} → x = ${x} (y = ${y}, z = ${z}).`,
      [
        [y, `${y} es el valor de y (${y + z} − ${z}). Se pregunta x: ${x}.`],
        [x + y, `Restaste solo z (${z}), pero faltó restar y (${y}): x = ${x}.`],
      ],
    ];
  }
  if (level === 1) {
    const [m, x, y, z] = [pick(rng, [2, 3]), int(rng, 2, 8), int(rng, 2, 10), int(rng, 2, 11)];
    return [
      `x = ${x} ; ${m}x + y = ${m * x + y} ; x + y + z = ${x + y + z}: ¿cuánto vale z?`,
      z,
      `Halla primero y usando x = ${x}, y luego reemplaza ambos para hallar z.`,
      `🪜 ${m}(${x}) + y = ${m * x + y} → y = ${y}. Luego ${x} + ${y} + z = ${x + y + z}.`,
      `${x + y} + z = ${x + y + z} → z = ${z}.`,
      [
        [y, `${y} es el valor de y. Reemplaza x = ${x} e y = ${y} en la tercera: z = ${z}.`],
        [y + z, `Restaste solo x sin restar y = ${y}: z = ${z}.`],
      ],
    ];
  }
  if (level === 2) {
    const [x, y, z] = [int(rng, 2, 11), int(rng, 2, 11), int(rng, 2, 11)];
    const [s1, s2, s3] = [x + y, y + z, x + z];
    const sum = x + y + z;
    return [
      `x + y = ${s1} ; y + z = ${s2} ; x + z = ${s3}: ¿cuánto vale x + y + z?`,
      sum,
      "Suma las tres ecuaciones juntas y divide por 2.",
      `🪜 Al sumar las tres aparece 2(x + y + z) = ${s1} + ${s2} + ${s3} = ${2 * sum}.`,
      `2(x + y + z) = ${2 * sum} → x + y + z = ${sum}.`,
      [
        [2 * sum, `${2 * sum} es el doble de la suma (2x + 2y + 2z). Divide por 2: ${sum}.`],
        [Math.round((2 * sum) / 3), `Cada letra aparece 2 veces (no 3): divide por 2 → ${sum}.`],
      ],
    ];
  }
  const [x, y, z] = [int(rng, 2, 11), int(rng, 3, 12), int(rng, 2, 11)];
  const [s1, s2, s3] = [x + y, y + z, x + z];
  const sum = x + y + z;
  const [ask, ans, pairLabel, pairVal] = pick(rng, [
    ["x", x, "y + z", s2],
    ["y", y, "x + z", s3],
    ["z", z, "x + y", s1],
  ]);
  return [
    `x + y = ${s1} ; y + z = ${s2} ; x + z = ${s3}: ¿cuánto vale ${ask}?`,
    ans,
    `Halla primero x + y + z sumando las tres ecuaciones y luego resta ${pairLabel} = ${pairVal}.`,
    `🪜 2(x + y + z) = ${2 * sum} → x + y + z = ${sum}. Ahora resta ${pairLabel} = ${pairVal}.`,
    `${ask} = ${sum} − ${pairVal} = ${ans}.`,
    [
      [sum, `${sum} es x + y + z. Resta ${pairLabel} = ${pairVal} para despejar ${ask} = ${ans}.`],
      [pairVal, `${pairVal} es ${pairLabel}, no ${ask}. Resta ${sum} − ${pairVal} = ${ans}.`],
    ],
  ];
}

function inecuacionesExponenciales(rng, level) {
  const pool = [
    [2, [3, 4, 5, 6, 7]],
    [3, [2, 3, 4]],
    [4, [2, 3]],
    [5, [2, 3]],
  ];
  if (level === 0) {
    const [b, exps] = pick(rng, pool);
    const e = pick(rng, exps);
    const val = b ** e;
    return [
      `${b}ˣ > ${val}: menor número entero que cumple`,
      e + 1,
      "Iguala las bases y escribe el menor entero estrictamente mayor que el borde.",
      `📈 ${val} = ${b}^${e}. Como la base ${b} > 1, se mantiene el signo: x > ${e}.`,
      `x > ${e}: el menor entero que cumple es ${e + 1}.`,
      [
        [e, `Con x = ${e} da justo ${val} (no es mayor). El menor entero es ${e + 1}.`],
        [e - 1, `${b}^${e - 1} es menor que ${val}. Como x > ${e}, el menor entero es ${e + 1}.`],
      ],
    ];
  }
  if (level === 1) {
    const [b, exps] = pick(rng, pool);
    const e = pick(rng, exps);
    const val = b ** e;
    return [
      `${b}ˣ ≤ ${val}: mayor número entero que cumple`,
      e,
      `Iguala las bases en base ${b} y escribe el mayor entero que cumple.`,
      `📈 ${val} = ${b}^${e}. Como la base ${b} > 1, se mantiene el signo: x ≤ ${e}.`,
      `x ≤ ${e}: como incluye el igual, el mayor entero es ${e}.`,
      [
        [e - 1, `El signo ≤ incluye el igual: ${b}^${e} = ${val} sí cumple, así que el mayor entero es ${e}.`],
        [e + 1, `${b}^${e + 1} se pasa de ${val}. El mayor entero es ${e}.`],
      ],
    ];
  }
  if (level === 2) {
    const [b, exps] = pick(rng, [
      [2, [4, 5, 6, 7, 8]],
      [3, [3, 4, 5]],
    ]);
    const e = pick(rng, exps);
    const a = int(rng, 1, e - 1);
    const val = b ** e;
    const ans = e - a + 1;
    return [
      `${b}^(x + ${a}) > ${val}: menor número entero que cumple`,
      ans,
      `Reescribe ${val} en base ${b}, baja la desigualdad y halla el menor entero.`,
      `📈 ${val} = ${b}^${e} → x + ${a} > ${e} → x > ${e - a}.`,
      `x > ${e - a}: el menor entero que cumple es ${ans}.`,
      [
        [e - a, `Con x = ${e - a} da justo ${val} (no es estrictamente mayor). El menor entero es ${ans}.`],
        [e + a + 1, `Para despejar x + ${a} > ${e} se resta ${a}, no se suma: x > ${e - a} → ${ans}.`],
      ],
    ];
  }
  const [b, exps] = pick(rng, [
    [2, [2, 3, 4, 5, 6]],
    [3, [2, 3, 4]],
    [4, [2, 3]],
    [5, [2, 3]],
  ]);
  const e = pick(rng, exps);
  const strict = rng() < 0.5;
  const val = b ** e;
  const ans = strict ? e - 1 : e;
  return [
    `(1/${b})ˣ ${strict ? ">" : "≥"} 1/${val}: mayor número entero que cumple`,
    ans,
    `Atento a la base 1/${b} (entre 0 y 1): iguala bases, invierte el signo y escribe el mayor entero.`,
    `📉 1/${val} = (1/${b})^${e}. Como 0 < 1/${b} < 1, el signo se da vuelta: x ${strict ? "<" : "≤"} ${e}.`,
    `x ${strict ? "<" : "≤"} ${e}: el mayor entero que cumple es ${ans}.`,
    [
      [e + 1, `Olvidaste invertir el signo con base 1/${b}: con x = ${e + 1} la fracción es MENOR que 1/${val}. Respuesta: ${ans}.`],
      [strict ? e : e - 1, strict ? `Con x = ${e} da igualdad (no es >): el mayor entero es ${ans}.` : `Con ≥ el borde x = ${e} sí está incluido: ${ans}.`],
    ],
  ];
}

function problemas(rng, level) {
  if (level === 0) {
    const [m, word] = pick(rng, [[2, "doble"], [3, "triple"], [4, "cuádruple"]]);
    const b = int(rng, 2, 12);
    const x = int(rng, 3, 15);
    const res = m * x + b;
    return [
      `El ${word} de un número aumentado en ${b} es ${res}`,
      x,
      "¿Cuál es el número? Escribe la ecuación en tu cuaderno y resuélvela.",
      `x es el número: ${m}x + ${b} = ${res}. Resta ${b} y luego divide por ${m}.`,
      `${m}x + ${b} = ${res} → ${m}x = ${m * x} → x = ${x}.`,
      [
        [m * x, `Ese es ${m}x. Falta dividir entre ${m}: x = ${x}.`],
        [Math.round((res + b) / m), `Para deshacer «aumentado en ${b}» se resta ${b}: ${m}x = ${m * x} y x = ${x}.`],
      ],
    ];
  }
  if (level === 1) {
    const [m, word] = pick(rng, [[2, "doble"], [3, "triple"], [4, "cuádruple"]]);
    const b = int(rng, 2, 11);
    const x = int(rng, Math.ceil((b + 2) / m) + 1, 15);
    const res = m * x - b;
    return [
      `El ${word} de un número disminuido en ${b} es ${res}`,
      x,
      "¿Cuál es el número? Escribe la ecuación en tu cuaderno y resuélvela.",
      `x es el número: ${m}x − ${b} = ${res}. Suma ${b} y luego divide por ${m}.`,
      `${m}x − ${b} = ${res} → ${m}x = ${m * x} → x = ${x}.`,
      [
        [m * x, `Ese es ${m}x. Falta dividir entre ${m}: x = ${x}.`],
        [Math.max(1, Math.round((res - b) / m)), `Para deshacer «disminuido en ${b}» se suma ${b}: ${m}x = ${m * x} y x = ${x}.`],
      ],
    ];
  }
  if (level === 2) {
    const a2 = int(rng, 2, 6);
    const diff = int(rng, 2, 5);
    const a1 = a2 + diff;
    const x = int(rng, 3, 14);
    const b1 = int(rng, 5, 25);
    const b2 = b1 + diff * x;
    return [
      `Plan A: $${a1} por hora + $${b1}; Plan B: $${a2} por hora + $${b2}`,
      x,
      "Dos servicios cobran lo mismo después de x horas. ¿Cuántas horas x igualan el costo?",
      `Traduce: ${a1}x + ${b1} = ${a2}x + ${b2}. Resta ${a2}x y resta ${b1}: ${diff}x = ${diff * x}.`,
      `${a1}x + ${b1} = ${a2}x + ${b2} → ${diff}x = ${diff * x} → x = ${x} horas.`,
      [
        [diff * x, `Ese es el valor de ${diff}x. Falta dividir por ${diff}: x = ${x} horas.`],
        [x + 1, `Comprueba: Plan A cobra ${a1 * x + b1} y Plan B cobra ${a2 * x + b2} a las ${x} horas.`],
      ],
    ];
  }
  const a2 = int(rng, 2, 5);
  const diff = int(rng, 2, 4);
  const a1 = a2 + diff;
  const x = int(rng, 6, 18);
  const b1 = int(rng, 4, Math.min(16, diff * x - 4));
  const b2 = diff * x - b1;
  return [
    `${a1} paquetes − ${b1} g equilibran ${a2} paquetes + ${b2} g`,
    x,
    `En una balanza, ${a1} paquetes iguales menos ${b1} gramos equilibran a ${a2} paquetes más ${b2} gramos. ¿Cuánto pesa cada paquete x?`,
    `Traduce: ${a1}x − ${b1} = ${a2}x + ${b2}. Agrupa: ${diff}x = ${b2} + ${b1}.`,
    `${a1}x − ${b1} = ${a2}x + ${b2} → ${diff}x = ${diff * x} → x = ${x} g.`,
    [
      [diff * x, `Ese es el peso de ${diff} paquetes. Cada uno pesa ${diff * x} ÷ ${diff} = ${x} g.`],
      [Math.max(1, Math.round(Math.abs(b2 - b1) / diff)), `Para deshacer «− ${b1}» se suma ${b1}: ${diff}x = ${diff * x} y x = ${x} g.`],
    ],
  ];
}

function circulos(rng, level) {
  if (level === 0) {
    const r = int(rng, 2, 24);
    return [
      `Radio: ${r} cm`,
      2 * r,
      "¿Cuánto mide el diámetro en cm?",
      "El diámetro son dos radios: multiplica por 2.",
      `2 · ${r} = ${2 * r} cm.`,
      [
        [r / 2, `Dividiste por 2. El diámetro es el doble del radio: 2 · ${r} = ${2 * r} cm.`],
        [r + 2, `Sumaste 2 en vez de multiplicar por 2: 2 · ${r} = ${2 * r} cm.`],
      ],
    ];
  }
  if (level === 1) {
    const r = int(rng, 3, 24);
    const d = 2 * r;
    return [
      `Diámetro: ${d} cm`,
      r,
      "¿Cuánto mide el radio en cm?",
      "El radio es la mitad del diámetro: divide por 2.",
      `${d} ÷ 2 = ${r} cm.`,
      [
        [2 * d, `Multiplicaste por 2. El radio es la mitad del diámetro: ${d} ÷ 2 = ${r} cm.`],
        [d - 2, `Restaste 2 en vez de dividir por 2: ${d} ÷ 2 = ${r} cm.`],
      ],
    ];
  }
  if (level === 2) {
    const r = int(rng, 2, 15);
    const ans = cents(2 * PI * r);
    return [
      `Una rueda tiene radio ${r} cm. Usa π = 3,14.`,
      ans,
      "Calcula su perímetro en cm.",
      "Aplica 2 · π · r.",
      `2 · 3,14 · ${r} = ${dec(ans)} cm.`,
      [
        [cents(PI * r), `Te faltó multiplicar por 2: el perímetro es 2 · π · r = ${dec(ans)} cm.`],
        [cents(PI * r * r), `Ese es el área (π · r²). El perímetro es 2 · π · r = ${dec(ans)} cm.`],
      ],
    ];
  }
  const r = int(rng, 2, 12);
  const ans = cents(PI * r * r);
  if (rng() < 0.5) {
    return [
      `Un jardín circular tiene radio ${r} m. Usa π = 3,14.`,
      ans,
      "Calcula su área en m².",
      "Eleva el radio al cuadrado antes de multiplicar por π: π · r².",
      `3,14 · ${r}² = 3,14 · ${r * r} = ${dec(ans)} m².`,
      [
        [cents(2 * PI * r), `Usaste 2 · π · r (perímetro). El área es π · r² = ${dec(ans)} m².`],
        [cents(PI * r), `Falta elevar el radio al cuadrado (${r}² = ${r * r}): ${dec(ans)} m².`],
      ],
    ];
  }
  const d = 2 * r;
  return [
    `Una mesa circular tiene diámetro ${d} dm. Usa π = 3,14.`,
    ans,
    "Calcula el área en dm².",
    `Primero halla el radio (${d} ÷ 2 = ${r}) y luego calcula π · r².`,
    `r = ${r}; 3,14 · ${r}² = ${dec(ans)} dm².`,
    [
      [cents(PI * d * d), `Usaste el diámetro (${d}) en vez del radio (${r}): el área es 3,14 · ${r}² = ${dec(ans)} dm².`],
      [cents(PI * d), `Ese es el perímetro (π · d). El área es π · r² = ${dec(ans)} dm².`],
    ],
  ];
}

function probabilidadExperimental(rng, level) {
  if (level === 0) {
    const [total, step] = pick(rng, [[20, 1], [25, 1], [40, 2], [50, 1], [100, 1]]);
    const k = step * int(rng, Math.ceil((total * 0.2) / step), Math.floor((total * 0.8) / step));
    const ans = cents(k / total);
    return [
      `En ${total} lanzamientos de moneda se obtienen ${k} caras.`,
      ans,
      "Calcula la frecuencia relativa de cara como decimal o fracción.",
      `Divide los casos favorables (${k}) por el total de lanzamientos (${total}).`,
      `${k} ÷ ${total} = ${dec(ans)}.`,
      [
        [cents((total - k) / total), `Calculaste la frecuencia de sellos (${total - k}/${total}). Para caras es ${k}/${total} = ${dec(ans)}.`],
        [Math.round(ans * 100), `Ese es el porcentaje (${Math.round(ans * 100)} %). Como decimal es ${dec(ans)}.`],
      ],
    ];
  }
  if (level === 1) {
    const [total, step] = pick(rng, [[20, 1], [25, 1], [40, 2], [50, 1]]);
    const k = step * int(rng, Math.ceil((total * 0.15) / step), Math.floor((total * 0.85) / step));
    const pct = Math.round((k * 100) / total);
    return [
      `En ${total} giros de una ruleta, ${k} terminan en azul.`,
      pct,
      "¿Qué porcentaje de los giros terminó en azul? Escribe sin %.",
      `Calcula (${k} ÷ ${total}) · 100.`,
      `${k} ÷ ${total} = ${dec(cents(k / total))} = ${pct} %.`,
      [
        [cents(k / total), `Ese es el decimal; para porcentaje multiplica por 100: ${pct}.`],
        [100 - pct, `${100 - pct} % es el resto de los giros. En azul terminó el ${pct} %.`],
      ],
    ];
  }
  if (level === 2) {
    const [total, step] = pick(rng, [[20, 1], [40, 2], [50, 1], [100, 1]]);
    const k = step * int(rng, Math.max(1, Math.ceil((total * 0.08) / step)), Math.floor((total * 0.35) / step));
    const ans = cents(k / total);
    return [
      `En ${total} lanzamientos de dado, ${k} muestran un seis.`,
      ans,
      "Estima la probabilidad de seis usando estos datos.",
      `Divide las veces que salió seis (${k}) por el total de lanzamientos (${total}).`,
      `${k} ÷ ${total} = ${dec(ans)}.`,
      [
        [Math.round(ans * 100), `Ese es el porcentaje. Como decimal: ${dec(ans)}.`],
        [cents(total / k), `Dividiste al revés: es casos favorables ÷ total = ${k} ÷ ${total} = ${dec(ans)}.`],
      ],
    ];
  }
  const [total, step] = pick(rng, [[20, 1], [25, 1], [40, 2], [50, 1]]);
  const a = step * int(rng, Math.ceil((total * 0.16) / step), Math.floor((total * 0.56) / step));
  const r = int(rng, 3, total - a - 3);
  const v = total - a - r;
  const ans = cents(a / total);
  return [
    `Se registran ${r} rojas, ${a} azules y ${v} verdes en una bolsa con reposición.`,
    ans,
    "Estima la probabilidad de azul como decimal o fracción.",
    `Suma los resultados para obtener el total (${r} + ${a} + ${v} = ${total}) y divide ${a} por ${total}.`,
    `Hay ${total} extracciones; ${a}/${total} = ${dec(ans)}.`,
    [
      [Math.round(ans * 100), `Ese es el porcentaje. Como decimal: ${dec(ans)}.`],
      [cents(r / total), `Calculaste la probabilidad de roja (${r}/${total}). Para azul es ${a}/${total} = ${dec(ans)}.`],
    ],
  ];
}

export const generators = {
  equations,
  enteros,
  semejantes,
  proporciones,
  signs,
  both,
  combinadas,
  racionales,
  potencias,
  funcion,
  notables,
  porcentajes,
  pitagoras,
  "jerarquia-mult": jerarquiaMult,
  "jerarquia-parentesis": jerarquiaParentesis,
  "jerarquia-enteros": jerarquiaEnteros,
  "jerarquia-potencias": jerarquiaPotencias,
  "base-valor-posicional": baseValorPosicional,
  "base-suma-resta": baseSumaResta,
  "base-multiplicar": baseMultiplicar,
  "base-dividir": baseDividir,
  "base-fracciones": baseFracciones,
  "base-decimales": baseDecimales,
  "multiplos-divisores": multiplosDivisores,
  "fracciones-suma": fraccionesSuma,
  "fracciones-mult": fraccionesMult,
  promedio,
  "area-triangulos": areaTriangulos,
  raices,
  volumen,
  combinatoria,
  "potencias-negativas": potenciasNegativas,
  sistemas,
  razones,
  "fracciones-mixtos": fraccionesMixtos,
  "decimales-mult": decimalesMult,
  patrones,
  expresiones,
  angulos,
  "area-superficie": areaSuperficie,
  graficos,
  "potencias-10": potencias10,
  inecuaciones,
  "angulos-poligonos": angulosPoligonos,
  "area-trapecio": areaTrapecio,
  "plano-cartesiano": planoCartesiano,
  frecuencias,
  "probabilidad-teorica": probabilidadTeorica,
  muestreo,
  "proporcion-inversa": proporcionInversa,
  "enteros-mult": enterosMult,
  "racionales-mult": racionalesMult,
  "variacion-porcentual": variacionPorcentual,
  "algebra-producto": algebraProducto,
  isometrias,
  cuartiles,
  "racionales-operatoria": racionalesOperatoria,
  "crecimiento-exponencial": crecimientoExponencial,
  "funcion-dos-variables": funcionDosVariables,
  "sectores-circulares": sectoresCirculares,
  cono,
  homotecia,
  tales,
  semejanza,
  "doble-entrada": dobleEntrada,
  "reglas-probabilidad": reglasProbabilidad,
  galton,
  "raices-simplificar": raicesSimplificar,
  "raices-enesimas": raicesEnesimas,
  logaritmos,
  "funcion-cuadratica": funcionCuadratica,
  "ecuacion-cuadratica": ecuacionCuadratica,
  "funcion-inversa": funcionInversa,
  "cambio-porcentual": cambioPorcentual,
  esfera,
  trigonometria,
  vectores,
  "variable-aleatoria": variableAleatoria,
  permutaciones,
  complejos,
  "complejos-mult": complejosMult,
  dispersion,
  "probabilidad-condicional": probabilidadCondicional,
  "modelos-exp-log": modelosExpLog,
  "circunferencia-angulos": circunferenciaAngulos,
  "interes-simple": interesSimple,
  "interes-compuesto": interesCompuesto,
  "logaritmo-base": logaritmoBase,
  "numero-e": numeroE,
  "base-mult-dos-cifras": baseMultDosCifras,
  "base-division-larga": baseDivisionLarga,
  "base-redondeo": baseRedondeo,
  "base-longitud": baseLongitud,
  "base-tiempo": baseTiempo,
  "base-masa": baseMasa,
  "base-perimetro": basePerimetro,
  "base-fracciones-equivalentes": baseFraccionesEquivalentes,
  "problemas-compras": problemasCompras,
  "problemas-ahorro": problemasAhorro,
  "problemas-recetas": problemasRecetas,
  "problemas-cuentas": problemasCuentas,
  "problemas-viajes": problemasViajes,
  "problemas-pintar": problemasPintar,
  credito,
  "sueldo-impuestos": sueldoImpuestos,
  binomial,
  normal,
  "funcion-potencia": funcionPotencia,
  "funciones-trigonometricas": funcionesTrigonometricas,
  "tallo-hojas": talloHojas,
  teselados,
  construcciones,
  "pitagoras-3d": pitagoras3d,
  "graficos-enganosos": graficosEnganosos,
  euclides,
  "recta-ajuste": rectaAjuste,
  "probabilidad-sociedad": probabilidadSociedad,
  "valor-absoluto": valorAbsoluto,
  composicion,
  limites,
  derivadas,
  integrales,
  "base-area": baseArea,
  "base-cuerpos": baseCuerpos,
  "base-simetria": baseSimetria,
  "base-angulos-tipos": baseAngulosTipos,
  "base-graficos-barras": baseGraficosBarras,
  "base-division-resto": baseDivisionResto,
  "base-fracciones-recta": baseFraccionesRecta,
  "base-ecuaciones-cajitas": baseEcuacionesCajitas,
  factorizacion,
  "notacion-cientifica": notacionCientifica,
  irracionales,
  "recta-pendiente": rectaPendiente,
  "ecuaciones-fracciones": ecuacionesFracciones,
  "despejar-formulas": despejarFormulas,
  "diagrama-cajon": diagramaCajon,
  "geometria-analitica": geometriaAnalitica,
  "base-calendario": baseCalendario,
  "base-redes-vistas": baseRedesVistas,
  "base-diagrama-puntos": baseDiagramaPuntos,
  "base-numeros-grandes": baseNumerosGrandes,
  "base-decimales-comparar": baseDecimalesComparar,
  "base-paralelas": baseParalelas,
  "base-posibilidad": basePosibilidad,
  "base-volumen-cubitos": baseVolumenCubitos,
  "base-cuadriculas": baseCuadriculas,
  "base-cero-uno": baseCeroUno,
  "base-patrones": basePatrones,
  "triangulos-clasificar": triangulosClasificar,
  "angulos-paralelas": angulosParalelas,
  "trigonometria-aplicada": trigonometriaAplicada,
  "elegir-razon-trig": elegirRazonTrig,
  "complejos-division": complejosDivision,
  "circunferencia-secantes": circunferenciaSecantes,
  "circunferencia-propiedades": circunferenciaPropiedades,
  racionalizacion,
  "ecuaciones-exponenciales": ecuacionesExponenciales,
  "cuadrilateros-propiedades": cuadrilaterosPropiedades,
  "triangulos-propiedades": triangulosPropiedades,
  "diagonales-poligonos": diagonalesPoligonos,
  "cubos-notables": cubosNotables,
  "angulo-semi-inscrito": anguloSemiInscrito,
  "decimales-periodicos": decimalesPeriodicos,
  "cilindro-area": cilindroArea,
  "rotaciones-plano": rotacionesPlano,
  "promedio-tablas": promedioTablas,
  "problemas-sistemas": problemasSistemas,
  "dominio-recorrido": dominioRecorrido,
  "problemas-edades": problemasEdades,
  "areas-sombreadas": areasSombreadas,
  "ecuaciones-logaritmicas": ecuacionesLogaritmicas,
  "ecuaciones-valor-absoluto": ecuacionesValorAbsoluto,
  "ecuaciones-trigonometricas": ecuacionesTrigonometricas,
  "sistemas-3x3": sistemas3x3,
  "inecuaciones-exponenciales": inecuacionesExponenciales,
  problemas,
  circulos,
  "probabilidad-experimental": probabilidadExperimental,
  "ipc-uf": ipcUf,
  "base-numeros-mil": baseNumerosMil,
  "base-rectangulos-disenar": baseRectangulosDisenar,
  "inecuaciones-racionales": inecuacionesRacionales,
  "sistemas-inecuaciones": sistemasInecuaciones,
  "regla-de-tres-compuesta": reglaDeTresCompuesta,
  "fracciones-complejas": fraccionesComplejas,
  "nubes-comparar": nubesComparar,
  "sistemas-metodos": sistemasMetodos,
  "rectas-ax-by": rectasAxBy,
  "completar-cuadrado": completarCuadrado,
  "cono-area": conoArea,
  "potencias-racionales": potenciasRacionales,
  "racionales-propiedades": racionalesPropiedades,
  "segmentos-circulares": segmentosCirculares,
  "homotecia-propiedades": homoteciaPropiedades,
  "arboles-probabilidad": arbolesProbabilidad,
  "ecuacion-formula": ecuacionFormula,
  "ecuacion-completar": ecuacionCompletar,
  "problemas-cuadraticas": problemasCuadraticas,
  "parabola-canonica": parabolaCanonica,
  "inversa-formula": inversaFormula,
  "vectores-trig": vectoresTrig,
  "angulos-razones": angulosRazones,
  "cambio-recursivo": cambioRecursivo,
  "logaritmos-propiedades": logaritmosPropiedades,
};

export const hasGenerator = (lessonId) => Object.hasOwn(generators, lessonId);

// Quita errores que coinciden con la respuesta o se repiten.
function tidy(q) {
  const seen = new Set([q[1]]);
  const mistakes = (q[5] ?? []).filter(([v]) => !seen.has(v) && seen.add(v)).map(([v, msg]) => [v, polish(msg)]);
  const base = [polish(q[0]), q[1], ...q.slice(2, 5).map(polish)];
  return mistakes.length ? [...base, mistakes] : base;
}

// Los números salen al azar, así que el texto se pule al final: «1 monedas»
// → «1 moneda», «-2» → «−2», «1x» → «x» y «x = 8; x = 8.» → «x = 8.».
const SINGULAR = {
  horas: "hora", minutos: "minuto", segundos: "segundo", años: "año", días: "día", semanas: "semana",
  meses: "mes", veces: "vez", metros: "metro", litros: "litro", kilos: "kilo", personas: "persona",
  monedas: "moneda", cuotas: "cuota", filas: "fila", cajas: "caja", unidades: "unidad", partes: "parte",
  caras: "cara", rojas: "roja", azules: "azul", verdes: "verde", blancas: "blanca", negras: "negra",
  amigos: "amigo", estudiantes: "estudiante", bolitas: "bolita", fichas: "ficha", huevos: "huevo",
  tazas: "taza", vasos: "vaso", cuadernos: "cuaderno", libros: "libro", pintores: "pintor", llaves: "llave",
  pasos: "paso", casillas: "casilla",
};
const PLURAL_AFTER_ONE = new RegExp(`(^|[^\\d,./])1 (${Object.keys(SINGULAR).join("|")})(?![\\wáéíóúñ])`, "g");
export const polish = (text) =>
  typeof text !== "string"
    ? text
    : text
        .replace(PLURAL_AFTER_ONE, (_, before, word) => `${before}1 ${SINGULAR[word]}`)
        .replace(/\b(sobran|quedan|faltan) 1(?![\d,.\/])/g, (_, verb) => `${verb.slice(0, -1)} 1`)
        .replace(/(^|[\s(=≥≤<>·])-(\d)/g, "$1−$2")
        .replace(/(^|[^\d,./^])1x(?![²³\d])/g, "$1x")
        .replace(/\b(x = (−?\d+(?:,\d+)?))[.;] x = \2\./g, "$1.");

export function generateQuestions(lessonId, levels, rng = Math.random) {
  const gen = generators[lessonId];
  return gen ? levels.map((level) => tidy(gen(rng, level))) : null;
}

// Números de un texto: miles con punto o espacio («17.000»), decimales con
// coma y fracciones («3/4» también cuenta como 0,75).
const SUPER = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };
export function numbersIn(text) {
  // Los exponentes de un número también son datos: «3⁴» se lee como «3^4».
  // Los de una letra («x²», «f⁻¹») son notación y se ignoran.
  let s = String(text ?? "")
    .replace(/−/g, "-")
    .replace(/([\d)])([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, (_, b, m) => `${b} ^${[...m].map((c) => SUPER[c]).join("")} `)
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, "");
  for (let i = 0; i < 3; i++) s = s.replace(/(\d)[ .](\d{3})(?!\d)/g, "$1$2");
  const out = [...s.matchAll(/-?\d+(?:,\d+)?/g)].map((m) => Number(m[0].replace(",", ".")));
  for (const m of s.matchAll(/(-?\d+)\s*\/\s*(\d+)/g)) out.push(Number(m[1]) / Number(m[2]));
  return out;
}
const among = (list, n) => list.some((x) => Math.abs(x - n) < 1e-9 || Math.abs(x + n) < 1e-9);

// ¿El texto (idea clave, ejemplo o guion de video) ya resuelve este ejercicio?
// Pasa cuando trae todos sus datos y también la respuesta: «En 482, el 4 vale 400».
// Si hay un único dato pequeño (< 10), solo se descarta cuando la respuesta
// también es un entero pequeño (< 10) o una opción de alternativa (1, 2, 3),
// así detecta colisiones como «3 km = 3.000 m», «4! = 24» o «radio 3 → 28,26».
// `text` también puede ser la lista de números ya extraída (un beat de video).
export function solvedIn(text, q) {
  if (!text?.length || !Number.isFinite(q?.[1])) return false;
  const raw = String(q[0]);
  const given = [...new Set(numbersIn(raw.split("\n")[0]))];
  if (!given.length) return false;
  const isChoice = /\n1\.\s/.test(raw);
  if (given.length === 1 && Math.abs(given[0]) < 10) {
    if (isChoice || Math.abs(given[0]) <= 1 || (Number.isInteger(q[1]) && Math.abs(q[1]) < 10)) return false;
  }
  const found = Array.isArray(text) ? text : numbersIn(text);
  return among(found, q[1]) && given.every((n) => among(found, n));
}

// Todo lo que el estudiante ya vio resuelto en la lección: idea clave, ejemplo,
// la idea adicional y cada beat del video.
export const lessonSources = (lesson, extra, beats) =>
  [conceptText(lesson), lesson.examples, extra, ...(beats ?? [])].filter((t) => t?.length);

// La idea clave sin la referencia curricular del final: los números de la URL
// («ma08-oa-03») no son datos que el estudiante haya visto resueltos.
export const conceptText = (lesson) => String(lesson.concept ?? "").split("\nReferencia curricular")[0];

// Ejercicios de una sesión: cambia por una variante del mismo nivel los que
// la lección ya resolvió en la idea clave, el ejemplo o textos adicionales
// (como guiones de video o notas), y los repetidos.
// Texto del método de una lección: pasos, ejemplo resuelto y comprobación.
export const methodText = (id) => {
  const m = METHODS[id];
  return m ? [...m.steps, m.example.problem, ...m.example.lines, m.example.check ?? ""].join(" ") : "";
};

export function freshQuestions(lesson, questions, levels, rng = Math.random, extraTexts = []) {
  const gen = generators[lesson.id];
  // Tampoco lo que ya resolvió el método de la lección (pasos y ejemplo).
  const sources = [conceptText(lesson), lesson.examples, methodText(lesson.id), ...extraTexts].filter(Boolean);
  const solved = (q) => sources.some((t) => solvedIn(t, q));
  const used = new Set();
  return questions.map((q, i) => {
    let out = q;
    for (let tries = 0; gen && (solved(out) || used.has(out[0])) && tries < 40; tries++)
      out = tidy(gen(rng, levels[i]));
    used.add(out[0]);
    return out;
  });
}
