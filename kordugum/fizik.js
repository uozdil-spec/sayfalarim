/* Kördüğüm · ip fiziği ve düğüm matematiği (by uozdil)
   İpler: gergin, sürtünmesiz iplikler; birbirinin içinden geçemez. Kalkan uç her zaman en üstten geçer.
   t(i,j): iki ip arasındaki işaretli kesişim toplamı (uçlar sabitken değişmeyen topolojik sayı). */
(function (root) {
'use strict';
var M = 44, R = .055, D = 2 * R, PEG = .115;
function shape(kind, n) {
  /* delik yerleri: eşit çevre aralığıyla; hepsi dışbükey */
  var K = 720, P = [], i, a, c, s, e, rx, ry, pw;
  if (kind === 'oval') { rx = .9; ry = 1.16; pw = 2; } else if (kind === 'kare') { rx = .95; ry = .95; pw = 3.6; }
  else if (kind === 'dik') { rx = .88; ry = 1.14; pw = 3.4; } else { rx = 1; ry = 1; pw = 2; }
  for (i = 0; i <= K; i++) { a = i / K * 2 * Math.PI; c = Math.cos(a); s = Math.sin(a); e = Math.pow(Math.pow(Math.abs(c), pw) + Math.pow(Math.abs(s), pw), -1 / pw); P.push([rx * c * e, ry * s * e]); }
  var L = [0]; for (i = 1; i <= K; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var H = [], k = 0, off = .5;
  for (i = 0; i < n; i++) { var w = (i + off) / n * L[K]; while (L[k + 1] < w) k++; var f = (w - L[k]) / (L[k + 1] - L[k]); H.push([Math.round((P[k][0] + (P[k + 1][0] - P[k][0]) * f) * 1e5) / 1e5, Math.round((P[k][1] + (P[k + 1][1] - P[k][1]) * f) * 1e5) / 1e5]); }
  return { kind: kind, H: H, P: P, rx: rx, ry: ry, pw: pw };
}
function Sim(sh) { this.sh = sh; var H = this.H = sh.H; this.ix = sh.rx - .215; this.iy = sh.ry - .215; this.ip = sh.pw; this.r = []; this.fly = null; this.sub = 1; this.ls = null; }
Sim.prototype.add = function (a, b, x) {
  var i, f, o = { a: a, b: b, on: true, x: new Float64Array(M * 3), v: new Float64Array(M * 3) }, A = this.H[a], B = this.H[b];
  if (x) o.x.set(x); else for (i = 0; i < M; i++) { f = i / (M - 1); o.x[i * 3] = A[0] + (B[0] - A[0]) * f; o.x[i * 3 + 1] = A[1] + (B[1] - A[1]) * f; o.x[i * 3 + 2] = R; }
  this.r.push(o); return o;
};
Sim.prototype.snap = function () { return this.r.map(function (o) { return { a: o.a, b: o.b, on: o.on, x: new Float64Array(o.x) }; }); };
Sim.prototype.load = function (s) { this.fly = null; this.yas = 0; this.r = s.map(function (o) { return { a: o.a, b: o.b, on: o.on, x: new Float64Array(o.x), v: new Float64Array(M * 3) }; }); };
Sim.prototype.step = function () {
  var rs = this.r, n = rs.length, H = this.H, i, j, k, q, x, v, mx = .02 / this.sub, yas = this.yas = (this.fly ? 0 : (this.yas || 0) + 1), damp = yas < 160 ? .9 : Math.max(.55, .9 - (yas - 160) * .002), g = .0006 / this.sub, T = .42, moved = 0;
  for (i = 0; i < n; i++) {
    if (!rs[i].on) continue; x = rs[i].x; v = rs[i].v;
    for (k = 1; k < M - 1; k++) {
      q = k * 3;
      var ax = (x[q - 3] + x[q + 3]) * .5 - x[q], ay = (x[q - 2] + x[q + 4]) * .5 - x[q + 1], az = (x[q - 1] + x[q + 5]) * .5 - x[q + 2];
      v[q] = v[q] * damp + ax * T; v[q + 1] = v[q + 1] * damp + ay * T; v[q + 2] = v[q + 2] * damp + az * T - g * (x[q + 2] > R * .6 ? 1 : (x[q + 2] < -R ? -1 : 0));
      var l = Math.sqrt(v[q] * v[q] + v[q + 1] * v[q + 1] + v[q + 2] * v[q + 2]);
      if (l > mx) { l = mx / l; v[q] *= l; v[q + 1] *= l; v[q + 2] *= l; }
    }
    rs[i].p = rs[i].p || new Float64Array(M * 3); rs[i].p.set(x);
    for (q = 3; q < M * 3 - 3; q++) x[q] += v[q];
  }
  /* aday parçalar */
  var C = [], lim, dx, dy, dz, A, B, reach = .17;
  for (i = 0; i < n; i++) if (rs[i].on) for (j = i + 1; j < n; j++) if (rs[j].on) {
    A = rs[i].x; B = rs[j].x;
    for (k = 0; k < M - 1; k++) {
      var q1 = k * 3, sx = A[q1 + 3] - A[q1], sy = A[q1 + 4] - A[q1 + 1], sl = Math.abs(sx) + Math.abs(sy) + Math.abs(A[q1 + 5] - A[q1 + 2]);
      var cx = A[q1] + sx * .5, cy = A[q1 + 1] + sy * .5, cz = (A[q1 + 2] + A[q1 + 5]) * .5;
      for (var m = 0; m < M - 1; m++) {
        var q2 = m * 3; lim = reach + sl * .5; dx = cx - (B[q2] + B[q2 + 3]) * .5; if (dx > lim + .15 || dx < -lim - .15) continue;
        dy = cy - (B[q2 + 1] + B[q2 + 4]) * .5; dz = cz - (B[q2 + 2] + B[q2 + 5]) * .5;
        lim += (Math.abs(B[q2 + 3] - B[q2]) + Math.abs(B[q2 + 4] - B[q2 + 1]) + Math.abs(B[q2 + 5] - B[q2 + 2])) * .5;
        if (dx * dx + dy * dy + dz * dz < lim * lim) C.push(i, k, j, m);
      }
    }
  }
  var occ = [], it, c;
  for (i = 0; i < n; i++) if (rs[i].on) { if (!(this.fly && this.fly.r === i && this.fly.e === 0)) occ.push(rs[i].a, i); if (!(this.fly && this.fly.r === i && this.fly.e === 1)) occ.push(rs[i].b, i); }
  for (it = 0; it < 5; it++) {
    for (c = 0; c < C.length; c += 4) push(rs[C[c]].x, C[c + 1], rs[C[c + 2]].x, C[c + 3]);
    for (i = 0; i < n; i++) if (rs[i].on) {
      x = rs[i].x;
      for (var h = 0; h < occ.length; h += 2) if (occ[h + 1] !== i) {
        var P = H[occ[h]], rr = PEG + R * .9;
        for (k = 1; k < M - 1; k++) {
          q = k * 3; dx = x[q] - P[0]; if (dx > rr || dx < -rr) continue; dy = x[q + 1] - P[1]; if (dy > rr || dy < -rr || x[q + 2] > .2) continue;
          var d2 = dx * dx + dy * dy; if (d2 > rr * rr) continue;
          if (dx * P[0] + dy * P[1] > 0) { var pl = Math.sqrt(P[0] * P[0] + P[1] * P[1]); dx -= P[0] / pl * .1; dy -= P[1] / pl * .1; }
          var dd = Math.sqrt(dx * dx + dy * dy) || 1e-6; x[q] += (P[0] + dx / dd * rr - x[q]) * .5; x[q + 1] += (P[1] + dy / dd * rr - x[q + 1]) * .5;
        }
      }
      for (k = 1; k < M - 1; k++) { q = k * 3; if (x[q + 2] >= R * .95) continue; /* ahşabın üstünde: ip tahtaya gömülmez */
        dx = Math.abs(x[q]) / this.ix; dy = Math.abs(x[q + 1]) / this.iy; if (this.ip === 2 ? dx * dx + dy * dy < 1 : Math.pow(dx, this.ip) + Math.pow(dy, this.ip) < 1) { if (x[q + 2] < -.12) x[q + 2] = -.12; continue; } x[q + 2] = R * .95; }
    }
  }
  for (i = 0; i < n; i++) if (rs[i].on) {
    x = rs[i].x; v = rs[i].v; var p = rs[i].p;
    for (q = 3; q < M * 3 - 3; q++) { var nv = x[q] - p[q]; if (nv > moved) moved = nv; else if (-nv > moved) moved = -nv; v[q] = nv; }
  }
  this.contacts = C; return moved;
};
function push(A, k, B, m) {
  var a = k * 3, b = m * 3, d1x = A[a + 3] - A[a], d1y = A[a + 4] - A[a + 1], d1z = A[a + 5] - A[a + 2], d2x = B[b + 3] - B[b], d2y = B[b + 4] - B[b + 1], d2z = B[b + 5] - B[b + 2];
  var rx = A[a] - B[b], ry = A[a + 1] - B[b + 1], rz = A[a + 2] - B[b + 2];
  var aa = d1x * d1x + d1y * d1y + d1z * d1z, ee = d2x * d2x + d2y * d2y + d2z * d2z, f = d2x * rx + d2y * ry + d2z * rz, c = d1x * rx + d1y * ry + d1z * rz, bb = d1x * d2x + d1y * d2y + d1z * d2z;
  var den = aa * ee - bb * bb, s = den > 1e-12 ? (bb * f - c * ee) / den : .5; s = s < 0 ? 0 : s > 1 ? 1 : s;
  var t = (bb * s + f) / (ee + 1e-15); if (t < 0) { t = 0; s = -c / (aa + 1e-15); s = s < 0 ? 0 : s > 1 ? 1 : s; } else if (t > 1) { t = 1; s = (bb - c) / (aa + 1e-15); s = s < 0 ? 0 : s > 1 ? 1 : s; }
  var nx = rx + d1x * s - d2x * t, ny = ry + d1y * s - d2y * t, nz = rz + d1z * s - d2z * t, d = nx * nx + ny * ny + nz * nz;
  if (d >= D * D) return; d = Math.sqrt(d); if (d < 1e-7) { nz = 1; nx = ny = 0; d = 1; var pen = D; } else pen = D - d;
  var s0 = 1 - s, t0 = 1 - t, w1 = k === 0 ? 0 : 1, w2 = k === M - 2 ? 0 : 1, w3 = m === 0 ? 0 : 1, w4 = m === M - 2 ? 0 : 1;
  var W = s0 * s0 * w1 + s * s * w2 + t0 * t0 * w3 + t * t * w4; if (W < 1e-6) return;
  var l = pen / W * .9; if (l > .05) l = .05; l /= d; nx *= l; ny *= l; nz *= l;
  if (w1) { A[a] += nx * s0; A[a + 1] += ny * s0; A[a + 2] += nz * s0; } if (w2) { A[a + 3] += nx * s; A[a + 4] += ny * s; A[a + 5] += nz * s; }
  if (w3) { B[b] -= nx * t0; B[b + 1] -= ny * t0; B[b + 2] -= nz * t0; } if (w4) { B[b + 3] -= nx * t; B[b + 4] -= ny * t; B[b + 5] -= nz * t; }
}
/* uç taşıma: kaldır → götür → indir. f: 0..1 */
var LIFT = .55;
Sim.prototype.setEnd = function (r, e, x, y, z) { var q = e ? (M - 1) * 3 : 0, X = this.r[r].x; X[q] = x; X[q + 1] = y; X[q + 2] = z; };
/* uçuş: git (deliğe), tut (kendi deliğinin üstünde asılı), suru (parmağı izler) */
Sim.prototype.begin = function (r, e, to, mod) { var o = this.r[r], f = e ? o.b : o.a; this.fly = { r: r, e: e, to: to, from: f, mod: mod || 'git', up: false, dx: 0, dy: 0 }; };
Sim.prototype.flyStep = function () {
  var F = this.fly; if (!F) return true;
  var q = F.e ? (M - 1) * 3 : 0, X = this.r[F.r].x, sp = .03 / this.sub;
  if (F.mod === 'tut') { if (X[q + 2] < .2) X[q + 2] = Math.min(.2, X[q + 2] + sp * .7); return false; }
  var T = F.mod === 'suru' ? [F.dx, F.dy] : this.H[F.to], dx = T[0] - X[q], dy = T[1] - X[q + 1], d = Math.sqrt(dx * dx + dy * dy);
  if (d > 1e-9 || F.mod === 'suru') {
    if (X[q + 2] < LIFT - 1e-9 && !F.up) X[q + 2] = Math.min(LIFT, X[q + 2] + sp);
    if (X[q + 2] >= LIFT - 1e-9) F.up = true;
    if (F.up && d > 1e-9) { var m = Math.min(d, sp); X[q] += dx / d * m; X[q + 1] += dy / d * m; }
    return false;
  }
  X[q + 2] = Math.max(R, X[q + 2] - sp);
  if (X[q + 2] <= R + 1e-9) { if (F.e) this.r[F.r].b = F.to; else this.r[F.r].a = F.to; this.fly = null; return true; }
  return false;
};
/* durulma: temas titreşimine değil, 24 adımdaki gerçek yer değiştirmeye bakar */
Sim.prototype.still = function () {
  var i, q, n = this.r.length, d, mx = 0, o; for (i = 0; i < n; i++) { o = this.r[i]; if (!o.on) continue; if (!o.w) { o.w = new Float64Array(o.x); mx = 1; continue; } for (q = 0; q < M * 3; q++) { d = Math.abs(o.x[q] - o.w[q]); if (d > mx) mx = d; } o.w.set(o.x); }
  return mx < .0032;
};
Sim.prototype.settle = function (max) { var i, c = 0; max = (max || 500) * this.sub; for (i = 1; i <= max; i++) { this.step(); if (i % 24 === 0) { if (this.still()) { if (++c > 1) break; } else c = 0; } } return i; };
Sim.prototype.move = function (r, e, to) { this.begin(r, e, to); while (this.fly) { this.flyStep(); this.step(); } return this.settle(); };
/* geometriden kesişimler: [işaretli toplam, sayı] */
Sim.prototype.cross = function (i, j) {
  var A = this.r[i].x, B = this.r[j].x, k, m, t = 0, n = 0;
  for (k = 0; k < M - 1; k++) {
    var x1 = A[k * 3], y1 = A[k * 3 + 1], ux = A[k * 3 + 3] - x1, uy = A[k * 3 + 4] - y1;
    for (m = 0; m < M - 1; m++) {
      var x2 = B[m * 3], y2 = B[m * 3 + 1], vx = B[m * 3 + 3] - x2, vy = B[m * 3 + 4] - y2, den = ux * vy - uy * vx; if (den === 0) continue;
      var s = ((x2 - x1) * vy - (y2 - y1) * vx) / den, q = ((x2 - x1) * uy - (y2 - y1) * ux) / den; if (s < 0 || s >= 1 || q < 0 || q >= 1) continue;
      var z1 = A[k * 3 + 2] + (A[k * 3 + 5] - A[k * 3 + 2]) * s, z2 = B[m * 3 + 2] + (B[m * 3 + 5] - B[m * 3 + 2]) * q; n++; t += (den > 0 ? 1 : -1) * (z1 > z2 ? 1 : -1);
    }
  }
  return [t, n];
};
Sim.prototype.tmat = function () { var n = this.r.length, T = [], N = [], i, j; for (i = 0; i < n * n; i++) { T.push(0); N.push(0); } for (i = 0; i < n; i++) if (this.r[i].on) for (j = i + 1; j < n; j++) if (this.r[j].on) { var c = this.cross(i, j); T[i * n + j] = T[j * n + i] = c[0]; N[i * n + j] = N[j * n + i] = c[1]; } return { T: T, N: N }; };
/* serbest ipler: hiçbir iple kesişmeyen; durul=true ise, bağlı olmadığı hâlde altta sıkışmış görünen ip de
   (ikisi tek başına gerilince ayrılıyorsa) serbest sayılır */
Sim.prototype.free = function (durul) {
  var m = this.tmat(), n = this.r.length, i, j, out = [], ok, P, self = this;
  function ayri(a, b) { var Z = new Sim(self.sh), t; [a, b].forEach(function (k) { Z.add(self.r[k].a, self.r[k].b, self.r[k].x); }); for (t = 0; t < 8; t++) { Z.settle(120); if (!Z.cross(0, 1)[1]) return true; } return false; }
  for (i = 0; i < n; i++) { if (!this.r[i].on) continue; ok = true; for (j = 0; j < n && ok; j++) if (m.N[i * n + j] && (!durul || m.T[i * n + j])) ok = false; if (!ok) continue;
    for (j = 0; j < n && ok; j++) if (m.N[i * n + j] && !ayri(i, j)) ok = false; if (ok) out.push(i); }
  return out;
};
/* i ile j ipinin işaretli toplamına, i ipinin e ucu c→d gidince eklenecek sayı */
function sep(c, d, a, b) { /* c→d kirişi a→b kirişini hangi yönde keser: 0, ±1 (delikler saat yönünün tersine sıralı) */
  if (c === a || c === b || d === a || d === b) return 0;
  var lo = Math.min(c, d), hi = Math.max(c, d), ia = a > lo && a < hi, ib = b > lo && b < hi; if (ia === ib) return 0;
  /* u=c→d, v=a→b; u×v>0: b solda. c<d için c..d arası noktalar sağda kalır */
  return (c < d ? 1 : -1) * (ib ? -1 : 1);
}
function delta(c, d, e, a, b) { return e ? sep(c, d, a, b) : sep(d, c, a, b); }
/* ---- soyut çözücü (A*) ---- */
function solve(st, nh, fix, cap, maxSol, W) { /* W>1: biraz uzun olabilen ama çok daha çabuk bulunan çözüm */
  W = W || 1;
  /* st: {e:[a0,b0,a1,b1..] (-1: yok), t:[n*n]} */
  var n = st.e.length / 2, seen = new Map(), bk = [[]], sols = [], cnt = 0;
  function clean(s) { var ch = true, i, j, z; while (ch) { ch = false; for (i = 0; i < n; i++) if (s.e[i * 2] >= 0) { z = true; for (j = 0; j < n; j++) if (s.t[i * n + j]) { z = false; break; } if (z) { s.e[i * 2] = s.e[i * 2 + 1] = -1; ch = true; } } } return s; }
  function hh(s) { var used = 0, m = 0, mxx = 0, sum = 0, i, j, a; for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) { a = Math.abs(s.t[i * n + j]); if (a) { sum += a; if (a > mxx) mxx = a; if (!(used & (1 << i)) && !(used & (1 << j))) { used |= (1 << i) | (1 << j); m++; } } } return Math.round(W * Math.max(m, mxx, Math.ceil(sum / Math.max(1, n - 1))) + (W > 1 ? (W - 1) * sum * .35 : 0)); }
  function key(s) { return s.e.join() + '|' + s.t.join(); }
  var s0 = clean({ e: st.e.slice(), t: st.t.slice() }); s0.g = 0; s0.p = null; var f0 = hh(s0); bk[f0] = [s0]; seen.set(key(s0), 0);
  for (var f = f0; f < 120; f++) {
    var B = bk[f]; if (!B) continue;
    while (B.length) {
      var s = B.pop(), i, j, e, h, left = false;
      for (i = 0; i < n; i++) if (s.e[i * 2] >= 0) left = true;
      if (!left) { var path = [], q = s; while (q.p) { path.unshift(q.mv); q = q.p; } sols.push(path); if (sols.length >= (maxSol || 1)) return sols; continue; }
      if (++cnt > cap || seen.size > cap * 5) return sols; if (seen.get(key(s)) < s.g) continue;
      var occ = {}; for (i = 0; i < n * 2; i++) if (s.e[i] >= 0) occ[s.e[i]] = 1;
      for (i = 0; i < n; i++) if (s.e[i * 2] >= 0) for (e = 0; e < 2; e++) { if (fix && fix[i * 2 + e]) continue;
        for (h = 0; h < nh; h++) if (!occ[h]) {
          var c = s.e[i * 2 + e], t = s.t.slice(), E = s.e.slice(), ok = false;
          for (j = 0; j < n; j++) if (j !== i && E[j * 2] >= 0) { var dl = delta(c, h, e, E[j * 2], E[j * 2 + 1]); if (dl) { ok = true; t[i * n + j] += dl; t[j * n + i] += dl; } }
          if (!ok) continue; /* kesişim değişmiyor: boş hamle (yer açma nadiren gerekir) */
          E[i * 2 + e] = h; var ns = clean({ e: E, t: t }); ns.g = s.g + 1; var ky = key(ns), old = seen.get(ky); if (old !== undefined && old <= ns.g) continue;
          seen.set(ky, ns.g); ns.p = s; ns.mv = [i, e, h]; var ff = Math.max(f, ns.g + hh(ns)); (bk[ff] = bk[ff] || []).push(ns);
        } }
    }
  }
  return sols;
}
root.KF = { M: M, R: R, PEG: PEG, LIFT: LIFT, shape: shape, Sim: Sim, sep: sep, delta: delta, solve: solve };
if (typeof module !== 'undefined') module.exports = root.KF;
})(typeof window !== 'undefined' ? window : globalThis);
