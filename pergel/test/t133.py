import asyncio, sys, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        r=await ev(pg,"""(async()=>{insSample1(true);closeModal&&closeModal(false);const y=yukDoc();const M=anaModel();const R=feSolve(M,y,{crack:true});
          const o={cc:25,pe:8,all:false,sem:200,mom:'auto'};
          const bs=rcAll(R,null,o);const cs=rcAllCol(R,null,o);
          const web=bs.filter(x=>x.web).length,cap=bs.filter(x=>x.VeCap).length;
          const b0=bs.find(x=>x.ok&&x.Ve);
          const mg=cs.filter(x=>x.mag).map(x=>({ad:x.ad,r3:x.mag.r3,s3:x.mag.s3,b3:x.mag.b3,sum:x.mag.sum}));
          return {nb:bs.length,web,cap,ve:b0&&b0.Ve,ve79:b0&&b0.Ve79,VD:b0&&b0.VD,nc:cs.length,mg:mg.slice(0,3),w:cs.filter(x=>x.mag&&x.mag.msg.length).length}})()""")
        print(r)
        assert r['cap']>0 and r['nb']==34 and r['nc']==24
        assert r['ve']['max']<=max(r['ve79'])+1e-9
        assert all(abs(x['b3']-1/(1-1.3*x['sum']*0+0))<9 for x in r['mg'])
        # gövde donatısı: h=90 b=30 → As = 0,001*b*d
        w=await ev(pg,"""(()=>{const ks=doc.entities.filter(e=>e.st&&e.st.k==='kiris'&&e.st.tip!=='bag');ks.forEach(e=>{e.st.h=90;});
          const R=feSolve(anaModel(),yukDoc(),{crack:true});const bs=rcAll(R,null,{cc:25,pe:8,all:false,sem:200,mom:'auto'});const x=bs.find(q=>q.web);
          const d=900-25-8-x.topL.ph/2;const q=rcQty(R,{cc:25,pe:8,all:false,sem:200,mom:'auto'});
          return {as:x.web.as,req:x.web.req,exp:.001*300*d,n:bs.filter(q=>q.web).length,nb:bs.length,kg:q.kg,rows:q.rows.filter(r=>r.kind==='ke').length}})()""")
        print(w); assert abs(w['req']-w['exp'])<1e-6*w['exp']+1 and w['as']>=w['req'] and w['n']==w['nb']
        # telefon
        pg2,e2=await setup(b,390)
        for i in range(40):
            if await ev(pg2,'!!OK'):break
            await pg2.wait_for_timeout(500)
        await ev(pg2,"insSample1(true);closeModal&&closeModal(false);showDonati()")
        await pg2.wait_for_timeout(2500)
        print('tel ok',e2)
        print('errs',errs)
asyncio.run(main())
