// Crea (o actualiza) en Flow los planes de suscripción mensual de socatres,
// con los montos de functions/_lib/billing.js (PLANS). El año escolar no es un
// plan: es un pago único que se crea en cada compra.
//
// Uso (las claves se leen de .dev.vars o del entorno, nunca se escriben aquí):
//   node scripts/flow-planes.mjs https://socatres.pages.dev           # revisa
//   node scripts/flow-planes.mjs https://socatres.pages.dev --aplicar  # crea/edita
//
// FLOW_API_URL decide el ambiente: https://sandbox.flow.cl/api (pruebas) o
// https://www.flow.cl/api (producción).
import { readFileSync, existsSync } from "node:fs";
import { flow } from "../functions/_lib/flow.js";
import { PLANS, flowPlanId } from "../functions/_lib/billing.js";

const vars = existsSync(".dev.vars")
  ? Object.fromEntries(
      readFileSync(".dev.vars", "utf8")
        .split("\n")
        .map((l) => l.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/))
        .filter(Boolean)
        .map(([, k, v]) => [k, v.replace(/^["']|["']$/g, "")]),
    )
  : {};
const env = { ...vars, ...process.env };
const [origin, flag] = process.argv.slice(2);
if (!/^https:\/\//.test(origin ?? "")) {
  console.error("Indica la URL pública del sitio, p. ej.: node scripts/flow-planes.mjs https://socatres.pages.dev");
  process.exit(1);
}
const apply = flag === "--aplicar";
console.log(`Flow: ${env.FLOW_API_URL ?? "(sin FLOW_API_URL)"} · ${apply ? "aplicando cambios" : "solo revisando (agrega --aplicar)"}`);

for (const [key, p] of Object.entries(PLANS)) {
  const planId = flowPlanId(key);
  const wanted = {
    planId,
    name: p.name,
    currency: "CLP",
    amount: p.amount,
    interval: p.interval,
    interval_count: 1,
    urlCallback: `${origin}/api/billing/flow-callback`,
  };
  const current = await flow(env, "GET", "plans/get", { planId }).catch(() => null);
  if (!current?.planId) {
    console.log(`+ ${planId}: crear a $${p.amount.toLocaleString("es-CL")} al mes`);
    if (apply) await flow(env, "POST", "plans/create", wanted);
  } else if (Number(current.amount) !== p.amount || current.urlCallback !== wanted.urlCallback) {
    console.log(`~ ${planId}: $${Number(current.amount).toLocaleString("es-CL")} → $${p.amount.toLocaleString("es-CL")}`);
    // Flow no deja cambiar el monto de un plan con suscriptores: en ese caso
    // quienes ya pagan siguen con su precio (como el precio fundador).
    if (apply)
      await flow(env, "POST", "plans/edit", wanted).catch((err) =>
        console.log(`  ! Flow no aceptó el cambio (${err.message}). Si el plan tiene suscriptores, sus cobros siguen igual.`),
      );
  } else console.log(`= ${planId}: ya está a $${p.amount.toLocaleString("es-CL")}`);
}
