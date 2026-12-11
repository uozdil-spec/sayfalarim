# t205 — makas üst başlık uç kesimleri (topuk yatay, mahya şakül)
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
        await ev(pg,"S.ahsap=Object.assign({},YON_AH.sab,{tur:'makas',L:2,W:6,H:2.5,ar:2,egim:30,kol:'12x12',kir:'8x16',tal:'5x10'});ahBuild(S.ahsap);true");await pg.wait_for_timeout(2500)
        import math
        r=await ev(pg,"ahKv(315,200,150,0,6.5)")
        a=200/315;ref=6.5/(math.sqrt(315)*(math.sqrt(a*(1-a))+.8*(150/315)*math.sqrt(1/a-a*a)))
        chk('kv elle hesap (Svenskt Trä Örnek 3.3 geometrisi: α=0,63, kn=6,5)',abs(r-ref)<1e-12 and abs(a-.63)<.01,(r,ref))
        r2=await ev(pg,"[ahKv(315,315*.999,150,0,6.5),ahKv(315,200,0,0,6.5),ahKv(315,200,150,1,6.5)]")
        chk('sınırlar: çentik yok→1 (üst sınır), x=0 daha büyük kv, eğimli çentik kv artar',r2[0]==1 and r2[1]>r and r2[2]>r,r2)
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
