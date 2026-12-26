// Fonction Edge « telephone » (lot 305) — connecte l'appli avec le QR (ou le code court) affiché par le lanceur d'Aether.
//
// Réglages :
//   « Verify JWT » : DÉSACTIVÉ. Le téléphone qui appelle n'a justement pas de compte ouvert ; la preuve, c'est le code du lanceur.
//   Aucun secret à poser : les clés du projet sont mises là par Supabase. « Aether connexion.sql » doit être passé avant.
//
// Trois demandes (POST) :
//   { action: "scanner",  code, appareil }    le QR : 160 bits, 2 minutes, une seule fois                    → une session
//   { action: "demander", court, appareil }   le code tapé : jamais suffisant, le lanceur doit dire oui       → { ticket, numero, reste }
//   { action: "suivre",   ticket }            ce téléphone attend le oui                                      → { attends: true } ou une session
//
// - La base (Aether connexion.sql) décide de tout : code bon ou non, freins, compte suspendu. Elle ne voit passer que des empreintes.
// - La session est NEUVE, ouverte par Supabase pour ce compte (lien de récupération jamais envoyé, consommé ici même). Celle du lanceur n'est ni lue ni touchée.
// - Le code est brûlé AVANT d'ouvrir la session : s'il arrive un souci ensuite, il faut un nouveau code, et la session ouverte est refermée.
// - Rien dans les journaux à part un mot d'étape : ni code, ni ticket, ni jeton, ni adresse.

const PROJET = Deno.env.get("SUPABASE_URL") || "";
const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, apikey, content-type, x-client-info", "access-control-allow-methods": "POST, OPTIONS" };
const json = (b: unknown, statut = 200) => new Response(JSON.stringify(b), { status: statut, headers: { "content-type": "application/json", "cache-control": "no-store", ...cors } });
const enc = new TextEncoder();
const hex = (b: ArrayBuffer | Uint8Array) => [...new Uint8Array(b as ArrayBuffer)].map((x) => x.toString(16).padStart(2, "0")).join("");
const empreinte = async (genre: string, s: string) => hex(await crypto.subtle.digest("SHA-256", enc.encode(genre + ":" + s)));

// la clé de service de ce projet (nouvelles clés d'abord, ancienne sinon) : posée par Supabase, jamais par nous
function service(): { k: string; h: Record<string, string> } | null {
  let k = "";
  try { const d = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); k = d.default || (Object.values(d)[0] as string) || ""; } catch { /* pas de nouvelles clés */ }
  k = k || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (!k) return null;
  return { k, h: k.startsWith("eyJ") ? { apikey: k, authorization: "Bearer " + k } : { apikey: k } };
}
class Panne extends Error {}      // le message n'est qu'un mot d'étape
async function appel(etape: string, methode: string, chemin: string, h: Record<string, string>, corps?: unknown) {
  let r: Response;
  try { r = await fetch(PROJET + chemin, { method: methode, headers: { "content-type": "application/json", ...h }, body: corps === undefined ? undefined : JSON.stringify(corps), signal: AbortSignal.timeout(8000) }); }
  catch { throw new Panne(etape + " sans réponse"); }
  if (!r.ok) { await r.body?.cancel(); throw new Panne(etape + " " + r.status); }
  const t = await r.text(); try { return t ? JSON.parse(t) : null; } catch { throw new Panne(etape + " illisible"); }
}

// d'où vient l'appel : l'adresse vue par l'hébergeur (une IPv6 compte par foyer), brouillée avec la clé de service : la base ne la connaît jamais en clair
async function adresse(req: Request, k: string) {
  let ip = (req.headers.get("cf-connecting-ip") || req.headers.get("x-real-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0] || "inconnue").trim().toLowerCase();
  if (ip.includes(":") && !ip.includes(".")) {
    const [g, d] = ip.split("::"), a = g ? g.split(":") : [], b = d ? d.split(":") : [];
    ip = (d === undefined ? a : [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill("0"), ...b]).slice(0, 4).map((x) => x.replace(/^0+(?=.)/, "")).join(":");
  }
  const c = await crypto.subtle.importKey("raw", enc.encode(k), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", c, enc.encode("telephone:" + ip))).slice(0, 32);
}

const REFUS: Record<string, [number, string]> = {
  code: [400, "Ce code ne marche plus. Demande-en un nouveau sur le lanceur."],
  non: [403, "Refusé sur le lanceur."],
  trop: [429, "Trop d'essais : attends dix minutes, puis demande un nouveau code."],
  refuse: [403, "Ce compte ne peut pas se connecter. Écris à un modérateur sur le Discord d'Aether."],
  ferme: [503, "La connexion par le lanceur est fermée pour le moment."],
};
const PLUS_TARD = "Connexion impossible pour le moment. Demande un nouveau code sur le lanceur.";

// une session neuve pour ce compte, sans mot de passe ni e-mail envoyé. « recovery » : si le compte vient d'être supprimé, Supabase refuse au lieu d'en créer un.
async function sessionNeuve(joueur: string, h: Record<string, string>) {
  const u = await appel("compte", "GET", "/auth/v1/admin/users/" + joueur, h);
  if (!u?.email || u.id !== joueur) throw new Panne("compte introuvable");
  const l = await appel("lien", "POST", "/auth/v1/admin/generate_link", h, { type: "recovery", email: u.email });
  const jeton = l?.hashed_token || l?.properties?.hashed_token;
  if (!jeton) throw new Panne("lien vide");
  const s = await appel("session", "POST", "/auth/v1/verify", h, { type: "recovery", token_hash: jeton });
  if (!s?.access_token || !s.refresh_token) throw new Panne("session vide");
  return s;
}
const lireJeton = (a: string) => { try { return JSON.parse(atob(a.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))); } catch { return {}; } };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ message: "Demande illisible." }, 405);
  try {
    const sv = service(); if (!sv || !PROJET) throw new Panne("clé de service absente");
    const brut = await req.text(); let c: any; try { c = brut.length < 2000 ? JSON.parse(brut) : null; } catch { c = null; }
    const texte = (v: unknown, forme: RegExp) => typeof v === "string" && forme.test(v) ? v : null;
    const code = texte(c?.code, /^[A-Za-z0-9_-]{27}$/), ticket = texte(c?.ticket, /^[0-9a-f]{40}$/);
    const court = typeof c?.court === "string" ? texte(c.court.toUpperCase().replace(/[^A-Z0-9]/g, ""), /^[2-9A-HJKMNP-Z]{8}$/) : null;
    const appareil = ["iPhone", "iPad", "Android", "Ordinateur"].includes(c?.appareil) ? c.appareil : "Téléphone";
    const rpc = (f: string, a: unknown) => appel(f, "POST", "/rest/v1/rpc/" + f, sv.h, a);
    const refus = (m: string) => { const [s, t] = REFUS[m] || REFUS.code; return json({ message: t, motif: REFUS[m] ? m : "code" }, s); };
    const ou = await adresse(req, sv.k);

    if (c?.action === "demander") {
      if (!court) return json({ message: "Le code compte 8 lettres et chiffres.", motif: "forme" }, 400);
      const t = hex(crypto.getRandomValues(new Uint8Array(20)));
      const r = await rpc("telephone_demander", { p_court: await empreinte("court", court), p_ticket: await empreinte("ticket", t), p_adresse: ou, p_appareil: appareil });
      return r?.numero ? json({ ticket: t, numero: r.numero, reste: r.reste }) : refus(r?.motif);
    }
    if (!(c?.action === "scanner" && code) && !(c?.action === "suivre" && ticket)) return json({ message: "Ce n'est pas le code du lanceur d'Aether.", motif: "forme" }, 400);

    // 1. la base brûle le code et dit pour quel compte il était
    const d = await rpc("telephone_prendre", { p_code: c.action === "scanner" ? await empreinte("tel", code!) : null, p_ticket: c.action === "suivre" ? await empreinte("ticket", ticket!) : null, p_adresse: ou, p_appareil: appareil });
    if (d?.motif === "attends") return json({ attends: true });
    if (!d?.joueur) return refus(d?.motif);

    // 2. une session neuve ; 3. notée dans le compte (le lanceur l'annonce). Tout ou rien : au moindre souci, elle est refermée.
    let s: any = null;
    try {
      s = await sessionNeuve(d.joueur, sv.h); const j = lireJeton(s.access_token);
      if (j.sub !== d.joueur || !j.session_id) throw new Panne("session d'un autre compte");
      const f = await rpc("telephone_finir", { p_id: d.id, p_session: j.session_id });
      if (!f?.ok) throw new Panne("session refusée");
      return json({ access_token: s.access_token, refresh_token: s.refresh_token, expires_in: s.expires_in, user: { id: d.joueur }, pseudo: f.pseudo });
    } catch (e) {
      if (s?.access_token) await appel("fermeture", "POST", "/auth/v1/logout?scope=local", { apikey: sv.h.apikey, authorization: "Bearer " + s.access_token }).catch((x) => console.error("telephone : " + (x instanceof Panne ? x.message : "erreur")));
      await rpc("telephone_finir", { p_id: d.id, p_session: null }).catch(() => {});
      throw e;
    }
  } catch (e) {
    console.error("telephone : " + (e instanceof Panne ? e.message : "erreur"));
    return json({ message: PLUS_TARD, motif: "panne" }, 503);
  }
});
