# t202 — Ahşap çatı makası: eğik üyeler, hacim ve konum formülle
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
        await ev(pg,"S.ahsap=Object.assign({},YON_AH.sab,{tur:'makas',L:4,W:6,H:2.5,ar:2,egim:30,kol:'12x12',kir:'8x16',tal:'5x10'});ahBuild(S.ahsap);true");await pg.wait_for_timeout(2500)
        r=await ev(pg,"(()=>{const a=doc.entities.filter(e=>e.ah);const g=k=>a.filter(e=>e.ah.k===k);const v=k=>g(k).reduce((s,e)=>s+okVol(e),0)*um()**3;return {n:a.length,ust:g('ust').length,dik:g('dik').length,cap:g('cap').length,vu:v('ust'),vd:v('dik'),vc:v('cap'),zmax:Math.max(...g('ust').map(e=>occBB(e).z[1]))*um()}})()")
        rise=3*math.tan(math.radians(30)); lu=3/math.cos(math.radians(30)); ld=rise; lc=math.hypot(1.5,rise/2)
        chk('3 makas: 6 üst başlık, 3 dikme, 6 çapraz',r['ust']==6 and r['dik']==3 and r['cap']==6,r)
        chk('üst başlık hacmi = tam boy − uç kesimleri (≤%2)',0.98*6*.08*.16*lu<r['vu']<6*.08*.16*lu,(round(r['vu'],5),round(6*.08*.16*lu,5)))
        chk('dikme hacmi',abs(r['vd']-3*.05*.10*ld)<1e-4,(round(r['vd'],5),round(3*.05*.10*ld,5)))
        chk('çapraz hacmi',abs(r['vc']-6*.05*.10*lc)<1e-4,(round(r['vc'],5),round(6*.05*.10*lc,5)))
        chk('mahya üstü yaklaşık 2.5+rise (+ kesit payı)',abs(r['zmax']-(2.5+rise))<0.12,round(r['zmax'],3))
        L=await ev(pg,"ahList().map(x=>[x.k,x.n,+x.L.toFixed(3)])")
        chk('metraj: üst başlık toplam boy',any(x[0]=='ust' and abs(x[2]-6*lu)<1e-3 for x in L),L)
        await pg.screenshot(path='/home/claude/work/mk.png')
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
