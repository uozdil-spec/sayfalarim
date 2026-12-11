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
        await ev(pg,"(()=>{const e=doc.entities.find(x=>x.ah&&x.ah.k==='ust');sel=new Set([e.id]);selChanged();uiProps();return 1})()")
        await pg.wait_for_timeout(400)
        r=await ev(pg,"(()=>{const s=[...document.querySelectorAll('svg')].find(x=>(x.getAttribute('viewBox')||'').startsWith('0 0 170'));return s?s.outerHTML:null})()")
        chk('Özellikler\'de birleşim kartı SVG çizildi',bool(r) and 'α = 30.0°' in r and 'polygon' in r,(r or '')[-160:])
        svg=await ev(pg,"ahCutSvg(doc.entities.find(x=>x.ah&&x.ah.k==='ust'))")
        import re
        pts=[tuple(map(float,q.split(','))) for q in re.search(r'<polygon points="([^"]+)"',svg).group(1).split()]
        chk('kesim kenarı yatay (iki köşe aynı y)',abs(pts[0][1]-pts[1][1])<0.06,pts[:2])
        sv2=await ev(pg,"ahCutSvg(doc.entities.find(x=>x.ah&&x.ah.k==='ust'))")
        import re as _re
        allp=[tuple(map(float,q.split(','))) for q in _re.findall(r'<polygon points="([^"]+)"',sv2)[1].split()]
        # mahya poligonu: son iki köşe (kesim kenarı) aynı x (dikey)
        chk('mahya kesim kenarı dikey (iki köşe aynı x)',abs(allp[2][0]-allp[3][0])<0.06,allp)
        await pg.screenshot(path='/home/claude/work/kart.png')
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
