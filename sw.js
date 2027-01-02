// Aether Mobile : service des notifications du téléphone (Web Push) et, depuis la v295, fichiers de l'appli gardés sur le téléphone.
// La base envoie { titre, texte, tag, type: 'message' | 'ami' | 'appel' | 'semaine', de?, appel? }.
//
// LES FICHIERS GARDÉS (écrit par lot295/appli3/outils/assembler.py : ne pas modifier la liste à la main)
//  · la page elle-même vient TOUJOURS du réseau ; la copie gardée ne sert que sans connexion ;
//  · un fichier n'est resservi que s'il est exactement celui de cette version : chaque copie porte son empreinte, vérifiée avant d'être gardée ;
//  · nouvelle version = nouvelle liste = ce fichier change : le téléphone l'installe tout seul, jette les copies périmées et garde les autres ;
//  · le serveur du jeu, le paiement, la voix et les photos des joueurs ne passent jamais par ici.
const VERSION = "v362-0c3721b2";
const DOSSIERS = {"vroid/": "3", "lieux/": "8018f1be", "cadres/": "1", "fonds/": "1", "sons/": "2", "themes/": "1", "cape/": "1"};      // la version demandée par l'appli pour tout un dossier (?v=…)
const FICHIERS = {
  "cadres/ailes.webp": "a93950652ff37f8e",
  "cadres/beta.webp": "ba4f2c0da96f56f7",
  "cadres/dragon.webp": "e3687fd81a56ab3f",
  "cadres/flammes.webp": "aad775c48a431586",
  "cadres/flammes_fixe.webp": "e02ab47486b24381",
  "cadres/foudre.webp": "49d29bd9492b7070",
  "cadres/foudre_fixe.webp": "7bd6bd8d3e577aec",
  "cadres/givre.webp": "7b7cace0d6165ff8",
  "cadres/lames.webp": "a3caf1185e3a7050",
  "cadres/lierre.webp": "7aceb279d8c89034",
  "cadres/orbite.webp": "b3a104f4ca3f9f1c",
  "cadres/orbite_fixe.webp": "0a8e9b7bb7da5aa9",
  "cadres/petales.webp": "db32c0b2008297e5",
  "cadres/plus.webp": "29e0cadc0e9762d2",
  "cadres/runes.webp": "812ae681756dccb4",
  "fonds/abysses.webp": "f0cf086ee3a43c03",
  "fonds/abysses_fixe.webp": "85971f42e425a554",
  "fonds/astres.webp": "a9e0e8a8a77ccb29",
  "fonds/erables.webp": "e8a07009097112ca",
  "fonds/galaxie.webp": "feb27e2af459159e",
  "fonds/galaxie_fixe.webp": "abf6277a8aaf8dfe",
  "fonds/lave.webp": "0529c72103adf551",
  "fonds/lave_fixe.webp": "4e2e26b71b484b6e",
  "fonds/nuages.webp": "adf3b468474284c5",
  "fonds/petales.webp": "5bdfaa14cc96c36e",
  "fonds/petales_fixe.webp": "8bc10e65a6c9e099",
  "fonds/phare.webp": "b86e544124fb1c50",
  "fonds/pionniers.webp": "44fa8b0f26de9977",
  "fonds/pionniers_fixe.webp": "af4362228c6c5386",
  "fonds/portail.webp": "09914ac33307160d",
  "fonds/portail_fixe.webp": "9b80afa82489b433",
  "sons/beffroi.mp3": "ac705a4269083381",
  "sons/boite.mp3": "81cb0e4ff97951b1",
  "sons/carillon.mp3": "59c7a7727f5ba217",
  "sons/duel.mp3": "75d3a416854a9b67",
  "sons/flute.mp3": "2b6e7ca1d34018fa",
  "sons/harpe.mp3": "9e9c950d5d81de28",
  "sons/heros.mp3": "a882879f9e931928",
  "sons/pionniers.mp3": "8c2d8989c93e6127",
  "sons/plongee.mp3": "4c891c7c86435c71",
  "sons/plus.mp3": "fb27e8084fba317d",
  "sons/signal.mp3": "e4037ff3afbf95bd",
  "themes/carpes.webp": "3801c514d2ed0314",
  "themes/iles.webp": "e88a7a2b5baf0108",
  "themes/lucioles.webp": "54bd65020056fc69",
  "themes/petales.webp": "b8fbeed950d4a283",
  "themes/pionniers.webp": "a3ae25d8090b609e",
  "themes/systeme.webp": "f62d18d9031f116e",
  "accueil.jpg": "0869d1ad20ba16c2",
  "appli2.js": "133cf4de6075e0e7",
  "avatar-parts.json": "eb27006dcc549243",
  "boutique.js": "f9f642354c27583a",
  "coiffeur295.js": "bf7fe9d6eacb70da",
  "connexion305.js": "51dca2a043a39c7c",
  "hm/blazeface.json": "7cd3f96dcbcb8d2e",
  "hm/blazeface.wasm": "dc9a97fdc50bc432",
  "hm/facemesh.json": "d1b3ce5bd15a6cd6",
  "hm/facemesh.wasm": "3826da640b0a3021",
  "hm/iris.json": "32494e53f7590619",
  "hm/iris.wasm": "d7f296d184274213",
  "hm/movenet-lightning.json": "0d47e3f91a9434e8",
  "hm/movenet-lightning.wasm": "bf97bc10d9c8a112",
  "hm/selfie.json": "c9a62129b25e0cd0",
  "hm/selfie.wasm": "8f57aaa72dc068a5",
  "icone-192.png": "29501d4960903a28",
  "icone-512.png": "f58e22de7a1c208f",
  "affiche305.webp": "492f4481404123b7",
  "partage311.js": "89c6983695bd6d73",
  "passe305.webp": "3030a93ec70ad20e",
  "passe305v.webp": "91053554fefae964",
  "index.html": "0c3721b24dd5b247",
  "lieux/aube.webp": "5b28b70669d7f440",
  "lieux/bois.webp": "153e9dddb0be9af3",
  "lieux/epee.webp": "2bef7095961d384e",
  "lieux/erables.webp": "ea657beac8c4b313",
  "lieux/hautbourg.webp": "3e450f70412c8e7c",
  "lieux/lac.webp": "af77fe4826cd91ee",
  "lieux/partage.jpg": "2f11e231ee86fb18",
  "lieux/vignettes.webp": "4aec93e592d33961",
  "manifest.json": "713a5d91641f911d",
  "tenues/depart_femme.webp": "7c7bafa5dd06b757",
  "tenues/depart_femme_masque.webp": "c23cf3e00399f947",
  "tenues/depart_homme.webp": "41e3dde18bc67778",
  "tenues/depart_homme_masque.webp": "3086093ee79027ab",
  "tenues/t295_F_body_1.webp": "8c790a756a976246",
  "tenues/t295_F_body_2.webp": "a1c7c34cf9441e18",
  "tenues/t295_F_body_3.webp": "d47699d3aea4fc38",
  "tenues/t295_F_face.webp": "427c2d1429464661",
  "tenues/t295_F_portrait.webp": "fe1a990e224bca71",
  "tenues/t295_M_body_1.webp": "852729631cb49517",
  "tenues/t295_M_body_2.webp": "a76cb39d29d8a783",
  "tenues/t295_M_face_1.webp": "6c4509316f0f4b16",
  "tenues/t295_M_face_2.webp": "aeb4eaf52ed1eeff",
  "tenues/t295_M_portrait.webp": "bfe661054e60156e",
  "vroid/F_body.webp": "65b62b9dcb481a03",
  "vroid/F_body_2.webp": "dfb2f3508980575b",
  "vroid/F_body_3.webp": "0060a83ddb86de4e",
  "vroid/F_face.webp": "3422a4b711d0fcc5",
  "vroid/F_face_2.webp": "ea6f4b00f4ab6e25",
  "vroid/F_face_3.webp": "09d40eea5840b712",
  "vroid/F_face_4.webp": "8002360cd5132f36",
  "vroid/F_face_5.webp": "c36c51ff19e08ff5",
  "vroid/F_face_6.webp": "5eb1b5155a17ed2c",
  "vroid/M_body.webp": "18db9d8850642d55",
  "vroid/M_body_2.webp": "00db3d4857dc99bd",
  "vroid/M_body_3.webp": "03b2e5b365a9a55c",
  "vroid/M_face.webp": "86025b0df6d07d85",
  "vroid/M_face_2.webp": "0e0ab5309b8ad04a",
  "vroid/M_face_3.webp": "e039503a0b71ec80",
  "vroid/M_face_4.webp": "62613211bc20814f",
  "vroid/M_face_5.webp": "6776ca74c437f7a9",
  "vroid/M_face_6.webp": "a7087c7d2d3a8ff6",
  "vroid/cheveux295.webp": "971a5e7ff7f18b65",
  "vroid/hair_F_H01.webp": "434403e1bf5bc25a",
  "vroid/hair_F_H01_body.webp": "a44647b9a2d76ec5",
  "vroid/hair_F_H01_face.webp": "9df654074f935d90",
  "vroid/hair_F_H02.webp": "0a77087d466f75b3",
  "vroid/hair_F_H02_body.webp": "11bce0027123ba0e",
  "vroid/hair_F_H02_face.webp": "16913fa95c77512f",
  "vroid/hair_F_H03.webp": "588f74c63fa0579c",
  "vroid/hair_F_H03_body.webp": "4de212dfd64e177b",
  "vroid/hair_F_H03_face.webp": "5172db6253a5eaa8",
  "vroid/hair_F_H05.webp": "ca77249ad07dd477",
  "vroid/hair_F_H05_body.webp": "ec75fcb049f484a1",
  "vroid/hair_F_H05_face.webp": "dbf8869773f7be0c",
  "vroid/hair_F_H07.webp": "2d351b7cc3e89dfa",
  "vroid/hair_F_H07_body.webp": "1c0dea3d662879bf",
  "vroid/hair_F_H07_face.webp": "95e9e27d07e7e8cd",
  "vroid/hair_F_H08.webp": "71fbaf85c8aa07e0",
  "vroid/hair_F_H08_body.webp": "37c60d2f2140f79f",
  "vroid/hair_F_H08_face.webp": "4bb9c033cca74e1c",
  "vroid/hair_F_H09.webp": "cdd0b2f1b7d69696",
  "vroid/hair_F_H09_body.webp": "7cf4f444c907e3e4",
  "vroid/hair_F_H09_face.webp": "f3cb1b4058a1c26a",
  "vroid/hair_F_H11.webp": "e157a513bbecdd25",
  "vroid/hair_F_H11_body.webp": "85a743e21ed16cdf",
  "vroid/hair_F_H11_face.webp": "73d32e9000d7472b",
  "vroid/hair_F_H12.webp": "38d9b85bd27ef5da",
  "vroid/hair_F_H12_body.webp": "5f046813d023be3a",
  "vroid/hair_F_H12_face.webp": "25742906563be255",
  "vroid/hair_F_H16.webp": "9a3c929e16c9114d",
  "vroid/hair_F_H16_body.webp": "90636e5207736f1c",
  "vroid/hair_F_H16_face.webp": "070366b385df2921",
  "vroid/hair_F_H17.webp": "cf3d473121a058bc",
  "vroid/hair_F_H17_body.webp": "01b3d08eb93f4fb0",
  "vroid/hair_F_H17_face.webp": "d55e09cd44890053",
  "vroid/hair_F_H18.webp": "5e73f29a3e115cba",
  "vroid/hair_F_H18_body.webp": "8f19a215b4628169",
  "vroid/hair_F_H18_face.webp": "cbba5f17a65689b8",
  "vroid/hair_F_H21.webp": "93a0ec1c984811ba",
  "vroid/hair_F_H21_body.webp": "814b49e97c8c7fb5",
  "vroid/hair_F_H21_face.webp": "4003c43d5e0a6109",
  "vroid/hair_F_H22.webp": "b7668dcd3cc1d0b8",
  "vroid/hair_F_H22_body.webp": "9439994feb732ce0",
  "vroid/hair_F_H22_face.webp": "a27b72baba06e550",
  "vroid/hair_F_H23.webp": "6d83c8d00b2e4f91",
  "vroid/hair_F_H23_body.webp": "63c13c087050d203",
  "vroid/hair_F_H23_face.webp": "fa9c16d322f0a5b5",
  "vroid/hair_F_H24.webp": "f1087150e11227d8",
  "vroid/hair_F_H24_body.webp": "5cb1c3188794ac04",
  "vroid/hair_F_H24_face.webp": "9b3541f48619c678",
  "vroid/hair_F_H25.webp": "70b173045d58a966",
  "vroid/hair_F_H25_body.webp": "64047b63ae7dde42",
  "vroid/hair_F_H25_face.webp": "b4865d1fb9666798",
  "vroid/hair_F_H28.webp": "e7fde2899e690b3f",
  "vroid/hair_F_H28_body.webp": "502b5e43cac2d20b",
  "vroid/hair_F_H28_face.webp": "6548d902a59dae6f",
  "vroid/hair_F_H31.webp": "f1643144b124a757",
  "vroid/hair_F_H31_body.webp": "a3dc5da7f8e16361",
  "vroid/hair_F_H31_face.webp": "74e5ea500794f138",
  "vroid/hair_F_H33.webp": "08660ae72f80516c",
  "vroid/hair_F_H33_body.webp": "7abe2a7e76d1e4ee",
  "vroid/hair_F_H33_face.webp": "943a415e6113d7b4",
  "vroid/hair_F_H35.webp": "6be3cf7339a52265",
  "vroid/hair_F_H35_body.webp": "aa2cadc0a818f9a3",
  "vroid/hair_F_H35_face.webp": "54db49e93feb8f84",
  "vroid/hair_F_H37.webp": "48be16a14bf4e48a",
  "vroid/hair_F_H37_body.webp": "c03eb7dcc90c35c4",
  "vroid/hair_F_H37_face.webp": "26b42eca8e9f01df",
  "vroid/hair_M_H01.webp": "bac657c3ad4c7256",
  "vroid/hair_M_H01_body.webp": "c796820abea2f110",
  "vroid/hair_M_H01_face.webp": "1fad51ab671921a8",
  "vroid/hair_M_H02.webp": "451dab59b823f56a",
  "vroid/hair_M_H02_body.webp": "53a531fd2260546f",
  "vroid/hair_M_H02_face.webp": "a79af0c7f4838a76",
  "vroid/hair_M_H03.webp": "c9ba52802bed611e",
  "vroid/hair_M_H03_body.webp": "614237e8cc754719",
  "vroid/hair_M_H03_face.webp": "75900757399e106d",
  "vroid/hair_M_H05.webp": "71b0b90b3c53d602",
  "vroid/hair_M_H05_body.webp": "66032b3249e6f3e9",
  "vroid/hair_M_H05_face.webp": "4cbb52777043b610",
  "vroid/hair_M_H07.webp": "939df9ea01dec2b4",
  "vroid/hair_M_H07_body.webp": "84e07f62f4e0abf0",
  "vroid/hair_M_H07_face.webp": "7d2be6dc49641213",
  "vroid/hair_M_H08.webp": "e185a1b85f241e18",
  "vroid/hair_M_H08_body.webp": "b18d6288373c830e",
  "vroid/hair_M_H08_face.webp": "04c80faa5009fb51",
  "vroid/hair_M_H09.webp": "52f568080c874c1e",
  "vroid/hair_M_H09_body.webp": "8c014fa2e5583f6e",
  "vroid/hair_M_H09_face.webp": "ce74d5b8cb2952bf",
  "vroid/hair_M_H11.webp": "4a4e36cac7964286",
  "vroid/hair_M_H11_body.webp": "9123ac3cb489dc99",
  "vroid/hair_M_H11_face.webp": "3bffd6a3d7060889",
  "vroid/hair_M_H12.webp": "42d297f20e458888",
  "vroid/hair_M_H12_body.webp": "6d344076bea5ab4c",
  "vroid/hair_M_H12_face.webp": "5b826b18e1f30c28",
  "vroid/hair_M_H16.webp": "ac4d71232e91b6e8",
  "vroid/hair_M_H16_body.webp": "4476120ca4560999",
  "vroid/hair_M_H16_face.webp": "5f9f169fd137d02e",
  "vroid/hair_M_H17.webp": "e07b3b90b5e8946f",
  "vroid/hair_M_H17_body.webp": "8083a5694ddf77de",
  "vroid/hair_M_H17_face.webp": "19f8a087b369aad2",
  "vroid/hair_M_H18.webp": "fbf2a774f7237341",
  "vroid/hair_M_H18_body.webp": "95bace16e8d24351",
  "vroid/hair_M_H18_face.webp": "26544ce4aee9752a",
  "vroid/hair_M_H21.webp": "51c631fcef2e93ed",
  "vroid/hair_M_H21_body.webp": "43f9560ceeab7283",
  "vroid/hair_M_H21_face.webp": "4895f3b82772acfa",
  "vroid/hair_M_H22.webp": "498382d71f80bea2",
  "vroid/hair_M_H22_body.webp": "691e77e9c34d36d2",
  "vroid/hair_M_H22_face.webp": "1781b57a5cbccfcd",
  "vroid/hair_M_H23.webp": "426360188380f616",
  "vroid/hair_M_H23_body.webp": "c2b04a5c676ac394",
  "vroid/hair_M_H23_face.webp": "2b9ceec231176a5a",
  "vroid/hair_M_H24.webp": "af6faf3f966d57e6",
  "vroid/hair_M_H24_body.webp": "e53ccc19a48663ee",
  "vroid/hair_M_H24_face.webp": "3a9b8101e57da922",
  "vroid/hair_M_H25.webp": "28c813b6a40e1ae8",
  "vroid/hair_M_H25_body.webp": "4916b3ffa0cc1af8",
  "vroid/hair_M_H25_face.webp": "4fb85c80c9e4d531",
  "vroid/hair_M_H28.webp": "32adaed4ea85b906",
  "vroid/hair_M_H28_body.webp": "f5f382816b6292d9",
  "vroid/hair_M_H28_face.webp": "54d6b5dc3b48f630",
  "vroid/hair_M_H31.webp": "ccf74cbf74932e30",
  "vroid/hair_M_H31_body.webp": "03734e4a5f9df186",
  "vroid/hair_M_H31_face.webp": "5f6aa47b6b4ead8d",
  "vroid/hair_M_H33.webp": "e236b9369f9867e1",
  "vroid/hair_M_H33_body.webp": "8c5045e89aa4ed5c",
  "vroid/hair_M_H33_face.webp": "cd1d0e9da99a2f68",
  "vroid/hair_M_H35.webp": "2404e519db6ffa91",
  "vroid/hair_M_H35_body.webp": "1b64f60207d07fdc",
  "vroid/hair_M_H35_face.webp": "89099199f85dacb4",
  "vroid/hair_M_H37.webp": "63e63fac25e1763b",
  "vroid/hair_M_H37_body.webp": "e26670fa1d37ef11",
  "vroid/hair_M_H37_face.webp": "8e13c0731c1c3944",
  "vroid/manifest.json": "8323713db26c0928",
  "vroid/occulteur.json": "0f3b7a89338918cf",
  "vroid/portraits.webp": "2730c4cc64fd17a4",
  "vroid/pos_F_body.webp": "42dd379fcf19ffd4",
  "vroid/pos_F_face.webp": "36a2de8220a0a677",
  "vroid/pos_M_body.webp": "e32f64c02d5c6d5d",
  "vroid/pos_M_face.webp": "e2dc90925308f259",
  "vroid/pos_portraits.webp": "5630fc85ade1cd85",
};
const COQUILLE = ["index.html", "appli2.js", "boutique.js", "coiffeur295.js", "manifest.json", "icone-192.png", "icone-512.png", "accueil.jpg", "vroid/manifest.json", "vroid/occulteur.json"];      // gardés dès l'installation ; les images de l'avatar le sont au fur et à mesure
const CACHE = "aether-fichiers";

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(COQUILLE.map(async (f) => {
      try { if (!(await c.match(cle(f)))) await ranger(c, f, await fetch(new URL(f, base()).href, { cache: "no-cache" })); } catch (x) { /* pas de réseau : ce sera pour plus tard */ }
    }));
  })().catch(() => {}));
});
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  try {      // les copies d'une autre version (fichier changé ou retiré) s'en vont, les autres restent
    for (const n of await caches.keys()) if (n.startsWith("aether") && n !== CACHE) await caches.delete(n);
    const c = await caches.open(CACHE), bonnes = new Set(Object.keys(FICHIERS).map(cle));
    for (const q of await c.keys()) if (!bonnes.has(q.url)) await c.delete(q);
  } catch (x) { /* mémoire du téléphone indisponible : l'appli se charge depuis le réseau */ }
  await self.clients.claim();
})()));

const base = () => self.registration.scope;
const icone = () => new URL("icone-192.png", base()).href;
const cle = (f) => new URL(f, base()).href + "?e=" + FICHIERS[f];
const attendue = (f, v) => v === FICHIERS[f].slice(0, 8) || Object.keys(DOSSIERS).some((d) => f.startsWith(d) && DOSSIERS[d] === v);

// une copie n'est gardée que si c'est exactement le fichier de cette version (juste après une mise à jour, le réseau peut encore rendre l'ancien)
async function ranger(c, f, r) {
  if (!r.ok || r.type !== "basic") return;
  const b = await r.arrayBuffer(), h = new Uint8Array(await crypto.subtle.digest("SHA-256", b));
  let e = ""; for (let i = 0; i < 8; i++) e += h[i].toString(16).padStart(2, "0");
  if (e === FICHIERS[f]) await c.put(cle(f), new Response(b, { headers: { "content-type": r.headers.get("content-type") || "application/octet-stream" } }));
}
async function copie(f) { try { return await (await caches.open(CACHE)).match(cle(f)); } catch (x) { return undefined; } }

async function page(u) {
  let r = null;
  try { r = await fetch(u, { cache: "no-cache", credentials: "same-origin" }); if (r.ok) return r; } catch (x) { /* hors ligne */ }
  return (await copie("index.html")) || r || Response.error();
}
async function fichier(e, f, gardee) {
  if (gardee) { const c = await copie(f); if (c) return c; }
  let r;
  try { r = await fetch(new Request(e.request, { cache: "no-cache" })); }
  catch (x) { const c = await copie(f); if (c) return c; throw x; }
  if (r.ok) { const d = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => ranger(c, f, d)).catch(() => {})); }
  return r;
}
self.addEventListener("fetch", (e) => {
  const q = e.request;
  if (q.method !== "GET" || q.headers.has("range")) return;
  const u = new URL(q.url), b = new URL(base());
  if (u.origin !== b.origin || !u.pathname.startsWith(b.pathname)) return;
  let f; try { f = decodeURIComponent(u.pathname.slice(b.pathname.length)); } catch (x) { return; }
  if (q.mode === "navigate") { if (f === "" || f === "index.html") e.respondWith(page(q.url)); return; }
  if (!Object.prototype.hasOwnProperty.call(FICHIERS, f) || f.startsWith("hm/")) return;
  const v = u.searchParams.get("v");
  if (v && !attendue(f, v)) return;      // demandé par une page d'une autre version : le réseau décide
  e.respondWith(fichier(e, f, !!v));
});

// écran à ouvrir dans l'appli quand on touche la notification
function hashOf(d) {
  if (d.type === "message" && d.de) return "#dm=" + d.de;
  if (d.type === "appel" && d.appel != null) return "#appel=" + d.appel;
  if (d.type === "ami") return "#amis";
  if (d.type === "semaine") return "#semaine";   // v295 : « Ta semaine à Aether est prête »
  return "";
}

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { texte: e.data ? e.data.text() : "" }; }
  if (!d || typeof d !== "object") d = {};
  e.waitUntil((async () => {
    const fenetres = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    // l'appli est ouverte devant les yeux : elle affiche déjà l'appel / le message, on la prévient seulement
    const devant = fenetres.find((w) => w.visibilityState === "visible" && w.focused);
    if (devant) { devant.postMessage({ type: "push", data: d }); return; }
    const appel = d.type === "appel";
    const opt = {
      body: String(d.texte || ""),
      icon: icone(),
      badge: icone(),
      data: { type: d.type || "", de: d.de || null, appel: d.appel == null ? null : d.appel, hash: hashOf(d) },
      vibrate: appel ? [500, 250, 500, 250, 900] : [150, 80, 150],
      requireInteraction: appel,
      lang: "fr",
      timestamp: Date.now(),
    };
    if (d.tag) { opt.tag = String(d.tag); opt.renotify = true; }
    await self.registration.showNotification(String(d.titre || "Aether"), opt);
  })());
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const d = e.notification.data || {};
  const hash = d.hash || "";
  e.waitUntil((async () => {
    const fenetres = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const w = fenetres.find((x) => x.url.startsWith(base())) || fenetres[0];
    if (w) {
      try { await w.focus(); } catch (x) { /* déjà au premier plan */ }
      w.postMessage({ type: "aller", hash });
      return;
    }
    await self.clients.openWindow(new URL("./" + hash, base()).href);
  })());
});
