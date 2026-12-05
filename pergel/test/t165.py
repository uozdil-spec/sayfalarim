# t165: perde kabuk modeli — tek konsol perde rijitliği Timoshenko ile; çubuk model karşılaştırması; denge
import asyncio, sys, json, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        r=await ev(pg,r"""(()=>{const res={};
          for(const [L,h] of [[4,3],[2,6],[6,3]]){const mk=()=>({J:[{x:0,y:0,z:0},{x:0,y:0,z:h}],F:[{id:1,i:1,j:2,k:'perde',sec:'P',ang:0,e:null,wf:1}],SEC:new Map([['P',{nm:'P',t3:L,t2:.25,mat:'C30'}]]),sup:[1],dia:[{nm:'D_1',js:[2]}],LD:[],PL:[]});
            const y=Object.assign({},yukDoc(),{ss:0,s1:0}),o={};
            for(const kab of [false,true]){const R=feSolve(mk(),y,{kab,w:.5,h:.5});const md=R.modes.reduce((a,m)=>m.mx>a.mx?m:a);const mm=R.mass[0];o[kab?'kab':'cub']={T:md.T,k:4*Math.PI**2*mm/md.T**2,m:mm,app:R.stat.applied,Rz:R.stat.R.z,nr:R.nr,nsh:(R.SH||[]).length};}
            const E=ecMPa(30)*1000,G=E/2.4,I=.25*L**3/12,A=.25*L;o.timo=1/(h**3/(3*E*I)+h/(5/6*G*A));o.euler=3*E*I/h**3;res[L+'x'+h]=o;}
          return res;})()""")
        print(json.dumps(r,indent=1))
        for k,o in r.items():
            kb=o['kab']; assert abs(kb['app']-kb['Rz'])<=1e-6*kb['app'], ('denge',k,kb)
            assert abs(kb['m']-o['cub']['m'])<=1e-9*o['cub']['m'], ('kütle',k)
            e=abs(kb['k']-o['timo'])/o['timo']; print(k,'kabuk/Timoshenko hata %',round(e*100,2),' çubuk/Timoshenko',round(o['cub']['k']/o['timo'],3),' çubuk/Euler',round(o['cub']['k']/o['euler'],3))
            assert e<.05, (k,e)
            assert abs(o['cub']['k']/o['timo']-1)<1e-6, ('çubuk Timoshenko',k)
        print('errs',errs); assert not errs
        await b.close()
asyncio.run(main())
# --- perdeli bina: çubuk ve kabuk model karşılaştırması + pencere
async def bina():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        r=await ev(pg,r"""(()=>{doc.entities=[];binaBuild(Object.assign({},BINA0,{nk:5,dx:'4*5',dy:'3*5',sys:'A15',duv:false,mer:false,pf:false,ss:'1.2',s1:'.35'}));const y=yukDoc();y.ss3=.6;y.s13=.17;const M=anaModel(),o={};
          for(const kab of [false,true]){const t0=performance.now(),R=feSolve(M,y,{crack:true,kab});o[kab?'kab':'cub']={ms:performance.now()-t0,nr:R.nr,nsh:(R.SH||[]).length,T:R.modes.slice(0,3).map(m=>+m.T.toFixed(4)),app:R.stat.applied,Rz:R.stat.R.z,VX:R.elf.X.V,RbX:R.elf.X.Rb,st:solveStat(R).st,dr:R.elf.X.dEl.fl.map(q=>q&&+q.r.toFixed(5))};}
          y.kab=true;showSolve();const t=document.querySelector('#modal').innerText;closeModal(false);y.kab=false;o.ui=/Kabuk elemanı: \d+/.test(t);return o;})()""")
        print(json.dumps(r,indent=1))
        for k in ['cub','kab']:
            o=r[k]; assert abs(o['app']-o['Rz'])<=1e-6*o['app'], k; assert abs(abs(o['RbX'])-o['VX'])<=1e-6*o['VX'], k
        assert r['kab']['nsh']>0 and r['ui'], r
        print('errs',errs); assert not errs
        await b.close()
asyncio.run(bina())
