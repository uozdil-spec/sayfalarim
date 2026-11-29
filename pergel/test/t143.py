import asyncio, sys, math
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
        # 1) kesit küçülmesi: üst 3 katta perde kalınlığı yarıdan az
        r=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:6,nb:0,sys:'A15'}));closeModal(false);
          const B=bldDoc(),ks=B.k.slice().sort((a,b)=>a.kot-b.kot),up=new Set(ks.slice(3).map(k=>k.id)),W=doc.entities.filter(e=>e.st&&e.st.k==='perde');const st0=JSON.stringify(W[0].st);
          for(const e of W)if(up.has(e.kat)){e.st.b=Math.floor(e.st.b*.45);}strRefresh();
          const R=feSolve(anaModel(),yukDoc(),{crack:true}),A=rcAllWall(R,null,RCDEF),zr=ks[3].kot;
          const g=A.map(r=>({ad:r.ad,zb:R.M.J[r.el.f.i-1].z,base:r.base,zc:r.zc,Hw:r.Hw,Hcr:r.Hcr,lw:r.lw,crit:r.crit,sl:r.slender,t:r.t}));
          return {g,zr,top:Math.max(...ks.map(k=>k.kot+k.h)),st0}})()""")
        print(r['st0']); 
        zr=r['zr']; top=r['top']
        upper=[x for x in r['g'] if x['zb']>=zr-1e-6]; lower=[x for x in r['g'] if x['zb']<zr-1e-6]
        print(upper[:2]); print(lower[:2])
        assert upper and all(x['base']=='red' and near(x['zc'],zr) and near(x['Hw'],(top-zr)*1000,1e-9) for x in upper)
        for x in upper:
            Hcr=min(2*x['lw'],max(x['lw'],x['Hw']/6)); assert near(x['Hcr'],Hcr)
            assert x['crit']==(not x['sl'] or (x['zb']-zr)*1000<Hcr-1)
        assert all(x['base']=='' for x in lower)
        # 2) bodrum çevre perdeleri: Hw zemin kattan, kritik bölge ilk bodruma uzar
        r=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:5,nb:2,sys:'A15'}));closeModal(false);
          const B=bldDoc(),ks=B.k.slice().sort((a,b)=>a.kot-b.kot),bs=wallBsmt(null,[]);
          const R=feSolve(anaModel(),yukDoc(),{crack:true}),A=rcAllWall(R,null,RCDEF);
          return {bs,ks:ks.map(k=>[k.kot,k.h]),g:A.map(r=>({ad:r.ad,zb:R.M.J[r.el.f.i-1].z,zt:R.M.J[r.el.f.j-1].z,base:r.base,zc:r.zc,Hw:r.Hw,Hcr:r.Hcr,lw:r.lw,crit:r.crit,sl:r.slender}))}})()""")
        print(r['bs'], r['ks'])
        bs=r['bs']; assert bs and near(bs['zG'],0) and near(bs['hB1'],r['ks'][1][1])
        top=max(k+h for k,h in r['ks'])
        tall=[x for x in r['g'] if x['zc'] is not None and x['base']=='bod']
        assert tall, 'bod yok'
        for x in tall:
            assert near(x['Hw'],top*1000,1e-9)
            Hcr=min(2*x['lw'],max(x['lw'],x['Hw']/6)); assert near(x['Hcr'],Hcr)
            if x['sl']:
                exp=x['zb']>=-bs['hB1']-1e-6 and x['zb']*1000<Hcr-1
                assert x['crit']==exp,(x,exp)
        b1=[x for x in tall if x['sl'] and near(x['zb'],-bs['hB1'])]; b2=[x for x in tall if x['sl'] and x['zb']<-bs['hB1']-1e-6]
        print(len(b1),len(b2)); assert all(x['crit'] for x in b1) and not any(x['crit'] for x in b2)
        print('errs',errs); assert not errs
asyncio.run(main())
