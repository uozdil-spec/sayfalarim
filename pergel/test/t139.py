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
        # 1) Hetényi: uzun kiriş, ortada tekil yük P: w0 = Pβ/(2k), M0 = P/(4β)
        r=await ev(pg,"""(()=>{const L=40,B=1,H=.5,E=3e7,ks=20000,h=.1,P=[[-L/2,-B/2],[L/2,-B/2],[L/2,B/2],[-L/2,B/2]],G=wkGrid(P,[1,0],h,H,E,.2),kn=new Float64Array(G.nodes.length);G.nodes.forEach((n,i)=>kn[i]=ks*n.A);
          const ld=new Float64Array(G.nodes.length),mid=G.nodes.map((n,i)=>Math.abs(n.x)<1e-6?i:-1).filter(i=>i>=0);for(const i of mid)ld[i]=1000/mid.length;
          const S=wkSolve(G.nodes.length,G.el,kn,[ld],[Float64Array.from(G.nodes,n=>1e6*n.A)])[0];let M=0;G.el.forEach((e,j)=>{if(e.dir==='u'&&Math.abs(G.nodes[e.j].x)<1e-6)M+=S.em[j].Mj;});const w0=-S.w[mid[0]];let R=0;for(let i=0;i<G.nodes.length;i++)R+=S.q[i];
          // düzgün yük: eğilme yok, w = q/ks
          const lu=new Float64Array(G.nodes.length);G.nodes.forEach((n,i)=>lu[i]=10*n.A);const U=wkSolve(G.nodes.length,G.el,kn,[lu])[0];let mu=0;U.em.forEach(m=>mu=Math.max(mu,Math.abs(m.Mi),Math.abs(m.Mj)));
          return {w0,M,R,wu:-U.w[0],mu,nn:G.nodes.length}})()""")
        k=20000*1; EI=3e7*1*0.5**3/12; beta=(k/(4*EI))**0.25; w0=1000*beta/(2*k); M0=1000/(4*beta)
        print(r,'teori',w0,M0)
        assert abs(r['w0']-w0)/w0<.01 and abs(r['M']-M0)/M0<.03 and near(r['R'],1000,1e-6) and near(r['wu'],10/20000,1e-6) and r['mu']<1e-6
        # 2) örnek bina + zemin verisi: tekil temel oturması, bağ kirişi yükleri, 4.10.3 büyütme
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);doc.yuk=Object.assign({},yukDoc(),{zem:{mode:'qt',v:300,ks:30000}});const R=feSolve(anaModel(),yukDoc(),{crack:true}),o=fndOpt({zm:'yay',mom:'auto'});
          const F=rcAllFoot(R,null,o),T=rcAllTie(R,null,{}),TI=tieInfo(R),f=F.find(x=>x.ok)||F[0];
          const el=R.EL.find(x=>x.f.k==='kolon'&&x.f.e.id===f.e.st.col),tf=temForces(R,el),c=rcCombos().find(c=>c.eq),u=new Float64Array(R.nr),D=(depSp(yukDoc())||{}).D,ff=Object.assign({},c.f,{EX:(c.f.EX||0)*.6*D,EY:(c.f.EY||0)*.6*D});for(const [k2,v] of Object.entries(ff))if(R.uC[k2])for(let i=0;i<R.nr;i++)u[i]+=v*R.uC[k2][i];
          const zi=R.M.J[el.f.i-1].z,zj=R.M.J[el.f.j-1].z,ix=zi<=zj?0:40,rr=resEl(R,el,R.full(u),ff);
          const gq=tf.filter(x=>x.gq).map(x=>x.N),t0=T.find(x=>x.ok);
          return {s:f.s,B:f.B,L:f.L,H:f.H,xg:f.xg,Ngq:Math.max(...gq),qt:f.qt,qo:f.qo,ks:f.ks,Neq:tf.find(x=>x.n===c.n).N,Nman:-rr.N[ix],w:t0&&t0.w,tie:t0&&{w:t0.wS+t0.wW,L:t0.L,Md:t0.Md,wW:t0.wW},nW:gWalls().length,toCol:[...TI.toCol.values()].reduce((a,b)=>a+b,0),ties:TI.ties.reduce((a,t)=>a+t.w*t.L,0),top:!!f.top,dev:f.dev}})()""")
        print(r)
        s=(r['Ngq']+25*r['B']*r['L']*r['H']/1000+r['xg'])/(r['B']*r['L'])/30000*1000
        assert near(r['s'],s,1e-9) and near(r['qt'],300,1e-9) and near(r['Neq'],r['Nman'],1e-9)
        assert near(r['tie']['Md'],1.4*r['tie']['w']*r['tie']['L']**2/10,1e-9) and r['nW']>0 and r['tie']['wW']>=0
        assert r['toCol']<=r['ties']+1e-6
        # 3) radye (elastik zemin): denge, döndürülmüş radye
        r=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:3,nb:0,sys:'A11',tem:'radye'}));closeModal(false);doc.yuk=Object.assign({},yukDoc(),{ss:1.2,s1:.35,zs:'ZC',zem:{mode:'qt',v:250,ks:25000}});
          const R=feSolve(anaModel(),yukDoc(),{crack:true}),o=fndOpt({zm:'yay',mom:'auto'}),A=rcAllRaft(R,null,o)[0],e=A.e,mU=um(),P=e.pts.map(p=>[p[0]*mU,p[1]*mU]);
          const F=wkFound(R,P,[1,0],A.H,A.m,o,temKolList(R),gWalls().filter(W=>ptInPoly([(W.a[0]+W.b[0])/2,(W.a[1]+W.b[1])/2],P)),A.h);
          const bal=F.sol.map((S,k)=>{let q=0;for(let i=0;i<S.q.length;i++)q+=S.q[i];let N=0;const c=rcCombos()[k];for(const el of F.mine){const f=temForces(R,el).find(x=>x.n===c.n);N+=f.N;}const g=(c.f&&c.f.G)||1,gQ=(c.f&&c.f.Q)||0;let wl=0;for(const W of gWalls())if(ptInPoly([(W.a[0]+W.b[0])/2,(W.a[1]+W.b[1])/2],P))wl+=(W.w*g+(W.q||0)*gQ)*W.L;return [q,N+wl];});
          // döndürülmüş radye (30°)
          const c0=[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length],a=Math.PI/6,Pr=P.map(p=>[c0[0]+(p[0]-c0[0])*Math.cos(a)-(p[1]-c0[1])*Math.sin(a),c0[1]+(p[0]-c0[0])*Math.sin(a)+(p[1]-c0[1])*Math.cos(a)]);
          const e2=JSON.parse(JSON.stringify(e));e2.pts=Pr.map(p=>[p[0]/mU,p[1]/mU]);const B2=rcRaftFE(R,e2,o,temKolList(R));
          return {ok:A.ok,fe:A.fe,nn:A.nNode,M:A.M,s:A.s,qo:A.qo,qt:A.qt,bal,w:A.w,ang2:B2.ang,nn2:B2.nNode,nc2:B2.nCol,pun:A.pun}})()""")
        print({k:v for k,v in r.items() if k!='bal'}); print('bal',r['bal'][:4])
        assert r['fe'] and r['nn']>100 and all(near(q,N,1e-6) for q,N in r['bal']) and abs(abs(r['ang2'])-30)<1e-6 or abs(abs(r['ang2'])-60)<1e-6
        # 4) ks yoksa rijit + uyarı; veri yoksa zemin denetlenmez
        r=await ev(pg,"""(()=>{doc.yuk.zem={mode:'qt',v:null,ks:null};const R=feSolve(anaModel(),yukDoc(),{crack:true}),A=rcAllRaft(R,null,fndOpt({zm:'yay'}))[0];return {fe:!!A.fe,w:A.w}})()""")
        print(r); assert not r['fe'] and any('Yatak' in x for x in r['w']) and any('Zemin verisi girilmedi' in x for x in r['w'])
        print('errs',errs); assert not errs
asyncio.run(main())
