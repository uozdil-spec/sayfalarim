# t179 — Merdiven korkuluğu (İmar Yön. md. 38 h 1,10 m; md. 31 iki yanda küpeşte): örnek binada sayı, tek katı, çakışma 0, küpeşte hacmi formülle, metraj satırı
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
        await ev(pg,"doc.entities=[];insSample();true");await pg.wait_for_timeout(1500)
        r=await ev(pg,"""(()=>{const K=doc.entities.filter(e=>e.ar&&e.ar.k==='korkuluk'),u3=Math.pow(um(),3),by={};K.forEach(e=>{by[e.ar.tip]=(by[e.ar.tip]||0)+1;});
          const sol=K.map(e=>OK.getSubShapes(occShape(e),'solid').length),M=doc.entities.find(e=>e.ar&&e.ar.k==='merdiven'),d=stairDesign(katOf(M.kat).h,{asn:false}),U=YON.uyg;
          const kp=K.find(e=>e.ar.tip==='kupeste'),v=okVol(kp)*u3*1e6;
          const q=insQ(doc.entities.filter(e=>e.st||e.ar)).filter(r=>/Korkuluk|Küpeşte/.test(r.type)).map(r=>[r.type,+r.len.toFixed(3)]);
          return {by,sol,v,vf:d.run2*U.kupD*U.kupD,cl:clashFind().length,q,h:YON.imar.korH};})()""")
        print(json.dumps(r,ensure_ascii=False))
        chk('korkuluklar: 2 kat × (göz + yan + küpeşte), boşluk kenarları (üst kat 2 + çatı göz 1)',r['by'].get('goz')==2 and r['by'].get('yan')==2 and r['by'].get('kupeste')==2 and r['by'].get('bosluk')==3,r['by'])
        chk('her korkuluk tek katı',all(x==1 for x in r['sol']),r['sol'])
        chk('duvar küpeştesi hacmi = kol boyu × 4 × 4 cm',abs(r['v']-r['vf'])<1e-3*r['vf'],(r['v'],r['vf']))
        chk('çakışma yok',r['cl']==0,r['cl'])
        chk('metrajda korkuluk ve küpeşte (m)',len(r['q'])==2 and all(x[1]>0 for x in r['q']),r['q'])
        await ev(pg,"wsSet('ins');S.p2d=false;katSet(bldDoc().k[1].id);true");await pg.wait_for_timeout(500)
        m=next(e for e in await ev(pg,"doc.entities.filter(e=>e.ar&&e.ar.k==='merdiven').map(e=>e.id)") )
        await ev(pg,f"sel.clear&&sel.clear();zoomFit&&zoomFit([byId({m})]);true");await pg.wait_for_timeout(800)
        await pg.screenshot(path='/home/claude/work/t179.png')
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
