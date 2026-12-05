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
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);doc.entities=doc.entities.filter(e=>!(e.st&&e.st.k==='temel'));
          S.str=S.str||{};S.str.temel={tip:'kazikli',ks:'60/15/4'};katSet(lowKat());strBulk('temel');kzSet({t:{'Ø60/15':{Qks:1500,Qku:900,Qty:150}}});
          const R=feSolve(anaModel(),yukDoc(),{crack:true}),A=rcAllPile(R,null,{}),g=A[0],e=g.e,mU=um(),a=(e.rot||0)*RAD,ca=Math.cos(a),sa=Math.sin(a);
          const loc=(x,y)=>{const dx=(x-e.p[0])*mU,dy=(y-e.p[1])*mU;return [dx*ca+dy*sa,-dx*sa+dy*ca];};
          const ps=doc.entities.filter(k=>k.st&&k.st.k==='kazik'&&k.st.col===e.st.col),P=ps.map(k=>loc(k.c[0],k.c[1])),col=doc.entities.find(q=>q.id===e.st.col),FL=planFoot(col).map(p=>loc(p[0],p[1]));
          const Q=rcQty(R,Object.assign({},RCDEF,fndOpt({})));const zb=Q.rows.filter(x=>x.kind==='zb'),zs=Q.rows.filter(x=>x.kind==='zs');
          return {rows:g.rows.map(x=>({R:x.R,fD:x.fD})),Wp:g.Wp,P,FL,H:g.cd.H,d:g.cd.d,Bx:g.cd.Bx,By:g.cd.By,dir:g.cd.dir.map(q=>({M:q.M,V:q.V,b:q.b})),pc:g.cd.pc,pp:g.cd.pp,pr:g.pr[0],fctd:g.m.fctd,
            lb:rcLb(g.m,g.pr[0].bar.ph,false),zbkg:zb.reduce((s,x)=>s+x.kg,0),zskg:zs.reduce((s,x)=>s+x.kg,0),ncap:A.length,rok:A.filter(a=>a.rOk).length,w:g.w}})()""")
        pr=r['pr']; print({k:pr[k] for k in ('k','Lt','A1','A2','n2','rho1')}, pr['bar'], r['w'])
        assert pr['bar']['ph']==20 and pr['bar']['n']==9 and pr['n2']==5 and near(pr['Lt'],5000)
        assert near(pr['A1'],max(0.01*math.pi*600**2/4,pr['A1'])) 
        # başlık momenti/kesmesi elle
        D=0.6; d=r['d']/1000; P=r['P']; FL=r['FL']; c0=[min(p[0] for p in FL),min(p[1] for p in FL)]; c1=[max(p[0] for p in FL),max(p[1] for p in FL)]; half=[r['Bx']/2,r['By']/2]; H=r['H']
        for ax in (0,1):
            b=r['By'] if ax==0 else r['Bx']; Mm=0;Vm=0
            for row in r['rows']:
                Rc=[v-row['fD']*w for v,w in zip(row['R'],r['Wp'])]; wq=row['fD']*25*H/1000
                for sg in (1,-1):
                    f=c1[ax] if sg>0 else -c0[ax]; E=half[ax]; M=0;V=0
                    for i,p in enumerate(P):
                        u=sg*p[ax]
                        if u>f: M+=Rc[i]*(u-f)
                        V+=Rc[i]*max(0,min(1,(u+D/2-(f+d))/D))
                    M-=wq*b*max(0,E-f)**2/2; V-=wq*b*max(0,E-f-d)
                    Mm=max(Mm,M);Vm=max(Vm,V)
            assert near(r['dir'][ax]['M'],Mm,1e-9) and near(r['dir'][ax]['V'],Vm,1e-9), (ax,r['dir'][ax],Mm,Vm)
        # denge: başlık momenti ≈ Σ R·kol yüzüne uzaklık (4 kazık simetrik)
        # kazık zımbalaması: köşe kazık up = π r/2 + ex + ey
        rr=(D+d)/2; ex=half[0]-abs(P[0][0]); ey=half[1]-abs(P[0][1]); up=math.pi*rr/2+ex+ey
        assert near(r['pp']['up'],up,1e-9) and near(r['pp']['Vpr'],r['fctd']*up*d*1e3,1e-9)
        # metraj: kazık boyuna kg
        L=15000; Lt=5000; lb=r['lb']; a=math.pi*20**2/4*1e-6; kg=12*4*((9*(Lt+lb))+5*(L-Lt+lb))/1e3*a*7850
        print('zb',r['zbkg'],kg); assert near(r['zbkg'],kg,1e-9)
        assert r['zskg']>0 and r['ncap']==12
        print('errs',errs); assert not errs
asyncio.run(main())
