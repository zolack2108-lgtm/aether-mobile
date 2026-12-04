// =====================================================================================================================
// Aether Mobile — v242 : LA BOUTIQUE (Louis, 04/12 : « Aether+ … le pack bêta testeur … les apparences d'armes, seulement sur les
// armes et armures éligibles … fais aussi les autres idées … refais l'interface pour éviter de chercher partout, dans le même
// thème que Discord »).
// Un seul endroit pour tout ce qui se gagne (Lumes du jeu) et tout ce qui s'offre (euros, par Ko-fi) : Aether+ en tête, puis les
// rayons (packs, thèmes, décorations d'avatar, bulles, sonneries, photo, fonds, émojis, jeu, passe). Les achats en euros passent
// par un code collé dans le message Ko-fi : le serveur (boutique_v242.sql) le reconnaît et débloque tout seul.
// Aether+ : rien n'est « donné » — tout ce qu'il ouvre se referme à la fin du mois payé (Ko-fi ne prévient pas d'une résiliation).
// Chargé après le script principal : il en reprend les fonctions (sb, toast, btn, pic, bubble…) et en remplace quelques-unes.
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
  { id: "plus", obj: "sonnerie_plus", nom: "Fanfare d'Aether", plus: true, desc: "Les cuivres du palais annoncent ton appel. Réservée à Aether+." },
  { id: "harpe", obj: "sonnerie_harpe", nom: "Harpe du lac", eur: 0.99, desc: "Un arpège de harpe, clair comme l'eau du lac." },
  { id: "beffroi", obj: "sonnerie_beffroi", nom: "Beffroi", eur: 0.99, desc: "Les cloches de la tour sonnent quand on t'appelle." },
  { id: "boite", obj: "sonnerie_boite", nom: "Boîte à musique", eur: 0.99, desc: "Une petite mélodie de boîte à musique, toute en douceur." },
  { id: "flute", obj: "sonnerie_flute", nom: "Flûte des bergers", prix: 600, desc: "L'air des bergers des collines." },
  { id: "tambour", obj: "sonnerie_tambour", nom: "Tambour de guerre", prix: 900, desc: "Le tambour des gardes : impossible de le manquer." }];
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
/* ===== v242 : Boutique ===== */
:root{--prisme:linear-gradient(120deg,#6f5cff 0%,#3cc8ff 42%,#7dffb0 62%,#ffd27a 100%)}
section[data-tab="marche"] .seg.seg4,#mThemes{display:none!important}
.bq-hero{position:relative;overflow:hidden;display:grid;grid-template-columns:auto 1fr auto;gap:14px;align-items:center;width:100%;text-align:left;border:0;cursor:pointer;
  padding:18px 16px;border-radius:var(--r-l);color:#fff;background:#140f2e;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),var(--shadow);transition:transform .1s ease}
.bq-hero:active{transform:scale(.985)}
.bq-hero::before{content:"";position:absolute;inset:-40%;background:conic-gradient(from 0deg,#6f5cff,#3cc8ff,#7dffb0,#ffd27a,#ff7ac8,#6f5cff);opacity:.34;filter:blur(28px);animation:bq-tour 14s linear infinite}
.bq-hero::after{content:"";position:absolute;inset:0;background:radial-gradient(1px 1px at 18% 30%,#fff 50%,transparent 51%),radial-gradient(1.2px 1.2px at 72% 22%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 54% 78%,#fffa 50%,transparent 51%),radial-gradient(1.4px 1.4px at 88% 64%,#fff 50%,transparent 51%),linear-gradient(180deg,transparent,rgba(10,6,30,.45))}
.bq-hero>*{position:relative;z-index:1}
.bq-crest{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--prisme);box-shadow:0 6px 18px rgba(60,200,255,.35);color:#120a2e}
.bq-crest svg{width:30px;height:30px}
.bq-hero b{display:block;font-size:20px;letter-spacing:-.01em}
.bq-hero small{display:block;font-size:13.5px;line-height:1.35;color:#e6e2ff;margin-top:2px}
.bq-hero .bq-hp{font-weight:700;font-size:15px;white-space:nowrap;text-align:right}
.bq-hero .bq-hp small{font-weight:500;font-size:12px;color:#d6d0ff}
.bq-hero.actif .bq-hp{font-size:13px;padding:6px 10px;border-radius:var(--r-pill);background:rgba(255,255,255,.14)}
@keyframes bq-tour{to{transform:rotate(1turn)}}
.bq-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:2px -16px;padding:2px 16px 4px;scroll-snap-type:x proximity}
.bq-chips::-webkit-scrollbar{display:none}
.bq-chips .pill{flex:none;scroll-snap-align:start;white-space:nowrap}
.bq-sec{display:flex;flex-direction:column;gap:10px}
.bq-sec-h{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.bq-sec-h h2{font-size:17px;margin:0;letter-spacing:-.01em}
.bq-sec-h .lien{min-height:36px}
.bq-rang{display:grid;grid-auto-flow:column;grid-auto-columns:148px;gap:10px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px 6px;scroll-snap-type:x mandatory;scroll-padding:0 16px}
.bq-rang::-webkit-scrollbar{display:none}
.bq-rang>*{scroll-snap-align:start}
.bq-grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:10px}
.bq-art{position:relative;display:flex;flex-direction:column;gap:8px;padding:8px 8px 11px;border:0;border-radius:var(--r-l);background:var(--surface);
  box-shadow:inset 0 0 0 1px var(--edge),var(--shadow);color:var(--text);text-align:left;cursor:pointer;min-width:0;transition:transform .1s ease}
.bq-art:active{transform:scale(.97)}
.bq-art.on{box-shadow:inset 0 0 0 2px var(--accent),var(--shadow)}
.bq-art .bq-vis{position:relative;height:104px;border-radius:calc(var(--r-l) - 6px);overflow:hidden;background:var(--surface-2);display:grid;place-items:center}
.bq-art .bq-vis .mock{height:100%;width:100%}
.bq-art .bq-vis .fprev,.bq-art .bq-vis .eprev{height:100%;width:100%}
.bq-nom{font-weight:650;font-size:14.5px;line-height:1.25;padding:0 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bq-px{font-size:13px;color:var(--muted);padding:0 4px;display:flex;align-items:center;gap:5px;font-variant-numeric:tabular-nums;min-height:18px}
.bq-px.a{color:var(--ok)}.bq-px.u{color:var(--accent);font-weight:650}.bq-px.p{color:#b9adff;font-weight:600}
.bq-tag{position:absolute;top:12px;left:12px;z-index:2;font-size:10px;font-weight:750;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--r-pill);color:#120a2e;background:var(--prisme)}
.bq-tag.anim{background:var(--accent-soft);color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent-line)}
.bq-tag.bientot{background:var(--surface-3);color:var(--muted);box-shadow:inset 0 0 0 1px var(--line)}
.bq-plusmini{display:inline-grid;place-items:center;width:16px;height:16px;border-radius:5px;background:var(--prisme);color:#120a2e;font-weight:800;font-size:12px;line-height:1}
/* aperçus */
.bq-pv-av{display:grid;place-items:center;width:100%;height:100%;background:radial-gradient(circle at 50% 40%,var(--surface-3),var(--surface-2))}
.bq-pv-av .av{width:70px;height:70px}
.bq-pv-bul{display:flex;flex-direction:column;justify-content:center;gap:6px;width:100%;height:100%;padding:10px;box-sizing:border-box}
.bq-pv-bul .msg{max-width:100%;font-size:12.5px;padding:7px 10px}
.bq-pv-bul .msg .a{font-size:10.5px}
.bq-pv-son{display:grid;place-items:center;width:100%;height:100%;background:radial-gradient(circle at 50% 50%,var(--surface-3),var(--surface-2))}
.bq-onde{display:flex;align-items:center;gap:4px;height:46px}
.bq-onde i{display:block;width:6px;border-radius:3px;background:var(--accent);height:30%;animation:bq-onde 1.1s ease-in-out infinite}
.bq-onde i:nth-child(2){animation-delay:-.2s}.bq-onde i:nth-child(3){animation-delay:-.4s}.bq-onde i:nth-child(4){animation-delay:-.6s}.bq-onde i:nth-child(5){animation-delay:-.8s}
.bq-onde.plus i{background:var(--prisme)}
@keyframes bq-onde{0%,100%{height:22%}50%{height:96%}}
.bq-pv-nom{font-weight:750;font-size:19px;letter-spacing:-.01em;padding:0 8px;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.bq-pv-photo{width:100%;height:100%;display:grid;place-items:center;background:var(--surface-2)}
.bq-pv-photo .ph{position:relative;width:78%;aspect-ratio:16/10;background-size:cover;background-position:center;box-sizing:border-box}
.bq-pv-photo .ph[data-c="photo_cadre_or"]{border:5px solid #d9ae4f;box-shadow:inset 0 0 0 1px #5a4210,0 0 0 1px #fff1b8}
.bq-pv-photo .ph[data-c="photo_cadre_polaroid"]{border:5px solid #f7f5ef;border-bottom-width:16px;box-shadow:0 4px 10px rgba(0,0,0,.35)}
.bq-pv-photo .ph[data-c="photo_cadre_vitrail"]{border:6px solid transparent;border-image:repeating-linear-gradient(45deg,#2c63c9 0 6px,#c93a3a 6px 12px,#e8b54a 12px 18px,#2f9a5a 18px 24px,#1a1a22 24px 26px) 6}
.bq-pv-photo .ph[data-c="photo_cadre_bois"]{border:6px solid #7a4a22;box-shadow:inset 0 0 0 1px #3a220e,0 0 0 1px #a8703a}
.bq-pv-photo .ph[data-f="photo_filtre_crepuscule"]{filter:sepia(.25) saturate(1.3) hue-rotate(-12deg) brightness(1.04)}
.bq-pv-photo .ph[data-f="photo_filtre_givre"]{filter:saturate(.7) hue-rotate(12deg) brightness(1.12)}
.bq-pv-photo .ph[data-f="photo_filtre_nuit"]{filter:brightness(.62) saturate(.8) hue-rotate(20deg)}
.bq-pv-photo .ph[data-f="photo_filtre_sepia"]{filter:sepia(.85) contrast(1.05)}
.bq-pv-pack{position:relative;width:100%;height:100%;display:grid;place-items:center;background:radial-gradient(circle at 50% 30%,#2a3a7a,#0b1028 70%)}
.bq-pv-pack .sceau{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font:800 30px/1 Cinzel,serif;color:#1b1406;
  background:radial-gradient(circle at 35% 30%,#fff3c9,#e8c46a 45%,#b98a35);box-shadow:0 0 0 3px #0b1028,0 0 0 5px #e8c46a,0 8px 22px rgba(232,196,106,.35)}
.bq-pv-pack.photo{background:radial-gradient(circle at 50% 30%,#3a2a6a,#120a2e 70%)}
.bq-pv-jeu{width:100%;height:100%;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,var(--surface-3),var(--surface-2))}
.bq-pv-jeu svg{width:70px;height:70px}
.bq-pv-plus{width:100%;height:100%;display:grid;place-items:center;background:#140f2e}
/* fiche */
#mSheet{max-height:min(92vh,880px);max-height:min(92dvh,880px)}
.bq-riche{display:flex;flex-direction:column;gap:12px;flex:1 1 auto;min-height:0;overflow-y:auto;touch-action:pan-y;overscroll-behavior:contain;margin:0 -20px;padding:0 20px}
.bq-sec-h .lien,.bq-riche .lien,.bq-admin .lien{color:var(--accent)}
.bq-riche:empty{display:none}
.bq-code{display:grid;grid-template-columns:1fr auto;gap:4px 12px;align-items:center;padding:12px 14px;border-radius:var(--r-m);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--accent-line)}
.bq-code small{grid-column:1/-1;color:var(--muted);font-size:12.5px}
.bq-code b{font:600 24px/1.1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.06em;color:var(--accent)}
.bq-code .btn{min-height:38px;padding:0 14px;font-size:14px}
.bq-etapes{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:5px;font-size:14px;line-height:1.4;color:var(--text)}
.bq-attente{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--muted)}
.bq-spin{width:16px;height:16px;border-radius:50%;border:2px solid var(--line-2);border-top-color:var(--accent);animation:bq-tour .9s linear infinite;flex:none}
.bq-ok{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:var(--r-m);background:color-mix(in srgb,var(--ok) 14%,var(--surface-2));color:var(--text);font-weight:600}
.bq-rec{display:flex;flex-direction:column;gap:8px}
.bq-rec .btn{align-self:flex-start}
.bq-liste{display:flex;flex-direction:column;gap:8px;margin:0;padding:0;list-style:none}
.bq-liste li{display:grid;grid-template-columns:36px 1fr;gap:10px;align-items:center;font-size:14px;line-height:1.35}
.bq-liste .ic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--edge);font-size:17px}
.bq-liste .ic svg{width:20px;height:20px}
.bq-liste small{display:block;color:var(--muted);font-size:12.5px}
.bq-choix{display:flex;gap:8px;flex-wrap:wrap}
.bq-choix .pill{display:inline-flex;align-items:center;gap:6px}
.bq-grand{display:grid;place-items:center;min-height:150px;border-radius:var(--r-l);overflow:hidden;background:var(--surface-2)}
.bq-grand>div{width:100%;height:100%;min-height:150px}
.bq-grand .av{width:118px;height:118px}
.bq-grand .bq-pv-bul{max-width:300px}
.bq-grand .bq-pv-bul .msg{font-size:14.5px;padding:9px 12px}
.bq-grand .bq-pv-photo .ph{width:84%}
.bq-play{width:64px;height:64px;border-radius:50%;border:0;display:grid;place-items:center;background:var(--accent-grad);color:var(--on-accent);cursor:pointer;box-shadow:0 6px 18px color-mix(in srgb,var(--accent) 30%,transparent)}
.bq-play svg{width:26px;height:26px}
.bq-plus-h{position:relative;overflow:hidden;border-radius:var(--r-l);padding:16px;color:#fff;background:#140f2e;display:grid;grid-template-columns:auto 1fr;gap:2px 14px;align-items:center;flex:none}
.bq-plus-h .bq-crest{grid-row:1/3}
.bq-plus-h::before{content:"";position:absolute;inset:-40%;background:conic-gradient(from 0deg,#6f5cff,#3cc8ff,#7dffb0,#ffd27a,#ff7ac8,#6f5cff);opacity:.38;filter:blur(30px);animation:bq-tour 14s linear infinite}
.bq-plus-h>*{position:relative}
.bq-plus-h b{font-size:26px;letter-spacing:-.02em}
.bq-plus-h small{color:#e6e2ff;font-size:14px}
.bq-admin h3{margin:0;font-size:16px}
.bq-pay{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:10px 12px;border-radius:var(--r-m);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--edge);font-size:13.5px}
.bq-pay b{font-weight:650}.bq-pay small{color:var(--muted)}
.bq-pay .e-credite{color:var(--ok)}.bq-pay .e-non_relie,.bq-pay .e-insuffisant,.bq-pay .e-devise,.bq-pay .e-refuse{color:var(--warn)}
.bq-pay .btn{grid-column:1/-1;justify-self:start;min-height:34px;font-size:13px;padding:0 12px}
.bq-form{display:flex;flex-direction:column;gap:8px}
.bq-form input,.bq-form select{min-height:44px;border-radius:var(--r-m);border:0;background:var(--surface-2);color:var(--text);box-shadow:inset 0 0 0 1px var(--line);padding:0 12px;font:inherit;font-size:15px}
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
@keyframes bq-nom{to{background-position:-200% 0}}
.bdg{display:inline-grid;place-items:center;vertical-align:middle;min-width:17px;height:17px;padding:0 4px;margin-left:5px;border-radius:6px;font:800 11px/1 system-ui,sans-serif;box-sizing:border-box;flex:none}
.bdg-plus{background:var(--prisme);color:#120a2e}
.bdg-beta{background:#1b2a5c;color:#f1cf7a;box-shadow:inset 0 0 0 1px #b98a35;font-family:Cinzel,serif}
/* bulles */
.msg.bul-plus{background:linear-gradient(var(--surface-3),var(--surface-3)) padding-box,var(--prisme) border-box;border:1.5px solid transparent}
.msg.bul-beta{background:linear-gradient(160deg,#1b2a5c,#111a3a);color:#f5e6b8;box-shadow:inset 0 0 0 1px #b98a35}
.msg.bul-beta .a{color:#f1cf7a}
.msg.bul-cristal{background:linear-gradient(135deg,rgba(124,196,255,.24),rgba(255,255,255,.05)),var(--surface-3);box-shadow:inset 0 0 0 1px rgba(160,220,255,.55),0 0 14px rgba(124,196,255,.16)}
.msg.bul-braise{background:linear-gradient(160deg,#4a1708,#2a0d06);color:#ffe8d6;box-shadow:inset 0 0 0 1px rgba(255,138,61,.45),0 0 12px rgba(255,106,61,.14)}
.msg.bul-braise .a{color:#ffb37a}
.msg.bul-aurore{background:linear-gradient(120deg,#123a33,#2a1d4a);color:#eafff6;box-shadow:inset 0 0 0 1px rgba(95,240,176,.42)}
.msg.bul-aurore .a{color:#8ff5c8}
.msg.bul-parchemin{background:linear-gradient(180deg,#f3e3bf,#e3cb95);color:#3a2a12;box-shadow:inset 0 0 0 1px #b08a4a}
.msg.bul-parchemin .a,.msg.bul-parchemin time{color:#7a4a12}
.msg.bul-feuille{background:linear-gradient(160deg,#2f5f2a,#1d3f1c);color:#effbe9;box-shadow:inset 0 0 0 1px rgba(111,191,90,.45)}
.msg.bul-feuille .a{color:#b8f0a0}
.msg[class*="bul-"] time{opacity:.85}
/* atelier photo */
.ps-cv{width:100%;max-height:46vh;object-fit:contain;border-radius:var(--r-m);background:var(--surface-2);display:block}
.ps-l{display:flex;flex-direction:column;gap:6px}
.ps-l small{color:var(--muted);font-size:12.5px}
.ps-l .chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -18px;padding:0 18px}
.ps-l .pill{flex:none}
.pill .cad{font-size:12px;opacity:.7}
@media (prefers-reduced-motion:reduce){.bq-hero::before,.bq-plus-h::before,.av[data-cad]::after,.av[data-cad]::before,.nm,.bq-onde i,.bq-spin{animation:none!important}}
@media (prefers-reduced-transparency:reduce){.bq-hero::before,.bq-plus-h::before{filter:none;opacity:.2}}
@media (min-width:600px){.bq-rang{grid-auto-columns:168px}}
`;
const st = document.createElement("style"); st.id = "bqCss"; document.head.append(st);

// ------------------------------------------------------------------------------------------------ la page
const CREST = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2.5 27.5 9v14L16 29.5 4.5 23V9z" fill="none" stroke="#120a2e" stroke-width="2.2" stroke-linejoin="round"/><path d="M16 9.5v13M9.5 16h13" stroke="#120a2e" stroke-width="3" stroke-linecap="round"/></svg>';
const sec = document.querySelector('section[data-tab="marche"]');
const RAYONS = [["tout", "Tout"], ["pack", "Packs"], ["theme", "Thèmes"], ["cadre", "Décorations"], ["bulle", "Bulles"], ["sonnerie", "Sonneries"], ["photo", "Photo"],
  ["fond", "Fonds"], ["emo", "Émojis"], ["jeu", "Dans le jeu"], ["passe", "Passe"]];
if (sec) {
  const h = sec.querySelector(".page-h");
  if (h) h.innerHTML = '<h1>Boutique</h1><p class="sub">Tout ce qui se gagne avec tes Lumes et tout ce qui soutient Aether, au même endroit.</p>';
  const hero = NE("button", "bq-hero"); hero.type = "button"; hero.id = "bqHero";
  hero.innerHTML = '<span class="bq-crest">' + CREST + '</span><span><b>Aether+</b><small>Thèmes animés, pseudo qui brille, couronne autour de ta photo…</small></span><span class="bq-hp" id="bqHeroP"></span>';
  hero.onclick = () => ouvrirArticle("plus", "plus");
  const chips = NE("div", "bq-chips"); chips.id = "bqChips"; chips.setAttribute("role", "tablist"); chips.setAttribute("aria-label", "Rayons de la boutique");
  for (const [v, l] of RAYONS) { const b = NE("button", "pill"); b.type = "button"; b.setAttribute("role", "tab"); b.dataset.bq = v; b.textContent = l; b.onclick = () => choisirRayon(v); chips.append(b); }
  const corps = NE("div"); corps.id = "bqCorps"; corps.style.cssText = "display:flex;flex-direction:column;gap:22px";
  const ad = NE("div", "card bq-admin"); ad.id = "bqAdmin"; ad.hidden = true;
  const bourse = sec.querySelector(".card.bourse");
  (bourse || h).after(hero); hero.after(chips); chips.after(corps);
  const info = $("mInfo"); if (info) info.after(ad); else sec.append(ad);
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
function etatArticle(a) {   // ce qu'affiche la carte sous le nom
  if (a.kind === "emo") { const o = aMoi(a.obj); return o ? { t: a.prix ? "Dans ton jeu" : "Offert à tous", c: "a", own: true } : { t: a.prix ? LUME + fmtL(a.prix) : "Offert", c: "", own: false }; }
  const own = a.kind === "plus" ? bq.plus : a.kind === "passe" ? !!(passe && passe.premium) : a.kind === "photo" && a.contenu ? a.contenu.every(aMoi) && (achete(a.obj) || bq.plus || admin()) : aMoi(a.obj);
  const on = actif(a);
  if (on) return { t: a.kind === "theme" ? "Utilisé" : "Utilisée", c: "u", own };
  if (own) return { t: bqInclus(a.obj) && !achete(a.obj) ? "Avec ton Aether+" : "À toi", c: "a", own };
  if (a.plus && !a.eur && !a.prix) return { t: '<span class="bq-plusmini">+</span> Aether+', c: "p", own };
  if (a.pack && !a.eur && !a.prix) return { t: "Dans le pack", c: "", own };
  const p = prixDe(a);
  if (p != null) { if (!enVente(a)) return { t: finVente(a) ? "Plus en vente" : "Bientôt · " + eur(p), c: "", own }; return { t: eur(p) + (a.mensuel ? " / mois" : ""), c: "", own }; }
  if (a.prix) return { t: LUME + fmtL(a.prix), c: "", own };
  return { t: "Offert", c: "", own };
}

// aperçus
const PAYSAGE = "url(\"data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 100'><defs><linearGradient id='c' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#5b8fd8'/><stop offset='.65' stop-color='#f4c58a'/><stop offset='1' stop-color='#e88a5a'/></linearGradient></defs><rect width='160' height='100' fill='url(#c)'/><circle cx='118' cy='58' r='12' fill='#fff2c8' opacity='.9'/><path d='M0 70 30 48 52 62 80 38 112 64 136 52 160 66V100H0z' fill='#4a5a8a'/><path d='M0 82 26 70 58 80 92 66 126 80 160 72V100H0z' fill='#2c3d5c'/><path d='M66 66V50h4v-6h3v6h6v-10h3v-5h3v5h3v10h4v16z' fill='#1c2742'/></svg>") + "\")";
st.textContent = CSS + ".bq-pv-photo .ph{background-image:" + PAYSAGE + "}";
function monPortrait() { try { return portrait(A.encode(look)); } catch (e) { return null; } }
function avDeco(cad, src) {
  const s = src === undefined ? monPortrait() : src;
  return '<span class="av' + (s ? "" : " ph") + '"' + (cad ? ' data-cad="' + cad + '"' : "") + '>' + (s ? '<img alt="" src="' + s + '">' : "") + '</span>';
}
function bulleDemo(cls, txt) { return '<div class="bq-pv-bul"><div class="msg ' + cls + '"><div class="a">' + vEsc(myName()) + '</div><div>' + txt + '</div></div></div>'; }
function iconeJeu(a) {
  const [c1, c2, c3] = a.c || ["#cfd6e6", "#7d8db0", "#fff"];
  if (a.k === "arme") return '<svg viewBox="0 0 64 64"><defs><linearGradient id="g' + a.id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c3 + '"/><stop offset=".5" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + c1 + '"/></linearGradient></defs><path d="M46 6h12v12L28 48l-12-12z" fill="url(#g' + a.id + ')" stroke="' + c1 + '" stroke-width="1.5"/><path d="M14 38l12 12-5 5-12-12z" fill="#3a2a1a"/><path d="M10 50l4 4-6 6-4-4z" fill="' + c2 + '"/><path d="M49 9 25 33" stroke="' + c3 + '" stroke-width="1.6" opacity=".8"/></svg>';
  if (a.k === "armure") return '<svg viewBox="0 0 64 64"><defs><linearGradient id="g' + a.id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c3 + '"/><stop offset=".55" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + c1 + '"/></linearGradient></defs><path d="M20 8h24l10 8-4 12-6-4v32H20V24l-6 4-4-12z" fill="url(#g' + a.id + ')" stroke="' + c1 + '" stroke-width="1.5" stroke-linejoin="round"/><path d="M32 12v40M24 30h16M24 40h16" stroke="' + c1 + '" stroke-width="1.4" opacity=".7"/></svg>';
  return '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="#e8c46a" stroke="#8a6312" stroke-width="2.5"/><circle cx="32" cy="32" r="15" fill="none" stroke="#fff3c9" stroke-width="1.5" opacity=".8"/><path d="M26 40V24h8a5 5 0 0 1 0 10h-8" fill="none" stroke="#5a3f08" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
const _apercu = apercu;
apercu = function (a, grand) {
  const k = a.kind;
  if (k === "cadre") return '<div class="bq-pv-av">' + avDeco(a.id) + '</div>';
  if (k === "bulle") return bulleDemo("bul-" + a.id, grand ? "On se retrouve au hall ce soir ? Je garde une place près de la fontaine." : "Rendez-vous au hall !");
  if (k === "sonnerie") return '<div class="bq-pv-son"><span class="bq-onde' + (a.plus ? " plus" : "") + '" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></div>';
  if (k === "nom") return '<div class="bq-pv-son"><span class="bq-pv-nom nm nm-' + a.id + '">' + vEsc(myName()) + '</span></div>';
  if (k === "photo") { const c = a.contenu ? "photo_cadre_or" : a.obj.startsWith("photo_cadre") ? a.obj : "", f = a.contenu ? "photo_filtre_crepuscule" : a.obj.startsWith("photo_filtre") ? a.obj : "";
    return '<div class="bq-pv-photo"><span class="ph" data-c="' + c + '" data-f="' + f + '"></span></div>'; }
  if (k === "pack") return '<div class="bq-pv-pack"><span class="sceau">β</span></div>';
  if (k === "jeu") return '<div class="bq-pv-jeu">' + iconeJeu(a) + '</div>';
  if (k === "plus") return '<div class="bq-pv-plus"><span class="bq-crest">' + CREST + '</span></div>';
  if (k === "passe") return '<div class="bq-pv-pack"><span class="sceau" style="font-size:24px">♛</span></div>';
  return _apercu(a, grand);
};
function carte(a) {
  const b = NE("button", "bq-art"); b.type = "button";
  const e = etatArticle(a), on = a.kind !== "emo" && actif(a);
  if (on) b.classList.add("on");
  let tag = "";
  if (a.kind === "theme" && a.anim) tag = '<span class="bq-tag anim">animé</span>';
  else if (a.soon && !enVente(a)) tag = '<span class="bq-tag bientot">bientôt</span>';
  else if (a.plus && !a.eur && !a.prix) tag = '<span class="bq-tag">Aether+</span>';
  b.innerHTML = tag + '<div class="bq-vis">' + apercu(a, false) + '</div><div class="bq-nom">' + vEsc(a.nom) + '</div><div class="bq-px ' + e.c + '">' + e.t + '</div>';
  b.setAttribute("aria-label", a.nom + ", " + String(e.t).replace(/<[^>]+>/g, "").trim());
  b.onclick = () => ouvrirArticle(a.kind, a.id);
  return b;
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
const SECTIONS = [["pack", "À la une"], ["theme", "Thèmes de l'appli"], ["cadre", "Décorations d'avatar"], ["bulle", "Bulles de discussion"], ["sonnerie", "Sonneries d'appel"],
  ["photo", "Photo du jeu"], ["fond", "Fonds de photo"], ["emo", "Émojis du jeu"], ["jeu", "Dans le jeu"]];
const AIDE = { theme: "Touche un thème pour l'essayer : toute l'appli change derrière la fiche.", fond: "Le fond se voit derrière ta photo, partout dans l'appli.",
  emo: "Dans le jeu : Menu → Amis → Émojis.", cadre: "Ta décoration se voit autour de ta photo, chez tous tes amis.", bulle: "Ta bulle habille tes messages dans Général et en privé.",
  sonnerie: "La sonnerie que tu entends quand un ami t'appelle.", photo: "Dans tes photos du jeu : touche une photo pour choisir un cadre et un filtre.",
  jeu: "Les apparences ne changent que l'allure : jamais les dégâts ni la protection. Seules les armes et armures éligibles peuvent les porter.", pack: "" };

renderMarche = function () {
  const corps = $("bqCorps"); if (!corps || !jourPret) return;
  const so = solde();
  $("mLumes").textContent = so == null ? "—" : fmtL(so);
  const att = lumesConnues() ? enAttente() : 0;
  $("mNote").textContent = !sess ? "Connecte-toi avec ton compte Aether pour voir ta bourse." : so == null ? "Ta bourse apparaîtra après ta première partie."
    : (att ? fmtL(att) + " Lumes seront retirées de ta bourse à ta prochaine partie." : "À jour à chaque partie.");
  const hl = $("hLumesN"); if (hl) hl.textContent = so == null ? "—" : fmtL(so);
  // Aether+
  const hero = $("bqHero"), hp = $("bqHeroP");
  if (hero && hp) {
    hero.classList.toggle("actif", !!bq.plus);
    hp.innerHTML = bq.plus ? "Actif ✓" : eur(prixDe(PLUS)) + "<small>par mois</small>";
    hero.setAttribute("aria-label", bq.plus ? "Aether+ : actif. Ouvrir" : "Aether+ : " + eur(prixDe(PLUS)) + " par mois. Découvrir");
  }
  document.querySelectorAll("#bqChips [data-bq]").forEach(b => b.setAttribute("aria-pressed", b.dataset.bq === rayon));
  const enPasse = rayon === "passe";
  $("mPasse").hidden = !enPasse; corps.hidden = enPasse;
  if (enPasse) { $("mInfo").textContent = ""; renderPasse(); return; }
  corps.innerHTML = "";
  if (rayon === "tout") {
    for (const [r, titre] of SECTIONS) {
      const L = listeDe(r); if (!L.length) continue;
      const s = NE("section", "bq-sec"), hd = NE("div", "bq-sec-h"); hd.innerHTML = "<h2>" + titre + "</h2>";
      const voir = NE("button", "lien"); voir.type = "button"; voir.textContent = "Tout voir"; voir.onclick = () => choisirRayon(r === "pack" ? "pack" : r);
      hd.append(voir); const rg = NE("div", "bq-rang"); for (const a of L) rg.append(carte(a));
      s.append(hd, rg); corps.append(s);
    }
    $("mInfo").textContent = "Rien ici ne rend plus fort en combat : seulement ton style, et le soutien au jeu.";
  } else {
    const L = listeDe(rayon), g = NE("div", "bq-grille");
    for (const a of L) g.append(carte(a));
    if (rayon === "theme") { const c = carte(Object.assign({}, PLUS)); g.prepend(c); }
    corps.append(g);
    $("mInfo").textContent = AIDE[rayon] || "";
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
  if (!nouveau && !(bqInclus(a.obj) && !achete(a.obj))) { _remplir(); return; }
  const vis = $("mSVis"), k = a.kind;
  vis.hidden = k === "theme";
  if (!vis.hidden) {
    vis.innerHTML = '<div class="bq-grand">' + apercu(a, true) + '</div>';
    if (k === "sonnerie") { const g = vis.querySelector(".bq-grand"); g.innerHTML = ""; const pb = NE("button", "bq-play"); pb.type = "button"; pb.setAttribute("aria-label", "Écouter « " + a.nom + " »");
      pb.innerHTML = SVG_PLAY; pb.onclick = () => ecouter(a, pb); g.append(pb); }
  }
  $("mSNom").textContent = a.nom;
  const p = prixDe(a);
  $("mSPrix").innerHTML = k === "plus" ? eur(prixDe(a)) + " / mois" : p != null ? eur(p) : a.prix ? fmtL(a.prix) + " Lumes" : a.plus ? '<span class="bq-plusmini">+</span> Aether+' : a.pack ? "Pack Bêta" : "Offert";
  $("mSDesc").textContent = a.desc || "";
  if (k === "plus") return remplirPlus(riche);
  if (k === "pack") { const ul = NE("ul", "bq-liste"); for (const [o, t] of a.contenu) ul.append(ligne(o, t)); riche.append(ul); }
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
function ligne(o, t) {
  const li = NE("li"); let ic = "✨";
  if (o === "badge_beta") ic = '<span class="bdg bdg-beta" style="margin:0">β</span>';
  else if (o.startsWith("cadre_")) ic = avDeco(o.slice(6)).replace('class="av', 'style="width:30px;height:30px" class="av');
  else if (o.startsWith("bulle_")) ic = "💬"; else if (o.startsWith("titre:")) ic = "📜"; else if (o.startsWith("cape:")) ic = "🧥";
  else if (o.startsWith("photo_cadre")) ic = "🖼️"; else if (o.startsWith("photo_filtre")) ic = "🎨";
  li.innerHTML = '<span class="ic">' + ic + '</span><span>' + vEsc(t) + (o.startsWith("titre:") || o.startsWith("cape:") ? "<small>Avec la prochaine version du jeu</small>" : "") + '</span>';
  return li;
}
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
  if (sheetEtape === 0) { box.append(fermer, btn("Acheter · " + fmtL(a.prix), true, () => { sheetEtape = 1; remplirSheet(); })); return; }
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
  if (!enVente(a)) { box.append(fermer, off(finVente(a) ? "Plus en vente" : "Bientôt · " + eur(p))); etat.textContent = finVente(a) ? "Cet article n'est plus en vente." : "Il arrive avec une prochaine version : il apparaîtra ici dès qu'il sera prêt."; return; }
  const lien = serveurPret ? lienKofi(a.mensuel && !alt) : "";
  if (!lien) { box.append(fermer, off("Paiement bientôt ouvert")); etat.textContent = "Le paiement par Ko-fi s'ouvre très bientôt. Tu peux déjà tout voir."; return; }
  const f = flux && flux.obj === a.obj ? flux : null;
  if (!f) {
    box.append(fermer, btn(a.mensuel && !alt ? "S'abonner · " + eur(p) + " / mois" : "Acheter · " + eur(p), true, () => demanderCode(a, alt)));
    etat.textContent = a.mensuel && !alt ? "Par Ko-fi. Tu arrêtes quand tu veux : tout reste ouvert jusqu'à la fin du mois payé." : "Un don au jeu, par Ko-fi. Il se débloque tout seul dès que le paiement arrive.";
    return;
  }
  if (f.fini) {
    const ok = NE("div", "bq-ok", "✓ " + (a.kind === "plus" ? "Aether+ est actif. Merci !" : "Débloqué ! Merci de soutenir Aether."));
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
const _fermer = fermerArticle;
fermerArticle = function () { clearTimeout(suiviT); stopEcoute(); if (flux && flux.fini) flux = null; _fermer(); };

// ------------------------------------------------------------------------------------------------ Aether+
const AVANTAGES = [
  ["🎨", "Les 4 thèmes animés", "Orage, Brasier, Aurore boréale et Voie astrale"],
  ["✨", "Ton pseudo qui brille", "En or, aurore, cristal ou braise, partout dans l'appli"],
  ['<span class="av" data-cad="plus" style="width:26px;height:26px;background:var(--surface-3)"></span>', "La Couronne d'Aether", "Un anneau de lumière autour de ta photo"],
  ['<span class="bq-plusmini">+</span>', "Le badge Aether+", "À côté de ton nom, chez tous tes amis"],
  ["💬", "Bulle et sonnerie Aether+", "La bulle prismatique et la fanfare d'Aether"],
  ["🖼️", "Le pack photo", "3 cadres et 3 filtres pour tes photos du jeu"],
  ["💛", "Tu soutiens Aether", "Chaque mois, pour que le royaume grandisse"]];
function remplirPlus(riche) {
  $("mSVis").hidden = true;
  const h = NE("div", "bq-plus-h", '<span class="bq-crest" style="width:46px;height:46px">' + CREST + '</span><b>Aether+</b><small>' +
    (bq.plus ? "Actif" + (bq.plus_jusqua ? " jusqu'au " + new Date(bq.plus_jusqua).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }) : "") + " · renouvelé à chaque paiement Ko-fi" : eur(prixDe(PLUS)) + " par mois · sans engagement") + '</small>');
  const ul = NE("ul", "bq-liste");
  for (const [ic, t, s] of AVANTAGES) { const li = NE("li"); li.innerHTML = '<span class="ic">' + ic + '</span><span>' + t + "<small>" + s + "</small></span>"; ul.append(li); }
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
