/* Kördüğüm · 3B sahne (by uozdil). Derlenmiş hâli: sahne.js — three.js (MIT) içerir. */
import * as T from 'three';
const KF = window.KF, M = KF.M, R = KF.R;
const TAU = Math.PI * 2;
const TAHTA = {
  ceviz: { map: 'ceviz', rough: .42, clear: .55, col: 0xffffff, met: 'pirinc' },
  mese: { map: 'mese', rough: .5, clear: .35, col: 0xe8dccb, met: 'pirinc' },
  mermer: { map: 'mermer', rough: .16, clear: .9, col: 0xffffff, met: 'pirinc' },
  zeytin: { map: 'zeytin', rough: .38, clear: .6, col: 0xe2d6c4, met: 'bakir' },
  abanoz: { map: 'abanoz', rough: .3, clear: .8, col: 0xffffff, met: 'pirinc' }
};
const METAL = { pirinc: 0xd9a84e, bakir: 0xd58a63, gumus: 0xcfd3d8 };
const IP = {
  pamuk: { fib: 'pamuk', rough: .92, sheen: .55, ns: 1.0, rep: 7, pitch: .36, spec: .25 },
  jut: { fib: 'jut', rough: 1, sheen: .25, ns: 1.35, rep: 6, pitch: .31, spec: .15 },
  ipek: { fib: 'ipek', rough: .38, sheen: 1, ns: .55, rep: 8, pitch: .42, spec: .9 },
  sim: { fib: 'ipek', rough: .36, sheen: .9, ns: .6, rep: 8, pitch: .38, spec: .9, gold: true }
};
const RENK = {
  canli: [0xe9dfc8, 0xd79a1e, 0xa3192c, 0x0f7a72, 0x3357a8, 0xcf7f8b, 0x5d9a4a, 0x7b4fa0],
  dogal: [0xe2d3b0, 0xb98a4a, 0x8e3b25, 0x4f7a5c, 0x3d5f86, 0xc78a6a, 0x8a8f4a, 0x6d5470],
  ayirt: [0xf2ece0, 0xe69f00, 0x56b4e9, 0x009e73, 0xf0e442, 0x0072b2, 0xd55e00, 0xcc79a7]
};
const V = (document.querySelector('meta[name=surum]') || {}).content || '1';
const ld = new T.TextureLoader(), cache = {};
let S = null;

function tex(n, srgb, rep, done) {
  const k = n + (srgb ? 's' : 'l') + (rep || 1);
  if (cache[k]) { return cache[k]; }
  const t = ld.load('doku/' + n + '.webp?v=' + V, () => { kirli(); }, undefined, () => {});
  t.wrapS = t.wrapT = T.RepeatWrapping; if (srgb) t.colorSpace = T.SRGBColorSpace; if (rep) t.repeat.set(rep, rep); t.anisotropy = S.q ? 8 : 2; cache[k] = t; return t;
}
/* stüdyo ışığı: yumuşak kutulardan yansıma haritası */
function ortam(rd) {
  const sc = new T.Scene(), pm = new T.PMREMGenerator(rd); sc.background = new T.Color(0x0b0a09);
  const kutu = (w, h, x, y, z, c, i) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); sc.add(m); };
  kutu(5, 2.4, -4, 5, 6, 0xfff0d8, 9); kutu(2, 6, 7, 1, 4, 0xffe2bd, 4.2); kutu(6, 1.2, 0, -7, 5, 0xbfd0ff, 2.2); kutu(1.2, 5, -8, -1, 3, 0xffd9a8, 3.4); kutu(9, 9, 0, 0, 12, 0xfff4e6, .5);
  const t = pm.fromScene(sc, .03).texture; pm.dispose(); return t;
}
export function kur(cv, o) {
  S = { cv, q: o.q, w: 1, h: 1, ropes: [], pegs: [], dirty: true, sel: -1, hedef: [], t: 0 };
  const rd = S.rd = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: false, powerPreference: 'high-performance' });
  rd.setClearColor(0x000000, 1); rd.toneMapping = T.ACESFilmicToneMapping; rd.toneMappingExposure = 1.06;
  const sc = S.sc = new T.Scene(); S.cam = new T.PerspectiveCamera(24, 1, .1, 40);
  sc.environment = ortam(rd); sc.environmentIntensity = .8;
  const k = S.key = new T.DirectionalLight(0xfff0dc, 2.9); k.position.set(-2.6, 3.4, 5.2); k.castShadow = true; k.shadow.radius = 4.5; k.shadow.blurSamples = 14; k.shadow.bias = -.0006; k.shadow.normalBias = .012;
  const c = k.shadow.camera; c.left = c.bottom = -1.75; c.right = c.top = 1.75; c.near = 2; c.far = 11; sc.add(k);
  const f = new T.DirectionalLight(0xa9bfff, .35); f.position.set(4, -3, 3); sc.add(f);
  S.grp = new T.Group(); sc.add(S.grp); S.rg = new T.Group(); sc.add(S.rg); S.fx = new T.Group(); sc.add(S.fx);
  kalite(o.q); return S;
}
export function kalite(q) {
  S.q = q; const rd = S.rd; rd.setPixelRatio(Math.min(window.devicePixelRatio || 1, q === 2 ? 2.5 : q === 1 ? 1.75 : 1.1));
  rd.shadowMap.enabled = true; rd.shadowMap.type = q === 2 ? T.VSMShadowMap : T.PCFShadowMap;
  const s = q === 2 ? 2048 : q === 1 ? 1536 : 768; S.key.shadow.mapSize.set(s, s); if (S.key.shadow.map) { S.key.shadow.map.dispose(); S.key.shadow.map = null; }
  S.rad = q === 2 ? 24 : q === 1 ? 18 : 12; S.sub = q === 2 ? 4 : q === 1 ? 3 : 2; rd.shadowMap.autoUpdate = true; if (S.w > 1) boyut(S.w, S.h, S.pad); kirli();
}
export function kirli() { if (S) S.dirty = true; }
function at(sh) { /* çevre üzerinde dışa kaydırılmış eğri */
  const P = sh.P, n = P.length - 1; return d => { const A = []; for (let i = 0; i < n; i += 4) { const a = P[(i + n - 1) % n], b = P[(i + 1) % n], p = P[i], x = b[1] - a[1], y = a[0] - b[0], l = Math.hypot(x, y); A.push(new T.Vector2(p[0] + x / l * d, p[1] + y / l * d)); } return A; };
}
function metal(k, r) { return new T.MeshStandardMaterial({ color: METAL[k], metalness: 1, roughness: r, envMapIntensity: 1.5 }); }
function serit(A, w, z, mat) { /* kakma şerit */
  const c = new T.CatmullRomCurve3(A.map(p => new T.Vector3(p.x, p.y, z)), true, 'centripetal'); const g = new T.TubeGeometry(c, 240, w, 6, true); g.translate(0, 0, -z); g.scale(1, 1, .35); g.translate(0, 0, z); const m = new T.Mesh(g, mat); m.receiveShadow = true; return m;
}
function temizle(g) { for (let i = g.children.length - 1; i >= 0; i--) { const c = g.children[i]; g.remove(c); c.traverse(x => { if (x.geometry && !x.userData.keep) x.geometry.dispose(); if (x.material && !x.userData.keepM) { if (x.userData.tex) x.material.map && x.material.map.dispose(); x.material.dispose(); } }); } }
/* iç kumaştaki işleme: yalnız kıvrımlı, bitkisel çizgiler (yıldız ve çokgen yok) */
function yol(g, a, dol) { g.beginPath(); g.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 6) g.bezierCurveTo(a[i], a[i + 1], a[i + 2], a[i + 3], a[i + 4], a[i + 5]); if (dol) { g.globalAlpha = dol; g.fill(); g.globalAlpha = 1; } g.stroke(); }
function cift(g, a, dol) { yol(g, a, dol); g.save(); g.scale(1, -1); yol(g, a, dol); g.restore(); }
function don(g, n, f, k) { for (let i = 0; i < n; i++) { g.save(); g.rotate((i + (k || 0)) * TAU / n); f(i); g.restore(); } }
const MOTIF = {
  lale(g) { /* lale çelengi */
    g.lineWidth = 4; don(g, 8, () => { cift(g, [150, 0, 176, 10, 196, 0, 214, 0]); 
      yol(g, [214, 0, 222, -34, 262, -44, 330, -30, 306, -14, 300, -8, 352, 0, 300, 8, 306, 14, 330, 30, 262, 44, 222, 34, 214, 0], .22);
      cift(g, [232, 0, 256, -18, 286, -18, 318, 0]); });
    g.lineWidth = 3; don(g, 8, () => { cift(g, [120, 0, 170, 6, 205, 40, 262, 26, 232, 0, 190, -14, 120, 0], .12); g.beginPath(); g.arc(300, 0, 7, 0, 7); g.fill(); g.beginPath(); g.arc(326, 0, 4, 0, 7); g.fill(); }, .5);
    g.lineWidth = 3.5; don(g, 12, () => yol(g, [40, 0, 62, -26, 92, -22, 112, 0, 92, 22, 62, 26, 40, 0], .18)); g.beginPath(); g.arc(0, 0, 30, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill();
  },
  gecme(g) { /* birbirine geçen ip örgüsü */
    const tel = (r, a, k, f, w) => { g.lineWidth = w; g.beginPath(); for (let i = 0; i <= 720; i++) { const t = i / 720 * TAU, q = r + a * Math.sin(k * t + f); g[i ? 'lineTo' : 'moveTo'](Math.cos(t) * q, Math.sin(t) * q); } g.stroke(); };
    for (let i = 0; i < 3; i++) { tel(296, 44, 12, i * TAU / 3, 4); tel(296, 33, 12, i * TAU / 3, 1.5); }
    for (let i = 0; i < 2; i++) { tel(182, 24, 14, i * TAU / 2, 3); }
    g.lineWidth = 3.5; don(g, 10, () => yol(g, [44, 0, 70, -32, 108, -26, 138, 0, 108, 26, 70, 32, 44, 0], .18)); don(g, 10, () => { g.beginPath(); g.arc(122, 0, 5, 0, 7); g.fill(); }, .5); g.beginPath(); g.arc(0, 0, 32, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fill();
  },
  rumi(g) { /* kıvrık dal ve yapraklar */
    don(g, 7, () => { g.lineWidth = 4; yol(g, [96, 0, 150, -84, 262, -96, 300, -22, 318, 26, 276, 62, 244, 38, 222, 18, 240, -10, 262, 2]);
      g.lineWidth = 3; yol(g, [172, -66, 196, -124, 250, -138, 300, -126, 268, -112, 250, -92, 214, -79, 196, -72, 184, -68, 172, -66], .22); yol(g, [300, -22, 344, -30, 356, -64, 342, -104, 330, -74, 306, -62, 300, -22], .22); yol(g, [136, -42, 150, -6, 178, 10, 206, 6, 186, -8, 176, -34, 136, -42], .2);
      g.beginPath(); g.arc(262, 3, 8, 0, 7); g.fill(); g.beginPath(); g.arc(352, 20, 5, 0, 7); g.fill(); });
    g.lineWidth = 3.5; don(g, 14, () => yol(g, [38, 0, 56, -16, 76, -14, 92, 0, 76, 14, 56, 16, 38, 0], .18)); g.beginPath(); g.arc(0, 0, 28, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 10, 0, 7); g.fill();
  }
};
function motif(renk, ad) {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.strokeStyle = g.fillStyle = renk; g.lineJoin = g.lineCap = 'round'; g.translate(512, 512);
  g.save(); g.rotate(-TAU / 4); (MOTIF[ad] || MOTIF.lale)(g); g.restore();
  g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 404, 0, 7); g.stroke(); g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, 416, 0, 7); g.stroke(); don(g, 60, () => { g.beginPath(); g.arc(391, 0, 2.6, 0, 7); g.fill(); });
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
function imza(sh, d, h, koyu) { /* çemberin altına işlenmiş imza */
  const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'italic 600 100px Georgia, "Noto Serif", "Times New Roman", serif'; try { g.letterSpacing = '10px'; } catch (e) {} g.fillText('by uozdil', 512, 66);
  const t = new T.CanvasTexture(c); t.anisotropy = 8; const P = sh.P, n = P.length - 1, L = [0]; for (let i = 1; i <= n; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const len = h * 8, mid = L[n] * .75, pos = [], uv = [], ix = [], K = 40;
  for (let k = 0; k <= K; k++) { const w = mid - len / 2 + len * k / K; let i = 1; while (L[i] < w) i++; const a = P[i - 1], b = P[i], f = (w - L[i - 1]) / (L[i] - L[i - 1]), x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f; let nx = b[1] - a[1], ny = a[0] - b[0]; const l = Math.hypot(nx, ny); nx /= l; ny /= l;
    pos.push(x + nx * (d + h / 2), y + ny * (d + h / 2), .0015, x + nx * (d - h / 2), y + ny * (d - h / 2), .0015); uv.push(k / K, 0, k / K, 1); if (k) { const q = k * 2; ix.push(q - 2, q, q - 1, q - 1, q, q + 1); } }
  const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); ge.setIndex(ix); ge.computeVertexNormals();
  const m = new T.Mesh(ge, new T.MeshStandardMaterial({ color: koyu ? 0x2a1408 : 0xf0cf86, metalness: koyu ? 0 : .85, roughness: koyu ? .8 : .32, alphaMap: t, transparent: true, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })); m.receiveShadow = true; m.userData.tex = 1; return m;
}
/* tahta kur */
export function tahta(sh, tema) {
  S.sh = sh; S.tema = tema; temizle(S.grp); temizle(S.fx); ipleriSil(); const B = TAHTA[tema.tahta], off = at(sh), mt = S.mt = metal(B.met, .24), G = S.grp;
  const dis = off(.27), ic = off(-.2), shp = new T.Shape(dis.slice()); shp.holes.push(new T.Path(ic.slice().reverse()));
  sh.H.forEach(h => { const p = new T.Path(); p.absarc(h[0], h[1], .104, 0, TAU, true); shp.holes.push(p); });
  const b = .022, g = new T.ExtrudeGeometry(shp, { depth: .2 - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b * .8, bevelOffset: -b * .8, bevelSegments: S.q ? 5 : 2, curveSegments: 28 }); g.translate(0, 0, -.2 + b);
  const u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) / 2.9 + .5 + p.getZ(i) * .3, p.getY(i) / 2.9 + .5);
  const wm = new T.MeshPhysicalMaterial({ map: tex(B.map, true), color: B.col, roughness: B.rough, clearcoat: S.q ? B.clear : 0, clearcoatRoughness: .18 }); if (B.map !== 'mermer') { wm.bumpMap = tex(B.map, true); wm.bumpScale = .35; }
  S.wood = wm; const ring = new T.Mesh(g, wm); ring.castShadow = ring.receiveShadow = true; G.add(ring);
  G.add(serit(off(.235), .0075, 0, mt)); G.add(serit(off(-.165), .0075, 0, mt));
  sh.H.forEach(h => { const r = new T.Mesh(new T.TorusGeometry(.112, .0095, 10, 48), mt); r.position.set(h[0], h[1], .001); r.receiveShadow = true; r.castShadow = true; G.add(r); const d = new T.Mesh(new T.CircleGeometry(.12, 24), new T.MeshBasicMaterial({ color: 0x010101 })); d.position.set(h[0], h[1], -.17); G.add(d); });
  G.add(imza(sh, .184, .07, tema.tahta === 'mese' || tema.tahta === 'zeytin'));
  /* iç kumaş */
  const lm = new T.MeshPhysicalMaterial({ map: tex('keten', true, 5), normalMap: tex('keten_n', false, 5), normalScale: new T.Vector2(.7, .7), color: tema.kumas, roughness: 1, sheen: .5, sheenRoughness: .5, sheenColor: new T.Color(tema.kumas).lerp(new T.Color(0xffffff), .25) });
  const cs = new T.Shape(off(-.12)), cg = new T.ShapeGeometry(cs); const cu = cg.attributes.uv, cp = cg.attributes.position; for (let i = 0; i < cu.count; i++) cu.setXY(i, cp.getX(i) / 2 + .5, cp.getY(i) / 2 + .5); const cl = new T.Mesh(cg, lm); cl.position.z = -.185; cl.receiveShadow = true; G.add(cl);
  const mo = new T.Mesh(new T.PlaneGeometry(1.5 * Math.min(1, sh.rx + .02), 1.5 * Math.min(1, sh.rx + .02)), new T.MeshStandardMaterial({ map: motif('#e7c67c', tema.motif), transparent: true, metalness: .55, roughness: .42, opacity: .42, normalMap: tex('keten_n', false, 5) })); mo.userData.tex = 1; mo.position.z = -.183; mo.receiveShadow = true; G.add(mo);
  /* masa: kenarlara doğru tam siyaha döner (OLED) */
  const mc = document.createElement('canvas'); mc.width = mc.height = 256; const mg = mc.getContext('2d'), gr = mg.createRadialGradient(118, 112, 40, 128, 128, 126); gr.addColorStop(0, '#2b2622'); gr.addColorStop(.6, '#17130f'); gr.addColorStop(.86, '#050403'); gr.addColorStop(1, '#000'); mg.fillStyle = gr; mg.fillRect(0, 0, 256, 256);
  const mtx = new T.CanvasTexture(mc); mtx.colorSpace = T.SRGBColorSpace; const masa = new T.Mesh(new T.PlaneGeometry(4.6, 4.9), new T.MeshLambertMaterial({ map: mtx })); masa.userData.tex = 1; masa.material.envMapIntensity = 0; masa.position.z = -.201; masa.receiveShadow = true; G.add(masa);
  /* hedef ışıkları */
  S.hm = sh.H.map(h => { const m = new T.Mesh(new T.RingGeometry(.118, .158, 48), new T.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); m.position.set(h[0], h[1], .006); m.visible = false; S.fx.add(m); return m; });
  civiGeo(); kirli();
}
function civiGeo() {
  if (S.pg) return; const L = (a, s) => new T.LatheGeometry(a.map(p => new T.Vector2(p[0], p[1])), s).rotateX(Math.PI / 2);
  S.pg = { sap: L([[0, -.15], [.05, -.15], [.056, -.14], [.056, .1]], 20), bas: L([[.05, .092], [.1, .094], [.112, .1], [.1155, .112], [.1155, .134], [.112, .146], [.103, .155], [.086, .159], [.084, .157]], 48), kak: L([[.085, .156], [.0835, .1605], [.077, .1615], [.0755, .158]], 48), ust: L([[.076, .157], [.068, .163], [.05, .168], [.026, .171], [0, .172]], 40),
    vida: L([[.05, .092], [.1, .094], [.113, .102], [.1155, .114], [.113, .13], [.1, .147], [.08, .16], [.055, .169], [.028, .1735], [0, .175]], 48), yarik: new T.BoxGeometry(.13, .018, .03) };
  Object.values(S.pg).forEach(g => { const u = g.attributes.uv, p = g.attributes.position; if (u) for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) * .55 + .3, p.getY(i) * .55 + .4 + p.getZ(i) * .2); });
}
function civi(i, sabit, col) {
  const g = new T.Group(), A = (ge, m) => { const x = new T.Mesh(ge, m); x.userData.keep = x.userData.keepM = 1; x.castShadow = x.receiveShadow = true; g.add(x); return x; };
  if (sabit) { A(S.pg.sap, S.mt); A(S.pg.vida, S.mv); const y = A(S.pg.yarik, S.ms); y.position.z = .168; y.rotation.z = .6 + i; }
  else { A(S.pg.sap, S.mt); A(S.pg.bas, S.pw); A(S.pg.kak, S.mt); A(S.pg.ust, S.pw); }
  return g;
}
function ipleriSil() { S.ropes.forEach(o => { S.rg.remove(o.m, o.p[0], o.p[1]); o.g.dispose(); o.mat.dispose(); }); S.ropes = []; }
export function renkleri(tema, sec) { return RENK[sec === 'ayirt' ? 'ayirt' : tema.renk]; }
/* ipleri kur: sim = KF.Sim */
export function ipler(sim, fix, cols) {
  ipleriSil(); const tm = S.tema, I = IP[tema_ip(tm)], rad = S.rad, n = (M - 1) * S.sub + 1;
  if (!S.pw || S.pwk !== tm.civi) { S.pwk = tm.civi; const B = TAHTA[tm.civi]; S.pw = new T.MeshPhysicalMaterial({ map: tex(B.map, true), color: B.col, roughness: B.rough, clearcoat: S.q ? B.clear : 0, clearcoatRoughness: .15 }); }
  S.mv = metal('pirinc', .3); S.ms = new T.MeshStandardMaterial({ color: 0x120c05, roughness: .7 });
  /* üç kollu ip kesiti: birbirine değen üç daire */
  const a = .536 * R * 1.04, b = .464 * R * 1.04, rho = [], drh = [], phi = [], ao = [];
  for (let k = 0; k <= rad; k++) { const t = k / rad * 3, s = Math.floor(t) % 3, f = (t - Math.floor(t)) * TAU / 3 - TAU / 6, sn = Math.sin(f), q = Math.sqrt(Math.max(1e-7, b * b - a * a * sn * sn)), r = a * Math.cos(f) + q; rho.push(r); let d = -a * sn - a * a * sn * Math.cos(f) / Math.max(q, b * .18); drh.push(d); phi.push(k / rad * TAU); ao.push(Math.pow((r - a * .5) / (a + b - a * .5), 1.6)); }
  S.cs = { rho, drh, phi, ao, n, rad };
  const idx = []; for (let i = 0; i < n - 1; i++) for (let k = 0; k < rad; k++) { const q = i * (rad + 1) + k; idx.push(q, q + 1, q + rad + 1, q + 1, q + rad + 2, q + rad + 1); }
  sim.r.forEach((o, i) => {
    const g = new T.BufferGeometry(), N = n * (rad + 1), c = new T.Color(cols[i % cols.length]), go = new T.Color(0xe0b04a), C = new Float32Array(N * 3);
    for (let r = 0; r < n; r++) for (let k = 0; k <= rad; k++) { const q = (r * (rad + 1) + k) * 3, w = .3 + .7 * Math.max(0, ao[k]), cc = I.gold && Math.floor(Math.min(k, rad - 1) / rad * 3) === 0 ? go : c; C[q] = cc.r * w; C[q + 1] = cc.g * w; C[q + 2] = cc.b * w; }
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 3), 3).setUsage(T.DynamicDrawUsage)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(N * 3), 3).setUsage(T.DynamicDrawUsage)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(N * 2), 2).setUsage(T.DynamicDrawUsage)); g.setAttribute('color', new T.BufferAttribute(C, 3)); g.setIndex(idx);
    const P = { vertexColors: true, map: tex(I.fib, true), roughness: I.rough, normalMap: S.q ? tex(I.fib + '_n', false) : null, normalScale: new T.Vector2(I.ns, I.ns), envMapIntensity: I.spec > .5 ? 1.15 : .8 };
    const mat = S.q ? new T.MeshPhysicalMaterial(Object.assign(P, { sheen: I.sheen, sheenRoughness: I.spec > .5 ? .28 : .6, sheenColor: c.clone().lerp(new T.Color(0xffffff), .35), specularIntensity: I.spec })) : new T.MeshStandardMaterial(P);
    mat.emissive = c.clone(); mat.emissiveIntensity = 0; const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
    const p = [civi(i * 2, fix.indexOf(i * 2) >= 0), civi(i * 2 + 1, fix.indexOf(i * 2 + 1) >= 0)]; S.rg.add(m, p[0], p[1]); S.ropes.push({ m, g, mat, p, c, out: 0, pitch: I.pitch, rep: I.rep }); ip(i, sim.r[i].x); m.visible = p[0].visible = p[1].visible = o.on;
  }); kirli();
}
function tema_ip(t) { return t.ip; }
const W = {}; 
/* ip ağını merkez çizgisinden kur */
export function ip(i, x) {
  const o = S.ropes[i], { rho, drh, phi, n, rad } = S.cs, sub = S.sub; if (!o) return; const P = o.g.attributes.position.array, N = o.g.attributes.normal.array, U = o.g.attributes.uv.array;
  const C = W[n] || (W[n] = new Float64Array(n * 3)); let k, j, q = 0;
  for (k = 0; k < M - 1; k++) { const a = Math.max(0, k - 1) * 3, b = k * 3, c = b + 3, d = Math.min(M - 1, k + 2) * 3; for (j = 0; j < sub; j++) { const t = j / sub, t2 = t * t, t3 = t2 * t, w0 = -.5 * t3 + t2 - .5 * t, w1 = 1.5 * t3 - 2.5 * t2 + 1, w2 = -1.5 * t3 + 2 * t2 + .5 * t, w3 = .5 * t3 - .5 * t2; for (let z = 0; z < 3; z++) C[q++] = x[a + z] * w0 + x[b + z] * w1 + x[c + z] * w2 + x[d + z] * w3; } } for (j = 0; j < 3; j++) C[q++] = x[(M - 1) * 3 + j];
  let ux = 0, uy = 0, uz = 1, s = 0, vi = 0, ui = 0, px = 0, py = 0, pz = 0; const kk = TAU / o.pitch;
  for (let r = 0; r < n; r++) {
    const a = Math.max(0, r - 1) * 3, b = Math.min(n - 1, r + 1) * 3, c = r * 3; let tx = C[b] - C[a], ty = C[b + 1] - C[a + 1], tz = C[b + 2] - C[a + 2], l = Math.sqrt(tx * tx + ty * ty + tz * tz) || 1; tx /= l; ty /= l; tz /= l;
    if (r) { const dx = C[c] - C[c - 3], dy = C[c + 1] - C[c - 2], dz = C[c + 2] - C[c - 1]; s += Math.sqrt(dx * dx + dy * dy + dz * dz); }
    let d = ux * tx + uy * ty + uz * tz; ux -= d * tx; uy -= d * ty; uz -= d * tz; l = Math.sqrt(ux * ux + uy * uy + uz * uz); if (l < 1e-5) { ux = ty; uy = -tx; uz = 0; l = Math.sqrt(ux * ux + uy * uy) || 1; } ux /= l; uy /= l; uz /= l;
    const bx = ty * uz - tz * uy, by = tz * ux - tx * uz, bz = tx * uy - ty * ux, th = kk * s, ct = Math.cos(th), st = Math.sin(th);
    for (k = 0; k <= rad; k++) {
      const cp = S.cos ? S.cos[k] : Math.cos(phi[k]), sp = S.cos ? S.sin[k] : Math.sin(phi[k]), ca = cp * ct - sp * st, sa = sp * ct + cp * st, ex = ux * ca + bx * sa, ey = uy * ca + by * sa, ez = uz * ca + bz * sa, fx = bx * ca - ux * sa, fy = by * ca - uy * sa, fz = bz * ca - uz * sa, rr = rho[k], dr = drh[k], e = dr / rr, g = kk * dr;
      P[vi] = C[c] + ex * rr; P[vi + 1] = C[c + 1] + ey * rr; P[vi + 2] = C[c + 2] + ez * rr;
      let nx = ex - fx * e + tx * g, ny = ey - fy * e + ty * g, nz = ez - fz * e + tz * g; l = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz); N[vi] = nx * l; N[vi + 1] = ny * l; N[vi + 2] = nz * l; vi += 3;
      U[ui++] = s * o.rep * .5; U[ui++] = k / rad * 3;
    }
  }
  const A = o.g.attributes; A.position.needsUpdate = A.normal.needsUpdate = A.uv.needsUpdate = true;
  const e = (M - 1) * 3; o.p[0].position.set(x[0], x[1], x[2] - R); o.p[1].position.set(x[e], x[e + 1], x[e + 2] - R); S.dirty = true;
}
export function secim(i, e, bos) { S.ropes.forEach((o, k) => { o.mat.emissiveIntensity = k === i ? .16 : 0; }); S.hm.forEach((m, h) => { m.visible = bos.indexOf(h) >= 0; }); S.ip_ = null; S.sel = i; kirli(); }
export function ipucu(hs) { S.ip_ = hs; if (hs) S.hm.forEach((m, h) => { if (hs.indexOf(h) >= 0) m.visible = true; }); kirli(); }
/* çözülen ip: yükselir, sarılır, söner */
export function cozul(i, f) { const o = S.ropes[i]; if (!o) return; const z = f * f * 1.1, k = 1 - f; [o.m, o.p[0], o.p[1]].forEach(m => { m.visible = f < 1; }); o.m.position.z = z; o.mat.transparent = f > 0; o.mat.opacity = k; o.mat.emissiveIntensity = Math.sin(f * Math.PI) * .5; o.m.castShadow = f < .45; S.dirty = true; return z; }
export function civiKay(i, f) { const o = S.ropes[i]; o.p.forEach(p => { p.position.z += f * f * 1.1; const s = 1 - f * .65; p.scale.set(s, s, s); p.visible = f < 1; }); }
export function geri(i, on) { const o = S.ropes[i]; if (!o) return; o.m.position.z = 0; o.mat.transparent = false; o.mat.opacity = 1; o.mat.emissiveIntensity = 0; o.m.castShadow = true; o.m.visible = on; o.p.forEach(p => { p.scale.set(1, 1, 1); p.visible = on; }); S.dirty = true; }
export function boyut(w, h, pad) {
  S.w = w; S.h = h; S.pad = pad = Object.assign({ t: 0, b: 0, l: 0, r: 0 }, pad); S.rd.setSize(w, h, false); const c = S.cam, sh = S.sh, ex = sh ? sh.rx + .33 : 1.33, ey = sh ? sh.ry + .33 : 1.33; const pw = Math.max(60, w - pad.l - pad.r), ph = Math.max(60, h - pad.t - pad.b), tl = S.egim === undefined ? .15 : S.egim, tan = Math.tan(c.fov * Math.PI / 360);
  /* tahta boş alana sığar; görüntü kaydırılır, perspektif bozulmaz */
  const d = Math.max(ey * Math.cos(tl) / (tan * ph / h), ex / (tan * pw / h)) + ey * Math.sin(tl) * .75 + .12; c.aspect = w / h;
  c.position.set(0, -Math.sin(tl) * d, Math.cos(tl) * d); c.up.set(0, 1, 0); c.lookAt(0, 0, 0); c.setViewOffset(w, h, (pad.r - pad.l) / 2, (pad.b - pad.t) / 2, w, h); c.updateProjectionMatrix(); c.updateMatrixWorld(); S.dirty = true;
}
export function egim(a) { S.egim = a; if (S.w > 1) boyut(S.w, S.h, S.pad); }
const ray = new T.Raycaster(), v2 = new T.Vector2(), pl = new T.Plane(new T.Vector3(0, 0, 1), 0), v3 = new T.Vector3();
export function nokta(px, py, z) { v2.set(px / S.w * 2 - 1, 1 - py / S.h * 2); ray.setFromCamera(v2, S.cam); pl.constant = -(z || 0); return ray.ray.intersectPlane(pl, v3) ? [v3.x, v3.y] : null; }
export function ekran(x, y, z) { v3.set(x, y, z || 0).project(S.cam); return [(v3.x + 1) / 2 * S.w, (1 - v3.y) / 2 * S.h]; }
export function ciz(now, zorla) {
  const gos = S.hm && S.hm.some(m => m.visible); if (gos) { const a = .5 + .28 * Math.sin(now / 260); S.hm.forEach((m, h) => { const t = S.ip_ && S.ip_.indexOf(h) >= 0; m.material.color.setHex(t ? 0x8dffc0 : 0xffd98a); m.material.opacity = t ? .55 + .45 * Math.sin(now / 160) : a * (S.ip_ ? .35 : 1); }); S.dirty = true; }
  if (!S.dirty && !zorla) return false; S.dirty = false; S.rd.render(S.sc, S.cam); return true;
}
export function foto() { ciz(0, true); return S.cv.toDataURL('image/jpeg', .9); }
export function durum() { return { cagri: S.rd.info.render.calls, ucgen: S.rd.info.render.triangles }; }
