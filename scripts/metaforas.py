"""Genera public/metaphors.js desde la auditoría (docs/auditoria-lecciones-videos-socatres.xlsx,
hoja Catalogo_Metaforas_190): nombre de la metáfora, frase gancho y familia visual de cada lección.

    python3 scripts/metaforas.py
"""
import json
import openpyxl

SRC = "docs/auditoria-lecciones-videos-socatres.xlsx"
OUT = "public/metaphors.js"
rows = list(openpyxl.load_workbook(SRC, read_only=True, data_only=True)["Catalogo_Metaforas_190"].iter_rows(values_only=True))
head = rows[0]
col = {name: head.index(name) for name in ("ID Lección", "Metáfora Memorable (v2)", "Frase Gancho (1 línea)", "Familia Visual")}
data = {}
for r in rows[1:]:
    lid = r[col["ID Lección"]]
    if not lid:
        continue
    data[lid] = {
        "name": str(r[col["Metáfora Memorable (v2)"]]).strip(),
        "hook": str(r[col["Frase Gancho (1 línea)"]]).strip(),
        "family": str(r[col["Familia Visual"]]).strip(),
    }
body = "\n".join(f"  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}," for k, v in sorted(data.items()))
open(OUT, "w").write(
    "// Generado por scripts/metaforas.py desde la auditoría. No editar a mano.\n"
    "// La metáfora memorable de cada lección, su frase gancho y su familia visual.\n"
    f"export const METAPHORS = {{\n{body}\n}};\n"
)
print(f"{OUT}: {len(data)} lecciones")
