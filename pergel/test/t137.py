import asyncio, sys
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
        # 1) beton bir kez: model öz ağırlığı = net fiziksel hacim × 25
        r=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0));closeModal(false);doc.yuk=Object.assign({},yukDoc(),{duv:{}});const m=um(),u3=m*m*m,M=anaModel(),y=yukDoc();
          let fr=0,sl=0;for(const e of doc.entities){if(!e.st||e.st.zt!=null||e.st.k==='temel'||!e.kat)continue;const v=okVol(e)*u3;if(e.st.k==='doseme')sl+=v;else if(['kolon','kiris','perde'].includes(e.st.k)&&M.F.some(f=>f.e===e))fr+=v;}
          let D=0;const R=feSolve(M,y,{crack:true});for(const el of R.EL)D+=25*el.Ar*el.L*(el.f.wf||1);
          let A=0;for(const e of doc.entities)if(e.st&&e.st.k==='doseme'&&e.st.zt==null)A+=Math.abs(polyA2(e.st.P))*m*m;
          return {fr25:25*fr,D,slSelf:M.W.G-(+y.g||0)*A,sl25:25*sl,applied:R.stat&&R.stat.applied,Rz:R.stat&&R.stat.R}})()""")
        print(r); assert near(r['D'],r['fr25'],1e-6) and near(r['slSelf'],r['sl25'],1e-6)
        # 2) plan: zemin katta temel grubu ve başka kat yazıları gizli; Temel planında yalnız temel + en alt kolonlar
        r=await ev(pg,"""(()=>{S.p2d=true;S.tPlan=false;const lo=lowKat();katSet(lo);const vis=doc.entities.filter(e=>!offKat(e)&&(e.kat!=null||e.klb!=null));
          const bad=vis.filter(e=>fndE(e)||(e.klb!=null?e.klb:e.kat)!==lo).map(e=>e.ad||e.t);
          S.tPlan=true;katSet(lo);const vt=doc.entities.filter(e=>!offKat(e)&&(e.kat!=null||e.klb!=null));const bad2=vt.filter(e=>!(fndE(e)||e.st&&e.st.k==='kolon')).map(e=>e.ad||e.t);
          const nf=vt.filter(e=>fndE(e)).length,nfAll=doc.entities.filter(e=>fndE(e)).length;S.tPlan=false;katSet(lo);return {bad,bad2,nf,nfAll,nv:vis.length}})()""")
        print(r); assert not r['bad'] and not r['bad2'] and r['nf']==r['nfAll']
        await ev(pg,"(()=>{const c=doc.entities.find(e=>e.ad==='S106');sel=new Set([c.id]);selChanged();zoomFit(true,true);sel=new Set();selChanged();closeModal(false);})()")
        await pg.wait_for_timeout(1500);await pg.screenshot(path='/home/claude/work/q1.png')
        await ev(pg,"(()=>{const s=document.querySelector('#katSel');s.value='T';s.onchange({target:s});})()");await pg.wait_for_timeout(1500);await pg.screenshot(path='/home/claude/work/q2.png')
        # temel aracı temel planına, kolon aracı kat planına geçirir
        r=await ev(pg,"(()=>{S.tPlan=false;setTool('temel');const a=S.tPlan;setTool('kolon');const b2=S.tPlan;setTool(null);return [a,b2]})()");print(r);assert r==[True,False]
        print('errs',errs);assert not errs
asyncio.run(main())
