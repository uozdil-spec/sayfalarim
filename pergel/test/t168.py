# t168: döşeme kabuk (plak) modeli — tek panel ankastre plak sınırı; örnek binada yük/kütle/tepki korunumu, kiriş donatısı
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
        r=await ev(pg,r"""(()=>{const a=5,h=3,q=10,t=.15,J=[[0,0],[a,0],[a,a],[0,a]].flatMap(([x,y])=>[{x,y,z:0},{x,y,z:h}]);
          const F=[],SEC=new Map([['C',{nm:'C',t3:1.5,t2:1.5,mat:'C30'}],['B',{nm:'B',t3:3,t2:3,mat:'C30'}]]);for(let i=0;i<4;i++)F.push({id:i+1,i:2*i+1,j:2*i+2,k:'kolon',sec:'C',ang:0,wf:1e-6});
          for(let i=0;i<4;i++){const c0=[[0,0],[a,0],[a,a],[0,a]][i],c1=[[0,0],[a,0],[a,a],[0,a]][(i+1)%4];F.push({id:5+i,i:2*i+2,j:2*((i+1)%4)+2,k:'kiris',sec:'B',ang:0,wf:1e-6,A:c0,B:c1});}
          const LD=[5,6,7,8].map(f=>({f,pat:'G',ra:0,rb:1,wa:q*a*a/4/a,wb:q*a*a/4/a,sl:1}));
          const M={J,F,SEC,sup:[1,3,5,7],dia:[{nm:'D_1',js:[2,4,6,8]}],LD,PL:[],SL:[{id:1,z:h,t,bc:'C30',P:[[0,0],[a,0],[a,a],[0,a]]}]};
          const y=Object.assign({},yukDoc(),{ss:0,s1:0}),R=feSolve(M,y,{dos:true,s:.5}),uf=R.full(R.uC.G),Jm=R.M.J;let c=-1,w0=0;Jm.forEach((j,i)=>{if(Math.abs(j.x-a/2)<1e-6&&Math.abs(j.y-a/2)<1e-6&&Math.abs(j.z-h)<1e-6)c=i;});
          const wc=uf[c*6+2],wk=uf[1*6+2],E=ecMPa(30)*1000,D=E*t**3/(12*(1-.04));return {nsh:R.SH.length,coef:-(wc-wk)*D/(q*a**4),app:R.stat.applied,Rz:R.stat.R.z,nVB:R.VB.length,um:um()};})()""")
        print(r)
        assert r['nsh']==100 and r['nVB']==4, r
        assert abs(r['app']-r['Rz'])<1e-6*r['app'], r
        assert .00126*0.95<=r['coef']<=.00126*1.15, r   # rijit kirişli kare plak ≈ ankastre plak (Timoshenko 0,00126)
        r=await ev(pg,r"""(()=>{doc.entities=[];insSample1(true);closeModal&&closeModal(false);const y=yukDoc();y.ss3=y.ss*.5;y.s13=y.s1*.5;const M=anaModel(),o={};
          for(const dos of [false,true]){const R=feSolve(M,y,{crack:true,dos});const bm=rcAll(R,null,{cc:25,pe:8});const k=R.EL.filter(e=>e.f.k==='kiris');
            o[dos?'dos':'kla']={app:R.stat.applied,Rz:R.stat.R.z,mass:R.mass,T:R.modes.slice(0,2).map(m=>+m.T.toFixed(4)),nb:k.length,nsh:(R.SH||[]).length,skip:(R.M.slSkip||[]).length,ok:bm.filter(x=>x.ok).length,
              Mmax:Math.max(...bm.filter(x=>x.mom).map(x=>Math.max(x.mom.negL,x.mom.negR,x.mom.posS||0)))};}
          y.dos=true;showSolve();const t=document.querySelector('#modal').innerText;closeModal(false);y.dos=false;o.ui=/Kabuk döşeme: \d+/.test(t);y.dos=true;resRun('GQ','MS1');o.cont=RESV.max;RESV=null;y.dos=false;return o;})()""")
        print(json.dumps(r,indent=1))
        a,b2=r['kla'],r['dos']
        assert abs(a['app']-b2['app'])<1e-6*a['app'], 'toplam yük korunmalı'
        assert abs(b2['app']-b2['Rz'])<1e-6*b2['app'], 'denge'
        assert all(abs(x-y)<1e-6*x for x,y in zip(a['mass'],b2['mass'])), 'kütle korunmalı'
        assert a['nb']==b2['nb'] and b2['nsh']>0 and b2['skip']==0 and b2['ok']==a['ok'], (a,b2)
        assert r['ui'] and r['cont']>0
        print('errs',errs); assert not errs, errs
        await b.close()
asyncio.run(main())
