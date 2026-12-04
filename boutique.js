// =====================================================================================================================
// Aether Mobile — v242 : LA BOUTIQUE (Louis, 04/12 : « Aether+ … le pack bêta testeur … les apparences d'armes, seulement sur les
// armes et armures éligibles … fais aussi les autres idées … refais l'interface pour éviter de chercher partout, dans le même
// thème que Discord »).
// Un seul endroit pour tout ce qui se gagne (Lumes du jeu) et tout ce qui s'offre (euros, par Ko-fi) : Aether+ en tête, puis les
// rayons (packs, thèmes, décorations d'avatar, bulles, sonneries, photo, fonds, émojis, jeu, passe). Les achats en euros passent
// par un code collé dans le message Ko-fi : le serveur (boutique_v242.sql) le reconnaît et débloque tout seul.
// Aether+ : rien n'est « donné » — tout ce qu'il ouvre se referme à la fin du mois payé (Ko-fi ne prévient pas d'une résiliation).
// Chargé après le script principal : il en reprend les fonctions (sb, toast, btn, pic, bubble…) et en remplace quelques-unes.
// v242b (Louis : « refais bien l'interface des articles à vendre, que ça donne envie et que ce ne soit pas moche ») : chaque article
// est dans sa vitrine, éclairée de SA couleur (le lierre en vert, les flammes en orange, le givre en bleu…) et montré sur toi
// (ta photo, ton nom, ta réponse dans une conversation) ; trois affiches à la une ; les sonneries s'écoutent sans ouvrir la fiche ;
// la fiche montre l'article en grand sur une scène, son prix sur une étiquette dorée, un seul gros bouton pour acheter.
// =====================================================================================================================
(function () {
"use strict";
const NE = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const reduit = matchMedia("(prefers-reduced-motion: reduce)");
const eur = n => Number(n).toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

// ------------------------------------------------------------------------------------------------ catalogue
// eur : prix affiché (le serveur a le dernier mot : table dons_articles) ; prix : Lumes ; plus : ouvert par Aether+ ;
// pack : vient d'un pack ; soon : bientôt (pas encore en vente)
const CADRES = [
  { id: "plus", obj: "cadre_plus", nom: "Couronne d'Aether", plus: true, desc: "Un anneau de lumière prismatique qui tourne autour de ta photo. Réservé à Aether+." },
  { id: "beta", obj: "cadre_beta", nom: "Sceau des pionniers", pack: "pack_beta", desc: "L'anneau d'or et de nuit de ceux qui ont joué à la bêta. Dans le pack Bêta testeur." },
  { id: "lierre", obj: "cadre_lierre", nom: "Lierre enchanté", eur: 1.49, desc: "Une couronne de feuilles qui ondule doucement autour de ta photo." },
  { id: "flammes", obj: "cadre_flammes", nom: "Cercle de flammes", eur: 1.49, desc: "Un anneau de feu qui danse autour de ta photo." },
  { id: "givre", obj: "cadre_givre", nom: "Couronne de givre", eur: 1.49, desc: "Des éclats de glace qui tournent lentement, bleus et blancs." },
  { id: "runes", obj: "cadre_runes", nom: "Runes anciennes", prix: 1500, desc: "Un cercle de pierre gravé de runes qui s'allument tour à tour." }];
const BULLES = [
  { id: "plus", obj: "bulle_plus", nom: "Bulle d'Aether+", plus: true, desc: "Une bulle cerclée de lumière prismatique. Réservée à Aether+." },
  { id: "beta", obj: "bulle_beta", nom: "Bulle des pionniers", pack: "pack_beta", desc: "Nuit et or, la bulle de la bêta. Dans le pack Bêta testeur." },
  { id: "cristal", obj: "bulle_cristal", nom: "Cristal", eur: 0.99, desc: "Une bulle de verre bleu qui accroche la lumière." },
  { id: "braise", obj: "bulle_braise", nom: "Braise", eur: 0.99, desc: "Une bulle chaude comme le cœur de la forge." },
  { id: "aurore", obj: "bulle_aurore", nom: "Aurore", eur: 0.99, desc: "Le vert et le violet d'une nuit polaire." },
  { id: "parchemin", obj: "bulle_parchemin", nom: "Parchemin", prix: 800, desc: "Tes messages écrits sur un vieux parchemin." },
  { id: "feuille", obj: "bulle_feuille", nom: "Feuille de chêne", prix: 1200, desc: "Le vert profond de la forêt des collines." }];
const SONNERIES = [
  { id: "plus", court: "Les cuivres du palais", obj: "sonnerie_plus", nom: "Fanfare d'Aether", plus: true, desc: "Les cuivres du palais annoncent ton appel. Réservée à Aether+." },
  { id: "harpe", court: "Un arpège clair comme l'eau", obj: "sonnerie_harpe", nom: "Harpe du lac", eur: 0.99, desc: "Un arpège de harpe, clair comme l'eau du lac." },
  { id: "beffroi", court: "Les cloches de la tour", obj: "sonnerie_beffroi", nom: "Beffroi", eur: 0.99, desc: "Les cloches de la tour sonnent quand on t'appelle." },
  { id: "boite", court: "Une mélodie toute douce", obj: "sonnerie_boite", nom: "Boîte à musique", eur: 0.99, desc: "Une petite mélodie de boîte à musique, toute en douceur." },
  { id: "flute", court: "L'air des bergers des collines", obj: "sonnerie_flute", nom: "Flûte des bergers", prix: 600, desc: "L'air des bergers des collines." },
  { id: "tambour", court: "Le tambour des gardes", obj: "sonnerie_tambour", nom: "Tambour de guerre", prix: 900, desc: "Le tambour des gardes : impossible de le manquer." }];
const NOMS = [
  { id: "or", obj: "nom_or", nom: "Or royal", plus: true }, { id: "aurore", obj: "nom_aurore", nom: "Aurore", plus: true },
  { id: "cristal", obj: "nom_cristal", nom: "Cristal", plus: true }, { id: "braise", obj: "nom_braise", nom: "Braise", plus: true }];
const PHOTOS = [
  { id: "pack", obj: "pack_photo", nom: "Pack photo", eur: 1.99, plusLot: true, contenu: ["photo_cadre_or", "photo_cadre_polaroid", "photo_cadre_vitrail", "photo_filtre_crepuscule", "photo_filtre_givre", "photo_filtre_nuit"],
    desc: "Trois cadres (or, polaroïd, vitrail) et trois filtres (crépuscule, givre, nuit) pour tes photos du jeu. Inclus dans Aether+." },
  { id: "bois", obj: "photo_cadre_bois", nom: "Cadre de bois", prix: 700, desc: "Un cadre de bois sculpté pour tes photos du jeu." },
  { id: "sepia", obj: "photo_filtre_sepia", nom: "Filtre sépia", prix: 500, desc: "Les couleurs d'une vieille gravure." }];
const PH_CADRES = [["", "Aucun"], ["photo_cadre_or", "Or"], ["photo_cadre_polaroid", "Polaroïd"], ["photo_cadre_vitrail", "Vitrail"], ["photo_cadre_bois", "Bois"]];
const PH_FILTRES = [["", "Aucun"], ["photo_filtre_crepuscule", "Crépuscule"], ["photo_filtre_givre", "Givre"], ["photo_filtre_nuit", "Nuit"], ["photo_filtre_sepia", "Sépia"]];
const PACKS = [
  { id: "beta", obj: "pack_beta", nom: "Pack Bêta testeur", eur: 9.99,
    contenu: [["badge_beta", "Badge « Bêta testeur » à côté de ton nom"], ["cadre_beta", "Sceau des pionniers, autour de ta photo"], ["bulle_beta", "Bulle des pionniers"],
      ["titre:beta_testeur", "Titre « Bêta testeur » sous ton nom, dans le jeu"], ["cape:beta", "Cape des pionniers, dans le jeu (sans effet sur le combat)"]],
    desc: "Pour celles et ceux qui ont cru en Aether dès la bêta. Vendu seulement pendant la bêta : il ne reviendra jamais." }];
const JEU = [
  { id: "obsidienne", obj: "skin_arme_obsidienne", nom: "Lame d'obsidienne", eur: 2.99, soon: true, k: "arme", c: ["#1b1424", "#7d5cff", "#c9b8ff"],
    desc: "Une apparence pour les armes éligibles : lame noire veinée de violet. Mêmes dégâts, même portée : seule l'allure change." },
  { id: "celeste", obj: "skin_arme_celeste", nom: "Acier céleste", eur: 2.99, soon: true, k: "arme", c: ["#cfe8ff", "#5fb6ff", "#ffffff"],
    desc: "Une apparence pour les armes éligibles : acier bleu ciel et fil d'argent. Mêmes dégâts, même portée." },
  { id: "aube", obj: "skin_armure_aube", nom: "Armure de l'Aube", eur: 3.99, soon: true, k: "armure", c: ["#f1cf7a", "#b98a35", "#fff3c9"],
    desc: "Une apparence pour les armures éligibles : plaques dorées de l'Aube. Même protection : seule l'allure change." },
  { id: "givre", obj: "skin_armure_givre", nom: "Armure de givre", eur: 3.99, soon: true, k: "armure", c: ["#dff4ff", "#7cc4ff", "#ffffff"],
    desc: "Une apparence pour les armures éligibles : glace taillée et reflets bleus. Même protection." },
  { id: "pseudo", obj: "jeton_pseudo", nom: "Jeton de pseudo", eur: 2.99, soon: true, k: "jeton", desc: "Change ton pseudo une fois, dans le jeu et dans l'appli." }];
const PLUS = { kind: "plus", id: "plus", obj: "aether_plus", nom: "Aether+", eur: 3.99, mensuel: true,
  desc: "L'abonnement qui soutient Aether, chaque mois. Tu arrêtes quand tu veux." };
const PASSE_ART = { kind: "passe", id: "royal", obj: "passe_royal", nom: "Passe royal", eur: 9.99,
  desc: "La piste dorée du passe de combat : 3 fonds, un thème, 2 packs d'émojis, 4 parures rares, 7 500 Lumes et 3 quêtes à vivre en jeu." };
const PLUS_INCLUS = new Set(["theme_orage", "theme_brasier", "theme_boreale", "theme_astral", "bulle_plus", "sonnerie_plus", "cadre_plus", "nom_or", "nom_aurore", "nom_cristal", "nom_braise",
  "photo_cadre_or", "photo_cadre_polaroid", "photo_cadre_vitrail", "photo_filtre_crepuscule", "photo_filtre_givre", "photo_filtre_nuit"]);
const LISTES = { cadre: CADRES, bulle: BULLES, sonnerie: SONNERIES, nom: NOMS, photo: PHOTOS, pack: PACKS, jeu: JEU };
const NOUVEAUX = new Set(Object.keys(LISTES).concat(["plus", "passe"]));

// ------------------------------------------------------------------------------------------------ état
let bq = { plus: false, plus_jusqua: null, plus_mois: 0, badges: [], styles: {}, attente: [], admin: false }, bqOk = false;
let prixSrv = {};   // objet → { prix, actif, fin_vente }
let serveurPret = false;   // la boutique du serveur (boutique_v242.sql) est-elle en place ? sinon : rien ne se paie encore
let vit = {};       // joueur → { plus, badges, bulle, cadre, nom }
let flux = null;    // achat en euros en cours : { obj, code, joli, lien, t0, fini }
let rayon = (function () { const v = load("am_bq"); return v || "tout"; })();
window.bqInclus = o => !!(o && bq.plus && PLUS_INCLUS.has(o));
window.bqPret = () => bqOk || !sess;
const achete = o => achats.some(a => a.objet === o) || recomp.some(x => x.objet === o);
const admin = () => !!((passe && passe.admin) || bq.admin);
const aMoi = o => !o || admin() || achete(o) || bqInclus(o);
function monStyle(t) {
  const o = bq.styles && bq.styles[t];
  if (!o) return null;
  if (PLUS_INCLUS.has(o) && !bq.plus && !admin()) return null;
  return o;
}
function prixDe(a) {   // prix en euros (le serveur d'abord ; les anciens thèmes animés notaient « 1,99 € » en texte)
  const s = prixSrv[a.obj];
  if (s && s.prix != null) return Number(s.prix);
  return typeof a.eur === "number" ? a.eur : (a.eur || a.don ? 1.99 : null);
}
function enVente(a) {
  const s = prixSrv[a.obj];
  if (a.soon && !(s && s.actif)) return false;
  if (s && !s.actif) return false;
  if (s && s.fin_vente && new Date(s.fin_vente) < new Date()) return false;
  return true;
}
const finVente = a => { const s = prixSrv[a.obj]; return !!(s && s.fin_vente && new Date(s.fin_vente) < new Date()); };
const lienKofi = mensuel => (mensuel ? reglages.kofi_abonnement : null) || reglages.kofi_lien || reglages.cagnotte_lien || "";

let bqT = 0;
async function chargerBoutique(force) {
  if (!sess) { bqOk = false; return; }
  if (!force && bqOk && Date.now() - bqT < 20000) return;   // au plus toutes les 20 s (chargerAchats est appelé souvent)
  bqT = Date.now();
  const [e, p] = await Promise.all([sb("POST", "/rest/v1/rpc/boutique_etat", {}), sb("GET", "/rest/v1/dons_articles?select=objet,prix,actif,fin_vente")]);
  const avant = JSON.stringify([bq.plus, bq.badges, bq.styles]);
  if (e.ok && e.data && typeof e.data === "object") bq = Object.assign({ styles: {}, badges: [], attente: [] }, e.data);
  if (JSON.stringify([bq.plus, bq.badges, bq.styles]) !== avant) { try { renderFriends(); renderChat(); if (dmWith) renderDM(); } catch (x) {} }
  if (p.ok && Array.isArray(p.data)) { prixSrv = {}; for (const x of p.data) prixSrv[x.objet] = x; serveurPret = p.data.length > 0 && e.ok; }
  bqOk = true;
  try { verifierTheme(); } catch (x) {}
  renderMarche(); decorerMoi();
  if (sheetArt) remplirSheet();
  if (admin()) chargerAdmin();
}

// vitrines des autres (badges, cadres, bulles, couleur du nom) : une fois par minute au plus, ou quand de nouveaux joueurs arrivent
let vitT = 0, vitCle = "", vitEnCours = false;
async function chargerVitrines(force) {
  if (!sess || vitEnCours) return;
  const ids = Object.keys(profils).slice(0, 300), cle = ids.join(",");
  if (!ids.length || (!force && cle === vitCle && Date.now() - vitT < 60000)) return;
  vitEnCours = true; vitCle = cle; vitT = Date.now();
  try {
    const r = await sb("POST", "/rest/v1/rpc/vitrines", { p_ids: ids });
    if (!r.ok || !Array.isArray(r.data)) return;
    const n = {}; for (const v of r.data) n[v.joueur] = v;
    const change = JSON.stringify(n) !== JSON.stringify(vit); vit = n;
    if (change) { renderFriends(); renderChat(); if (dmWith) renderDM(); if (ficheId && ficheData) remplirFiche(); }
  } finally { vitEnCours = false; }
}

// ------------------------------------------------------------------------------------------------ styles
const CSS = `
/* ===== v242b : Boutique — chaque article dans sa vitrine, éclairée de sa propre couleur ===== */
:root{--prisme:linear-gradient(120deg,#8f7dff 0%,#3cc8ff 40%,#7dffb0 62%,#ffd27a 100%)}
section[data-tab="marche"] .seg.seg4,#mThemes,section[data-tab="marche"] .card.bourse{display:none!important}
section[data-tab="marche"]{gap:18px}
section[data-tab="marche"] .page-h .sub{max-width:none;font-variant-numeric:tabular-nums}
section[data-tab="marche"] .page-h .sub b{color:var(--text);font-weight:650;white-space:nowrap}
section[data-tab="marche"] .page-h .sub svg{color:var(--accent);vertical-align:-2px;margin-right:3px}
/* --- à la une : trois affiches que l'on fait glisser --- */
.bq-une{display:grid;grid-auto-flow:column;grid-auto-columns:calc(100% - 26px);gap:10px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -16px;padding:0 16px;scroll-padding:0 16px}
.bq-une::-webkit-scrollbar{display:none}
.bq-une.seule{grid-auto-columns:100%}
.bq-af{position:relative;scroll-snap-align:start;overflow:hidden;box-sizing:border-box;min-height:214px;border:0;border-radius:var(--r-l);padding:18px 14px 16px 18px;margin:0;text-align:left;font:inherit;color:#f6f3ff;cursor:pointer;
  display:grid;grid-template-columns:minmax(0,1fr) 126px;gap:6px;align-items:stretch;background:#0c1230;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),var(--shadow);transition:transform .12s ease;-webkit-tap-highlight-color:transparent}
.bq-af:active{transform:scale(.985)}
.bq-af:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.bq-af-t{display:flex;flex-direction:column;gap:7px;min-width:0;position:relative;z-index:1}
.bq-af-n{font-weight:750;font-size:23px;line-height:1.12;letter-spacing:-.02em;text-wrap:balance}
.bq-af-d{font-size:14px;line-height:1.42;color:rgba(246,243,255,.84)}
.bq-af-c{margin-top:auto;align-self:flex-start;display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:0 15px;border-radius:var(--r-pill);font-weight:700;font-size:14.5px;background:#fff;color:#15112a;white-space:nowrap;font-variant-numeric:tabular-nums}
.bq-af-c.fait{background:rgba(255,255,255,.15);color:#fff;font-weight:600}
.bq-af-v{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;min-width:0}
.bq-af-v .av{width:92px;height:92px}
.bq-af-q{display:flex;align-items:center;justify-content:center;max-width:100%;font-weight:750;font-size:14.5px;line-height:1.2;color:#fff}
.bq-af-q>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
.bq-af-b.msg{align-self:center;max-width:100%;font-size:11.5px;line-height:1.3;padding:6px 10px;border-radius:13px;white-space:nowrap}
.bq-af.af-plus{background:radial-gradient(58% 70% at 82% 36%,rgba(120,150,255,.30),transparent 68%),radial-gradient(1px 1px at 14% 20%,#fff 50%,transparent 52%),radial-gradient(1.3px 1.3px at 46% 11%,rgba(255,255,255,.8) 50%,transparent 52%),
  radial-gradient(1px 1px at 33% 64%,rgba(255,255,255,.6) 50%,transparent 52%),radial-gradient(1.2px 1.2px at 7% 84%,rgba(255,255,255,.65) 50%,transparent 52%),radial-gradient(1px 1px at 58% 88%,rgba(255,255,255,.5) 50%,transparent 52%),linear-gradient(165deg,#131b47,#070a1d)}
.bq-af.af-plus::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:var(--prisme);pointer-events:none;opacity:.9;
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.bq-af.af-plus .bq-af-n{font-family:var(--display);font-size:27px;letter-spacing:.03em;background:linear-gradient(180deg,#fff0c2 0%,#f1cf7a 55%,#c99a3f 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.bq-af.af-pack{background:radial-gradient(58% 70% at 82% 36%,rgba(232,196,106,.30),transparent 68%),linear-gradient(165deg,#1d2f72,#0b1335);box-shadow:inset 0 0 0 1.5px rgba(232,196,106,.5),var(--shadow)}
.bq-af.af-pack .bq-af-c{background:linear-gradient(180deg,#f8e2a0,#d9ae4f);color:#1b1406}
.bq-af.af-pack .bq-af-c.fait,.bq-af.af-passe .bq-af-c.fait{background:rgba(255,255,255,.15);color:#fff}
.bq-af.af-passe{background:radial-gradient(58% 70% at 82% 36%,rgba(241,207,122,.26),transparent 68%),linear-gradient(165deg,#3d1433,#170715);box-shadow:inset 0 0 0 1.5px rgba(241,207,122,.38),var(--shadow)}
.bq-af.af-passe .bq-af-c{background:linear-gradient(180deg,#f8e2a0,#d9ae4f);color:#1b1406}
.bq-lot{position:relative;display:grid;place-items:center}
.bq-lot .bq-sceau{position:absolute;right:-12px;bottom:-8px;width:44px;height:44px;font-size:21px}
.bq-sceau{display:grid;place-items:center;border-radius:50%;font:800 26px/1 Cinzel,Georgia,serif;color:#1b1406;background:radial-gradient(circle at 35% 30%,#fff3c9,#e8c46a 45%,#b98a35);box-shadow:0 0 0 3px #0c1436,0 0 0 4.5px #e8c46a,0 8px 20px rgba(232,196,106,.35)}
.bq-couronne{width:96px;height:96px;display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fff3c9,#e8c46a 46%,#a8782a);box-shadow:0 0 0 4px rgba(23,7,21,.9),0 0 0 5.5px #e8c46a,0 12px 28px rgba(232,196,106,.3)}
.bq-couronne svg{width:54px;height:54px}
.bq-pts{display:flex;justify-content:center;gap:6px;margin-top:-8px;min-height:6px}
.bq-pts i{display:block;width:6px;height:6px;border-radius:3px;background:var(--line-2);transition:background-color .2s ease,width .2s ease}
.bq-pts i.on{background:var(--accent);width:18px}
/* --- rayons --- */
.bq-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:2px 16px 4px;scroll-snap-type:x proximity}
.bq-chips::-webkit-scrollbar{display:none}
.bq-chips .pill{flex:none;scroll-snap-align:start;white-space:nowrap;min-height:40px;padding:0 15px}
#bqCorps{display:flex;flex-direction:column;gap:30px}
.bq-sec{display:flex;flex-direction:column;gap:12px}
.bq-sec-h{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.bq-sec-h h2{font-size:19px;font-weight:700;margin:0;letter-spacing:-.015em}
.bq-sec-h .lien{min-height:40px;padding:8px 2px;margin:-8px 0;white-space:nowrap}
.bq-aide{margin:-6px 0 0;font-size:13.5px;line-height:1.45;color:var(--muted)}
.bq-sec-h .lien,.bq-riche .lien,.bq-admin .lien{color:var(--accent)}
.bq-grille{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px}
.bq-rang{display:grid;grid-auto-flow:column;grid-auto-columns:132px;gap:12px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px 2px;scroll-snap-type:x proximity;scroll-padding:0 16px}
.bq-rang::-webkit-scrollbar{display:none}
.bq-rang>*{scroll-snap-align:start}
/* --- un article : sa vitrine (la lumière vient de l'article), son nom, son prix --- */
.bq-t{position:relative;display:flex;flex-direction:column;gap:8px;border:0;background:none;padding:0;margin:0;color:var(--text);text-align:left;font:inherit;cursor:pointer;min-width:0;transition:transform .12s ease;-webkit-tap-highlight-color:transparent}
.bq-t:active{transform:scale(.97)}
.bq-t:focus-visible{outline:none}
.bq-t:focus-visible .bq-niche{box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--accent)}
.bq-t.large{grid-column:1/-1}
.bq-niche{--c1:var(--accent);--c2:var(--surface-3);position:relative;aspect-ratio:1;border-radius:var(--r-l);overflow:hidden;display:grid;place-items:center;isolation:isolate;
  background:radial-gradient(115% 80% at 50% -8%,color-mix(in srgb,var(--c1) 44%,transparent),transparent 64%),radial-gradient(58% 17% at 50% 87%,color-mix(in srgb,var(--c1) 36%,transparent),transparent 74%),color-mix(in srgb,var(--c2) 28%,var(--surface-2));
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c1) 20%,var(--edge))}
.bq-t.large .bq-niche{aspect-ratio:16/9}
.bq-t.tel .bq-niche{aspect-ratio:3/4;background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--edge)}
.bq-t.on .bq-niche{box-shadow:inset 0 0 0 2px var(--accent)}
.bq-tn{font-weight:650;font-size:15px;line-height:1.25;padding:0 3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.bq-tp{font-size:13.5px;line-height:1.3;padding:0 3px;margin-top:-4px;display:flex;align-items:center;gap:5px;font-variant-numeric:tabular-nums;color:var(--muted);min-height:20px}
.bq-tp b{color:var(--text);font-weight:650}
.bq-tp svg{flex:none;color:var(--accent)}
.bq-tp.a{color:var(--ok)}.bq-tp.a svg{color:var(--ok)}
.bq-tp.u{color:var(--accent);font-weight:650}
.bq-tag{position:absolute;top:10px;left:10px;z-index:3;display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:700;line-height:1;padding:5px 9px;border-radius:var(--r-pill);color:#fff;background:rgba(9,11,26,.62);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
[data-theme="ciel"] .bq-tag{background:rgba(255,255,255,.82);color:#13203a}
.bq-plusmini{display:inline-grid;place-items:center;width:15px;height:15px;border-radius:5px;background:var(--prisme);color:#120a2e;font-weight:800;font-size:11.5px;line-height:1;flex:none}
/* ce qu'il y a dans la vitrine */
.bq-niche .av{width:58%;height:auto;aspect-ratio:1}
.bq-niche .av:not([data-cad]){box-shadow:0 10px 22px rgba(0,0,0,.32)}
.bq-conv{display:flex;flex-direction:column;gap:9px;width:100%;box-sizing:border-box;padding:0 11px}
.bq-conv .msg{max-width:92%;font-size:13.5px;line-height:1.35;padding:9px 12px;border-radius:16px}
.bq-conv .msg.me{align-self:flex-end;filter:drop-shadow(0 8px 12px rgba(0,0,0,.28))}
.bq-conv .bq-m0{font-size:11.5px;padding:6px 10px;border-radius:13px;background:color-mix(in srgb,var(--surface-3) 86%,transparent);color:var(--muted)}
.bq-ph{position:relative;display:block;width:76%;aspect-ratio:16/10;background-size:cover;background-position:center;box-sizing:border-box;box-shadow:0 10px 22px rgba(0,0,0,.34)}
.bq-ph[data-c="photo_cadre_or"]{border:5px solid #d9ae4f;box-shadow:inset 0 0 0 1px #5a4210,0 0 0 1px #fff1b8,0 10px 22px rgba(0,0,0,.34)}
.bq-ph[data-c="photo_cadre_polaroid"]{border:5px solid #f7f5ef;border-bottom-width:16px}
.bq-ph[data-c="photo_cadre_vitrail"]{border:6px solid transparent;border-image:repeating-linear-gradient(45deg,#2c63c9 0 6px,#c93a3a 6px 12px,#e8b54a 12px 18px,#2f9a5a 18px 24px,#1a1a22 24px 26px) 6}
.bq-ph[data-c="photo_cadre_bois"]{border:6px solid #7a4a22;box-shadow:inset 0 0 0 1px #3a220e,0 0 0 1px #a8703a,0 10px 22px rgba(0,0,0,.34)}
.bq-ph[data-f="photo_filtre_crepuscule"]{filter:sepia(.25) saturate(1.3) hue-rotate(-12deg) brightness(1.04)}
.bq-ph[data-f="photo_filtre_givre"]{filter:saturate(.7) hue-rotate(12deg) brightness(1.12)}
.bq-ph[data-f="photo_filtre_nuit"]{filter:brightness(.62) saturate(.8) hue-rotate(20deg)}
.bq-ph[data-f="photo_filtre_sepia"]{filter:sepia(.85) contrast(1.05)}
.bq-pile{position:relative;width:78%;aspect-ratio:16/11}
.bq-pile .bq-ph{position:absolute;width:74%}
.bq-pile .bq-ph:nth-child(1){left:0;top:0;transform:rotate(-7deg)}
.bq-pile .bq-ph:nth-child(2){right:0;bottom:0;transform:rotate(5deg)}
.bq-t.large .bq-pile{width:56%}
.bq-emos{display:grid;grid-template-columns:1fr 1fr;gap:4px 16px;font-size:34px;line-height:1.2;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",var(--body)}
.bq-ij{width:56%;height:56%;filter:drop-shadow(0 10px 14px rgba(0,0,0,.4))}
.bq-nomdemo{font-weight:800;font-size:22px;letter-spacing:-.01em;max-width:86%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* thèmes : un petit téléphone dans le thème */
.mock.bq-tel{position:absolute;inset:0;aspect-ratio:auto;border-radius:0;padding:11px 9px 8px;gap:7px;box-shadow:none}
.bq-tel .t-h{display:flex;align-items:center;justify-content:space-between}
.bq-tel .t-w{width:38%;height:7px;border-radius:4px;background:var(--accent)}
.bq-tel .t-l{width:22%;height:13px;border-radius:7px;background:var(--surface);box-shadow:inset 0 0 0 1px var(--edge)}
.bq-tel .t-c{border-radius:10px;background:var(--surface);box-shadow:inset 0 0 0 1px var(--edge);padding:9px 8px;display:flex;flex-direction:column;gap:6px}
.bq-tel .t-t{height:6px;border-radius:3px;background:var(--text);opacity:.85;width:62%}
.bq-tel .t-t.s{opacity:.4;width:86%;height:5px}.bq-tel .t-t.s2{opacity:.4;width:54%;height:5px}
.bq-tel .t-b{margin-top:3px;align-self:flex-start;width:54%;height:15px;border-radius:8px;background:var(--accent-grad)}
.bq-tel .t-m{display:flex}.bq-tel .t-m.me{justify-content:flex-end}
.bq-tel .t-m1{width:58%;height:16px;border-radius:9px;background:var(--surface-3)}
.bq-tel .t-m2{width:46%;height:16px;border-radius:9px;background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent-line)}
.bq-tel .t-f{display:flex;align-items:center;gap:6px}
.bq-tel .t-f i{width:15px;height:15px;border-radius:50%;background:var(--surface-3);box-shadow:inset 0 0 0 1px var(--edge);flex:none}
.bq-tel .t-f span{height:6px;border-radius:3px;background:var(--text);opacity:.34;width:54%}.bq-tel .t-f span.c{width:38%}
.bq-rang .bq-tel .t-f{display:none}
.bq-tel .t-n{margin-top:auto;display:flex;justify-content:space-around;align-items:center;height:19px;border-radius:10px;background:var(--surface);box-shadow:inset 0 0 0 1px var(--edge)}
.bq-tel .t-n i{width:8px;height:8px;border-radius:50%;background:var(--muted);opacity:.55}.bq-tel .t-n i.on{background:var(--accent);opacity:1}
/* sonneries : une liste que l'on écoute sans ouvrir la fiche */
.bq-sons{display:flex;flex-direction:column;border-radius:var(--r-l);background:var(--surface);box-shadow:inset 0 0 0 1px var(--edge),var(--shadow);overflow:hidden}
.bq-son{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center}
.bq-son+.bq-son::before{content:"";position:absolute;left:68px;right:0;top:0;height:1px;background:var(--line);opacity:.7}
.bq-sp{--c1:var(--accent);width:44px;height:44px;margin:10px 0 10px 12px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;cursor:pointer;color:var(--text);
  background:radial-gradient(circle at 50% 26%,color-mix(in srgb,var(--c1) 58%,var(--surface-3)),color-mix(in srgb,var(--c1) 20%,var(--surface-2)));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c1) 42%,transparent);transition:transform .1s ease}
.bq-sp:active{transform:scale(.92)}
.bq-sp svg{width:18px;height:18px}
.bq-so{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 10px;align-items:center;min-height:64px;padding:8px 14px 8px 12px;border:0;background:none;color:var(--text);text-align:left;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.bq-so:active{background:color-mix(in srgb,var(--text) 5%,transparent)}
.bq-so b{font-weight:650;font-size:15px;line-height:1.25;display:flex;align-items:center;gap:6px;min-width:0}
.bq-so small{grid-column:1;color:var(--muted);font-size:13px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bq-so .bq-tp{grid-column:2;grid-row:1/3;margin:0;padding:0;justify-content:flex-end;white-space:nowrap}
/* --- la fiche d'un article : la scène, puis le nom et son étiquette --- */
#mSheet{max-height:min(92vh,880px);max-height:min(92dvh,880px)}
#mSheet .s-h{align-items:center}
#mSheet .s-h h2{font-size:22px;font-weight:750;letter-spacing:-.02em;line-height:1.15}
#mSheet .s-p{color:inherit}
.bq-etq{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0 13px;border-radius:var(--r-pill);font-weight:700;font-size:15px;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--on-accent);background:var(--accent-grad)}
.bq-etq svg{--accent:var(--on-accent)}
.bq-etq.calme{color:var(--muted);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line);font-weight:600;font-size:14px}
.bq-etq.ok{color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--surface-2));box-shadow:none;font-weight:650;font-size:14px}
#mSBtns .btn{min-height:50px;font-size:16px}
#mSBtns .btn:not(.primary){flex:0 0 auto;padding:0 20px;font-size:15px}
#mSBtns .btn:only-child{flex:1}
.bq-scene{--c1:var(--accent);--c2:var(--surface-3);position:relative;min-height:212px;border-radius:var(--r-l);overflow:hidden;display:grid;place-items:center;padding:18px 16px;box-sizing:border-box;isolation:isolate;
  background:radial-gradient(110% 78% at 50% -6%,color-mix(in srgb,var(--c1) 50%,transparent),transparent 66%),radial-gradient(46% 12% at 50% 88%,color-mix(in srgb,var(--c1) 40%,transparent),transparent 76%),color-mix(in srgb,var(--c2) 32%,var(--surface-2));
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c1) 22%,var(--edge))}
#mSheet.bq-ouvre .bq-scene{animation:bq-allume .55s ease-out both}
@keyframes bq-allume{from{filter:brightness(.5) saturate(.6)}to{filter:none}}
.bq-scene .av{width:124px;height:124px}
.bq-scene .av:not([data-cad]){box-shadow:0 14px 30px rgba(0,0,0,.36)}
.bq-profil{display:flex;flex-direction:column;align-items:center;gap:12px;max-width:100%}
.bq-qui{display:flex;align-items:center;justify-content:center;max-width:100%;font-weight:750;font-size:19px;letter-spacing:-.01em;line-height:1.2}
.bq-qui>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
.bq-scene .bq-conv{max-width:330px;padding:0;gap:9px}
.bq-scene .bq-conv .msg{font-size:15px;padding:10px 13px;border-radius:var(--r-m)}
.bq-scene .bq-conv .bq-m0{font-size:13.5px;padding:8px 12px}
.bq-scene .bq-conv .msg .a{font-size:12px}
.bq-scene .bq-ph{width:80%}
.bq-scene .bq-pile{width:84%}
.bq-scene .bq-emos{font-size:46px;grid-template-columns:repeat(4,auto);gap:14px}
.bq-scene .bq-ij{width:132px;height:132px}
.bq-scene .bq-nomdemo{font-size:30px}
.bq-scene .bq-lot .av{width:116px;height:116px}
.bq-scene .bq-lot .bq-sceau{width:56px;height:56px;font-size:27px;right:-16px;bottom:-10px}
.bq-appel{display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center}
.bq-appel small{color:var(--text);opacity:.82;font-size:13.5px}
.bq-play{width:76px;height:76px;border-radius:50%;border:0;display:grid;place-items:center;background:var(--accent-grad);color:var(--on-accent);cursor:pointer;box-shadow:0 8px 22px color-mix(in srgb,var(--accent) 32%,transparent);transition:transform .1s ease}
.bq-play:active{transform:scale(.94)}
.bq-play svg{width:30px;height:30px}
.bq-riche{display:flex;flex-direction:column;gap:12px;flex:1 1 auto;min-height:0;overflow-y:auto;touch-action:pan-y;overscroll-behavior:contain;margin:0 -20px;padding:0 20px}
.bq-riche:empty{display:none}
.bq-code{display:grid;grid-template-columns:1fr auto;gap:4px 12px;align-items:center;padding:12px 14px;border-radius:var(--r-m);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--accent-line)}
.bq-code small{grid-column:1/-1;color:var(--muted);font-size:12.5px}
.bq-code b{font:600 24px/1.1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.06em;color:var(--accent)}
.bq-code .btn{min-height:38px;padding:0 14px;font-size:14px}
.bq-etapes{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:5px;font-size:14px;line-height:1.4;color:var(--text)}
.bq-attente{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--muted)}
.bq-spin{width:16px;height:16px;border-radius:50%;border:2px solid var(--line-2);border-top-color:var(--accent);animation:bq-tour .9s linear infinite;flex:none}
.bq-ok{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:var(--r-m);background:color-mix(in srgb,var(--ok) 14%,var(--surface-2));color:var(--text);font-weight:600}
.bq-ok svg{color:var(--ok);flex:none}
.bq-rec{display:flex;flex-direction:column;gap:8px}
.bq-rec .btn{align-self:flex-start}
.bq-liste{display:flex;flex-direction:column;gap:10px;margin:0;padding:0;list-style:none}
.bq-liste li{display:grid;grid-template-columns:44px 1fr;gap:12px;align-items:center;font-size:14.5px;line-height:1.35}
.bq-liste .ic{position:relative;width:44px;height:44px;border-radius:13px;overflow:hidden;display:grid;place-items:center;background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--edge);color:var(--accent)}
.bq-liste .ic>svg{width:22px;height:22px}
.bq-liste .ic .av{width:32px;height:32px}
.bq-liste .ic .bq-ph{width:32px;box-shadow:none;border-width:2.5px}
.bq-liste .ic .mock{position:absolute;inset:0;aspect-ratio:auto;border-radius:0;padding:0;box-shadow:none}
.bq-liste .ic .msg{width:28px;height:19px;padding:0;border-radius:8px;max-width:none}
.bq-liste small{display:block;color:var(--muted);font-size:13px}
.bq-choix{display:flex;gap:8px;flex-wrap:wrap}
.bq-choix .pill{display:inline-flex;align-items:center;gap:6px}
.bq-plus-h{position:relative;flex:none;min-height:0;cursor:default;grid-template-columns:minmax(0,1fr) 112px}
.bq-plus-h .av{width:80px;height:80px}
.bq-admin h3{margin:0;font-size:16px}
.bq-pay{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:10px 12px;border-radius:var(--r-m);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--edge);font-size:13.5px}
.bq-pay b{font-weight:650}.bq-pay small{color:var(--muted)}
.bq-pay .e-credite{color:var(--ok)}.bq-pay .e-non_relie,.bq-pay .e-insuffisant,.bq-pay .e-devise,.bq-pay .e-refuse{color:var(--warn)}
.bq-pay .btn{grid-column:1/-1;justify-self:start;min-height:34px;font-size:13px;padding:0 12px}
.bq-form{display:flex;flex-direction:column;gap:8px}
.bq-form input,.bq-form select{min-height:44px;border-radius:var(--r-m);border:0;background:var(--surface-2);color:var(--text);box-shadow:inset 0 0 0 1px var(--line);padding:0 12px;font:inherit;font-size:15px}
@keyframes bq-tour{to{transform:rotate(1turn)}}
/* décorations d'avatar : un anneau dessiné DANS le cercle (les cadres des listes coupent ce qui dépasse) */
.av[data-cad]::after,.av[data-cad]::before{content:"";position:absolute;inset:0;border-radius:50%;pointer-events:none;
  -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - var(--ep,13%)),#000 calc(100% - var(--ep,13%) + .6px));
          mask:radial-gradient(farthest-side,transparent calc(100% - var(--ep,13%)),#000 calc(100% - var(--ep,13%) + .6px))}
.av[data-cad]::before{display:none}
.av[data-cad="plus"]::after{background:conic-gradient(from 0deg,#6f5cff,#3cc8ff,#7dffb0,#ffd27a,#ff7ac8,#6f5cff);animation:bq-tour 5s linear infinite}
.av[data-cad="plus"]{box-shadow:0 0 0 1px rgba(124,92,255,.55),0 0 12px rgba(60,200,255,.3)}
.av[data-cad="beta"]::after{background:repeating-conic-gradient(#e8c46a 0 14deg,#fff3c9 14deg 16deg,#1b2a5c 16deg 22deg);animation:bq-tour 26s linear infinite}
.av[data-cad="lierre"]::after{--ep:15%;background:repeating-conic-gradient(#2f7a3a 0 9deg,#6fcf5f 9deg 15deg,#b8f0a0 15deg 17deg,#245c2d 17deg 22deg);animation:bq-balance 4.5s ease-in-out infinite alternate}
.av[data-cad="flammes"]::after{--ep:15%;background:repeating-conic-gradient(#ff4d1a 0 10deg,#ffb347 10deg 16deg,#ffe08a 16deg 18deg,#c2410c 18deg 24deg);animation:bq-tour 7s linear infinite}
.av[data-cad="flammes"]::before{display:block;--ep:15%;background:repeating-conic-gradient(from 12deg,#ffe08a 0 4deg,transparent 4deg 24deg);animation:bq-flamme 1.3s ease-in-out infinite alternate}
.av[data-cad="givre"]::after{background:repeating-conic-gradient(#dff4ff 0 6deg,#7cc4ff 6deg 12deg,#ffffff 12deg 14deg,#3d7fc4 14deg 20deg);animation:bq-tour 22s linear infinite reverse}
.av[data-cad="runes"]::after{--ep:14%;background:repeating-conic-gradient(#2a2f3a 0 18deg,#8fe8ff 18deg 21deg,#2a2f3a 21deg 30deg)}
.av[data-cad="runes"]::before{display:block;--ep:14%;background:conic-gradient(from 0deg,transparent 0 70%,rgba(143,232,255,.85) 85%,transparent 100%);animation:bq-tour 3.2s linear infinite}
@keyframes bq-balance{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
@keyframes bq-flamme{from{opacity:.25}to{opacity:.95}}
/* noms (Aether+) et badges */
.nm{background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:bq-nom 5s linear infinite}
.nm-or{background-image:linear-gradient(90deg,#d9ae4f,#fff1b8,#e9bd5a,#fff6d6,#d9ae4f)}
.nm-aurore{background-image:linear-gradient(90deg,#ff7ac8,#b06cff,#7dd8ff,#b06cff,#ff7ac8)}
.nm-cristal{background-image:linear-gradient(90deg,#7cc4ff,#ffffff,#9fe8ff,#ffffff,#7cc4ff)}
.nm-braise{background-image:linear-gradient(90deg,#ff6a3d,#ffc46a,#ff8a3d,#ffe08a,#ff6a3d)}
[data-theme="ciel"] .nm-or{background-image:linear-gradient(90deg,#8a6312,#c9962e,#7a560c,#c9962e,#8a6312)}
[data-theme="ciel"] .nm-cristal{background-image:linear-gradient(90deg,#1d5fa8,#3d8fe0,#0f4a8a,#3d8fe0,#1d5fa8)}
.bq-af .nm-or{background-image:linear-gradient(90deg,#d9ae4f,#fff1b8,#e9bd5a,#fff6d6,#d9ae4f)}
@keyframes bq-nom{to{background-position:-200% 0}}
.bdg{display:inline-grid;place-items:center;vertical-align:middle;min-width:17px;height:17px;padding:0 4px;margin-left:5px;border-radius:6px;font:800 11px/1 system-ui,sans-serif;box-sizing:border-box;flex:none}
.bdg-plus{background:var(--prisme);color:#120a2e}
.bdg-beta{background:#1b2a5c;color:#f1cf7a;box-shadow:inset 0 0 0 1px #b98a35;font-family:Cinzel,serif}
/* bulles */
.msg:is(.me,*).bul-plus{background:linear-gradient(var(--surface-3),var(--surface-3)) padding-box,var(--prisme) border-box;border:1.5px solid transparent}
.bq-af .msg:is(.me,*).bul-plus{background:linear-gradient(#1a2248,#1a2248) padding-box,var(--prisme) border-box;color:#eef2fb}
.msg:is(.me,*).bul-beta{background:linear-gradient(160deg,#1b2a5c,#111a3a);color:#f5e6b8;box-shadow:inset 0 0 0 1px #b98a35}
.msg:is(.me,*).bul-beta .a{color:#f1cf7a}
.msg:is(.me,*).bul-cristal{background:linear-gradient(135deg,rgba(124,196,255,.24),rgba(255,255,255,.05)),var(--surface-3);box-shadow:inset 0 0 0 1px rgba(160,220,255,.55),0 0 14px rgba(124,196,255,.16)}
.msg:is(.me,*).bul-braise{background:linear-gradient(160deg,#4a1708,#2a0d06);color:#ffe8d6;box-shadow:inset 0 0 0 1px rgba(255,138,61,.45),0 0 12px rgba(255,106,61,.14)}
.msg:is(.me,*).bul-braise .a{color:#ffb37a}
.msg:is(.me,*).bul-aurore{background:linear-gradient(120deg,#123a33,#2a1d4a);color:#eafff6;box-shadow:inset 0 0 0 1px rgba(95,240,176,.42)}
.msg:is(.me,*).bul-aurore .a{color:#8ff5c8}
.msg:is(.me,*).bul-parchemin{background:linear-gradient(180deg,#f3e3bf,#e3cb95);color:#3a2a12;box-shadow:inset 0 0 0 1px #b08a4a}
.msg:is(.me,*).bul-parchemin .a,.msg:is(.me,*).bul-parchemin time{color:#7a4a12}
.msg:is(.me,*).bul-feuille{background:linear-gradient(160deg,#2f5f2a,#1d3f1c);color:#effbe9;box-shadow:inset 0 0 0 1px rgba(111,191,90,.45)}
.msg:is(.me,*).bul-feuille .a{color:#b8f0a0}
.msg[class*="bul-"] time{opacity:.85}
/* atelier photo */
.ps-cv{width:100%;max-height:46vh;object-fit:contain;border-radius:var(--r-m);background:var(--surface-2);display:block}
.ps-l{display:flex;flex-direction:column;gap:6px}
.ps-l small{color:var(--muted);font-size:12.5px}
.ps-l .chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -18px;padding:0 18px}
.ps-l .pill{flex:none}
.pill .cad{font-size:12px;opacity:.7}
@media (prefers-reduced-motion:reduce){.av[data-cad]::after,.av[data-cad]::before,.nm,.bq-spin,#mSheet.bq-ouvre .bq-scene{animation:none!important}.bq-t,.bq-af,.bq-sp,.bq-play{transition:none}}
@media (prefers-reduced-transparency:reduce){.bq-tag{-webkit-backdrop-filter:none;backdrop-filter:none;background:#0a0c1c}}
@media (max-width:359px){.bq-niche .bq-conv .bq-m0{display:none}#mSBtns .btn{font-size:15px}#mSBtns .btn:not(.primary){padding:0 14px}.bq-af{grid-template-columns:minmax(0,1fr) 92px;padding:16px 12px 14px 14px;min-height:204px}.bq-af-v .av{width:72px;height:72px}.bq-af-n{font-size:21px}.bq-af.af-plus .bq-af-n{font-size:24px}.bq-af-d{font-size:13.5px}.bq-af-b.msg{display:none}
  .bq-couronne{width:76px;height:76px}.bq-couronne svg{width:42px;height:42px}.bq-lot .bq-sceau{width:36px;height:36px;font-size:17px;right:-10px}.bq-af-q{font-size:13px}}
@media (min-width:520px){.bq-grille{grid-template-columns:repeat(3,minmax(0,1fr))}.bq-rang{grid-auto-columns:150px}.bq-une{grid-auto-columns:calc(72% - 10px)}}
`;
const st = document.createElement("style"); st.id = "bqCss"; document.head.append(st);

// ------------------------------------------------------------------------------------------------ la page
// v242b (Louis : « refais bien l'interface des articles à vendre, que ça donne envie ») : en haut, trois affiches à faire glisser
// (Aether+, le pack Bêta testeur, le passe royal) ; puis chaque rayon dans la forme qui lui va — décorations, bulles, fonds et
// photos en vitrines carrées éclairées de la couleur de l'article, thèmes en petits téléphones, sonneries en liste à écouter.
const sec = document.querySelector('section[data-tab="marche"]');
const RAYONS = [["tout", "Tout"], ["cadre", "Décorations"], ["bulle", "Bulles"], ["theme", "Thèmes"], ["sonnerie", "Sonneries"], ["photo", "Photo"],
  ["fond", "Fonds"], ["emo", "Émojis"], ["pack", "Packs"], ["jeu", "Dans le jeu"], ["passe", "Passe"]];
if (sec) {
  const h = sec.querySelector(".page-h");
  if (h) h.innerHTML = '<h1>Boutique</h1><p class="sub" id="bqSous"></p>';
  const une = NE("div", "bq-une"); une.id = "bqUne"; une.setAttribute("role", "group"); une.setAttribute("aria-label", "À la une");
  const pts = NE("div", "bq-pts"); pts.id = "bqPts"; pts.setAttribute("aria-hidden", "true");
  const chips = NE("div", "bq-chips"); chips.id = "bqChips"; chips.setAttribute("role", "tablist"); chips.setAttribute("aria-label", "Rayons de la boutique");
  for (const [v, l] of RAYONS) { const b = NE("button", "pill"); b.type = "button"; b.setAttribute("role", "tab"); b.dataset.bq = v; b.textContent = l; b.onclick = () => choisirRayon(v); chips.append(b); }
  const corps = NE("div"); corps.id = "bqCorps";
  const ad = NE("div", "card bq-admin"); ad.id = "bqAdmin"; ad.hidden = true;
  const bourse = sec.querySelector(".card.bourse");
  (bourse || h).after(une); une.after(pts); pts.after(chips); chips.after(corps);
  const info = $("mInfo"); if (info) info.after(ad); else sec.append(ad);
  // le point allumé suit l'affiche que l'on regarde
  let af = 0;
  une.addEventListener("scroll", () => {
    cancelAnimationFrame(af);
    af = requestAnimationFrame(() => {
      const a = une.firstElementChild; if (!a) return;
      const i = Math.round(une.scrollLeft / (a.getBoundingClientRect().width + 10));
      pts.querySelectorAll("i").forEach((p, k) => p.classList.toggle("on", k === i));
    });
  }, { passive: true });
}
// le bouton du bas : « Boutique », un sac
(function () {
  const b = document.querySelector('nav.tabs [data-go="marche"]'); if (!b) return;
  b.innerHTML = '<span class="tic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5"/></svg></span>Boutique';
  const hl = $("hLumes"); if (hl) hl.setAttribute("aria-label", "Ta bourse de Lumes : ouvrir la boutique");
})();

// ------------------------------------------------------------------------------------------------ articles
const _art = art;
art = function (kind, id) {
  if (kind === "plus") return Object.assign({}, PLUS);
  if (kind === "passe") return Object.assign({}, PASSE_ART);
  const L = LISTES[kind];
  if (L) { const a = L.find(x => x.id === id); return a ? Object.assign({ kind }, a) : null; }
  return _art(kind, id);
};
const _actif = actif;
actif = function (a) {
  if (a.kind === "cadre" || a.kind === "bulle" || a.kind === "sonnerie" || a.kind === "nom") return monStyle(a.kind) === a.obj;
  if (NOUVEAUX.has(a.kind)) return false;
  return _actif(a);
};
const SVG_OK = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8.6l3.2 3.2L13 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PORTE = { theme: "Ton thème", cadre: "Sur ta photo", bulle: "Ta bulle", sonnerie: "Ta sonnerie", nom: "Ton nom", fond: "Sur ta photo" };
const texte = h => String(h).replace(/<span class="bq-plusmini">\+<\/span>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
function etatArticle(a) {   // ce qu'affiche la carte sous le nom
  if (a.kind === "emo") { const o = aMoi(a.obj); return o ? { t: SVG_OK + (a.prix ? "Dans ton jeu" : "Offert à tous"), c: "a", own: true } : { t: a.prix ? LUME + "<b>" + fmtL(a.prix) + "</b>" : "Offert", c: "", own: false }; }
  const own = a.kind === "plus" ? bq.plus : a.kind === "passe" ? !!(passe && passe.premium) : a.kind === "photo" && a.contenu ? a.contenu.every(aMoi) && (achete(a.obj) || bq.plus || admin()) : aMoi(a.obj);
  const on = actif(a);
  if (on) return { t: a.kind === "fond" && a.id === "aucun" ? "Choisi" : PORTE[a.kind] || "Utilisé", c: "u", own };
  if (own) return { t: SVG_OK + (bqInclus(a.obj) && !achete(a.obj) ? "Avec ton Aether+" : "À toi"), c: "a", own };
  if (a.plus && !a.eur && !a.prix) return { t: '<span class="bq-plusmini">+</span>Avec Aether+', c: "", own };
  if (a.pack && !a.eur && !a.prix) return { t: "Dans le pack Bêta", c: "", own };
  const p = prixDe(a);
  if (p != null) { if (!enVente(a)) return { t: finVente(a) ? "Plus en vente" : a.soon ? eur(p) : "Bientôt", c: "", own }; return { t: "<b>" + eur(p) + "</b>" + (a.mensuel ? " par mois" : ""), c: "", own }; }
  if (a.prix) return { t: LUME + "<b>" + fmtL(a.prix) + "</b>", c: "", own };
  return { t: "Offert", c: "", own };
}
// l'étiquette de la fiche (à côté du nom)
function etiquette(a) {
  const e = etatArticle(a), k = a.kind;
  if (e.own) return '<span class="bq-etq ok">' + SVG_OK + (k !== "emo" && actif(a) ? (k === "fond" && a.id === "aucun" ? "Choisi" : PORTE[k] || "Utilisé") : k === "plus" ? "Actif" : k === "passe" ? "Ouvert" : "À toi") + '</span>';
  const p = prixDe(a);
  if (k === "plus") return '<span class="bq-etq">' + eur(p) + ' par mois</span>';
  if (p != null) return enVente(a) ? '<span class="bq-etq">' + eur(p) + '</span>' : '<span class="bq-etq calme">' + (finVente(a) ? "Plus en vente" : "Bientôt, " + eur(p)) + '</span>';
  if (a.prix) return '<span class="bq-etq">' + LUME + fmtL(a.prix) + '</span>';
  if (a.plus) return '<span class="bq-etq calme"><span class="bq-plusmini">+</span>Avec Aether+</span>';
  if (a.pack) return '<span class="bq-etq calme">Pack Bêta</span>';
  return '<span class="bq-etq calme">Offert</span>';
}

// ------------------------------------------------------------------------------------------------ ce que montre chaque vitrine
const PAYSAGE = "url(\"data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 100'><defs><linearGradient id='c' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#5b8fd8'/><stop offset='.65' stop-color='#f4c58a'/><stop offset='1' stop-color='#e88a5a'/></linearGradient></defs><rect width='160' height='100' fill='url(#c)'/><circle cx='118' cy='58' r='12' fill='#fff2c8' opacity='.9'/><path d='M0 70 30 48 52 62 80 38 112 64 136 52 160 66V100H0z' fill='#4a5a8a'/><path d='M0 82 26 70 58 80 92 66 126 80 160 72V100H0z' fill='#2c3d5c'/><path d='M66 66V50h4v-6h3v6h6v-10h3v-5h3v5h3v10h4v16z' fill='#1c2742'/></svg>") + "\")";
st.textContent = CSS + ".bq-ph{background-image:" + PAYSAGE + "}";
const SVG_COURONNE = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 34 5.5 15l10 8L24 9l8.500 14 10-8L40 34z" fill="#3a1230" stroke="#3a1230" stroke-width="2" stroke-linejoin="round"/><path d="M9 38.500h30" stroke="#3a1230" stroke-width="3.500" stroke-linecap="round"/></svg>';
const SVG_NOTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/></svg>';
const IC_TITRE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.500" y="6" width="17" height="12" rx="3"/><path d="M8 10.500h8M8 14h5"/></svg>';
const IC_CAPE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.500 4.500h7L19 19c-2.300 1-4.700 1.500-7 1.500S7.300 20 5 19z"/><path d="M8.500 4.500c.3 1.800 1.700 3 3.500 3s3.200-1.200 3.500-3"/></svg>';
const IC_COEUR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19.500s-6.500-4.100-6.500-9A3.700 3.700 0 0 1 12 8.200a3.700 3.700 0 0 1 6.500 2.300c0 4.900-6.500 9-6.500 9z"/></svg>';
// la lumière de chaque article : [lumière, fond] — sa vitrine et la scène de sa fiche en sont éclairées
const TEINTES = {
  cadre_plus: ["#8fa2ff", "#16224f"], cadre_beta: ["#e8c46a", "#1b2a5c"], cadre_lierre: ["#63c957", "#143a1c"], cadre_flammes: ["#ff8a3d", "#4a1206"], cadre_givre: ["#8fd0ff", "#123a66"], cadre_runes: ["#8fe8ff", "#1d2a33"],
  bulle_plus: ["#8fa2ff", "#16224f"], bulle_beta: ["#e8c46a", "#1b2a5c"], bulle_cristal: ["#7cc4ff", "#0f2f52"], bulle_braise: ["#ff8a3d", "#4a1708"], bulle_aurore: ["#5ff0b0", "#2a1d4a"],
  bulle_parchemin: ["#e3cb95", "#4a3a1c"], bulle_feuille: ["#7fd06a", "#1d3f1c"],
  sonnerie_plus: ["#8fa2ff", "#16224f"], sonnerie_harpe: ["#7fd3e6", "#0f3a44"], sonnerie_beffroi: ["#d9ae4f", "#3a2a0c"], sonnerie_boite: ["#f2a7c8", "#4a1f33"], sonnerie_flute: ["#9ccf7a", "#24401a"], sonnerie_tambour: ["#e0704f", "#4a160c"],
  nom_or: ["#f1cf7a", "#3a2a0c"], nom_aurore: ["#c59bff", "#2a1a40"], nom_cristal: ["#8fd0ff", "#123a66"], nom_braise: ["#ff8a3d", "#4a1206"],
  pack_photo: ["#f4c58a", "#2c3d5c"], photo_cadre_bois: ["#c98a4f", "#3a220e"], photo_filtre_sepia: ["#d6b48a", "#3a2a1a"],
  pack_beta: ["#e8c46a", "#16245a"], aether_plus: ["#8fa2ff", "#0c1230"], passe_royal: ["#f1cf7a", "#3d1433"],
  fond_etoiles: ["#8f8cff", "#141033"], fond_coeurs: ["#ff9fc4", "#4a1630"], fond_flammes: ["#ff8a3d", "#4a1206"], fond_fleurs: ["#9fd97a", "#1f3f1a"], fond_couronne: ["#c59bff", "#2a1040"],
  skin_arme_obsidienne: ["#9a7dff", "#1b1424"], skin_arme_celeste: ["#7cc4ff", "#123a66"], skin_armure_aube: ["#f1cf7a", "#4a3410"], skin_armure_givre: ["#9fd8ff", "#123a66"], jeton_pseudo: ["#e8c46a", "#3a2a0c"],
  fond_dragon: ["#4fcf8a", "#0f3a26"], fond_aurore: ["#c59bff", "#2a1a40"], fond_sceau: ["#d0607f", "#3a0f20"], fond_eclipse: ["#c9d3e6", "#1a2030"] };
function teinte(a) { return TEINTES[a.obj] || null; }
const lum = t => t ? ' style="--c1:' + t[0] + ';--c2:' + t[1] + '"' : "";
function monPortrait() { try { return portrait(A.encode(look)); } catch (e) { return null; } }
function avDeco(cad, src) {
  const s = src === undefined ? monPortrait() : src;
  return '<span class="av' + (s ? "" : " ph") + '"' + (cad ? ' data-cad="' + cad + '"' : "") + '>' + (s ? '<img alt="" src="' + s + '">' : "") + '</span>';
}
// mon nom comme mes amis le voient (couleur d'Aether+ et badges)
function nomDeco() {
  const v = sess ? vitDe(sess.id) : null;
  return '<span' + (v && v.nom ? ' class="nm nm-' + v.nom.slice(4) + '"' : "") + '>' + vEsc(myName()) + '</span>' + badgesHtml(v);
}
// une bulle dans une vraie conversation : un ami écrit, je réponds avec la bulle à vendre
function conv(cls, grand) {
  if (!grand) return '<div class="bq-conv"><div class="msg bq-m0">Tu viens ce soir ?</div><div class="msg me ' + cls + '">J\'arrive ! Garde-moi une place.</div></div>';
  return '<div class="bq-conv"><div class="msg bq-m0">On se retrouve au hall ce soir ?</div><div class="msg me ' + cls + '"><div class="a">' + vEsc(myName()) + '</div><div>J\'arrive ! Garde-moi une place près de la fontaine.</div></div></div>';
}
// un petit téléphone dans le thème (les thèmes animés y bougent déjà)
function tel(id) {
  return '<div class="mock bq-tel" data-theme="' + id + '" aria-hidden="true"><div class="t-h"><span class="t-w"></span><span class="t-l"></span></div><div class="t-c"><span class="t-t"></span><span class="t-t s"></span><span class="t-t s2"></span><span class="t-b"></span></div>'
    + '<div class="t-m"><span class="t-m1"></span></div><div class="t-m me"><span class="t-m2"></span></div><div class="t-f"><i></i><span></span></div><div class="t-f"><i></i><span class="c"></span></div><div class="t-n"><i></i><i></i><i class="on"></i><i></i><i></i></div></div>';
}
function iconeJeu(a) {
  const [c1, c2, c3] = a.c || ["#cfd6e6", "#7d8db0", "#fff"];
  if (a.k === "arme") return '<svg class="bq-ij" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="g' + a.id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c3 + '"/><stop offset=".5" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + c1 + '"/></linearGradient></defs><path d="M46 6h12v12L28 48l-12-12z" fill="url(#g' + a.id + ')" stroke="' + c1 + '" stroke-width="1.5"/><path d="M14 38l12 12-5 5-12-12z" fill="#3a2a1a"/><path d="M10 50l4 4-6 6-4-4z" fill="' + c2 + '"/><path d="M49 9 25 33" stroke="' + c3 + '" stroke-width="1.6" opacity=".8"/></svg>';
  if (a.k === "armure") return '<svg class="bq-ij" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="g' + a.id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c3 + '"/><stop offset=".55" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + c1 + '"/></linearGradient></defs><path d="M20 8h24l10 8-4 12-6-4v32H20V24l-6 4-4-12z" fill="url(#g' + a.id + ')" stroke="' + c1 + '" stroke-width="1.5" stroke-linejoin="round"/><path d="M32 12v40M24 30h16M24 40h16" stroke="' + c1 + '" stroke-width="1.4" opacity=".7"/></svg>';
  return '<svg class="bq-ij" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="#e8c46a" stroke="#8a6312" stroke-width="2.5"/><circle cx="32" cy="32" r="15" fill="none" stroke="#fff3c9" stroke-width="1.5" opacity=".8"/><path d="M26 40V24h8a5 5 0 0 1 0 10h-8" fill="none" stroke="#5a3f08" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
// dans la vitrine d'une carte
function vis(a) {
  const k = a.kind;
  if (k === "cadre") return avDeco(a.id);
  if (k === "bulle") return conv("bul-" + a.id, false);
  if (k === "nom") return '<span class="bq-nomdemo nm nm-' + a.id + '">' + vEsc(myName()) + '</span>';
  if (k === "photo") {
    if (a.contenu) return '<span class="bq-pile"><span class="bq-ph" data-c="photo_cadre_polaroid" data-f="photo_filtre_givre"></span><span class="bq-ph" data-c="photo_cadre_or" data-f="photo_filtre_crepuscule"></span></span>';
    return '<span class="bq-ph" data-c="' + (a.obj.startsWith("photo_cadre") ? a.obj : "") + '" data-f="' + (a.obj.startsWith("photo_filtre") ? a.obj : "") + '"></span>';
  }
  if (k === "pack") return '<span class="bq-lot">' + avDeco("beta") + '<span class="bq-sceau">β</span></span>';
  if (k === "jeu") return iconeJeu(a);
  if (k === "plus") return avDeco("plus");
  if (k === "passe") return '<span class="bq-couronne">' + SVG_COURONNE + '</span>';
  if (k === "theme") return tel(a.id);
  if (k === "fond") { const s = monPortrait(); return '<span class="av' + (a.c ? " fd-" + a.id : "") + (s ? "" : " ph") + '">' + (s ? '<img alt="" src="' + s + '">' : "") + '</span>'; }
  if (k === "emo") return '<span class="bq-emos">' + a.e.map(x => "<span>" + x + "</span>").join("") + '</span>';
  return "";
}
// la scène de la fiche : l'article sur moi, en grand
function scene(a) {
  const k = a.kind; let h;
  if (k === "cadre" || k === "fond") h = '<div class="bq-profil">' + vis(a) + '<span class="bq-qui">' + nomDeco() + '</span></div>';
  else if (k === "bulle") h = conv("bul-" + a.id, true);
  else if (k === "sonnerie") h = '<div class="bq-appel"><span data-play></span><small>La sonnerie que tu entendras quand un ami t\'appelle.</small></div>';
  else if (k === "pack") h = '<div class="bq-profil"><span class="bq-lot">' + avDeco("beta") + '<span class="bq-sceau">β</span></span><span class="bq-qui"><span>' + vEsc(myName()) + '</span><span class="bdg bdg-beta">β</span></span></div>';
  else h = vis(a);
  return '<div class="bq-scene"' + lum(teinte(a)) + '>' + h + '</div>';
}
apercu = function (a, grand) { return grand ? scene(a) : vis(a); };

// ------------------------------------------------------------------------------------------------ les cartes
function carte(a) {
  const e = etatArticle(a), on = a.kind !== "emo" && actif(a);
  const large = a.kind === "pack" || a.kind === "plus" || a.kind === "passe" || (a.kind === "photo" && a.contenu);
  const b = NE("button", "bq-t" + (large ? " large" : "") + (a.kind === "theme" ? " tel" : "") + (on ? " on" : "")); b.type = "button";
  let tag = "";
  if (a.soon && !enVente(a)) tag = "Bientôt";
  else if (a.kind === "theme" && a.anim) tag = "Animé";
  else if (a.plus && !a.eur && !a.prix) tag = '<span class="bq-plusmini">+</span>Aether+';
  else if (a.pack && !a.eur && !a.prix) tag = "Pack Bêta";
  b.innerHTML = '<span class="bq-niche"' + lum(teinte(a)) + '>' + (tag ? '<span class="bq-tag">' + tag + '</span>' : "") + vis(a) + '</span><span class="bq-tn">' + vEsc(a.nom) + '</span><span class="bq-tp ' + e.c + '">' + e.t + '</span>';
  b.setAttribute("aria-label", a.nom + ", " + texte(e.t));
  b.onclick = () => ouvrirArticle(a.kind, a.id);
  return b;
}
// une sonnerie : on l'écoute sur place, on touche son nom pour ouvrir sa fiche
function ligneSon(a) {
  const e = etatArticle(a), t = teinte(a);
  const d = NE("div", "bq-son");
  const p = NE("button", "bq-sp"); p.type = "button"; p.innerHTML = SVG_PLAY; p.setAttribute("aria-label", "Écouter « " + a.nom + " »"); if (t) p.style.setProperty("--c1", t[0]);
  p.onclick = ev => { ev.stopPropagation(); ecouter(a, p); };
  const o = NE("button", "bq-so"); o.type = "button";
  o.innerHTML = "<b>" + vEsc(a.nom) + "</b><small>" + vEsc(a.court || a.desc || "") + '</small><span class="bq-tp ' + e.c + '">' + e.t + "</span>";
  o.setAttribute("aria-label", a.nom + ", " + texte(e.t));
  o.onclick = () => ouvrirArticle(a.kind, a.id);
  d.append(p, o); return d;
}
function listeDe(r) {
  const avec = k => L => L.map(x => Object.assign({ kind: k }, x));
  if (r === "theme") return avec("theme")(THEMES.filter(t => !t.passe || aAchete(t.obj)));
  if (r === "fond") return avec("fond")(FONDS.filter(t => !t.passe || aAchete(t.obj)));
  if (r === "emo") return avec("emo")(EMOS.filter(t => !t.passe || aAchete(t.obj)));
  if (r === "cadre") return avec("cadre")(CADRES.filter(c => !c.pack || aMoi(c.obj)));
  if (r === "bulle") return avec("bulle")(BULLES.filter(c => !c.pack || aMoi(c.obj)));
  if (r === "sonnerie") return avec("sonnerie")(SONNERIES);
  if (r === "photo") return avec("photo")(PHOTOS);
  if (r === "pack") return avec("pack")(PACKS.filter(p => enVente(p) || aMoi(p.obj))).concat(avec("photo")(PHOTOS.filter(p => p.contenu)));
  if (r === "jeu") return avec("jeu")(JEU);
  return [];
}
// les rayons de la page « Tout » : [rayon, titre, combien d'articles on montre (0 : tous, en rangée)]
const SECTIONS = [["cadre", "Décorations d'avatar", 4], ["bulle", "Bulles de discussion", 4], ["theme", "Thèmes de l'appli", 0], ["sonnerie", "Sonneries d'appel", 3],
  ["photo", "Atelier photo", 3], ["fond", "Fonds de photo", 4], ["emo", "Émojis du jeu", 2], ["jeu", "Bientôt dans le jeu", 2]];
const AIDE = { theme: "Touche un thème pour l'essayer : toute l'appli change derrière la fiche. Les quatre thèmes animés s'ouvrent aussi avec Aether+.", fond: "Le fond se voit derrière ta photo, partout dans l'appli.",
  emo: "Dans le jeu : Menu → Amis → Émojis.", cadre: "Ta décoration se voit autour de ta photo, chez tous tes amis.", bulle: "Ta bulle habille tes messages dans Général et en privé.",
  sonnerie: "Touche le rond pour écouter. C'est la sonnerie que tu entends quand un ami t'appelle.", photo: "Dans tes photos du jeu : touche une photo pour choisir un cadre et un filtre.",
  jeu: "Les apparences ne changent que l'allure : jamais les dégâts ni la protection. Seules les armes et armures éligibles peuvent les porter.", pack: "" };
function corpsDe(r, L) {   // les articles d'un rayon, dans la forme qui lui va
  if (r === "sonnerie") { const d = NE("div", "bq-sons"); for (const a of L) d.append(ligneSon(a)); return d; }
  const g = NE("div", "bq-grille"); for (const a of L) g.append(carte(a)); return g;
}

// ------------------------------------------------------------------------------------------------ à la une
function affiche(cls, a, titre, texteA, cta, fait, visuel, clic) {
  const b = NE("button", "bq-af " + cls); b.type = "button";
  b.innerHTML = '<span class="bq-af-t"><b class="bq-af-n">' + titre + '</b><span class="bq-af-d">' + texteA + '</span><span class="bq-af-c' + (fait ? " fait" : "") + '">' + (fait ? SVG_OK : "") + cta + '</span></span><span class="bq-af-v" aria-hidden="true">' + visuel + '</span>';
  b.setAttribute("aria-label", texte(titre) + ". " + texteA + " " + texte(cta));
  b.onclick = clic;
  return b;
}
function jourFr(d) { return new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }); }
let cleUne = "";
function renderUne() {
  const une = $("bqUne"), pts = $("bqPts"); if (!une || !pts) return;
  const pk = Object.assign({ kind: "pack" }, PACKS[0]), pkMoi = aMoi(pk.obj) && !!sess, pkOk = enVente(pk) || pkMoi, royal = !!(passe && passe.premium);
  let lk = ""; try { lk = A.encode(look); } catch (e) {}
  const cle = JSON.stringify([bq.plus, bq.plus_jusqua, prixDe(PLUS), prixDe(pk), pkOk, pkMoi, royal, prixDe(PASSE_ART), myName(), lk, (monPortrait() || "").length]);
  if (cle === cleUne && une.childElementCount) return;
  cleUne = cle; une.innerHTML = "";
  const qui = '<span class="bq-af-q"><span class="nm nm-or">' + vEsc(myName()) + '</span><span class="bdg bdg-plus">+</span></span>';
  une.append(affiche("af-plus", PLUS, "Aether+", bq.plus ? "Ouvert" + (bq.plus_jusqua ? " jusqu'au " + jourFr(bq.plus_jusqua) : "") + " : thèmes animés, pseudo qui brille, Couronne d'Aether et pack photo." : "Thèmes animés, pseudo qui brille, Couronne d'Aether et pack photo.",
    bq.plus ? "Actif" : eur(prixDe(PLUS)) + " par mois", !!bq.plus,
    avDeco("plus") + qui + '<span class="msg bul-plus bq-af-b">Rendez-vous au hall !</span>', () => ouvrirArticle("plus", "plus")));
  if (pkOk) une.append(affiche("af-pack", pk, "Pack Bêta testeur", "Le badge, le sceau, la bulle, le titre et la cape des pionniers. Vendu seulement pendant la bêta.",
    pkMoi ? "À toi" : eur(prixDe(pk)), pkMoi, '<span class="bq-lot">' + avDeco("beta") + '<span class="bq-sceau">β</span></span><span class="bq-af-q"><span>' + vEsc(myName()) + '</span><span class="bdg bdg-beta">β</span></span>',
    () => ouvrirArticle("pack", "beta")));
  une.append(affiche("af-passe", PASSE_ART, "Passe royal", "La piste dorée de la saison : fonds, thème, émojis, parures et 7 500 Lumes.",
    royal ? "Ouvert" : eur(prixDe(PASSE_ART)), royal, '<span class="bq-couronne">' + SVG_COURONNE + '</span>', () => choisirRayon("passe")));
  une.classList.toggle("seule", une.childElementCount === 1);
  pts.innerHTML = ""; if (une.childElementCount > 1) for (let i = 0; i < une.childElementCount; i++) pts.append(NE("i", i ? "" : "on"));
  une.scrollLeft = 0;
}

let cleRendu = "", essaisPortrait = 0, portraitT = 0;
function cleEtat() {
  let lk = "", fd = ""; try { lk = A.encode(look); } catch (e) {} try { fd = monFond(); } catch (e) {}
  return JSON.stringify([rayon, sess ? sess.id : 0, bq.plus, bq.plus_jusqua, bq.styles, bq.badges, bq.admin, achats.map(a => a.objet), recomp.map(x => x.objet), prixSrv, solde(), themeActuel, fd,
    !!(passe && passe.premium), !!(passe && passe.admin), myName(), lk, (monPortrait() || "").length, serveurPret, achatsOk]);
}
renderMarche = function () {
  const corps = $("bqCorps"); if (!corps || !jourPret) return;
  const so = solde(), att = lumesConnues() ? enAttente() : 0;
  $("mLumes").textContent = so == null ? "—" : fmtL(so);
  const hl = $("hLumesN"); if (hl) hl.textContent = so == null ? "—" : fmtL(so);
  const sous = $("bqSous");
  if (sous) sous.innerHTML = !sess ? "Connecte-toi avec ton compte Aether pour voir ta bourse." : so == null ? "Ta bourse de Lumes apparaîtra après ta première partie."
    : "Ta bourse : " + LUME + "<b>" + fmtL(so) + " Lumes</b>" + (att ? ". " + fmtL(att) + " seront retirées à ta prochaine partie." : "");
  document.querySelectorAll("#bqChips [data-bq]").forEach(b => b.setAttribute("aria-pressed", b.dataset.bq === rayon));
  const enPasse = rayon === "passe", tout = rayon === "tout";
  const une = $("bqUne"), pts = $("bqPts"); if (une) une.hidden = !tout; if (pts) pts.hidden = !tout;
  $("mPasse").hidden = !enPasse; corps.hidden = enPasse;
  if (enPasse) { $("mInfo").textContent = ""; cleRendu = ""; renderPasse(); majAdminCarte(); return; }
  // la photo du joueur se dessine un peu après le lancement : les vitrines la reprennent dès qu'elle est prête
  if (!monPortrait() && essaisPortrait < 14) { essaisPortrait++; clearTimeout(portraitT); portraitT = setTimeout(() => { try { renderMarche(); } catch (e) {} }, 700); }
  if (tout) renderUne();
  const cle = cleEtat();
  if (cle === cleRendu && corps.childElementCount) { majAdminCarte(); return; }   // rien n'a changé : les rangées gardent leur place, les aperçus ne clignotent pas
  cleRendu = cle; stopEcoute(); corps.innerHTML = "";
  if (tout) {
    for (const [r, titre, max] of SECTIONS) {
      const L = listeDe(r); if (!L.length) continue;
      const s = NE("section", "bq-sec"), hd = NE("div", "bq-sec-h"); hd.innerHTML = "<h2>" + titre + "</h2>";
      const coupe = max > 0 && L.length > max;
      if (coupe || r === "theme") { const voir = NE("button", "lien"); voir.type = "button"; voir.textContent = "Tout voir (" + L.length + ")"; voir.setAttribute("aria-label", "Tout voir : " + titre); voir.onclick = () => choisirRayon(r); hd.append(voir); }
      let c;
      if (r === "theme") { c = NE("div", "bq-rang"); for (const a of L) c.append(carte(a)); }
      else c = corpsDe(r, coupe ? L.slice(0, max) : L);
      s.append(hd, c); corps.append(s);
    }
    $("mInfo").textContent = "Rien ici ne rend plus fort en combat : seulement ton style, et le soutien au jeu.";
  } else {
    const L = listeDe(rayon);
    if (AIDE[rayon]) corps.append(NE("p", "bq-aide", AIDE[rayon]));
    corps.append(corpsDe(rayon, L));
    $("mInfo").textContent = "";
  }
  majAdminCarte();
};
choisirRayon = function (v) {
  const m = { themes: "theme", fonds: "fond", emojis: "emo" }; v = m[v] || v;
  rayon = RAYONS.some(r => r[0] === v) ? v : "tout"; store("am_bq", rayon);
  segActuel = rayon === "passe" ? "passe" : rayon === "fond" ? "fonds" : rayon === "emo" ? "emojis" : "themes";
  renderMarche(); window.scrollTo({ top: 0 });
  const c = document.querySelector('#bqChips [data-bq="' + rayon + '"]'); if (c) try { c.scrollIntoView({ inline: "center", block: "nearest" }); } catch (e) {}
};
// les anciens boutons de rayon (cachés) : d'autres écrans s'en servent pour ouvrir le passe
document.querySelectorAll("[data-seg]").forEach(b => { b.onclick = e => { e.stopImmediatePropagation(); choisirRayon(b.dataset.seg); }; });
if (segActuel === "passe" && rayon !== "passe") rayon = "passe";

// ------------------------------------------------------------------------------------------------ la fiche d'un article
(function () {
  const s = $("mSheet"); if (!s || $("bqRiche")) return; const r = NE("div", "bq-riche"); r.id = "bqRiche"; $("mSEtat").before(r);
  // la fiche se ferme en la faisant glisser : pas quand on fait défiler son contenu
  r.addEventListener("pointerdown", e => { if (r.scrollHeight > r.clientHeight + 2) e.stopPropagation(); });
})();
const _remplir = remplirSheet;
const SVG_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>', SVG_STOP = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/></svg>';
remplirSheet = function () {
  const a = sheetArt; if (!a) return;
  const riche = $("bqRiche"); riche.innerHTML = "";
  const nouveau = NOUVEAUX.has(a.kind) || a.don || a.eur;
  if (!nouveau && !(bqInclus(a.obj) && !achete(a.obj))) {   // thèmes, fonds et émojis en Lumes : la fiche de toujours, avec la scène et l'étiquette de la boutique
    _remplir(); $("mSPrix").innerHTML = etiquette(a);
    const pb = $("mSBtns").querySelector(".btn.primary"); if (pb && /^Acheter · /.test(pb.textContent)) pb.textContent = "Acheter pour " + fmtL(a.prix) + " Lumes";
    return;
  }
  const vis = $("mSVis"), k = a.kind;
  vis.hidden = k === "theme" || k === "plus";
  if (!vis.hidden) {
    vis.innerHTML = scene(a);
    const pp = vis.querySelector("[data-play]");
    if (pp) { const pb = NE("button", "bq-play"); pb.type = "button"; pb.setAttribute("aria-label", "Écouter « " + a.nom + " »"); pb.innerHTML = SVG_PLAY; pb.onclick = () => ecouter(a, pb); pp.replaceWith(pb); }
  }
  $("mSNom").textContent = a.nom;
  const p = prixDe(a);
  $("mSPrix").innerHTML = etiquette(a);
  $("mSDesc").textContent = a.desc || "";
  if (k === "plus") return remplirPlus(riche);
  if (k === "pack") { const ul = NE("ul", "bq-liste"); for (const [o, t] of a.contenu) ul.append(ligne(o, t, /^(titre|cape):/.test(o) ? "Avec la prochaine version du jeu" : "")); riche.append(ul); }
  if (k === "photo" && a.contenu) { const ul = NE("ul", "bq-liste"); for (const o of a.contenu) ul.append(ligne(o, nomPhoto(o))); riche.append(ul); }
  const box = $("mSBtns"); box.innerHTML = "";
  const fermer = btn("Fermer", false, fermerArticle);
  const off = l => { const b = btn(l, false, () => {}); b.disabled = true; return b; };
  const etat = $("mSEtat"); etat.textContent = "";
  const e = etatArticle(a);
  // déjà à moi : l'utiliser
  if (e.own || (k === "passe" && passe && passe.premium)) {
    if (k === "cadre" || k === "bulle" || k === "sonnerie" || k === "nom") {
      const on = monStyle(k) === a.obj;
      box.append(fermer, on ? btn("Retirer", false, () => mettreStyle(k, null, a)) : btn(k === "cadre" ? "Mettre autour de ma photo" : k === "bulle" ? "Utiliser cette bulle" : k === "sonnerie" ? "Choisir cette sonnerie" : "Utiliser", true, () => mettreStyle(k, a.obj, a)));
      etat.textContent = on ? "C'est " + (k === "sonnerie" ? "ta sonnerie." : k === "bulle" ? "ta bulle." : k === "cadre" ? "ta décoration." : "la couleur de ton nom.") : bqInclus(a.obj) && !achete(a.obj) ? "Inclus dans ton Aether+." : "À toi pour toujours.";
    } else if (k === "theme") {
      const on = themeActuel === a.id;
      box.append(fermer, on ? off("Thème utilisé") : btn("Utiliser ce thème", true, () => { appliquerTheme(a.id, true); toast("Thème « " + a.nom + " »"); fermerArticle(); }));
      etat.textContent = bqInclus(a.obj) && !achete(a.obj) ? "Inclus dans ton Aether+ : il reste tant que ton abonnement est actif." : "À toi pour toujours.";
    } else if (k === "photo") {
      box.append(fermer, btn("Mes photos du jeu", true, () => { fermerArticle(); ouvrirPhotos(); }));
      etat.textContent = "Touche une de tes photos du jeu pour choisir un cadre et un filtre.";
    } else if (k === "passe") { box.append(fermer, off("Passe royal ouvert")); etat.textContent = "La piste dorée est à toi pour toute la saison."; }
    else { box.append(fermer, off("À toi")); etat.textContent = k === "pack" ? "Le badge, la décoration et la bulle sont dans tes rayons. Le titre et la cape arrivent dans le jeu avec la prochaine version." : "À toi pour toujours."; }
    return;
  }
  if (a.plus && !a.eur && !a.prix) { box.append(fermer, btn("Découvrir Aether+", true, () => ouvrirArticle("plus", "plus"))); etat.textContent = "Réservé à Aether+ : il s'ouvre avec l'abonnement."; return; }
  if (a.pack && !a.eur && !a.prix) { box.append(fermer, btn("Voir le pack", true, () => ouvrirArticle("pack", "beta"))); etat.textContent = "Il fait partie du pack Bêta testeur."; return; }
  if (!sess) { box.append(fermer, btn("Se connecter", true, () => { fermerArticle(); showLogin(); })); etat.textContent = "Connecte-toi avec ton compte Aether."; return; }
  if (p != null) return remplirEuros(a, box, fermer, off, etat);
  if (a.prix) return remplirLumes(a, box, fermer, off, etat);
  box.append(fermer);
};
// une ligne de liste (contenu d'un pack, avantages d'Aether+) : à gauche, l'article lui-même en petit
function icone(o) {
  if (o === "badge_beta") return '<span class="bdg bdg-beta" style="margin:0">β</span>';
  if (o === "badge_plus") return '<span class="bdg bdg-plus" style="margin:0">+</span>';
  if (o.startsWith("cadre_")) return avDeco(o.slice(6));
  if (o.startsWith("bulle_")) return '<span class="msg bul-' + o.slice(6) + '"></span>';
  if (o.startsWith("theme_")) return '<span class="mock" data-theme="' + o.slice(6) + '"></span>';
  if (o.startsWith("nom_")) return '<span class="nm nm-' + o.slice(4) + '" style="font-weight:800;font-size:18px">Aa</span>';
  if (o.startsWith("photo_cadre")) return '<span class="bq-ph" data-c="' + o + '"></span>';
  if (o.startsWith("photo_filtre")) return '<span class="bq-ph" data-f="' + o + '"></span>';
  if (o.startsWith("sonnerie_")) return SVG_NOTE;
  if (o.startsWith("titre:")) return IC_TITRE;
  if (o.startsWith("cape:")) return IC_CAPE;
  return IC_COEUR;
}
function ligne(o, t, s) { const li = NE("li"); li.innerHTML = '<span class="ic" aria-hidden="true">' + icone(o) + '</span><span>' + vEsc(t) + (s ? "<small>" + vEsc(s) + "</small>" : "") + '</span>'; return li; }
function nomPhoto(o) { const x = PH_CADRES.concat(PH_FILTRES).find(z => z[0] === o); return x ? (o.startsWith("photo_cadre") ? "Cadre " : "Filtre ") + x[1].toLowerCase() : o; }
async function mettreStyle(type, obj, a) {
  const box = $("mSBtns"); box.querySelectorAll("button").forEach(b => b.disabled = true);
  const r = await sb("POST", "/rest/v1/rpc/choisir_style", { p_type: type, p_objet: obj }, true, "return=representation");
  if (r.ok) {
    bq.styles = Object.assign({}, bq.styles, { [type]: obj }); if (dmWith) try { renderDM(); } catch (x) {}
    try { if (navigator.vibrate) navigator.vibrate(14); } catch (e) {}
    toast(obj ? (type === "cadre" ? "Décoration posée" : type === "bulle" ? "Nouvelle bulle" : type === "sonnerie" ? "Nouvelle sonnerie" : "Nom en couleur") : "Retiré");
    decorerMoi(); renderFriends(); renderChat(); renderMarche();
    if (sheetArt) remplirSheet();
  } else {
    const m = String((r.data && (r.data.message || r.data.hint)) || "");
    $("mSEtat").textContent = /possèdes/.test(m) ? "Tu ne possèdes pas encore cet article." : "Impossible pour le moment, réessaie dans un instant.";
    box.querySelectorAll("button").forEach(b => b.disabled = false);
  }
}
// achat en Lumes (nouveaux rayons) : même fonction du serveur que les thèmes
function remplirLumes(a, box, fermer, off, etat) {
  const so = solde();
  if (!achatsOk) { box.append(fermer); etat.textContent = "La boutique ne répond pas pour le moment. Réessaie dans un instant."; return; }
  if (so == null) { box.append(fermer); etat.textContent = "Lance Aether une fois avec ce compte : l'appli verra ta bourse de Lumes."; return; }
  if (so < a.prix) { box.append(fermer, off("Il te manque " + fmtL(a.prix - so))); etat.textContent = "Ta bourse : " + fmtL(so) + " Lumes. Les Lumes se gagnent en jouant."; return; }
  if (sheetEtape === 0) { box.append(fermer, btn("Acheter pour " + fmtL(a.prix) + " Lumes", true, () => { sheetEtape = 1; remplirSheet(); })); return; }
  box.append(btn("Annuler", false, () => { sheetEtape = 0; remplirSheet(); }), btn("Confirmer l'achat", true, async () => {
    box.querySelectorAll("button").forEach(b => b.disabled = true); etat.textContent = "Achat en cours…";
    const r = await sb("POST", "/rest/v1/rpc/acheter_appli", { p_objet: a.obj }, true, "return=representation");
    const d = r.data && !Array.isArray(r.data) ? r.data : (Array.isArray(r.data) ? r.data[0] : null);
    if (r.ok && d && d.id != null) {
      achats.push({ id: d.id, objet: d.objet || a.obj, prix: d.prix || a.prix });
      try { if (navigator.vibrate) navigator.vibrate(18); } catch (e) {}
      sheetEtape = 0; toast("« " + a.nom + " » est à toi");
      if (a.kind === "cadre" || a.kind === "bulle" || a.kind === "sonnerie") await mettreStyle(a.kind, a.obj, a); else { renderMarche(); remplirSheet(); }
      return;
    }
    const m = String((r.data && (r.data.message || r.data.hint)) || ""); sheetEtape = 0; remplirSheet();
    $("mSEtat").textContent = /pas assez/.test(m) ? "Pas assez de Lumes pour le moment." : /deja/.test(m) ? "Tu l'as déjà." : /inconnu/.test(m) ? "Cet article arrive bientôt." : "Achat impossible pour le moment, réessaie dans un instant.";
    chargerAchats();
  }));
  etat.textContent = fmtL(a.prix) + " Lumes seront retirées de ta bourse dans le jeu ; il t'en restera " + fmtL(so - a.prix) + ". Il reste à toi pour toujours.";
}

// ------------------------------------------------------------------------------------------------ achat en euros (Ko-fi)
function remplirEuros(a, box, fermer, off, etat, alt) {
  const p = prixDe(a);
  if (!enVente(a)) { box.append(fermer, off(finVente(a) ? "Plus en vente" : "Bientôt, " + eur(p))); etat.textContent = finVente(a) ? "Cet article n'est plus en vente." : "Il arrive avec une prochaine version : il apparaîtra ici dès qu'il sera prêt."; return; }
  const lien = serveurPret ? lienKofi(a.mensuel && !alt) : "";
  if (!lien) { box.append(fermer, off("Paiement bientôt ouvert")); etat.textContent = "Le paiement par Ko-fi s'ouvre très bientôt. Tu peux déjà tout voir."; return; }
  const f = flux && flux.obj === a.obj ? flux : null;
  if (!f) {
    box.append(fermer, btn(a.mensuel && !alt ? "S'abonner" : "Acheter pour " + eur(p), true, () => demanderCode(a, alt)));
    etat.textContent = a.mensuel && !alt ? "Par Ko-fi. Tu arrêtes quand tu veux : tout reste ouvert jusqu'à la fin du mois payé." : "Un don au jeu, par Ko-fi. Il se débloque tout seul dès que le paiement arrive.";
    return;
  }
  if (f.fini) {
    const ok = NE("div", "bq-ok", SVG_OK + "<span>" + (a.kind === "plus" ? "Aether+ est actif. Merci !" : "Débloqué ! Merci de soutenir Aether.") + "</span>");
    $("bqRiche").append(ok); box.append(btn("Fermer", true, fermerArticle)); return;
  }
  const r = $("bqRiche");
  const c = NE("div", "bq-code"); c.innerHTML = "<small>Ton code, à coller dans le message Ko-fi</small><b>" + vEsc(f.joli) + "</b>";
  const cp = btn("Copier", false, () => copier(f.joli)); c.append(cp);
  const ol = NE("ol", "bq-etapes");
  ol.innerHTML = (a.mensuel && !alt
    ? "<li>Touche « Payer sur Ko-fi » : choisis le palier <b>Aether+</b>.</li><li>Colle le code dans le message (il est déjà copié).</li><li>Reviens ici : Aether+ s'ouvre tout seul.</li>"
    : "<li>Touche « Payer sur Ko-fi » et donne au moins <b>" + eur(p) + "</b>.</li><li>Colle le code dans le message (il est déjà copié).</li><li>Reviens ici : ça se débloque tout seul.</li>");
  const at = NE("div", "bq-attente", '<span class="bq-spin" aria-hidden="true"></span><span>En attente du paiement…</span>');
  const rec = NE("div", "bq-rec");
  const lr = NE("button", "lien"); lr.type = "button"; lr.textContent = "Ko-fi ne m'a pas laissé écrire le code";
  lr.onclick = () => {
    rec.innerHTML = "";
    const lab = NE("label", "field"); lab.innerHTML = "<span>L'adresse e-mail de ton compte Ko-fi</span>";
    const inp = NE("input"); inp.type = "email"; inp.autocomplete = "email"; inp.placeholder = "toi@exemple.fr"; inp.style.cssText = "min-height:44px;border-radius:var(--r-m);border:0;background:var(--surface-2);color:var(--text);box-shadow:inset 0 0 0 1px var(--line);padding:0 12px;font:inherit;font-size:15px";
    lab.append(inp);
    const go = btn("Retrouver mon paiement", true, () => reclamer(inp.value, go));
    rec.append(lab, go, NE("p", "note", "L'adresse sert seulement à retrouver ton paiement ; elle n'est jamais gardée en clair."));
    setTimeout(() => { try { inp.focus(); } catch (e) {} }, 50);
  };
  rec.append(lr);
  r.append(c, ol, at, rec);
  box.append(btn("Fermer", false, fermerArticle), btn("Payer sur Ko-fi", true, () => { copier(f.joli, true); window.open(f.lien, "_blank", "noopener"); }));
  etat.textContent = "";
}
async function demanderCode(a, alt) {
  const box = $("mSBtns"); box.querySelectorAll("button").forEach(b => b.disabled = true); $("mSEtat").textContent = "Préparation de ton code…";
  const r = await sb("POST", "/rest/v1/rpc/don_demander", { p_objet: a.obj }, true, "return=representation");
  const d = r.ok && r.data && typeof r.data === "object" ? r.data : null;
  if (d && d.etat === "deja") { await rafraichir(); return; }
  if (!d || !d.code) {
    const m = String((r.data && (r.data.message || r.data.hint)) || "");
    $("mSEtat").textContent = /Bientôt/.test(m) ? "Bientôt en vente." : /plus en vente/.test(m) ? "Cet article n'est plus en vente." : /Trop/.test(m) ? "Trop de demandes aujourd'hui. Réessaie demain." : "Impossible pour le moment, réessaie dans un instant.";
    box.querySelectorAll("button").forEach(b => b.disabled = false); return;
  }
  flux = { obj: a.obj, code: d.code, joli: d.joli || d.code, lien: (alt ? lienKofi(false) : d.lien) || lienKofi(a.mensuel && !alt), t0: Date.now(), fini: false, alt: !!alt };
  copier(flux.joli, true); remplirSheet(); suivre();
}
async function copier(t, discret) {
  try { await navigator.clipboard.writeText(t); if (!discret) toast("Code copié"); }
  catch (e) { if (!discret) toast("Code : " + t); }
}
let suiviT = 0;
function suivre() {
  clearTimeout(suiviT);
  if (!flux || flux.fini || !sheetArt || sheetArt.obj !== flux.obj) return;
  if (Date.now() - flux.t0 > 30 * 60000) return;   // 30 min au plus ; « Retrouver mon paiement » reste possible
  suiviT = setTimeout(async () => {
    if (document.hidden) { suivre(); return; }
    const r = await sb("POST", "/rest/v1/rpc/don_etat", { p_code: flux && flux.code }, true, "return=representation");
    if (r.ok && r.data && r.data.etat === "paye" && flux) { await debloque(); return; }
    suivre();
  }, 4000);
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && flux && !flux.fini) { clearTimeout(suiviT); suiviT = setTimeout(suivre, 300); } });
async function debloque() {
  if (!flux) return; flux.fini = true;
  try { if (navigator.vibrate) navigator.vibrate([20, 60, 30]); } catch (e) {}
  const a = sheetArt;
  await rafraichir();
  if (a && a.kind === "theme") { appliquerTheme(a.id, true); }
  else if (a && (a.kind === "cadre" || a.kind === "bulle" || a.kind === "sonnerie")) { await mettreStyle(a.kind, a.obj, a); }
  toast(a && a.kind === "plus" ? "Bienvenue dans Aether+ !" : "Débloqué !");
  if (sheetArt) remplirSheet();
}
async function rafraichir() { await Promise.all([chargerAchats(), chargerBoutique(true)]); }
async function reclamer(email, b) {
  b.disabled = true; $("mSEtat").textContent = "Recherche de ton paiement…";
  const r = await sb("POST", "/rest/v1/rpc/don_reclamer", { p_email: String(email || "").trim() }, true, "return=representation");
  b.disabled = false;
  if (r.ok && r.data && r.data.trouves > 0) { $("mSEtat").textContent = ""; await debloque(); return; }
  const m = String((r.data && (r.data.message || r.data.hint)) || "");
  $("mSEtat").textContent = r.ok ? "Aucun paiement trouvé avec cette adresse pour l'instant. Ko-fi peut mettre une minute : réessaie un peu plus tard." : (m || "Impossible pour le moment, réessaie dans un instant.");
}
const _ouvrir = ouvrirArticle;
ouvrirArticle = function (kind, id) {
  const s = $("mSheet"), deja = !!sheetArt;
  _ouvrir(kind, id);
  if (s && !deja) { s.classList.add("bq-ouvre"); setTimeout(() => s.classList.remove("bq-ouvre"), 700); }
};
const _fermer = fermerArticle;
fermerArticle = function () { clearTimeout(suiviT); stopEcoute(); if (flux && flux.fini) flux = null; _fermer(); };

// ------------------------------------------------------------------------------------------------ Aether+
const AVANTAGES = [
  ["theme_orage", "Les 4 thèmes animés", "Orage, Brasier, Aurore boréale et Voie astrale"],
  ["nom_or", "Ton pseudo qui brille", "En or, aurore, cristal ou braise, partout dans l'appli"],
  ["cadre_plus", "La Couronne d'Aether", "Un anneau de lumière autour de ta photo"],
  ["badge_plus", "Le badge Aether+", "À côté de ton nom, chez tous tes amis"],
  ["bulle_plus", "Bulle et sonnerie Aether+", "La bulle prismatique et la fanfare d'Aether"],
  ["photo_cadre_or", "Le pack photo", "3 cadres et 3 filtres pour tes photos du jeu"],
  ["soutien", "Tu soutiens Aether", "Chaque mois, pour que le royaume grandisse"]];
function remplirPlus(riche) {
  $("mSVis").hidden = true;
  const h = NE("div", "bq-af af-plus bq-plus-h", '<span class="bq-af-t"><b class="bq-af-n">Aether+</b><span class="bq-af-d">' +
    (bq.plus ? "Actif" + (bq.plus_jusqua ? " jusqu'au " + jourFr(bq.plus_jusqua) : "") + ". Il se renouvelle à chaque paiement Ko-fi." : eur(prixDe(PLUS)) + " par mois, sans engagement. Tout reste ouvert jusqu'à la fin du mois payé.") +
    '</span></span><span class="bq-af-v" aria-hidden="true">' + avDeco("plus") + '<span class="bq-af-q"><span class="nm nm-or">' + vEsc(myName()) + '</span><span class="bdg bdg-plus">+</span></span></span>');
  const ul = NE("ul", "bq-liste");
  for (const [ic, t, s] of AVANTAGES) ul.append(ligne(ic, t, s));
  riche.append(h);
  if (bq.plus || admin()) {
    const l1 = NE("div", "ps-l"), c1 = NE("div", "bq-choix"); l1.innerHTML = "<small>La couleur de ton nom</small>";
    const aucun = NE("button", "pill"); aucun.type = "button"; aucun.textContent = "Normal"; aucun.setAttribute("aria-pressed", !monStyle("nom")); aucun.onclick = () => mettreStyle("nom", null);
    c1.append(aucun);
    for (const n of NOMS) { const b = NE("button", "pill"); b.type = "button"; b.innerHTML = '<span class="nm nm-' + n.id + '">' + vEsc(n.nom) + "</span>"; b.setAttribute("aria-pressed", monStyle("nom") === n.obj); b.onclick = () => mettreStyle("nom", n.obj); c1.append(b); }
    l1.append(c1);
    const l2 = NE("div", "ps-l"), c2 = NE("div", "bq-choix"); l2.innerHTML = "<small>Raccourcis</small>";
    const t = (lab, on, fn) => { const b = NE("button", "pill"); b.type = "button"; b.textContent = lab; b.setAttribute("aria-pressed", on); b.onclick = fn; return b; };
    c2.append(t("Couronne d'Aether", monStyle("cadre") === "cadre_plus", () => mettreStyle("cadre", monStyle("cadre") === "cadre_plus" ? null : "cadre_plus")),
      t("Bulle Aether+", monStyle("bulle") === "bulle_plus", () => mettreStyle("bulle", monStyle("bulle") === "bulle_plus" ? null : "bulle_plus")),
      t("Fanfare", monStyle("sonnerie") === "sonnerie_plus", () => mettreStyle("sonnerie", monStyle("sonnerie") === "sonnerie_plus" ? null : "sonnerie_plus")),
      t("Thèmes animés", false, () => { fermerArticle(); choisirRayon("theme"); }));
    l2.append(c2); riche.append(l1, l2);
  }
  riche.append(ul);
  const box = $("mSBtns"); box.innerHTML = ""; const etat = $("mSEtat"); etat.textContent = "";
  const fermer = btn("Fermer", false, fermerArticle), off = l => { const b = btn(l, false, () => {}); b.disabled = true; return b; };
  if (bq.plus) {
    box.append(btn("Fermer", true, fermerArticle));
    etat.textContent = "Pour arrêter : sur Ko-fi, dans tes abonnements. Ko-fi ne prévient pas l'appli : tout reste ouvert jusqu'à la fin du mois payé, puis se referme.";
    return;
  }
  if (!sess) { box.append(fermer, btn("Se connecter", true, () => { fermerArticle(); showLogin(); })); return; }
  const a = sheetArt;
  remplirEuros(a, box, fermer, off, etat, flux && flux.obj === a.obj ? flux.alt : false);
  if (!flux || flux.obj !== a.obj) {
    const un = NE("button", "lien"); un.type = "button"; un.textContent = "Un seul mois, sans abonnement"; un.style.alignSelf = "center";
    un.onclick = () => demanderCode(a, true);
    if (lienKofi(false)) $("bqRiche").append(un);
  }
}

// ------------------------------------------------------------------------------------------------ décorations chez les autres
function vitDe(id) {
  if (sess && id === sess.id) return { plus: bq.plus, badges: bq.badges || [], cadre: monStyle("cadre"), bulle: monStyle("bulle"), nom: monStyle("nom") };
  return vit[id] || null;
}
function badgesHtml(v) {
  if (!v) return "";
  let s = "";
  if (v.plus) s += '<span class="bdg bdg-plus" title="Aether+" aria-label="Aether+">+</span>';
  if (v.badges && v.badges.indexOf("beta") >= 0) s += '<span class="bdg bdg-beta" title="Bêta testeur" aria-label="Bêta testeur">β</span>';
  return s;
}
function decorerNom(el, v) {
  if (!el || !v) return;
  if (v.nom) { const t = el.textContent; el.textContent = ""; const s = NE("span", "nm nm-" + v.nom.slice(4)); s.textContent = t; el.append(s); }
  const b = badgesHtml(v); if (b) el.insertAdjacentHTML("beforeend", b);
}
const _pic = pic;
pic = function (i) {
  const w = _pic(i);
  try {
    const id = i && i.id ? i.id : (sess && i && i.code && i.code === A.encode(look) ? sess.id : null);
    const v = id ? vitDe(id) : null;
    if (v && v.cadre) w.dataset.cad = v.cadre.slice(6);
  } catch (e) {}
  return w;
};
const _row = row;
row = function (i, actions, extra) { const r = _row(i, actions, extra); try { decorerNom(r.querySelector(".n"), vitDe(i.id)); } catch (e) {} return r; };
const _bubble = bubble;
bubble = function (m, mine, name, lv, full, auteur) {
  const f = _bubble(m, mine, name, lv, full, auteur);
  try {
    const el = f.firstChild, v = vitDe(auteur || m.auteur || (mine && sess ? sess.id : null));
    if (el && v) {
      if (v.bulle) el.classList.add("bul-" + v.bulle.slice(6));
      const q = el.querySelector(".a .qui");
      if (q) { const tn = [...q.childNodes].find(n => n.nodeType === 3); if (tn) { const s = NE("span"); s.textContent = tn.textContent; tn.replaceWith(s); decorerNom(s, v); } }
    }
  } catch (e) {}
  return f;
};
const _remplirFiche = remplirFiche;
remplirFiche = function () {
  _remplirFiche();
  try {
    const v = vitDe(ficheId); const n = $("fNom");
    if (n && v) { n.querySelectorAll(".bdg").forEach(x => x.remove()); decorerNom(n, v); }
  } catch (e) {}
};
const _openDM = openDM;
openDM = function (id) { _openDM(id); try { const v = vitDe(id); if (v) decorerNom($("dmName"), v); } catch (e) {} };
function decorerMoi() {
  try {
    const n = $("meName"); if (n && sess) { n.textContent = myName(); decorerNom(n, vitDe(sess.id)); }
    const w = $("whoName"); if (w && sess) { w.textContent = myName(); const v = vitDe(sess.id); if (v && v.nom) decorerNom(w, { nom: v.nom }); }
  } catch (e) {}
}
const _renderMe = renderMe;
renderMe = function () { _renderMe(); decorerMoi(); };
const _afterPoll = afterPoll;
afterPoll = function () { _afterPoll.apply(this, arguments); chargerVitrines(); };
const _chargerAchats = chargerAchats;
chargerAchats = async function () { const r = await _chargerAchats.apply(this, arguments); chargerBoutique(); return r; };

// ------------------------------------------------------------------------------------------------ sonneries (WebAudio, aucun fichier)
function son(a, t, f, d, v, o) {   // une note : o = { type, part: [[rapport, gain]], att, vib, filtre }
  o = o || {};
  const g = a.createGain(); let sortie = g;
  if (o.filtre) { const fl = a.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = o.filtre; fl.Q.value = .7; g.connect(fl); sortie = fl; }
  sortie.connect(a.destination);
  const att = o.att || .005;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att);
  if (o.tenu) { g.gain.setValueAtTime(v, t + d - .08); g.gain.linearRampToValueAtTime(0, t + d); }
  else g.gain.exponentialRampToValueAtTime(.0005, t + d);
  for (const [r, gp] of (o.part || [[1, 1]])) {
    const os = a.createOscillator(), go = a.createGain(); os.type = o.type || "sine"; os.frequency.value = f * r; go.gain.value = gp;
    if (o.vib) { const l = a.createOscillator(), lg = a.createGain(); l.frequency.value = 5.2; lg.gain.value = f * r * .006; l.connect(lg); lg.connect(os.frequency); l.start(t); l.stop(t + d + .05); toneNodes.add(l); }
    os.connect(go); go.connect(g); os.start(t); os.stop(t + d + .05); toneNodes.add(os); os.onended = () => toneNodes.delete(os);
  }
}
function bruit(a, t, d, v, fq) {
  const n = Math.floor(a.sampleRate * d), buf = a.createBuffer(1, n, a.sampleRate), ch = buf.getChannelData(0);
  for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain(); s.buffer = buf; bp.type = "bandpass"; bp.frequency.value = fq; bp.Q.value = 1.2;
  g.gain.value = v; s.connect(bp); bp.connect(g); g.connect(a.destination); s.start(t); toneNodes.add(s); s.onended = () => toneNodes.delete(s);
}
const CLOCHE = { part: [[1, 1], [2.01, .45], [2.76, .3], [5.4, .14]] }, HARPE = { type: "triangle", part: [[1, 1], [2, .25]] }, BOITE = { part: [[1, 1], [4.02, .18]] };
const SONS = {
  harpe: { periode: 2.6, jouer(a, t) { [523.3, 659.3, 784, 987.8, 1174.7, 987.8, 784].forEach((f, i) => son(a, t + i * .11, f, 1.1, .12, HARPE)); } },
  beffroi: { periode: 3.4, jouer(a, t) { [392, 523.3, 440, 349.2].forEach((f, i) => son(a, t + i * .5, f, 1.9, .14, CLOCHE)); } },
  boite: { periode: 3.0, jouer(a, t) { [[1568, 0], [1318.5, .2], [1174.7, .4], [1318.5, .6], [1568, .8], [1760, 1.1], [1568, 1.4], [1318.5, 1.8]].forEach(([f, d]) => son(a, t + d, f, .9, .09, BOITE)); } },
  flute: { periode: 2.8, jouer(a, t) { [[784, 0, .3], [880, .3, .3], [1046.5, .6, .45], [880, 1.05, .25], [784, 1.3, .25], [659.3, 1.55, .6]].forEach(([f, d, l]) => son(a, t + d, f, l, .1, { att: .05, tenu: true, vib: true })); } },
  tambour: { periode: 2.0, jouer(a, t) {
    const coup = (tt, v) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(130, tt); o.frequency.exponentialRampToValueAtTime(48, tt + .25);
      g.gain.setValueAtTime(v, tt); g.gain.exponentialRampToValueAtTime(.001, tt + .35); o.connect(g); g.connect(a.destination); o.start(tt); o.stop(tt + .4); toneNodes.add(o); o.onended = () => toneNodes.delete(o); };
    coup(t, .5); coup(t + .36, .4); bruit(a, t + .72, .09, .25, 2200); bruit(a, t + .9, .09, .25, 2200); coup(t + 1.08, .5); } },
  plus: { periode: 3.0, jouer(a, t) { const B = { type: "sawtooth", filtre: 2200, att: .03, tenu: true };
    [[523.3, 659.3, 784, 0, .22], [523.3, 659.3, 784, .26, .22], [659.3, 784, 1046.5, .55, .55], [784, 987.8, 1174.7, 1.2, .7]].forEach(([x, y, z, d, l]) => { son(a, t + d, x, l, .05, B); son(a, t + d, y, l, .04, B); son(a, t + d, z, l, .04, B); }); } }
};
const _tone = tone;
tone = function (kind) {
  const s = kind === "ring" ? monStyle("sonnerie") : null, R = s ? SONS[s.slice(9)] : null;
  if (!R) return _tone(kind);
  stopTones();
  const play = () => { const a = ac(); if (!a) return; R.jouer(a, a.currentTime + .05); };
  play(); toneT = setInterval(play, R.periode * 1000);
  if (navigator.vibrate) { const v = () => navigator.vibrate([450, 250, 450]); v(); vibT = setInterval(v, 2600); }
};
let ecouteB = null, ecouteT = 0;
function ecouter(a, b) {
  if (ecouteB === b) { stopEcoute(); return; }
  stopEcoute(); const R = SONS[a.id]; const ctx = ac(); if (!R || !ctx) return;
  R.jouer(ctx, ctx.currentTime + .05); ecouteB = b; b.innerHTML = SVG_STOP; b.setAttribute("aria-label", "Arrêter");
  ecouteT = setTimeout(stopEcoute, R.periode * 1000);
}
function stopEcoute() { clearTimeout(ecouteT); if (ecouteB) { ecouteB.innerHTML = SVG_PLAY; ecouteB.setAttribute("aria-label", "Écouter"); ecouteB = null; if (!toneT) for (const o of toneNodes) try { o.stop(); } catch (e) {} } }

// ------------------------------------------------------------------------------------------------ atelier photo (cadres et filtres)
(function () {
  if ($("psSheet")) return;
  const v = NE("div", "sheet-v dim"); v.id = "psVoile"; v.hidden = true;
  const s = NE("div", "sheet ban-sheet"); s.id = "psSheet"; s.hidden = true; s.setAttribute("role", "dialog"); s.setAttribute("aria-modal", "true"); s.setAttribute("aria-labelledby", "psTitre");
  s.innerHTML = '<div class="grab" aria-hidden="true"></div><div class="s-h"><h2 id="psTitre">Ta photo</h2></div><canvas class="ps-cv" id="psCv" aria-label="Aperçu de ta photo"></canvas>' +
    '<div class="ps-l"><small>Cadre</small><div class="chips" id="psCadres"></div></div><div class="ps-l"><small>Filtre</small><div class="chips" id="psFiltres"></div></div>' +
    '<p class="note" id="psEtat" aria-live="polite"></p><div class="s-row" id="psBtns"></div>';
  document.body.append(v, s);
  v.addEventListener("click", fermerStudio);
  try { glisserPourFermer(s, fermerStudio, ".ps-l"); } catch (e) {}
  document.addEventListener("keydown", e => { if (e.key === "Escape" && studio) fermerStudio(); });
})();
let studio = null;   // { ph, url, img, cadre, filtre }
async function ouvrirStudio(ph, url) {
  if (!url) return;
  studio = { ph, url, img: null, cadre: "", filtre: "" };
  $("psEtat").textContent = "Ta photo arrive…"; montrerSheet("psSheet", "psVoile"); chipsStudio();
  const bx = $("psBtns"); bx.innerHTML = ""; bx.append(btn("Fermer", false, fermerStudio), btn("Enregistrer", true, enregistrerStudio));
  try {
    const r = await fetch(url); if (!r.ok) throw new Error("http " + r.status);
    const blob = await r.blob(); const img = await createImageBitmap(blob);
    if (!studio || studio.url !== url) return;
    studio.img = img; studio.blob = blob; $("psEtat").textContent = ""; dessinerStudio(true);
  } catch (e) { $("psEtat").textContent = "Impossible d'ouvrir la photo pour le moment."; }
}
function fermerStudio() { if (!studio) return; studio = null; cacherSheet("psSheet", "psVoile"); }
function chipsStudio() {
  const remplir = (id, L, cle) => {
    const c = $(id); c.innerHTML = "";
    for (const [o, n] of L) {
      const b = NE("button", "pill"); b.type = "button"; const libre = !o || aMoi(o);
      b.innerHTML = vEsc(n) + (libre ? "" : ' <span class="cad" aria-hidden="true">🔒</span>');
      b.setAttribute("aria-pressed", (studio && studio[cle]) === o);
      if (!libre) b.setAttribute("aria-label", n + " : à débloquer dans la boutique");
      b.onclick = () => {
        if (!libre) { toast(PLUS_INCLUS.has(o) ? "Dans le pack photo et dans Aether+" : "À débloquer dans la boutique"); return; }
        studio[cle] = o; chipsStudio(); dessinerStudio(true);
      };
      c.append(b);
    }
  };
  remplir("psCadres", PH_CADRES, "cadre"); remplir("psFiltres", PH_FILTRES, "filtre");
}
let dessinT = 0;
function dessinerStudio(apercuSeul) {
  if (!studio || !studio.img) return;
  cancelAnimationFrame(dessinT);
  dessinT = requestAnimationFrame(() => { const cv = $("psCv"); rendrePhoto(cv, studio.img, studio.cadre, studio.filtre, apercuSeul ? 1100 : 0); });
}
// rendu : la photo (filtrée) dans son cadre — même code pour l'aperçu (réduit) et l'enregistrement (pleine taille)
function rendrePhoto(cv, img, cadre, filtre, maxW) {
  let w = img.width, h = img.height; if (maxW && w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
  const u = Math.max(w, h) / 100;   // 1 % du grand côté
  const m = cadre === "photo_cadre_polaroid" ? [3.2 * u, 3.2 * u, 14 * u, 3.2 * u] : cadre ? [4.2 * u, 4.2 * u, 4.2 * u, 4.2 * u] : [0, 0, 0, 0];   // haut, droite, bas, gauche
  cv.width = Math.round(w + m[1] + m[3]); cv.height = Math.round(h + m[0] + m[2]);
  const c = cv.getContext("2d");
  c.clearRect(0, 0, cv.width, cv.height);
  if (cadre) fondCadre(c, cadre, cv.width, cv.height, m, u);
  c.drawImage(img, m[3], m[0], w, h);
  if (filtre) { const d = c.getImageData(m[3], m[0], w, h); FILTRES[filtre](d.data, w, h); c.putImageData(d, m[3], m[0]); }
  if (cadre) dessusCadre(c, cadre, cv.width, cv.height, m, u, w, h);
}
const cl = v => v < 0 ? 0 : v > 255 ? 255 : v;
const FILTRES = {
  photo_filtre_crepuscule(p) { for (let i = 0; i < p.length; i += 4) { const r = p[i], g = p[i + 1], b = p[i + 2]; p[i] = cl(r * 1.07 + 20); p[i + 1] = cl(g * .97 + 6); p[i + 2] = cl(b * .84 + 4); } },
  photo_filtre_givre(p) { for (let i = 0; i < p.length; i += 4) { const r = p[i], g = p[i + 1], b = p[i + 2], l = .3 * r + .59 * g + .11 * b; p[i] = cl((r * .7 + l * .3) * .94 + 8); p[i + 1] = cl((g * .7 + l * .3) + 12); p[i + 2] = cl((b * .7 + l * .3) * 1.08 + 26); } },
  photo_filtre_nuit(p, w, h) { const cx = w / 2, cy = h / 2, R = Math.hypot(cx, cy);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) { const k = 1 - .45 * Math.pow(Math.hypot(x - cx, y - cy) / R, 2); p[i] = cl(p[i] * .5 * k); p[i + 1] = cl((p[i + 1] * .66 + 6) * k); p[i + 2] = cl((p[i + 2] * .92 + 34) * k); } },
  photo_filtre_sepia(p) { for (let i = 0; i < p.length; i += 4) { const r = p[i], g = p[i + 1], b = p[i + 2]; p[i] = cl(r * .393 + g * .769 + b * .189); p[i + 1] = cl(r * .349 + g * .686 + b * .168); p[i + 2] = cl(r * .272 + g * .534 + b * .131); } }
};
function fondCadre(c, cadre, W, H, m, u) {
  if (cadre === "photo_cadre_or") { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#fff1b8"); g.addColorStop(.25, "#c9962e"); g.addColorStop(.5, "#fbe7a1"); g.addColorStop(.75, "#a8761f"); g.addColorStop(1, "#f6dc8c"); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  else if (cadre === "photo_cadre_polaroid") { c.fillStyle = "#f7f5ef"; c.fillRect(0, 0, W, H); }
  else if (cadre === "photo_cadre_vitrail") {
    c.fillStyle = "#16161c"; c.fillRect(0, 0, W, H);
    const cols = ["#2c63c9", "#c93a3a", "#e8b54a", "#2f9a5a", "#7a3fb0", "#3aa6c9"]; let k = 0; const t = m[0] * .78, pas = t * 1.6;
    const carreau = (x, y, cw, ch) => { c.fillStyle = cols[(k++ * 7) % cols.length]; c.globalAlpha = .92; c.fillRect(x + u * .25, y + u * .25, cw - u * .5, ch - u * .5); c.globalAlpha = 1; };
    for (let x = 0; x < W; x += pas) { carreau(x, (m[0] - t) / 2, Math.min(pas, W - x), t); carreau(x, H - m[2] + (m[2] - t) / 2, Math.min(pas, W - x), t); }
    for (let y = m[0]; y < H - m[2]; y += pas) { carreau((m[3] - t) / 2, y, t, Math.min(pas, H - m[2] - y)); carreau(W - m[1] + (m[1] - t) / 2, y, t, Math.min(pas, H - m[2] - y)); }
  }
  else if (cadre === "photo_cadre_bois") {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#8a5a2b"); g.addColorStop(.5, "#6e4220"); g.addColorStop(1, "#5a3418"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(40,20,6,.35)"; c.lineWidth = Math.max(1, u * .18);
    for (let i = 0; i < 26; i++) { const y0 = (i / 26) * H; c.beginPath(); for (let x = 0; x <= W; x += W / 40) c.lineTo(x, y0 + Math.sin(x / (W / 7) + i) * u * .7); c.stroke(); }
  }
}
function dessusCadre(c, cadre, W, H, m, u, w, h) {
  if (cadre === "photo_cadre_or") {
    c.strokeStyle = "#5a4210"; c.lineWidth = Math.max(1, u * .35); c.strokeRect(m[3] - u * .2, m[0] - u * .2, w + u * .4, h + u * .4);
    c.strokeStyle = "rgba(255,246,214,.75)"; c.lineWidth = Math.max(1, u * .2); c.strokeRect(u * 1.1, u * 1.1, W - u * 2.2, H - u * 2.2);
    c.fillStyle = "#fff6d6";
    for (const [x, y] of [[m[3] / 2, m[0] / 2], [W - m[1] / 2, m[0] / 2], [m[3] / 2, H - m[2] / 2], [W - m[1] / 2, H - m[2] / 2]]) { c.beginPath(); c.moveTo(x, y - u * 1.4); c.lineTo(x + u * 1.4, y); c.lineTo(x, y + u * 1.4); c.lineTo(x - u * 1.4, y); c.closePath(); c.fill(); }
  } else if (cadre === "photo_cadre_polaroid") {
    c.strokeStyle = "rgba(0,0,0,.08)"; c.lineWidth = Math.max(1, u * .12); c.strokeRect(m[3], m[0], w, h);
    c.fillStyle = "#4a4640"; c.font = "italic " + Math.round(u * 3.4) + "px Georgia,'Times New Roman',serif"; c.textBaseline = "middle";
    const d = studio && studio.ph ? datePhoto(studio.ph) : ""; c.fillText("Aether" + (d && d !== studio.ph ? " · " + d.split(" à ")[0] : ""), m[3] + u * 1.2, H - m[2] / 2);
  } else if (cadre === "photo_cadre_vitrail") {
    c.strokeStyle = "#16161c"; c.lineWidth = Math.max(1, u * .5); c.strokeRect(m[3], m[0], w, h);
  } else if (cadre === "photo_cadre_bois") {
    c.strokeStyle = "rgba(255,214,160,.35)"; c.lineWidth = Math.max(1, u * .25); c.strokeRect(u * .6, u * .6, W - u * 1.2, H - u * 1.2);
    c.strokeStyle = "#2e1a08"; c.lineWidth = Math.max(1, u * .45); c.strokeRect(m[3], m[0], w, h);
  }
}
async function enregistrerStudio() {
  if (!studio || !studio.img) return;
  const s = studio, bx = $("psBtns"); bx.querySelectorAll("button").forEach(b => b.disabled = true);
  try {
    let blob = s.blob;
    if (s.cadre || s.filtre) {
      $("psEtat").textContent = "Préparation…";
      const cv = document.createElement("canvas"); rendrePhoto(cv, s.img, s.cadre, s.filtre, 0);
      blob = await new Promise(r => cv.toBlob(r, "image/jpeg", .92));
    }
    const nom = (s.ph.split("/").pop() || "Aether.jpg").replace(/\.jpg$/i, "") + (s.cadre || s.filtre ? "_retouche" : "") + ".jpg";
    const f = new File([blob], nom, { type: "image/jpeg" });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: "Photo d'Aether" }); } catch (e) { if (e && e.name !== "AbortError") throw e; } }
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nom; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); toast("Photo enregistrée"); }
    $("psEtat").textContent = "";
  } catch (e) { $("psEtat").textContent = "Impossible de l'enregistrer pour le moment, réessaie dans un instant."; }
  bx.querySelectorAll("button").forEach(b => b.disabled = false);
}
const _remplirPhotos = remplirPhotos;
remplirPhotos = function () {
  _remplirPhotos();
  document.querySelectorAll("#phGrille .ban-t").forEach((b, k) => {
    const m = b.querySelector(".m"); if (m) m.textContent = "Ouvrir";
    b.setAttribute("aria-label", "Ouvrir la photo du " + datePhoto(phListe[k]));
    b.onclick = () => ouvrirStudio(phListe[k], phUrls[k]);
  });
};
(function () { const p = document.querySelector("#phSheet .sub"); if (p) p.textContent = "Touche une photo pour lui choisir un cadre et un filtre, puis l'enregistrer sur ton téléphone. Dans Aether : Menu › Carte › Photo › Album, puis « Envoyer à l'appli »."; })();

// ------------------------------------------------------------------------------------------------ passe royal : même paiement automatique
(function () {
  const pa = $("pAcheter"); if (!pa) return;
  pa.onclick = () => { if (!sess) { showLogin(); return; } ouvrirArticle("passe", "royal"); };
})();

// ------------------------------------------------------------------------------------------------ administration (Louis)
let adminListe = [], adminT = 0;
async function chargerAdmin() {
  if (!admin() || Date.now() - adminT < 20000) { majAdminCarte(); return; }
  adminT = Date.now();
  const r = await sb("POST", "/rest/v1/rpc/admin_paiements", {}, true, "return=representation");
  adminListe = r.ok && Array.isArray(r.data) ? r.data : [];
  majAdminCarte();
}
const NOMS_ART = () => {
  const m = { aether_plus: "Aether+ (1 mois)", pack_beta: "Pack Bêta testeur", passe_royal: "Passe royal", pack_photo: "Pack photo" };
  for (const L of [CADRES, BULLES, SONNERIES, JEU]) for (const a of L) if (a.eur) m[a.obj] = a.nom;
  for (const t of THEMES) if (t.don) m[t.obj] = "Thème " + t.nom;
  return m;
};
const ETATS = { credite: "crédité", non_relie: "à relier", insuffisant: "somme trop petite", devise: "autre monnaie", refuse: "refusé" };
function majAdminCarte() {
  const c = $("bqAdmin"); if (!c) return;
  c.hidden = !admin() || rayon === "passe"; if (c.hidden) return;
  const noms = NOMS_ART();
  c.innerHTML = '<div><h3>Paiements Ko-fi</h3><p class="note">Visible seulement par toi. Les paiements arrivent ici tout seuls ; ceux « à relier » attendent un joueur.</p></div>';
  const l = NE("div"); l.style.cssText = "display:flex;flex-direction:column;gap:8px";
  if (!adminListe.length) l.append(NE("p", "note", "Aucun paiement reçu pour l'instant."));
  for (const p of adminListe.slice(0, 30)) {
    const d = NE("div", "bq-pay");
    d.innerHTML = "<b>" + vEsc(p.pseudo || "(non relié)") + " · " + vEsc(noms[p.objet] || p.objet || "?") + "</b><span>" + vEsc(eur(p.montant || 0)) + "</span>" +
      '<small>' + new Date(p.recu_le).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) + (p.abonnement ? " · abonnement" : "") + (p.code ? " · code " + vEsc(p.code) : "") + '</small><small class="e-' + vEsc(p.etat) + '">' + vEsc(ETATS[p.etat] || p.etat) + "</small>";
    if (p.etat !== "credite") d.append(btn("Relier à un joueur", false, () => formAdmin(p)));
    l.append(d);
  }
  c.append(l, btn("Offrir un article", false, () => formAdmin(null)));
}
function formAdmin(p) {
  const c = $("bqAdmin"), f = NE("form", "bq-form"); c.querySelectorAll(".bq-form").forEach(x => x.remove());
  const noms = NOMS_ART();
  f.innerHTML = '<label class="field"><span>Pseudo du joueur</span><input name="ps" required maxlength="40" autocomplete="off" autocapitalize="off"></label><label class="field"><span>Article</span><select name="ob"></select></label>';
  const sel = f.querySelector("select");
  for (const o in noms) { const op = NE("option"); op.value = o; op.textContent = noms[o]; if (p && p.objet === o) op.selected = true; if (!p && o === "aether_plus") op.selected = true; sel.append(op); }
  const ok = btn(p ? "Relier et créditer" : "Offrir", true, () => {}); ok.type = "submit";
  f.append(ok, NE("p", "note", p ? "Le paiement sera relié à ce joueur (et son adresse Ko-fi aussi, pour les mois suivants)." : "Un cadeau : rien n'est payé."));
  f.onsubmit = async e => {
    e.preventDefault(); ok.disabled = true;
    const r = await sb("POST", "/rest/v1/rpc/admin_crediter", { p_pseudo: f.ps.value.trim(), p_objet: sel.value, p_paiement: p ? p.id : null }, true, "return=representation");
    ok.disabled = false;
    if (r.ok) { toast("Fait"); adminT = 0; chargerAdmin(); }
    else toast(String((r.data && r.data.message) || "Impossible"));
  };
  c.append(f); setTimeout(() => { try { f.ps.focus(); } catch (x) {} }, 50);
}

// ------------------------------------------------------------------------------------------------ démarrage
if (sess) chargerBoutique(true);
try { renderMarche(); } catch (e) {}
window.bq242 = { etat: () => ({ bq, bqOk, rayon, vit: Object.keys(vit).length, flux }), recharger: () => chargerBoutique(true) };
})();
