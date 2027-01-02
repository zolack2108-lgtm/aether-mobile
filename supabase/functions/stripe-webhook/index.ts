// Fonction Edge « stripe-webhook » (v326 : l'abonnement Aether+ par carte) — Stripe prévient ici : payé, remboursé, contesté. C'est la SEULE porte par laquelle un achat par carte est livré.
//
// - La signature de Stripe est vérifiée sur le corps brut (HMAC SHA-256, 5 minutes de tolérance) : un faux message ne passe pas.
// - Tout le raisonnement est dans la base (fonction SQL stripe_traiter) : une seule livraison par événement et par paiement, somme vérifiée, article
//   repris si remboursé ou contesté, carte d'essai sans effet pour les joueurs. Ici, on ne fait que vérifier et transmettre.
// - Quand un cadeau est livré, le téléphone de l'ami sonne (fonction « notifier » déjà en place, comme pour un message).
// - Si la base ne répond pas : 500, et Stripe renverra le même message plus tard.
//
// Réglages : « Verify JWT » DÉSACTIVÉ (Stripe appelle sans compte ; la sécurité vient de la signature).
//   Secret à poser par Louis : STRIPE_WEBHOOK_SECRET (commence par whsec_ ; deux valeurs séparées par une virgule si essais et réel vivent ensemble).
//   Événements à cocher chez Stripe, format « Snapshot » : checkout.session.completed, checkout.session.async_payment_succeeded,
//   checkout.session.async_payment_failed, checkout.session.expired, charge.succeeded, charge.refunded, charge.dispute.created, charge.dispute.closed,
//   et pour l'abonnement : invoice.paid, invoice.payment_failed, invoice_payment.paid, customer.subscription.created, customer.subscription.updated, customer.subscription.deleted.
//   Un abonnement payé deux fois, ou dont le compte n'existe plus, est arrêté d'ici (STRIPE_SECRET_KEY, droit « Subscriptions : écriture »).

const PROJET = Deno.env.get("SUPABASE_URL") || "https://gnbucrallwtnrrnxykuj.supabase.co";
const CLE_PUBLIQUE = "sb_publishable_RhF1vOpjcUTXoXe3qU_gGw_BqBZ0ZgF";
const json = (b: unknown, statut = 200) => new Response(JSON.stringify(b), { status: statut, headers: { "content-type": "application/json" } });
const enc = new TextEncoder();

function service(): Record<string, string> | null {
  let k = "";
  try { const d = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); k = d.default || (Object.values(d)[0] as string) || ""; } catch { /* pas de nouvelles clés */ }
  k = k || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (!k) return null;
  return k.startsWith("eyJ") ? { apikey: k, authorization: "Bearer " + k } : { apikey: k };
}

async function signe(corps: string, entete: string, secrets: string[]): Promise<boolean> {
  let t = ""; const v1: string[] = [];
  for (const x of entete.split(",")) { const i = x.indexOf("="); const k = x.slice(0, i).trim(), v = x.slice(i + 1).trim(); if (k === "t") t = v; else if (k === "v1") v1.push(v.toLowerCase()); }
  if (!/^\d{9,11}$/.test(t) || !v1.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  let bon = false;
  for (const s of secrets) {
    const cle = await crypto.subtle.importKey("raw", enc.encode(s), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const h = [...new Uint8Array(await crypto.subtle.sign("HMAC", cle, enc.encode(t + "." + corps)))].map((b) => b.toString(16).padStart(2, "0")).join("");
    for (const v of v1) { if (v.length !== h.length) continue; let d = 0; for (let i = 0; i < h.length; i++) d |= h.charCodeAt(i) ^ v.charCodeAt(i); if (d === 0) bon = true; }   // comparaison à temps constant
  }
  return bon;
}
const idDe = (x: any) => (typeof x === "string" ? x : x?.id ?? null);

// l'événement de Stripe → seulement ce dont la base a besoin (ni nom, ni adresse, ni carte)
function resume(e: any) {
  const o = e?.data?.object ?? {}, p: Record<string, unknown> = { evenement: e.id, type: e.type, direct: e.livemode === true };
  if (o.object === "checkout.session") Object.assign(p, { paiement: o.metadata?.paiement ?? o.client_reference_id ?? null, session: o.id, intention: idDe(o.payment_intent), payee: o.payment_status === "paid", centimes: o.amount_total, devise: o.currency, ...(o.mode === "subscription" ? { abo: o.metadata?.abonnement ?? null, abonnement: idDe(o.subscription), client: idDe(o.customer) } : {}) });
  else if (o.object === "charge") Object.assign(p, { paiement: o.metadata?.paiement ?? null, debit: o.id, intention: idDe(o.payment_intent), rembourses: o.amount_refunded ?? 0, recu: typeof o.receipt_url === "string" ? o.receipt_url.slice(0, 500) : null });
  else if (o.object === "dispute") Object.assign(p, { debit: idDe(o.charge), intention: idDe(o.payment_intent), statut: o.status });
  else if (o.object === "invoice") {      // une facture d'abonnement (les autres ne nous concernent pas) ; « fin » : jusqu'à quand le mois est payé
    const a = o.parent?.subscription_details; if (!a) return null; const f = (o.lines?.data ?? []).map((l: any) => l?.period?.end).filter((x: any) => Number.isFinite(x));
    Object.assign(p, { abo: a.metadata?.abonnement ?? null, abonnement: idDe(a.subscription), client: idDe(o.customer), facture: o.id, centimes: o.amount_paid ?? 0, devise: o.currency, fin: f.length ? Math.max(...f) : null, recu: typeof o.hosted_invoice_url === "string" ? o.hosted_invoice_url.slice(0, 500) : null });
  } else if (o.object === "invoice_payment") { if (o.payment?.type !== "payment_intent") return null; Object.assign(p, { facture: idDe(o.invoice), intention: idDe(o.payment.payment_intent) }); }
  else if (o.object === "subscription") Object.assign(p, { abo: o.metadata?.abonnement ?? null, abonnement: o.id, client: idDe(o.customer), statut: o.status, arret: o.cancel_at_period_end === true || o.cancel_at != null, fin: o.items?.data?.[0]?.current_period_end ?? null, cree: e.created ?? 0 });
  else return null;
  return p;
}
const UTILES = new Set(["checkout.session.completed", "checkout.session.async_payment_succeeded", "checkout.session.async_payment_failed", "checkout.session.expired",
  "charge.succeeded", "charge.refunded", "charge.dispute.created", "charge.dispute.closed",
  "invoice.paid", "invoice.payment_failed", "invoice_payment.paid", "customer.subscription.created", "customer.subscription.updated", "customer.subscription.deleted"]);

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ ok: false, raison: "methode" }, 405);
  const secrets = ((Deno.env.get("STRIPE_WEBHOOK_SECRET") || "") + "," + (Deno.env.get("STRIPE_WEBHOOK_SECRET_ESSAI") || "")).split(/[\s,]+/).filter((s) => s.startsWith("whsec_"));
  if (!secrets.length) return json({ ok: false, raison: "secret absent" }, 503);
  const corps = await req.text();
  if (corps.length > 500_000 || !(await signe(corps, req.headers.get("stripe-signature") || "", secrets))) return json({ ok: false, raison: "signature" }, 400);
  let e: any; try { e = JSON.parse(corps); } catch { return json({ ok: false, raison: "json" }, 400); }
  if (e?.object !== "event" || !e?.data?.object) return json({ ok: false, raison: "format : choisis « Snapshot » dans Stripe" }, 400);
  if (!UTILES.has(e.type)) return json({ ok: true, etat: "ignore" });
  const p = resume(e); if (!p) return json({ ok: true, etat: "ignore" });
  const h = service(); if (!h) return json({ ok: false, raison: "cle de service" }, 500);
  let d: any = null;
  try {
    const r = await fetch(PROJET + "/rest/v1/rpc/stripe_traiter", { method: "POST", headers: { "content-type": "application/json", ...h }, body: JSON.stringify({ p }) });
    if (!r.ok) { console.error("base", r.status); return json({ ok: false, raison: "base" }, 500); }     // Stripe réessaiera
    d = await r.json();
  } catch { return json({ ok: false, raison: "base" }, 500); }
  if (/^sub_\w+$/.test(d?.arreter || "")) {      // abonnement en double, ou compte effacé : plus rien ne doit être débité
    const cle = (Deno.env.get(e.livemode === true ? "STRIPE_SECRET_KEY" : "STRIPE_SECRET_KEY_ESSAI") || "").trim(); let fait = false;
    for (let n = 0; n < 3 && !fait && cle; n++) { const r = await fetch("https://api.stripe.com/v1/subscriptions/" + d.arreter, { method: "DELETE", headers: { authorization: "Bearer " + cle, "stripe-version": "2026-12-16.endive" }, signal: AbortSignal.timeout(6000) }).catch(() => null); fait = !!r && (r.ok || r.status === 404); if (r) await r.body?.cancel(); }
    if (!fait) console.error("abonnement a arreter a la main dans Stripe", d.etat);
  }
  if (d?.message != null) {
    try { await fetch(PROJET + "/functions/v1/notifier", { method: "POST", headers: { apikey: CLE_PUBLIQUE, "content-type": "application/json" }, body: JSON.stringify({ table: "messages", id: d.message }), signal: AbortSignal.timeout(6000) }); }
    catch { /* le cadeau est livré quand même : l'ami le verra dans l'appli */ }
  }
  return json({ ok: true, etat: d?.etat ?? null });
});
