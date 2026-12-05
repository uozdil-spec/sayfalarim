import asyncio, sys, json, math, time
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
def near(a,b,t=1e-6): return abs(a-b)<=t*max(1,abs(b))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        fck,fyk=30,420; fcd=fck/1.5; fyd=fyk/1.15
        # 1) saf basınç, tek donatı katmanı (Y=500 boyunda derinlik), çekme-eğilme elle
        r=await ev(pg,"""(()=>{const m=rcMat('C30','B420C'),Y=500,Z=300,a=Math.PI*20*20/4;
          const bars=[{y:-200,z:-100,a},{y:-200,z:100,a},{y:200,z:-100,a},{y:200,z:100,a}];
          const pts=rcCont(m,Y,Z,bars,0);const Nmax=rcSec(m,Y,Z,bars,0,6000)[0];
          // tek sıra çekme donatısı, M3 doğrultusu: çubuklar y=+200'de (iki adet) ve y=-200'de basınç yok
          const b1=[{y:200,z:-100,a:2*a/2},{y:200,z:100,a:2*a/2}];
          const c1=rcCont(m,Y,Z,b1,0);const t1=c1?rcRay(c1,-1,0):0; const t2=c1?rcRay(c1,1,0):0;
          return {Nmax,As:4*a,pts:pts&&pts.length,t1,t2,k1:m.k1}})()""")
        Ac=500*300; As=4*math.pi*100
        Nexp=.85*fcd*Ac+As*(fyd-.85*fcd)
        print('Nmax',r['Nmax'],Nexp); assert near(r['Nmax'],Nexp,1e-9)
        # tek donatı: Mr = As fyd (d - a/2); çekme donatı y=+200 (basınç uç y=-250): d=450, a=As fyd/(.85 fcd b)
        As1=2*math.pi*100; k=r['k1']
        aa=As1*fyd/(.85*fcd*300); Mexp=As1*fyd*(450-aa/2)
        print('Mr tek',r['t1'],Mexp,r['t2']); 
        assert near(r['t1'],Mexp,3e-3), (r['t1'],Mexp)
        # 2) simetri: 45° eğriliği ve M3/M2 yer değiştirmesi
        r=await ev(pg,"""(()=>{const m=rcMat('C30','B420C'),a=Math.PI*20*20/4,Y=400,Z=400,bars=[];for(const y of [-160,0,160])for(const z of [-160,0,160])if(y||z)bars.push({y,z,a});
          const c=rcCont(m,Y,Z,bars,1500e3);return {m3:rcRay(c,1,0),m2:rcRay(c,0,1),m45:rcRay(c,1,1)}})()""")
        print('kare kolon simetri',r); assert near(r['m3'],r['m2'],1e-6) and r['m45']>0
        # 3) aday sayısı, binary seçim yükü
        r=await ev(pg,"""(()=>{const m=rcMat('C30','B420C'),Y=600,Z=400,cds=rcColCands(Y,Z,25,8);const t0=performance.now();
          const pts=[{N:1800,m3:250,m2:90},{N:600,m3:300,m2:60},{N:200,m3:200,m2:30}];const i=rcColPick(m,Y,Z,cds,25,8,pts);const t1=performance.now();
          const u=rcColUse(m,Y,Z,rcColBars(Y,Z,cds[i],25,8),pts),u0=i>0?rcColUse(m,Y,Z,rcColBars(Y,Z,cds[i-1],25,8),pts):0;
          return {n:cds.length,i,c:cds[i],u,u0,ms:t1-t0,rho:cds[i].As/(Y*Z)}})()""")
        print('pick',r); assert r['u']<=1 and r['u0']>1 or r['i']==0
        assert .01<=r['rho']<=.04
        # 4) örnek bina uçtan uca
        await ev(pg,"insSample1&&insSample1(true)"); await pg.wait_for_timeout(1500)
        t0=time.time()
        out=await ev(pg,"""(()=>{const y=yukDoc(),R=feSolve(anaModel(),y,{crack:true});const t0=performance.now();const res=rcAllCol(R,null,{cc:25,pe:8});const ms=performance.now()-t0;
          const el0=R.EL.find(q=>q.f.k==='kolon');const N0=(()=>{const f={D:1,G:1,Q:1},u=new Float64Array(R.nr);for(const [k,v] of Object.entries(f))if(R.uC[k])for(let i=0;i<R.nr;i++)u[i]+=v*R.uC[k][i];const r=resEl(R,el0,R.full(u),f);return [r.N[0],r.N[40]]})();
          return {ms,N0,n:res.length,ok:res.filter(r=>r.ok).length,w:res.map(r=>r.w.length),first:res.slice(0,3).map(r=>({ad:r.ad,Y:r.Y,Z:r.Z,bars:r.bars,rho:r.rho,use:r.use,ln:r.ln,lo:r.lo,Ve:r.Ve,VeCap:r.VeCap,mr:r.mr,stir:r.stir&&{ph:r.stir.ph,nly:r.stir.nly,nlz:r.stir.nlz,s:r.stir.s,sO:r.stir.sO,Vc0:r.stir.Vc0},scwb:r.scwb,w:r.w,Ndm:r.dm.Ndm,Nmin:r.dm.Nmin,Nmax:r.dm.Nmax}))}})()""")
        print('N uçlar G+Q (sN=-1 ise basınç +):',out['N0'])
        print('süre ms',out['ms'],'n',out['n'],'ok',out['ok'],'uyarı',out['w'])
        print(json.dumps(out['first'],ensure_ascii=False)[:3500])
        print('errs',errs)
        # ağır düşey yük: SCWB devreye girsin
        out=await ev(pg,"""(()=>{const y=yukDoc();y.g=25;y.q=10;const R=feSolve(anaModel(),y,{crack:true});const res=rcAllCol(R,null,{cc:25,pe:8});
          return {ok:res.filter(r=>r.ok).length,n:res.length,bars:res.slice(0,4).map(r=>[r.ad,r.bars&&r.bars.n,r.bars&&r.bars.ph,+(r.rho*100).toFixed(2),+r.use.toFixed(3),r.scwb.map(c=>[c.top,c.dir,+c.mc.toFixed(0),+c.mb.toFixed(0),+c.k.toFixed(2)])]),w:res.filter(r=>r.w.length).map(r=>[r.ad,r.w])}})()""")
        print(json.dumps(out,ensure_ascii=False)[:2500])
    return
asyncio.run(main())
