import {
  readSession,
  startSession,
  startAccountSession,
  progressKey,
  DEMO_PROGRESS_KEY,
} from "./auth.js";
import { api } from "./api.js";
import { registerServiceWorker } from "./notify.js";
const $ = (s) => document.querySelector(s);
const dialog = $("#login-dialog");
const error = $("#login-error");
const tabs = [...document.querySelectorAll("[data-tab]")];
const panels = ["panel-login", "panel-register", "panel-demo", "panel-recover", "panel-code"];
const getSession = () => {
  try {
    return readSession(localStorage);
  } catch {
    return null;
  }
};
const destinations = ["#sala", "#ruta", "#hoja", "#repaso", "#cuaderno", "#tarea", "#familia", "#contenido"];
const destination = (role = getSession()?.role) =>
  "./aprender" +
  (destinations.includes(location.hash)
    ? location.hash
    : role === "teacher"
      ? "#sala"
      : "#ruta");
const storageError =
  "No pudimos guardar la sesión. Permite el almacenamiento del navegador e inténtalo de nuevo.";

const panelFirstFocus = {
  "panel-login": "#login-user",
  "panel-register": "#register-name",
  "panel-demo": "#demo-login",
  "panel-recover": "#recover-login",
};

function focusPanelField(panel) {
  const sel = panelFirstFocus[panel];
  const el = sel ? $(sel) : null;
  if (el && !el.hidden) el.focus();
}

function show(panel, focusTab = false) {
  for (const id of panels) $("#" + id).hidden = id !== panel;
  for (const tab of tabs) {
    const selected = tab.getAttribute("aria-controls") === panel;
    tab.setAttribute("aria-selected", selected);
    tab.tabIndex = selected ? 0 : -1;
    if (selected && focusTab) tab.focus();
  }
  // Recuperación y código no son pestañas: se ocultan las pestañas.
  $(".auth-tabs").hidden = panel === "panel-code" || panel === "panel-recover";
  error.textContent = "";
}
tabs.forEach((tab, i) => {
  tab.onclick = () => show(tab.getAttribute("aria-controls"));
  tab.onkeydown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step)
      show(tabs[(i + step + tabs.length) % tabs.length].getAttribute("aria-controls"), true);
  };
});
for (const link of document.querySelectorAll("[data-show]"))
  link.onclick = () => {
    show(link.dataset.show);
    focusPanelField(link.dataset.show);
  };

// Estudiantes: solo desde los 14 años (Ley 21.719). Menores: su apoderado.
const register = $("#panel-register");
function syncRole() {
  const student = register.elements.role.value === "student";
  $("#age-row").hidden = !student;
  $("#under14-note").hidden = !student;
}
for (const radio of register.elements.role) radio.onchange = syncRole;
syncRole();

document.querySelectorAll("[data-login], [data-signup]").forEach((button) => {
  const isSignup = button.hasAttribute("data-signup");
  const presetRole = button.dataset.signupRole;
  if (getSession() && !presetRole) button.textContent = "Volver a mi ruta ↗";
  button.onclick = () => {
    if (getSession()) location.assign(destination());
    else {
      if (isSignup && presetRole) {
        const radio = register.querySelector(`input[name="role"][value="${presetRole}"]`);
        if (radio) {
          radio.checked = true;
          syncRole();
        }
      }
      const targetPanel = isSignup ? "panel-register" : "panel-login";
      show(targetPanel);
      dialog.showModal();
      focusPanelField(targetPanel);
    }
  };
});
// Cierre de la portada: el correo pasa directo al formulario de registro.
const closingForm = $("#closing-form");
if (getSession()) {
  closingForm.querySelector('button[type="submit"]').textContent = "Volver a mi ruta ↗";
  for (const el of closingForm.querySelectorAll("label, input")) el.hidden = true;
}
closingForm.onsubmit = (e) => {
  e.preventDefault();
  if (getSession()) return location.assign(destination());
  const email = $("#closing-email");
  if (!email.checkValidity()) {
    $("#closing-error").textContent = "Escribe un correo válido, por ejemplo nombre@correo.cl.";
    email.focus();
    return;
  }
  $("#closing-error").textContent = "";
  show("panel-register");
  $("#register-email").value = email.value.trim();
  dialog.showModal();
  $("#register-name").focus();
};

// Solicitudes de piloto para colegios, sostenedores y equipos PIE.
const schoolForm = $("#school-form");
if (schoolForm) {
  schoolForm.onsubmit = async (e) => {
    e.preventDefault();
    const status = $("#school-status");
    const button = schoolForm.querySelector('button[type="submit"]');
    const data = Object.fromEntries(new FormData(schoolForm));
    status.className = "school-status err";
    if (!String(data.name || "").trim()) {
      status.textContent = "Escribe tu nombre y cargo para saber a quién responder.";
      $("#school-name").focus();
      return;
    }
    if (!String(data.organization || "").trim()) {
      status.textContent = "Indica el nombre del establecimiento o comuna.";
      $("#school-org").focus();
      return;
    }
    if (!$("#school-email").checkValidity()) {
      status.textContent = "Escribe un correo válido, por ejemplo nombre@colegio.cl.";
      $("#school-email").focus();
      return;
    }
    status.textContent = "";
    const original = button.innerHTML;
    button.disabled = true;
    button.textContent = "Enviando…";
    try {
      await api.submitInquiry(data);
      schoolForm.reset();
      status.className = "school-status ok";
      status.textContent =
        "¡Recibimos tu solicitud! Te responderemos a tu correo dentro de 48 horas hábiles.";
    } catch (err) {
      status.className = "school-status err";
      status.textContent =
        err.status === 0
          ? "No pudimos enviar el formulario ahora. Revisa tu conexión e inténtalo en unos minutos."
          : err.message;
    } finally {
      button.disabled = false;
      button.innerHTML = original;
    }
  };
}

$("#close-login").onclick = () => dialog.close();
$("#cancel-login").onclick = () => dialog.close();

// Demo sin registro. Si en este navegador hay una cuenta abierta, se avisa
// antes de reemplazar la sesión: la cuenta no se borra, pero la sesión local sí.
const sessionDialog = $("#session-dialog");
let pendingDemoRole = "student";
function openDemo(role, replace = false) {
  const existing = getSession();
  if (existing && !replace) {
    if (existing.role === role) {
      location.assign(role === "teacher" ? "./aprender#sala" : destination("student"));
      return;
    }
    if (existing.mode === "account") {
      pendingDemoRole = role;
      $("#session-title").textContent =
        role === "teacher" ? "Abrir la demo docente" : "Abrir la demo de estudiante";
      $("#session-text").textContent =
        "Estás con tu cuenta abierta en este navegador. La demo reemplaza la sesión mientras la usas; tu cuenta no se borra y puedes volver a entrar cuando quieras.";
      $("#session-open-label").textContent =
        role === "teacher" ? "Abrir demo docente" : "Abrir demo de estudiante";
      sessionDialog.showModal();
      return;
    }
  }
  try {
    startSession(localStorage, Date.now(), role);
    location.assign(role === "teacher" ? "./aprender#sala" : destination("student"));
  } catch {
    show("panel-demo");
    dialog.showModal();
    error.textContent = storageError;
  }
}
$("#session-open").onclick = () => {
  sessionDialog.close();
  openDemo(pendingDemoRole, true);
};
$("#session-cancel").onclick = () => sessionDialog.close();
$("#close-session").onclick = () => sessionDialog.close();
$("#demo-login").onclick = () => openDemo("student");
$("#demo-teacher-login").onclick = () => openDemo("teacher");
document.querySelectorAll("[data-demo]").forEach((btn) => {
  btn.onclick = () => openDemo("student");
});
document.querySelectorAll("[data-teacher-demo]").forEach((btn) => {
  btn.onclick = () => openDemo("teacher");
});

// Tras registrarse o recuperar, se muestra el código antes de entrar.
function showRecoveryCode(code) {
  $("#recovery-code").textContent = code;
  $("#code-saved").checked = false;
  $("#code-continue").disabled = true;
  show("panel-code");
}
$("#code-saved").onchange = (e) => ($("#code-continue").disabled = !e.target.checked);
$("#code-continue").onclick = () => location.assign(destination());
$("#copy-code").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("#recovery-code").textContent);
    $("#copy-code").textContent = "¡Copiado!";
  } catch {
    $("#copy-code").textContent = "Cópialo a mano";
  }
};
$("#download-code").onclick = () => {
  const text = `Código de recuperación de socatres: ${$("#recovery-code").textContent}\nÚsalo en «¿Olvidaste tu contraseña?» si no recuerdas tu contraseña.\n`;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  a.download = "socatres-codigo-de-recuperacion.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};

async function submit(form, action) {
  const button = form.querySelector('button[type="submit"]');
  const data = Object.fromEntries(new FormData(form));
  if (action === "register") {
    data.age14 = data.role === "student" ? $("#register-age14").checked : undefined;
    if (data.role === "student" && !data.age14) {
      error.textContent =
        "Si tienes menos de 14 años, tu apoderado debe crear tu cuenta desde la suya.";
      return;
    }
  }
  error.textContent = "";
  button.disabled = true;
  try {
    const { user, recoveryCode } = await api[action](data);
    const session = startAccountSession(localStorage, user);
    // Quien probó la demo y crea su cuenta conserva lo que ya practicó.
    const demo = localStorage.getItem(DEMO_PROGRESS_KEY);
    if (action === "register" && user.role === "student" && demo && !localStorage.getItem(progressKey(session)))
      localStorage.setItem(progressKey(session), demo);
    if (recoveryCode) showRecoveryCode(recoveryCode);
    else location.assign(destination(user.role));
  } catch (err) {
    error.textContent = err.status === undefined ? storageError : err.message;
  } finally {
    button.disabled = false;
  }
}
for (const [id, action] of [
  ["#panel-login", "login"],
  ["#panel-register", "register"],
  ["#panel-recover", "recover"],
]) {
  const form = $(id);
  form.onsubmit = (e) => {
    e.preventDefault();
    submit(form, action);
  };
}

registerServiceWorker();
if (new URLSearchParams(location.search).has("login")) {
  show("panel-login");
  dialog.showModal();
}
// Desde el aviso de la demo: abre directamente el registro (y preselecciona docente si viene de #sala).
if (new URLSearchParams(location.search).has("registro") && !getSession()) {
  if (new URLSearchParams(location.search).get("registro") === "docente") {
    const teacherRadio = register.querySelector('input[name="role"][value="teacher"]');
    if (teacherRadio) {
      teacherRadio.checked = true;
      syncRole();
    }
  }
  show("panel-register");
  dialog.showModal();
}
if (destinations.includes(location.hash)) {
  if (getSession()) location.replace(destination());
  else if (!dialog.open) {
    show("panel-login");
    dialog.showModal();
  }
}

// Parallax del hero (ver landing.css), con un cuadro de animación por cambio y
// el mouse suavizado para que no salte. Con «reducir movimiento» no se activa.
// - Dos columnas («wide»): cada capa sigue el scroll a su ritmo y el mouse.
// - Una columna («mobile»): el pizarrón queda bajo el texto, así que el
//   desplazamiento depende de dónde está el dibujo en la pantalla (--py, de -1
//   a 1) y no del scroll total; el fondo y los trazos se mueven unos pocos px.
const hero = document.querySelector(".hero");
const visual = hero?.querySelector(".hero-visual");
const wide = matchMedia("(min-width: 721px)");
if (hero && visual && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  let sy = 0,
    py = 0,
    mx = 0,
    my = 0,
    tx = 0,
    ty = 0,
    frame = 0;
  const draw = () => {
    frame = 0;
    mx += (tx - mx) * 0.12;
    my += (ty - my) * 0.12;
    hero.style.setProperty("--sy", sy.toFixed(1));
    hero.style.setProperty("--py", py.toFixed(3));
    hero.style.setProperty("--mx", mx.toFixed(3));
    hero.style.setProperty("--my", my.toFixed(3));
    if (Math.abs(tx - mx) > 0.002 || Math.abs(ty - my) > 0.002) frame = requestAnimationFrame(draw);
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const onScroll = () => {
    if (wide.matches) {
      const next = Math.min(Math.max(scrollY, 0), hero.offsetHeight);
      if (next === sy) return;
      sy = next;
    } else {
      const r = visual.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      py = Math.min(Math.max((r.top + r.height / 2 - innerHeight / 2) / innerHeight, -1), 1);
    }
    request();
  };
  const sync = () => {
    hero.dataset.parallax = wide.matches ? "wide" : "mobile";
    sy = py = 0;
    onScroll();
    request();
  };
  wide.addEventListener("change", sync);
  addEventListener("scroll", onScroll, { passive: true });
  sync();
  if (mouse) {
    hero.addEventListener("pointermove", (e) => {
      if (!wide.matches) return;
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      request();
    });
    hero.addEventListener("pointerleave", () => {
      tx = ty = 0;
      request();
    });
  }
}

// Menú móvil accesible (≤ 720 px): abre/cierra los enlaces de sección.
const navToggle = $("#nav-toggle");
const navMenu = $("#nav-menu");
if (navToggle && navMenu) {
  const setMenuOpen = (open) => {
    navToggle.setAttribute("aria-expanded", String(open));
    navMenu.classList.toggle("is-open", open);
  };
  navToggle.onclick = () => setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
  for (const a of navMenu.querySelectorAll("a")) a.onclick = () => setMenuOpen(false);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (navMenu.classList.contains("is-open") && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      setMenuOpen(false);
    }
  });
}

// Precio fundador dinámico desde el backend (GET /api/billing/pricing):
// muestra los cupos reales y pasa a $14.990 sin insignia cuando se agotan.
const clp = (n) => `$${Number(n).toLocaleString("es-CL")}`;
(async () => {
  try {
    const p = await api.pricing();
    if (!p || typeof p.studentPrice !== "number") return;
    const priceEl = document.querySelector("[data-student-price]");
    const badgeEl = document.querySelector("[data-founder-badge]");
    const anchorEl = document.querySelector("[data-founder-anchor]");
    const heroPriceEl = document.querySelector("[data-hero-price]");
    const formatted = clp(p.studentPrice);
    if (priceEl) priceEl.textContent = formatted;
    if (heroPriceEl) {
      heroPriceEl.textContent = `$0 hoy · Después desde ${formatted}/mes · Cancelas cuando quieras`;
    }
    if (p.founderActive && p.founderLeft > 0) {
      if (badgeEl) {
        badgeEl.hidden = false;
        badgeEl.textContent = `Precio fundador · Quedan ${p.founderLeft} de ${p.founderCap} cupos`;
      }
      if (anchorEl) anchorEl.hidden = false;
    } else {
      if (badgeEl) badgeEl.hidden = true;
      if (anchorEl) anchorEl.hidden = true;
    }
  } catch {
    // Si la API no responde (p. ej. vista estática), conserva el precio base en HTML.
  }
})();
