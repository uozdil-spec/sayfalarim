# t218 — ahşap metrajı (adet, orta hat boyu, hacim, ağırlık)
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
        r=await ev(pg,"""(()=>{const c={mal:'kereste',sn:'C24'};const ms=[{k:'kiris',b:10,h:20,A:[0,0,3],B:[4,0,3],dir:'x'},{k:'kiris',b:10,h:20,A:[0,2,3],B:[4,2,3],dir:'x'},{k:'kolon',b:15,h:15,A:[0,0,0],B:[0,0,3]}];
          const es=ms.map(m=>{const e=ahEnt(m,c);if(!e)return null;doc.entities.push(e);return e;});
          const t=takeoffRows(false).rows.filter(x=>!x.sum&&x.layer===TRE('Ahşap','Timber'));
          return {n:es.filter(Boolean).length,t:t.map(x=>[x.type,x.n,x.len,x.vol,x.ton])};})()""")
        print(r)
        d={x[0]:x for x in r['t']}
        k=[v for kk,v in d.items() if 'Kiriş' in kk][0];c=[v for kk,v in d.items() if 'Kolon' in kk][0]
        chk('kiriş 2 adet, 8 m, 0,2×0,1×4×2=0,16 m³',k[1]==2 and abs(k[2]-8)<1e-9 and abs(k[3]-.16)<1e-6,k)
        chk('kolon 1 adet, 3 m, 0,0675 m³',c[1]==1 and abs(c[2]-3)<1e-9 and abs(c[3]-.0675)<1e-6,c)
        chk('ağırlık = hacim·ρort(420)/1000',abs(k[4]-.16*.42)<1e-6,k[4])
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
