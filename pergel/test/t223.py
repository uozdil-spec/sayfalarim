# t223 — delikli metal plaka (Esaslar 4.11.6, Denk 4.273-4.281) elle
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
        base="{F:20000,M:2e6,h:150,al:30,be:20,ga:60,Aef:12000,hef:100,l:200,fa000:0.9,k1:0.004,k2:0.002,a0:45,fa9090:0.5,ft0:150,fc0:130,fv0:90,ft90:100,fc90:90,fv90:70,g0:0.05,kv:0.2}"
        r=await ev(pg,"(()=>{const r=ahPlate(%s);return {ratA:r.ratA,ratP:r.ratP,fa:r.fa,fa0:r.fa0,Wp:r.Wp,ok:r.ok,uy:r.uy.length}})()"%base)
        rd=math.pi/180;al,be=30,20
        fa0=.9+.004*al
        a=fa0-(fa0-.5)*be/45;bb=.9-(.9-.5)*math.sin(max(al,be)*rd);fa=max(a,bb)
        chk('fa,α,0,k (4.274 α≤α0)',abs(r['fa0']-fa0)<1e-12,r['fa0'])
        chk('fa,α,β,k = max(a,b) β≤45 (4.273)',abs(r['fa']-fa)<1e-12,(r['fa'],fa))
        d=math.sqrt((12000/100)**2+100**2);Wp=12000*d/4
        chk('Wp 4.276.b-c',abs(r['Wp']-Wp)<1e-6,r['Wp'])
        tF=10000/12000;tM=1e6/Wp;ratA=(tF/(fa/1.25))**2+(tM/(.9/1.25))**2
        chk('ankraj oranı 4.278',abs(r['ratA']-ratA)<1e-12,(r['ratA'],ratA))
        FM=2*2e6/200;g=60*rd;a=30*rd;g0=.05*rd
        best=0
        for sn in (1,-1):
            Fx=20000*math.cos(a)+sn*2*FM*math.sin(g);Fy=20000*math.sin(a)+sn*2*FM*math.cos(g)
            fn0=150 if Fx>0 else 130;fn90=100 if Fy>0 else 90;k=1+.2*math.sin(2*g) if Fx>0 else 1
            Rx=max(abs(fn0*200*math.sin(g-g0*math.sin(2*g))),abs(90*200*math.cos(g)))/1.25
            Ry=max(abs(fn90*200*math.cos(g)),abs(k*70*200*math.sin(g)))/1.25
            best=max(best,(Fx/Rx)**2+(Fy/Ry)**2)
        chk('plaka oranı 4.280 (elverişsiz işaret)',abs(r['ratP']-best)<1e-12,(r['ratP'],best))
        chk('Wp yaklaşık uyarısı',r['uy']==2,r['uy'])
        r=await ev(pg,"(()=>{const r=ahPlate(Object.assign(%s,{basinc:1,Wp:5e5}));return {ratA:r.ratA,rows:r.rows.map(x=>x.k).join('|')}})()"%base)
        Fx=20000*math.cos(be*rd)/2+3*2e6/(2*150);FA=math.sqrt(Fx*Fx+(20000*math.sin(be*rd))**2)
        ratA=((FA/12000)/(fa/1.25))**2+((1e6/5e5)/(.9/1.25))**2
        chk('basınçta uç uca 4.277 + Wp girilmiş',abs(r['ratA']-ratA)<1e-12 and '4.277' in r['rows'],(r['ratA'],ratA))
        r=await ev(pg,"ahPlate({F:1,Aef:1,hef:1,l:1,fa000:1,fa9090:1})")
        chk('üretici dayanımı eksikse reddedilir',r.get('err') is not None,r)
        h=await ev(pg,"(()=>{const e={ah:{k:'kiris',b:10,h:20,mal:'kereste',sn:'C24',len:3}};const w=ahPlCard(e);return w.textContent.includes('Delikli')||w.textContent.length>10})()")
        chk('kart çizilir',h is True,h)
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
