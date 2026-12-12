// Suscripciones con Flow: el apoderado (o el estudiante de 14 o más) elige un
// plan, registra su tarjeta en la página de Flow y Flow cobra cada período.
//
// 1. POST /api/billing/checkout: crea el cliente en Flow (una vez) y pide el
//    registro de tarjeta; el navegador va a Flow.
// 2. Flow devuelve el navegador a /api/billing/card-return con un token. Esa
//    petición viene desde Flow, sin la cookie de sesión: el usuario se
//    identifica preguntándole a Flow de quién es ese registro.
// 3. Con la tarjeta registrada se crea la suscripción.
// 4. Lo pagado se lee siempre desde Flow (subscription/get): las facturas
//    pagadas definen hasta cuándo hay acceso (users.paid_until). Se consulta
//    cuando el acceso está por vencer, como máximo una vez por hora, y cuando
//    Flow avisa un pago. No se confía en lo que llega en el aviso.
import { flow, flowConfigured, flowDate, FlowError } from "./flow.js";

const HOUR = 3600_000;
const DAY = 86400_000;
// Días de gracia tras el fin del período pagado, mientras Flow reintenta.
export const GRACE_DAYS = 3;

// Mismos precios que la portada y public/access.js (PLANS).
// Suscripciones mensuales en Flow (cada clave es un plan socatres-<clave>).
export const PLANS = {
  "estudiante-mes": { plan: "estudiante", amount: 14990, interval: 3, name: "socatres · Plan Estudiante mensual" },
  // Precio fundador: se asigna solo (no se elige) a las primeras
  // FOUNDER_SEATS suscripciones del Plan Estudiante. Queda congelado mientras
  // la suscripción siga activa, porque Flow cobra siempre el plan contratado.
  "estudiante-fundador": { plan: "estudiante", amount: 11990, interval: 3, name: "socatres · Plan Estudiante · precio fundador" },
  "familia-mes": { plan: "familia", amount: 21990, interval: 3, name: "socatres · Plan Familia mensual" },
};
export const FOUNDER_SEATS = 50;
// Año escolar: un solo pago (sin renovación) que da acceso hasta el 31 de
// diciembre. Se renueva solo si la familia vuelve a pagar.
export const SCHOOL_YEAR = {
  "estudiante-escolar": { plan: "estudiante", amount: 99990, name: "socatres · Plan Estudiante · año escolar" },
  "familia-escolar": { plan: "familia", amount: 179990, name: "socatres · Plan Familia · año escolar" },
};

// Fin del año escolar que cubre un pago hecho en `now` (hora de Chile): de
// enero a noviembre, el 31 de diciembre de ese año; en diciembre, el del año
// siguiente (el año escolar que viene).
export function schoolYearEnd(now = Date.now()) {
  const [y, m] = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santiago", year: "numeric", month: "2-digit" })
    .format(now)
    .split("-")
    .map(Number);
  return Date.parse(`${m === 12 ? y + 1 : y}-12-31T23:59:59-03:00`);
}

export async function founderLeft(env) {
  const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE plan_key = 'estudiante-fundador'").first();
  return Math.max(0, FOUNDER_SEATS - Number(row?.n ?? 0));
}

// Estado público de precios y cupos fundador para la portada (sin datos personales).
export async function publicPricing(env) {
  const left = await founderLeft(env);
  const founderActive = left > 0;
  return {
    founderCap: FOUNDER_SEATS,
    founderLeft: left,
    founderActive,
    studentPrice: founderActive ? PLANS["estudiante-fundador"].amount : PLANS["estudiante-mes"].amount,
    studentRegularPrice: PLANS["estudiante-mes"].amount,
    studentYearPrice: SCHOOL_YEAR["estudiante-escolar"].amount,
    familyPrice: PLANS["familia-mes"].amount,
    familyYearPrice: SCHOOL_YEAR["familia-escolar"].amount,
  };
}
export const flowPlanId = (key) => `socatres-${key}`;
// Cuántos estudiantes de un apoderado cubre cada plan (los más antiguos).
export const SEATS = { estudiante: 1, familia: 3 };

const fail = (status, message) => {
  throw new FlowError(status, message);
};

// Quién paga: apoderados y estudiantes con cuenta propia (14 años o más).
// Los docentes van por un piloto con el colegio, no por tarjeta.
function assertPayer(user) {
  if (user.role === "teacher") fail(403, "Para cursos y equipos PIE conversamos un piloto con el colegio.");
  if (user.consent_by) fail(403, "Tu apoderado es quien activa el plan.");
}

export async function checkout(env, user, body, origin) {
  if (!flowConfigured(env)) fail(503, "El pago con tarjeta todavía no está disponible.");
  assertPayer(user);
  let key = String(body?.plan ?? "");
  // El precio fundador no se elige: lo recibe el Plan Estudiante mensual
  // mientras queden cupos.
  if (!PLANS[key] && !SCHOOL_YEAR[key] || key === "estudiante-fundador") fail(400, "Elige un plan.");
  if (!user.email) fail(400, "Para pagar necesitas una cuenta con correo.");
  if (Number(user.paid_until) > Date.now())
    fail(409, "Ya tienes un plan activo. Para cambiarlo, espera a que termine el período pagado.");
  if (SCHOOL_YEAR[key]) return schoolYearCheckout(env, user, key, origin);
  if (key === "estudiante-mes" && (await founderLeft(env)) > 0) key = "estudiante-fundador";
  let customerId = user.flow_customer_id;
  if (!customerId) {
    const created = await flow(env, "POST", "customer/create", { name: user.name, email: user.email, externalId: user.id });
    customerId = String(created.customerId ?? "");
    if (!customerId) fail(502, "No pudimos hablar con Flow. Inténtalo de nuevo en un rato.");
    await env.DB.prepare("UPDATE users SET flow_customer_id = ? WHERE id = ?").bind(customerId, user.id).run();
  }
  await env.DB.prepare("UPDATE users SET plan_pending = ? WHERE id = ?").bind(key, user.id).run();
  const reg = await flow(env, "POST", "customer/register", { customerId, url_return: `${origin}/api/billing/card-return` });
  if (!reg.url || !reg.token) fail(502, "No pudimos hablar con Flow. Inténtalo de nuevo en un rato.");
  return { redirect: `${reg.url}?token=${encodeURIComponent(reg.token)}` };
}

// Vuelta desde Flow tras registrar la tarjeta. Devuelve a dónde mandar al
// navegador: la página de planes con el resultado.
export async function cardReturn(env, token) {
  const back = (result) => `/aprender?pago=${result}#planes`;
  if (!flowConfigured(env) || !token || String(token).length > 200) return back("error");
  const reg = await flow(env, "GET", "customer/getRegisterStatus", { token: String(token) });
  const user = reg.customerId
    ? await env.DB.prepare("SELECT * FROM users WHERE flow_customer_id = ?").bind(String(reg.customerId)).first()
    : null;
  if (!user) return back("error");
  if (String(reg.status) !== "1") return back("tarjeta");
  // Si ya quedó activa una suscripción vigente (p. ej. recarga tras activar), limpia pendiente y confirma.
  if (user.flow_subscription_id && Number(user.paid_until) > Date.now()) {
    if (user.plan_pending)
      await env.DB.prepare("UPDATE users SET plan_pending = NULL WHERE id = ?").bind(user.id).run();
    return back("ok");
  }
  const key = user.plan_pending;
  if (!PLANS[key]) {
    return user.flow_subscription_id || key === "activating" ? back("ok") : back("error");
  }
  // Reclamo atómico de plan_pending -> 'activating': en SQLite/D1 RETURNING
  // devuelve el valor posterior al UPDATE, así que conservamos `key` antes y
  // verificamos que esta petición haya ganado la transición.
  const claimed = await env.DB.prepare(
    "UPDATE users SET plan_pending = 'activating' WHERE id = ? AND plan_pending = ? RETURNING id",
  )
    .bind(user.id, key)
    .first();
  if (!claimed) return back("ok");
  let sub;
  try {
    sub = await flow(env, "POST", "subscription/create", { planId: flowPlanId(key), customerId: user.flow_customer_id });
  } catch (err) {
    await env.DB.prepare("UPDATE users SET plan_pending = ? WHERE id = ? AND plan_pending = 'activating'")
      .bind(key, user.id)
      .run();
    throw err;
  }
  if (!sub.subscriptionId) {
    await env.DB.prepare("UPDATE users SET plan_pending = ? WHERE id = ? AND plan_pending = 'activating'")
      .bind(key, user.id)
      .run();
    return back("error");
  }
  await env.DB.prepare("UPDATE users SET flow_subscription_id = ?, plan = ?, plan_key = ?, plan_pending = NULL WHERE id = ?")
    .bind(String(sub.subscriptionId), PLANS[key].plan, key, user.id)
    .run();
  user.flow_subscription_id = String(sub.subscriptionId);
  // El primer cobro puede tardar unos segundos: si aún no está, la página de
  // planes lo vuelve a consultar.
  await refreshSubscription(env, user, { force: true }).catch(() => {});
  return back("ok");
}

// Hasta cuándo cubre lo pagado, según las facturas pagadas de la suscripción.
// Formato de Flow (verificar en el ambiente de pruebas): status 1 activa,
// invoices[].status 1 pagada, fechas «AAAA-MM-DD hh:mm:ss».
export function paidUntilFrom(sub) {
  const invoices = Array.isArray(sub?.invoices) ? sub.invoices : [];
  const ends = invoices
    .filter((i) => Number(i?.status) === 1)
    .map((i) => flowDate(i.period_end))
    .filter(Number.isFinite);
  if (ends.length) return Math.max(...ends) + GRACE_DAYS * DAY;
  // Sin detalle de facturas: una suscripción activa cubre su período actual.
  if (!invoices.length && Number(sub?.status) === 1) {
    const end = flowDate(sub.period_end);
    return end ? end + GRACE_DAYS * DAY : null;
  }
  return null;
}

// Lee la suscripción en Flow y actualiza paid_until. Sin `force`, como
// máximo una vez por hora.
export async function refreshSubscription(env, user, { force = false, now = Date.now() } = {}) {
  if (!user.flow_subscription_id || !flowConfigured(env)) return null;
  if (!force && Number(user.billing_checked_at) > now - HOUR) return null;
  await env.DB.prepare("UPDATE users SET billing_checked_at = ? WHERE id = ?").bind(now, user.id).run();
  const sub = await flow(env, "GET", "subscription/get", { subscriptionId: user.flow_subscription_id });
  const paidUntil = paidUntilFrom(sub);
  // Nunca se acorta lo ya pagado por una respuesta incompleta.
  const next = Math.max(Number(user.paid_until) || 0, paidUntil ?? 0) || null;
  if (next !== (user.paid_until ?? null)) {
    await env.DB.prepare("UPDATE users SET paid_until = ? WHERE id = ?").bind(next, user.id).run();
    user.paid_until = next;
  }
  return sub;
}

// ¿Conviene consultar a Flow? Solo si hay suscripción y lo pagado está por
// vencer (o no se sabe todavía).
export const needsRefresh = (u, now = Date.now()) =>
  Boolean(u.flow_subscription_id) &&
  !(Number(u.paid_until) > now + DAY) &&
  !(Number(u.billing_checked_at) > now - HOUR);

export async function billingStatus(env, user) {
  const sub = user.flow_subscription_id ? await refreshSubscription(env, user, { force: true }).catch(() => null) : null;
  return {
    available: flowConfigured(env),
    canPay: user.role !== "teacher" && !user.consent_by,
    plan: user.plan ?? null,
    planKey: user.plan_key ?? null,
    paidUntil: Number(user.paid_until) || null,
    active: Number(user.paid_until) > Date.now(),
    // Solo las suscripciones se renuevan; el año escolar es un pago único.
    renews: Boolean(user.flow_subscription_id) && !(sub && Number(sub.cancel_at_period_end) === 1),
    cancelAtPeriodEnd: sub ? Number(sub.cancel_at_period_end) === 1 : false,
    founderLeft: await founderLeft(env),
    schoolYearEnd: schoolYearEnd(),
  };
}

// Año escolar: orden de pago única en Flow. Lo que cubre (paid_until) queda
// fijo en la orden; se activa solo cuando Flow confirma el pago.
async function schoolYearCheckout(env, user, key, origin) {
  const p = SCHOOL_YEAR[key];
  const order = `esc-${crypto.randomUUID()}`;
  await env.DB.prepare("INSERT INTO payments (commerce_order, user_id, plan_key, amount, paid_until, created_at) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(order, user.id, key, p.amount, schoolYearEnd(), Date.now())
    .run();
  const pay = await flow(env, "POST", "payment/create", {
    commerceOrder: order,
    subject: p.name,
    currency: "CLP",
    amount: p.amount,
    email: user.email,
    urlConfirmation: `${origin}/api/billing/payment-confirm`,
    urlReturn: `${origin}/api/billing/payment-return`,
  });
  if (!pay.url || !pay.token) fail(502, "No pudimos hablar con Flow. Inténtalo de nuevo en un rato.");
  return { redirect: `${pay.url}?token=${encodeURIComponent(pay.token)}` };
}

// Confirmación de un pago único (aviso de Flow o regreso del navegador): se
// pregunta a Flow por el token y se activa una sola vez. Devuelve el
// resultado para la página de planes: pagado, pendiente, rechazado o error.
export async function confirmPayment(env, token) {
  if (!flowConfigured(env) || !token || String(token).length > 200) return "error";
  const st = await flow(env, "GET", "payment/getStatus", { token: String(token) });
  const order = String(st.commerceOrder ?? "");
  const pay = order ? await env.DB.prepare("SELECT * FROM payments WHERE commerce_order = ?").bind(order).first() : null;
  if (!pay) return "error";
  if (pay.status === "paid") return "pagado";
  const status = Number(st.status);
  if (status === 1) return "pendiente";
  if (status !== 2) {
    await env.DB.prepare("UPDATE payments SET status = 'rejected' WHERE commerce_order = ? AND status = 'pending'").bind(order).run();
    return "rechazado";
  }
  // Pagado: el monto tiene que ser el de la orden.
  if (Number(st.amount) !== Number(pay.amount)) {
    console.error(JSON.stringify({ event: "flow_amount_mismatch", order }));
    return "error";
  }
  const won = await env.DB.prepare("UPDATE payments SET status = 'paid', paid_at = ? WHERE commerce_order = ? AND status = 'pending' RETURNING commerce_order")
    .bind(Date.now(), order)
    .first();
  if (won)
    await env.DB.prepare("UPDATE users SET paid_until = MAX(COALESCE(paid_until, 0), ?), plan = ?, plan_key = ? WHERE id = ?")
      .bind(pay.paid_until, SCHOOL_YEAR[pay.plan_key]?.plan ?? null, pay.plan_key, pay.user_id)
      .run();
  return "pagado";
}

export async function cancelSubscription(env, user) {
  if (!user.flow_subscription_id) fail(404, "No tienes un plan activo.");
  // Se cancela al final del período: lo ya pagado se usa completo.
  await flow(env, "POST", "subscription/cancel", { subscriptionId: user.flow_subscription_id, at_period_end: 1 });
  return billingStatus(env, user);
}

// Antes de borrar una cuenta con suscripción en Flow se cancela de inmediato
// (at_period_end = 0) para no dejar cobros recurrentes huérfanos en la tarjeta.
export async function cancelSubscriptionOnAccountDelete(env, user) {
  if (!user.flow_subscription_id) return;
  if (!flowConfigured(env)) {
    fail(503, "No pudimos cancelar tu suscripción activa antes de eliminar la cuenta. Inténtalo más tarde.");
  }
  const sub = await flow(env, "GET", "subscription/get", { subscriptionId: user.flow_subscription_id });
  if (Number(sub?.status) !== 4) {
    await flow(env, "POST", "subscription/cancel", {
      subscriptionId: user.flow_subscription_id,
      at_period_end: 0,
    });
  }
}

// Aviso de Flow tras un cobro (urlCallback del plan): solo trae un token. Se
// pregunta a Flow por ese pago y se vuelve a leer la suscripción del cliente.
export async function paymentCallback(env, token) {
  if (!flowConfigured(env) || !token || String(token).length > 200) return;
  const payment = await flow(env, "GET", "payment/getStatus", { token: String(token) });
  const subscriptionId = payment.subscriptionId ?? payment.optional?.subscriptionId ?? null;
  const user = subscriptionId
    ? await env.DB.prepare("SELECT * FROM users WHERE flow_subscription_id = ?").bind(String(subscriptionId)).first()
    : payment.payer
      ? await env.DB.prepare("SELECT * FROM users WHERE email = ? AND flow_subscription_id IS NOT NULL").bind(String(payment.payer).toLowerCase()).first()
      : null;
  if (user) await refreshSubscription(env, user, { force: true });
  else console.error(JSON.stringify({ event: "flow_callback_unmatched", status: payment.status }));
}
