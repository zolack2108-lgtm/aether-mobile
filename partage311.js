// v312 (Louis, 28/12 : « que tout se fasse durant un appel ») : la vue du jeu et la caméra vivent dans l'écran d'appel, et s'arrêtent avec lui.
//  · la vue d'un ami : une touche apparaît dans l'appel quand il la partage ; vidéo et son du jeu en réception seule, sa voix reste celle de l'appel ;
//  · ma caméra : elle ne s'allume que sur la touche, ne part qu'après « Montrer », sans micro, et se coupe dès que l'appli passe derrière ou que l'appel finit.
(() => {
"use strict";
const TENU = 60000, ID = i => document.getElementById(i);
const css = document.createElement("style");
css.textContent = `
.vue311[hidden],.pv-voir[hidden]{display:none}
.pv-voir{display:inline-flex;align-items:center;gap:10px;min-height:48px;margin-top:14px;padding:0 20px;border:0;border-radius:24px;background:#d92d3a;color:#fff;font:inherit;font-weight:700;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s}
.pv-voir:active{transform:scale(.97)}.pv-voir i{width:10px;height:10px;border-radius:50%;background:#fff;flex:none}
.call-tools .call-vol input{width:84px;min-width:0}
.vue311{position:fixed;inset:0;z-index:96;background:#000;color:#fff;display:grid;place-items:center;color-scheme:dark}
.vue311 video{width:100%;height:100%;object-fit:contain;background:#000}
.pv-haut{position:absolute;z-index:1;inset:0 0 auto;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) 28px calc(12px + env(safe-area-inset-left));background:linear-gradient(#000c,#0000);transition:opacity .25s}
.pv-haut div{flex:1;min-width:0}.pv-haut b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pv-haut span{font-size:.8125rem;opacity:.85}
.pv-haut button{min-width:44px;min-height:44px;padding:0 14px;border:0;border-radius:22px;background:#ffffff2e;color:#fff;font:inherit;font-weight:600;cursor:pointer;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
.pv-haut button[hidden]{display:none}.pv-haut button:active{transform:scale(.97)}
.vue311[data-calme=oui] .pv-haut{opacity:0;pointer-events:none}
.pv-msg{position:absolute;max-width:30ch;text-align:center;line-height:1.5;padding:0 20px}.pv-msg:empty{display:none}
.cam311 .pv-bas{position:absolute;z-index:1;inset:auto 0 0;display:grid;gap:12px;justify-items:center;padding:40px 16px calc(20px + env(safe-area-inset-bottom));background:linear-gradient(#0000,#000c);text-align:center}
.cam311 .pv-bas p{margin:0;max-width:34ch;line-height:1.5}
.cam311 .pv-bas div{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.cam311 button{min-height:48px;padding:0 20px;border:0;border-radius:24px;background:#ffffff2e;color:#fff;font:inherit;font-weight:600;cursor:pointer;-webkit-tap-highlight-color:transparent}
.cam311 button.oui{background:#fff;color:#10131a}.cam311 button.fin{background:#d92d3a}.cam311 button:active{transform:scale(.97)}.cam311 button[hidden]{display:none}
.cam311 .cm-q{gap:0;flex-wrap:nowrap;padding:3px;border-radius:25px;background:#ffffff24}.cam311 .cm-q button{min-height:44px;padding:0 16px;background:none}.cam311 .cm-q button[aria-pressed=true]{background:#fff;color:#10131a}.cam311 .cm-q[hidden],.cm-f[hidden]{display:none}
.cm-f{display:flex;align-items:center;gap:10px;min-height:44px;cursor:pointer;font-size:.9375rem}.cm-f input{width:22px;height:22px;accent-color:#7cc4ff}
.vue311.cam311{z-index:97}
.vue311.cam311[data-petit=oui]{inset:auto calc(12px + env(safe-area-inset-right)) calc(20px + env(safe-area-inset-bottom)) auto;width:104px;height:140px;border-radius:16px;overflow:hidden;cursor:pointer;box-shadow:0 6px 22px #000a}
.vue311.cam311[data-petit=oui] .pv-bas{display:none}.vue311.cam311[data-petit=oui] video{object-fit:cover}
.cam311 video.moi{transform:scaleX(-1)}
@media (prefers-reduced-motion:reduce){.pv-haut,.pv-voir{transition:none}}
@media (prefers-reduced-transparency:reduce){.pv-haut button{background:#333;-webkit-backdrop-filter:none;backdrop-filter:none}}`;
document.head.append(css);

// dans l'écran d'appel : la caméra, à côté du micro ; et la touche qui apparaît quand l'autre montre quelque chose
const touche = document.createElement("button"); touche.type = "button"; touche.className = "call-tool"; touche.id = "callCam"; touche.hidden = true;
touche.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="6.5" width="12" height="11" rx="2.5"/><path d="M15 11l6-3.5v9L15 13"/></svg><span>Caméra</span>';
ID("callHp").after(touche);
const regarde = document.createElement("button"); regarde.type = "button"; regarde.className = "pv-voir"; regarde.hidden = true; regarde.innerHTML = '<i aria-hidden="true"></i><span></span>';
ID("callTools").after(regarde);
const boite = document.createElement("div"); boite.className = "vue311"; boite.hidden = true;
boite.setAttribute("role", "dialog"); boite.setAttribute("aria-modal", "true"); boite.setAttribute("aria-labelledby", "pvTitre");
boite.innerHTML = '<div class="pv-haut"><button type="button" id="pvFin">Fermer</button><div><b id="pvTitre"></b><span id="pvEtat" aria-live="polite"></span></div><button type="button" id="pvSon">Activer le son</button></div><video id="pvVideo" playsinline autoplay muted></video><p class="pv-msg" id="pvMsg" aria-live="polite"></p>';
document.body.append(boite);

let vue = null, calme = 0, offert = null, vuesCam = new Set(), occupe = false;
const nom = id => info(id).pseudo || "Ton ami";
const avec = () => call && call.phase === "live" ? call.peer : null;   // la personne au bout du fil
const plus = () => typeof bq !== "undefined" && !!bq.plus;

// pendant l'appel seulement : partage-t-il sa vue du jeu, ou sa caméra ?
async function voir() {
  const a = avec(); touche.hidden = !a;
  if (!a) { offert = null; regarde.hidden = true; if (film) quitter(); if (vue) fermer(); vuesCam.clear(); return; }
  if (occupe || document.hidden || !sess || vue) return; occupe = true;
  try {
    const t = n => new Date(Date.now() - n).toISOString();
    const [v, c] = await Promise.all([
      sb("GET", "/rest/v1/partages_vue?select=joueur&ouvert=is.true&joueur=eq." + a + "&vu_le=gt." + t(TENU)).catch(() => null),
      sb("GET", "/rest/v1/cameras_vue?select=id,offre&vers=eq." + sess.id + "&de=eq." + a + "&etat=eq.demande&cree_le=gt." + t(45000) + "&order=id.desc&limit=1").catch(() => null)]);
    if (avec() !== a) return; const lig = r => r && r.ok && Array.isArray(r.data) ? r.data : [];
    const d = lig(c).find(x => !vuesCam.has(x.id)), jeu = lig(v).length > 0;
    offert = d ? { cam: d, a } : jeu ? { a } : null; regarde.hidden = !offert;
    if (offert) regarde.lastElementChild.textContent = d ? "Voir sa caméra" : "Regarder sa vue du jeu";
  } finally { occupe = false; }
}
regarde.onclick = () => { const o = offert; if (!o || avec() !== o.a) return; if (o.cam) recevoir(o.a, o.cam); else ouvrir(o.a); };
touche.onclick = () => { const a = avec(); if (a) filmer(a); };

function dire(t) { ID("pvMsg").textContent = t; }
function boutons() { boite.dataset.calme = "non"; clearTimeout(calme); calme = setTimeout(() => { if (vue && vue.direct) boite.dataset.calme = "oui"; }, 3500); }
function son() { ID("pvSon").textContent = ID("pvVideo").muted ? "Activer le son" : "Couper le son"; }

async function ouvrir(id) {
  if (vue) return;
  if (!window.RTCPeerConnection) { toast("Ce navigateur ne sait pas lire la vidéo en direct"); return; }
  const c = vue = { id: null, pc: null, direct: false, perdu: 0, table: "partage_seances" }, v = ID("pvVideo");
  const encore = () => vue === c;
  boite.hidden = false; ID("pvTitre").textContent = nom(id); ID("pvEtat").textContent = ""; dire("Connexion à la partie…"); ID("pvSon").hidden = false; boutons(); ID("pvFin").focus();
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
  if (!l || !l.id) { rate(nom(id) + " ne partage plus sa vue."); return; }
  c.id = l.id; if (!encore()) { fini(c); return; }
  const t0 = Date.now();
  while (encore() && Date.now() - t0 < 30000) {
    await new Promise(k => setTimeout(k, Date.now() - t0 < 9000 ? 400 : 1000)); if (!encore()) return;
    const q = await sb("GET", "/rest/v1/partage_seances?select=etat,reponse&id=eq." + c.id).catch(() => null), x = q && q.ok && Array.isArray(q.data) && q.data[0];
    if (x && x.etat === "reponse" && x.reponse) { try { await pc.setRemoteDescription(JSON.parse(x.reponse)); } catch (e) { rate("La vidéo n'a pas pu démarrer. Réessaie."); } return; }
    if (x && x.etat === "fini") { rate("Le jeu a refusé la vidéo. Réessaie."); return; }
  }
  if (encore()) rate("Le jeu ne répond pas. Réessaie dans un instant.");
}
function rate(t) { const c = vue; if (!c) return; c.direct = false; dire(t); ID("pvEtat").textContent = ""; boite.dataset.calme = "non"; clearTimeout(calme); clearTimeout(c.perdu); c.pc.onconnectionstatechange = null; try { c.pc.close(); } catch (e) {} fini(c); }
function fini(c) { if (c.id) { sb("PATCH", "/rest/v1/" + c.table + "?id=eq." + c.id, { etat: "fini" }).catch(() => {}); c.id = null; } }
function fermer() { const c = vue; if (!c) return; rate(""); vue = null; const v = ID("pvVideo"); v.pause(); v.srcObject = null; boite.hidden = true; offert = null; regarde.hidden = true; setTimeout(voir, 50); }

// la caméra de l'autre, sur mon téléphone (quand je suis dans l'appli et pas dans le jeu) : réception seule
async function recevoir(a, l) {
  if (vue) return; if (!window.RTCPeerConnection) { toast("Ce navigateur ne sait pas lire la vidéo en direct"); return; }
  vuesCam.add(l.id); const c = vue = { id: l.id, pc: null, direct: false, perdu: 0, table: "cameras_vue" }, v = ID("pvVideo"), encore = () => vue === c;
  boite.hidden = false; ID("pvTitre").textContent = nom(a); ID("pvEtat").textContent = ""; ID("pvSon").hidden = true; dire("Connexion à sa caméra…"); boutons(); ID("pvFin").focus();
  const pc = c.pc = new RTCPeerConnection({ iceServers: iceList() }), ms = new MediaStream(); v.srcObject = ms; v.muted = true;
  pc.ontrack = e => { if (e.track.kind !== "video") return; ms.addTrack(e.track); v.play().catch(() => {}); };
  pc.onconnectionstatechange = () => {
    if (!encore()) return; const s = pc.connectionState;
    if (s === "connected") { clearTimeout(c.perdu); c.direct = true; dire(""); ID("pvEtat").textContent = "Sa caméra"; boutons(); }
    else if (s === "disconnected") c.perdu = setTimeout(() => { if (encore() && pc.connectionState !== "connected") rate("La caméra est arrêtée."); }, 12000);
    else if (s === "failed" || s === "closed") rate(c.direct ? "La caméra est arrêtée." : "L'image n'a pas pu passer par ce réseau. Essaie en Wi-Fi.");
  };
  try {
    const o = JSON.parse(l.offre); await pc.setRemoteDescription({ type: "offer", sdp: o.sdp }); for (const t of pc.getTransceivers()) t.direction = "recvonly";
    await pc.setLocalDescription(await pc.createAnswer()); await gathered(pc);
  } catch (e) { if (encore()) rate("L'image n'a pas pu démarrer."); return; }
  if (!encore()) return;
  const r = await sb("PATCH", "/rest/v1/cameras_vue?id=eq." + l.id + "&etat=eq.demande", { etat: "reponse", reponse: JSON.stringify({ type: "answer", sdp: pc.localDescription.sdp }) }).catch(() => null);
  if (encore() && !(r && r.ok)) rate("La caméra est arrêtée.");
  setTimeout(() => { if (encore() && !c.direct && !c.fini) rate("La caméra n'est pas arrivée."); }, 25000);
}

// ------------------------------------------------------------------ ma caméra, dans le jeu d'un ami (ou dans le mien)
const cam = document.createElement("div"); cam.className = "vue311 cam311"; cam.hidden = true;
cam.setAttribute("role", "dialog"); cam.setAttribute("aria-modal", "true"); cam.setAttribute("aria-label", "Montrer ma caméra");
cam.innerHTML = '<video id="cmVideo" playsinline autoplay muted></video><div class="pv-bas"><p id="cmMsg" aria-live="polite"></p><div class="cm-q" id="cmQ" role="group" aria-label="Qualité" hidden><button type="button" id="cm720">720p</button><button type="button" id="cm1080">1080p · Aether+</button></div><label class="cm-f" id="cmF" hidden><input type="checkbox" id="cmFilm">Il peut me voir dans ses vidéos</label><div><button type="button" id="cmFin">Annuler</button><button type="button" id="cmTour">Changer de caméra</button><button type="button" class="oui" id="cmGo">Montrer</button></div></div>';
document.body.append(cam);
let film = null;
const cmDire = t => { ID("cmMsg").textContent = t; };
const lu = k => { try { return localStorage.getItem(k) === "1"; } catch (e) { return false; } }, mis = (k, v) => { try { localStorage.setItem(k, v ? "1" : "0"); } catch (e) {} };
const fin = () => plus() && lu("cam312_1080");
function qualite() { ID("cm720").setAttribute("aria-pressed", String(!fin())); ID("cm1080").setAttribute("aria-pressed", String(fin())); ID("cmFilm").checked = lu("cam312_film"); }
function choix(oui) { for (const k of ["cmGo", "cmTour", "cmQ", "cmF"]) ID(k).hidden = !oui; if (oui) qualite(); }
async function prendre(face) {
  const f = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: face, width: { ideal: fin() ? 1920 : 1280 }, height: { ideal: fin() ? 1080 : 720 }, frameRate: { ideal: 30, max: 30 } } });
  const v = ID("cmVideo"); v.classList.toggle("moi", face === "user"); v.srcObject = f; v.play().catch(() => {}); return f;
}
async function filmer(id) {
  if (avec() !== id) return; if (film) { if (!film.fini) petit(false); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.RTCPeerConnection) { toast("Ce navigateur ne donne pas accès à la caméra"); return; }
  const c = film = { a: id, face: "user", flux: null, pc: null, id: null, lie: false, perdu: 0 };
  cam.hidden = false; choix(false); ID("cmFin").textContent = "Annuler"; ID("cmFin").classList.remove("fin"); cmDire("Autorise la caméra pour te voir.");
  try { c.flux = await prendre(c.face); } catch (e) {
    if (film !== c) return; const n = e && e.name;
    cmDire(n === "NotAllowedError" || n === "SecurityError" ? "Caméra refusée. Autorise-la pour ce site dans ton navigateur, puis réessaie." : n === "NotFoundError" ? "Aucune caméra trouvée sur cet appareil." : "La caméra est déjà utilisée par une autre appli."); return;
  }
  if (film !== c) { c.flux.getTracks().forEach(t => t.stop()); return; }
  choix(true);
  cmDire("Toi seul te vois pour l'instant.");
}
async function montrer() {
  const c = film; if (!c || !c.flux || c.pc) return; const ici = () => film === c;
  for (const k of ["cmGo", "cmQ", "cmF"]) ID(k).hidden = true; cmDire("La demande part…"); const filmOk = ID("cmFilm").checked, haut = fin();
  const pc = c.pc = new RTCPeerConnection({ iceServers: iceList() }), tr = pc.addTransceiver(c.flux.getVideoTracks()[0], { direction: "sendonly", streams: [c.flux] });
  pc.onconnectionstatechange = () => {
    if (!ici()) return; const s = pc.connectionState;
    if (s === "connected") { clearTimeout(c.perdu); c.lie = true; ID("cmFin").textContent = "Arrêter"; ID("cmFin").classList.add("fin"); setTimeout(() => { if (ici() && c.lie) petit(true); }, 1600); cmDire(nom(c.a) + " te voit." + (filmOk ? " Tu peux apparaître dans ses vidéos." : "")); }
    else if (s === "disconnected") c.perdu = setTimeout(() => { if (ici() && pc.connectionState !== "connected") couper("La caméra est arrêtée."); }, 12000);
    else if (s === "failed" || s === "closed") couper(c.lie ? "La caméra est arrêtée." : "L'image n'a pas pu passer par ce réseau. Essaie en Wi-Fi.");
  };
  try {
    await pc.setLocalDescription(await pc.createOffer()); await gathered(pc);
    const p = tr.sender.getParameters(); if (p.encodings && p.encodings[0]) { p.encodings[0].maxBitrate = haut ? 5000000 : 2500000; tr.sender.setParameters(p).catch(() => {}); }
  } catch (e) { couper("Ce navigateur ne sait pas envoyer la caméra."); return; }
  if (!ici()) return;
  const r = await sb("POST", "/rest/v1/cameras_vue", { vers: c.a, offre: JSON.stringify({ type: "offer", sdp: pc.localDescription.sdp, film: filmOk }) }, true, "return=representation").catch(() => null);
  const l = r && r.ok ? (Array.isArray(r.data) ? r.data[0] : r.data) : null;
  if (!l || !l.id) { couper(r && r.status === 404 ? "Bientôt disponible." : "La demande n'est pas partie. Réessaie dans un instant."); return; }
  c.id = l.id; if (!ici()) { finCam(c); return; }
  cmDire("En attente de sa réponse…");
  const t0 = Date.now();
  while (ici() && Date.now() - t0 < 45000) {
    await new Promise(k => setTimeout(k, Date.now() - t0 < 12000 ? 500 : 1200)); if (!ici()) return;
    const q = await sb("GET", "/rest/v1/cameras_vue?select=etat,reponse&id=eq." + c.id).catch(() => null), x = q && q.ok && Array.isArray(q.data) && q.data[0];
    if (x && x.etat === "reponse" && x.reponse) { cmDire("Accepté. L'image arrive…"); try { await pc.setRemoteDescription(JSON.parse(x.reponse)); } catch (e) { couper("L'image n'a pas pu démarrer. Réessaie."); } return; }
    if (x && x.etat === "refus") { couper(nom(c.a) + " ne peut pas regarder maintenant."); return; }
    if (x && x.etat === "fini") { couper("La demande est terminée."); return; }
  }
  if (ici()) couper(nom(c.a) + " n'a pas répondu.");
}
// une fois l'image reçue, ma caméra se range dans un coin : l'appel et la vue de l'autre restent libres ; un toucher la rouvre
function petit(oui) { cam.dataset.petit = oui ? "oui" : "non"; cam.setAttribute("aria-modal", String(!oui)); touche.setAttribute("aria-pressed", String(!!(film && film.lie))); }
cam.addEventListener("click", e => { if (cam.dataset.petit === "oui") petit(false); else if (e.target.id === "cmVideo" && film && film.lie) petit(true); });
function finCam(c) { if (c.id) { sb("PATCH", "/rest/v1/cameras_vue?id=eq." + c.id, { etat: "fini" }).catch(() => {}); c.id = null; } }
// l'image s'arrête d'abord, le mot vient après : jamais une caméra allumée derrière un message
function couper(t) {
  const c = film; if (!c) return; clearTimeout(c.perdu); if (c.pc) { c.pc.onconnectionstatechange = null; try { c.pc.close(); } catch (e) {} } if (c.flux) c.flux.getTracks().forEach(x => x.stop()); finCam(c);
  ID("cmVideo").srcObject = null; choix(false); ID("cmFin").textContent = "Fermer"; ID("cmFin").classList.remove("fin"); film = { fini: true }; petit(false); cmDire(t);
}
function quitter() { const c = film; if (!c) return; if (!c.fini) couper(""); film = null; cam.hidden = true; petit(false); }
ID("cmGo").onclick = montrer; ID("cmFin").onclick = quitter;
ID("cmTour").onclick = async () => {
  const c = film; if (!c || !c.flux) return; const face = c.face === "user" ? "environment" : "user", b = ID("cmTour"); b.disabled = true; c.flux.getTracks().forEach(t => t.stop());
  try { const f = await prendre(face); if (film !== c) { f.getTracks().forEach(t => t.stop()); return; } c.flux = f; c.face = face; const s = c.pc && c.pc.getSenders().find(x => x.track && x.track.kind === "video" || !x.track); if (s) await s.replaceTrack(f.getVideoTracks()[0]); } catch (e) { couper("Cette caméra ne répond pas."); }
  b.disabled = false;
};
async function regler(haut) {
  if (haut && !plus()) { cmDire("Le 1080p vient avec Aether+. Le 720p est ouvert à tout le monde."); return; }
  if (haut === fin()) return; mis("cam312_1080", haut); qualite(); const c = film; if (!c || !c.flux || c.pc) return;
  const t = c.flux.getVideoTracks()[0]; try { await t.applyConstraints({ width: { ideal: haut ? 1920 : 1280 }, height: { ideal: haut ? 1080 : 720 }, frameRate: { ideal: 30, max: 30 } }); } catch (e) {}
}
ID("cm720").onclick = () => regler(false); ID("cm1080").onclick = () => regler(true); ID("cmFilm").onchange = () => mis("cam312_film", ID("cmFilm").checked);
document.addEventListener("visibilitychange", () => { if (document.hidden && film && !film.fini) couper("La caméra s'est coupée : l'appli était passée derrière."); });
addEventListener("pagehide", quitter);

ID("pvFin").onclick = e => { e.stopPropagation(); fermer(); };
ID("pvSon").onclick = e => { e.stopPropagation(); const v = ID("pvVideo"); v.muted = !v.muted; v.play().catch(() => {}); son(); boutons(); };
boite.onclick = () => { if (boite.dataset.calme === "oui") boutons(); else if (vue && vue.direct) boite.dataset.calme = "oui"; };
addEventListener("keydown", e => { if (e.key !== "Escape") return; if (vue) fermer(); else if (film) { if (film.lie) petit(true); else quitter(); } });
addEventListener("pagehide", () => { if (vue) fermer(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) voir(); });
setInterval(voir, 3000);
new MutationObserver(() => voir()).observe(ID("call"), { attributes: true, attributeFilter: ["data-ph", "hidden"] });
})();
