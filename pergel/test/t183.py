# t183 — Denetim (clashFind): plan ayak izi olmayan elemanlar (korkuluk vb.) da denetlenir; yapay çakışma bulunur, örnek binada 0
import asyncio, sys, json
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
        await ev(pg,"doc.entities=[];insSample();closeModal(false);true");await pg.wait_for_timeout(1000)
        r=await ev(pg,r"""(()=>{const E=doc.entities.filter(e=>(e.st||e.ar)&&(e.t==='box'||e.t==='extrude'||e.br)),noPF=E.filter(e=>!planFoot(e)).map(e=>e.ar?e.ar.k:e.st.k),c0=clashFind().length;
          const col=doc.entities.find(e=>e.st&&e.st.k==='kolon'),K=katOf(col.kat),u=1/um(),c=col.p;
          /* kolonun içine giren yapay korkuluk (ayak izi yok) */
          const h=OK.makeBox(.3*u,.05*u,1*u),hb=OK.translate(h,c[0]-.15*u,c[1],K.kot*u+.5*u),e=occEnt(hb,korLayer(),null);e.kat=col.kat;e.ar={k:'korkuluk',tip:'yan',L:.3};e.ad='KRX';doc.entities.push(e);
          const c1=clashFind().filter(x=>x.a===e||x.b===e).map(x=>[x.a.ad,x.b.ad,+x.v.toFixed(5)]);doc.entities.pop();
          return {nE:E.length,noPF:[...new Set(noPF)],c0,c1};})()""")
        print(json.dumps(r,ensure_ascii=False))
        chk('örnek binada çakışma yok (ayak izi olmayanlar dahil)',r['c0']==0,r)
        chk('ayak izi olmayan korkuluğun kolonla çakışması bulunur (0,3×0,05×1 ∩ kolon = 0,015 m³)',len(r['c1'])==1 and abs(r['c1'][0][2]-.015)<1e-6,r['c1'])
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
