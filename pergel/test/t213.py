# t213 — çentik bilgi kartı (kaynaklar yan yana, onay seçimi saklanır)
import asyncio, sys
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
        r=await ev(pg,"(()=>{const a=ahNotchRows(31.5,6,'lamine',true),b=ahNotchRows(31.5,6,'lamine',false);return [a.map(x=>[x.k,x.v]),b.map(x=>[x.k,x.v])]})()")
        t=dict(r[0]);chk('çekme: NDS (dn/d)^2 elle',abs(t['NDS 3.4.3.2(a) (ABD)']-(25.5/31.5)**2)<1e-12,t)
        chk('lamine sınırı 6 cm ≤ min(3.15;7.62)? aşılıyor→0',t['APA/NDS lamine sınırı']==0)
        chk('basınç yüzü kv=1',dict(r[1])['EN 1995-1-1 6.5.1(2)']==1)
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
asyncio.run(main());print('TAMAM' if ok else 'HATA')
