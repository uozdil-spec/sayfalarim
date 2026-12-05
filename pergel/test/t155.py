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
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);doc.entities=[];const mU=um(),o={tip:'T',H:4,tu:.25,ta:.4,b1:.8,b2:1.6,hf:.4,dd:0,sd:1};
          const out={};for(const [k,sd,P] of [['L',1,[[0,0],[10,0],[10,10]]],['R',1,[[0,0],[10,0],[10,-10]]],['S',1,[[0,0],[10,0],[20,0]]],['Z',-1,[[0,0],[8,0],[8,6],[14,6]]]]){
            const E=istChain(P.map(q=>[q[0]/mU,q[1]/mU]),Object.assign({},o,{sd}));const V=E.map(e=>okVol(e)*mU**3);let ov=0;
            for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){try{const c=OK.common(occShape(E[i]),occShape(E[j]));ov+=OK.getVolume?OK.getVolume(c):0;}catch(er){ov=-1;}}
            out[k]={V,ov,ad:E.map(e=>e.ad)};}
          const pr=istProf(o).P,A=istAC(pr);out.A=A.A;out.xc=A.x;return out;})()""")
        print(r)
        A=r['A'];xc=r['xc']
        # sola dönüş (CCW): iç taraf sol (u+) → merkez çizgisi her parçada xc kısalır; sağa dönüş: uzar
        assert abs(sum(r['L']['V'])-A*(20-2*xc))<1e-6*A*20, (sum(r['L']['V']),A*(20-2*xc))
        assert abs(sum(r['R']['V'])-A*(20+2*xc))<1e-6*A*20
        assert abs(sum(r['S']['V'])-A*20)<1e-6*A*20
        # Z: sd=-1 dolgu sağda → u ekseni sağa; 1. köşe sola dönüş (merkez sağda, dış) +xc·tan45, 2. köşe sağa dönüş −
        assert abs(sum(r['Z']['V'])-A*(8+6+6))<1e-6*A*20
        assert r['L']['ad']==['İD01','İD02']
        print('errs',errs); assert not errs
asyncio.run(main())
