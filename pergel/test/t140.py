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
        # 1) kirişsiz kat: yük kolonlara düğüm yükü, kayıp yok, denge tam
        r=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:2,nb:0,sys:'A11',tem:'tekil'}));closeModal(false);doc.yuk=Object.assign({},yukDoc(),{ss:1.2,s1:.35,zs:'ZC',duv:{}});
          const k0=doc.bld.k.slice().sort((a,b)=>a.kot-b.kot)[0].id;doc.entities=doc.entities.filter(e=>!(e.st&&e.st.k==='kiris'&&e.st.tip!=='bag'&&e.kat===k0));doc.entities.filter(e=>e.st&&e.st.k==='doseme'&&e.kat===k0&&e.st.zt==null).forEach(e=>{e.st.tip='kirissiz';e.st.b=25;});
          const M=anaModel(),y=yukDoc(),m=um();let A=0,gS=0;for(const e of doc.entities)if(e.st&&e.st.k==='doseme'&&e.kat===k0&&e.st.zt==null){const a=Math.abs(polyA2(e.st.P))*m*m;A+=a;gS+=(25*okVol(e)*m*m*m)+(+y.g||0)*a;}
          const isAr=p=>{const q=doc.entities.find(e=>e.id===p.e);return q&&q.ar;},PG=M.PL.filter(p=>p.pat==='G'&&!isAr(p)).reduce((s,p)=>s+p.P,0),PQ=M.PL.filter(p=>p.pat==='Q'&&!isAr(p)).reduce((s,p)=>s+p.P,0),R=feSolve(M,y,{crack:true});
          return {lost:M.lost,n:M.PL.length,PG,gS,PQ,qA:(+y.q||0)*A,app:R.stat.applied,Rz:R.stat.R.z,T1:R.modes&&R.modes[0]&&R.modes[0].T}})()""")
        print(r); assert r['lost']==0 and r['n']>0 and near(r['PG'],r['gS'],1e-6) and near(r['PQ'],r['qA'],1e-6) and near(r['app'],r['Rz'],1e-6)
        # 2) temele aktarılan işaretli kuvvetler = temForces (N, momentlerin bileşkesi)
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);const R=feSolve(anaModel(),yukDoc(),{crack:true});let dN=0,dM=0;for(const el of temKolList(R)){const a=colBaseG(R,el),b2=temForces(R,el);a.forEach((x,i)=>{dN=Math.max(dN,Math.abs(x.N-b2[i].N));dM=Math.max(dM,Math.abs(Math.hypot(x.Mx,x.My)-Math.hypot(b2[i].M3,b2[i].M2)));});}return {dN,dM}})()""")
        print(r); assert r['dN']<1e-6 and r['dM']<1e-6
        # 3) bodrum perdesi: TBDY 16.11 elle
        r=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:3,nb:1,sys:'A15',tem:'radye'}));closeModal(false);doc.yuk=Object.assign({},yukDoc(),{ss:1.2,s1:.35,zs:'ZC',zem:{bc:'kum',g:18,q:10,su:null}});
          const R=feSolve(anaModel(),yukDoc(),{crack:true}),W=rcAllWall(R,null,{cc:25,pe:8}),s=W.filter(x=>x.soil&&x.soil.w);const x=s[0];return {n:s.length,Hb:bodHb(),SDS:depSp(yukDoc()).SDS,soil:x&&x.soil,t:x&&x.t,w:x&&x.w}})()""")
        print({k:(v if k!='soil' else {kk:vv for kk,vv in v.items() if kk!='bar'}) for k,v in r.items()})
        S=r['soil'];Hb=r['Hb'];pS=.2*(18*Hb+10);pE=pS+.4*r['SDS']*18*Hb;w=max(1.6*pS,pE);M=w*S['l']**2/(10 if S['cont'] else 8)
        assert r['n']>0 and near(S['pS'],pS) and near(S['pE'],pE) and near(S['M'],M)
        # su seviyesi: γd eksik → uyarı
        r=await ev(pg,"""(()=>{doc.yuk.zem.su=1;const R=feSolve(anaModel(),yukDoc(),{crack:true}),W=rcAllWall(R,null,{cc:25,pe:8});return W.flatMap(x=>x.w).filter(m=>/γd/.test(m)).length})()""")
        print('gd uyari',r); assert r>0
        print('errs',errs); assert not errs
asyncio.run(main())
