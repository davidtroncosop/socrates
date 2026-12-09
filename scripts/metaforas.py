"""Aplica el catálogo de metáforas (docs/Catalogo metaforas propuestas.xlsx, hoja
Metaforas_190_Lecciones) a la app:

- public/metaphors.js: metáfora, regla de oro (≤15 palabras) y familia visual.
- public/coach.js (HOOKS): la pregunta gancho del búho (predicción).

Si una columna «Propuesta» viene vacía (p. ej. Lenguaje, fuera de esta
revisión), se mantiene lo que ya tiene la app.

    python3 scripts/metaforas.py
"""
import json
import re
import openpyxl

SRC = "docs/Catalogo metaforas propuestas.xlsx"
rows = list(openpyxl.load_workbook(SRC, read_only=True, data_only=True)["Metaforas_190_Lecciones"].iter_rows(values_only=True))
head = rows[0]
col = {h: i for i, h in enumerate(head)}


def val(r, name):
    v = r[col[name]]
    return str(v).strip() if v not in (None, "") else None


# Lo que la app tiene hoy (para conservar lo que el catálogo no propone).
current = {}
for line in open("public/metaphors.js"):
    m = re.match(r'\s*"([^"]+)": (\{.*\}),\s*$', line)
    if m:
        current[m.group(1)] = json.loads(m.group(2))

# Ajustes sobre el catálogo: cada metáfora debe tener un nombre único.
# «Pisos que se Suman» ya es la metáfora aprobada de logaritmos-propiedades.
# La app usa la notación a(x − d)² + e (vértice (d, e)) en concepto, video y regla.
OVERRIDES = {
    "potencias": {"name": "Multiplicar es Subir Pisos"},
    "parabola-canonica": {"hook": "En a(x−d)²+e el vértice es (d, e): ahí el paréntesis vale 0."},
}

data, hooks = {}, {}
for r in rows[1:]:
    lid = val(r, "ID Lección")
    if not lid:
        continue
    old = current.get(lid, {})
    data[lid] = {
        "name": val(r, "Metáfora Propuesta") or old.get("name") or val(r, "Metáfora Actual (Nombre)"),
        "hook": val(r, "Regla de Oro Propuesta (≤15 palabras)") or old.get("hook"),
        "family": val(r, "Familia Propuesta") or old.get("family"),
    }
    data[lid].update(OVERRIDES.get(lid, {}))
    if val(r, "Gancho Propuesto (predicción)"):
        hooks[lid] = val(r, "Gancho Propuesto (predicción)")

body = "\n".join(f"  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}," for k, v in sorted(data.items()))
open("public/metaphors.js", "w").write(
    "// Generado por scripts/metaforas.py desde docs/Catalogo metaforas propuestas.xlsx. No editar a mano.\n"
    "// Fuente de verdad canónica de las 190 lecciones del catálogo.\n"
    "// La metáfora memorable de cada lección, su regla de oro (≤15 palabras) y su familia visual.\n"
    f"export const METAPHORS = {{\n{body}\n}};\n"
)

# Ganchos del búho: se reemplaza el texto de cada lección dentro de HOOKS.
src = open("public/coach.js").read()
start = src.index("export const HOOKS = {")
end = src.index("\n};", start)
block = src[start:end]
changed = 0
for lid, text in hooks.items():
    pat = re.compile(r'(\n\s*' + re.escape(json.dumps(lid)) + r'|\n\s*' + re.escape(lid) + r'): "(?:[^"\\]|\\.)*",')
    new, n = pat.subn(lambda m: f"{m.group(1)}: {json.dumps(text, ensure_ascii=False)},", block)
    if n == 0:
        raise SystemExit(f"coach.js: no encontré el gancho de {lid}")
    changed += new != block
    block = new
open("public/coach.js", "w").write(src[:start] + block + src[end:])
print(f"metaphors.js: {len(data)} lecciones · coach.js: {changed} ganchos cambiados")
