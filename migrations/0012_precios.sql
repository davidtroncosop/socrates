-- Precios 2027: precio fundador (primeras 50 familias, congelado mientras
-- sigan suscritas) y el pago único del año escolar (marzo a diciembre).
-- Clave exacta del plan contratado (p. ej. 'estudiante-fundador'): permite
-- contar los cupos de fundador usados.
ALTER TABLE users ADD COLUMN plan_key TEXT;
-- Pagos únicos (año escolar). Solo identificadores y montos: la tarjeta la
-- maneja Flow. paid_until se fija al crear la orden (lo que se le mostró).
CREATE TABLE payments (
  commerce_order TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  plan_key TEXT NOT NULL,
  amount INTEGER NOT NULL,
  paid_until INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at INTEGER NOT NULL,
  paid_at INTEGER
);
CREATE INDEX payments_user ON payments(user_id);
