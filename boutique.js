// =====================================================================================================================
// Aether Mobile — v242 : LA BOUTIQUE (Louis, 04/12 : « Aether+ … le pack bêta testeur … les apparences d'armes, seulement sur les
// armes et armures éligibles … fais aussi les autres idées … refais l'interface pour éviter de chercher partout, dans le même
// thème que Discord »).
// Un seul endroit pour tout ce qui se gagne (Lumes du jeu) et tout ce qui s'offre (euros, par Ko-fi) : Aether+ en tête, puis les
// rayons (packs, thèmes, décorations d'avatar, bulles, sonneries, photo, fonds, émojis, jeu, passe). Les achats en euros passent
// par un code collé dans le message Ko-fi : le serveur (boutique_v242.sql) le reconnaît et débloque tout seul.
// Aether+ : rien n'est « donné » — tout ce qu'il ouvre se referme à la fin du mois payé (Ko-fi ne prévient pas d'une résiliation).
// Chargé après le script principal : il en reprend les fonctions (sb, toast, btn, pic, bubble…) et en remplace quelques-unes.
// v242b (Louis : « refais bien l'interface des articles à vendre, que ça donne envie et que ce ne soit pas moche ») : chaque article
// est dans sa vitrine, éclairée de SA couleur (le lierre en vert, les flammes en orange, le givre en bleu…) et montré sur toi
// (ta photo, ton nom, ta réponse dans une conversation) ; trois affiches à la une ; les sonneries s'écoutent sans ouvrir la fiche ;
// la fiche montre l'article en grand sur une scène, son prix sur une étiquette dorée, un seul gros bouton pour acheter.
// v242c (Louis : « refais bien les sonneries aussi ») : sept vraies sonneries (harpe, cloches, boîte à musique, flûte, tambour,
// fanfare, et le carillon de départ) au lieu de bips, toutes fabriquées ici sans fichier ; chacune a son instrument dessiné dans
// sa vitrine, avec un rond doré pour l'écouter sur place.
// v242c (Louis, 04/12 : « ça fait super chargé comme interface », puis « ne retire pas les filtres, c'est bien comme ça
// finalement, c'est juste que je n'aimais pas que ça fasse aussi chargé ») : les filtres restent, allégés (de simples mots, le
// rayon choisi est souligné) ; sur « Tout », chaque rayon tient sur UNE rangée que l'on fait glisser au lieu d'une grille ;
// le passe n'a plus d'affiche en double de son filtre.
// v295 (Louis, 23/12 : « oui pour le 1, le 2, le 3, le 4, le 5 et le 6 ») : articles d'invitation et Pack de Noël (à durée limitée), et des
// crochets pour appli2.js (offrir, essayer sur moi, payer par carte, mes achats). Sans appli2.js ou sans son SQL, la boutique reste celle d'avant.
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
  { id: "plus", obj: "cadre_plus", nom: "Couronne d'Aether", plus: true, desc: "Un anneau de prismes qui prennent toutes les couleurs, trois cristaux au sommet. Réservé à Aether+." },
  // v355 (Louis, 02/01 : « rajoute aussi des décorations ») : sculptées une par une (lot327/boutique/cadres.py) ; neuf : montré quand le serveur les connaît
  { id: "petales", obj: "cadre_petales", nom: "Cerisier en fleurs", eur: 1.99, neuf: 1, part: 2, desc: "Des branches tressées en couronne, couvertes de fleurs roses." },
  { id: "dragon", obj: "cadre_dragon", nom: "Dragon gardien", eur: 1.49, neuf: 1, part: 1, desc: "Un dragon aux écailles d'émeraude s'est enroulé autour de ta photo, et il surveille qui approche." },
  { id: "orbite", obj: "cadre_orbite", nom: "Cristaux en orbite", eur: 1.99, neuf: 1, anim: true, desc: "Cinq cristaux de couleurs différentes tournent autour de toi, devant puis derrière ta photo." },
  { id: "foudre", obj: "cadre_foudre", nom: "Anneau de foudre", eur: 1.49, neuf: 1, anim: true, desc: "Un arc électrique qui ne se pose jamais, avec des éclairs qui s'échappent." },
  { id: "ailes", obj: "cadre_ailes", nom: "Ailes de cristal", eur: 1.99, neuf: 1, desc: "Deux ailes taillées dans le cristal, montées sur un anneau d'or. Un reflet les parcourt de temps en temps." },
  { id: "lames", obj: "cadre_lames", nom: "Lames croisées", prix: 25000, neuf: 1, desc: "Deux épées croisées derrière ta photo, tenues par un anneau d'acier et de rubis." },
  { id: "beta", obj: "cadre_beta", nom: "Sceau des pionniers", pack: "pack_beta", desc: "Émail bleu nuit et or gravé, une boussole au sommet. Dans le pack Alpha testeur." },
  { id: "lierre", obj: "cadre_lierre", nom: "Lierre enchanté", eur: 1.49, desc: "Deux lianes tressées et leurs feuilles, tout autour de ta photo." },
  { id: "flammes", obj: "cadre_flammes", nom: "Cercle de flammes", eur: 1.49, anim: true, desc: "De vraies flammes qui lèchent le bord de ta photo." },
  { id: "givre", obj: "cadre_givre", nom: "Couronne de givre", eur: 1.49, desc: "Des éclats de glace qui ont poussé tout autour de ta photo." },
  { id: "runes", obj: "cadre_runes", nom: "Runes anciennes", prix: 12000, desc: "Un cercle de pierre gravé de runes qui luisent." },
  { id: "compagnons", obj: "cadre_compagnons", nom: "Anneau des compagnons", gagne: 1, desc: "Deux rubans tressés, l'un pour toi, l'autre pour ton ami. Vous le recevez tous les deux quand un ami rejoint Aether sur ton invitation." },
  { id: "heraut", obj: "cadre_heraut", nom: "Lauriers du héraut", gagne: 10, desc: "Deux branches de laurier et un cristal au sommet. Pour qui a fait venir dix amis à Aether." },
  { id: "solstice", obj: "cadre_solstice", nom: "Couronne du solstice", pack: "pack_noel", desc: "Une couronne de sapin où brillent de petites lanternes. Dans le Pack de Noël." }];
const BULLES = [
  { id: "plus", obj: "bulle_plus", nom: "Bulle d'Aether+", plus: true, desc: "Une bulle cerclée de lumière prismatique. Réservée à Aether+." },
  { id: "beta", obj: "bulle_beta", nom: "Bulle des pionniers", pack: "pack_beta", desc: "Nuit et or, la bulle des premiers joueurs. Dans le pack Alpha testeur." },
  { id: "cristal", obj: "bulle_cristal", nom: "Cristal", eur: 0.99, desc: "Une bulle de verre bleu qui accroche la lumière." },
  { id: "braise", obj: "bulle_braise", nom: "Braise", eur: 0.99, desc: "Une bulle chaude comme le cœur de la forge." },
  { id: "aurore", obj: "bulle_aurore", nom: "Aurore", eur: 0.99, desc: "Le vert et le violet d'une nuit polaire." },
  { id: "systeme", obj: "bulle_systeme", nom: "Fenêtre du Système", eur: 1.99, neuf: 1, anime: 1, desc: "Une fenêtre de lumière suspendue, parcourue d'un trait qui balaie l'écran." },
  { id: "ecailles", obj: "bulle_ecailles", nom: "Écailles de dragon", eur: 1.99, neuf: 1, anime: 1, desc: "Des écailles rouge sang bordées d'or, et un reflet qui glisse dessus." },
  { id: "galaxie", obj: "bulle_galaxie", nom: "Galaxie", eur: 1.99, neuf: 1, anime: 1, desc: "Une nébuleuse dans ta bulle, avec ses étoiles qui scintillent." },
  { id: "cerisier", obj: "bulle_cerisier", nom: "Branche de cerisier", eur: 0.99, neuf: 1, desc: "Un papier rose pâle et une branche en fleurs dans le coin." },
  { id: "etincelles", obj: "bulle_etincelles", nom: "Étincelles", eur: 0.99, neuf: 1, anime: 1, desc: "La foudre court tout autour de tes messages." },
  { id: "parchemin", obj: "bulle_parchemin", nom: "Parchemin", prix: 2000, desc: "Tes messages écrits sur un vieux parchemin." },
  { id: "feuille", obj: "bulle_feuille", nom: "Feuille de chêne", prix: 3500, desc: "Le vert profond de la forêt des collines." },
  { id: "taverne", obj: "bulle_taverne", nom: "Planche de taverne", prix: 5000, neuf: 1, desc: "Du vieux chêne et quatre clous : tes mots, comme sur le panneau d'une auberge." },
  { id: "rune", obj: "bulle_rune", nom: "Pierre runique", prix: 8000, neuf: 1, desc: "Une pierre taillée, et des runes qui luisent sous ton message." },
  { id: "vague", obj: "bulle_vague", nom: "Vague du Grand Lac", prix: 12000, neuf: 1, desc: "L'eau profonde, et l'écume qui roule au pied de ta bulle." },
  { id: "nuit", obj: "bulle_nuit", nom: "Nuit d'étoiles", prix: 18000, neuf: 1, desc: "Un ciel d'encre, un croissant de lune, et des étoiles partout." },
  { id: "messager", obj: "bulle_messager", nom: "Pli du messager", gagne: 3, desc: "Un papier à lettres bordé d'or, fermé d'un petit sceau de cire. Pour trois amis venus sur ton invitation." },
  { id: "neige", obj: "bulle_neige", nom: "Première neige", pack: "pack_noel", desc: "Une bulle bleu nuit où la neige s'est posée. Dans le Pack de Noël." }];
const SONNERIES = [   // base : la sonnerie de départ (rien à acheter, on la choisit comme les autres)
  // v355 (Louis, 02/01 : « refais bien les sonneries qui sont nulles, il y a juste le tambour qui est bien et le grelot ») : neuf musiques composées et jouées par notre orchestre
  { id: "plus", obj: "sonnerie_plus", nom: "Fanfare d'Aether", plus: true, desc: "Trois coups de trompette et une poignée d'étoiles : le palais t'appelle. Réservée à Aether+." },
  { id: "carillon", obj: null, base: true, nom: "Carillon d'Aether", desc: "La sonnerie de départ : quatre cristaux qui montent, deux fois. Offerte à tous." },
  { id: "duel", obj: "sonnerie_duel", nom: "Duel au sommet", eur: 0.99, neuf: 1, desc: "Une lame sort du fourreau, et deux fers se croisent." },
  { id: "plongee", obj: "sonnerie_plongee", nom: "Plongée", eur: 0.99, neuf: 1, desc: "Trois notes du Système qui montent dans un souffle, et la porte s'ouvre." },
  { id: "harpe", obj: "sonnerie_harpe", nom: "Harpe du lac", eur: 0.99, desc: "Une main glisse sur les cordes, et deux notes restent sur l'eau." },
  { id: "beffroi", obj: "sonnerie_beffroi", nom: "Beffroi", eur: 0.99, desc: "Trois coups de cloche en haut de la Tour." },
  { id: "boite", obj: "sonnerie_boite", nom: "Boîte à musique", eur: 0.99, desc: "Un tour de manivelle, et les lames d'acier tintent." },
  { id: "heros", obj: "sonnerie_heros", nom: "Marche des héros", prix: 9000, neuf: 1, desc: "Le roulement de la garde, et le cor qui appelle." },
  { id: "flute", obj: "sonnerie_flute", nom: "Flûte des bergers", prix: 2000, desc: "Un sifflement d'oiseau dans les collines, deux fois." },
  { id: "signal", obj: "sonnerie_signal", nom: "Signal du Système", prix: 3000, neuf: 1, desc: "Trois éclats nets, rien de plus. Discret, pour les cours et le travail." },
  { id: "tambour", obj: "sonnerie_tambour", nom: "Tambour de guerre", prix: 5000, desc: "Le tambour des gardes : impossible de le manquer." },
  { id: "pionniers", obj: "sonnerie_pionniers", nom: "Veille des pionniers", pack: "pack_beta", desc: "Un cor dans la nuit, son écho au loin, une étoile. Dans le pack Alpha testeur." },
  { id: "grelots", obj: "sonnerie_grelots", nom: "Grelots de la veillée", pack: "pack_noel", desc: "Des grelots qui trottent et une mélodie claire comme le givre. Dans le Pack de Noël." }];
const NOMS = [
  { id: "or", obj: "nom_or", nom: "Or royal", plus: true }, { id: "aurore", obj: "nom_aurore", nom: "Aurore", plus: true },
  { id: "cristal", obj: "nom_cristal", nom: "Cristal", plus: true }, { id: "braise", obj: "nom_braise", nom: "Braise", plus: true }];
// v242e (Louis : « ce serait sympa de pouvoir mettre des animations de visage à notre avatar que l'on met à notre photo de
// profil », puis : « je ne voulais pas une animation, juste une photo ») : une EXPRESSION fixe sur ta photo, partout dans
// l'appli et chez tes amis. Deux offertes à tous, cinq en Lumes, une avec Aether+. L'image est fabriquée ici, à partir de TA
// photo (aucun fichier) : voir vzPose dans index.html.
const VISAGES = [
  { id: "doux", obj: "visage_doux", nom: "Petit sourire", base: true, desc: "Un sourire léger, bouche fermée. Offerte à tous." },
  { id: "regard", obj: "visage_regard", nom: "Regard en coin", base: true, desc: "Tu regardes de côté, l'air de rien. Offerte à tous." },
  { id: "serein", obj: "visage_serein", nom: "Serein", prix: 1500, desc: "Les yeux fermés, apaisé, un léger sourire." },
  { id: "sourcils", obj: "visage_sourcils", nom: "Sourcils levés", prix: 1500, desc: "Les sourcils levés, l'air de dire « tu as vu ? »." },
  { id: "clin", obj: "visage_clin", nom: "Clin d'œil", prix: 2500, desc: "Un clin d'œil complice, avec un demi-sourire." },
  { id: "sourire", obj: "visage_sourire", nom: "Grand sourire", prix: 3500, desc: "Un grand sourire, les yeux plissés." },
  { id: "surprise", obj: "visage_surprise", nom: "Surprise", prix: 5000, desc: "Les yeux grands ouverts, la bouche en « o »." },
  { id: "rire", obj: "visage_rire", nom: "Fou rire", plus: true, desc: "Les yeux fermés, tu éclates de rire. Réservé à Aether+." }];
const PHOTOS = [
  { id: "pack", obj: "pack_photo", nom: "Pack photo", eur: 1.99, plusLot: true, contenu: ["photo_cadre_or", "photo_cadre_polaroid", "photo_cadre_vitrail", "photo_filtre_crepuscule", "photo_filtre_givre", "photo_filtre_nuit"],
    desc: "Trois cadres (or, polaroïd, vitrail) et trois filtres (crépuscule, givre, nuit) pour tes photos du jeu. Inclus dans Aether+." },
  { id: "bois", obj: "photo_cadre_bois", nom: "Cadre de bois", prix: 2500, desc: "Un cadre de bois sculpté pour tes photos du jeu." },
  { id: "sepia", obj: "photo_filtre_sepia", nom: "Filtre sépia", prix: 1500, desc: "Les couleurs d'une vieille gravure." }];
const PH_CADRES = [["", "Aucun"], ["photo_cadre_or", "Or"], ["photo_cadre_polaroid", "Polaroïd"], ["photo_cadre_vitrail", "Vitrail"], ["photo_cadre_bois", "Bois"], ["photo_cadre_houx", "Houx", "pack"]];   // « pack » : montré seulement à qui l'a
const PH_FILTRES = [["", "Aucun"], ["photo_filtre_crepuscule", "Crépuscule"], ["photo_filtre_givre", "Givre"], ["photo_filtre_nuit", "Nuit"], ["photo_filtre_sepia", "Sépia"]];
const PACKS = [
  // v355 (Louis, 02/01 03:06 : « le pack bêta testeur, il faudrait le changer en alpha testeur ; comme tout le monde aura le titre alpha, mettre autre chose, même la cape : quelque chose
  // en rapport avec un cosmétique ») : le titre et la cape laissent la place à un thème animé, un fond animé et une sonnerie que l'on n'a nulle part ailleurs. Le contenu suit le serveur.
  { id: "beta", obj: "pack_beta", nom: "Pack Alpha testeur", eur: 9.99,
    get contenu() { return neufs() ? [["cape:beta", "Cape des pionniers", "Dans le jeu, chez le tailleur. Ce nouveau dessin arrive avec la mise à jour 327"], ["badge_beta", "Badge « Alpha testeur »", "À côté de ton nom"], ["theme_pionniers", "Thème « Aube des pionniers »", "Animé : la boussole dans le ciel et la poussière d'or"], ["fond_pionniers", "Fond « Étoile des pionniers »", "Animé, derrière ta photo"],
      ["cadre_beta", "Sceau des pionniers", "Autour de ta photo"], ["sonnerie_pionniers", "Sonnerie « Veille des pionniers »", "Quand un ami t'appelle"], ["bulle_beta", "Bulle des pionniers", "Pour tes messages"]]
      : [["badge_beta", "Badge « Alpha testeur » à côté de ton nom"], ["cadre_beta", "Sceau des pionniers, autour de ta photo"], ["bulle_beta", "Bulle des pionniers"],
      ["titre:beta_testeur", "Titre « Bêta testeur » au-dessus de ton nom, dans le jeu"], ["cape:beta", "Cape des pionniers, dans le jeu (sans effet sur le combat)"]]; },
    desc: "Pour celles et ceux qui ont cru en Aether dès l'alpha. Vendu seulement pendant l'alpha : il ne reviendra jamais." },
  { id: "noel", obj: "pack_noel", nom: "Pack de Noël", eur: 4.99, limite: true,
    contenu: [["theme_veillee", "Thème « Veillée d'hiver »", "La neige sur l'appli, ses couleurs sur ton lanceur PC"], ["cadre_solstice", "Couronne du solstice", "Autour de ta photo"], ["bulle_neige", "Bulle Première neige", "Pour tes messages"],
      ["sonnerie_grelots", "Sonnerie Grelots de la veillée", "Quand un ami t'appelle"], ["photo_cadre_houx", "Cadre de houx", "Pour tes photos du jeu"], ["badge_noel", "Badge « Noël 2026 »", "À côté de ton nom"]],
    desc: "Six objets d'hiver pour l'appli. Tout est montré ici, rien n'est tiré au hasard, et rien ne rend plus fort en jeu." }];
const NOM_PACK = { pack_beta: ["Pack Alpha", "beta", "pack Alpha testeur"], pack_noel: ["Pack de Noël", "noel", "Pack de Noël"] };
const horloge = () => typeof window.a2Heure === "function" ? window.a2Heure() : Date.now();   // l'heure du serveur : un téléphone mal réglé ne prolonge pas une vente
const ouvertA2 = k => typeof window.a2Ouvert === "function" && window.a2Ouvert(k);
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
// v242e (Louis, 04/12 : « dans le passe, le côté gauche coûte 2 500 et à droite le royal à 9,99 € »)
const PASSE_ARGENT = { kind: "passe", id: "argent", obj: "passe_argent", nom: "Piste d'argent", prix: 2500,
  desc: "La colonne de gauche du passe de l'Aube : du premier au dernier palier, pour toute la saison. Le passe royal l'ouvre aussi." };
const PASSE_ART = { kind: "passe", id: "royal", obj: "passe_royal", nom: "Passe royal", eur: 9.99,
  desc: "La piste dorée du passe : une armure à forger en cinq pièces, des teintures, des traînées et des stickers rares, ta statue en marbre et bronze, 3 fonds, un thème, 2 packs d'émojis, 4 parures, 7 500 Lumes et 3 quêtes à vivre en jeu. Le détail exact est sur la page du passe." };
const PLUS_INCLUS = new Set(["theme_orage", "theme_brasier", "theme_boreale", "theme_astral", "theme_petales", "theme_carpes", "theme_systeme", "theme_lucioles", "theme_iles", "bulle_plus", "sonnerie_plus", "cadre_plus", "nom_or", "nom_aurore", "nom_cristal", "nom_braise",
  "photo_cadre_or", "photo_cadre_polaroid", "photo_cadre_vitrail", "photo_filtre_crepuscule", "photo_filtre_givre", "photo_filtre_nuit", "visage_rire"]);
const LISTES = { cadre: CADRES, bulle: BULLES, sonnerie: SONNERIES, nom: NOMS, photo: PHOTOS, pack: PACKS, jeu: JEU, visage: VISAGES };
const NOUVEAUX = new Set(Object.keys(LISTES).concat(["plus", "passe"]));

// ------------------------------------------------------------------------------------------------ état
let bq = { plus: false, plus_jusqua: null, plus_mois: 0, badges: [], styles: {}, attente: [], admin: false }, bqOk = false;
let prixSrv = {};   // objet → { prix, actif, fin_vente }
// v355 : les nouveautés se vendent dès que le serveur les connaît (« Aether v327 boutique.sql ») ; d'ici là, elles ne se montrent qu'à l'administrateur
const neufs = () => !!prixSrv.theme_petales, montre = a => !a.neuf || neufs() || admin() || achete(a.obj);
let serveurPret = false;   // la boutique du serveur (boutique_v242.sql) est-elle en place ? sinon : rien ne se paie encore
let vit = {};       // joueur → { plus, badges, bulle, cadre, nom }
let flux = null;    // achat en euros en cours : { obj, code, joli, lien, t0, fini }
let rayon = load("am_bq") || "tout";   // « tout », un rayon ou « passe »
window.bqInclus = o => !!(o && bq.plus && PLUS_INCLUS.has(o));
window.bqPret = () => bqOk || !sess;
const achete = o => achats.some(a => a.objet === o) || recomp.some(x => x.objet === o);
const admin = () => !!((passe && passe.admin) || bq.admin);
const aMoi = o => !o || admin() || achete(o) || bqInclus(o);
// v242f (Louis : « pas mal de cosmétiques que je mets me marquent impossible pour le moment ») : tant que le serveur n'a pas
// la boutique (boutique_v242.sql), le choix est gardé sur ce téléphone ; il est envoyé au serveur dès qu'il peut.
let etatSrv = false;   // boutique_etat a répondu
const STY = "am_styles", aLui = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
function stylesLoc() { try { const o = JSON.parse(load(STY) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } }
function garderLoc(t, o) { const L = stylesLoc(); if (o) L[t] = o; else delete L[t]; store(STY, JSON.stringify(L)); }
const surServeur = t => etatSrv && aLui(bq.styles, t);
const styleBrut = t => surServeur(t) ? bq.styles[t] || null : stylesLoc()[t] || null;
function monStyle(t) {
  const o = styleBrut(t);
  if (!o) return null;
  if (PLUS_INCLUS.has(o) && !bq.plus && !admin()) return null;
  if (!surServeur(t) && !aMoi(o)) return null;   // gardé sur ce téléphone : seulement ce qu'on possède
  return o;
}
// l'expression et la vue de ma photo (vue : « vue_tqg »… ; rien = le portrait classique)
const visageDe = o => { const v = o && VISAGES.find(x => x.obj === o); return v && typeof VZ_POSES !== "undefined" && VZ_POSES[v.id] ? v : null; };
function monVisage() { const v = visageDe(styleBrut("visage")); return v && (v.base || aMoi(v.obj)) ? v.obj : null; }
const vueDe = o => { const k = o && String(o).replace(/^vue_/, ""); return k && typeof VZ_VUES !== "undefined" && VZ_VUES[k] != null ? k : "classique"; };
const maVue = () => vueDe(styleBrut("vue"));
function prixDe(a) {   // prix en euros (le serveur d'abord ; les anciens thèmes animés notaient « 1,99 € » en texte)
  const s = prixSrv[a.obj];
  if (s && s.prix != null) return Number(s.prix);
  return typeof a.eur === "number" ? a.eur : a.eur ? parseFloat(String(a.eur).replace(",", ".")) : a.don ? 1.99 : null;
}
function enVente(a) {
  const s = prixSrv[a.obj];
  if (a.soon && !(s && s.actif)) return false;
  if (s && !s.actif) return false;
  if (s && s.fin_vente && Date.parse(s.fin_vente) <= horloge()) return false;
  if (a.limite && !s) return false;   // vente à durée limitée : seulement si le serveur la connaît
  return true;
}
const finVente = a => { const s = prixSrv[a.obj]; return !!(s && s.fin_vente && Date.parse(s.fin_vente) <= horloge()); };
const lienKofi = mensuel => (mensuel ? reglages.kofi_abonnement : null) || reglages.kofi_lien || reglages.cagnotte_lien || "";

let bqT = 0;
async function chargerBoutique(force) {
  if (!sess) { bqOk = false; return; }
  if (!force && bqOk && Date.now() - bqT < 20000) return;   // au plus toutes les 20 s (chargerAchats est appelé souvent)
  bqT = Date.now();
  const [e, p] = await Promise.all([sb("POST", "/rest/v1/rpc/boutique_etat", {}), sb("GET", "/rest/v1/dons_articles?select=objet,prix,actif,fin_vente")]);
  const avant = JSON.stringify([bq.plus, bq.badges, bq.styles]);
  if (e.ok && e.data && typeof e.data === "object") { bq = Object.assign({ styles: {}, badges: [], attente: [] }, e.data); etatSrv = true;
    const L = stylesLoc(); for (const t in L) if (aLui(bq.styles, t) && !bq.styles[t]) ecrireStyle(t, L[t]);   // choisis avant la mise à jour du serveur
    setTimeout(majPhotoServeur, 1500); }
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
.bq-af.af-pack .bq-af-c.fait{background:rgba(255,255,255,.15);color:#fff}
.bq-lot{position:relative;display:grid;place-items:center}
.bq-lot .bq-sceau{position:absolute;right:-12px;bottom:-8px;width:44px;height:44px;font-size:21px}
.bq-sceau{display:grid;place-items:center;border-radius:50%;font:800 26px/1 Cinzel,Georgia,serif;color:#1b1406;background:radial-gradient(circle at 35% 30%,#fff3c9,#e8c46a 45%,#b98a35);box-shadow:0 0 0 3px #0c1436,0 0 0 4.5px #e8c46a,0 8px 20px rgba(232,196,106,.35)}
.bq-couronne{width:96px;height:96px;display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fff3c9,#e8c46a 46%,#a8782a);box-shadow:0 0 0 4px rgba(23,7,21,.9),0 0 0 5.5px #e8c46a,0 12px 28px rgba(232,196,106,.3)}
.bq-couronne svg{width:54px;height:54px}
.bq-pts{display:flex;justify-content:center;gap:6px;margin-top:-8px;min-height:6px}
.bq-pts i{display:block;width:6px;height:6px;border-radius:3px;background:var(--line-2);transition:background-color .2s ease,width .2s ease}
.bq-pts i.on{background:var(--accent);width:18px}
/* --- filtres : de simples mots à faire glisser ; le rayon choisi est souligné --- */
.bq-chips{display:flex;gap:22px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;margin:-4px -16px -6px;padding:0 16px;scroll-padding:0 16px}
.bq-chips::-webkit-scrollbar{display:none}
.bq-chips button{position:relative;flex:none;min-height:44px;padding:0;border:0;background:none;color:var(--muted);font:inherit;font-weight:600;font-size:15.5px;white-space:nowrap;cursor:pointer;transition:color .15s ease;-webkit-tap-highlight-color:transparent}
.bq-chips button::after{content:"";position:absolute;left:0;right:0;bottom:6px;height:2.5px;border-radius:2px;background:var(--accent);transform:scaleX(0);transition:transform .18s ease}
.bq-chips button[aria-selected="true"]{color:var(--text)}
.bq-chips button[aria-selected="true"]::after{transform:scaleX(1)}
.bq-chips button:active{opacity:.7}
.bq-chips button:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:6px}
#bqCorps{display:flex;flex-direction:column;gap:28px}
/* page « Tout » : un rayon = son titre (il ouvre le rayon) et une rangée que l'on fait glisser — deux vitrines et le bord de la troisième */
.bq-sec{display:flex;flex-direction:column;gap:10px}
.bq-sec-h{margin:0;font-size:19px;font-weight:700;letter-spacing:-.015em;line-height:1.2}
.bq-sec-h button{display:inline-flex;align-items:center;gap:4px;min-height:40px;margin:-8px 0;padding:0;border:0;background:none;color:var(--text);font:inherit;letter-spacing:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.bq-sec-h svg{width:16px;height:16px;color:var(--muted);flex:none}
.bq-sec-h button:active{opacity:.7}
.bq-sec-h button:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:6px}
.bq-riche .lien,.bq-admin .lien{color:var(--accent)}
/* page d'un rayon : tous ses articles, deux par ligne */
.bq-part{display:flex;flex-direction:column;gap:14px}.bq-part+.bq-part{margin-top:16px}
.bq-part-h{display:flex;align-items:baseline;justify-content:space-between;gap:12px}.bq-part-h h2{margin:0;font-size:20px;font-weight:750;letter-spacing:-.018em;line-height:1.2}.bq-part-h span{font-size:13.5px;color:var(--muted);white-space:nowrap}
.bq-aide{margin:-6px 0 0;font-size:13.5px;line-height:1.45;color:var(--muted)}
.bq-grille{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px}
.bq-rang{display:grid;grid-auto-flow:column;grid-auto-columns:148px;gap:12px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;margin:0 -16px;padding:0 16px 2px;scroll-snap-type:x proximity;scroll-padding:0 16px}
.bq-rang::-webkit-scrollbar{display:none}
.bq-rang>*{scroll-snap-align:start}
/* --- un article : sa vitrine (la lumière vient de l'article), son nom, son prix --- */
.bq-t{position:relative;display:flex;flex-direction:column;gap:8px;border:0;background:none;padding:0;margin:0;color:var(--text);text-align:left;font:inherit;cursor:pointer;min-width:0;transition:transform .12s ease;-webkit-tap-highlight-color:transparent}
.bq-t:active{transform:scale(.97)}
.bq-t:focus-visible{outline:none}
.bq-t:focus-visible .bq-niche{box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--accent)}
.bq-niche{--c1:var(--accent);--c2:var(--surface-3);position:relative;aspect-ratio:1;border-radius:var(--r-l);overflow:hidden;display:grid;place-items:center;isolation:isolate;
  background:radial-gradient(115% 80% at 50% -8%,color-mix(in srgb,var(--c1) 44%,transparent),transparent 64%),radial-gradient(58% 17% at 50% 87%,color-mix(in srgb,var(--c1) 36%,transparent),transparent 74%),color-mix(in srgb,var(--c2) 28%,var(--surface-2));
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c1) 20%,var(--edge))}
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
.bq-tel .t-n{margin-top:auto;display:flex;justify-content:space-around;align-items:center;height:19px;border-radius:10px;background:var(--surface);box-shadow:inset 0 0 0 1px var(--edge)}
.bq-tel .t-n i{width:8px;height:8px;border-radius:50%;background:var(--muted);opacity:.55}.bq-tel .t-n i.on{background:var(--accent);opacity:1}
/* sonneries : chacune a son instrument dans sa vitrine ; le rond doré la fait entendre sans ouvrir la fiche */
.bq-ts{position:relative;min-width:0}
.bq-ts>.bq-t{width:100%}
.bq-sp-z{position:absolute;left:0;right:0;top:0;aspect-ratio:1;pointer-events:none}
.bq-ts.large{grid-column:1/-1}
.bq-ts.large .bq-niche,.bq-ts.large .bq-sp-z{aspect-ratio:16/9}
.bq-sp{position:absolute;right:8px;bottom:8px;width:44px;height:44px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;cursor:pointer;pointer-events:auto;color:var(--on-accent);background:var(--accent-grad);
  box-shadow:0 4px 12px rgba(0,0,0,.34);transition:transform .1s ease;-webkit-tap-highlight-color:transparent}
.bq-sp:active{transform:scale(.92)}
.bq-sp:focus-visible,.bq-play:focus-visible{outline:2px solid var(--text);outline-offset:2px}
.bq-sp svg,.bq-play svg{width:18px;height:18px;flex:none}
.bq-sp.charge,.bq-play.charge{opacity:.6;animation:bq-charge .8s ease-in-out infinite alternate}@keyframes bq-charge{to{opacity:.95}}
.bq-sp svg+svg,.bq-play svg+svg,.bq-sp.joue svg:first-child,.bq-play.joue svg:first-child{display:none}
.bq-sp.joue svg+svg,.bq-play.joue svg+svg{display:block}
.bq-ins{display:block;width:70%;height:auto;aspect-ratio:1;overflow:visible}
.bq-ts .bq-ins{transform:translate(-5%,-5%)}
.bq-ts.large .bq-ins{width:50%;transform:translate(0,-1%)}
.bq-ins .i-bal,.bq-ins .i-sc{transform-box:fill-box;transform-origin:50% 0}
.joue .bq-ins .i-bal{animation:bq-ibal var(--bd,.62s) ease-in-out infinite alternate}
.joue .bq-ins .i-sc{animation:bq-isc .42s ease-in-out infinite alternate}
@keyframes bq-ibal{from{transform:rotate(var(--r0,-5deg))}to{transform:rotate(var(--r1,5deg))}}
@keyframes bq-isc{from{opacity:.4}to{opacity:1}}
/* pendant l'écoute, la vitrine s'éclaire */
.bq-ts .bq-niche::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:0;transition:opacity .25s ease;background:radial-gradient(64% 54% at 50% 50%,color-mix(in srgb,var(--c1) 36%,transparent),transparent 72%)}
.bq-ts.joue .bq-niche::after{opacity:1}
@supports selector(:has(*)){.bq-ts{transition:transform .12s ease}.bq-ts>.bq-t:active{transform:none}.bq-ts:has(>.bq-t:active){transform:scale(.97)}}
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
.vz-sheet{max-height:94dvh;gap:10px}
.f-tour{position:relative;margin:2px -20px 0;border-radius:0;background:radial-gradient(60% 70% at 50% 62%,color-mix(in srgb,var(--accent) 16%,transparent),transparent 70%)}
.f-tour canvas{display:block;width:100%;height:300px;touch-action:none;cursor:grab}
.f-tour canvas:active{cursor:grabbing}
.f-tour canvas:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.f-tour-l{position:absolute;left:0;right:0;bottom:6px;margin:0;text-align:center;font-size:12px;color:var(--muted);pointer-events:none}
.f-prive{display:flex;gap:12px;align-items:center;margin:4px 0 0;padding:14px 16px;border-radius:var(--r-m);background:var(--surface-2);font-size:14px;line-height:1.4;color:var(--muted)}
.f-prive svg{width:22px;height:22px;flex:none;color:var(--text)}
.f-prive b{display:block;color:var(--text);font-size:15.5px}
.bq-prive{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:14px;padding-top:14px;border-top:1px solid var(--line)}
.bq-prive b{display:block;font-size:15px}.bq-prive small{display:block;color:var(--muted);font-size:13px;line-height:1.35;margin-top:2px}
.bq-sw{flex:none;position:relative;width:52px;height:32px;border-radius:16px;border:0;padding:0;background:var(--surface-3);box-shadow:inset 0 0 0 1px var(--line);cursor:pointer;transition:background .2s ease;-webkit-tap-highlight-color:transparent}
.bq-sw i{position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.3);transition:transform .22s cubic-bezier(.2,.8,.2,1)}
.bq-sw[aria-checked="true"]{background:var(--accent)}
.bq-sw[aria-checked="true"] i{transform:translateX(20px)}
.bq-sw:active i{width:30px}
.bq-sw:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
@media (prefers-reduced-motion:reduce){.bq-sw,.bq-sw i{transition:none}}
.vz-ap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:4px 0 0}
.vz-ap .av{width:120px;height:120px;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.vz-ap .vz-nom{font-weight:650;display:inline-flex;align-items:center;gap:6px}
.vz-sheet h2{margin:0;font-size:20px;letter-spacing:-.01em;text-align:center}
.vz-h{margin:2px 0 -2px;font-size:14px;font-weight:650;color:var(--muted)}
.vz-choix{display:flex;gap:8px;overflow-x:auto;touch-action:pan-x;overscroll-behavior-x:contain;scroll-snap-type:x proximity;margin:0 -20px;padding:4px 20px 6px;scrollbar-width:none}
.vz-choix::-webkit-scrollbar{display:none}
.vz-c{flex:none;width:78px;min-height:44px;display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:none;color:var(--text);font:inherit;font-size:12.5px;line-height:1.2;text-align:center;padding:0;cursor:pointer;scroll-snap-align:start;-webkit-tap-highlight-color:transparent}
.vz-c .av{width:62px;height:62px;transition:transform .1s ease,box-shadow .15s ease}
.vz-c:active .av{transform:scale(.94)}
.vz-c[aria-checked="true"] .av{box-shadow:0 0 0 2.5px var(--accent),0 0 0 6px color-mix(in srgb,var(--accent) 22%,transparent)}
.vz-c[aria-checked="true"] .vz-n{font-weight:650}
.vz-c small{display:flex;align-items:center;justify-content:center;gap:3px;color:var(--muted);font-size:11.5px;margin-top:1px}
.vz-c.ferme .av img{filter:saturate(.7) brightness(.85)}
.vz-c:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:12px}
.bq-studio{margin:-4px 0 14px}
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
/* la fiche d'une sonnerie : l'instrument en grand, et un bouton qui se remplit pendant l'écoute */
.bq-appel{display:flex;flex-direction:column;align-items:center;gap:4px}
.bq-appel .bq-ins{width:148px}
.bq-play{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-width:136px;min-height:44px;padding:0 20px 0 16px;border:0;border-radius:var(--r-pill);background:var(--accent-grad);color:var(--on-accent);
  font:inherit;font-weight:650;font-size:15px;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.3);transition:transform .1s ease;-webkit-tap-highlight-color:transparent}
.bq-play:active{transform:scale(.96)}
.bq-play>*{position:relative;z-index:1}
.bq-play::after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.17);transform-origin:0 50%;transform:scaleX(0)}
.bq-play.joue::after{animation:bq-av var(--d,4s) linear var(--dd,0s) forwards}
@keyframes bq-av{to{transform:scaleX(1)}}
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
.bq-liste .ic .msg{width:28px;height:19px;padding:0;margin:0;border-radius:8px;max-width:none;align-self:center;justify-self:center}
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
@media (prefers-reduced-motion:reduce){.av[data-cad]::after,.av[data-cad]::before,.nm,.bq-spin,#mSheet.bq-ouvre .bq-scene{animation:none!important}.bq-t,.bq-ts,.bq-af,.bq-sp,.bq-play{transition:none}}
@media (prefers-reduced-transparency:reduce){.bq-tag{-webkit-backdrop-filter:none;backdrop-filter:none;background:#0a0c1c}}
@media (max-width:359px){.bq-niche .bq-conv .bq-m0{display:none}#mSBtns .btn{font-size:15px}#mSBtns .btn:not(.primary){padding:0 14px}.bq-af{grid-template-columns:minmax(0,1fr) 92px;padding:16px 12px 14px 14px;min-height:204px}.bq-af-v .av{width:72px;height:72px}.bq-af-n{font-size:21px}.bq-af.af-plus .bq-af-n{font-size:24px}.bq-af-d{font-size:13.5px}.bq-af-b.msg{display:none}
  .bq-couronne{width:76px;height:76px}.bq-couronne svg{width:42px;height:42px}.bq-lot .bq-sceau{width:36px;height:36px;font-size:17px;right:-10px}.bq-af-q{font-size:13px}}
@media (max-width:359px){.bq-rang{grid-auto-columns:128px}.bq-chips{gap:18px}}
@media (min-width:520px){.bq-grille{grid-template-columns:repeat(3,minmax(0,1fr))}.bq-rang{grid-auto-columns:164px}.bq-une{grid-auto-columns:calc(72% - 10px)}}
`;
const CSS295 = `/* ---------- v295 : anneaux dessinés (invitations, Pack de Noël), bulles, badges, cadre de houx ---------- */
.av[data-cad="compagnons"]::after,.av[data-cad="heraut"]::after,.av[data-cad="solstice"]::after,.av[data-cad="solstice"]::before{-webkit-mask:none;mask:none;background-size:100% 100%;background-repeat:no-repeat}
.av[data-cad="compagnons"]::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3ClinearGradient id='o' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23fff0c0'/%3E%3Cstop offset='.5' stop-color='%23e2b04c'/%3E%3Cstop offset='1' stop-color='%23a8762a'/%3E%3C/linearGradient%3E%3ClinearGradient id='a' x1='1' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23dff3ff'/%3E%3Cstop offset='.5' stop-color='%2362adf2'/%3E%3Cstop offset='1' stop-color='%232b62bd'/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx='50' cy='50' r='45.8' fill='none' stroke='%230a1430' stroke-width='8.4' opacity='.62'/%3E%3Cpath d='M95.6 50C96.91 52.65 97.86 55.6 97.37 58.35C96.88 61.11 94.99 63.55 92.85 65.6C90.71 67.64 88.58 69.38 87.33 71.55C86.07 73.72 85.63 76.44 84.93 79.31C84.23 82.18 83.06 85.05 80.92 86.85C78.77 88.65 75.75 89.3 72.8 89.49C69.85 89.68 67.1 89.64 64.74 90.5C62.38 91.36 60.3 93.16 57.92 94.91C55.53 96.66 52.8 98.1 50 98.1C47.2 98.1 44.47 96.66 42.08 94.91C39.7 93.16 37.62 91.36 35.26 90.5C32.9 89.64 30.15 89.68 27.2 89.49C24.25 89.3 21.23 88.65 19.08 86.85C16.94 85.05 15.77 82.18 15.07 79.31C14.37 76.44 13.93 73.72 12.67 71.55C11.42 69.38 9.29 67.64 7.15 65.6C5.01 63.55 3.12 61.11 2.63 58.35C2.14 55.6 3.09 52.65 4.4 50C5.71 47.35 7.12 44.99 7.55 42.52C7.99 40.05 7.47 37.34 7.15 34.4C6.83 31.46 6.95 28.37 8.34 25.95C9.74 23.53 12.36 21.88 15.07 20.69C17.78 19.5 20.38 18.6 22.3 16.98C24.22 15.37 25.56 12.97 27.2 10.51C28.84 8.05 30.92 5.76 33.55 4.8C36.18 3.84 39.24 4.26 42.08 5.09C44.92 5.92 47.49 6.9 50 6.9C52.51 6.9 55.08 5.92 57.92 5.09C60.76 4.26 63.82 3.84 66.45 4.8C69.08 5.76 71.16 8.05 72.8 10.51C74.44 12.97 75.78 15.37 77.7 16.98C79.62 18.6 82.22 19.5 84.93 20.69C87.64 21.88 90.26 23.53 91.66 25.95C93.05 28.37 93.17 31.46 92.85 34.4C92.53 37.34 92.01 40.05 92.45 42.52C92.88 44.99 94.29 47.35 95.6 50Z' fill='none' stroke='%230a1430' stroke-width='4.2'/%3E%3Cpath d='M95.6 50C96.91 52.65 97.86 55.6 97.37 58.35C96.88 61.11 94.99 63.55 92.85 65.6C90.71 67.64 88.58 69.38 87.33 71.55C86.07 73.72 85.63 76.44 84.93 79.31C84.23 82.18 83.06 85.05 80.92 86.85C78.77 88.65 75.75 89.3 72.8 89.49C69.85 89.68 67.1 89.64 64.74 90.5C62.38 91.36 60.3 93.16 57.92 94.91C55.53 96.66 52.8 98.1 50 98.1C47.2 98.1 44.47 96.66 42.08 94.91C39.7 93.16 37.62 91.36 35.26 90.5C32.9 89.64 30.15 89.68 27.2 89.49C24.25 89.3 21.23 88.65 19.08 86.85C16.94 85.05 15.77 82.18 15.07 79.31C14.37 76.44 13.93 73.72 12.67 71.55C11.42 69.38 9.29 67.64 7.15 65.6C5.01 63.55 3.12 61.11 2.63 58.35C2.14 55.6 3.09 52.65 4.4 50C5.71 47.35 7.12 44.99 7.55 42.52C7.99 40.05 7.47 37.34 7.15 34.4C6.83 31.46 6.95 28.37 8.34 25.95C9.74 23.53 12.36 21.88 15.07 20.69C17.78 19.5 20.38 18.6 22.3 16.98C24.22 15.37 25.56 12.97 27.2 10.51C28.84 8.05 30.92 5.76 33.55 4.8C36.18 3.84 39.24 4.26 42.08 5.09C44.92 5.92 47.49 6.9 50 6.9C52.51 6.9 55.08 5.92 57.92 5.09C60.76 4.26 63.82 3.84 66.45 4.8C69.08 5.76 71.16 8.05 72.8 10.51C74.44 12.97 75.78 15.37 77.7 16.98C79.62 18.6 82.22 19.5 84.93 20.69C87.64 21.88 90.26 23.53 91.66 25.95C93.05 28.37 93.17 31.46 92.85 34.4C92.53 37.34 92.01 40.05 92.45 42.52C92.88 44.99 94.29 47.35 95.6 50Z' fill='none' stroke='url(%23o)' stroke-width='2.9'/%3E%3Cpath d='M95.6 50C94.29 52.65 92.88 55.01 92.45 57.48C92.01 59.95 92.53 62.66 92.85 65.6C93.17 68.54 93.05 71.63 91.66 74.05C90.26 76.47 87.64 78.12 84.93 79.31C82.22 80.5 79.62 81.4 77.7 83.02C75.78 84.63 74.44 87.03 72.8 89.49C71.16 91.95 69.08 94.24 66.45 95.2C63.82 96.16 60.76 95.74 57.92 94.91C55.08 94.08 52.51 93.1 50 93.1C47.49 93.1 44.92 94.08 42.08 94.91C39.24 95.74 36.18 96.16 33.55 95.2C30.92 94.24 28.84 91.95 27.2 89.49C25.56 87.03 24.22 84.63 22.3 83.02C20.38 81.4 17.78 80.5 15.07 79.31C12.36 78.12 9.74 76.47 8.34 74.05C6.95 71.63 6.83 68.54 7.15 65.6C7.47 62.66 7.99 59.95 7.55 57.48C7.12 55.01 5.71 52.65 4.4 50C3.09 47.35 2.14 44.4 2.63 41.65C3.12 38.89 5.01 36.45 7.15 34.4C9.29 32.36 11.42 30.62 12.67 28.45C13.93 26.28 14.37 23.56 15.07 20.69C15.77 17.82 16.94 14.95 19.08 13.15C21.23 11.35 24.25 10.7 27.2 10.51C30.15 10.32 32.9 10.36 35.26 9.5C37.62 8.64 39.7 6.84 42.08 5.09C44.47 3.34 47.2 1.9 50 1.9C52.8 1.9 55.53 3.34 57.92 5.09C60.3 6.84 62.38 8.64 64.74 9.5C67.1 10.36 69.85 10.32 72.8 10.51C75.75 10.7 78.77 11.35 80.92 13.15C83.06 14.95 84.23 17.82 84.93 20.69C85.63 23.56 86.07 26.28 87.33 28.45C88.58 30.62 90.71 32.36 92.85 34.4C94.99 36.45 96.88 38.89 97.37 41.65C97.86 44.4 96.91 47.35 95.6 50Z' fill='none' stroke='%230a1430' stroke-width='4.2'/%3E%3Cpath d='M95.6 50C94.29 52.65 92.88 55.01 92.45 57.48C92.01 59.95 92.53 62.66 92.85 65.6C93.17 68.54 93.05 71.63 91.66 74.05C90.26 76.47 87.64 78.12 84.93 79.31C82.22 80.5 79.62 81.4 77.7 83.02C75.78 84.63 74.44 87.03 72.8 89.49C71.16 91.95 69.08 94.24 66.45 95.2C63.82 96.16 60.76 95.74 57.92 94.91C55.08 94.08 52.51 93.1 50 93.1C47.49 93.1 44.92 94.08 42.08 94.91C39.24 95.74 36.18 96.16 33.55 95.2C30.92 94.24 28.84 91.95 27.2 89.49C25.56 87.03 24.22 84.63 22.3 83.02C20.38 81.4 17.78 80.5 15.07 79.31C12.36 78.12 9.74 76.47 8.34 74.05C6.95 71.63 6.83 68.54 7.15 65.6C7.47 62.66 7.99 59.95 7.55 57.48C7.12 55.01 5.71 52.65 4.4 50C3.09 47.35 2.14 44.4 2.63 41.65C3.12 38.89 5.01 36.45 7.15 34.4C9.29 32.36 11.42 30.62 12.67 28.45C13.93 26.28 14.37 23.56 15.07 20.69C15.77 17.82 16.94 14.95 19.08 13.15C21.23 11.35 24.25 10.7 27.2 10.51C30.15 10.32 32.9 10.36 35.26 9.5C37.62 8.64 39.7 6.84 42.08 5.09C44.47 3.34 47.2 1.9 50 1.9C52.8 1.9 55.53 3.34 57.92 5.09C60.3 6.84 62.38 8.64 64.74 9.5C67.1 10.36 69.85 10.32 72.8 10.51C75.75 10.7 78.77 11.35 80.92 13.15C83.06 14.95 84.23 17.82 84.93 20.69C85.63 23.56 86.07 26.28 87.33 28.45C88.58 30.62 90.71 32.36 92.85 34.4C94.99 36.45 96.88 38.89 97.37 41.65C97.86 44.4 96.91 47.35 95.6 50Z' fill='none' stroke='url(%23a)' stroke-width='2.9'/%3E%3Cpath d='M92.45 42.52C92.88 44.99 94.29 47.35 95.6 50C96.91 52.65 97.86 55.6 97.37 58.35M87.33 71.55C86.07 73.72 85.63 76.44 84.93 79.31C84.23 82.18 83.06 85.05 80.92 86.85M64.74 90.5C62.38 91.36 60.3 93.16 57.92 94.91C55.53 96.66 52.8 98.1 50 98.1M35.26 90.5C32.9 89.64 30.15 89.68 27.2 89.49C24.25 89.3 21.23 88.65 19.08 86.85M12.67 71.55C11.42 69.38 9.29 67.64 7.15 65.6C5.01 63.55 3.12 61.11 2.63 58.35M7.55 42.52C7.99 40.05 7.47 37.34 7.15 34.4C6.83 31.46 6.95 28.37 8.34 25.95M22.3 16.98C24.22 15.37 25.56 12.97 27.2 10.51C28.84 8.05 30.92 5.76 33.55 4.8M50 6.9C52.51 6.9 55.08 5.92 57.92 5.09C60.76 4.26 63.82 3.84 66.45 4.8M77.7 16.98C79.62 18.6 82.22 19.5 84.93 20.69C87.64 21.88 90.26 23.53 91.66 25.95' fill='none' stroke='%230a1430' stroke-width='4.2'/%3E%3Cpath d='M92.45 42.52C92.88 44.99 94.29 47.35 95.6 50C96.91 52.65 97.86 55.6 97.37 58.35M87.33 71.55C86.07 73.72 85.63 76.44 84.93 79.31C84.23 82.18 83.06 85.05 80.92 86.85M64.74 90.5C62.38 91.36 60.3 93.16 57.92 94.91C55.53 96.66 52.8 98.1 50 98.1M35.26 90.5C32.9 89.64 30.15 89.68 27.2 89.49C24.25 89.3 21.23 88.65 19.08 86.85M12.67 71.55C11.42 69.38 9.29 67.64 7.15 65.6C5.01 63.55 3.12 61.11 2.63 58.35M7.55 42.52C7.99 40.05 7.47 37.34 7.15 34.4C6.83 31.46 6.95 28.37 8.34 25.95M22.3 16.98C24.22 15.37 25.56 12.97 27.2 10.51C28.84 8.05 30.92 5.76 33.55 4.8M50 6.9C52.51 6.9 55.08 5.92 57.92 5.09C60.76 4.26 63.82 3.84 66.45 4.8M77.7 16.98C79.62 18.6 82.22 19.5 84.93 20.69C87.64 21.88 90.26 23.53 91.66 25.95' fill='none' stroke='url(%23o)' stroke-width='2.9'/%3E%3C/svg%3E");animation:bq-tour 40s linear infinite}
.av[data-cad="heraut"]::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3ClinearGradient id='o' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23fff3c6'/%3E%3Cstop offset='.55' stop-color='%23e9bd5a'/%3E%3Cstop offset='1' stop-color='%23a06f22'/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx='50' cy='50' r='45.6' fill='none' stroke='%23101a3a' stroke-width='8.8' opacity='.72'/%3E%3Cpath d='M55.42 94.97L59.89 94.21L64.25 93L68.47 91.36L72.51 89.31L76.32 86.87L79.87 84.06L83.12 80.9L86.04 77.44L88.6 73.71L90.77 69.74L92.54 65.57L93.88 61.24L94.79 56.81L95.24 52.3L95.25 47.77L94.8 43.27L93.9 38.83L92.57 34.5L90.81 30.33L88.64 26.35L86.08 22.61L83.17 19.15L79.92 15.99L76.38 13.17L72.57 10.72M44.58 94.97L40.11 94.21L35.75 93L31.53 91.36L27.49 89.31L23.68 86.87L20.13 84.06L16.88 80.9L13.96 77.44L11.4 73.71L9.23 69.74L7.46 65.57L6.12 61.24L5.21 56.81L4.76 52.3L4.75 47.77L5.2 43.27L6.1 38.83L7.43 34.5L9.19 30.33L11.36 26.35L13.92 22.61L16.83 19.15L20.08 15.99L23.62 13.17L27.43 10.72' fill='none' stroke='%238a5f1e' stroke-width='1.1'/%3E%3Cpath d='M63.42 93.37Q67.61 91.93 68.38 86.85Q63.69 88.95 63.42 93.37ZM72.28 89.56Q76 87.3 75.69 82.27Q71.63 85.26 72.28 89.56ZM80.14 83.95Q83.24 81.02 81.9 76.27Q78.63 79.97 80.14 83.95ZM86.64 76.81Q88.99 73.37 86.73 69.09Q84.36 73.31 86.64 76.81ZM91.48 68.46Q93.02 64.68 89.97 61.05Q88.57 65.58 91.48 68.46ZM94.44 59.28Q95.13 55.34 91.46 52.5Q91.07 57.12 94.44 59.28ZM95.4 49.67Q95.25 45.76 91.15 43.81Q91.73 48.31 95.4 49.67ZM94.3 40.08Q93.35 36.38 89.03 35.36Q90.51 39.54 94.3 40.08ZM91.21 30.94Q89.53 27.6 85.19 27.52Q87.47 31.21 91.21 30.94ZM86.25 22.66Q83.95 19.81 79.8 20.63Q82.74 23.68 86.25 22.66ZM79.65 15.62Q76.87 13.37 73.08 15.01Q76.51 17.32 79.65 15.62ZM71.71 10.13Q68.6 8.56 65.32 10.91Q69.07 12.4 71.71 10.13ZM36.58 93.37Q32.31 92.2 28.8 95.95Q33.85 96.87 36.58 93.37ZM27.72 89.56Q23.86 87.54 19.72 90.41Q24.38 92.34 27.72 89.56ZM19.86 83.95Q16.58 81.23 12.02 83.12Q16.08 85.93 19.86 83.95ZM13.36 76.81Q10.79 73.52 6.03 74.39Q9.34 77.92 13.36 76.81ZM8.52 68.46Q6.74 64.78 2.01 64.63Q4.44 68.69 8.52 68.46ZM5.56 59.28Q4.62 55.39 0.12 54.26Q1.61 58.65 5.56 59.28ZM4.6 49.67Q4.5 45.76 0.44 43.75Q0.95 48.26 4.6 49.67ZM5.7 40.08Q6.41 36.32 2.94 33.56Q2.5 37.98 5.7 40.08ZM8.79 30.94Q10.26 27.5 7.51 24.14Q6.18 28.27 8.79 30.94ZM13.75 22.66Q15.86 19.67 13.93 15.9Q11.81 19.57 13.75 22.66ZM20.35 15.62Q22.98 13.2 21.92 9.21Q19.13 12.26 20.35 15.62ZM28.29 10.13Q31.29 8.36 31.1 4.33Q27.82 6.68 28.29 10.13Z' fill='%23c8923a'/%3E%3Cpath d='M58.98 94.3Q61.4 98.14 66.65 97.72Q63.46 93.54 58.98 94.3ZM68.14 91.4Q71.26 94.58 76.21 93.09Q72.28 89.74 68.14 91.4ZM76.48 86.63Q80.13 89.03 84.56 86.58Q80.1 84.18 76.48 86.63ZM83.63 80.2Q87.62 81.75 91.36 78.48Q86.59 77.11 83.63 80.2ZM89.25 72.41Q93.4 73.06 96.3 69.16Q91.45 68.84 89.25 72.41ZM93.1 63.61Q97.21 63.37 99.18 59.04Q94.47 59.73 93.1 63.61ZM95.01 54.19Q98.88 53.12 99.87 48.56Q95.51 50.2 95.01 54.19ZM94.87 44.58Q98.36 42.75 98.36 38.19Q94.53 40.66 94.87 44.58ZM92.71 35.22Q95.67 32.75 94.73 28.39Q91.57 31.54 92.71 35.22ZM88.62 26.52Q90.94 23.55 89.14 19.58Q86.77 23.24 88.62 26.52ZM82.79 18.89Q84.38 15.57 81.84 12.15Q80.34 16.14 82.79 18.89ZM75.47 12.66Q76.31 9.17 73.18 6.43Q72.57 10.54 75.47 12.66ZM41.02 94.3Q40.28 89.82 35.29 88.16Q36.6 93.25 41.02 94.3ZM31.86 91.4Q32.08 86.95 27.64 84.32Q27.84 89.48 31.86 91.4ZM23.52 86.63Q24.65 82.41 20.94 78.97Q20.06 83.96 23.52 86.63ZM16.37 80.2Q18.34 76.4 15.49 72.33Q13.61 76.93 16.37 80.2ZM10.75 72.41Q13.42 69.17 11.53 64.69Q8.78 68.7 10.75 72.41ZM6.9 63.61Q10.12 61.06 9.25 56.38Q5.79 59.65 6.9 63.61ZM4.99 54.19Q8.61 52.42 8.74 47.76Q4.75 50.17 4.99 54.19ZM5.13 44.58Q8.95 43.63 10.04 39.2Q5.72 40.69 5.13 44.58ZM7.29 35.22Q11.14 35.1 13.09 31.09Q8.66 31.62 7.29 35.22ZM11.38 26.52Q15.08 27.21 17.77 23.78Q13.43 23.37 11.38 26.52ZM17.21 18.89Q20.61 20.31 23.89 17.59Q19.83 16.3 17.21 18.89ZM24.53 12.66Q27.48 14.71 31.17 12.8Q27.56 10.73 24.53 12.66Z' fill='url(%23o)' stroke='%237a5216' stroke-width='.35'/%3E%3Cpath d='M44.5 95.2q5.500-4 11 0l-2 2.600q-3.500-2-7 0z' fill='%23e9bd5a' stroke='%237a5216' stroke-width='.4'/%3E%3Cpath d='M50 .8l3.900 4.600L50 13.400l-3.900-8z' fill='%237cc4ff'/%3E%3Cpath d='M50 .8l3.900 4.600H50z' fill='%23fff'/%3E%3Cpath d='M46.100 5.400L50 .8v4.600z' fill='%23cfeaff'/%3E%3Cpath d='M50 5.400h3.900L50 13.400z' fill='%233f86d8'/%3E%3C/svg%3E")}
.av[data-cad="heraut"]::before{display:block;--ep:9%;background:conic-gradient(from 0deg,transparent 0 78%,rgba(255,246,206,.8) 88%,transparent 96%);animation:bq-tour 7s linear infinite}
.av[data-cad="solstice"]::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45.4' fill='none' stroke='%230b2a1c' stroke-width='8'/%3E%3Cpath d='M95.99 50l1.3 5.03M94.49 54l-2.54 4.64M95.18 58.2l2.68 4.29M94.14 62.18l-1.3 6.08M93.22 66.22l-0.33 4.8M90.9 69.7l-0.13 5.42M89.51 73.6l-4.37 4.61M87.42 77.19l-3.19 4.84M85.29 80.83l-3.28 3.23M80.48 81.88l-3.96 2.63M79.2 86.62l-2.83 3.79M75.55 88.71l-2.94 3.88M70.75 88.57l-4.61 1.21M67.34 90.58l-6.27 -1.45M64 93.08l-5.4 2.56M59.7 92.51l-6.2 1.49M55.88 93.38l-5.31 -1.16M52.02 94.97l-5.56 2.2M47.99 94.75l-4.61 1.38M43.94 94.75l-4.29 -2.3M40.43 91.94l-5.77 -2.53M35.82 93.64l-5.59 1.05M31.26 93.85l-3.31 -4.89M28.02 90.85l-5.42 -3.47M24.6 88.48l-5.16 -1.1M22.7 84.24l-6.1 -2.42M18.77 82.66l-5.87 -1.97M14.2 81.28l-2.2 -4.2M12.8 77.02l-0.38 -4.86M13 72.11l-3.96 -3.78M10.5 69.02l-4.14 -2.18M9.15 65.33l-3.81 -5.06M3.78 62.76l-0.41 -5.37M6.05 57.98l0.57 -6.28M4.91 54.06l-0.44 -6.54M5.11 50l2.9 -4.43M6.98 46.13l-1.34 -5.48M5.09 41.85l2.68 -3.91M8.04 38.42l-0.64 -5.58M5.41 33.27l2.33 -6.12M9.75 30.62l1.12 -6.49M12.43 27.56l4.22 -3.34M12.25 22.57l2.31 -5.4M14.05 18.59l5.55 -2.05M18.2 16.74l4.16 -4.54M20.69 13.24l4.73 -0.91M24.28 11.04l6.22 -0.99M27.79 8.73l6.22 0.35M31.83 7.5l4.9 0.27M35.34 4.88l5.12 1.89M40.02 6.29l5.68 0.73M44.17 6.97l5.15 1.89M47.94 4.21l4.85 -0.26M52.02 5.07l5.56 -1.4M56.2 4.22l5.63 0.94M59.65 7.71l4.1 5.08M64.62 5l4.83 -0.86M67.75 8.48l4.89 2.24M71.51 10.03l6.24 -1.31M73.77 14l5.69 2.22M78.24 14.59l5.19 1.28M82.16 16.36l4.95 2.23M85.94 18.6l4.03 3.26M85.93 23.89l0.98 4.64M88.25 27.15l-0.54 4.79M92.01 29.77l-1.64 5.52M94.25 33.39l-0.6 5.5M91.73 38.48l3.52 4.29M95.53 41.74l-0.89 6.26M97.1 45.76l1.26 5.49' stroke='%2312402b' stroke-width='1.150' stroke-linecap='round'/%3E%3Cpath d='M96.44 51.39l3.53 5.56M97.18 55.67l3.47 5.11M94.82 59.53l-3.58 3.36M93.13 63.3l-3.78 3.84M94.01 68.04l-1.51 5.63M88.9 70.19l-0.67 4.77M87.63 74.04l-2.58 3.84M86.14 77.95l-4.59 2.84M83.42 81.01l-4.62 2.22M82.07 85.62l-6.42 0.89M76.35 85.14l-4.61 0.74M75.04 90.51l-4.34 2.75M69.95 89.88l-4.81 -0.62M66.04 90.86l-5.78 1.99M62.69 93.44l-4.68 -0.56M58.54 93.33l-5.19 0.35M54.74 95.12l-4.26 4.68M50.67 94.95l-5.31 -2.14M46.67 94.37l-5.88 -1.14M42.77 93.56l-4.63 0.4M38.99 92.34l-5.37 -1.59M34.41 93.52l-3.81 -4.39M31.71 89.47l-5.57 1.08M26.29 91.06l-3.39 -3.67M25.16 85.29l-1.38 -5.95M20.54 84.75l-5.5 -1.13M16.85 82.66l-6.33 -0.41M14.24 79.41l-5.89 -0.99M11.77 76.07l-0.91 -5.3M10.09 72.25l-5.21 -2.64M9.14 68.19l-0.64 -5.28M7.06 64.67l-0.49 -5.91M7.99 60.25l0.61 -6.13M7.46 56.41l1.92 -5.79M5.31 52.68l-3.02 -4.59M6.83 48.71l-1.71 -4.72M4.23 44.5l-0.53 -4.86M4.98 40.43l0.95 -4.57M6.61 36.61l-2.54 -5.84M10.19 33.68l2.43 -5.31M8.31 28.36l-0.39 -5.91M13.1 26.43l4.54 -1.79M12.17 20.75l2.35 -4.35M15.65 18.13l3.81 -4.25M20.1 16.79l3.81 -5.35M21.46 11.93l4.53 -3.39M27.14 13.01l5.21 -0.56M30.27 10.55l5.32 -0.06M32.73 6l5.22 -0.28M37.09 5.8l4.41 1.36M41.18 5.21l6.02 -0.15M45.34 5.71l4.94 -3.2M49.32 4.83l5.61 0.89M53.5 3.29l5 -1.29M57.86 2.67l4.99 -2.41M61.8 4.61l4.17 3.63M66.02 5.31l5.78 -0.96M69.04 8.9l5.72 1.74M73.21 9.8l4.83 -0.13M77.47 10.98l4.82 1.46M79.75 14.9l3.56 5.02M84.18 16.33l4.79 4.32M83.25 22.66l5.66 2.98M88.58 23.69l3.84 4.29M89.03 28.24l-0.44 5.63M92.7 30.99l-0.91 6.27M95.16 34.58l1.46 5.68M91.96 39.76l3.87 4.19M93.41 43.46l-0.79 5.09M96.04 47.24l2.27 4.74' stroke='%231f6a45' stroke-width='1.150' stroke-linecap='round'/%3E%3Cpath d='M97.8 52.86l2.09 6.2M92.57 56.42l-2.54 4.84M94.45 60.85l-4.43 3.25M91.34 64.12l-3.95 4.87M89.4 67.54l0.69 6.32M91.12 72.93l-3.03 4.07M86.65 74.99l-3.62 5.45M83.69 77.7l-4.38 2.65M83.9 83.4l-3.06 5.5M78.8 83.98l-5.23 1.12M77.62 89.23l-4.59 2.79M73.19 90.17l-4.43 3.96M68.39 89.7l-5.76 -1.88M65.33 92.79l-5.07 1.25M61.41 93.91l-5.27 -2.64M57.81 97.05l-5.13 -1.17M53.26 93.56l-4.43 -2.09M49.3 96.65l-5.54 -1.73M45.29 94.84l-6.07 2.43M41.15 94.94l-4.93 -0.05M36.91 94.81l-4.49 -1.96M33.69 91.56l-6.38 -0.04M30.21 89.57l-6.32 -0.56M26.77 87.59l-2.54 -3.95M21.25 88.35l-1.31 -6.32M20.95 82.26l-4.8 -2.59M16.6 80.99l-3.71 -3.01M13.82 77.98l-6.16 -1.79M12.26 74.11l-4.18 -2.41M10.34 70.58l-1.81 -4.52M9.88 66.44l-3.55 -4.48M7.27 63.18l0.18 -5.72M6.01 59.35l-4.38 -3.61M4.92 55.42l3.43 -5.39M3.73 51.38l2.2 -4.61M5.33 47.32l1.52 -5.52M7.05 43.53l1.55 -4.39M6.39 39.36l0.63 -4.65M5.12 34.67l3.53 -3.01M9.45 31.94l-0.36 -6.45M8.94 27.11l0.25 -4.8M11.7 23.89l3.97 -4.81M15.55 21.67l4.74 -1.29M19.09 19.55l3.98 -2.79M21.77 16.69l1.89 -4.5M23.94 12.98l5.94 -0M26.76 9.75l6.58 -0.21M30.61 8.14l2.28 -4.17M34.66 7.19l5.65 -2.87M38.85 7.12l4.95 -0.77M42.25 3.35l4.52 -1.64M46.59 4.46l5.62 -1.39M50.71 2.79l5.62 2.57M54.94 2.96l5.67 -2.11M58.85 5.05l5.57 0.06M62.45 7.39l3.25 3.56M66.26 8.58l4.99 -1.95M71.02 7.96l4.67 0.21M74.4 10.51l3.28 4.06M77.04 13.93l5.79 2.88M79.11 17.67l3.89 4.27M82.27 20.06l4.07 4.05M87.79 20.78l5.12 2.44M86.48 26.7l0.49 4.62M91.08 28.68l3.98 4.26M93.24 32.28l-1.21 5.37M94.97 36.13l2.73 3.94M93.8 40.69l3.02 4.69M93.11 44.82l-2.97 4.55M94.55 48.67l-1.42 5.56' stroke='%233f9a62' stroke-width='1.150' stroke-linecap='round'/%3E%3Ccircle cx='69.62' cy='9.28' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='72.33' cy='8.53' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='71.01' cy='11.45' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='94.07' cy='39.95' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='96.35' cy='41.6' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='93.24' cy='42.39' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='85.33' cy='78.19' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='85.46' cy='81' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='82.91' cy='79.06' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='49.99' cy='95.2' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='47.87' cy='97.05' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='47.8' cy='93.84' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='14.66' cy='78.17' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='11.89' cy='77.67' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='14.35' cy='75.61' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='5.94' cy='39.93' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='4.6' cy='37.46' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='7.74' cy='38.1' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='30.4' cy='9.27' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='31.5' cy='6.68' r='1.350' fill='%23d8404a'/%3E%3Ccircle cx='32.96' cy='9.54' r='1.350' fill='%23d8404a'/%3E%3C/svg%3E")}
.av[data-cad="solstice"]::before{display:block;z-index:1;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3CradialGradient id='h'%3E%3Cstop offset='0' stop-color='%23ffcf7a' stop-opacity='.85'/%3E%3Cstop offset='1' stop-color='%23ff9a3d' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='l'%3E%3Cstop offset='0' stop-color='%23fffbe8'/%3E%3Cstop offset='.6' stop-color='%23ffd27a'/%3E%3Cstop offset='1' stop-color='%23f0993a'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='50' cy='5' r='5.200' fill='url(%23h)'/%3E%3Ccircle cx='50' cy='5' r='1.900' fill='url(%23l)'/%3E%3Ccircle cx='85.18' cy='21.94' r='5.200' fill='url(%23h)'/%3E%3Ccircle cx='85.18' cy='21.94' r='1.900' fill='url(%23l)'/%3E%3Ccircle cx='93.87' cy='60.01' r='5.200' fill='url(%23h)'/%3E%3Ccircle cx='93.87' cy='60.01' r='1.900' fill='url(%23l)'/%3E%3Ccircle cx='69.52' cy='90.54' r='5.200' fill='url(%23h)'/%3E%3Ccircle cx='69.52' cy='90.54' r='1.900' fill='url(%23l)'/%3E%3Ccircle cx='30.48' cy='90.54' r='5.200' fill='url(%23h)'/%3E%3Ccircle cx='30.48' cy='90.54' r='1.900' fill='url(%23l)'/%3E%3Ccircle cx='6.13' cy='60.01' r='5.200' fill='url(%23h)'/%3E%3Ccircle cx='6.13' cy='60.01' r='1.900' fill='url(%23l)'/%3E%3Ccircle cx='14.82' cy='21.94' r='5.200' fill='url(%23h)'/%3E%3Ccircle cx='14.82' cy='21.94' r='1.900' fill='url(%23l)'/%3E%3C/svg%3E");animation:bq-lueur 2.6s ease-in-out infinite alternate}
@keyframes bq-lueur{from{opacity:.72}to{opacity:1}}
.msg:is(.me,*).bul-messager{background:radial-gradient(circle at calc(100% - 13px) calc(100% - 12px),#f0cf7e 0 2.4px,#b9822d 2.9px 6px,transparent 6.6px),linear-gradient(172deg,#ffffff,#dde7f7);color:#15233f;padding-right:28px;box-shadow:inset 0 0 0 1px #b4c5e2,inset 0 0 0 3px #fdfeff,inset 0 0 0 3.6px #d9b565}
.msg:is(.me,*).bul-messager .a,.msg:is(.me,*).bul-messager time{color:#7d5712}
.msg:is(.me,*).bul-neige{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='58' height='9'%3E%3Cpath d='M0 0h58v3.500c-3 4-7 4.500-10 2.200-3.500 3.600-9 3.800-12.500.4-3 2.300-7 2-9.500-.6-3.500 4-10 4.200-13.500.4C8.500 8 3 7 0 3.500z' fill='%23f4faff'/%3E%3C/svg%3E") top left/58px 9px repeat-x,radial-gradient(1.5px 1.5px at 16% 46%,#fffc 50%,transparent 54%),radial-gradient(1.1px 1.1px at 38% 78%,#fff9 50%,transparent 54%),radial-gradient(1.7px 1.7px at 64% 38%,#fffa 50%,transparent 54%),radial-gradient(1.2px 1.2px at 84% 72%,#fffb 50%,transparent 54%),linear-gradient(165deg,#26558c,#122a52);color:#f0f7ff;padding-top:14px;box-shadow:inset 0 0 0 1px rgba(196,224,255,.5)}
.msg:is(.me,*).bul-neige .a{color:#bfe0ff}
.bdg-guide{background:linear-gradient(160deg,#8fd0ff,#2f74d6);color:#fff}
.bdg-noel{background:linear-gradient(160deg,#c23a46,#7d1724);color:#ffe2a8;box-shadow:inset 0 0 0 1px rgba(255,214,150,.45)}
.bdg svg{display:block}
.bq-ph[data-c="photo_cadre_houx"]{border:6px solid #1f5138;box-shadow:inset 0 0 0 1px #e2b65a,0 0 0 1px #0f2c1e,0 10px 22px rgba(0,0,0,.34)}
.bq-ph[data-c="photo_cadre_houx"]::before,.bq-ph[data-c="photo_cadre_houx"]::after{content:"";position:absolute;width:9px;height:9px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8a8a,#c8323e 60%,#7d1724)}
.bq-ph[data-c="photo_cadre_houx"]::before{left:-7px;top:-7px;box-shadow:9px 2px 0 -1px #c8323e,2px 9px 0 -1px #a82632}
.bq-ph[data-c="photo_cadre_houx"]::after{right:-7px;bottom:-7px;box-shadow:-9px -2px 0 -1px #c8323e,-2px -9px 0 -1px #a82632}
/* à la une : le Pack de Noël */
.bq-af.af-noel{background:radial-gradient(1.6px 1.6px at 12% 22%,#fffc 50%,transparent 54%),radial-gradient(1.2px 1.2px at 34% 9%,#fffa 50%,transparent 54%),radial-gradient(1.8px 1.8px at 57% 27%,#fffb 50%,transparent 54%),radial-gradient(1.2px 1.2px at 71% 12%,#fff9 50%,transparent 54%),radial-gradient(1.5px 1.5px at 93% 24%,#fffb 50%,transparent 54%),radial-gradient(1.3px 1.3px at 47% 52%,#fff8 50%,transparent 54%),
  radial-gradient(58% 60% at 82% 40%,rgba(255,190,104,.34),transparent 70%),radial-gradient(120% 40% at 30% 112%,rgba(222,240,255,.24),transparent 70%),linear-gradient(165deg,#1c4a58,#0c2130 62%,#0a1a26);box-shadow:inset 0 0 0 1.5px rgba(255,211,142,.42),var(--shadow)}
.bq-af.af-noel .bq-af-c{background:linear-gradient(180deg,#ffe3ad,#eea94e);color:#211302}
.bq-af.af-noel .bq-af-c.fait{background:rgba(255,255,255,.16);color:#fff}
.bq-af-f{font-size:12.5px;line-height:1.35;color:#ffe2b0;font-weight:600}
`;
// ------------------------------------------------------------------------------------------------ v361 : neuf bulles de discussion
// Louis, 02/01 : « rajoute aussi des bulles de discussion ». Chaque bulle est une matière (bois, pierre, eau, nuit, papier, foudre, lumière, écailles, nébuleuse) : que des fonds, jamais d'image par-dessus le texte,
// et un contraste d'au moins 4,5 partout. Ce qui bouge ne bouge que sur les trois derniers messages de la conversation : cinquante bulles animées videraient la batterie.
const svgU = (w, h, d) => 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + d + '</svg>') + '")';
const CLOU = (x, y) => "radial-gradient(circle at " + x + " " + y + ",#fbe6bd 0 .7px,#b58d57 1.3px 2.5px,#22120599 3.1px 3.5px,transparent 4.1px)";
const COIN = (x, y) => "linear-gradient(#c8f6ff,#c8f6ff) " + x + " " + y + "/13px 2px no-repeat,linear-gradient(#c8f6ff,#c8f6ff) " + x + " " + y + "/2px 13px no-repeat";
const BOIS = svgU(220, 44, '<g fill="none" stroke="#2c1807" stroke-width="1"><path stroke-opacity=".55" d="M0 21.500h220M0 43.500h220M74 0v21M168 22v21"/><path stroke="#ffdca6" stroke-opacity=".22" d="M0 .5h220M0 22.500h220"/><g stroke-opacity=".26"><path d="M0 5c30 3 44-2 73 1M0 10c20 4 50-3 73 0M0 16c26-3 52 3 73 0M76 6c34-3 60 4 144-1M76 11c26 4 34-4 62 0 24 3 50-3 82 0M76 17c40-4 84 3 144-1"/><path d="M0 27c50 3 96-3 167 1M0 33c36-4 70 3 104-1 22-2 40 2 63 0M0 39c60 3 100-3 167 0M170 28c20 2 30-2 50 0M170 34c16-3 34 3 50 0M170 39c20 2 30-1 50 0"/></g><g stroke-opacity=".4"><ellipse cx="138" cy="11" rx="7" ry="3.400"/><ellipse cx="138" cy="11" rx="3.600" ry="1.500"/><ellipse cx="42" cy="33" rx="6" ry="3"/><ellipse cx="42" cy="33" rx="2.800" ry="1.200"/></g></g>');
const PIERRE = svgU(90, 60, '<g fill="#fff" fill-opacity=".09"><path d="M6 8h3v2H6zM31 4h2v2h-2zM58 12h4v2h-4zM80 7h2v3h-2zM17 27h2v2h-2zM44 33h3v2h-3zM71 29h2v2h-2zM8 47h3v2H8zM35 52h2v2h-2zM63 49h3v2h-3zM84 43h2v2h-2z"/></g><g fill="#000" fill-opacity=".2"><path d="M14 13h4v2h-4zM40 9h2v3h-2zM68 20h3v2h-3zM26 38h4v2h-4zM54 44h2v3h-2zM78 55h4v2h-4zM4 33h2v2H4zM50 22h3v2h-3z"/></g><path d="M0 24l11 5 6-3 14 9M90 50l-16 3-7-6-9 2" fill="none" stroke="#000" stroke-opacity=".22"/>');
const RUNES = svgU(132, 12, '<g fill="none" stroke-linecap="square"><g stroke="#39c6ff" stroke-opacity=".38" stroke-width="3.400"><path d="M4 2v8M4 4l5 3M16 10V2l5 4-5 2M30 2v8M26 5l8 3M42 10l3-8 3 8M43 7h5M57 2v8l5-3M57 2l5 3M70 2l6 8M76 2l-6 8M73 1v10M86 10V2l6 8V2M100 2v8M100 2l5 3-5 2 5 3M115 2v8M112 5l3-3 3 3M112 8l3 2 3-2M126 2l-3 4 3 4M126 2v8"/></g><path stroke="#c9f6ff" stroke-width="1.100" d="M4 2v8M4 4l5 3M16 10V2l5 4-5 2M30 2v8M26 5l8 3M42 10l3-8 3 8M43 7h5M57 2v8l5-3M57 2l5 3M70 2l6 8M76 2l-6 8M73 1v10M86 10V2l6 8V2M100 2v8M100 2l5 3-5 2 5 3M115 2v8M112 5l3-3 3 3M112 8l3 2 3-2M126 2l-3 4 3 4M126 2v8"/></g>');
const VAGUES = svgU(96, 22, '<path d="M0 9c12 0 12-6 24-6s12 6 24 6 12-6 24-6 12 6 24 6v13H0z" fill="#1c6c9e"/><path d="M0 15c9 0 13-7 22-8 8-1 11 5 6 6-3 .6-4-1.600-2.600-2.600 1 5 9 5.600 16.600 2.600 10-4 17-6 26-4 9 2 9 7 4 6.600-2.400-.2-2.600-2-1.400-2.800 2 4.200 12 4.200 25.400 2.200v7H0z" fill="#3fa9d3"/><path d="M0 15c9 0 13-7 22-8 8-1 11 5 6 6-3 .6-4-1.600-2.600-2.600 1 5 9 5.600 16.600 2.600 10-4 17-6 26-4 9 2 9 7 4 6.600-2.400-.2-2.600-2-1.400-2.800 2 4.200 12 4.200 25.400 2.200" fill="none" stroke="#ecfcff" stroke-width="1.500" stroke-linecap="round"/><g fill="#f3fdff"><circle cx="31" cy="6" r="1"/><circle cx="35" cy="8.500" r=".7"/><circle cx="74" cy="7" r="1"/><circle cx="78" cy="9.500" r=".7"/><circle cx="52" cy="17.500" r=".7"/></g>');
const ETOILES = (c, n) => svgU(120, 74, [[9, 12, 1.1], [27, 31, .7], [41, 8, .8], [58, 22, 1.2], [73, 46, .7], [88, 13, .9], [103, 33, .7], [114, 58, 1], [18, 55, .9], [47, 62, .7], [66, 67, .8], [93, 64, .6], [33, 47, .5], [80, 29, .5], [6, 36, .5], [52, 40, .5]].filter((_, i) => i % 2 === n || n > 1).map(e => '<circle cx="' + e[0] + '" cy="' + e[1] + '" r="' + e[2] + '" fill="' + c + '"' + (e[2] < .8 ? ' fill-opacity=".5"' : "") + '/>').join("") + (n === 1 ? "" : '<path d="M58 17.500l.8 3.700 3.700.8-3.700.8-.8 3.700-.8-3.700-3.700-.8 3.700-.8z" fill="' + c + '"/>'));
const LUNE = svgU(28, 28, '<defs><radialGradient id="h"><stop offset=".3" stop-color="#dfe6ff" stop-opacity=".5"/><stop offset="1" stop-color="#dfe6ff" stop-opacity="0"/></radialGradient></defs><circle cx="14" cy="14" r="14" fill="url(#h)"/><path d="M17.500 5.800a8.600 8.600 0 1 0 5 12.600A7.400 7.400 0 0 1 17.500 5.800z" fill="#f6f2dc"/><path d="M12 9.500a7 7 0 0 0-2.400 6.800" fill="none" stroke="#cfc59a" stroke-opacity=".7"/>');
const FLEUR = (x, y, k, a) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + k + ')">' + [0, 72, 144, 216, 288].map(r => '<path transform="rotate(' + r + ')" d="M0 0C-4.400-2.600-4.600-7.600-1.300-9.600L0-8.300l1.300-1.300C4.600-7.600 4.400-2.600 0 0z" fill="#ffb3cd" stroke="#e5799f" stroke-width=".7"/>').join("") + '<circle r="1.700" fill="#c93b6c"/><g stroke="#c93b6c" stroke-width=".6">' + [20, 92, 164, 236, 308].map(r => '<path transform="rotate(' + r + ')" d="M0-1.500v-3"/>').join("") + '</g></g>';
const BRANCHE = svgU(64, 46, '<path d="M64 41c-10-1-16-6-24-7-7-1-12 2-19 1M47 36c-3-6-2-12-7-17M30 34c-3-4-8-5-10-9" fill="none" stroke="#7a4a3a" stroke-width="2" stroke-linecap="round"/>' + FLEUR(52, 31, 1.1, 12) + FLEUR(38, 20, .92, -18) + FLEUR(24, 33, .84, 30) + '<g fill="#ff9fc0" stroke="#e5799f" stroke-width=".5"><circle cx="19" cy="24" r="2.300"/><circle cx="31" cy="27" r="1.800"/><path d="M10 15c3-2 5 0 4 2-2 1-4 0-4-2zM6 38c2-2 5-1 5 1-2 2-5 1-5-1z"/></g>');
const ECAILLES = (() => { const e = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-9-6C-9 3-4 8 0 10 4 8 9 3 9-6z" fill="url(#e)"/><path d="M-9-6C-9 3-4 8 0 10 4 8 9 3 9-6" fill="none" stroke="#f6b068" stroke-opacity=".8" stroke-width="1"/><path d="M0-4v9" stroke="#ff9a6a" stroke-opacity=".3" stroke-width=".8"/></g>';
  return svgU(36, 20, '<defs><linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0409"/><stop offset=".58" stop-color="#7a1120"/><stop offset="1" stop-color="#cf3347"/></linearGradient></defs><rect width="36" height="20" fill="#3a0810"/>' + [[0, 20], [18, 20], [36, 20], [9, 10], [27, 10], [0, 0], [18, 0], [36, 0], [9, -10], [27, -10]].map(c => e(c[0], c[1])).join("")); })();
const ECLAIR = svgU(40, 30, '<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M39 2l-9 7 5 2-11 8 4 2-9 8" stroke="#7f8cff" stroke-opacity=".5" stroke-width="3.400"/><path d="M39 2l-9 7 5 2-11 8 4 2-9 8" stroke="#eef6ff" stroke-width="1.100"/><path d="M35 11l-3 6M24 19l-8 1" stroke="#b9c6ff" stroke-width=".8"/></g>');
const CSS361 = `/* ---------- v361 : neuf bulles ---------- */
@property --bt{syntax:"<angle>";inherits:false;initial-value:0deg}
.msg:is(.me,*).bul-taverne{border-radius:7px;padding:11px 16px;color:#fff4de;text-shadow:0 1px 1px #2a1607;background:${CLOU("7px", "7px")},${CLOU("calc(100% - 7px)", "7px")},${CLOU("7px", "calc(100% - 7px)")},${CLOU("calc(100% - 7px)", "calc(100% - 7px)")},${BOIS} 0 0/220px 44px,linear-gradient(180deg,#85552d,#6b4221 55%,#5b3618);box-shadow:inset 0 1px 0 #ffe2b04d,inset 0 -2px 1px #0006,0 0 0 1px #35200e}
.msg:is(.me,*).bul-taverne .a{color:#ffe2a8}.msg:is(.me,*).bul-taverne time{color:#fbe8c8}
.msg:is(.me,*).bul-rune{border-radius:9px 12px 8px 13px;padding:10px 14px 20px;color:#f1f5fa;text-shadow:0 1px 1px #0009;background:${RUNES} 50% calc(100% - 5px)/132px 12px repeat-x,linear-gradient(transparent calc(100% - 19px),#0e131a73 calc(100% - 19px)),${PIERRE} 0 0/90px 60px,linear-gradient(160deg,#58616e,#414955 52%,#343b46);box-shadow:inset 1px 1px 0 #ffffff47,inset -1px -2px 2px #0008,0 0 0 1px #1d2229,0 0 14px #58d3ff2e}
.msg:is(.me,*).bul-rune .a{color:#a5ecff}.msg:is(.me,*).bul-rune time{color:#c6d2de}
.msg:is(.me,*).bul-vague{border-radius:17px;padding:10px 14px 25px;color:#eefbff;background:${VAGUES} 0 calc(100% + 1px)/96px 22px repeat-x,radial-gradient(70% 60% at 22% 0,#5fc8f03d,transparent 70%),linear-gradient(180deg,#0f4d7c,#0a345f 58%,#082a50);box-shadow:inset 0 0 0 1px #8fe0ff66}
.msg:is(.me,*).bul-vague .a{color:#9fe6ff}.msg:is(.me,*).bul-vague time{color:#c2e6f6}
.msg:is(.me,*).bul-nuit{border-radius:17px;padding:10px 38px 10px 14px;color:#f1f3ff;background:${LUNE} calc(100% - 6px) 5px/28px 28px no-repeat,${ETOILES("#dfe5ff", 2)} 0 0/120px 74px,radial-gradient(80% 90% at 90% 0,#4b57c452,transparent 70%),linear-gradient(165deg,#1c2260,#0d1138 58%,#190f45);box-shadow:inset 0 0 0 1px #c9d3ff70,0 0 14px #6d78ff2b;text-shadow:0 0 3px #0a0d2c,0 0 2px #0a0d2c}
.msg:is(.me,*).bul-nuit .a{color:#f4e9b4}.msg:is(.me,*).bul-nuit time{color:#c3cbf2}
.msg:is(.me,*).bul-cerisier{border-radius:17px;min-height:44px;box-sizing:border-box;padding:10px 47px 10px 14px;color:#511a33;background:${BRANCHE} calc(100% + 2px) 100%/54px 39px no-repeat,linear-gradient(168deg,#fff6f9,#ffdfea 62%,#ffcbdd);box-shadow:inset 0 0 0 1px #f19abb}
.msg:is(.me,*).bul-cerisier .a{color:#a3215a}.msg:is(.me,*).bul-cerisier time{color:#84355a}
.msg:is(.me,*).bul-etincelles{border:1.5px solid transparent;border-radius:13px;padding:9px 34px 9px 13px;color:#f0f2ff;background:${ECLAIR} calc(100% - 1px) 0/40px 30px no-repeat padding-box,linear-gradient(160deg,#1e1650,#120d31) padding-box,conic-gradient(from var(--bt),#5b6cff,#a6e6ff 8%,#fff 12%,#a6e6ff 16%,#5b6cff 26%,#33248c 44%,#5b6cff 56%,#a6e6ff 60%,#fff 62%,#a6e6ff 65%,#5b6cff 76%,#33248c 90%,#5b6cff) border-box;box-shadow:0 0 13px #6a78ff52}
.msg:is(.me,*).bul-etincelles .a{color:#b6c8ff}.msg:is(.me,*).bul-etincelles time{color:#c3c8f0}
.msg:is(.me,*).bul-systeme{position:relative;isolation:isolate;overflow:hidden;border-radius:3px;padding:12px 15px 11px;color:#e6faff;background:${COIN("0", "0")},${COIN("100%", "0")},${COIN("0", "100%")},${COIN("100%", "100%")},linear-gradient(90deg,#8feaff00,#8feaff8c 30%,#8feaff8c 70%,#8feaff00) 0 5px/100% 1px no-repeat,repeating-linear-gradient(0deg,#9eeaff0f 0 1px,transparent 1px 3px),linear-gradient(180deg,#14507f,#0b2c55 60%,#0a2348);box-shadow:inset 0 0 0 1px #7fe3ff73,0 0 16px #50beff47;text-shadow:0 0 6px #4fc3ff66}
.msg:is(.me,*).bul-systeme .a{color:#9ff0ff;letter-spacing:.02em}.msg:is(.me,*).bul-systeme time{color:#b5dcee}
.msg:is(.me,*).bul-ecailles{position:relative;isolation:isolate;overflow:hidden;border-radius:14px;padding:11px 16px;color:#fff1e4;text-shadow:0 1px 2px #1c0206,0 0 3px #1c0206;background:radial-gradient(104% 120% at 46% 50%,#24040ab8 26%,#24040a52 62%,#24040a00 88%),${ECAILLES} 50% 0/36px 20px;box-shadow:inset 0 0 0 1.5px #e9a351,inset 0 0 0 2.5px #2a050b,0 0 14px #d8433b33}
.msg:is(.me,*).bul-ecailles .a{color:#ffc98c}.msg:is(.me,*).bul-ecailles time{color:#f5cdb4}
.msg:is(.me,*).bul-galaxie{position:relative;isolation:isolate;overflow:hidden;border-radius:18px;padding:11px 15px;color:#fff;text-shadow:0 0 4px #0b0626,0 1px 2px #0b0626;background:${ETOILES("#ffffff", 0)} 0 0/120px 74px,radial-gradient(60% 90% at 88% 8%,#ff6fd17a,transparent 68%),radial-gradient(64% 100% at 8% 96%,#3f8cff85,transparent 68%),radial-gradient(70% 60% at 52% 52%,#8b4dff52,transparent 72%),linear-gradient(150deg,#150c38,#0c0726 60%,#1a0b3a);box-shadow:inset 0 0 0 1px #d7bcff80,0 0 16px #9b6cff40}
.msg:is(.me,*).bul-galaxie .a{color:#ffd0f2}.msg:is(.me,*).bul-galaxie time{color:#d9cdf7}
.msg:is(.bul-systeme,.bul-ecailles,.bul-galaxie)::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:0}
.msg.bul-systeme::before{background:linear-gradient(180deg,transparent,#a8f1ff3d 46%,#e9fdff8f 50%,#a8f1ff1f 54%,transparent)}
.msg.bul-ecailles::before{background:linear-gradient(105deg,transparent 30%,#ffb36b00 38%,#ffcf94 50%,#ffb36b00 62%,transparent 70%);mix-blend-mode:soft-light}
.msg.bul-galaxie::before{background:${ETOILES("#ffffff", 1)} 0 0/120px 74px;opacity:.75}
@media (prefers-reduced-motion:no-preference){
.msg.bul-etincelles:nth-last-child(-n+3){animation:bulTour 3.6s linear infinite}
.msg.bul-systeme:nth-last-child(-n+3)::before{animation:bulBalai 4.6s ease-in-out infinite}
.msg.bul-ecailles:nth-last-child(-n+3)::before{animation:bulReflet 4.8s ease-in-out infinite}
.msg.bul-galaxie:nth-last-child(-n+3)::before{animation:bulScintille 3.4s ease-in-out infinite}}
@keyframes bulTour{to{--bt:360deg}}
@keyframes bulBalai{0%,12%{opacity:0;transform:translateY(-60%)}22%{opacity:1}62%{opacity:1}76%,100%{opacity:0;transform:translateY(60%)}}
@keyframes bulReflet{0%,20%{opacity:0;transform:translateX(-70%)}34%{opacity:1}58%{opacity:1}72%,100%{opacity:0;transform:translateX(70%)}}
@keyframes bulScintille{0%,100%{opacity:.95}50%{opacity:.15}}
.bq-af-b.msg:is(.bul-rune){padding:6px 10px 17px}.bq-af-b.msg:is(.bul-cerisier){padding:8px 50px 8px 12px}.bq-af-b.msg:is(.bul-galaxie,.bul-systeme,.bul-ecailles){padding:8px 12px}
.bq-liste .ic .msg[class*="bul-"]{padding:0;min-height:0}
/* v362 : la photo de la cape, en tête du pack */
#mSheet.bq-tout>.s-vis,#mSheet.bq-tout>.s-h,#mSheet.bq-tout>.sub{display:none}
.bq-riche>.s-h,.bq-riche>.sub,.bq-riche>.bq-scene{flex:none;margin-top:0;margin-bottom:0}
.bq-af.af-pack.af-cape{background:linear-gradient(90deg,#111b4a 32%,#111b4ad9 47%,#111b4a00 74%),url("cape/pionniers.webp?v=1") 100% 26%/60% auto no-repeat,linear-gradient(165deg,#1d2f72,#0b1335)}
.bq-scene.bq-photo{display:block;padding:0;min-height:0;aspect-ratio:4/5;max-height:66vh;width:100%}
.bq-photo>img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 42%}
@media (max-height:800px){.bq-scene.bq-photo{max-height:56vh}}
.bq-tout .bq-riche{-webkit-mask-image:linear-gradient(#000 calc(100% - 26px),transparent);mask-image:linear-gradient(#000 calc(100% - 26px),transparent);padding-bottom:22px;box-sizing:border-box}#bqFin{font-size:14px}#bqFin:empty{display:none}
.bq-photo-b{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;padding:34px 14px 12px;background:linear-gradient(180deg,transparent,#0a0d22b8)}
.bq-scene .bq-photo-b .av{width:48px;height:48px;box-shadow:none}.bq-scene.bq-photo .bq-lot .bq-sceau{width:22px;height:22px;font-size:12px;right:-5px;bottom:-4px}.bq-photo-b .bq-qui{font-size:17px;color:#fff}
`;
const st = document.createElement("style"); st.id = "bqCss"; document.head.append(st);

// ------------------------------------------------------------------------------------------------ la page
// Les filtres (des mots à faire glisser). Sur « Tout » : deux affiches (Aether+, le pack Bêta testeur), puis une rangée par rayon ;
// sur un rayon : tous ses articles, deux par ligne — décorations, bulles, fonds et photos en vitrines carrées éclairées de la
// couleur de l'article, thèmes en petits téléphones, sonneries avec leur instrument.
const sec = document.querySelector('section[data-tab="marche"]');
const RAYONS = [["tout", "Tout"], ["passe", "Passe"], ["cadre", "Décorations"], ["visage", "Expressions"], ["bulle", "Bulles"], ["theme", "Thèmes"], ["sonnerie", "Sonneries"],
  ["photo", "Photo"], ["fond", "Fonds"], ["emo", "Émojis"], ["jeu", "Dans le jeu"]];
if (!RAYONS.some(r => r[0] === rayon)) rayon = "tout";
if (sec) {
  const h = sec.querySelector(".page-h");
  if (h) h.innerHTML = '<h1>Boutique</h1><p class="sub" id="bqSous"></p>';
  const une = NE("div", "bq-une"); une.id = "bqUne"; une.setAttribute("role", "group"); une.setAttribute("aria-label", "À la une");
  const pts = NE("div", "bq-pts"); pts.id = "bqPts"; pts.setAttribute("aria-hidden", "true");
  const chips = NE("div", "bq-chips"); chips.id = "bqChips"; chips.setAttribute("role", "tablist"); chips.setAttribute("aria-label", "Rayons de la boutique");
  for (const [v, l] of RAYONS) { const b = NE("button"); b.type = "button"; b.setAttribute("role", "tab"); b.dataset.bq = v; b.textContent = l; b.onclick = () => choisirRayon(v); chips.append(b); }
  const corps = NE("div"); corps.id = "bqCorps";
  const ad = NE("div", "card bq-admin"); ad.id = "bqAdmin"; ad.hidden = true;
  const bourse = sec.querySelector(".card.bourse");
  (bourse || h).after(chips); chips.after(une); une.after(pts); pts.after(corps);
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
// le bouton du bas : « Boutique », un sac
(function () {
  const b = document.querySelector('nav.tabs [data-go="marche"]'); if (!b) return;
  b.innerHTML = '<span class="tic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5"/></svg></span>Boutique';
  const hl = $("hLumes"); if (hl) hl.setAttribute("aria-label", "Ta bourse de Lumes : ouvrir la boutique");
})();

// ------------------------------------------------------------------------------------------------ articles
const _art = art;
art = function (kind, id) {
  if (kind === "plus") return Object.assign({}, PLUS);
  if (kind === "passe") return Object.assign({}, id === "argent" ? PASSE_ARGENT : PASSE_ART);
  const L = LISTES[kind];
  if (L) { const a = L.find(x => x.id === id); return a ? Object.assign({ kind }, a) : null; }
  return _art(kind, id);
};
const _actif = actif;
actif = function (a) {
  if (a.kind === "cadre" || a.kind === "bulle" || a.kind === "sonnerie" || a.kind === "nom") return monStyle(a.kind) === a.obj;
  if (a.kind === "visage") return monVisage() === a.obj;
  if (NOUVEAUX.has(a.kind)) return false;
  return _actif(a);
};
const SVG_OK = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8.6l3.2 3.2L13 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PORTE = { theme: "Ton thème", cadre: "Sur ta photo", bulle: "Ta bulle", sonnerie: "Ta sonnerie", nom: "Ton nom", fond: "Sur ta photo", visage: "Sur ta photo" };
const offert = () => "Offerte";
const texte = h => String(h).replace(/<span class="bq-plusmini">\+<\/span>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
function etatArticle(a) {   // ce qu'affiche la carte sous le nom
  if (a.base) return actif(a) ? { t: PORTE[a.kind], c: "u", own: true } : { t: offert(a), c: "", own: true };
  if (a.kind === "emo") { const o = aMoi(a.obj); return o ? { t: SVG_OK + (a.prix ? "Dans ton jeu" : "Offert à tous"), c: "a", own: true } : { t: a.prix ? LUME + "<b>" + fmtL(a.prix) + "</b>" : "Offert", c: "", own: false }; }
  const own = a.kind === "plus" ? bq.plus : a.kind === "passe" ? (a.id === "argent" ? argentOk() : !!(passe && passe.premium)) : a.kind === "photo" && a.contenu ? a.contenu.every(aMoi) && (achete(a.obj) || bq.plus || admin()) : aMoi(a.obj);
  const on = actif(a);
  if (on) return { t: a.kind === "fond" && a.id === "aucun" ? "Choisi" : PORTE[a.kind] || "Utilisé", c: "u", own };
  if (own) return { t: SVG_OK + (bqInclus(a.obj) && !achete(a.obj) ? "Avec ton Aether+" : "À toi"), c: "a", own };
  if (a.plus && !a.eur && !a.prix) return { t: '<span class="bq-plusmini">+</span>Avec Aether+', c: "", own };
  if (a.pack && !a.eur && !a.prix) return { t: "Dans le " + NOM_PACK[a.pack][0].replace("Pack Alpha", "pack Alpha"), c: "", own };
  if (a.gagne) return { t: a.gagne > 1 ? a.gagne + " amis invités" : "Invite un ami", c: "", own };
  const p = prixDe(a);
  if (p != null) { if (!enVente(a)) return { t: finVente(a) ? "Plus en vente" : a.soon ? eur(p) : "Bientôt", c: "", own }; return { t: "<b>" + eur(p) + "</b>" + (a.mensuel ? " par mois" : ""), c: "", own }; }
  if (a.prix) return { t: LUME + "<b>" + fmtL(a.prix) + "</b>", c: "", own };
  return { t: "Offert", c: "", own };
}
// l'étiquette de la fiche (à côté du nom)
function etiquette(a) {
  const e = etatArticle(a), k = a.kind;
  if (a.base) return actif(a) ? '<span class="bq-etq ok">' + SVG_OK + PORTE[k] + '</span>' : '<span class="bq-etq calme">' + offert(a) + '</span>';
  if (e.own) return '<span class="bq-etq ok">' + SVG_OK + (k !== "emo" && actif(a) ? (k === "fond" && a.id === "aucun" ? "Choisi" : PORTE[k] || "Utilisé") : k === "plus" ? "Actif" : k === "passe" ? "Ouvert" : "À toi") + '</span>';
  const p = prixDe(a);
  if (k === "plus") return '<span class="bq-etq">' + eur(p) + ' par mois</span>';
  if (p != null) return enVente(a) ? '<span class="bq-etq">' + eur(p) + '</span>' : '<span class="bq-etq calme">' + (finVente(a) ? "Plus en vente" : "Bientôt, " + eur(p)) + '</span>';
  if (a.prix) return '<span class="bq-etq">' + LUME + fmtL(a.prix) + '</span>';
  if (a.plus) return '<span class="bq-etq calme"><span class="bq-plusmini">+</span>Avec Aether+</span>';
  if (a.pack) return '<span class="bq-etq calme">' + NOM_PACK[a.pack][0] + '</span>';
  if (a.gagne) return aMoi(a.obj) ? "" : '<span class="bq-etq calme">À gagner</span>';
  return '<span class="bq-etq calme">Offert</span>';
}

// ------------------------------------------------------------------------------------------------ ce que montre chaque vitrine
const PAYSAGE = "url(\"data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 100'><defs><linearGradient id='c' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#5b8fd8'/><stop offset='.65' stop-color='#f4c58a'/><stop offset='1' stop-color='#e88a5a'/></linearGradient></defs><rect width='160' height='100' fill='url(#c)'/><circle cx='118' cy='58' r='12' fill='#fff2c8' opacity='.9'/><path d='M0 70 30 48 52 62 80 38 112 64 136 52 160 66V100H0z' fill='#4a5a8a'/><path d='M0 82 26 70 58 80 92 66 126 80 160 72V100H0z' fill='#2c3d5c'/><path d='M66 66V50h4v-6h3v6h6v-10h3v-5h3v5h3v10h4v16z' fill='#1c2742'/></svg>") + "\")";
// v355 : les décorations sculptées. L'image fait 160 % du portrait ; l'ensemble est réduit pour garder sa place dans les listes. Un reflet passe sur celles qui ne bougent pas.
const SCULPTES = { plus: 0, beta: 0, lierre: 0, flammes: 1, givre: 0, runes: 0, ailes: 0, dragon: 0, petales: 0, lames: 0, orbite: 1, foudre: 1 }, cadreUrl = (id, fixe) => "cadres/" + id + (fixe ? "_fixe" : "") + ".webp?v=1";
let CSS355 = "@keyframes bq-reflet{0%,58%{background-position:130% 0}100%{background-position:-50% 0}}";
for (const id in SCULPTES) {
  const q = '.av[data-cad="' + id + '"]', u = f => 'url("' + cadreUrl(id, f) + '") center/100% 100% no-repeat', m = u(0);
  CSS355 += q + "{overflow:visible;scale:.78;box-shadow:none}" + q + ">img{border-radius:50%}" + q + "::after{inset:-30%;border-radius:0;-webkit-mask:none;mask:none;background:" + m + ";animation:none}"
    + (SCULPTES[id] ? q + "::before{display:none}@media (prefers-reduced-motion:reduce){" + q + "::after{background:" + u(1) + "}}"
      : q + "::before{display:block;z-index:1;inset:-30%;border-radius:0;opacity:.75;background:linear-gradient(112deg,transparent 43%,rgba(255,255,255,.95) 50%,transparent 57%) 130% 0/260% 100% no-repeat;-webkit-mask:" + m + ";mask:" + m + ";animation:bq-reflet 6.5s ease-in-out infinite}@media (prefers-reduced-motion:reduce){" + q + "::before{display:none}}");
}
CSS355 += ".bq-niche .av[data-cad]{width:66%}.bq-af.af-neuf{background:radial-gradient(70% 70% at 84% 34%,rgba(95,224,160,.34),transparent 70%),radial-gradient(90% 60% at 10% 110%,rgba(120,110,255,.34),transparent 70%),linear-gradient(160deg,#14404a,#0c1f38 60%,#0a1428);box-shadow:inset 0 0 0 1.5px rgba(140,240,200,.4),var(--shadow)}.bq-af.af-neuf .bq-af-c{background:linear-gradient(180deg,#d9fff0,#6fe0b0);color:#04231a}.bq-af.af-neuf .bq-af-v .av{width:112px;height:112px}";
st.textContent = CSS + CSS295 + CSS355 + CSS361 + ".bq-ph{background-image:" + PAYSAGE + "}";
const SVG_GUIDE = '<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path d="M8 .8l1.7 5.500L15.200 8l-5.500 1.700L8 15.200l-1.700-5.500L.8 8l5.500-1.700z" fill="currentColor"/></svg>', SVG_NOEL = '<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path d="M8 1v14M1.900 4.500l12.200 7M14.100 4.500l-12.200 7M8 3.800L6.200 2.200M8 3.800l1.800-1.600M8 12.200l-1.800 1.600M8 12.200l1.800 1.600" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>';
const SVG_COURONNE = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 34 5.5 15l10 8L24 9l8.500 14 10-8L40 34z" fill="#3a1230" stroke="#3a1230" stroke-width="2" stroke-linejoin="round"/><path d="M9 38.500h30" stroke="#3a1230" stroke-width="3.500" stroke-linecap="round"/></svg>';
const SVG_NOTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/></svg>';
const IC_TITRE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.500" y="6" width="17" height="12" rx="3"/><path d="M8 10.500h8M8 14h5"/></svg>';
const IC_CAPE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.500 4.500h7L19 19c-2.300 1-4.700 1.500-7 1.500S7.300 20 5 19z"/><path d="M8.500 4.500c.3 1.800 1.700 3 3.500 3s3.200-1.200 3.500-3"/></svg>';
const IC_COEUR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19.500s-6.500-4.100-6.500-9A3.700 3.700 0 0 1 12 8.200a3.700 3.700 0 0 1 6.500 2.300c0 4.900-6.500 9-6.500 9z"/></svg>';
// la lumière de chaque article : [lumière, fond] — sa vitrine et la scène de sa fiche en sont éclairées
const TEINTES = {
  cadre_plus: ["#8fa2ff", "#16224f"], cadre_beta: ["#e8c46a", "#1b2a5c"], cadre_lierre: ["#63c957", "#143a1c"], cadre_flammes: ["#ff8a3d", "#4a1206"], cadre_givre: ["#8fd0ff", "#123a66"], cadre_runes: ["#8fe8ff", "#1d2a33"],
  bulle_plus: ["#8fa2ff", "#16224f"], bulle_beta: ["#e8c46a", "#1b2a5c"], bulle_cristal: ["#7cc4ff", "#0f2f52"], bulle_braise: ["#ff8a3d", "#4a1708"], bulle_aurore: ["#5ff0b0", "#2a1d4a"],
  bulle_parchemin: ["#e3cb95", "#4a3a1c"], bulle_systeme: ["#7fe3ff", "#0d2f54"], bulle_ecailles: ["#ff9a6a", "#4a0c16"], bulle_galaxie: ["#c9a0ff", "#1a1040"], bulle_cerisier: ["#ffa9c9", "#4a1c36"], bulle_etincelles: ["#a9b4ff", "#1c1450"], bulle_taverne: ["#d9a468", "#3a210e"], bulle_rune: ["#8fe8ff", "#252c36"], bulle_vague: ["#6fd0ee", "#07284a"], bulle_nuit: ["#c6d0ff", "#11153f"], bulle_feuille: ["#7fd06a", "#1d3f1c"],
  sonnerie_plus: ["#8fa2ff", "#16224f"], sonnerie_carillon: ["#dfe3ff", "#262c52"], sonnerie_harpe: ["#7fd3e6", "#0f3a44"], sonnerie_beffroi: ["#d9ae4f", "#3a2a0c"], sonnerie_boite: ["#f2a7c8", "#4a1f33"], sonnerie_flute: ["#9ccf7a", "#24401a"], sonnerie_tambour: ["#e0704f", "#4a160c"],
  nom_or: ["#f1cf7a", "#3a2a0c"], nom_aurore: ["#c59bff", "#2a1a40"], nom_cristal: ["#8fd0ff", "#123a66"], nom_braise: ["#ff8a3d", "#4a1206"],
  pack_photo: ["#f4c58a", "#2c3d5c"], photo_cadre_bois: ["#c98a4f", "#3a220e"], photo_filtre_sepia: ["#d6b48a", "#3a2a1a"],
  pack_beta: ["#e8c46a", "#16245a"], aether_plus: ["#8fa2ff", "#0c1230"], passe_royal: ["#f1cf7a", "#3d1433"],
  fond_etoiles: ["#8f8cff", "#141033"], fond_coeurs: ["#ff9fc4", "#4a1630"], fond_flammes: ["#ff8a3d", "#4a1206"], fond_fleurs: ["#9fd97a", "#1f3f1a"], fond_couronne: ["#c59bff", "#2a1040"],
  skin_arme_obsidienne: ["#9a7dff", "#1b1424"], skin_arme_celeste: ["#7cc4ff", "#123a66"], skin_armure_aube: ["#f1cf7a", "#4a3410"], skin_armure_givre: ["#9fd8ff", "#123a66"], jeton_pseudo: ["#e8c46a", "#3a2a0c"],
  visage_clignement: ["#a9c8ff", "#1c2a52"], visage_regard: ["#8fe3d0", "#123d3a"], visage_sourcils: ["#f2c38a", "#3d2a14"], visage_clin: ["#ff9fc4", "#4a1630"],
  visage_sourire: ["#ffd27a", "#4a3208"], visage_surprise: ["#c59bff", "#2a1a40"], visage_rire: ["#8fa2ff", "#16224f"],
  cadre_ailes: ["#9db8ff", "#1a2560"], cadre_dragon: ["#4fe0a0", "#0c3a2a"], cadre_orbite: ["#b9a0ff", "#1d1a48"], cadre_foudre: ["#9fb4ff", "#1a1f58"], cadre_petales: ["#ff9fc4", "#4a1838"], cadre_lames: ["#b8c6e6", "#242c48"],
  sonnerie_duel: ["#ff8a6a", "#4a1418"], sonnerie_plongee: ["#8fa8ff", "#1b1c58"], sonnerie_heros: ["#f1cf7a", "#3d2a10"], sonnerie_signal: ["#8fe8ff", "#0e3044"], sonnerie_pionniers: ["#e8c46a", "#16245a"],
  fond_galaxie: ["#a79bff", "#171238"], fond_lave: ["#ff8a3d", "#4a1206"], fond_petales: ["#ffa6cb", "#4a2048"], fond_portail: ["#7cb4ff", "#101f5c"], fond_abysses: ["#6fd0ee", "#06263c"], fond_phare: ["#a9bcff", "#101c50"], fond_erables: ["#ffb061", "#4a200c"], fond_nuages: ["#ffcf9c", "#4a2c34"], fond_astres: ["#b9ccf5", "#1c2850"], fond_pionniers: ["#e8c46a", "#16245a"],
  cadre_compagnons: ["#8fc4ff", "#1c2c58"], cadre_heraut: ["#f1cf7a", "#33280f"], cadre_solstice: ["#ffc06a", "#12382a"], bulle_messager: ["#dfe8fb", "#24345c"], bulle_neige: ["#a9d4ff", "#143056"],
  sonnerie_grelots: ["#ffc06a", "#143a2e"], pack_noel: ["#ffc06a", "#133443"], theme_veillee: ["#ffcb7d", "#10202b"],
  fond_dragon: ["#4fcf8a", "#0f3a26"], fond_aurore: ["#c59bff", "#2a1a40"], fond_sceau: ["#d0607f", "#3a0f20"], fond_eclipse: ["#c9d3e6", "#1a2030"] };
function teinte(a) { return TEINTES[a.obj || a.kind + "_" + a.id] || null; }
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
  if (k === "pack") return a.id === "noel" ? '<span class="bq-lot">' + avDeco("solstice") + '</span>' : '<span class="bq-lot">' + avDeco("beta") + '<span class="bq-sceau">α</span></span>';
  if (k === "jeu") return iconeJeu(a);
  if (k === "plus") return avDeco("plus");
  if (k === "passe") return '<span class="bq-couronne">' + SVG_COURONNE + '</span>';
  if (k === "theme") return tel(a.id);
  if (k === "fond") { const s = monPortrait(); return '<span class="av' + (a.c ? " fd-" + a.id : "") + (s ? "" : " ph") + '">' + (s ? '<img alt="" src="' + s + '">' : "") + '</span>'; }
  if (k === "emo") return '<span class="bq-emos">' + a.e.map(x => "<span>" + x + "</span>").join("") + '</span>';
  if (k === "visage") return avPose(a.id, true);
  return "";
}
// la scène de la fiche : l'article sur moi, en grand
function scene(a) {
  const k = a.kind; let h;
  if (k === "cadre" || k === "fond" || k === "visage") h = '<div class="bq-profil">' + vis(a) + '<span class="bq-qui">' + nomDeco() + '</span></div>';
  else if (k === "bulle") h = conv("bul-" + a.id, true);
  else if (k === "sonnerie") h = '<div class="bq-appel">' + instrument(a.id) + '<span data-play></span></div>';
  else if (k === "pack" && a.id === "noel") h = '<div class="bq-profil">' + avDeco("solstice") + '<span class="bq-qui"><span>' + vEsc(myName()) + '</span><span class="bdg bdg-noel">' + SVG_NOEL + '</span></span><span class="msg me bul-neige bq-af-b">On se retrouve au marché !</span></div>';
  else if (k === "pack" && neufs()) return '<div class="bq-scene bq-photo"' + lum(teinte(a)) + '><img src="cape/pionniers.webp?v=1" width="900" height="1125" decoding="async" alt="La Cape des pionniers vue de dos : une boussole d\'or brodée dans un ciel étoilé, et le soleil qui se lève sur les nuages à l\'ourlet"><div class="bq-photo-b"><span class="bq-lot">' + avDeco("beta") + '<span class="bq-sceau">α</span></span><span class="bq-qui"><span>' + vEsc(myName()) + '</span><span class="bdg bdg-beta">α</span></span></div></div>';      // v362 (Louis, 02/01 : « il faudrait que je puisse voir à quoi ressemble la cape, fais quelque chose de beau »)
  else if (k === "pack") h = '<div class="bq-profil"><span class="bq-lot">' + avDeco("beta") + '<span class="bq-sceau">α</span></span><span class="bq-qui"><span>' + vEsc(myName()) + '</span><span class="bdg bdg-beta">α</span></span></div>';
  else h = vis(a);
  return '<div class="bq-scene"' + lum(teinte(a)) + '>' + h + '</div>';
}
apercu = function (a, grand) { return grand ? scene(a) : vis(a); };

// ------------------------------------------------------------------------------------------------ les instruments des sonneries
// v242c : chaque sonnerie a son instrument, dessiné ici (aucune image) et posé dans sa vitrine. Les parties marquées i-bal
// (qui se balancent) et i-sc (qui scintillent) ne s'animent que pendant l'écoute.
const OR = '<stop offset="0" stop-color="#fff6cf"/><stop offset=".42" stop-color="#eec565"/><stop offset="1" stop-color="#9a6f22"/>';
const OMBRE = '<ellipse cx="60" cy="109" rx="34" ry="4.2" fill="#000" opacity=".3"/>';
const CRISTAUX = [[28, 40, 74, 0], [44, 33, 79, -.5], [60, 28, 86, -.2], [76, 33, 79, -.7], [92, 40, 74, -.35]].map(([x, h, b, r]) => {
  const y0 = (24 - 28 * ((x - 20) / 80) * (1 - (x - 20) / 80)).toFixed(1);   // là où le fil s'accroche à la barre
  return '<g class="i-bal" style="--r0:-5deg;--r1:5deg;animation-delay:' + r + 's"><path d="M' + x + " " + y0 + "V" + h + '" stroke="#e8ecff" stroke-width=".9" opacity=".8"/>'
    + '<path d="M' + x + " " + h + "l5.5 8V" + (b - 10) + "L" + x + " " + b + "l-5.5-10V" + (h + 8) + 'z" fill="url(#biC1)" stroke="#6f7bd6" stroke-width="1" stroke-linejoin="round"/>'
    + '<path d="M' + (x - 5.5) + " " + (h + 8) + "l5.5 3 5.5-3M" + x + " " + (h + 11) + "V" + b + '" fill="none" stroke="#fff" stroke-width=".7" opacity=".55"/>'
    + '<path d="M' + (x - 2.9) + " " + (h + 13) + "V" + (b - 17) + '" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".8"/></g>';
}).join("");
const TUYAUX = [74, 66, 58, 51, 44, 38, 32].map((l, i) => {
  const x = 25 + i * 10.2;
  return '<rect x="' + x.toFixed(1) + '" y="20" width="9.4" height="' + l + '" rx="4.4" fill="url(#biF1)" stroke="#6b4a1e" stroke-width="1"/><ellipse cx="' + (x + 4.7).toFixed(1) + '" cy="22.7" rx="3.2" ry="1.6" fill="#3a2610"/>'
    + '<path d="M' + (x + 1.2).toFixed(1) + " " + (20 + l * (.62 + (i % 3) * .08)).toFixed(1) + 'h7" stroke="#8a6630" stroke-width="1" stroke-linecap="round" opacity=".65"/>';
}).join("");
const INSTR = {
  // harpe : colonne à gauche, console en haut, caisse en diagonale, huit cordes
  harpe: '<defs><linearGradient id="biH1" x1="0" y1="0" x2="1" y2="1">' + OR + '</linearGradient><linearGradient id="biH2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d09a5c"/><stop offset="1" stop-color="#7a4a22"/></linearGradient></defs>' + OMBRE
    + '<g fill="none" stroke="#eafcff" stroke-width="1.15" stroke-linecap="round">' + [[42, 20.2, 92.7], [48, 23.8, 84.2], [54, 27.2, 75.7], [60, 29, 67.2], [66, 28.3, 58.7], [72, 25.4, 50.2], [78, 22.7, 41.7], [84, 21.8, 33.2]]
      .map(([x, a, b], i) => '<path class="i-sc" style="animation-delay:' + (-i * .09).toFixed(2) + "s" + (i % 3 === 1 ? ";stroke:var(--c1)" : "") + '" d="M' + x + " " + a + "V" + b + '"/>').join("") + "</g>"
    + '<path d="M33 105h17l48-70-10-9z" fill="url(#biH2)" stroke="#5a3414" stroke-width="1.2" stroke-linejoin="round"/><path d="M33 105 88 26l3 2.6L37.4 105z" fill="#edc48c" opacity=".8"/>'
    + '<path d="M26.5 17C24 46 26 78 30.5 104h8C33.5 78 31.5 46 34 17z" fill="url(#biH1)" stroke="#7a5618" stroke-width="1.2" stroke-linejoin="round"/>'
    + '<path d="M26 18c14-10 26 16 42 8 10-5 16-10 26 0" fill="none" stroke="#7a5618" stroke-width="10.4" stroke-linecap="round"/><path d="M26 18c14-10 26 16 42 8 10-5 16-10 26 0" fill="none" stroke="#eec565" stroke-width="8" stroke-linecap="round"/>'
    + '<path d="M27 16.2c13-9.5 25 15.8 41 8 9.6-4.8 15.6-9.6 24.6-1.6" fill="none" stroke="#fff8d8" stroke-width="1.7" stroke-linecap="round" opacity=".75"/>'
    + '<circle cx="27" cy="15" r="6.6" fill="url(#biH1)" stroke="#7a5618" stroke-width="1.2"/><circle cx="27" cy="15" r="2.3" fill="#7a5618" opacity=".5"/>'
    + '<path d="M25 104h28l3 6H22z" fill="#a87a2c" stroke="#5a3414" stroke-width="1.2" stroke-linejoin="round"/>',
  // cloche du beffroi : sous son joug de bois, elle se balance pendant l'écoute
  beffroi: '<defs><linearGradient id="biB1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f8dc94"/><stop offset=".34" stop-color="#dcac4c"/><stop offset=".76" stop-color="#a87424"/><stop offset="1" stop-color="#6f4812"/></linearGradient>'
    + '<linearGradient id="biB2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bd8048"/><stop offset="1" stop-color="#6b3f1c"/></linearGradient></defs>' + OMBRE
    + '<rect x="24" y="11" width="72" height="13.5" rx="4" fill="url(#biB2)" stroke="#3f230e" stroke-width="1.2"/><path d="M29 14.8h62" stroke="#e7b27c" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>'
    + '<rect x="35" y="10" width="5.5" height="15.5" rx="1.6" fill="#3d4352"/><rect x="79.5" y="10" width="5.5" height="15.5" rx="1.6" fill="#3d4352"/>'
    + '<g class="i-bal" style="--r0:-6deg;--r1:6deg"><path d="M53 24.5v8M67 24.5v8" stroke="#8a5f1e" stroke-width="4.2" stroke-linecap="round"/>'
    + '<path d="M60 80v16" stroke="#6f4812" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="99" r="5.2" fill="#9a6c22" stroke="#4f3410" stroke-width="1.2"/>'
    + '<path d="M48 36c0-7 24-7 24 0 1 20 6 35 21 47v6c-13 3.5-53 3.5-66 0v-6c15-12 20-27 21-47z" fill="url(#biB1)" stroke="#5a3a0c" stroke-width="1.3" stroke-linejoin="round"/>'
    + '<path d="M27 83c15 4.5 51 4.5 66 0v6c-13 3.5-53 3.5-66 0z" fill="#7d5418" opacity=".5"/><path d="M27.6 83.2c14.4 4.4 50.4 4.4 64.8 0" fill="none" stroke="#ffe9a8" stroke-width="1" opacity=".75"/>'
    + '<path d="M48.6 47c7.4 2.5 15.4 2.5 22.8 0M49.3 52c6.7 2.5 14.7 2.5 21.4 0" fill="none" stroke="#7a5216" stroke-width="1.2" opacity=".8"/>'
    + '<path d="M53 38.5c-.5 17-4 29-13.5 41" fill="none" stroke="#fff6cf" stroke-width="3.2" stroke-linecap="round" opacity=".5"/></g>',
  // boîte à musique : couvercle ouvert, cylindre à picots et peigne, manivelle
  boite: '<defs><linearGradient id="biM1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbcfe2"/><stop offset=".5" stop-color="#e88db6"/><stop offset="1" stop-color="#b3527f"/></linearGradient><linearGradient id="biM2" x1="0" y1="0" x2="0" y2="1">' + OR + '</linearGradient></defs>' + OMBRE
    + '<path d="M26 55h68l-5-34q-.4-3-3.4-3H34.4q-3 0-3.4 3z" fill="url(#biM1)" stroke="#7a2f52" stroke-width="1.3" stroke-linejoin="round"/><path d="M32.5 50.5h55L83.8 24H36.2z" fill="#fdeaf2"/>'
    + '<path d="M45 45.5h30L73.2 29H46.8z" fill="#cfe4ff" stroke="#e9bd5a" stroke-width="1.2" stroke-linejoin="round"/><path d="M49 43l6-8" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/>'
    + '<g class="i-bal" style="--r0:-9deg;--r1:9deg;--bd:.42s;transform-origin:50% 100%"><path d="M60 47v7.5" stroke="#b3527f" stroke-width="1.5" stroke-linecap="round"/><path d="M53.8 47.6 60 41.6l6.2 6z" fill="#fff" stroke="#b3527f" stroke-width=".9" stroke-linejoin="round"/>'
    + '<path d="M60 42v-4.4" stroke="#b3527f" stroke-width="2.2" stroke-linecap="round"/><path d="M55.6 34.6q4.4 5 8.8 0" fill="none" stroke="#b3527f" stroke-width="1.4" stroke-linecap="round"/><circle cx="60" cy="34.6" r="2.2" fill="#fde7f0" stroke="#b3527f" stroke-width=".9"/></g>'
    + '<g class="i-sc" style="fill:var(--c1);stroke:#7a2f52" stroke-width=".7" stroke-linejoin="round"><path d="M100.6 30.5v-10.5l6-1.8v3l-4.2 1.3v8.3a2.6 2 0 1 1-1.8-.3z"/><path d="M108.5 14.5v-7l4.2-1.2v2.2l-2.8.8v5.6a1.9 1.5 0 1 1-1.4-.4z"/></g>'
    + '<path d="M21 65h78l-5-10H26z" fill="#3a1628" stroke="#7a2f52" stroke-width="1.3" stroke-linejoin="round"/>'
    + '<rect x="32" y="56.4" width="43" height="6.6" rx="3.3" fill="url(#biM2)" stroke="#7a5618" stroke-width=".8"/><g fill="#fffbe6"><circle cx="37" cy="58.4" r=".85"/><circle cx="43" cy="60.6" r=".85"/><circle cx="48.5" cy="58.2" r=".85"/><circle cx="54.5" cy="60.4" r=".85"/><circle cx="60" cy="58.6" r=".85"/><circle cx="66" cy="60.8" r=".85"/><circle cx="71" cy="58.3" r=".85"/></g>'
    + '<path d="M79 56.5h12.5l1.5 6.5H79z" fill="#d5dcea" stroke="#6b7890" stroke-width=".8" stroke-linejoin="round"/><path d="M81.5 57v6M84.3 57v6M87.1 57v6M89.9 57v6" stroke="#6b7890" stroke-width=".8"/>'
    + '<rect x="21" y="65" width="78" height="36" rx="5" fill="url(#biM1)" stroke="#7a2f52" stroke-width="1.3"/><path d="M25 68.6h70" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".5"/>'
    + '<rect x="27.5" y="72" width="65" height="23" rx="3" fill="none" stroke="#f3d27e" stroke-width="1.3"/><path d="M60 76.5l5.2 7-5.2 7-5.2-7z" fill="#f3d27e" stroke="#9a6f22" stroke-width=".8" stroke-linejoin="round"/>'
    + '<circle cx="30" cy="103.5" r="3" fill="#eec565" stroke="#7a5618" stroke-width=".8"/><circle cx="90" cy="103.5" r="3" fill="#eec565" stroke="#7a5618" stroke-width=".8"/>'
    + '<path d="M99 81h7.5" stroke="#9a6f22" stroke-width="3" stroke-linecap="round"/><g class="i-bal" style="--r0:-34deg;--r1:34deg;--bd:.36s;transform-origin:50% 100%"><path d="M106.5 81V69" stroke="#eec565" stroke-width="2.6" stroke-linecap="round"/><circle cx="106.5" cy="66.5" r="3.7" fill="#fff6cf" stroke="#7a5618" stroke-width=".9"/></g>',
  // flûte de Pan des bergers : sept tuyaux de roseau liés d'une bande
  flute: '<defs><linearGradient id="biF1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b98f4a"/><stop offset=".32" stop-color="#f6e4b0"/><stop offset=".62" stop-color="#e2c27c"/><stop offset="1" stop-color="#a37a38"/></linearGradient></defs>' + OMBRE
    + '<g class="i-bal" style="--r0:-2.5deg;--r1:2.5deg;--bd:1.05s;transform-origin:50% 50%"><g transform="rotate(-9 60 58)">' + TUYAUX
    + '<path d="M22 33.5h77.6v8H22z" style="fill:var(--c1);stroke:color-mix(in srgb,var(--c1) 50%,#000)" stroke-width="1" stroke-linejoin="round"/><path d="M25 37.5h72" stroke="#fff" stroke-width="1.1" stroke-dasharray="3 4.2" stroke-linecap="round" opacity=".6"/>'
    + '<path d="M22 52.5h56.6v3.6H22z" style="fill:color-mix(in srgb,var(--c1) 62%,#000)"/><path d="M99.6 37.5q6 3 4.6 13M99.6 37.5q9.5 4 10.5 10.5" fill="none" style="stroke:var(--c1)" stroke-width="1.6" stroke-linecap="round"/></g></g>',
  // tambour de guerre : fût laqué, peau, lacets, deux mailloches qui frappent pendant l'écoute
  tambour: '<defs><linearGradient id="biT1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c2482a"/><stop offset=".3" stop-color="#f29070"/><stop offset=".66" stop-color="#b93c22"/><stop offset="1" stop-color="#6f1a0e"/></linearGradient>'
    + '<linearGradient id="biT2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9a94a"/><stop offset=".3" stop-color="#fff1b8"/><stop offset=".7" stop-color="#c9973f"/><stop offset="1" stop-color="#7a5618"/></linearGradient>'
    + '<radialGradient id="biT3" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff8e4"/><stop offset="1" stop-color="#d9c08a"/></radialGradient></defs><ellipse cx="60" cy="109" rx="38" ry="4.6" fill="#000" opacity=".3"/>'
    + '<path d="M26 46v44a34 10 0 0 0 68 0V46z" fill="url(#biT1)" stroke="#4a160c" stroke-width="1.3" stroke-linejoin="round"/>'
    + '<path d="M27.5 53.9 35.6 88l8.2-28.2L51.9 90.7 60 61l8.1 29.7 8.1-30.9L84.4 88l8.1-34.1" fill="none" stroke="#f6e8c6" stroke-width="1.6" stroke-linejoin="round" opacity=".9"/>'
    + '<path d="M26 46a34 10 0 0 0 68 0v6a34 10 0 0 1-68 0z" fill="url(#biT2)" stroke="#5a3a0c" stroke-width="1"/><path d="M26 84a34 10 0 0 0 68 0v6a34 10 0 0 1-68 0z" fill="url(#biT2)" stroke="#5a3a0c" stroke-width="1"/>'
    + '<ellipse cx="60" cy="46" rx="34" ry="10" fill="url(#biT3)" stroke="#5a3a0c" stroke-width="1.2"/><ellipse cx="60" cy="46" rx="26.5" ry="6.8" fill="none" stroke="#c9ad74" stroke-width=".8" opacity=".7"/>'
    + '<g class="i-bal" style="--r0:-15deg;--r1:0deg;--bd:.2s;transform-origin:0 0"><path d="M21 9l27 30" stroke="#5a3414" stroke-width="5" stroke-linecap="round"/><path d="M21 9l27 30" stroke="#b97c45" stroke-width="3.2" stroke-linecap="round"/><circle cx="49.5" cy="40.5" r="5.6" fill="#fff3d6" stroke="#5a3414" stroke-width="1.2"/></g>'
    + '<g class="i-bal" style="--r0:15deg;--r1:0deg;--bd:.2s;animation-delay:-.2s;transform-origin:100% 0"><path d="M99 9 72 39" stroke="#5a3414" stroke-width="5" stroke-linecap="round"/><path d="M99 9 72 39" stroke="#b97c45" stroke-width="3.2" stroke-linecap="round"/><circle cx="70.5" cy="40.5" r="5.6" fill="#fff3d6" stroke="#5a3414" stroke-width="1.2"/></g>',
  // trompette du héraut (Aether+) : pavillon doré, bannière qui pend sous le tube
  plus: '<defs><linearGradient id="biP1" x1="0" y1="0" x2="0" y2="1">' + OR + '</linearGradient><linearGradient id="biP2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b3beff"/><stop offset="1" stop-color="#5262d8"/></linearGradient></defs>' + OMBRE
    + '<g class="i-bal" style="--r0:-4deg;--r1:4deg;--bd:.9s"><path d="M33.5 79 64 60v36l-15.2-4-15.3 15z" fill="url(#biP2)" stroke="#2b3478" stroke-width="1.2" stroke-linejoin="round"/>'
    + '<path d="M37 82 60.5 67.4v24l-12.5-3.3L37 99z" fill="none" stroke="#f3d27e" stroke-width="1.1"/><path d="M48.7 72v11.5M43 77.7h11.5" stroke="#fff6cf" stroke-width="2.7" stroke-linecap="round"/></g>'
    + '<g transform="rotate(-32 60 60)"><path d="M1.5 55.5 9 57.5v5l-7.5 2z" fill="#eec565" stroke="#7a5618" stroke-width="1" stroke-linejoin="round"/>'
    + '<rect x="8" y="57" width="76" height="6" rx="3" fill="url(#biP1)" stroke="#7a5618" stroke-width="1.1"/>'
    + '<path d="M78 57c13-1 23-7.5 32-21.5v49c-9-14-19-20.5-32-21.5z" fill="url(#biP1)" stroke="#7a5618" stroke-width="1.2" stroke-linejoin="round"/>'
    + '<ellipse cx="110" cy="60" rx="4" ry="24.5" fill="#fff1b8" stroke="#7a5618" stroke-width="1.2"/><ellipse cx="110.6" cy="60" rx="1.9" ry="18.5" fill="#8a5f1e" opacity=".55"/>'
    + '<rect x="26.5" y="55.3" width="5" height="9.4" rx="1.6" fill="#fff1b8" stroke="#7a5618" stroke-width=".9"/><rect x="61" y="55.3" width="5" height="9.4" rx="1.6" fill="#fff1b8" stroke="#7a5618" stroke-width=".9"/>'
    + '<path d="M11 58.6h65" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".7"/></g>',
  // v295 : les grelots de la veillée, sur leur lanière, sous un brin de sapin
  grelots: '<defs><radialGradient id="biG1" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#fff6cf"/><stop offset=".42" stop-color="#eec565"/><stop offset="1" stop-color="#9a6f22"/></radialGradient></defs>' + OMBRE
    + '<path d="M16 30Q60 58 104 30" fill="none" stroke="#3a1a0c" stroke-width="10" stroke-linecap="round"/><path d="M16 30Q60 58 104 30" fill="none" stroke="#8a4a26" stroke-width="7.4" stroke-linecap="round"/><path d="M18 28.500Q60 55 102 28.500" fill="none" stroke="#d99a66" stroke-width="1.2" stroke-dasharray="3 3.6" stroke-linecap="round" opacity=".8"/><g class="i-bal" style="--r0:-9deg;--r1:9deg;--bd:.24s;animation-delay:0s"><path d="M31 50v-7" stroke="#7a5618" stroke-width="2.4" stroke-linecap="round"/><circle cx="31" cy="62" r="13" fill="url(#biG1)" stroke="#7a5618" stroke-width="1.3"/><path d="M23.85 66.42h14.3" stroke="#5a3a0c" stroke-width="2" stroke-linecap="round"/><circle cx="23.85" cy="66.42" r="2" fill="#5a3a0c"/><circle cx="38.15" cy="66.42" r="2" fill="#5a3a0c"/><path d="M23.46 61.74q0.52 -6.76 6.5 -7.28" fill="none" stroke="#fff8d8" stroke-width="2.6" stroke-linecap="round" opacity=".85"/></g><g class="i-bal" style="--r0:-9deg;--r1:9deg;--bd:.24s;animation-delay:-0.12s"><path d="M89 50v-7" stroke="#7a5618" stroke-width="2.4" stroke-linecap="round"/><circle cx="89" cy="62" r="13" fill="url(#biG1)" stroke="#7a5618" stroke-width="1.3"/><path d="M81.85 66.42h14.3" stroke="#5a3a0c" stroke-width="2" stroke-linecap="round"/><circle cx="81.85" cy="66.42" r="2" fill="#5a3a0c"/><circle cx="96.15" cy="66.42" r="2" fill="#5a3a0c"/><path d="M81.46 61.74q0.52 -6.76 6.5 -7.28" fill="none" stroke="#fff8d8" stroke-width="2.6" stroke-linecap="round" opacity=".85"/></g><g class="i-bal" style="--r0:-9deg;--r1:9deg;--bd:.24s;animation-delay:-0.2s"><path d="M60 58.5v-7" stroke="#7a5618" stroke-width="2.4" stroke-linecap="round"/><circle cx="60" cy="74" r="16.5" fill="url(#biG1)" stroke="#7a5618" stroke-width="1.3"/><path d="M50.92 79.61h18.15" stroke="#5a3a0c" stroke-width="2" stroke-linecap="round"/><circle cx="50.92" cy="79.61" r="2" fill="#5a3a0c"/><circle cx="69.08" cy="79.61" r="2" fill="#5a3a0c"/><path d="M50.43 73.67q0.66 -8.58 8.25 -9.24" fill="none" stroke="#fff8d8" stroke-width="2.6" stroke-linecap="round" opacity=".85"/></g><path d="M66 24l7 -5.4M66 24l7 5.4M70.6 24.5l7 -5.4M70.6 24.5l7 5.4M75.2 23l7 -5.4M75.2 23l7 5.4M79.8 23.5l7 -5.4M79.8 23.5l7 5.4M84.4 22l7 -5.4M84.4 22l7 5.4M89 22.5l7 -5.4M89 22.5l7 5.4M93.6 21l7 -5.4M93.6 21l7 5.4M98.2 21.5l7 -5.4M98.2 21.5l7 5.4M54 24l-7 -5.4M54 24l-7 5.4M49.4 24.5l-7 -5.4M49.4 24.5l-7 5.4M44.8 23l-7 -5.4M44.8 23l-7 5.4M40.2 23.5l-7 -5.4M40.2 23.5l-7 5.4M35.6 22l-7 -5.4M35.6 22l-7 5.4M31 22.5l-7 -5.4M31 22.5l-7 5.4M26.4 21l-7 -5.4M26.4 21l-7 5.4M21.8 21.5l-7 -5.4M21.8 21.5l-7 5.4" stroke="#2f8a57" stroke-width="2.3" stroke-linecap="round"/><path d="M24 25q36 5 72 0" fill="none" stroke="#174a30" stroke-width="2" stroke-linecap="round"/><path d="M60 26c-7-9-17-9-18-3s9 7 18 3zM60 26c7-9 17-9 18-3s-9 7-18 3z" fill="#c8323e" stroke="#6f1620" stroke-width="1.1" stroke-linejoin="round"/><path d="M57 27l-6 13 5-2 2 5 3-15M63 27l6 13-5-2-2 5-3-15" fill="#a82632" stroke="#6f1620" stroke-width=".9" stroke-linejoin="round"/><circle cx="60" cy="26" r="4" fill="#e2505a" stroke="#6f1620" stroke-width="1"/>',
  // v355 : deux lames qui se croisent ; la porte de l'autre monde ; l'étendard ; l'hexagone ; l'étoile des pionniers
  duel: '<defs><linearGradient id="biD1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4f8ff"/><stop offset=".49" stop-color="#cfdaf0"/><stop offset=".51" stop-color="#8d9cc0"/><stop offset="1" stop-color="#b9c6e2"/></linearGradient><linearGradient id="biD2" x1="0" y1="0" x2="0" y2="1">' + OR + '</linearGradient></defs>' + OMBRE
    + [-38, 38].map((a, i) => '<g class="i-bal" style="--r0:' + (i ? 3 : -3) + 'deg;--r1:' + (i ? -3 : 3) + 'deg;--bd:.4s"><g transform="rotate(' + a + ' 60 62)"><path d="M60 4l5.4 9V78h-10.8V13z" fill="url(#biD1)" stroke="#5a688c" stroke-width="1" stroke-linejoin="round"/><path d="M60 14v56" stroke="#7d8cb2" stroke-width="1.3" opacity=".7"/><path d="M44 77q16 6 32 0l2 5q-18 7-36 0z" fill="url(#biD2)" stroke="#7a5618" stroke-width="1" stroke-linejoin="round"/><path d="M57 83h6v17h-6z" fill="#5a2a1c" stroke="#33150c" stroke-width="1"/><path d="M57 87l6 2.400M57 92l6 2.400M57 96.500l6 2.400" stroke="#c98a5a" stroke-width="1"/><circle cx="60" cy="104" r="4.400" fill="url(#biD2)" stroke="#7a5618" stroke-width="1"/></g></g>').join("")
    + '<path class="i-sc" d="M60 36l2.600 9.400 9.400 2.600-9.400 2.600L60 60l-2.600-9.400L48 48l9.400-2.600z" fill="#fff8e0" opacity=".95"/>',
  plongee: '<defs><radialGradient id="biL1"><stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#bfe2ff"/><stop offset=".72" stop-color="#5a7cf0"/><stop offset="1" stop-color="#2a2f8c"/></radialGradient></defs>' + OMBRE
    + '<circle cx="60" cy="56" r="41" fill="url(#biL1)"/>' + [...Array(16)].map((_, i) => '<path d="M60 56L' + (60 + 41 * Math.cos(i * .3927)).toFixed(1) + " " + (56 + 41 * Math.sin(i * .3927)).toFixed(1) + '" stroke="' + ["#fff", "#9fd6ff", "#d9b8ff", "#8ff0e0"][i % 4] + '" stroke-width="' + (i % 2 ? 1.2 : 2.6) + '" opacity=".55"/>').join("")
    + '<circle cx="60" cy="56" r="42" fill="none" stroke="#e8f2ff" stroke-width="3"/><circle cx="60" cy="56" r="47" fill="none" stroke="#8fa8ff" stroke-width="1.400" opacity=".8"/><g class="i-sc"><circle cx="60" cy="56" r="10" fill="#fff"/><circle cx="60" cy="56" r="17" fill="none" stroke="#fff" stroke-width="1.200" opacity=".7"/></g>',
  heros: '<defs><linearGradient id="biE1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c83a3a"/><stop offset=".5" stop-color="#9c2430"/><stop offset="1" stop-color="#6e1622"/></linearGradient><linearGradient id="biE2" x1="0" y1="0" x2="0" y2="1">' + OR + '</linearGradient></defs>' + OMBRE
    + '<path d="M29 8h5v98h-5z" fill="url(#biE2)" stroke="#7a5618" stroke-width="1"/><path d="M31.500 1l5 8-5 5-5-5z" fill="url(#biE2)" stroke="#7a5618" stroke-width="1" stroke-linejoin="round"/><path d="M26 19h72v4H26z" fill="url(#biE2)" stroke="#7a5618" stroke-width="1"/><g class="i-bal" style="--r0:-1.500deg;--r1:1.500deg;--bd:1.100s"><path d="M37 23h58v62l-29-13-29 13z" fill="url(#biE1)" stroke="#f1cf7a" stroke-width="2.200" stroke-linejoin="round"/><path d="M66 31l4.600 11.500 11.500 4.600-11.500 4.600L66 63.200l-4.600-11.500-11.500-4.600 11.500-4.600z" fill="#f6dc8c" stroke="#7a5618" stroke-width="1" stroke-linejoin="round"/><path d="M45 29v43M54 29v30" stroke="#fff" stroke-width="1.300" opacity=".16"/></g>',
  signal: '<defs><linearGradient id="biS1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eafcff"/><stop offset="1" stop-color="#58c6f2"/></linearGradient></defs>' + OMBRE
    + '<g fill="none" stroke-linejoin="round"><path d="M60 10l40 23v46l-40 23-40-23V33z" stroke="#58c6f2" stroke-width="1.400" opacity=".5"/><path d="M60 20l31 18v36L60 92 29 74V38z" fill="#0b2a40" stroke="url(#biS1)" stroke-width="3.400"/></g><g class="i-sc"><path d="M60 38l15.600 9v18L60 74l-15.600-9V47z" fill="url(#biS1)"/></g><path d="M12 56h7M101 56h7M60 2v5M60 105v5" stroke="#8fe8ff" stroke-width="2" stroke-linecap="round" opacity=".8"/>',
  pionniers: '<defs><linearGradient id="biI1" x1="0" y1="0" x2="1" y2="1">' + OR + '</linearGradient></defs>' + OMBRE + '<circle cx="60" cy="55" r="43" fill="#101c48" stroke="url(#biI1)" stroke-width="4"/><circle cx="60" cy="55" r="36" fill="none" stroke="#f1cf7a" stroke-width="1" stroke-dasharray="1.400 4.200" opacity=".9"/><g class="i-bal" style="--r0:-9deg;--r1:9deg;--bd:1.300s;transform-origin:50% 50%">'
    + [[45, 22], [135, 22], [225, 22], [315, 22], [0, 34], [90, 34], [180, 34], [270, 34]].map(([a, l]) => '<g transform="rotate(' + a + ' 60 55)"><path d="M60 ' + (55 - l) + 'L66 49 60 55z" fill="#b07c2c"/><path d="M60 ' + (55 - l) + 'L54 49 60 55z" fill="#ffe8aa"/></g>').join("") + '<circle cx="60" cy="55" r="3.400" fill="#fff6d8"/></g>',
  // carillon d'Aether (la sonnerie de départ) : cinq cristaux pendus à une barre dorée
  carillon: '<defs><linearGradient id="biC1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#e6eaff"/><stop offset=".5" stop-color="#b4beff"/><stop offset="1" stop-color="#8794ee"/></linearGradient><linearGradient id="biC2" x1="0" y1="0" x2="0" y2="1">' + OR + '</linearGradient></defs>'
    + '<ellipse cx="60" cy="109" rx="30" ry="3.6" fill="#000" opacity=".22"/><g transform="translate(0 7)"><circle cx="60" cy="9.5" r="4.2" fill="none" stroke="#eec565" stroke-width="2"/>' + CRISTAUX
    + '<path d="M20 24q40-14 80 0" fill="none" stroke="#7a5618" stroke-width="7.2" stroke-linecap="round"/><path d="M20 24q40-14 80 0" fill="none" stroke="url(#biC2)" stroke-width="5" stroke-linecap="round"/>'
    + '<path d="M22 22.6q38-13 76 0" fill="none" stroke="#fff8d8" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>'
    + '<path class="i-sc" d="M37 84.5l1.3 3.7 3.7 1.3-3.7 1.3L37 94.5l-1.3-3.7-3.7-1.3 3.7-1.3zM86 56l1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1z" fill="#fff" opacity=".9"/></g>'
};
const instrument = id => '<svg class="bq-ins" viewBox="0 0 120 120" aria-hidden="true">' + (INSTR[id] || INSTR.carillon) + "</svg>";

// ------------------------------------------------------------------------------------------------ les cartes
function carte(a) {
  const e = etatArticle(a), on = a.kind !== "emo" && actif(a);
  const b = NE("button", "bq-t" + (a.kind === "theme" ? " tel" : "") + (on ? " on" : "")); b.type = "button";
  let tag = "";
  if (a.soon && !enVente(a)) tag = "Bientôt";
  else if (a.neuf) tag = "Nouveau"; else if (a.anim && !a.pack && rayon !== "theme" && rayon !== "fond") tag = "Animé";      // v357 : dans ces deux rayons, c'est écrit en tête de partie
  else if (a.plus && !a.eur && !a.prix) tag = '<span class="bq-plusmini">+</span>Aether+';
  else if (a.pack && !a.eur && !a.prix) tag = NOM_PACK[a.pack][0];
  else if (a.gagne && !aMoi(a.obj)) tag = "À gagner";
  b.innerHTML = '<span class="bq-niche"' + lum(teinte(a)) + '>' + (tag ? '<span class="bq-tag">' + tag + '</span>' : "") + vis(a) + '</span><span class="bq-tn">' + vEsc(a.nom) + '</span><span class="bq-tp ' + e.c + '">' + e.t + '</span>';
  b.setAttribute("aria-label", a.nom + ", " + texte(e.t));
  b.onclick = () => ouvrirArticle(a.kind, a.id);
  return b;
}
// une sonnerie : son instrument dans sa vitrine ; le rond doré la fait entendre sur place, le reste de la tuile ouvre sa fiche
// (deux boutons côte à côte dans un cadre : un bouton ne peut pas en contenir un autre)
function tuileSon(a, large) {
  const e = etatArticle(a), d = NE("div", "bq-ts" + (large ? " large" : ""));
  const b = NE("button", "bq-t" + (actif(a) ? " on" : "")); b.type = "button";
  b.innerHTML = '<span class="bq-niche"' + lum(teinte(a)) + '>' + (a.plus ? '<span class="bq-tag"><span class="bq-plusmini">+</span>Aether+</span>' : "") + instrument(a.id) + '</span><span class="bq-tn">' + vEsc(a.nom) + '</span><span class="bq-tp ' + e.c + '">' + e.t + '</span>';
  b.setAttribute("aria-label", a.nom + ", " + texte(e.t));
  b.onclick = () => ouvrirArticle(a.kind, a.id);
  const z = NE("span", "bq-sp-z"), p = NE("button", "bq-sp", SVG_PLAY + SVG_STOP); p.type = "button"; p.dataset.nom = a.nom; p.setAttribute("aria-label", "Écouter « " + a.nom + " »");
  p.onclick = () => ecouter(a, p);
  z.append(p); d.append(b, z); reprendreEcoute(a, p); return d;
}
function listeDe(r) {
  // v355 : ce qui vient de sortir passe devant (après l'article de départ et ceux d'Aether+)
  const avec = k => L => { const d = x => !x.obj || x.base || (x.plus && !x.eur) ? 0 : x.neuf ? 1 : 2; return L.map((x, i) => [d(x), i, Object.assign({ kind: k }, x)]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]); };
  const vu = c => montre(c) && (aMoi(c.obj) || (!c.pack && (!c.gagne || ouvertA2("parrainage"))));
  if (r === "theme") return avec("theme")(THEMES.filter(t => montre(t) && (!(t.passe || t.pack) || aAchete(t.obj))));
  if (r === "fond") return avec("fond")(FONDS.filter(t => montre(t) && (!(t.passe || t.pack) || aAchete(t.obj))));
  if (r === "emo") return avec("emo")(EMOS.filter(t => !t.passe || aAchete(t.obj)));
  if (r === "cadre") return avec("cadre")(CADRES.filter(vu));
  if (r === "bulle") return avec("bulle")(BULLES.filter(vu));
  if (r === "sonnerie") return avec("sonnerie")(SONNERIES.filter(vu));
  if (r === "visage") return avec("visage")(VISAGES);
  if (r === "photo") return avec("photo")(PHOTOS);
  if (r === "jeu") return avec("jeu")(JEU);
  return [];
}
// v357 (Louis, 02/01 04:35 et 04:37 : « fais ça en trois phases… la première, tout ce qu'on peut acheter avec les Lumes ; la deuxième, moins cher, payant ; la troisième, plus cher.
// Que ce soit propre, pas tout partout », puis « fais pareil avec tout ») : chaque rayon en trois parties. HAUT : à partir de ce prix, en euros, c'est la troisième ; ce qui est réservé à
// Aether+ ou à un pack y est aussi ; « part » : la place que Louis a choisie (04:44 : le cerisier au prestige, le dragon aux petits prix). Une partie vide ne se montre pas ; un rayon qui n'en a qu'une n'a pas de titre.
const HAUT = { cadre: 1.75, bulle: 1.75 }, partieDe = (r, a) => a.part != null ? a.part : a.pack || a.passe || (a.plus && !a.eur) ? 2 : !a.eur && !a.don ? 0 : (prixDe(a) || 0) >= (HAUT[r] || 3) ? 2 : 1;
function parties(r) {
  if (r === "jeu") return [{ l: listeDe(r) }];
  const P = [[], [], []], rang = a => a.eur || a.don ? 0 : a.plus ? 1 : 2; for (const a of listeDe(r)) P[partieDe(r, a)].push(a);
  const lumes = a => a.passe ? 1e6 : a.prix || 0; P[0].sort((a, b) => lumes(a) - lumes(b)); P[2].sort((a, b) => rang(a) - rang(b));
  const prix = L => { const x = L.filter(a => a.eur || a.don).map(prixDe).filter(v => v != null), m = Math.min(...x); return x.length ? (Math.max(...x) > m ? "Dès " : "") + eur(m) : ""; }, mot = r === "theme" || r === "fond" ? "Animés, " : "";
  const plus = P[2].some(a => a.plus && !a.eur), p3 = prix(P[2]);
  return [{ t: "Avec tes Lumes", n: r === "theme" ? "Les couleurs" : "Gagnées en jouant", l: P[0] }, { t: "Petits prix", n: mot + prix(P[1]), l: P[1] }, { t: "Prestige", n: p3 ? mot + p3 : plus ? "Avec Aether+" : "Éditions limitées", l: P[2] }];
}
// les rayons, dans l'ordre de la page « Tout » : [rayon, titre]
const SECTIONS = [["cadre", "Décorations d'avatar"], ["visage", "Expressions du visage"], ["bulle", "Bulles de discussion"], ["theme", "Thèmes de l'appli"], ["sonnerie", "Sonneries d'appel"],
  ["photo", "Atelier photo"], ["fond", "Fonds de photo"], ["emo", "Émojis du jeu"], ["jeu", "Bientôt dans le jeu"]];
const AIDE = { theme: "Touche un thème pour l'essayer. Il habille l'application et ton lanceur sur PC.", fond: "Le fond se voit derrière ta photo, partout dans l'appli.",
  emo: "Dans le jeu : Menu › Social › Amis › Émojis.", cadre: "Ta décoration se voit autour de ta photo, chez tous tes amis.", bulle: "Ta bulle habille tes messages dans Général et en privé.",
  sonnerie: "Touche le rond doré pour écouter. C'est la sonnerie que tu entends quand un ami t'appelle.", photo: "Dans tes photos du jeu : touche une photo pour choisir un cadre et un filtre.",
  jeu: "Les apparences ne changent que l'allure, jamais les dégâts ni la protection.",
  visage: "L'expression de ta photo de profil, partout dans l'appli et chez tes amis. Tu peux aussi la prendre de trois quarts ou de profil." };
const tuile = (r, a, entier) => r === "sonnerie" ? tuileSon(a, entier && a.plus) : carte(a);
const SVG_CHEV = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';

// ------------------------------------------------------------------------------------------------ à la une
// « Encore 14 jours, jusqu'au 6 janvier » : la vraie date de fin du serveur ; le dernier jour, les heures et les minutes
function resteDe(fin) {
  const t = Date.parse(fin) - horloge(); if (!(t > 0)) return "";
  const j = Math.floor(t / 864e5), h = Math.floor(t % 864e5 / 36e5), m = Math.max(1, Math.floor(t % 36e5 / 6e4)), der = new Date(Date.parse(fin) - 1000).toLocaleDateString("fr-FR", { day: "numeric", month: "long", timeZone: "Europe/Paris" }).replace(" ", "\u00a0");
  return j >= 1 ? "Encore " + j + (j > 1 ? "\u00a0jours" : "\u00a0jour") + ", jusqu'au " + der : "Encore " + (h ? h + " h " + String(m).padStart(2, "0") : m + " min") + ", puis il disparaît";
}
function affiche(cls, a, titre, texteA, cta, fait, visuel, clic, reste) {
  const b = NE("button", "bq-af " + cls); b.type = "button";
  b.innerHTML = '<span class="bq-af-t"><b class="bq-af-n">' + titre + '</b><span class="bq-af-d">' + texteA + '</span>' + (reste ? '<span class="bq-af-f">' + reste + '</span>' : "") + '<span class="bq-af-c' + (fait ? " fait" : "") + '">' + (fait ? SVG_OK : "") + cta + '</span></span><span class="bq-af-v" aria-hidden="true">' + visuel + '</span>';
  b.setAttribute("aria-label", texte(titre) + ". " + texteA + " " + (reste ? reste + ". " : "") + texte(cta));
  b.onclick = clic;
  return b;
}
function jourFr(d) { return new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }); }
let cleUne = "";
function renderUne() {
  const une = $("bqUne"), pts = $("bqPts"); if (!une || !pts) return;
  const pk = Object.assign({ kind: "pack" }, PACKS[0]), pkMoi = aMoi(pk.obj) && !!sess, pkOk = enVente(pk) || pkMoi;
  let lk = ""; try { lk = A.encode(look); } catch (e) {}
  const nl = Object.assign({ kind: "pack" }, PACKS[1]), nlMoi = achete(nl.obj), nlOk = enVente(nl), reste = nlOk && !nlMoi ? resteDe(prixSrv[nl.obj].fin_vente) : "";
  const cle = JSON.stringify([neufs(), nlOk, nlMoi, prixDe(nl), reste, bq.plus, bq.plus_jusqua, prixDe(PLUS), prixDe(pk), pkOk, pkMoi, myName(), lk, (monPortrait() || "").length]);
  if (cle === cleUne && une.childElementCount) return;
  cleUne = cle; une.innerHTML = "";
  const qui = '<span class="bq-af-q"><span class="nm nm-or">' + vEsc(myName()) + '</span><span class="bdg bdg-plus">+</span></span>';
  // v359 (Louis, 02/01 04:51 : « le pack Alpha testeur en premier, en deuxième Aether+, en troisième Nouveautés »)
  if (pkOk) une.append(affiche("af-pack" + (neufs() ? " af-cape" : ""), pk, "Pack Alpha testeur", neufs() ? "La cape, un thème et un fond animés, une sonnerie, le sceau, la bulle et le badge des pionniers. Vendu seulement pendant l'alpha." : "Le badge, le sceau, la bulle, le titre et la cape des pionniers. Vendu seulement pendant l'alpha.",
    pkMoi ? "À toi" : eur(prixDe(pk)), pkMoi, neufs() ? "" : '<span class="bq-lot">' + avDeco("beta") + '<span class="bq-sceau">α</span></span><span class="bq-af-q"><span>' + vEsc(myName()) + '</span><span class="bdg bdg-beta">α</span></span>',
    () => ouvrirArticle("pack", "beta")));
  une.append(affiche("af-plus", PLUS, "Aether+", bq.plus ? "Ouvert" + (bq.plus_jusqua ? " jusqu'au " + jourFr(bq.plus_jusqua) : "") + " : thèmes animés, pseudo qui brille, Couronne d'Aether et ta vue en 1080p." : "Thèmes animés, pseudo qui brille, Couronne d'Aether et ta vue du jeu en 1080p.",
    bq.plus ? "Actif" : eur(prixDe(PLUS)) + " par mois", !!bq.plus,
    avDeco("plus") + qui + '<span class="msg bul-plus bq-af-b">Rendez-vous au hall !</span>', () => ouvrirArticle("plus", "plus")));
  if (neufs()) une.append(affiche("af-neuf", null, "Nouveautés", "Décorations sculptées, fonds et thèmes animés, et de nouvelles sonneries.", "Voir les nouveautés", false,
    avDeco("dragon") + '<span class="bq-af-q"><span>' + vEsc(myName()) + '</span></span>', () => choisirRayon("cadre")));
  if (nlOk) une.append(affiche("af-noel", nl, "Pack de Noël", "Neige sur l'appli, couronne, bulle, sonnerie, cadre et badge.", nlMoi ? "À toi" : eur(prixDe(nl)), nlMoi,
    avDeco("solstice") + '<span class="bq-af-q"><span>' + vEsc(myName()) + '</span><span class="bdg bdg-noel">' + SVG_NOEL + '</span></span><span class="msg bul-neige bq-af-b">Belle veillée !</span>', () => ouvrirArticle("pack", "noel"), reste));
  une.classList.toggle("seule", une.childElementCount === 1);
  pts.innerHTML = ""; if (une.childElementCount > 1) for (let i = 0; i < une.childElementCount; i++) pts.append(NE("i", i ? "" : "on"));
  une.scrollLeft = 0;
}

let cleRendu = "", essaisPortrait = 0, portraitT = 0;
function cleEtat() {
  let lk = "", fd = ""; try { lk = A.encode(look); } catch (e) {} try { fd = monFond(); } catch (e) {}
  return JSON.stringify([rayon, sess ? sess.id : 0, bq.plus, bq.plus_jusqua, bq.styles, bq.badges, bq.admin, achats.map(a => a.objet), recomp.map(x => x.objet), prixSrv, solde(), themeActuel, fd,
    !!(passe && passe.premium), !!(passe && passe.admin), myName(), lk, (monPortrait() || "").length, serveurPret, achatsOk, monVisage(), maVue(), ouvertA2("parrainage"), ouvertA2("cadeaux"), ouvertA2("carte")]);
}
renderMarche = function () {
  const corps = $("bqCorps"); if (!corps || !jourPret) return;
  const so = solde(), att = lumesConnues() ? enAttente() : 0;
  $("mLumes").textContent = so == null ? "—" : fmtL(so);
  const hl = $("hLumesN"); if (hl) hl.textContent = so == null ? "—" : fmtL(so);
  const sous = $("bqSous");
  if (sous) sous.innerHTML = !sess ? "Connecte-toi avec ton compte Aether pour voir ta bourse." : so == null ? "Ta bourse de Lumes apparaîtra après ta première partie."
    : "Ta bourse : " + LUME + "<b>" + fmtL(so) + " Lumes</b>" + (att ? ". " + fmtL(att) + " seront retirées à ta prochaine partie." : "");
  document.querySelectorAll("#bqChips [data-bq]").forEach(b => b.setAttribute("aria-selected", b.dataset.bq === rayon));
  const enPasse = rayon === "passe", tout = rayon === "tout";
  const une = $("bqUne"), pts = $("bqPts"); if (une) une.hidden = !tout; if (pts) pts.hidden = !tout;
  $("mPasse").hidden = !enPasse; corps.hidden = enPasse;
  if (enPasse) { $("mInfo").textContent = ""; cleRendu = ""; if (ecouteB && corps.contains(ecouteB)) stopEcoute(); renderPasse(); majAdminCarte(); return; }
  // la photo du joueur se dessine un peu après le lancement : les vitrines la reprennent dès qu'elle est prête
  if (!monPortrait() && essaisPortrait < 14) { essaisPortrait++; clearTimeout(portraitT); portraitT = setTimeout(() => { try { renderMarche(); } catch (e) {} }, 700); }
  if (tout) renderUne();
  const cle = cleEtat();
  if (cle === cleRendu && corps.childElementCount) { majAdminCarte(); return; }   // rien n'a changé : les rangées gardent leur place, les aperçus ne clignotent pas
  const ou = {}; corps.querySelectorAll(".bq-sec").forEach(x => { ou[x.id] = x.lastChild.scrollLeft; });   // chaque rangée reste là où on l'avait fait glisser
  cleRendu = cle; corps.innerHTML = "";
  if (tout) {
    for (const [r, titre] of SECTIONS) {
      const L = listeDe(r); if (!L.length) continue;
      const s = NE("section", "bq-sec"), c = NE("div", "bq-rang"), hd = NE("h2", "bq-sec-h"), hb = NE("button", "", vEsc(titre) + SVG_CHEV); s.id = "bqSec-" + r;
      hb.type = "button"; hb.setAttribute("aria-label", titre + " : voir tout le rayon"); hb.onclick = () => choisirRayon(r); hd.append(hb);
      for (const a of L) c.append(tuile(r, a, false));
      s.append(hd, c); corps.append(s); if (ou[s.id]) c.scrollLeft = ou[s.id];
    }
    $("mInfo").textContent = "Rien ici ne rend plus fort en combat : seulement ton style, et le soutien au jeu.";
  } else {
    if (AIDE[rayon]) corps.append(NE("p", "bq-aide", AIDE[rayon]));
    if (rayon === "visage") { const b = NE("button", "btn bq-studio", "Choisir ma vue et mon expression"); b.type = "button"; b.onclick = () => ouvrirPhotoProfil(); corps.append(b); }
    const P = parties(rayon), une = P.filter(x => x.l.length).length < 2;
    for (const p of P) {
      if (!p.l.length) continue; const s = NE("section", "bq-part"), g = NE("div", "bq-grille");
      if (!une) { const h = NE("div", "bq-part-h"); h.append(NE("h2", "", vEsc(p.t)), NE("span", "", vEsc(p.n))); s.append(h); }
      for (const a of p.l) g.append(tuile(rayon, a, true)); s.append(g); corps.append(s);
    }
    $("mInfo").textContent = "";
  }
  if (ecouteB && !ecouteB.isConnected) stopEcoute();   // la sonnerie qu'on écoutait n'est plus à l'écran
  majAdminCarte();
};
choisirRayon = function (v) {
  const m = { themes: "theme", fonds: "fond", emojis: "emo", pack: "tout" }; v = m[v] || v;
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
  const riche = $("bqRiche"), haut = riche.scrollTop; riche.innerHTML = "";
  const tout = a.kind === "pack" && a.id === "beta" && neufs(); $("mSheet").classList.toggle("bq-tout", tout);      // v362 : la photo de la cape est grande ; toute la fiche défile, seuls les boutons restent
  const nouveau = NOUVEAUX.has(a.kind) || a.don || a.eur || (a.pack && !aMoi(a.obj));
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
    if (pp) { const pb = NE("button", "bq-play", SVG_PLAY + SVG_STOP + '<span class="l">Écouter</span>'); pb.type = "button"; pb.dataset.nom = a.nom; pb.setAttribute("aria-label", "Écouter « " + a.nom + " »"); pb.onclick = () => ecouter(a, pb); pp.replaceWith(pb); reprendreEcoute(a, pb); }
  }
  $("mSNom").textContent = a.nom;
  const p = prixDe(a);
  $("mSPrix").innerHTML = etiquette(a);
  $("mSDesc").textContent = a.desc || "";
  if (k === "plus") return remplirPlus(riche);
  if (k === "pack") { const ul = NE("ul", "bq-liste"); for (const [o, t, s] of a.contenu) ul.append(ligne(o, t, s || (o === "cape:beta" ? "Chez le tailleur, onglet « Pionniers » : visible ou cachée" : ""))); 
    if (tout) riche.innerHTML = scene(a) + '<div class="s-h"><h2>' + vEsc(a.nom) + '</h2><span class="s-p">' + etiquette(a) + '</span></div><p class="sub">' + vEsc(a.desc) + '</p>';
    riche.append(ul); if (tout) { const fin = NE("p", "sub"); fin.id = "bqFin"; riche.append(fin); riche.scrollTop = haut; } }
  if (k === "photo" && a.contenu) { const ul = NE("ul", "bq-liste"); for (const o of a.contenu) ul.append(ligne(o, nomPhoto(o))); riche.append(ul); }
  const box = $("mSBtns"); box.innerHTML = "";
  const fermer = btn("Fermer", false, fermerArticle);
  const off = l => { const b = btn(l, false, () => {}); b.disabled = true; return b; };
  const etat = $("mSEtat"); etat.textContent = "";
  const e = etatArticle(a);
  // déjà à moi : l'utiliser
  if (e.own || (k === "passe" && a.id !== "argent" && passe && passe.premium)) {
    if (k === "cadre" || k === "bulle" || k === "sonnerie" || k === "nom") {
      const on = monStyle(k) === a.obj;
      if (a.base) { box.append(fermer, on ? off("Sonnerie utilisée") : btn("Choisir cette sonnerie", true, () => mettreStyle(k, null, a))); etat.textContent = on ? "C'est ta sonnerie en ce moment." : "Elle est à toi : tu peux y revenir quand tu veux."; return; }
      box.append(fermer, on ? btn("Retirer", false, () => mettreStyle(k, null, a)) : btn(k === "cadre" ? "Mettre autour de ma photo" : k === "bulle" ? "Utiliser cette bulle" : k === "sonnerie" ? "Choisir cette sonnerie" : "Utiliser", true, () => mettreStyle(k, a.obj, a)));
      etat.textContent = on ? "C'est " + (k === "sonnerie" ? "ta sonnerie." : k === "bulle" ? "ta bulle." : k === "cadre" ? "ta décoration." : "la couleur de ton nom.") + (surServeur(k) || k === "sonnerie" ? "" : SEUL) : bqInclus(a.obj) && !achete(a.obj) ? "Inclus dans ton Aether+." : "À toi pour toujours.";
    } else if (k === "visage") {
      const on = monVisage() === a.obj;
      box.append(fermer, on ? btn("Retirer", false, () => mettreVisage(null)) : btn("Mettre sur ma photo", true, () => mettreVisage(a.obj)));
      etat.textContent = on ? "C'est l'expression de ta photo." + (surServeur("visage") ? "" : SEUL)
        : a.base ? "Offerte à tous : à toi de la mettre." : bqInclus(a.obj) && !achete(a.obj) ? "Inclus dans ton Aether+." : "À toi pour toujours.";
    } else if (k === "fond") {      // v355 : les fonds animés s'achètent en euros, ils se mettent comme les autres
      const on = monFond() === a.id, poser = id => async () => { box.querySelectorAll("button").forEach(b => { b.disabled = true; }); if (await mettreFond(id)) { toast(id === "aucun" ? "Fond retiré" : "Fond « " + a.nom + " » sur ta photo"); fermerArticle(); } else { remplirSheet(); $("mSEtat").textContent = fondMotif(); } };
      box.append(fermer, on ? btn("Retirer mon fond", false, poser("aucun")) : btn("Mettre ce fond", true, poser(a.id))); etat.textContent = on ? "C'est le fond de ta photo." : "À toi pour toujours.";
    } else if (k === "theme") {
      const on = themeActuel === a.id;
      box.append(fermer, on ? off("Thème utilisé") : btn("Utiliser ce thème", true, () => { appliquerTheme(a.id, true); toast("Thème « " + a.nom + " »"); fermerArticle(); }));
      etat.textContent = bqInclus(a.obj) && !achete(a.obj) ? "Inclus dans ton Aether+ : il reste tant que ton abonnement est actif." : "À toi pour toujours.";
    } else if (k === "photo") {
      box.append(fermer, btn("Mes photos du jeu", true, () => { fermerArticle(); ouvrirPhotos(); }));
      etat.textContent = "Touche une de tes photos du jeu pour choisir un cadre et un filtre.";
    } else if (k === "passe" && a.id === "argent") { box.append(fermer, off("Piste d'argent ouverte")); etat.textContent = passe && passe.premium ? "Ton passe royal l'ouvre aussi." : "Elle est à toi pour toute la saison."; }
    else if (k === "passe") { box.append(fermer, off("Passe royal ouvert")); etat.textContent = "La piste dorée et la piste d'argent sont à toi pour toute la saison."; }
    else { const mis = k === "pack" && packMis(a); box.append(fermer, k !== "pack" ? off("À toi") : mis ? off("C'est mis") : btn("Tout mettre", true, () => mettrePack(a))); etat.textContent = k === "pack" && a.id === "noel" ? "Tout est dans tes rayons : le thème, la couronne, la bulle, la sonnerie et le cadre. Le badge est à côté de ton nom." : k === "pack" ? (neufs() ? "Tout est dans tes rayons : le thème, le fond, la décoration, la sonnerie et la bulle. Le badge est à côté de ton nom, et la cape t'attend dans le jeu, chez le tailleur." : "Le badge, la décoration et la bulle sont dans tes rayons. Le titre et la cape sont à toi dans le jeu.") : "À toi pour toujours."; const fin = $("bqFin"); if (fin) { fin.textContent = etat.textContent; etat.textContent = ""; } }      // v363 : la phrase de fin défile avec la liste, elle ne lui prend plus sa place
    return;
  }
  if (a.plus && !a.eur && !a.prix) { box.append(fermer, btn("Découvrir Aether+", true, () => ouvrirArticle("plus", "plus"))); etat.textContent = "Réservé à Aether+ : il s'ouvre avec l'abonnement."; return; }
  if (a.pack && !a.eur && !a.prix) { box.append(fermer, btn("Voir le pack", true, () => ouvrirArticle("pack", NOM_PACK[a.pack][1]))); etat.textContent = "Il fait partie du " + NOM_PACK[a.pack][2] + "."; return; }
  if (a.gagne) { box.append(fermer); if (ouvertA2("parrainage")) box.append(btn("Inviter un ami", true, () => { fermerArticle(); window.a2Inviter(); })); etat.textContent = "Il ne s'achète pas : il se gagne en faisant venir " + (a.gagne > 1 ? a.gagne + " amis." : "un ami."); return; }
  if (!sess) { box.append(fermer, btn("Se connecter", true, () => { fermerArticle(); showLogin(); })); etat.textContent = "Connecte-toi avec ton compte Aether."; return; }
  if (p != null) return remplirEuros(a, box, fermer, off, etat);
  if (a.prix) return remplirLumes(a, box, fermer, off, etat);
  box.append(fermer);
};
// ------------------------------------------------------------------------------------------------ v300 : un thème habille aussi le lanceur
// Louis, 24/12 : « avec à gauche l'app et à droite la vue du lanceur ». Deux vignettes dessinées en CSS avec les couleurs du thème (data-theme), ton
// pseudo, ton niveau et ta bourse. À droite, la colonne du lanceur : mêmes mélanges que Fenetre.cs (Themes.De) ; « nuit » = le lanceur sans thème.
document.head.append(NE("style", "", `
#mSVis:has(>.duo-b){margin:0}
.duo-b{display:flex;flex-direction:column;gap:10px}
.duo{display:grid;grid-template-columns:repeat(2,minmax(0,184px));justify-content:center;gap:12px}
.duo-c{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:0}
.duo-v,.mock.duo-v{position:relative;width:100%;height:clamp(176px,35vh,312px);height:clamp(176px,35dvh,312px);aspect-ratio:auto;box-sizing:border-box;padding:0;border-radius:var(--r-m);overflow:hidden;isolation:isolate;container-type:size;color:var(--text);box-shadow:0 0 0 1px var(--line-2),0 10px 24px rgba(0,0,0,.26)}
.duo-i{position:relative;z-index:1;height:100%;box-sizing:border-box;font-size:calc(100cqw / 15.6);line-height:1.25;display:flex;flex-direction:column}
.duo-v b{font-weight:680}.duo-v .co{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
.duo-m{font-family:var(--display);font-weight:700;line-height:1;background:linear-gradient(180deg,#fff0c2 0%,#f1cf7a 55%,#b98a35 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.duo-p{display:inline-flex;align-items:center;gap:5px;min-height:24px;padding:0 10px;border-radius:var(--r-pill);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line);color:var(--text);font-size:12.5px;font-weight:600}
.duo-p svg{width:13px;height:13px;color:var(--accent)}
.duo-t{margin:0;text-align:center;color:var(--text);font-size:14px;line-height:1.4;text-wrap:balance}
/* à gauche : l'accueil de l'appli */
.duo-a .duo-i{padding:.85em .8em 0;gap:.75em}
.duo-a .h{display:flex;align-items:center;gap:.35em}.duo-a .h svg.e{width:1.35em;height:1.55em;flex:none}.duo-a .duo-m{font-size:1.12em;letter-spacing:.05em}
.duo-a[data-theme="ciel"] .duo-m{background-image:linear-gradient(180deg,#c99a3a 0%,#9a6b12 100%)}
.duo-a .l{margin-left:auto;display:inline-flex;align-items:center;gap:.3em;height:1.75em;padding:0 .6em 0 .45em;border-radius:99px;background:var(--surface);box-shadow:inset 0 0 0 1px var(--edge);font-size:.86em;font-weight:650;font-variant-numeric:tabular-nums}.duo-a .l svg{width:1em;height:1em}
.duo-a .q{display:flex;align-items:flex-end;gap:.6em;padding:2.1em .7em .6em;border-radius:1.2em;background:radial-gradient(90% 120% at 74% 0%,var(--stage-a),transparent 72%),linear-gradient(180deg,var(--stage-b),transparent)}
.duo-a .q .av{width:3.5em;height:3.5em;flex:none;box-shadow:0 0 0 1px var(--accent-line)}
.duo-a .q>span:last-child{display:grid;min-width:0;padding-bottom:.15em}.duo-a .q b{font-size:1.3em;letter-spacing:-.02em;line-height:1.1}.duo-a .q small{font-size:.86em;font-weight:600;color:var(--accent)}
.duo-a .k{display:grid;gap:.5em;padding:.85em .85em .95em;border-radius:1.2em;background:var(--surface);box-shadow:inset 0 0 0 1px var(--edge)}.duo-a .k b{font-size:.98em;letter-spacing:-.01em}
.duo-a .k i{height:.42em;border-radius:9px;background:var(--muted);opacity:.55;width:86%}.duo-a .k i+i{width:58%}
.duo-a .k span{justify-self:start;margin-top:.15em;padding:.42em 1em;border-radius:99px;background:var(--accent-grad);color:var(--on-accent);font-size:.86em;font-weight:680}
.duo-a .g{display:flex;align-items:center;gap:.6em;padding:0 .3em}.duo-a .g i{width:1.9em;height:1.9em;flex:none;border-radius:99px;background:var(--surface-3)}.duo-a .g i+i{width:44%;height:.42em;background:var(--muted);opacity:.55}.duo-a .g.b i+i{width:58%}
.duo-a .n{margin:auto -.8em 0;padding:.7em .9em .8em;display:flex;justify-content:space-between;align-items:center;background:var(--surface-2);box-shadow:inset 0 1px 0 var(--edge)}.duo-a .n i{width:.62em;height:.62em;border-radius:99px;background:var(--muted);opacity:.6}.duo-a .n i.o{width:1.9em;background:var(--accent);opacity:1}
/* à droite : la colonne du lanceur, et un bout de sa vidéo */
.duo-l{--f0:color-mix(in srgb,var(--bg-glow) 42%,var(--bg));--f1:color-mix(in srgb,var(--bg-glow) 15%,var(--bg));--f2:var(--bg);--c:var(--surface);--tr:var(--line);--t:var(--text);--d:var(--muted);--bt:var(--accent-grad);--sb:var(--on-accent);--al:var(--ok);
  --ti:linear-gradient(180deg,color-mix(in srgb,var(--accent) 62%,#fff),var(--accent) 50%,var(--accent-2))}
.duo-l[data-theme="nuit"]{--f0:#0d1630;--f1:#0a1226;--f2:#070c1a;--c:#121c38;--tr:#24325c;--t:#e9eefb;--d:#9aa8cc;--bt:linear-gradient(180deg,#fff0c2,#f1cf7a,#b98a35);--ti:var(--bt);--sb:#060a16;--al:#7fd8a0}
.duo-l[data-theme="forge"]{--f2:color-mix(in srgb,#ff7a2a 12.16%,var(--bg))}.duo-l[data-theme="brasier"]{--f2:color-mix(in srgb,#ff6a1e 16.47%,var(--bg))}.duo-l[data-theme="veillee"]{--f2:color-mix(in srgb,#ff9d3f 12.16%,var(--bg))}
.duo-l[data-theme="ciel"]{--ti:linear-gradient(180deg,#8b7030,#896117)}
.duo-l{background:linear-gradient(90deg,#080e1e,#080e1e66 60%,#080e1e00),linear-gradient(180deg,#39355e,#b0718a 40%,#f0b088 58%,#2a1c2c 60%,#0c0a14)!important}
.duo-l .duo-i{margin-right:1.9em;padding:.95em .95em .75em;color:var(--t);background:linear-gradient(180deg,var(--f0),var(--f1) 50%,var(--f2))}
.duo-l .x{position:absolute;z-index:2;top:.65em;right:.5em;width:.7em;height:.7em;font-size:calc(100cqw / 15.6);color:#e9eefb}
.duo-l .duo-m{font-size:1.05em;letter-spacing:.2em;background-image:var(--ti)}
.duo-l .h{display:flex;align-items:center;gap:.4em}.duo-l .h svg{width:1.3em;height:1.5em;flex:none}
.duo-l .k{margin-top:.9em;padding:.75em .8em .8em;border-radius:.9em;background:var(--c);box-shadow:inset 0 0 0 1px var(--tr);display:grid;grid-template-columns:1fr 1.25fr;gap:.45em .5em}
.duo-l .k>*{display:grid;min-width:0}.duo-l .k .a{grid-column:1/-1}.duo-l .k .a b{font-family:var(--display);font-size:1.12em;line-height:1.15}
.duo-l small{font-size:.78em;color:var(--d)}.duo-l .k b{font-size:1em;font-variant-numeric:tabular-nums}
.duo-l .s{margin-top:auto;padding-top:.5em;display:grid}.duo-l .s b{font-size:.98em}.duo-l .s small{display:flex;align-items:center;gap:.4em}.duo-l .s i{width:.5em;height:.5em;border-radius:9px;background:var(--al)}
.duo-l .j{margin:.6em 0 .55em;padding:.62em 0;border-radius:.7em;text-align:center;font-weight:680;font-size:1.02em;line-height:1.2;background:var(--bt);color:var(--sb)}
.duo-l .f{margin-top:.6em;padding-top:.55em;border-top:1px solid var(--tr);display:flex;justify-content:space-between;gap:.6em}.duo-l .f small:last-child{flex:none}
@container (max-height:285px){.duo-a .g.b{display:none}}
@container (max-height:250px){.duo-a .g{display:none}}
@container (max-height:236px){.duo-l .f,.duo-l .v,.duo-a .k i+i{display:none}.duo-l .k{margin-top:.7em}.duo-l .j{margin-bottom:.2em}.duo-a .q{padding-top:1.1em}.duo-a .duo-i{gap:.55em}}
@container (max-height:200px){.duo-l .s small,.duo-a .k i{display:none}}
@container (max-height:170px){.duo-a .k span,.duo-l .duo-i>small{display:none}}
@container (max-height:140px){.duo-a .k,.duo-l .k{display:none}}
/* v310 : l'animation du thème dans les deux aperçus, derrière le texte (moteur fx241 d'index.html) */
.duo-i>.fx-v,.mock.duo-v>.fx-v{position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none}
.duo-i>.fx-v{z-index:-1}
.mock.duo-a.fx-ok{background-image:var(--sky)}.mock.duo-a.fx-ok::before,.mock.duo-a.fx-ok::after{display:none}
/* la fiche a aussi une case à cocher ou un code à recopier : les vignettes laissent la place */
#mSheet:has(.a2-coche,.bq-code,.bq-etapes) .duo-v{height:clamp(150px,25vh,240px);height:clamp(150px,25dvh,240px)}
@media (max-height:700px){#mSheet:has(.a2-coche,.bq-code,.bq-etapes) .duo-v{height:112px}#mSheet:has(>#mSVis>.duo-b):has(.a2-coche,.bq-code,.bq-etapes) #mSDesc{display:none}}
#mSheet.bq-ouvre .duo-v{animation:duo-pose .32s cubic-bezier(.2,.8,.2,1) both}#mSheet.bq-ouvre .duo-c+.duo-c .duo-v{animation-delay:.05s}
@keyframes duo-pose{from{opacity:0;transform:scale(.96)}}
@media (prefers-reduced-motion:reduce){#mSheet.bq-ouvre .duo-v{animation:none}}
`));
// v355 : le lanceur 18 ne connaît pas encore les six thèmes du 02/01 ; il les prend avec le lanceur 19 (vider LANCEUR_ATTEND ce jour-là)
const LANCEUR_ATTEND = new Set(["petales", "carpes", "systeme", "lucioles", "iles", "pionniers"]), duoT = id => LANCEUR_ATTEND.has(id) ? "Ce thème habille l'application. Ton lanceur sur PC le prendra à sa prochaine mise à jour." : "Ce thème habille l'application et ton lanceur sur PC.";
let duoVu = null;
function duo(id) {
  const n = myName(), so = solde(), niv = nivVu(myLevel || (sess && me() ? +me().niveau || 0 : 0)), lu = so == null ? "—" : fmtL(so), ti = vie && typeof vie.titre === "string" && vie.titre.trim() ? vie.titre.trim().slice(0, 40) : "Aventurier", src = monPortrait();
  const cle = [id, n, lu, niv, ti, (src || "").length].join("|"); if (duoVu && duoVu.cle === cle) return duoVu.z;      // la fiche se redessine souvent : les vignettes restent les mêmes
  const emb = c => '<svg class="' + c + '" aria-hidden="true"><use href="#emblem"/></svg>', z = NE("div", "duo-b");
  z.innerHTML = '<div class="duo" role="img" aria-label="À gauche l\'application, à droite ton lanceur sur PC, avec ce thème"><div class="duo-c"><span class="duo-p"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4.2" y="1.5" width="7.6" height="13" rx="1.8"/><path d="M7 12.2h2" stroke-linecap="round"/></svg>Application</span><div class="mock duo-v duo-a" data-theme="' + id + '"><div class="duo-i"><div class="h">' + emb("e") + '<span class="duo-m">AETHER</span><span class="l">' + LUME + lu + '</span></div>'
    + '<div class="q">' + avDeco("", src) + '<span><b class="co">' + vEsc(n) + '</b><small>' + (niv ? "Niveau " + niv : "Aventurier") + '</small></span></div><div class="k"><b>Ce qui t\'attend</b><i></i><i></i><span>Ouvrir</span></div><div class="g"><i></i><i></i></div><div class="g b"><i></i><i></i></div><div class="n"><i class="o"></i><i></i><i></i><i></i><i></i></div></div></div>'
    + '</div>'
    + '<div class="duo-c"><span class="duo-p"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="8.6" rx="1.6"/><path d="M5.5 13.8h5" stroke-linecap="round"/></svg>Lanceur</span><div class="duo-v duo-l" data-theme="' + id + '"><div class="duo-i"><div class="h">' + emb("") + '<span class="duo-m">AETHER</span></div><div class="k"><span class="a"><b>Aether</b><small class="co">' + vEsc(n) + '</small></span><span><small>Niveau</small><b>' + (niv || "—") + '</b></span><span><small>Lumes</small><b>' + lu + '</b></span><span class="a v"><small class="co">' + vEsc(ti) + '</small></span></div>'
    + '<div class="s"><b>Prêt à jouer</b><small><i></i>Le jeu est à jour</small></div><div class="j">Jouer</div><small>Vérifier les fichiers</small><div class="f"><small class="co">' + vEsc(n) + '</small><small>Se déconnecter</small></div></div><svg class="x" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M1 1l8 8M9 1 1 9"/></svg></div>'
    + '</div></div><p class="duo-t">' + duoT(id) + '</p>';
  duoVu = { cle, z }; return z;
}
const _remplirDuo = remplirSheet;
remplirSheet = function () {
  if (sheetEtape === 2 && sheetArt && !aAchete(sheetArt.obj)) sheetEtape = 0;      // l'achat n'est pas (encore) dans la liste relue : jamais « Confirmer » d'emblée
  _remplirDuo(); const a = sheetArt; if (!a || a.kind !== "theme") return;
  const vis = $("mSVis"), etat = $("mSEtat"), box = $("mSBtns"); vis.innerHTML = ""; vis.append(duo(a.id)); vis.hidden = false; if (window.fx241 && fx241.vue) for (const q of [".duo-a", ".duo-l .duo-i"]) fx241.vue(vis.querySelector(q), a.id, { k: .8 });
  if (/^Aperçu : toute l'appli/.test(etat.textContent)) etat.textContent = "";      // la phrase est sous les vignettes
  const rf = window.refusAchat; if (sheetEtape) window.refusAchat = null; else if (rf && rf.o === a.obj && Date.now() - rf.t < 15000 && !etat.textContent) etat.textContent = rf.m;      // la raison d'un refus reste lisible quand la fiche se redessine
  if (themeActuel === a.id && etat.textContent === "C'est le thème de ton appli.") etat.textContent = LANCEUR_ATTEND.has(a.id) ? "C'est le thème de ton appli. Ton lanceur le prendra à sa prochaine mise à jour." : "C'est ton thème, dans l'appli et dans ton lanceur.";
  if (themeActuel === a.id && (sheetEtape === 2 || (flux && flux.fini && flux.obj === a.obj))) {      // il vient d'être acheté
    etat.textContent = LANCEUR_ATTEND.has(a.id) ? "Il est à toi, et l'appli l'a déjà mis. Ton lanceur le prendra à sa prochaine mise à jour." : "Il est à toi. L'appli l'a déjà mis ; ton lanceur le prend tout seul, avec le même compte.";
    box.innerHTML = ""; box.append(btn("Fermer", true, fermerArticle));
  }
};
// une ligne de liste (contenu d'un pack, avantages d'Aether+) : à gauche, l'article lui-même en petit
function icone(o) {
  if (o === "badge_beta") return '<span class="bdg bdg-beta" style="margin:0">α</span>';
  if (o === "badge_noel") return '<span class="bdg bdg-noel" style="margin:0">' + SVG_NOEL + '</span>';
  if (o === "badge_guide") return '<span class="bdg bdg-guide" style="margin:0">' + SVG_GUIDE + '</span>';
  if (o === "badge_plus") return '<span class="bdg bdg-plus" style="margin:0">+</span>';
  if (o.startsWith("cadre_")) return avDeco(o.slice(6));
  if (o.startsWith("fond_")) return vis(Object.assign({ kind: "fond" }, FONDS.find(f => f.obj === o)));
  if (o.startsWith("bulle_")) return '<span class="msg bul-' + o.slice(6) + '"></span>';
  if (o.startsWith("theme_")) return '<span class="mock" data-theme="' + o.slice(6) + '"></span>';
  if (o.startsWith("nom_")) return '<span class="nm nm-' + o.slice(4) + '" style="font-weight:800;font-size:18px">Aa</span>';
  if (o.startsWith("photo_cadre")) return '<span class="bq-ph" data-c="' + o + '"></span>';
  if (o.startsWith("photo_filtre")) return '<span class="bq-ph" data-f="' + o + '"></span>';
  if (o.startsWith("sonnerie_")) return SVG_NOTE;
  if (o.startsWith("visage_")) return avPose(o.slice(7), true);
  if (o.startsWith("titre:")) return IC_TITRE;
  if (o === "cape:beta") return '<img src="cape/pionniers_mini.webp?v=1" alt="" width="44" height="44" decoding="async" style="display:block;object-fit:cover">';
  if (o.startsWith("cape:")) return IC_CAPE;
  if (o === "direct_1080") return '<span style="font-weight:800;font-size:13px;letter-spacing:-.02em">1080</span>';
  return IC_COEUR;
}
function ligne(o, t, s) { const li = NE("li"); li.innerHTML = '<span class="ic" aria-hidden="true">' + icone(o) + '</span><span>' + vEsc(t) + (s ? "<small>" + vEsc(s) + "</small>" : "") + '</span>'; return li; }
function nomPhoto(o) { const x = PH_CADRES.concat(PH_FILTRES).find(z => z[0] === o); return x ? (o.startsWith("photo_cadre") ? "Cadre " : "Filtre ") + x[1].toLowerCase() : o; }
// écrit un style : { ok } (serveur ou, s'il n'est pas encore à jour, ce téléphone) ou { refus } (pas possédé) ou { panne }
async function ecrireStyle(type, obj) {
  const r = await sb("POST", "/rest/v1/rpc/choisir_style", { p_type: type, p_objet: obj }, true, "return=representation");
  if (r.ok) { bq.styles = Object.assign({}, bq.styles, { [type]: obj }); garderLoc(type, null); return { ok: true }; }
  const m = String((r.data && (r.data.message || r.data.hint)) || "");
  if (/possèdes|invalide/.test(m)) return { refus: true };
  if (surServeur(type)) return { panne: true };
  garderLoc(type, obj); return { ok: true, local: true };
}
// v363 : tout le décor d'un pack d'un coup (thème, fond, décoration, bulle) ; la sonnerie reste celle que l'on a choisie
const duPack = a => a.contenu.map(([o]) => /^(theme|fond|cadre|bulle)_(.+)$/.exec(o)).filter(Boolean);
const packMis = a => duPack(a).every(([o, t, id]) => t === "theme" ? themeActuel === id : t === "fond" ? monFond() === id : monStyle(t) === o);
async function mettrePack(a) {
  const box = $("mSBtns"), l = duPack(a); box.querySelectorAll("button").forEach(b => b.disabled = true); let rate = "";
  for (const [o, t, id] of l) { if (t === "theme") { appliquerTheme(id, true); continue; } if (t === "fond" ? monFond() === id : monStyle(t) === o) continue; const ok = t === "fond" ? await mettreFond(id) : (await ecrireStyle(t, o)).ok; if (!ok) rate = t === "fond" ? "le fond" : t === "cadre" ? "la décoration" : "la bulle"; }
  if (dmWith) try { renderDM(); } catch (x) {} decorerMoi(); renderFriends(); renderChat(); renderMarche(); renderJour(); try { renderMe(); } catch (x) {}
  try { if (navigator.vibrate) navigator.vibrate(14); } catch (e) {} if (sheetArt) remplirSheet(); if (rate) toast("Il manque " + rate + " : réessaie dans un instant"); else toast("Le décor de « " + a.nom + " » est en place");
}
async function mettreStyle(type, obj, a) {
  const box = $("mSBtns"); box.querySelectorAll("button").forEach(b => b.disabled = true);
  const r = await ecrireStyle(type, obj);
  if (r.ok) {
    if (dmWith) try { renderDM(); } catch (x) {}
    try { if (navigator.vibrate) navigator.vibrate(14); } catch (e) {}
    toast(obj || (a && a.base) ? (type === "cadre" ? "Décoration posée" : type === "bulle" ? "Nouvelle bulle" : type === "sonnerie" ? "Nouvelle sonnerie" : "Nom en couleur") : "Retiré");
    decorerMoi(); renderFriends(); renderChat(); renderMarche(); try { renderMe(); } catch (x) {}
    if (sheetArt) remplirSheet();
  } else {
    $("mSEtat").textContent = r.refus ? "Tu ne possèdes pas encore cet article." : "Impossible pour le moment, réessaie dans un instant.";
    box.querySelectorAll("button").forEach(b => b.disabled = false);
  }
}
const SEUL = " Pour l'instant, toi seul le vois : tes amis le verront dès que le serveur sera à jour.";
// achat en Lumes (nouveaux rayons) : même fonction du serveur que les thèmes
function remplirLumes(a, box, fermer, off, etat) {
  const so = solde();
  if (!achatsOk) { box.append(fermer); etat.textContent = "La boutique ne répond pas pour le moment. Réessaie dans un instant."; return; }
  if (so == null) { box.append(fermer); etat.textContent = "Lance Aether une fois avec ce compte : l'appli verra ta bourse de Lumes."; return; }
  if (so < a.prix) { box.append(fermer, off("Il te manque " + fmtL(a.prix - so))); etat.textContent = "Ta bourse : " + fmtL(so) + " Lumes. Les Lumes se gagnent en jouant."; return; }
  if (sheetEtape === 0) { box.append(fermer, btn("Acheter pour " + fmtL(a.prix) + " Lumes", true, () => { sheetEtape = 1; remplirSheet(); })); return; }
  box.append(btn("Annuler", false, () => { sheetEtape = 0; remplirSheet(); }), btn("Confirmer l'achat", true, async () => {
    box.querySelectorAll("button").forEach(b => b.disabled = true); etat.textContent = "Achat en cours…";
    const r = await sb("POST", "/rest/v1/rpc/acheter_appli", { p_objet: a.obj + "@" + a.prix }, true, "return=representation");
    const d = r.data && !Array.isArray(r.data) ? r.data : (Array.isArray(r.data) ? r.data[0] : null);
    if (r.ok && d && d.id != null) {
      achats.push({ id: d.id, objet: d.objet || a.obj, prix: d.prix || a.prix });
      try { if (navigator.vibrate) navigator.vibrate(18); } catch (e) {}
      sheetEtape = 0; toast("« " + a.nom + " » est à toi");
      if (a.kind === "cadre" || a.kind === "bulle" || a.kind === "sonnerie") await mettreStyle(a.kind, a.obj, a);
      else if (a.kind === "visage") await mettreVisage(a.obj);
      else { if (a.kind === "passe") try { await chargerPasse(); } catch (x) {} renderMarche(); remplirSheet(); }
      return;
    }
    const m = String((r.data && (r.data.message || r.data.hint)) || ""); sheetEtape = 0; remplirSheet();
    $("mSEtat").textContent = /pas assez/.test(m) ? "Pas assez de Lumes pour le moment." : /deja/.test(m) ? "Tu l'as déjà." : /prix/.test(m) ? "Les prix viennent de changer : ferme et rouvre l'appli, puis réessaie." : /inconnu/.test(m) ? "Cet article arrive bientôt." : "Achat impossible pour le moment, réessaie dans un instant.";
    chargerAchats();
  }));
  etat.textContent = fmtL(a.prix) + " Lumes seront retirées de ta bourse dans le jeu ; il t'en restera " + fmtL(so - a.prix) + (a.kind === "passe" ? ". La piste est à toi pour toute la saison." : ". Il reste à toi pour toujours.");
}

// ------------------------------------------------------------------------------------------------ achat en euros (Ko-fi)
// v352 (Louis, 02/01 : « les gens qui prennent Aether+ n'ont pas accès automatiquement sur l'appli ; il faut tout automatiser ») : on peut s'abonner sur la page Ko-fi sans passer par l'appli, et sans y écrire de code. L'adresse e-mail du
// paiement le retrouve ; une fois reliée au compte, chaque mois payé s'ajoute tout seul. Ce lien n'était visible que quand la carte était fermée
function blocReclamer(titre) {
  const rec = NE("div", "bq-rec");
  const lr = NE("button", "lien"); lr.type = "button"; lr.textContent = titre;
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
  return rec;
}
function remplirEuros(a, box, fermer, off, etat, alt) {
  const p = prixDe(a);
  if (!enVente(a)) { box.append(fermer, off(finVente(a) ? "Plus en vente" : "Bientôt, " + eur(p))); etat.textContent = finVente(a) ? "Cet article n'est plus en vente." : "Il arrive avec une prochaine version : il apparaîtra ici dès qu'il sera prêt."; return; }
  if (!(flux && flux.obj === a.obj) && typeof window.a2Carte === "function" && window.a2Carte(a, box, fermer, etat, () => demanderCode(a, alt))) return;   // v295 : par carte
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
    ? "<li>Touche « Payer sur Ko-fi » : choisis le palier <b>Aether+</b>.</li><li>Colle le code dans le message (il est déjà copié).</li><li>Reviens ici : Aether+ s'ouvre tout seul.</li>"
    : "<li>Touche « Payer sur Ko-fi » et donne au moins <b>" + eur(p) + "</b>.</li><li>Colle le code dans le message (il est déjà copié).</li><li>Reviens ici : ça se débloque tout seul.</li>");
  const at = NE("div", "bq-attente", '<span class="bq-spin" aria-hidden="true"></span><span>En attente du paiement…</span>');
  const rec = blocReclamer("Ko-fi ne m'a pas laissé écrire le code");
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
  if (Date.now() - flux.t0 > 30 * 60000) return;   // 30 min au plus ; « Retrouver mon paiement » reste possible
  suiviT = setTimeout(async () => {
    if (document.hidden) { suivre(); return; }
    const r = await sb("POST", "/rest/v1/rpc/don_etat", { p_code: flux && flux.code }, true, "return=representation");
    if (r.ok && r.data && r.data.etat === "paye" && flux) { await debloque(); return; }
    suivre();
  }, 4000);
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && flux && !flux.fini) { clearTimeout(suiviT); suiviT = setTimeout(suivre, 300); } });
async function debloque(sansCode) {
  if (!flux && !sansCode) return; if (flux) flux.fini = true;
  try { if (navigator.vibrate) navigator.vibrate([20, 60, 30]); } catch (e) {}
  const a = sheetArt;
  await rafraichir();
  if (a && a.kind === "theme") { appliquerTheme(a.id, true); }
  else if (a && a.kind === "fond") { await mettreFond(a.id); }
  else if (a && (a.kind === "cadre" || a.kind === "bulle" || a.kind === "sonnerie")) { await mettreStyle(a.kind, a.obj, a); }
  toast(a && a.kind === "plus" ? "Bienvenue dans Aether+ !" : "Débloqué !");
  if (sheetArt) remplirSheet();
}
async function rafraichir() { await Promise.all([chargerAchats(), chargerBoutique(true)]); }
async function reclamer(email, b) {
  b.disabled = true; $("mSEtat").textContent = "Recherche de ton paiement…";
  const r = await sb("POST", "/rest/v1/rpc/don_reclamer", { p_email: String(email || "").trim() }, true, "return=representation");
  b.disabled = false;
  if (r.ok && r.data && r.data.trouves > 0) { $("mSEtat").textContent = ""; await debloque(true); return; }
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
  ["theme_orage", () => neufs() ? "Les 9 thèmes animés" : "Les 4 thèmes animés", () => neufs() ? "Orage, Brasier, Aurore boréale, Voie astrale, et les cinq nouveaux" : "Orage, Brasier, Aurore boréale et Voie astrale, sur l'appli et ton lanceur PC"],
  ["nom_or", "Ton pseudo qui brille", "En or, aurore, cristal ou braise, partout dans l'appli"],
  ["cadre_plus", "La Couronne d'Aether", "Un anneau de lumière autour de ta photo"],
  ["visage_rire", "L'expression Fou rire", "Ta photo qui éclate de rire"],
  ["badge_plus", "Le badge Aether+", "À côté de ton nom, chez tous tes amis"],
  ["bulle_plus", "Bulle et sonnerie Aether+", "La bulle prismatique et la fanfare d'Aether"],
  ["direct_1080", "Ta vue en 1080p", "Partage ta partie à tes amis en 1080p, 60 images par seconde (720p sans Aether+)"],
  ["photo_cadre_or", "Le pack photo", "3 cadres et 3 filtres pour tes photos du jeu"],
  ["soutien", "Tu soutiens Aether", "Chaque mois, pour que le royaume grandisse"]];
function remplirPlus(riche) {
  $("mSVis").hidden = true;
  const h = NE("div", "bq-af af-plus bq-plus-h", '<span class="bq-af-t"><b class="bq-af-n">Aether+</b><span class="bq-af-d">' +
    (bq.plus ? "Actif" + (bq.plus_jusqua ? " jusqu'au " + jourFr(bq.plus_jusqua) : "") + ". Chaque paiement ajoute un mois." : eur(prixDe(PLUS)) + " par mois, sans engagement. Tout reste ouvert jusqu'à la fin du mois payé.") +
    '</span></span><span class="bq-af-v" aria-hidden="true">' + avDeco("plus") + '<span class="bq-af-q"><span class="nm nm-or">' + vEsc(myName()) + '</span><span class="bdg bdg-plus">+</span></span></span>');
  const ul = NE("ul", "bq-liste");
  const dit = x => typeof x === "function" ? x() : x; for (const [ic, t, s] of AVANTAGES) ul.append(ligne(ic, dit(t), dit(s)));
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
    if (typeof window.a2Abo === "function" && window.a2Abo(sheetArt, box, etat)) return;      // v354 : l'abonnement par carte se gère ici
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
    if (lienKofi(false) && !ouvertA2("carte")) $("bqRiche").append(un);
    if (!$("bqRiche").querySelector(".bq-rec")) $("bqRiche").append(blocReclamer("J'ai déjà payé Aether+ sur Ko-fi"));
  }
}

// ------------------------------------------------------------------------------------------------ décorations chez les autres
function vitDe(id) {
  if (sess && id === sess.id) return { plus: bq.plus, badges: bq.badges || [], cadre: monStyle("cadre"), bulle: monStyle("bulle"), nom: monStyle("nom"), visage: monVisage(), vue: "vue_" + maVue(), moi: true };
  return vit[id] || null;
}
function badgesHtml(v) {
  if (!v) return "";
  let s = "";
  if (v.plus) s += '<span class="bdg bdg-plus" title="Aether+" aria-label="Aether+">+</span>';
  if (v.badges && v.badges.indexOf("beta") >= 0) s += '<span class="bdg bdg-beta" title="Alpha testeur" aria-label="Alpha testeur">α</span>';
  if (v.badges && v.badges.indexOf("guide") >= 0) s += '<span class="bdg bdg-guide" title="Guide : cinq amis venus à Aether grâce à lui" aria-label="Guide">' + SVG_GUIDE + '</span>';
  if (v.badges && v.badges.indexOf("noel") >= 0) s += '<span class="bdg bdg-noel" title="Noël 2026" aria-label="Noël 2026">' + SVG_NOEL + '</span>';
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
    if (v && (v.visage || (v.vue && v.vue !== "vue_classique"))) photoDe(w, id, v, i.code || (i.look != null ? String(i.look >>> 0) + ":" + ((i.face == null ? A.FACE_NEUTRAL : i.face) >>> 0) : null));
  } catch (e) {}
  return w;
};
// ------------------------------------------------------------------------------------------------ la photo de profil
// v242f (Louis : « je ne voulais pas une animation, juste une photo », « avec plusieurs vues » : trois quarts et profil) :
// une vue (classique, trois quarts ou profil, des deux côtés) et une expression. Chaque photo est fabriquée une seule fois
// quand le téléphone est libre (les grandes planches se décodent hors du fil principal), puis gardée. La mienne est aussi
// envoyée au serveur (stockage « profils », 20 à 40 Ko) : mes amis la téléchargent au lieu de la refaire ; s'ils ne l'ont
// pas, ou si elle ne correspond plus à mon avatar, ils voient mon portrait classique avec mon expression.
const VUES = [["classique", "Classique", ""], ["tqg", "Trois quarts", "à gauche"], ["tqd", "Trois quarts", "à droite"], ["pg", "Profil", "à gauche"], ["pd", "Profil", "à droite"]];
const vzFile = [], vzVu = new Set(), vzEssais = {};
let vzTache = 0;
const auRepos = f => window.requestIdleCallback ? requestIdleCallback(f, { timeout: 900 }) : setTimeout(f, 120);
const quandPrete = (b, f) => { if (b.url) f(); else b.attente.push(f); };   // l'image s'encode hors du fil principal
const idDe = o => { const v = visageDe(o); return v ? v.id : ""; };
const cleDe = (code, vue, id) => code + "|" + vue + "|" + id;
const relancer = () => { if (!vzTache) vzTache = auRepos(tourPoses); };
function demanderPose(code, vue, id) {
  const cle = cleDe(code, vue, id); if (VZ.poses[cle] !== undefined || vzVu.has(cle)) return;
  vzVu.add(cle); vzFile.push([code, vue, id]); relancer();
}
function tourPoses(dl) {
  vzTache = 0; let fait = 0, pasPret = 0;
  while (vzFile.length > pasPret && (!fait || (dl && dl.timeRemaining && dl.timeRemaining() > 16))) {
    const [code, vue, id] = vzFile.shift(), cle = cleDe(code, vue, id); let b;
    VR_ASYNC = [];
    try { b = vzPose(code, vue, id); } catch (e) { b = e === VR_ASYNC ? null : 0; }
    const L = VR_ASYNC; VR_ASYNC = null;
    if (L.length) { vzFile.unshift([code, vue, id]); vzTache = 1; vrDecoder(L).then(() => { vzTache = 0; relancer(); }); return; }   // une planche se décode hors du fil principal
    if (b === VZ_SUITE) { vzFile.unshift([code, vue, id]); fait++; continue; }   // étape suivante au prochain moment libre
    if (b === null) { if ((vzEssais[cle] = (vzEssais[cle] || 0) + 1) < 40) { vzFile.push([code, vue, id]); pasPret++; } else vzVu.delete(cle); continue; }
    fait++; vzVu.delete(cle);
    if (b) quandPrete(b, () => { for (const im of document.querySelectorAll("img[data-vz]")) if (im.dataset.vz === cle && im.src !== b.url) im.src = b.url; });
  }
  if (vzFile.length) vzTache = pasPret >= vzFile.length ? setTimeout(() => { vzTache = 0; relancer(); }, 500) : auRepos(tourPoses);
  else vrLiberer();
}
// une image de photo : tout de suite si elle est prête, sinon dès qu'elle l'est (le portrait classique attend à sa place)
function photoEl(im, code, vue, id) {
  const cle = cleDe(code, vue, id), b = VZ.poses[cle]; im.dataset.vz = cle;
  if (b) quandPrete(b, () => { if (im.dataset.vz === cle) im.src = b.url; }); else if (b !== 0) demanderPose(code, vue, id);
}
// v295 : les coiffures calculées ont été refaites ; seules les photos qui en montrent une changent de nom, donc se refont
function coupeNeuve(code) { try { const l = A.decode(code), d = l && A.detailDecode(l.detail); return d && d.co && d.co.on ? "|7" : "|4"; } catch (e) { return "|4"; } }      // v301 : la tenue de départ, donc toutes les photos se refont une fois
function hashPhoto(code, vue, id) { let h = 0x811c9dc5; const t = cleDe(code, vue, id) + coupeNeuve(code) + "|353";   /* v353 : les expressions redessinées, chaque photo est refaite une fois */ for (let k = 0; k < t.length; k++) { h ^= t.charCodeAt(k); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); }
const urlPhoto = (id, h) => SB_URL + "/storage/v1/object/public/profils/" + id + "/" + h + ".webp";
function photoDe(w, id, v, code) {
  const im = w.querySelector("img"); if (!im || !code) return;
  const vue = vueDe(v.vue), vid = idDe(v.visage);
  if (v.moi) return photoEl(im, code, vue, vid);
  if (v.photo && /^[a-z0-9]{3,16}$/.test(v.photo) && v.photo === hashPhoto(code, vue, vid)) {   // sa photo envoyée, à jour
    im.dataset.vz = ""; im.decoding = "async"; im.onerror = () => { im.onerror = null; if (vid) photoEl(im, code, "classique", vid); };
    im.src = urlPhoto(id, v.photo); return;
  }
  if (vid) photoEl(im, code, "classique", vid);
}
// v297 : la photo d'un joueur avec SES décorations, d'après ce que le serveur dit de lui (invitation). Un visiteur sans compte n'a pas son
// identifiant, donc pas sa photo envoyée : sa vue et son expression se dessinent ici, une fois.
function photoAvec(w, id, v, code) {
  if (v.cadre) w.dataset.cad = v.cadre.slice(6); else delete w.dataset.cad;
  if (v.moi || id) return photoDe(w, id, v, code);
  const im = w.querySelector("img"), vue = vueDe(v.vue), vid = idDe(v.visage); if (im && code && (vid || vue !== "classique")) photoEl(im, code, vue, vid);
}
// ma photo dans la boutique (vitrines, fiche, liste d'Aether+) : l'expression dans ma vue
function avPose(id, pres) {   // pres (v353) : dans la boutique, de tout près : c'est l'expression qu'on vient voir
  const s = monPortrait(); let code = ""; try { code = A.encode(look); } catch (e) {}
  if (!s || !code) return '<span class="av ph"></span>';
  const vue = maVue(), cle = cleDe(code, vue, id), b = VZ.poses[cle];
  if (b === undefined) demanderPose(code, vue, id);
  return '<span class="av' + (pres ? " pres" : "") + '"><img alt="" data-vz="' + vEsc(cle) + '" src="' + (b && b.url || s) + '"></span>';
}
function majPhotos() {
  decorerMoi(); for (const f of [renderMe, renderJour, renderFriends, renderChat]) try { f(); } catch (e) {}
  if (dmWith) try { renderDM(); } catch (e) {}
  renderMarche();
}
// ma photo sur le serveur : envoyée quand elle change (vue, expression ou avatar), retirée quand je reviens au classique
let photoEnvoi = false;
function poseAttendue(code, vue, id) {
  return new Promise(ok => { let n = 0; const voir = () => { const b = VZ.poses[cleDe(code, vue, id)]; if (b) return quandPrete(b, () => ok(b)); if (b === 0 || ++n > 90) return ok(null); demanderPose(code, vue, id); setTimeout(voir, 500); }; voir(); });
}
async function majPhotoServeur() {
  if (!sess || !etatSrv || photoEnvoi || !aLui(bq, "photo")) return;   // serveur sans « photo » : pas encore à jour
  let code = ""; try { code = A.encode(look); } catch (e) { return; }
  const vue = maVue(), vid = idDe(monVisage()), h = vue === "classique" && !vid ? null : hashPhoto(code, vue, vid), avant = bq.photo || null;
  if (avant === h) return;
  photoEnvoi = true;
  try {
    if (h) {
      const b = await poseAttendue(code, vue, vid); if (!b || !b.blob) return;
      const r = await fetch(SB_URL + "/storage/v1/object/profils/" + sess.id + "/" + h + ".webp", { method: "POST", headers: Object.assign(vHdr(b.blob.type || "image/webp"), { "x-upsert": "true" }), body: b.blob });
      if (!r.ok) return;
    }
    const r2 = await sb("POST", "/rest/v1/rpc/ma_photo", { p_photo: h }, true, "return=representation");
    if (!r2.ok) return;
    bq.photo = h;
    if (avant && avant !== h) sb("DELETE", "/storage/v1/object/profils", { prefixes: [sess.id + "/" + avant + ".webp"] });   // l'ancienne photo
  } catch (e) {} finally { photoEnvoi = false; }
}
async function mettreVisage(o) {
  const box = $("mSBtns"); box.querySelectorAll("button").forEach(b => b.disabled = true);
  const r = await ecrireStyle("visage", o);
  if (!r.ok) { $("mSEtat").textContent = r.refus ? "Tu ne possèdes pas encore cette expression." : "Impossible pour le moment, réessaie dans un instant."; box.querySelectorAll("button").forEach(b => b.disabled = false); return; }
  try { if (navigator.vibrate) navigator.vibrate(14); } catch (e) {}
  toast(o ? "Nouvelle expression sur ta photo" : "Expression retirée");
  majPhotos(); if (sheetArt) remplirSheet(); majPhotoServeur();
}
// ------------------------------------------------------------------------------------------------ « Ma photo de profil »
// La vue et l'expression se choisissent ensemble, avec l'aperçu en grand. On peut essayer une expression qu'on n'a pas
// encore : le bouton mène alors à la boutique.
let choixPhoto = null;   // { vue, vis } en cours de choix
function ouvrirPhotoProfil() {
  if (!sess) { showLogin(); return; }
  construireStudio(); choixPhoto = { vue: maVue(), vis: monVisage() || "" };
  remplirStudio(); montrerSheet("vzSheet", "vzVoile");
}
function fermerPhotoProfil() { if (!choixPhoto) return; choixPhoto = null; cacherSheet("vzSheet", "vzVoile"); }
window.ouvrirPhotoProfil = ouvrirPhotoProfil;
function construireStudio() {
  if ($("vzSheet")) return;
  const v = NE("div", "sheet-v dim"); v.id = "vzVoile"; v.hidden = true; v.onclick = fermerPhotoProfil;
  const sh = NE("div", "sheet vz-sheet"); sh.id = "vzSheet"; sh.hidden = true; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true"); sh.setAttribute("aria-labelledby", "vzTitre");
  sh.innerHTML = '<div class="grab" aria-hidden="true"></div><div class="vz-ap" id="vzAp"></div><h2 id="vzTitre">Ma photo de profil</h2>'
    + '<h3 class="vz-h" id="vzHV">Vue</h3><div class="vz-choix" id="vzVues" role="radiogroup" aria-labelledby="vzHV"></div>'
    + '<h3 class="vz-h" id="vzHE">Expression</h3><div class="vz-choix" id="vzExprs" role="radiogroup" aria-labelledby="vzHE"></div>'
    + '<p class="note" id="vzEtat" aria-live="polite"></p><div class="s-row" id="vzBtns"></div>';
  document.body.append(v, sh);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && choixPhoto) fermerPhotoProfil(); });
  try { glisserPourFermer(sh, fermerPhotoProfil, ".vz-choix"); } catch (e) {}
}
function puce(code, vue, id, nom, sous, choisi, clic) {
  const b = NE("button", "vz-c"); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", String(choisi));
  const s = monPortrait(), im = NE("img"); im.alt = ""; if (s) im.src = s;
  const av = NE("span", "av"); av.append(im); photoEl(im, code, vue, id);
  b.append(av, NE("span", "vz-n", vEsc(nom) + (sous ? "<small>" + sous + "</small>" : "")));
  b.onclick = clic; return b;
}
function remplirStudio() {
  if (!choixPhoto) return;
  let code = ""; try { code = A.encode(look); } catch (e) { return; }
  const { vue, vis } = choixPhoto, ap = $("vzAp");
  ap.innerHTML = ""; const w = pic({ code, fond: monFond() }), im = w.querySelector("img"); if (im) photoEl(im, code, vue, vis);
  ap.append(w, NE("span", "vz-nom", nomDeco()));
  const lv = $("vzVues"), le = $("vzExprs"), gl = lv.scrollLeft, ge = le.scrollLeft; lv.innerHTML = ""; le.innerHTML = "";
  for (const [k, n, s] of VUES) lv.append(puce(code, k, vis, n, s, k === vue, () => { choixPhoto.vue = k; remplirStudio(); }));
  le.append(puce(code, vue, "", "Aucune", "", !vis, () => { choixPhoto.vis = ""; remplirStudio(); }));
  for (const x of VISAGES) {
    const a = Object.assign({ kind: "visage" }, x), moi = x.base || aMoi(x.obj);
    const sous = moi ? "" : x.plus ? '<span class="bq-plusmini">+</span>Aether+' : LUME + fmtL(x.prix);
    const p = puce(code, vue, x.id, x.nom, sous, vis === x.id, () => { choixPhoto.vis = x.id; remplirStudio(); }); if (!moi) p.classList.add("ferme"); le.append(p);
  }
  lv.scrollLeft = gl; le.scrollLeft = ge;
  const x = VISAGES.find(z => z.id === vis), moi = !x || x.base || aMoi(x.obj);
  const memes = vue === maVue() && (vis || "") === idDe(monVisage()), box = $("vzBtns"); box.innerHTML = "";
  box.append(btn("Fermer", false, fermerPhotoProfil));
  if (!moi) box.append(btn(x.plus ? "Découvrir Aether+" : "Débloquer pour " + fmtL(x.prix) + " Lumes", true, () => { fermerPhotoProfil(); x.plus ? ouvrirArticle("plus", "plus") : ouvrirArticle("visage", x.id); }));
  else { const e = btn(memes ? "C'est ta photo" : "Enregistrer", true, enregistrerPhoto); e.disabled = memes; box.append(e); }
  $("vzEtat").textContent = !moi ? "Tu essaies « " + x.nom + " » : " + (x.plus ? "elle s'ouvre avec Aether+." : "elle se débloque dans la boutique.") : surServeur("vue") ? "Tes amis voient cette photo partout où tu apparais." : "Pour l'instant, toi seul la vois : tes amis la verront dès que le serveur sera à jour.";
}
async function enregistrerPhoto() {
  if (!choixPhoto) return;
  const box = $("vzBtns"); box.querySelectorAll("button").forEach(b => b.disabled = true);
  const x = VISAGES.find(z => z.id === choixPhoto.vis);
  const r1 = await ecrireStyle("vue", choixPhoto.vue === "classique" ? null : "vue_" + choixPhoto.vue), r2 = r1.ok ? await ecrireStyle("visage", x ? x.obj : null) : r1;
  if (!r1.ok || !r2.ok) { $("vzEtat").textContent = r2.refus ? "Tu ne possèdes pas encore cette expression." : "Impossible pour le moment, réessaie dans un instant."; box.querySelectorAll("button").forEach(b => b.disabled = false); return; }
  try { if (navigator.vibrate) navigator.vibrate(14); } catch (e) {}
  toast("Photo de profil enregistrée"); fermerPhotoProfil(); majPhotos(); majPhotoServeur();
}
// les portes : toucher ma photo dans « Ta fiche », le bouton à côté, et le rayon des expressions
(function () {
  const mp = $("mePic"); if (mp) { mp.setAttribute("role", "button"); mp.tabIndex = 0; mp.setAttribute("aria-label", "Changer ma photo de profil"); mp.style.cursor = "pointer";
    mp.addEventListener("click", ouvrirPhotoProfil); mp.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ouvrirPhotoProfil(); } }); }
  const mb = document.querySelector(".me-btns"); if (mb) { const b = NE("button", "btn", "Ma photo de profil"); b.type = "button"; b.id = "mePhotoProfil"; b.onclick = ouvrirPhotoProfil; mb.prepend(b); }
})();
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
    ficheEnPlus();
  } catch (e) { console.warn("fiche", e); }
};
// ------------------------------------------------------------------------------------------------ compte privé
// v242f (Louis : « une fonction pour mettre son compte en privé : quand on clique sur notre profil, ça marque qu'il est en
// privé et ça masque tout sauf le pseudo et la photo de profil avec son cadre, et la bannière s'il y en a une ») : la bio,
// le niveau, le titre, la guilde, le style et l'avatar ne se voient plus, sauf pour ses compagnons (ses amis).
const PRIVE = {};   // joueur → true / false (undefined : pas encore su)
let monPrive = null;
async function chargerPrive(id) {
  const r = await sb("GET", "/rest/v1/profils?select=prive&id=eq." + id);
  PRIVE[id] = !!(r.ok && Array.isArray(r.data) && r.data[0] && r.data[0].prive);   // colonne absente (serveur pas à jour) : public
  if (sess && id === sess.id) { monPrive = PRIVE[id]; majInterPrive(); }
  if (ficheId === id) remplirFiche();
}
const _ouvrirFiche = ouvrirFiche;
ouvrirFiche = function (id) { if (id && PRIVE[id] === undefined) chargerPrive(id); return _ouvrirFiche(id); };
const cache = id => !!sess && id !== sess.id && relation(id) !== "ami" && PRIVE[id] !== false;   // inconnu : rien ne s'affiche avant de savoir
function ficheEnPlus() {
  const id = ficheId; if (!id) return;
  const d = ficheData || {}, prive = cache(id) && !d.erreur;
  let av = $("fPrive"); if (!av) { av = NE("p", "f-prive"); av.id = "fPrive"; $("fTitre").before(av); }
  av.hidden = !prive || ficheDon || PRIVE[id] === undefined;
  av.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><span><b>Ce compte est privé</b>Seuls ses compagnons voient sa fiche.</span>';
  if (prive) { for (const k of ["fMeta", "fTitre", "fBio", "fStyle"]) { const e = $(k); if (e) e.hidden = true; } }
  else if (!ficheDon) { $("fMeta").hidden = false; }
  tourFiche(prive || ficheDon || d.erreur ? null : id);
}
// mon réglage, dans « Ta fiche »
(function () {
  const mb = document.querySelector(".me-btns"); if (!mb) return;
  const l = NE("div", "bq-prive");
  l.innerHTML = '<span><b>Compte privé</b><small id="mePriveT">Seuls tes compagnons voient ta bio, ton niveau et ton avatar.</small></span>';
  const s = NE("button", "bq-sw"); s.type = "button"; s.id = "mePrive"; s.setAttribute("role", "switch"); s.setAttribute("aria-checked", "false"); s.setAttribute("aria-label", "Compte privé");
  s.innerHTML = "<i></i>"; s.onclick = basculerPrive; l.append(s); mb.after(l);
})();
function majInterPrive() { const s = $("mePrive"); if (s) s.setAttribute("aria-checked", String(!!monPrive)); }
async function basculerPrive() {
  if (!sess) { showLogin(); return; }
  const s = $("mePrive"), voulu = !monPrive; s.disabled = true; s.setAttribute("aria-checked", String(voulu));
  const r = await sb("PATCH", "/rest/v1/profils?id=eq." + sess.id, { prive: voulu });
  s.disabled = false;
  if (r.ok) { monPrive = PRIVE[sess.id] = voulu; try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {} toast(voulu ? "Ton compte est privé" : "Ton compte est public"); }
  else { majInterPrive(); toast("Le compte privé arrive avec la prochaine mise à jour du serveur"); }
}
const _renderMe2 = renderMe;
renderMe = function () { _renderMe2(); if (sess && monPrive === null) { monPrive = false; chargerPrive(sess.id); } };
// ------------------------------------------------------------------------------------------------ son avatar debout, qui tourne
// v242f (Louis : « on pourra aussi voir son avatar debout qu'on pourra tourner avec tous ses équipements sur elle ») : les
// images du cadrage « corps » (une tous les 5°), dessinées à la demande, une sur deux gardée (36 angles), déjà réduites à la
// taille de l'écran (createImageBitmap). Le doigt fait tourner ; lâché, l'avatar continue un peu sur son élan.
// v292 (Louis : « quand je tourne l'avatar d'un ami c'est inversé ») : même sens que son propre avatar (vers la droite : la vue suivante).
const T = { id: null, code: null, S: null, P: null, img: new Map(), a: 2, v: 0, file: [], tache: 0, raf: 0, cv: null, k: 1, prise: null };
function codeDe(id) {
  if (sess && id === sess.id) { try { return A.encode(look); } catch (e) { return null; } }
  const i = info(id); return i.code || (i.look != null ? String(i.look >>> 0) + ":" + ((i.face == null ? A.FACE_NEUTRAL : i.face) >>> 0) : null);
}
function lookDe(code) { let l = null; if (/^AE/i.test(code)) l = A.decode(code); if (!l) { const [lk] = String(code).split(":"); l = A.unpack(parseInt(lk, 10) >>> 0); } return l; }
(function () { const f = $("fSheet"); if (f) new MutationObserver(() => { if (f.hidden && T.id) libererTour(); }).observe(f, { attributes: true, attributeFilter: ["hidden"] }); })();   // fiche refermée : la mémoire est rendue
// v315 (Louis, 26/12 : « quand je regarde d'autres joueurs je ne les vois pas avec leurs armures, pets, charmes… ») : la même vue que sur son propre avatar, celle
// que LEUR jeu a rendue (armure, cape, bête, parure), si elle correspond à leur apparence d'aujourd'hui et si le serveur la laisse voir. Sinon : le dessin d'avant.
let vitTour = null;   // { id, code, n, H, W, vues: [{ b, x, y }] }
function ppmDe(P) { const p = P.pos || [0, 1.05, 3.9], a = P.at || [0, .95, 0]; return P.H / (2 * Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2]) * Math.tan((P.fov || 30) * Math.PI / 360)); }   // points par mètre sur l'image
function libererVit() { if (vitTour) for (const f of vitTour.vues || []) if (f && f.b.close) f.b.close(); vitTour = null; }
async function chargerVitDe(id, code) {
  const moi = { id, code, vues: null }; libererVit(); vitTour = moi; const la = () => vitTour === moi && T.id === id;
  try {
    const r = await sb("GET", "/rest/v1/profils?select=vit:vie->vit&id=eq." + id); const v = r.ok && Array.isArray(r.data) && r.data[0] && r.data[0].vit;
    if (!la() || !v || !v.p || !v.k || (v.k !== code && sansDetail(v.k) !== sansDetail(code))) return;
    const [uj, uc, ua] = await signer([v.p + ".json", v.p + "_c.jpg", v.p + "_a.png"]); if (!la() || !uj || !uc || !ua) return;
    const pr = await fetch(uj); if (!pr.ok) return; const P = await pr.json(); if (!la() || !P || !Array.isArray(P.fr) || !P.n || P.fr.length < P.n || !P.H) return; vitSaine(P); const de = i => (P.de[i] || 0) * (P.sens === -1 ? -1 : 1);   // v353 : jamais une vue sans cheveux
    if (AT.pret()) {   // v336 : les planches (20 Mo) se découpent dans l'atelier, hors du fil de la page : le doigt ne bute plus pendant qu'elles arrivent
      const n = P.n, k = Math.min(1, T.cv.getBoundingClientRect().height * Math.min(2, window.devicePixelRatio || 1) / P.H || 1), vues = [], att = [], jeter = () => { for (const f of vues) if (f) f.b.close(); };
      await new Promise((ok, ko) => AT.planche({ uc, ua, sw: P.sw, sh: P.sh, fr: P.fr, ordre: Array.from({ length: n }, (_, i) => i) }, d => {
        if (d.err) { ko(new Error(d.err)); return; } if (d.fin) { ok(); return; } if (d.vide || !la()) return;
        const o = new Uint8ClampedArray(d.b); for (let i = 0; i < o.length; i += 4) { const al = o[i + 3]; if (!al || al === 255) continue; const q = 255 / al; o[i] *= q; o[i + 1] *= q; o[i + 2] *= q; }
        const [, , w, h, ox, oy] = P.fr[d.i], j = P.sens === -1 ? (n - d.i) % n : d.i;
        att.push(createImageBitmap(new ImageData(o, d.w, d.h), { resizeWidth: Math.max(1, Math.round(w * k)), resizeHeight: Math.max(1, Math.round(h * k)), resizeQuality: "high" }).then(b => { vues[j] = { b, x: ox, y: oy, w, h, d: de(d.i) }; }));
      }, () => ko(new Error("atelier"))));
      await Promise.all(att); if (!la()) { jeter(); return; } for (let i = 0; i < n; i++) if (!vues[i]) { jeter(); return; }
      Object.assign(moi, { n, W: P.W, H: P.H, vues, ppm: ppmDe(P) }); T.file = []; dessinerTour(); return;
    }
    const img = u => new Promise((ok, ko) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = () => ko(new Error("image")); i.src = u; });
    const [ic, ia] = await Promise.all([img(uc), img(ua)]); if (!la()) return;
    const cv = NE("canvas"), cx = cv.getContext("2d", { willReadFrequently: true }), k = Math.min(1, T.cv.getBoundingClientRect().height * Math.min(2, window.devicePixelRatio || 1) / P.H || 1), vues = [];
    for (let i = 0; i < P.n; i++) {   // une vue par image : le doigt ne bute jamais
      const [sx, sy, w, h, ox, oy] = P.fr[P.sens === -1 ? (P.n - i) % P.n : i]; cv.width = w; cv.height = h;
      cx.drawImage(ia, sx, sy, w, h, 0, 0, w, h); const a = cx.getImageData(0, 0, w, h).data; cx.drawImage(ic, sx, sy, w, h, 0, 0, w, h); const id2 = cx.getImageData(0, 0, w, h), d = id2.data;
      for (let o = 0; o < d.length; o += 4) { const al = a[o]; d[o + 3] = al; if (!al) continue; const q = 255 / al; d[o] = Math.min(255, d[o] * q); d[o + 1] = Math.min(255, d[o + 1] * q); d[o + 2] = Math.min(255, d[o + 2] * q); }
      const b = await createImageBitmap(id2, { resizeWidth: Math.max(1, Math.round(w * k)), resizeHeight: Math.max(1, Math.round(h * k)), resizeQuality: "high" }); if (!la()) { b.close(); for (const f of vues) f.b.close(); return; }
      vues.push({ b, x: ox, y: oy, w, h, d: de(P.sens === -1 ? (P.n - i) % P.n : i) }); await new Promise(r => setTimeout(r, 0)); if (!la()) { for (const f of vues) f.b.close(); return; }
    }
    Object.assign(moi, { n: P.n, W: P.W, H: P.H, vues, ppm: ppmDe(P) }); T.file = []; dessinerTour();
  } catch (e) {}
}
function libererTour() { libererVit(); for (const b of T.img.values()) if (b && b.close) b.close(); T.img.clear(); T.file = []; T.id = T.code = null; cancelAnimationFrame(T.raf); }
function tourFiche(id) {
  let z = $("fTour");
  if (!id) { if (z) z.hidden = true; if (T.id) libererTour(); return; }
  const code = codeDe(id); if (!code || !VR.ok || !VR.man) { if (z) z.hidden = true; return; }
  if (!z) {
    z = NE("div", "f-tour"); z.id = "fTour";
    z.innerHTML = '<canvas aria-label="Son avatar : fais-le tourner du doigt" role="img"></canvas><p class="f-tour-l" id="fTourL">Son avatar arrive…</p>';
    $("fStyle").after(z); T.cv = z.querySelector("canvas"); doigt(T.cv);
  }
  z.hidden = false;
  if (T.id !== id || T.code !== code) {
    libererTour(); const l = lookDe(code); T.id = id; T.code = code; T.S = vrSex(l); T.P = vrParams(l); T.a = 2; T.v = 0;
    $("fTourL").textContent = sess && id === sess.id ? "Ton avatar arrive…" : "Son avatar arrive…";
    T.file = []; for (let d = 0; d <= 36; d++) for (const s of d ? [1, -1] : [1]) { const j = (((2 + s * d) % 36) + 36) % 36; if (!T.file.includes(j)) T.file.push(j); }   // du plus proche au plus loin
    chargerVitDe(id, code);
  }
  dessinerTour(); if (!T.tache) T.tache = auRepos(tourAvatar);
}
function tourAvatar(dl) {
  T.tache = 0; if (!T.id || $("fSheet").hidden || ficheId !== T.id) { if (T.id && ficheId !== T.id) libererTour(); return; }
  let fait = 0;
  while (T.file.length && (!fait || (dl && dl.timeRemaining && dl.timeRemaining() > 12))) {
    const j = T.file[0], i = j * 2; let c;
    try { c = vrFrame(T.S, "body", i, T.P); } catch (e) { c = 0; }
    if (c === null) { T.tache = setTimeout(() => { T.tache = auRepos(tourAvatar); }, 400); return; }   // une planche arrive
    T.file.shift(); fait++;
    if (!c) continue;
    const id = new ImageData(c.w, c.h), d = id.data, s = c.data;   // couleurs non prémultipliées
    for (let o = 0; o < d.length; o += 4) { const al = s[o + 3]; if (!al) continue; const k = 255 / al; d[o] = Math.min(255, s[o] * k); d[o + 1] = Math.min(255, s[o + 1] * k); d[o + 2] = Math.min(255, s[o + 2] * k); d[o + 3] = al; }
    const k = T.k, w = Math.max(1, Math.round(c.w * k)), h = Math.max(1, Math.round(c.h * k)), qui = T.id;
    T.img.set(j, null);
    createImageBitmap(id, { resizeWidth: w, resizeHeight: h, resizeQuality: "high" }).then(b => { if (T.id !== qui) { b.close(); return; } T.img.set(j, { b, x: c.x * k, y: c.y * k }); dessinerTour(); }).catch(() => {});
  }
  if (T.file.length) T.tache = auRepos(tourAvatar);
}
// v336 (Louis, 30/12 : « moins de saccades quand je tourne l'avatar » d'un ami) : les vues sont à 15° (ou 10°) l'une de l'autre, on les voyait sauter. Entre deux, la vue la plus proche est
// tournée du reste de l'angle : chaque point du devant du corps glisse comme sur un vrai volume (13 cm de creux, 30 de large). Jamais deux images fondues : on le voyait en double.
function vueTournee(c, b, x, y, w, h, axe, ppm, d) {
  if (Math.abs(d) < .004) { c.drawImage(b, x, y, w, h); return; }
  const Z = .13 * ppm, R = .30 * ppm, sd = Math.sin(d), cd = Math.cos(d), f = u => { const t = u - axe, z = Math.abs(t) < R ? Z * Math.sqrt(1 - t * t / R / R) : 0; return axe + t * cd + z * sd; }, n = Math.max(1, Math.round(w / 4)), bw = b.width / n;
  let a = f(x); for (let i = 0; i < n; i++) { const e = f(x + w * (i + 1) / n), l = e - a; if (l > .05) c.drawImage(b, i * bw, 0, bw, b.height, a, y, l + (i < n - 1 ? .7 : 0), h); a = Math.max(a, e); }
}
let tourPret = 0;
function redessinerTour() { if (!tourPret) tourPret = requestAnimationFrame(() => { tourPret = 0; dessinerTour(); }); }
function dessinerTour() {
  const cv = T.cv; if (!cv || !T.id) return;
  const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
  if (!W || !H) return;
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const cam = VR.man.cams.body, k = H / cam.H;
  if (Math.abs(k - T.k) > .01) { T.k = k; for (const b of T.img.values()) if (b && b.b) b.b.close(); T.img.clear(); T.file = [...Array(36).keys()]; if (!T.tache) T.tache = auRepos(tourAvatar); }
  const vt = vitTour && vitTour.id === T.id && vitTour.vues ? vitTour : null;
  if (vt) {
    const m = vt.n, va = T.a / 36 * m, vi = Math.round(va), f = vt.vues[((vi % m) + m) % m], q = H / vt.H, c2 = cv.getContext("2d"); c2.clearRect(0, 0, W, H);
    c2.save(); c2.fillStyle = "rgba(0,0,0,.28)"; c2.beginPath(); c2.ellipse(W / 2, H * .955, W * .16, H * .025, 0, 0, 7); c2.fill(); c2.restore();
    vueTournee(c2, f.b, (W - vt.W * q) / 2 + f.x * q, f.y * q, f.w * q, f.h * q, W / 2, vt.ppm * q, (va - vi - (f.d || 0)) / m * 2 * Math.PI); $("fTourL").textContent = "Fais-le tourner du doigt"; return;
  }
  const n = 36, a = ((Math.round(T.a) % n) + n) % n; let e = T.img.get(a);
  if (!e || !e.b) for (let d = 1; d < n && !(e && e.b); d++) { e = T.img.get((a + d) % n); if (!(e && e.b)) e = T.img.get((a - d + n) % n); }   // la plus proche déjà prête
  const cx = cv.getContext("2d"); cx.clearRect(0, 0, W, H);
  const ox = (W - cam.W * k) / 2;
  cx.save(); cx.fillStyle = "rgba(0,0,0,.28)"; cx.beginPath(); cx.ellipse(W / 2, H * .955, W * .16, H * .025, 0, 0, 7); cx.fill(); cx.restore();   // l'ombre au sol
  const juste = T.img.get(a) === e, cb = VR.man.cams.body, pp = cb && cb.pos ? H / (2 * Math.hypot(cb.pos[0] - cb.at[0], cb.pos[1] - cb.at[1], cb.pos[2] - cb.at[2]) * Math.tan(cb.fov * Math.PI / 360)) : H / 2.1;
  if (e && e.b) { vueTournee(cx, e.b, ox + e.x, e.y, e.b.width, e.b.height, W / 2, pp, juste ? (T.a - Math.round(T.a)) / n * 2 * Math.PI : 0); $("fTourL").textContent = "Fais-le tourner du doigt"; }
}
function doigt(cv) {
  let x0 = null, lx = 0, lt = 0, te = 0;   // v336 : l'élan suit le temps, pas le nombre d'images (un écran à 120 Hz tournait deux fois trop vite)
  const elan = t => { const dt = Math.min(50, Math.max(1, t - te)); te = t; if (Math.abs(T.v) < .004 || reduit.matches) { T.v = 0; return; } T.a += T.v * dt; T.v *= Math.pow(.93, dt / 16); dessinerTour(); T.raf = requestAnimationFrame(elan); };
  cv.addEventListener("pointerdown", e => { e.stopPropagation(); cancelAnimationFrame(T.raf); T.v = 0; x0 = lx = e.clientX; lt = e.timeStamp; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener("pointermove", e => { if (x0 == null) return; e.stopPropagation(); const dx = e.clientX - lx, dt = Math.max(1, e.timeStamp - lt), pas = 36 / Math.max(240, cv.clientWidth * 1.3);
    T.a += dx * pas; T.v = dx * pas / dt; lx = e.clientX; lt = e.timeStamp; redessinerTour(); });
  const fin = e => { if (x0 == null) return; x0 = null; if (e.timeStamp - lt > 80) T.v = 0; te = performance.now(); T.raf = requestAnimationFrame(elan); };
  cv.addEventListener("pointerup", fin); cv.addEventListener("pointercancel", fin);
  cv.tabIndex = 0; cv.addEventListener("keydown", e => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); T.a += e.key === "ArrowLeft" ? -1 : 1; dessinerTour(); } });
}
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
// v242c (Louis : « refais bien les sonneries aussi ») : de vrais timbres au lieu de bips, tous fabriqués ici, sans aucun fichier :
//  - harpe : cordes pincées (une ligne à retard qui s'amortit, comme une vraie corde) ;
//  - beffroi : cloches à partiels de fonderie (bourdon, tierce mineure, quinte…) dont les voisins « battent », coup du battant ;
//  - boîte à musique : lames d'acier, une mélodie, une basse et une voix du milieu ; - carillon de départ : cristaux ;
//  - tambour : peaux dont la hauteur tombe, un peu saturées pour passer dans un petit haut-parleur, baguette sur le cercle ;
//  - flûte : souffle plus fort à l'attaque, vibrato qui vient après l'attaque, bourdon dessous ;
//  - fanfare : cuivres dont le timbre s'ouvre à l'attaque, à trois voix, avec timbales.
// Une même salle (réverbération fabriquée) et un limiteur pour toutes. Mélodies composées pour Aether.
// Léger pour le téléphone : cloches, lames, cristaux et peaux sont calculés une seule fois (un « coup » par instrument), puis
// relus plus ou moins vite pour chaque note — une note = une seule source, au lieu d'une douzaine d'oscillateurs.
// Une sonnerie = une « séance » : sa sortie s'éteint en douceur quand on décroche (plus de coupure sèche), et la boucle est posée
// sur l'horloge audio un peu à l'avance (elle reste en mesure même quand le téléphone ralentit les minuteries).
const moteurs = new WeakMap();   // contexte audio → { entree, salle, retour, bruit, onde, coups }
const NIVEAU = 1, SALLE = 1.6;
const hz = n => 440 * Math.pow(2, (n - 69) / 12);   // numéro de note (la3 = 69) → fréquence
const gainDe = (a, v) => { const g = a.createGain(); g.gain.value = v; return g; };
function moteur(a) {
  let m = moteurs.get(a); if (m) return m;
  const comp = a.createDynamicsCompressor(); comp.threshold.value = -18; comp.knee.value = 14; comp.ratio.value = 5; comp.attack.value = .003; comp.release.value = .22;
  const entree = gainDe(a, NIVEAU); entree.connect(comp); comp.connect(a.destination);
  // la salle : 1,3 s de bruit qui s'éteint, différent à gauche et à droite, de plus en plus sourd
  const sr = a.sampleRate, n = Math.floor(sr * 1.3), ir = a.createBuffer(2, n, sr), q = Math.exp(-6.9 / (sr * 1.1));
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c); let lp = 0, e = 1;
    for (let i = 0; i < n; i++) { lp += ((Math.random() * 2 - 1) - lp) * (.62 - .47 * i / n); d[i] = lp * e * (i < 240 ? i / 240 : 1); e *= q; }
  }
  const salle = a.createConvolver(); salle.buffer = ir;
  const retour = gainDe(a, SALLE); salle.connect(retour); retour.connect(comp);
  m = { entree, salle, retour, bruit: null, onde: null, coups: new Map() }; moteurs.set(a, m); return m;
}
function ouvrirSeance(a, salleNiv, niveau, direct) {
  const m = moteur(a), sortie = gainDe(a, niveau || 1), envoi = gainDe(a, salleNiv == null ? .25 : salleNiv);
  if (direct) sortie.connect(a.destination);      // v355 : une musique déjà mixée ne repasse ni par la salle ni par le limiteur
  else { sortie.connect(m.entree); sortie.connect(envoi); envoi.connect(m.salle); }
  try { m.retour.gain.cancelScheduledValues(a.currentTime); m.retour.gain.setValueAtTime(SALLE, a.currentTime); } catch (e) {}
  return { a, m, sortie, envoi, noeuds: new Set(), cordes: new Map(), pans: new Map(), minuteur: 0, prochain: 0, jeton: null, ferme: false };
}
// vite : on décroche ou on raccroche (la salle se tait aussi) ; sinon l'écoute s'arrête et la salle finit de résonner
function fermerSeance(S, vite) {
  if (!S || S.ferme) return; S.ferme = true; clearInterval(S.minuteur);
  const a = S.a, t = a.currentTime, d = vite ? .07 : .22;
  try { S.sortie.gain.cancelScheduledValues(t); S.sortie.gain.setValueAtTime(S.sortie.gain.value, t); S.sortie.gain.linearRampToValueAtTime(0, t + d); } catch (e) {}
  if (vite) try { S.m.retour.gain.cancelScheduledValues(t); S.m.retour.gain.setValueAtTime(S.m.retour.gain.value, t); S.m.retour.gain.linearRampToValueAtTime(0, t + .2); } catch (e) {}
  setTimeout(() => { for (const n of S.noeuds) try { n.stop(); } catch (e) {} S.noeuds.clear(); S.cordes.clear(); S.pans.clear(); try { S.sortie.disconnect(); S.envoi.disconnect(); } catch (e) {} }, d * 1000 + 60);
}
function brancher(S, n, pan) {   // vers la sortie de la séance, à sa place entre la gauche et la droite (dix places de chaque côté, partagées)
  const k = pan && S.a.createStereoPanner ? Math.round(Math.max(-1, Math.min(1, pan)) * 10) : 0;
  if (!k) { n.connect(S.sortie); return; }
  let p = S.pans.get(k); if (!p) { p = S.a.createStereoPanner(); p.pan.value = k / 10; p.connect(S.sortie); S.pans.set(k, p); }
  n.connect(p);
}
function garder(S, s) { S.noeuds.add(s); s.onended = () => S.noeuds.delete(s); return s; }   // pour pouvoir l'arrêter en raccrochant
function osc(S, type, f, t0, t1) { const o = S.a.createOscillator(); o.type = type; o.frequency.value = f; o.start(t0); o.stop(t1); return garder(S, o); }
function bruitS(S, t0, d) {   // du bruit blanc (1 s fabriquée une fois, lue en boucle)
  const m = S.m;
  if (!m.bruit) { const n = S.a.sampleRate, b = S.a.createBuffer(1, n, n), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1; m.bruit = b; }
  const s = S.a.createBufferSource(); s.buffer = m.bruit; s.loop = true; s.start(t0, Math.random() * .9); s.stop(t0 + d); return garder(S, s);
}
// lire un tampon (une corde, un coup de cloche…) à l'instant t : plus ou moins vite, à sa force, à sa place ; etouffe : il se tait en tant de secondes
function lire(S, buf, t, vitesse, v, pan, etouffe) {
  const s = S.a.createBufferSource(), g = gainDe(S.a, v); s.buffer = buf; s.playbackRate.value = vitesse;
  s.connect(g); brancher(S, g, pan); s.start(t); garder(S, s);
  if (etouffe) { g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(v * .001, t + etouffe); s.stop(t + etouffe + .02); }
}
// --- les instruments
// corde pincée : une ligne à retard de la longueur d'une période, remplie de bruit, qui tourne en s'adoucissant → [tampon, gain qui la met à niveau]
function tamponCorde(S, L, dur, eclat) {
  const cle = L + ":" + eclat; let c = S.cordes.get(cle); if (c) return c;
  const sr = S.a.sampleRate, N = Math.floor(sr * dur), b = S.a.createBuffer(1, N, sr), d = b.getChannelData(0), l = new Float32Array(L);
  let p = 0, moy = 0; for (let i = 0; i < L; i++) { p += ((Math.random() * 2 - 1) - p) * eclat; l[i] = p; moy += p; }
  moy /= L; for (let i = 0; i < L; i++) l[i] -= moy;
  const perte = Math.pow(.001, 1 / ((sr / L) * dur * .85));   // à peu près éteinte à la fin de sa durée
  let k = 0, av = 0, mx = 0;
  for (let i = 0; i < N; i++) { const x = l[k]; l[k] = (x + av) * .5 * perte; av = x; d[i] = x; if (++k === L) k = 0; const ax = x < 0 ? -x : x; if (ax > mx) mx = ax; }
  const q0 = Math.floor(sr * .002), q = Math.floor(sr * .06);   // pas de clic au début ni à la fin
  for (let i = 0; i < q0; i++) d[i] *= i / q0;
  for (let i = N - q; i < N; i++) d[i] *= (N - i) / q;
  c = [b, mx > 0 ? .9 / mx : 1]; S.cordes.set(cle, c); return c;
}
function corde(S, t, n, v, pan, eclat) {   // eclat : 0,2 sourd … 0,9 brillant
  const f = hz(n), sr = S.a.sampleRate, L = Math.max(8, Math.round(sr / f - .5)), c = tamponCorde(S, L, f < 262 ? 2.8 : f < 700 ? 2 : 1.3, eclat || .5);   // la boucle dure L + ½ échantillons
  lire(S, c[0], t, f * (L + .5) / sr, v * c[1], pan);
}
// un « coup » (cloche, lame, cristal, peau, baguette), calculé une fois puis relu plus ou moins vite :
// [hauteur de départ, partiels [rapport, force, durée en s], { clic: [fréquence, finesse, force, durée] (battant, mailloche), chute (la hauteur tombe après le coup),
//   sat et biais (écrêtage doux, un peu de travers : il ajoute les harmoniques qu'un petit haut-parleur sait rendre, là où il ne rend pas le grave),
//   demi (les sons sans aigus sont calculés à la moitié de la cadence : deux fois moins de calcul et de mémoire) }]
const P_CLOCHE = [];   // bourdon, fondamentale, tierce mineure, quinte, octave, puis les aigus brefs ; les plus graves ont un voisin tout proche : la cloche « bat »
for (const p of [[.5, .22, 4.2], [1, 1, 4], [1.183, .6, 3.4], [1.506, .35, 2.8], [2, .7, 2.4], [2.514, .25, 1.5], [3.011, .2, 1.1], [4.166, .12, .7], [5.433, .07, .45]]) { P_CLOCHE.push(p); if (p[0] < 1.6) P_CLOCHE.push([p[0] * 1.0025, p[1] * .5, p[2]]); }
const COUPS = {
  cloche: [hz(67), P_CLOCHE, { clic: [2400, .8, 1.5, .045], demi: 1 }],
  lame: [hz(77), [[1, 1, 1.5], [2.02, .09, .75], [4.03, .15, .45], [6.27, .08, .12]], {}],
  cristal: [hz(76), [[1, 1, 1.5], [2.76, .34, .75], [5.4, .16, .33], [8.93, .06, .15]], {}],
  peau: [150, [[1, .35, .66], [1.59, .7, .5], [2.14, 1, .41], [2.65, 1, .34], [3.16, .9, .26], [3.5, .8, .23], [4.06, .7, .19], [4.6, .6, .16], [5.1, .5, .13]], { chute: .6, sat: 2, biais: .3, clic: [1300, .5, 2.2, .12], demi: 1 }],
  baguette: [430, [[1, .5, .055], [2.4, .2, .03]], { clic: [2100, 2.2, 3, .07] }],
  grelot: [2650, [[1, 1, .2], [1.21, .8, .17], [1.52, .7, .15], [1.94, .45, .11], [2.37, .3, .08]], { clic: [6200, .8, 1.6, .03] }]   // v295 : la bille dans le grelot, plusieurs partiels qui ne s'accordent pas
};
function coup(S, nom) {   // → [tampon, gain qui le met à niveau]
  const m = S.m; let c = m.coups.get(nom); if (c) return c;
  const [f0, P, o] = COUPS[nom], sr = S.a.sampleRate / (o.demi ? 2 : 1); let dur = 0; for (const p of P) if (p[2] > dur) dur = p[2];
  const N = Math.floor(sr * dur), b = S.a.createBuffer(1, N, sr), d = b.getChannelData(0);
  for (const [r, g, T] of P) {
    const w = 2 * Math.PI * f0 * r / sr, n = Math.min(N, Math.floor(sr * T)), dec = Math.pow(.0004, 1 / n); let e = g;
    if (o.chute) { let ph = 0, gl = o.chute; const qg = Math.exp(-1 / (sr * .028)); for (let i = 0; i < n; i++) { ph += w * (1 + gl); gl *= qg; d[i] += Math.sin(ph) * e; e *= dec; } }
    else { const k = 2 * Math.cos(w); let y1 = -Math.sin(w), y2 = -Math.sin(2 * w); for (let i = 0; i < n; i++) { const y = k * y1 - y2; y2 = y1; y1 = y; d[i] += y * e; e *= dec; } }   // un sinus sans appeler sin() à chaque échantillon
  }
  if (o.sat) { const z = Math.tanh(o.biais || 0); for (let i = 0; i < N; i++) d[i] = Math.tanh(d[i] * o.sat + (o.biais || 0)) - z; }
  if (o.clic) {   // un souffle de bruit filtré, très bref
    const [fc, qc, gc, dc] = o.clic, w = 2 * Math.PI * fc / sr, al = Math.sin(w) / (2 * qc), b0 = al / (1 + al), a1 = -2 * Math.cos(w) / (1 + al), a2 = (1 - al) / (1 + al);
    const n = Math.min(N, Math.floor(sr * dc)), dec = Math.pow(.002, 1 / n); let x1 = 0, x2 = 0, y1 = 0, y2 = 0, e = gc;
    for (let i = 0; i < n; i++) { const x = Math.random() * 2 - 1, y = b0 * (x - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; d[i] += y * e; e *= dec; }
  }
  let mx = 0; for (let i = 0; i < N; i++) { const ax = d[i] < 0 ? -d[i] : d[i]; if (ax > mx) mx = ax; }
  c = [b, mx > 0 ? .9 / mx : 1]; m.coups.set(nom, c); return c;
}
function frappe(S, nom, t, f, v, pan, etouffe) { const c = coup(S, nom); lire(S, c[0], t, f / COUPS[nom][0], v * c[1], pan, etouffe); }
function flute(S, t, f, d, v, o) {   // o : { att, pan, souffle, vib (0 : sans vibrato) } — une seule source par note : une onde faite de ses quatre harmoniques
  o = o || {}; const a = S.a, m = S.m, bus = gainDe(a, 0), att = o.att || .06, rel = Math.min(.14, d * .4); brancher(S, bus, o.pan);
  if (!m.onde) m.onde = a.createPeriodicWave(new Float32Array(5), new Float32Array([0, 1, .22, .08, .03]));
  bus.gain.setValueAtTime(0, t); bus.gain.linearRampToValueAtTime(v, t + att); bus.gain.linearRampToValueAtTime(v * .82, t + Math.max(att + .01, d - rel)); bus.gain.linearRampToValueAtTime(0, t + d);
  const o1 = S.a.createOscillator(); o1.setPeriodicWave(m.onde); o1.frequency.value = f; o1.start(t); o1.stop(t + d + .05); garder(S, o1).connect(bus);
  if (o.vib !== 0) { const lg = gainDe(a, 0); lg.gain.setValueAtTime(0, t + Math.min(.16, d * .4)); lg.gain.linearRampToValueAtTime(f * .0055, t + Math.min(.5, d * .85)); osc(S, "sine", 5.1, t, t + d + .05).connect(lg); lg.connect(o1.frequency); }   // le vibrato vient après l'attaque
  const bp = a.createBiquadFilter(), gn = gainDe(a, 0), s0 = Math.max(.0001, o.souffle == null ? .16 : o.souffle); bp.type = "bandpass"; bp.frequency.value = f * 2; bp.Q.value = 1.1;   // le souffle, plus fort à l'attaque
  gn.gain.setValueAtTime(s0 * 3, t); gn.gain.exponentialRampToValueAtTime(s0, t + .09);
  bruitS(S, t, d + .02).connect(bp); bp.connect(gn); gn.connect(bus);
}
function cuivre(S, t, n, d, v, pan) {   // le timbre s'ouvre à l'attaque puis se pose ; deux scies un peu désaccordées pour la voix du dessus, une seule pour les voix du milieu
  const a = S.a, f = hz(n), bus = gainDe(a, 0), lp = a.createBiquadFilter(); lp.type = "lowpass"; lp.Q.value = 1;
  const haut = Math.min(5200, f * 6), bas = Math.max(450, f * 1.5);
  lp.frequency.setValueAtTime(bas, t); lp.frequency.linearRampToValueAtTime(haut, t + .055); lp.frequency.exponentialRampToValueAtTime(Math.max(bas, haut * .5), t + Math.min(d, .45));
  bus.gain.setValueAtTime(0, t); bus.gain.linearRampToValueAtTime(v, t + .03); bus.gain.linearRampToValueAtTime(v * .85, t + Math.max(.04, d - .08)); bus.gain.linearRampToValueAtTime(0, t + d);
  for (const dt of pan ? [0] : [-6, 5]) { const o1 = osc(S, "sawtooth", f, t, t + d + .05); o1.detune.value = dt; const g = gainDe(a, pan ? .8 : .5); o1.connect(g); g.connect(lp); }
  lp.connect(bus); brancher(S, bus, pan);
}
// --- les sonneries : periode (s) de la boucle, salle (part de réverbération), queue (s : ce qui résonne après la dernière note), jouer(séance, instant)
const SONS = {
  // la sonnerie de départ : des cristaux qui montent, puis une réponse plus douce
  carillon: { periode: 2.8, niveau: 2, salle: .4, queue: 1.5, jouer(S, t) {
    [[76, 0], [80, .13], [83, .26], [88, .39]].forEach(([n, d], i) => frappe(S, "cristal", t + d, hz(n), i === 3 ? .2 : .16, -.4 + i * .27));
    [[85, .86], [83, .99], [80, 1.12], [88, 1.38]].forEach(([n, d], i) => frappe(S, "cristal", t + d, hz(n), i === 3 ? .15 : .1, .4 - i * .27));
    frappe(S, "cristal", t, hz(64), .12, 0);
  } },
  // un arpège de ré qui monte et s'attarde, puis un arpège de sol qui redescend vers le ré
  harpe: { periode: 3.6, niveau: 1.3, salle: .32, queue: 1.4, jouer(S, t) {
    const pas = .14, pl = (n, k, v, e) => corde(S, t + k * pas, n, v, (n - 74) / 28, e);
    pl(50, 0, .4, .4); [62, 69, 74, 78, 81, 86].forEach((n, i) => pl(n, i, .3)); pl(90, 6, .36, .6); pl(88, 8, .26); pl(86, 9, .26); pl(81, 10, .24);
    pl(55, 12, .38, .4); [67, 71, 74, 79, 83].forEach((n, i) => pl(n, 12 + i, .28)); pl(86, 17, .34, .6); pl(81, 19, .26); pl(78, 20, .24); pl(74, 21, .26);
  } },
  // quatre cloches claires qui descendent, puis le bourdon de la tour
  beffroi: { periode: 4.4, niveau: 1.8, salle: .5, queue: 2.4, jouer(S, t) {
    [[79, 0, -.3], [76, .44, .3], [74, .88, -.2], [71, 1.32, .3]].forEach(([n, d, p]) => frappe(S, "cloche", t + d, hz(n), .2, p));
    frappe(S, "cloche", t + 1.84, hz(67), .34, 0);
  } },
  // une berceuse à trois voix qui tourne sans s'arrêter (6/8 : fa, do, si bémol, do)
  boite: { periode: 3.36, niveau: 1.8, salle: .22, queue: 1.2, jouer(S, t) {
    const b = .28;
    [81, 84, 89, 88, 84, 86, 86, 82, 77, 79, 82, 88].forEach((n, i) => frappe(S, "lame", t + i * b, hz(n), i % 3 === 0 ? .2 : .15, .2));
    [[65, 0], [72, 3], [70, 6], [72, 9]].forEach(([n, i]) => frappe(S, "lame", t + i * b, hz(n), .13, -.3, 1.4));
    [[77, 1.5], [76, 4.5], [74, 7.5], [76, 10.5]].forEach(([n, i]) => frappe(S, "lame", t + i * b, hz(n), .07, -.1));
  } },
  // l'air des bergers : cinq notes de sol, une phrase qui monte et redescend, sur un bourdon
  flute: { periode: 4.2, niveau: 0.6, salle: .45, queue: 1.2, jouer(S, t) {
    [[74, 0, .4], [76, .38, .22], [79, .57, .6], [76, 1.14, .22], [74, 1.33, .22], [71, 1.52, .4], [69, 1.9, .22], [71, 2.09, .22], [74, 2.28, 1.05]]
      .forEach(([n, d, l]) => flute(S, t + d, hz(n), l, .2));
    flute(S, t, hz(55), 3.4, .05, { att: .5, souffle: .04, vib: 0 }); flute(S, t, hz(62), 3.4, .04, { att: .5, souffle: .04, vib: 0 });
  } },
  // le tambour des gardes : deux tambours et la baguette sur le cercle
  tambour: { periode: 2.8, niveau: 2.4, salle: .3, queue: .9, jouer(S, t) {
    const G = (d, v) => frappe(S, "peau", t + d, 150, v, 0), M = (d, v) => frappe(S, "peau", t + d, 225, v, .3), B = (d, v) => frappe(S, "baguette", t + d, 430, v, -.3);
    G(0, .4); M(.4, .24); G(.6, .34); B(1, .12); B(1.2, .14); G(1.4, .4); M(1.8, .24); B(2, .13); G(2.2, .44);
  } },
  // v295 : les grelots de la veillée : ils trottent sur les croches, une mélodie de lames par-dessus, deux basses
  grelots: { periode: 3.84, niveau: 1.7, salle: .3, queue: 1.3, jouer(S, t) {
    const b = .24;
    for (let i = 0; i < 16; i++) { const f = i % 4 === 0 ? 1 : i % 2 === 0 ? .72 : .46; frappe(S, "grelot", t + i * b, 2650, .085 * f, i % 2 ? .35 : -.35); frappe(S, "grelot", t + i * b + .021, 3120, .05 * f, i % 2 ? .5 : -.2); }
    [[79, 0], [83, 2], [86, 3], [84, 4], [83, 6], [81, 7], [83, 8], [79, 10], [76, 11], [78, 12], [79, 14]].forEach(([n, i]) => frappe(S, "lame", t + i * b, hz(n), i % 4 === 0 ? .2 : .155, .1));
    [[67, 0], [72, 4], [64, 8], [62, 12]].forEach(([n, i]) => frappe(S, "lame", t + i * b, hz(n), .12, -.25, 1.3)); frappe(S, "cristal", t + 14 * b, hz(91), .07, .4);
  } },
  // la fanfare d'Aether : trois notes d'appel, puis l'accord qui s'ouvre, timbales dessous
  plus: { periode: 3.6, niveau: 0.9, salle: .34, queue: 1.3, jouer(S, t) {
    const V = (n, d, l, v, p) => cuivre(S, t + d, n, l, v, p);
    V(65, 0, .13, .17); V(65, .16, .13, .17); V(65, .32, .13, .19);
    V(70, .48, .5, .2); V(62, .48, .5, .11, -.3); V(58, .48, .5, .1, .3);
    V(74, 1.02, .16, .19); V(77, 1.2, .16, .2);
    V(82, 1.38, 1.15, .2); V(77, 1.38, 1.15, .12, -.3); V(74, 1.38, 1.15, .11, .3); V(58, 1.38, 1.15, .09);
    frappe(S, "peau", t + .48, 116.5, .26, 0); frappe(S, "peau", t + 1.02, 174.6, .16, 0); frappe(S, "peau", t + 1.38, 116.5, .3, 0);
  } }
};
// v360 (Louis, 02/01 : « ça fait plus musique que son de notification… même si c'est un appel, ça fait trop musique ») : plus de morceaux d'orchestre, des APPELS de deux secondes puis du silence (lot327/sonneries/sonneries359.py).
// v355 (Louis, 02/01 : « refais bien les sonneries qui sont nulles… le reste n'est pas dans le thème ») : de vraies musiques, composées pour Aether et jouées par notre orchestre
// (lot327/sonneries/sonneries355.py), gardées dans « sons/ ». [période de la phrase, durée avec sa résonance] : la phrase est relancée sur la mesure, la fin de la précédente résonne dessous.
// Le tambour et les grelots restent calculés ici. L'ancien timbre de chaque sonnerie sert de secours si la musique n'a pas pu être téléchargée.
const MUSIQUES = { carillon: [3.2, 4.1], plus: [3.2, 4.3], harpe: [3.4, 4.3], beffroi: [3.8, 4.5], boite: [3.1, 4.1], flute: [2.9, 3.9], duel: [3, 3.9], plongee: [3.5, 4.1], heros: [3.1, 4.2], signal: [2.6, 3.6], pionniers: [3.5, 4.5] };
{ const sec = Object.assign({}, SONS); for (const id in MUSIQUES) SONS[id] = { periode: MUSIQUES[id][0], queue: MUSIQUES[id][1] - MUSIQUES[id][0], niveau: 1, salle: 0, fichier: "sons/" + id + ".mp3?v=2", secours: sec[id] || sec.carillon, jouer(S, t) { lire(S, this.tampon, t, 1, 1, 0); } }; }
const octetsSon = R => R.oct || (R.oct = fetch(R.fichier).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error("son " + r.status))).catch(e => { R.oct = null; throw e; }));
async function chargerSon(R) {      // le son décodé (environ 4 Mo) : gardé pour la dernière écoutée seulement
  if (!R.fichier || R.tampon) return true;
  try { const a = ac(), b = await octetsSon(R); if (!a) return false; const t = await new Promise((ok, ko) => { const p = a.decodeAudioData(b.slice(0), ok, ko); if (p && p.catch) p.catch(ko); }); for (const k in SONS) if (SONS[k] !== R) SONS[k].tampon = null; R.tampon = t; return true; }
  catch (e) { console.warn("[sonnerie]", e); return false; }
}
// la mienne est téléchargée d'avance, quand le téléphone est tranquille : le jour où un ami appelle, elle part tout de suite
addEventListener("aether:pret", () => setTimeout(() => { const R = SONS[(monStyle("sonnerie") || "sonnerie_carillon").slice(9)]; if (R && R.fichier) octetsSon(R).catch(() => {}); }, 9000), { once: true });
// une sonnerie qui part (en boucle pour un appel) ; stopTones() du script principal l'arrête en douceur
function demarrer(R, boucle, fin) {
  const a = ac(); if (!a || !R) return null;
  const S = ouvrirSeance(a, R.salle, R.niveau, !!R.fichier);
  S.prochain = a.currentTime + .06;
  const poser = () => { while (!S.ferme && S.prochain < a.currentTime + 1.3) { try { R.jouer(S, S.prochain); } catch (e) { console.warn("[sonnerie]", e); } S.prochain += R.periode; if (!boucle) { clearInterval(S.minuteur); break; } } };
  poser(); if (boucle) S.minuteur = setInterval(poser, 350);
  S.jeton = { stop() { fermerSeance(S, true); if (fin) fin(); } }; toneNodes.add(S.jeton);
  return S;
}
const _tone = tone;
tone = function (kind) {
  if (kind !== "ring") return _tone(kind);
  const s = monStyle("sonnerie"), R = SONS[s ? s.slice(9) : "carillon"];
  if (!R) return _tone(kind);
  stopEcoute(); stopTones();
  if (R.fichier && !R.tampon) {      // pas encore décodée : un dixième de seconde d'habitude ; au-delà d'une seconde, l'ancien timbre prend la place
    const j = { fini: false, stop() { this.fini = true; } }; toneNodes.add(j);
    Promise.race([chargerSon(R), new Promise(f => setTimeout(f, 1100, false))]).then(ok => { toneNodes.delete(j); if (!j.fini && !demarrer(ok && R.tampon ? R : R.secours, true)) _tone(kind); });
  } else if (!demarrer(R, true)) return _tone(kind);
  if (navigator.vibrate) { const v = () => navigator.vibrate([450, 250, 450]); v(); vibT = setInterval(v, 2600); }
};
// écouter une sonnerie dans la boutique : une fois en entier, la salle finit de résonner
let ecouteB = null, ecouteT = 0, ecouteS = null, ecouteId = null, ecouteT0 = 0;
function marquer(b, on) {   // le bouton (rond de la vitrine ou pastille de la fiche) et sa vitrine passent en « écoute »
  b.classList.toggle("joue", on);
  b.setAttribute("aria-label", (on ? "Arrêter « " : "Écouter « ") + (b.dataset.nom || "") + " »");
  const l = b.querySelector(".l"); if (l) l.textContent = on ? "Arrêter" : "Écouter";
  const c = b.closest(".bq-ts, .bq-scene"); if (c) c.classList.toggle("joue", on);
}
let ecouteN = 0;
async function ecouter(a, b) {
  if (ecouteB === b) { stopEcoute(); return; }
  stopEcoute(); const R = SONS[a.id]; if (!R) return; const n = ecouteN;
  if (R.fichier && !R.tampon) { b.classList.add("charge"); const ok = await chargerSon(R); b.classList.remove("charge"); if (n !== ecouteN) return; if (!ok) { toast("Cette sonnerie n'a pas pu être chargée. Vérifie ta connexion."); return; } }
  const S = demarrer(R, false, stopEcoute); if (!S) return;
  const d = R.periode + (R.queue || 1);
  ecouteS = S; ecouteB = b; ecouteId = a.id; ecouteT0 = performance.now();
  b.style.setProperty("--d", d.toFixed(1) + "s"); b.style.setProperty("--dd", "0s"); marquer(b, true);
  ecouteT = setTimeout(stopEcoute, d * 1000);
}
function stopEcoute() {
  clearTimeout(ecouteT); ecouteN++;
  const S = ecouteS, b = ecouteB; ecouteS = ecouteB = ecouteId = null;
  if (S) { toneNodes.delete(S.jeton); fermerSeance(S, false); }
  if (b) marquer(b, false);
}
// la boutique ou la fiche vient d'être redessinée pendant l'écoute : le nouveau bouton de la même sonnerie reprend là où on en est
function reprendreEcoute(a, b) {
  if (!ecouteS || ecouteId !== a.id || !ecouteB || ecouteB.isConnected) return;
  const R = SONS[a.id]; ecouteB = b;
  b.style.setProperty("--d", (R.periode + (R.queue || 1)).toFixed(1) + "s"); b.style.setProperty("--dd", ((ecouteT0 - performance.now()) / 1000).toFixed(2) + "s"); marquer(b, true);
}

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
  remplir("psCadres", PH_CADRES.filter(x => !x[2] || aMoi(x[0])), "cadre"); remplir("psFiltres", PH_FILTRES, "filtre");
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
  else if (cadre === "photo_cadre_houx") {   // un velours vert profond, à fines rayures
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#2a6b4a"); g.addColorStop(.5, "#17442e"); g.addColorStop(1, "#245c40"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(190,240,205,.07)"; c.lineWidth = Math.max(1, u * .5); for (let x = -H; x < W; x += u * 1.6) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + H, H); c.stroke(); }
  }
  else if (cadre === "photo_cadre_bois") {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#8a5a2b"); g.addColorStop(.5, "#6e4220"); g.addColorStop(1, "#5a3418"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(40,20,6,.35)"; c.lineWidth = Math.max(1, u * .18);
    for (let i = 0; i < 26; i++) { const y0 = (i / 26) * H; c.beginPath(); for (let x = 0; x <= W; x += W / 40) c.lineTo(x, y0 + Math.sin(x / (W / 7) + i) * u * .7); c.stroke(); }
  }
}
// v295 : une feuille de houx (bord piquant) et ses baies, dans le coin du cadre de Noël
function houx(c, x, y, s, a) {
  c.save(); c.translate(x, y); c.rotate(a); c.lineJoin = "round";
  for (const [r, k] of [[-.62, 1], [.62, 1], [0, .86]]) {
    c.save(); c.rotate(r); c.scale(s * k, s * k); c.beginPath(); c.moveTo(0, 0);
    for (const q of [[.18, -.3, .3, -.2], [.46, -.42, .6, -.22], [.76, -.34, .86, -.14], [1, -.06, 1.18, 0], [1, .06, .86, .14], [.76, .34, .6, .22], [.46, .42, .3, .2], [.18, .3, 0, 0]]) c.quadraticCurveTo(q[0], q[1] * .9, q[2], q[3]);
    const g = c.createLinearGradient(0, -.3, 0, .3); g.addColorStop(0, "#4fae76"); g.addColorStop(.5, "#23714a"); g.addColorStop(1, "#124028"); c.fillStyle = g; c.fill(); c.lineWidth = .035; c.strokeStyle = "#0b2a1a"; c.stroke();
    c.beginPath(); c.moveTo(.08, 0); c.lineTo(1.05, 0); c.lineWidth = .03; c.strokeStyle = "rgba(214,246,220,.6)"; c.stroke(); c.restore();
  }
  for (const [bx, by] of [[.06, -.16], [.14, .14], [-.12, .04]]) { const X = bx * s, Y = by * s, R = .15 * s, g = c.createRadialGradient(X - R * .35, Y - R * .4, 0, X, Y, R); g.addColorStop(0, "#ffb3ac"); g.addColorStop(.35, "#dd3f49"); g.addColorStop(1, "#7d1724"); c.beginPath(); c.arc(X, Y, R, 0, 7); c.fillStyle = g; c.fill(); }
  c.restore();
}
function dessusCadre(c, cadre, W, H, m, u, w, h) {
  if (cadre === "photo_cadre_houx") {
    c.strokeStyle = "#0b2a1a"; c.lineWidth = Math.max(1, u * .45); c.strokeRect(m[3], m[0], w, h);
    c.strokeStyle = "#e2b65a"; c.lineWidth = Math.max(1, u * .26); c.strokeRect(m[3] - u * .75, m[0] - u * .75, w + u * 1.5, h + u * 1.5); c.strokeRect(u * .8, u * .8, W - u * 1.6, H - u * 1.6);
    const s = u * 9.5; houx(c, m[3] * .8, m[0] * .8, s, Math.PI / 4); houx(c, W - m[1] * .8, H - m[2] * .8, s, -Math.PI * 3 / 4); return;
  }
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
(function () { const p = document.querySelector("#phSheet .sub"); if (p) p.textContent = "Touche une photo pour lui choisir un cadre et un filtre, puis l'enregistrer sur ton téléphone. Dans Aether : Menu › Carte › Photo › Album, puis « Envoyer à l'appli »."; })();

// ------------------------------------------------------------------------------------------------ passe royal : même paiement automatique
(function () {
  const pa = $("pAcheter"); if (pa) pa.onclick = () => { if (!sess) { showLogin(); return; } ouvrirArticle("passe", "royal"); };
  const pg = $("pArgent"); if (pg) pg.onclick = () => { if (!sess) { showLogin(); return; } ouvrirArticle("passe", "argent"); };
})();
window.prixPasse = () => eur(prixDe(PASSE_ART));   // 9,99 € (dons_articles a le dernier mot)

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
  const m = { pack_noel: "Pack de Noël", aether_plus: "Aether+ (1 mois)", pack_beta: "Pack Alpha testeur", passe_royal: "Passe royal", pack_photo: "Pack photo", soutien_avant_premiere: "Soutien (avant-première)" };
  for (const L of [CADRES, BULLES, SONNERIES, JEU]) for (const a of L) if (a.eur) m[a.obj] = a.nom;
  for (const t of THEMES) if (t.don) m[t.obj] = "Thème " + t.nom;
  return m;
};
const ETATS = { credite: "crédité", non_relie: "à relier", insuffisant: "somme trop petite", devise: "autre monnaie", refuse: "refusé" };
function majAdminCarte() {
  const c = $("bqAdmin"); if (!c) return;
  c.hidden = !admin() || rayon === "passe"; if (c.hidden) return;
  const noms = NOMS_ART();
  c.innerHTML = '<div><h3>Paiements Ko-fi</h3><p class="note">Visible seulement par toi. Les paiements arrivent ici tout seuls ; ceux « à relier » attendent un joueur.</p></div>';
  const l = NE("div"); l.style.cssText = "display:flex;flex-direction:column;gap:8px";
  if (!adminListe.length) l.append(NE("p", "note", "Aucun paiement reçu pour l'instant."));
  for (const p of adminListe.slice(0, 30)) {
    const d = NE("div", "bq-pay");
    d.innerHTML = "<b>" + vEsc(p.pseudo || "(non relié)") + " · " + vEsc(noms[p.objet] || p.objet || "?") + "</b><span>" + vEsc(eur(p.montant || 0)) + "</span>" +
      '<small>' + new Date(p.recu_le).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) + (p.abonnement ? " · abonnement" : "") + (p.code ? " · code " + vEsc(p.code) : "") + '</small><small class="e-' + vEsc(p.etat) + '">' + vEsc(ETATS[p.etat] || p.etat) + "</small>";
    if (p.etat !== "credite") d.append(btn("Relier à un joueur", false, () => formAdmin(p)));
    // v260 : un soutien payé sans le code de paiement → un code de jeu à envoyer à la personne (elle a son reçu Ko-fi)
    if (p.etat !== "credite") { const g = btn("Donner un code de jeu", false, async () => {
      if (!confirm("Créer un code de jeu pour ce paiement de " + eur(p.montant || 0) + " ?\nTu l'enverras toi-même à la personne.")) return;
      g.disabled = true; const r = await sb("POST", "/rest/v1/rpc/admin_paiement_code", { p_paiement: p.id }, true, "return=representation"); g.disabled = false;
      if (!r.ok) { toast(String((r.data && r.data.message) || "Impossible")); return; }
      const code = String((r.data && r.data.code) || "").replace(/(.{4})(?=.)/g, "$1-");
      try { await navigator.clipboard.writeText(code); toast("Code " + code + " créé et copié"); } catch (x) { toast("Code créé : " + code); }
      adminT = 0; chargerAdmin(); }); d.append(g); }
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

// ------------------------------------------------------------------------------------------------ v295 : pour appli2.js
window.bqApi = { NE, eur, duo, packMis, mettrePack, SVG_OK, SVG_PLAY, SVG_STOP, prixDe, enVente, aMoi, achete, admin, etatArticle, scene, avDeco, badgesHtml, vitDe, monStyle, monVisage, monPortrait, avPose, photoAvec, decorerNom, poseAttendue, vueDe, idDe, teinte, lum, instrument, ecouter, reprendreEcoute, stopEcoute,
  rendrePhoto, mettreStyle, mettreVisage, nomPhoto, icone, lienKofi, chargerBoutique, rafraichir, resteDe, copier, tel, listes: LISTES, themes: () => THEMES, plus: PLUS, royal: PASSE_ART, argent: PASSE_ARGENT, prets: () => ({ bqOk, serveurPret }),
  // un petit tintement de cristal (ouverture d'un cadeau, objectif atteint) : [note, instant, force]
  tinter(L) { try { const a = ac(); if (!a) return; const S = ouvrirSeance(a, .42, 1.5), t = a.currentTime + .03; for (const [n, d, v] of L) frappe(S, "cristal", t + d, hz(n), v || .13, 0); setTimeout(() => fermerSeance(S, false), 2600); } catch (e) {} },
  sculptes: SCULPTES, cadreUrl, neufs, srv: o => prixSrv[o] || null, badges: () => bq.badges || [], majUne() { cleUne = ""; renderUne(); } };

// ------------------------------------------------------------------------------------------------ démarrage
if (sess) chargerBoutique(true);
try { renderMarche(); } catch (e) {}
window.bq242 = { etat: () => ({ bq, bqOk, rayon, vit: Object.keys(vit).length, flux }), recharger: () => chargerBoutique(true) };
})();
