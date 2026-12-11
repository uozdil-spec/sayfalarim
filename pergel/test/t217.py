# t217 — ahşap liflere dik basınç (Esaslar 4.24, 4.25): elle hesapla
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
        # C24 10x20 cm, ayrık mesnet l=100 a=100 l1=3000, P=20 kN, orta nem, kalıcı
        r=await ev(pg,"(()=>{const r=ahBear({mal:'kereste',sn:'C24',b:10,h:20,P:20,l:100,a:100,l1:3000,tip:'ayrik',nem:'orta',sure:'kalici'});return {Ae:r.Ae,cp:r.cp,v:r.rows[0].v}})()")
        Ae=100*(100+60);fd=.95*.6/1.3*2.5;cp=1.5;sg=20e3/Ae
        chk('Ae (l\'=30)',abs(r['Ae']-Ae)<1e-9,r['Ae'])
        chk('Cp90 ayrık masif 1,5',r['cp']==1.5)
        chk('oran σ/(Cp·fd)',abs(r['v']-sg/(cp*fd))<1e-9,(r['v'],sg/(cp*fd)))
        # lamine sürekli GL24h, l1/h<2 → Cp90=1
        r=await ev(pg,"(()=>{const r=ahBear({mal:'lamine',sn:'GL24h',b:10,h:20,P:10,l:100,a:50,l1:300,tip:'surekli',nem:'az',sure:'orta'});return {Ae:r.Ae,cp:r.cp,v:r.rows[0].v}})()")
        lp=min(30,50,100,150);Ae2=100*(100+2*lp);fd2=1*.8/1.25*2.5
        chk('l1/h<2 → Cp90=1, l\'=min(30,a,l,l1/2)',r['cp']==1 and abs(r['v']-10e3/Ae2/fd2)<1e-9,r)
        # açılı 30°
        r=await ev(pg,"(()=>{const r=ahBear({mal:'kereste',sn:'C24',b:10,h:20,P:20,l:100,a:100,l1:3000,tip:'surekli',th:30,nem:'az',sure:'kalici'});return r.rows[1].v})()")
        f0=.6/1.3*21;f9=1.25*.6/1.3*2.5;t=math.radians(30);fth=f0*f9/(f0*math.sin(t)**2+f9*math.cos(t)**2)
        chk('Denk 4.25 θ=30°',abs(r-(20e3/Ae)/fth)<1e-9,(r,(20e3/Ae)/fth))
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
