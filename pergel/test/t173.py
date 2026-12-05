# t173 — Donatı metrajı → ÇŞB 2026 donatı pozları (15.160.1003/1004/1005) → keşif/hakediş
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
        await ev(pg,"doc.entities=[];insSample1(true);closeModal&&closeModal(false);doc.mlist=[{k:'profil',ad:'IPE 200',kg:100,poz:'15.165.1001',u:'Ton'}]")
        await ev(pg,"S.don=Object.assign({},S.don||{},{t:'metraj'});showDonati()")
        await pg.wait_for_timeout(1500)
        has=await ev(pg,"!!$('#dnKesif')")
        chk('Metraj sekmesinde Keşfe aktar düğmesi',has)
        await pg.click('#dnKesif');await pg.wait_for_timeout(200);await pg.click('#dnKesif')  # iki kez: çift sayım olmamalı
        r=await ev(pg,"""(()=>{const L=doc.mlist,d=L.filter(x=>x.k==='donati');const R=feSolve(anaModel(),yukDoc(),{crack:true});const d0=S.don;const q=rcQty(R,Object.assign({cc:d0.cc,pe:d0.pe,dw:d0.dw,de:d0.de,dt:d0.dt},fndOpt(d0)));
          let e1=0,e2=0,e3=0;for(const [ph,kg] of Object.entries(q.tot)){const x=+ph;if(x>=8&&x<=12)e1+=kg;else if(x<=28)e2+=kg;else e3+=kg;}
          return {n:d.length,poz:d.map(x=>[x.poz,x.kg]),tot:q.kg,e:[e1,e2,e3],other:L.filter(x=>x.k!=='donati').length,K:hkKesif(false).filter(x=>/^15\\.16/.test(x.poz))};})()""")
        print(r)
        s=sum(x[1] for x in r['poz'])
        chk('toplam kg = donatı metrajı',abs(s-r['tot'])<1e-6,(round(s,3),round(r['tot'],3)))
        m={x[0]:x[1] for x in r['poz']}
        chk('Ø8–12 → 15.160.1003',abs(m.get('15.160.1003',0)-r['e'][0])<1e-6)
        chk('Ø14–28 → 15.160.1004',abs(m.get('15.160.1004',0)-r['e'][1])<1e-6)
        chk('iki kez basınca çift sayım yok, diğer satırlar korunur',r['n']==len([e for e in r['e'] if e>0]) and r['other']==1)
        k={x['poz']:x for x in r['K']}
        chk('hakediş keşfi Ton',all(x['u']=='Ton' for x in r['K']) and abs(k['15.160.1003']['q']-round(r['e'][0]/1000,3))<1.5e-3)
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
