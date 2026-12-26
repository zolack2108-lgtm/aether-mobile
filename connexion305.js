// =====================================================================================================================
// Aether Mobile — v306 : SE CONNECTER AVEC LE LANCEUR (Louis, 25/12 : « mot de passe oublié, ou scanner le QR code sur le lanceur :
// si je suis connecté sur le lanceur, ça me connecte automatiquement avec mon compte »). Chargé en dernier.
//   · le QR porte l'adresse de l'appli avec un code à usage unique dans le fragment (#tel=…) : la page l'a déjà retiré de l'adresse (tout en haut d'index.html) ;
//   · la caméra lit le QR dans le téléphone : BarcodeDetector s'il existe, sinon le petit lecteur ci-dessous. Aucune image ne sort ni n'est gardée ;
//   · le code tapé à la main attend que le lanceur dise oui (même nombre sur les deux écrans).
// Le code, le ticket et les mots de passe ne vivent que dans des variables : jamais affichés, jamais enregistrés.
// =====================================================================================================================
(function () {
"use strict";
// ------------------------------------------------------------------------------------------------ le lecteur de QR (ISO 18004, versions 1 à 10, octets)
const EC = [[7,10,15,20,26,18,20,24,30,18],[10,16,26,18,24,16,18,22,22,26],[13,22,18,26,18,24,18,22,20,24],[17,28,22,16,22,28,26,26,24,28]],      // L M Q H
  BL = [[1,1,1,1,1,2,2,2,2,4],[1,1,1,2,2,4,4,4,5,5],[1,1,2,2,4,4,6,6,8,8],[1,1,2,4,4,4,5,6,8,8]], AL = [[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];
const EX = new Uint8Array(512), LG = new Uint8Array(256); for (let i = 0, x = 1; i < 255; i++) { EX[i] = EX[i + 255] = x; LG[x] = i; x <<= 1; if (x & 256) x ^= 285; }
const mul = (a, b) => a && b ? EX[LG[a] + LG[b]] : 0, inv = a => EX[255 - LG[a]];
function corriger(m, n) {      // Reed-Solomon sur place ; faux si c'est trop abîmé
  const S = []; let mal = 0; for (let i = 0; i < n; i++) { let s = 0; for (const c of m) s = mul(s, EX[i]) ^ c; S.push(s); mal |= s; } if (!mal) return true;
  let C = [1], P = [1], L = 0, k = 1, b = 1;
  for (let i = 0; i < n; i++) { let d = S[i]; for (let j = 1; j <= L; j++) d ^= mul(C[j] || 0, S[i - j]); if (!d) { k++; continue; }
    const T = C.slice(), q = mul(d, inv(b)); for (let j = 0; j < P.length; j++) C[j + k] = (C[j + k] || 0) ^ mul(q, P[j]); if (2 * L <= i) { L = i + 1 - L; P = T; b = d; k = 1; } else k++; }
  if (2 * L > n) return false; let trouve = 0; const O = S.map((_, i) => { let v = 0; for (let j = 0; j <= Math.min(i, L); j++) v ^= mul(C[j] || 0, S[i - j]); return v; });
  for (let p = 0; p < m.length; p++) { const xi = EX[(255 - p) % 255]; let v = 0, z = 1, h = 0, dv = 0; for (let j = 0; j <= L; j++) { v ^= mul(C[j] || 0, z); if (j & 1) dv ^= mul(C[j] || 0, mul(z, inv(xi))); z = mul(z, xi); }
    if (v) continue; z = 1; for (const o of O) { h ^= mul(o, z); z = mul(z, xi); } if (!dv) return false; m[m.length - 1 - p] ^= mul(mul(h, inv(dv)), EX[p]); trouve++; }
  if (trouve !== L) return false; for (let i = 0; i < n; i++) { let s = 0; for (const c of m) s = mul(s, EX[i]) ^ c; if (s) return false; } return true;
}
const FORMATS = Array.from({ length: 32 }, (_, d) => { let r = d; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 0x537; return (d << 10 | r) ^ 0x5412; });
function lireGrille(M, n) {      // M(x, y) : vrai si le module est noir
  const v = (n - 17) / 4; let a = 0, b = 0;
  for (let i = 0; i < 6; i++) a |= M(8, i) << i; a |= M(8, 7) << 6 | M(8, 8) << 7 | M(7, 8) << 8; for (let i = 9; i < 15; i++) a |= M(14 - i, 8) << i;
  for (let i = 0; i < 8; i++) b |= M(n - 1 - i, 8) << i; for (let i = 8; i < 15; i++) b |= M(8, n - 15 + i) << i;
  let f = -1, mieux = 4; FORMATS.forEach((F, d) => { for (const q of [a, b]) { let x = F ^ q, c = 0; while (x) { x &= x - 1; c++; } if (c < mieux) { mieux = c; f = d; } } }); if (f < 0) return null;
  const e = [1, 0, 3, 2][f >> 3], k = f & 7, al = AL[v - 1], masque = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => ((x / 3 | 0) + (y >> 1)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2][k];
  const fixe = (x, y) => x === 6 || y === 6 || (x < 9 && y < 9) || (x > n - 9 && y < 9) || (x < 9 && y > n - 9) || (v > 6 && ((x > n - 12 && y < 6) || (y > n - 12 && x < 6)))
    || al.some(i => Math.abs(x - i) < 3 && al.some(j => Math.abs(y - j) < 3 && !(i === 6 && j === 6) && !(i === 6 && j === n - 7) && !(i === n - 7 && j === 6)));
  const D = []; let o = 0, c = 0;
  for (let d = n - 1; d > 0; d -= 2) { if (d === 6) d = 5; for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const x = d - j, y = (d + 1 & 2) ? i : n - 1 - i; if (fixe(x, y)) continue; o = o << 1 | (M(x, y) ^ !masque(x, y)); if (++c === 8) { D.push(o & 255); o = c = 0; } } }
  const nb = BL[e][v - 1], ne = EC[e][v - 1], court = nb - D.length % nb, lg = D.length / nb | 0, B = Array.from({ length: nb }, () => []); let p = 0;
  for (let i = 0; i <= lg; i++) for (let j = 0; j < nb; j++) if (i !== lg - ne || j >= court) B[j].push(D[p++]);
  const O = []; for (const x of B) { if (!corriger(x, ne)) return null; O.push(...x.slice(0, x.length - ne)); }
  let bit = 0; const lis = q => { let r = 0; while (q--) { r = r << 1 | (O[bit >> 3] >> 7 - (bit & 7) & 1); bit++; } return r; }, T = [];
  while (bit + 4 <= O.length * 8) { const g = lis(4); if (!g) break; if (g !== 4) return "?"; let q = lis(v < 10 ? 8 : 16); if (bit + q * 8 > O.length * 8) return null; while (q--) T.push(lis(8)); }
  try { return new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(T)); } catch (e) { return "?"; }
}
function lireImage(px, w, h) {      // px : RGBA ; rend le texte du QR, ou null
  const N = new Uint8Array(w * h), I = new Uint32Array((w + 1) * (h + 1)), g = new Uint8Array(w * h);
  for (let y = 0, i = 0; y < h; y++) { let s = 0; for (let x = 0; x < w; x++, i++) { g[i] = px[i * 4] * 77 + px[i * 4 + 1] * 150 + px[i * 4 + 2] * 29 >> 8; s += g[i]; I[(y + 1) * (w + 1) + x + 1] = I[y * (w + 1) + x + 1] + s; } }
  const r = Math.max(8, w >> 4); for (let y = 0, i = 0; y < h; y++) { const y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1); for (let x = 0; x < w; x++, i++) { const x0 = Math.max(0, x - r), x1 = Math.min(w, x + r + 1);
    N[i] = g[i] * (x1 - x0) * (y1 - y0) < (I[y1 * (w + 1) + x1] - I[y0 * (w + 1) + x1] - I[y1 * (w + 1) + x0] + I[y0 * (w + 1) + x0]) * .94 ? 1 : 0; } }
  const noir = (x, y) => x >= 0 && y >= 0 && x < w && y < h ? N[(y | 0) * w + (x | 0)] : 0;
  // les trois gros repères : 1-1-3-1-1 dans un sens, puis dans l'autre
  const juste = c => { const t = c[0] + c[1] + c[2] + c[3] + c[4], m = t / 7; return t > 6 && Math.abs(c[0] - m) < m * .7 && Math.abs(c[1] - m) < m * .7 && Math.abs(c[2] - 3 * m) < m * 1.5 && Math.abs(c[3] - m) < m * .7 && Math.abs(c[4] - m) < m * .7 ? m : 0; };
  const croix = (x, y, dx, dy, max) => { const c = [0, 0, 0, 0, 0]; let a = 0, b = 0; for (let k = 2, i = 0; k >= 0; i++) { const n = noir(x - dx * i, y - dy * i); if (n !== (k & 1 ? 0 : 1)) { if (--k < 0) break; } if (++c[k] > max) return null; if (k === 2) a = i; }
    for (let k = 2, i = 1; k < 5; i++) { const n = noir(x + dx * i, y + dy * i); if (n !== (k & 1 ? 0 : 1)) { if (++k > 4) break; } if (++c[k] > max) return null; if (k === 2) b = i; } const m = juste(c); return m ? { m, d: (b - a) / 2 } : null; };
  const R = []; for (let y = 1; y < h; y += 2) { let c = [0, 0, 0, 0, 0], k = 0; for (let x = 0; x <= w; x++) { const n = x < w ? N[y * w + x] : 0; if (n === (k & 1 ? 0 : 1)) { c[k]++; continue; } if (!k && !c[0]) continue;
    if (k < 4) { c[++k] = 1; continue; } const m = juste(c); if (m) { let cx = x - c[4] - c[3] - c[2] / 2; const V = croix(cx | 0, y, 0, 1, m * 9); if (V) { const cy = y + V.d, H = croix(cx | 0, cy | 0, 1, 0, m * 9); if (H) { cx = (cx | 0) + H.d + .5; const s = (V.m + H.m) / 2, q = R.find(q => Math.hypot(q.x - cx, q.y - cy) < s * 2);
      if (q) { q.x = (q.x * q.n + cx) / (q.n + 1); q.y = (q.y * q.n + cy + .5) / (q.n + 1); q.m = (q.m * q.n + s) / ++q.n; } else R.push({ x: cx, y: cy + .5, m: s, n: 1 }); } } } c = [c[2], c[3], c[4], 1, 0]; k = 3; } }
  R.sort((a, b) => b.n - a.n); R.length = Math.min(R.length, 9); const essais = [];
  for (const a of R) for (const b of R) for (const c of R) { if (a === b || a === c || b === c) continue; const ux = b.x - a.x, uy = b.y - a.y, vx = c.x - a.x, vy = c.y - a.y; if (ux * vy - uy * vx <= 0) continue;
    const u = Math.hypot(ux, uy), v = Math.hypot(vx, vy), m = (a.m + b.m + c.m) / 3, s = Math.abs(u - v) / (u + v) * 2 + Math.abs((ux * vx + uy * vy) / u / v) + (Math.max(a.m, b.m, c.m) - Math.min(a.m, b.m, c.m)) / m * .5; if (s < 1.1 && u > m * 10) essais.push({ a, b, c, s, t: (u + v) / 2 / m }); }
  essais.sort((p, q) => p.s - q.s);
  for (const { a, b, c, t } of essais.slice(0, 4)) { const v0 = Math.round((t + 7 - 17) / 4); for (const v of [v0, v0 + 1, v0 - 1]) { if (v < 1 || v > 10) continue; const n = 17 + 4 * v, L = n - 7;
    const lire = (dx, dy, k) => {      // d : le quatrième coin, k : où il est dans la grille
      const S = [[3.5, 3.5, a.x, a.y], [n - 3.5, 3.5, b.x, b.y], [3.5, n - 3.5, c.x, c.y], [k, k, dx, dy]], A = []; for (const [x, y, X, Y] of S) A.push([x, y, 1, 0, 0, 0, -x * X, -y * X, X], [0, 0, 0, x, y, 1, -x * Y, -y * Y, Y]);
      for (let i = 0; i < 8; i++) { let p = i; for (let j = i; j < 8; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; [A[i], A[p]] = [A[p], A[i]]; if (Math.abs(A[i][i]) < 1e-9) return null; for (let j = 0; j < 8; j++) if (j !== i) { const q = A[j][i] / A[i][i]; if (q) for (let l = i; l < 9; l++) A[j][l] -= q * A[i][l]; } }
      const H = A.map((q, i) => q[8] / q[i]), G = new Uint8Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let s = 0; for (const [p, q] of [[.5, .5], [.32, .5], [.68, .5], [.5, .32], [.5, .68]]) { const X = x + p, Y = y + q, d = H[6] * X + H[7] * Y + 1; s += noir((H[0] * X + H[1] * Y + H[2]) / d, (H[3] * X + H[4] * Y + H[5]) / d); } G[y * n + x] = s > 2 ? 1 : 0; }
      return lireGrille((x, y) => G[y * n + x], n); };
    const px1 = (b.x - a.x) / L, py1 = (b.y - a.y) / L, px2 = (c.x - a.x) / L, py2 = (c.y - a.y) / L, C = [];
    if (v > 1) { const ax = a.x + (L - 3) * (px1 + px2), ay = a.y + (L - 3) * (py1 + py2);      // le petit repère du quatrième coin, cherché autour de sa place
      for (let i = -5; i <= 5; i += .5) for (let j = -5; j <= 5; j += .5) { const x = ax + i * px1 + j * px2, y = ay + i * py1 + j * py2; let s = 0; for (let p = -2; p < 3; p++) for (let q = -2; q < 3; q++) s += noir(x + p * px1 + q * px2, y + p * py1 + q * py2) === (Math.max(Math.abs(p), Math.abs(q)) === 1 ? 0 : 1) ? 1 : 0; if (s > 20) C.push([s - Math.hypot(i, j) * .2, x, y]); }
      C.sort((p, q) => q[0] - p[0]); if (C.length) { const h0 = C[0], g0 = C.filter(q => q[0] > h0[0] - 1.5 && Math.hypot(q[1] - h0[1], q[2] - h0[2]) < Math.hypot(px1, py1) * 1.2); const T = lire(g0.reduce((s, q) => s + q[1], 0) / g0.length, g0.reduce((s, q) => s + q[2], 0) / g0.length, n - 6.5); if (T) return T; } }
    const T = lire(b.x + c.x - a.x, b.y + c.y - a.y, n - 3.5); if (T) return T; } }
  return null;
}

// ------------------------------------------------------------------------------------------------ le serveur
const NE = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const APPAREIL = /iPad/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ? "iPad" : /iPhone|iPod/.test(navigator.userAgent) ? "iPhone" : /Android/.test(navigator.userAgent) ? "Android" : "Ordinateur";
const vibre = p => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} };
async function edge(corps) {
  try { const r = await fetch(SB_URL + "/functions/v1/telephone", { method: "POST", cache: "no-store", headers: { apikey: SB_KEY, "Content-Type": "application/json" }, body: JSON.stringify(Object.assign({ appareil: APPAREIL }, corps)) }); let d = null; try { d = await r.json(); } catch (e) {}
    return { ok: r.ok && !!d, d: d || {}, m: r.ok && d ? "" : r.status === 404 ? "La connexion par le lanceur n'est pas encore ouverte." : (d && d.motif && d.message) || "Connexion impossible pour le moment." }; }
  catch (e) { return { ok: false, reseau: true, d: {}, m: "Pas de connexion à Internet." }; }
}

// ------------------------------------------------------------------------------------------------ un tiroir, comme les autres (styles d'appli2.js)
const X = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3.500 3.500l9 9M12.500 3.500l-9 9"/></svg>';
let f = null, ferme = null;
{ const st = NE("style"); st.textContent = `
#coSheet .a2-in{gap:14px}
.co-cam{position:relative;width:100%;max-width:min(340px,40vh);aspect-ratio:1;margin:0 auto;border-radius:var(--r-l);overflow:hidden;background:#060a16;color:#e9eefb;display:grid;place-items:center;text-align:center}
.co-cam video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.co-cam i{position:absolute;inset:13%;border-radius:22px;box-shadow:0 0 0 400px rgba(6,10,22,.42),inset 0 0 0 2.500px rgba(255,255,255,.9)}
.co-cam p{position:relative;margin:0;padding:0 34px;font-size:15px;line-height:1.45}
.co-cam.lit p{align-self:end;padding:0 0 12px;font-size:13.500px;font-weight:600;text-shadow:0 1px 4px #000}
.co-court{display:flex;gap:10px;align-items:end}.co-court .field{flex:1}#coSheet .co-court input{height:50px;font-size:19px;letter-spacing:.08em;text-transform:uppercase}#coSheet .co-court .btn{height:50px;padding:0 20px}
.co-nb{margin:4px 0;text-align:center;font-size:72px;line-height:1;font-weight:750;letter-spacing:.04em;font-variant-numeric:tabular-nums;color:var(--accent)}
.co-ap{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px}.co-ap b{display:block;font-size:15px;font-weight:600}.co-ap small{color:var(--muted);font-size:13px}
#coSheet a{color:var(--accent);font-weight:650}#coSheet .note.err{color:var(--warn)}
#login .co-log{display:flex;flex-direction:column;gap:2px;margin-top:4px}#login .status:empty{display:none}#login .co-log .btn{width:100%;min-height:48px}#login .co-log svg{width:20px;height:20px}`; document.head.append(st); }
function tiroir(titre, corps, boutons, o) {
  if (!f) {
    const v = NE("div", "sheet-v dim"), s = NE("div", "sheet a2-f"); v.id = "coVoile"; s.id = "coSheet"; v.hidden = s.hidden = true;
    s.setAttribute("role", "dialog"); s.setAttribute("aria-modal", "true"); s.setAttribute("aria-labelledby", "coT");
    s.innerHTML = '<div class="grab" aria-hidden="true"></div><div class="a2-tete"><h2 id="coT"></h2><button type="button" class="a2-x" aria-label="Fermer">' + X + '</button></div><div class="a2-in"></div><p class="note" aria-live="polite"></p><div class="s-row"></div>';
    document.body.append(v, s); f = { t: s.querySelector("h2"), in: s.querySelector(".a2-in"), e: s.querySelector(".note"), b: s.querySelector(".s-row"), el: s }; v.onclick = fermer; s.querySelector(".a2-x").onclick = fermer; glisserPourFermer(s, fermer, ".a2-in");
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !s.hidden) { e.stopImmediatePropagation(); fermer(); } }, true);
  }
  quitter(); ferme = o || null; f.t.textContent = titre; f.in.innerHTML = ""; f.in.append(...corps); f.b.innerHTML = ""; f.b.append(...(boutons || [])); dire(""); montrerSheet("coSheet", "coVoile");
}
function quitter() { const x = ferme; ferme = null; if (x) x(); }
function fermer() { quitter(); if (f) { f.el.querySelectorAll("input").forEach(i => { i.value = ""; }); cacherSheet("coSheet", "coVoile"); } }
function dire(t, mal) { f.e.textContent = t; f.e.classList.toggle("err", !!mal); }
const p = h => NE("p", "a2-p", h), lien = (t, clic) => { const b = NE("button", "a2-lien"); b.type = "button"; b.textContent = t; b.onclick = clic; return b; };

// ------------------------------------------------------------------------------------------------ mot de passe oublié
function oublie() {
  tiroir("Mot de passe oublié ?", [
    p("Sur ton PC, ouvre le lanceur d'Aether et clique sur <b>Connecter mon téléphone</b>. Scanne le code affiché : ton compte s'ouvre ici, et tu peux choisir un nouveau mot de passe."),
    p("Lanceur déconnecté ? Avec ton code du jeu, son bouton <b>Mot de passe oublié ?</b> suffit. Tu n'as plus rien : écris à un modérateur sur le <a href=\"https://discord.gg/3uHCRajGyN\" target=\"_blank\" rel=\"noopener\">Discord d'Aether</a>.")
  ], [btn("Scanner le QR du lanceur", true, scanner)]);
}

// ------------------------------------------------------------------------------------------------ la caméra, et le code tapé
const LIEN = /#(?:.*&)?tel=([\w-]{27})(?:&|$)/;
function scanner() {
  const cam = NE("div", "co-cam", "<p>Ouverture de la caméra…</p>"), dit = cam.firstChild; let flux = null, fini = false, minuteur = 0;
  const F = NE("form", "co-court", '<label class="field"><span>Ou tape le code du lanceur</span><input type="text" id="coCourt" inputmode="text" maxlength="9" placeholder="XXXX-XXXX" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false"></label>'), go = btn("Valider", false, null); go.type = "submit"; F.append(go);
  const i = F.querySelector("input"); i.addEventListener("input", () => { const v = i.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8); i.value = v.length > 4 ? v.slice(0, 4) + "-" + v.slice(4) : v; });
  F.onsubmit = async e => { e.preventDefault(); const c = i.value.replace(/-/g, ""); if (c.length < 8) { dire("Le code compte 8 lettres et chiffres.", 1); i.focus(); return; }
    go.disabled = true; dire("Vérification…"); const r = await edge({ action: "demander", court: c }); go.disabled = false; if (fini) return; if (!r.ok) { dire(r.m, 1); return; } i.value = ""; attendre(r.d); };
  const stop = () => { fini = true; clearTimeout(minuteur); if (flux) flux.getTracks().forEach(t => t.stop()); flux = null; document.removeEventListener("visibilitychange", cache); }, cache = () => { if (document.hidden && !fini) fermer(); };
  tiroir("Scanner le QR du lanceur", [p("Sur ton PC : lanceur d'Aether, <b>Connecter mon téléphone</b>."), cam, F], [], stop); document.addEventListener("visibilitychange", cache);
  (async () => {
    let lit = null; if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { dit.textContent = "Pas de caméra ici : tape le code du lanceur."; return; }
    try { const s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } } }); if (fini) { s.getTracks().forEach(t => t.stop()); return; } flux = s; }
    catch (e) { if (!fini) dit.textContent = e && e.name === "NotAllowedError" ? "La caméra est bloquée. Autorise-la dans les réglages du navigateur, ou tape le code." : "Caméra indisponible : tape le code du lanceur."; return; }
    const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.srcObject = flux; cam.prepend(v, NE("i")); cam.classList.add("lit"); dit.textContent = "Vise le QR affiché par le lanceur"; try { await v.play(); } catch (e) {}
    try { if (window.BarcodeDetector && (await BarcodeDetector.getSupportedFormats()).includes("qr_code")) lit = new BarcodeDetector({ formats: ["qr_code"] }); } catch (e) {}
    const cv = document.createElement("canvas"), T = 560; cv.width = cv.height = T; const g = cv.getContext("2d", { willReadFrequently: true });
    const tour = async () => {
      if (fini) return; let textes = [];
      if (v.readyState > 1 && v.videoWidth) {
        if (lit) try { textes = (await lit.detect(v)).map(x => x.rawValue); } catch (e) { lit = null; }
        if (!lit) { const c = Math.min(v.videoWidth, v.videoHeight); g.drawImage(v, (v.videoWidth - c) / 2, (v.videoHeight - c) / 2, c, c, 0, 0, T, T); const t = lireImage(g.getImageData(0, 0, T, T).data, T, T); if (t) textes = [t]; }
      }
      if (fini) return; const bon = textes.map(t => LIEN.exec(t)).find(Boolean);
      if (bon) { stop(); vibre(18); prendre(bon[1]); return; }
      if (textes.length) dit.textContent = textes.some(t => /#compte=/.test(t)) ? "C'est le QR de l'appli : clique sur « Connecter mon téléphone »" : "Ce n'est pas le QR du lanceur";
      minuteur = setTimeout(tour, 110);
    }; tour();
  })();
}

// ------------------------------------------------------------------------------------------------ se connecter
const attente = t => NE("div", "a2-att", '<span class="bq-spin" aria-hidden="true"></span>' + t);
async function prendre(code) {
  tiroir("Connexion", [attente("Ton compte s'ouvre…")], []); const r = await edge({ action: "scanner", code }); code = null;
  if (r.ok && r.d.access_token) entrer(r.d); else rate(r.m);
}
function rate(m) { tiroir("Pas connecté", [p(vEsc(m))], [btn("Réessayer", true, scanner)]); }
function attendre(d) {      // le code tapé : c'est le lanceur qui dit oui
  let ticket = d.ticket, arret = false; const fin = Date.now() + d.reste * 1000 + 3000;
  tiroir("Confirme sur le lanceur", [p("Vérifie que le lanceur affiche le même nombre, puis clique sur <b>Oui, c'est moi</b>."), NE("p", "co-nb", String(d.numero | 0)), attente("En attente du lanceur…")], [btn("Annuler", false, fermer)], () => { arret = true; ticket = null; });
  (async () => { while (!arret) { await new Promise(r => setTimeout(r, 1800)); if (arret) return; if (Date.now() > fin) { rate("Le temps est écoulé. Demande un nouveau code sur le lanceur."); return; }
    const r = await edge({ action: "suivre", ticket }); if (r.ok && r.d.access_token) { if (arret) { renvoyer(r.d.access_token); return; } entrer(r.d); return; } if (arret) return; if (!r.ok && !r.reseau) { rate(r.m); return; } } })();
}
// ferme une session de ce téléphone dont on ne se sert plus
const renvoyer = acces => fetch(SB_URL + "/auth/v1/logout?scope=local", { method: "POST", keepalive: true, headers: { apikey: SB_KEY, Authorization: "Bearer " + acces } }).catch(() => {});
async function entrer(d) {
  const avant = sess, autre = avant && avant.id !== d.user.id, nom = d.pseudo || "";
  if (autre) try { await pushForget(false); } catch (e) {}      // les notifications de l'autre compte s'arrêtent sur ce téléphone
  if (avant) renvoyer(avant.access);
  keep(d); sess.id = d.user.id; sess.pseudo = nom; store("am_sb", JSON.stringify(sess)); pseudo = nom; store("am_pseudo", nom); vibre([18, 40, 18]);
  if (autre) { try { sessionStorage.setItem("am_co_mdp", "1"); } catch (e) {} location.reload(); return; }      // un autre compte : l'appli repart à neuf
  const lg = $("login"); if (lg) { lg.hidden = true; $("lgPass").value = ""; } const ip = $("ivPage"); if (ip) ip.hidden = true;
  poll(true); pushResync(); charteVerifier(); avatarVerifier(); nouveauMdp(nom);
}

// ------------------------------------------------------------------------------------------------ choisir un nouveau mot de passe (facultatif)
function nouveauMdp(nom) {
  const F = NE("form", "", '<input type="text" name="username" autocomplete="username" hidden><label class="field"><span>Nouveau mot de passe <em>6 caractères min.</em></span><input id="coN1" type="password" autocomplete="new-password" minlength="6" maxlength="60" spellcheck="false"></label><label class="field" style="margin-top:12px"><span>Encore une fois</span><input id="coN2" type="password" autocomplete="new-password" minlength="6" maxlength="60" spellcheck="false"></label>');
  F.id = "coMdp"; F.querySelector("input").value = nom; const a = F.querySelector("#coN1"), b = F.querySelector("#coN2"), go = btn("Enregistrer", true, null); go.type = "submit"; go.setAttribute("form", "coMdp"); const tard = btn("Plus tard", false, fermer);
  F.append(NE("button")); F.lastChild.hidden = true; F.lastChild.type = "submit";      // la touche Entrée du clavier valide aussi
  F.onsubmit = async e => { e.preventDefault(); if (go.disabled) return; const n = a.value;
    if (n.length < 6) { dire("Le mot de passe compte au moins 6 caractères.", 1); a.focus(); return; } if (n !== b.value) { dire("Les deux mots de passe ne sont pas identiques.", 1); b.focus(); return; }
    go.disabled = true; dire("Changement…"); const r = await sbA("PUT", "/auth/v1/user", { password: n }); go.disabled = false;
    if (!r.ok) { const t = JSON.stringify(r.data || ""); dire(!r.status ? "Pas de connexion : rien n'a été changé." : /same_password|different/i.test(t) ? "C'est déjà ton mot de passe : touche « Plus tard »." : /weak|short|least/i.test(t) ? "Ce mot de passe est trop faible : allonge-le." : "Changement impossible pour le moment.", 1); return; }
    fermer(); vibre([18, 40, 18]); toast("Mot de passe changé. Le lanceur te le demandera."); };
  tiroir("Te voilà connecté" + (nom ? ", " + nom : ""), [p("Tu peux choisir un nouveau mot de passe. Il servira aussi dans le jeu ; le lanceur et tes autres appareils te le demanderont."), F], [tard, go]);
}

// ------------------------------------------------------------------------------------------------ Compte › Mes appareils
async function appareils() {
  tiroir("Mes appareils", [attente("Un instant…")], []); const r = await sbA("POST", "/rest/v1/rpc/telephone_appareils", {}); if (!f || f.t.textContent !== "Mes appareils") return; f.in.innerHTML = "";
  if (!r.ok || !Array.isArray(r.data)) { f.in.append(p(r.status === 404 ? "Bientôt : le serveur n'est pas encore prêt." : "Impossible pour le moment, réessaie dans un instant.")); return; }
  f.in.append(p(r.data.length ? "Connectés avec le QR du lanceur :" : "Aucun appareil connecté avec le QR du lanceur."));
  for (const a of r.data) { const l = NE("div", "co-ap", "<span><b>" + vEsc(a.appareil) + (a.ici ? " (celui-ci)" : "") + "</b><small>" + new Date(a.le).toLocaleString("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }) + "</small></span>");
    if (!a.ici) { const b = btn("Déconnecter", false, async () => { b.disabled = true; const x = await sbA("POST", "/rest/v1/rpc/telephone_deconnecter", { p_id: a.id }); if (x.ok && x.data && x.data.ok) l.remove(); else { b.disabled = false; dire("Déconnexion impossible pour le moment.", 1); } }); l.append(b); } f.in.append(l); }
  const tout = lien("Déconnecter tous mes autres appareils", () => tiroir("Tout déconnecter ?", [p("Le lanceur, le jeu et tes autres appareils te redemanderont ton mot de passe. <b>Tu l'as oublié ? Choisis-en d'abord un nouveau.</b>")], [btn("Annuler", false, fermer), btn("Déconnecter", true, async () => {
    const x = await sbA("POST", "/auth/v1/logout?scope=others", {}); if (x.ok) { fermer(); toast("Tes autres appareils sont déconnectés."); } else dire("Déconnexion impossible pour le moment.", 1); })]));
  f.in.append(tout);
}
{ const act = $("meAct"); if (act) { const b = btn("Mes appareils", false, appareils); b.id = "coBtn"; b.hidden = !sess; act.insertBefore(b, $("mdpBtn") ? $("mdpBtn").nextSibling : null); const _maj = majActBtn; majActBtn = function () { _maj.apply(this, arguments); b.hidden = !sess; }; } }

// ------------------------------------------------------------------------------------------------ l'écran de connexion
function surLogin() {
  const F = $("loginForm"); if (!F) return; let z = $("coLog");
  if (!z) { z = NE("div", "co-log"); z.id = "coLog"; const b = btn("", false, scanner); b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.500V6a2 2 0 0 1 2-2h2.500M15.500 4H18a2 2 0 0 1 2 2v2.500M20 15.500V18a2 2 0 0 1-2 2h-2.500M8.500 20H6a2 2 0 0 1-2-2v-2.500M8.500 8.500h2.500V11H8.500zM13.500 13.500h2v2h-2zM8.500 14.500v1M14.500 8.500v1.500"/></svg>Scanner le QR du lanceur';
    const o = NE("button", "lien"); o.type = "button"; o.textContent = "Mot de passe oublié ?"; o.onclick = oublie; z.append(b, o); $("lgMsg").after(z); }
  z.hidden = lgMode === "creer";
}
const _show = showLogin; showLogin = function () { _show.apply(this, arguments); surLogin(); };
const _etat = lgEtat; lgEtat = function () { _etat.apply(this, arguments); surLogin(); };
if ($("login")) surLogin();

// ------------------------------------------------------------------------------------------------ le QR visé avec l'appareil photo : l'appli s'ouvre avec le code (#tel=…)
function parLien() {
  const code = window.__tel; window.__tel = ""; if (!code) return; if (code === "?") { rate("Ce lien n'est pas complet. Demande un nouveau code sur le lanceur."); return; }
  let c = code; const oui = () => { const x = c; c = null; if (x) prendre(x); }, oublier = () => { c = null; }; setTimeout(oublier, 125000);
  // iPhone : l'appli de l'écran d'accueil et Safari ne partagent pas leur compte ; on ne brûle pas le code sans le dire
  const iphone = isIOS && !standalone();
  if (sess) tiroir("Changer de compte ?", [p("Ce téléphone est connecté avec <b>" + vEsc(pseudo || sess.pseudo || "un compte") + "</b>. Ouvrir le compte du lanceur à la place ?")], [btn("Garder", false, fermer), btn("Changer", true, oui)]);
  else if (iphone) tiroir("Te connecter ici ?", [p("Tu as Aether sur ton écran d'accueil ? Ouvre-la plutôt et touche <b>Scanner le QR du lanceur</b> : Safari ne partage pas ton compte avec elle.")], [btn("Me connecter ici", true, oui)]);
  else oui();
}
addEventListener("hashchange", () => { if (window.__telLire && window.__telLire()) parLien(); });
parLien();
try { if (sessionStorage.getItem("am_co_mdp")) { sessionStorage.removeItem("am_co_mdp"); if (sess) nouveauMdp(sess.pseudo || ""); } } catch (e) {}
})();
