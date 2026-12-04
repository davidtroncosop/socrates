import { C } from "../anim.js";

// Iconos vectoriales editoriales (duotono limpio con la paleta de Socatres)
// que reemplazan emojis genéricos del sistema operativo en tarjetas y listas.

function Tile({ bg, border, children, size = 64 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      style={{ display: "block", flexShrink: 0 }}
    >
      <rect x="2" y="2" width="60" height="60" rx="16" fill={bg} stroke={border} strokeWidth="2.5" />
      {children}
    </svg>
  );
}

const ICONS = {
  // Cilindro 3D geométrico (reemplaza 🥫)
  "🥫": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <path d="M18 20v24c0 3.3 6.3 6 14 6s14-2.7 14-6V20" fill="#dbeafe" stroke={C.blueDark} strokeWidth="3" />
      <ellipse cx="32" cy="20" rx="14" ry="5.5" fill="#93c5fd" stroke={C.blueDark} strokeWidth="3" />
      <path d="M18 32c0 2.8 6.3 5 14 5s14-2.2 14-5" stroke={C.blue} strokeWidth="2" strokeDasharray="3.5 3" opacity="0.7" />
    </Tile>
  ),

  // Cono 3D geométrico (reemplaza 🍦)
  "🍦": (size) => (
    <Tile bg={C.amberSoft} border="#fde68a" size={size}>
      <path d="M32 13L18 45c0 3.2 6.3 5.5 14 5.5s14-2.3 14-5.5L32 13z" fill="#fde68a" stroke={C.amberDark} strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="32" cy="45" rx="14" ry="5" fill="#fbbf24" fillOpacity="0.6" stroke={C.amberDark} strokeWidth="2.8" />
      <line x1="32" y1="13" x2="32" y2="45" stroke={C.amberDark} strokeWidth="2" strokeDasharray="3 3" opacity="0.65" />
    </Tile>
  ),

  // Esfera azul 3D con meridiano (reemplaza 🔵)
  "🔵": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <circle cx="32" cy="32" r="18" fill="#3b82f6" fillOpacity="0.22" stroke={C.blue} strokeWidth="3" />
      <ellipse cx="32" cy="32" rx="18" ry="6.5" stroke={C.blue} strokeWidth="2.2" strokeDasharray="4 3" />
      <path d="M24 21a12 12 0 0 1 8-3" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="32" cy="32" r="2.8" fill={C.blueDark} />
    </Tile>
  ),

  // Doble cono / reloj de arena de Arquímedes (reemplaza 🟡)
  "🟡": (size) => (
    <Tile bg={C.amberSoft} border="#fde68a" size={size}>
      <polygon points="19,16 45,16 32,32" fill="#fbbf24" fillOpacity="0.65" stroke={C.amberDark} strokeWidth="2.8" strokeLinejoin="round" />
      <polygon points="32,32 19,48 45,48" fill="#f59e0b" fillOpacity="0.55" stroke={C.amberDark} strokeWidth="2.8" strokeLinejoin="round" />
      <circle cx="32" cy="32" r="2.5" fill={C.amberDark} />
    </Tile>
  ),

  // Etiqueta desenrollada de la esfera (reemplaza 🟠)
  "🟠": (size) => (
    <Tile bg={C.amberSoft} border="#fed7aa" size={size}>
      <rect x="13" y="21" width="38" height="22" rx="5" fill="#fdba74" fillOpacity="0.45" stroke={C.amber} strokeWidth="3" />
      <circle cx="22.5" cy="32" r="4.5" fill={C.blue} fillOpacity="0.25" stroke={C.blue} strokeWidth="2" />
      <circle cx="32" cy="32" r="4.5" fill={C.blue} fillOpacity="0.25" stroke={C.blue} strokeWidth="2" />
      <circle cx="41.5" cy="32" r="4.5" fill={C.blue} fillOpacity="0.25" stroke={C.blue} strokeWidth="2" />
    </Tile>
  ),

  // Prohibido / error clásico (reemplaza 🚫)
  "🚫": (size) => (
    <Tile bg={C.redSoft} border="#fecaca" size={size}>
      <circle cx="32" cy="32" r="16" fill="#ffffff" stroke={C.red} strokeWidth="3.5" />
      <line x1="21" y1="21" x2="43" y2="43" stroke={C.red} strokeWidth="3.8" strokeLinecap="round" />
    </Tile>
  ),

  // Alerta / atención (reemplaza ⚠️)
  "⚠️": (size) => (
    <Tile bg={C.amberSoft} border="#fde68a" size={size}>
      <path d="M32 14L50 47H14L32 14Z" fill="#fef3c7" stroke={C.amber} strokeWidth="3.4" strokeLinejoin="round" />
      <line x1="32" y1="26" x2="32" y2="36" stroke={C.amberDark} strokeWidth="3.8" strokeLinecap="round" />
      <circle cx="32" cy="42" r="2.4" fill={C.amberDark} />
    </Tile>
  ),

  // Triángulo del piso azul (reemplaza 🟦)
  "🟦": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <polygon points="15,43 49,43 37,25" fill="#3b82f6" fillOpacity="0.25" stroke={C.blue} strokeWidth="3" strokeLinejoin="round" />
      <polyline points="33,43 33,38 38,38" stroke={C.blueDark} strokeWidth="2.4" />
      <line x1="15" y1="43" x2="37" y2="25" stroke={C.blueDark} strokeWidth="3.5" strokeLinecap="round" />
    </Tile>
  ),

  // Triángulo vertical rojo (reemplaza 🟥)
  "🟥": (size) => (
    <Tile bg={C.redSoft} border="#fecaca" size={size}>
      <polygon points="18,47 46,47 46,17" fill="#ef4444" fillOpacity="0.22" stroke={C.red} strokeWidth="3" strokeLinejoin="round" />
      <polyline points="40,47 40,41 46,41" stroke={C.red} strokeWidth="2.4" />
      <line x1="18" y1="47" x2="46" y2="17" stroke={C.red} strokeWidth="3.8" strokeLinecap="round" />
    </Tile>
  ),

  // Caja 3D con diagonal espacial (reemplaza 📦)
  "📦": (size) => (
    <Tile bg="#f1f5f9" border="#cbd5e1" size={size}>
      <rect x="16" y="23" width="24" height="24" fill="#dbeafe" fillOpacity="0.35" stroke={C.beam} strokeWidth="2.6" />
      <path d="M16 23l10-9h24v24l-10 9" stroke={C.beam} strokeWidth="2.6" strokeLinejoin="round" />
      <line x1="40" y1="23" x2="50" y2="14" stroke={C.beam} strokeWidth="2.6" />
      <line x1="16" y1="47" x2="50" y2="14" stroke={C.red} strokeWidth="3.5" strokeLinecap="round" />
    </Tile>
  ),

  // Perímetro / rueda desenrollada (reemplaza 🛞)
  "🛞": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <circle cx="28" cy="28" r="13" fill="#dbeafe" stroke={C.blue} strokeWidth="3.2" />
      <line x1="28" y1="28" x2="39" y2="22" stroke={C.blueDark} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="28" cy="28" r="2.5" fill={C.blueDark} />
      <line x1="14" y1="47" x2="49" y2="47" stroke={C.blue} strokeWidth="3.5" strokeLinecap="round" />
      <polyline points="44,42 50,47 44,52" stroke={C.blue} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Tile>
  ),

  // Área en cuñas / sector circular (reemplaza 🍕)
  "🍕": (size) => (
    <Tile bg={C.amberSoft} border="#fde68a" size={size}>
      <circle cx="32" cy="32" r="16" fill="#fef3c7" stroke={C.amber} strokeWidth="3" />
      <path d="M32 32L32 16A16 16 0 0 1 46 24Z" fill={C.amber} fillOpacity="0.7" stroke={C.amberDark} strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="32" y1="16" x2="32" y2="48" stroke={C.amberDark} strokeWidth="1.8" opacity="0.45" />
      <line x1="16" y1="32" x2="48" y2="32" stroke={C.amberDark} strokeWidth="1.8" opacity="0.45" />
    </Tile>
  ),

  // Diámetro / medida / cateto (reemplaza 📏)
  "📏": (size) => (
    <Tile bg="#f1f5f9" border="#cbd5e1" size={size}>
      <line x1="14" y1="32" x2="50" y2="32" stroke={C.beam} strokeWidth="3.4" strokeLinecap="round" />
      <polyline points="20,25 13,32 20,39" stroke={C.blue} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="44,25 51,32 44,39" stroke={C.blue} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="32" y1="24" x2="32" y2="40" stroke={C.blue} strokeWidth="2.6" strokeLinecap="round" />
    </Tile>
  ),

  // Triángulo rectángulo con altura h (reemplaza 📐)
  "📐": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <polygon points="14,46 50,46 28,18" fill="#dbeafe" stroke={C.blueDark} strokeWidth="3" strokeLinejoin="round" />
      <line x1="28" y1="18" x2="28" y2="46" stroke={C.red} strokeWidth="3" strokeDasharray="4 3" />
      <polyline points="28,40 34,40 34,46" stroke={C.red} strokeWidth="2.4" />
    </Tile>
  ),

  // Raíz cuadrada (reemplaza √)
  "√": (size) => (
    <Tile bg={C.greenSoft} border="#a7f3d0" size={size}>
      <polyline points="14,35 21,35 27,46 36,19 50,19" stroke={C.green} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </Tile>
  ),

  // De adentro hacia afuera / composición (reemplaza 🎯)
  "🎯": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <circle cx="32" cy="32" r="17" stroke={C.blue} strokeWidth="2.8" strokeDasharray="5 3" />
      <circle cx="32" cy="32" r="10" fill="#bfdbfe" stroke={C.blueDark} strokeWidth="2.8" />
      <circle cx="32" cy="32" r="3.5" fill={C.blueDark} />
    </Tile>
  ),

  // Máquinas en serie / operaciones (reemplaza ⚙️)
  "⚙️": (size) => (
    <Tile bg="#f1f5f9" border="#cbd5e1" size={size}>
      <rect x="11" y="22" width="16" height="20" rx="5" fill="#dbeafe" stroke={C.blue} strokeWidth="2.8" />
      <rect x="37" y="22" width="16" height="20" rx="5" fill={C.greenSoft} stroke={C.green} strokeWidth="2.8" />
      <line x1="27" y1="32" x2="35" y2="32" stroke={C.beam} strokeWidth="3" strokeLinecap="round" />
      <polyline points="32,28 36,32 32,36" stroke={C.beam} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </Tile>
  ),

  // Ida f(x) (reemplaza 🧦➡️👟)
  "🧦➡️👟": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <rect x="11" y="23" width="14" height="18" rx="5" fill="#ffffff" stroke={C.blue} strokeWidth="2.8" />
      <rect x="39" y="23" width="14" height="18" rx="5" fill={C.blue} stroke={C.blueDark} strokeWidth="2.8" />
      <line x1="27" y1="32" x2="36" y2="32" stroke={C.blueDark} strokeWidth="3.2" strokeLinecap="round" />
      <polyline points="32,27 37,32 32,37" stroke={C.blueDark} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Tile>
  ),

  // Vuelta f⁻¹(y) (reemplaza 👟➡️🧦)
  "👟➡️🧦": (size) => (
    <Tile bg={C.amberSoft} border="#fde68a" size={size}>
      <rect x="11" y="23" width="14" height="18" rx="5" fill={C.amber} stroke={C.amberDark} strokeWidth="2.8" />
      <rect x="39" y="23" width="14" height="18" rx="5" fill="#ffffff" stroke={C.amber} strokeWidth="2.8" />
      <line x1="37" y1="32" x2="28" y2="32" stroke={C.amberDark} strokeWidth="3.2" strokeLinecap="round" />
      <polyline points="32,27 27,32 32,37" stroke={C.amberDark} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Tile>
  ),

  // Orden inverso / deshacer (reemplaza 👟)
  "👟": (size) => (
    <Tile bg={C.amberSoft} border="#fde68a" size={size}>
      <path d="M46 38c0-9-6-15-16-15H20" stroke={C.amberDark} strokeWidth="3.4" strokeLinecap="round" />
      <polyline points="26,17 19,23 26,29" stroke={C.amberDark} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="18" y1="44" x2="46" y2="44" stroke={C.amber} strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    </Tile>
  ),

  // Comprobación ida y vuelta (reemplaza 🔁)
  "🔁": (size) => (
    <Tile bg={C.greenSoft} border="#a7f3d0" size={size}>
      <path d="M18 26h26" stroke={C.green} strokeWidth="3.2" strokeLinecap="round" />
      <polyline points="38,20 45,26 38,32" stroke={C.green} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 39H20" stroke={C.blue} strokeWidth="3.2" strokeLinecap="round" />
      <polyline points="26,33 19,39 26,45" stroke={C.blue} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </Tile>
  ),

  // Base arquitectónica (reemplaza 🧱)
  "🧱": (size) => (
    <Tile bg="#f1f5f9" border="#cbd5e1" size={size}>
      <rect x="14" y="36" width="36" height="12" rx="4" fill="#bfdbfe" stroke={C.blueDark} strokeWidth="2.8" />
      <rect x="21" y="20" width="22" height="16" rx="4" fill="#ffffff" stroke={C.beam} strokeWidth="2.8" />
      <text x="32" y="32" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.blueDark}>b</text>
    </Tile>
  ),

  // Descenso / logaritmo negativo (reemplaza 📉)
  "📉": (size) => (
    <Tile bg={C.redSoft} border="#fecaca" size={size}>
      <path d="M15 20C24 22 30 30 48 45" stroke={C.red} strokeWidth="3.6" strokeLinecap="round" />
      <polyline points="40,46 49,46 48,37" stroke={C.red} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </Tile>
  ),

  // División / cambio de base (reemplaza ➗)
  "➗": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <line x1="16" y1="32" x2="48" y2="32" stroke={C.blueDark} strokeWidth="4" strokeLinecap="round" />
      <circle cx="32" cy="21" r="3.8" fill={C.blue} />
      <circle cx="32" cy="43" r="3.8" fill={C.blue} />
    </Tile>
  ),

  // Crecimiento exponencial (reemplaza 🚀)
  "🚀": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <path d="M14 46C28 45 38 35 47 16" stroke={C.blue} strokeWidth="3.8" strokeLinecap="round" />
      <polyline points="39,18 48,15 50,24" stroke={C.blue} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </Tile>
  ),

  // Raíz / origen de base (reemplaza 🌱)
  "🌱": (size) => (
    <Tile bg={C.greenSoft} border="#a7f3d0" size={size}>
      <polyline points="14,37 21,37 27,47 35,20 49,20" stroke={C.green} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="43" cy="36" r="5" fill="#a7f3d0" stroke={C.green} strokeWidth="2.5" />
    </Tile>
  ),

  // Contador de exponente / logaritmo (reemplaza 🔢)
  "🔢": (size) => (
    <Tile bg={C.amberSoft} border="#fde68a" size={size}>
      <rect x="14" y="34" width="10" height="14" rx="2.5" fill="#fde68a" stroke={C.amberDark} strokeWidth="2.4" />
      <rect x="27" y="25" width="10" height="23" rx="2.5" fill="#fbbf24" stroke={C.amberDark} strokeWidth="2.4" />
      <rect x="40" y="16" width="10" height="32" rx="2.5" fill={C.amber} stroke={C.amberDark} strokeWidth="2.4" />
    </Tile>
  ),

  // Escalera de potencias (reemplaza 🪜)
  "🪜": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <path d="M15 47h10V36h11V25h13" stroke={C.blueDark} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="41" r="2.2" fill={C.blue} />
      <circle cx="31" cy="30" r="2.2" fill={C.blue} />
      <circle cx="44" cy="19" r="2.2" fill={C.blue} />
    </Tile>
  ),

  // Base 10 (reemplaza 🔟)
  "🔟": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <text x="32" y="40" textAnchor="middle" fontSize="24" fontWeight="800" fill={C.blueDark}>10</text>
    </Tile>
  ),

  // Cero (reemplaza 0️⃣)
  "0️⃣": (size) => (
    <Tile bg={C.greenSoft} border="#a7f3d0" size={size}>
      <text x="32" y="41" textAnchor="middle" fontSize="26" fontWeight="800" fill={C.green}>0</text>
    </Tile>
  ),

  // Uno (reemplaza 1️⃣)
  "1️⃣": (size) => (
    <Tile bg={C.greenSoft} border="#a7f3d0" size={size}>
      <text x="32" y="41" textAnchor="middle" fontSize="26" fontWeight="800" fill={C.green}>1</text>
    </Tile>
  ),

  // Inverso / fracción 1/a (reemplaza 🔄)
  "🔄": (size) => (
    <Tile bg={C.amberSoft} border="#fde68a" size={size}>
      <text x="32" y="25" textAnchor="middle" fontSize="16" fontWeight="800" fill={C.amberDark}>1</text>
      <line x1="19" y1="32" x2="45" y2="32" stroke={C.amberDark} strokeWidth="3.2" strokeLinecap="round" />
      <text x="32" y="48" textAnchor="middle" fontSize="16" fontWeight="800" fill={C.blueDark}>aⁿ</text>
    </Tile>
  ),

  // Foco / filtro condicional (reemplaza 🔦)
  "🔦": (size) => (
    <Tile bg={C.amberSoft} border="#fde68a" size={size}>
      <polygon points="32,14 14,47 50,47" fill="#fde68a" fillOpacity="0.65" stroke={C.amber} strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="26" cy="40" r="3.5" fill={C.blue} />
      <circle cx="38" cy="40" r="3.5" fill={C.blue} />
      <circle cx="32" cy="30" r="3.5" fill={C.green} />
    </Tile>
  ),

  // Suma "O" (reemplaza ➕)
  "➕": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <line x1="32" y1="18" x2="32" y2="46" stroke={C.blue} strokeWidth="4.2" strokeLinecap="round" />
      <line x1="18" y1="32" x2="46" y2="32" stroke={C.blue} strokeWidth="4.2" strokeLinecap="round" />
    </Tile>
  ),

  // Multiplicación "Y" (reemplaza ✖️)
  "✖️": (size) => (
    <Tile bg={C.greenSoft} border="#a7f3d0" size={size}>
      <line x1="20" y1="20" x2="44" y2="44" stroke={C.green} strokeWidth="4.2" strokeLinecap="round" />
      <line x1="44" y1="20" x2="20" y2="44" stroke={C.green} strokeWidth="4.2" strokeLinecap="round" />
    </Tile>
  ),

  // Árbol de probabilidad (reemplaza 🌳)
  "🌳": (size) => (
    <Tile bg={C.greenSoft} border="#a7f3d0" size={size}>
      <line x1="15" y1="32" x2="31" y2="21" stroke={C.beam} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="15" y1="32" x2="31" y2="43" stroke={C.beam} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="31" y1="21" x2="47" y2="16" stroke={C.green} strokeWidth="2.6" strokeLinecap="round" />
      <line x1="31" y1="21" x2="47" y2="27" stroke={C.blue} strokeWidth="2.6" strokeLinecap="round" />
      <line x1="31" y1="43" x2="47" y2="38" stroke={C.amber} strokeWidth="2.6" strokeLinecap="round" />
      <line x1="31" y1="43" x2="47" y2="49" stroke={C.red} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="15" cy="32" r="4" fill={C.beam} />
      <circle cx="31" cy="21" r="3.6" fill={C.blue} />
      <circle cx="31" cy="43" r="3.6" fill={C.amber} />
      <circle cx="47" cy="16" r="3.2" fill={C.green} />
      <circle cx="47" cy="27" r="3.2" fill={C.blue} />
      <circle cx="47" cy="38" r="3.2" fill={C.amber} />
      <circle cx="47" cy="49" r="3.2" fill={C.red} />
    </Tile>
  ),

  // Balanza (reemplaza ⚖️)
  "⚖️": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <line x1="32" y1="16" x2="32" y2="46" stroke={C.beam} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="20" y1="46" x2="44" y2="46" stroke={C.beam} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="14" y1="24" x2="50" y2="24" stroke={C.blue} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M14 24l-4 11h12l-4-11" fill="#dbeafe" stroke={C.blueDark} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M50 24l-4 11h12l-4-11" fill="#dbeafe" stroke={C.blueDark} strokeWidth="2.2" strokeLinejoin="round" />
    </Tile>
  ),

  // Semáforo discriminante (reemplaza 🚦)
  "🚦": (size) => (
    <Tile bg="#f1f5f9" border="#cbd5e1" size={size}>
      <rect x="23" y="10" width="18" height="44" rx="9" fill="#ffffff" stroke={C.beam} strokeWidth="2.8" />
      <circle cx="32" cy="20" r="4.5" fill={C.green} />
      <circle cx="32" cy="32" r="4.5" fill={C.amber} />
      <circle cx="32" cy="44" r="4.5" fill={C.red} />
    </Tile>
  ),

  // Espejo diagonal y = x (reemplaza 🪞)
  "🪞": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <line x1="14" y1="50" x2="50" y2="14" stroke={C.blue} strokeWidth="3" strokeDasharray="5 4" />
      <circle cx="22" cy="24" r="5" fill={C.amber} />
      <circle cx="40" cy="42" r="5" fill={C.green} />
      <path d="M26 28l10 10" stroke={C.muted} strokeWidth="2.2" strokeDasharray="3 3" />
    </Tile>
  ),

  // Compás / circunferencia (reemplaza 🧭)
  "🧭": (size) => (
    <Tile bg={C.blueSoft} border="#bfdbfe" size={size}>
      <circle cx="32" cy="32" r="16" stroke={C.blue} strokeWidth="3" />
      <line x1="32" y1="32" x2="45" y2="22" stroke={C.red} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="32" cy="32" r="3.5" fill={C.beam} />
    </Tile>
  ),

  // Canasta / IPC y UF (reemplaza 🛒)
  "🛒": (size) => (
    <Tile bg={C.amberSoft} border="#fde68a" size={size}>
      <path d="M14 26h36l-4 20H18L14 26z" fill="#fde68a" stroke={C.amberDark} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M23 26l4-10h10l4 10" stroke={C.amberDark} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <text x="32" y="41" textAnchor="middle" fontSize="14" fontWeight="800" fill={C.amberDark}>UF</text>
    </Tile>
  ),

  // Idea clave / foco (reemplaza 💡)
  "💡": (size) => (
    <Tile bg={C.amberSoft} border="#fde68a" size={size}>
      <circle cx="32" cy="27" r="11" fill="#fde68a" stroke={C.amber} strokeWidth="3" />
      <rect x="26" y="40" width="12" height="7" rx="3" fill={C.amberDark} />
      <line x1="32" y1="11" x2="32" y2="14" stroke={C.amber} strokeWidth="2.8" strokeLinecap="round" />
    </Tile>
  ),

  // Gráfica ascendente (reemplaza 📈)
  "📈": (size) => (
    <Tile bg={C.greenSoft} border="#a7f3d0" size={size}>
      <polyline points="14,44 26,34 36,38 50,18" stroke={C.green} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="42,18 50,18 50,26" stroke={C.green} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </Tile>
  ),

  // Gorro / manto de cono (reemplaza 🎩)
  "🎩": (size) => (
    <Tile bg={C.amberSoft} border="#fde68a" size={size}>
      <path d="M32 14L50 44A26 26 0 0 1 14 44Z" fill="#fde68a" stroke={C.amberDark} strokeWidth="3" strokeLinejoin="round" />
      <line x1="32" y1="14" x2="43" y2="46" stroke={C.red} strokeWidth="2.4" strokeDasharray="3 3" />
    </Tile>
  ),
};

const ICON_KEYS = Object.keys(ICONS).sort((a, b) => b.length - a.length);

export function EditorialIcon({ token, size = 64 }) {
  const render = ICONS[token];
  if (!render) {
    return (
      <span style={{ fontSize: Math.round(size * 0.78), lineHeight: 1, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
        {token}
      </span>
    );
  }
  return render(size);
}

// Si un ítem de lista comienza con un ícono/emoji conocido, lo separa del texto
// para renderizarlo con el ícono SVG editorial alineado.
export function splitLeadingIcon(text) {
  const s = String(text ?? "");
  for (const key of ICON_KEYS) {
    if (s.startsWith(key)) {
      const rest = s.slice(key.length);
      if (rest.startsWith(" ")) {
        return { icon: key, rest: rest.slice(1) };
      }
    }
  }
  return { icon: null, rest: s };
}
