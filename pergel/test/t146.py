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
          const B=bldDoc(),low=B.k.slice().sort((a,c)=>a.kot-c.kot)[0],mU=um(),k1=low.id;katSet(k1);
          const tie=()=>doc.entities.filter(e=>e.st&&e.st.k!=='kazik'&&!(e.st.k==='temel')).reduce((s,e)=>s+strNet(e).net,0)*mU**3,tie0=tie();const F0=insQ(doc.entities.filter(e=>e.st));const kal0=(F0.find(r=>/Kalıp \\(temel/.test(r.type))||{area:0}).area;
          S.str=S.str||{};S.str.temel={tip:'kazikli',ks:'60/15/4',kzT:'daire',kzS:'',kzH:''};const n0=doc.entities.length;strBulk('temel');
          const caps=doc.entities.filter(e=>e.st&&e.st.k==='temel'&&e.st.tip==='kazikli'),piles=doc.entities.filter(e=>e.st&&e.st.k==='kazik');
          const c0=caps[0],col=doc.entities.find(q=>q.id===c0.st.col),ps=piles.filter(q=>q.st.col===col.id);
          const pv=okVol(ps[0])*mU**3,cv=okVol(c0)*mU**3;const Q=insQ(doc.entities.filter(e=>e.st));const con=Q.filter(r=>/beton|concrete/i.test(r.type)).reduce((s,r)=>s+r.vol,0);
          const kal=(Q.find(r=>/Kalıp \\(temel/.test(r.type))||{area:0}).area,tie1=tie(),kalNP=(insQ(doc.entities.filter(e=>e.st&&e.st.k!=='kazik')).find(r=>/Kalıp \\(temel/.test(r.type))||{area:0}).area;
          const d=[];for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++)d.push(Math.hypot(ps[i].c[0]-ps[j].c[0],ps[i].c[1]-ps[j].c[1])*mU);
          const top=(ps[0].c[2]+ps[0].h)*mU,capBot=c0.p[2]*mU,capTop=(c0.p[2]+c0.sz)*mU;
          const ad=ps.map(q=>q.ad),rk=regCheck(ps[0]).length;
          const pf=planFoot(ps[0]).length;
          const R=feSolve(anaModel(),yukDoc(),{crack:true});
          /* 2 kazık: başlık kolonun uzun kenarı yönünde */
          doc.entities=doc.entities.filter(e=>!(e.st&&(e.st.k==='temel'||e.st.k==='kazik')));S.str.temel={tip:'kazikli',ks:'30/12/2',kzT:'daire'};sel.clear();sel.add(col.id);strBulk('temel');
          const c2=doc.entities.find(e=>e.st&&e.st.tip==='kazikli'),p2=doc.entities.filter(e=>e.st&&e.st.k==='kazik'),w2=regCheck(p2[0]);
          /* 3 kazık */
          doc.entities=doc.entities.filter(e=>!(e.st&&(e.st.k==='temel'||e.st.k==='kazik')));S.str.temel={tip:'kazikli',ks:'50/10/3',kzT:'kare'};strBulk('temel');const p3=doc.entities.filter(e=>e.st&&e.st.k==='kazik');
          const d3=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)d3.push(Math.hypot(p3[i].p[0]-p3[j].p[0],p3[i].p[1]-p3[j].p[1])*mU);const v3=okVol(p3[0])*mU**3,c3=doc.entities.find(e=>e.st&&e.st.tip==='kazikli');
          const cen=[p3.reduce((s,q)=>s+q.p[0],0)/3,p3.reduce((s,q)=>s+q.p[1],0)/3],cn=colNode(col);
          /* kaydet-aç */
          const js=JSON.stringify(cleanDoc(doc));loadDoc(JSON.parse(js));const kz2=doc.entities.find(e=>e.st&&e.st.tip==='kazikli').st.kz;
          return {tie0,tie1,kalNP,nCap:caps.length,nPile:piles.length,pv,cv,cap:[c0.sx*mU,c0.sy*mU,c0.sz*mU],d:d.sort((a,b)=>a-b),top,capBot,capTop,lowKot:low.kot,ad:ad.slice(0,2),rk,pf,con,kal0,kal,
            app:R.stat&&R.stat.applied,c2:[c2.sx*mU,c2.sy*mU,c2.rot],col:[col.sx*mU,col.sy*mU,col.rot||0],w2:w2.length,d3,v3,c3:[c3.sx*mU,c3.sy*mU],cen:[cen[0]-col.p[0],cen[1]-col.p[1]].map(v=>v*mU),kz2,F0con:F0.filter(r=>/beton|concrete/i.test(r.type)).reduce((s,r)=>s+r.vol,0)}})()""")
        print({k:v for k,v in r.items() if k not in ('d',)})
        assert r['nCap']==12 and r['nPile']==48
        assert near(r['pv'],math.pi*.3**2*15,1e-9) and near(r['cv'],3*3*1.2,1e-9)
        assert all(near(x,3,1e-9) for x in r['cap'][:2]) and near(r['cap'][2],1.2)
        assert near(r['d'][0],1.8,1e-9) and near(r['d'][-1],1.8*math.sqrt(2),1e-9)
        assert near(r['top'],r['capBot'],1e-9) and near(r['capTop'],r['lowKot'],1e-9)
        assert r['rk']==0 and r['pf']==16
        assert near(r['con']-r['F0con']-(r['tie1']-r['tie0']),12*(3*3*1.2)+48*math.pi*.09*15,1e-7)
        assert near(r['kal'],r['kalNP'],1e-9), (r['kal'],r['kalNP'])
        # 2 kazık Ø30: s=90, e=30 → uzun kenar 150, kısa 60; kolon 40x60 → uzun y yönünde (rot 90)
        L2=sorted(r['c2'][:2]); assert near(L2[0],.6) and near(L2[1],1.5) and abs((r['c2'][2]-r['col'][2])%180-90)<1e-9
        assert r['w2']==1
        assert all(near(x,1.5,1e-9) for x in r['d3']) and near(r['v3'],.25*10,1e-9)
        assert near(r['c3'][0],1.5+1.0,1e-9) and near(r['c3'][1],1.5*math.sqrt(3)/2+1.0,1e-9) or near(r['c3'][1],1.5+1.0,1e-9)
        assert r['kz2']['n']==3
        # radye altı
        q=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:2,nb:0,sys:'A11',tem:'radye'}));closeModal(false);const r=doc.entities.find(e=>e.st&&e.st.tip==='radye'),mU=um();
          const xs=r.pts.map(p=>p[0]),ys=r.pts.map(p=>p[1]);r.holes=[[[xs[0]+300,ys[0]+300],[xs[0]+500,ys[0]+300],[xs[0]+500,ys[0]+500],[xs[0]+300,ys[0]+500]].map(p=>[Math.min(...xs)+(p[0]-xs[0]),Math.min(...ys)+(p[1]-ys[0])])];memRebuild&&0;
          const out=kzRaft(r,{ks:'60/15/0',kzT:'daire'});strCommit(out);const P=out.map(k=>[k.c[0],k.c[1]]),W=(Math.max(...xs)-Math.min(...xs))*mU,H=(Math.max(...ys)-Math.min(...ys))*mU;
          const inH=P.filter(p=>ptInPoly(p,r.holes[0])).length,minE=Math.min(...P.map(p=>Math.min(p[0]-Math.min(...xs),Math.max(...xs)-p[0],p[1]-Math.min(...ys),Math.max(...ys)-p[1])))*mU;
          const topOk=out.every(k=>Math.abs((k.c[2]+k.h)-r.z)<1e-9);return {n:out.length,W,H,inH,minE,topOk,nx:Math.floor((W-1.2)/1.8+1e-9)+1,ny:Math.floor((H-1.2)/1.8+1e-9)+1}})()""")
        print(q)
        assert q['inH']==0 and q['minE']>=0.6-1e-9 and q['topOk'] and q['n']<=q['nx']*q['ny'] and q['n']>=q['nx']*q['ny']-4
        print('errs',errs); assert not errs
asyncio.run(main())
