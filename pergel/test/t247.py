# t247: Hafif çelik Yeni bina — vidalar (Esaslar 2026 Tablo 2.1, Bölüm 6 (f), 8.2 a–e, 8.2.1, 8.2.2; TBDY 2018 10.3.4, 10.4.2).
# Bağımsız denetim: çerçeve 4 vida/eleman, kaplama paneli kenar s / iç dikme p sayımı (Python'da üyelerden yeniden), şerit uç vidası
# el hesabı (Pns, D·φt·Ag·Fy, n, net kesit, yerleşim), uyarılar, Y duvarı panel kenar dikmesi (kenar boşta 0, dikme çakışması 0).
import os, json, math, subprocess, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850,YON_CE={E:200000,G:77200};\n"
       + seg('const axParse=', '\n') + '\n'
       + seg('function tfAlong(', '\n/* rotate one recipe') + '\n'
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme') + seg('const DEP={', '\nYON.ts498=') + seg('function depSp(', '\n/* slab load') + seg('const DTSY=', '\n') + '\n' + seg('const dtsOf=', '\n') + '\n' + seg('function hcRows(', '\nfunction hcHtml(') + '\n'
       + seg('function hcRows(', '\nfunction hcHtml(') + '\n'
       + "\nmodule.exports={hcbPlan,hcbQty,HCB0,hcbVidaHtml};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write(r"""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
const out=C.map(c=>{const R=L.hcbPlan(c);if(R.w.length)return {w:R.w};const V=R.V;
 return {mem:R.M.map(m=>({k:m.k,A:m.A||null,B:m.B||null,v:m.v,vl:m.vl,g:m.g||null,vd:m.vd||null})),V:{d:V.d,nm:V.nm,rows:V.rows,tot:V.tot,S:V.S,bad:V.bad,ck:V.ck},hw:R.hw,W:R.W,html:L.hcbVidaHtml(V)};});
console.log(JSON.stringify(out));""")
B = dict(dx='3*4', dy='2*4', nk=2, h=3, sh=89, sb=41, sc=11, st=1, tb=40, sp=600, qh=200, qb=50, qc=15, qt=1.5, rb=40, qa=400, ri=1.5, qy='auto',
         ac=1, kw=100, kh=210, pw=150, ph=140, pp=90, lh=150, lt=1.2, br='yok', sw=100, sst=1.5, lk='osb', lkt=11,
         cat='yok', cy='auto', ca=30, mh=150, mt=1.5, ma=600, vn='8', vg='S350GD', vs=150, vp=300, vf=0)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cA = case()                                                  # çerçeve, çatısız
cB = case(cat='besik')                                       # mertekli
cH = case(dx='3', dy='3', nk=1, ac=0, br='levha')            # el hesabı: 4 panel × 112
cL = case(br='levha', nk=3)                                  # pencereli, 3 kat
cS = case(br='serit')                                        # şerit, kuvvet yok → üst sınır
cF = case(br='serit', vf=10)                                 # şerit kuvveti 10 kN
cG = case(br='serit', vn='12', vg='S280GD', sst=1.2, sw=80)  # farklı vida/kalite
cW1 = case(br='levha', vs=250)                               # s > 200 → uyarı
cW2 = case(br='levha', vp=350)                               # p > 300 → uyarı
cW3 = case(br='levha', vs=10)                                # s < 3d → uyarı
cW4 = case(vn='x')                                           # Tablo 2.1'de yok
cN6 = case(vn='6')                                           # No.6 → kuşak notu
cRb = case(rb=12)                                            # başlık < 3d → ✗
cM = case(); del C[cM]['vn']; del C[cM]['vs']                 # eski kayıt (anahtar yok) → varsayılan
cW5 = case(br='serit', sw=10)                                # şerit 1,5d·2'den dar
p = subprocess.run(['node', os.path.join(d, 'run.js')], input=json.dumps(C), capture_output=True, text=True)
if p.returncode: print(p.stderr); raise SystemExit(1)
R = json.loads(p.stdout)
ok = 0; bad = 0
def tru(k, c):
    global ok, bad
    if c: ok += 1; print('TAMAM', k)
    else: bad += 1; print('HATA ', k)
def eq(k, a, b, tol=1e-9): tru(f'{k}: {a} = {b}', abs(a - b) <= tol * max(1, abs(b)))
u = .001
def frame_ck(r, k):
    mem = r['mem']; per = {'dikme': 4, 'dkiris': 4, 'lento': 4, 'mertek': 4}
    tru(k + ': çerçeve elemanı başına 4 vida', all(m['v'] == per[m['k']] for m in mem if m['k'] in per))
    tru(k + ': ray/kenar rayı/mahya vidasız (dikme/kiriş/mertek tarafında sayıldı)', all(m['v'] == 0 for m in mem if m['k'] in ('ray', 'kusak', 'mahya')))
    eq(k + ': toplam = Σ eleman vidası', r['V']['tot'], sum(m['v'] for m in mem))
    for row in r['V']['rows']:
        eq(k + ' ' + row['k'] + ' satırı', row['n'], sum(m['v'] for m in mem if m['k'] == row['k']))
def stud_gap(r, c, k):
    # her duvar düzleminde (aynı kat) dikme merkezleri arası ≥ b (çakışma yok)
    sb = c['sb'] * u; groups = {}
    for m in r['mem']:
        if m['k'] != 'dikme': continue
        A = m['A']; key = (round(A[0], 6) if True else 0, round(A[1], 6), round(A[2], 6))
        groups.setdefault(('x', round(A[0], 6), round(A[2], 6)), []).append(A[1])
        groups.setdefault(('y', round(A[1], 6), round(A[2], 6)), []).append(A[0])
    mn = 9
    for g, L in groups.items():
        L.sort()
        for i in range(1, len(L)):
            if abs(L[i] - L[i - 1]) > 1e-9: mn = min(mn, L[i] - L[i - 1])
    tru(k + f': aynı duvarda dikme merkez aralığı en az {mn*1000:.1f} mm ≥ b', mn >= sb - 1e-9)
def panel_py(r, c):
    # bağımsız yeniden sayım (Esaslar 8.2 a–c): kenar s, iç p, kenar uzaklığı max(10, 1,5d)
    d = {'6': 3.5, '8': 4.2, '10': 4.8, '12': 5.5, '1/4': 6.3}[c['vn']]; e = max(10, 1.5 * d) * u; s = c['vs'] * u; pp = c['vp'] * u; sb = c['sb'] * u
    out = []; unf = 0
    for m in r['mem']:
        if m['k'] != 'levha': continue
        g = m['g']; l = g['b'] - g['a']; hw = g['hw']
        nh = math.ceil((l - 2 * e) / s - 1e-9) + 1; nv = max(0, math.ceil((hw - 2 * e) / s - 1e-9) - 1)
        ni = 0; c0 = c1 = False
        for q in r['mem']:
            if q['k'] != 'dikme': continue
            A, Bq = q['A'], q['B']; ax = 1 if g['x'] else 0
            if abs(A[ax] - g['c']) > 1e-6 or A[2] < g['z0'] - 1e-9 or Bq[2] > g['z0'] + hw + 1e-9: continue
            x = A[0] if g['x'] else A[1]
            if abs(x - (g['a'] + e)) <= sb / 2 + 1e-9: c0 = True; continue
            if abs(x - (g['b'] - e)) <= sb / 2 + 1e-9: c1 = True; continue
            if not (g['a'] < x < g['b']): continue
            z0 = max(A[2], g['z0'] + e); z1 = min(Bq[2], g['z0'] + hw - e)
            if z1 > z0: ni += max(0, math.ceil((z1 - z0) / pp - 1e-9) - 1)
        unf += (not c0) + (not c1)
        out.append((m['v'], 2 * nh + 2 * nv + ni))
    return out, unf
for ci, r in enumerate(R):
    c = C[ci]; print('--- durum', ci, c.get('br'), c.get('cat'), c.get('vn'))
    if ci in (cW1, cW2, cW3, cW4, cW5):
        tru('uyarı verildi: ' + (r.get('w') or ['-'])[0], 'w' in r and len(r['w']) > 0); continue
    if 'w' in r: tru('beklenmeyen uyarı ' + r['w'][0], False); continue
    frame_ck(r, f'durum {ci}')
    tru('vida etiketi ' + r['V']['nm'], all(m['vl'] == r['V']['nm'] for m in r['mem']))
    if ci == cM: eq('eski kayıt: varsayılan No.8 → d', r['V']['d'], 4.2)
    if ci == cB: tru('mertek satırı var', any(x['k'] == 'mertek' for x in r['V']['rows']))
    if c['br'] in ('levha', 'serit'): stud_gap(r, c, f'durum {ci}')
    if c['br'] == 'levha':
        L, unf = panel_py(r, c)
        tru(f'{len(L)} panel: vida sayısı bağımsız yeniden sayımla aynı', all(a == b for a, b in L) and len(L) > 0)
        eq('panel kenarı boşta (bağımsız)', unf, 0); eq('panel kenarı boşta (program)', r['V']['bad'], 0)
        tru('kenar dikmesi satırı ✓', any(x.get('k') == 'Panel kenarı dikmeye denk geliyor' and x.get('ok') is True for x in r['V']['ck']))
    if ci == cH:
        L, _ = panel_py(r, c)
        tru('el hesabı: 4 panel', len(L) == 4)
        # l = 3 − 2·0,091 − 2·0,012 = 2,794; nh = ceil(2,774/0,15)+1 = 20; hw = 2,797, nv = ceil(2,777/0,15) − 1 = 18; 4 iç dikme × (ceil(2,777/0,3) − 1 = 9)
        tru('el hesabı: her panel 2·20 + 2·18 + 4·9 = 112', all(a == 112 for a, _ in L))
        eq('el hesabı: kaplama vidası toplamı', sum(m['v'] for m in r['mem'] if m['k'] == 'levha'), 448)
        vd = [m['vd'] for m in r['mem'] if m['k'] == 'levha'][0]; tru(f'el hesabı ayrıntı {vd}', vd == {'nh': 20, 'nv': 18, 'ni': 36})
    if c['br'] == 'serit':
        S = r['V']['S']; d = {'8': 4.2, '12': 5.5}[c['vn']]; fy, fu = {'S350GD': (350, 420), 'S280GD': (280, 360)}[c['vg']]
        t1, t2, sw = c['sst'], c['st'], c['sw']
        P1 = 4.2 * math.sqrt(t2 ** 3 * d) * fu; P2 = 2.7 * t1 * d * fu; P3 = 2.7 * t2 * d * fu; rt = t2 / t1
        a = min(P1, P2, P3); b = min(P2, P3); Pns = a if rt <= 1 else b if rt >= 2.5 else a + (b - a) * (rt - 1) / 1.5
        Pn = .9 * sw * t1 * fy; F = 2 * (c['vf'] * 1000 if c['vf'] > 0 else Pn)
        nT = max(2, math.ceil(F / (.5 * Pns) - 1e-9)); nE = max(2, math.ceil(F / (.55 * Pns) - 1e-9))
        ncm = math.floor((sw - 3 * d) / (3 * d) + 1e-9) + 1; nc = 0
        for q in range(ncm, 0, -1):
            if (sw - q * d) * t1 * fu >= 1.2 * Pn - 1e-9: nc = q; break
        nr = math.ceil(nT / max(nc, 1) - 1e-9)
        eq('Pns (8.2.2)', S['Pns'], Pns); eq('φt·Ag·Fy', S['Pn'], Pn); eq('F = D·Pn,tasarım', S['F'], F)
        eq('uç başına vida n (φ 0,5)', S['nT'], nT); eq('Esaslar φ 0,55 ile n', S['nE'], nE); eq('sırada vida nc', S['nc'], nc); eq('sıra sayısı', S['nr'], nr)
        tru('şerit başına vida = 2n', all(m['v'] == 2 * nT for m in r['mem'] if m['k'] == 'capraz'))
        if ci == cS:  # el hesabı: Pns1 = 4,2·√4,2·420 = 3615,12 N; F = 2·0,9·150·350 = 94 500 N; n = ceil(94500/1807,56) = 53; nc = 2 (100 − 4,2q ≥ 90); nr = 27
            eq('el: Pns', S['Pns'], 3615.124, 1e-6); eq('el: F', S['F'], 94500); eq('el: n', S['nT'], 53); eq('el: nE', S['nE'], 48); eq('el: nc', S['nc'], 2); eq('el: nr', S['nr'], 27); eq('el: grup boyu', S['Lg'], 26 * 12.6 + 12.6)
        if ci == cF: eq('el: 10 kN → F = 20 kN, n = ceil(20000/1807,56) = 12', S['nT'], 12)
    if ci == cN6: tru('No.6: kuşak uyarı satırı', any(x.get('ok') == 'w' and 'No.8' in (x.get('d') or '') for x in r['V']['ck']))
    if ci == cRb: tru('kenar rayı başlığı 12 < 3d → ✗', any(x.get('k') == 'Kenar rayı başlığı' and x.get('ok') is False for x in r['V']['ck']))
    if ci == cA: tru('başlık satırları ✓', all(x.get('ok') is True for x in r['V']['ck'] if 'başlığı' in (x.get('k') or '')))
    tru('tablo html', 'Vidalar' in r['html'] and str(r['V']['tot']) in r['html'])
print(); print(ok, '/', ok + bad, 'TAMAM' if not bad else 'HATA VAR')
if bad: raise SystemExit(1)
