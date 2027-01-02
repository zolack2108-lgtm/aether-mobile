// =====================================================================================================================
// Aether Mobile — v295 : SIX NOUVEAUTÉS (Louis, 23/12 : « oui pour le 1, le 2, le 3, le 4, le 5 et le 6 »)
//   1. inviter un ami (code, lien, carte à partager, page d'accueil de l'invité, paliers) ; 2. « Ma semaine à Aether » (image à partager) ;
//   3. offrir un article à un ami, et le Pack de Noël ; 4. « Essayer sur moi » (avant / après) ; 5. payer par carte, Apple Pay ou Google Pay
//   (v304 : Google Pay ou Apple Pay dans la fiche, page de Stripe pour la carte) et « Mes achats » ; 6. la cagnotte de guilde.
// Tout vient d'une seule question au serveur (appli2_etat). Serveur pas encore à jour, ou nouveauté fermée par son interrupteur : rien ne s'affiche
// et l'appli reste exactement celle d'avant. Chargé après boutique.js, dont il reprend les articles (window.bqApi).
// Les images à partager sont dessinées dans le téléphone (canvas) ; les fonds (lieux/) ne se téléchargent qu'à l'ouverture.
// =====================================================================================================================
(function () {
"use strict";
if (!window.bqApi) return;
const B = window.bqApi, NE = B.NE, eur = B.eur;
const reduit = matchMedia("(prefers-reduced-motion: reduce)");
const vibre = p => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} };
const pluriel = (n, un, des) => n + " " + (n > 1 ? des : un);
const de = n => (/^([aeiouàâäéèêëîïôöùûü]|y[^aeiouy])/i.test(n) ? "d'" : "de ") + n;      // « de Maelis », « d'Aldric »
const attendre = ms => new Promise(r => setTimeout(r, ms));
const RESEAU = "Pas de connexion : rien n'a été fait.", PLUS_TARD = "Impossible pour le moment, réessaie dans un instant.";
const IC = p => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
const I_CADEAU = IC('<rect x="4" y="10" width="16" height="10.500" rx="2"/><path d="M3 7.500h18V10H3zM12 7.500v13"/><path d="M12 7.500c-1.500-3.800-6-4.400-6-1.700 0 1.700 3 1.700 6 1.700zM12 7.500c1.500-3.800 6-4.400 6-1.700 0 1.700-3 1.700-6 1.700z"/>'),
  I_MIROIR = IC('<ellipse cx="12" cy="9.500" rx="6" ry="7"/><path d="M12 16.500V21M8.500 21h7M9 8.500l3-3"/>'),
  I_LETTRE = IC('<rect x="3.500" y="6" width="17" height="12.500" rx="2.500"/><path d="M4.500 8l7.500 5.500L19.500 8"/>'),
  I_SEMAINE = IC('<path d="M4 19V11M9.500 19V5M15 19v-6M20.500 19V8"/>'),
  I_RECU = IC('<path d="M6 3.500h12v17l-2.400-1.600L13.200 20.500 12 19.600l-1.200.900-2.400-1.600L6 20.500z"/><path d="M9 8.500h6M9 12h6"/>'),
  I_CARTE = IC('<rect x="3" y="5.500" width="18" height="13" rx="2.500"/><path d="M3 10h18M6.500 15h4"/>'),
  I_BLASON = IC('<path d="M12 3l7.500 2.500V11c0 5-3.200 8.300-7.500 10-4.300-1.700-7.500-5-7.500-10V5.500z"/><path d="M8.500 12h7M12 8.500v7"/>'),
  I_X = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3.500 3.500l9 9M12.500 3.500l-9 9"/></svg>';

// ------------------------------------------------------------------------------------------------ styles
const st = NE("style"); st.id = "a2Css"; document.head.append(st);
st.textContent = `
.a2-f{max-height:min(92vh,860px);max-height:min(92dvh,860px);gap:12px}
.a2-tete{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:36px}
.a2-tete h2{font-size:22px;font-weight:750;letter-spacing:-.02em;line-height:1.15;text-wrap:balance}
.a2-x{position:relative;flex:none;width:32px;height:32px;border:0;border-radius:50%;background:var(--surface-3);color:var(--muted);display:grid;place-items:center;cursor:pointer;transition:transform .1s ease;-webkit-tap-highlight-color:transparent}
.a2-x::after{content:"";position:absolute;inset:-6px}
.a2-x:active{transform:scale(.92)}
.a2-in{display:flex;flex-direction:column;gap:18px;flex:1 1 auto;min-height:0;overflow-y:auto;touch-action:pan-y;overscroll-behavior:contain;margin:0 -20px;padding:2px 20px 6px;scrollbar-width:none}
.a2-in::-webkit-scrollbar{display:none}
.a2-in>*{flex:none}
.a2-f .note:empty,.a2-f .s-row:empty{display:none}
.a2-f .s-row .btn{min-height:50px;font-size:16px}
.a2-f .s-row .btn:not(.primary):not(:only-child){flex:0 0 auto;padding:0 20px;font-size:15px}
.av.ph>.a2-ini{position:absolute;inset:0;display:grid;place-items:center;font-weight:700;font-size:19px;font-style:normal;color:var(--muted)}
.ip-qui .a2-ini{font-size:48px!important}.iv-qui .a2-ini{font-size:34px!important}
.a2-p{margin:0;font-size:15px;line-height:1.5;color:var(--muted)}
.a2-p b{color:var(--text);font-weight:650}
.a2-h{margin:0 0 -8px;font-size:16px;font-weight:700;letter-spacing:-.01em}
.a2-bloc{display:flex;flex-direction:column;gap:12px;padding:14px;border-radius:var(--r-m);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--edge)}
.a2-rang{display:flex;gap:10px;overflow-x:auto;touch-action:pan-x;overscroll-behavior-x:contain;scrollbar-width:none;margin:0 -20px;padding:3px 20px}
.a2-rang::-webkit-scrollbar{display:none}
.a2-mini{min-height:44px;padding:0 16px;font-size:14.500px}
.a2-lien{align-self:center;min-height:44px;padding:0 10px;border:0;background:none;color:var(--accent);font:inherit;font-size:14.500px;font-weight:650;cursor:pointer;-webkit-tap-highlight-color:transparent}
.a2-lien:active{transform:scale(.97)}
.a2-x:focus-visible,.a2-lien:focus-visible,.a2-outils button:focus-visible,.cd-ami:focus-visible,.cd-emb:focus-visible,.sm-lieu:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.a2-champ{width:100%;box-sizing:border-box;font:500 16px/1.4 var(--body);color:var(--text);background:var(--surface-2);border:1px solid var(--line);border-radius:var(--r-s);padding:11px 13px;min-height:46px;resize:none}
.a2-champ:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.a2-att{display:flex;align-items:center;gap:10px;font-size:14.500px;color:var(--muted)}
.a2-rythme{display:grid;gap:8px}
.a2-rythme button{display:grid;grid-template-columns:22px 1fr;gap:12px;align-items:start;text-align:left;padding:12px 14px;border:0;border-radius:var(--r-m);background:var(--surface-2);color:var(--text);font:inherit;box-shadow:inset 0 0 0 1px var(--line);cursor:pointer;transition:transform .1s ease}
.a2-rythme button:active{transform:scale(.985)}
.a2-rythme i{width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--muted);background:var(--surface-3)}
.a2-rythme [aria-checked=true]{box-shadow:inset 0 0 0 1.5px var(--accent)}
.a2-rythme [aria-checked=true] i{background:var(--accent);box-shadow:inset 0 0 0 5px var(--surface-3),0 0 0 1.5px var(--accent)}
.a2-rythme b,.a2-abo b{display:block;font-size:15.5px;font-weight:600}.a2-rythme small{display:block;margin-top:2px;font-size:13.5px;line-height:1.4;color:var(--muted)}
.a2-abo{display:grid;gap:6px;padding:14px;border-radius:var(--r-m);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line)}.a2-abo p{margin:0;font-size:14px;line-height:1.45;color:var(--muted)}.a2-abo .btn{justify-self:start;margin-top:4px}
.a2-coche{display:grid;grid-template-columns:24px 1fr;gap:12px;align-items:start;padding:12px 14px;border-radius:var(--r-m);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line);font-size:14px;line-height:1.45;color:var(--text);cursor:pointer}
.a2-coche input{-webkit-appearance:none;appearance:none;width:24px;height:24px;margin:0;border-radius:7px;display:grid;place-items:center;background:var(--surface-3);box-shadow:inset 0 0 0 1.500px var(--muted);cursor:pointer;transition:transform .1s ease}
.a2-coche input::after{content:"";width:12px;height:6px;margin-top:-3px;border:solid var(--on-accent);border-width:0 0 2.500px 2.500px;transform:rotate(-45deg) scale(.5);opacity:0;transition:transform .14s ease,opacity .1s ease}
.a2-coche input:checked{background:var(--accent-grad);box-shadow:none}
.a2-coche input:checked::after{opacity:1;transform:rotate(-45deg)}
.a2-coche:active input{transform:scale(.9)}
.a2-coche input:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.a2-coche small{display:block;margin-top:4px;color:var(--muted);font-size:13px}
.a2-coche.manque{box-shadow:inset 0 0 0 2px var(--warn)}
.a2-ligne{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:44px}
.a2-ligne>span{min-width:0}
.a2-ligne .bq-sw::before{content:"";position:absolute;inset:-7px}
.a2-ligne b{display:block;font-size:15px;font-weight:600}.a2-ligne small{display:block;color:var(--muted);font-size:13px;line-height:1.4;margin-top:2px}
/* la fiche d'un article : essayer, offrir */
.a2-outils{display:flex;gap:10px}
.a2-fin{margin:0;font-size:14.500px;font-weight:650;line-height:1.4;color:var(--accent);text-wrap:balance}
.a2-outils button{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 12px;border:0;border-radius:var(--r-m);background:var(--surface-3);box-shadow:inset 0 0 0 1px var(--edge);color:var(--text);font:inherit;font-weight:600;font-size:14.500px;cursor:pointer;transition:transform .1s ease;-webkit-tap-highlight-color:transparent}
.a2-outils button:active{transform:scale(.97)}
.a2-outils svg{width:20px;height:20px;color:var(--accent);flex:none}
/* ---- inviter un ami */
.iv-h{display:grid;grid-template-columns:144px minmax(0,1fr);gap:16px;align-items:center}
.iv-carte{display:block;width:100%;aspect-ratio:4/5;border-radius:var(--r-m);background:var(--surface-3) center/cover;object-fit:cover;box-shadow:0 10px 26px rgba(0,0,0,.34)}
.iv-c{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-width:0}
.iv-c small{font-size:13.500px;color:var(--muted)}
.iv-code{font:600 28px/1 "JetBrains Mono",ui-monospace,Menlo,monospace;letter-spacing:.06em;color:var(--accent);user-select:all;-webkit-user-select:all}
.iv-pal{position:relative;list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:4px}
.iv-pal::before,.iv-pal::after{content:"";position:absolute;left:12.500%;top:27px;height:4px;border-radius:2px;width:75%;background:var(--line);transform-origin:0 50%}
.iv-pal::after{background:var(--accent-grad);transform:scaleX(var(--p,0));transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.iv-pal li{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center;font-size:12.500px;line-height:1.25;color:var(--muted);min-width:0}
.iv-ob{position:relative;width:58px;height:58px;margin-bottom:4px;border-radius:50%;display:grid;place-items:center;background:var(--surface-2);box-shadow:0 0 0 4px var(--sheet-plein,var(--surface)),inset 0 0 0 1px var(--line)}
.iv-ob .av{width:52px;height:52px}
.iv-ob .msg{align-self:center;width:36px;height:24px;padding:0!important;border-radius:9px;max-width:none}
.iv-ob .bdg{transform:scale(1.700);margin:0}
.iv-ob i{position:absolute;right:-3px;bottom:-3px;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--ok);color:#06210f;box-shadow:0 0 0 3px var(--sheet-plein,var(--surface))}
.iv-pal b{color:var(--text);font-weight:650;font-size:12.500px}
.iv-pal li:not(.ok) .iv-ob>*{opacity:.62}
/* un objet à gagner se montre seul : l'anneau vide, jamais sur la photo de quelqu'un */
.iv-ob .av,.ip-don .av{background:none;box-shadow:none}
/* celui qui invite, comme ses amis le voient : photo, cadre, nom, badges, titre, bulle, dans son thème */
.iv-qui{display:grid;grid-template-columns:88px minmax(0,1fr);gap:16px;align-items:center;padding:16px;border-radius:var(--r-m);background:var(--surface-2);color:var(--text);box-shadow:inset 0 0 0 1px var(--edge)}
.iv-qui .av{width:88px;height:88px}
.iv-nom{font-size:20px;font-weight:700;letter-spacing:-.015em;line-height:1.25;overflow-wrap:anywhere}
.iv-titre{display:block;font-size:14px;line-height:1.35;color:var(--muted);margin-top:2px;overflow-wrap:anywhere}
.iv-qui .msg{display:inline-block;margin-top:10px;max-width:100%;font-size:14.500px}
.iv-l{display:flex;flex-direction:column;gap:14px;list-style:none;margin:0;padding:0}
.iv-l li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:12px;align-items:center}
.iv-l .av{width:44px;height:44px}
.iv-l b{font-weight:650;font-size:15.500px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block}
.iv-pas{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:13px;line-height:1.35;color:var(--muted);margin-top:2px}
.iv-pas span{display:inline-flex;align-items:center;gap:4px}
.iv-pas .ok{color:var(--ok)}.iv-pas .non{color:var(--warn)}
.iv-saisie{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}
.iv-saisie .a2-champ{text-transform:uppercase;letter-spacing:.06em}
/* ---- la page de l'invité */
#ivPage{position:fixed;inset:0;z-index:60;overflow-y:auto;overscroll-behavior:contain;background:var(--bg);color:var(--text)}
#ivPage[hidden]{display:none}
#ipT:focus,#coT:focus{outline:none}
.ip-img{position:relative;height:min(46vh,400px);background:#7fa9d6 url(lieux/epee.webp?v=2bef7095) 50% 34%/cover;-webkit-mask-image:linear-gradient(180deg,#000 62%,transparent);mask-image:linear-gradient(180deg,#000 62%,transparent)}
.ip-in{position:relative;max-width:520px;margin:-92px auto 0;padding:0 20px 150px;display:flex;flex-direction:column;gap:22px}
.ip-qui{display:flex;flex-direction:column;gap:14px}
.ip-tete{display:flex;align-items:center;gap:14px;min-width:0}
.ip-tete .av{width:124px;height:124px;box-shadow:0 12px 30px rgba(0,0,0,.4)}
.ip-tete .msg{align-self:flex-end;margin-bottom:4px;font-size:15px;line-height:1.35;box-shadow:0 8px 22px rgba(0,0,0,.22)}
.ip-qui .iv-titre{font-size:15px;margin:0 0 -8px}
.ip-qui h1 .bdg{height:24px;min-width:24px;padding:0 5px;font-size:15px;border-radius:8px;margin-left:7px;position:relative;top:-2px}.ip-qui h1 .bdg svg{width:15px;height:15px}
.ip-qui h1{font-size:33px;letter-spacing:-.024em;line-height:1.06}
.ip-qui p{margin:0;font-size:16.500px;line-height:1.5;color:var(--muted);text-wrap:pretty}
.ip-don{display:grid;grid-template-columns:72px minmax(0,1fr);gap:16px;align-items:center}
.ip-don .av{width:72px;height:72px}
.ip-don small{display:block;font-size:13.500px;color:var(--accent);font-weight:650;margin-bottom:2px}
.ip-don p{margin:0;font-size:15px;line-height:1.45;color:var(--muted)}.ip-don b{display:block;color:var(--text);font-size:16.500px;font-weight:700;letter-spacing:-.01em;margin-bottom:2px}
.ip-et{margin:0;padding:0;list-style:none;counter-reset:e;display:flex;flex-direction:column;gap:16px}
.ip-et li{counter-increment:e;display:grid;grid-template-columns:32px minmax(0,1fr);gap:14px;font-size:15px;line-height:1.45;color:var(--muted)}
.ip-et li::before{content:counter(e);width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--surface-3);color:var(--accent);font-weight:700;font-size:15px}
.ip-et b{display:block;color:var(--text);font-weight:650;font-size:16px}
.ip-et .a2-lien{padding:0;min-height:40px;text-align:left}
.ip-bas{position:fixed;left:0;right:0;bottom:0;z-index:1;padding:14px 20px calc(14px + env(safe-area-inset-bottom,0px));background:var(--bar);-webkit-backdrop-filter:blur(20px) saturate(160%);backdrop-filter:blur(20px) saturate(160%);box-shadow:0 -10px 30px rgba(0,0,0,.2)}
.ip-bas>div{max-width:480px;margin:0 auto;display:flex;flex-direction:column;gap:2px}
.ip-bas .btn{min-height:52px;font-size:16.500px;width:100%}
.lg-inv{margin:0;padding:10px 14px;border-radius:var(--r-m);background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent-line);font-size:14px;line-height:1.4;color:var(--text)}
/* ---- ma semaine */
.sm-ap{position:relative;display:grid;place-items:center;min-height:200px}
.sm-ap canvas{display:block;max-width:100%;max-height:44vh;max-height:44dvh;border-radius:var(--r-m);box-shadow:0 14px 34px rgba(0,0,0,.4)}
.sm-lieu{flex:none;width:54px;height:72px;border:0;padding:0;border-radius:12px;background:var(--surface-3) url(lieux/vignettes.webp?v=4aec93e5) 0 50%/600% auto;cursor:pointer;transition:transform .1s ease,box-shadow .15s ease;-webkit-tap-highlight-color:transparent}
.sm-lieu:active{transform:scale(.95)}
.sm-lieu[aria-checked=true]{box-shadow:0 0 0 2px var(--sheet-plein,var(--surface)),0 0 0 4.500px var(--accent)}
.sm-une{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;align-items:center;width:100%;padding:16px;border:0;border-radius:var(--r-l);text-align:left;color:#fff;font:inherit;cursor:pointer;background:linear-gradient(90deg,rgba(7,12,28,.86) 20%,rgba(7,12,28,.32)),#33507c url(lieux/aube.webp?v=5b28b706) 50% 30%/cover;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),var(--shadow);transition:transform .12s ease;-webkit-tap-highlight-color:transparent}
.sm-une:active{transform:scale(.985)}
.sm-une b{display:block;font-size:18px;font-weight:750;letter-spacing:-.015em;line-height:1.2}
.sm-une small{display:block;margin-top:4px;font-size:14px;line-height:1.4;color:rgba(255,255,255,.86)}
.sm-une span.v{display:inline-flex;align-items:center;min-height:38px;padding:0 15px;border-radius:var(--r-pill);background:#fff;color:#131a2e;font-weight:700;font-size:14.500px}
/* ---- offrir */
.cd-une{display:grid;grid-template-columns:76px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;padding:12px 16px 12px 10px;border:0;border-radius:var(--r-l);background:linear-gradient(120deg,var(--surface-3),var(--surface));box-shadow:inset 0 0 0 1px var(--accent-line),var(--shadow);color:var(--text);font:inherit;text-align:left;cursor:pointer;transition:transform .12s ease;-webkit-tap-highlight-color:transparent}
.cd-une:active{transform:scale(.985)}
.cd-une .colis{width:76px;height:76px}
.cd-une b{display:block;font-size:17px;font-weight:700;letter-spacing:-.01em}.cd-une small{display:block;color:var(--muted);font-size:14px;margin-top:2px}
.cd-une .v{display:inline-flex;align-items:center;min-height:38px;padding:0 15px;border-radius:var(--r-pill);background:var(--accent-grad);color:var(--on-accent);font-weight:700;font-size:14.500px}
.colis{display:block;overflow:visible}
.cd-amis{display:flex;flex-direction:column;gap:2px;margin:0 -8px}
.cd-ami{display:grid;grid-template-columns:46px minmax(0,1fr) auto;gap:12px;align-items:center;min-height:60px;padding:6px 8px;border:0;border-radius:var(--r-m);background:none;color:var(--text);font:inherit;text-align:left;cursor:pointer;transition:transform .1s ease,background-color .15s ease;-webkit-tap-highlight-color:transparent}
.cd-ami:not(:disabled):active{transform:scale(.985);background:var(--surface-3)}
.cd-ami .av{width:46px;height:46px}
.cd-ami b{display:block;font-weight:650;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cd-ami small{color:var(--muted);font-size:13.500px}
.cd-ami:disabled{cursor:default}.cd-ami:disabled .av,.cd-ami:disabled b{opacity:.5}
.cd-pap{display:grid;grid-template-columns:132px minmax(0,1fr);gap:16px;align-items:center}
.cd-pap .colis{width:132px;height:132px}
.cd-pap p{margin:0;font-size:15px;line-height:1.45;color:var(--muted)}.cd-pap p b{display:block;color:var(--text);font-size:18px;line-height:1.2;font-weight:700;letter-spacing:-.015em;margin-bottom:4px}
.cd-emb{flex:none;width:64px;height:64px;border:0;padding:7px;border-radius:var(--r-m);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--edge);cursor:pointer;transition:transform .1s ease,box-shadow .15s ease;-webkit-tap-highlight-color:transparent}
.cd-emb .colis{width:50px;height:50px}
.cd-emb:active{transform:scale(.94)}
.cd-emb[aria-checked=true]{box-shadow:inset 0 0 0 2.500px var(--accent)}
.cd-mot{position:relative}
.cd-mot em{position:absolute;right:12px;bottom:9px;font-style:normal;font-size:12px;color:var(--muted);pointer-events:none;font-variant-numeric:tabular-nums}
.a2-gp{display:flex;flex-direction:column;gap:10px;flex:none}
.a2-gp[hidden]{display:none}
.a2-gp .a2-att{min-height:50px;justify-content:center}
.a2-gp-t,.a2-gp-b{visibility:hidden}
.a2-gp-b{height:0;overflow:hidden;color-scheme:light}
.a2-gp.pret .a2-att{display:none}
.a2-gp:not(.pret) .a2-gp-t{display:none}
.a2-gp.pret .a2-gp-t,.a2-gp.pret .a2-gp-b{visibility:visible}
.a2-gp.pret .a2-gp-b{height:auto;min-height:50px;overflow:visible}
.a2-gp.pris .a2-gp-b{opacity:.45;pointer-events:none}
.sheet .s-row .btn.a2-carte.a2-carte,#mSBtns .btn.btn.a2-carte{flex:1 1 auto}
@media (max-height:760px){#mSheet:has(.a2-gp:not([hidden])) .bq-scene:not(.bq-photo){min-height:0;height:104px;padding:6px 14px}#mSheet:has(.a2-gp:not([hidden])) .bq-scene:not(.bq-photo) .av{width:64px;height:64px}#mSheet:has(.a2-gp:not([hidden])) .bq-scene:not(.bq-photo) .bq-sceau{width:34px;height:34px;font-size:17px;right:-10px;bottom:-5px}#mSheet:has(.a2-gp:not([hidden])) .bq-scene:not(.bq-photo) .bq-af-b{display:none}}
@media (max-height:600px){#mSheet:has(.a2-gp:not([hidden])) #mSVis,#mSheet:has(.a2-gp:not([hidden])) #mSDesc{display:none}}
.a2-prix{display:flex;align-items:baseline;justify-content:space-between;gap:12px;font-size:15px;color:var(--muted)}
.a2-prix b{color:var(--text);font-size:18px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
/* l'ouverture */
#cdOuv{position:fixed;inset:0;z-index:75;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:calc(24px + env(safe-area-inset-top,0px)) 24px calc(28px + env(safe-area-inset-bottom,0px));color:#fff;text-align:center;background:radial-gradient(70% 46% at 50% 42%,rgba(255,206,128,.2),transparent 70%),rgba(6,9,22,.975);overflow:hidden}
#cdOuv[hidden]{display:none}
.co-sc{position:relative;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);place-items:center;width:min(80vw,340px);height:min(44vh,320px)}
.co-sc>*{grid-area:1/1}
.co-sc .colis{width:230px;height:230px;cursor:pointer}
.co-lum{width:min(340px,88vw);height:min(340px,88vw);border-radius:50%;background:radial-gradient(circle,rgba(255,246,220,.95),rgba(255,214,140,.5) 34%,transparent 68%);opacity:0;pointer-events:none}
.co-ob{width:100%;opacity:0}
.co-ob .bq-scene{min-height:230px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 24px 60px rgba(0,0,0,.5)}
.co-ob .mock.bq-tel{position:relative;inset:auto;width:150px;aspect-ratio:3/4;border-radius:16px;box-shadow:0 14px 30px rgba(0,0,0,.4)}
.co-ec{position:absolute;left:50%;top:50%;pointer-events:none;background:linear-gradient(135deg,#fff,var(--e,#ffd98a))}
#cdOuv h2{margin:0;font-size:26px;font-weight:750;letter-spacing:-.02em;line-height:1.15;text-wrap:balance}
#cdOuv p{margin:0;max-width:32ch;font-size:16px;line-height:1.5;color:rgba(255,255,255,.82);text-wrap:pretty}
.co-mot{padding:14px 18px;border-radius:var(--r-m);background:rgba(255,255,255,.1);color:#fff!important}
.co-mot small{display:block;margin-top:4px;color:rgba(255,255,255,.7);font-size:13.500px}
.co-b{display:flex;gap:10px;width:100%;max-width:360px}.co-b:empty{display:none}
.co-b .btn{flex:1;min-height:52px;font-size:16px}
.co-b .btn:not(.primary){background:rgba(255,255,255,.14);color:#fff;box-shadow:none}
/* ---- essayer sur moi : deux calques, une poignée */
.es{--x:50%;position:relative;border-radius:var(--r-l);overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:ew-resize;box-shadow:inset 0 0 0 1px var(--edge),0 14px 34px rgba(0,0,0,.3)}
.es:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.es-c{position:relative;background:var(--bg);background-image:var(--sky);color:var(--text)}
.es-c+.es-c{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--x)) 0 0)}
.es-c{isolation:isolate}.es-co{position:relative;z-index:1}      /* v310 : l'animation du thème, sous la bannière et derrière le texte */
.es-c>.fx-v{position:absolute;left:0;top:104px;width:100%;height:calc(100% - 104px);z-index:0;pointer-events:none}
.es-ba{height:104px;background:#33507c url(accueil.jpg?v=0869d1ad) 50% 45%/cover}
/* v363 : un thème, un pack ou Aether+ se regarde en entier : son ciel va jusqu'en haut, sans la bannière */
.es-ciel .es-ba{display:none}.es-ciel .es-co{padding-top:132px}.es-ciel .es-c>.fx-v{top:0;height:100%}
.es-co{display:flex;flex-direction:column;align-items:center;gap:12px;padding:0 16px 20px}
.es-co .av{width:116px;height:116px;margin-top:-46px;box-shadow:0 0 0 4px var(--bg)}
.es-id{display:flex;flex-direction:column;align-items:center;gap:2px;width:100%}
.es-id .n{font-size:21px;font-weight:750;letter-spacing:-.015em;line-height:1.2;position:relative;display:flex;align-items:center;max-width:80%}
.es-bd{position:absolute;left:100%;top:50%;transform:translateY(-50%);display:flex}
.es-id .n>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
.es-id small{color:var(--muted);font-size:13.500px}
.es-gros .av{width:188px;height:188px;margin-top:-52px}
.es-nom .es-id .n{font-size:31px}
.es-co .msg{align-self:flex-start;max-width:86%;font-size:14.500px;padding:9px 12px}
.es-co .msg.me{align-self:flex-end}
.es-b{display:inline-flex;align-items:center;min-height:36px;padding:0 20px;border-radius:var(--r-pill);background:var(--accent-grad);color:var(--on-accent);font-weight:650;font-size:14px}
.es-ph{display:block;width:100%;height:auto}
.es-ph.dans{height:100%;object-fit:contain}
.es-e{position:absolute;top:10px;z-index:3;padding:5px 11px;border-radius:var(--r-pill);font-size:12.500px;font-weight:700;color:#fff;background:rgba(9,11,26,.62);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);pointer-events:none;transition:opacity .15s ease}
.es-e.g{left:10px}.es-e.d{right:10px}
.es-p{position:absolute;top:0;bottom:0;left:var(--x);width:3px;margin-left:-1.500px;background:#fff;box-shadow:0 0 0 .5px rgba(0,0,0,.25),0 0 18px rgba(0,0,0,.4);z-index:2;pointer-events:none}
.es-p::after{content:"";position:absolute;left:50%;top:var(--py,50%);width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;box-shadow:0 4px 14px rgba(0,0,0,.4);background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23131a2e' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 7l-5 5 5 5M15 7l5 5-5 5'/%3E%3C/svg%3E") center/24px no-repeat}
.es-scene{position:relative;height:300px;background:#33507c url(lieux/aube.webp?v=5b28b706) 50% 62%/cover;display:grid;justify-items:center;align-items:end}
.es-scene img{height:228px;width:auto;margin-bottom:8px;filter:drop-shadow(0 10px 12px rgba(0,0,0,.35))}
.es-emo{position:absolute;left:50%;top:10px;transform:translateX(-50%);font-size:44px;line-height:1.1;filter:drop-shadow(0 4px 8px rgba(0,0,0,.35));font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",var(--body)}
.es-choix{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.es-choix button{width:48px;height:48px;border:0;border-radius:var(--r-m);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--edge);font-size:24px;line-height:1;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",var(--body);cursor:pointer;transition:transform .1s ease;-webkit-tap-highlight-color:transparent}
.es-choix button:active{transform:scale(.92)}
.es-choix button[aria-checked=true]{box-shadow:inset 0 0 0 2.500px var(--accent)}
/* ---- mes achats */
.ac-l{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}
.ac-l li{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;padding:11px 0}
.ac-l li+li{box-shadow:0 -1px 0 0 var(--line)}
.ac-l .ic{position:relative;width:44px;height:44px;border-radius:13px;overflow:hidden;display:grid;place-items:center;background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--edge);color:var(--accent)}
.ac-l .ic>svg{width:22px;height:22px}.ac-l .ic .av{width:32px;height:32px}.ac-l .ic .bq-ph{width:32px;box-shadow:none;border-width:2.500px}.ac-l .ic .mock{position:absolute;inset:0;aspect-ratio:auto;border-radius:0;padding:0;box-shadow:none}.ac-l .ic .msg{width:28px;height:19px;padding:0!important;border-radius:8px;max-width:none}
.ac-l b{display:block;font-weight:600;font-size:15px;line-height:1.3}.ac-l small{display:block;color:var(--muted);font-size:13px;line-height:1.4}
.ac-l .p{text-align:right;font-weight:650;font-size:15px;font-variant-numeric:tabular-nums;white-space:nowrap}
.ac-l .p a,.ac-l .p small{display:block;font-weight:600;font-size:13px}.ac-l .p a{color:var(--accent);text-decoration:none;padding:6px 0 2px}
.ac-l .p small.r{color:var(--warn)}
.a2-achats{position:absolute;right:0;top:8px;min-height:44px;padding:0 4px;border:0;background:none;color:var(--accent);font:inherit;font-size:14.500px;font-weight:650;cursor:pointer}
/* ---- la cagnotte de guilde */
.cg-b{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;padding:12px 14px;border:0;border-radius:var(--r-m);background:var(--surface-3);box-shadow:inset 0 0 0 1px var(--edge);color:var(--text);font:inherit;text-align:left;cursor:pointer;transition:transform .1s ease;-webkit-tap-highlight-color:transparent}
.cg-b:active{transform:scale(.985)}
.cg-b .li-ic{background:var(--surface-2)}
.cg-b b{display:block;font-size:15.500px;font-weight:650}.cg-b small{display:block;font-size:13.500px;color:var(--muted);line-height:1.4;font-variant-numeric:tabular-nums}
.cg-bar{display:block;height:8px;margin-top:8px;border-radius:4px;background:var(--surface-2);overflow:hidden}
.cg-bar i{display:block;height:100%;border-radius:4px;background:var(--accent-grad);transform-origin:0 50%;transform:scaleX(var(--p,0));transition:transform .7s cubic-bezier(.2,.8,.2,1)}
.cg-bar.g{height:14px;border-radius:7px;margin:0}.cg-bar.g i{border-radius:7px}
.cg-tot{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font-variant-numeric:tabular-nums}
.cg-tot b{font-size:30px;font-weight:750;letter-spacing:-.02em;line-height:1}.cg-tot span{color:var(--muted);font-size:15px}
.cg-dons{display:flex;flex-direction:column;gap:10px;list-style:none;margin:0;padding:0}
.cg-dons li{display:grid;grid-template-columns:36px minmax(0,1fr) auto;gap:10px;align-items:center;font-size:15px}
.cg-dons .av{width:36px;height:36px}.cg-dons small{color:var(--muted);font-size:13px}.cg-dons b{font-weight:650;font-variant-numeric:tabular-nums}
.cg-ob{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 14px;align-items:center;width:100%;padding:14px 16px;border:0;border-radius:var(--r-m);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--edge);color:var(--text);font:inherit;text-align:left;cursor:pointer;transition:transform .1s ease}
.cg-ob:not(:disabled):active{transform:scale(.985)}
.cg-ob b{font-size:16px;font-weight:650;line-height:1.25}.cg-ob span{font-weight:650;font-size:14.500px;white-space:nowrap;font-variant-numeric:tabular-nums}
.cg-ob small{grid-column:1/-1;color:var(--muted);font-size:13.500px;line-height:1.45}.cg-ob:disabled{cursor:default}.cg-ob:disabled b,.cg-ob:disabled span{opacity:.55}
.cg-ob em{grid-column:1/-1;font-style:normal;font-size:13px;color:var(--accent);font-weight:600}
.a2-seg3{display:grid;grid-template-columns:repeat(3,1fr)}
@media (max-width:379px){.a2-outils{gap:8px}.a2-outils button{font-size:14px;padding:0 6px;gap:6px}.a2-outils button:first-child:not(:only-child){flex:1.350}}
@media (max-width:359px){.iv-h{grid-template-columns:116px minmax(0,1fr)}.iv-code{font-size:23px}.a2-outils button{font-size:13px}.ip-qui h1{font-size:29px}}
@media (prefers-reduced-motion:reduce){.iv-pal::after,.cg-bar i,.a2-x,.cd-une,.sm-une{transition:none}}
@media (prefers-reduced-transparency:reduce){.ip-bas,.es-e{-webkit-backdrop-filter:none;backdrop-filter:none;background:var(--surface)}.es-e{background:#0a0c1c}}
`;

// ------------------------------------------------------------------------------------------------ le serveur
let E = null, decal = 0, t0 = 0, qui = null, enCours = null;      // E : la réponse d'appli2_etat ; decal : l'écart avec l'horloge du serveur
async function appel(f, args) {
  try { if (sess && Date.now() > sess.exp) await refreshSess(); return await sb("POST", "/rest/v1/rpc/" + f, args || {}); }
  catch (e) { return { ok: false, status: 0, data: null }; }
}
// le message à montrer : celui du serveur s'il est fait pour ça (français, code P0001), sinon une phrase simple
const dire = (r, def) => r.status === 0 ? RESEAU : r.data && r.data.code === "P0001" && r.data.message ? r.data.message : def || PLUS_TARD;
const ouvert = k => k === "carte" ? !!(E && E.carte) : !!(E && E[k]);
window.a2Ouvert = ouvert;
window.a2Heure = () => Date.now() + decal;
let suivant = null;
function charger(force) {
  if (!sess) { if (E) { E = null; maj(); } return Promise.resolve(); }
  if (enCours) return !force ? enCours : suivant || (suivant = enCours.then(() => { suivant = null; return charger(true); }));      // demandé pendant un autre : il repart juste après
  if (!force && qui === sess.id && Date.now() - t0 < 45000) return Promise.resolve();
  return enCours = lireEtat(sess.id).catch(() => {}).then(() => { enCours = null; });
}
async function lireEtat(id) {
  const r = await appel("appli2_etat"); if (!sess || sess.id !== id) return; t0 = Date.now(); qui = id;
  if (r.ok && r.data && r.data.v) { const n = Date.parse(r.data.maintenant); if (n) decal = n - Date.now(); const avant = E; E = r.data; delete E.maintenant; if (JSON.stringify(avant) !== JSON.stringify(E)) maj(); }
  else if (r.status === 404 && E) { E = null; maj(); }      // serveur sans ces fonctions
}
function maj() { try { B.majUne(); renderMarche(); } catch (e) {} gpInterrupteur(); for (const f of [renderJour, placerGuilde, majAdmin]) try { f(); } catch (e) { console.warn("[appli2]", e); } for (const id of pile) { const f = F[id]; if (f && f.maj) try { f.maj(); } catch (e) { console.warn("[appli2]", e); } } }

// ------------------------------------------------------------------------------------------------ les tiroirs (mêmes gestes que ceux de l'appli)
const F = {}, pile = [];
function feuille(id, titre, o) {
  if (!F[id]) {
    const v = NE("div", "sheet-v dim"), s = NE("div", "sheet a2-f"); v.id = id + "V"; v.hidden = s.hidden = true; s.id = id;
    s.setAttribute("role", "dialog"); s.setAttribute("aria-modal", "true"); s.setAttribute("aria-labelledby", id + "T");
    s.innerHTML = '<div class="grab" aria-hidden="true"></div><div class="a2-tete"><h2 id="' + id + 'T"></h2><button type="button" class="a2-x" aria-label="Fermer">' + I_X + '</button></div><div class="a2-in"></div><p class="note" aria-live="polite"></p><div class="s-row"></div>';
    document.body.append(v, s);
    const f = F[id] = { id, el: s, in: s.querySelector(".a2-in"), t: s.querySelector("h2"), e: s.querySelector(".note"), b: s.querySelector(".s-row") };
    const x = () => fermer(id); v.onclick = x; s.querySelector(".a2-x").onclick = x; try { glisserPourFermer(s, x, ".a2-in"); } catch (e) {}
  }
  const f = Object.assign(F[id], { maj: null, ferme: null }, o || {});
  f.t.textContent = titre; f.e.textContent = "";
  if (!pile.includes(id)) pile.push(id);
  montrerSheet(id, id + "V"); return f;
}
function fermer(id) { const k = pile.indexOf(id); if (k < 0) return; pile.splice(k, 1); const f = F[id]; cacherSheet(id, id + "V"); if (f.ferme) try { f.ferme(); } catch (e) {} }
document.addEventListener("keydown", e => { if (e.key === "Escape" && pile.length) { e.stopImmediatePropagation(); fermer(pile[pile.length - 1]); } }, true);
function boutons(f, ...l) { f.b.innerHTML = ""; f.b.append(...l); }
const bloque = (f, on) => f.b.querySelectorAll("button").forEach(b => { b.disabled = on; });
const lien = (t, clic) => { const b = NE("button", "a2-lien"); b.type = "button"; b.textContent = t; b.onclick = clic; return b; };
function inter(titre, sous, on, clic) {      // un interrupteur : il change tout de suite, et revient si le serveur refuse
  const l = NE("div", "a2-ligne", "<span><b>" + vEsc(titre) + "</b>" + (sous ? "<small>" + vEsc(sous) + "</small>" : "") + "</span>"), b = NE("button", "bq-sw", "<i></i>");
  b.type = "button"; b.setAttribute("role", "switch"); b.setAttribute("aria-checked", String(!!on)); b.setAttribute("aria-label", titre);
  b.onclick = async () => { const v = b.getAttribute("aria-checked") !== "true"; b.setAttribute("aria-checked", String(v)); b.disabled = true; vibre(10); if (!await clic(v)) b.setAttribute("aria-checked", String(!v)); b.disabled = false; };
  l.append(b); return l;
}
// une photo dont la planche n'est pas encore arrivée se remplit dès qu'elle l'est (le reste de l'appli le fait déjà pour ses propres listes)
const vides = new Set(); let videsT = 0;
function photo(i, apres) { const w = pic(i); if (w.classList.contains("ph") && (i.code || i.look != null)) { if (i.pseudo && !w.firstChild) w.append(NE("i", "a2-ini", vEsc(i.pseudo[0].toUpperCase()))); vides.add([w, i, apres]); if (!videsT) guetter(0); } return w; }
function guetter(n) {
  videsT = setTimeout(() => {
    videsT = 0; for (const v of [...vides]) { const [w, i, apres] = v; if (!w.isConnected) { if (n > 6) vides.delete(v); continue; } const p = pic(i); if (p.classList.contains("ph")) continue;
      p.style.cssText = w.style.cssText; if (w.dataset.cad) p.dataset.cad = w.dataset.cad; else delete p.dataset.cad; w.replaceWith(p); vides.delete(v); if (apres) apres(p); }
    if (vides.size && n < 400) guetter(n + 1); else vides.clear();
  }, n < 40 ? 350 : 900);
}
const monPortraitPret = () => { try { return !!portrait(A.encode(look)); } catch (e) { return false; } };
function scenePrete(box, a) {      // l'article mis en scène sur moi ; redessiné une fois si mon portrait n'était pas encore là
  const pose = () => { box.innerHTML = B.scene(a); const p = box.querySelector("[data-play]"); if (p) p.remove(); }, suite = n => setTimeout(() => { if (!box.isConnected) return; if (monPortraitPret()) pose(); else if (n < 200) suite(n + 1); }, 400);
  pose(); if (box.querySelector(".av.ph")) suite(0);
}
// mes vitrines de la boutique aussi : elles gardaient un rond vide quand la planche du portrait arrivait après elles
(function attend(n) { if (monPortraitPret()) { if (n) try { renderMarche(); const m = $("mSheet"); if (m && !m.hidden && m.querySelector(".av.ph")) remplirSheet(); } catch (e) {} } else if (n < 300) setTimeout(attend, 400, n + 1); })(0);
// ma bourse de Lumes n'est lue que quelques secondes après l'ouverture de l'appli : un tiroir qui en a besoin la demande, et se complète quand elle arrive
let bourse = "", bourseT = 0;      // "" : pas encore lue ; "lue" ; "panne"
const sansBourse = () => {
  if (bourse !== "lue" && Date.now() - bourseT > 4000) { bourseT = Date.now(); chargerVie(); }
  return bourse === "lue" ? "Lance Aether une fois avec ce compte : l'appli verra ta bourse de Lumes." : bourse ? "Pas de connexion : ta bourse ne se lit pas." : "Ta bourse arrive…";
};
const _chargerVie = chargerVie;
chargerVie = async function () {
  const avant = bourse; try { await _chargerVie.apply(this, arguments); bourse = "lue"; } catch (e) { bourse = "panne"; }
  if (!sess || avant === bourse) return; if (cd && cd.attend) etapeCadeau(); if (pile.includes("cgSheet") && cg.attend) remplirCagnotte(true);
};
const moiPic = () => photo({ code: A.encode(look), fond: monFond() });

// ------------------------------------------------------------------------------------------------ les articles, par leur nom de serveur
let carteArt = null;
function artDe(o) {
  if (!carteArt) {
    carteArt = new Map(); const L = B.listes, met = (k, l) => l.forEach(x => { if (x.obj) carteArt.set(x.obj, Object.assign({ kind: k }, x)); });
    for (const k in L) met(k, L[k]); met("theme", THEMES); met("fond", FONDS); met("emo", EMOS); for (const a of [B.plus, B.royal, B.argent]) carteArt.set(a.obj, a);
  }
  return carteArt.get(o) || null;
}
const SORTE = { theme: "Thème", fond: "Fond", emo: "Émojis", cadre: "Décoration", bulle: "Bulle", sonnerie: "Sonnerie", visage: "Expression", nom: "Couleur de nom" };
function nomDe(o) {
  if (o === "cagnotte") return "Cagnotte de guilde"; if (o === "don") return "Don à Aether"; if (o === "cadeau") return "Cadeau"; if (o === "badge_guide") return "Badge Guide"; if (o === "badge_noel") return "Badge «\u00a0Noël 2026\u00a0»"; if (o === "soutien_avant_premiere") return "Soutien au jeu";
  const a = artDe(o); if (!a) return "Article d'Aether";
  return a.kind === "plus" ? "Aether+, un mois" : SORTE[a.kind] ? SORTE[a.kind] + " «\u00a0" + a.nom + "\u00a0»" : a.nom;
}

// ------------------------------------------------------------------------------------------------ dessiner une image à partager
const LIEUX = [["epee", "L'Épée du Géant"], ["aube", "Les plaines, à l'aube"], ["erables", "L'Érablière du Levant"], ["lac", "Le Lac des Îlots"], ["hautbourg", "Hautbourg"], ["bois", "Le Bois des Lueurs"]];
const images = new Map();
function image(u) {
  if (!images.has(u)) images.set(u, new Promise((ok, ko) => { const i = new Image(); i.decoding = "async"; i.onload = () => ok(i); i.onerror = () => { images.delete(u); ko(new Error("image " + u.slice(0, 40))); }; i.src = u; }));
  return images.get(u);
}
function embleme() {      // l'emblème de l'appli, tel quel, prêt à être dessiné
  const s = $("emblem"), d = s && s.closest("defs"); if (!s) return Promise.reject(new Error("embleme"));
  return image("data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="362" height="420" viewBox="150 120 724 840"><defs>' + [...d.children].filter(x => /Gradient$/.test(x.tagName)).map(x => new XMLSerializer().serializeToString(x)).join("") + "</defs>" + s.innerHTML + "</svg>"));
}
const POL = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",sans-serif', TITRE = 'Cinzel,"Marcellus SC",Georgia,serif', CHASSE = '"JetBrains Mono",ui-monospace,Menlo,Consolas,monospace';
// écrit une ligne : elle rapetisse plutôt que de déborder (o : { p graisse, c couleur, max, al alignement, es espacement, f police }) ; rend sa largeur
function ecris(c, t, x, y, taille, o) {
  o = o || {}; t = String(t); let s = taille;
  const pose = () => { c.font = (o.p || 600) + " " + s + "px " + (o.f || POL); if ("letterSpacing" in c) c.letterSpacing = ((o.es || 0) * s).toFixed(2) + "px"; };
  pose(); while (o.max && s > taille * .5 && c.measureText(t).width > o.max) { s -= Math.max(1, taille * .03); pose(); }
  c.textAlign = o.al || "left"; c.textBaseline = "alphabetic"; c.fillStyle = o.c || "#fff"; c.fillText(t, x, y); return c.measureText(t).width;
}
function paragraphe(c, t, x, y, taille, inter, max, o) {
  c.font = (o && o.p || 500) + " " + taille + "px " + POL; if ("letterSpacing" in c) c.letterSpacing = "0px";
  let l = ""; const L = []; for (const m of t.split(" ")) { const e = l ? l + " " + m : m; if (l && c.measureText(e).width > max) { L.push(l); l = m; } else l = e; } if (l) L.push(l);
  L.forEach((z, i) => ecris(c, z, x, y + i * inter, taille, Object.assign({ p: 500 }, o))); return y + L.length * inter;
}
function couvre(c, im, W, H, fx, fy) { const k = Math.max(W / im.width, H / im.height), w = im.width * k, h = im.height * k; c.drawImage(im, (W - w) * (fx == null ? .5 : fx), (H - h) * (fy == null ? .5 : fy), w, h); }
function voile(c, x0, y0, x1, y1, l, W, H) { const g = c.createLinearGradient(x0, y0, x1, y1); for (const [p, a] of l) g.addColorStop(p, "rgba(6,10,24," + a + ")"); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function arrondi(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else { c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); } }
const or = (c, y0, y1) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, "#fff0c2"); g.addColorStop(.55, "#f1cf7a"); g.addColorStop(1, "#c99a3f"); return g; };
// mon personnage en pied, dans sa tenue : les vues envoyées par le jeu s'il en a (armure, cape…), sinon le personnage de l'appli. Rogné au plus juste.
function detoure(data, w, h, coutures) {      // couleurs prémultipliées → image normale : bords resserrés, petites coutures refermées, sans les marges vides
  const o = new ImageData(w, h), d = o.data, N = w * h; let x0 = w, x1 = -1, y0 = h, y1 = -1;
  for (let i = 0; i < N * 4; i += 4) { const a = data[i + 3]; if (!a) continue; const k = 255 / a; d[i] = Math.min(255, data[i] * k); d[i + 1] = Math.min(255, data[i + 1] * k); d[i + 2] = Math.min(255, data[i + 2] * k); d[i + 3] = a; }
  const plein = (x, y) => x >= 0 && y >= 0 && x < w && y < h && data[(y * w + x) * 4 + 3] > 250 ? (y * w + x) * 4 : -1, al = new Uint8Array(N);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = y * w + x, i = p * 4, a = data[i + 3]; if (a > 250) { al[p] = 255; continue; }
    let u = -1, v = -1; for (const [X, Y] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { for (let n = 1; n < 4 && u < 0; n++) u = plein(x - X * n, y - Y * n); for (let n = 1; n < 4 && v < 0; n++) v = plein(x + X * n, y + Y * n); if (u >= 0 && v >= 0) break; u = v = -1; }
    if (u >= 0 && v >= 0) { for (let c = 0; c < 3; c++) d[i + c] = (data[u + c] + data[v + c]) >> 1; al[p] = 255; continue; }      // une couture entre deux parties pleines
    if (!a) continue; let n = 0, R = 0, V = 0, B2 = 0;
    for (let Y = -2; Y <= 2; Y++) for (let X = -2; X <= 2; X++) { const q = plein(x + X, y + Y); if (q >= 0) { R += data[q]; V += data[q + 1]; B2 += data[q + 2]; n++; } }
    if (n) { d[i] = R / n; d[i + 1] = V / n; d[i + 2] = B2 / n; } al[p] = Math.max(0, Math.min(255, (a - 88) * 1.55));      // le bord prend la couleur d'à côté : plus de liseré clair
  }
  for (let p = 0; p < N; p++) { d[p * 4 + 3] = al[p]; if (al[p] > 24) { const x = p % w, y = (p / w) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  if (x1 < 0) return null;
  if (coutures) { const lu = i => d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11, bas = y0 + (y1 - y0) * .24;      // sous le visage : les points clairs isolés (coutures du modèle) prennent la couleur voisine
  for (let tour = 0; tour < 2; tour++) for (let y = Math.max(2, Math.round(bas)); y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
    const p = y * w + x, i = p * 4; if (al[p] < 60) continue; const l = lu(i); let clair = 0, n = 0, R = 0, V = 0, B2 = 0;
    for (let Y = -2; Y <= 2; Y++) for (let X = -2; X <= 2; X++) { if (!X && !Y) continue; const q = (p + Y * w + X) * 4; if (d[q + 3] < 200) continue; if (lu(q) > l - 26) clair++; else { R += d[q]; V += d[q + 1]; B2 += d[q + 2]; n++; } }
    if (n > 7 && clair < 7) { d[i] = R / n; d[i + 1] = V / n; d[i + 2] = B2 / n; }
  } }
  const cv = NE("canvas"); cv.width = x1 - x0 + 1; cv.height = y1 - y0 + 1; cv.getContext("2d").putImageData(o, -x0, -y0); return cv;
}
let corpsGarde = null;
async function monCorps() {
  let code = ""; try { code = A.encode(look); } catch (e) { return null; }
  const jeu = typeof vgPrete === "function" && vgPrete(), cle = code + "|" + (jeu ? VG.cle : "");
  if (corpsGarde && corpsGarde.cle === cle) return corpsGarde.cv;
  let cv = null;
  if (jeu) try { const f = vgFrame(-1), t = f && f.tex && f.tex.image; if (t) cv = detoure(t.data, t.width, t.height); } catch (e) {}
  if (!cv && VR.ok && VR.man) {
    const S = vrSex(look), P = vrParams(look);
    for (let n = 0; n < 60 && !cv; n++) { let r = 0; try { r = vrFrame(S, "body", 68, P); } catch (e) { break; } if (r === null) { await attendre(250); continue; } if (r) cv = detoure(r.data, r.w, r.h); else break; }      // une planche arrive : on attend un peu
  }
  if (cv) corpsGarde = { cle, cv }; return cv;
}
function poserCorps(c, cv, cx, sol, haut) {      // cx : son milieu ; sol : ses pieds ; haut : sa taille à l'image (moins si une bête l'accompagne : tout tient dans 600 points, à droite du texte)
  const k = Math.min(haut / cv.height, 600 / cv.width), w = cv.width * k; haut = cv.height * k; cx = Math.min(cx, 1090 - w / 2); const g = c.createRadialGradient(0, 0, 0, 0, 0, w * .55);
  g.addColorStop(0, "rgba(4,8,18,.62)"); g.addColorStop(1, "rgba(4,8,18,0)"); c.save(); c.translate(cx, sol - haut * .012); c.scale(1, .16); c.fillStyle = g; c.beginPath(); c.arc(0, 0, w * .55, 0, 7); c.fill(); c.restore();
  c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high"; c.shadowColor = "rgba(4,8,20,.45)"; c.shadowBlur = haut * .03; c.shadowOffsetY = haut * .008; c.drawImage(cv, cx - w / 2, sol - haut, w, haut); c.restore();
}
async function marque(c, x, y, k) {      // l'emblème et le nom du jeu
  try { const e = await embleme(); c.drawImage(e, x, y - 78 * k, 78 * k * e.width / e.height, 78 * k); } catch (e) {}
  ecris(c, "AETHER", x + 84 * k, y - 20 * k, 50 * k, { f: TITRE, p: 700, es: .06, c: or(c, y - 58 * k, y - 16 * k) });
}
function panneauCode(c, x, y, w, h, code, texte, coul) {
  c.save(); arrondi(c, x, y, w, h, h * .26); c.fillStyle = "rgba(9,14,32,.62)"; c.fill(); c.lineWidth = 2; c.strokeStyle = "rgba(255,255,255,.2)"; c.stroke(); c.restore();
  const p = h * .3, lc = ecris(c, code, x + w - p, y + h * .665, h * .46, { f: CHASSE, p: 600, es: .06, al: "right", c: coul || "#f6d88a", max: w * .5 });
  ecris(c, texte[0], x + p, y + h * .46, h * .25, { p: 700, max: w - lc - p * 2.6 }); ecris(c, texte[1], x + p, y + h * .745, h * .2, { p: 500, c: "rgba(255,255,255,.8)", max: w - lc - p * 2.6 });
}
const enBlob = cv => new Promise(ok => cv.toBlob(ok, "image/jpeg", .9));
const polices = () => { try { return Promise.race([Promise.all([document.fonts.load("700 48px Cinzel"), document.fonts.load("500 48px 'JetBrains Mono'")]), attendre(1500)]); } catch (e) { return Promise.resolve(); } };
// partage du téléphone (l'image est déjà prête : le geste de l'utilisateur reste valable) ; sinon l'image s'enregistre
async function partager(blob, nom, texte, url) {
  const f = new File([blob], nom, { type: "image/jpeg" }), d = { files: [f] }; if (texte) d.text = texte + (url ? " " + url : "");
  if (navigator.canShare && navigator.canShare(d)) { try { await navigator.share(d); return "partage"; } catch (e) { if (e && e.name === "AbortError") return "annule"; } }
  enregistrer(blob, nom); return "enregistre";
}
function enregistrer(blob, nom) { const a = NE("a"); a.href = URL.createObjectURL(blob); a.download = nom; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); toast("Image enregistrée"); }

// ================================================================================================ 1. INVITER UN AMI
const PALIERS_IV = [[1, "Anneau des compagnons", "cadre_compagnons"], [3, "Pli du messager", "bulle_messager"], [5, "Badge Guide", "badge_guide"], [10, "Lauriers du héraut", "cadre_heraut"]];
const codeNet = c => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
const joliCode = c => c.slice(0, 3) + " " + c.slice(3);
const adresse = c => location.origin + location.pathname + "#invite=" + c;
const anneauSeul = k => B.avDeco(k, null).replace(' ph"', '"');      // un cadre à gagner, sans la photo de personne dedans
const objetVu = o => o === "badge_guide" ? '<span class="bdg bdg-guide">' + (B.badgesHtml({ badges: ["guide"] }).match(/<svg.*<\/svg>/) || [""])[0] + "</span>" : o.startsWith("cadre_") ? anneauSeul(o.slice(6)) : '<span class="msg me bul-' + o.slice(6) + '"></span>';
// v297 (Louis : « quand on invite une personne, elle reçoit notre avatar dans la photo de profil avec nos décorations ») : celui qui invite est montré
// comme ses amis le voient. Ses décorations viennent du serveur (d.deco) ; si elles manquent, sa photo reste nue : jamais les décorations d'un autre.
const APPEL = "Rejoins-moi à Aether !";
function decoDe(d) {
  if (sess && (d.moi || d.id === sess.id)) return Object.assign(B.vitDe(sess.id), { fond: monFond(), theme: themeActuel, titre: vie && typeof vie.titre === "string" ? vie.titre.trim().slice(0, 60) : "" });
  const s = d.deco || (d.id && B.vitDe(d.id)) || {}, v = { plus: !!s.plus, badges: Array.isArray(s.badges) ? s.badges : [], photo: s.photo || null, titre: typeof s.titre === "string" ? s.titre.slice(0, 60) : "" };
  for (const k of ["cadre", "bulle", "nom", "visage", "vue", "fond", "theme"]) v[k] = typeof s[k] === "string" && /^[a-z0-9_]{2,40}$/.test(s[k]) ? s[k] : null;
  return v;
}
function lui(d, v) {      // sa photo de profil, avec son cadre et son fond
  if (v.moi) return photo({ id: sess.id, code: A.encode(look), fond: v.fond });
  const code = /^AE/.test(d.styles || "") ? d.styles : null, cle = code || (d.look != null ? String(d.look >>> 0) + ":" + ((d.face == null ? A.FACE_NEUTRAL : d.face) >>> 0) : null);
  const pose = w => B.photoAvec(w, d.id || null, v, cle), a = photo({ id: d.id, code, look: d.look, face: d.face, fond: v.fond, pseudo: d.pseudo }, pose); pose(a); return a;
}
const nomDecore = (n, v) => { const s = NE("span"); s.textContent = n; B.decorerNom(s, v); return s.innerHTML; };      // son nom : couleur et badges
const bulleDe = v => '<div class="msg me' + (v.bulle ? " bul-" + v.bulle.slice(6) : "") + '">' + APPEL + "</div>", titreDe = v => v.titre ? '<span class="iv-titre">«\u00a0' + vEsc(v.titre) + "\u00a0»</span>" : "";
function ficheDe(d) {      // dans un tiroir : sa photo, son nom, son titre et sa bulle, dans son thème
  const v = decoDe(d), z = NE("div", "iv-qui", '<div style="min-width:0"><span class="iv-nom">' + nomDecore(d.pseudo, v) + "</span>" + titreDe(v) + bulleDe(v) + "</div>");
  if (v.theme && TCOL[v.theme]) z.dataset.theme = v.theme; z.prepend(lui(d, v)); return z;
}
const cadeauIv = (t, p) => { const z = NE("div", "ip-don a2-bloc", anneauSeul("compagnons") + "<p><small>" + t + "</small><b>L'Anneau des compagnons</b>" + p + "</p>"); z.querySelector(".av").setAttribute("aria-hidden", "true"); return z; };      // le cadeau : l'anneau seul

// ----- les mêmes décorations, dessinées dans une image. Tout est lu dans le style de l'appli : un cadre ajouté un jour se dessinera tout seul.
const couper = t => { const L = []; let n = 0, d = 0; for (let i = 0; i < t.length; i++) { const x = t[i]; if (x === "(") n++; else if (x === ")") n--; else if (x === "," && !n) { L.push(t.slice(d, i).trim()); d = i + 1; } } L.push(t.slice(d).trim()); return L; };
function degrade(g) {      // « conic-gradient(red 0deg 14deg, blue 20%) » → { de, rep, S: [[position, r, v, b, a], …] }
  const L = couper(g.slice(g.indexOf("(") + 1, g.lastIndexOf(")"))), S = [], tour = (x, u) => u === "deg" ? x / 360 : u === "%" ? x / 100 : x; let de = 0;
  if (!/^(rgb|hsl|#|transparent|color)/.test(L[0])) { const m = /(-?[\d.]+)(deg|turn)/.exec(L.shift()); if (m) de = tour(+m[1], m[2]); }
  for (const x of L) { const m = /^rgba?\(([^)]*)\)/.exec(x), k = m ? m[1].split(/[\s,/]+/).map(Number) : [0, 0, 0, 0], P = [...x.slice(m ? m[0].length : 0).matchAll(/(-?[\d.]+)(deg|%|turn)?/g)].map(q => tour(+q[1], q[2])); for (const p of P.length ? P : [null]) S.push([p, k[0], k[1], k[2], k[3] == null ? 1 : k[3]]); }
  if (S[0][0] == null) S[0][0] = 0; if (S[S.length - 1][0] == null) S[S.length - 1][0] = 1;
  for (let i = 1; i < S.length; i++) if (S[i][0] == null) { let j = i; while (S[j][0] == null) j++; const a = S[i - 1][0], b = S[j][0], n = j - i + 1; for (let k = i; k < j; k++) S[k][0] = a + (b - a) * (k - i + 1) / n; }
  return { de, rep: /^repeating/.test(g), S };
}
function anneau(g, ep, D) {      // un anneau de couleurs qui tournent, épaisseur « ep » (part du rayon)
  const { de, rep, S } = degrade(g), fin = S[S.length - 1][0] || 1, cv = NE("canvas"); cv.width = cv.height = D; const c = cv.getContext("2d"), im = c.createImageData(D, D), d = im.data, R = D / 2, r0 = R * (1 - ep), T = [];
  for (let n = 0, i = 0; n < 2880; n++) { let t = n / 2880; if (rep) t %= fin; if (!n || t < S[i][0]) i = 0; while (i < S.length - 1 && S[i + 1][0] <= t) i++; const a = S[i], b = S[Math.min(i + 1, S.length - 1)], u = t < a[0] || b[0] <= a[0] ? 0 : Math.min(1, (t - a[0]) / (b[0] - a[0])), al = a[4] + (b[4] - a[4]) * u; T.push([...[1, 2, 3].map(k => al ? (a[k] * a[4] * (1 - u) + b[k] * b[4] * u) / al : 0), al]); }
  for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) { const X = x + .5 - R, Y = y + .5 - R, r = Math.hypot(X, Y), a = Math.min(1, Math.max(0, R - r)) * Math.min(1, Math.max(0, r - r0 + .5)); if (!a) continue; const t = T[Math.floor((((Math.atan2(X, -Y) / 6.283185307 - de) % 1) + 1) % 1 * 2880) % 2880], o = (y * D + x) * 4; d[o] = t[0]; d[o + 1] = t[1]; d[o + 2] = t[2]; d[o + 3] = 255 * t[3] * a; }
  c.putImageData(im, 0, 0); return cv;
}
const imageDe = bg => { const m = /^url\((["']?)(.*)\1\)$/s.exec(bg.trim()); return m ? image(m[2].replace(/\\(["'])/g, "$1").replace(/^(data:image\/svg\+xml[^,]*,(?:%3C|<)svg )/i, "$1width='600' height='600' ")) : Promise.reject(new Error("fond")); };
const attrape = (p, ms) => Promise.race([Promise.resolve(p).catch(() => null), attendre(ms).then(() => null)]);
async function medaillon(D) {      // ma photo de profil : { cv, pret }
  const v = decoDe({ moi: true }), code = A.encode(look), z = NE("div"), vue = B.vueDe(v.vue), vid = B.idDe(v.visage); z.style.cssText = "position:fixed;left:-9999px;top:0;width:100px;height:100px"; const w = moiPic(); w.style.cssText = "width:100px;height:100px"; z.append(w); document.body.append(z);
  const cv = NE("canvas"); cv.width = cv.height = D; const c = cv.getContext("2d");
  try {
    const st = getComputedStyle(w), couche = {}; const sculpte = v.cadre && B.sculptes && v.cadre.slice(6) in B.sculptes ? v.cadre.slice(6) : null, RE = .66; for (const p of ["::before", "::after"]) { const s = getComputedStyle(w, p); if (v.cadre && !sculpte && s.content !== "none" && s.display !== "none" && s.backgroundImage !== "none") couche[p] = { bg: s.backgroundImage, ep: parseFloat(s.getPropertyValue("--ep")) / 100 || .13, op: Math.max(.75, +s.opacity), dessus: s.zIndex === "1" }; }
    let src = !VR.err && (vid || vue !== "classique") ? await attrape(B.poseAttendue(code, vue, vid), 15000) : null; src = src && src.url; for (let n = 0; !src && !VR.err && n < 50; n++) { src = B.monPortrait(); if (!src) await attendre(300); }
    const im = src ? await attrape(image(src), 6000) : null, fond = v.fond && v.fond !== "aucun" && st.backgroundImage !== "none" ? await attrape(imageDe(st.backgroundImage), 6000) : null;
    c.save(); if (sculpte) { c.translate(D / 2, D / 2); c.scale(RE, RE); c.translate(-D / 2, -D / 2); } c.beginPath(); c.arc(D / 2, D / 2, D / 2 - .5, 0, 7); c.clip(); c.fillStyle = st.backgroundColor; c.fillRect(0, 0, D, D); c.imageSmoothingQuality = "high"; if (fond) couvre(c, fond, D, D); if (im) couvre(c, im, D, D); else ecris(c, (myName()[0] || "A").toUpperCase(), D / 2, D * .64, D * .4, { p: 700, al: "center", c: "rgba(255,255,255,.85)" }); c.restore();
    if (sculpte) { const i = await attrape(image(B.cadreUrl(sculpte, B.sculptes[sculpte])), 6000), t = D * RE * 1.6; if (i) c.drawImage(i, D / 2 - t / 2, D / 2 - t / 2, t, t); }      // v355 : l'image de la décoration fait 160 % du portrait
    const L = [couche["::before"], couche["::after"]].filter(Boolean); if (L[0] && L[0].dessus) L.reverse();
    for (const k of L) { c.globalAlpha = k.op; if (/^url/.test(k.bg)) { const i = await attrape(imageDe(k.bg), 6000); if (i) c.drawImage(i, 0, 0, D, D); } else if (/conic-gradient/.test(k.bg)) c.drawImage(anneau(k.bg, k.ep, D), 0, 0); c.globalAlpha = 1; }
    return { cv, pret: !!im };
  } finally { z.remove(); }
}
const NOM_C = { or: ["#d9ae4f", "#fff1b8", "#e9bd5a", "#fff6d6"], aurore: ["#ff7ac8", "#b06cff", "#7dd8ff"], cristal: ["#7cc4ff", "#ffffff", "#9fe8ff"], braise: ["#ff6a3d", "#ffc46a", "#ff8a3d", "#ffe08a"] };
async function nomEtBadges(c, x, y, taille, max) {      // mon nom dans sa couleur, puis mes badges
  const v = decoDe({ moi: true }), z = NE("div", "", B.badgesHtml(v)), H = taille * .52, esp = H * .22, l = z.children.length, o = { p: 800, es: -.025, max: max - l * (H * 1.080 + esp) }; z.style.cssText = "position:fixed;left:-9999px;top:0"; document.body.append(z);
  try {
    const N = v.nom && NOM_C[v.nom.slice(4)]; c.save(); c.globalAlpha = N ? 0 : 1; const L = ecris(c, myName(), x, y, taille, o); c.globalAlpha = 1; if (N) { const g = c.createLinearGradient(x, 0, x + L, 0); N.forEach((k, i) => g.addColorStop(i / (N.length - 1), k)); ecris(c, myName(), x, y, taille, Object.assign({}, o, { c: g })); } c.restore();
    let X = x + L + esp * 1.400; const Y = y - taille * .36 - H / 2;
    for (const b of z.children) {
      const s = getComputedStyle(b), W = Math.max(H, H * (b.offsetWidth / (b.offsetHeight || 17)) || H); c.save(); arrondi(c, X, Y, W, H, H * .34); c.fillStyle = s.backgroundColor;
      if (/^linear-gradient/.test(s.backgroundImage)) { const g = c.createLinearGradient(X, Y, X + W, Y + H); for (const k of degrade(s.backgroundImage).S) g.addColorStop(Math.min(1, Math.max(0, k[0])), "rgba(" + k.slice(1).join(",") + ")"); c.fillStyle = g; } c.fill();
      const sv = b.querySelector("svg"); if (sv) { const t = sv.cloneNode(true); t.setAttribute("xmlns", "http://www.w3.org/2000/svg"); t.setAttribute("width", 96); t.setAttribute("height", 96); const i = await attrape(image("data:image/svg+xml;charset=utf-8," + encodeURIComponent(t.outerHTML.replace(/currentColor/g, s.color))), 4000), k = H * .66; if (i) c.drawImage(i, X + (W - k) / 2, Y + (H - k) / 2, k, k); }
      else { if (b.classList.contains("bdg-beta")) { c.lineWidth = H * .06; c.strokeStyle = "#b98a35"; c.stroke(); } ecris(c, b.textContent, X + W / 2, Y + H * .76, H * .7, { p: 800, al: "center", c: s.color, f: b.classList.contains("bdg-beta") ? TITRE : POL }); }
      c.restore(); X += W + esp;
    }
  } finally { z.remove(); }
}
function maLumiere() {      // la couleur vive de mon thème, si elle se lit sur une image sombre ; sinon l'or d'Aether
  const z = NE("i"); z.dataset.theme = themeActuel; z.hidden = true; document.body.append(z); const m = /^#([0-9a-f]{6})$/i.exec(getComputedStyle(z).getPropertyValue("--accent").trim()); z.remove(); if (!m || themeActuel === "nuit") return "#f6d88a";
  const n = parseInt(m[1], 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 150 ? "#" + m[1] : "#f6d88a";
}
let carteIv = null;      // la carte à partager : { cle, url, blob }
async function carteInvitation(code) {      // ma photo de profil décorée, mon nom, et mon personnage en pied
  const v = decoDe({ moi: true }), cle = [code, myName(), A.encode(look), v.cadre, v.fond, v.nom, v.badges, v.plus, v.titre, v.visage, v.vue, v.theme].join("|"); if (carteIv && carteIv.cle === cle) return carteIv;
  const cv = NE("canvas"); cv.width = 1080; cv.height = 1350; const c = cv.getContext("2d"), D = 256, lum = maLumiere(), bas = v.titre ? 0 : -26;
  const [fond, corps, rond] = await Promise.all([image("lieux/epee.webp?v=2bef7095"), monCorps(), medaillon(D).catch(() => null), polices()]);
  couvre(c, fond, 1080, 1350, .5, .42); voile(c, 0, 0, 1080, 0, [[0, .6], [.42, .34], [.74, 0]], 1080, 1350); voile(c, 0, 0, 0, 1350, [[0, .22], [.16, 0], [.74, 0], [1, .7]], 1080, 1350);
  if (corps) poserCorps(c, corps, 806, 1136, 872);
  await marque(c, 66, 144, .92);
  if (rond) { c.save(); c.shadowColor = "rgba(4,8,20,.5)"; c.shadowBlur = 34; c.shadowOffsetY = 12; c.drawImage(rond.cv, 66, 192); c.restore(); }
  if (v.titre) ecris(c, "«\u00a0" + v.titre + "\u00a0»", 68, 506, 32, { p: 600, c: "rgba(255,255,255,.88)", max: 540 });
  await nomEtBadges(c, 66, 592 + bas, 88, 600); ecris(c, "t'invite", 66, 682 + bas, 88, { p: 800, es: -.025 }); ecris(c, "à Aether", 66, 772 + bas, 88, { p: 800, es: -.025 });
  const y = paragraphe(c, "Un monde d'îles suspendues à explorer à plusieurs, en réalité virtuelle.", 66, 846 + bas, 34, 48, 430, { c: "rgba(255,255,255,.92)" });
  paragraphe(c, "Un décor pour ta photo et la mienne quand tu rejoins.", 66, y + 26, 30, 43, 440, { c: lum, p: 600 });
  panneauCode(c, 60, 1172, 960, 130, code, ["Viens avec mon code", "Appli Aether Mobile"], lum);
  const blob = await enBlob(cv); if (carteIv) URL.revokeObjectURL(carteIv.url);
  return carteIv = { cle: rond && rond.pret && corps ? cle : "", blob, url: URL.createObjectURL(blob) };      // dessinée avant que tout soit arrivé : refaite la prochaine fois
}
const texteIv = c => "Rejoins-moi à Aether, un monde en réalité virtuelle à explorer à plusieurs. Mon code d'invitation : " + c + ".";
function prochainPalier(n) { return PALIERS_IV.find(p => p[0] > n) || null; }
function resumeIv() {      // la ligne d'accueil
  const p = E.parrainage, r = p.parrain;
  if (r && !r.valide_le && !r.bloque) return r.jeu ? "Encore " + pluriel(Math.max(1, 30 - r.minutes), "minute", "minutes") + " de jeu avant votre anneau" : "Invité par " + r.pseudo + " : active ton jeu, puis joue 30 min";
  const s = prochainPalier(p.valides); if (!p.valides) return p.filleuls.length ? pluriel(p.filleuls.length, "ami inscrit", "amis inscrits") + ", pas encore validé" + (p.filleuls.length > 1 ? "s" : "") : "Un objet décoratif pour vous deux";
  return pluriel(p.valides, "ami venu", "amis venus") + (s ? ", prochain objet à " + s[0] + " amis" : ", tous les objets sont à toi");
}
function etapes(x) {      // où en est une invitation : inscrit, jeu activé, 30 minutes jouées
  const o = (on, t) => '<span class="' + (on ? "ok" : "") + '">' + (on ? B.SVG_OK : "") + t + "</span>";
  if (x.valide_le) return '<span class="ok">' + B.SVG_OK + "Validé</span>";
  if (x.bloque) return '<span class="non">Même PC qu\'un autre compte : ne compte pas</span>';
  return o(true, "Inscrit") + o(x.jeu, x.jeu ? "Jeu activé" : "Jeu pas encore activé") + o(x.minutes >= 30, x.minutes >= 30 ? "30 min jouées" : x.minutes + " min sur 30");
}
function ouvrirInvitation() {
  if (!sess) { showLogin(); return; }
  if (!ouvert("parrainage")) { inviterAmi(); return; }
  const f = feuille("ivSheet", "Inviter un ami", { maj: remplirInvitation }); remplirInvitation(); store("am_iv_vu_" + sess.id, String(E.parrainage.valides));
  const code = E.parrainage.code; carteInvitation(code).then(k => { const im = f.in.querySelector(".iv-carte"); if (im) im.src = k.url; }).catch(() => {});
}
window.a2Inviter = ouvrirInvitation;
function remplirInvitation() {
  const f = F.ivSheet, p = E && E.parrainage; if (!f) return; if (!p) { fermer("ivSheet"); return; }
  const haut = f.in.scrollTop, champ = f.in.querySelector("#ivSaisi"), saisi = champ ? champ.value : ""; if (champ && document.activeElement === champ) return;      // on n'efface pas un code en train de s'écrire
  f.in.innerHTML = "";
  const h = NE("div", "iv-h"); h.innerHTML = '<img class="iv-carte" alt="Ta carte d\'invitation"><div class="iv-c"><small>Ton code</small><span class="iv-code">' + joliCode(p.code) + "</span></div>";
  const im = h.querySelector("img"); if (carteIv) im.src = carteIv.url; else im.removeAttribute("src");
  const cp = btn("Copier le lien", false, async () => { try { await navigator.clipboard.writeText(adresse(p.code)); toast("Lien copié"); } catch (e) { prompt("Copie ce lien :", adresse(p.code)); } }); cp.classList.add("a2-mini"); h.querySelector(".iv-c").append(cp);
  const n = p.valides, rg = [0, 1, 3, 5, 10], prog = n >= 10 ? 1 : (() => { let i = 0; while (rg[i + 1] <= n) i++; return i ? Math.max(0, (i - 1 + (n - rg[i]) / (rg[i + 1] - rg[i])) / 3) : 0; })();
  const pal = NE("ol", "iv-pal"); pal.style.setProperty("--p", prog.toFixed(3));
  for (const [k, nom, o] of PALIERS_IV) { const li = NE("li", n >= k ? "ok" : ""); li.innerHTML = '<span class="iv-ob" aria-hidden="true">' + objetVu(o) + (n >= k ? "<i>" + B.SVG_OK + "</i>" : "") + "</span><b>" + nom + "</b>" + (k > 1 ? k + " amis" : "1 ami"); pal.append(li); }
  f.in.append(h, NE("p", "a2-p", "Quand ton ami a <b>activé son jeu</b> et <b>joué 30 minutes</b>, vous recevez tous les deux l'Anneau des compagnons. Que du décor, rien qui rende plus fort."), pal);
  const r = p.parrain;
  if (r) f.in.append(NE("div", "a2-bloc", '<div><b>Invité par ' + vEsc(r.pseudo) + '</b><div class="iv-pas">' + etapes(r) + "</div></div>"));
  else if (p.peut_lier) {
    const b = NE("div", "a2-bloc", '<label class="a2-h" for="ivSaisi" style="margin:0">On t\'a donné un code ?</label><div class="iv-saisie"><input class="a2-champ" id="ivSaisi" maxlength="7" placeholder="ABC 234" autocomplete="off" autocapitalize="characters" spellcheck="false"></div>'), i = b.querySelector("input"); i.value = saisi;
    const ok = btn("Valider", true, async () => { const c = codeNet(i.value); if (c.length < 6) { f.e.textContent = "Le code compte 6 lettres et chiffres."; i.focus(); return; } ok.disabled = true; const x = await lier(c); ok.disabled = false; if (x.ok) { i.blur(); i.value = ""; f.e.textContent = ""; await charger(true); remplirInvitation(); } else f.e.textContent = x.m; });
    b.querySelector(".iv-saisie").append(ok); f.in.append(b);
  }
  const L = NE("ul", "iv-l");
  for (const x of p.filleuls) { const li = NE("li"); li.append(photo(Object.assign(info(x.id), { id: x.id, look: x.look, face: x.face, code: /^AE/.test(x.styles || "") ? x.styles : null }))); li.append(NE("div", "", "<b>" + vEsc(x.pseudo) + '</b><div class="iv-pas">' + etapes(x) + "</div>")); L.append(li); }
  f.in.append(NE("h3", "a2-h", "Tes invités"));
  if (p.filleuls.length) f.in.append(L);
  f.in.append(NE("p", "a2-p", p.ouvertures ? "Ton lien a été ouvert " + pluriel(p.ouvertures, "fois", "fois") + "." + (p.filleuls.length ? "" : " Personne ne s'est encore inscrit avec.") : "Personne n'a encore ouvert ton lien."));
  const img = (() => { try { return navigator.canShare({ files: [new File(["x"], "a.jpg", { type: "image/jpeg" })] }); } catch (e) { return false; } })();      // le téléphone sait partager une image : la carte passe devant (elle porte ma photo, et le lien part avec elle)
  boutons(f, ...[btn("Partager la carte", img, async () => { try { const k = carteIv || await carteInvitation(p.code); await partager(k.blob, "Aether_invitation.jpg", texteIv(p.code), adresse(p.code)); } catch (e) { f.e.textContent = "La carte n'a pas pu se dessiner. Envoie plutôt le lien."; } }),
    btn("Envoyer le lien", !img, async () => {
      try { if (navigator.share) { await navigator.share({ title: "Aether", text: texteIv(p.code), url: adresse(p.code) }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
      try { await navigator.clipboard.writeText(texteIv(p.code) + " " + adresse(p.code)); toast("Invitation copiée : colle-la à ton ami"); } catch (e) { prompt("Copie ce lien et envoie-le à ton ami :", adresse(p.code)); }
    })].sort((a, b) => a.classList.contains("primary") - b.classList.contains("primary")));
  f.in.scrollTop = haut;
}
// les deux boutons « Inviter un ami » de l'appli mènent ici (sans les invitations du serveur : le lien d'ami d'avant)
for (const i of ["publish", "inviter"]) { const b = $(i); if (b) b.onclick = ouvrirInvitation; }

// ----- côté invité : le code du lien est gardé sur ce téléphone jusqu'à la création du compte
let invit = null;      // { code, d } : d = la réponse de parrain_voir
const garderIv = c => store("am_invite", c ? JSON.stringify({ c, t: Date.now() }) : "");
function ivGarde() { try { const x = JSON.parse(load("am_invite") || "null"); return x && x.c && Date.now() - x.t < 30 * 864e5 ? x.c : null; } catch (e) { return null; } }
function visite(c) { let v = load("am_iv_" + c); if (!v) { v = uuid4(); store("am_iv_" + c, v); } return v; }      // un numéro au hasard : le même lien ouvert deux fois compte une fois
async function voirInvitation(code) {
  const c = codeNet(code); if (c.length !== 6) return;
  const r = await appel("parrain_voir", { p_code: c, p_visite: visite(c) }), d = r.ok && r.data && typeof r.data === "object" ? r.data : null;
  if (d && d.etat === "ok") { invit = { code: c, d }; if (!sess) { garderIv(c); pageInvite(); majLogin(); } else feuilleInvite(); return; }
  if (r.status === 0 || (d && d.etat === "attente")) { garderIv(c); majLogin(); if (sess) toast(r.status === 0 ? "Pas de connexion : rouvre l'invitation plus tard" : "Beaucoup de monde : réessaie dans une minute"); return; }
  garderIv(null); if (d && d.etat === "inconnu") toast("Ce lien d'invitation n'est plus valable");
}
async function lier(code) {
  const r = await appel("parrain_lier", { p_code: code });
  if (r.ok && r.data && r.data.ok) { garderIv(null); invit = null; vibre([14, 40, 20]); if (r.data.demande) { notify({ table: "amities", demandeur: sess.id, destinataire: r.data.parrain }); poll(); } if (!r.data.deja) toast("Invitation " + de(r.data.pseudo) + " acceptée"); return { ok: true, d: r.data }; }
  return { ok: false, m: dire(r), refus: r.status !== 0 };
}
function pageInvite() {
  const { d } = invit; let o = $("ivPage");
  if (!o) { o = NE("div"); o.id = "ivPage"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-labelledby", "ipT"); document.body.append(o); }
  const n = vEsc(d.pseudo), prix = d.prix != null ? eur(d.prix) : null, v = decoDe(d); if (v.theme && TCOL[v.theme]) o.dataset.theme = v.theme; else delete o.dataset.theme;      // la page prend le thème de celui qui invite
  o.innerHTML = '<div class="ip-img"></div><div class="ip-in"><div class="ip-qui"><div class="ip-tete">' + bulleDe(v) + "</div>" + titreDe(v) + '<h1 id="ipT" tabindex="-1">' + nomDecore(d.pseudo, v) + " t'invite à Aether</h1><p>Un monde d'îles suspendues autour d'une Tour, à explorer à plusieurs en réalité virtuelle. On s'y bat à l'épée, on pêche, on fonde sa guilde.</p></div>"
    + '<h2>Comment venir</h2><ol class="ip-et"><li><div><b>Installe le lanceur d\'Aether sur ton PC</b>Il te faut un casque de réalité virtuelle relié au PC (un Quest convient).<br><button type="button" class="a2-lien" id="ipPc"></button></div></li>'
    + "<li><div><b>Soutiens le jeu dans le lanceur</b>" + (prix ? "Aether est en avant-première : un soutien de " + prix + " ouvre ton accès, et ton code de jeu arrive aussitôt." : "L'avant-première n'est pas ouverte en ce moment. Demande à " + n + " quand elle rouvre.") + "</div></li>"
    + "<li><div><b>Reviens ici avec ton code de jeu</b>Tu crées ton compte et ton avatar. L'invitation " + de(n) + " est déjà notée.</div></li></ol><p class=\"a2-p\">Aether montre des combats et du sang : il est déconseillé aux moins de 16 ans.</p></div>"
    + '<div class="ip-bas"><div></div></div>';
  o.querySelector(".ip-tete").prepend(lui(d, v)); o.querySelector(".ip-qui").after(cadeauIv("Ce que vous gagnez", "Un décor à mettre autour de vos photos : un pour " + n + ", un pour toi, dès que tu as activé ton jeu et joué 30 minutes."));
  const pc = $("ipPc"); pc.textContent = d.lanceur ? "M'envoyer le lien du lanceur" : "Demander le lanceur sur le Discord d'Aether";
  pc.onclick = async () => { if (!d.lanceur) { window.open(discordLien, "_blank", "noopener"); return; } try { if (navigator.share) { await navigator.share({ title: "Lanceur d'Aether", url: d.lanceur }); return; } } catch (e) { if (e && e.name === "AbortError") return; } try { await navigator.clipboard.writeText(d.lanceur); toast("Lien copié : ouvre-le sur ton PC"); } catch (e) { prompt("Ouvre ce lien sur ton PC :", d.lanceur); } };
  const suite = m => { o.hidden = true; showLogin(); lgEtat(m); majLogin(); };
  o.querySelector(".ip-bas>div").append(btn("J'ai mon code de jeu", true, () => suite("code")), lien("J'ai déjà un compte", () => suite("connexion")));
  o.hidden = false; o.scrollTop = 0; setTimeout(() => { try { $("ipT").focus({ preventScroll: true }); } catch (e) {} }, 80);
}
function majLogin() {      // l'écran de connexion rappelle l'invitation gardée
  const f = $("loginForm"); if (!f) return; let p = $("lgInv"); const c = ivGarde();
  if (!c) { if (p) p.remove(); return; }
  if (!p) { p = NE("p", "lg-inv"); p.id = "lgInv"; f.prepend(p); }
  p.textContent = invit && invit.d ? "Invitation " + de(invit.d.pseudo) + " gardée : elle sera notée sur ton compte." : "Code d'invitation " + joliCode(c) + " gardé.";
}
function feuilleInvite() {
  const { code, d } = invit, f = feuille("iiSheet", d.moi ? "C'est ton lien" : d.pseudo + " t'invite", { ferme: () => { garderIv(null); } }); f.in.innerHTML = "";
  if (d.moi) {
    // mes décorations arrivent parfois après l'ouverture : la fiche se redessine alors
    const voir = () => ficheDe(Object.assign({}, d, { pseudo: myName() })), etat = () => JSON.stringify(decoDe(d)); let fiche297 = voir(), vu = etat(), n = 0;
    const t = setInterval(() => { if (++n > 40 || !fiche297.isConnected) { clearInterval(t); return; } const e = etat(); if (e !== vu) { vu = e; const x = voir(); fiche297.replaceWith(x); fiche297 = x; } }, 300);
    f.in.append(fiche297, NE("p", "a2-p", "Voilà comment ton ami te verra. Envoie ce lien à quelqu'un qui ne joue pas encore à Aether.")); boutons(f, btn("Voir mes invitations", true, () => { fermer("iiSheet"); ouvrirInvitation(); })); return; }
  profils[d.id] = Object.assign({ id: d.id, pseudo: d.pseudo, styles: d.styles, look: d.look, face: d.face }, profils[d.id] || {});
  f.in.append(ficheDe(d)); const rel = relation(d.id);
  if (d.peut_lier) {
    f.in.append(cadeauIv("Ce que vous gagnez", "Un pour chacun, quand tu auras activé ton jeu et joué 30 minutes."));
    const ok = btn("Accepter l'invitation", true, async () => { bloque(f, true); const r = await lier(code); if (r.ok) { fermer("iiSheet"); await charger(true); ouvrirInvitation(); } else { bloque(f, false); f.e.textContent = r.m; } }); boutons(f, btn("Plus tard", false, () => fermer("iiSheet")), ok);
  } else {
    f.in.append(NE("p", "a2-p", "<b>Tu joues déjà.</b> Les invitations sont pour les comptes de moins de 30 jours. " + (rel === "ami" ? "Et vous êtes déjà amis." : "Vous pouvez quand même devenir amis.")));
    boutons(f, btn("Fermer", rel === "ami", () => fermer("iiSheet"))); if (rel === "aucun") f.b.append(btn("Ajouter en ami", true, async () => { bloque(f, true); await ask(d.id); fermer("iiSheet"); }));
  }
}
const _showLogin = showLogin; showLogin = function () { _showLogin.apply(this, arguments); majLogin(); };
const _lgEtat = lgEtat; lgEtat = function () { _lgEtat.apply(this, arguments); majLogin(); };
const _auth = auth;
auth = async function (creer) {      // juste après la connexion : l'invitation gardée est notée (nouveau compte), ou proposée
  await _auth.apply(this, arguments); if (!sess) return;
  const p = $("ivPage"); if (p) p.hidden = true;
  const c = ivGarde(); if (c) { if (creer) { const r = await lier(c); if (!r.ok && r.refus) { garderIv(null); toast(r.m); } } else voirInvitation(c); }
  charger(true);
};

// ================================================================================================ 2. MA SEMAINE À AETHER
const duree = m => m >= 60 ? Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "") : m + " min";
function semaineTxt(lundi) {      // « 21 au 27 décembre »
  const a = new Date(lundi + "T12:00:00Z"), b = new Date(a.getTime() + 6 * 864e5), M = x => x.toLocaleDateString("fr-FR", { month: "long", timeZone: "UTC" });
  return a.getUTCDate() + (a.getUTCMonth() === b.getUTCMonth() ? "" : " " + M(a)) + " au " + b.getUTCDate() + " " + M(b);
}
// que des chiffres vrais : ce que le serveur ne sait pas n'est pas dessiné
function chiffres(w, peche) {
  const L = [], g = nivVu(w.niveau) - nivVu(w.niveau_debut == null ? w.niveau : w.niveau_debut);   // v316 : en niveaux lus
  if (g > 0) L.push(["+" + g, g > 1 ? "niveaux gagnés" : "niveau gagné"]); else if (w.niveau > 0) L.push([String(nivVu(w.niveau)), "mon niveau"]);
  if (w.boss > 0) L.push([String(w.boss), w.boss > 1 ? "boss vaincus" : "boss vaincu" + (w.boss_noms[0] ? " : " + w.boss_noms[0] : "")]);
  if (w.minutes > 0) L.push([duree(w.minutes), "en jeu" + (w.jours > 1 ? ", sur " + w.jours + " jours" : "")]);
  if (peche) L.push(peche);
  if (w.ami && w.ami.n > 1) L.push(w.ami.pseudo ? [w.ami.pseudo, "l'ami que j'ai le plus croisé"] : [w.ami.n + " fois", "croisé mon ami le plus fidèle"]);
  if (w.croises > 1) L.push([String(w.croises), "aventuriers croisés"]);
  return L;
}
let pecheVu = null;
async function peche(lundi) {      // le concours de pêche du dimanche, s'il a eu lieu cette semaine-là
  if (!pecheVu) { const r = await appel("peche_concours_classement"); pecheVu = r.ok && r.data && r.data.dimanche ? r.data : {}; }
  const d = pecheVu; if (!d.dimanche) return null; const j = (Date.parse(d.dimanche) - Date.parse(lundi)) / 864e5; if (!(j >= 0 && j < 7)) return null;
  const kg = v => (Math.round(v * 100) / 100).toLocaleString("fr-FR", { minimumFractionDigits: 2 }) + " kg", m = (d.solo || []).find(x => x && x.pseudo === myName());
  return m && m.max > 0 ? [kg(m.max), "poisson record du concours"] : d.moi && d.moi.score > 0 ? [kg(d.moi.score), "de poissons au concours"] : null;
}
let sem = { quand: "cette", fmt: "haut", lieu: load("am_sm_lieu") || "epee", blob: null, n: 0 };
const semaineDe = q => E && E.semaine ? E.semaine[q] : null;
async function dessinerSemaine(cv, w, fmt, lieu, code) {
  const H = fmt === "haut" ? 1920 : 1080, haut = H === 1920, c = cv.getContext("2d");
  const [fond, corps, po] = await Promise.all([image("lieux/" + lieu + ".webp?v=8018f1be"), monCorps(), peche(w.lundi), polices()]);
  cv.width = 1080; cv.height = H;
  couvre(c, fond, 1080, H, .5, haut ? .5 : .46);
  voile(c, 0, 0, haut ? 860 : 980, 0, [[0, .7], [.5, .42], [1, 0]], 1080, H); voile(c, 0, 0, 0, H, haut ? [[0, .3], [.16, .1], [.66, .02], [.84, .42], [1, .72]] : [[0, .34], [.3, .06], [.7, .1], [1, .78]], 1080, H);
  if (corps) poserCorps(c, corps, haut ? 806 : 842, haut ? 1470 : 1050, haut ? 930 : 776);
  await marque(c, 72, haut ? 324 : 122, haut ? 1 : .8);      // image verticale : rien d'utile dans les 250 px du haut et du bas (les applis de stories s'y posent)
  ecris(c, semaineTxt(w.lundi), 1008, haut ? 304 : 106, haut ? 34 : 29, { al: "right", c: "rgba(255,255,255,.9)", max: haut ? 480 : 520 });
  const L = chiffres(w, po), lieuNom = LIEUX.find(x => x[0] === lieu)[1];
  if (haut) {
    ecris(c, "Ma semaine", 72, 462, 106, { p: 800, es: -.03 }); ecris(c, "à Aether", 72, 566, 106, { p: 800, es: -.03 });
    ecris(c, myName() + (w.niveau ? ", niveau " + nivVu(w.niveau) : ""), 74, 634, 39, { p: 600, c: "#f6d88a", max: 560 });
    const l = L.slice(0, 5), pas = l.length > 4 ? 158 : 184; l.forEach(([v, t], i) => { const y = 782 + i * pas; ecris(c, v, 72, y, 106, { p: 800, es: -.035, max: 470 }); ecris(c, t, 76, y + 45, 34, { p: 500, c: "rgba(255,255,255,.92)", max: 490 }); });
    if (code) panneauCode(c, 72, 1512, 936, 126, code, ["Viens avec moi", "Mon code d'invitation"]);
    ecris(c, lieuNom, 540, code ? 1692 : 1600, 28, { al: "center", c: "rgba(255,255,255,.78)", p: 500 });
  } else {
    ecris(c, "Ma semaine à Aether", 72, 232, 68, { p: 800, es: -.03, max: 700 }); ecris(c, myName() + (w.niveau ? ", niveau " + nivVu(w.niveau) : ""), 74, 284, 33, { p: 600, c: "#f6d88a", max: 560 });
    const l = L.slice(0, 4), pas = code ? 146 : 168; l.forEach(([v, t], i) => { const y = 412 + i * pas; ecris(c, v, 72, y, 88, { p: 800, es: -.035, max: 500 }); ecris(c, t, 75, y + 38, 29, { p: 500, c: "rgba(255,255,255,.92)", max: 500 }); });
    if (code) { const m = ecris(c, "Mon code d'invitation", 74, 1008, 28, { p: 500, c: "rgba(255,255,255,.88)" }); ecris(c, code, 74 + m + 18, 1011, 44, { f: CHASSE, p: 600, es: .06, c: "#f6d88a" }); }
    else ecris(c, lieuNom, 74, 1008, 26, { c: "rgba(255,255,255,.78)", p: 500 });
  }
  return L.length;
}
function ouvrirSemaine(quand) {
  if (!sess) { showLogin(); return; } if (!ouvert("semaine")) return;
  const s = E.semaine; sem.quand = quand || (s.cette ? "cette" : "avant"); if (!s[sem.quand]) sem.quand = s.cette ? "cette" : "avant"; pecheVu = null;
  if (semaineDe(sem.quand)) store("am_sm_vu", semaineDe(sem.quand).lundi + (s.prete || sem.quand === "avant" ? "" : "~"));
  feuille("smSheet", "Ma semaine à Aether"); remplirSemaine(); renderJour();
}
window.a2Semaine = ouvrirSemaine;
function remplirSemaine() {
  const f = F.smSheet, s = E && E.semaine; if (!f || !s) return; const w = s[sem.quand]; f.in.innerHTML = ""; f.e.textContent = "";
  if (!w) { f.in.append(NE("p", "a2-p", "Rien à raconter pour l'instant. Joue un peu à Aether : tes niveaux, tes boss et ton temps de jeu s'écriront ici tout seuls, et ton image t'attendra chaque dimanche soir.")); reglagesSemaine(f); boutons(f, btn("Fermer", true, () => fermer("smSheet"))); return; }
  const seg = (L, val, clic, nom) => { const d = NE("div", "seg"); d.style.gridTemplateColumns = "repeat(" + L.length + ",1fr)"; d.setAttribute("role", "tablist"); d.setAttribute("aria-label", nom); for (const [v, t] of L) { const b = NE("button"); b.type = "button"; b.textContent = t; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(v === val)); b.onclick = () => clic(v); d.append(b); } return d; };
  if (s.cette && s.avant) f.in.append(seg([["cette", "Cette semaine"], ["avant", "La semaine dernière"]], sem.quand, v => { sem.quand = v; remplirSemaine(); }, "Semaine"));
  const ap = NE("div", "sm-ap", '<div class="a2-att"><span class="bq-spin" aria-hidden="true"></span>Ton image se dessine…</div>'); f.in.append(ap);
  f.in.append(seg([["haut", "Verticale"], ["carre", "Carrée"]], sem.fmt, v => { sem.fmt = v; remplirSemaine(); }, "Format de l'image"));
  const r = NE("div", "a2-rang"); r.setAttribute("role", "radiogroup"); r.setAttribute("aria-label", "Le lieu derrière toi");
  LIEUX.forEach(([v, t], i) => { const b = NE("button", "sm-lieu"); b.type = "button"; b.style.backgroundPosition = i * 20 + "% 50%"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", String(v === sem.lieu)); b.setAttribute("aria-label", t); b.onclick = () => { sem.lieu = v; store("am_sm_lieu", v); const g = r.scrollLeft; remplirSemaine(); const q = f.in.querySelector(".a2-rang"); if (q) q.scrollLeft = g; }; r.append(b); });
  f.in.append(r); reglagesSemaine(f);
  const code = ouvert("parrainage") ? E.parrainage.code : null, pa = btn("Partager", true, () => partager(sem.blob, "Aether_ma_semaine.jpg", code ? texteIv(code) : "Ma semaine à Aether", code ? adresse(code) : "")), en = btn("Enregistrer", false, () => enregistrer(sem.blob, "Aether_ma_semaine.jpg"));
  pa.disabled = en.disabled = true; boutons(f, en, pa);
  const n = ++sem.n, cv = NE("canvas"); cv.setAttribute("role", "img");
  dessinerSemaine(cv, w, sem.fmt, sem.lieu, code).then(async () => {
    const b = await enBlob(cv); if (n !== sem.n) return; sem.blob = b; cv.setAttribute("aria-label", "Ton image de la semaine : " + chiffres(w).map(x => x.join(" ")).join(", ")); ap.innerHTML = ""; ap.append(cv); pa.disabled = en.disabled = false;
  }).catch(e => { if (n !== sem.n) return; console.warn("[semaine]", e); ap.innerHTML = ""; ap.append(NE("p", "a2-p", "L'image n'a pas pu se dessiner. Vérifie ta connexion, puis réessaie."), lien("Réessayer", remplirSemaine)); });
}
function reglagesSemaine(f) {
  const s = E.semaine, b = NE("div", "a2-bloc"), regler = async (k, v) => { const r = await appel("semaine_regler", k === "nom" ? { p_nom: v } : { p_rappel: v }); if (r.ok && r.data) { s.nom_ok = r.data.nom_ok; s.rappel = r.data.rappel; return true; } f.e.textContent = dire(r); return false; };
  b.append(inter("Mon pseudo chez mes amis", "Si je suis l'ami qu'ils ont le plus croisé, mon pseudo s'écrit sur leur image. Sinon, seulement « mon ami ».", s.nom_ok, v => regler("nom", v)));
  if (load("am_push")) b.append(inter("Me prévenir le dimanche soir", "Une notification quand l'image de la semaine est prête.", s.rappel, v => regler("rappel", v)));
  f.in.append(b);
}
// le dimanche soir et le début de semaine : une carte sur l'accueil, jusqu'à ce qu'elle soit ouverte
function semaineEnUne() {
  if (!ouvert("semaine")) return null; const s = E.semaine, vu = load("am_sm_vu") || "", j = parisNow().getUTCDay();      // le jour de Paris, comme le serveur
  if (s.prete && s.cette && vu !== s.cette.lundi) return "cette";
  return !s.prete && s.avant && (j === 1 || j === 2) && vu !== s.avant.lundi && s.avant.minutes > 0 ? "avant" : null;
}
function resumeSemaine(w, n) { const L = chiffres(w).slice(0, n || 3); return L.map(([v, t]) => t === "mon niveau" ? "niveau " + v : /^en jeu/.test(t) ? v + " en jeu" : v + " " + t.replace(/ :.*/, "")).join(", "); }

// ================================================================================================ 3. OFFRIR À UN AMI
const PAPIERS = [["Nuit étoilée", ["#2c4c94", "#101d48"], ["#ffe9b4", "#d6a03e"], "#f3d58a"], ["Sapin", ["#2f8059", "#113d2a"], ["#ff7a7c", "#b3202e"], "#e6f7ea"], ["Rubis", ["#cc434e", "#6b1320"], ["#fff6e0", "#dfc48e"], "#ffd7a2"], ["Givre", ["#d8eeff", "#6eaee4"], ["#5f94f0", "#2a4fae"], "#ffffff"]];
let colisN = 0;
function colis(e) {      // un paquet dessiné : la boîte, le couvercle et le nœud sont séparés, pour l'ouverture
  const [, f, r, m] = PAPIERS[e] || PAPIERS[0], k = "cl" + ++colisN, G = (i, a, b, x) => '<linearGradient id="' + k + i + '" x1="0" y1="0" x2="' + (x || 0) + '" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>';
  const motif = (x0, y0, L, H) => { let s = ""; for (let y = 0, i = 0; y * 17 < H; y++) for (let x = 0; x * 22 < L; x++, i++) { const X = x0 + 11 + x * 22 + (y % 2 ? 11 : 0), Y = y0 + 9 + y * 17; if (X > x0 + L - 6 || Y > y0 + H - 5) continue;
    s += e === 1 ? (i % 2 ? '<circle cx="' + X + '" cy="' + Y + '" r="1.700"/>' : '<path d="M' + X + " " + (Y - 5.500) + "l3.600 6h-2.200l2.800 4h-8.400l2.800-4h-2.200z\"/>") : e === 2 ? '<path d="M' + X + " " + (Y - 4) + 'l3 4-3 4-3-4z"/>' : e === 3 ? '<path d="M' + X + " " + (Y - 4.500) + "v9M" + (X - 3.900) + " " + (Y - 2.300) + "l7.800 4.600M" + (X + 3.900) + " " + (Y - 2.300) + 'l-7.800 4.600" fill="none" stroke="' + m + '" stroke-width="1.100" stroke-linecap="round"/>'
      : '<path d="M' + X + " " + (Y - 4.600) + 'l1.300 3.300 3.300 1.300-3.300 1.300-1.300 3.300-1.300-3.300-3.300-1.300 3.300-1.300z"/>'; } return '<g fill="' + m + '" opacity=".78">' + s + "</g>"; };
  return '<svg class="colis" viewBox="0 0 200 200" aria-hidden="true"><defs>' + G("f", f[0], f[1], .5) + G("r", r[0], r[1]) + G("o", "#000", "#000") + '</defs>'
    + '<g class="cl-boite"><ellipse cx="100" cy="184" rx="72" ry="7.500" fill="#000" opacity=".28"/><rect x="35" y="88" width="130" height="92" rx="8" fill="url(#' + k + 'f)"/>' + motif(35, 98, 130, 80) + '<path d="M128 88h29a8 8 0 0 1 8 8v76a8 8 0 0 1-8 8h-29z" fill="#000" opacity=".12"/><rect x="88" y="88" width="24" height="92" fill="url(#' + k + 'r)"/><path d="M35 96h130v5H35z" fill="#000" opacity=".2"/></g>'
    + '<g class="cl-couv"><rect x="27" y="64" width="146" height="32" rx="7" fill="url(#' + k + 'f)"/>' + motif(27, 65, 146, 30) + '<rect x="88" y="64" width="24" height="32" fill="url(#' + k + 'r)"/><path d="M34 66.500h132" stroke="#fff" stroke-width="1.600" stroke-linecap="round" opacity=".4"/>'
    + '<g class="cl-noeud" stroke="' + r[1] + '" stroke-width="1.600" stroke-linejoin="round"><path d="M98 62C80 34 50 28 47 44c-2 12 24 20 51 18z" fill="url(#' + k + 'r)"/><path d="M102 62c18-28 48-34 51-18 2 12-24 20-51 18z" fill="url(#' + k + 'r)"/><path d="M95 60C82 46 64 40 59 46M105 60c13-14 31-20 36-14" fill="none" stroke-width="2.200" stroke-linecap="round" opacity=".55"/><path d="M96 62l-17 27 11-3 5 10 9-32zM104 62l17 27-11-3-5 10-9-32z" fill="url(#' + k + 'r)"/><rect x="89" y="52" width="22" height="17" rx="6" fill="url(#' + k + 'r)"/></g></g></svg>';
}
// comment un article s'offre : « lumes », « euros », ou rien
function moyenDe(a) {
  if (!a || !ouvert("cadeaux") || a.base || a.gagne) return null;
  if (a.obj === "passe_argent" && !E.cadeaux.argent) return null;
  if (B.prixDe(a) != null) return !a.soon && B.enVente(a) && B.srv(a.obj) ? "euros" : null;
  return a.prix > 0 && !a.passe && !a.pack && !a.plus ? "lumes" : null;
}
const prixTxt = c => c.moyen === "lumes" ? fmtL(c.prix) + " Lumes" : eur(c.prix);
let cd = null;
function ouvrirOffrir(a) {
  if (!sess) { showLogin(); return; } const m = moyenDe(a); if (!m) return;
  cd = { a, moyen: m, prix: m === "lumes" ? a.prix : B.prixDe(a), etape: "ami", amis: null, ami: null, mot: "", emb: a.obj === "pack_noel" ? 1 : 0, sur: false, accord: false, don: null };
  const c = cd; fermerArticle();
  feuille("cdSheet", "", { ferme: () => { gpFin("cadeau"); clearTimeout(cdT); if (cd === c) cd = null; } }); etapeCadeau();
  appel("cadeau_amis", { p_objet: a.obj }).then(async r => {
    if (cd !== c) return;
    if (!r.ok || !r.data) { c.amis = []; c.err = dire(r); }
    else if (!r.data.moyen) { c.amis = []; c.err = "Cet article ne peut pas être offert pour le moment."; }
    else { const L = r.data.amis || [], man = L.map(x => x.id).filter(i => !profils[i]).slice(0, 60); if (man.length) { const q = await sbA("GET", "/rest/v1/profils?select=id,pseudo,look,face,styles,niveau,vu_le,en_jeu,fond&id=in.(" + man.join(",") + ")"); if (q.ok && Array.isArray(q.data)) for (const x of q.data) profils[x.id] = x; }
      const rg = { libre: 0, attend: 1, deja: 2 }; c.amis = L.sort((x, y) => rg[x.etat] - rg[y.etat] || info(x.id).pseudo.localeCompare(info(y.id).pseudo, "fr")); }
    if (cd === c) etapeCadeau();
  });
}
window.a2Offrir = o => { const a = artDe(o); if (a) ouvrirOffrir(a); };
let cdT = 0;
function etapeCadeau() {
  const f = F.cdSheet, c = cd; if (!f || !c) return; gpFin("cadeau"); f.in.innerHTML = ""; f.e.textContent = c.err || ""; const nom = nomDe(c.a.obj);
  const retour = e => btn("Retour", false, () => { c.etape = e; c.sur = false; c.err = ""; etapeCadeau(); });
  if (c.etape === "ami") {
    f.t.textContent = "À qui l'offrir ?"; f.in.append(NE("p", "a2-p", "<b>" + vEsc(nom) + "</b>, " + prixTxt(c)));
    if (!c.amis) f.in.append(NE("div", "a2-att", '<span class="bq-spin" aria-hidden="true"></span>Tes amis arrivent…'));
    else if (!c.amis.length && !c.err) f.in.append(NE("p", "a2-p", "Tu n'as pas encore d'ami dans l'appli. Ajoute quelqu'un d'abord, puis reviens lui faire plaisir."));
    else { const L = NE("div", "cd-amis"); for (const x of c.amis) { const i = info(x.id), b = NE("button", "cd-ami"); b.type = "button"; b.disabled = x.etat !== "libre"; b.append(photo(i), NE("span", "", "<b>" + vEsc(i.pseudo) + "</b><small>" + (x.etat === "deja" ? "L'a déjà" : x.etat === "attend" ? "Un cadeau pareil l'attend déjà" : i.niveau ? "Niveau " + i.niveau : "") + "</small>")); if (x.etat === "libre") b.append(NE("span", "chev", "›")); b.onclick = () => { c.ami = x.id; c.etape = "mot"; etapeCadeau(); }; L.append(b); } f.in.append(L); }
    boutons(f, c.amis && !c.amis.length ? btn("Voir mes amis", true, () => { fermer("cdSheet"); show("amis"); }) : btn("Annuler", false, () => fermer("cdSheet"))); return;
  }
  const qui = info(c.ami).pseudo;
  if (c.etape === "mot") {
    f.t.textContent = "Ton cadeau"; const p = NE("div", "cd-pap"); p.innerHTML = colis(c.emb) + "<p><b>Pour " + vEsc(qui) + "</b>" + vEsc(nom) + "<br>Surprise jusqu'à l'ouverture.</p>"; f.in.append(p);
    const r = NE("div", "a2-rang"); r.setAttribute("role", "radiogroup"); r.setAttribute("aria-label", "Le papier cadeau");
    PAPIERS.forEach((x, i) => { const b = NE("button", "cd-emb", colis(i)); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("aria-label", x[0]); b.setAttribute("aria-checked", String(i === c.emb)); b.onclick = () => { c.emb = i; r.querySelectorAll("button").forEach((z, j) => z.setAttribute("aria-checked", String(j === i))); p.querySelector(".colis").outerHTML = colis(i); }; r.append(b); }); f.in.append(r);
    const m = NE("div", "cd-mot", '<textarea class="a2-champ" maxlength="120" rows="2" placeholder="Un petit mot, si tu veux" aria-label="Un petit mot"></textarea><em></em>'), t = m.firstChild, cpt = m.lastChild, compte = () => { cpt.textContent = t.value.length > 80 ? t.value.length + " / 120" : ""; }; t.value = c.mot; t.oninput = () => { c.mot = t.value; compte(); }; compte(); f.in.append(m);
    f.in.append(NE("div", "a2-prix", "<span>" + (c.moyen === "lumes" ? "Payé avec tes Lumes" : "Prix") + "</span><b>" + prixTxt(c) + "</b>"));
    if (sess && B.admin()) {      // Louis : envoyer sans payer. Deux appuis, et le serveur refuse tout autre compte
      const z = NE("div", "a2-offert"), b = btn("Envoyer gratuitement", false, () => { if (b.dataset.sur) return offrirAdmin(c, b); b.dataset.sur = "1"; b.textContent = "Oui, l'envoyer sans payer"; setTimeout(() => { if (b.isConnected && !b.disabled) { delete b.dataset.sur; b.textContent = "Envoyer gratuitement"; } }, 6000); });
      b.style.width = "100%"; b.style.minHeight = "48px"; z.style.margin = "2px 0 12px"; z.append(b, NE("small", "", "Visible par toi seul, l'administrateur.")); z.lastChild.style.cssText = "display:block;margin-top:6px;text-align:center;color:var(--muted)"; f.in.append(z);
    }
    if (c.moyen === "lumes") {
      const so = solde(); c.attend = so == null; if (so == null) { f.e.textContent = sansBourse(); boutons(f, retour("ami")); return; }
      if (so < c.prix) { const b = btn("Il te manque " + fmtL(c.prix - so) + " Lumes", true, () => {}); b.disabled = true; f.e.textContent = "Ta bourse : " + fmtL(so) + " Lumes. Elles se gagnent en jouant."; boutons(f, retour("ami"), b); return; }
      if (c.sur) { f.e.textContent = fmtL(c.prix) + " Lumes quittent ta bourse ; il t'en restera " + fmtL(so - c.prix) + "."; boutons(f, btn("Annuler", false, () => { c.sur = false; etapeCadeau(); }), btn("Confirmer le cadeau", true, () => envoyerCadeau("lumes"))); }
      else boutons(f, retour("ami"), btn("Offrir", true, () => { c.sur = true; etapeCadeau(); }));
    } else if (ouvert("carte")) {
      const err = c.err || "", k = coche(c, true, on => { if (g) g.montre(on); }), payer = btn("Payer " + eur(c.prix), true, () => { if (!c.accord) { manque(k, f.e, c); return; } if (g) g.bloque(true); envoyerCadeau("carte"); }); f.in.append(k);
      boutons(f, retour("ami"), payer);
      const g = gpZone("cadeau", f.b, { cle: "c:" + c.ami + ":" + c.a.obj, objet: c.a.obj, ami: qui, prix: c.prix, note: f.e, bouton: payer, dessous: () => "", repos: () => err, mois: "", coche: () => c.accord,
        session: async () => { const r = await offrirCarte(c); if (!r.id) return r; const d = await demandePayer({ cadeau: r.id }, true); return d.d ? Object.assign(d, { cadeau: r.id }) : d; },
        avant: async s => { if (c.envoi === ecritCadeau(c) && c.idCarte === s.cadeau) return ""; const r = await offrirCarte(c); return r.x || (r.id === s.cadeau ? "" : PLUS_TARD); },      // le mot ou le papier a changé depuis la case
        occupe: on => { c.occupe = on; bloque(f, on); f.in.querySelectorAll("button,textarea,input").forEach(b => { b.disabled = on; }); }, ferme: () => { if (cd === c) fermer("cdSheet"); } });
      if (g && c.accord) g.montre(true);
    } else if (lienOk()) boutons(f, retour("ami"), btn("Offrir avec Ko-fi", true, () => envoyerCadeau("kofi")));
    else { f.e.textContent = "Le paiement s'ouvre très bientôt."; boutons(f, retour("ami")); }
    return;
  }
  if (c.etape === "kofi") {
    f.t.textContent = "Payer sur Ko-fi"; const b = NE("div", "bq-code"); b.innerHTML = "<small>Le code du cadeau, à coller dans le message Ko‑fi</small><b>" + vEsc(c.don.joli) + "</b>"; b.append(btn("Copier", false, () => B.copier(c.don.joli)));
    f.in.append(b, NE("ol", "bq-etapes", "<li>Touche « Payer sur Ko-fi » et donne au moins <b>" + eur(c.prix) + "</b>.</li><li>Colle le code dans le message (il est déjà copié).</li><li>Dès que le paiement arrive, " + vEsc(qui) + " reçoit ton cadeau. Tu peux fermer l'appli.</li>"), NE("div", "a2-att", '<span class="bq-spin" aria-hidden="true"></span>En attente du paiement…'));
    boutons(f, btn("Fermer", false, () => fermer("cdSheet")), btn("Payer sur Ko-fi", true, () => { B.copier(c.don.joli, true); window.open(c.don.lien, "_blank", "noopener"); })); return;
  }
  f.t.textContent = "C'est envoyé"; const p = NE("div", "cd-pap"); p.innerHTML = colis(c.emb) + "<p><b>En route vers " + vEsc(qui) + "</b>Ton cadeau l'attend dans son onglet Aujourd'hui, avec un message de ta part.</p>"; f.in.append(p); boutons(f, btn("Fermer", true, () => fermer("cdSheet")));
  if (!reduit.matches) try { p.querySelector(".colis").animate([{ transform: "scale(.8) rotate(-5deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.2,.9,.25,1.150)" }); } catch (e) {}
}
const lienOk = () => B.prets().serveurPret && !!B.lienKofi(false);
const ecritCadeau = c => c.emb + "|" + c.mot.trim();
async function offrirCarte(c) {      // écrit (ou remet à jour) le cadeau qui attend son paiement : tant qu'il n'est pas payé, c'est toujours le même
  const e = ecritCadeau(c), r = await appel("cadeau_offrir", { p_objet: c.a.obj, p_a: c.ami, p_mot: c.mot.trim() || null, p_emballage: c.emb, p_moyen: "carte", p_prix: c.prix });
  if (!r.ok || !r.data || !r.data.id) return { x: dire(r) }; c.envoi = e; c.idCarte = r.data.id; return { id: r.data.id };
}
async function envoyerCadeau(moyen) {
  const c = cd, f = F.cdSheet; if (!c || c.occupe) return; c.occupe = true; bloque(f, true); f.e.textContent = moyen === "carte" ? "Ouverture de la page de paiement…" : "Préparation du cadeau…";
  const r = await appel("cadeau_offrir", { p_objet: c.a.obj, p_a: c.ami, p_mot: c.mot.trim() || null, p_emballage: c.emb, p_moyen: moyen, p_prix: c.prix }), d = r.ok ? r.data : null; c.occupe = false;
  if (!d) { c.sur = false; c.err = dire(r); if (cd === c) { etapeCadeau(); c.err = ""; } chargerAchats(); return; }
  if (d.etat === "envoye") { cadeauParti(c, d.message); return; }
  if (moyen === "carte") { const x = await payerCarte({ cadeau: d.id, objet: c.a.obj, ami: info(c.ami).pseudo }); if (x && cd === c) { c.err = x; etapeCadeau(); c.err = ""; } return; }
  c.don = d; c.etape = "kofi"; B.copier(d.joli, true); if (cd === c) { etapeCadeau(); suivreCadeau(c, Date.now()); }
}
async function offrirAdmin(c, b) {
  const f = F.cdSheet; if (!c || c.occupe || cd !== c) return; c.occupe = true; bloque(f, true); b.disabled = true; f.e.textContent = "Envoi du cadeau…";
  const r = await appel("admin_cadeau_offrir", { p_objet: c.a.obj, p_a: c.ami, p_mot: c.mot.trim() || null, p_emballage: c.emb }), d = r.ok ? r.data : null; c.occupe = false;
  if (d && d.etat === "envoye") { cadeauParti(c, d.message); return; }
  c.err = dire(r); if (cd === c) { etapeCadeau(); F.cdSheet.e.textContent = c.err; c.err = ""; }
}
function cadeauParti(c, message) {
  if (message != null) notify({ table: "messages", id: message }); vibre([16, 50, 24]); B.tinter([[76, 0], [83, .1], [88, .2]]);
  c.etape = "fini"; if (cd === c) etapeCadeau(); else toast("Ton cadeau est parti chez " + info(c.ami).pseudo); chargerAchats(); charger(true); poll();
}
function suivreCadeau(c, d0) {      // après l'ouverture de Ko-fi : une question toutes les 4 s, une demi-heure au plus ; la suite se fait sans l'appli
  clearTimeout(cdT); if (cd !== c || Date.now() - d0 > 18e5) return;
  cdT = setTimeout(async () => { if (!document.hidden) { const r = await appel("cadeau_etat", { p_id: c.don.id }); if (cd !== c) return; const e = r.ok && r.data ? r.data : {}; if (e.etat === "a_ouvrir" || e.etat === "ouvert") { cadeauParti(c, null); return; } if (+e.recu > 0) F.cdSheet.e.textContent = eur(e.recu) + " reçus : il manque " + eur(e.prix - e.recu) + ". Le même code marche pour le reste."; } suivreCadeau(c, d0); }, 4000);
}

// ----- ouvrir un cadeau reçu : le paquet, le nœud qui se défait, le couvercle, la lumière, puis l'article
let co = null;
function ouvrirCadeau(g) {
  let o = $("cdOuv"); if (!o) { o = NE("div"); o.id = "cdOuv"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-labelledby", "coT"); document.body.append(o); }
  co = { g, o }; o.innerHTML = '<div class="co-sc"><div class="co-lum"></div>' + colis(g.emballage) + '<div class="co-ob"></div></div><h2 id="coT" tabindex="-1">Un cadeau ' + vEsc(de(g.pseudo)) + '</h2><p aria-live="polite" id="coP"></p><div class="co-b"></div>'; o.hidden = false; document.documentElement.style.overflow = "hidden";
  const b = o.querySelector(".co-b"), ok = btn("Ouvrir", true, () => deballer(ok)); b.append(btn("Plus tard", false, fermerCadeau), ok); o.querySelector(".colis").onclick = () => deballer(ok);
  if (!reduit.matches) try { o.querySelector(".colis").animate([{ transform: "translateY(-60px) scale(.92)", opacity: 0 }, { transform: "translateY(6px) scale(1.030,.970)", opacity: 1, offset: .7 }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.3,.7,.3,1)" }); } catch (e) {}
  setTimeout(() => { try { ok.focus({ preventScroll: true }); } catch (e) {} }, 60);
}
function fermerCadeau() { if (!co) return; co.o.hidden = true; co = null; document.documentElement.style.overflow = ""; B.stopEcoute(); }
document.addEventListener("keydown", e => { if (e.key === "Escape" && co) fermerCadeau(); });
async function deballer(ok) {
  const c = co; if (!c || c.va) return; c.va = true; ok.disabled = true; c.o.querySelectorAll(".co-b .btn").forEach(b => { b.disabled = true; }); const svg = c.o.querySelector(".colis"), P = $("coP");
  const an = (e, k, o) => reduit.matches || !e ? Promise.resolve() : e.animate(k, Object.assign({ fill: "forwards", easing: "ease-in-out" }, o)).finished.catch(() => {});
  vibre([12, 60, 12, 60, 12]); const secoue = an(svg, [{ transform: "none" }, { transform: "rotate(-5deg)" }, { transform: "rotate(5deg)" }, { transform: "rotate(-4deg)" }, { transform: "rotate(3deg)" }, { transform: "none" }], { duration: 460 });
  const r = await appel("cadeau_ouvrir", { p_id: c.g.id }), d = r.ok ? r.data : null; await secoue; if (co !== c) { charger(true); return; }
  if (!d) { P.textContent = dire(r); c.va = false; c.o.querySelectorAll(".co-b .btn").forEach(b => { b.disabled = false; }); if (r.status) charger(true); return; }
  const q = s => svg.querySelector(s); for (const s of [".cl-noeud", ".cl-couv", ".cl-boite"]) q(s).style.cssText = "transform-box:fill-box;transform-origin:50% 100%";
  await an(q(".cl-noeud"), [{ transform: "none", opacity: 1 }, { transform: "scale(1.120,.8)", opacity: 1, offset: .35 }, { transform: "scale(1.500,.3)", opacity: 0 }], { duration: 300 });
  vibre([26, 40, 14]); B.tinter([[76, 0], [80, .09], [83, .18], [88, .27, .18], [92, .5, .08]]);
  an(q(".cl-couv"), [{ transform: "none", opacity: 1 }, { transform: "translate(34px,-120px) rotate(28deg)", opacity: 0 }], { duration: 560, easing: "cubic-bezier(.2,.7,.4,1)" });
  an(c.o.querySelector(".co-lum"), [{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "scale(1)", offset: .4 }, { opacity: 0, transform: "scale(1.350)" }], { duration: 900, easing: "ease-out" }); if (!reduit.matches) eclats(c.o.querySelector(".co-sc"), PAPIERS[c.g.emballage] || PAPIERS[0]);
  await an(q(".cl-boite"), [{ transform: "none", opacity: 1 }, { transform: "scale(.94)", opacity: 0 }], { duration: 340, delay: 160 }); svg.style.visibility = "hidden"; if (co !== c) return;
  const a = artDe(d.objet), ob = c.o.querySelector(".co-ob"), nom = nomDe(d.objet); if (a) scenePrete(ob, a);
  if (!reduit.matches) an(ob, [{ opacity: 0, transform: "scale(.86) translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 460, easing: "cubic-bezier(.2,.9,.25,1)" }); else ob.style.opacity = 1;
  $("coT").textContent = d.etat === "double" ? "Tu l'avais déjà" : nom; P.textContent = d.etat === "double" ? (d.moyen === "lumes" ? "C'était : " + nom + ". Ses Lumes sont rendues à " + d.pseudo + "." : "C'était : " + nom + ". L'équipe d'Aether est prévenue, elle s'en occupe avec " + d.pseudo + ".") : d.mot ? "" : "Offert par " + d.pseudo + ". Il est à toi.";
  if (d.mot) { const m = NE("p", "co-mot"); m.append(d.mot, NE("small", "", vEsc(d.pseudo))); P.after(m); }
  const b = c.o.querySelector(".co-b"); b.innerHTML = ""; const merci = btn("Dire merci", false, async () => { merci.disabled = true; const t = "Merci pour ton cadeau ! " + nom + ", ça me fait très plaisir."; const m = await sbA("POST", "/rest/v1/messages", { texte: t, destinataire: d.de }), ok2 = m.ok; merci.textContent = ok2 ? "Merci envoyé" : "Réessaie plus tard"; if (ok2) poll().then(() => { const x = msgs.filter(z => z.auteur === sess.id && z.destinataire === d.de).pop(); if (x) notify({ table: "messages", id: x.id }); }); });
  b.append(merci, d.etat !== "double" && a && METTRE[a.kind] ? btn(METTRE[a.kind], true, async () => { fermerCadeau(); await utiliser(a); }) : btn("Fermer", true, fermerCadeau));
  await Promise.all([charger(true), B.rafraichir()]); poll();
}
const METTRE = { cadre: "Le mettre", bulle: "L'utiliser", sonnerie: "L'utiliser", visage: "La mettre", theme: "L'utiliser", fond: "Le mettre", pack: "Voir le pack", photo: "Mes photos", passe: "Voir le passe" };
async function utiliser(a) {
  if (a.kind === "photo") { ouvrirPhotos(); return; } if (a.kind === "passe") { show("marche"); choisirRayon("passe"); return; }
  if (a.kind === "theme") { appliquerTheme(a.id, true); toast("Thème « " + a.nom + " »"); return; }
  if (a.kind === "fond") { toast(await mettreFond(a.id) ? "« " + a.nom + " » est sur ta photo" : fondMotif()); renderJour(); return; }
  if (a.kind === "visage") { await B.mettreVisage(a.obj); return; }
  if (a.kind === "pack") { show("marche"); ouvrirArticle("pack", a.id); return; }
  await B.mettreStyle(a.kind, a.obj, a);
}
function eclats(boite, p) {      // des éclats de cristal, taillés net, qui s'écartent et s'éteignent
  for (let i = 0; i < 18; i++) {
    const e = NE("i", "co-ec"), a = i / 18 * Math.PI * 2 + Math.random() * .3, r = 90 + Math.random() * 110, s = 8 + Math.random() * 14; e.style.cssText = "width:" + s + "px;height:" + s * 1.700 + "px;--e:" + (i % 3 ? p[2][0] : p[3]) + ";clip-path:polygon(50% 0,100% " + (30 + Math.random() * 20) + "%,60% 100%,0 " + (45 + Math.random() * 20) + "%)"; boite.append(e);
    e.animate([{ transform: "translate(-50%,-50%) scale(.2)", opacity: 0 }, { opacity: 1, offset: .15 }, { transform: "translate(calc(-50% + " + Math.cos(a) * r + "px),calc(-50% + " + (Math.sin(a) * r - 26) + "px)) rotate(" + (Math.random() * 300 - 150) + "deg) scale(1)", opacity: 0 }], { duration: 760 + Math.random() * 380, easing: "cubic-bezier(.15,.7,.3,1)", fill: "forwards" }).finished.then(() => e.remove(), () => e.remove());
  }
}

// ================================================================================================ 4. ESSAYER SUR MOI (avant / après)
const essayable = a => a && ["cadre", "bulle", "nom", "visage", "fond", "theme", "photo", "emo", "pack", "plus"].includes(a.kind) && !(a.kind === "theme" && a.id === "nuit") && !(a.kind === "fond" && !a.obj) && !(a.kind === "emo" && !a.obj);
// ce que l'article change sur moi ; tout le reste reste comme je suis
function change(a) {
  const k = a.kind; if (k === "pack") { const o = {}; for (const [x] of a.contenu) { const m = /^(theme|fond|cadre|bulle|badge)_(.+)$/.exec(x); if (m) o[m[1]] = m[2]; } return o; }      // v363 (Louis : « je n'ai pas le fond d'écran Aube des pionniers ») : tout ce que le pack contient, pas une liste à part
  if (k === "plus") return { theme: "astral", cadre: "plus", bulle: "plus", nom: "or", plus: true };
  return { [k]: a.id };
}
function calque(z, s, k) {      // ma fiche (et une conversation si l'article s'y voit), dans un style donné ; ce qui change est au milieu, sous la poignée
  const v = B.vitDe(sess ? sess.id : "") || {}, bd = (v.badges || []).slice(); if (s.badge && !bd.includes(s.badge)) bd.push(s.badge); const tout = ["theme", "pack", "plus"].includes(k);
  z.dataset.theme = s.theme; z.classList.toggle("es-gros", ["cadre", "visage", "fond"].includes(k)); z.classList.toggle("es-nom", k === "nom");
  z.innerHTML = '<div class="es-ba"></div><div class="es-co"><div class="es-id"><span class="n"><span' + (s.nom ? ' class="nm nm-' + s.nom + '"' : "") + ">" + vEsc(myName()) + "</span><span class=\"es-bd\">" + B.badgesHtml({ plus: s.plus || v.plus, badges: bd }) + "</span></span><small>" + (myLevel ? "Niveau " + myLevel : "Aventurier") + "</small></div>"
    + (tout || k === "bulle" ? '<div class="msg">On se retrouve au hall ce soir ?</div><div class="msg me' + (s.bulle ? " bul-" + s.bulle : "") + '">J\'arrive ! Garde-moi une place.</div>' : "") + (tout ? '<span class="es-b">Envoyer</span>' : "") + "</div>";
  const expression = w => { const im = w.querySelector("img"); if (im && s.visage !== undefined) { const t = NE("span", "", B.avPose(s.visage || "")).querySelector("img"); if (t) { im.src = t.src; if (t.dataset.vz) im.dataset.vz = t.dataset.vz; } } };
  const av = photo({ code: A.encode(look), fond: s.fond }, expression); delete av.dataset.cad; if (s.cadre) av.dataset.cad = s.cadre; z.querySelector(".es-co").prepend(av); expression(av);
  if (bannierePhoto) z.querySelector(".es-ba").style.backgroundImage = "url('" + bannierePhoto + "')";
}
let bannierePhoto = null;
const REPOS = { visage: 25, emo: 25 };      // une expression ou un émoji se regarde en entier ; le reste se compare moitié-moitié
function poignee(z, repos) {      // la poignée suit le doigt, reste où on la laisse, et se règle aussi aux flèches
  let x = 50; const pose = v => { x = Math.max(0, Math.min(100, v)); z.style.setProperty("--x", x + "%"); z.setAttribute("aria-valuenow", String(Math.round(x))); const [g, d] = z.querySelectorAll(".es-e"); g.style.opacity = x < 24 ? 0 : 1; d.style.opacity = x > 76 ? 0 : 1; };
  z.tabIndex = 0; z.setAttribute("role", "slider"); z.setAttribute("aria-label", "Avant et après : glisse pour comparer"); z.setAttribute("aria-valuemin", "0"); z.setAttribute("aria-valuemax", "100");
  let tient = false, raf = 0; const suit = e => { const r = z.getBoundingClientRect(); pose((e.clientX - r.left) / r.width * 100); };
  z.addEventListener("pointerdown", e => { e.stopPropagation(); cancelAnimationFrame(raf); tient = true; try { z.setPointerCapture(e.pointerId); } catch (x) {} suit(e); });
  z.addEventListener("pointermove", e => { if (tient) { e.stopPropagation(); suit(e); } }); for (const t of ["pointerup", "pointercancel"]) z.addEventListener(t, () => { tient = false; });
  z.addEventListener("keydown", e => { const d = { ArrowLeft: -5, ArrowRight: 5 }[e.key]; if (d) { e.preventDefault(); pose(x + d); } });
  if (reduit.matches) { pose(repos); return; }
  pose(92); const d0 = performance.now() + 260, tour = t => { const u = Math.max(0, Math.min(1, (t - d0) / 640)), k = 1 - Math.pow(1 - u, 3); pose(92 - (92 - repos) * k); if (u < 1) raf = requestAnimationFrame(tour); }; raf = requestAnimationFrame(tour);      // elle s'écarte une fois : on comprend qu'elle bouge
}
async function ouvrirEssai(a) {
  const kind = a.kind, id = a.id; fermerArticle(); const f = feuille("esSheet", "Essayer sur moi", { ferme: () => B.stopEcoute() }); f.in.innerHTML = "";
  const z = NE("div", "es", '<div class="es-c"></div><div class="es-c"></div><span class="es-p"></span><span class="es-e g">Avant</span><span class="es-e d">Après</span>'), [apres, avant] = z.querySelectorAll(".es-c");
  const eu = { theme: themeActuel, cadre: (B.monStyle("cadre") || "").slice(6), bulle: (B.monStyle("bulle") || "").slice(6), nom: (B.monStyle("nom") || "").slice(4), fond: monFond() }; let note = "Fais glisser la poignée pour comparer.";
  if (kind === "photo") {
    const p = await maPhoto(); const essais = a.contenu ? [["photo_cadre_or", "photo_filtre_crepuscule"], ["photo_cadre_polaroid", "photo_filtre_givre"], ["photo_cadre_vitrail", "photo_filtre_nuit"]] : [[a.obj.startsWith("photo_cadre") ? a.obj : "", a.obj.startsWith("photo_filtre") ? a.obj : ""]];
    const montre = ([c, l]) => { apres.innerHTML = avant.innerHTML = ""; const x = NE("canvas", "es-ph"), y = NE("canvas", "es-ph dans"); B.rendrePhoto(x, p.im, c, l, 900); B.rendrePhoto(y, p.im, "", "", 900); apres.append(x); avant.append(y); };
    montre(essais[0]); f.in.append(z); note = p.mienne ? "Sur ta dernière photo du jeu." : "Sur une image du jeu. Tes propres photos arrivent ici quand tu les envoies depuis l'Album.";
    if (essais.length > 1) { const r = NE("div", "seg a2-seg3"); essais.forEach((e, i) => { const b = NE("button"); b.type = "button"; b.textContent = ["Or", "Polaroïd", "Vitrail"][i]; b.setAttribute("aria-selected", String(!i)); b.onclick = () => { r.querySelectorAll("button").forEach((q, j) => q.setAttribute("aria-selected", String(i === j))); montre(e); }; r.append(b); }); f.in.append(r); }
  } else if (kind === "emo") {
    const s = '<div class="es-scene"><img alt=""></div>'; apres.innerHTML = s; avant.innerHTML = s; const e = NE("span", "es-emo"); apres.firstChild.append(e); f.in.append(z); note = "En jeu, l'émoji choisi apparaît au-dessus de ta tête, trois secondes.";
    const r = NE("div", "es-choix"); r.setAttribute("role", "radiogroup"); r.setAttribute("aria-label", "Les émojis du lot"); const choisir = (x, b) => { e.textContent = x; r.querySelectorAll("button").forEach(q => q.setAttribute("aria-checked", String(q === b))); if (b && !reduit.matches) try { e.animate([{ transform: "translateX(-50%) scale(.4)", opacity: 0 }, { transform: "translateX(-50%) scale(1)", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.2,.9,.25,1.200)" }); } catch (y) {} };
    a.e.forEach(x => { const b = NE("button", "", x); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("aria-label", "Émoji " + x); b.onclick = () => choisir(x, b); r.append(b); }); f.in.append(r); choisir(a.e[0]); r.firstChild.setAttribute("aria-checked", "true");
    monCorps().then(c => { if (c) { const u = c.toDataURL(); z.querySelectorAll("img").forEach(i => { i.src = u; }); } }).catch(() => {});
  } else { const plus = change(a); z.classList.toggle("es-ciel", !!plus.theme); calque(avant, eu, kind); calque(apres, Object.assign({}, eu, plus), kind); z.style.setProperty("--py", "31px"); f.in.append(z);
    const ta = avant.dataset.theme, tp = apres.dataset.theme; if (window.fx241 && fx241.vue) { if (ta === tp) fx241.vue(apres, tp, { copie: avant }); else { fx241.vue(apres, tp); fx241.vue(avant, ta); } }
    if (monProfil.banniere && !bannierePhoto) signer([monProfil.banniere]).then(([u]) => { if (u) { bannierePhoto = u; z.querySelectorAll(".es-ba").forEach(b => { b.style.backgroundImage = "url('" + u + "')"; }); } }).catch(() => {}); }
  poignee(z, REPOS[kind] || 50); f.e.textContent = note;
  const retour = p => btn(p ? "Revenir à l'article" : "Retour", p, () => { fermer("esSheet"); ouvrirArticle(kind, id); });
  if (kind === "pack" && B.etatArticle(a).own) { if (B.packMis(a)) boutons(f, retour(true)); else boutons(f, retour(false), btn("Tout mettre", true, async () => { fermer("esSheet"); await B.mettrePack(a); })); }      // v363
  else if (B.etatArticle(a).own && METTRE[kind] && kind !== "pack" && kind !== "photo") boutons(f, retour(false), btn(METTRE[kind], true, () => { fermer("esSheet"); utiliser(a); }));
  else if (sess && achatsOk && a.obj && a.prix && !a.eur && !a.don && !a.passe && !a.soon && solde() != null) {      // v311 : l'acheter depuis l'essai, avec une vraie question avant de payer
    const so = solde(), q = "Acheter « " + a.nom + " » pour " + fmtL(a.prix) + " Lumes ?";
    if (so < a.prix) { f.e.textContent = "Il coûte " + fmtL(a.prix) + " Lumes, il t'en manque " + fmtL(a.prix - so) + "."; boutons(f, retour(true)); }
    else { f.e.textContent = "Il te plaît ? " + fmtL(a.prix) + " Lumes."; boutons(f, retour(false), btn("L'acheter", true, () => { fermer("esSheet"); ouvrirArticle(kind, id); sheetEtape = 1; remplirSheet(); $("mSNom").textContent = q; })); }
  } else boutons(f, retour(true));
}
async function maPhoto() {      // ma dernière photo du jeu ; sinon un lieu d'Aether
  try { const r = await sb("POST", "/storage/v1/object/list/photos", { prefix: sess.id + "/", limit: 1, offset: 0, sortBy: { column: "name", order: "desc" } }), l = r.ok && Array.isArray(r.data) ? r.data.filter(x => x && x.name && /\.jpg$/i.test(x.name)) : []; if (l.length) { const [u] = await signer([sess.id + "/" + l[0].name]); if (u) { const q = await fetch(u); if (q.ok) return { im: await createImageBitmap(await q.blob()), mienne: true }; } } } catch (e) {}
  return { im: await image("lieux/partage.jpg?v=2f11e231"), mienne: false };
}

// ================================================================================================ 5. PAYER PAR CARTE, APPLE PAY OU GOOGLE PAY
// La page de paiement est celle de Stripe : aucune carte n'est saisie ici. Le prix est celui du serveur. L'article arrive quand Stripe confirme.
// ----- 5 bis. GOOGLE PAY OU APPLE PAY DANS LA FICHE (v304)
// Le vrai bouton de Google ou d'Apple, dessiné par Stripe (Express Checkout Element) pour une page de paiement « intégrée » : même prix du serveur, même
// webhook, même livraison, même remboursement que la page de Stripe, qui reste là pour la carte et en secours.
// Clé PUBLIABLE de Stripe (pk_…, faite pour être vue). Vide : pas de bouton, l'appli fait exactement comme avant. Jamais de clé sk_, rk_ ou whsec_ ici.
const STRIPE_PK = "pk_live_51UpvrnRHbT00Kwx0RPgtn2hiyGLJ21HCaBGGuIN4Lx4BAcXNCGNSzKnRrnTeJf6bJkIj0Z78giIolKrrwm8dmYN300YclofCXw";
const STRIPE_PK_ESSAI = "";      // la clé publiable de TEST (pk_test_…), pour l'interrupteur sur « Essai ». Vide : pas de bouton rapide en essai, la page de Stripe seulement
const gpCles = { reel: /^pk_live_\w{8,}$/.test(STRIPE_PK) ? STRIPE_PK : "", essai: /^pk_test_\w{8,}$/.test(STRIPE_PK_ESSAI) ? STRIPE_PK_ESSAI : "" };      // c'est le serveur qui dit de quel mode est un paiement
const gpOuvert = () => !!(gpCles.reel || gpCles.essai) && Date.now() > gpSans;
const APPLE = !!window.ApplePaySession;      // sur un appareil Apple : Apple Pay ; ailleurs : Google Pay
const gpStripe = {};
let gpSans = 0, gpSdk = null, gp = null;      // gpSans : pas de bouton possible ici, on ne redemande pas avant dix minutes ; gp : la zone affichée
const gpPrets = {};      // les paiements déjà préparés (25 min) : décocher, recocher ou rouvrir la fiche n'en refait pas un
function gpCharger() {      // Stripe.js, toujours pris chez Stripe (c'est exigé), et seulement quand une fiche en euros est ouverte
  return gpSdk || (gpSdk = new Promise((oui, non) => {
    const s = NE("script"), t = setTimeout(() => non(new Error("délai")), 15000); s.src = "https://js.stripe.com/endive/stripe.js"; s.async = true;
    s.onload = () => { clearTimeout(t); window.Stripe ? oui(window.Stripe) : non(new Error("vide")); }; s.onerror = () => { clearTimeout(t); s.remove(); non(new Error("réseau")); }; document.head.append(s);
  }).catch(e => { gpSdk = null; throw e; }));
}
const gpSombre = () => { const m = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim().match(/^#(..)(..)(..)/); return !m || parseInt(m[1], 16) * .3 + parseInt(m[2], 16) * .59 + parseInt(m[3], 16) * .11 < 128; };
const gpTient = () => !!(gp && gp.lieu === "article" && gp.vit && ouvert("carte") && (etatAccord.test || !sheetArt || !B.etatArticle(sheetArt).own));      // tant que le bouton est là, la fiche ne se redessine pas dessous
function gpFin(lieu) { const g = gp; if (!g || g.lieu !== lieu) return; gp = null; g.finir(); }
function gpInterrupteur() {      // « Payer par carte » refermé par Louis pendant qu'une fiche est ouverte : le bouton s'en va
  if (!gp || gp.pris || ouvert("carte")) return; const l = gp.lieu; gpFin(l); if (l === "article") { if (sheetArt) remplirSheet(); } else etapeCadeau();
}
// o : cle, objet, ami, prix, note (où écrire), bouton (« Payer… »), dessous() (la phrase habituelle), repos() (la même, ou le message d'erreur à garder), mois, coche(), session(), avant(), occupe(), ferme()
function gpZone(lieu, devant, o) {
  gpFin(lieu); if (!gpOuvert()) return null;
  const z = NE("div", "a2-gp", '<div class="a2-att"><span class="bq-spin" aria-hidden="true"></span>Un instant…</div><div class="a2-prix a2-gp-t"><span>' + (o.abo ? "Aujourd'hui, puis chaque mois" : "Total") + '</span><b></b></div><div class="a2-gp-b"></div>'), b = z.querySelector(".a2-gp-b"), prixTexte = o.bouton.textContent;
  z.hidden = true; z.setAttribute("role", "group"); z.setAttribute("aria-label", "Paiement rapide"); devant.before(z); z.addEventListener("pointerdown", e => e.stopPropagation());
  let el = null, actions = null, S = null, tour = 0, fini = false, t1 = 0, t2 = 0, moyens = null;
  const dit = t => { if (gp === g) o.note.textContent = t; else if (t) toast(t); };
  const g = { lieu, vit: false, pris: false };
  const jeter = () => { clearTimeout(t1); clearTimeout(t2); if (el) try { el.destroy(); } catch (e) {} el = actions = moyens = null; b.innerHTML = ""; z.classList.remove("pret"); };
  const range = () => { tour++; jeter(); g.vit = false; z.hidden = true; o.bouton.textContent = prixTexte; o.bouton.classList.add("primary"); o.bouton.classList.remove("a2-carte"); };      // rien de vide à l'écran : « Payer » redevient le bouton d'avant
  const montrer = () => {
    if (!moyens || !actions || z.classList.contains("pret")) return; clearTimeout(t1); z.classList.add("pret"); o.bouton.textContent = "Payer par carte"; o.bouton.classList.remove("primary"); o.bouton.classList.add("a2-carte");
    if (o.repos() === o.dessous()) dit(o.mois + moyens + " s'ouvre ici. La carte se tape sur la page sécurisée de Stripe."); try { z.scrollIntoView({ block: "nearest" }); } catch (e) {}
  };
  async function lancer(encore) {
    const n = ++tour, moi = () => !fini && n === tour; g.vit = true; z.hidden = false; z.classList.remove("pret");
    try {
      const Stripe = await gpCharger(); if (!moi()) return;
      const c = gpPrets[o.cle]; S = c && c.prix === o.prix && Date.now() - c.t < 15e5 ? c : null;
      if (!S) {
        const r = await o.session(); if (!r.d) { if (moi()) { range(); if (!r.silence) dit(r.x); } return; }
        const k = /^cs_(test|live)_/.exec(r.d.secret || ""), mode = k && (k[1] === "live" ? "reel" : "essai"), cle = mode && mode === r.d.mode && gpCles[mode];
        if (!cle) { console.warn("[paiement] " + (k ? "pas de clé publiable pour le mode « " + mode + " »" : "la fonction « payer » en ligne ne connaît pas encore ce bouton")); gpSans = Date.now() + 6e5; if (moi()) { range(); dit(o.repos()); } return; }
        S = gpPrets[o.cle] = { id: r.d.paiement, secret: r.d.secret, cle, cadeau: r.cadeau, prix: o.prix, t: Date.now() }; if (!moi()) return;
      }
      t1 = setTimeout(() => { if (moi() && !z.classList.contains("pret")) { range(); dit(o.repos()); } }, 12000);
      const stripe = gpStripe[S.cle] || (gpStripe[S.cle] = Stripe(S.cle, { locale: "fr" })), sombre = gpSombre(), co = stripe.initCheckoutElementsSdk({ clientSecret: S.secret, elementsOptions: { appearance: { theme: sombre ? "night" : "stripe", variables: { borderRadius: "25px" } } } });
      el = co.createExpressCheckoutElement({ buttonHeight: 50, buttonTheme: { applePay: sombre ? "white" : "black", googlePay: sombre ? "white" : "black" }, buttonType: o.abo ? { applePay: "subscribe", googlePay: "subscribe" } : { applePay: "buy", googlePay: "buy" }, layout: { maxColumns: 1, overflow: "never" }, paymentMethods: APPLE ? { applePay: "always", googlePay: "auto" } : { applePay: "auto", googlePay: "always" } });
      el.on("availablepaymentmethodschange", e => {
        if (!moi()) return; const m = e && e.paymentMethods, la = k => !!(m && m[k] && m[k].available !== false), l = [["applePay", "Apple Pay"], ["googlePay", "Google Pay"]].filter(x => la(x[0])).map(x => x[1]);
        if (l.length) { moyens = l.join(" ou "); montrer(); } else if (!g.pris) { gpSans = Date.now() + 6e5; range(); dit(o.repos()); }
      });
      el.on("loaderror", () => { if (moi() && !g.pris) { range(); dit(o.repos()); } });
      el.on("cancel", () => { if (moi() && !g.pris) dit("Tu as fermé le paiement. Rien n'a été payé."); });      // Stripe peut aussi le dire juste après un paiement accepté : on ne l'écoute plus à ce moment-là
      el.on("confirm", confirmer); el.mount(b);
      const L = await co.loadActions(); if (!moi()) return;
      if (L.type !== "success") { delete gpPrets[o.cle]; jeter(); if (!encore) return lancer(true); range(); dit(o.repos()); return; }
      const total = L.actions.getSession().total.total;      // Stripe demande que SON total soit affiché ; s'il n'est pas celui de l'appli, on ne laisse pas payer
      if (total.minorUnitsAmount !== Math.round(o.prix * 100)) { delete gpPrets[o.cle]; range(); dit("Le prix a changé : rouvre la fiche de l'article."); return; }
      z.querySelector(".a2-gp-t b").textContent = total.amount; actions = L.actions;
      t2 = setTimeout(() => { if (moi() && !g.pris) { jeter(); delete gpPrets[o.cle]; if (o.coche()) lancer(); else range(); } }, Math.max(1000, S.t + 18e5 - Date.now()));      // Stripe ferme ce paiement au bout de 35 min : on en prépare un neuf avant
      montrer();
    } catch (e) { console.warn("[paiement]", e && e.message); if (moi()) { range(); dit(o.repos()); } }
  }
  async function confirmer(ev) {
    const echec = () => { try { ev.paymentFailed({ reason: "fail" }); } catch (e) {} };
    if (g.pris) return; if (fini || !actions || !o.coche()) { echec(); return; }
    if (navigator.onLine === false) { echec(); dit(RESEAU + " Rien n'a été payé."); return; }
    g.pris = true; g.vit = true; g.bloque(true); o.occupe(true); dit("Paiement en cours…"); const s = S, avant = load("am_paiement") || "";
    const rendre = t => { g.pris = false; g.bloque(false); o.occupe(false); dit(t); if (fini) jeter(), z.remove(); };
    if (o.avant) { const x = await o.avant(s); if (x) { echec(); rendre(x); return; } }
    store("am_paiement", JSON.stringify({ id: s.id, objet: o.objet, cadeau: s.cadeau || null, ami: o.ami || null, abo: !!o.abo, t: Date.now() }));      // si la banque emmène ailleurs, ou si l'appli se ferme, elle saura reprendre
    let r = null; try { r = await actions.confirm({ expressCheckoutConfirmEvent: ev, redirect: "if_required" }); } catch (e) { console.warn("[paiement]", e && e.message); }
    if (r && r.type === "error") {      // refusé… sauf si le serveur sait déjà qu'il est payé, ou si on ne peut pas lui demander
      const q = await appel("paiement_etat", { p_id: s.id }), etat = q.ok && q.data ? q.data.etat : "";
      if (etat === "cree" || etat === "echec" || etat === "expire") { if (etat !== "cree") delete gpPrets[o.cle]; store("am_paiement", avant); vibre(30); rendre("Paiement refusé. Rien n'a été payé. Essaie une autre carte, ou « Payer par carte »."); return; }
    }
    delete gpPrets[o.cle]; o.occupe(false); g.pris = false; if (gp === g) o.ferme(); else g.finir(); if (!(py && py.p.id === s.id)) retourPaiement(s.id, false);      // comme au retour de la page de Stripe : on attend la livraison
  }
  Object.assign(g, {
    montre(on) { if (g.pris) return; if (on) { if (!g.vit) lancer(); else z.hidden = false; } else if (z.classList.contains("pret")) { z.hidden = true; o.bouton.textContent = prixTexte; o.bouton.classList.add("primary"); o.bouton.classList.remove("a2-carte"); dit(o.dessous()); } else range();
      if (on && z.classList.contains("pret")) { z.classList.remove("pret"); montrer(); } },
    bloque(on) { z.classList.toggle("pris", on); z.inert = on; },
    finir() { fini = true; if (g.pris) { z.hidden = false; return; } tour++; jeter(); z.remove(); }      // en plein paiement, le bouton de Stripe doit rester en place jusqu'à la réponse
  });
  gpCharger().catch(() => {}); return gp = g;
}
let accordObj = null;
function coche(etat, cadeau, apres, mois) {
  const l = NE("label", "a2-coche", '<input type="checkbox"><span>' + (mois ? "Je m'abonne à Aether+ et je veux l'accès tout de suite : je renonce au délai de 14 jours pour changer d'avis. Je peux arrêter l'abonnement quand je veux." : (cadeau ? "Je veux que le cadeau parte tout de suite." : "Je veux mon article tout de suite.") + " Une fois livré, je ne peux plus changer d'avis : je renonce au délai de 14 jours.") + "<small>Moins de 18 ans ? Demande d'abord l'accord d'un parent.</small></span>");
  const i = l.querySelector("input"); i.checked = !!etat.accord; i.onchange = () => { etat.accord = i.checked; etat.manque = false; etat.msg = ""; l.classList.remove("manque"); if (apres) apres(i.checked); }; l.addEventListener("pointerdown", e => e.stopPropagation()); return l;      // la fiche d'article capture le geste : sans ça, un clic de souris n'atteint pas la case
}
function manque(l, e, etat, redessin) { etat.manque = true; l.classList.add("manque"); e.textContent = "Coche la case avant de payer."; if (redessin) return; vibre(20); try { l.scrollIntoView({ block: "nearest" }); } catch (x) {} }
const etatAccord = { accord: false, manque: false, occupe: false, msg: "", test: false, rythme: "mois", sur: false, plus: false }, neufAccord = () => Object.assign(etatAccord, { accord: false, manque: false, occupe: false, msg: "", test: false, rythme: "mois", sur: false, plus: false });      // la fiche se redessine toute seule (chaque minute) : ce qui s'y passe est gardé ici
const _fermerArticle = fermerArticle; fermerArticle = function () { gpFin("article"); accordObj = null; neufAccord(); return _fermerArticle.apply(this, arguments); };      // la case se recoche à chaque achat
// ----- v354 (Louis, 02/01 : « oui fait ça mais avec Google Pay et Apple Pay comme on avait fait ») : Aether+ par carte, renouvelé tout seul chaque mois. Le serveur dit si c'est ouvert et où en est le
// joueur (mon_abonnement) ; tant que ce n'est pas ouvert, rien ne change à l'écran. Arrêter prend deux touches, au même endroit que s'abonner.
let abo = null, aboT = 0, aboEn = null;
function lireAbo(force) {
  if (!sess) { abo = null; return Promise.resolve(null); } if (!force && abo && Date.now() - aboT < 6e4) return Promise.resolve(abo); if (aboEn) return aboEn;
  return aboEn = (async () => { const avant = JSON.stringify(abo), r = await appel("mon_abonnement"); abo = r.ok && r.data && typeof r.data === "object" ? r.data : abo || { ouvert: false }; aboT = Date.now(); aboEn = null;
    if (JSON.stringify(abo) !== avant && sheetArt && sheetArt.obj === "aether_plus" && !etatAccord.occupe && !gpTient()) remplirSheet(); return abo; })();
}
const jourAbo = d => d ? new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }) : "", aboEnCours = () => !!(abo && ["actif", "impaye", "arret"].includes(abo.etat));
async function gesteAbo(quoi) {      // { d } ou { x : le message }
  try {
    if (Date.now() > sess.exp) await refreshSess(); if (!sess) return { x: "Reconnecte-toi, puis réessaie. Rien n'a changé." };
    const r = await fetch(SB_URL + "/functions/v1/payer", { method: "POST", signal: delai(25000), headers: { apikey: SB_KEY, authorization: "Bearer " + sess.access, "content-type": "application/json" }, body: JSON.stringify({ [quoi]: true }) }), d = await r.json().catch(() => null);
    return r.ok && d && d.ok ? { d } : { x: d && typeof d.message === "string" && d.code == null ? d.message : "Impossible pour le moment. Rien n'a changé." };
  } catch (e) { return { x: RESEAU + " Rien n'a changé." }; }
}
function ficheAbo(box, fermerB, etat) {      // déjà abonné : où il en est, et de quoi arrêter ou reprendre
  const fin = jourAbo(abo.fin), z = NE("div", "a2-abo"), prix = eur((abo.centimes || 399) / 100), arret = abo.etat === "arret";
  const [t, p] = arret ? ["Ton abonnement s'arrête le " + fin, "Plus rien ne sera débité. D'ici là, tout reste ouvert."] : abo.etat === "impaye" ? ["Ta banque a refusé le paiement", "Stripe réessaie tout seul dans les prochains jours. Vérifie ta carte, ou arrête l'abonnement : plus rien ne sera débité."]
    : ["Tu es abonné", prix + (fin ? " seront pris sur ta carte le " + fin + ", puis chaque mois." : " par mois, pris sur ta carte.") + " Tu l'arrêtes quand tu veux."];
  z.innerHTML = "<b>" + vEsc(t) + "</b><p>" + vEsc(p) + "</p>"; const r0 = $("bqRiche"); r0.insertBefore(z, r0.children[1] || null);
  const b = btn(arret ? "Reprendre l'abonnement" : etatAccord.sur ? "Oui, arrêter" : "Arrêter l'abonnement", arret, async () => {
    if (!arret && !etatAccord.sur) { etatAccord.sur = true; etatAccord.msg = abo.etat === "impaye" ? "Il s'arrête tout de suite. Tu confirmes ?" : "Plus rien ne sera débité, et tout reste ouvert jusqu'au " + fin + ". Tu confirmes ?"; remplirSheet(); return; }
    box.querySelectorAll("button").forEach(x => { x.disabled = true; }); etat.textContent = "Un instant…"; etatAccord.occupe = true; const r = await gesteAbo(arret ? "reprendre" : "arreter"); etatAccord.occupe = false; etatAccord.sur = false; if (r.d) { vibre(14); etatAccord.msg = ""; toast(arret ? "Ton abonnement continue" : "Abonnement arrêté"); await lireAbo(true); } else etatAccord.msg = r.x;
    if (sheetArt && sheetArt.obj === "aether_plus") remplirSheet();
  });
  box.append(fermerB, b); etat.textContent = etatAccord.msg || (arret ? "Reprendre ne débite rien aujourd'hui." : "Payé par carte, sur la page sécurisée de Stripe.");
}
// la fiche d'Aether+ quand le mois est déjà ouvert : gérer l'abonnement, ou s'abonner à la suite ; faux : rien à ajouter
window.a2Abo = function (a, box, etat) {
  if (!ouvert("carte")) return false; lireAbo(); const f = () => btn("Fermer", false, fermerArticle); if (aboEnCours()) { if (accordObj !== a.obj) { neufAccord(); accordObj = a.obj; } ficheAbo(box, f(), etat); return true; }
  if (!abo || !abo.ouvert) return false; if (etatAccord.plus && accordObj === a.obj) return window.a2Carte(a, box, f(), etat);
  box.append(f(), btn("S'abonner", true, () => { neufAccord(); accordObj = a.obj; etatAccord.plus = true; remplirSheet(); })); etat.textContent = "Ton mois est payé. Abonné sur Ko-fi ? C'est là-bas que tu l'arrêtes. Par carte, chaque mois s'ajoute tout seul à la suite."; return true;
};
window.a2Carte = function (a, box, fermerB, etat, kofi) {      // appelée par la fiche d'un article en euros ; faux : la carte n'est pas ouverte, Ko-fi comme avant
  if (!ouvert("carte") || !B.srv(a.obj)) return false;
  if (accordObj !== a.obj) { const t = etatAccord.test; neufAccord(); etatAccord.test = t; accordObj = a.obj; }
  let mensuel = false;
  if (a.mensuel) { lireAbo(); if (aboEnCours()) { ficheAbo(box, fermerB, etat); return true; } mensuel = !!(abo && abo.ouvert) && etatAccord.rythme === "mois"; }
  if (a.mensuel && abo && abo.ouvert) {      // le rythme : chaque mois, ou un seul
    const z = NE("div", "a2-rythme"); z.setAttribute("role", "radiogroup"); z.setAttribute("aria-label", "Rythme du paiement");
    for (const [k, n, q] of [["mois", "Chaque mois", eur(B.prixDe(a)) + " par mois, renouvelé tout seul. Sans engagement : tu l'arrêtes ici quand tu veux."], ["un", "Un seul mois", eur(B.prixDe(a)) + " une fois. Il ne se renouvelle pas."]]) {
      const c = NE("button", "", "<i aria-hidden=\"true\"></i><span><b>" + n + "</b><small>" + q + "</small></span>"); c.type = "button"; c.setAttribute("role", "radio"); c.setAttribute("aria-checked", String(etatAccord.rythme === k)); c.addEventListener("pointerdown", e => e.stopPropagation());
      c.onclick = () => { if (etatAccord.rythme === k || etatAccord.occupe) return; gpFin("article"); Object.assign(etatAccord, { rythme: k, accord: false, manque: false, msg: "" }); remplirSheet(); }; z.append(c);
    }
    $("bqRiche").append(z);
  }
  const l = coche(etatAccord, false, on => { if (g) g.montre(on); }, mensuel), r = $("bqRiche"); r.append(l);
  const p = btn(mensuel ? "S'abonner : " + eur(B.prixDe(a)) + "/mois" : "Payer " + eur(B.prixDe(a)), true, async () => {
    if (!etatAccord.accord) { manque(l, etat, etatAccord); return; }
    box.querySelectorAll("button").forEach(b => { b.disabled = true; }); if (g) g.bloque(true); etat.textContent = "Ouverture de la page de paiement…"; etatAccord.occupe = true; etatAccord.msg = "";
    const x = await payerCarte({ objet: a.obj, abonnement: mensuel }); if (accordObj !== a.obj) return; if (!x) await attendre(5000);      // la page de Stripe s'ouvre ; si l'appli reste derrière elle, la fiche redevient utilisable
    etatAccord.occupe = false; etatAccord.msg = x || ""; if (accordObj === a.obj && sheetArt) { gpFin("article"); remplirSheet(); }
  });
  box.append(fermerB, p); const mois = mensuel ? eur(B.prixDe(a)) + " aujourd'hui, puis chaque mois jusqu'à ce que tu l'arrêtes. " : a.mensuel ? "Un mois, payé une fois : il ne se renouvelle pas tout seul. " : "", dessous = () => mois + (a.mensuel ? "Carte, Apple Pay ou Google Pay." : "Carte, Apple Pay ou Google Pay, sur la page sécurisée de Stripe.");
  const g = gpZone("article", box, { cle: "a:" + a.obj + (mensuel ? ":mois" : ""), objet: a.obj, abo: mensuel, prix: B.prixDe(a), note: etat, bouton: p, dessous, repos: () => etatAccord.msg || dessous(), mois, coche: () => etatAccord.accord, session: () => demandePayer({ objet: a.obj, abonnement: mensuel }, true),
    occupe: on => { etatAccord.occupe = on; box.querySelectorAll("button").forEach(b => { b.disabled = on; }); l.querySelector("input").disabled = on; }, ferme: () => { if (sheetArt && accordObj === a.obj) fermerArticle(); } });
  etat.textContent = etatAccord.msg || dessous(); if (g && etatAccord.accord) g.montre(true); if (etatAccord.manque) manque(l, etat, etatAccord, true); return true;
};
// une fonction du serveur pas encore mise en ligne répond sans les en-têtes attendus : pour le téléphone, c'est la même erreur qu'une coupure. On demande donc
// au serveur une petite chose qui marche toujours : s'il répond, le réseau va bien.
const delai = ms => { const a = new AbortController(); setTimeout(() => a.abort(), ms); return a.signal; };
async function reseauMarche() { if (navigator.onLine === false) return false; try { await fetch(SB_URL + "/rest/v1/reglages?select=cle&limit=1", { headers: { apikey: SB_KEY }, cache: "no-store", signal: delai(8000) }); return true; } catch (e) { return false; } }
const pasBranche = () => "Le paiement par carte n'est pas encore branché. Rien n'a été payé.";
// la question à la fonction « payer » : { d } si c'est prêt, sinon { x : le message, silence : rien à dire pour le bouton rapide (la page de Stripe reste là) }
async function demandePayer(q, integre) {
  let r, d;
  try {
    if (Date.now() > sess.exp) await refreshSess(); if (!sess) return { x: "Reconnecte-toi, puis réessaie. Rien n'a été payé." };
    r = await fetch(SB_URL + "/functions/v1/payer", { method: "POST", signal: delai(25000), headers: { apikey: SB_KEY, authorization: "Bearer " + sess.access, "content-type": "application/json" }, body: JSON.stringify(Object.assign(q.abonnement ? { abonnement: true, accord: true } : { objet: q.cadeau ? null : q.objet, cadeau: q.cadeau || null, accord: true }, integre ? { integre: true } : null)) }); d = await r.json().catch(() => null);
  } catch (e) { return await reseauMarche() ? { x: pasBranche(), silence: true } : { x: RESEAU + " Rien n'a été payé." }; }
  if (r.ok && d && (integre ? d.secret || d.url : /^https:\/\//.test(d.url || ""))) return { d };
  const m = d && typeof d.message === "string" ? d.message : "", silence = r.status >= 402; if (r.status === 404 || /pas encore branché/.test(m) || (d && /^BOOT_ERROR$/.test(d.code))) return { x: pasBranche(), silence: true };
  return { x: m && d.code == null ? m : "La page de paiement ne s'ouvre pas pour le moment. Rien n'a été payé.", silence };      // avec un « code », c'est Supabase qui parle (en anglais), pas nous
}
async function payerCarte(q) {      // ouvre la page de Stripe ; rend un message si ça n'a pas marché
  const { d, x } = await demandePayer(q, false); if (!d) return x;
  store("am_paiement", JSON.stringify({ id: d.paiement, objet: q.objet, cadeau: q.cadeau || null, ami: q.ami || null, abo: !!q.abonnement, t: Date.now() })); location.assign(d.url); return null;
}
const paiementGarde = () => { try { const p = JSON.parse(load("am_paiement") || "null"); return p && p.id && Date.now() - p.t < 864e5 ? p : null; } catch (e) { return null; } };
let py = null;
async function retourPaiement(id, annule) {
  const g = paiementGarde(), p = g && g.id === id ? g : { id };
  if (!sess) {      // revenu dans un autre navigateur que l'appli : rien à perdre, l'article est déjà en route
    let o = $("ivPage"); if (o) o.hidden = true; o = NE("div", "dm"); o.id = "pyRetour"; o.innerHTML = '<div class="dm-in" style="justify-content:center"><div class="card"><h2>' + (annule ? "Rien n'a été payé" : "Merci !") + '</h2><p class="a2-p">' + (annule ? "Tu peux fermer cette page et revenir dans l'appli Aether." : "Ton paiement est bien parti. Ferme cette page et reviens dans l'appli Aether : ton article y arrive tout seul.") + "</p></div></div>"; o.style.zIndex = 65; document.body.append(o); return;
  }
  const f = feuille("pySheet", "Ton paiement", { ferme: () => { py = null; } }), moi = py = { p }; f.in.innerHTML = ""; const art = p.objet ? nomDe(p.objet) : "Ton article";
  const dit = (titre, texte, ...b) => { if (py !== moi) return; f.t.textContent = titre; f.in.innerHTML = ""; f.in.append(NE("p", "a2-p", texte)); boutons(f, ...b); }, ok = t => btn(t || "Fermer", true, () => fermer("pySheet"));
  f.in.append(NE("div", "a2-att", '<span class="bq-spin" aria-hidden="true"></span>' + (annule ? "Vérification…" : "Stripe confirme ton paiement…"))); boutons(f);
  for (let n = 0; n < (annule ? 1 : 30); n++) {
    const r = await appel("paiement_etat", { p_id: id }), d = r.ok && r.data ? r.data : {}; if (py !== moi) return; const o = d.objet || p.objet, nom = o ? nomDe(o) : art;
    if (d.etat === "paye") {
      store("am_paiement", ""); vibre([20, 60, 30]); B.tinter([[76, 0], [80, .09], [83, .18], [88, .27, .18]]); await Promise.all([B.rafraichir(), charger(true)]); if (py !== moi) return; const a = artDe(o);
      if (d.cadeau) { dit("Ton cadeau est parti", "<b>" + vEsc(nom) + "</b>" + (p.ami ? " attend " + vEsc(p.ami) : " attend ton ami") + " dans son onglet Aujourd'hui, avec un message de ta part.", ok()); poll(); }
      else { if (d.abonnement || p.abo) lireAbo(true); dit("Merci !", "<b>" + vEsc(nom) + "</b> est à toi. " + (d.abonnement || p.abo ? "Il se renouvelle tout seul chaque mois ; tu l'arrêtes quand tu veux dans la boutique, sur la fiche d'Aether+." : "Le reçu est dans « Mes achats »."), btn("Fermer", false, () => fermer("pySheet")), a && METTRE[a.kind] ? btn(METTRE[a.kind], true, () => { fermer("pySheet"); utiliser(a); }) : ok()); if (a && a.kind === "theme") f.in.prepend(B.duo(a.id)); else if (a && a.kind !== "plus") { const z = NE("div"); f.in.prepend(z); scenePrete(z, a); } } return;
    }
    if (d.etat === "attente") { dit("Presque fini", "Ta banque vérifie le paiement. <b>" + vEsc(nom) + "</b> arrivera tout seul dès qu'elle répond, tu peux fermer.", ok()); return; }
    if (d.etat === "double") { dit("Payé deux fois", "Tu avais déjà cet article. L'équipe d'Aether est prévenue et te rembourse ce paiement.", ok()); return; }
    if (d.etat === "essai") { dit("Paiement d'essai", "Aucun argent n'a été débité, et rien n'est livré.", ok()); return; }
    if (d.etat === "montant") { dit("Paiement à vérifier", "La somme reçue n'est pas celle attendue. L'équipe d'Aether regarde et te répond.", ok()); return; }
    if (d.etat === "echec" || d.etat === "expire") break;
    if (!annule) await attendre(n < 8 ? 1200 : 2500); if (py !== moi) return;
  }
  const a = p.objet ? artDe(p.objet) : null;
  if (annule) { store("am_paiement", ""); dit("Rien n'a été payé", "Tu as quitté la page de paiement. " + (a ? "<b>" + vEsc(nomDe(p.objet)) + "</b> t'attend toujours." : ""), btn("Fermer", !a || !!p.cadeau, () => fermer("pySheet"))); if (a && !p.cadeau) f.b.append(btn("Revoir l'article", true, () => { fermer("pySheet"); show("marche"); ouvrirArticle(a.kind, a.id); })); }
  else dit("Encore un instant", "Stripe n'a pas encore confirmé. Si tu as payé, ton article arrivera tout seul : tu peux fermer cette page.", ok("D'accord"));
}

// ----- mes achats : Lumes, carte et Ko-fi au même endroit
const RENDU = { rembourse: "remboursé", rendu: "Lumes rendues", partiel: "remboursé en partie", litige: "en discussion avec la banque", double: "payé deux fois, à rembourser", montant: "à vérifier", essai: "essai, rien de débité", attente: "la banque vérifie", insuffisant: "somme trop petite", non_relie: "pas encore relié", devise: "autre monnaie", refuse: "refusé" };
async function ouvrirAchats() {
  if (!sess) { showLogin(); return; } const f = feuille("acSheet", "Mes achats"); f.in.innerHTML = '<div class="a2-att"><span class="bq-spin" aria-hidden="true"></span>Tes achats arrivent…</div>'; boutons(f);
  const [r] = await Promise.all([appel("mes_achats"), lireAbo(true)]); if (!pile.includes("acSheet")) return; f.in.innerHTML = "";
  if (aboEnCours()) { const z = NE("div", "a2-abo", "<b>Abonnement Aether+</b><p>" + (abo.etat === "arret" ? "Il s'arrête le " + jourAbo(abo.fin) + "." : abo.etat === "impaye" ? "Ta banque a refusé le dernier paiement." : "Prochain paiement : " + eur((abo.centimes || 399) / 100) + " le " + jourAbo(abo.fin) + ".") + "</p>"); z.append(btn(abo.etat === "arret" ? "Reprendre" : "Gérer ou arrêter", false, () => { fermer("acSheet"); show("marche"); ouvrirArticle("plus", "plus"); })); f.in.append(z); } if (!r.ok || !Array.isArray(r.data)) { f.in.append(NE("p", "a2-p", vEsc(dire(r, "Tes achats ne s'affichent pas pour le moment.")))); boutons(f, btn("Réessayer", true, ouvrirAchats)); return; }
  if (!r.data.length) { f.in.append(NE("p", "a2-p", "Rien pour l'instant. Ce que tu achètes ou offres s'écrira ici, avec son reçu.")); return; }
  const L = NE("ul", "ac-l");
  for (const x of r.data) {
    const li = NE("li"), a = artDe(x.objet), n = vEsc(a && a.kind !== "plus" ? a.nom : nomDe(x.objet)), so = a && SORTE[a.kind], mt = x.moyen === "lumes" ? fmtL(x.lumes) + " Lumes" : eur(x.euros), rd = RENDU[x.etat];
    li.innerHTML = '<span class="ic" aria-hidden="true">' + (x.objet === "cagnotte" ? I_BLASON : x.pour ? I_CADEAU : a && !["pack", "plus", "passe", "jeu", "emo", "fond"].includes(a.kind) ? B.icone(x.objet) : x.moyen === "lumes" ? LUME : I_CARTE) + "</span><span><b>" + n + "</b><small>" + (x.pour ? (so ? so + " pour " : "Pour ") + vEsc(x.pour) : so || (x.objet === "cagnotte" ? "Avec ta guilde" : "Article")) + '</small><small>' + new Date(x.le).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) + (x.moyen === "carte" ? ", par carte" : x.moyen === "kofi" ? ", par Ko-fi" : "") + '</small></span><span class="p">' + mt + (rd ? '<small class="r">' + rd + "</small>" : "") + "</span>";
    if (x.recu && /^https:\/\/[a-z0-9.-]*stripe\.com\//.test(x.recu)) { const l = NE("a"); l.href = x.recu; l.target = "_blank"; l.rel = "noopener"; l.textContent = "Reçu"; li.querySelector(".p").append(l); }
    L.append(li);
  }
  f.in.append(L, NE("p", "a2-p", "Un souci avec un paiement ? Écris à l'équipe sur le Discord d'Aether."));
}
(function () { const h = document.querySelector('section[data-tab="marche"] .page-h'); if (!h) return; h.style.position = "relative"; const b = NE("button", "a2-achats"); b.type = "button"; b.id = "a2Achats"; b.textContent = "Mes achats"; b.hidden = true; b.onclick = ouvrirAchats; h.append(b); })();

// ================================================================================================ 6. LA CAGNOTTE DE GUILDE
const RAISON_CG = { chef: "annulée par le chef", delai: "pas finie en 60 jours", deja: "déjà bâti dans le jeu", guilde: "guilde dissoute" };
function placerGuilde() {      // en tête de la discussion de guilde
  const p = $("gPane"); if (!p) return; let z = $("a2Cagnotte"); const c = E && E.cagnotte, v = ouvert("cagnotte") && c && c.guilde && (c.ouverte || c.chef || c.derniere);
  if (!v) { if (z) z.remove(); return; } if (!z) { z = NE("button", "cg-b"); z.type = "button"; z.id = "a2Cagnotte"; z.onclick = ouvrirCagnotte; $("gAnn").after(z); }
  const o = c.ouverte, d = c.derniere; z.innerHTML = '<span class="li-ic" aria-hidden="true">' + I_BLASON + "</span><span><b></b><small></small>" + (o ? '<span class="cg-bar"><i style="--p:' + Math.min(1, o.total / o.but).toFixed(4) + '"></i></span>' : "") + '</span><span class="chev" aria-hidden="true">›</span>';
  z.querySelector("b").textContent = o ? o.nom : "Cagnotte de la guilde";
  z.querySelector("small").textContent = o ? fmtL(o.total) + " sur " + fmtL(o.but) + " Lumes" : c.chef ? "Choisis un décor pour votre QG, et payez-le ensemble" : d ? (d.etat === "atteinte" ? d.nom + " : objectif atteint" : d.nom + " : fermée, Lumes rendues") : "Le chef choisit un objectif";
}
let cg = { n: "", sur: false, choix: null, fin: false };
function ouvrirCagnotte() { cg = { n: "", sur: false, choix: null, fin: false }; feuille("cgSheet", "Cagnotte de la guilde", { maj: remplirCagnotte }); remplirCagnotte(); charger(true); }
async function agirCagnotte(f, args, bien) { const h = F.cgSheet; bloque(h, true); h.in.querySelectorAll("button").forEach(b => { b.disabled = true; }); h.e.textContent = "Un instant…"; const r = await appel(f, args); cg.sur = false; const m = r.ok ? "" : dire(r); await charger(true); chargerAchats(); if (r.ok && bien) bien(r.data); cg.choix = r.ok ? null : cg.choix; remplirCagnotte(true); h.e.textContent = m || (r.ok && r.data && r.data.fermee ? r.data.raison + " La cagnotte est fermée, chacun retrouve ses Lumes." : ""); }
function remplirCagnotte(force) {
  const f = F.cgSheet, c = E && E.cagnotte; if (!f) return; if (!c || !c.guilde) { fermer("cgSheet"); return; }
  const actif = document.activeElement; if (force !== true && actif && f.in.contains(actif) && actif.tagName === "INPUT") return; const haut = f.in.scrollTop; f.in.innerHTML = ""; if (force === true) f.e.textContent = "";
  const o = c.ouverte;
  if (o) {
    f.t.textContent = o.nom; const fin = Math.max(0, Math.ceil((Date.parse(o.fin) - window.a2Heure()) / 864e5));
    f.in.append(NE("p", "a2-p", vEsc(o.detail)), NE("div", "", '<div class="cg-tot"><b>' + fmtL(o.total) + "</b><span>sur " + fmtL(o.but) + ' Lumes</span></div><div class="cg-bar g" role="progressbar" aria-valuemin="0" aria-valuemax="' + o.but + '" aria-valuenow="' + o.total + '" style="margin-top:12px"><i></i></div>'));
    const i = f.in.querySelector(".cg-bar i"); i.style.setProperty("--p", Math.min(1, (cg.av || 0) / o.but).toFixed(4)); requestAnimationFrame(() => requestAnimationFrame(() => i.style.setProperty("--p", Math.min(1, o.total / o.but).toFixed(4)))); cg.av = o.total;
    const so = solde(), reste = o.but - o.total, n = Math.min(reste, Math.floor(+String(cg.n).replace(/\D/g, "") || 0));
    cg.attend = so == null; if (so == null) f.in.append(NE("p", "a2-p", sansBourse()));
    else {
      const r = NE("div", "a2-rang"), v = [100, 500, 1000, 5000, 10000].filter(x => x <= so && x < reste); if (reste <= so) v.push(reste);
      for (const x of v) { const b = NE("button", "pill"); b.type = "button"; b.style.flex = "none"; b.style.minHeight = "44px"; b.textContent = x === reste ? "Finir : " + fmtL(x) : fmtL(x); b.setAttribute("aria-pressed", String(n === x)); b.onclick = () => { cg.n = String(x); cg.sur = false; remplirCagnotte(true); }; r.append(b); }
      const ch = NE("input", "a2-champ"); ch.type = "text"; ch.inputMode = "numeric"; ch.placeholder = "Un autre montant"; ch.setAttribute("aria-label", "Montant à verser, en Lumes"); ch.value = cg.n ? fmtL(n || 0) : ""; ch.oninput = () => { cg.n = ch.value; cg.sur = false; bt(); }; if (v.length) f.in.append(r); f.in.append(ch);
      const bt = () => { const m = Math.min(reste, Math.floor(+String(cg.n).replace(/\D/g, "") || 0)), trop = m > so, peu = m > 0 && m < 50 && m < reste;
        if (cg.sur && m) { f.e.textContent = fmtL(m) + " Lumes quittent ta bourse ; il t'en restera " + fmtL(so - m) + ". Rendues si la cagnotte est annulée."; boutons(f, btn("Annuler", false, () => { cg.sur = false; remplirCagnotte(true); }), btn("Confirmer", true, () => agirCagnotte("cagnotte_verser", { p_id: o.id, p_montant: m }, d => { if (!d || !d.ok) return; cg.n = ""; vibre([14, 40, 20]); if (d.atteinte) { B.tinter([[72, 0], [76, .1], [79, .2], [84, .32, .2], [88, .55, .1]]); toast("Objectif atteint ! « " + o.nom + " » arrive dans votre QG"); } else { B.tinter([[79, 0], [84, .1]]); toast(fmtL(d.verse) + " Lumes versées"); } }))); return; }
        const b = btn(m ? "Verser " + fmtL(m) : "Verser", true, () => { cg.sur = true; remplirCagnotte(true); }); b.disabled = !m || trop || peu; f.e.textContent = trop ? "Ta bourse : " + fmtL(so) + " Lumes." : peu ? "50 Lumes au moins." : ""; boutons(f, b); }; bt();
    }
    f.in.append(NE("p", "a2-p", (o.mien ? "Tu as versé <b>" + fmtL(o.mien) + " Lumes</b>. " : "") + "Encore " + pluriel(fin, "jour", "jours") + " : si l'objectif n'est pas atteint, chacun retrouve ses Lumes."));
    if (o.dons.length) { const L = NE("ul", "cg-dons"); for (const d of o.dons) { const li = NE("li"); li.append(photo(d.joueur === sess.id ? { code: A.encode(look), fond: monFond() } : Object.assign(info(d.joueur), { id: d.joueur })), NE("span", "", vEsc(d.pseudo) + " <small>" + quand(Date.parse(d.le)) + "</small>"), NE("b", "", fmtL(d.montant))); L.append(li); } f.in.append(NE("h3", "a2-h", "Les dons"), L); }
    if (c.chef) { const an = lien(cg.fin ? "Oui, annuler et tout rendre" : "Annuler la cagnotte", () => { if (!cg.fin) { cg.fin = true; remplirCagnotte(true); f.e.textContent = "Tous les dons seront rendus."; return; } cg.fin = false; agirCagnotte("cagnotte_annuler", { p_id: o.id }, () => toast("Cagnotte annulée, Lumes rendues")); }); an.style.color = cg.fin ? "var(--warn)" : "var(--muted)"; f.in.append(an); }
  } else {
    f.t.textContent = "Cagnotte de la guilde"; const d = c.derniere; if (d) f.in.append(NE("div", "a2-bloc", "<div><b>" + vEsc(d.nom) + '</b><p class="a2-p">' + (d.etat === "atteinte" ? "Objectif atteint, " + quand(Date.parse(d.le)) + ". Va le voir dans votre QG !" : "Fermée " + quand(Date.parse(d.le)) + " (" + (RAISON_CG[d.raison] || "annulée") + "). Chacun a retrouvé ses Lumes.") + "</p></div>"));
    if (!c.chef) { f.in.append(NE("p", "a2-p", "Le chef de la guilde choisit un décor pour votre QG ; chacun verse ensuite ce qu'il veut.")); boutons(f, btn("Fermer", true, () => fermer("cgSheet"))); return; }
    f.in.append(NE("p", "a2-p", "Choisis un décor pour votre QG. Chacun verse des Lumes ; une fois la somme réunie, il est bâti dans le jeu. Que du décor, aucun avantage au combat."));
    for (const x of c.objectifs || []) { const b = NE("button", "cg-ob"); b.type = "button"; b.disabled = !!x.refus; b.innerHTML = "<b>" + vEsc(x.nom) + "</b><span>" + fmtL(x.but) + " Lumes</span><small>" + vEsc(x.detail) + "</small>" + (x.refus ? "<em>" + vEsc(x.refus) + "</em>" : ""); if (cg.choix === x.objet) b.style.boxShadow = "inset 0 0 0 2px var(--accent)"; b.onclick = () => { cg.choix = x.objet; remplirCagnotte(true); }; f.in.append(b); }
    const s = (c.objectifs || []).find(x => x.objet === cg.choix && !x.refus), ok = btn("Ouvrir la cagnotte", true, () => agirCagnotte("cagnotte_ouvrir", { p_objet: s.objet }, () => { cg.av = 0; toast("La cagnotte est ouverte"); })); ok.disabled = !s; boutons(f, ok);
  }
  f.in.scrollTop = haut;
}

// ================================================================================================ POUR LOUIS : les interrupteurs, les paiements par carte
let adN = null, adCb = null;
const NOUV = [["appli2_parrainage", "Inviter un ami"], ["appli2_semaine", "Ma semaine"], ["appli2_cadeaux", "Offrir et Pack de Noël"], ["appli2_cagnotte", "Cagnotte de guilde"], ["paiement_carte", "Payer par carte"]];
async function majAdmin() {
  let z = $("a2Admin"); if (!sess || !E || !B.admin()) { if (z) z.remove(); adN = null; return; } if (z) return;
  z = NE("div", "card bq-admin"); z.id = "a2Admin"; const apres = $("bqAdmin"); if (!apres) return; apres.after(z);
  const [a, b] = await Promise.all([appel("admin_nouveautes"), appel("admin_paiements_carte")]); adN = a.ok ? a.data : null; adCb = b.ok ? b.data : null; dessinerAdmin();
}
function dessinerAdmin() {
  const z = $("a2Admin"); if (!z) return; z.innerHTML = '<div><h3>Nouveautés</h3><p class="note">Visible seulement par toi. « Essai » : toi seul la vois.</p></div>'; if (!adN) { z.append(NE("p", "note", "Les réglages ne répondent pas pour le moment.")); return; }
  for (const [k, t] of NOUV) { const l = NE("div", "", '<p class="a2-p" style="margin-bottom:6px"><b>' + t + "</b></p>"), s = NE("div", "seg"); for (const [v, n] of [["non", "Fermé"], ["essai", "Essai"], ["oui", "Ouvert"]]) { const b = NE("button"); b.type = "button"; b.textContent = n; b.setAttribute("aria-selected", String((adN[k] || "non") === v)); b.onclick = async () => { if (adN[k] === v || (k === "paiement_carte" && v === "oui" && !confirm("Ouvrir le paiement par carte à tous les joueurs ?\nVérifie d'abord que la clé Stripe réelle est posée et qu'un achat d'essai a marché."))) return; const r = await appel("admin_nouveaute_regler", { p_cle: k, p_valeur: v }); if (r.ok) { adN = r.data; dessinerAdmin(); charger(true); toast(t + " : " + n.toLowerCase()); } else toast(dire(r)); }; s.append(b); } l.append(s); z.append(l); }
  if (adCb) { const P = adCb.paiements || [], D = adCb.doubles || [], act = new Set(["double", "montant", "litige"]); z.append(NE("div", "", "<h3>Paiements par carte</h3>" + (P.length || D.length ? "" : '<p class="note">Aucun paiement par carte pour l\'instant.</p>')));
    for (const x of D) z.append(NE("div", "bq-pay", "<b>" + vEsc(x.de) + " → " + vEsc(x.a) + "</b><span>" + eur(x.euros) + '</span><small>' + vEsc(nomDe(x.objet)) + '</small><small class="e-refuse">cadeau en double : à rembourser (' + (x.moyen === "carte" ? "Stripe" : "Ko-fi") + ")</small>"));
    for (const x of P.slice(0, 30)) z.append(NE("div", "bq-pay", "<b>" + vEsc(x.pseudo || "(compte effacé)") + " · " + vEsc(nomDe(x.objet)) + "</b><span>" + eur(x.euros) + "</span><small>" + new Date(x.le).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) + (x.cadeau ? ", cadeau" : "") + '</small><small class="' + (x.etat === "paye" ? "e-credite" : act.has(x.etat) ? "e-refuse" : "") + '">' + (x.etat === "paye" ? "payé" : RENDU[x.etat] || x.etat) + (x.etat === "double" || x.etat === "montant" ? " (dans Stripe)" : "") + "</small>")); }
}

// ================================================================================================ LES POINTS D'ACCROCHE DANS L'APPLI
// la fiche d'un article : « Essayer sur moi » et « Offrir »
const _remplirSheet = remplirSheet;
remplirSheet = function () {
  if ((etatAccord.occupe || gpTient()) && sheetArt && sheetArt.obj === accordObj) return;      // une page de paiement s'ouvre : on ne redessine rien dessous
  gpFin("article"); _remplirSheet.apply(this, arguments); const a = sheetArt, r = $("bqRiche"); if (!a || !r || !E) return; const v = a.limite && B.srv(a.obj), fin = v && v.fin_vente && B.enVente(a) && !B.etatArticle(a).own ? B.resteDe(v.fin_vente) : "";
  const e = sess && essayable(a), o = sess && moyenDe(a) && sheetEtape === 0, l = NE("div", "a2-outils");
  if (e) { const b = NE("button", "", I_MIROIR + "Essayer sur moi"); b.type = "button"; b.onclick = () => { ouvrirEssai(a).catch(x => { console.warn("[essai]", x); toast("L'aperçu n'a pas pu s'ouvrir"); fermer("esSheet"); }); }; l.append(b); }
  if (o) { const b = NE("button", "", I_CADEAU + "Offrir"); b.type = "button"; b.onclick = () => ouvrirOffrir(a); l.append(b); }
  if (l.childElementCount) { if (a.kind === "plus" && r.firstElementChild) r.firstElementChild.after(l); else r.prepend(l); }
  // Louis a déjà tous les décors (administrateur) : sans ça, il ne verrait jamais « Payer » pendant ses essais
  if (sess && B.admin() && ouvert("carte") && B.etatArticle(a).own && B.prixDe(a) != null && B.enVente(a) && B.srv(a.obj) && !B.achete(a.obj)) {
    const ouvre = () => { const box = $("mSBtns"); box.innerHTML = ""; window.a2Carte(a, box, btn("Fermer", false, fermerArticle), $("mSEtat"), null); };
    if (etatAccord.test) ouvre(); else r.append(lien("Tester le paiement par carte", () => { etatAccord.test = true; remplirSheet(); }));
  }
  if (fin) r.prepend(NE("p", "a2-fin", fin + (/disparaît$/.test(fin) ? "." : ". Après, il disparaît.")));
};
// l'accueil : un cadeau à ouvrir et la semaine prête en haut, le reste dans « Le royaume »
const _renderJour = renderJour;
renderJour = function () {
  _renderJour.apply(this, arguments); if (!jourPret) return; const s = document.querySelector('section[data-tab="jour"]'), h = s && s.querySelector(".hello"), a = $("a2Achats"); if (a) a.hidden = !E; if (!h) return;
  let z = $("a2Une"); if (!z) { z = NE("div"); z.id = "a2Une"; z.style.cssText = "display:flex;flex-direction:column;gap:12px"; h.after(z); }
  const g = sess && ouvert("cadeaux") ? E.cadeaux.recus : [], q = sess ? semaineEnUne() : null, cle = JSON.stringify([g.map(x => x.id), q, q && semaineDe(q)]);
  if (z.dataset.k !== cle) {
    z.dataset.k = cle; z.innerHTML = "";
    for (const x of g.slice(0, 3)) { const b = NE("button", "cd-une", colis(x.emballage) + "<span><b>Un cadeau t'attend</b><small>De la part " + vEsc(de(x.pseudo)) + '</small></span><span class="v">Ouvrir</span>'); b.type = "button"; b.onclick = () => ouvrirCadeau(x); z.append(b); }
    if (q) { const b = NE("button", "sm-une", "<span><b>" + (q === "cette" ? "Ta semaine est prête" : "Ta semaine dernière") + "</b><small>" + vEsc(resumeSemaine(semaineDe(q)).replace(/^./, c => c.toUpperCase())) + '</small></span><span class="v">Voir</span>'); b.type = "button"; b.onclick = () => ouvrirSemaine(q); z.append(b); }
  }
  z.hidden = !z.childElementCount; const R = $("jRoyaume"); if (!R || !sess || !E) return;
  const ligne = (ic, t, d, clic, neuf) => { const e = NE("button", "li", '<span class="li-ic">' + ic + '</span><span class="li-t"><b></b><small></small></span>' + (neuf ? '<span class="li-n">1</span>' : '<span class="chev" aria-hidden="true">›</span>')); e.type = "button"; e.querySelector("b").textContent = t; e.querySelector("small").textContent = d; e.onclick = clic; R.insertBefore(e, R.lastElementChild); };
  if (ouvert("semaine") && !q) { const w = E.semaine.cette || E.semaine.avant; ligne(I_SEMAINE, "Ma semaine à Aether", w ? resumeSemaine(w, 2).replace(/^./, c => c.toUpperCase()) || "Ton image à partager" : "S'écrit à ta prochaine partie", () => ouvrirSemaine()); }
  if (ouvert("parrainage")) { const vu = +(load("am_iv_vu_" + sess.id) || 0); ligne(I_LETTRE, "Inviter un ami", resumeIv(), ouvrirInvitation, E.parrainage.valides > vu); }
};
// la guilde : la cagnotte se replace quand sa discussion se redessine
const _renderG = renderG; renderG = function () { _renderG.apply(this, arguments); placerGuilde(); };
// la boutique : le bloc de Louis, dès que le serveur l'a reconnu
const _renderMarche = renderMarche; renderMarche = function () { _renderMarche.apply(this, arguments); if (E) majAdmin().catch(() => {}); };
// le passe : l'offrir à un ami
const _renderPasse = renderPasse;
renderPasse = function () {
  _renderPasse.apply(this, arguments); const z = document.querySelector("#mPasse .passe-royal"); if (!z) return; let b = $("a2PasseDon"); const v = sess && E && moyenDe(B.royal);
  if (!v) { if (b) b.remove(); return; } if (!b) { b = lien("Offrir le passe à un ami", () => ouvrirOffrir(B.royal)); b.id = "a2PasseDon"; b.style.display = "block"; b.style.margin = "0 auto"; z.after(b); }
};
// les liens : #invite=CODE, #semaine (notification du dimanche)
const _route = route;
route = function (h) {
  const x = String(h == null ? location.hash : h).replace(/^#/, ""); let m;
  if ((m = /^invite=([^&]+)/i.exec(x))) { let c = m[1]; try { c = decodeURIComponent(c); } catch (e) {} if (/^#invite=/i.test(location.hash)) history.replaceState(null, "", location.pathname + location.search); voirInvitation(c); return; }
  if (x === "semaine") { if (location.hash === "#semaine") history.replaceState(null, "", location.pathname + location.search); show("jour"); if (sess) charger(true).then(() => { if (ouvert("semaine")) ouvrirSemaine(); }); return; }
  return _route.apply(this, arguments);
};
const _connect = document.getElementById("logout"); if (_connect) _connect.addEventListener("click", () => setTimeout(() => { E = null; corpsGarde = null; bannierePhoto = null; bourse = ""; bourseT = 0; for (const i of pile.slice()) fermer(i); maj(); }, 0));
if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", e => { if (e.data && e.data.type === "push") charger(true); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) { charger(); const p = paiementGarde(); if (p && sess && !py && Date.now() - p.t > 4000 && Date.now() - p.t < 36e5) verifierPaiement(p); } });
// revenu dans l'appli sans passer par la page de retour (page de paiement fermée à la main) : on regarde une fois, sans rien ouvrir si rien n'a été payé
let verifieT = 0; async function verifierPaiement(p) { if (Date.now() - verifieT < 5000) return; verifieT = Date.now(); const r = await appel("paiement_etat", { p_id: p.id }); if (r.ok && r.data && r.data.etat === "paye" && !py) retourPaiement(p.id); }
setInterval(() => { if (sess && !document.hidden) charger(); }, 60000);
// ----- démarrage
{
  const q = new URLSearchParams(location.search), id = q.get("paiement");
  if (id && /^[0-9a-f-]{36}$/i.test(id)) { history.replaceState(null, "", location.pathname + location.hash); retourPaiement(id.toLowerCase(), q.has("annule")); }
  if (/^#(invite=|semaine)/i.test(location.hash)) route(); else if (!sess) { const c = ivGarde(); if (c) voirInvitation(c); }
}
charger(true);
window.a2 = { etat: () => E, charger };      // essais
})();
