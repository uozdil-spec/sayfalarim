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
        r=await ev(pg,"""(async()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:2,nb:0,sys:'A11',tem:'radye'}));closeModal(false);
          const e=doc.entities.find(x=>x.st&&x.st.tip==='radye'),mU=um();
          const xs=e.pts.map(q=>q[0]),ys=e.pts.map(q=>q[1]),x0=Math.min(...xs),y0=Math.min(...ys),X1=Math.max(...xs),Y1=Math.max(...ys),A0=(X1-x0)*(Y1-y0)*mU*mU,H=e.h*mU;
          const V0=okVol(e);
          // aks düğümünden uzak bir göze 1x1 m boşluk (aracı taklit et)
          setTool('radyebos');const c=[x0+(X1-x0)*0.2,y0+(Y1-y0)*0.3],d=1/mU;tool.point([c[0],c[1],e.z]);tool.point([c[0]+d,c[1]+d,e.z]);setTool(null);
          const V1=okVol(e);doc.yuk=Object.assign({},yukDoc(),{zem:{mode:'qt',v:300,ks:30000}});
          const R=feSolve(anaModel(),yukDoc(),{crack:true}),o=fndOpt({zm:'yay',mom:'auto'}),A=rcAllRaft(R,null,o)[0];
          const rg=rcAllRaft(R,null,fndOpt({zm:'rijit'}))[0];
          // boşlukta düğüm olmamalı
          const mP=e.pts.map(q=>[q[0]*mU,q[1]*mU]),G=wkGrid(mP,[1,0],A.h,H,3e7,.2,e.holes.map(hl=>hl.map(q=>[q[0]*mU,q[1]*mU]))),G0=wkGrid(mP,[1,0],A.h,H,3e7,.2);
          const inH=G.nodes.filter(n=>n.x>c[0]*mU+A.h/2+.01&&n.x<c[0]*mU+1-A.h/2-.01&&n.y>c[1]*mU+A.h/2+.01&&n.y<c[1]*mU+1-A.h/2-.01).length;
          const sA=G.nodes.reduce((s,n)=>s+n.A,0),sA0=G0.nodes.reduce((s,n)=>s+n.A,0);
          // taşı: boşluk da gelir
          const hx=e.holes[0][0][0];
          pushUndo();xfEnt(e,{k:'m',d:[1/mU,0,0]});const hx2=e.holes[0][0][0];undo();const nh=(doc.entities.find(x=>x.id===e.id).holes||[]).length;
          const eq=entQty(e).vol;return {eq,h:A.h,A0,H,V0,V1,nh:e.holes.length,fe:A.fe,nHole:A.nHole,inH,sA,sA0,rgA:rg.A,w:rg.w,dx:(hx2-hx)*mU,nhU:nh}})()""")
        print(r)
        assert near((r['V0']-r['V1'])*1e-6,1*1*r['H'],1e-6), 'hacim'
        assert near(r['eq'],r['V1']*1e-6,1e-9); assert r['fe'] and r['nHole']==1 and r['inH']==0
        assert abs((r['sA0']-r['sA'])-1)<0.25, 'alan'
        assert near(r['rgA'],r['A0']-1,1e-9) and any('boşluk' in x for x in r['w'])
        assert near(r['dx'],1,1e-9) and r['nhU']==1
        # dışarıda tık reddi
        r2=await ev(pg,"""(()=>{const e=doc.entities.find(x=>x.st&&x.st.tip==='radye'),n=e.holes.length;setTool('radyebos');tool.point([1e6,1e6,0]);setTool(null);return n===e.holes.length})()""")
        assert r2
        print('errs',errs); assert not errs
asyncio.run(main())
