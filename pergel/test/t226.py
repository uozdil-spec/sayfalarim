# t226 — birleşim ahşap eleman: 4.240, 4.249-4.250, net kesit, blok kopma (yabancı)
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
        J=lambda a:"(()=>{const r=ahJoint(Object.assign({mal:'kereste',sn:'C24',nem:'az',sure:'kalici',b:80,h:200},%s));return r.err?{err:r.err}:{rows:r.rows.map(x=>({k:x.k,v:x.v})),uy:r.uy,ok:r.ok}})()"%a
        r=await ev(pg,J("{he:120,V1:6,V2:4}"))
        td=.6*4/1.3;Rv=2/3*td*120*80/1000
        chk('4.240 elle',abs(r['rows'][0]['v']-6/Rv)<1e-9,(r['rows'][0]['v'],6/Rv))
        F90=14*80*math.sqrt(120/(1-120/200));F90d=.6/1.3*F90/1000
        chk('4.249–4.250 elle',abs(r['rows'][1]['v']-6/F90d)<1e-9,(r['rows'][1]['v'],6/F90d))
        r=await ev(pg,J("{Ft:20,nh:2,dh:14,tur:'bulon'}"))
        An=80*200-2*14*80;ft=.6*1.0*14.5/1.3  # cb: h=200>150 -> 1
        chk('net kesit bulon (delikler çıkar)',abs(r['rows'][0]['v']-(20e3/An)/ft)<1e-9,r['rows'][0]['v'])
        r=await ev(pg,J("{Ft:20,nh:2,dh:4,tur:'cv',pre:0}"))
        chk('çivi d<5 delik yok → brüt',abs(r['rows'][0]['v']-(20e3/16000)/ft)<1e-9,r['rows'][0]['v'])
        r=await ev(pg,J("{Ft:20,nh:1,dh:6,tur:'cv',pre:1}"))
        chk('çivi/vida delikli: net ≤ 0,8 brüt',abs(r['rows'][0]['v']-(20e3/(.8*16000))/ft)<1e-9,r['rows'][0]['v'])
        r=await ev(pg,J("{celik:1,par:1,dm:12,nrow:5}"))
        chk('blok kopma zorunlu, alan yoksa DENETLENMEDİ ve ok=false',r['ok'] is False and any('DENETLENMEDİ' in x for x in r['uy']),r['uy'])
        r=await ev(pg,J("{celik:1,par:1,dm:12,nrow:5,Ant:1500,Anv:6000,Fbs:5}"))
        Fb=max(1.5*1500*14.5,.7*6000*4)/1000;Rd=.6*Fb/1.3
        row=[x for x in r['rows'] if 'YABANCI' in x['k']][0]
        chk('blok kopma EC5 Ek A (yabancı etiketli)',abs(row['v']-5/Rd)<1e-9,(row['v'],5/Rd))
        r=await ev(pg,J("{celik:1,par:1,dm:5,nrow:5}"))
        chk('d≤6 ve 5 adet: tetik yok',not any('zorunlu' in x for x in r['uy']),r['uy'])
        h=await ev(pg,"(()=>{const e={ah:{k:'kiris',b:8,h:20,mal:'kereste',sn:'C24',len:3}};return ahBjCard(e).textContent.length>20})()")
        chk('kart çizilir',h is True)
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
