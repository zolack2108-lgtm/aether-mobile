// relais — les clés du relais des appels, pour un joueur connecté (Louis, 02/01/2027 : « ça met connexion réseau impossible des fois »).
// Un appel va tout droit d'un joueur à l'autre ; quand une box, la 4G ou un réseau d'école l'interdit, il passe par un relais. L'ancien relais gratuit ne répond plus.
// Ici : Cloudflare Realtime TURN (1 000 Go offerts par mois). Les deux secrets sont posés par Louis dans Supabase › Edge Functions › Secrets, jamais dans le code :
//   CF_TURN_ID     l'identifiant de la clé (« Turn Token ID »)
//   CF_TURN_TOKEN  le secret de la clé (« API Token »), montré une seule fois
// Réponse : { iceServers: [{ urls: [...], username?, credential? }], duree: secondes }. Sans secret ou sans réponse de Cloudflare : 503, et le jeu comme l'appli gardent leur ancienne liste.
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const rep = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" } });
const DUREE = 6 * 3600;
// une même personne ne redemande pas sans arrêt : la réponse est gardée dix minutes par compte (tant que cette instance vit)
const gardees = new Map<string, { a: number; r: unknown }>();

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return rep({ erreur: "POST seulement" }, 405);
  const jeton = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!jeton) return rep({ erreur: "connexion demandée" }, 401);
  const u = await fetch(Deno.env.get("SUPABASE_URL") + "/auth/v1/user", { headers: { authorization: "Bearer " + jeton, apikey: Deno.env.get("SUPABASE_ANON_KEY") || "" } });
  if (!u.ok) return rep({ erreur: "connexion demandée" }, 401);
  const qui = String((await u.json())?.id || ""); if (!qui) return rep({ erreur: "connexion demandée" }, 401);
  const g = gardees.get(qui), t = Date.now(); if (g && t - g.a < 600000) return rep(g.r);
  const id = Deno.env.get("CF_TURN_ID"), cle = Deno.env.get("CF_TURN_TOKEN");
  if (!id || !cle) return rep({ erreur: "relais pas encore posé" }, 503);
  let l: { urls: string[] | string; username?: string; credential?: string }[] = [];
  try {
    const r = await fetch("https://rtc.live.cloudflare.com/v1/turn/keys/" + encodeURIComponent(id) + "/credentials/generate-ice-servers", {
      method: "POST", headers: { Authorization: "Bearer " + cle, "Content-Type": "application/json" }, body: JSON.stringify({ ttl: DUREE }), signal: AbortSignal.timeout(6000) });
    if (!r.ok) { console.error("cloudflare", r.status); return rep({ erreur: "relais indisponible" }, 503); }
    const j = await r.json(); l = Array.isArray(j?.iceServers) ? j.iceServers : j?.iceServers ? [j.iceServers] : [];
  } catch (e) { console.error("cloudflare", String(e)); return rep({ erreur: "relais indisponible" }, 503); }
  // le port 53 est refusé par les navigateurs (il ferait attendre pour rien) ; toujours des listes : le jeu les lit telles quelles
  const iceServers = l.map((s) => ({ ...s, urls: ([] as string[]).concat(s.urls).filter((x) => !/:53(\?|$)/.test(x)) })).filter((s) => s.urls.length > 0);
  if (!iceServers.length) return rep({ erreur: "relais indisponible" }, 503);
  const r = { iceServers, duree: DUREE }; if (gardees.size > 2000) gardees.clear(); gardees.set(qui, { a: t, r }); return rep(r);
});
