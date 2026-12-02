"""Monta el demo de la portada a partir de lo que grabó grabar.mjs.

Cada cuadro dura lo que duró en la grabación real; las esperas largas (por
ejemplo, mientras responde la IA) se acortan a MAX_PAUSA. Salen un MP4 mudo
para el bucle y una imagen fija (para quien prefiere menos movimiento).
El MP4 se sube a R2 y se sirve por /media/landing/ (ver video/README.md):
Safari exige pedir el video por partes y los archivos de Pages no lo permiten.

    python3 video/demo-portada/montar.py <carpeta-de-grabacion> public/demo
"""
import json, os, shutil, subprocess, sys

src, dst = sys.argv[1], sys.argv[2]
MAX_PAUSA = 0.6  # s: tope para un cuadro quieto
FINAL = {"A": 0.3, "B": 0.8, "C": 3.0}  # s: cuánto queda el último cuadro de cada parte
ANCHO = 600  # px: nítido en pantallas retina a ~300 px de ancho

data = json.load(open(os.path.join(src, "cuadros.json")))
frames = data["frames"]
# Línea de tiempo: cuánto se muestra cada cuadro grabado.
tiempos = []
for i, f in enumerate(frames):
    nxt = frames[i + 1] if i + 1 < len(frames) else None
    same = nxt and nxt["segment"] == f["segment"]
    tiempos.append(min(nxt["t"] - f["t"], MAX_PAUSA) if same else FINAL[f["segment"]])
total = sum(tiempos)
print(f"Duración: {total:.1f} s, {len(frames)} cuadros grabados")

# Secuencia exacta a 30 cuadros/s: en cada instante, el cuadro grabado que
# corresponde (ffmpeg redondea hacia arriba las duraciones de imágenes cortas).
FPS = 30
seq = os.path.join(src, "secuencia")
shutil.rmtree(seq, ignore_errors=True)
os.makedirs(seq)
fin, idx, n = 0.0, 0, 0
for k in range(round(total * FPS)):
    t = k / FPS
    while idx < len(frames) - 1 and fin + tiempos[idx] <= t:
        fin += tiempos[idx]
        idx += 1
    os.symlink(os.path.join(src, "cuadros", frames[idx]["name"]), os.path.join(seq, f"{k:05d}.jpg"))
    n += 1

os.makedirs(dst, exist_ok=True)
base = os.path.join(dst, "demo-socatres")
vf = f"scale={ANCHO}:-2:flags=lanczos"
run = lambda *a: subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(FPS), "-i", os.path.join(seq, "%05d.jpg"), *a], check=True)
run("-vf", vf + ",format=yuv420p", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-movflags", "+faststart", base + ".mp4")
# Imagen fija: la revisión del búho, que resume el flujo completo.
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", os.path.join(src, "cuadros", frames[-1]["name"]),
                "-vf", f"scale={ANCHO}:-2", "-q:v", "4", base + ".jpg"], check=True)
for ext in ("mp4", "jpg"):
    print(f"{base}.{ext}: {os.path.getsize(base + '.' + ext) / 1024:.0f} KB")
