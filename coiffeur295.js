// Aether v318 — LES COIFFURES REFAITES dans l'appli : traduction automatique du générateur du jeu (lot295/coiffures/outils/vers_js.py : ne pas
// modifier à la main) et leur dessin sur les photos de l'aperçu. Chargé après index.html ; remplace coiffeMesh et coiffeLayer (v281) sans toucher
// au reste : mêmes numéros, mêmes noms, mêmes réglages de la photo.
const K295_gen = (() => {
        const P = [], N = [], U = [], TG = [], C = [], I = [];
        const PI = Math.PI, DEG = Math.PI / 180;
        const NMAX = 400, KMAX = 48;
        const K_fx2 = 0, K_fx = 1, K_tx = 2, K_lt = 3, K_ls = 4, K_lb = 5, K_ov = 6, K_lm = 7, K_ne = 8, K_co = 9, K_ir = 10, K_av = 11, K_ap = 12, K_lp = 13, K_a0 = 14, K_as = 15, K_lg = 16, K_vt = 17, K_vs = 18, K_vb = 19, K_vf = 20, K_vj = 21, K_vl = 22, K_yc = 23, K_yd = 24, K_dg = 25, K_dn = 26, K_la = 27, K_ba = 28, K_mo = 29, K_ft = 30, K_fl = 31, K_fg = 32, K_fw = 33, K_rt = 34, K_rh = 35, K_rd = 36, K_ch = 37, K_ra = 38, K_qt = 39, K_qp = 40, K_lq = 41, K_gq = 42, K_eq = 43, K_qa = 44, K_rc = 45, K_cf = 46, K_lw = 47, K_fd = 48, K_np = 49, K_le = 50, K_we = 51, K_lr = 52, K_ep = 53, K_el = 54, K_es = 55, K_dc = 56, K_y0 = 57, K_y1 = 58, K_pi = 59, K_nf = 60, K_ml = 61, K_ly = 62, K_fa = 63, K_fb = 64, K_rb = 65, K_tt = 66;
        const CraneM = [ 651, 689, 681, 636, 608, 590, 581, 526, 463, 441, 429, 423, 419, 418, 416, 415, 413, 412, 410, 407, 404, 402, 399, 397, 395, 393, 391, 389, 385, 383, 381, 380, 380, 649, 682, 672, 630, 602, 572, 535, 485, 448, 433, 425, 420, 417, 414, 413, 412, 411, 409, 408, 406, 403, 401, 398, 396, 394, 392, 391, 389, 385, 383, 381, 380, 380, 642, 662, 653, 621, 592, 560, 518, 470, 440, 425, 419, 417, 414, 411, 410, 409, 408, 407, 405, 404, 402, 400, 398, 396, 394, 392, 391, 389, 385, 383, 381, 380, 380, 629, 641, 634, 613, 586, 555, 515, 473, 444, 427, 418, 417, 415, 412, 410, 409, 408, 407, 405, 403, 401, 399, 397, 396, 394, 392, 391, 389, 385, 383, 382, 380, 380, 616, 621, 616, 601, 581, 553, 513, 476, 449, 432, 422, 421, 419, 416, 413, 411, 410, 408, 405, 403, 401, 399, 398, 396, 394, 392, 391, 388, 385, 383, 382, 381, 380, 602, 603, 598, 586, 570, 546, 513, 479, 453, 437, 428, 425, 422, 419, 417, 414, 410, 407, 405, 402, 400, 399, 398, 396, 394, 393, 391, 388, 385, 383, 382, 381, 380, 588, 587, 580, 567, 551, 529, 503, 477, 456, 441, 431, 425, 421, 418, 415, 411, 408, 405, 402, 400, 399, 398, 397, 395, 394, 393, 390, 387, 385, 383, 381, 381, 380, 574, 572, 561, 547, 528, 505, 482, 462, 444, 432, 422, 416, 411, 407, 405, 402, 400, 397, 396, 395, 395, 395, 394, 394, 394, 392, 389, 387, 385, 383, 381, 381, 380, 559, 557, 545, 526, 503, 480, 460, 443, 428, 417, 409, 402, 397, 394, 392, 391, 389, 388, 388, 389, 389, 390, 391, 392, 391, 390, 388, 387, 385, 383, 381, 381, 381, 541, 542, 528, 505, 480, 459, 441, 426, 413, 404, 396, 390, 385, 382, 380, 380, 380, 380, 381, 383, 384, 387, 388, 388, 388, 388, 388, 386, 384, 383, 381, 381, 381, 766, 549, 510, 486, 463, 443, 426, 413, 401, 393, 386, 380, 375, 372, 371, 372, 373, 375, 377, 379, 381, 382, 384, 386, 387, 387, 387, 385, 383, 382, 381, 381, 381, 839, 660, 489, 469, 453, 436, 418, 405, 395, 386, 379, 373, 369, 367, 366, 367, 370, 372, 374, 376, 378, 380, 383, 384, 386, 386, 386, 385, 384, 383, 382, 381, 381, 819, 665, 462, 447, 445, 433, 419, 407, 398, 390, 382, 373, 368, 366, 364, 365, 367, 370, 372, 375, 377, 380, 383, 384, 386, 387, 387, 386, 384, 383, 382, 381, 381, 792, 650, 457, 437, 428, 426, 417, 407, 399, 392, 386, 377, 370, 368, 366, 367, 369, 371, 374, 377, 379, 382, 384, 386, 388, 388, 388, 387, 386, 384, 382, 381, 381, 785, 651, 452, 432, 421, 414, 408, 400, 397, 389, 382, 377, 374, 372, 370, 371, 373, 376, 378, 381, 384, 386, 388, 390, 391, 390, 390, 389, 386, 385, 383, 381, 381, 742, 531, 448, 432, 422, 416, 409, 402, 395, 389, 385, 383, 380, 378, 377, 378, 380, 382, 385, 388, 390, 392, 394, 394, 394, 394, 392, 390, 387, 385, 383, 382, 381, 730, 503, 446, 432, 424, 417, 411, 405, 399, 394, 391, 388, 385, 384, 383, 384, 386, 388, 391, 394, 397, 399, 401, 400, 399, 397, 394, 391, 389, 386, 383, 382, 381, 540, 482, 445, 433, 424, 419, 413, 408, 402, 397, 393, 391, 388, 387, 387, 388, 390, 392, 396, 400, 403, 405, 405, 404, 402, 399, 397, 393, 390, 386, 384, 382, 381, 544, 481, 446, 434, 425, 420, 414, 408, 404, 400, 396, 393, 391, 391, 390, 391, 393, 396, 400, 403, 406, 408, 408, 407, 404, 401, 398, 394, 390, 387, 384, 382, 381, 537, 475, 444, 434, 427, 421, 416, 412, 406, 403, 400, 398, 396, 396, 396, 397, 399, 402, 404, 407, 409, 410, 410, 408, 406, 403, 399, 395, 391, 388, 385, 382, 381, 537, 475, 445, 436, 428, 423, 418, 414, 410, 407, 405, 403, 403, 403, 403, 404, 406, 407, 409, 410, 411, 411, 411, 409, 407, 404, 401, 396, 392, 388, 385, 382, 381, 539, 479, 447, 438, 431, 426, 422, 418, 414, 412, 410, 410, 410, 410, 410, 411, 411, 412, 413, 413, 413, 413, 412, 411, 408, 405, 401, 397, 393, 389, 385, 382, 381, 533, 478, 450, 441, 434, 430, 426, 423, 420, 418, 417, 416, 416, 416, 416, 416, 416, 416, 416, 416, 416, 415, 414, 412, 409, 406, 402, 398, 393, 389, 386, 382, 381, 535, 480, 452, 444, 438, 434, 431, 429, 426, 425, 423, 422, 422, 421, 421, 420, 419, 419, 419, 419, 419, 418, 416, 413, 410, 407, 402, 398, 394, 389, 386, 383, 381, 540, 486, 455, 446, 440, 437, 434, 432, 429, 428, 426, 426, 425, 424, 423, 422, 421, 421, 421, 421, 420, 419, 417, 414, 411, 407, 403, 399, 394, 390, 386, 383, 381 ];
        const CraneF = [ 605, 640, 670, 648, 621, 600, 561, 476, 442, 428, 419, 415, 413, 414, 415, 415, 415, 414, 413, 410, 407, 404, 400, 396, 393, 387, 383, 378, 374, 371, 369, 368, 369, 601, 633, 655, 637, 608, 577, 522, 465, 437, 425, 417, 413, 411, 411, 411, 412, 412, 411, 411, 409, 406, 403, 399, 396, 392, 387, 382, 378, 374, 371, 369, 368, 369, 592, 619, 635, 620, 595, 562, 511, 460, 434, 420, 414, 411, 410, 409, 408, 409, 409, 409, 408, 407, 404, 401, 398, 395, 391, 386, 382, 378, 374, 371, 370, 369, 369, 581, 603, 616, 607, 586, 556, 508, 463, 438, 423, 415, 413, 411, 410, 409, 409, 410, 409, 408, 406, 403, 400, 398, 394, 390, 385, 381, 378, 374, 371, 370, 369, 369, 569, 587, 598, 592, 578, 551, 508, 467, 442, 428, 419, 417, 415, 414, 412, 412, 411, 410, 408, 405, 403, 400, 397, 394, 389, 385, 381, 377, 373, 371, 370, 369, 369, 556, 571, 579, 575, 564, 542, 507, 471, 446, 432, 424, 421, 419, 417, 416, 415, 412, 410, 407, 404, 401, 399, 396, 393, 388, 384, 381, 377, 374, 371, 370, 369, 369, 542, 556, 561, 557, 545, 525, 500, 473, 450, 437, 428, 423, 419, 416, 415, 412, 409, 406, 403, 401, 399, 397, 394, 390, 386, 383, 379, 376, 374, 371, 370, 369, 369, 528, 541, 544, 537, 524, 504, 482, 462, 445, 432, 422, 415, 409, 406, 404, 402, 400, 398, 396, 395, 393, 392, 389, 387, 384, 381, 378, 375, 374, 371, 370, 369, 369, 516, 526, 528, 519, 503, 483, 463, 446, 431, 419, 410, 402, 396, 393, 392, 391, 389, 387, 387, 386, 386, 385, 384, 383, 382, 379, 377, 375, 373, 371, 369, 369, 369, 508, 511, 514, 503, 485, 465, 447, 431, 418, 407, 398, 391, 385, 381, 380, 379, 378, 378, 378, 379, 379, 380, 380, 379, 379, 378, 377, 375, 373, 371, 369, 369, 369, 550, 502, 499, 489, 471, 451, 434, 419, 407, 397, 388, 381, 376, 372, 371, 371, 372, 372, 373, 373, 374, 376, 376, 377, 377, 377, 376, 374, 372, 371, 370, 369, 369, 778, 515, 484, 477, 463, 444, 426, 412, 401, 390, 382, 375, 370, 367, 366, 367, 368, 368, 370, 370, 372, 373, 375, 376, 376, 376, 375, 374, 372, 371, 370, 369, 369, 765, 509, 467, 466, 459, 443, 428, 415, 404, 394, 382, 374, 369, 366, 364, 364, 366, 367, 368, 370, 371, 373, 375, 375, 376, 377, 376, 374, 373, 372, 370, 369, 369, 542, 484, 463, 452, 450, 439, 427, 416, 406, 397, 388, 377, 372, 368, 367, 366, 367, 369, 370, 372, 373, 375, 377, 377, 378, 378, 377, 376, 374, 373, 371, 369, 369, 499, 477, 459, 446, 437, 428, 420, 414, 405, 393, 386, 381, 376, 373, 371, 371, 372, 373, 375, 376, 378, 379, 380, 381, 381, 380, 379, 377, 375, 373, 371, 370, 369, 500, 476, 457, 447, 438, 430, 420, 411, 402, 396, 392, 387, 382, 380, 378, 378, 378, 380, 381, 383, 384, 385, 386, 385, 384, 383, 381, 379, 376, 373, 371, 370, 369, 499, 474, 457, 448, 440, 432, 423, 416, 408, 402, 397, 393, 389, 386, 385, 385, 385, 386, 389, 390, 392, 392, 392, 391, 389, 386, 383, 380, 377, 374, 371, 370, 369, 499, 474, 457, 449, 442, 434, 426, 419, 411, 405, 400, 396, 392, 390, 389, 389, 390, 391, 394, 396, 398, 398, 397, 395, 392, 389, 386, 381, 378, 375, 372, 370, 369, 501, 475, 459, 450, 442, 435, 427, 421, 413, 407, 403, 399, 396, 394, 393, 393, 394, 395, 397, 400, 402, 402, 400, 398, 394, 391, 387, 383, 379, 375, 372, 370, 369, 500, 475, 460, 452, 444, 436, 430, 423, 417, 412, 408, 404, 401, 400, 399, 399, 399, 401, 402, 403, 404, 403, 402, 399, 396, 392, 388, 384, 379, 376, 373, 370, 369, 501, 476, 462, 454, 446, 439, 433, 427, 421, 417, 413, 411, 409, 408, 406, 406, 406, 406, 407, 407, 406, 405, 403, 400, 397, 393, 389, 385, 380, 377, 373, 370, 369, 506, 480, 464, 456, 449, 442, 437, 431, 426, 422, 420, 417, 416, 415, 413, 412, 411, 411, 410, 410, 408, 407, 404, 402, 399, 394, 390, 386, 381, 377, 373, 370, 369, 507, 481, 467, 459, 453, 447, 441, 436, 432, 429, 426, 424, 422, 421, 419, 417, 416, 414, 414, 413, 411, 409, 406, 403, 400, 395, 391, 386, 382, 377, 374, 371, 369, 508, 483, 469, 463, 457, 452, 447, 443, 439, 435, 433, 430, 428, 426, 424, 421, 419, 418, 417, 416, 413, 411, 408, 405, 400, 396, 391, 387, 382, 378, 374, 371, 369, 512, 486, 471, 465, 459, 454, 450, 446, 442, 439, 436, 433, 431, 429, 426, 423, 421, 420, 419, 417, 415, 412, 409, 406, 401, 397, 392, 387, 383, 378, 374, 371, 369 ];
        function CentreY(femme) { return femme ? 1.5167 : 1.6802; }
        function CentreZ(femme) { return femme ? -0.0262 : -0.0296; }
        function Ss(a, b, x) { let t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
        function Mel(a, b, t) { return a + (b - a) * t; }
        function Borne(x, a, b) { return x < a ? a : x > b ? b : x; }
        function Arrondi(x) { return Math.trunc(Math.floor(x + 0.5)); }
        function Courbe(X, Y, x) { let n = X.length; if (x <= X[0]) return Y[0]; for (let i = 1; i < n; i++) if (x <= X[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (x - X[i - 1]) / (X[i] - X[i - 1]); return Y[n - 1]; }
        let seed = 0; function Rnd() { seed ^= seed << 13; seed >>>= 0; seed ^= seed >>> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296.0; }
        let femme = 0; let crane; let cy = 0, cz = 0;
        function Rs(th, ph)
        {
            th = Math.abs(th); if (th > PI) th = 2 * PI - th; let x = th / (7.5 * DEG), y = (ph + 70 * DEG) / (5 * DEG); x = Borne(x, 0, 23.999); y = Borne(y, 0, 31.999);
            let i = Math.trunc(x), j = Math.trunc(y); let u = x - i, v = y - j; let k = i * 33 + j;
            return ((crane[k] * (1 - v) + crane[k + 1] * v) * (1 - u) + (crane[k + 33] * (1 - v) + crane[k + 34] * v) * u) * 0.00025;
        }
        let dx = 0, dy = 0, dz = 0; function Dir(th, ph) { let c = Math.cos(ph); dx = Math.sin(th) * c; dy = Math.sin(ph); dz = Math.cos(th) * c; }
        let nx = 0, ny = 0, nz = 0;   
        function Normale(x, y, z)
        {
            let ex = x / 0.00925, ey = y / 0.0094, ez = z / 0.0114, l = Math.sqrt(ex * ex + ey * ey + ez * ez); if (l < 1e-9) l = 1; ex /= l; ey /= l; ez /= l;
            let hx = x, hz = z + 0.004, m = Math.sqrt(hx * hx + hz * hz); if (m < 1e-9) { m = 1; hz = 1; } hx /= m; hz /= m;
            let w = Ss(-0.045, -0.12, y); nx = ex + (hx - ex) * w; ny = ey * (1 - w) + 0.12 * w; nz = ez + (hz - ez) * w; l = Math.sqrt(nx * nx + ny * ny + nz * nz); if (l < 1e-9) l = 1; nx /= l; ny /= l; nz /= l;
        }
        const LX = [ 0, 12, 24, 34, 42, 48, 53, 58, 63, 67, 71, 75, 79, 83, 88, 95, 103, 111, 119, 130, 145, 160, 172, 180 ];
        const LM = [ 20.5, 20.8, 22, 23, 21.5, 16.5, 9, -1, -14, -23, -29, -32, -32.5, -29, -17.5, -15.5, -18, -26, -35, -43, -49, -52.5, -53, -51.5 ];
        const LF = [ 19.5, 19.8, 20.8, 21, 19, 14, 7, -1.5, -10, -17, -22.5, -26, -27, -25, -20, -18.5, -21, -28, -36, -43, -48.5, -51, -52, -51 ];
        const LLM = [ 15, 15, 14.8, 13.5, 10.5, 6, 0.5, -7, -15, -22, -28, -31, -30, -26, -17, -15.5, -18, -26, -36, -44, -49.5, -52.5, -53, -51.5 ];
        const LLF = [ 14.5, 14.5, 14, 12.5, 9.5, 5, -0.5, -6.5, -13, -18, -22.5, -25.5, -25.5, -23, -19, -18, -20.5, -27, -35, -43, -48.5, -51, -52, -51 ];
        let longue = 0;
        let ligne = 0;
        function Ligne(th)
        {
            let a = Math.abs(th); if (a > PI) a = 2 * PI - a; let d = a / DEG, l = Courbe(LX, longue ? (femme ? LLF : LLM) : femme ? LF : LM, d);
            if (ligne == 1 || ligne == 3) { let e = (d - 30) / 15; l += (ligne == 1 ? 13 : 4) * Math.exp(-e * e); if (ligne == 1) l += 5 * Ss(26, 0, d); if (ligne == 3) { e = d / 7; l -= 3.5 * Math.exp(-e * e); } }
            return l * DEG;
        }
        function Haut(th) { if (ligne != 2) return PI / 2; let a = Math.abs(th) / DEG; return Mel(Ligne(th), (30 - 12 * Ss(95, 180, a)) * DEG, Ss(54, 72, a)); }
        let v = 0; function S(k) { return v[k]; }
        let tex = 0, fin = 0, niveau = 0; let kV; let plat = 0; let id295;
        let vt = 0, vs = 0, vb = 0, vf = 0, ap = 0, lp = 0, a0 = 0, wx = 0, irr = 0;
        function EnvD(x, y, z) { let l = Math.sqrt(x * x + y * y + z * z); return Env(x / l, y / l, z / l); }
        function EnvT(th, ph) { Dir(th, ph); return Env(dx, dy, dz); }
        function Env(x, y, z) { let wt = Ss(0.45, 0.95, y), wb = Ss(0, 0.8, -z) * (1 - wt), wf = Ss(0.35, 0.9, z) * (1 - wt); return vt * wt + vb * wb + vf * wf + vs * (1 - wt - wb - wf); }
        const KX = new Float64Array(KMAX), KY = new Float64Array(KMAX), KZ = new Float64Array(KMAX); let KN = 0;
        const DX = new Float64Array(600), DY = new Float64Array(600), DZ = new Float64Array(600), DS = new Float64Array(600); let DN = 0;
        const TX = new Float64Array(NMAX), TY = new Float64Array(NMAX), TZ = new Float64Array(NMAX), NX = new Float64Array(NMAX), NY = new Float64Array(NMAX), NZ = new Float64Array(NMAX), SS = new Float64Array(NMAX);
        const BX = new Float64Array(NMAX), BY = new Float64Array(NMAX), BZ = new Float64Array(NMAX), AX = new Float64Array(NMAX), AY = new Float64Array(NMAX), AZ = new Float64Array(NMAX);
        function Kp(x, y, z) { if (KN < KMAX) { KX[KN] = x; KY[KN] = y; KZ[KN] = z; KN++; } }
        function Ks(th, ph, h) { let r = Rs(th, ph) + h; Dir(th, ph); Kp(dx * r, dy * r, dz * r); }
        function Kd(x, y, z, h) { let l = Math.sqrt(x * x + y * y + z * z); if (l < 1e-9) l = 1; x /= l; y /= l; z /= l; let r = Rs(Math.atan2(x, z), Math.asin(Borne(y, -1, 1))) + h; Kp(x * r, y * r, z * r); }
        function Lisser()
        {
            DN = 0; if (KN < 2) return; const M = 9;
            for (let i = 0; i < KN - 1; i++)
            {
                let a = i > 0 ? i - 1 : 0, d = i < KN - 2 ? i + 2 : KN - 1; let t1 = Corde(a, i), t2 = Corde(i, i + 1), t3 = Corde(i + 1, d); if (t1 < 1e-6) t1 = t2; if (t3 < 1e-6) t3 = t2; if (t2 < 1e-6) continue;
                let m1x = Pente(KX[a], KX[i], KX[i + 1], t1, t2), m1y = Pente(KY[a], KY[i], KY[i + 1], t1, t2), m1z = Pente(KZ[a], KZ[i], KZ[i + 1], t1, t2), m2x = Pente(KX[i], KX[i + 1], KX[d], t2, t3), m2y = Pente(KY[i], KY[i + 1], KY[d], t2, t3), m2z = Pente(KZ[i], KZ[i + 1], KZ[d], t2, t3);
                if (a == i) { m1x = 1.5 * (KX[i + 1] - KX[i]) - 0.5 * m2x; m1y = 1.5 * (KY[i + 1] - KY[i]) - 0.5 * m2y; m1z = 1.5 * (KZ[i + 1] - KZ[i]) - 0.5 * m2z; }
                if (d == i + 1) { m2x = 1.5 * (KX[i + 1] - KX[i]) - 0.5 * m1x; m2y = 1.5 * (KY[i + 1] - KY[i]) - 0.5 * m1y; m2z = 1.5 * (KZ[i + 1] - KZ[i]) - 0.5 * m1z; }
                for (let k = i == 0 ? 0 : 1; k <= M; k++)
                {
                    let t = k / M, tt = t * t, u = tt * t, h1 = 2 * u - 3 * tt + 1, h2 = u - 2 * tt + t, h3 = 3 * tt - 2 * u, h4 = u - tt;
                    let x = h1 * KX[i] + h2 * m1x + h3 * KX[i + 1] + h4 * m2x, y = h1 * KY[i] + h2 * m1y + h3 * KY[i + 1] + h4 * m2y, z = h1 * KZ[i] + h2 * m1z + h3 * KZ[i + 1] + h4 * m2z;
                    if (DN >= 600) return; DX[DN] = x; DY[DN] = y; DZ[DN] = z; if (DN == 0) DS[0] = 0; else { let ax = x - DX[DN - 1], ay = y - DY[DN - 1], az = z - DZ[DN - 1]; DS[DN] = DS[DN - 1] + Math.sqrt(ax * ax + ay * ay + az * az); } DN++;
                }
            }
        }
        function Corde(i, j) { let a = KX[i] - KX[j], b = KY[i] - KY[j], c = KZ[i] - KZ[j]; return Math.sqrt(a * a + b * b + c * c); }
        function Pente(p0, p1, p2, t1, t2) { return ((p1 - p0) / t1 * t2 + (p2 - p1) / t2 * t1) / (t1 + t2) * t2; }
        function Long_() { return DN > 0 ? DS[DN - 1] : 0; }
        function SdeY(y) { for (let i = 1; i < DN; i++) if (DY[i] < y && DY[i] < DY[i - 1]) { let t = (DY[i - 1] - y) / Math.max(1e-9, DY[i - 1] - DY[i]); return DS[i - 1] + (DS[i] - DS[i - 1]) * Borne(t, 0, 1); } return Long_(); }
        function SdeLigne(marge) { for (let i = 1; i < DN; i++) { let r = Math.sqrt(DX[i] * DX[i] + DY[i] * DY[i] + DZ[i] * DZ[i]), ph = Math.asin(DY[i] / r); if (DY[i] < DY[i - 1] && ph < Ligne(Math.atan2(DX[i], DZ[i])) - marge) return DS[i]; } return Long_(); }
        let reparti = 1;   
        function Points(n, s0, s1)
        {
            let j = 0; for (let i = 0; i < n; i++)
            {
                let s = s0 + (s1 - s0) * (reparti == 1 ? i / (n - 1) : Math.pow(i / (n - 1), reparti)); while (j < DN - 2 && DS[j + 1] < s) j++; let d = DS[j + 1] - DS[j], t = d > 1e-9 ? Borne((s - DS[j]) / d, 0, 1) : 0;
                TX[i] = Mel(DX[j], DX[j + 1], t); TY[i] = Mel(DY[j], DY[j + 1], t); TZ[i] = Mel(DZ[j], DZ[j + 1], t); SS[i] = s;
            }
        }
        const BYT = [ -0.66, -0.55, -0.45, -0.38, -0.32, -0.28, -0.24, -0.21, -0.18 ];
        const ZFM = [ 0.162, 0.157, 0.143, 0.138, 0.127, 0.110, 0.088, 0.060, 0.036 ], ZFF = [ 0.158, 0.157, 0.150, 0.154, 0.158, 0.134, 0.094, 0.063, 0.034 ];
        const ZBM = [ -0.111, -0.075, -0.057, -0.065, -0.071, -0.072, -0.068, -0.062, -0.057 ], ZBF = [ -0.102, -0.076, -0.042, -0.041, -0.048, -0.051, -0.051, -0.048, -0.045 ];
        function Devant(x, y) { return Courbe(BYT, femme ? ZFF : ZFM, y) - 1.2 * x * x; }
        function Derriere(x, y) { return Courbe(BYT, femme ? ZBF : ZBM, y) + 0.5 * x * x; }
        function Dehors(n, h, avant)
        {
            for (let i = 0; i < n; i++)
            {
                let x = TX[i], y = TY[i], z = TZ[i], hh = i == 0 ? Math.min(h, 0.001) : h, r = Math.sqrt(x * x + y * y + z * z); if (r < 1e-6) continue; let ph = Math.asin(Borne(y / r, -1, 1));
                if (ph > -58 * DEG) { let m = Rs(Math.atan2(x, z), ph) + hh; if (r < m) { let k = m / r; x *= k; y *= k; z *= k; } }
                { let sx = x < 0 ? -1 : 1, a = (x - sx * 0.092) / (0.0175 + hh), b = (y + 0.060) / (0.034 + hh), c = (z + 0.012) / (0.020 + hh), f = a * a + b * b + c * c; if (f < 1 && f > 1e-6) { f = Math.sqrt(f); a /= f; b /= f; c /= f; if (a * sx < 0.35) { a = 0.35 * sx; } x = sx * 0.092 + a * (0.0175 + hh); y = -0.060 + b * (0.034 + hh); z = -0.012 + c * (0.020 + hh); } }
                if (y < -0.085 && y > -0.25) { let a = x, c = z + 0.010, m = Math.sqrt(a * a + c * c), R = (femme ? 0.043 : 0.051) + 0.10 * Ss(-0.15, -0.23, y) * 0.35 + hh; if (m < R && m > 1e-6) { x = a * R / m; z = -0.010 + c * R / m; } }
                if (y < -0.185 && Math.abs(x) < 0.17) { let zf = Devant(x, y) + 0.010 + hh, zb = Derriere(x, y) - 0.010 - hh; if (z < zf && z > zb) z = avant ? zf : zb; }
                TX[i] = x; TY[i] = y; TZ[i] = z;
            }
        }
        let normFixe = 0; let nfx, nfy, nfz;   
        function Normales(n) { if (normFixe) { for (let i = 0; i < n; i++) { NX[i] = nfx; NY[i] = nfy; NZ[i] = nfz; } return; } for (let i = 0; i < n; i++) { Normale(TX[i], TY[i], TZ[i]); NX[i] = nx; NY[i] = ny; NZ[i] = nz; } }
        let WX = 0, WY = 0, WZ = 0, RX = 0, RY = 0, RZ = 0;   
        let asp = 0;                      
        const FY = [ -0.045, -0.095, -0.145, -0.200, -0.250, -0.305, -0.370, -0.450, -0.550, -0.660 ];
        let yBas = 0, raieP = 0, tourb = 0;       
        function CheminT(a, hl, tombe, avance)
        {
            KN = 0; let sg = a >= ap ? 1 : -1, bord = Math.max(0.02, a0 - ap * sg), aa = Math.abs(a), u = Borne((Math.abs(a - ap) - bord) / ((sg > 0 ? PI - ap : PI + ap) - bord), 0, 1), sp = lp * Math.pow(Math.max(0, 1 - u / 0.62), 0.85), ep = 1 - Ss(0.02, 0.30, sp); raieP = sp;
            let sx = Mel(WX, RX, sp), sy = Mel(WY, RY, sp) + 0.10 * sp * (1 - sp), sz = Mel(WZ, RZ, sp); { let l = Math.sqrt(sx * sx + sy * sy + sz * sz); sx /= l; sy /= l; sz /= l; }
            let phx = (-1 - 25 * Ss(60, 175, aa / DEG)) * DEG; Dir(a, phx); let ex = dx, ey = dy, ez = dz, mx = sx + ex, my = sy + ey, mz = sz + ez; { let l = Math.sqrt(mx * mx + my * my + mz * mz); if (l < 1e-6) l = 1; mx /= l; my /= l; mz /= l; }
            mz += avance * (1 - Ss(0.05, 0.45, u)); my += 0.10 * lp * (1 - u); let qx = sy * ez - sz * ey, qy = sz * ex - sx * ez, qz = sx * ey - sy * ex; { let l = Math.sqrt(qx * qx + qy * qy + qz * qz); if (l < 1e-6) l = 1; l = tourb * ep / l; qx *= l; qy *= l; qz *= l; }
            for (let k = 0; k <= 4; k++) { if (k == 4 && tombe && aa < 68 * DEG) break; let t = k == 0 ? -0.055 * ep : k / 4.0, b0 = (1 - t) * (1 - t), b1 = 2 * t * (1 - t), b2 = t * t, bt = b1 * (1 - t), x = sx * b0 + mx * b1 + ex * b2 + qx * bt, y = sy * b0 + my * b1 + ey * b2 + qy * bt, z = sz * b0 + mz * b1 + ez * b2 + qz * bt, l = Math.sqrt(x * x + y * y + z * z); let hk = Env(x / l, y / l, z / l) * hl; if (tombe && k >= 3) hk += (k == 3 ? 0.35 : 1) * 0.0105 * Ss(48, 80, aa / DEG) * Ss(150, 105, aa / DEG); Kd(x, y, z, hk); }
            if (!tombe) { let h0 = Env(ex, ey, ez) * hl; for (let k = 1; k <= 4; k++) { let ph = phx - k * 11 * DEG; if (ph < -61 * DEG) break; Ks(a, ph, h0 * (1 - 0.22 * k) + 0.0015); } return; }
            Suspendu(a, hl, KY[KN - 1] - (aa < 68 * DEG ? 0.030 : 0.018));
        }
        let vj = 0, vl = 0;   
        function Suspendu(a, hl, yHaut)
        {
            let sg = a < 0 ? -1 : 1, aa = Math.abs(a), ca = Math.cos(aa), sa = Math.sin(aa);
            for (let k = 0; k < FY.length; k++)
            {
                let y = FY[k]; if (y > yHaut) continue; let x, z, h = hl * Mel(vj, vl, Ss(-0.10, -0.24, y));
                if (y > -0.18) { let X = k == 0 ? 0.1055 : k == 1 ? 0.1015 : 0.0940, zf = k == 0 ? 0.108 : k == 1 ? 0.100 : 0.088, zb = k == 0 ? -0.104 : k == 1 ? -0.093 : -0.082; x = X * sa; z = -0.005 + (ca > 0 ? zf + 0.005 : -zb - 0.005) * ca; }
                else if (aa < asp) { let f = Borne((aa - 0.6) / (asp - 0.6), 0, 1); x = Mel(0.060, 0.108, f); z = Devant(x, y) + 0.012; if (k == 3) z = Math.max(z, 0.066 + 0.01 * (1 - f)); }
                else { let f = Borne((aa - asp) / (PI - asp), 0, 1); x = 0.120 * Math.pow(1 - f, 0.85); z = Derriere(x, y) - 0.014 - 0.012 * Ss(-0.35, -0.20, y); }
                x *= sg; Normale(x, y, z); Kp(x + nx * h, y, z + nz * h); if (y < yBas - 0.05) break;
            }
        }
        let lAr = 0, balai = 0, montee = 0;
        function CheminA(l, hl, tombe)
        {
            KN = 0; let al = Math.abs(l), sg = l < 0 ? -1 : 1, w = Ss(0, 1, al), th0 = al * lAr; Dir(sg * th0, Ligne(th0) + 0.012); let x0 = dx, y0 = dy, z0 = dz;
            Kd(x0, y0, z0, Env(x0, y0, z0) * hl * 0.6);
            for (let k = 0; k < 5; k++)
            {
                let tl_ = tombe ? 1 : 0, tc = k < 2 ? 0 : PI, pc = (k == 0 ? 52 : k == 1 ? 80 : k == 2 ? 58 : k == 3 ? 18 : -22) * DEG, ts = (k == 0 ? 76 : k == 1 ? 92 : k == 2 ? 112 - 4 * tl_ : k == 3 ? 135 - 17 * tl_ : 152 - 30 * tl_) * DEG, ps = (k == 0 ? 9 : k == 1 ? 9 : k == 2 ? 2 : k == 3 ? -12 : -30) * DEG;
                Dir(sg * tc, pc); let ax = dx, ay = dy, az = dz; Dir(sg * ts, ps); let x = Mel(ax, dx, w), y = Mel(ay, dy, w), z = Mel(az, dz, w);
                let m = 1 - w; x += sg * m * Math.min(1, al * 1.9) * (k < 2 ? 0.62 : k == 2 ? 0.60 : 0.50) * Math.sin(Math.min(1, al * 1.4) * PI / 2) * 0.75; x += balai * (k < 3 ? 0.30 * (k + 1) : 0.7) * (0.25 + 0.75 * m);
                let q = Math.sqrt(x * x + y * y + z * z); Kd(x, y, z, Env(x / q, y / q, z / q) * hl * (k == 0 ? 1 + montee : 1));
            }
            let a = Math.atan2(KX[KN - 1], KZ[KN - 1]); if (tombe) { let sv = asp; asp = 0.5; Suspendu(sg * (PI - Math.pow(al, 0.85) * 86 * DEG), hl, KY[KN - 1] - 0.018); asp = sv; return; }
            for (let k = 1; k <= 3; k++) { let ph = (-28 - 11 * k) * DEG; Ks(a * (1 + 0.015 * k), Math.max(ph, -60 * DEG), Env(0, -0.3, -0.9) * hl * (1 - 0.2 * k) + 0.0015); }
        }
        let QT = 0, QP = 0;
        function CheminN(a, hl)
        {
            let l0 = Ligne(a) + 0.01; if (rasT > 0) l0 = Math.max(l0, Limite(a) + 1 * DEG); Dir(a, l0); CheminV(dx, dy, dz, hl, 0.0040);
        }
        function CheminV(x0, y0, z0, hl, hr)
        {
            KN = 0; Dir(QT, QP); let x1 = dx, y1 = dy, z1 = dz, dt = Math.acos(Borne(x0 * x1 + y0 * y1 + z0 * z1, -1, 1)); if (dt < 0.05) dt = 0.05;
            Kd(x0, y0, z0, hr);
            for (let k = 1; k <= 5; k++)
            {
                let t = k / 5.0, s = Math.sin(Math.min(dt, 2.6)), w0 = s > 0.05 ? Math.sin((1 - t) * Math.min(dt, 2.6)) / s : 1 - t, w1 = s > 0.05 ? Math.sin(t * Math.min(dt, 2.6)) / s : t, bi = 1.35 * Ss(1.5, 2.7, dt) * Math.sin(PI * t), x = x0 * w0 + x1 * w1, y = y0 * w0 + y1 * w1 + bi, z = z0 * w0 + z1 * w1 - bi * 0.30;   
                let l = Math.sqrt(x * x + y * y + z * z); if (l < 1e-6) l = 1; x /= l; y /= l; z /= l; let th = Math.atan2(x, z), ph = Math.asin(Borne(y, -1, 1)), aa = Math.abs(th) / DEG; let mi = -6 * DEG; if (aa > 74 && aa < 118 && ph < mi) ph = mi;   
                Ks(th, ph, k == 5 ? 0.006 : Env(x, y, z) * hl * Math.sin(Math.min(1, t * 1.25) * PI * 0.62));
            }
        }
        let ft = 0; let fl, fLarg;
        function PhiFrange(aa) { return Mel(17, -13.5, fl) * DEG - 7 * DEG * Ss(0.6, 0.95, aa); }   
        function CheminF(u, hl, dl)
        {
            KN = 0; let h = Math.max(vf, 0.007) * hl, sg = u < 0 ? -1 : 1, au = Math.abs(u);
            if (ft == 2)
            {   
                let q = (u + 1) / 2, co = ap >= 0 ? -1 : 1, tr = ap * (1 - 0.25 * q), ts = co * Mel(0.40, 1.16, Math.pow(q, 0.9)), pr = Mel(29, 62, Ss(0, 1, q)) * DEG, pt = Mel(Mel(12, -13, fl), Mel(2, -27, fl), Ss(0.1, 1, q)) * DEG + dl;
                Ks(tr, pr, EnvT(tr, pr) * hl * 0.6); Ks(Mel(tr, ts, 0.22), Mel(pr, pt, 0.16) + 4 * DEG, h * 1.45); Ks(Mel(tr, ts, 0.48), Mel(pr, pt, 0.42) + 4 * DEG, h * 1.4); Ks(Mel(tr, ts, 0.76), Mel(pr, pt, 0.72) + 2 * DEG, h * 1.15); Ks(ts, pt, h * 0.95); Ks(Mel(tr, ts, 1.10), pt - 9 * DEG, h * 0.9); return;
            }
            if (ft == 3)
            {
                let q = au, ts = Mel(Mel(0.74, 0.40, fl), 1.20, q), pt = Mel(Mel(8, -16, fl), Mel(4, -40, fl), Ss(0, 1, q)) * DEG + dl, pr = Mel(28, 62, q) * DEG; let t0 = ap;
                Ks(t0 + sg * 0.03, pr, h * 0.8); Ks(t0 + sg * Mel(0.16, 0.30, q), Mel(pr, 16 * DEG, 0.40), h * 1.5); Ks(Mel(t0, sg * ts, 0.55), Mel(pr, pt, 0.55), h * 1.35); Ks(sg * ts * 0.88, Mel(pr, pt, 0.82), h * 1.05); Ks(sg * ts, pt, h * 1.1); Ks(sg * ts * 1.03, pt - 10 * DEG, h * 1.25); return;
            }
            {
                let ph = PhiFrange(au) + dl, t1 = u * fLarg;
                if (ft == 5) { Ks(t1, Ligne(t1) + 0.01, 0.001); Ks(t1 * 0.98, Ligne(t1) + 8 * DEG, h * 1.2); Ks(t1 * 0.9, 45 * DEG, h * 1.6); Ks(t1 * 0.8, 62 * DEG, h * 1.2); return; }
                let sx = Mel(WX, RX, lp), sy = Mel(WY, RY, lp) + 0.10 * lp * (1 - lp), sz = Mel(WZ, RZ, lp), l = Math.sqrt(sx * sx + sy * sy + sz * sz); sx /= l; sy /= l; sz /= l; Dir(t1, 16 * DEG); let ex = dx, ey = dy, ez = dz, mx = sx + ex, my = sy + ey, mz = sz + ez; l = Math.sqrt(mx * mx + my * my + mz * mz); mx /= l; my /= l; mz /= l; mz += 0.10; my += 0.06;
                for (let k = 0; k <= 4; k++) { let t = k / 4.0, b0 = (1 - t) * (1 - t), b1 = 2 * t * (1 - t), b2 = t * t, x = sx * b0 + mx * b1 + ex * b2, y = sy * b0 + my * b1 + ey * b2, z = sz * b0 + mz * b1 + ez * b2; Kd(x, y, z, Mel(EnvD(x, y, z) * hl, h * 1.1, t * t)); }
                Ks(t1, 3 * DEG, h); Ks(t1 * 1.01, -10 * DEG, h * 0.92); Ks(t1 * 1.02, -22 * DEG, h * 0.95); Ks(t1 * 1.02, -32 * DEG, h);
                sPointe = ph;
            }
        }
        let sPointe = 0;
        let gAl = 0;   
        function Sommet(x, y, z, ax, ay, az, u, w, tx, ty, tz, cl, fx, de)
        {
            P.push(x); P.push(y + cy); P.push(z + cz); N.push(ax); N.push(ay); N.push(az); U.push(u); U.push(w); TG.push(tx); TG.push(ty); TG.push(tz); C.push(cl); C.push(gAl); C.push(fx); C.push(de);
        }
        function Souple(x, y, z, s) { let a = x / 0.1, b = y / 0.0986, c = z / 0.1098, f = Math.sqrt(a * a + b * b + c * c), libre = Math.max(Ss(1.10, 1.60, f), Ss(-0.07, -0.17, y)); return Math.min(1, Math.pow(Math.max(0, s) / 0.32, 1.35)) * (0.25 + 0.75 * libre); }
        let biais = 0;   
        let helice = 0; const HC = new Float64Array(NMAX);   
        let poidsN = 0.38;   
        let fin302 = 0; const DN302 = new Float64Array(NMAX);   
        const QX = new Float64Array(NMAX), QY = new Float64Array(NMAX), QZ = new Float64Array(NMAX), QA = new Float64Array(NMAX), QB = new Float64Array(NMAX), QC = new Float64Array(NMAX), QS = new Float64Array(NMAX), QH = new Float64Array(NMAX), QW = new Float64Array(NMAX), QT_ = new Float64Array(NMAX), QL = new Float64Array(NMAX), EX = new Float64Array(NMAX), EY = new Float64Array(NMAX), EZ = new Float64Array(NMAX), FX = new Float64Array(NMAX), FY302 = new Float64Array(NMAX), FZ = new Float64Array(NMAX), EG = new Float64Array(NMAX), FG = new Float64Array(NMAX);   
        function Tan302(p, q, r, l1, l2) { return ((q - p) / l1 * l2 + (r - q) / l2 * l1) / (l1 + l2); }   
        function Affiner(n, seuil)
        {
            let m = 0, z = 0; let px_ = 0, py_ = 0, pz_ = 0;
            for (let i = 0; i < n; i++)
            {   
                let a = i > 0 ? i - 1 : 0, b = i < n - 1 ? i + 1 : n - 1; let tx = TX[b] - TX[a], ty = TY[b] - TY[a], tz = TZ[b] - TZ[a]; { let l = Math.sqrt(tx * tx + ty * ty + tz * tz); if (l < 1e-9) l = 1; tx /= l; ty /= l; tz /= l; }
                let bx = ty * NZ[i] - tz * NY[i], by = tz * NX[i] - tx * NZ[i], bz = tx * NY[i] - ty * NX[i]; { let l = Math.sqrt(bx * bx + by * by + bz * bz); if (l < 0.08) { bx = px_; by = py_; bz = pz_; l = Math.sqrt(bx * bx + by * by + bz * bz); if (l < 1e-6) { bx = 1; l = 1; } } bx /= l; by /= l; bz /= l; }
                if (i > 0) { if (bx * px_ + by * py_ + bz * pz_ < 0) { bx = -bx; by = -by; bz = -bz; } bx = bx * 0.7 + px_ * 0.3; by = by * 0.7 + py_ * 0.3; bz = bz * 0.7 + pz_ * 0.3; let l = Math.sqrt(bx * bx + by * by + bz * bz); if (l < 1e-6) l = 1; bx /= l; by /= l; bz /= l; } px_ = bx; py_ = by; pz_ = bz; EX[i] = FX[i] = bx; EY[i] = FY302[i] = by; EZ[i] = FZ[i] = bz; EG[i] = FG[i] = (by * tz - bz * ty) * NX[i] + (bz * tx - bx * tz) * NY[i] + (bx * ty - by * tx) * NZ[i] < 0 ? -1 : 1;
            }
            if (n < 3 || n * 2 > NMAX) return n;
            for (let i = 0; i < n; i++) { QX[i] = TX[i]; QY[i] = TY[i]; QZ[i] = TZ[i]; QA[i] = NX[i]; QB[i] = NY[i]; QC[i] = NZ[i]; QS[i] = SS[i]; QH[i] = HC[i]; QW[i] = RW[i]; QT_[i] = RT[i]; QL[i] = SH[i]; }
            for (let i = 0; i < n - 1; i++)
            {
                let ux = QX[i + 1] - QX[i], uy = QY[i + 1] - QY[i], uz = QZ[i + 1] - QZ[i], l = Math.sqrt(ux * ux + uy * uy + uz * uz), q = 0; DN302[i] = 0; if (l < 0.0035 || l > 0.05) continue;
                for (let c = -1; c <= 1; c += 2)
                {
                    let a = i + c; if (a < 0 || a > n - 2) continue; let vx = QX[a + 1] - QX[a], vy = QY[a + 1] - QY[a], vz = QZ[a + 1] - QZ[a], k = Math.sqrt(vx * vx + vy * vy + vz * vz); if (k < 0.001 || k > 0.05) continue; let ex = vx / k - ux / l, ey = vy / k - uy / l, ez = vz / k - uz / l; q = Math.max(q, Math.sqrt(ex * ex + ey * ey + ez * ez));
                }
                if (q > seuil) { DN302[i] = 1; m++; }
            }
            if (m == 0) return n;
            for (let i = 0; i < n; i++)
            {
                TX[z] = QX[i]; TY[z] = QY[i]; TZ[z] = QZ[i]; NX[z] = QA[i]; NY[z] = QB[i]; NZ[z] = QC[i]; SS[z] = QS[i]; HC[z] = QH[i]; RW[z] = QW[i]; RT[z] = QT_[i]; SH[z] = QL[i]; FX[z] = EX[i]; FY302[z] = EY[i]; FZ[z] = EZ[i]; FG[z] = EG[i]; z++; if (i == n - 1 || DN302[i] == 0) continue;
                let p = i > 0 ? i - 1 : 0, a = i + 1, b = i < n - 2 ? i + 2 : n - 1; let l2 = Ecart302(i, a), l1 = Ecart302(p, i), l3 = Ecart302(a, b), dx1 = QX[a] - QX[i], dy1 = QY[a] - QY[i], dz1 = QZ[a] - QZ[i], ax = dx1, ay = dy1, az = dz1, bx = dx1, by = dy1, bz = dz1;
                if (l1 > 0.001 && l1 < 0.05) { ax = Tan302(QX[p], QX[i], QX[a], l1, l2) * l2; ay = Tan302(QY[p], QY[i], QY[a], l1, l2) * l2; az = Tan302(QZ[p], QZ[i], QZ[a], l1, l2) * l2; }
                if (l3 > 0.001 && l3 < 0.05) { bx = Tan302(QX[i], QX[a], QX[b], l2, l3) * l2; by = Tan302(QY[i], QY[a], QY[b], l2, l3) * l2; bz = Tan302(QZ[i], QZ[a], QZ[b], l2, l3) * l2; }
                TX[z] = (QX[i] + QX[a]) * 0.5 + (ax - bx) * 0.125; TY[z] = (QY[i] + QY[a]) * 0.5 + (ay - by) * 0.125; TZ[z] = (QZ[i] + QZ[a]) * 0.5 + (az - bz) * 0.125;
                let nxm = QA[i] + QA[a], nym = QB[i] + QB[a], nzm = QC[i] + QC[a], l = Math.sqrt(nxm * nxm + nym * nym + nzm * nzm); if (l < 0.000001) { nxm = QA[i]; nym = QB[i]; nzm = QC[i]; l = 1; }
                NX[z] = nxm / l; NY[z] = nym / l; NZ[z] = nzm / l; SS[z] = (QS[i] + QS[a]) * 0.5; HC[z] = (QH[i] + QH[a]) * 0.5; RW[z] = (QW[i] + QW[a]) * 0.5; RT[z] = (QT_[i] + QT_[a]) * 0.5; SH[z] = (QL[i] + QL[a]) * 0.5; { let ex = EX[i] + EX[a], ey = EY[i] + EY[a], ez = EZ[i] + EZ[a], k = Math.sqrt(ex * ex + ey * ey + ez * ez); if (k < 0.000001) { ex = EX[i]; ey = EY[i]; ez = EZ[i]; k = 1; } FX[z] = ex / k; FY302[z] = ey / k; FZ[z] = ez / k; FG[z] = EG[i]; } z++;
            }
            return z;
        }
        function Ecart302(i, j) { let a = QX[i] - QX[j], b = QY[i] - QY[j], c = QZ[i] - QZ[j]; return Math.sqrt(a * a + b * b + c * c); }
        function Ruban(n, w, wr, wp, deb, cell, sh, col, bombe, sr)
        {
            if (n < 2) return; if (fin302) { n = Affiner(n, 0.07); if (col == 3 && sh > 0.93) col = 5; } gAl = Rnd(); let u0 = (cell + 0.03) / 8.0, u1 = (cell + 0.97) / 8.0; if (Rnd() < 0.5) { let k = u0; u0 = u1; u1 = k; }
            let b0 = P.length / 3; let tot = 0; AX[0] = 0; for (let i = 1; i < n; i++) { let a = TX[i] - TX[i - 1], b = TY[i] - TY[i - 1], c = TZ[i] - TZ[i - 1]; tot += Math.sqrt(a * a + b * b + c * c); AX[i] = tot; } if (tot < 1e-5) return; let px = 0, py = 0, pz = 0; let boucle = cell == 3; let ra = cell == 4 ? 0.11 : 0.065, qr = Math.min(0.5, 0.006 / tot), v0 = Borne((ra - 0.994 * qr) / (1 - qr), 0.004, ra), vb0 = Rnd(), vbk = (0.86 + 0.30 * Rnd()) / (8 * w);
            for (let i = 0; i < n; i++)
            {
                let a = i > 0 ? i - 1 : 0, b = i < n - 1 ? i + 1 : n - 1; let tx = TX[b] - TX[a], ty = TY[b] - TY[a], tz = TZ[b] - TZ[a]; { let l = Math.sqrt(tx * tx + ty * ty + tz * tz); if (l < 1e-9) l = 1; tx /= l; ty /= l; tz /= l; }
                let bx = ty * NZ[i] - tz * NY[i], by = tz * NX[i] - tx * NZ[i], bz = tx * NY[i] - ty * NX[i]; { let l = Math.sqrt(bx * bx + by * by + bz * bz); if (l < 0.08) { bx = px; by = py; bz = pz; l = Math.sqrt(bx * bx + by * by + bz * bz); if (l < 1e-6) { bx = 1; l = 1; } } bx /= l; by /= l; bz /= l; }
                if (i > 0) { if (bx * px + by * py + bz * pz < 0) { bx = -bx; by = -by; bz = -bz; } bx = bx * 0.7 + px * 0.3; by = by * 0.7 + py * 0.3; bz = bz * 0.7 + pz * 0.3; let l = Math.sqrt(bx * bx + by * by + bz * bz); if (l < 1e-6) l = 1; bx /= l; by /= l; bz /= l; } if (fin302) { bx = FX[i]; by = FY302[i]; bz = FZ[i]; } px = bx; py = by; pz = bz;
                let mx = by * tz - bz * ty, my = bz * tx - bx * tz, mz = bx * ty - by * tx; if (fin302 ? FG[i] < 0 : mx * NX[i] + my * NY[i] + mz * NZ[i] < 0) { mx = -mx; my = -my; mz = -mz; }
                let t = AX[i] / tot, hw = w * 0.5 * (wr + (1 - wr) * Ss(0, 0.28, t)) * (1 - (1 - wp) * Math.pow(Ss(deb, 1, t), 1.15)), bo = hw * bombe * (0.30 + 0.70 * Ss(0.08, 0.60, t)), cl = sh * (0.52 + 0.36 * Ss(-0.004, 0.042, AX[i] + sr * 0.1) + 0.12 * Ss(0, 0.8, t)) * (helice ? HC[i] : 1), fx = Souple(TX[i], TY[i], TZ[i], SS[i]), vv = boucle ? vb0 + AX[i] * vbk : v0 + (0.994 - v0) * t;
                let bt = 0; if (biais != 0) { let th = Math.atan2(TX[i], TZ[i]); bt = biais * (bx * Math.cos(th) - bz * Math.sin(th) < 0 ? -1 : 1) * hw * Ss(0.45, 1, t); }   
                for (let j = 0; j < col; j++)
                {
                    let e = col == 2 ? j * 2 - 1 : 2.0 * j / (col - 1) - 1, hb = col == 2 ? -bo * 0.38 : bo * (0.62 - e * e), pe = boucle ? 1.05 * e : 0.55 * e, ax = mx + bx * pe, ay = my + by * pe, az = mz + bz * pe, l = Math.sqrt(ax * ax + ay * ay + az * az); if (l < 1e-9) l = 1;
                    let wn = 1 - poidsN, qx = ax / l * wn + NX[i] * poidsN, qy = ay / l * wn + NY[i] * poidsN, qz = az / l * wn + NZ[i] * poidsN; l = Math.sqrt(qx * qx + qy * qy + qz * qz); if (l < 1e-9) l = 1;
                    Sommet(TX[i] + bx * hw * e + mx * hb + tx * bt * e, TY[i] + by * hw * e + my * hb + ty * bt * e, TZ[i] + bz * hw * e + mz * hb + tz * bt * e, qx / l, qy / l, qz / l, u0 + (u1 - u0) * (e + 1) * 0.5, vv, tx, ty, tz, cl * (1 - (boucle ? (col == 2 ? 0.20 : 0.42) : 0.10) * Math.abs(e)), fx, 0);
                }
            }
            for (let i = 0; i < n - 1; i++) for (let j = 0; j < col - 1; j++) { let a = b0 + i * col + j, b = a + 1, c = a + col, d = c + 1; I.push(a); I.push(c); I.push(b); I.push(b); I.push(c); I.push(d); }
        }
        const RW = new Float64Array(NMAX), RT = new Float64Array(NMAX), SH = new Float64Array(NMAX);
        function Tuyau(n, k, natte, motif, bout)
        {
            if (n < 2) return; if (fin302) { n = Affiner(n, 0.07); k = Math.trunc((k * 1.5)); } gAl = Rnd(); let b0 = P.length / 3; let s = 0, px = 0, py = 0, pz = 0;
            for (let i = 0; i < n; i++)
            {
                let a = i > 0 ? i - 1 : 0, b = i < n - 1 ? i + 1 : n - 1; let tx = TX[b] - TX[a], ty = TY[b] - TY[a], tz = TZ[b] - TZ[a]; { let l = Math.sqrt(tx * tx + ty * ty + tz * tz); if (l < 1e-9) l = 1; tx /= l; ty /= l; tz /= l; }
                if (i > 0) { let c = TX[i] - TX[i - 1], d = TY[i] - TY[i - 1], e = TZ[i] - TZ[i - 1]; s += Math.sqrt(c * c + d * d + e * e); }
                let bx = ty * NZ[i] - tz * NY[i], by = tz * NX[i] - tx * NZ[i], bz = tx * NY[i] - ty * NX[i]; { let l = Math.sqrt(bx * bx + by * by + bz * bz); if (l < 0.05) { bx = px; by = py; bz = pz; l = 1; if (i == 0) { bx = 1; } } bx /= l; by /= l; bz /= l; } if (i > 0 && bx * px + by * py + bz * pz < 0) { bx = -bx; by = -by; bz = -bz; } px = bx; py = by; pz = bz;
                let mx = by * tz - bz * ty, my = bz * tx - bx * tz, mz = bx * ty - by * tx, fx = Souple(TX[i], TY[i], TZ[i], SS[i]); if (mx * NX[i] + my * NY[i] + mz * NZ[i] < 0) { mx = -mx; my = -my; mz = -mz; }
                for (let j = 0; j <= k; j++)
                {
                    let an = 2 * PI * j / k, ca = Math.cos(an), sa = Math.sin(an), ax = bx * ca + mx * sa, ay = by * ca + my * sa, az = bz * ca + mz * sa, uu, vv;
                    if (natte) { let q = j / k * 2; q = q > 1 ? 2 - q : q; uu = 0.875 + 0.125 * (0.14 + 0.72 * q); vv = 0.25 + 0.25 * (0.02 + 0.96 * Dent(s / motif)); }
                    else { uu = 0.75 + 0.125 * (0.04 + 0.92 * Math.abs((j / k * 2) % 2 - 1)); vv = 0.02 + 0.96 * Tri(s / 0.22); }
                    Sommet(TX[i] + bx * ca * RW[i] + mx * sa * RT[i], TY[i] + by * ca * RW[i] + my * sa * RT[i], TZ[i] + bz * ca * RW[i] + mz * sa * RT[i], ax, ay, az, uu, vv, tx, ty, tz, SH[i], fx, 1);
                }
            }
            for (let i = 0; i < n - 1; i++) { if (natte && Math.floor(SH2(i, motif)) != Math.floor(SH2(i + 1, motif)) && false) continue; for (let j = 0; j < k; j++) { let a = b0 + i * (k + 1) + j, b = a + 1, c = a + k + 1, d = c + 1; I.push(a); I.push(c); I.push(b); I.push(b); I.push(c); I.push(d); } }
            if (bout) { let e = n - 1, q = P.length / 3; Sommet(TX[e], TY[e], TZ[e], NX[e], NY[e], NZ[e], 0.81, 0.5, 0, -1, 0, SH[e] * 0.8, Souple(TX[e], TY[e], TZ[e], SS[e]), 1); for (let j = 0; j < k; j++) { I.push(b0 + e * (k + 1) + j); I.push(q); I.push(b0 + e * (k + 1) + j + 1); } }
        }
        function SH2(i, m) { return i / m; }
        function Dent(x) { return x - Math.floor(x); }
        function Tri(x) { let t = Dent(x * 0.5) * 2; return t > 1 ? 2 - t : t; }
        let phase = 0, plonge = 1; let devantEpaule;
        function Poser(s0, s1, w, cell, sh, courbe, derive, wr, wp, deb, col, hmin, lever)
        {
            let L = s1 - s0; if (L < 0.010 || DN < 2) return; if (tex >= 3) { Touffes(s0, s1, w * 1.2, sh); return; }
            if (tex == 2 && L >= 0.022 && sh > 0.81)   
            {   
                let nb = niveau > 0 || w < 0.017 ? 1 : 2; let gr = tailleB * (0.80 + 0.45 * Rnd()); for (let k = 0; k < nb; k++) { let x = nb == 1 ? 0 : (k - 0.5) * w * 0.62, ro = k == 0 ? 0 : 0.012 * Rnd(); Spirale(s0 + ro, s1 - 0.10 * L * Rnd() * k, x, 0.0066 * gr, sh * (k == 0 ? 1 : 0.93), courbe, hmin); } return;
            } let loin = niveau > 0; let tx = tex; if (L < 0.028 && tx == 2) tx = 1; let lam = tx == 1 ? 0.085 * (0.92 + 0.20 * Rnd()) : 0.100 * (0.80 + 0.42 * Rnd());
            let n = Math.trunc(Math.ceil(L / (loin ? 0.034 : 0.0175))) + 1; if (tx == 1) n = Math.max(n, Math.trunc(Math.ceil(L / lam * (loin ? 3.2 : 5.5))) + 1); n = Math.min(loin ? 14 : 22, Math.max(loin ? 3 : 5, n));
            Points(n, s0, s1); Normales(n); let r0 = Math.sqrt(TX[0] * TX[0] + TY[0] * TY[0] + TZ[0] * TZ[0]), e0 = r0 - Rs(Math.atan2(TX[0], TZ[0]), Math.asin(Borne(TY[0] / r0, -1, 1))) - 0.0012, amp = tx == 1 ? 0.0080 + 0.0030 * Rnd() : 0.0042 + 0.0034 * Rnd(), jp = (Rnd() - 0.5) * (tx == 1 ? 0.9 : 4.2); if (e0 < 0 || TY[0] < -0.10) e0 = 0; e0 *= plonge;
            for (let i = 0; i < n; i++) { BX[i] = TX[i]; BY[i] = TY[i]; BZ[i] = TZ[i]; }
            for (let i = 0; i < n; i++)
            {
                let t = i / (n - 1), s = SS[i] - s0, c = Ss(0.45, 1, t), o = -e0 * (1 - Ss(0, Math.min(0.030 + 0.016 * Ss(0.5, 1, plonge), L * 0.4), s)) + courbe * c * c + lever * Math.sin(Math.min(1, t * 1.6) * PI); let a = i > 0 ? i - 1 : 0, b = i < n - 1 ? i + 1 : n - 1;
                let ux = BX[b] - BX[a], uy = BY[b] - BY[a], uz = BZ[b] - BZ[a], bx = uy * NZ[i] - uz * NY[i], by = uz * NX[i] - ux * NZ[i], bz = ux * NY[i] - uy * NX[i], l = Math.sqrt(bx * bx + by * by + bz * bz); if (l < 1e-9) l = 1; bx /= l; by /= l; bz /= l; let lat = derive * Math.pow(t, 1.6);
                if (tx == 1) { let f = 2 * PI * SS[i] / lam + phase + jp, A = amp * Ss(0.010, 0.085, s) * Math.min(1, L / 0.09); lat += A * Math.sin(f); o += A * 0.42 * Math.sin(f + 1.1); }
                if (tx >= 2) { let f = 2 * PI * SS[i] / lam + phase + jp, A = amp * Ss(0.004, 0.045, s) * (1 + 0.5 * t); lat += A * Math.sin(f); o += A * 0.6 * Math.sin(f * 1.31 + jp); }
                TX[i] += NX[i] * o + bx * lat; TY[i] += NY[i] * o + by * lat; TZ[i] += NZ[i] * o + bz * lat;
            }
            Dehors(n, hmin, devantEpaule);
            if (tx >= 2 && w > 0.010) Ruban(n, w, Math.min(wr, 0.55), Math.max(wp, 0.30), Math.max(deb, 0.62), 3, sh * sh * (0.86 + 0.14 * Rnd()), loin ? Math.min(col, 2) : col, 0.85, 0);   
            else Ruban(n, w, wr, wp, deb, cell == 3 ? 5 : cell, sh, loin ? Math.min(col, 2) : col, 0.36, 0);
        }
        let eco = 1;   
        function Spirale(s0, s1, cote, R, sh, courbe, hmin)
        {
            let L = s1 - s0, lam = R * (L > 0.20 ? 6.2 : L > 0.13 ? 5.2 : 4.4) * (0.88 + 0.26 * Rnd()) / Math.sqrt(eco); if (L < 0.015) return; let loin = niveau > 0; let pt = (loin ? 4.0 : L > 0.20 ? 6.0 : 6.6) * Math.sqrt(eco); let n = Math.min(loin ? 24 : 64, Math.max(loin ? 5 : 9, Math.trunc(Math.ceil(L / lam * pt)) + 1));
            Points(n, s0, s1); Normales(n); let r0 = Math.sqrt(TX[0] * TX[0] + TY[0] * TY[0] + TZ[0] * TZ[0]), e0 = r0 - Rs(Math.atan2(TX[0], TZ[0]), Math.asin(Borne(TY[0] / r0, -1, 1))) - 0.0012, f0 = Rnd() * 2 * PI, sens = Rnd() < 0.5 ? -1 : 1, fuite = (Rnd() - 0.5) * 0.016; if (e0 < 0 || TY[0] < -0.10) e0 = 0; e0 *= plonge;
            for (let i = 0; i < n; i++) { BX[i] = TX[i]; BY[i] = TY[i]; BZ[i] = TZ[i]; }
            for (let i = 0; i < n; i++)
            {
                let t = i / (n - 1), s = SS[i] - s0, A = R * Ss(-0.004, 0.026, s) * (1 + 0.22 * Math.sin(t * 5 + f0) - 0.25 * Ss(0.72, 1, t)), f = f0 + sens * 2 * PI * s / lam, c = Math.cos(f), q = Math.sin(f), o = -e0 * (1 - Ss(0, Math.min(0.030, L * 0.4), s)) + A * (0.75 + c) + courbe * Ss(0.45, 1, t), lat = cote * Ss(0, 0.03, s) + A * q + fuite * t * t; let a = i > 0 ? i - 1 : 0, b = i < n - 1 ? i + 1 : n - 1;
                let ux = BX[b] - BX[a], uy = BY[b] - BY[a], uz = BZ[b] - BZ[a], bx = uy * NZ[i] - uz * NY[i], by = uz * NX[i] - ux * NZ[i], bz = ux * NY[i] - uy * NX[i], l = Math.sqrt(bx * bx + by * by + bz * bz); if (l < 1e-9) l = 1; bx /= l; by /= l; bz /= l;
                TX[i] += NX[i] * o + bx * lat; TY[i] += NY[i] * o + by * lat; TZ[i] += NZ[i] * o + bz * lat; let g = Ss(0, 0.02, s); nfx = NX[i]; nfy = NY[i]; nfz = NZ[i]; NX[i] = nfx * Mel(1, c, g) + bx * q * g; NY[i] = nfy * Mel(1, c, g) + by * q * g; NZ[i] = nfz * Mel(1, c, g) + bz * q * g; HC[i] = 1 - 0.46 * g * (0.5 - 0.5 * c);
            }
            Dehors(n, hmin, devantEpaule); helice = true; let pn = poidsN; poidsN = 0.55; Ruban(n, R * (loin ? 2.7 : 1.75), 0.75, 0.30, 0.80, L > 0.05 ? 4 : 0, sh * (0.90 + 0.14 * Rnd()), loin ? 2 : 2, 0.2, 0); poidsN = pn; helice = false;
        }
        function Racine(sp) { return Mel(0.30, 1, Ss(0.50, 0.95, sp)); }   
        function Pointe(nette) { let r = Rnd(); if (r < nette) return 4; r = Rnd(); if (tex >= 2) return r < 0.62 ? 0 : 1; return r < 0.38 ? 0 : r < 0.76 ? 1 : 2; }
        let rasH = 0, rasD = 0, mRas = 0.02, mEp = 0; let rasT;   
        function Limite(th) { let a = Math.abs(th) / DEG; if (rasT == 3) return rasH * DEG; return Mel(Ligne(th) / DEG - 2, rasH - (rasT == 1 ? 14 : 8) * Ss(100, 172, a), Ss(50, 68, a)) * DEG; }
        const TH318 = [ 0, 10, 20, 30, 39, 47, 53.5, 59, 63.5, 67.5, 71, 75, 79.5, 84, 88, 92, 98, 105, 113, 122, 132, 143.5, 155.5, 168, 180 ], U318 = [ 0, 0.5, 1, 1.5, 2, 2.5, 3, 10 / 3.0, 11 / 3.0, 4, 13 / 3.0, 14 / 3.0, 5, 16 / 3.0, 17 / 3.0, 6, 19 / 3.0, 20 / 3.0, 7, 7.5, 8, 8.5, 9, 9.5, 10 ];
        const TL318 = [ 0, 20, 38, 50, 59, 66, 73, 81, 88, 97, 108, 124, 142, 161, 180 ], UL318 = [ 0, 1, 2, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 8, 9, 10 ];
        function Col318(T, e) { let m = T.length - 1; let a = Math.abs(e) * m; let i = Math.min(m - 1, Math.trunc(a)); return (T[i] + (T[i + 1] - T[i]) * (a - i)) * (e < 0 ? -1 : 1); }   
        let masse = 0;   
        function Calotte(h, ras)
        {
            let fi = fin302 && (ras || rasT > 0) ? 2 : 1, NT = (niveau > 0 ? 28 : ras ? 40 : 48) * fi, NP = niveau > 0 ? 8 : ras || rasT > 0 ? 13 : 9, b0 = P.length / 3; gAl = 0.5;
            for (let j = 0; j <= NP; j++) for (let i = 0; i <= NT; i++)
                {
                    let e318 = 2.0 * i / NT - 1, th = ras ? e318 * PI : Col318(niveau > 0 ? TL318 : TH318, e318) * DEG, l0 = Ligne(th) - (tex == 2 && !ras ? (longue ? 3 : 8) * DEG * Ss(6, 20, Math.abs(th) / DEG) * Ss(74, 62, Math.abs(th) / DEG) : 0), l1 = Math.max(l0 + 0.02, Haut(th)), w = j / NP, arc = (l1 - l0) * 0.1, d = j == 0 ? 0 : j == 1 ? 0.0065 : j == 2 ? 0.0145 : 0.0145 + (arc - 0.0145) * Math.pow((j - 2.0) / (NP - 2), 1.0); if (niveau > 0) d = arc * w; if (d > arc) d = arc;
                    let ph = l0 + (l1 - l0) * (arc > 0 ? d / arc : 0), dens = Ss(-0.004, 0.0135, d) * 0.96 + 0.04, hh = Math.max(h, 0.0024) * Ss(-0.006, 0.010, d) + 0.0006 + (niveau > 0 ? 0.0024 : 0.0006 * Ss(0.004, 0.030, d)); if (masse > 0) { Dir(th, ph); hh += masse * Env(dx, dy, dz) * Ss(0.014, 0.055, d); } if (niveau > 0) dens = j == 0 ? 0.45 : 1; if (ligne == 2) dens *= Ss(0, 0.022, arc - d) * Ss(52 * DEG, 66 * DEG, Math.abs(th));
                    if (rasT > 0) { let li = Limite(th), q = li < l0 + 0.02 ? 1 : Ss(l0, li, ph); let de = li < l0 + 0.02 || !ras ? 1 : Mel(Math.max(rasD, 0.88), 1, q); dens *= de; hh = 0.0024 * Ss(-0.006, 0.010, d) + 0.0006 + (niveau > 0 ? 0.0024 : 0) + Math.max(0, hh - 0.0030 - (niveau > 0 ? 0.0024 : 0)) * Ss(li - 0.05, li + 0.08, ph); }
                    let r = Rs(th, ph) + hh; Dir(th, ph); let x = dx * r, y = dy * r, z = dz * r; Normale(x, y, z); let ax = nx, ay = ny, az = nz, uu, vv;
                    if (ras) { uu = 0.875 + 0.125 * (0.03 + 0.94 * Tri(i / fi)); vv = 0.25 * (0.02 + 0.96 * Tri(d / 0.036)); } else { uu = 0.75 + 0.125 * (0.03 + 0.94 * Tri(Math.abs(Col318(niveau > 0 ? UL318 : U318, e318)))); vv = 0.02 + 0.96 * Tri(d / 0.2); }
                    Sommet(x, y, z, ax, ay, az, uu, vv, -Math.sin(th) * Math.sin(ph), Math.cos(ph), -Math.cos(th) * Math.sin(ph), ras ? Borne(dens * S(K_dc), 0.02, 1) : masse > 0 ? 0.50 + 0.20 * Ss(0.02, 0.06, d) : niveau > 0 && rasT > 0 ? 0.80 : 0.50, 0, ras ? Math.max(0.02, Ss(-0.002, 0.0125, d)) : Math.max(0.02, dens * (rasT > 0 ? 1 : S(K_dc))));
                }
            for (let j = 0; j < NP; j++) for (let i = 0; i < NT; i++) { let a = b0 + j * (NT + 1) + i, b = a + 1, c = a + NT + 1, d = c + 1; I.push(a); I.push(b); I.push(c); I.push(b); I.push(d); I.push(c); }
        }
        function Courts318(haut, bas, ou)
        {
            if (niveau > 0 || plat) return; let sv = seed; let ga = PI * (3 - Math.sqrt(5)); let N0 = ou == 1 ? 1500 : 1700; let frise = tex >= 2;
            for (let k = 0; k < N0; k++)
            {
                let y = 1 - (k + 0.5) / N0 * 1.86, ph = Math.asin(Borne(y, -1, 1)), t0 = k * ga, r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), r4 = Rnd(); ph += (r1 - 0.5) * 5 * DEG; let th = Math.atan2(Math.sin(t0), Math.cos(t0)) + (r4 - 0.5) * 5 * DEG / Math.max(0.4, Math.cos(ph)); if (th > PI) th -= 2 * PI; if (th < -PI) th += 2 * PI;
                let li = Ligne(th), aa = Math.abs(th); if (ph < li + 0.8 * DEG) continue; if (ou == 0 && ph > Limite(th) + 5 * DEG) continue; if (ou == 2 && (aa < 57 * DEG || aa > 128 * DEG || ph > li + 17 * DEG)) continue;
                let sg = th < 0 ? -1 : 1, t = Ss(0, 22 * DEG, ph - li), L = Mel(bas, haut, t) * (0.80 + 0.45 * r1), w = Mel(0.0080, 0.0125, t) * (0.80 + 0.45 * r2), ar = 0.50 * Ss(66 * DEG, 88 * DEG, aa) * Ss(150 * DEG, 112 * DEG, aa) + (r3 - 0.5) * (frise ? 1.6 : 0.60);
                let bx = Math.sin(th) * Math.sin(ph), by = -Math.cos(ph), bz = Math.cos(th) * Math.sin(ph), fx, fy, fz; if (ou == 1 && ph > 35 * DEG) { let u = Ss(35 * DEG, 70 * DEG, ph); bx = Mel(bx, 0, u); by = Mel(by, -0.1, u); bz = Mel(bz, 1, u); }
                fx = bx + sg * Math.cos(th) * ar; fy = by; fz = bz - sg * Math.sin(th) * ar; let l0 = Math.sqrt(fx * fx + fy * fy + fz * fz); if (l0 < 1e-6) continue;
                Dir(th, ph); let r0 = Rs(th, ph), h0 = Mel(0.0014, 0.0030, t), h1 = h0 + Mel(0.0016, 0.0034, t) + 0.0016 * r4 + (frise ? 0.0014 : 0), x0 = dx * r0, y0 = dy * r0, z0 = dz * r0; let n = L > 0.0140 ? 3 : 2;
                for (let i = 0; i < n; i++) { let q = i / (n - 1), x = x0 + fx / l0 * L * q, z = z0 + fz / l0 * L * q, yy = y0 + fy / l0 * L * q, m = Math.sqrt(x * x + yy * yy + z * z), rr = (Rs(Math.atan2(x, z), Math.asin(Borne(yy / m, -1, 1))) + Mel(h0, h1, q)) / m; TX[i] = x * rr; TY[i] = yy * rr; TZ[i] = z * rr; SS[i] = 0.003 * q; }
                Dehors(n, 0.0012, true); Normales(n); poidsN = 0.80; Ruban(n, w, 0.80, 0.10, 0.10, r2 < 0.45 ? 0 : r2 < 0.8 ? 1 : 2, 0.78 + 0.20 * r3, 2, 0.70, 0.34); poidsN = 0.38;
            }
            seed = sv;
        }
        function Naissance318()
        {
            if (niveau > 0 || plat) return; let sv = seed; let N0 = 96; for (let k = 0; k < N0; k++)
            {
                let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), e = ((k - k % 2) * 0.5 + 0.2 + 0.6 * r1) / (N0 * 0.5), d = e < 0.22 ? 46 * e / 0.22 : e < 0.80 ? 46 + 66 * (e - 0.22) / 0.58 : 112 + 66 * (e - 0.80) / 0.20, a = (k % 2 == 0 ? 1 : -1) * d * DEG; CheminN(a, 0.55 + 0.25 * r2); Lisser(); let L = 0.020 + 0.016 * r3; if (Long_() < L + 0.01) continue; let n = 3; Points(n, 0, L); Normales(n);
                Dir(a, Ligne(a) - (0.4 + 2.2 * r2) * DEG); let r0 = Rs(a, Ligne(a)) + 0.0010; TX[0] = dx * r0; TY[0] = dy * r0; TZ[0] = dz * r0; Dehors(n, 0.0024, true); for (let i = 1; i < n; i++) { TX[i] += NX[i] * 0.0016; TY[i] += NY[i] * 0.0016; TZ[i] += NZ[i] * 0.0016; }
                poidsN = 0.70; Ruban(n, 0.0085 + 0.0045 * r1, 0.22, 0.60, 0.55, r3 < 0.5 ? 5 : 0, 0.86 + 0.10 * r2, 2, 0.5, 0.34); poidsN = 0.38;
            }
            seed = sv;
        }
        function Natte(s0, s1, w, sh, plat_, effile)
        {
            let L = s1 - s0, motif = w * (niveau > 0 ? 4.2 : 2.1), uv0 = 0.875 + 0.125 * 0.13, uv1 = 0.875 + 0.125 * 0.87; if (L < 0.015) return; let m = Math.max(1, Arrondi(L / motif)), par = niveau > 0 ? 1 : motif > 0.050 ? 3 : motif > 0.029 || L < 0.16 ? 2 : 1; gAl = Rnd(); let px = 0, py = 0, pz = 0;
            for (let q = 0; q < m; q++)
            {
                Points(par + 3, s0 + L * (q - 1.0 / par) / m, s0 + L * (q + 1 + 1.0 / par) / m); let n = par + 3; Normales(n); if (radial307) for (let i = 0; i < n; i++) { let l = Math.sqrt(TX[i] * TX[i] + TY[i] * TY[i] + TZ[i] * TZ[i]); NX[i] = TX[i] / l; NY[i] = TY[i] / l; NZ[i] = TZ[i] / l; } if (envers) for (let i = 0; i < n; i++) { NX[i] = -NX[i]; NY[i] = -NY[i]; NZ[i] = -NZ[i]; } let b0 = P.length / 3;
                for (let i = 1; i < n - 1; i++)
                {
                    let tx = TX[i + 1] - TX[i - 1], ty = TY[i + 1] - TY[i - 1], tz = TZ[i + 1] - TZ[i - 1], l = Math.sqrt(tx * tx + ty * ty + tz * tz); if (l < 1e-9) l = 1; tx /= l; ty /= l; tz /= l; let bx = ty * NZ[i] - tz * NY[i], by = tz * NX[i] - tx * NZ[i], bz = tx * NY[i] - ty * NX[i]; l = Math.sqrt(bx * bx + by * by + bz * bz); if (l < 0.08) { bx = px; by = py; bz = pz; l = 1; } bx /= l; by /= l; bz /= l;
                    if ((q > 0 || i > 1) && bx * px + by * py + bz * pz < 0) { bx = -bx; by = -by; bz = -bz; } px = bx; py = by; pz = bz; let mx = by * tz - bz * ty, my = bz * tx - bx * tz, mz = bx * ty - by * tx; if (mx * NX[i] + my * NY[i] + mz * NZ[i] < 0) { mx = -mx; my = -my; mz = -mz; }
                    let t = (q + (i - 1.0) / par) / m, hw = w * 0.5 * (effile ? 1 - 0.55 * Ss(0.55, 1, t) : 1), v0 = 0.25 + 0.25 * (0.012 + 0.976 * (i - 1.0) / par), fx = Souple(TX[i], TY[i], TZ[i], SS[i]), cl = sh * (0.62 + 0.38 * Ss(0, 0.2, t));
                    for (let j = 0; j < 3; j++) { let e = j - 1, hb = (j == 1 ? 0.62 : -0.30) * hw * plat_, ax = mx + bx * 0.8 * e, ay = my + by * 0.8 * e, az = mz + bz * 0.8 * e; l = Math.sqrt(ax * ax + ay * ay + az * az); Sommet(TX[i] + bx * hw * e + mx * hb, TY[i] + by * hw * e + my * hb, TZ[i] + bz * hw * e + mz * hb, ax / l, ay / l, az / l, j == 0 ? uv0 : j == 1 ? (uv0 + uv1) * 0.5 : uv1, v0, tx, ty, tz, cl * (j == 1 ? 1 : 0.86), fx, 0); }
                }
                for (let i = 0; i < par; i++) for (let j = 0; j < 2; j++) { let a = b0 + i * 3 + j, b = a + 1, c = a + 3, d = c + 1; I.push(a); I.push(c); I.push(b); I.push(b); I.push(c); I.push(d); }
            }
        }
        function Tresse(w) { Natte(0, Long_() * 0.985, w, 1.0, 0.95, true); if (niveau == 0) { envers = true; Natte(0, Long_() * 0.985, w, 0.8, 0.95, true); envers = false; } }
        let envers = 0;
        function Touffe(x, y, z, ax, ay, az, tx, ty, tz, w, h, sh, leve, fx)
        {
            let d = tx * ax + ty * ay + tz * az; tx -= ax * d; ty -= ay * d; tz -= az * d; let l = Math.sqrt(tx * tx + ty * ty + tz * tz); if (l < 1e-6) return; tx /= l; ty /= l; tz /= l; let bx = ty * az - tz * ay, by = tz * ax - tx * az, bz = tx * ay - ty * ax; gAl = Rnd(); let b0 = P.length / 3, nv = niveau > 0 ? 1 : 2; let inv = Rnd() < 0.5;
            for (let i = 0; i <= nv; i++) for (let j = 0; j < 3; j++)
                {
                    let e = j - 1, f = i / nv * 2 - 1, hb = -0.20 * w * e * e - 0.10 * h * f * f + leve * (f + 1) * 0.5, qx = ax + bx * e * 0.22 + tx * f * 0.18, qy = ay + by * e * 0.22 + ty * f * 0.18, qz = az + bz * e * 0.22 + tz * f * 0.18; l = Math.sqrt(qx * qx + qy * qy + qz * qz);
                    Sommet(x + bx * w * 0.5 * e + tx * h * 0.5 * f + ax * hb, y + by * w * 0.5 * e + ty * h * 0.5 * f + ay * hb, z + bz * w * 0.5 * e + tz * h * 0.5 * f + az * hb, qx / l, qy / l, qz / l, 0.875 + 0.125 * (0.02 + 0.96 * (inv ? 1 - j * 0.5 : j * 0.5)), 0.5 + 0.25 * (0.02 + 0.96 * i / nv), tx, ty, tz, sh, fx, 0);
                }
            for (let i = 0; i < nv; i++) for (let j = 0; j < 2; j++) { let a = b0 + i * 3 + j, b = a + 1, c = a + 3, e = c + 1; I.push(a); I.push(c); I.push(b); I.push(b); I.push(c); I.push(e); }
        }
        function Touffes(s0, s1, w, sh)
        {
            let L = s1 - s0, pas = (niveau > 0 ? 0.050 : 0.0265) * (1 + 0.65 * Ss(0.22, 0.60, L)); let n = Math.max(1, Arrondi(L / pas)); for (let k = 0; k < n; k++)
            {
                let s = s0 + L * (k + 0.5) / n; let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(); Points(3, Math.max(0, s - 0.012), Math.min(Long_(), s + 0.012)); Dehors(3, 0.006, devantEpaule); Normales(3); let x = TX[1], y = TY[1], z = TZ[1], ax = NX[1], ay = NY[1], az = NZ[1], tx = TX[2] - TX[0], ty = TY[2] - TY[0], tz = TZ[2] - TZ[0], fl2 = Souple(x, y, z, s) * 0.8; let o = (r1 - 0.4) * 0.010;
                let q = (r2 - 0.5) * 1.6, bx = ty * az - tz * ay, by = tz * ax - tx * az, bz = tx * ay - ty * ax; tx += bx * q; ty += by * q; tz += bz * q; let ll = Math.sqrt(bx * bx + by * by + bz * bz); if (ll < 1e-9) ll = 1; let g = (r3 - 0.5) * 0.012 / ll; ax += bx / ll * (r3 - 0.5) * 0.7; ay += by / ll * (r3 - 0.5) * 0.7; az += bz / ll * (r3 - 0.5) * 0.7; ll = Math.sqrt(ax * ax + ay * ay + az * az); ax /= ll; ay /= ll; az /= ll;
                Touffe(x + ax * o + bx * g, y + ay * o + by * g, z + az * o + bz * g, ax, ay, az, tx, ty, tz, w * (0.95 + 0.3 * r1) * (1 - 0.25 * k / n), pas * 1.55 * (0.95 + 0.25 * r2), sh * (0.82 + 0.22 * r3), 0.006 * r2, fl2);
            }
        }
        function Epi(th, ph, fx_, fy, fz, leve, L, w, courbure, sh, cell, wp)
        {
            if (plat) { leve *= 0.10; L = Math.min(L * 0.7, 0.045); courbure = 0; } let r = Rs(th, ph); Dir(th, ph); let x = dx * r, y = dy * r, z = dz * r; Normale(x, y, z); let ax = nx, ay = ny, az = nz, d = fx_ * ax + fy * ay + fz * az; fx_ -= ax * d; fy -= ay * d; fz -= az * d; let l = Math.sqrt(fx_ * fx_ + fy * fy + fz * fz); if (l < 1e-6) return; fx_ /= l; fy /= l; fz /= l;
            let n = niveau > 0 || L < 0.026 ? 3 : L > 0.045 ? 6 : 4; let ds = L / (n - 1), an = leve; for (let i = 0; i < n; i++) { TX[i] = x; TY[i] = y; TZ[i] = z; SS[i] = i * ds * 0.3; let c = Math.cos(an), s = Math.sin(an); x += (fx_ * c + ax * s) * ds; y += (fy * c + ay * s) * ds; z += (fz * c + az * s) * ds; NX[i] = ax * c - fx_ * s; NY[i] = ay * c - fy * s; NZ[i] = az * c - fz * s; an -= courbure / (n - 1); }
            Dehors(n, 0.002, true); let br = L < 0.026; if (br) { poidsN = 0.92; for (let i = 0; i < n; i++) { NX[i] = Mel(ax, NX[i], 0.25); NY[i] = Mel(ay, NY[i], 0.25); NZ[i] = Mel(az, NZ[i], 0.25); } } Ruban(n, w, 0.80, wp, 0.18, cell, sh, niveau > 0 || br ? 2 : 3, 0.95, br ? 0.45 : 0.12); poidsN = 0.38;
        }
        function Dresse()
        {
            let forme = Math.trunc(S(K_fd)); let L0 = S(K_lt), Ls = S(K_ls), Lb = S(K_lb); let ga = PI * (3 - Math.sqrt(5));
            if (forme == 2) { Plateau(L0); return; }
            if (forme == 3)
            {   
                let fausse = S(K_lr) > 1.5; let nc = fausse ? 3 : 1, n = Math.trunc(Nb(fausse ? 24 : 46)); for (let i = 0; i < n; i++) for (let c = -nc; c <= nc; c++)
                    {
                        let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), q = (i + 0.1 + 0.8 * r1 + c * 0.27) / n, an = Mel(Ligne(0) + 3 * DEG, PI + (fausse ? 10 : 38) * DEG, Borne(q, 0, 1)), x = fausse ? (c + (r2 - 0.5) * 0.9) * 0.165 : c * (0.10 + 0.05 * r2) * S(K_lr), y = Math.sin(an), z = Math.cos(an), bo = fausse ? 1 - 0.34 * Math.abs(c) / nc : 1, h = Math.sin(Math.min(1, (fausse ? 0.55 : 0.32) + q * 1.4) * PI / 2) * (1 - 0.55 * Ss(0.62, 1, q)) * bo, th = Math.atan2(x, z), ph = Math.asin(Borne(y / Math.sqrt(x * x + y * y + z * z), -1, 1)); if (ph < Ligne(th) + 2 * DEG) continue;
                        if (fausse) { Epi(th, ph, -x * 2.4 + (r3 - 0.5) * 0.4, z * 0.4, -y * 0.55 + 0.35 * z, (50 + 16 * r2 - 5 * Math.abs(c)) * DEG, L0 * h * (0.85 + 0.4 * r3), 0.027 * Lg_() * (0.8 + 0.45 * r1), (4 + 20 * r1) * DEG, 0.90 + 0.10 * r3, r2 < 0.6 ? 0 : 1, 0.06); continue; }
                        Epi(th, ph, -x * 1.2 + (r3 - 0.5) * 0.3, z, -y - 0.10, (76 + 14 * r2) * DEG, L0 * h * (0.74 + 0.46 * r3), 0.031 * Lg_() * (0.8 + 0.45 * r1), (14 + 34 * r1) * DEG, 0.88 + 0.12 * r3, r2 < 0.5 ? 0 : 1, 0.05);
                    }
                return;
            }
            let N0 = Math.trunc(Nb(forme == 1 ? 620 : S(K_np))); 
            for (let k = 0; k < N0; k++)
            {
                let y = 1 - (k + 0.5) / N0 * 1.86, ph = Math.asin(Borne(y, -1, 1)), t0 = k * ga, th = Math.atan2(Math.sin(t0), Math.cos(t0)), r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), li = Ligne(th); if (ph < li + (forme == 1 ? 6.5 : 1.5) * DEG) continue; if (rasT > 0 && ph < Limite(th) + 1 * DEG) continue; Dir(th, ph); let ex = dx, ey = dy, ez = dz, wt = Ss(0.30, 0.80, ey), wb = Ss(0.1, -0.5, ez), wf = Ss(0.2, 0.8, ez);
                let L = Mel(Mel(Ls, Lb, wb), L0, wt) * (0.80 + 0.42 * r1), gx = ex - WX, gy = ey - WY, gz = ez - WZ; let av = S(K_av); gz = Mel(gz, av, wt * 0.75); gx = Mel(gx, Math.sin(t0 * 7) * 0.35 + (forme == 0 ? ex * 0.8 : 0), wt * 0.6); gy = Mel(gy - 0.6, gy, wt); gx += (r2 - 0.5) * irr * 1.4; gz += (r3 - 0.5) * irr * 1.4;
                let le = Mel(S(K_le) * 0.55, S(K_le), wt) * DEG + (r3 - 0.5) * 14 * DEG; if (ph < li + 12 * DEG) le *= 0.75; if (forme == 1) { Epi(th, ph, gx, gy, gz, le, L, 0.0105 * Lg_() * (0.8 + 0.4 * r2), 8 * DEG, 0.88 + 0.12 * r1, r2 < 0.6 ? 0 : 5, 0.35); continue; }
                Epi(th, ph, gx, gy, gz, le, L, S(K_we) * Lg_() * (0.78 + 0.5 * r2), (18 + 26 * r3) * DEG * (wt > 0.5 ? 1 : 0.8), 0.86 + 0.14 * r1, r1 < 0.45 ? 0 : r1 < 0.85 ? 1 : 2, 0.10);
            }
        }
        function EpisDessus(n, L, leve, sens)
        {
            let ga = PI * (3 - Math.sqrt(5)); n = Math.trunc(Nb(n)); for (let k = n - 1; k >= 0; k--)
            {
                let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), y = 1 - (k + 0.5) / n * 1.55, ph = Math.asin(Borne(y, -1, 1)), t0 = k * ga, th = Math.atan2(Math.sin(t0), Math.cos(t0)), li = Ligne(th); if (ph < li + (Math.abs(th) < 60 * DEG ? 4 : 9) * DEG) continue; if (rasT > 0 && ph < Limite(th) + (4 + mEp) * DEG) continue; Dir(th, ph); let x = dx, z = dz, wt = Ss(0.35, 0.85, y), lat = Math.sin(x * 5.0 + z * 4.0 + id295) * 0.35;
                let fx = Mel(x - WX, x * 0.45 + (ap >= 0 ? -0.55 : 0.55) + lat, wt) + (r2 - 0.5) * irr * 0.8, fy = (y - WY) * (1 - wt) - 0.55 * (1 - wt), fz = Mel(z - WZ, sens + (z - WZ) * 0.4, wt) + (r3 - 0.5) * irr * 0.8, le = Mel(0.30, 1, Ss(0.25, 0.75, y)) * leve + (r1 - 0.5) * 12;
                Epi2(x, y, z, 0.008, fx, fy, fz, le * DEG, L * Mel(0.80, 1, wt) * (0.78 + 0.44 * r2), S(K_we) * Lg_() * (0.82 + 0.36 * r3), (6 + 22 * r1) * DEG, 0.90 + 0.10 * r2, r1 < 0.6 ? 0 : r1 < 0.9 ? 1 : 2);
            }
        }
        function Epi2(ex, ey, ez, h, fx_, fy, fz, leve, L, w, courbure, sh, cell)
        {
            let r = Rs(Math.atan2(ex, ez), Math.asin(Borne(ey, -1, 1))) + 0.002, x = ex * r, y = ey * r, z = ez * r; Normale(x, y, z); let ax = nx, ay = ny, az = nz, d = fx_ * ax + fy * ay + fz * az; fx_ -= ax * d; fy -= ay * d; fz -= az * d; let l = Math.sqrt(fx_ * fx_ + fy * fy + fz * fz); if (l < 1e-6) return; fx_ /= l; fy /= l; fz /= l;
            let n = niveau > 0 ? 4 : 8; let L2 = L + 0.035, ds = L2 / (n - 1); for (let i = 0; i < n; i++) { let t = i / (n - 1), an = Mel(10 * DEG, leve, Ss(0.05, 0.55, t)) - courbure * Ss(0.6, 1, t), c = Math.cos(an), s = Math.sin(an); TX[i] = x; TY[i] = y; TZ[i] = z; SS[i] = i * ds * 0.25; if (i < Math.trunc(n / 3)) { let q = Math.sqrt(x * x + y * y + z * z), m = Rs(Math.atan2(x, z), Math.asin(Borne(y / q, -1, 1))) + 0.004 + h * i; TX[i] = x * m / q; TY[i] = y * m / q; TZ[i] = z * m / q; } x += (fx_ * c + ax * s) * ds; y += (fy * c + ay * s) * ds; z += (fz * c + az * s) * ds; NX[i] = ax * c - fx_ * s; NY[i] = ay * c - fy * s; NZ[i] = az * c - fz * s; }
            Dehors(n, h * 0.6, true); Ruban(n, w, 0.60, 0.05, 0.34, cell, sh, niveau > 0 ? 2 : 3, 0.62, 0.10);
        }
        function Plateau(H)
        {
            if (plat) { Calotte(0.004, true); return; } let yp = 0.094 + H; let N0 = Math.trunc(Nb(300)); let ga = PI * (3 - Math.sqrt(5));
            for (let k = 0; k < N0; k++)
            {
                let y = 1 - (k + 0.5) / N0 * 0.86, ph = Math.asin(Borne(y, -1, 1)), t0 = k * ga, th = Math.atan2(Math.sin(t0), Math.cos(t0)), r1 = Rnd(), r2 = Rnd(); if (ph < Math.max(Ligne(th), Limite(th)) + 1 * DEG) continue; let r = Rs(th, ph); Dir(th, ph); let x = dx * r, yy = dy * r, z = dz * r, bo = Math.min(1, Math.sqrt(x * x + z * z) / 0.09), haut = yp - 0.010 * bo * bo * bo - 0.004 * r1, L = haut - yy; if (L < 0.008) continue; L = Math.min(L, H * 1.9);
                let n = 4; let ox = x * 0.10 / 0.09 * L, oz = z * 0.10 / 0.09 * L; for (let i = 0; i < n; i++) { let t = i / 3.0; TX[i] = x + ox * t; TY[i] = yy + L * t; TZ[i] = z + oz * t; SS[i] = 0.01 * t; let a = th + (r2 - 0.5) * 1.6; let hb = Ss(0.45, 1, t); NX[i] = Math.sin(a) * (1 - 0.8 * hb); NY[i] = 0.10 + 0.9 * hb; NZ[i] = Math.cos(a) * (1 - 0.8 * hb); } poidsN = 0.85; Ruban(n, 0.015 * Lg_(), 1, 0.75, 0.8, 4, 0.84 + 0.16 * r1, 2, 0.2, 0.3); poidsN = 0.38;
            }
            let NR = niveau > 0 ? 3 : 5, NA = niveau > 0 ? 14 : 28, b0 = P.length / 3; gAl = 0.5; for (let j = 0; j <= NR; j++) for (let i = 0; i <= NA; i++) { let a = 2 * PI * i / NA, q = j / NR, ph = Math.max(Ligne(a), Limite(a)) + 9 * DEG, rr = Rs(a, ph) * Math.cos(ph) * (1.0 + 0.10 * H / 0.09) * q, bo = Math.min(1, rr / 0.09); Sommet(Math.sin(a) * rr, yp - 0.007 - 0.010 * bo * bo * bo, Math.cos(a) * rr, 0, 1, 0, 0.875 + 0.125 * (0.03 + 0.94 * Math.abs(i % 2)), 0.25 * (0.02 + 0.96 * Tri(rr / 0.036)), Math.cos(a) * 0.3, 0.9, Math.sin(a) * 0.3, 1.0, 0, j == NR ? 0.2 : 1); }
            for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { let a = b0 + j * (NA + 1) + i, b = a + 1, c = a + NA + 1, d = c + 1; I.push(a); I.push(c); I.push(b); I.push(b); I.push(c); I.push(d); }
        }
        function Bosse(x, y, z) { return 1 + 0.050 * Math.sin(x * 9.1 + y * 5.3 + id295) + 0.045 * Math.sin(z * 8.3 - y * 7.7 + 1.3) + 0.035 * Math.sin(x * 15.1 - z * 13.7 + y * 4.0); }
        function Masse(th, ph)   
        {
            let l0 = rasT > 0 ? Math.max(Ligne(th), Limite(th)) : Ligne(th), d = (ph - l0) * 0.1; Dir(th, ph); let H = Env(dx, dy, dz) * Bosse(dx, dy, dz), D = Math.min(0.045, H * 1.15 + 0.004), q = Borne(d / D, 0, 1); return 0.0035 + (H - 0.0035) * Math.sqrt(1 - (1 - q) * (1 - q));
        }
        function Frise()
        {
            let fi = fin302 ? 2 : 1, NT = (niveau > 0 ? 18 : 34) * fi, NP = niveau > 0 ? 6 : 12, b0 = P.length / 3; gAl = 0.5;
            for (let j = 0; j <= NP; j++) for (let i = 0; i <= NT; i++)
                {
                    let th = i / NT * 2 * PI - PI, l0 = rasT > 0 ? Math.max(Ligne(th), Limite(th)) : Ligne(th), w = Math.pow(j / NP, 1.15), ph = l0 + (PI / 2 - l0) * w, r = Rs(th, ph) + Masse(th, ph); Dir(th, ph); let x = dx * r, y = dy * r, z = dz * r, ax = dx, ay = dy * (0.6 + 0.4 * w) - (1 - w) * 0.35, az = dz, l = Math.sqrt(ax * ax + ay * ay + az * az);
                    Sommet(x, y, z, ax / l, ay / l, az / l, 0.875 + 0.125 * (0.02 + 0.96 * Tri(i / fi)), 0.75 + 0.25 * (0.02 + 0.96 * Math.abs(j % 2)), -Math.sin(th) * Math.sin(ph), Math.cos(ph), -Math.cos(th) * Math.sin(ph), 0.62, 0.02, 1);
                }
            for (let j = 0; j < NP; j++) for (let i = 0; i < NT; i++) { let a = b0 + j * (NT + 1) + i, b = a + 1, c = a + NT + 1, d = c + 1; I.push(a); I.push(b); I.push(c); I.push(b); I.push(d); I.push(c); }
            let N0 = Math.trunc(Nb(S(K_nf))); let ga = PI * (3 - Math.sqrt(5)), gr = plat ? 0.017 : 0.026 + 0.16 * vt;
            for (let k = 0; k < N0; k++)
            {
                let y = 1 - (k + 0.5) / N0 * 1.90, ph = Math.asin(Borne(y, -1, 1)), t0 = k * ga, th = Math.atan2(Math.sin(t0), Math.cos(t0)), l0 = rasT > 0 ? Math.max(Ligne(th), Limite(th)) : Ligne(th), r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), r4 = Rnd(); if (ph < l0 + 0.5 * DEG) continue; let m = Masse(th, ph), r = Rs(th, ph) + m * (0.98 + 0.10 * r1); Dir(th, ph);
                let ax = dx, ay = dy, az = dz, tx = -Math.sin(t0 * 3.1) * az + (r2 - 0.5), ty = Math.cos(t0 * 1.7) * 0.8, tz = Math.sin(t0 * 3.1) * ax + (r3 - 0.5); if (k % 4 == 3) { let sx = ay * tz - az * ty, sy = az * tx - ax * tz, sz = ax * ty - ay * tx, l = Math.sqrt(sx * sx + sy * sy + sz * sz); if (l > 1e-6) { let rb = r - gr * 0.30; Touffe(ax * rb, ay * rb, az * rb, sx / l, sy / l, sz / l, ax, ay, az, gr * Lg_() * 0.95, gr * Lg_() * 1.05, 0.95, 0, 0.05); continue; } }
                Touffe(ax * r, ay * r, az * r, ax, ay, az, tx, ty, tz, gr * Lg_() * (0.95 + 0.35 * r4), gr * Lg_() * 1.35 * (0.9 + 0.3 * r2), 0.92 + 0.08 * r1, 0.004 + 0.008 * r3, 0.05);
            }
        }
        function Pompon(th, ph, R)
        {
            let r = Rs(th, ph) + 0.008; Dir(th, ph); let ax = dx, ay = dy, az = dz, ox = ax * r, oy = ay * r, oz = az * r; Anneau(ox, oy, oz, ax, ay, az, 0.0125, 0.0050, 0.34); let cx_ = ox + ax * R * 0.86, cy_ = oy + ay * R * 0.86, cz_ = oz + az * R * 0.86; let NA = niveau > 0 ? 8 : 14, NB = niveau > 0 ? 4 : 7, b0 = P.length / 3; gAl = 0.5;
            for (let j = 0; j <= NB; j++) for (let i = 0; i <= NA; i++) { let la = j / NB * PI - PI / 2, lo = i / NA * 2 * PI, x = Math.cos(la) * Math.sin(lo), y = Math.sin(la), z = Math.cos(la) * Math.cos(lo), q = R * Bosse(x + ax, y, z + az); Sommet(cx_ + x * q, cy_ + y * q, cz_ + z * q, x, y, z, 0.875 + 0.125 * (0.02 + 0.96 * Math.abs(i % 2)), 0.75 + 0.25 * (0.02 + 0.96 * Math.abs(j % 2)), -z, 0, x, 0.62, 0.05, 1); }
            for (let j = 0; j < NB; j++) for (let i = 0; i < NA; i++) { let a = b0 + j * (NA + 1) + i, b = a + 1, c = a + NA + 1, d = c + 1; I.push(a); I.push(b); I.push(c); I.push(b); I.push(d); I.push(c); }
            let N0 = Math.trunc(Nb(70)); let ga = PI * (3 - Math.sqrt(5)); for (let k = 0; k < N0; k++) { let y = 1 - (k + 0.5) / N0 * 2, q = Math.sqrt(Math.max(0, 1 - y * y)), an = k * ga, x = q * Math.cos(an), z = q * Math.sin(an), r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), e = R * (1.0 + 0.10 * r1); if (k % 4 == 3) { let sx = z, sz = -x, l = Math.sqrt(sx * sx + sz * sz); if (l > 0.05) { Touffe(cx_ + x * e, cy_ + y * e, cz_ + z * e, sx / l, 0, sz / l, x, y, z, 0.030 * Lg_(), 0.034 * Lg_(), 0.95, 0, 0.1); continue; } } Touffe(cx_ + x * e, cy_ + y * e, cz_ + z * e, x, y, z, r2 - 0.5, r3 - 0.5, r1 - 0.5, 0.034 * Lg_(), 0.042 * Lg_(), 0.86 + 0.18 * r2, 0.006 * r3, 0.1); }
        }
        function Chignon(th, ph, R, flou, sur)
        {
            let r = Rs(th, ph) + 0.004 + sur; Dir(th, ph); let ax = dx, ay = dy, az = dz, ox = ax * r, oy = ay * r, oz = az * r, ux = az, uz = -ax, l = Math.sqrt(ux * ux + uz * uz); if (l < 0.05) { ux = 1; uz = 0; l = 1; } ux /= l; uz /= l; let wx2 = ay * uz, wy = az * ux - ax * uz, wz = -ay * ux; Anneau(ox, oy, oz, ax, ay, az, R * 0.50, 0.0055, 0.34); let m = niveau > 0 ? 18 : 44; let tr = R * 0.40;
            for (let i = 0; i < m; i++)
            {
                let t = i / (m - 1), an = 2 * PI * 2.35 * t + 0.6, q = R * (1.0 - 0.96 * Math.pow(t, 1.35)) * 0.66, h = tr * 0.72 + R * 0.62 * Math.pow(t, 1.1), c = Math.cos(an), s = Math.sin(an), qx = ux * c + wx2 * s, qy = wy * s, qz = uz * c + wz * s; TX[i] = ox + ax * h + qx * q; TY[i] = oy + ay * h + qy * q; TZ[i] = oz + az * h + qz * q; let g = 0.45 + 0.55 * t; NX[i] = qx * (1 - g) + ax * g; NY[i] = qy * (1 - g) + ay * g; NZ[i] = qz * (1 - g) + az * g; let e = tr * (1 - 0.22 * t) * (i == 0 ? 0.6 : 1) * (1 + 0.05 * Math.sin(i * 1.9)); RW[i] = e; RT[i] = e; SH[i] = 0.92; SS[i] = 0;
            }
            Tuyau(m, niveau > 0 ? 4 : 7, false, 1, true);
            let nb = Math.trunc(Nb(9)); for (let k = 0; k < nb; k++)
            {
                let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), a0_ = 2 * PI * (k + r1) / nb, inc = (r2 - 0.5) * 1.1, ar = 1.5 + 1.4 * r3; let n = 9; for (let i = 0; i < n; i++) { let t = i / 8.0, an = a0_ + ar * t, la = 0.45 + inc * (t - 0.5) + 0.35 * r1, c = Math.cos(an) * Math.cos(la), s = Math.sin(an) * Math.cos(la), h = Math.sin(la) * 0.58, qx = ux * c + wx2 * s + ax * h, qy = wy * s + ay * h, qz = uz * c + wz * s + az * h, q = R * (1.03 + 0.05 * r2 + flou * 0.16 * t * t * r3); TX[i] = ox + ax * R * 0.42 + qx * q; TY[i] = oy + ay * R * 0.42 + qy * q; TZ[i] = oz + az * R * 0.42 + qz * q; NX[i] = qx; NY[i] = qy; NZ[i] = qz; SS[i] = 0.02 * t; }
                Ruban(n, R * (0.42 + 0.25 * r2) * (niveau > 0 ? 1.5 : 1), 0.5, 0.2, 0.55, r3 < 0.5 ? 0 : 5, 1.0, niveau > 0 ? 2 : 3, 0.35, 0.3);
            }
            if (flou > 0 && niveau == 0) for (let k = 0; k < 6; k++) { let r1 = Rnd(), r2 = Rnd(), an = 2 * PI * (k + r1) / 6, c = Math.cos(an), s = Math.sin(an), qx = ux * c + wx2 * s, qy = wy * s, qz = uz * c + wz * s; let n = 6; for (let i = 0; i < n; i++) { let t = i / 5.0, q = R * (0.90 + 0.42 * t * flou), h = R * (0.4 + 0.3 * t * (1 - 0.7 * t)); TX[i] = ox + ax * h + qx * q + ux * 0.006 * Math.sin(t * 5 + k); TY[i] = oy + ay * h + qy * q - 0.020 * t * t; TZ[i] = oz + az * h + qz * q; NX[i] = ax; NY[i] = ay; NZ[i] = az; SS[i] = 0.05 * t; } Ruban(n, 0.009 + 0.005 * r2, 0.7, 0.15, 0.3, 5, 1.0, 2, 0.3, 0.3); }
        }
        function Cordes(genre)   
        {
            let yc = S(K_yc), yd = S(K_yd); let longs = yc < 0; let w = genre == 1 ? 0.0125 : genre == 2 ? 0.0100 : 0.0120;
            if (longs)
            {
                let tx = tex, nv = Math.trunc(Nb(15)); tex = 0; for (let i = 0; i < nv; i++)
                {
                    let q = (i + 0.5) / nv, a = a0 + 7 * DEG + (2 * PI - 2 * a0 - 14 * DEG) * q; if (a > PI) a -= 2 * PI; let aa = Math.abs(a); yBas = Mel(yc, yd, Ss(55, 150, aa / DEG)) * 0.90; devantEpaule = aa < asp; CheminT(a, 0.16, true, S(K_av)); Lisser(); Poser(SdePhi(12 * DEG), SdeY(yBas), 0.050 * Lg_(), 4, 0.46, -0.004, 0, 0.9, 0.8, 0.9, 2, 0.002, 0);
                }
                tex = tx;
            }
            for (let k = 0; k < 4; k++)
            {
                let fr = k == 0 ? 0.72 : k == 1 ? 0.46 : k == 2 ? 0.20 : 0.015, hl = k == 0 ? 0.30 : k == 1 ? 0.58 : k == 2 ? 0.85 : 1.05; let n = Math.trunc((Nb(k == 0 ? 15 : k == 1 ? 18 : k == 2 ? 18 : 17) * (niveau > 0 ? 0.62 : 1)));
                for (let i = 0; i < n; i++)
                {
                    let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), q = (i + 0.5 * (k % 2) + 0.35 + 0.3 * r1) / n; q -= Math.floor(q); let a = a0 + (2 * PI - 2 * a0) * q; if (a > PI) a -= 2 * PI; let aa = Math.abs(a); yBas = longs ? Mel(yc, yd, Ss(55, 150, aa / DEG)) * (0.93 + 0.12 * r2) : 0; devantEpaule = aa < asp; CheminT(a, hl * (0.92 + 0.18 * r3), longs, S(K_av)); Lisser(); let SL = SdePhi(-4 * DEG), s0 = SL * fr * (0.9 + 0.2 * r2) + 0.002, s1 = longs ? SdeY(yBas) : Math.min(Long_(), s0 + S(K_lt) * (0.85 + 0.3 * r3)); if (s1 - s0 < 0.025) continue;
                    Corde1(genre, s0, s1, w * (0.88 + 0.26 * r1) * (niveau > 0 ? 1.9 : 1), k == 0 ? 0.72 : k == 1 ? 0.84 : 0.96);
                }
            }
            if (ft > 0) { let n = Math.trunc(Nb(9)); for (let i = 0; i < n; i++) { let r1 = Rnd(), r2 = Rnd(); sPointe = -99; CheminF(-1 + 2 * (i + 0.3 + 0.4 * r1) / n, 1.0, (r2 - 0.6) * 9 * DEG); Lisser(); let s1 = sPointe > -90 ? SdePhi(sPointe) : KN > 5 ? SdePhi2(KN - 2) : Long_(); Corde1(genre, 0.02 + 0.03 * r2, s1, w * (niveau > 0 ? 1.7 : 1), 0.96); } }
        }
        function Corde1(genre, s0, s1, w, sh)
        {
            if (genre != 1) { Natte(s0, s1, w * 1.25, sh, 0.9, false); return; }
            let L = s1 - s0; if (L < 0.02) return; let n = Math.min(16, Math.max(4, Math.trunc(Math.ceil(L / (niveau > 0 ? 0.05 : L > 0.25 ? 0.042 : 0.031))) + 1)); reparti = L > 0.25 ? 1.40 : 1; Points(n, s0, s1); reparti = 1; let r1 = Rnd() * 6.28, r2 = Rnd(); Normales(n);
            for (let i = 0; i < n; i++) { let t = i / (n - 1), g = 0.0035 * Ss(0, 0.3, t); TX[i] += NZ[i] * g * Math.sin(t * 7 + r1); TZ[i] -= NX[i] * g * Math.sin(t * 7 + r1); RW[i] = w * 0.5 * (1 + 0.20 * Math.sin(i * 2.3 + r1)) * (i == n - 1 ? 0.55 : 1 - 0.12 * t); RT[i] = RW[i] * 0.94; SH[i] = sh * (0.55 + 0.45 * Ss(0, 0.25, t)) * (0.84 + 0.16 * Math.sin(i * 2.9 + r1 * 2)) * (0.86 + 0.28 * r2); }
            Dehors(n, w * 0.45, devantEpaule); { let e0 = Math.sqrt(TX[0] * TX[0] + TY[0] * TY[0] + TZ[0] * TZ[0]), k0 = (Rs(Math.atan2(TX[0], TZ[0]), Math.asin(Borne(TY[0] / e0, -1, 1))) + 0.001) / e0; if (TY[0] > -0.08) { TX[0] *= k0; TY[0] *= k0; TZ[0] *= k0; } } Normales(n); Tuyau(n, niveau > 0 ? 3 : 5, false, 1, true);
        }
        function Collees()
        {
            let n = niveau > 0 ? 7 : 10; let yd = S(K_yd); for (let i = 0; i < n; i++)
            {
                let l = -1 + 2 * (i + 0.5) / n; yBas = yd < 0 ? yd * (0.94 + 0.1 * Rnd()) : 0; devantEpaule = false; CheminA(l, 1.0, yd < 0); Lisser(); let s1 = yd < 0 ? SdeY(yBas) : SdeLigne(0.0) + 0.02; let sN = Math.min(s1, SdeLigne(0.02)); Natte(0.004, sN, 0.0132 * (niveau > 0 ? 1.4 : 1), 0.98, 1.0, false); if (s1 - sN > 0.02) Natte(sN, s1, 0.0125 * (niveau > 0 ? 1.4 : 1), 0.96, 0.95, true);
            }
        }
        function Libres()
        {
            let n = Math.trunc(S(K_ml)); let yb = S(K_ly); if (n == 0 || plat) return; for (let i = 0; i < n * 2; i++)
            {
                let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), sg = i % 2 == 0 ? 1 : -1, th = (44 + 15 * (Math.trunc(i / 2) + 0.2 + 0.6 * r1) / n) * DEG, li = Ligne(th); yBas = yb * (0.70 + 0.42 * r2); devantEpaule = true; KN = 0; Ks(sg * th, li + 5 * DEG, 0.002); Ks(sg * th * 1.03, li - 3 * DEG, 0.009 + 0.004 * r3); Ks(sg * (th * 1.06 + 0.04), Math.min(li - 12 * DEG, 0), 0.012 + 0.004 * r3); Suspendu(sg * (th * 1.08 + 0.05), 0.5 + 0.4 * r3, KY[KN - 1] - 0.012);
                Lisser(); phase = i * 1.3; Poser(0, SdeY(yBas), (0.015 + 0.012 * r2) * Lg_(), r1 < 0.5 ? 0 : 5, 1.0, 0.006 * (r3 - 0.3), 0, 0.34, 0.12, 0.40, niveau > 0 ? 2 : 3, 0.004, 0);
            }
        }
        let charge302 = 0;   
        function Tempes(corde)
        {
            if (!fin302) charge302 = I.length; let yc = S(K_yc), yd = S(K_yd); let nf = niveau > 0 ? 2 : 3, n = nf + (niveau > 0 || corde > 0 || charge302 > 25500 ? 0 : 3); for (let sg = -1; sg <= 1; sg += 2) for (let i = 0; i < n; i++)
            {
                let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(); let av = i < nf; let e = av ? (i + 0.3 + 0.4 * r1) / nf : (i - nf + 0.3 + 0.4 * r1) / (n - nf), d = av ? 55 + 15 * e : 78 + 32 * e, a = d * DEG, li = Ligne(a); yBas = Math.max(Mel(yc, yd, Ss(S(K_y0), S(K_y1), d)), -0.150) * (S(K_ne) > 0.5 ? 0.985 + 0.02 * r2 : 0.88 + 0.14 * r2); if (av && yc < (S(K_ne) > 0.5 ? -0.080 : -0.055)) yBas = Math.min(yBas, (S(K_ne) > 0.5 ? -0.095 : -0.112) - 0.020 * r2); devantEpaule = true;
                KN = 0; Ks(sg * a * 0.93, li + (18 + 6 * r2) * DEG, 0.004); Ks(sg * a * 0.97, li + 9 * DEG, 0.007 + 0.003 * r3);
                if (av)
                {   
                    let x = 0.0870 + 0.0185 * e, z = 0.036 - 0.014 * e + 0.004 * r3; Kp(sg * (x - 0.001), -0.022, z + 0.003); Kp(sg * x, -0.050, z); Kp(sg * (x + 0.001), -0.080, z); Kp(sg * (x - 0.003), -0.115, z + 0.001); Kp(sg * (x - 0.007), -0.160, z + 0.004); normFixe = true; nfx = sg * 0.42; nfy = 0.08; nfz = 0.90;
                }
                else { Ks(sg * a, Math.min(li - 1 * DEG, -11 * DEG), 0.008 + 0.003 * r3); Suspendu(sg * a, 0.28 + 0.22 * r3, KY[KN - 1] - 0.014); }
                Lisser(); let s1 = SdeY(yBas); if (s1 > 0.03)
                {
                    if (corde > 0) Corde1(corde, 0.002, s1, (corde == 1 ? 0.0125 : corde == 2 ? 0.0100 : 0.0120) * (0.9 + 0.2 * r1) * (niveau > 0 ? 1.9 : 1), 0.90);
                    else { phase = Onde(a) + i; Poser(0.002, s1, (0.023 + 0.007 * r2) * (av && tex < 2 ? 1.30 : 1) * Lg_(), Pointe(S(K_ne)), 0.88 + 0.08 * r1, av ? -0.004 : S(K_co) * 0.5, (r3 - 0.5) * 0.010, 0.70, S(K_ne) > 0.5 ? 0.80 : 0.16, S(K_ne) > 0.5 ? 0.80 : 0.60, niveau > 0 ? 2 : 3, 0.003, 0); }
                }
                normFixe = false;
            }
        }
        let dens = 0; function Nb(n) { return Math.max(3, Arrondi(n * dens * (niveau > 0 ? 0.62 : 1))); }
        function Lg_() { return niveau > 0 ? 1.55 : 1; }   
        function Onde(a) { return 2.2 * Math.sin(a * 2.0 + 0.7) + 1.1 * Math.sin(a * 3.0 + 2.1); }
        function CourtTombant()
        {
            let lt = S(K_lt), ls = S(K_ls), lb = S(K_lb), over = S(K_ov); let fille = 0;
            for (let k = 0; k < 4; k++)
            {
                let fr = k == 0 ? 0.60 : k == 1 ? 0.34 : k == 2 ? 0.12 : 0.0, hl = k == 0 ? 0.45 : k == 1 ? 0.74 : k == 2 ? 0.94 : 1.05; let pq = S(K_pi) > 0; let n = Math.trunc(Nb(k == 0 ? 20 : k == 1 ? 21 : k == 2 ? 20 : lp > 0.3 ? 20 : 16));
                for (let i = 0; i < n; i++)
                {
                    let q = (i + 0.5 * (k % 2) + 0.35 + 0.3 * Rnd()) / n; q -= Math.floor(q); let a = a0 + (2 * PI - 2 * a0) * q; if (a > PI) a -= 2 * PI; let aa = Math.abs(a), ba = Ss(80, 150, aa / DEG), r1 = Rnd(), r2 = Rnd(), r3 = Rnd();
                    CheminT(a, hl * (0.90 + 0.22 * r1), false, S(K_av)); Lisser(); let SL = SdeLigne(0.02), s0 = SL * fr * (0.85 + 0.3 * r2); if (ligne == 2) { if (k == 3) continue; let sh_ = SdePhi(Haut(a) - (1 + 11 * r3 * r3) * DEG); s0 = sh_ + (SL - sh_) * (k == 0 ? 0.55 : k == 1 ? 0.26 : 0.0) * (0.85 + 0.3 * r2); } let L = (k >= 2 ? lt : Mel(ls, lb, ba)) * (1 - irr * 0.5 + irr * r3), s1 = Math.min(s0 + L, SL + (over + (ft == 2 || ft == 3 ? 0.036 * Ss(74, 52, aa / DEG) : 0)) * (0.35 + 0.9 * r1)); if ((ft == 2 || ft == 3) && k >= 1 && aa < 64 * DEG) s1 = Math.max(s1, SL + 0.026 + 0.012 * r1);
                    if (rasT > 0) { let li = Limite(a), sR = SdePhi(li + 2 * DEG); if (s0 > sR - mRas) continue; s1 = Math.min(s1, sR + 0.012 * r1); }
                    if (s1 - s0 < 0.02) continue; phase = Onde(a); let w = (0.030 + 0.012 * r2) * S(K_lm) * Lg_() * (tex >= 2 ? 0.86 : 1), dr = (r3 - 0.5) * irr * (s1 - s0) * 0.9;
                    let ro = k == 3 ? Racine(raieP) : 1, lr = k == 3 ? Mel(0.42, 1, Ss(0, 0.22, raieP)) : 0.72; plonge = ro; Poser(s0, s1, pq ? w * 1.06 : w, pq ? 0 : Pointe(S(K_ne)), k == 0 ? (tex == 2 ? 0.82 : 0.80) : k == 1 ? 0.89 : 0.97, S(K_co) * (0.6 + 0.8 * r2) * (pq && k == 0 ? 0.45 : 1), dr, lr, pq ? 0.05 : 0.16, pq ? 0.34 : 0.42, 3, 0.0015, 0);
                    if (niveau == 0 && k > 0 && (++fille) % 3 != 0 && (!pq || fille % 3 == 1)) { plonge = 1; CheminT(a + (r1 - 0.5) * 0.16, hl * 1.06 + 0.10, false, S(K_av)); Lisser(); Poser(s0 + (0.15 + 0.25 * r3) * (s1 - s0), Math.min(Long_(), s1 + (r2 - 0.45) * 0.016), w * (0.34 + 0.2 * r3), r1 < 0.5 ? 5 : 3, 1.0, S(K_co) * 1.5 + 0.003 * r2, dr + (r1 - 0.5) * 0.014, 0.6, 0.12, 0.35, 2, 0.002, 0); } plonge = 1;
                }
            }
        }
        function SdePhi(ph) { for (let i = 1; i < DN; i++) { let r = Math.sqrt(DX[i] * DX[i] + DY[i] * DY[i] + DZ[i] * DZ[i]); if (DY[i] < DY[i - 1] && Math.asin(DY[i] / r) < ph) return DS[i]; } return Long_(); }
        function SdePhi307(ph) { let q = 0; for (let i = 1; i < DN; i++) { let r = Math.sqrt(DX[i] * DX[i] + DY[i] * DY[i] + DZ[i] * DZ[i]), p = Math.asin(DY[i] / r); if (DY[i] < DY[i - 1] && p < ph) { if (i > 1 && q > p + 1e-9) return DS[i - 1] + (DS[i] - DS[i - 1]) * Borne((q - ph) / (q - p), 0, 1); return DS[i]; } q = p; } return Long_(); }
        function LongTombant(couches)
        {
            let yc = S(K_yc), yd = S(K_yd), dg = S(K_dg); let fille = 0;
            for (let k = 0; k < couches; k++)
            {
                let fr = k == 0 ? 0.80 : k == 1 ? 0.52 : k == 2 ? (couches == 3 ? 0.40 : 0.26) : 0.0, hl = k == 0 ? 0.28 : k == 1 ? 0.60 : k == 2 ? 0.88 : 1.06, cour = k == 0 ? 0 : k == 1 ? 0.12 : k == 2 ? 0.42 : 0.72; let n = Math.trunc(Nb(k == 0 ? 15 : k == 1 ? 18 : k == 2 ? 19 : 22));
                for (let i = 0; i < n; i++)
                {
                    let q = (i + 0.5 * (k % 2) + 0.35 + 0.3 * Rnd()) / n; q -= Math.floor(q); let ak = a0 + (lp > 0.6 ? (3 - k) * 2.5 * DEG : 0), a = ak + (2 * PI - 2 * ak) * q; if (a > PI) a -= 2 * PI; let aa = Math.abs(a), r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), yb = Mel(yc, yd, Ss(S(K_y0), S(K_y1), aa / DEG));
                    yBas = yb + (0.02 - yb) * dg * cour * (0.75 + 0.5 * r3) + (r1 - 0.5) * irr * 0.10; devantEpaule = aa < asp; CheminT(a, hl * (0.92 + 0.18 * r2), true, S(K_av)); Lisser(); let SL = SdePhi(-3 * DEG), s0 = SL * fr * (0.85 + 0.3 * r2) + (k == 3 ? 0.002 : 0), s1 = SdeY(yBas); if (s1 - s0 < 0.03) continue; phase = Onde(a);
                    let w = (0.037 + 0.013 * r2) * S(K_lm) * Lg_() * (k == 0 ? 1.25 : k == 3 && lp > 0.3 ? 1.08 : 1) * (tex >= 2 ? 0.86 : 1), dr = (r3 - 0.5) * irr * 0.05; let cell = Pointe(S(K_ne));
                    let ro = k == 3 ? Racine(raieP) : 1, lr = k == 3 ? Mel(0.42, 0.95, Ss(0, 0.22, raieP)) : 0.70; plonge = ro; if (S(K_ne) > 0.5) { let d7 = aa / DEG; biais = Borne((yc - yd) * (Ss(S(K_y0), S(K_y1), d7 + 3) - Ss(S(K_y0), S(K_y1), d7 - 3)) / (6 * DEG * 0.105), -1, 1) * (a < 0 ? -1 : 1); } Poser(s0, s1, w, cell, k == 0 ? 0.62 : k == 1 ? 0.80 : k == 2 ? 0.92 : 1.0, S(K_co) * (0.7 + 0.6 * r1), dr, lr, S(K_ne) > 0.5 ? 0.72 : 0.22, S(K_ne) > 0.5 ? 0.80 : 0.55, k == 0 ? 2 : 3, 0.002, 0); biais = 0;
                    if (niveau == 0 && k > 0 && (++fille) % (tex >= 2 ? 4 : 3) == 0) { plonge = 1; CheminT(a + (r1 - 0.5) * 0.14, hl + 0.16, true, S(K_av)); Lisser(); Poser(s0 + (0.05 + 0.3 * r3) * (s1 - s0), SdeY(yBas + (r2 - 0.55) * 0.04), w * (0.30 + 0.18 * r3), r1 < 0.55 ? 5 : 3, 1.0, S(K_co) * 1.3 + 0.004 * r2, dr + (r1 - 0.5) * 0.02, 0.6, 0.14, 0.45, 2, 0.002, 0); } plonge = 1;
                }
            }
        }
        function Frange()
        {
            if (ft == 0) return; if (ft == 6) { Bataille(); return; } let fille = 0; let cote = ft == 2; devantEpaule = true;
            for (let k = 0; k < 2; k++)
            {
                let n = Math.trunc(Nb(cote ? (k == 0 ? 7 : 9) : ft == 3 ? (k == 0 ? 8 : 12) : k == 0 ? 9 : 10)); let hl = k > 0 ? 1.0 : cote || ft == 3 ? 0.48 : 0.70;
                for (let i = 0; i < n; i++)
                {
                    let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), q = (i + 0.35 + 0.3 * r1) / n; let u = q * 2 - 1; if (ft == 1) u = k == 0 ? -0.97 + 1.94 * (i + 0.10 * (r1 - 0.5)) / (n - 1) : (i + 0.44 + 0.12 * r1) / n * 2 - 1; if (ft == 3) { let g = u < 0 ? -1 : 1; u = g * Mel(0.05, 1, Math.abs(u)); }
                    let loin_ = cote ? Ss(0.55, 0.95, q) : ft == 3 ? Ss(0.55, 0.95, Math.abs(u)) : 0, jt = ft == 4 ? 12 : ft == 1 ? 0.7 : 5, dl = (r2 - 0.62) * jt * DEG + (k == 0 ? 8 * DEG * loin_ : 0); sPointe = -99; CheminF(u, hl * (0.92 + 0.16 * r3), dl); Lisser(); phase = Onde(u * 0.8); let s1 = sPointe > -90 ? SdePhi307(sPointe) : KN > 5 ? SdePhi2(KN - 2) : Long_();
                    let s0 = ft == 5 ? 0.022 * r1 : cote || ft == 3 ? (k == 0 ? 0.030 + 0.020 * r1 : 0.001 + 0.003 * r1) : (k == 0 ? 0.090 : 0.012) + 0.022 * r1; if (ft == 5) s1 = Long_() * (0.8 + 0.2 * r1); if (s1 - s0 < 0.02) continue;
                    let w = (ft == 1 ? 0.0250 : 0.0225 + 0.012 * r2) * S(K_fw) * Lg_() * (tex >= 2 ? 0.8 : 1) * (1 + 0.40 * loin_), wp = ft == 1 ? 0.94 : 0.14, deb = ft == 1 ? 0.85 : 0.45; let cell = ft == 1 ? 4 : S(K_pi) > 0 ? 0 : Pointe(0); plonge = k == 0 || ft == 5 ? 1 : cote ? Mel(1, 0.35, Ss(0.12, 0.75, q)) : ft == 3 ? Mel(1, 0.35, Ss(0.12, 0.75, Math.abs(u))) : Racine(lp);
                    if (ft == 1) { let pu = PhiFrange(Math.abs(u + 0.05)) - PhiFrange(Math.abs(u - 0.05)); biais = Borne(-pu / (0.10 * fLarg), -1, 1); }   
                    Poser(s0, s1, w, cell, k == 0 ? 0.80 : 0.98, ft == 3 ? 0.004 : S(K_pi) > 0 ? S(K_co) * (0.5 + 0.8 * r2) : -0.0015, (r3 - 0.5) * (ft == 4 ? 0.022 : ft == 1 ? 0.003 : 0.010), cote ? Mel(0.28, 0.62, Ss(0, 0.45, q)) : ft == 3 ? Mel(0.30, 0.62, Ss(0, 0.5, Math.abs(u))) : 0.62, wp, deb, 3, 0.0035, 0); biais = 0;
                    if (niveau == 0 && k == 1 && (++fille) % 2 == 0) { plonge = 1; CheminF(Borne(u + (r1 - 0.5) * 0.2, -1, 1), hl * 1.18, dl + (r3 - 0.6) * 4 * DEG); Lisser(); let e1 = sPointe > -90 ? SdePhi(sPointe) : KN > 5 ? SdePhi2(KN - 2) : Long_(); Poser(s0 + 0.02 * r3, e1, w * (0.30 + 0.16 * r2), 5, 1.0, 0.002, (r2 - 0.5) * 0.014, 0.6, 0.12, 0.4, 2, 0.004, 0); } plonge = 1;
                }
            }
        }
        let fAsym = 0, fBal = 0, tailleB = 1;
        function Bataille()
        {
            devantEpaule = true; for (let k = 0; k < 2; k++)
            {
                let nt = Math.trunc(Nb(k == 0 ? 8 : tex >= 2 ? 8 : 10)); let hl = k == 0 ? 0.62 : 1.0;
                for (let j = 0; j < nt; j++)
                {
                    let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), u = (j + 0.25 + 0.5 * r1) / nt * 2 - 1, tt = u * fLarg * 1.04, e = Borne(fl + fAsym * Borne(tt / 0.42, -1, 1) * Mel(0.25, 1, fl) - irr * (k == 0 ? 0.12 + 0.12 * r2 : 0.46 * r2 * r2), -0.12, 1.10), bal = fBal + irr * (0.40 * Math.sin(j * 2.4 + id295 + 3 * k) + (r3 - 0.5) * 0.34); let nm = niveau > 0 || tex >= 2 ? 1 : k == 0 ? 2 : 3;
                    for (let m = 0; m < nm; m++)
                    {
                        let q1 = Rnd(), q2 = Rnd(), q3 = Rnd(), d = m - (nm - 1) * 0.5, tr = tt * 0.92 - bal + d * 0.17, t1 = tt + bal * 0.40 + d * 0.036, dl = (q1 - 0.5) * 4 + Math.abs(d) * 5 * q2, h = Math.max(vf, 0.007) * hl * (0.92 + 0.20 * q2) * Mel(1, 0.58, Ss(0.55, 1, Math.abs(u))), pt = Mel(17, -22, e) - 6 * Ss(0.6, 0.95, Math.abs(t1)) + dl, pr = 57 - 9 * q3 + (k == 0 ? -6 : 0), pm = Math.max(pt + 5, Mel(pt, 30, 0.42));
                        KN = 0; Ks(tr * 0.86, (pr + 7) * DEG, EnvT(tr, pr * DEG) * hl * 0.9); Ks(Mel(tr, t1, 0.28), Mel(pr, 30, 0.50) * DEG, h * 1.50); Ks(Mel(tr, t1, 0.52), 31 * DEG, h * 1.62); Ks(Mel(tr, t1, 0.80), pm * DEG, h * 1.38); Ks(t1, pt * DEG, h * 1.02); Ks(t1 + bal * 0.30, (pt - 9) * DEG, h * 0.90);
                        Lisser(); let s1 = SdePhi((pt + 0.31) * DEG), s0 = 0.006 + 0.016 * q1; if (s1 - s0 < 0.02) continue; phase = Onde(u * 0.8) + 0.8 * r2; plonge = 1; let w = ((k == 0 ? 0.028 : 0.021) + 0.010 * q2) * S(K_fw) * Lg_() * (nm == 1 && tex < 2 ? 1.5 : tex >= 2 ? 0.95 : 1);
                        Poser(s0, s1, w, q3 < 0.45 ? 0 : q3 < 0.8 ? 1 : 2, k == 0 ? 0.68 : 0.92 + 0.08 * q1, 0.0030 * (q2 - 0.25), (q3 - 0.5) * 0.034 * (0.3 + irr), 0.62, 0.10, 0.56, 3, 0.0032, 0); plonge = 1;
                    }
                    if (niveau == 0 && k == 1 && tex < 2 && j % 2 == 0)
                    {   
                        let q1 = Rnd(), q2 = Rnd(), t1 = tt + (q1 - 0.5) * 0.30, h = Math.max(vf, 0.007) * 1.15, pt = Mel(17, -22, Borne(e + 0.10 * q2, -0.1, 1.05)) - 6 * Ss(0.6, 0.95, Math.abs(t1)); KN = 0; Ks(tt * 0.9 - bal, 50 * DEG, h * 1.3); Ks(Mel(tt, t1, 0.4), 33 * DEG, h * 1.7); Ks(Mel(tt, t1, 0.8), Math.max(pt + 5, Mel(pt, 30, 0.42)) * DEG, h * 1.55); Ks(t1, pt * DEG, h * 1.2); Ks(t1 + (q1 - 0.5) * 0.1, (pt - 8) * DEG, h); Lisser(); Poser(0.012 + 0.02 * q2, SdePhi((pt + 0.31) * DEG), (0.008 + 0.004 * q1) * S(K_fw), 5, 1.0, 0.003, (q2 - 0.5) * 0.02, 0.55, 0.10, 0.35, 2, 0.004, 0);
                    }
                }
            }
        }
        function SdePhi2(k) { let b = 1e9, s = Long_(); for (let i = 0; i < DN; i++) { let a = DX[i] - KX[k], c = DY[i] - KY[k], d = DZ[i] - KZ[k], e = a * a + c * c + d * d; if (e < b) { b = e; s = DS[i]; } } return s; }
        function Arriere(longs)
        {
            let lt = S(K_lt); let fille = 0;
            for (let k = 3; k >= 0; k--)
            {
                let fr = k * 0.20, hl = 1.05 - 0.20 * k; let n = Math.trunc(Nb(k == 0 ? 22 : 18));
                for (let i = 0; i < n; i++)
                {
                    let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), l = -1 + 2 * (i + 0.5 * (k % 2) + 0.25 + 0.3 * r1) / n; if (Math.abs(l) > 1) continue; let aa = Math.abs(l); yBas = longs ? Mel(S(K_yc), S(K_yd), 1 - aa) + (r1 - 0.5) * irr * 0.1 : 0; devantEpaule = false; CheminA(l, hl * (0.92 + 0.16 * r2), longs); Lisser(); let s0 = Long_() * 0; let SL = longs ? SdePhi(-5 * DEG) : SdeLigne(0.02); s0 = SL * fr * (0.85 + 0.3 * r2); let s1 = longs ? SdeY(yBas) : Math.min(s0 + lt * (1 - irr * 0.5 + irr * r3), SL + S(K_ov) * (0.4 + r1));
                    if (rasT > 0) { let sR = SdeRas(); if (s0 > sR - mRas) continue; s1 = Math.min(s1, sR + 0.01 * r1); } if (s1 - s0 < 0.02) continue; phase = Onde(l * 2);
                    let w = (0.029 + 0.011 * r2) * S(K_lm) * Lg_() * (tex >= 2 ? 0.85 : 1), dr = (r3 - 0.5) * irr * (s1 - s0) * 0.7;
                    Poser(s0, s1, w, S(K_pi) > 0 ? 0 : Pointe(S(K_ne)), k == 3 ? 0.78 : k == 2 ? 0.86 : 0.97, S(K_co) * (0.6 + 0.8 * r2), dr, k == 0 ? 0.42 : 0.70, 0.18, 0.5, 3, 0.0015, 0);
                    if (niveau == 0 && k < 3 && (++fille) % 2 == 0) { CheminA(Borne(l + (r1 - 0.5) * 0.16, -1, 1), hl + 0.12, longs); Lisser(); Poser(s0 + (0.02 + 0.25 * r3) * (s1 - s0), longs ? SdeY(yBas + (r2 - 0.5) * 0.04) : Math.min(Long_(), s1 + (r2 - 0.4) * 0.016), w * (0.32 + 0.2 * r3), r1 < 0.5 ? 5 : 3, 1.0, S(K_co) * 1.4 + 0.003 * r2, dr + (r1 - 0.5) * 0.014, 0.5, 0.12, 0.4, 2, 0.002, 0); }
                }
            }
        }
        function SdeRas() { for (let i = 1; i < DN; i++) { let r = Math.sqrt(DX[i] * DX[i] + DY[i] * DY[i] + DZ[i] * DZ[i]), ph = Math.asin(DY[i] / r), th = Math.atan2(DX[i], DZ[i]); if (Math.abs(th) > 50 * DEG && ph < Limite(th) + 2 * DEG) return DS[i]; } return Long_(); }
        function Attache(deux, demi)
        {
            let qt = QT;
            for (let k = 0; k < 2; k++)
            {
                let n = Math.trunc(Nb(k == 0 ? 34 : 22));
                for (let i = 0; i < n; i++)
                {
                    let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), a = -PI + 2 * PI * (i + 0.5 * k + 0.35 + 0.3 * r1) / n; if (a > PI) a -= 2 * PI; if (demi > 0 && Math.abs(a) > demi) continue; if (Math.abs(a) > 70 * DEG && Math.abs(a) < 79 * DEG && k == 0) a *= 0.93; if (deux) QT = a < 0 ? -qt : qt; CheminN(a, (k == 0 ? 0.72 : 1.0) * (0.94 + 0.12 * r2)); Tirer(k == 0 ? 0 : 0.05 * r3, k, a, r2, r3);
                }
            }
            if (deux) for (let k = 0; k < 2; k++)
                {   
                    let n = Math.trunc(Nb(11)); for (let i = 0; i < n; i++) for (let c = -1; c <= 1; c += 2) { let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), an = Mel(Ligne(0) + 4 * DEG, PI + 46 * DEG, (i + 0.5 * k + 0.2 + 0.4 * r1) / n), y = Math.sin(an), z = Math.cos(an); QT = c * qt; CheminV(0.03 * c, y, z, (k == 0 ? 0.80 : 1.06) * (0.94 + 0.12 * r2), 0.0025); Tirer(k == 0 ? 0 : 0.05 * r3, k, an, r2, r3); }
                }
            QT = qt;
        }
        function Tirer(f0, k, a, r2, r3) { Lisser(); let s0 = Long_() * f0, s1 = Long_(); if (s1 - s0 < 0.03) return; phase = Onde(a); plonge = 0; let tx = tex; if (tex >= 2) tex = 1; Poser(s0, s1, (0.031 + 0.008 * r2) * S(K_lm) * Lg_(), 4, k == 0 ? 0.90 : 0.98, 0, (r3 - 0.5) * 0.004, k == 0 ? 0.62 : 0.4, 0.34, 0.25, 3, 0.0030, 0); tex = tx; plonge = 1; }
        function Queue(th, ph, lq, gros, elan, nb, recul)
        {
            let r = Rs(th, ph) + 0.010; Dir(th, ph); let ox = dx * r, oy = dy * r, oz = dz * r, ax = dx, ay = dy, az = dz; Anneau(ox, oy, oz, ax, ay, az, 0.0105, 0.0048, 0.34);
            let nq = Math.trunc(Nb(nb)); let sgx = Math.abs(ax) > 0.35 ? (ax < 0 ? -1 : 1) : 0;
            for (let k = 0; k < nq; k++)
            {
                let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), an = 2 * PI * (k + 0.4 * r1) / nq * 1.0, c = Math.cos(an), s = Math.sin(an), L = lq * (0.80 + 0.24 * r2), g = gros * (k % 2 == 0 ? 1 : 0.62);
                KN = 0; let x = ox, y = oy, z = oz; Kp(x - ax * 0.004, y - ay * 0.004, z - az * 0.004); let vx = ax, vy = ay * 0.9 + elan, vz = az; { let l = Math.sqrt(vx * vx + vy * vy + vz * vz); vx /= l; vy /= l; vz /= l; } let m = 9; let ds = L / m;
                for (let i = 1; i <= m; i++)
                {
                    let t = i / m, f = Math.min(1, 0.30 + ds * 5.2); vx *= 1 - f * 0.62; vz *= 1 - f * 0.62; vy = vy * (1 - f * 0.7) - f * 0.7; let l = Math.sqrt(vx * vx + vy * vy + vz * vz); x += vx / l * ds; y += vy / l * ds; z += vz / l * ds;
                    let zb = y < -0.13 ? Derriere(x, y) - 0.022 - recul : -0.02; if (sgx == 0 && z > zb && y < -0.10) z = zb; if (recul > 0 && sgx == 0 && y < 0.06 && z > -0.112 - recul) z = -0.112 - recul; let e = g * Math.sin(Math.min(1, 0.16 + t * 1.5) * PI / 2) * (1 - 0.62 * Ss(0.45, 1, t)); let hx = 1, hz = 0; if (sgx != 0) { hx = 0; hz = 1; }
                    let qx = hx * c * e + (sgx != 0 ? sgx * s * e : 0), qz = hz * c * e + (sgx != 0 ? 0 : -s * e); Kp(x + qx, y + (vy > -0.5 ? s * e * 0.5 : 0), z + qz);
                }
                Lisser(); phase = Onde(an * 0.5); devantEpaule = false; { let hx = sgx != 0 ? sgx * s : c, hz = sgx != 0 ? c : -s, hy = 0.25 * s, l = Math.sqrt(hx * hx + hy * hy + hz * hz); nfx = hx / l; nfy = hy / l; nfz = hz / l; normFixe = true; } Poser(0, Long_() * 0.995, (0.028 + 0.010 * r3) * Lg_() * (tex >= 2 ? 0.8 : 1) * (gros / 0.026), Pointe(0), k % 2 == 0 ? 0.98 : 0.84, S(K_co), (r3 - 0.5) * 0.02, 0.42, 0.14, 0.45, 3, 0.002, 0); normFixe = false;
            }
        }
        function Anneau(ox, oy, oz, ax, ay, az, R, e, sh)
        {
            let ux = az, uy = 0, uz = -ax, l = Math.sqrt(ux * ux + uz * uz); if (l < 0.05) { ux = 1; uz = 0; l = 1; } ux /= l; uz /= l; let wx2 = ay * uz - az * uy, wy = az * ux - ax * uz, wz = ax * uy - ay * ux; let n = niveau > 0 ? 7 : 11;
            for (let i = 0; i < n; i++) { let an = 2 * PI * i / (n - 1), c = Math.cos(an), s = Math.sin(an), qx = ux * c + wx2 * s, qy = uy * c + wy * s, qz = uz * c + wz * s; TX[i] = ox + ax * 0.004 + qx * R; TY[i] = oy + ay * 0.004 + qy * R; TZ[i] = oz + az * 0.004 + qz * R; NX[i] = qx; NY[i] = qy; NZ[i] = qz; RW[i] = e; RT[i] = e; SH[i] = sh; SS[i] = 0; }
            Tuyau(n, 4, false, 1, false);
        }
        function TressePendue(th, ph, lq, w, cote, recul307 = 0)
        {
            devantEpaule = cote != 0; let r = Rs(th, ph) + 0.008; Dir(th, ph); let ox = dx * r, oy = dy * r, oz = dz * r, ax = dx, ay = dy, az = dz; Anneau(ox, oy, oz, ax, ay, az, w * 0.42, 0.0045, 0.34); KN = 0; Kp(ox - ax * 0.004, oy - ay * 0.004, oz - az * 0.004);
            if (cote == 0) { let y = oy, z = oz; Kp(ox, oy - 0.012, oz + az * 0.022); for (let i = 0; i < 10; i++) { y -= lq / 9.0; let zb = y < -0.13 ? Derriere(0, y) - 0.006 - w * 0.45 : -0.100 - w * 0.3; zb = Math.min(zb, -0.085 - w * 0.3 * Ss(-0.35, -0.10, y)) - recul307; if (recul307 > 0 || oy > 0) { z = Math.min(zb, i == 0 ? zb : z + 0.40 * lq / 9.0); zb = z; } Kp(0, y, zb); }   }
            else { Kp(cote * 0.092, -0.108, -0.034); Kp(cote * 0.090, -0.150, -0.004); Kp(cote * 0.086, -0.192, 0.052); let y = -0.192, L = lq - 0.12; for (let i = 0; i < 7 && L > 0; i++) { y -= 0.045; L -= 0.045; let x = 0.086 + 0.004 * i; Kp(cote * x, y, Devant(x, y) + 0.012 + w * 0.42); } }
            Lisser(); Tresse(w); let e = Long_() * 0.985; Points(2, e - 0.02, e); let x0 = TX[0], y0 = TY[0], z0 = TZ[0], x1 = TX[1], y1 = TY[1], z1 = TZ[1], ql = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0) + (z1 - z0) * (z1 - z0)); if (ql < 1e-6) return; Anneau(x1, y1, z1, (x1 - x0) / ql, (y1 - y0) / ql, (z1 - z0) / ql, w * 0.17, 0.0035, 0.34);
            let tx = tex; tex = Math.min(tex, 1); for (let k = 0; k < (niveau > 0 ? 1 : 3); k++) { let q = Rnd() - 0.5; KN = 0; Kp(x0, y0, z0); Kp(x1, y1, z1); Kp(x1 + q * 0.016, y1 - 0.026, z1 + (k == 1 ? 0.004 : -0.002)); Kp(x1 + q * 0.022, y1 - 0.050 - 0.015 * q, z1); Lisser(); phase = 0; Poser(0.012, Long_(), w * 0.62, 0, 0.96, 0, 0, 0.62, 0.12, 0.25, niveau > 0 ? 2 : 3, 0.002, 0); } tex = tx;
        }
        let radial307 = 0;   
        function Dessus307()
        {
            let sv = seed; devantEpaule = true; for (let k = 0; k < 2; k++)
            {
                let n = Math.trunc(Nb(k == 0 ? 9 : 10)); for (let i = 0; i < n; i++)
                {
                    let r1 = Rnd(), r2 = Rnd(), r3 = Rnd(), a = a0 * 1.06 * ((i + 0.5 * k + 0.25 + 0.3 * r1) / n * 2 - 1); CheminT(a, (k == 0 ? 0.80 : 1.0) * (0.94 + 0.12 * r2), false, S(K_av)); Lisser(); let s0 = k == 0 ? 0.030 + 0.02 * r3 : 0.002 + 0.006 * r3, s1 = Math.min(SdePhi(30 * DEG), Long_()); if (s1 - s0 < 0.03) continue; phase = Onde(a); plonge = k == 0 ? 1 : 0.45;
                    Poser(s0, s1, (0.031 + 0.009 * r2) * S(K_lm) * Lg_() * (tex >= 2 ? 0.86 : 1), Pointe(0), k == 0 ? 0.84 : 0.97, 0, (r3 - 0.5) * irr * 0.03, 0.50, 0.30, 0.55, 3, 0.0020, 0); plonge = 1;
                }
            }
            seed = sv;
        }
        function Couronne307(w)
        {
            KN = 0; const M = 20; for (let i = 0; i <= M; i++) { let a = -PI + 2 * PI * i / M, d = Math.abs(a) / DEG, ph = (d < 90 ? Mel(43, 27, Ss(0, 90, d)) : Mel(27, 4, Ss(90, 180, d))) * DEG; Ks(a, ph, 0.0035 + EnvT(a, ph) * 0.60); }
            Lisser(); radial307 = true; Natte(0, Long_(), w, 1.0, 0.80, false); radial307 = false;
        }
        function Tempe307(yb)
        {
            for (let sg = -1; sg <= 1; sg += 2)
            {
                let w = 0.0150, a = 60 * DEG, li = Ligne(a); KN = 0; Ks(sg * a * 0.80, li + 26 * DEG, EnvT(a, li + 26 * DEG) + 0.002); Ks(sg * a * 0.88, li + 13 * DEG, EnvT(a, li + 13 * DEG) + 0.005); Ks(sg * a * 0.95, li + 2 * DEG, EnvT(a, li) + 0.013); Ks(sg * a * 0.97, Math.min(li - 10 * DEG, -8 * DEG), 0.026);
                yBas = yb; devantEpaule = true; Suspendu(sg * 54 * DEG, 2.6, KY[KN - 1] - 0.012); Lisser(); let s1 = SdeY(yb); if (s1 < 0.05) continue; Natte(0.002, s1, w * (niveau > 0 ? 1.4 : 1), 1.0, 1.1, false);
                Points(2, s1 - 0.012, s1); let x0 = TX[0], y0 = TY[0], z0 = TZ[0], x1 = TX[1], y1 = TY[1], z1 = TZ[1], l = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0) + (z1 - z0) * (z1 - z0)); if (l < 1e-6) continue; Anneau(x0, y0, z0, (x1 - x0) / l, (y1 - y0) / l, (z1 - z0) / l, w * 0.30, 0.0026, 0.34);
                let tx = tex; tex = Math.min(tex, 1); KN = 0; Kp(x0, y0, z0); Kp(x1, y1, z1); Kp(x1 + sg * 0.002, y1 - 0.016, z1 + 0.001); Kp(x1 + sg * 0.004, y1 - 0.034, z1); Lisser(); phase = 0; Poser(0.002, Long_(), 0.0125 * Lg_(), 0, 1.0, 0, 0, 0.6, 0.15, 0.3, 2, 0.002, 0); tex = tx;
            }
        }
        function Generer(estFemme, id, ovTex, ovLen, ovVol, ovFr, ovCotes, miroir, g, ovFin, niv, aplati)
        {   
            let pres = niv < 0; if (pres) niv = 0; fin302 = false; eco = 1; Couper(estFemme, id, ovTex, ovLen, ovVol, ovFr, ovCotes, miroir, g, ovFin, niv, aplati); if (tex != 2 && !pres) return; let lim = niv > 0 ? 1880 : 8700;
            if (tex == 2) for (let k = 0; k < 3 && I.length / 3.0 > lim; k++) { eco *= Math.max(0.55, 0.96 * lim / (I.length / 3.0)); Couper(estFemme, id, ovTex, ovLen, ovVol, ovFr, ovCotes, miroir, g, ovFin, niv, aplati); }
            if (pres) { fin302 = true; Couper(estFemme, id, ovTex, ovLen, ovVol, ovFr, ovCotes, miroir, g, ovFin, niv, aplati); fin302 = false; }
        }
        function Couper(estFemme, id, ovTex, ovLen, ovVol, ovFr, ovCotes, miroir, g, ovFin, niv, aplati)
        {
            P.length = 0; N.length = 0; U.length = 0; TG.length = 0; C.length = 0; I.length = 0; femme = estFemme; niveau = niv; plat = aplati; id295 = id; crane = femme ? CraneF : CraneM; cy = CentreY(femme); cz = CentreZ(femme);
            seed = Math.imul((g + 1) * 7919 + id * 104729 + (femme ? 31 : 0), 2654435761) >>> 0; if (seed == 0) seed = 1; for (let i = 0; i < 4; i++) Rnd();
            v = Lire(femme, id); let force = S(K_fx) > 0; tex = force || ovTex < 0 ? Math.trunc(S(K_tx)) : ovTex; let kL = ovLen > 0 ? ovLen : 1; kV = ovVol > 0 ? ovVol : 1; let kC = ovCotes > 0 ? ovCotes : 1; fin = ovFin;
            if (kC < 0.5 && S(K_yc) >= 0) { kC = 0.62; v[K_lb] *= 0.55; v[K_vs] *= 0.70; v[K_vb] *= 0.66; v[K_ra] = 1; if (S(K_rt) == 0 && S(K_fx2) == 0) { v[K_rt] = 1; v[K_rh] = 15; v[K_rd] = 0.74; } mRas = 0.055; mEp = 24; } else { mRas = 0.02; mEp = 0; }   
            v[K_lt] *= kL; v[K_ls] *= kL * kC; v[K_lb] *= kL; if (v[K_yc] < 0) { v[K_yc] = 0.02 + (v[K_yc] - 0.02) * kL; v[K_yd] = 0.02 + (v[K_yd] - 0.02) * kL; } v[K_lq] *= kL;
            let kf = fin == 1 ? 0.82 : fin == 2 ? 1.14 : 1; vt = S(K_vt) * kV * kf; vs = S(K_vs) * kV * kf; vb = S(K_vb) * kV * kf; vf = S(K_vf) * kV * kf; vj = S(K_vj) * kV * kf; vl = S(K_vl) * kV * kf; if (tex >= 2) { vt *= 1.15; vs *= 1.2; vb *= 1.15; vj *= 1.3; vl *= 1.3; }
            if (plat) { v[K_co] = Math.min(0, v[K_co]); v[K_ir] = Math.min(v[K_ir], 0.3); vt = Math.min(vt, 0.004); vs = Math.min(vs, 0.004); vb = Math.min(vb, 0.005); vf = Math.min(vf, 0.004); }
            dens = S(K_dn) * (fin == 1 ? 1.12 : fin == 2 ? 0.92 : 1) * (tex == 2 ? (S(K_yc) < 0 ? 0.80 : 0.98) : tex == 3 ? 0.80 : 1); ap = S(K_ap) * (miroir ? 1 : -1);   
             lp = S(K_lp); a0 = S(K_a0) * DEG; asp = S(K_as) * DEG; irr = S(K_ir); ligne = Math.trunc(S(K_lg)); lAr = S(K_la) * DEG; balai = S(K_ba) * (miroir ? 1 : -1); fAsym = S(K_fa) * (miroir ? -1 : 1); fBal = S(K_fb) * (miroir ? -1 : 1); tailleB = S(K_rb); montee = S(K_mo);
            ft = Math.trunc(S(K_ft)); fl = S(K_fl); fLarg = S(K_fg); if (ovFr >= 0) { if (ovFr <= 0.02 && ft != 5) { if (ft == 2 || ft == 3) fl = 0; else if (ft != 0 && Math.trunc(S(K_fx2)) == 0) { if (S(K_yc) < 0) { ft = 0; lp = 1; } else ft = 5; } else ft = 0; } else { if (ft == 0) { ft = 6; if (Math.abs(ap) > 0.15) { fAsym = ap < 0 ? 0.30 : -0.30; fBal = ap < 0 ? 0.22 : -0.22; } } fl = Borne(ovFr, 0, 1); } }
            longue = S(K_yc) < 0; rasT = Math.trunc(S(K_rt)); rasH = S(K_rh); rasD = S(K_rd);
            Dir(PI, 63 * DEG); WX = -0.35 * ap * 0.5; WY = dy; WZ = dz; { let l = Math.sqrt(WX * WX + WY * WY + WZ * WZ); WX /= l; WY /= l; WZ /= l; } Dir(ap, Ligne(ap) + 2 * DEG); RX = dx; RY = dy; RZ = dz;
            let flux = Math.trunc(S(K_fx2)), at = Math.trunc(S(K_qa)); devantEpaule = true; QT = S(K_qt) * DEG * ((at == 9 || at == 12) && miroir ? -1 : 1); QP = S(K_qp) * DEG; if (plat && QP > -20 * DEG && at != 7 && at != 8) QP = -28 * DEG;   
            tourb = plat ? 0 : 0.22; plonge = 1; masse = plat || ligne == 2 ? 0 : flux == 0 || flux == 1 || flux == 6 ? S(K_ra) > 0 ? (tex >= 2 ? 0.08 : 0.20) : 0.42 : 0; let courts = (rasT > 0 || flux == 9) && flux != 5; if (flux != 4) Calotte(plat ? 0.0015 : S(K_ch), S(K_ra) > 0 && (!courts || plat)); masse = 0; if (courts) Courts318(flux == 9 ? 0.0125 : rasT == 1 ? 0.0240 : 0.0160, 0.0085, flux == 9 ? 1 : 0); else if ((!longue || flux == 1) && flux != 2 && flux != 4 && flux != 5) Courts318(0.0200, 0.0090, 2); else if (flux == 5) Courts318(0.0115, 0.0078, 2); if (flux == 2 && Math.trunc(S(K_qa)) != 7 && Math.trunc(S(K_qa)) != 8 && Math.trunc(S(K_qa)) != 11) Naissance318();
            if (flux == 0 && ft == 6 && tex < 3) Dessus307();   
            if (flux == 0) { if (tex >= 3 && S(K_yc) >= 0) Frise(); else if (S(K_yc) < 0) LongTombant(4); else if (S(K_lt) > 0) CourtTombant(); if (S(K_ep) > 0 && tex < 3 && !plat) EpisDessus(Math.trunc(S(K_ep)), S(K_el), S(K_le), S(K_es)); }
            else if (flux == 1) Arriere(S(K_yc) < 0);
            else if (flux == 3) { if (tex >= 3) Frise(); else Dresse(); }
            else if (flux == 4) { if (rasT > 0) Calotte(0.0015, true); Frise(); }
            else if (flux == 5) Collees();
            else if (flux == 6) Cordes(Math.trunc(S(K_fd)));
            else if (flux == 2)
            {
                let deux = at == 3 || at == 4 || at == 5 || at == 6, demi = at == 7 || at == 8 || at == 11; let lq = S(K_lq), gq = S(K_gq), eq = S(K_eq), rc = S(K_rc) * (plat ? 0.75 : 1); if (demi) { let sv = a0; a0 = 62 * DEG; LongTombant(3); a0 = sv; } Attache(deux, demi ? 98 * DEG : 0); if (plat && at != 5 && at != 2) { lq = Math.min(lq, 0.18); eq = 0; }
                for (let c = deux ? -1 : 1; c <= 1; c += 2)
                {
                    let qt = QT * c; if (at == 0 || at == 3 || at == 7 || at == 9) { if (tex >= 3) Pompon(qt, QP, 0.040 + 0.05 * lq); else Queue(qt, QP, lq, gq, eq, deux ? 9 : 14, demi ? 0.016 : 0); }
                    else if (at == 1 || at == 4 || at == 8) { if (tex >= 3) Pompon(qt, QP, rc * 1.15); else Chignon(qt, QP, rc, S(K_cf), demi ? 0.005 : 0); }
                    else if (at == 6) Pompon(qt, QP, rc);
                    else if (at == 2 || at == 5) TressePendue(qt, QP, lq, S(K_lw), deux ? c : 0);
                    else if (at == 10) Couronne307(S(K_lw));   
                    else if (at == 11) TressePendue(qt, QP, lq, S(K_lw), 0, 0.022);
                    else if (at == 12) TressePendue(qt, QP, lq, S(K_lw), qt < 0 ? -1 : 1);
                }
            }
            Libres();
            Frange();
            if (S(K_tt) < 0 && !plat) Tempe307(S(K_tt));
            if (longue && flux != 1) Tempes(flux == 6 ? Math.trunc(S(K_fd)) : 0);
        }
        const Cles = [ "fl2", "fx", "tx", "lt", "ls", "lb", "ov", "lm", "ne", "co", "ir", "av", "ap", "lp", "a0", "as", "lg", "vt", "vs", "vb", "vf", "vj", "vl", "yc", "yd", "dg", "dn", "la", "ba", "mo", "ft", "fl", "fg", "fw", "rt", "rh", "rd", "ch", "ra", "qt", "qp", "lq", "gq", "eq", "qa", "rc", "cf", "lw", "fd", "np", "le", "we", "lr", "ep", "el", "es", "dc", "y0", "y1", "pi", "nf", "ml", "ly", "fa", "fb", "rb", "tt" ], Defaut = [ 0, 0, 0, 0.09, 0.07, 0.07, 0.012, 1, 0, 0, 0.25, 0.25, 0, 0, 50, 74, 0, 0.02, 0.012, 0.02, 0.012, 0.01, 0.008, 0, 0, 0, 1, 80, 0, 0, 0, 0.6, 0.88, 1, 0, 5, 0.35, 0.002, 0, 180, 20, 0, 0.026, 0, 0, 0.03, 0, 0.03, 0, 110, 60, 0.026, 1, 0, 0.05, 0.4, 1, 55, 150, 0, 300, 0, -0.11, 0, 0, 1, 0 ];
        const TM = [
            "fl2=9 ra=1 ch=.0035 dc=.92 rt=1 rh=30 rd=.62",
            "fl2=3 fd=1 lt=.020 ls=.010 lb=.012 le=70 av=.35 rt=1 rh=18 rd=.5 ra=1 ch=.003 dc=.94",
            "fl2=3 fd=2 lt=.030 rt=1 rh=24 rd=.45 ra=1 ch=.003",
            "lt=.155 ls=.095 lb=.11 vt=.020 vs=.012 vb=.019 ap=.35 ft=6 fl=.24 ir=.45 co=-.005",
            "lt=.14 ls=.08 lb=.09 vt=.020 vs=.012 vb=.018 ft=6 fl=.20 ir=.45 co=-.003 rt=1 rh=16 rd=.4 ra=1",
            "lt=.14 ls=.085 lb=.10 vt=.015 vs=.009 vb=.016 vf=.008 ft=1 fl=.22 ir=.25 co=-.005 lm=.9",
            "ap=.46 lp=.9 lt=.16 ls=.095 lb=.11 ft=2 fl=.08 vf=.017 vt=.018 vs=.010 vb=.017 a0=44 ir=.22 co=-.004",
            "ap=.46 lp=.9 lt=.16 ls=.09 lb=.09 ft=2 fl=.08 vf=.018 vt=.019 vs=.011 vb=.015 a0=44 ir=.22 co=-.003 rt=1 rh=16 rd=.4 ra=1",
            "fl2=1 lt=.16 ir=.15 vt=.014 vs=.008 vb=.015 vf=.010 co=-.003",
            "fl2=1 lt=.19 ir=.12 vt=.016 vs=.010 vb=.014 vf=.012 co=-.003 rt=2 rh=22 rd=.6 ra=1",
            "fl2=1 lt=.17 ir=.12 vt=.026 vs=.009 vb=.016 vf=.030 mo=.5 co=-.003",
            "fl2=1 lt=.13 ir=.35 vt=.022 vs=.010 vb=.015 vf=.027 mo=.35 ba=-.35 co=.004 rt=1 rh=18 rd=.45 ra=1",
            "pi=1 lt=.125 ls=.080 lb=.090 vt=.017 vs=.011 vb=.017 vf=.013 ft=4 fl=.12 ir=.45 co=.028 ov=.014",
            "pi=1 lt=.190 ls=.130 lb=.130 vt=.022 vs=.018 vb=.020 vf=.016 ft=4 fl=.50 ir=.5 co=.044 ov=.030 lm=1.1",
            "lt=.135 ls=.085 lb=.10 vt=.024 vs=.015 vb=.020 vf=.019 ft=6 fl=.30 ir=.85 co=.006 fb=-.05 ep=30 el=.030 le=-4 es=.1 we=.028 a0=40",
            "yc=-.070 yd=-.115 dg=.35 ir=.8 co=.010 vt=.024 vs=.016 vb=.024 vf=.018 vj=.012 ft=6 fl=.40 a0=48",
            "lt=.155 ls=.095 lb=.11 ft=1 fl=.62 ir=.25 co=-.004",
            "yc=-.066 yd=-.098 ne=.85 co=-.010 ir=.05 vt=.020 vs=.016 vb=.022 vf=.014 vj=.012 ft=1 fl=.68 a0=48",
            "lt=.17 ls=.10 lb=.12 ap=.45 lp=.2 ft=6 fl=.42 a0=42 vf=.018 co=-.005 ir=.5 fb=.28 fa=1.05",
            "lt=.18 ls=.12 lb=.13 lp=.8 ft=3 fl=.8 vf=.016 a0=40 co=-.004 ir=.35",
            "lt=.155 ls=.095 lb=.11 lp=.9 ft=3 fl=.30 vf=.014 a0=42 co=-.004 ir=.3",
            "yc=-.105 yd=-.12 lp=.85 ft=3 fl=.6 a0=48 dg=.25 ir=.22 vs=.013 vj=.010",
            "fl2=1 lg=1 lt=.11 ir=.3 vt=.007 vs=.007 vb=.011 vf=.005 dn=.9 co=-.003",
            "yc=-.135 yd=-.145 lp=1 a0=52 ne=.3 ir=.12 co=-.006 vs=.014 vj=.012 vb=.021",
            "yc=-.28 yd=-.32 lp=1 a0=54 ir=.16 vs=.013 vb=.020",
            "lg=2 lt=.05 ls=.06 lb=.08 a0=60 vt=.006 vs=.005 vb=.007 co=-.003 ov=.006",
            "yc=-.42 yd=-.445 lp=1 a0=54 ir=.12 vs=.013 vb=.020",
            "yc=-.046 yd=-.205 y0=98 y1=138 ft=6 fl=.34 ir=.45 dg=.3 co=.006 vs=.011 vb=.020 vj=.010",
            "ap=.5 lp=.2 lt=.20 ls=.12 lb=.10 ft=6 fl=.48 a0=42 vf=.020 vt=.021 vs=.013 vb=.016 ir=.45 rt=2 rh=22 rd=.6 ra=1 fb=.32 fa=.70",
            "fl2=3 fd=3 lt=.080 rt=3 rh=60 rd=.62 ra=1 ch=.002",
            "fl2=3 fd=3 lt=.052 lr=2.3 rt=1 rh=30 rd=.5 ra=1 ch=.003",
            "fl2=2 qt=180 qp=-12 lq=.18 gq=.020 vt=.010 vs=.006 vb=.010 vf=.008 ml=1 ly=-.085",
            "fl2=2 qa=1 qt=180 qp=42 rc=.027 cf=.6 vt=.010 vs=.006 vb=.008 vf=.007",
            "fl2=2 qa=1 qt=180 qp=60 rc=.028 cf=.3 vt=.010 vs=.006 vb=.008 vf=.008 rt=2 rh=24 rd=.6 ra=1",
            "fl2=2 qa=7 qt=180 qp=34 lq=.10 gq=.015 yc=-.17 yd=-.20 vt=.012 vs=.010 vb=.018 vf=.009 ir=.2",
            "fx=1 tx=2 lt=.12 ls=.09 lb=.10 vt=.024 vs=.026 vb=.030 ft=6 fl=.30 ir=.45 vf=.020 rb=.95",
            "fx=1 tx=2 lt=.12 ls=.06 lb=.07 vt=.027 vs=.020 vb=.024 ft=6 fl=.28 ir=.45 rt=1 rh=20 rd=.45 ra=1 vf=.022 rb=.95",
            "fx=1 tx=2 yc=-.085 yd=-.12 lp=.3 ft=6 fl=.40 vt=.026 vs=.030 vb=.034 vj=.030 dg=.25 ir=.4 vf=.020 rb=1.05",
            "fx=1 tx=2 yc=-.20 yd=-.24 lp=.95 a0=52 vt=.024 vs=.030 vb=.032 vj=.034 vl=.024 dg=.15 ir=.25 rb=1.15",
            "fx=1 tx=1 yc=-.125 yd=-.14 lp=.9 ft=3 fl=.7 a0=48 dg=.2 vs=.014 vj=.012",
            "fx=1 tx=1 yc=-.19 yd=-.215 ap=.35 lp=.95 a0=50 ir=.35 dg=.25 vs=.014 vb=.020 vf=.014",
            "fl2=4 fx=1 tx=3 vt=.020 vs=.014 vb=.018 vf=.016 nf=360",
            "fl2=4 fx=1 tx=3 vt=.044 vs=.034 vb=.040 vf=.034 nf=400",
            "fl2=4 fx=1 tx=3 vt=.068 vs=.058 vb=.066 vf=.052 nf=460",
            "fl2=4 fx=1 tx=3 vt=.042 vs=.022 vb=.030 vf=.032 nf=340 rt=1 rh=20 rd=.4 ra=1",
            "fl2=6 fd=4 fx=1 lt=.085 ft=4 fl=.06 vt=.022 vs=.015 vb=.022 vf=.015 a0=46",
            "fl2=6 fd=1 fx=1 yc=-.118 yd=-.12 lp=.8 ft=0 fl=.7 vt=.022 vs=.014 vb=.022",
            "fl2=6 fd=1 fx=1 yc=-.27 yd=-.31 lp=1 a0=54 dn=.95 vt=.020 vs=.012 vb=.020",
            "fl2=5 fx=1 lt=.3 vt=.004 vs=.004 vb=.004 vf=.004 ra=1 ch=.001 dc=.93",
            "fl2=6 fd=2 fx=1 yc=-.29 yd=-.34 lp=1 a0=54 vt=.016 vs=.011 vb=.018",
            "lt=.13 ls=.07 lb=.08 vt=.018 vs=.010 vb=.015 vf=.010 ft=1 fl=.32 ir=.5 co=.002 lm=.85 rt=1 rh=20 rd=.4 ra=1",
            "lp=.75 ft=3 fl=.75 lt=.185 ls=.12 lb=.11 vt=.021 vs=.015 vb=.018 vf=.016 a0=40 ir=.25 rt=2 rh=12 rd=.65 ra=1 ov=.02",
            "yc=-.062 yd=-.170 y0=95 y1=135 ft=6 fl=.30 ir=.7 dg=.4 co=.010 vt=.023 vs=.013 vb=.021 vj=.010",
            "yc=-.095 yd=-.19 lp=.5 ft=3 fl=.9 ir=.75 dg=.55 co=.012 vt=.026 vs=.017 vb=.025 vf=.017 vj=.011",
            "fl2=1 yc=-.10 yd=-.145 vt=.019 vs=.011 vb=.019 vf=.018 mo=.25 ir=.22 la=74",
            "fl2=1 lt=.135 dn=1.15 ir=.25 vt=.017 vs=.009 vb=.014 vf=.019 mo=.2 ba=-.55 rt=1 rh=22 rd=.3 ra=1",
            "ap=.46 lp=1 lt=.20 ls=.13 lb=.15 ov=.018 ft=2 fl=.30 vf=.019 vt=.020 vs=.012 vb=.019 a0=44 ir=.25 co=-.003",
            "fx=1 tx=2 lt=.13 ls=.06 lb=.07 vt=.028 vs=.020 vb=.024 vf=.024 ft=6 fl=.45 ir=.45 rt=1 rh=20 rd=.45 ra=1 rb=.95",
            // v307 : 58 à 63
            "fl2=2 qa=2 qt=180 qp=24 lq=.20 lw=.034 vt=.012 vs=.006 vb=.010 vf=.010 rt=2 rh=24 rd=.6 ra=1",
            "fl2=2 qa=11 qt=180 qp=26 lq=.21 lw=.024 yc=-.23 yd=-.26 vt=.013 vs=.011 vb=.019 vf=.010 ir=.2 ml=1 ly=-.10",
            "yc=-.25 yd=-.29 lp=.9 a0=54 ir=.22 dg=.15 vs=.013 vb=.021 vf=.013 tt=-.215",
            "fl2=2 qa=8 qt=180 qp=33 rc=.028 cf=.5 yc=-.16 yd=-.19 vt=.013 vs=.011 vb=.019 vf=.011 ir=.3 ml=1 ly=-.08",
            "fx=1 tx=1 ap=.42 lp=.5 lt=.17 ls=.10 lb=.115 ov=.018 ft=6 fl=.34 vt=.024 vs=.015 vb=.021 vf=.019 a0=42 ir=.45 fb=.24 fa=.45",
            "fl2=2 qt=180 qp=44 lq=.29 gq=.026 eq=.30 vt=.011 vs=.006 vb=.009 vf=.010 ml=2 ly=-.10"
        ], TF = [
            "ap=.42 lp=.25 ft=6 fl=.40 a0=44 lt=.16 ls=.09 lb=.095 vt=.020 vs=.010 vb=.019 vf=.013 ir=.4 co=-.005 fb=.24 fa=.50",
            "ap=.42 lp=.25 ft=6 fl=.42 a0=44 lt=.19 ls=.125 lb=.12 ov=.022 vt=.021 vs=.012 vb=.020 vf=.015 ir=.4 co=-.004 fb=.28 fa=.95",
            "ap=.42 lp=.75 ft=2 fl=.30 a0=44 lt=.15 ls=.085 lb=.09 vt=.018 vs=.009 vb=.017 vf=.014 ir=.35 co=-.004",
            "fl2=9 ra=1 ch=.0035 dc=.92 rt=1 rh=30 rd=.62",
            "yc=-.125 yd=-.115 lp=1 a0=50 ne=.75 co=-.012 ir=.06 vs=.016 vb=.024 vj=.016",
            "yc=-.125 yd=-.115 lp=.15 a0=50 ne=.75 co=-.012 ir=.06 vs=.016 vb=.024 vj=.016 ft=1 fl=.68",
            "yc=-.175 yd=-.092 y0=70 y1=165 lp=1 a0=50 ne=.65 co=-.010 ir=.07 vs=.016 vb=.026 vj=.015",
            "yc=-.185 yd=-.19 lp=1 a0=50 ne=.6 co=-.012 ir=.08 vs=.016 vb=.022 vj=.014",
            "ap=.46 lp=1 yc=-.125 yd=-.118 a0=48 ne=.65 co=-.011 ir=.08 vt=.024 vs=.016 vb=.024 vj=.016 vf=.016",
            "fx=1 tx=2 yc=-.125 yd=-.125 lp=.95 a0=50 vt=.025 vs=.034 vb=.036 vj=.036 ir=.3 dg=.15 rb=1.05",
            "yc=-.282 yd=-.29 lp=1 a0=50 ir=.12 vs=.015 vb=.022",
            "yc=-.282 yd=-.29 lp=.15 a0=50 ir=.12 vs=.015 vb=.022 ft=1 fl=.68",
            "yc=-.282 yd=-.29 lp=.8 a0=50 ir=.14 vs=.015 vb=.022 ft=3 fl=.9 vf=.014",
            "ap=.42 lp=.9 yc=-.262 yd=-.282 dg=.55 ir=.35 co=.010 ft=2 fl=.65 a0=46 vt=.022 vs=.016 vb=.024 vf=.015",
            "yc=-.41 yd=-.44 lp=1 a0=50 ir=.12 vs=.015 vb=.023",
            "ap=.46 lp=1 yc=-.41 yd=-.44 a0=48 ir=.12 vt=.022 vs=.015 vb=.023 vf=.016",
            "yc=-.41 yd=-.44 lp=.15 a0=50 ir=.12 vs=.015 vb=.023 ft=1 fl=.68",
            "yc=-.41 yd=-.44 lp=.8 a0=50 ir=.12 vs=.015 vb=.023 ft=3 fl=.95 vf=.015",
            "ap=.42 lp=.65 yc=-.41 yd=-.44 a0=46 ir=.14 vt=.022 vs=.015 vb=.023 ft=2 fl=.9 vf=.015",
            "yc=-.555 yd=-.635 lp=1 a0=50 ir=.10 vs=.015 vb=.023",
            "yc=-.555 yd=-.635 lp=.15 a0=50 ir=.10 vs=.015 vb=.023 ft=1 fl=.68",
            "fx=1 tx=1 yc=-.34 yd=-.40 lp=1 a0=50 vs=.016 vj=.013 vl=.012 vb=.024",
            "fx=1 tx=1 ap=.42 lp=1 yc=-.22 yd=-.25 a0=48 vt=.022 vs=.016 vj=.013 vl=.010 vb=.024 vf=.015",
            "fx=1 tx=2 yc=-.345 yd=-.38 lp=1 a0=50 vt=.024 vs=.030 vj=.034 vl=.028 vb=.032 ir=.25 rb=1.2",
            "fx=1 tx=2 yc=-.20 yd=-.23 lp=1 a0=50 vt=.025 vs=.031 vj=.034 vl=.028 vb=.033 ir=.25 rb=1.1",
            "fx=1 tx=2 ap=.4 yc=-.465 yd=-.52 lp=1 a0=48 vt=.023 vs=.030 vj=.033 vl=.030 vb=.032 ir=.25 rb=1.3",
            "fx=1 tx=2 lt=.14 ls=.10 lb=.11 ov=.020 vt=.025 vs=.028 vb=.032 vf=.021 ft=6 fl=.34 ir=.45 rb=.95",
            "fl2=4 fx=1 tx=3 vt=.022 vs=.016 vb=.020 vf=.017 nf=360",
            "fl2=4 fx=1 tx=3 vt=.046 vs=.038 vb=.044 vf=.036 nf=400",
            "fl2=4 fx=1 tx=3 vt=.072 vs=.064 vb=.070 vf=.056 nf=460",
            "fx=1 tx=2 yc=-.23 yd=-.27 lp=.95 a0=50 vt=.026 vs=.034 vj=.038 vl=.030 vb=.036 rb=.72 ir=.3",
            "fl2=2 qt=180 qp=38 lq=.30 gq=.032 eq=.5 vt=.010 vs=.006 vb=.008 vf=.007 ml=2",
            "fl2=2 qt=180 qp=-22 lq=.30 gq=.030 vt=.012 vs=.007 vb=.012 vf=.009 ml=2",
            "fl2=2 qt=180 qp=38 lq=.30 gq=.032 eq=.5 vt=.012 vs=.006 vb=.008 vf=.012 ft=1 fl=.68 ml=1 lp=.15",
            "fl2=2 qa=9 qt=118 qp=-14 lq=.30 gq=.026 vt=.012 vs=.007 vb=.012 vf=.010 ml=2",
            "fl2=2 qa=3 qt=118 qp=28 lq=.30 gq=.024 eq=.35 vt=.011 vs=.006 vb=.009 vf=.010 ft=3 fl=.7",
            "fl2=2 qa=3 qt=138 qp=-26 lq=.27 vt=.012 vs=.008 vb=.010 vf=.009 gq=.022 ml=1",
            "fl2=2 qa=1 qt=180 qp=55 rc=.036 cf=.3 vt=.010 vs=.006 vb=.008 vf=.007 ml=2",
            "fl2=2 qa=1 qt=180 qp=-18 rc=.036 cf=.3 vt=.013 vs=.008 vb=.012 vf=.010 ml=2",
            "fl2=2 qa=1 qt=180 qp=55 rc=.036 cf=.3 vt=.012 vs=.006 vb=.008 vf=.012 ft=6 fl=.62 ml=1 ir=.5",
            "fl2=2 qa=4 qt=112 qp=50 rc=.029 cf=.2 vt=.010 vs=.006 vb=.008 vf=.010 ft=3 fl=.6",
            "fl2=2 qa=7 qt=180 qp=30 lq=.22 gq=.020 yc=-.365 yd=-.38 vt=.014 vs=.012 vb=.022 vf=.010 ml=2",
            "fl2=2 qa=8 qt=180 qp=36 rc=.026 cf=.4 yc=-.365 yd=-.38 vt=.014 vs=.012 vb=.022 vf=.010 ml=2",
            "fl2=2 qa=2 qt=180 qp=-30 lq=.21 lw=.040 vt=.012 vs=.007 vb=.012 vf=.009 ml=2",
            "fl2=2 qa=5 qt=136 qp=-30 lq=.20 lw=.030 vt=.012 vs=.008 vb=.010 vf=.009 ft=3 fl=.7",
            "fl2=6 fd=2 fx=1 yc=-.36 yd=-.42 lp=1 vt=.018 vs=.012 vb=.020",
            "fl2=5 fx=1 vt=.004 vs=.004 vb=.004 vf=.004 ra=1 ch=.001 dc=.93 lt=.3",
            "fl2=6 fd=1 fx=1 yc=-.32 yd=-.38 lp=1 a0=52 dn=.88 vt=.020 vs=.012 vb=.020",
            "fl2=2 qa=6 fx=1 tx=3 qt=122 qp=46 rc=.046 vt=.008 vs=.006 vb=.008 vf=.006",
            "fl2=2 fx=1 tx=2 qt=180 qp=38 lq=.28 eq=.4 gq=.034 vt=.011 vs=.006 vb=.008 vf=.008 ml=2 rb=1.15",
            "yc=-.092 yd=-.088 lp=.15 a0=48 ne=.7 co=-.011 ir=.07 vs=.016 vb=.024 vj=.015 ft=1 fl=.68",
            "fx=1 tx=1 ap=.40 lp=1 yc=-.14 yd=-.145 a0=48 vt=.022 vs=.018 vb=.024 vj=.016 vf=.016 ir=.25",
            "yc=-.17 yd=-.24 lp=.6 ft=3 fl=.95 ir=.7 dg=.55 co=.012 vt=.027 vs=.019 vb=.026 vf=.017 vj=.012",
            "ap=.15 lp=.9 yc=-.375 yd=-.41 ft=3 fl=1 ir=.35 dg=.5 co=.014 vt=.027 vs=.020 vb=.028 vf=.019 vj=.014",
            "tx=1 yc=-.155 yd=-.185 lp=.4 ft=6 fl=.62 ir=.6 dg=.45 co=.008 vt=.025 vs=.018 vb=.025 vf=.015 vj=.013",
            "fl2=1 yc=-.36 yd=-.42 vt=.013 vs=.009 vb=.018 vf=.011 ir=.12 la=76",
            "fl2=2 qa=1 qt=180 qp=50 rc=.037 cf=1 vt=.017 vs=.011 vb=.014 vf=.014 ml=3 ft=3 fl=.55",
            "fl2=2 qt=180 qp=-26 lq=.315 gq=.032 vt=.016 vs=.012 vb=.016 vf=.013 ml=3 ft=3 fl=.75",
            // v307 : 58 à 63
            "ap=.42 lp=.3 ft=6 fl=.44 a0=44 lt=.175 ls=.08 lb=.085 vt=.022 vs=.011 vb=.017 vf=.016 ir=.4 co=-.004 fb=.30 fa=.75 rt=1 rh=18 rd=.42 ra=1",
            "fx=1 tx=2 lt=.14 ls=.06 lb=.07 ov=.018 vt=.030 vs=.020 vb=.024 vf=.024 ft=6 fl=.36 ir=.45 rt=1 rh=20 rd=.42 ra=1 rb=.95",
            "fl2=2 qa=10 qt=180 qp=-6 lw=.032 vt=.012 vs=.008 vb=.011 vf=.010 ml=2",
            "fl2=2 qa=12 qt=128 qp=-32 lq=.25 lw=.036 vt=.014 vs=.009 vb=.012 vf=.012 ft=3 fl=.7 ml=1",
            "fx=1 tx=1 yc=-.40 yd=-.46 lp=.95 a0=52 vs=.015 vj=.012 vl=.011 vb=.024 vf=.014 tt=-.25",
            "ap=.5 lp=.35 lt=.24 ls=.12 lb=.10 ft=6 fl=.62 a0=42 vf=.021 vt=.022 vs=.013 vb=.016 ir=.40 rt=2 rh=22 rd=.6 ra=1 fb=.34 fa=1.0"
        ];
        function Lire(femme, id) { const v = Float64Array.from(Defaut), l = (femme ? TF : TM)[id] || ""; for (const m of l.split(" ")) { const e = m.indexOf("="); if (e < 1) continue; const k = Cles.indexOf(m.slice(0, e)); if (k >= 0) v[k] = parseFloat(m.slice(e + 1)); } return v; }
        return (S, id, ov, niv, aplati) => {
                Generer(S === "F", id, ov.tex, ov.len, ov.vol, ov.fr, ov.cotes, !!ov.miroir, ov.g | 0, ov.fin | 0, niv | 0, !!aplati);
                return { pos: new Float32Array(P), nor: new Float32Array(N), uv: new Float32Array(U), fil: new Float32Array(TG), coul: new Float32Array(C), idx: new Uint32Array(I) };
        };
})();
// ---------- le dessin : la coiffure est projetée avec la caméra et la pose de l'image (coiffeProj), cachée par la tête et le buste
// (coiffeOcc), découpée par l'image des mèches (vroid/cheveux295.webp : R fil, G hasard, B creux, A couverture) et rendue au format des planches :
// R = éclairage (÷ 1,6, prémultiplié), G = reflet, B = couverture. Mêmes calculs que le shader du jeu (Aether/Cheveux295), lumière de l'aperçu.
const C295 = { p: null, tex: null, mats: null, rate: 0, avant: coiffeLayer };   // avant : le dessin v281, si l'image des mèches ne vient pas (réseau)
function c295Image() {
  if (C295.tex) return C295.tex; if (C295.p || C295.rate > 2) return null;
  C295.p = new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = "vroid/cheveux295.webp?v=971a5e7f" }).then(i => {
    const T = THREE, t = new T.Texture(i); t.flipY = true; t.wrapS = T.ClampToEdgeWrapping; t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.premultiplyAlpha = false; try { t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()) } catch (e) { } t.needsUpdate = true; C295.tex = t; try { vrDirty && vrDirty() } catch (e) { }
  }).catch(() => { C295.p = null; C295.rate++; try { vrDirty && vrDirty() } catch (e) { } });
  return null;
}
function c295Mats() {
  if (C295.mats) return C295.mats; const T = THREE;
  const vs = "attribute vec3 nor,fil;attribute vec4 coul;attribute float ton;varying vec3 vN,vF;varying vec2 vU;varying vec4 vC;varying float vTon;void main(){vTon=ton;vN=nor;vF=fil;vU=uv;vC=coul;gl_Position=vec4(position,1.0);}";
  const fs = "uniform vec3 L,V;uniform sampler2D uT;varying vec3 vN,vF;varying vec2 vU;varying vec4 vC;varying float vTon;void main(){vec4 m=texture2D(uT,vU);float ga=max(fwidth(m.a),.001),cl=vC.r,de=vC.a,ras=step(.8755,vU.x)*step(vU.y,.25),fri=step(.8755,vU.x)*step(.5,vU.y),bou=step(.375,vU.x)*step(vU.x,.5),fi=clamp(1.7-fwidth(vU.x)*819.2,0.,1.);" +
    "float couvre=clamp((m.a-.40)/ga+.5,0.,1.),al,k,creux;if(ras>.5){float poil=couvre*clamp((cl*1.15-m.g)/.12+.5,0.,1.),pl=clamp(mix(cl,max(poil,(cl-.86)*7.),fi),0.,1.);al=clamp(de*1.25-.15,0.,1.)*pl*.94;k=.52+.42*m.r*fi+.20*(1.-fi);creux=.96;}" +
    "else{if(de<.01)al=clamp((m.a-.46)/ga+.5,0.,1.);else{float se=(de*1.12-m.g)/max(fwidth(m.g)+.06,.02)+.5;al=mix(clamp(de*1.04-.02,0.,1.),clamp(max(se*couvre,(de-.80)*6.),0.,1.),fi);}k=(.50+.86*m.r)*(.93+.14*vC.g)*(.44+.60*cl);creux=mix(.66,1.,m.b)*clamp(.40+.74*cl,0.,1.);}" +
    "if(al<.04)discard;vec3 N=normalize(vN),T=normalize(vF);T=normalize(T+cross(N,T)*(1.5*bou));float nl=dot(N,L),tl=dot(T,L),kd=mix(sqrt(clamp(1.-tl*tl,0.,1.)),1.,ras);float d=clamp(nl*.55+.45,0.,1.);d=mix(d*d,smoothstep(.20,.66,d),.55)*mix(.84,1.,kd);" +
    "vec3 H=normalize(L+V);float vis=clamp(nl*.65+.35,0.,1.)*creux*(1.-.85*ras-.72*fri-.45*bou),h2=dot(normalize(T+N*(m.g*.42+.06)),H),e2=smoothstep(-1.,0.,h2)*pow(clamp(1.-h2*h2,0.,1.),11.);" +
    "vec3 hv=normalize(cross(vec3(0.,1.,0.),V)),bv=cross(V,hv);float ax=dot(N,hv),ay=dot(N,bv),an=(ay-(.66+.16*(m.g-.5)-.10*ax*ax))/.075;an=exp(-an*an)*smoothstep(1.,.45,abs(ax))*smoothstep(.35,.75,cl)*(1.-ras)*(1.-.8*fri);" +
    "float lit=k*(.50+.62*d)*mix(.80,1.,creux)*1.06,ref=vis*e2*.13+an*.075*creux;gl_FragColor=vec4(lit*al/1.6,ref*al/1.6,vTon*al,al);}";      // v353 : le troisième canal porte la seconde couleur ; la couverture est dans le quatrième
  const u = { L: { value: new T.Vector3() }, V: { value: new T.Vector3() }, uT: { value: null } }, bl = { blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor };
  // v318 : le bord d'une mèche se fond dans celles du dessous (avant, il effaçait la calotte et laissait voir la peau : des points clairs dans les cheveux courts)
  C295.mats = { hair: new T.ShaderMaterial(Object.assign({ uniforms: u, vertexShader: vs, fragmentShader: fs, side: T.DoubleSide, extensions: { derivatives: true } }, bl)), occ: coiffeMats().occ };
  return C295.mats;
}
// v353 : deux couleurs dans les cheveux, mèche par mèche — même calcul que AetherCoiffeGen295.Tons326 dans le jeu (une part par sommet : 0 la couleur des cheveux, 1 la seconde) ; ici les x sont à l'envers du jeu : le signe s'inverse, 1 = à gauche de l'image dans les deux
function c353Tons(m, fem, zone) {
  const P = m.pos, C = m.coul, n = P.length / 3, T = new Float32Array(n); if (zone <= 0 || zone > 7) return T; const s = zone === 1 || zone === 4 ? 1 : -1, cz = fem ? -.0262 : -.0296, ss = (a, b, x) => { let t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t) };
  for (let a = 0, b; a < n; a = b) {
    const g = C[a * 4 + 1]; b = a + 1; while (b < n && C[b * 4 + 1] === g) b++; const q = b - a;
    if (q < 6 || C[a * 4 + 3] > .01) { if (zone === 4 || zone === 5) for (let i = a; i < b; i++) T[i] = .7 * ss(0, .02, P[i * 3] * s); continue }      // la calotte
    let mx = 0, mz = 0, k = 0; for (let i = a + (q >> 1); i < b; i++) { mx += P[i * 3]; mz += P[i * 3 + 2] - cz; k++ } mx /= k; mz /= k; const az = Math.atan2(mx, mz) * 180 / Math.PI, h = g - .5;
    const oui = zone <= 2 ? mz > .015 && s * az > -10 + 16 * h && s * az < 74 + 26 * h : zone === 3 ? mz > .03 && Math.abs(az) > 16 + 10 * h && Math.abs(az) < 76 + 20 * h : zone <= 5 ? mx * s > .006 * h : zone === 6 || g > .52;
    if (oui) for (let i = a; i < b; i++) { const t = (i - a) / (q - 1); T[i] = zone === 6 ? ss(.40, .88, t + .22 * h) : zone === 7 ? .85 * ss(.12, .55, t) : .3 + .7 * ss(.02, .24 + .10 * g, t) }
  }
  return T;
}
coiffeMesh = function (S, co) {
  const key = S + coiffeCle(co); let m = COIFFE.mesh.get(key); if (m) return m; m = K295_gen(S, co.id | 0, coiffeOv(co), -1, false); m.ton = c353Tons(m, S === "F", co.tons | 0); if (COIFFE.mesh.size > 6) COIFFE.mesh.clear(); COIFFE.mesh.set(key, m); return m;
};
coiffeLayer = function (S, v, i, co, b) {
  const key = S + v + i + "|" + coiffeCle(co); let Lr = COIFFE.lay.get(key); if (Lr !== undefined) return Lr;
  if (!window.THREE || !renderer) return 0; const occ = coiffeOcc(), tx = c295Image(); if (!occ) return null; if (!tx) return C295.rate > 2 ? C295.avant(S, v, i, co, b) : null;
  let bx = b[3], by = b[4], bw = b[5], bh = b[6]; const pj = coiffeProj(S, v, i), o = [0, 0, 0], m = coiffeMesh(S, co), O = occ[S], np = m.pos.length / 3, no = O.P.length / 3;
  const hp = new Float32Array(np * 3), hn = new Float32Array(np * 3), hf = new Float32Array(np * 3), op = new Float32Array(no * 3); let d0 = 1e9, d1 = -1e9, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let k = 0; k < np * 3; k += 3) { pj.p(-m.pos[k], m.pos[k + 1], m.pos[k + 2], o); hp[k] = o[0]; hp[k + 1] = o[1]; hp[k + 2] = o[2]; if (o[2] < d0) d0 = o[2]; if (o[2] > d1) d1 = o[2]; if (o[0] < x0) x0 = o[0]; if (o[0] > x1) x1 = o[0]; if (o[1] < y0) y0 = o[1]; if (o[1] > y1) y1 = o[1]; hn[k] = -m.nor[k]; hn[k + 1] = m.nor[k + 1]; hn[k + 2] = m.nor[k + 2]; hf[k] = -m.fil[k]; hf[k + 1] = m.fil[k + 1]; hf[k + 2] = m.fil[k + 2] }
  for (let k = 0; k < no * 3; k += 3) { pj.p(-O.P[k], O.P[k + 1], O.P[k + 2], o); op[k] = o[0]; op[k + 1] = o[1]; op[k + 2] = o[2]; if (o[2] < d0) d0 = o[2]; if (o[2] > d1) d1 = o[2] }
  d0 -= .05; d1 += .05;
  // la coiffure peut dépasser le cadre du corps (cheveux longs, boucles) : la zone s'agrandit jusqu'à ses mèches, dans une limite
  const nx0 = Math.max(0, Math.floor(Math.max(bx - bw * .5, Math.min(bx, x0 - 2)))), ny0 = Math.max(0, Math.floor(Math.max(by - bh * .25, Math.min(by, y0 - 2)))), nx1 = Math.ceil(Math.min(bx + bw * 1.5, Math.max(bx + bw, x1 + 2))), ny1 = Math.ceil(Math.min(by + bh * 1.5, Math.max(by + bh, y1 + 2)));
  bx = nx0; by = ny0; bw = nx1 - nx0; bh = ny1 - ny0; const K = bw * bh > 250000 ? 2 : 3, W2 = bw * K, H2 = bh * K, ecran = (q, n) => { for (let k = 0; k < n * 3; k += 3) { q[k] = (q[k] - bx) / bw * 2 - 1; q[k + 1] = 1 - (q[k + 1] - by) / bh * 2; q[k + 2] = (q[k + 2] - d0) / (d1 - d0) * 2 - 1 } }; ecran(hp, np); ecran(op, no);
  const T = THREE, mats = c295Mats(), sc = new T.Scene(), cam = new T.Camera(), geo = (pos, idx, plus) => { const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(pos, 3)); g.setIndex(new T.BufferAttribute(idx, 1)); if (plus) for (const k in plus) g.setAttribute(k, plus[k]); return g };
  const gO = geo(op, O.I), gH = geo(hp, m.idx, { uv: new T.BufferAttribute(m.uv, 2), nor: new T.BufferAttribute(hn, 3), fil: new T.BufferAttribute(hf, 3), coul: new T.BufferAttribute(m.coul, 4), ton: new T.BufferAttribute(m.ton || new Float32Array(np), 1) }), l = pj.L, w = [0, 0, 0]; { const q = [0, 0, 0]; pj.p(0, 0, 0, q); const z = q[2]; for (let a = 0; a < 3; a++) { pj.p(a === 0 ? 1 : 0, a === 1 ? 1 : 0, a === 2 ? 1 : 0, q); w[a] = z - q[2] } const n = Math.hypot(w[0], w[1], w[2]) || 1; for (let a = 0; a < 3; a++) w[a] /= n }   // vers l'œil : le sens où la profondeur diminue
  mats.hair.uniforms.L.value.set(l[0], l[1], l[2]); mats.hair.uniforms.V.value.set(w[0], w[1], w[2]); mats.hair.uniforms.uT.value = tx;
  const mo = new T.Mesh(gO, mats.occ), mh = new T.Mesh(gH, mats.hair); for (const q of [mo, mh]) { q.frustumCulled = false; sc.add(q) } mo.renderOrder = 0; mh.renderOrder = 1;
  let rt = COIFFE.rt; if (!rt || rt.width !== W2 || rt.height !== H2) { if (rt) rt.dispose(); rt = COIFFE.rt = new T.WebGLRenderTarget(W2, H2, { depthBuffer: true }) }
  const prevRT = renderer.getRenderTarget(), prevCol = renderer.getClearColor(new T.Color()).clone(), prevA = renderer.getClearAlpha(), prevAuto = renderer.autoClear;
  renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.autoClear = true; renderer.clear(true, true, true); renderer.render(sc, cam); const px = new Uint8Array(W2 * H2 * 4); renderer.readRenderTargetPixels(rt, 0, 0, W2, H2, px);
  renderer.setRenderTarget(prevRT); renderer.setClearColor(prevCol, prevA); renderer.autoClear = prevAuto; gO.dispose(); gH.dispose();
  const d = new Uint8ClampedArray(bw * bh * 4), kk = K * K;
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { let r = 0, g = 0, c = 0, to = 0; for (let yy = 0; yy < K; yy++) { let s = ((H2 - 1 - (y * K + yy)) * W2 + x * K) * 4; for (let xx = 0; xx < K; xx++, s += 4) { r += px[s]; g += px[s + 1]; to += px[s + 2]; c += px[s + 3] } } const q = (y * bw + x) * 4; d[q] = r / kk; d[q + 1] = g / kk; d[q + 2] = c / kk; d[q + 3] = c > 0 ? 255 - Math.min(255, Math.round(255 * to / c)) : 255 }
  Lr = { h: [0, 0, bx, by, bw, bh], d }; if (COIFFE.lay.size > 40) COIFFE.lay.clear(); COIFFE.lay.set(key, Lr); return Lr;
};
// v313 (Louis : « certains voient leur personnage bizarrement, ce n'est pas le même qu'en jeu ») : demandée avant que le dessin 3D soit prêt, ou quand le téléphone l'avait perdu (retour
// d'une autre appli), la coiffure revenait VIDE : crâne rasé, gardé en mémoire. On attend, on réessaie, puis on prend la coupe dessinée la plus proche (celle du code) ; un vide n'est jamais gardé.
Object.assign(C295, { vides: 0, mort: false, perdu: 0, sans: 0, redit: 0, ecoute: false, brut: coiffeLayer, pa: vrParams, fr: vrFrame });
C295.oublier = () => { try { COIFFE.lay.clear(); for (const k in portraits) delete portraits[k]; if (COIFFE.rt) { COIFFE.rt.dispose(); COIFFE.rt = null } if (C295.tex) C295.tex.needsUpdate = true } catch (e) { } };
C295.redire = () => { clearTimeout(C295.redit); C295.redit = setTimeout(() => { try { vrDirty && vrDirty() } catch (e) { } try { renderFriends(); renderMe() } catch (e) { } }, 450); return null };
C295.finir = () => { C295.mort = true; C295.oublier(); return C295.redire() };
C295.secours = P => { if (P && P.coiffe && C295.mort) { P.coiffe = null; if (!P.hair) P.hair = 1 } return P };
vrParams = function (l) { return C295.secours(C295.pa(l)) };
vrFrame = function (S, v, i, P) { return C295.fr(S, v, i, C295.secours(P)) };
coiffeLayer = function (S, v, i, co, b) {
  if (C295.mort) return null; let la = !!(window.THREE && renderer);
  if (la) { try { la = !renderer.getContext().isContextLost() } catch (e) { la = false } }
  if (!la) { if (!C295.sans) C295.sans = Date.now(); return Date.now() - C295.sans > 9000 ? C295.finir() : C295.redire() } C295.sans = 0;
  if (!C295.ecoute) { C295.ecoute = true; renderer.domElement.addEventListener("webglcontextrestored", () => { C295.vides = 0; C295.mort = false; C295.oublier(); C295.redire() }) }
  const L = C295.brut(S, v, i, co, b); if (!L || !L.d || L.sur) return L; let n = 0; for (let q = 2; q < L.d.length; q += 4) if (L.d[q] > 40) n++;
  if (n < Math.max(40, L.d.length / 4 * .004)) { COIFFE.lay.delete(S + v + i + "|" + coiffeCle(co)); if (COIFFE.rt) { COIFFE.rt.dispose(); COIFFE.rt = null } if (C295.tex) C295.tex.needsUpdate = true; return ++C295.vides >= 4 ? C295.finir() : C295.redire() }
  C295.vides = 0; L.sur = true; return L;
};
try { COIFFE.mesh.clear(); COIFFE.lay.clear(); vrDirty && vrDirty() } catch (e) { }
