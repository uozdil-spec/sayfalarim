# t167: kabuk kontur (σ22, τ12) — konsol perdede kiriş teorisi; bina üzerinde çizim + ekran görüntüsü
import asyncio, sys, json, math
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
        r=await ev(pg,r"""(()=>{const h=6,L=2,t=.25,M={J:[{x:0,y:0,z:0},{x:0,y:0,z:h}],F:[{id:1,i:1,j:2,k:'perde',sec:'P',ang:0,e:null,wf:1}],SEC:new Map([['P',{nm:'P',t3:L,t2:t,mat:'C30'}]]),sup:[1],dia:[{nm:'D_1',js:[2]}],LD:[],PL:[]};
          const y=Object.assign({},yukDoc(),{ss:1.2,s1:.35,met:'elf'}),R=feSolve(M,y,{kab:true,w:.25,h:.5}),uf=R.full(R.uC.EX),J=R.M.J,S22=shellVals(R,uf,'S22'),S12=shellVals(R,uf,'S12');
          const ctr=e=>{let x=0,z=0;for(const n of e.n){x+=J[n-1].x/4;z+=J[n-1].z/4;}return {x,z,dx:Math.abs(J[e.n[1]-1].x-J[e.n[0]-1].x)};};
          const bot=R.SH.map((e,i)=>({i,...ctr(e)})).filter(c=>c.z<.3);const V=R.elf.X.V,I=t*L**3/12;
          const edge=bot.reduce((a,c)=>Math.abs(c.x)>Math.abs(a.x)?c:a),Mz=V*(h-edge.z),th=Mz*edge.x/I/1000;
          let sv=0;for(const c of bot)sv+=S12[c.i]*1000*t*c.dx;
          const mid=R.SH.map((e,i)=>({i,...ctr(e)})).filter(c=>Math.abs(c.z-2.75)<.01),em=mid.reduce((a,c)=>Math.abs(c.x)>Math.abs(a.x)?c:a),thm=V*(h-em.z)*em.x/I/1000;
          return {n:R.SH.length,V,edge:{x:edge.x,z:edge.z,fe:S22[edge.i],th},mid:{x:em.x,z:em.z,fe:S22[em.i],th:thm},sumV:sv};})()""")
        print(r)
        e=r['edge']; assert abs(abs(e['fe'])-abs(e['th']))<=.05*abs(e['th']), e   # taban: uç etkisi
        e=r['mid']; assert abs(abs(e['fe'])-abs(e['th']))<=.02*abs(e['th']), e
        assert abs(abs(r['sumV'])-r['V'])<=.02*r['V'], r
        # bina: kontur çizimi
        q=await ev(pg,r"""(()=>{doc.entities=[];binaBuild(Object.assign({},BINA0,{nk:3,dx:'3*5',dy:'2*5',sys:'A15',duv:false,mer:false,pf:false,ss:'1.2',s1:'.35'}));const y=yukDoc();y.kab=true;
          resRun('EX','S22');const o={max:RESV.max,ch:resG.g3.children.length,lab:RESV.lab.length,opt:[...document.querySelectorAll('#rsQ option')].map(x=>x.value)};closeModal&&closeModal(false);S.p2d=false;wsApply&&wsApply();typeof setView==='function'&&setView('front');zoomFit&&zoomFit();requestRender();return o;})()""")
        print(q); assert q['ch']>0 and q['max']>0 and 'S22' in q['opt'], q
        await pg.wait_for_timeout(800); await pg.screenshot(path='/tmp/kontur.png')
        print('errs',errs); assert not errs, errs
        await b.close()
asyncio.run(main())
