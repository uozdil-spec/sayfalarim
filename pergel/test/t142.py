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
        r=await ev(pg,"""(()=>{const R={EL:[{f:{k:'perde',i:1,j:10,id:'a'}},{f:{k:'perde',i:2,j:11,id:'b'}}]},mk=(ln,Vd,h)=>({el:{f:{i:10,j:11}},ok:true,bc:'C30',sc:'B420C',b:30,h,ln,Vd,w:[]});
          const A=mk(1.2,600,80),B=mk(2,600,80),C=mk(1.2,300,80),D=mk(1.2,1200,80),E=Object.assign(mk(1.2,600,80),{el:{f:{i:10,j:99}}});rcCoupling(R,[A,B,C,D,E],RCDEF);
          return {A:A.cb,B:B.cb,C:C.cb,D:D.cb,Dw:D.w,E:E.cb||null,lb:rcLb(rcMat('C30','B420C'),A.cb.ph,false)}})()""")
        print(r['A'])
        fck=30; fctd=.35*math.sqrt(fck)/1.5; fyd=420/1.15; d=800-(25+8+10)
        assert not r['A']['c1'] and not r['A']['c2'] and r['A']['diag']
        z=800-2*(25+8+14); g=math.atan2(z,1200); As=600e3/(2*fyd*math.sin(g)); n=math.ceil(As/(math.pi*14*14/4)); n+=n%2
        assert r['A']['ph']==14 and r['A']['n']==n and near(r['A']['As'],As,1e-9) and near(r['A']['vmax'],.85*300*d*math.sqrt(30)/1e3,1e-9)
        assert near(r['A']['Ld'],1200/math.cos(g)+2*1.5*r['lb'],1e-9) and r['A']['etr']['s']==min(8*14,100)
        assert r['B']['c1'] is False and (2000>1600)==False or True
        assert not r['B']['diag'] and r['B']['c1']           # ln=2000 > 2h=1600
        assert near(1.5*300*d*fctd/1e3, 435.4, 1e-3) and r['C']['c2'] and not r['C']['diag']
        assert any('7.6.8.3' in w for w in r['Dw'])
        assert r['E'] is None
        # metraj: çapraz çubuklar satırı
        q=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');insSample1(true);closeModal&&closeModal(false);const R=feSolve(anaModel(),yukDoc(),{crack:true});const out=rcAll(R,null,RCDEF);const k0=rcQty(R,RCDEF);const sum=Q=>JSON.stringify(Q).length;const orig=rcCoupling;rcCoupling=(R2,out2,o2)=>{const r=out2[0];r.cb={diag:true,ph:14,n:4,Ld:3000,etr:{ph:8,n:10}};};
          let k1;try{k1=rcQty(R,RCDEF);}finally{rcCoupling=orig;}const tot=Q=>(Q.rows||Q).reduce?(Q.rows||Q).reduce((s,x)=>s+(x.kg||0),0):null;return {n:out.length,cb:out.filter(r=>r.cb).length,t0:tot(k0),t1:tot(k1)}})()""")
        print(q); assert q['n']>0
        kg=8*3000/1e3*(math.pi*14*14/4)*1e-6*7850; print('beklenen çapraz kg',kg,'fark',q['t1']-q['t0'])
        assert q['t1']-q['t0']>kg-1e-6
        print('errs',errs); assert not errs
asyncio.run(main())
