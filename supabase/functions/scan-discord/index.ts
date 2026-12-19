// Fonction Edge « scan-discord » (v281g) — « L'avatar ne te ressemble pas ? › Partager mon scan » : l'appli envoie ici les photos
// du joueur (visage, corps s'il en a pris), l'avatar généré et ce qui ne va pas ; la fonction les poste dans le salon privé de
// l'équipe sur Discord. Louis, 19/12 : « les photos doivent être envoyées sur Discord ».
//
// - « Verify JWT » ACTIVÉ : seuls les joueurs connectés peuvent appeler (le jeton du joueur, vérifié par Supabase).
// - L'adresse du webhook Discord n'est jamais dans l'appli : secret DISCORD_SCANS_WEBHOOK de la fonction (Edge Functions › Secrets).
// - Rien n'est gardé ni écrit dans les journaux : la fonction relaie et oublie.
// - Garde-fous : 6 images JPEG au plus, 3 Mo chacune, un texte court ; un même joueur au plus une fois par minute (par instance).

const json = (b: unknown, statut = 200) => new Response(JSON.stringify(b), { status: statut, headers: { "content-type": "application/json", ...cors } });
const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, apikey, content-type", "access-control-allow-methods": "POST, OPTIONS" };
const dernier = new Map<string, number>();
const NOMS = ["visage", "corps_face", "corps_profil", "avatar_face", "avatar_body"];

function sujet(auth: string): string | null {
  try {
    const p = auth.replace(/^Bearer\s+/i, "").split(".")[1];
    const j = JSON.parse(atob(p.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((p.length + 3) % 4)));
    return typeof j.sub === "string" && j.role === "authenticated" ? j.sub : null;
  } catch { return null; }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json({ ok: false, raison: "methode" }, 405);
  const uid = sujet(req.headers.get("authorization") || "");
  if (!uid) return json({ ok: false, raison: "connexion" }, 401);
  const hook = Deno.env.get("DISCORD_SCANS_WEBHOOK");
  if (!hook || !/^https:\/\/(discord\.com|discordapp\.com)\/api\/webhooks\//.test(hook)) return json({ ok: false, raison: "webhook" }, 500);
  const t = Date.now(), av = dernier.get(uid) || 0;
  if (t - av < 60000) return json({ ok: false, raison: "trop vite" }, 429);
  let form: FormData;
  try { form = await req.formData(); } catch { return json({ ok: false, raison: "formulaire" }, 400); }
  const texte = String(form.get("texte") || "").slice(0, 1800);
  const info = String(form.get("info") || "").slice(0, 20000);
  const out = new FormData();
  let n = 0;
  for (const nom of NOMS) {
    const f = form.get(nom);
    if (!(f instanceof File)) continue;
    if (f.size > 3_000_000 || !/^image\/jpeg$/.test(f.type)) continue;
    out.append("files[" + n + "]", f, nom + ".jpg"); n++;
  }
  if (info) { out.append("files[" + n + "]", new Blob([info], { type: "application/json" }), "mesures.json"); n++; }
  out.append("payload_json", JSON.stringify({ content: texte || "Scan partagé", allowed_mentions: { parse: [] } }));
  dernier.set(uid, t);
  try {
    const r = await fetch(hook + (hook.includes("?") ? "&" : "?") + "wait=true", { method: "POST", body: out });
    if (!r.ok) return json({ ok: false, raison: "discord " + r.status }, 502);
  } catch { return json({ ok: false, raison: "discord" }, 502); }
  return json({ ok: true });
});
