// Fonction Edge « payer » (v326) — ouvre la page de paiement de Stripe (carte, Apple Pay, Google Pay) pour UN article ou UN cadeau de la boutique, ou pour l'ABONNEMENT Aether+.
//
// - v326 : « abonnement: true » prépare un paiement qui se renouvelle chaque mois (même page, même bouton Google Pay / Apple Pay). « arreter: true » : plus rien n'est débité après le
//   mois déjà payé ; « reprendre: true » : il continue. Le prix et le droit viennent de la base (abonnement_preparer, abonnement_ref), au nom du joueur : on ne touche qu'au sien.
//   La clé Stripe limitée doit alors avoir aussi « Subscriptions : écriture ». Tant que le réglage « abonnement_carte » est à « non », rien de tout cela n'est proposé.
// - v304 : avec « integre: true », la même page de paiement est préparée pour le bouton Google Pay / Apple Pay DANS l'appli (ui_mode elements) : on rend
//   son « secret » d'affichage au lieu d'une adresse. Sans ce champ (anciennes versions de l'appli), rien ne change. Même clé, même webhook.
//   « mode » (essai ou reel) dit quelle clé a servi : l'appli prend la clé publiable du même mode, ou cache le bouton.
// - Aucune carte ne passe par nous : le joueur paie sur la page de Stripe.
// - Le prix, le nom et le droit d'acheter viennent de la base (fonction SQL paiement_preparer, appelée AU NOM DU JOUEUR avec son jeton) ;
//   ce que le téléphone envoie se limite à « quel article », « quel cadeau » et « j'ai coché la case ».
// - Rien n'est livré ici : c'est « stripe-webhook » qui livre, quand Stripe confirme.
// - Aucune clé dans ce fichier, rien n'est écrit dans les journaux à part un code d'erreur.
//
// Mise en place : A_FAIRE_LOUIS.md, partie « Carte ». Réglages de la fonction :
//   « Verify JWT » : laissé ACTIVÉ (seuls les joueurs connectés appellent).
//   Secret à poser par Louis (Edge Functions › Secrets) : STRIPE_SECRET_KEY = une clé Stripe limitée à « Checkout Sessions : écriture ».
//   Facultatif : APPLI_URL (adresse de l'appli si elle change un jour).

const PROJET = Deno.env.get("SUPABASE_URL") || "https://gnbucrallwtnrrnxykuj.supabase.co";
const CLE_PUBLIQUE = "sb_publishable_RhF1vOpjcUTXoXe3qU_gGw_BqBZ0ZgF";   // la clé publique de l'appli
const APPLI = (Deno.env.get("APPLI_URL") || "https://zolack2108-lgtm.github.io/aether-mobile/").replace(/[#?].*$/, "");
const STRIPE = "https://api.stripe.com/v1/checkout/sessions", STRIPE_ABO = "https://api.stripe.com/v1/subscriptions/", VERSION = "2026-12-16.endive";

const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, apikey, content-type, x-client-info", "access-control-allow-methods": "POST, OPTIONS" };
const json = (b: unknown, statut = 200) => new Response(JSON.stringify(b), { status: statut, headers: { "content-type": "application/json", ...cors } });

// la clé de service de ce projet (nouvelles clés d'abord, ancienne sinon) : posée par Supabase, jamais par nous
function service(): Record<string, string> | null {
  let k = "";
  try { const d = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); k = d.default || (Object.values(d)[0] as string) || ""; } catch { /* pas de nouvelles clés */ }
  k = k || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (!k) return null;
  return k.startsWith("eyJ") ? { apikey: k, authorization: "Bearer " + k } : { apikey: k };
}
async function base(f: string, args: unknown, entetes: Record<string, string>) {
  const r = await fetch(PROJET + "/rest/v1/rpc/" + f, { method: "POST", headers: { "content-type": "application/json", ...entetes }, body: JSON.stringify(args) });
  let d: any = null; const t = await r.text(); try { d = t ? JSON.parse(t) : null; } catch { /* réponse illisible */ }
  return { ok: r.ok, statut: r.status, d };
}

// « Arrêter » et « Reprendre » : toujours l'abonnement du joueur connecté (la base dit lequel), jamais un numéro envoyé par le téléphone
async function changer(geste: string, jeton: string, vraie: string, essai: string) {
  const a = await base("abonnement_ref", {}, { apikey: CLE_PUBLIQUE, authorization: jeton });
  if (!a.ok) return json({ message: "Impossible pour le moment. Rien n'a changé." }, a.statut === 401 ? 401 : 502);
  if (!/^sub_\w+$/.test(a.d?.abonnement || "")) return json({ message: "Tu n'as pas d'abonnement par carte en cours." }, 400);
  const cle = a.d.direct === false ? essai : vraie, stop = geste === "arreter", tout = stop && a.d.etat === "impaye";      // un mois refusé par la banque : on arrête tout de suite, plus aucun essai de débit
  if (!/^(sk|rk)_(test|live)_/.test(cle)) return json({ message: "Le paiement par carte n'est pas encore branché." }, 503);
  const r = await fetch(STRIPE_ABO + a.d.abonnement, { method: tout ? "DELETE" : "POST", headers: { authorization: "Bearer " + cle, "stripe-version": VERSION, "content-type": "application/x-www-form-urlencoded" }, body: tout ? undefined : new URLSearchParams({ cancel_at_period_end: String(stop) }) });
  const s: any = await r.json().catch(() => null), perdu = !r.ok && s?.error?.code === "resource_missing";
  if (!r.ok && !perdu) { console.error("stripe abonnement", r.status, s?.error?.type || "", s?.error?.code || ""); return json({ message: stop ? "L'arrêt n'a pas pu se faire. Réessaie dans un instant ; si ça continue, écris à l'équipe d'Aether." : "Impossible pour le moment. Rien n'a changé." }, 502); }
  const t = s?.items?.data?.[0]?.current_period_end ?? s?.cancel_at ?? null, fin = Number.isFinite(t) ? new Date(t * 1000).toISOString() : null, etat = perdu || s?.status === "canceled" ? "fini" : stop ? "arret" : "actif";
  const h = service(); if (h) await base("abonnement_note", { p_id: a.d.id, p_etat: etat, p_fin: fin }, h).catch(() => null);      // Stripe le redira aussi par le webhook
  return json({ ok: true, etat, fin });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ message: "Demande illisible." }, 405);
  try {
    const jeton = req.headers.get("authorization") || "";
    if (!/^Bearer\s+\S{20,}$/i.test(jeton)) return json({ message: "Connecte-toi d'abord." }, 401);
    let c: any; try { c = await req.json(); } catch { return json({ message: "Demande illisible." }, 400); }
    const abonnement = c?.abonnement === true, geste = c?.arreter === true ? "arreter" : c?.reprendre === true ? "reprendre" : null;
    const vraie = (Deno.env.get("STRIPE_SECRET_KEY") || "").trim(), essai = (Deno.env.get("STRIPE_SECRET_KEY_ESSAI") || "").trim();
    if (geste) return await changer(geste, jeton, vraie, essai);
    let cle = vraie;
    // v304 : interrupteur « Payer par carte » sur « Essai » (l'administrateur seul) et clé de test posée (STRIPE_SECRET_KEY_ESSAI) : fausse carte, rien n'est débité. Sur « Ouvert », toujours la vraie clé.
    // v326 : l'abonnement a son propre interrupteur, avec les mêmes trois positions.
    if (/^(sk|rk)_test_/.test(essai)) {
      const q = await fetch(PROJET + "/rest/v1/reglages?select=cle,valeur&cle=in.(paiement_carte,abonnement_carte)", { headers: { apikey: CLE_PUBLIQUE } }).then((r) => r.ok ? r.json() : []).catch(() => []);
      const dit = (k: string) => Array.isArray(q) ? q.find((x: any) => x?.cle === k)?.valeur : null;
      if (dit("paiement_carte") === "essai" || (abonnement && dit("abonnement_carte") === "essai")) cle = essai;
    }
    if (!/^(sk|rk)_(test|live)_/.test(cle)) return json({ message: "Le paiement par carte n'est pas encore branché." }, 503);
    const mode = /^(sk|rk)_test_/.test(cle) ? "essai" : "reel";
    const objet = typeof c?.objet === "string" && /^[a-z0-9_]{3,40}$/.test(c.objet) ? c.objet : null;
    const cadeau = Number.isSafeInteger(c?.cadeau) && c.cadeau > 0 ? c.cadeau : null;
    const integre = c?.integre === true;
    if (!objet && !cadeau && !abonnement) return json({ message: "Article inconnu." }, 400);

    // 1. la base dit si c'est possible, à quel prix, et ouvre une ligne de paiement
    const p = abonnement ? await base("abonnement_preparer", { p_accord: c.accord === true }, { apikey: CLE_PUBLIQUE, authorization: jeton })
      : await base("paiement_preparer", { p_objet: objet, p_cadeau: cadeau, p_accord: c.accord === true }, { apikey: CLE_PUBLIQUE, authorization: jeton });
    if (!p.ok || !p.d?.id) return json({ message: p.d?.code === "P0001" ? p.d.message : "Impossible pour le moment, réessaie dans un instant." }, p.statut === 401 ? 401 : 400);
    const v = p.d;

    // 2. la page de Stripe (elle se ferme toute seule au bout de 35 minutes ; carte seulement : payé ou refusé tout de suite)
    const retour = APPLI + "?paiement=" + encodeURIComponent(v.id);
    const f = new URLSearchParams({
      mode: abonnement ? "subscription" : "payment", client_reference_id: v.id,
      "allowed_payment_method_types[0]": "card",
      "line_items[0][quantity]": "1",
      "line_items[0][price_data][currency]": v.devise,
      "line_items[0][price_data][unit_amount]": String(v.centimes),
      "line_items[0][price_data][product_data][name]": (v.cadeau ? "Cadeau : " : "") + v.nom,
      "adaptive_pricing[enabled]": "false",                              // le prix payé est celui affiché dans l'appli, en euros
      ...(abonnement ? { "line_items[0][price_data][recurring][interval]": "month", "metadata[abonnement]": v.id, "subscription_data[metadata][abonnement]": v.id, "subscription_data[description]": "Aether+ : chaque mois, sans engagement" }
        : { "metadata[paiement]": v.id, "payment_intent_data[metadata][paiement]": v.id, "payment_intent_data[description]": "Aether — " + v.nom }),
      expires_at: String(Math.floor(Date.now() / 1000) + 35 * 60),
      ...(integre ? { ui_mode: "elements", return_url: retour } : {      // Stripe refuse les champs ci-dessous quand le paiement est intégré à l'appli
        locale: "fr", submit_type: abonnement ? "subscribe" : "pay", success_url: retour, cancel_url: retour + "&annule=1",
        "custom_text[submit][message]": abonnement ? "Renouvelé chaque mois, sans engagement. Tu l'arrêtes quand tu veux dans l'appli Aether : Boutique, Aether+." : v.cadeau ? "Ton ami sera prévenu dès que le paiement est confirmé." : "Ton article arrive sur ton compte Aether dès que le paiement est confirmé.",
      }),
    });
    const r = await fetch(STRIPE, { method: "POST", headers: { authorization: "Bearer " + cle, "stripe-version": VERSION, "content-type": "application/x-www-form-urlencoded", "idempotency-key": "aether_" + v.id }, body: f });
    const s: any = await r.json().catch(() => null);
    const pret = integre ? /^cs_(test|live)_/.test(s?.client_secret || "") : typeof s?.url === "string" && s.url.startsWith("https://");
    if (!r.ok || !pret) {
      console.error("stripe", r.status, s?.error?.type || "", s?.error?.code || "", s?.error?.param || "");     // jamais le message complet ni la clé
      return json({ message: "La page de paiement ne s'ouvre pas pour le moment. Rien n'a été payé." }, 502);
    }
    // 3. le numéro de la page est gardé (le webhook sait aussi retrouver le paiement sans lui)
    const h = service(); if (h) await base(abonnement ? "abonnement_session" : "paiement_session", { p_id: v.id, p_session: s.id }, h).catch(() => null);
    return json(integre ? { ok: true, secret: s.client_secret, paiement: v.id, mode } : { ok: true, url: s.url, paiement: v.id, mode });
  } catch (e) {
    console.error("payer", String(e).slice(0, 160));
    return json({ message: "La page de paiement ne s'ouvre pas pour le moment. Rien n'a été payé." }, 500);
  }
});
