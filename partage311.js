// v311 : regarder la vue d'un ami (ou la sienne) pendant qu'il joue. Le jeu ne l'envoie que si le joueur a touché « Partager ma vue ».
// Vidéo et son du jeu en réception seule. Aucune voix n'est transmise par le jeu.
// Et l'inverse : montrer sa caméra à un ami, dans son jeu. La caméra ne s'allume que sur le bouton, ne part qu'après « Montrer », sans micro, et se coupe dès que l'appli passe derrière.
(() => {
"use strict";
const TENU = 60000, ID = i => document.getElementById(i);
const css = document.createElement("style");
css.textContent = `
.pv-carte{margin:0 0 16px;display:grid;gap:8px}
.pv-carte[hidden],.pv[hidden]{display:none}
.pv-ligne{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:10px 14px;border:0;border-radius:16px;background:#d92d3a;color:#fff;font:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s}
.pv-ligne:active{transform:scale(.97)}
.pv-ligne i{width:10px;height:10px;border-radius:50%;background:#fff;flex:none}
.pv-ligne b{display:block;font-weight:700}.pv-ligne span{opacity:.92;font-size:.875rem}
.pv{position:fixed;inset:0;z-index:96;background:#000;color:#fff;display:grid;place-items:center;color-scheme:dark}
.pv video{width:100%;height:100%;object-fit:contain;background:#000}
.pv-haut{position:absolute;z-index:1;inset:0 0 auto;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) 28px calc(12px + env(safe-area-inset-left));background:linear-gradient(#000c,#0000);transition:opacity .25s}
.pv-haut div{flex:1;min-width:0}.pv-haut b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pv-haut span{font-size:.8125rem;opacity:.85}
.pv-haut button{min-width:44px;min-height:44px;padding:0 14px;border:0;border-radius:22px;background:#ffffff2e;color:#fff;font:inherit;font-weight:600;cursor:pointer;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
.pv-haut button:active{transform:scale(.97)}
.pv[data-calme=oui] .pv-haut{opacity:0;pointer-events:none}
.pv-msg{position:absolute;max-width:30ch;text-align:center;line-height:1.5;padding:0 20px}.pv-msg:empty{display:none}
.cm .pv-bas{position:absolute;z-index:1;inset:auto 0 0;display:grid;gap:12px;justify-items:center;padding:40px 16px calc(20px + env(safe-area-inset-bottom));background:linear-gradient(#0000,#000c);text-align:center}
.cm .pv-bas p{margin:0;max-width:34ch;line-height:1.5}
.cm .pv-bas div{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.cm button{min-height:48px;padding:0 20px;border:0;border-radius:24px;background:#ffffff2e;color:#fff;font:inherit;font-weight:600;cursor:pointer;-webkit-tap-highlight-color:transparent}
.cm button.oui{background:#fff;color:#10131a}.cm button.fin{background:#d92d3a}.cm button:active{transform:scale(.97)}.cm button[hidden]{display:none}
.cm video.moi{transform:scaleX(-1)}
@media (prefers-reduced-motion:reduce){.pv-haut,.pv-ligne{transition:none}}
@media (prefers-reduced-transparency:reduce){.pv-haut button{background:#333;-webkit-backdrop-filter:none;backdrop-filter:none}}`;
document.head.append(css);

const carte = document.createElement("div"); carte.className = "pv-carte"; carte.hidden = true;
const boite = document.createElement("div"); boite.className = "pv"; boite.hidden = true;
boite.setAttribute("role", "dialog"); boite.setAttribute("aria-modal", "true"); boite.setAttribute("aria-labelledby", "pvTitre");
boite.innerHTML = '<div class="pv-haut"><button type="button" id="pvFin">Fermer</button><div><b id="pvTitre"></b><span id="pvEtat" aria-live="polite"></span></div><button type="button" id="pvSon">Activer le son</button></div><video id="pvVideo" playsinline autoplay muted></video><p class="pv-msg" id="pvMsg" aria-live="polite"></p>';
document.body.append(boite);

let absente = false, vue = null, calme = 0, marque = "";
const nom = id => sess && id === sess.id ? "Ma vue" : (info(id).pseudo || "Un ami");

async function voir() {
  if (absente || document.hidden || !sess || vue) return;
  const r = await sb("GET", "/rest/v1/partages_vue?select=joueur&ouvert=is.true&vu_le=gt." + new Date(Date.now() - TENU).toISOString()).catch(() => null);
  if (!r) return;
  if (r.status === 404) { absente = true; return; }
  if (!r.ok || !Array.isArray(r.data)) return;
  const l = r.data.map(x => x.joueur).sort((a, b) => (b === sess.id) - (a === sess.id)), cle = l.map(id => id + nom(id)).join("|");
  if (cle === marque) return; marque = cle;
  const f = ID("friends"); if (!f) return;
  if (!carte.isConnected) f.before(carte);
  carte.replaceChildren(...l.map(id => {
    const b = document.createElement("button"); b.type = "button"; b.className = "pv-ligne";
    const p = document.createElement("i"), d = document.createElement("div"), t = document.createElement("b"), s = document.createElement("span");
    p.setAttribute("aria-hidden", "true"); t.textContent = id === sess.id ? "Regarder ma vue" : nom(id) + " partage sa vue"; s.textContent = "En direct du jeu";
    d.append(t, s); b.append(p, d); b.onclick = () => ouvrir(id); return b;
  }));
  carte.hidden = !l.length;
}

function dire(t) { ID("pvMsg").textContent = t; }
function boutons() { boite.dataset.calme = "non"; clearTimeout(calme); calme = setTimeout(() => { if (vue && vue.direct) boite.dataset.calme = "oui"; }, 3500); }
function son() { ID("pvSon").textContent = ID("pvVideo").muted ? "Activer le son" : "Couper le son"; }

async function ouvrir(id) {
  if (vue) return;
  if (!window.RTCPeerConnection) { toast("Ce navigateur ne sait pas lire la vidéo en direct"); return; }
  const c = vue = { id: null, pc: null, direct: false, perdu: 0 }, v = ID("pvVideo");
  const encore = () => vue === c;
  boite.hidden = false; ID("pvTitre").textContent = nom(id); ID("pvEtat").textContent = ""; dire("Connexion à la partie…"); boutons(); ID("pvFin").focus();
  const pc = c.pc = new RTCPeerConnection({ iceServers: iceList() });
  pc.addTransceiver("video", { direction: "recvonly" }); pc.addTransceiver("audio", { direction: "recvonly" });
  const ms = new MediaStream(); v.srcObject = ms;
  // le toucher sur « regarder » autorise le son ; si le navigateur refuse, la vidéo part muette et le bouton le rallume
  v.muted = false;
  pc.ontrack = e => { ms.addTrack(e.track); v.play().catch(() => { v.muted = true; son(); v.play().catch(() => {}); }); son(); };
  pc.onconnectionstatechange = () => {
    if (!encore()) return; const s = pc.connectionState;
    if (s === "connected") { clearTimeout(c.perdu); c.direct = true; dire(""); ID("pvEtat").textContent = "En direct"; boutons(); }
    else if (s === "disconnected") { ID("pvEtat").textContent = "Connexion instable"; c.perdu = setTimeout(() => { if (encore() && pc.connectionState !== "connected") rate("Le partage est terminé."); }, 15000); }
    else if (s === "failed" || s === "closed") rate(c.direct ? "Le partage est terminé." : "La vidéo n'a pas pu passer par ce réseau. Essaie en Wi-Fi.");
  };
  try { await pc.setLocalDescription(await pc.createOffer()); await gathered(pc); } catch (e) { rate("Ce navigateur ne sait pas lire la vidéo en direct."); return; }
  if (!encore()) return;
  const r = await sb("POST", "/rest/v1/partage_seances", { joueur: id, offre: JSON.stringify({ type: "offer", sdp: pc.localDescription.sdp }) }, true, "return=representation").catch(() => null);
  const l = r && r.ok ? (Array.isArray(r.data) ? r.data[0] : r.data) : null;
  if (!l || !l.id) { rate(nom(id) === "Ma vue" ? "Le partage est arrêté. Relance-le dans le jeu." : nom(id) + " ne partage plus sa vue."); return; }
  c.id = l.id; if (!encore()) { fini(c); return; }
  const t0 = Date.now();
  while (encore() && Date.now() - t0 < 30000) {
    await new Promise(k => setTimeout(k, 1000)); if (!encore()) return;
    const q = await sb("GET", "/rest/v1/partage_seances?select=etat,reponse&id=eq." + c.id).catch(() => null), x = q && q.ok && Array.isArray(q.data) && q.data[0];
    if (x && x.etat === "reponse" && x.reponse) { try { await pc.setRemoteDescription(JSON.parse(x.reponse)); } catch (e) { rate("La vidéo n'a pas pu démarrer. Réessaie."); } return; }
    if (x && x.etat === "fini") { rate("Le jeu a refusé la vidéo. Réessaie."); return; }
  }
  if (encore()) rate("Le jeu ne répond pas. Deux personnes regardent peut-être déjà.");
}
function rate(t) { const c = vue; if (!c) return; c.direct = false; dire(t); ID("pvEtat").textContent = ""; boite.dataset.calme = "non"; clearTimeout(calme); clearTimeout(c.perdu); c.pc.onconnectionstatechange = null; try { c.pc.close(); } catch (e) {} fini(c); }
function fini(c) { if (c.id) { sb("PATCH", "/rest/v1/partage_seances?id=eq." + c.id, { etat: "fini" }).catch(() => {}); c.id = null; } }
function fermer() { const c = vue; if (!c) return; rate(""); vue = null; const v = ID("pvVideo"); v.pause(); v.srcObject = null; boite.hidden = true; marque = ""; voir(); }

// ------------------------------------------------------------------ ma caméra, dans le jeu d'un ami (ou dans le mien)
const cam = document.createElement("div"); cam.className = "pv cm"; cam.hidden = true;
cam.setAttribute("role", "dialog"); cam.setAttribute("aria-modal", "true"); cam.setAttribute("aria-label", "Montrer ma caméra");
cam.innerHTML = '<video id="cmVideo" playsinline autoplay muted></video><div class="pv-bas"><p id="cmMsg" aria-live="polite"></p><div><button type="button" id="cmFin">Annuler</button><button type="button" id="cmTour">Changer de caméra</button><button type="button" class="oui" id="cmGo">Montrer</button></div></div>';
document.body.append(cam);
let film = null;
const cmDire = t => { ID("cmMsg").textContent = t; };
async function prendre(face) {
  const f = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: face, width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30, max: 30 } } });
  const v = ID("cmVideo"); v.classList.toggle("moi", face === "user"); v.srcObject = f; v.play().catch(() => {}); return f;
}
async function filmer(id) {
  if (film || vue) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.RTCPeerConnection) { toast("Ce navigateur ne donne pas accès à la caméra"); return; }
  const c = film = { a: id, face: "user", flux: null, pc: null, id: null, lie: false, perdu: 0 };
  cam.hidden = false; ID("cmGo").hidden = true; ID("cmTour").hidden = true; ID("cmFin").textContent = "Annuler"; ID("cmFin").classList.remove("fin"); cmDire("Autorise la caméra pour te voir.");
  try { c.flux = await prendre(c.face); } catch (e) {
    if (film !== c) return; const n = e && e.name;
    cmDire(n === "NotAllowedError" || n === "SecurityError" ? "Caméra refusée. Autorise-la pour ce site dans ton navigateur, puis réessaie." : n === "NotFoundError" ? "Aucune caméra trouvée sur cet appareil." : "La caméra est déjà utilisée par une autre appli."); return;
  }
  if (film !== c) { c.flux.getTracks().forEach(t => t.stop()); return; }
  ID("cmGo").hidden = false; ID("cmTour").hidden = false;
  cmDire(id === sess.id ? "Toi seul te vois pour l'instant. Touche « Montrer » pour t'afficher dans ton jeu." : "Toi seul te vois pour l'instant. Touche « Montrer » : " + nom(id) + " recevra la demande dans son jeu.");
}
async function montrer() {
  const c = film; if (!c || !c.flux || c.pc) return; const ici = () => film === c, qui = c.a === sess.id ? "ton jeu" : nom(c.a);
  ID("cmGo").hidden = true; cmDire("La demande part…");
  const pc = c.pc = new RTCPeerConnection({ iceServers: iceList() }), tr = pc.addTransceiver(c.flux.getVideoTracks()[0], { direction: "sendonly", streams: [c.flux] });
  pc.onconnectionstatechange = () => {
    if (!ici()) return; const s = pc.connectionState;
    if (s === "connected") { clearTimeout(c.perdu); c.lie = true; ID("cmFin").textContent = "Arrêter"; ID("cmFin").classList.add("fin"); cmDire(c.a === sess.id ? "Ta caméra s'affiche dans ton jeu." : nom(c.a) + " te voit dans son jeu."); }
    else if (s === "disconnected") c.perdu = setTimeout(() => { if (ici() && pc.connectionState !== "connected") couper("La caméra est arrêtée."); }, 12000);
    else if (s === "failed" || s === "closed") couper(c.lie ? "La caméra est arrêtée." : "L'image n'a pas pu passer par ce réseau. Essaie en Wi-Fi.");
  };
  try {
    await pc.setLocalDescription(await pc.createOffer()); await gathered(pc);
    const p = tr.sender.getParameters(); if (p.encodings && p.encodings[0]) { p.encodings[0].maxBitrate = 2500000; tr.sender.setParameters(p).catch(() => {}); }
  } catch (e) { couper("Ce navigateur ne sait pas envoyer la caméra."); return; }
  if (!ici()) return;
  const r = await sb("POST", "/rest/v1/cameras_vue", { vers: c.a, offre: JSON.stringify({ type: "offer", sdp: pc.localDescription.sdp }) }, true, "return=representation").catch(() => null);
  const l = r && r.ok ? (Array.isArray(r.data) ? r.data[0] : r.data) : null;
  if (!l || !l.id) { couper(r && r.status === 404 ? "Bientôt disponible." : "La demande n'est pas partie. Réessaie dans un instant."); return; }
  c.id = l.id; if (!ici()) { finCam(c); return; }
  cmDire("En attente de la réponse dans " + (c.a === sess.id ? "ton jeu…" : "le jeu de " + qui + "…"));
  const t0 = Date.now();
  while (ici() && Date.now() - t0 < 45000) {
    await new Promise(k => setTimeout(k, 1200)); if (!ici()) return;
    const q = await sb("GET", "/rest/v1/cameras_vue?select=etat,reponse&id=eq." + c.id).catch(() => null), x = q && q.ok && Array.isArray(q.data) && q.data[0];
    if (x && x.etat === "reponse" && x.reponse) { cmDire("Accepté. L'image arrive…"); try { await pc.setRemoteDescription(JSON.parse(x.reponse)); } catch (e) { couper("L'image n'a pas pu démarrer. Réessaie."); } return; }
    if (x && x.etat === "refus") { couper(c.a === sess.id ? "Tu as refusé dans le jeu." : nom(c.a) + " ne peut pas regarder maintenant."); return; }
    if (x && x.etat === "fini") { couper("La demande est terminée."); return; }
  }
  if (ici()) couper(c.a === sess.id ? "Ton jeu ne répond pas. Il faut être en jeu." : nom(c.a) + " n'a pas répondu.");
}
function finCam(c) { if (c.id) { sb("PATCH", "/rest/v1/cameras_vue?id=eq." + c.id, { etat: "fini" }).catch(() => {}); c.id = null; } }
// l'image s'arrête d'abord, le mot vient après : jamais une caméra allumée derrière un message
function couper(t) {
  const c = film; if (!c) return; clearTimeout(c.perdu); if (c.pc) { c.pc.onconnectionstatechange = null; try { c.pc.close(); } catch (e) {} } if (c.flux) c.flux.getTracks().forEach(x => x.stop()); finCam(c);
  ID("cmVideo").srcObject = null; ID("cmGo").hidden = true; ID("cmTour").hidden = true; ID("cmFin").textContent = "Fermer"; ID("cmFin").classList.remove("fin"); film = { fini: true }; cmDire(t);
}
function quitter() { const c = film; if (!c) return; if (!c.fini) couper(""); film = null; cam.hidden = true; }
ID("cmGo").onclick = montrer; ID("cmFin").onclick = quitter;
ID("cmTour").onclick = async () => {
  const c = film; if (!c || !c.flux) return; const face = c.face === "user" ? "environment" : "user", b = ID("cmTour"); b.disabled = true; c.flux.getTracks().forEach(t => t.stop());
  try { const f = await prendre(face); if (film !== c) { f.getTracks().forEach(t => t.stop()); return; } c.flux = f; c.face = face; const s = c.pc && c.pc.getSenders().find(x => x.track && x.track.kind === "video" || !x.track); if (s) await s.replaceTrack(f.getVideoTracks()[0]); } catch (e) { couper("Cette caméra ne répond pas."); }
  b.disabled = false;
};
// le bouton, sur la fiche d'un ami en jeu, et sur la mienne
const remplir0 = remplirFiche;
remplirFiche = function () {
  remplir0(); const id = ficheId; if (!id || ficheDon || absente || !sess) return; const d = ficheData || {}, moi = id === sess.id;
  const jeu = moi || (relation(id) === "ami" && (d.vu_le ? isOnline(d) && d.en_jeu : info(id).enJeu)); if (!jeu || d.erreur) return;
  ID("fAct").append(btn(moi ? "Ma caméra dans mon jeu" : "Montrer ma caméra", false, () => { fermerFiche(); filmer(id); }));
};
document.addEventListener("visibilitychange", () => { if (document.hidden && film && !film.fini) couper("La caméra s'est coupée : l'appli était passée derrière."); });
addEventListener("pagehide", quitter);

ID("pvFin").onclick = e => { e.stopPropagation(); fermer(); };
ID("pvSon").onclick = e => { e.stopPropagation(); const v = ID("pvVideo"); v.muted = !v.muted; v.play().catch(() => {}); son(); boutons(); };
boite.onclick = () => { if (boite.dataset.calme === "oui") boutons(); else if (vue && vue.direct) boite.dataset.calme = "oui"; };
addEventListener("keydown", e => { if (e.key !== "Escape") return; if (vue) fermer(); else if (film) quitter(); });
addEventListener("pagehide", () => { if (vue) fermer(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) voir(); });
setInterval(voir, 20000); setTimeout(voir, 3000);
})();
