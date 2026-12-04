// Fonction Edge « kofi » — reçoit les webhooks Ko-fi et débloque automatiquement un thème Prestige (1,99 €).
// Louis, 04/12 : « une vérification automatique : une fois qu'il a donné la bonne somme voire plus, son achat est accepté tout seul. »
//
// Déploiement (à faire une fois, par Louis) :
//   1) Installer la CLI Supabase, puis :  supabase functions deploy kofi --project-ref gnbucrallwtnrrnxykuj --no-verify-jwt
//      (--no-verify-jwt : Ko-fi appelle sans jeton d'utilisateur ; la sécurité vient du verification_token ci-dessous)
//   2) Secrets :  supabase secrets set KOFI_TOKEN="<le Verification Token de Ko-fi>" --project-ref gnbucrallwtnrrnxykuj
//      (SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY sont fournis automatiquement à la fonction)
//   3) Dans Ko-fi → Settings → Webhooks (ou API) : coller l'URL de la fonction
//      ( https://gnbucrallwtnrrnxykuj.supabase.co/functions/v1/kofi ) et copier le "Verification Token" dans le secret KOFI_TOKEN.
//
// Ko-fi envoie un POST x-www-form-urlencoded avec un champ "data" = JSON :
//   { verification_token, message_id, type, amount, currency, message, ... }
// On vérifie le token, on cherche le code (8 lettres/chiffres) dans le message, et si le montant ≥ le prix de l'article,
// on insère la récompense (source 'don') et on marque la demande payée. Tout est idempotent (message_id unique).

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const OK = (b: unknown) => new Response(JSON.stringify(b), { status: 200, headers: { "content-type": "application/json" } });

Deno.serve(async (req) => {
  try {
    if (req.method !== "POST") return OK({ ok: false, raison: "methode" });
    const form = await req.formData();
    const brut = form.get("data");
    if (typeof brut !== "string") return OK({ ok: false, raison: "pas de data" });
    let d: Record<string, unknown>;
    try { d = JSON.parse(brut); } catch { return OK({ ok: false, raison: "json" }); }

    const token = Deno.env.get("KOFI_TOKEN") || "";
    if (!token || d.verification_token !== token) return OK({ ok: false, raison: "token" });

    const url = Deno.env.get("SUPABASE_URL")!;
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const sb = createClient(url, key, { auth: { persistSession: false } });

    const messageId = String(d.message_id ?? d.kofi_transaction_id ?? "");
    const montant = parseFloat(String(d.amount ?? "0")) || 0;
    const devise = String(d.currency ?? "");
    const message = String(d.message ?? "");

    // le code : 8 caractères A-Z/2-9 (on enlève tirets/espaces, on met en majuscules, on prend le 1er groupe de 8)
    const net = message.toUpperCase().replace(/[^A-Z0-9]/g, "");
    const m = net.match(/[A-HJ-NP-Z2-9]{8}/);
    if (!m) return OK({ ok: true, traite: false, raison: "pas de code dans le message" });
    const code = m[0];

    // déjà traité ? (idempotence)
    if (messageId) {
      const { data: deja } = await sb.from("dons_attente").select("code").eq("kofi_id", messageId).maybeSingle();
      if (deja) return OK({ ok: true, traite: true, raison: "déjà crédité" });
    }

    const { data: dem } = await sb.from("dons_attente").select("code,joueur,objet,paye_le").eq("code", code).maybeSingle();
    if (!dem) return OK({ ok: true, traite: false, raison: "code inconnu" });
    if (dem.paye_le) return OK({ ok: true, traite: true, raison: "déjà payé" });

    const { data: art } = await sb.from("dons_articles").select("prix").eq("objet", dem.objet).maybeSingle();
    const prix = art ? Number(art.prix) : 1.99;
    if (montant + 1e-6 < prix) return OK({ ok: true, traite: false, raison: "montant insuffisant", montant, prix });

    // crédite : la récompense (l'appli et le jeu lisent la table recompenses) + marque la demande payée
    const { error: e1 } = await sb.from("recompenses").insert({ joueur: dem.joueur, source: "don", objet: dem.objet });
    if (e1) return OK({ ok: false, raison: "recompense", detail: e1.message });
    await sb.from("dons_attente").update({ paye_le: new Date().toISOString(), montant, devise, kofi_id: messageId || null }).eq("code", code);

    return OK({ ok: true, traite: true, objet: dem.objet });
  } catch (e) {
    return OK({ ok: false, raison: "exception", detail: String(e) });
  }
});
