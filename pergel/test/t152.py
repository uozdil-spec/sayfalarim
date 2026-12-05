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
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);const y=yukDoc();y.ss3=.5;y.s13=.15;y.met='mod';
          const R=feSolve(anaModel(),y,{}),o={mass:R.mass,modes:R.modes.map(m=>({T:m.T,phi:Array.from(m.phi)})),N:R.masters.length,g:DEP2.g};
          o.Sa=R.modes.map(m=>R.sp.SaR(m.T));for(const d of ['X','Y']){const e=R.elf[d];o[d]={Vst:e.mod.Vst,Vtx:e.mod.Vtx,beta:e.mod.beta,gE:e.mod.gE,V:e.V,Rb:e.Rb,meff:e.mod.meff,fl:e.dEl.fl.map(q=>q.r),elfdr:e.dr.map(q=>q.ratio)};}
          showSolve();o.ui=/Mod birleştirme/.test(document.querySelector('#modal').innerText);closeModal(false);
          y.met='elf';const R0=feSolve(anaModel(),y,{});o.elfOk=!R0.elf.X.mod;
          const A=rcAll(feSolve(anaModel(),Object.assign(y,{met:'mod'}),{crack:true}),null,{});o.nb=A.length;return o;})()""")
        xi=.05
        def rho(Ta,Tb):
            B=Tb/Ta; return 8*xi*xi*(1+B)*B**1.5/((1-B*B)**2+4*xi*xi*B*(1+B)**2)
        N=r['N'];m=r['mass'];md=r['modes']
        for ci,d in ((0,'X'),(1,'Y')):
            G=[sum(m[i]*q['phi'][i*3+ci] for i in range(N)) for q in md]
            for i in range(N):
                v=[sum(m[k]*q['phi'][k*3+ci] for k in range(i,N))*G[n]*r['Sa'][n]*r['g'] for n,q in enumerate(md)]
                s2=sum(v[a]*rho(md[a]['T'],md[b]['T'])*v[b] for a in range(len(v)) for b in range(len(v)))
                assert near(r[d]['Vst'][i],math.sqrt(s2),1e-9),(d,i)
            q=r[d];print(d,q['Vtx'],q['gE']*q['V'],q['beta'],q['Rb'],q['meff'])
            assert near(q['beta'],max(1,q['gE']*q['V']/q['Vtx']),1e-12) and near(abs(q['Rb']),q['beta']*q['Vtx'],1e-6)
            assert near(q['meff'],sum(g*g for g in G)/sum(m),1e-12) and q['meff']>.95
        assert r['ui'] and r['elfOk'] and r['nb']>0
        print('errs',errs); assert not errs
asyncio.run(main())
