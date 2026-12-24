// Fonction Edge « kofi » (v242, v295) — reçoit les webhooks Ko-fi et donne automatiquement ce qui a été payé (boutique de l'appli).
// v295 : quand le paiement est celui d'un CADEAU (code d'un cadeau dans le message), l'ami est prévenu tout de suite sur son téléphone, même si
// celui qui offre a fermé l'appli (fonction « notifier » déjà en place). Le reste est inchangé ; mêmes réglages qu'avant (« Verify JWT » décoché).
// Louis, 04/12 : « une vérification automatique : une fois qu'il a donné la bonne somme voire plus, son achat est accepté tout seul » ;
// « Aether+ … s'il annule son abonnement sur Ko-fi, il n'a plus accès ».
//
// Tout le raisonnement est dans la base (fonction SQL kofi_traiter, fichier boutique_v242.sql) : jeton de Ko-fi vérifié, code dans le
// message, prix, abonnement (31 jours + 3 de marge à chaque paiement), adresse e-mail gardée seulement en empreinte. Cette fonction
// ne fait que traduire l'envoi de Ko-fi (formulaire) en appel à la base, avec la clé PUBLIQUE : aucune clé secrète ici, et rien
// n'est écrit dans les journaux (ni adresse, ni message).
//
// Mise en place (une fois, par Louis) :
//   1) Supabase → Edge Functions → nouvelle fonction « kofi » : coller ce fichier, et DÉCOCHER « Verify JWT »
//      (Ko-fi appelle sans compte d'utilisateur ; la sécurité vient du jeton de vérification de Ko-fi, gardé dans la base)
//      — ou en ligne de commande : supabase functions deploy kofi --project-ref gnbucrallwtnrrnxykuj --no-verify-jwt
//   2) Ko-fi → Settings → API → Webhook URL : https://gnbucrallwtnrrnxykuj.supabase.co/functions/v1/kofi
//   3) le jeton (« Verification Token ») de cette même page, dans l'éditeur SQL : voir l'en-tête de boutique_v242.sql
//
// Ko-fi envoie un POST x-www-form-urlencoded avec un champ « data » = JSON :
//   { verification_token, message_id, type, amount, currency, message, email, is_subscription_payment,
//     is_first_subscription_payment, tier_name, kofi_transaction_id, … }
// Réponse 200 quand c'est traité ou refusé (jeton faux, données illisibles) ; 500 seulement si la base n'a pas répondu, pour que
// Ko-fi réessaie plus tard. Un même message_id n'est traité qu'une fois.

const URL_PROJET = Deno.env.get("SUPABASE_URL") || "https://gnbucrallwtnrrnxykuj.supabase.co";
const CLE_PUBLIQUE = "sb_publishable_RhF1vOpjcUTXoXe3qU_gGw_BqBZ0ZgF";   // la clé publique de l'appli (les anciennes clés « anon » peuvent être coupées)

const json = (b: unknown, statut = 200) => new Response(JSON.stringify(b), { status: statut, headers: { "content-type": "application/json" } });
const txt = (v: unknown, n: number) => (typeof v === "string" ? v.slice(0, n) : null);

Deno.serve(async (req) => {
  try {
    if (req.method !== "POST") return json({ ok: false, raison: "methode" });
    const form = await req.formData();
    const brut = form.get("data");
    if (typeof brut !== "string" || brut.length > 20000) return json({ ok: false, raison: "pas de data" });
    let d: Record<string, unknown>;
    try { d = JSON.parse(brut); } catch { return json({ ok: false, raison: "json" }); }
    if (typeof d.verification_token !== "string") return json({ ok: false, raison: "jeton" });

    // seulement les champs utiles
    const p = {
      message_id: txt(d.message_id, 120),
      kofi_transaction_id: txt(d.kofi_transaction_id, 120),
      type: txt(d.type, 40),
      amount: d.amount == null ? null : String(d.amount).slice(0, 20),
      currency: txt(d.currency, 8),
      message: txt(d.message, 1000),
      email: txt(d.email, 320),
      is_subscription_payment: d.is_subscription_payment === true,
      is_first_subscription_payment: d.is_first_subscription_payment === true,
      tier_name: txt(d.tier_name, 80),
    };

    const r = await fetch(URL_PROJET + "/rest/v1/rpc/kofi_traiter", {
      method: "POST",
      headers: { "content-type": "application/json", apikey: CLE_PUBLIQUE },   // comme l'appli sans compte : clé publique seule
      body: JSON.stringify({ p, p_jeton: d.verification_token }),
    });
    const t = await r.text();
    // la base n'a pas répondu : 500, pour que Ko-fi renvoie le même message plus tard (traité une seule fois de toute façon)
    if (!r.ok) return json({ ok: false, raison: "base", statut: r.status }, 500);
    let rep: Record<string, unknown>; try { rep = JSON.parse(t); } catch { return json({ ok: true }); }
    if (rep.message != null) {                                                               // v295 : un cadeau vient d'être livré
      try { await fetch(URL_PROJET + "/functions/v1/notifier", { method: "POST", headers: { apikey: CLE_PUBLIQUE, "content-type": "application/json" }, body: JSON.stringify({ table: "messages", id: rep.message }), signal: AbortSignal.timeout(6000) }); }
      catch { /* le cadeau est livré quand même : l'ami le verra dans l'appli */ }
    }
    return json(rep);
  } catch (e) {
    return json({ ok: false, raison: "exception", detail: String(e).slice(0, 200) });
  }
});
