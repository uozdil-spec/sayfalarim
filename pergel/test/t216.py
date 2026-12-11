# t216 — ahşap yük birleşimleri (Esaslar 1.7) + sehim (Bölüm 5.1, Tablo 1.7, Ek-1A.3, Tablo 5.1): elle hesapla
import asyncio, sys, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,"closeModal(false);true")
        r=await ev(pg,"(()=>{const r=ahBeam({mal:'kereste',sn:'C24',b:10,h:20,L:3,g:2,q:3,s:1.5,kat:'A',kar:'lo',nem:'orta'});return {sw:r.sw,wd:r.wd,cmb:r.cmb,combos:r.combos,wAni:r.wAni,wNih:r.wNih,kd:r.kdef,rows:r.rows.map(x=>[x.k,x.v])}})()")
        sw=r['sw'];G=2+sw;q=3;S=1.5
        w=[1.35*G+1.5*q,1.35*G+1.5*S,1.35*G+1.5*q+1.05*S,1.35*G+1.05*q+1.5*S]
        chk('birleşim sayısı (1,2,5,6)',len(r['combos'])==4,[c['ad'] for c in r['combos']])
        chk('en elverişsiz wd',abs(r['wd']-max(w))<1e-9,(r['wd'],max(w)))
        E=11000.;Gm=690.;b_,h_=100.,200.;Ix=b_*h_**3/12;A=b_*h_;L=3000.;kd=.8
        wu=lambda x:5*x*L**4/(384*E*Ix)+1.2*x*L*L/(8*Gm*A)
        gk=G;ani=max(wu(gk)+wu(q),wu(gk)+wu(S),wu(gk)+wu(q)+.7*wu(S),wu(gk)+.7*wu(q)+wu(S))
        def nih(fq,fs): return wu(gk)*(1+kd)+(wu(q)*(1+.3*kd) if fq==1 else wu(q)*(fq+.3*kd) if fq else 0)+(wu(S)*(1+0*kd) if fs==1 else wu(S)*(fs+0) if fs else 0)
        nh=max(nih(1,0),nih(0,1),nih(1,.7),nih(.7,1))
        chk('w_ani elle',abs(r['wAni']-ani)<1e-9,(r['wAni'],ani))
        chk('w_nihai elle (kdef .8, ψ2 Q .3, kar ≤1000 m 0)',abs(r['wNih']-nh)<1e-9,(r['wNih'],nh))
        v={k:x for k,x in r['rows']}
        chk('sehim satırı ani oranı',any(abs(x-ani/(L/400))<1e-9 for k,x in r['rows'] if x is not None and 'ani' in k))
        chk('sehim satırı nihai oranı',any(abs(x-nh/(L/200))<1e-9 for k,x in r['rows'] if x is not None and 'nihai' in k))
        # tek yük: eski davranış (1,35G+1,5Q)
        r2=await ev(pg,"(()=>{const r=ahBeam({mal:'kereste',sn:'C24',b:10,h:20,L:3,g:2,q:3,nem:'az'});return {wd:r.wd,sw:r.sw,n:r.combos.length}})()")
        chk('yalnız G+Q: (1) birleşimi',r2['n']==1 and abs(r2['wd']-(1.35*(2+r2['sw'])+4.5))<1e-9)
        # rüzgâr: (3),(4) anlık CY 1,1
        r3=await ev(pg,"(()=>{const r=ahBeam({mal:'kereste',sn:'C24',b:10,h:20,L:3,g:1,w:2,nem:'az'});return {n:r.combos.length,cy:r.cy,wd:r.wd}})()")
        chk('rüzgâr birleşimleri (3)(4), CY anlık 1,1',r3['n']==2 and abs(r3['cy']-1.1)<1e-9,r3)
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA')
        await b.close()
asyncio.run(main())
