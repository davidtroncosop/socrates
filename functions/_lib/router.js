import {
  randomToken,
  sha256,
  constantTimeEqual,
  hashPassword,
  verifyPassword,
  classCode,
} from "./crypto.js";
import { validateCatalog } from "../../public/content.js";
import { earnedFichas } from "../../public/stats.js";
import { isPushEndpoint } from "./push.js";
import { reminderText, isTimeZone } from "./reminders.js";
import {
  getTelegramStatus,
  createTelegramLinkCode,
  updateTelegramSettings,
  unlinkTelegram,
  handleTelegramWebhook,
  notifyParentRewardClaim,
  notifySchoolInquiry,
} from "./telegram.js";
import { readReviewRequest, reviewWork, ReviewError, MAX_IMAGE } from "./work-review.js";
import { readReflectionRequest, reflect, readEncouragementRequest, encourage } from "./coach.js";
import { accessFor, hasAccess } from "./access.js";
import { FlowError } from "./flow.js";
import {
  checkout,
  cardReturn,
  billingStatus,
  publicPricing,
  confirmPayment,
  cancelSubscription,
  cancelSubscriptionOnAccountDelete,
  paymentCallback,
} from "./billing.js";
import {
  ClassError,
  listClasses,
  createClass,
  getClassDetail,
  updateClass,
  rotateClassCode,
  deleteClass,
  addClassRoster,
  resetClassStudentPassword,
  removeClassStudent,
  joinClassByCode,
  leaveClass,
} from "./classes.js";

export const COOKIE = "socatres_session";
const SESSION_DAYS = 30;
const DAY = 86400000;
const MAX_BODY = 256 * 1024;
const MAX_CATALOG = 2 * 1024 * 1024;
const MAX_CHILDREN = 10;
const LINK_CODE_HOURS = 24;
const MAX_REWARDS = 12;
const MAX_PENDING_CLAIMS = 5;

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
const fail = (status, message) => {
  throw new HttpError(status, message);
};
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "x-frame-options": "DENY",
      "referrer-policy": "no-referrer",
      "strict-transport-security": "max-age=31536000; includeSubDomains",
      ...headers,
    },
  });

function sessionCookie(request, token, maxAge) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}
function readCookie(request) {
  const header = request.headers.get("cookie") || "";
  const match = header.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  return match ? match[1] : null;
}

// Lee un cuerpo HTTP por fragmentos con tope estricto en memoria del Worker.
async function readBytes(request, max, emptyMessage = "Petición vacía.") {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > max)
    fail(413, "La información enviada es demasiado grande.");
  if (!request.body) {
    if (emptyMessage) fail(400, emptyMessage);
    return new Uint8Array(0);
  }
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > max) {
        await reader.cancel().catch(() => {});
        fail(413, "La información enviada es demasiado grande.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

// Un formulario de otro sitio no puede enviar JSON sin preflight CORS; junto con
// SameSite=Lax evita peticiones forjadas. Lee el cuerpo por fragmentos para no
// desbordar la memoria del Worker si llega una petición gigante.
async function readJson(request, max = MAX_BODY) {
  const ct = (request.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  if (ct !== "application/json") fail(415, "Se espera JSON.");
  const bytes = await readBytes(request, max, "JSON inválido.");
  const text = new TextDecoder().decode(bytes);
  try {
    const value = JSON.parse(text);
    if (!value || typeof value !== "object") throw Error();
    return value;
  } catch {
    fail(400, "JSON inválido.");
  }
}

const cleanEmail = (value) => {
  const email = String(value || "").trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    fail(400, "Escribe un correo válido.");
  return email;
};
const cleanUsername = (value) => {
  const username = String(value || "").trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,30}$/.test(username))
    fail(400, "El usuario debe tener entre 3 y 30 letras, números, puntos o guiones, sin espacios ni tildes.");
  return username;
};
const cleanName = (value, label = "tu nombre", max = 60) => {
  const name = String(value || "").trim().replace(/\s+/g, " ");
  if (!name || name.length > max) fail(400, `Escribe ${label} (máximo ${max} caracteres).`);
  return name;
};
const cleanPassword = (value) => {
  const password = String(value || "");
  if (password.length < 8 || password.length > 200)
    fail(400, "La contraseña debe tener al menos 8 caracteres.");
  return password;
};
// Código de recuperación legible: XXXX-XXXX-XXXX (sin 0/O ni 1/I/L).
const recoveryCode = () => [classCode(4), classCode(4), classCode(4)].join("-");
const normalizeCode = (code) => String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");

const adminEmails = (env) =>
  String(env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
// ADMIN_IDS (IDs de usuario) es lo más seguro: no depende de quién registre
// un correo. Si ADMIN_IDS está configurado, ignora ADMIN_EMAILS por completo.
const adminIds = (env) =>
  String(env.ADMIN_IDS || "")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
const isAdmin = (env, user) => {
  const ids = adminIds(env);
  if (ids.length > 0) return ids.includes(String(user.id));
  return Boolean(user.email) && adminEmails(env).includes(user.email);
};
const publicUser = (env, u) => ({
  id: u.id,
  name: u.name,
  email: u.email ?? null,
  username: u.username ?? null,
  role: u.role,
  isAdmin: isAdmin(env, u),
  managedByParent: Boolean(u.consent_by),
});
// Hash PBKDF2 ficticio e inmutable para igualar el tiempo cuando la cuenta no existe.
const DUMMY_HASH =
  "pbkdf2$100000$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";

async function runBackground(waitUntil, promise) {
  if (typeof waitUntil === "function") waitUntil(promise.catch(() => {}));
  else await promise;
}

async function startSession(request, env, user, extra = {}, waitUntil) {
  const token = randomToken();
  await runBackground(
    waitUntil,
    env.DB.prepare("DELETE FROM sessions WHERE expires_at < ?").bind(Date.now()).run(),
  );
  await env.DB.prepare(
    "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)",
  )
    .bind(await sha256(token), user.id, Date.now() + SESSION_DAYS * DAY)
    .run();
  return json({ user: publicUser(env, user), ...extra }, 200, {
    "set-cookie": sessionCookie(request, token, SESSION_DAYS * 86400),
  });
}

async function currentUser(request, env) {
  const token = readCookie(request);
  if (!token) return null;
  return env.DB.prepare(
    `SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > ?`,
  )
    .bind(await sha256(token), Date.now())
    .first();
}

const findByLogin = (env, login) => {
  const value = String(login || "").trim().toLowerCase();
  return env.DB.prepare("SELECT * FROM users WHERE email = ? OR username = ?")
    .bind(value, value)
    .first();
};

// Resumen para el apoderado: solo cifras, no notas ni fotos.
export function summarize(state) {
  const attempts = Array.isArray(state?.attempts) ? state.attempts : [];
  const weekAgo = Date.now() - 7 * DAY;
  const recent = attempts.filter((a) => a.at >= weekAgo);
  return {
    completed: Array.isArray(state?.completed) ? state.completed : [],
    mastered: Array.isArray(state?.mastered) ? state.mastered : [],
    videosWatched: Array.isArray(state?.watched) ? state.watched.length : 0,
    attemptsWeek: recent.length,
    accuracyWeek: recent.length
      ? Math.round((recent.filter((a) => a.correct).length / recent.length) * 100)
      : null,
    fichasEarned: earnedFichas(state).total,
    // Intentos de las últimas dos semanas para el resumen semanal (lo arma el
    // navegador con la zona horaria de la familia).
    recent: attempts
      .filter((a) => a.at >= Date.now() - 14 * DAY && typeof a.lesson === "string")
      .slice(-1000)
      .map((a) => ({ lesson: a.lesson, correct: a.correct === true, hints: Number(a.hints) || 0, at: a.at })),
    lastActivity:
      Math.max(
        attempts.reduce((max, a) => Math.max(max, a.at || 0), 0),
        ...Object.values(state?.archive?.last ?? {}).filter(Number.isFinite),
      ) || null,
  };
}

// Fichas: las ganadas salen del progreso; las pedidas (pendientes o
// aprobadas) se descuentan, para no pedir dos premios con las mismas fichas.
async function fichasOf(env, childId, earned) {
  if (earned === undefined) {
    const row = await env.DB.prepare("SELECT state FROM progress WHERE user_id = ?").bind(childId).first();
    earned = earnedFichas(row ? JSON.parse(row.state) : null).total;
  }
  const { spent } = await env.DB.prepare(
    "SELECT COALESCE(SUM(cost), 0) AS spent FROM reward_claims WHERE child_id = ? AND status IN ('pending', 'approved')",
  )
    .bind(childId)
    .first();
  return { earned, spent, balance: Math.max(0, earned - spent) };
}
// Canjes pendientes y los decididos en las últimas dos semanas.
async function claimsOf(env, childId) {
  const { results } = await env.DB.prepare(
    `SELECT id, title, cost, status, created_at AS createdAt, decided_at AS decidedAt
     FROM reward_claims WHERE child_id = ? AND (status = 'pending' OR decided_at > ?)
     ORDER BY created_at DESC LIMIT 20`,
  )
    .bind(childId, Date.now() - 14 * DAY)
    .all();
  return results;
}
const cleanCost = (value) => {
  const cost = Number(value);
  if (!Number.isInteger(cost) || cost < 1 || cost > 200)
    fail(400, "El costo debe ser un número entero de fichas, entre 1 y 200.");
  return cost;
};
async function rewardsOfParent(env, parentId) {
  const { results } = await env.DB.prepare(
    "SELECT id, title, cost FROM family_rewards WHERE parent_id = ? ORDER BY cost, title",
  )
    .bind(parentId)
    .all();
  return results;
}

// Las fotos quedan en el dispositivo: el servidor no las acepta.
function validateState(state) {
  if (!state || state.version !== 1) fail(400, "Formato de progreso inválido.");
  for (const key of ["completed", "mastered", "attempts", "notes", "reviews"])
    if (!Array.isArray(state[key])) fail(400, `Falta la lista ${key}.`);
  if (state.notes.some((n) => !n || typeof n !== "object")) fail(400, "Formato de progreso inválido.");
  if (state.notes.some((n) => "image" in n))
    fail(400, "Las fotos no se sincronizan; quítalas antes de enviar.");
  return state;
}

async function childOf(env, parent, childId) {
  const child = await env.DB.prepare(
    `SELECT u.* FROM family_links f JOIN users u ON u.id = f.child_id
     WHERE f.parent_id = ? AND f.child_id = ?`,
  )
    .bind(parent.id, childId)
    .first();
  // 404 también si no es su hijo: no se revela que la cuenta existe.
  if (!child) fail(404, "No encontramos a ese estudiante en tu familia.");
  return child;
}
const requireRole = (user, role, message) => {
  if (user.role !== role) fail(403, message);
};

// Límite de intentos: cuenta por clave dentro de una ventana fija. Frena a
// quien intenta adivinar contraseñas, códigos de recuperación o de vínculo.
const LIMITS = {
  // Cada intento de pago crea un registro de tarjeta en Flow.
  billing: [10, 60 * 60_000],
  billingReturn: [60, 15 * 60_000],
  // Permite que una sala de computación escolar completa (NAT compartido) inicie
  // sesión al mismo tiempo, pero frena ataques de fuerza bruta por IP y por cuenta.
  loginIp: [150, 15 * 60_000],
  loginIpFail: [35, 15 * 60_000],
  loginAccount: [10, 15 * 60_000],
  register: [50, 60 * 60_000],
  recover: [5, 60 * 60_000],
  passwordChange: [10, 60 * 60_000],
  childPasswordReset: [30, 60 * 60_000],
  link: [10, 15 * 60_000],
  metrics: [60, 15 * 60_000],
  // Cada revisión de foto tiene costo: un tope generoso por cuenta.
  workReview: [120, 60 * 60_000],
  // Y un tope diario para toda la app: acota el gasto si algo sale mal.
  workReviewAll: [3000, 24 * 60 * 60_000],
  // El búho tutor: un resumen por lección terminada y una frase de ánimo al día.
  reflection: [30, 60 * 60_000],
  encouragement: [4, 24 * 60 * 60_000],
  coachAll: [5000, 24 * 60 * 60_000],
  telegramLink: [15, 15 * 60_000],
  inquiry: [5, 60 * 60_000],
  roster: [20, 60 * 60_000],
  classJoin: [15, 15 * 60_000],
};
const clientIp = (request) => request.headers.get("cf-connecting-ip") || "local";
async function limit(env, kind, who, message = "Demasiados intentos. Espera unos minutos y vuelve a probar.", waitUntil) {
  const [max, windowMs] = LIMITS[kind];
  const now = Date.now();
  const key = `${kind}:${String(who).toLowerCase().slice(0, 200)}`;
  const row = await env.DB.prepare(
    `INSERT INTO rate_limits (key, window_start, count) VALUES (?, ?, 1)
     ON CONFLICT(key) DO UPDATE SET
       count = CASE WHEN window_start <= ? THEN 1 ELSE count + 1 END,
       window_start = CASE WHEN window_start <= ? THEN ? ELSE window_start END
     RETURNING count`,
  )
    .bind(key, now, now - windowMs, now - windowMs, now)
    .first();
  if (row && row.count > max) fail(429, message);
  // Limpieza ocasional de ventanas viejas sin frenar la respuesta.
  if (Math.random() < 0.02)
    await runBackground(
      waitUntil,
      env.DB.prepare("DELETE FROM rate_limits WHERE window_start < ?").bind(now - 24 * 60 * 60_000).run(),
    );
}

const MAX_FORM_BODY = 8 * 1024;

function peekRateLimitCount(env, kind, who, windowMs, now = Date.now()) {
  const key = `${kind}:${String(who).toLowerCase().slice(0, 200)}`;
  return env.DB.prepare("SELECT count FROM rate_limits WHERE key = ? AND window_start > ?")
    .bind(key, now - windowMs)
    .first();
}

function canonicalOrigin(env, request) {
  const configured = String(env?.APP_URL || "").trim();
  if (configured) {
    try {
      const u = new URL(configured);
      if (u.protocol === "https:" || u.protocol === "http:") return u.origin;
    } catch {}
  }
  return new URL(request.url).origin;
}

// Lo que Flow manda de vuelta (navegador o aviso) es un formulario con un
// solo dato: el token, que se verifica preguntándole a Flow.
async function flowToken(request) {
  if (request.method === "GET") return new URL(request.url).searchParams.get("token");
  const bytes = await readBytes(request, MAX_FORM_BODY, null);
  const text = new TextDecoder().decode(bytes);
  return new URLSearchParams(text).get("token");
}
const redirect = (location) => new Response(null, { status: 303, headers: { location, "cache-control": "no-store" } });

// Lo que usa IA tiene costo: se pausa cuando vence la prueba sin plan.
async function requireAccess(env, user) {
  if (!hasAccess(await accessFor(env, user, { admin: isAdmin(env, user) })))
    fail(402, "Tu prueba gratis terminó. Lo que hiciste quedó guardado y el búho vuelve cuando se active el plan.");
}

const routes = {
  // Registro propio: apoderados, docentes y estudiantes de 14 años o más (Ley 21.719).
  async "POST /api/auth/register"({ request, env, waitUntil }) {
    await limit(env, "register", clientIp(request), undefined, waitUntil);
    const body = await readJson(request);
    const role = body.role === "parent" ? "parent" : body.role === "teacher" ? "teacher" : "student";
    if (role === "student" && body.age14 !== true)
      fail(400, "Si tienes menos de 14 años, tu apoderado debe crear tu cuenta.");
    const email = cleanEmail(body.email);
    const name = cleanName(body.name);
    const password = cleanPassword(body.password);
    if (await env.DB.prepare("SELECT 1 FROM users WHERE email = ?").bind(email).first())
      fail(409, "Ya existe una cuenta con ese correo. Entra con tu contraseña.");
    const code = recoveryCode();
    const user = { id: crypto.randomUUID(), email, name, role };
    await env.DB.prepare(
      "INSERT INTO users (id, email, name, role, password_hash, recovery_hash, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
    )
      .bind(user.id, email, name, role, await hashPassword(password), await sha256(normalizeCode(code)), Date.now())
      .run();
    return startSession(request, env, user, { recoveryCode: code }, waitUntil);
  },

  async "POST /api/auth/login"({ request, env, waitUntil }) {
    const body = await readJson(request);
    const ip = clientIp(request);
    await limit(env, "loginIp", ip, undefined, waitUntil);
    const failRow = await peekRateLimitCount(env, "loginIpFail", ip, LIMITS.loginIpFail[1]);
    if (failRow && failRow.count >= LIMITS.loginIpFail[0])
      fail(429, "Demasiados intentos. Espera unos minutos y vuelve a probar.");
    await limit(env, "loginAccount", String(body.login ?? body.email ?? ""), undefined, waitUntil);
    const user = await findByLogin(env, body.login ?? body.email);
    // Mismo mensaje y mismo trabajo exista o no la cuenta.
    const valid = await verifyPassword(String(body.password || ""), user ? user.password_hash : DUMMY_HASH);
    if (!user || !valid) {
      await limit(env, "loginIpFail", ip, undefined, waitUntil);
      fail(401, "Usuario o contraseña incorrectos.");
    }
    return startSession(request, env, user, {}, waitUntil);
  },

  // Recuperación sin correo: el código entregado al registrarse. Cambia la
  // contraseña, cierra las demás sesiones y entrega un código nuevo.
  async "POST /api/auth/recover"({ request, env, waitUntil }) {
    const body = await readJson(request);
    await limit(env, "recover", String(body.login ?? ""), undefined, waitUntil);
    await limit(env, "recover", clientIp(request), undefined, waitUntil);
    const user = await findByLogin(env, body.login);
    const hash = await sha256(normalizeCode(body.code));
    const matches = await constantTimeEqual(user?.recovery_hash ?? "", hash);
    if (!user || !user.recovery_hash || !matches)
      fail(401, "El código de recuperación no coincide.");
    const password = cleanPassword(body.password);
    const code = recoveryCode();
    await env.DB.prepare("UPDATE users SET password_hash = ?, recovery_hash = ? WHERE id = ?")
      .bind(await hashPassword(password), await sha256(normalizeCode(code)), user.id)
      .run();
    await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id).run();
    return startSession(request, env, user, { recoveryCode: code }, waitUntil);
  },

  async "POST /api/auth/logout"({ request, env }) {
    const token = readCookie(request);
    if (token)
      await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(token)).run();
    return json({ ok: true }, 200, { "set-cookie": sessionCookie(request, "", 0) });
  },

  // Cambio de contraseña desde sesión iniciada: exige la clave actual, cierra
  // todas las demás sesiones y rota la cookie actual. Menores creados por su
  // apoderado cambian su clave desde «Mi familia».
  async "POST /api/auth/password"({ request, env, user, waitUntil }) {
    if (user.consent_by)
      fail(403, "Tu apoderado gestiona tu contraseña desde «Mi familia».");
    await limit(env, "passwordChange", user.id, undefined, waitUntil);
    await limit(env, "passwordChange", clientIp(request), undefined, waitUntil);
    const body = await readJson(request);
    const current = String(body.currentPassword || "");
    const valid = await verifyPassword(current, user.password_hash);
    if (!valid) fail(401, "La contraseña actual no coincide.");
    const nextPassword = cleanPassword(body.newPassword);
    if (nextPassword === current)
      fail(400, "Elige una contraseña distinta a la actual.");
    await env.DB.prepare("UPDATE users SET password_hash = ? WHERE id = ?")
      .bind(await hashPassword(nextPassword), user.id)
      .run();
    await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id).run();
    return startSession(request, env, user, { ok: true }, waitUntil);
  },

  async "GET /api/me"({ env, user }) {
    return json({ user: publicUser(env, user), access: await accessFor(env, user, { admin: isAdmin(env, user) }) });
  },

  async "DELETE /api/me"({ request, env, user }) {
    if (user.consent_by)
      fail(403, "Tu cuenta la administra tu apoderado o establecimiento.");
    await cancelSubscriptionOnAccountDelete(env, user);
    // ON DELETE CASCADE elimina sesiones, progreso, vínculos y las cuentas de
    // menores que este apoderado o docente creó.
    await env.DB.prepare("DELETE FROM users WHERE id = ?").bind(user.id).run();
    return json({ ok: true }, 200, { "set-cookie": sessionCookie(request, "", 0) });
  },

  async "GET /api/progress"({ env, user }) {
    const row = await env.DB.prepare("SELECT state, updated_at FROM progress WHERE user_id = ?")
      .bind(user.id)
      .first();
    return json(row ? { state: JSON.parse(row.state), updatedAt: row.updated_at } : { state: null, updatedAt: null });
  },

  async "PUT /api/progress"({ request, env, user }) {
    const state = validateState((await readJson(request)).state);
    const updatedAt = Date.now();
    await env.DB.prepare(
      `INSERT INTO progress (user_id, state, updated_at) VALUES (?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at`,
    )
      .bind(user.id, JSON.stringify(state), updatedAt)
      .run();
    return json({ updatedAt });
  },

  // Familia ------------------------------------------------------------------
  async "GET /api/family"({ env, user }) {
    if (user.role === "parent") {
      const { results } = await env.DB.prepare(
        `SELECT u.id, u.name, u.username, u.consent_by = ? AS createdByMe, p.state
         FROM family_links f JOIN users u ON u.id = f.child_id
         LEFT JOIN progress p ON p.user_id = u.id
         WHERE f.parent_id = ? ORDER BY u.name`,
      )
        .bind(user.id, user.id)
        .all();
      const children = [];
      for (const { state, createdByMe, ...child } of results) {
        const summary = summarize(state ? JSON.parse(state) : null);
        children.push({
          ...child,
          createdByMe: Boolean(createdByMe),
          ...summary,
          fichas: await fichasOf(env, child.id, summary.fichasEarned),
          claims: await claimsOf(env, child.id),
        });
      }
      return json({ children, rewards: await rewardsOfParent(env, user.id) });
    }
    const { results } = await env.DB.prepare(
      `SELECT u.name FROM family_links f JOIN users u ON u.id = f.parent_id
       WHERE f.child_id = ? ORDER BY u.name`,
    )
      .bind(user.id)
      .all();
    return json({ parents: results.map((r) => r.name) });
  },

  // El apoderado crea la cuenta de un menor: su consentimiento queda registrado.
  async "POST /api/family/children"({ request, env, user }) {
    requireRole(user, "parent", "Solo un apoderado puede crear cuentas de estudiantes.");
    const body = await readJson(request);
    const name = cleanName(body.name, "el nombre del estudiante");
    const username = cleanUsername(body.username);
    const password = cleanPassword(body.password);
    const { count } = await env.DB.prepare("SELECT COUNT(*) AS count FROM family_links WHERE parent_id = ?")
      .bind(user.id)
      .first();
    if (count >= MAX_CHILDREN) fail(400, `Puedes tener hasta ${MAX_CHILDREN} estudiantes.`);
    if (await env.DB.prepare("SELECT 1 FROM users WHERE username = ?").bind(username).first())
      fail(409, "Ese usuario ya existe. Prueba con otro.");
    const child = { id: crypto.randomUUID(), name, username };
    const now = Date.now();
    await env.DB.prepare(
      "INSERT INTO users (id, username, name, role, password_hash, consent_by, created_at) VALUES (?, ?, ?, 'student', ?, ?, ?)",
    )
      .bind(child.id, username, name, await hashPassword(password), user.id, now)
      .run();
    await env.DB.prepare("INSERT INTO family_links (parent_id, child_id, created_at) VALUES (?, ?, ?)")
      .bind(user.id, child.id, now)
      .run();
    return json({ child }, 201);
  },

  // Un estudiante con cuenta propia genera un código para su apoderado.
  async "POST /api/family/link-code"({ env, user }) {
    requireRole(user, "student", "Solo un estudiante puede generar un código de vinculación.");
    await env.DB.prepare("DELETE FROM link_codes WHERE child_id = ? OR expires_at < ?")
      .bind(user.id, Date.now())
      .run();
    const code = classCode(6);
    const expiresAt = Date.now() + LINK_CODE_HOURS * 3600000;
    await env.DB.prepare("INSERT INTO link_codes (code, child_id, expires_at) VALUES (?, ?, ?)")
      .bind(code, user.id, expiresAt)
      .run();
    return json({ code, expiresAt });
  },

  async "POST /api/family/link"({ request, env, user, waitUntil }) {
    requireRole(user, "parent", "Solo un apoderado puede vincular estudiantes.");
    await limit(env, "link", user.id, undefined, waitUntil);
    const code = normalizeCode((await readJson(request)).code);
    // Consumo atómico: evita que dos peticiones simultáneas reutilicen el mismo código.
    const found = await env.DB.prepare("DELETE FROM link_codes WHERE code = ? AND expires_at > ? RETURNING child_id")
      .bind(code, Date.now())
      .first();
    if (!found) fail(404, "El código no existe o ya venció. Pide uno nuevo.");
    await env.DB.prepare("INSERT OR IGNORE INTO family_links (parent_id, child_id, created_at) VALUES (?, ?, ?)")
      .bind(user.id, found.child_id, Date.now())
      .run();
    const child = await env.DB.prepare("SELECT id, name FROM users WHERE id = ?").bind(found.child_id).first();
    return json({ child });
  },

  // Solo para cuentas que el apoderado creó: un estudiante con cuenta propia
  // la recupera con su código, y vincularse no da acceso a ella.
  async "POST /api/family/children/:id/password"({ request, env, user, params, waitUntil }) {
    requireRole(user, "parent", "Solo un apoderado puede cambiar esta contraseña.");
    await limit(env, "childPasswordReset", user.id, undefined, waitUntil);
    const child = await childOf(env, user, params.id);
    if (child.consent_by !== user.id)
      fail(403, "Este estudiante tiene cuenta propia: recupera su contraseña con su código de recuperación.");
    const password = cleanPassword((await readJson(request)).password);
    await env.DB.prepare("UPDATE users SET password_hash = ? WHERE id = ?")
      .bind(await hashPassword(password), child.id)
      .run();
    await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(child.id).run();
    return json({ ok: true });
  },

  // Quita el vínculo; si el apoderado creó la cuenta, la elimina.
  async "DELETE /api/family/children/:id"({ env, user, params }) {
    requireRole(user, "parent", "Solo un apoderado puede hacer esto.");
    const child = await childOf(env, user, params.id);
    if (child.consent_by === user.id)
      await env.DB.prepare("DELETE FROM users WHERE id = ?").bind(child.id).run();
    else
      await env.DB.prepare("DELETE FROM family_links WHERE parent_id = ? AND child_id = ?")
        .bind(user.id, child.id)
        .run();
    return json({ ok: true, deleted: child.consent_by === user.id });
  },

  // Cursos y grupos PIE (vista docente B2B) ----------------------------------
  async "GET /api/classes"({ env, user }) {
    return json(await listClasses(env, user));
  },

  async "POST /api/classes"({ request, env, user }) {
    return json(await createClass(env, user, await readJson(request)), 201);
  },

  async "POST /api/classes/join"({ request, env, user, waitUntil }) {
    await limit(env, "classJoin", user.id, undefined, waitUntil);
    return json(await joinClassByCode(env, user, await readJson(request)));
  },

  async "GET /api/classes/:id"({ env, user, params }) {
    return json(await getClassDetail(env, user, params.id));
  },

  async "PUT /api/classes/:id"({ request, env, user, params }) {
    return json(await updateClass(env, user, params.id, await readJson(request)));
  },

  async "POST /api/classes/:id/rotate-code"({ request, env, user, params }) {
    await readJson(request);
    return json(await rotateClassCode(env, user, params.id));
  },

  async "DELETE /api/classes/:id"({ env, user, params }) {
    return json(await deleteClass(env, user, params.id));
  },

  async "DELETE /api/classes/:id/leave"({ env, user, params }) {
    return json(await leaveClass(env, user, params.id));
  },

  async "POST /api/classes/:id/roster"({ request, env, user, params, waitUntil }) {
    await limit(env, "roster", user.id, undefined, waitUntil);
    const body = await readJson(request);
    return json(
      await addClassRoster(env, user, params.id, body, { cleanUsername, cleanPassword }),
      201,
    );
  },

  async "POST /api/classes/:id/students/:studentId/password"({ request, env, user, params, waitUntil }) {
    await limit(env, "childPasswordReset", user.id, undefined, waitUntil);
    const body = await readJson(request);
    return json(
      await resetClassStudentPassword(env, user, params.id, params.studentId, body, {
        cleanPassword,
      }),
    );
  },

  async "DELETE /api/classes/:id/students/:studentId"({ env, user, params }) {
    return json(await removeClassStudent(env, user, params.id, params.studentId));
  },

  // Premios en casa ----------------------------------------------------------
  // El estudiante ve los premios de todos sus apoderados vinculados.
  async "GET /api/rewards"({ env, user }) {
    requireRole(user, "student", "Los premios se ven desde la cuenta del estudiante.");
    const { results: rewards } = await env.DB.prepare(
      `SELECT r.id, r.title, r.cost, u.name AS parentName
       FROM family_rewards r JOIN family_links f ON f.parent_id = r.parent_id
       JOIN users u ON u.id = r.parent_id
       WHERE f.child_id = ? ORDER BY r.cost, r.title`,
    )
      .bind(user.id)
      .all();
    const { linked } = await env.DB.prepare("SELECT COUNT(*) AS linked FROM family_links WHERE child_id = ?")
      .bind(user.id)
      .first();
    return json({
      rewards,
      linked: linked > 0,
      claims: await claimsOf(env, user.id),
      fichas: await fichasOf(env, user.id),
    });
  },

  async "POST /api/rewards"({ request, env, user }) {
    requireRole(user, "parent", "Solo un apoderado puede agregar premios.");
    const body = await readJson(request);
    const title = cleanName(body.title, "el premio", 60);
    const cost = cleanCost(body.cost);
    const { count } = await env.DB.prepare("SELECT COUNT(*) AS count FROM family_rewards WHERE parent_id = ?")
      .bind(user.id)
      .first();
    if (count >= MAX_REWARDS) fail(400, `Puedes tener hasta ${MAX_REWARDS} premios. Borra uno para agregar otro.`);
    const reward = { id: crypto.randomUUID(), title, cost };
    await env.DB.prepare("INSERT INTO family_rewards (id, parent_id, title, cost, created_at) VALUES (?, ?, ?, ?, ?)")
      .bind(reward.id, user.id, title, cost, Date.now())
      .run();
    return json({ reward }, 201);
  },

  async "DELETE /api/rewards/:id"({ env, user, params }) {
    requireRole(user, "parent", "Solo un apoderado puede borrar premios.");
    const found = await env.DB.prepare("SELECT 1 FROM family_rewards WHERE id = ? AND parent_id = ?")
      .bind(params.id, user.id)
      .first();
    if (!found) fail(404, "No encontramos ese premio.");
    // Los canjes pendientes de este premio se rechazan y devuelven las fichas.
    await env.DB.prepare(
      "UPDATE reward_claims SET status = 'rejected', decided_at = ? WHERE reward_id = ? AND status = 'pending'",
    )
      .bind(Date.now(), params.id)
      .run();
    await env.DB.prepare("DELETE FROM family_rewards WHERE id = ?").bind(params.id).run();
    return json({ ok: true });
  },

  async "POST /api/rewards/:id/claim"({ env, user, params, waitUntil }) {
    requireRole(user, "student", "Solo el estudiante puede pedir un premio.");
    const reward = await env.DB.prepare(
      `SELECT r.* FROM family_rewards r JOIN family_links f ON f.parent_id = r.parent_id
       WHERE r.id = ? AND f.child_id = ?`,
    )
      .bind(params.id, user.id)
      .first();
    if (!reward) fail(404, "Ese premio ya no está disponible.");
    const progressRow = await env.DB.prepare("SELECT state FROM progress WHERE user_id = ?")
      .bind(user.id)
      .first();
    const earned = earnedFichas(progressRow ? JSON.parse(progressRow.state) : null).total;
    const claim = {
      id: crypto.randomUUID(),
      title: reward.title,
      cost: reward.cost,
      status: "pending",
      createdAt: Date.now(),
    };
    // Inserción atómica: verifica pendientes y saldo dentro de la misma sentencia
    // para impedir doble gasto si llegan dos peticiones simultáneas.
    const inserted = await env.DB.prepare(
      `INSERT INTO reward_claims (id, child_id, parent_id, reward_id, title, cost, status, created_at)
       SELECT ?, ?, ?, ?, ?, ?, 'pending', ?
       WHERE (SELECT COUNT(*) FROM reward_claims WHERE child_id = ? AND status = 'pending') < ?
         AND (? - (SELECT COALESCE(SUM(cost), 0) FROM reward_claims WHERE child_id = ? AND status IN ('pending', 'approved'))) >= ?
       RETURNING id`,
    )
      .bind(
        claim.id,
        user.id,
        reward.parent_id,
        reward.id,
        reward.title,
        reward.cost,
        claim.createdAt,
        user.id,
        MAX_PENDING_CLAIMS,
        earned,
        user.id,
        reward.cost,
      )
      .first();
    if (!inserted) {
      const { pending } = await env.DB.prepare(
        "SELECT COUNT(*) AS pending FROM reward_claims WHERE child_id = ? AND status = 'pending'",
      )
        .bind(user.id)
        .first();
      if (pending >= MAX_PENDING_CLAIMS)
        fail(400, "Ya tienes varios premios esperando respuesta. Espera a que tu apoderado los revise.");
      const { balance } = await fichasOf(env, user.id, earned);
      fail(400, `Te faltan ${Math.max(1, reward.cost - balance)} fichas para este premio. ¡Sigue practicando!`);
    }
    await runBackground(
      waitUntil,
      notifyParentRewardClaim(env, reward.parent_id, user.name, reward.title, reward.cost),
    );
    return json({ claim, fichas: await fichasOf(env, user.id, earned) }, 201);
  },

  // Aprobar descuenta las fichas; «ahora no» las devuelve.
  async "POST /api/claims/:id"({ request, env, user, params }) {
    requireRole(user, "parent", "Solo un apoderado puede responder un canje.");
    const { approve } = await readJson(request);
    if (typeof approve !== "boolean") fail(400, "Indica si apruebas el canje.");
    const status = approve ? "approved" : "rejected";
    const updated = await env.DB.prepare(
      "UPDATE reward_claims SET status = ?, decided_at = ? WHERE id = ? AND parent_id = ? AND status = 'pending' RETURNING id",
    )
      .bind(status, Date.now(), params.id, user.id)
      .first();
    if (!updated) fail(404, "Ese canje ya fue respondido o no existe.");
    return json({ ok: true, status });
  },

  // Recordatorio diario ----------------------------------------------------------
  async "GET /api/push/key"({ env }) {
    return json({ key: env.VAPID_PUBLIC_KEY || null });
  },

  async "PUT /api/push"({ request, env, user }) {
    const body = await readJson(request);
    if (!isPushEndpoint(body.endpoint)) fail(400, "Este navegador no es compatible con los recordatorios.");
    const hour = Number(body.hour);
    if (!Number.isInteger(hour) || hour < 0 || hour > 23) fail(400, "Elige una hora válida.");
    if (!isTimeZone(body.timeZone)) fail(400, "Zona horaria inválida.");
    await env.DB.prepare(
      `INSERT INTO push_subscriptions (endpoint, user_id, remind_hour, time_zone, created_at) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(endpoint) DO UPDATE SET user_id = excluded.user_id, remind_hour = excluded.remind_hour, time_zone = excluded.time_zone`,
    )
      .bind(body.endpoint, user.id, hour, body.timeZone, Date.now())
      .run();
    return json({ ok: true });
  },

  async "DELETE /api/push"({ request, env, user }) {
    const { endpoint } = await readJson(request);
    await env.DB.prepare("DELETE FROM push_subscriptions WHERE endpoint = ? AND user_id = ?")
      .bind(String(endpoint || ""), user.id)
      .run();
    return json({ ok: true });
  },

  // Texto que muestra el service worker al recibir el aviso.
  async "GET /api/reminder"({ env, user }) {
    const row = await env.DB.prepare("SELECT state FROM progress WHERE user_id = ?").bind(user.id).first();
    return json(reminderText(row ? JSON.parse(row.state) : null));
  },

  // Telegram (recordatorios diarios, resumen semanal y premios) ------------------
  async "GET /api/telegram"({ env, user }) {
    return json(await getTelegramStatus(env, user));
  },

  async "POST /api/telegram/link"({ request, env, user, waitUntil }) {
    await limit(env, "telegramLink", user.id, undefined, waitUntil);
    const body = await readJson(request);
    const res = await createTelegramLinkCode(env, user, body);
    if (res.error) fail(res.status, res.error);
    return json(res, 201);
  },

  async "PUT /api/telegram"({ request, env, user }) {
    const body = await readJson(request);
    const res = await updateTelegramSettings(env, user, body);
    if (res.error) fail(res.status, res.error);
    return json(res);
  },

  async "DELETE /api/telegram"({ env, user }) {
    await unlinkTelegram(env, user.id);
    return json({ ok: true });
  },

  async "POST /api/telegram/webhook"({ request, env }) {
    const body = await readJson(request);
    const res = await handleTelegramWebhook(request, env, body);
    return json(res.body, res.status);
  },

  // Medición anónima ----------------------------------------------------------------
  // Contadores por lección y ejercicio: dónde se traban los estudiantes. No se
  // guarda quién, ni la IP, ni la respuesta.
  async "POST /api/metrics"({ request, env, waitUntil }) {
    await limit(env, "metrics", clientIp(request), undefined, waitUntil);
    const events = (await readJson(request)).events;
    if (!Array.isArray(events) || events.length > 20) fail(400, "Eventos inválidos.");
    // Valida todo el lote antes de escribir y agrupa eventos repetidos.
    const counts = new Map();
    for (const e of events) {
      if (!/^[a-z0-9][a-z0-9-]{0,79}$/.test(String(e?.lesson)) || !Number.isInteger(e.step) || e.step < 0 || e.step > 9 || !METRIC_KINDS.includes(e.kind))
        fail(400, "Eventos inválidos.");
      const key = `${e.lesson}|${e.step}|${e.kind}`;
      const entry = counts.get(key);
      if (entry) entry.count++;
      else counts.set(key, { lesson: e.lesson, step: e.step, kind: e.kind, count: 1 });
    }
    const day = new Date().toISOString().slice(0, 10);
    for (const entry of counts.values()) {
      await env.DB.prepare(
        `INSERT INTO lesson_metrics (lesson, step, kind, day, count) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(lesson, step, kind, day) DO UPDATE SET count = count + excluded.count`,
      )
        .bind(entry.lesson, entry.step, entry.kind, day, entry.count)
        .run();
    }
    return json({ ok: true });
  },

  async "GET /api/metrics"({ env, user }) {
    if (!isAdmin(env, user)) fail(403, "Solo la administración puede ver las métricas.");
    const since = new Date(Date.now() - 90 * 86400000).toISOString().slice(0, 10);
    const { results } = await env.DB.prepare(
      "SELECT lesson, step, kind, SUM(count) AS count FROM lesson_metrics WHERE day >= ? GROUP BY lesson, step, kind",
    )
      .bind(since)
      .all();
    // Totales por día para comparar antes y después de un cambio (180 días).
    const from = new Date(Date.now() - 180 * 86400000).toISOString().slice(0, 10);
    const { results: daily } = await env.DB.prepare(
      "SELECT day, kind, SUM(count) AS count FROM lesson_metrics WHERE day >= ? GROUP BY day, kind ORDER BY day",
    )
      .bind(from)
      .all();
    return json({ since, metrics: results, daily });
  },

  // Revisión con IA del desarrollo a mano ----------------------------------------
  async "POST /api/work/review"({ request, env, user, waitUntil }) {
    await requireAccess(env, user);
    await limit(env, "workReview", user.id, undefined, waitUntil);
    await limit(env, "workReviewAll", "app", "El búho ya revisó muchas fotos hoy. Tu foto quedó guardada en tu cuaderno.", waitUntil);
    try {
      const review = await reviewWork(env, readReviewRequest(await readJson(request, MAX_IMAGE + 4096)));
      return json({ review });
    } catch (err) {
      if (err instanceof ReviewError) fail(err.status, err.message);
      throw err;
    }
  },

  // Búho tutor ------------------------------------------------------------------
  async "POST /api/coach/reflection"({ request, env, user, waitUntil }) {
    await requireAccess(env, user);
    await limit(env, "reflection", user.id, "Ya le escribiste mucho al búho por esta hora. Lo que escribiste quedó en tu cuaderno.", waitUntil);
    await limit(env, "coachAll", "app", "El búho ya respondió mucho hoy. Lo que escribiste quedó en tu cuaderno.", waitUntil);
    try {
      return json({ reply: await reflect(env, readReflectionRequest(await readJson(request))) });
    } catch (err) {
      if (err instanceof ReviewError) fail(err.status, err.message);
      throw err;
    }
  },

  async "POST /api/coach/encouragement"({ request, env, user, waitUntil }) {
    await requireAccess(env, user);
    await limit(env, "encouragement", user.id, "El búho ya te dio tu frase de hoy.", waitUntil);
    await limit(env, "coachAll", "app", "El búho descansa por hoy.", waitUntil);
    try {
      return json(await encourage(env, readEncouragementRequest(await readJson(request))));
    } catch (err) {
      if (err instanceof ReviewError) fail(err.status, err.message);
      throw err;
    }
  },

  // Planes y pago con Flow -------------------------------------------------------
  async "GET /api/billing/pricing"({ env }) {
    return json(await publicPricing(env), 200, { "cache-control": "public, max-age=60" });
  },

  async "GET /api/billing/status"({ env, user }) {
    return json(await billingStatus(env, user));
  },

  async "POST /api/billing/checkout"({ request, env, user, waitUntil }) {
    await limit(env, "billing", user.id, "Hiciste muchos intentos de pago. Espera un rato y vuelve a probar.", waitUntil);
    return json(await checkout(env, user, await readJson(request), canonicalOrigin(env, request)));
  },

  async "POST /api/billing/cancel"({ request, env, user }) {
    await readJson(request);
    return json(await cancelSubscription(env, user));
  },

  // Flow devuelve aquí el navegador tras registrar la tarjeta (sin cookie).
  async "POST /api/billing/card-return"({ request, env, waitUntil }) {
    await limit(env, "billingReturn", clientIp(request), undefined, waitUntil);
    try {
      return redirect(await cardReturn(env, await flowToken(request)));
    } catch (err) {
      if (err instanceof FlowError) return redirect("/aprender?pago=error#planes");
      throw err;
    }
  },
  async "GET /api/billing/card-return"(ctx) {
    return routes["POST /api/billing/card-return"](ctx);
  },

  // Año escolar (pago único): Flow avisa el pago (urlConfirmation) y devuelve
  // el navegador (urlReturn), ambos sin cookie y solo con el token.
  async "POST /api/billing/payment-confirm"({ request, env, waitUntil }) {
    await limit(env, "billingReturn", clientIp(request), undefined, waitUntil);
    try {
      await confirmPayment(env, await flowToken(request));
    } catch (err) {
      if (!(err instanceof FlowError)) throw err;
    }
    return new Response("ok", { headers: { "content-type": "text/plain" } });
  },
  async "POST /api/billing/payment-return"({ request, env, waitUntil }) {
    await limit(env, "billingReturn", clientIp(request), undefined, waitUntil);
    try {
      return redirect(`/aprender?pago=${await confirmPayment(env, await flowToken(request))}#planes`);
    } catch (err) {
      if (err instanceof FlowError) return redirect("/aprender?pago=error#planes");
      throw err;
    }
  },
  async "GET /api/billing/payment-return"(ctx) {
    return routes["POST /api/billing/payment-return"](ctx);
  },

  // Aviso de Flow tras cada cobro (urlCallback de los planes).
  async "POST /api/billing/flow-callback"({ request, env, waitUntil }) {
    await limit(env, "billingReturn", clientIp(request), undefined, waitUntil);
    try {
      await paymentCallback(env, await flowToken(request));
    } catch (err) {
      // Flow reintenta si no respondemos 200; un error nuestro no debe repetirse en bucle.
      if (!(err instanceof FlowError)) throw err;
    }
    return new Response("ok", { headers: { "content-type": "text/plain" } });
  },

  // Catálogo central ------------------------------------------------------------
  async "GET /api/catalog"({ env }) {
    const row = await env.DB.prepare("SELECT data, updated_at FROM catalog WHERE id = 1").first();
    return json(row ? { catalog: JSON.parse(row.data), updatedAt: row.updated_at } : { catalog: null, updatedAt: null });
  },

  async "PUT /api/catalog"({ request, env, user }) {
    if (!isAdmin(env, user)) fail(403, "Solo la administración puede publicar contenido.");
    let catalog;
    try {
      catalog = validateCatalog((await readJson(request, MAX_CATALOG)).catalog);
    } catch (err) {
      if (err instanceof HttpError) throw err;
      fail(400, err.message);
    }
    const updatedAt = Date.now();
    await env.DB.prepare(
      `INSERT INTO catalog (id, data, updated_at) VALUES (1, ?, ?)
       ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`,
    )
      .bind(JSON.stringify(catalog), updatedAt)
      .run();
    return json({ catalog, updatedAt });
  },

  // Solicitudes de colegios, sostenedores y equipos PIE -------------------------
  async "POST /api/inquiries"({ request, env, waitUntil }) {
    await limit(
      env,
      "inquiry",
      clientIp(request),
      "Ya recibimos varias solicitudes desde tu conexión. Vuelve a intentarlo en una hora.",
      waitUntil,
    );
    const body = await readJson(request);
    // Campo trampa invisible: frena bots sin delatar la validación.
    if (String(body.website || "").trim()) return json({ ok: true }, 201);
    const name = cleanName(body.name, "tu nombre y cargo", 80);
    const organization = cleanName(body.organization, "el establecimiento o comuna", 120);
    const email = cleanEmail(body.email);
    const rawStudents = String(body.students || "").trim().replace(/\s+/g, " ");
    if (rawStudents.length > 40) fail(400, "Indica la cantidad estimada de alumnos en menos de 40 caracteres.");
    const rawMessage = String(body.message || "").trim().replace(/\s+/g, " ");
    if (rawMessage.length > 800) fail(400, "El mensaje es muy largo (máximo 800 caracteres).");
    const combinedMessage = rawStudents
      ? (rawMessage ? `[Alumnos estimados: ${rawStudents}] ${rawMessage}` : `[Alumnos estimados: ${rawStudents}]`).slice(0, 800)
      : rawMessage;
    const inquiry = {
      id: crypto.randomUUID(),
      name,
      organization,
      email,
      message: combinedMessage,
      createdAt: Date.now(),
    };
    await env.DB.prepare(
      "INSERT INTO school_inquiries (id, name, organization, email, message, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    )
      .bind(inquiry.id, inquiry.name, inquiry.organization, inquiry.email, inquiry.message, inquiry.createdAt)
      .run();
    if (env.TELEGRAM_BOT_TOKEN) {
      await runBackground(
        waitUntil,
        (async () => {
          const { results } = await env.DB.prepare(
            "SELECT u.id, u.email, t.chat_id FROM telegram_links t JOIN users u ON u.id = t.user_id",
          ).all();
          const chatIds = results.filter((row) => isAdmin(env, row)).map((row) => row.chat_id);
          await notifySchoolInquiry(env, chatIds, inquiry);
        })(),
      );
    }
    return json({ ok: true, id: inquiry.id }, 201);
  },

  async "GET /api/inquiries"({ env, user }) {
    if (!isAdmin(env, user)) fail(403, "Solo la administración puede ver las solicitudes.");
    const { results } = await env.DB.prepare(
      "SELECT id, name, organization, email, message, created_at AS createdAt FROM school_inquiries ORDER BY created_at DESC LIMIT 100",
    ).all();
    return json({ inquiries: results });
  },
};

// «photo»: la foto obligatoria frenó la respuesta; «game»: terminó el minijuego; «sheet»: completó una hoja al 100 %.
// first-*: primer intento sin pistas en una lección; review-*: lo mismo en
// repasos y desafío diario (¿se recuerda a los días?); method: abrió los pasos.
const METRIC_KINDS = ["correct", "wrong", "hint", "revealed", "photo", "game", "sheet", "first-right", "first-miss", "review-right", "review-miss", "method"];

const PUBLIC = new Set([
  "POST /api/metrics",
  "POST /api/inquiries",
  "POST /api/auth/register",
  "POST /api/auth/login",
  "POST /api/auth/recover",
  "POST /api/auth/logout",
  "GET /api/catalog",
  "GET /api/billing/pricing",
  "GET /api/push/key",
  "POST /api/telegram/webhook",
  "POST /api/billing/card-return",
  "GET /api/billing/card-return",
  "POST /api/billing/flow-callback",
  "POST /api/billing/payment-confirm",
  "POST /api/billing/payment-return",
  "GET /api/billing/payment-return",
]);

const COMPILED_ROUTES = Object.keys(routes).map((key) => {
  const [method, pattern] = key.split(" ");
  const names = [];
  const re = new RegExp("^" + pattern.replace(/:(\w+)/g, (_, n) => (names.push(n), "([^/]+)")) + "$");
  return { key, method, names, re };
});

function match(method, pathname) {
  for (const r of COMPILED_ROUTES) {
    if (r.method !== method) continue;
    const found = pathname.match(r.re);
    if (found) {
      const params = {};
      try {
        for (let i = 0; i < r.names.length; i++) params[r.names[i]] = decodeURIComponent(found[i + 1]);
      } catch {
        fail(400, "Ruta inválida.");
      }
      return { key: r.key, params };
    }
  }
  return null;
}

const MUTATING = new Set(["POST", "PUT", "DELETE", "PATCH"]);
// Llegan desde otro sitio por diseño; cada una se verifica con su servicio.
// Llegan desde Flow (otro sitio) sin cookie: solo traen un token que se verifica con Flow.
const ORIGIN_EXEMPT = new Set([
  "POST /api/telegram/webhook",
  "POST /api/billing/card-return",
  "POST /api/billing/flow-callback",
  "POST /api/billing/payment-confirm",
  "POST /api/billing/payment-return",
]);

function assertSameOrigin(request, routeKey) {
  if (!MUTATING.has(request.method) || ORIGIN_EXEMPT.has(routeKey)) return;
  const expected = new URL(request.url).origin;
  const origin = request.headers.get("origin");
  if (origin !== null && origin !== expected)
    fail(403, "Origen de la petición no permitido.");
  const fetchSite = (request.headers.get("sec-fetch-site") || "").toLowerCase();
  if (fetchSite === "cross-site")
    fail(403, "Origen de la petición no permitido.");
}

export async function handle(request, env, waitUntil) {
  let pathname = "";
  try {
    ({ pathname } = new URL(request.url));
    const route = match(request.method, pathname);
    if (!route) fail(404, "Ruta no encontrada.");
    assertSameOrigin(request, route.key);
    const user = PUBLIC.has(route.key) ? null : await currentUser(request, env);
    if (!PUBLIC.has(route.key) && !user) fail(401, "Tu sesión terminó. Vuelve a entrar.");
    return await routes[route.key]({ request, env, user, params: route.params, waitUntil });
  } catch (err) {
    if (err instanceof HttpError || err instanceof ClassError || err instanceof FlowError)
      return json({ error: err.message }, err.status);
    console.error(
      JSON.stringify({
        event: "api_error",
        method: request.method,
        path: pathname,
        error: err instanceof Error ? err.message : String(err),
      }),
    );
    return json({ error: "Ocurrió un error en el servidor." }, 500);
  }
}
