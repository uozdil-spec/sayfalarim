# t227 — ahşap kiriş deprem birleşimleri (10)(11), Esaslar 1.7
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
        base="{mal:'kereste',sn:'C24',b:10,h:25,L:4,g:1,q:2,s:1.5,nem:'az'"
        r0=await ev(pg,"(()=>{const r=ahBeam(%s});return r.combos.map(c=>c.ad)})()"%base)
        chk('E yokken (10)(11) yok',not any(('(10)' in x or '(11)' in x) for x in r0),r0)
        r=await ev(pg,"(()=>{const r=ahBeam(%s,e:3});return r.combos})()"%base)
        c10=[c for c in r if c['ad'].startswith('(10)')];c11=[c for c in r if c['ad'].startswith('(11)')]
        chk('4 yeni birleşim (± iki işaret)',len(c10)==2 and len(c11)==2,[c['ad'] for c in r])
        # wd işareti: sw dahil; fark kontrolü: (10)+ ile (10)− farkı 2E
        d=[c['wd'] for c in c10]
        chk('(10): +E ile −E farkı 2·3',abs(abs(d[0]-d[1])-6)<1e-9,d)
        d=[c['wd'] for c in c11]
        chk('(11): 0,9G ± E farkı 6',abs(abs(d[0]-d[1])-6)<1e-9,d)
        chk('süre anlık (CY 1,1)',all(c['dur']=='anlik' for c in c10+c11))
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
