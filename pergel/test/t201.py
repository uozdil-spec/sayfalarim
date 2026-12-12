# t201 — Ahşap tasarım aracı: portal + pergola, konum ve hacim formülle (1360, 390)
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
        for w in (1360,390):
            pg,errs=await setup(b,w)
            for i in range(60):
                if await ev(pg,'!!OK'):break
                await pg.wait_for_timeout(500)
            await ev(pg,"closeModal(false);true")
            await ev(pg,"setTool('ahsap');true");await pg.wait_for_timeout(300)
            r=await ev(pg,"[!!document.querySelector('#modal #ahT'),document.querySelectorAll('#modal svg').length]")
            chk(f'{w}: araç pencereyi açar, kesit kartları var',r[0] and r[1]>=3,r)
            # portal: 6x4, H2.6, aralık 2 -> 4 aks, kolon 12x12, kiriş 8x16, tali 5x10
            await ev(pg,"document.querySelector('#modal .acts button').click();true");await pg.wait_for_timeout(1500)
            r=await ev(pg,"(()=>{const a=doc.entities.filter(e=>e.ah);const g=k=>a.filter(e=>e.ah.k===k);return {n:a.length,k:g('kolon').length,b:g('kiris').length,t:g('tali').length,vol:a.reduce((s,e)=>s+okVol(e),0)*um()**3}})()")
            chk(f'{w}: portal: 8 kolon, 4 kiriş, 2 sürekli tali (yarım geçme)',r['k']==8 and r['b']==4 and r['t']==2,r)
            # hacim: kolon 8*.12*.12*(2.6-.16)  + kiris 4*.08*.16*4 + tali 2*.05*.10*6
            beklenen=8*.12*.12*(2.6-.16)+4*.08*.16*4.12+2*.05*.10*6.08-8*.08*.05*.10
            chk(f'{w}: hacim formülle aynı',abs(r['vol']-beklenen)<1e-4,(round(r['vol'],5),round(beklenen,5)))
            bb=await ev(pg,"(()=>{const e=doc.entities.find(q=>q.ah&&q.ah.k==='kiris');const x=occBB(e);return [x.P.map(p=>p.map(v=>+(v*um()).toFixed(3))),x.z.map(v=>+(v*um()).toFixed(3))]})()")
            chk(f'{w}: ilk kirişin üstü z=2.6 ve alt 2.44',abs(bb[1][1]-2.6)<1e-3 and abs(bb[1][0]-2.44)<1e-3,bb)
            tops=await ev(pg,"doc.entities.filter(e=>e.ad).map(e=>e.ad).slice(0,3)")
            chk(f'{w}: adlar AK01…',any(a=='AK01' for a in tops),tops)
            # pergola
            await ev(pg,"S.ahsap=Object.assign({},YON_AH.sab,{tur:'pergola',L:4,W:3,H:2.4,ar:2,cit:50});ahBuild(S.ahsap);true");await pg.wait_for_timeout(1200)
            r=await ev(pg,"(()=>{const a=doc.entities.filter(e=>e.ah);return a.length})()")
            chk(f'{w}: pergola eklendi',r>14,r)
            await ev(pg,"setTool('ahsap');true");await pg.wait_for_timeout(300)
            await ev(pg,"document.querySelectorAll('#modal .acts button')[1].click();true");await pg.wait_for_timeout(200)
            t=await ev(pg,"document.querySelector('#modal #ahLs').innerText")
            chk(f'{w}: metraj listesi dolu',('Toplam' in t or 'Total' in t) and 'm³' in t,t[:80])
            await ev(pg,"document.querySelector('#modal #ahM').value='gl';document.querySelector('#modal #ahM').dispatchEvent(new Event('change',{bubbles:true}));true");await pg.wait_for_timeout(200)
            r=await ev(pg,"[document.querySelector('#modal #ahS').value,document.querySelector('#modal #ahK').value]")
            chk(f'{w}: lamine seçilince sınıf ve kesitler lamineye döner',r[0]=='GL24h' and r[1]=='14x28',r)
            if w==390: await pg.screenshot(path='/home/claude/work/ah390.png')
            else: await pg.screenshot(path='/home/claude/work/ah1360.png')
            chk(f'{w}: hata kaydı boş',not errs,errs[:3])
            await pg.close()
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
