import { readSession, endSession, clearAccountStorage, progressKey, startAccountSession } from "./auth.js";
import { api } from "./api.js";
import { registerServiceWorker } from "./notify.js";
import { withoutPhotos } from "./learning.js";
const getSession = () => {
  try {
    return readSession(localStorage);
  } catch {
    return null;
  }
};
const session = getSession();
if (!session) location.replace("./?login=1");
else {
  document.querySelector("#session-name").textContent = session.name;
  document.querySelector(".avatar").textContent = session.name[0].toUpperCase();
  document.querySelector("#logout").onclick = async () => {
    let syncedLogout = false;
    if (session.mode === "account") {
      // Sube el último avance pendiente antes de cerrar la sesión y limpiar el equipo.
      if (session.role !== "teacher") {
        try {
          const raw = localStorage.getItem(progressKey(session));
          if (raw) await api.putProgress(withoutPhotos(JSON.parse(raw)));
        } catch {}
      }
      syncedLogout = await api.logout().then(() => true, () => false);
    }
    try {
      // En equipos compartidos no quedan notas ni fotos tras salir en línea,
      // y en cuentas escolares/infantiles se limpian siempre incluso sin red.
      if (session.mode === "account" && (syncedLogout || session.managedByParent)) {
        clearAccountStorage(localStorage, session);
      }
      endSession(localStorage);
      location.replace("./");
    } catch {
      alert(
        "No se pudo cerrar la sesión. Permite el almacenamiento del navegador e inténtalo de nuevo.",
      );
    }
  };
  const check = () => {
    if (!getSession()) location.replace("./?login=1");
  };
  window.addEventListener("storage", check);
  window.addEventListener("pageshow", check);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) check();
  });
  setTimeout(check, Math.max(0, session.expiresAt - Date.now()));
  // Sin conexión se sigue practicando; solo una sesión rechazada obliga a entrar.
  // También refresca nombre, rol y permisos guardados en el dispositivo.
  if (session.mode === "account")
    api.me().then(
      ({ user, access }) => {
        const changed =
          user.isAdmin !== session.isAdmin ||
          user.role !== session.role ||
          // Recargar solo si cambia si puede practicar o no; los días que
          // quedan la app los lee al dibujar cada pantalla.
          (access?.status === "expired") !== (session.access?.status === "expired");
        startAccountSession(localStorage, user, Date.now(), access);
        if (changed) location.reload();
      },
      (err) => {
        if (err.status === 401) {
          endSession(localStorage);
          location.replace("./?login=1");
        }
      },
    );
  registerServiceWorker();
  await import("./app.js");
}
