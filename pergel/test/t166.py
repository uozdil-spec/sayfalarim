# t166: kabuk perde kesit kuvvetleri → sanal çubuk (N, V, M), denge, perde donatısı kabuk modelde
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
        r=await ev(pg,r"""(()=>{const h=3,L=4,t=.25,M=()=>({J:[{x:0,y:0,z:0},{x:0,y:0,z:h}],F:[{id:1,i:1,j:2,k:'perde',sec:'P',ang:0,e:null,wf:1}],SEC:new Map([['P',{nm:'P',t3:L,t2:t,mat:'C30'}]]),sup:[1],dia:[{nm:'D_1',js:[2]}],LD:[],PL:[]});
          const y=Object.assign({},yukDoc(),{ss:1.2,s1:.35,met:'elf'}),o={};
          for(const kab of [false,true]){const R=feSolve(M(),y,{kab});const el=R.EL.find(e=>e.f.k==='perde');
            const run=f=>{const u=new Float64Array(R.nr);for(const [k,v] of Object.entries(f))if(R.uC[k])for(let i=0;i<R.nr;i++)u[i]+=v*R.uC[k][i];return resEl(R,el,R.full(u),f);};
            const d=run({D:1}),ex=run({EX:1});o[kab?'kab':'cub']={vw:!!el.vw,W:R.stat.applied,N0:d.N[0],N40:d.N[40],V:R.elf.X.V,V2:ex.V2[0],V3:ex.V3[0],M3_0:ex.M3[0],M2_0:ex.M2[0],M3_40:ex.M3[40],M2_40:ex.M2[40]};}
          return o;})()""")
        print(json.dumps(r,indent=1))
        k=r['kab']; c=r['cub']; h=3
        Vs=max(abs(k['V2']),abs(k['V3'])); Ms=max(abs(k['M3_0']),abs(k['M2_0']))
        near=lambda a,b,t=1e-6:abs(a-b)<=t*max(1,abs(b))
        assert k['vw'] and near(abs(k['N0']),k['W']) and abs(k['N40'])<1e-6*k['W'], k
        assert near(Vs,k['V']) and near(Ms,k['V']*h) and max(abs(k['M3_40']),abs(k['M2_40']))<1e-6*Ms, k
        # aynı işaret düzeni çubuk modelle
        for q in ['N0','V2','V3','M3_0','M2_0']: assert (abs(c[q])<1e-6 and abs(k[q])<1e-6) or (c[q]*k[q]>0), (q,c[q],k[q])
        r=await ev(pg,r"""(()=>{doc.entities=[];binaBuild(Object.assign({},BINA0,{nk:4,dx:'4*5',dy:'3*5',sys:'A15',duv:false,mer:false,pf:false,ss:'1.2',s1:'.35'}));const y=yukDoc();y.ss3=.6;y.s13=.17;const M=anaModel(),o={};
          for(const kab of [false,true]){const R=feSolve(M,y,{crack:true,kab});const sum=f=>{const u=new Float64Array(R.nr);for(const [k,v] of Object.entries(f))if(R.uC[k])for(let i=0;i<R.nr;i++)u[i]+=v*R.uC[k][i];const m=resReact(R,R.full(u),f);let s=[0,0,0];for(const v of m.values())for(let c=0;c<3;c++)s[c]+=v[c];return s;};
            const g=sum({D:1,G:1,Q:1}),ex=sum({EX:1});const W=rcAllWall(R,null,{cc:25,pe:8});
            o[kab?'kab':'cub']={app:R.stat.applied,Rz:g[2],V:R.elf.X.V,Rx:ex[0],nw:W.length,ok:W.filter(x=>x.bars).length,Md:W.slice(0,4).map(x=>x.Md&&+x.Md.toFixed(1)),Ve:W.slice(0,4).map(x=>x.Ve&&+x.Ve.toFixed(1))};}
          return o;})()""")
        print(json.dumps(r,indent=1))
        for kk in ['cub','kab']:
            o=r[kk]; assert near(o['Rz'],o['app']), (kk,o); assert near(abs(o['Rx']),o['V']), (kk,o)
        assert r['kab']['nw']==r['cub']['nw'] and r['kab']['ok']>0, r
        print('errs',errs); assert not errs, errs
        await b.close()
asyncio.run(main())
async def diag():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        r=await ev(pg,r"""(()=>{doc.entities=[];binaBuild(Object.assign({},BINA0,{nk:3,dx:'3*5',dy:'2*5',sys:'A15',duv:false,mer:false,pf:false,ss:'1.2',s1:'.35'}));const y=yukDoc();y.kab=true;
          const R=feSolve(anaModel(),y,{crack:true,kab:true});const out=[];for(const cs of ['GQ','EX','M1'])for(const q of ['M3','V2','N','def']){RESV={R,cs,q,sc:1,stale:false};resDraw();out.push(cs+q+':'+resG.g3.children.length);}
          const w=R.EL.find(e=>e.vw);const ent=w.f.e;sel.clear();sel.add(ent.id);selChanged();uiProps();return {out,props:document.querySelector('#props')?document.querySelector('#props').innerText.slice(0,200):''};})()""")
        print(r); print('errs',errs); assert not errs, errs
        await b.close()
asyncio.run(diag())
