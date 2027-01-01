/* Kördüğüm · oyun (by uozdil) */
(function () {
'use strict';
var K = window.KF, KS = window.KS, KB = window.KB, M = K.M;
function $(s) { return document.querySelector(s); }
function rnd(n) { return Math.floor(Math.random() * n); }
var LS = { get: function (k, d) { try { var v = localStorage.getItem('kordugum.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem('kordugum.' + k, JSON.stringify(v)); } catch (e) {} }, del: function (k) { try { localStorage.removeItem('kordugum.' + k); } catch (e) {} } };

/* ---------- ayarlar ve kayıt ---------- */
var zayif = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || (navigator.deviceMemory && navigator.deviceMemory <= 3);
var VAR = { ses: 1, tit: 1, oled: 1, q: zayif ? 1 : 2, oto: 1, renk: 'canli', egim: 1, ust: 0, koc: 1 };
var A = Object.assign({}, VAR, LS.get('ayar', {}));
var P = Object.assign({ y: {}, say: 0, ham: 0, ust3: 0, seri: 0, enSeri: 0, sonGun: 0, gun: {}, gor: {}, son: 0 }, LS.get('ilerleme', {}));
function kaydetA() { LS.set('ayar', A); } function kaydetP() { LS.set('ilerleme', P); }
var EG = [.02, .15, .3];

/* ---------- bölümler ---------- */
var BOL = [
  { ad: 'İlmek', alt: 'Ceviz tahta, pamuk ip', t: { tahta: 'ceviz', civi: 'mese', ip: 'pamuk', renk: 'canli', kumas: 0x1e4034, motif: 'lale' } },
  { ad: 'Örgü', alt: 'Meşe tahta, jüt ip', t: { tahta: 'mese', civi: 'ceviz', ip: 'jut', renk: 'dogal', kumas: 0x2c3344, motif: 'gecme' } },
  { ad: 'Kement', alt: 'Mermer tahta, ipek ip, vidalı çiviler', t: { tahta: 'mermer', civi: 'abanoz', ip: 'ipek', renk: 'canli', kumas: 0x1a1d25, motif: 'rumi' } },
  { ad: 'Halat', alt: 'Zeytin ağacı, pamuk halat', t: { tahta: 'zeytin', civi: 'abanoz', ip: 'pamuk', renk: 'canli', kumas: 0x182c50, motif: 'lale' } },
  { ad: 'Sırma', alt: 'Abanoz tahta, sırmalı ipek', t: { tahta: 'abanoz', civi: 'zeytin', ip: 'sim', renk: 'canli', kumas: 0x451828, motif: 'rumi' } },
  { ad: 'Kördüğüm', alt: 'Ceviz tahta, ipek; en zor düğümler', t: { tahta: 'ceviz', civi: 'abanoz', ip: 'ipek', renk: 'canli', kumas: 0x0f3a40, motif: 'gecme' } }
];
var SER = ['Kolay', 'Orta', 'Zor'], N0 = KB.b.reduce(function (a, b) { a.push(a[a.length - 1] + b.length); return a; }, [0]), TOP = N0[N0.length - 1];
function bolOf(i) { var b = 0; while (i >= N0[b + 1]) b++; return { b: b, k: i - N0[b] }; }
function acikMi(i) { /* çözülmüş son bölümün üç ilerisine kadar ya da önceki grubu %60 bitirince yeni grup */
  if (P.y[i] || i < 3) return true; var c, n = 0; for (c = i - 1; c >= Math.max(0, i - 3); c--) if (P.y[c]) return true;
  var q = bolOf(i); if (q.k < 3 && q.b > 0) { for (c = N0[q.b - 1]; c < N0[q.b]; c++) if (P.y[c]) n++; return n >= 12; } return false;
}
function siradaki() { var i; for (i = 0; i < TOP; i++) if (!P.y[i] && acikMi(i)) return i; return P.son || 0; }
function coz64(s) { var b = atob(s), a = new Float64Array(b.length), i, v; for (i = 0; i < b.length; i++) { v = b.charCodeAt(i); a[i] = (v > 127 ? v - 256 : v) / 100; } return a; }
/* bölüm aç; d: döndürme/aynalama (yalnız daire tahtalar) */
function ac(l, d) {
  var n = l.e.length / 2, h = l.h, x = coz64(l.x), e = l.e.slice(), p = [], i, q, L = M * 3, map = function (a) { return a; };
  if (d) { var an = d.r * 2 * Math.PI / h, c = Math.cos(an), s = Math.sin(an); map = function (a) { return ((d.m ? h - 1 - a : a) + d.r) % h; };
    for (i = 0; i < x.length; i += 3) { var X = x[i], Y = d.m ? -x[i + 1] : x[i + 1]; x[i] = X * c - Y * s; x[i + 1] = X * s + Y * c; } e = e.map(map); }
  for (i = 0; i < l.p.length; i += 3) p.push([l.p[i], l.p[i + 1], map(l.p[i + 2])]);
  var sh = K.shape(l.k, h), S = new K.Sim(sh);
  for (i = 0; i < n; i++) { var o = S.add(e[i * 2], e[i * 2 + 1], x.subarray(i * L, i * L + L)), a = sh.H[e[i * 2]], b = sh.H[e[i * 2 + 1]]; q = L - 3; o.x[0] = a[0]; o.x[1] = a[1]; o.x[2] = K.R; o.x[q] = b[0]; o.x[q + 1] = b[1]; o.x[q + 2] = K.R; }
  return { sh: sh, sim: S, fix: l.f.slice(), yol: p, hedef: p.length, n: n };
}

/* ---------- ses, titreşim ---------- */
var AC = null, gur = null;
function sesAc() { if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { AC = new C(); var b = AC.createBuffer(1, AC.sampleRate * .5, AC.sampleRate), d = b.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; gur = b; } catch (e) { AC = null; } } if (AC && AC.state === 'suspended') AC.resume(); }
function ton(f, f2, sr, v, g, tip) { if (!AC || !A.ses) return; try { var t = AC.currentTime + (g || 0), o = AC.createOscillator(), a = AC.createGain(); o.type = tip || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sr); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(v, t + .004); a.gain.exponentialRampToValueAtTime(.0006, t + sr); o.connect(a); a.connect(AC.destination); o.start(t); o.stop(t + sr + .03); } catch (e) {} }
function hisir(f, q, sr, v, g) { if (!AC || !A.ses || !gur) return; try { var t = AC.currentTime + (g || 0), s = AC.createBufferSource(), fl = AC.createBiquadFilter(), a = AC.createGain(); s.buffer = gur; fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = q; a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.0006, t + sr); s.connect(fl); fl.connect(a); a.connect(AC.destination); s.start(t, Math.random() * .2, sr + .02); } catch (e) {} }
var SES = {
  al: function () { hisir(1500, 3, .05, .35); ton(330, 250, .07, .12, 0, 'triangle'); },
  koy: function () { hisir(900, 2.5, .06, .6); ton(170, 95, .13, .34); ton(410, 300, .05, .08, 0, 'triangle'); },
  geri: function () { hisir(700, 2, .05, .3); ton(200, 130, .08, .15); },
  hayir: function () { ton(140, 110, .12, .2, 0, 'triangle'); },
  cozul: function (k) { var s = [392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5], f = s[Math.min(k, 7)]; hisir(2600, 1, .22, .12); ton(f, 0, .6, .17, .03, 'triangle'); ton(f * 2, 0, .8, .06, .05); ton(f * 1.5, 0, .7, .05, .1); },
  bitti: function () { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) { ton(f, 0, 1.1, .13, i * .1, 'triangle'); ton(f * 2, 0, 1.2, .04, i * .1 + .02); }); }
};
function tit(p) { if (A.tit && navigator.vibrate) { try { navigator.vibrate(p); } catch (e) {} } }

/* ---------- oyun durumu ---------- */
var G = null, ekr = 'ana', cozer = [], kadro = 0, birik = 0;
function bos() { var o = {}, r = [], i; G.S.r.forEach(function (x) { if (x.on) { o[x.a] = o[x.b] = 1; } }); for (i = 0; i < G.sh.H.length; i++) if (!o[i]) r.push(i); return r; }
function kalan() { return G.S.r.filter(function (o) { return o.on; }).length; }
function kur(l, d, bilgi) {
  var o = ac(l, d); cozer = []; G = { S: o.sim, sh: o.sh, fix: o.fix, n: o.n, yol: o.yol, hedef: o.hedef, ham: 0, gecmis: [], ipucu: 0, sec: null, bilgi: bilgi, bitti: false, cozulen: 0, dur: 0, tur: 1, tema: bilgi.tema };
  G.S.settle(40); G.ilk = { s: G.S.snap(), yol: o.yol.slice() }; G.cols = KS.renkleri(G.tema, A.renk);
  KS.tahta(G.sh, G.tema); KS.ipler(G.S, G.fix, G.cols); yerlesim();
}
function baslat(bilgi, l, d) {
  koc(null); kur(l, d, bilgi); goster('oyun'); boncuk(); yazi(); uyanik(); kaydetOyun(); ogret();
}
function bolumBas(i) { var q = bolOf(i), B = BOL[q.b]; P.son = i; kaydetP(); baslat({ tip: 'bolum', i: i, ad: B.ad + ' · ' + (q.k + 1), tema: B.t }, KB.b[q.b][q.k]); }
function serbestBas(z, tekrar) {
  var havuz = z === 1 ? KB.s[1].concat(KB.g) : KB.s[z], son = LS.get('sonS', []), k, t = 0; do { k = rnd(havuz.length); } while (son.indexOf(z + ':' + k) >= 0 && ++t < 40); son.unshift(z + ':' + k); LS.set('sonS', son.slice(0, 25));
  var l = havuz[k], T = BOL[rnd(BOL.length)].t; baslat({ tip: 'serbest', z: z, ad: 'Serbest · ' + SER[z], tema: T, k: k }, l, { r: rnd(l.h), m: rnd(2) });
}
function gunNo() { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
var G0 = Math.floor(Date.UTC(2026, 11, 31) / 864e5);
function gununBas() { var g = gunNo(), n = Math.max(1, g - G0), l = KB.g[(n * 7) % KB.g.length]; baslat({ tip: 'gun', g: g, no: n, ad: 'Günün düğümü', tema: BOL[n % BOL.length].t }, l, { r: (n * 5) % l.h, m: n % 2 }); }

function kaydetOyun() { if (!G || G.bitti) { LS.del('oyun'); return; } var b = G.bilgi; LS.set('oyun', { b: b, ham: G.ham, ip: G.ipucu, c: G.cozulen, yol: G.yol, hedef: G.hedef, k: G.sh.kind, fix: G.fix, nh: G.sh.H.length, r: paket(G.S.snap()), i: { r: paket(G.ilk.s), yol: G.ilk.yol } }); }
function paket(s) { return s.map(function (o) { return [o.a, o.b, o.on ? 1 : 0, Array.prototype.map.call(o.x, function (v) { return Math.round(v * 1e4); })]; }); }
function ac2(r) { return r.map(function (o) { var x = new Float64Array(o[3].length); for (var i = 0; i < x.length; i++) x[i] = o[3][i] / 1e4; return { a: o[0], b: o[1], on: !!o[2], x: x }; }); }
function surdur() {
  var o = LS.get('oyun', null); if (!o || !o.r) return false;
  try { if (o.b.tip === 'gun' && o.b.g !== gunNo()) { LS.del('oyun'); return false; }
    var sh = K.shape(o.k, o.nh), S = new K.Sim(sh); S.load(ac2(o.r)); cozer = [];
    G = { S: S, sh: sh, fix: o.fix, n: o.r.length, yol: o.yol, hedef: o.hedef, ham: o.ham, gecmis: [], ipucu: o.ip, sec: null, bilgi: o.b, bitti: false, cozulen: o.c, dur: 0, tema: o.b.tema, ilk: { s: ac2(o.i.r), yol: o.i.yol }, cols: KS.renkleri(o.b.tema, A.renk) };
    KS.tahta(sh, G.tema); KS.ipler(S, G.fix, G.cols); yerlesim(); koc(null); goster('oyun'); boncuk(); yazi(); uyanik(); return true;
  } catch (e) { LS.del('oyun'); return false; }
}
function boncuk() { var h = '', i; for (i = 0; i < G.n; i++) h += '<i class="' + (G.S.r[i].on ? '' : 'yok') + '" style="background:#' + ('00000' + G.cols[i % G.cols.length].toString(16)).slice(-6) + '"></i>'; $('#bnc').innerHTML = h; }
function yazi() { $('#bB').textContent = G.bilgi.ad; $('#bA').innerHTML = 'Hamle <em>' + G.ham + '</em> · Hedef <em>' + G.hedef + '</em>'; $('#abG').disabled = !G.gecmis.length || G.bitti; $('#abI').disabled = G.bitti; $('#abB').disabled = !G.ham || G.bitti; }

/* ---------- seçim ve hamle ---------- */
function ucYer(u) { var o = G.S.r[u[0]]; return u[1] ? o.b : o.a; }
function birak() { if (!G || !G.sec) return; var F = G.S.fly; if (F) { F.mod = 'git'; F.to = F.from; F.up = F.up || false; } G.sec = null; G.tur = 1; KS.secim(-1, 0, []); }
function sec(r, e) {
  if (G.S.fly) { if (G.sec && G.sec[0] === r && G.sec[1] === e) { birak(); SES.geri(); return; } bitirUcus(); }
  G.sec = [r, e]; G.S.begin(r, e, ucYer([r, e]), 'tut'); G.tur = 1; KS.secim(r, e, bos()); if (G.ip) KS.ipucu(G.ip.slice(2)); SES.al(); tit(8);
}
function bitirUcus() { var n = 0; while (G.S.fly && n++ < 900) { if (G.S.fly.mod !== 'git') { G.S.fly.mod = 'git'; G.S.fly.to = G.S.fly.from; } G.S.flyStep(); G.S.step(); } G.sec = null; }
function git(h) {
  var u = G.sec, c = ucYer(u); if (h === c) { birak(); SES.geri(); return; }
  var s = G.S.snap(), F = G.S.fly; /* kaydedilen anda uç eski deliğinde olmalı */
  var X = s[u[0]].x, q = u[1] ? (M - 1) * 3 : 0, H = G.sh.H[c]; X[q] = H[0]; X[q + 1] = H[1]; X[q + 2] = K.R;
  G.gecmis.push({ s: F && F.mod === 'suru' && F.onc ? F.onc : s, yol: G.yol.slice(), c: G.cozulen }); if (G.gecmis.length > 60) G.gecmis.shift();
  var y = G.yol[0]; if (y && y[0] === u[0] && y[1] === u[1] && y[2] === h) G.yol.shift();
  else if (!(y && y[0] === u[0] && y[1] === u[1])) { /* yoldan sapıldı: yedek yol önce bu ucu geri götürür, sonra doğrulanmış yolu izler (uç hep üstten geçtiği için bu her zaman geçerlidir) */
    G.yol.unshift([u[0], u[1], c]); G.sap = true; }
  if (!F) G.S.begin(u[0], u[1], h); else { F.mod = 'git'; F.to = h; }
  G.ham++; G.sec = null; G.ip = null; G.tur = 1; G.konma = true; KS.secim(-1, 0, []); KS.ipucu(null); yazi(); koc(null);
}
function geriAl() { if (!G || !G.gecmis.length || G.bitti) return; var g = G.gecmis.pop(); G.S.load(g.s); G.yol = g.yol; G.cozulen = g.c; G.ham = Math.max(0, G.ham - 1); G.sec = null; G.ip = null; cozer = []; tazele(); SES.geri(); }
function bastan() { if (!G) return; G.S.load(G.ilk.s); G.yol = G.ilk.yol.slice(); G.gecmis = []; G.ham = 0; G.cozulen = 0; G.sec = null; G.ip = null; G.bitti = false; cozer = []; tazele(); SES.geri(); }
function tazele() { G.S.r.forEach(function (o, i) { KS.geri(i, o.on); KS.ip(i, o.x); }); KS.secim(-1, 0, []); KS.ipucu(null); G.tur = 1; G.dur = 0; boncuk(); yazi(); kaydetOyun(); }

/* ---------- ipucu: düşün, fizik motorunda dene, göster ---------- */
function denet(p) { /* p yolunu gizlice oynatır */
  var S = new K.Sim(G.sh); S.load(G.S.snap()); S.settle(200);
  function serbest() { var f; while ((f = S.free(true)).length) { f.forEach(function (i) { S.r[i].on = false; }); S.settle(150); } }
  for (var k = 0; k < p.length; k++) { var m = p[k]; if (!S.r[m[0]].on) continue; if (S.r.some(function (o) { return o.on && (o.a === m[2] || o.b === m[2]); })) return false; S.move(m[0], m[1], m[2]); serbest(); }
  return S.r.every(function (o) { return !o.on; });
}
function ipucu() {
  if (!G || G.bitti || G.dus) return; if (G.S.fly) { if (G.sec) bitirUcus(); else return; } KS.secim(-1, 0, []);
  function ver(y) { while (G.yol.length && !G.S.r[G.yol[0][0]].on) G.yol.shift(); y = G.yol[0]; if (!y) return; var d = {}; bos().forEach(function (h) { d[h] = 1; }); if (!d[y[2]]) { bildir('Bu konumda en iyisi bir adım geri almak.'); return; }
    G.ipucu++; G.ip = [y[0], y[1], ucYer(y), y[2]]; KS.secim(y[0], y[1], []); KS.ipucu([ucYer(y), y[2]]); koc('Yeşil halkalı çiviyi <b>yeşil deliğe</b> taşı.'); kaydetOyun(); tit(10); }
  if (!G.sap) { ver(); return; }
  G.dus = true; bildir('Düğümü inceliyorum…', 1200); var g = G, nm = G.ham;
  setTimeout(function () {
    var T = G.S.tmat().T, e = [], sol = [], i = 0; G.S.r.forEach(function (o) { e.push(o.on ? o.a : -1, o.on ? o.b : -1); }); var f = []; G.fix.forEach(function (x) { f[x] = 1; });
    try { sol = K.solve({ e: e, t: T }, G.sh.H.length, f, zayif ? 4000 : 9000, 8, 1.5); sol.sort(function (a, b) { return a.length - b.length; }); } catch (x) {}
    (function dene() { if (G !== g || G.ham !== nm) { g.dus = false; return; } if (i < sol.length && i < 5 && sol[i].length <= G.yol.length + 1) { if (denet(sol[i])) { G.yol = sol[i]; G.sap = false; G.dus = false; ver(); return; } i++; setTimeout(dene, 0); } else { G.dus = false; ver(); } })();
  }, 40);
}

/* ---------- çözülen ipler ---------- */
function bak(durul) { /* hiçbir iple kesişmeyen ip serbesttir */
  var S = G.S, f = S.free(durul), q, i, any = false;
  for (q = 0; q < f.length; q++) { i = f[q]; S.r[i].on = false; any = true; cozer.push({ i: i, t: 0 }); SES.cozul(G.cozulen++); tit([12, 30, 18]); }
  if (any) { boncuk(); kaydetOyun(); if (!kalan()) { G.bitti = true; yazi(); setTimeout(function () { if (G && G.bitti) kazandi(); }, 1050); } else if (G.bilgi.tip === 'bolum' && !P.gor.serbest && A.koc) { P.gor.serbest = 1; kaydetP(); koc('Hiçbir iple kesişmeyen ip <b>çözülür</b> ve tahtadan kalkar; iki deliği sana kalır.'); } }
  return any;
}
function kazandi() {
  var b = G.bilgi, y = G.ham <= G.hedef ? 3 : G.ham <= G.hedef + 3 ? 2 : 1, yeni; if (G.ipucu && y === 3) y = 2;
  P.say++; P.ham += G.ham; if (y === 3) P.ust3++; 
  if (b.tip === 'bolum') { P.y[b.i] = Math.max(P.y[b.i] || 0, y); }
  if (b.tip === 'gun' && !P.gun[b.g]) { P.seri = P.sonGun === b.g - 1 ? P.seri + 1 : 1; P.sonGun = b.g; P.enSeri = Math.max(P.enSeri, P.seri); P.gun = {}; P.gun[b.g] = [G.ham, G.hedef, y]; }
  kaydetP(); LS.del('oyun'); SES.bitti(); tit([20, 50, 20, 50, 40]);
  var s = '', i; for (i = 0; i < 3; i++) s += '<svg viewBox="0 0 24 24" class="' + (i < y ? 'd' : '') + '"><path d="M12 2.600l2.900 6 6.600.900-4.800 4.600 1.200 6.500L12 17.500l-5.900 3.100 1.200-6.500L2.500 9.500l6.600-.900z" fill="' + (i < y ? '#e9c46a' : '#1c1812') + '" stroke="' + (i < y ? '#fbe9b4' : '#4a3f28') + '" stroke-width=".7" stroke-linejoin="round"/></svg>';
  var ds = y === 3 ? 'Hedef hamlede çözdün.' : G.ipucu ? 'İpucusuz ve ' + G.hedef + ' hamlede çözersen üç yıldız.' : G.hedef + ' hamlede çözersen üç yıldız.';
  var h = '<h2>Düğüm çözüldü</h2><div class="yld">' + s + '</div><p class="orta-m"><b>' + G.ham + ' hamle</b> · hedef ' + G.hedef + (G.ipucu ? ' · ' + G.ipucu + ' ipucu' : '') + '<br>' + ds + '</p><div class="bsl"></div>';
  if (b.tip === 'bolum') { h += b.i + 1 < TOP ? '<button class="btn pri orta" data-a="sonraki">' + IK.ileri + 'Sonraki düğüm</button>' : '<p class="orta-m"><b>Bütün bölümleri bitirdin.</b> Serbest oyunda sınırsız düğüm seni bekliyor.</p>'; }
  else if (b.tip === 'serbest') h += '<button class="btn pri orta" data-a="yeniS">' + IK.oyna + 'Yeni düğüm</button>';
  else h += '<p class="orta-m">Günlük seri: <b>' + P.seri + ' gün</b></p><button class="btn pri orta" data-a="paylas">' + IK.paylas + 'Sonucu paylaş</button>';
  panel(h + '<div class="iki"><button class="btn orta" data-a="tekrar">' + IK.bastan + 'Yeniden oyna</button><button class="btn orta" data-a="anaya">' + IK.ev + 'Ana menü</button></div>', 1);
}

/* ---------- öğretici ---------- */
function koc(t) { var k = $('#koc'); if (!t) { k.className = ''; return; } $('#kocT').innerHTML = t; k.className = 'on'; }
function ogret() {
  if (!A.koc) return; var b = G.bilgi, i = b.tip === 'bolum' ? b.i : -1;
  if (i === 0 && !P.y[0]) { var y = G.yol[0]; G.ip = [y[0], y[1], ucYer(y), y[2]]; KS.ipucu([ucYer(y), y[2]]); koc('Amaç: ipler <b>kesişmesin</b>. Yeşil halkalı çiviye dokun, sonra yeşil deliğe dokun. Sürükleyerek de taşıyabilirsin.'); }
  else if (i === 1 && !P.y[1]) koc('Taşıdığın ucun ipi hep <b>en üstten</b> geçer. Üstteki ipi taşırsan açılır, alttakini taşırsan dolanır.');
  else if (i === 3 && !P.y[3]) koc('Üstteki <b>Hedef</b>, bu düğümün kaç hamlede çözülebildiğini gösterir. Hedefi tutturursan üç yıldız alırsın.');
  else if (i === 6 && !P.y[6]) koc('İki ip birbirine <b>kanca</b> gibi dolandıysa uçları kesişmese de bağlıdır. Dolanan ucu öbür ipin üstünden geri geçir.');
  else if (G.fix.length && !P.gor.vida) { P.gor.vida = 1; kaydetP(); koc('Ortası yarıklı <b>pirinç vida</b> yerinden oynamaz. O ipin yalnızca diğer ucunu taşıyabilirsin.'); }
}

/* ---------- dokunma ---------- */
var D = null, cv = $('#cv');
function yerel(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.clientWidth / r.width, (e.clientY - r.top) * cv.clientHeight / r.height]; }
function yakin(px, py) { /* en yakın çivi ya da delik (ekran üzerinde) */
  var b = null, bd = 1e9, olc = KS.ekran(.2, 0, 0)[0] - KS.ekran(0, 0, 0)[0], lim = Math.max(26, olc * 1.15), i, e, s, d, o = {};
  G.S.r.forEach(function (r, k) { if (!r.on) return; for (e = 0; e < 2; e++) { var q = e ? (M - 1) * 3 : 0; o[e ? r.b : r.a] = 1; s = KS.ekran(r.x[q], r.x[q + 1], r.x[q + 2] + .08); d = Math.hypot(s[0] - px, s[1] - py); if (d < bd) { bd = d; b = { r: k, e: e }; } } });
  for (i = 0; i < G.sh.H.length; i++) if (!o[i]) { s = KS.ekran(G.sh.H[i][0], G.sh.H[i][1], 0); d = Math.hypot(s[0] - px, s[1] - py); if (d < bd) { bd = d; b = { h: i }; } }
  return bd < lim ? b : null;
}
cv.addEventListener('pointerdown', function (e) {
  uyan(); sesAc(); if (ekr !== 'oyun' || !G || G.bitti || D) return; e.preventDefault(); var p = yerel(e), y = yakin(p[0], p[1]);
  if (!y) { if (G.sec) { birak(); SES.geri(); } return; }
  if (y.h !== undefined) { if (G.sec) git(y.h); else { bildir('Önce bir çivi seç.'); } return; }
  if (G.fix.indexOf(y.r * 2 + y.e) >= 0) { SES.hayir(); tit(25); bildir('Vidalı çivi yerinden oynamaz. Bu ipin diğer ucunu dene.'); return; }
  if (G.S.fly && !G.sec) return; /* uçuş sürüyor */
  var ayni = G.sec && G.sec[0] === y.r && G.sec[1] === y.e; if (!ayni) { var on = G.S.snap(); sec(y.r, y.e); D = { id: e.pointerId, p: p, yeni: true, onc: on }; } else D = { id: e.pointerId, p: p, yeni: false };
  try { cv.setPointerCapture(e.pointerId); } catch (x) {}
});
cv.addEventListener('pointermove', function (e) {
  if (!D || e.pointerId !== D.id || !G || !G.S.fly) return; var p = yerel(e); if (!D.sur && Math.hypot(p[0] - D.p[0], p[1] - D.p[1]) < 11) return;
  D.sur = true; var F = G.S.fly, w = KS.nokta(p[0], p[1], K.LIFT); if (!w) return; var l = Math.hypot(w[0], w[1]); if (l > 1.45) { w[0] *= 1.45 / l; w[1] *= 1.45 / l; } F.mod = 'suru'; F.dx = w[0]; F.dy = w[1]; if (D.onc) F.onc = D.onc; G.tur = 1;
});
function kalk(e) {
  if (!D || e.pointerId !== D.id) return; var d = D; D = null; if (!G || !G.sec) return;
  if (d.sur) { var p = yerel(e), b = null, bd = 1e9, c = ucYer(G.sec), F = G.S.fly; bos().concat([c]).forEach(function (h) { var H = G.sh.H[h], s = KS.ekran(H[0], H[1], 0), s2 = KS.ekran(H[0], H[1], K.LIFT), m = Math.min(Math.hypot(s[0] - p[0], s[1] - p[1]), Math.hypot(s2[0] - p[0], s2[1] - p[1])); if (m < bd) { bd = m; b = h; } }); var lim = (KS.ekran(.34, 0, 0)[0] - KS.ekran(0, 0, 0)[0]); if (e.type === 'pointercancel' || bd > Math.max(36, lim)) b = c; if (b !== c) git(b); else { birak(); SES.geri(); } F && (F.onc = null); }
  else if (!d.yeni) { birak(); SES.geri(); }
}
cv.addEventListener('pointerup', kalk); cv.addEventListener('pointercancel', kalk);

/* ---------- döngü ---------- */
var yavas = 0, sayac = 0, son = 0, sakin = 0, say = 0, ISTEK = 0;
function don(t) {
  ISTEK = 0; var dt = Math.min(60, t - son || 16); son = t; if (document.hidden) return;
  var i, S = G && G.S, hareket = false;
  if (G && G.tur) {
    birik += dt * .26; var adim = Math.min(14, Math.floor(birik)), b0 = performance.now(); birik -= Math.floor(birik);
    for (i = 0; i < adim; i++) { var uc = !!S.fly; if (uc && S.flyStep() && G.konma) { G.konma = false; SES.koy(); tit(14); kaydetOyun(); } S.step(); if (++say % 14 === 0 && !S.fly && !G.bitti && bak()) sakin = 0; if (performance.now() - b0 > 11) break; }
    if (adim) { for (i = 0; i < G.n; i++) if (S.r[i].on) KS.ip(i, S.r[i].x); if ((!S.fly || S.fly.mod === 'tut') && (sayac += adim) >= 24) { sayac = 0; if (S.still()) { if (++sakin > 1) { G.tur = 0; sakin = 0; if (!S.fly) { if (!G.bitti && bak(true)) G.tur = 1; kaydetOyun(); } } } else sakin = 0; } }
    hareket = true;
  }
  if (cozer.length) { hareket = true; cozer = cozer.filter(function (c) { c.t += dt / 850; var f = Math.min(1, c.t); KS.ip(c.i, S.r[c.i].x); KS.cozul(c.i, f); KS.civiKay(c.i, f); return f < 1; }); }
  /* telefon zorlanırsa grafik kendiliğinden bir kademe sadeleşir (kullanıcı seçtiyse dokunulmaz) */
  if (hareket && A.oto && A.q > 0 && !document.hidden) { if (dt > 34) { if (++yavas > 45) { yavas = 0; A.q--; uygula('q'); } } else if (yavas > 0) yavas -= .5; }
  KS.ciz(t); ISTEK = requestAnimationFrame(don); return hareket;
}
function calis() { if (!ISTEK) { son = performance.now(); ISTEK = requestAnimationFrame(don); } }

/* ---------- ekran düzeni ---------- */
function kenar() { var p = document.createElement('div'), c; p.style.cssText = 'position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'; document.body.appendChild(p); c = getComputedStyle(p); var R = document.documentElement.style; R.setProperty('--sat', c.paddingTop); R.setProperty('--sar', c.paddingRight); R.setProperty('--sab', c.paddingBottom); R.setProperty('--sal', c.paddingLeft); R.setProperty('--top', (A.ust || 0) + 'px'); p.remove(); }
function yerlesim() {
  var w = $('#kay').clientWidth, h = $('#kay').clientHeight, pad = { t: 8, b: 8, l: 0, r: 0 }; if (!w || !h) return; var yan = w > h && h <= 560;
  if (ekr === 'ana') { if (yan) pad = { t: 10, b: 10, l: 0, r: w * .5 }; else { var a = $('#ana .alt').getBoundingClientRect(); pad = { t: 62 + (A.ust || 0), b: Math.max(0, h - a.top + 4), l: 0, r: 0 }; } }
  else if (yan) pad = { t: 8, b: 8, l: 60, r: 60 };
  else { var u = $('#bnc').getBoundingClientRect(), c = $('#oyun .acts').getBoundingClientRect(); pad = { t: u.bottom + 4, b: h - c.top + 4, l: 0, r: 0 }; }
  KS.boyut(w, h, pad); calis();
}
function goster(e) { ekr = e; $('#ana').className = 'ek' + (e === 'ana' ? ' on' : ''); $('#oyun').className = 'ek' + (e === 'oyun' ? ' on' : ''); document.body.setAttribute('data-ekr', e); if (e === 'oyun') itele(); else anaYaz(); yerlesim(); }
function vitrin() { /* ana menüdeki sabit tahta */ var k = siradaki(), q = bolOf(k), l = KB.s[0][7 % KB.s[0].length]; kur(l, null, { tip: 'vitrin', ad: '', tema: BOL[q.b].t }); G.bitti = true; G.tur = 1; }
function anaYaz() {
  var d = LS.get('oyun', null), i = siradaki(), q = bolOf(i), y = 0, c = 0, k; for (k in P.y) { y += P.y[k]; c++; } if (d && d.b.tip === 'gun' && d.b.g !== gunNo()) d = null;
  $('#dvB').textContent = d ? 'Devam et' : c ? 'Sıradaki düğüm' : 'Oyna'; $('#dvA').textContent = d ? d.b.ad + ' · ' + d.ham + ' hamle' : BOL[q.b].ad + ' · ' + (q.k + 1); $('#blA').textContent = c + '/' + TOP + ' · ' + y + ' ★';
  var g = P.gun[gunNo()]; $('#gnA').textContent = g ? 'Çözüldü · ' + g[0] + ' hamle' : 'Herkese aynı düğüm';
}
function anaya() { if (G && ekr === 'oyun') { if (G.S.fly) bitirUcus(); kaydetOyun(); } koc(null); kapat(); vitrin(); goster('ana'); uyanik(); }

/* ---------- paneller ---------- */
var IK = {kapat:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.500l11 11M17.5 6.500l-11 11"/></svg>',ileri:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.2 5.200L16 12l-6.8 6.8"/></svg>',oyna:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path class="t" d="M8.2 5.300v13.400c0 .8.9 1.3 1.6.900l10.3-6.700c.6-.4.6-1.4 0-1.800L9.8 4.400c-.7-.4-1.6.1-1.6.9z"/></svg>',halka:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle class="t" cx="12" cy="12" r="9"/><circle class="o" cx="12" cy="12" r="4.6"/><g class="d"><circle cx="12" cy="5.1" r="1.150"/><circle cx="18" cy="8.6" r="1.150"/><circle cx="18" cy="15.4" r="1.150"/><circle cx="12" cy="18.9" r="1.150"/><circle cx="6" cy="15.4" r="1.150"/><circle cx="6" cy="8.6" r="1.150"/></g></svg>',kitap:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path class="t" d="M12 6.600C9.9 5 7.1 4.5 3.8 4.700v13.100c3.3-.2 6.1.3 8.2 1.9 2.1-1.6 4.9-2.1 8.2-1.900V4.700c-3.3-.2-6.1.3-8.2 1.900z"/><path d="M12 6.600v13.1"/><path class="s" d="M6.6 8.600c1.1.1 2 .3 2.8.7M6.6 11.800c1.1.1 2 .3 2.8.7M17.4 8.600c-1.1.1-2 .3-2.8.7M17.4 11.800c-1.1.1-2 .3-2.8.7"/></svg>',ayar:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.8 7.600h8.400M18 7.600h2.200M3.8 16.400H6M11.8 16.400h8.4"/><circle class="t" cx="15.1" cy="7.6" r="2.9"/><circle class="t" cx="8.9" cy="16.4" r="2.9"/></svg>',ev:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path class="t" d="M4.4 11L12 4.4 19.6 11v8.200a1 1 0 0 1-1 1H5.400a1 1 0 0 1-1-1z"/><path d="M9.7 20.200v-4.700a2.3 2.3 0 0 1 4.6 0v4.7"/></svg>',paylas:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle class="t" cx="6.4" cy="12" r="2.7"/><circle class="t" cx="17.2" cy="5.9" r="2.7"/><circle class="t" cx="17.2" cy="18.1" r="2.7"/><path d="M8.8 10.700l6-3.400M8.8 13.300l6 3.4"/></svg>',bastan:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 12a7.6 7.6 0 1 1-2.4-5.5"/><path d="M19.9 3.600v4.300h-4.3"/><circle class="d" cx="12" cy="12" r="1.5"/></svg>'};
var UI = { ac: false, kilit: 0 };
function panel(h, kilit) { UI.ac = true; $('#tst').className = ''; UI.kilit = kilit || 0; $('#pn').innerHTML = (kilit ? '' : '<button class="ib kp" data-a="kapat" aria-label="Kapat">' + IK.kapat + '</button>') + h; $('#ov').className = 'on'; $('#pn').scrollTop = 0; itele(); }
function kapat() { UI.ac = false; $('#ov').className = ''; }
function seg(k, L, v) { return '<div class="seg" data-s="' + k + '">' + L.map(function (x) { return '<button data-v="' + x[0] + '" class="' + (String(x[0]) === String(v) ? 'on' : '') + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
function satir(a, b, s) { return '<div class="satir"><div class="lb">' + a + (b ? '<small>' + b + '</small>' : '') + '</div>' + s + '</div>'; }
var AK = [[1, 'Açık'], [0, 'Kapalı']], IMZ = '<div class="sig"><i></i><span>by uozdil</span><i></i></div>';
function pAyar() {
  panel('<h2>Ayarlar</h2>' + satir('Ses', '', seg('ses', AK, A.ses)) + satir('Titreşim', 'Destekleyen telefonlarda', seg('tit', AK, A.tit)) + satir('Öğretici ipuçları', '', seg('koc', AK, A.koc)) +
    satir('İp renkleri', 'Ayırt edici: renk körlüğüne uygun', seg('renk', [['canli', 'Zarif'], ['ayirt', 'Ayırt edici']], A.renk)) + satir('Bakış açısı', '', seg('egim', [[0, 'Düz'], [1, 'Hafif'], [2, 'Eğik']], A.egim)) +
    satir('Grafik', 'Sade: eski telefonlar için en akıcı', seg('q', [[0, 'Sade'], [1, 'Dengeli'], [2, 'Zengin']], A.q)) + satir('OLED koruma', 'Ekran hafifçe kayar, boşta kararır', seg('oled', AK, A.oled)) +
    satir('Üst boşluk', 'Kamera deliği ya da çentik için', seg('ust', [[0, 'Yok'], [14, 'Az'], [28, 'Orta'], [44, 'Çok']], A.ust)) + '<div class="iki" style="margin-top:16px"><button class="btn orta" data-a="varsay">Varsayılana dön</button><button class="btn pri orta" style="min-height:48px;font-size:15.5px" data-a="kapat">Tamam</button></div>' + IMZ);
}
function uygula(k) { kaydetA(); if (k === 'q') { KS.kalite(A.q); if (G) { var b = G; KS.tahta(b.sh, b.tema); KS.ipler(b.S, b.fix, b.cols); yerlesim(); } } if (k === 'renk' && G) { G.cols = KS.renkleri(G.tema, A.renk); KS.ipler(G.S, G.fix, G.cols); if (ekr === 'oyun') boncuk(); } if (k === 'egim') KS.egim(EG[A.egim]); if (k === 'ust') { kenar(); yerlesim(); } if (k === 'oled') oled(); if (k === 'ses' && A.ses) { sesAc(); SES.koy(); } if (k === 'tit') tit(20); if (k === 'koc' && A.koc) { P.gor = {}; kaydetP(); } if (k === 'koc' && !A.koc) koc(null); }
function pBol() {
  var h = '<h2>Bölümler</h2>', sira = siradaki(); BOL.forEach(function (B, b) { var y = 0, i, s = ''; for (i = N0[b]; i < N0[b + 1]; i++) { var v = P.y[i] || 0; y += v; s += '<button data-a="bolum" data-i="' + i + '"' + (acikMi(i) ? '' : ' disabled') + ' class="' + (i === sira ? 'sira' : '') + '" aria-label="' + B.ad + ' ' + (i - N0[b] + 1) + (v ? ', ' + v + ' yıldız' : '') + '">' + (i - N0[b] + 1) + '<em>' + '★★★'.slice(0, v) + '</em></button>'; }
    h += '<div class="bl"' + (sira >= N0[b] && sira < N0[b + 1] ? ' id="blS"' : '') + '><div class="bb"><div class="dk" style="--k:#' + ('00000' + B.t.kumas.toString(16)).slice(-6) + ';background-image:url(doku/' + B.t.tahta + '.webp?v=' + SUR + ')"></div><div><b class="ad">' + B.ad + '</b><small>' + B.alt + ' · ' + y + '/' + (N0[b + 1] - N0[b]) * 3 + ' ★</small></div></div><div class="nl">' + s + '</div></div>'; });
  panel(h); var e = $('#blS'); if (e && sira >= N0[1]) $('#pn').scrollTop = Math.max(0, e.offsetTop - 60);
}
function pSerbest() { panel('<h2>Serbest oyun</h2><p class="orta-m">Her seferinde başka bir tahta, başka bir düğüm.</p><div class="bsl"></div>' + [['Kolay', '4 ip · 3–4 hamle'], ['Orta', '5 ip · 4–6 hamle'], ['Zor', '6 ip · 6–8 hamle']].map(function (x, i) { return '<button class="btn" style="margin-bottom:9px" data-a="serbestBas" data-z="' + i + '"><span>' + x[0] + '<small>' + x[1] + '</small></span>' + IK.ileri + '</button>'; }).join('')); }
function pKilavuz() {
  panel('<h2>Nasıl oynanır?</h2><h3>Amaç</h3><p>Tahtadaki ipler birbirine dolanmış. Uçlarını taşıyarak hepsini aç. Hiçbir iple <b>kesişmeyen</b> ip çözülür ve tahtadan kalkar; son ip kalkınca düğüm biter.</p>' +
    '<h3>Hamle</h3><ul><li>Bir çiviye dokun, sonra <b>parlayan boş deliğe</b> dokun. Çiviyi sürükleyip bırakabilirsin de.</li><li>Vazgeçmek için aynı çiviye ya da boş bir yere dokun.</li><li><b>Pirinç vida</b> yerinden oynamaz; o ipin yalnızca diğer ucu taşınır.</li></ul>' +
    '<h3>Düğümün kuralı</h3><p>Taşıdığın uç havaya kalkar, yani ipi her zaman <b>en üstten</b> geçer. Bu yüzden:</p><ul><li>Üstteki ipi taşırsan kesişme <b>açılır</b>.</li><li>Alttaki ipi taşırsan öbürünün üstünden dönüp <b>dolanır</b>.</li></ul>' +
    '<h3>Taktikler</h3><ul><li>Önce kimin üstte olduğuna bak; en üstteki ipten başla.</li><li>Kanca olmuş iki ipte, sarılan ucu öbür ipin üstünden geri geçir.</li><li>Az kesişen ipi önce çöz: kalktığında iki delik boşalır.</li><li>Bir ucu, ipinin diğer ucuna yakın deliğe götürmek çoğu kesişmeyi birden siler.</li></ul>' +
    '<h3>Yıldızlar</h3><p>Hedef hamlede çözersen üç, en çok üç fazlasıyla iki, sonra bir yıldız. İpucu kullanınca en çok iki yıldız alırsın. Süre ve can yoktur; geri alma sınırsızdır.</p>' +
    '<h3>Oyun seçenekleri</h3><ul><li><b>Bölümler:</b> ' + TOP + ' düğüm, altı tahta; giderek zorlaşır.</li><li><b>Günün düğümü:</b> her gün herkese aynı düğüm.</li><li><b>Serbest oyun:</b> istediğin zorlukta sınırsız düğüm.</li><li>Yarım kalan oyun kendiliğinden saklanır.</li></ul>' + IMZ + '<div class="bsl"></div><button class="btn pri orta" data-a="kapat">Anladım</button>');
}
function pIst() { var c = 0, y = 0, k; for (k in P.y) { c++; y += P.y[k]; } var s = P.sonGun >= gunNo() - 1 ? P.seri : 0; panel('<h2>İstatistik</h2><div class="ist"><div><b>' + P.say + '</b><small>çözülen düğüm</small></div><div><b>' + y + '</b><small>bölüm yıldızı</small></div><div><b>' + P.ust3 + '</b><small>üç yıldızlı</small></div><div><b>' + c + '/' + TOP + '</b><small>bölüm</small></div><div><b>' + s + '</b><small>günlük seri</small></div><div><b>' + P.enSeri + '</b><small>en uzun seri</small></div></div><button class="btn orta" data-a="sil">İlerlemeyi sıfırla</button>' + IMZ); }
function pMenu() { panel('<h2>' + G.bilgi.ad + '</h2><button class="btn orta" data-a="bolumler">' + IK.halka + 'Bölümler</button><div class="bsl"></div><button class="btn orta" data-a="kilavuz">' + IK.kitap + 'Kılavuz</button><div class="bsl"></div><button class="btn orta" data-a="ayar">' + IK.ayar + 'Ayarlar</button><div class="bsl"></div><button class="btn orta" data-a="anaya">' + IK.ev + 'Ana menü</button>' + IMZ); }

/* ---------- eylemler ---------- */
function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
var E = {
  tam: function () { var d = document.documentElement, rq = d.requestFullscreen || d.webkitRequestFullscreen; if (fsEl()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; } if (!rq) { bildir('Bu tarayıcı tam ekranı desteklemiyor. Ana ekrana eklersen tam ekran açılır.', 3600); return; } try { var r = rq.call(d); if (r && r.catch) r.catch(function () { bildir('Tam ekran açılamadı'); }); } catch (e) { bildir('Tam ekran açılamadı'); } },
  devam: function () { if (!surdur()) bolumBas(siradaki()); }, gunun: function () { var d = LS.get('oyun', null); if (d && d.b.tip === 'gun' && d.b.g === gunNo() && surdur()) return; gununBas(); },
  bolumler: pBol, bolum: function (b) { kapat(); bolumBas(+b.getAttribute('data-i')); }, serbest: pSerbest, serbestBas: function (b) { kapat(); serbestBas(+b.getAttribute('data-z')); }, yeniS: function () { kapat(); serbestBas(G.bilgi.z); },
  kilavuz: pKilavuz, ayar: pAyar, istat: pIst, secenek: pMenu, kapat: kapat, anaya: anaya, geri: anaya, kocTamam: function () { koc(null); },
  sonraki: function () { kapat(); var i = G.bilgi.i + 1; bolumBas(i); }, tekrar: function () { kapat(); bastan(); ogret(); }, gerial: geriAl, ipucu: ipucu, bastan: bastan,
  varsay: function () { Object.assign(A, VAR); ['q', 'renk', 'egim', 'ust', 'oled'].forEach(uygula); pAyar(); bildir('Ayarlar varsayılana döndü'); },
  sil: function () { panel('<h2>Sıfırlansın mı?</h2><p class="orta-m">Yıldızlar, seri ve açılan bölümler silinir. Geri alınamaz.</p><div class="iki"><button class="btn orta" data-a="silE">Sıfırla</button><button class="btn pri orta" style="min-height:48px;font-size:15.5px" data-a="istat">Vazgeç</button></div>'); },
  silE: function () { LS.del('ilerleme'); LS.del('oyun'); P = { y: {}, say: 0, ham: 0, ust3: 0, seri: 0, enSeri: 0, sonGun: 0, gun: {}, gor: {}, son: 0 }; kaydetP(); anaya(); bildir('İlerleme sıfırlandı'); },
  paylas: function () { var g = P.gun[G.bilgi.g] || [G.ham, G.hedef, 1], t = 'Kördüğüm · Günün düğümü #' + G.bilgi.no + '\n' + '⭐'.repeat(g[2]) + ' ' + g[0] + ' hamle (hedef ' + g[1] + ')', u = location.origin + location.pathname; if (navigator.share) navigator.share({ text: t, url: u }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(t + '\n' + u).then(function () { bildir('Sonuç kopyalandı'); }, function () { bildir('Kopyalanamadı'); }); }
};
document.addEventListener('click', function (e) {
  uyan(); var t = e.target; if (t.id === 'ov') { if (!UI.kilit) kapat(); return; }
  var s = t.closest('[data-s]'), v = t.closest('[data-v]'); if (s && v) { var k = s.getAttribute('data-s'), x = v.getAttribute('data-v'); A[k] = k === 'renk' ? x : +x; if (k === 'q') A.oto = 0; [].forEach.call(s.children, function (c) { c.className = c === v ? 'on' : ''; }); uygula(k); return; }
  var b = t.closest('[data-a]'); if (b && !b.disabled) { sesAc(); E[b.getAttribute('data-a')](b); }
});
/* geri tuşu: önce panel, sonra oyun, sonra sayfadan çıkış */
function itele() { try { if (!history.state || !history.state.kd) history.pushState({ kd: 1 }, ''); } catch (e) {} }
window.addEventListener('popstate', function () { if (UI.ac) { if (UI.kilit) anaya(); else kapat(); if (ekr === 'oyun') itele(); } else if (ekr === 'oyun') anaya(); });
document.addEventListener('keydown', function (e) { uyan(); if (e.key === 'Escape') { if (UI.ac && !UI.kilit) kapat(); else if (G && G.sec) birak(); } else if (ekr === 'oyun' && !UI.ac && (e.key === 'z' || e.key === 'Z')) geriAl(); });
document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
['fullscreenchange', 'webkitfullscreenchange'].forEach(function (n) { document.addEventListener(n, function () { var on = !!fsEl(); document.querySelectorAll('.fsi path').forEach(function (p) { p.setAttribute('d', on ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'); }); setTimeout(boy, 80); }); });
var bt = 0; function boy() { clearTimeout(bt); bt = setTimeout(function () { kenar(); yerlesim(); }, 90); }
window.addEventListener('resize', boy); window.addEventListener('orientationchange', function () { setTimeout(boy, 250); });
document.addEventListener('visibilitychange', function () { if (document.hidden) { if (G && ekr === 'oyun' && !G.bitti && !G.S.fly) kaydetOyun(); } else { uyan(); calis(); if (ekr === 'ana') anaYaz(); } });
var tt = 0; function bildir(m, ms) { var t = $('#tst'); t.textContent = m; t.className = 'on'; clearTimeout(tt); tt = setTimeout(function () { t.className = ''; }, ms || 2000); }

/* ---------- OLED koruma: piksel kayması, boşta kısılma, sonra tam siyah ---------- */
var z1 = 0, z2 = 0, z3 = 0, kz = 0;
function uyan() { document.body.classList.remove('dalgin'); var u = $('#uyku'); if (u.className) u.className = ''; clearTimeout(z1); clearTimeout(z2); clearInterval(z3); if (!A.oled) return; z1 = setTimeout(function () { document.body.classList.add('dalgin'); }, 40000); z2 = setTimeout(function () { u.className = 'on'; gez(); z3 = setInterval(gez, 20000); }, 150000); }
function gez() { var d = $('#uyku div'); d.style.left = (6 + Math.random() * 50) + '%'; d.style.top = (8 + Math.random() * 78) + '%'; }
function oled() { clearInterval(kz); var k = $('#kay'); if (A.oled) kz = setInterval(function () { if (!D) k.style.transform = 'translate(' + (rnd(7) - 3) + 'px,' + (rnd(7) - 3) + 'px)'; }, 50000); else k.style.transform = 'none'; uyan(); }
function uyanik() { uyan(); }
$('#uyku').addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); setTimeout(uyan, 60); });

/* ---------- başlat ---------- */
var SUR = (document.querySelector('meta[name=surum]') || {}).content || '1';
function hata(m) { var y = $('#yok'); y.innerHTML = '<div>' + m + '</div>'; y.style.display = 'flex'; }
try { KS.kur(cv, { q: A.q }); } catch (e) { hata('Bu tarayıcı 3B çizimi (WebGL) açamadı.<br>Tarayıcını güncelleyip yeniden dene.<br><br><a href="../index.html" style="color:#f0d48a">Tüm oyunlar</a>'); return; }
cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); }); cv.addEventListener('webglcontextrestored', function () { location.reload(); });
KS.egim(EG[A.egim]); kenar(); vitrin(); goster('ana'); oled();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { yerlesim(); });
window.KD = { G: function () { return G; }, bolumBas: bolumBas, git: function (r, e, h) { sec(r, e); git(h); }, P: P, A: A };
})();
