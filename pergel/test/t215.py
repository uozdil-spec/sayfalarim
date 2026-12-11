# t215 — ahşap kolon/çekme/bileşik (Esaslar 2024 Denk 4.2, 4.22-4.23, 4.36-4.39): elle hesapla
import asyncio, sys, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
def cp(fE,fc,c):
    r=fE/fc;p=(1+r)/(2*c);return p-math.sqrt(p*p-r/c)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,"closeModal(false);true")
        # C24 10x15, L=3, Gk 5, Qk 10, Le=L ; M1=0.8 M2=0.2 kNm ; KS1 orta süreli
        r=await ev(pg,"(()=>{const r=ahCol({mal:'kereste',sn:'C24',b:10,h:15,L:3,Ng:5,Nq:10,k1:1,k2:1,M1:.8,M2:.2,nem:'az',sure:'orta'});return {Nd:r.Nd,sw:r.sw,cp:r.cp,la:r.la,v:r.rows.map(x=>x.v),sc:r.sc,fcd:r.fcd}})()")
        sw=420*9.81/1000*.1*.15*3;Nd=1.35*(5+sw)+1.5*10;A=100*150
        sc=Nd*1e3/A;fcd=.95*0+1*.8*21/1.3
        la=[3000/(150/math.sqrt(12)),3000/(100/math.sqrt(12))]
        E=7400.;c=.8;cps=[cp(math.pi**2*E/l**2,21,c) for l in la]
        chk('Nd (1,35·(G+öz)+1,5·Q)',abs(r['Nd']-Nd)<1e-9,(r['Nd'],Nd))
        chk('λ güçlü/zayıf',abs(r['la'][0]-la[0])<1e-9 and abs(r['la'][1]-la[1])<1e-9,r['la'])
        chk('Cp Denk 4.23 elle',abs(r['cp'][0]-cps[0])<1e-9 and abs(r['cp'][1]-cps[1])<1e-9,(r['cp'],cps))
        chk('basınç oranı = σc/(Cp·fc0d)',all(abs(r['v'][q]-sc/(cps[q]*fcd))<1e-9 for q in (0,1)),r['v'][:2])
        cb1=min((150/150)**.2,1.3);cb2=min((150/100)**.2,1.3)
        f1=.8*cb1/1.3*24;f2=.8*cb2/1.3*24;s1=.8e6/(100*150*150/6);s2=.2e6/(150*100*100/6)
        t1=sc/(cps[0]*fcd) if cps[0]<.99 else (sc/fcd)**2
        t2=sc/(cps[1]*fcd) if cps[1]<.99 else (sc/fcd)**2
        e1=t1+s1/f1+.7*s2/f2;e2=t2+.7*s1/f1+s2/f2
        chk('bileşik 4.36/4.37 elle',abs(r['v'][2]-e1)<1e-9 and abs(r['v'][3]-e2)<1e-9,(r['v'][2:],e1,e2))
        # çekme: lamine GL24h 10x20 L=2 Gk=-20 (çekme) Qk=-10
        t=await ev(pg,"(()=>{const r=ahCol({mal:'lamine',sn:'GL24h',b:10,h:20,L:2,Ng:-20,Nq:-10,k1:1,k2:1,nem:'az',sure:'kalici'});return {Nd:r.Nd,v:r.rows[0].v,ftd:r.ftd,cb:r.cb}})()")
        sw=420*9.81/1000*.1*.2*2;Nd=1.35*(-20+sw)+1.5*-10
        cb=min((600/200)**.1,1.1)
        ftd=.6*cb/1.25*19.2
        chk('çekme Denk 4.2 elle (lamine CB, en büyük kenar)',abs(t['v']-(-Nd*1e3/20000)/ftd)<1e-9,(t['v'],(-Nd*1e3/20000)/ftd))
        # kart çizilir
        k=await ev(pg,"S.ahsap=Object.assign({},YON_AH.sab,{tur:'portal',L:4,W:4,H:2.6,ar:2,kol:'12x12',kir:'10x20',tal:'5x10'});ahBuild(S.ahsap);true");await pg.wait_for_timeout(2500)
        k=await ev(pg,"(()=>{const e=doc.entities.find(x=>x.ah&&x.ah.k==='kolon');if(!e)return 'yok';const c=ahColCard(e);return c&&c.textContent.includes('burkulma')?1:c?c.textContent.slice(0,80):0})()")
        chk('Özellikler kolon kartı çizilir',k==1,k)
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
asyncio.run(main());print('TAMAM' if ok else 'HATA')
