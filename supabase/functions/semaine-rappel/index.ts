// Fonction Edge « semaine-rappel » (v295) — le dimanche soir, une notification « Ta semaine à Aether est prête » aux joueurs qui ont joué cette semaine
// et qui ont DÉJÀ accepté les notifications de l'appli.
//
// - Qui prévenir, et une seule fois par semaine : décidé par la base (fonction SQL semaine_a_prevenir). Appelée un autre jour ou deux fois, elle ne fait rien.
// - Appelée par l'horloge de Supabase (07_rappel_du_dimanche.sql). « Verify JWT » DÉSACTIVÉ.
// - Les notifications sont signées avec les clés déjà utilisées par la fonction « notifier » : la clé privée est lue dans les secrets du projet (le premier
//   secret dont le nom contient VAPID et PRIV) ; la clé publique est celle que « notifier » donne à l'appli. Aucune clé dans ce fichier.
// - Si la clé privée n'est pas dans les secrets sous un tel nom, la fonction répond « clé des notifications introuvable » et ne marque personne comme prévenu.

const PROJET = Deno.env.get("SUPABASE_URL") || "https://gnbucrallwtnrrnxykuj.supabase.co";
const CLE_PUBLIQUE = "sb_publishable_RhF1vOpjcUTXoXe3qU_gGw_BqBZ0ZgF";
const CONTACT = (Deno.env.get("APPLI_URL") || "https://zolack2108-lgtm.github.io/aether-mobile/").replace(/[#?].*$/, "");
const json = (b: unknown, statut = 200) => new Response(JSON.stringify(b), { status: statut, headers: { "content-type": "application/json" } });
const enc = new TextEncoder();
const b64 = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const de64 = (s: string) => Uint8Array.from(atob(s.trim().replace(/-/g, "+").replace(/_/g, "/").replace(/=+$/, "")), (c) => c.charCodeAt(0));
const colle = (...l: Uint8Array[]) => { const o = new Uint8Array(l.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of l) { o.set(x, i); i += x.length; } return o; };

function service(): Record<string, string> | null {
  let k = "";
  try { const d = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); k = d.default || (Object.values(d)[0] as string) || ""; } catch { /* pas de nouvelles clés */ }
  k = k || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (!k) return null;
  return k.startsWith("eyJ") ? { apikey: k, authorization: "Bearer " + k } : { apikey: k };
}
async function base(f: string, args: unknown, h: Record<string, string>) {
  const r = await fetch(PROJET + "/rest/v1/rpc/" + f, { method: "POST", headers: { "content-type": "application/json", ...h }, body: JSON.stringify(args) });
  if (!r.ok) throw new Error(f + " " + r.status); const t = await r.text(); return t ? JSON.parse(t) : null;
}

// ----- les clés des notifications
async function clesVapid(): Promise<{ prive: CryptoKey; publique: string } | null> {
  const env = Deno.env.toObject(), nom = Object.keys(env).find((k) => /VAPID/i.test(k) && /PRIV/i.test(k) && env[k]);
  if (!nom) return null;
  const v = env[nom].trim();
  if (v.startsWith("{")) {                                                                    // une clé au format JWK
    const j = JSON.parse(v), p = await crypto.subtle.importKey("jwk", { kty: "EC", crv: "P-256", d: j.d, x: j.x, y: j.y }, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
    return { prive: p, publique: b64(colle(new Uint8Array([4]), de64(j.x), de64(j.y))) };
  }
  const r = await fetch(PROJET + "/functions/v1/notifier", { headers: { apikey: CLE_PUBLIQUE } });   // la clé publique, celle que l'appli utilise
  const pub = String((await r.json()).cle || ""), q = de64(pub);
  if (q.length !== 65 || q[0] !== 4) return null;
  const p = await crypto.subtle.importKey("jwk", { kty: "EC", crv: "P-256", d: b64(de64(v)), x: b64(q.slice(1, 33)), y: b64(q.slice(33)) }, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  return { prive: p, publique: pub.replace(/=+$/, "") };
}
async function jetonVapid(prive: CryptoKey, adresse: string) {
  const c = b64(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" }))) + "." + b64(enc.encode(JSON.stringify({ aud: new URL(adresse).origin, exp: Math.floor(Date.now() / 1000) + 11 * 3600, sub: CONTACT })));
  return c + "." + b64(new Uint8Array(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, prive, enc.encode(c))));
}
// ----- le message, chiffré pour ce téléphone-là (RFC 8291, « aes128gcm »)
async function hkdf(sel: Uint8Array, cle: Uint8Array, info: Uint8Array, n: number) {
  const k = await crypto.subtle.importKey("raw", cle, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt: sel, info }, k, n * 8));
}
export async function chiffrer(texte: string, p256dh: string, auth: string, essai?: { cles: CryptoKeyPair; sel: Uint8Array }) {
  const ua = de64(p256dh), secret = de64(auth);
  const k = essai?.cles ?? (await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"])) as CryptoKeyPair, sel = essai?.sel ?? crypto.getRandomValues(new Uint8Array(16));
  const moi = new Uint8Array(await crypto.subtle.exportKey("raw", k.publicKey)), lui = await crypto.subtle.importKey("raw", ua, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const commun = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: lui }, k.privateKey, 256));
  const ikm = await hkdf(secret, commun, colle(enc.encode("WebPush: info\0"), ua, moi), 32);
  const cle = await hkdf(sel, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16), nonce = await hkdf(sel, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
  const a = await crypto.subtle.importKey("raw", cle, "AES-GCM", false, ["encrypt"]);
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, a, colle(enc.encode(texte), new Uint8Array([2]))));
  return colle(sel, new Uint8Array([0, 0, 16, 0, moi.length]), moi, c);
}

const MESSAGE = JSON.stringify({ titre: "Ta semaine à Aether est prête", texte: "Tes chiffres de la semaine t'attendent, à garder ou à partager.", tag: "semaine", type: "semaine" });

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ ok: false, raison: "methode" }, 405);
  try {
    const h = service(); if (!h) return json({ ok: false, raison: "clé de service absente" }, 500);
    const v = await clesVapid(); if (!v) return json({ ok: false, raison: "clé des notifications introuvable" }, 500);        // avant de marquer qui que ce soit
    const l: { joueur: string; endpoint: string; p256dh: string; auth: string }[] = (await base("semaine_a_prevenir", { p_max: 200 }, h)) || [];
    const jetons = new Map<string, string>(); let envoyes = 0, perdus = 0, rates = 0;
    const un = async (a: (typeof l)[number]) => {
      try {
        const u = new URL(a.endpoint); if (u.protocol !== "https:") { rates++; return; }
        if (!jetons.has(u.origin)) jetons.set(u.origin, await jetonVapid(v.prive, a.endpoint));
        const r = await fetch(a.endpoint, { method: "POST", headers: { authorization: "vapid t=" + jetons.get(u.origin) + ", k=" + v.publique, "content-encoding": "aes128gcm", "content-type": "application/octet-stream", ttl: "21600", urgency: "normal", topic: "semaine" },
          body: await chiffrer(MESSAGE, a.p256dh, a.auth), signal: AbortSignal.timeout(8000) });
        if (r.ok) envoyes++; else if (r.status === 404 || r.status === 410) { perdus++; await base("semaine_push_perdu", { p_endpoint: a.endpoint }, h).catch(() => null); } else rates++;
      } catch { rates++; }
    };
    for (let i = 0; i < l.length; i += 20) await Promise.all(l.slice(i, i + 20).map(un));       // par paquets de 20
    return json({ ok: true, prevenus: envoyes, perdus, rates });
  } catch (e) {
    console.error("rappel", String(e).slice(0, 160)); return json({ ok: false, raison: "impossible pour le moment" }, 500);
  }
});
