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
          S.str=S.str||{};S.str.temel={tip:'kazikli',ks:'60/15/4'};katSet(lowKat());strBulk('temel');const mU=um();
          let R=feSolve(anaModel(),yukDoc(),{crack:true});const A0=rcAllPile(R,null,{});
          kzSet({deney:false,mode:'ayri',t:{'Ø60/15':{Qks:1500,Qku:900,Qty:150}}});const A=rcAllPile(R,null,{});
          const g=A[0],cap=g.e,ps=doc.entities.filter(k=>k.st&&k.st.k==='kazik'&&k.st.col===cap.st.col),P=ps.map(k=>[k.c[0]*mU,k.c[1]*mU]);
          const el=R.EL.find(el=>el.f.e&&el.f.e.id===cap.st.col&&el.f.k==='kolon'&&el.f.e.kat===lowKat()),F=colBaseG(R,el),J=[R.M.J[el.f.i-1],R.M.J[el.f.j-1]].sort((a,b)=>a.z-b.z)[0];
          const Wc=25*okVol(cap)*mU**3,Wp=ps.map(k=>25*okVol(k)*mU**3),all=rcCombos(),idx=all.map((c,i)=>c.gq?-1:i).filter(i=>i>=0),cs=idx.map(i=>all[i]);
          const chk=g.rows.map((row,i)=>{const f=F[idx[i]],fD=cs[i].f.D||1,n=P.length,xc=P.reduce((s,p)=>s+p[0],0)/n,yc=P.reduce((s,p)=>s+p[1],0)/n;
            const sR=row.R.reduce((s,v)=>s+v,0),sy=row.R.reduce((s,v,k)=>s+v*(P[k][1]-yc),0),sx=row.R.reduce((s,v,k)=>s+v*(P[k][0]-xc),0);
            return {e1:sR-(f.N+fD*(Wc+Wp.reduce((s,v)=>s+v,0))),e2:sy-((J.y-yc)*f.N-f.Mx),e3:sx-(f.My+(J.x-xc)*f.N),H:row.H-Math.hypot(f.Hx,f.Hy)/n};});
          /* en elverişsiz oran */
          let wu=-1;for(const row of g.rows){for(const v of row.R){const u=v>=0?v/1450:-v/937.5;wu=Math.max(wu,u);}wu=Math.max(wu,row.H/150);}
          kzSet({deney:true,mode:'top',t:{'Ø60/15':{Qktv:3000,Qty:150}}});const C2=kzRes('Ø60/15');
          return {w0:A0[0].w,n:A.length,chk:chk.map(c=>[c.e1,c.e2,c.e3,c.H]),cap:g.cap['Ø60/15'],wu,gu:g.worst.u,ok:g.ok,w:g.w,C2,Pmax:g.Pmax}})()""")
        print(r['chk'][:6])
        assert any('girilmedi' in x for x in r['w0'])
        assert r['n']==12 and max(max(abs(v) for v in c) for c in r['chk'])<1e-6
        c=r['cap']; assert near(c['Qtv'],1500/1.5+900/2) and near(c['Qtc'],1500/1.6) and c['how']=='16.15a'
        assert near(r['gu'],max(r['wu'],r['gu'])) and near(r['wu'],r['gu'],1e-9)
        assert near(r['C2']['Qtv'],3000/1.4) and r['C2']['how']=='16.15b'
        # tek sıra (2 kazık) momenti
        q=await ev(pg,"""(()=>{doc.entities=doc.entities.filter(e=>!(e.st&&(e.st.k==='temel'||e.st.k==='kazik')));S.str.temel={tip:'kazikli',ks:'60/15/2'};strBulk('temel');const R=feSolve(anaModel(),yukDoc(),{crack:true}),A=rcAllPile(R,null,{});return {n:A.length,lost:A.filter(a=>a.w.some(x=>/tek sırada/.test(x))).length}})()""")
        print(q); assert q['n']==12 and q['lost']>0
        # radye altı kazık
        q=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:2,nb:0,sys:'A11',tem:'radye'}));closeModal(false);const r=doc.entities.find(e=>e.st&&e.st.tip==='radye'),mU=um();
          const out=kzRaft(r,{ks:'60/15/0'});strCommit(out);kzSet({t:{'Ø60/15':{Qks:1500,Qku:900,Qty:150}}});const R=feSolve(anaModel(),yukDoc(),{crack:true}),A=rcAllPile(R,null,{});const g=A[0];
          const els=R.EL.filter(el=>(el.f.k==='kolon'||el.f.k==='perde')&&el.f.e&&el.f.e.kat===lowKat()),cs=rcCombos(),ci=cs.findIndex(c=>!c.gq);let N=0;for(const el of els)N+=colBaseG(R,el)[ci].N;
          const W=25*okVol(r)*mU**3+out.reduce((s,k)=>s+25*okVol(k)*mU**3,0),fD=cs[ci].f.D;return {n:A.length,np:g.n,d:g.rows[0].R.reduce((s,v)=>s+v,0)-(N+fD*W),raft:g.raft}})()""")
        print(q); assert q['n']==1 and q['raft'] and abs(q['d'])<1e-6
        # arayüz: Donatı › Temeller
        u=await ev(pg,"""(()=>{showDonati();const b=[...document.querySelectorAll('#modal button')].find(x=>/^Temeller|^Foundations/.test(x.textContent.trim()));b&&b.click();const m=document.querySelector('#modal');const has=!!m.querySelector('[data-kz]');const t=m.innerText;return {has,kaz:/kazıklı radye/.test(t),oran:/oran/.test(t)}})()""")
        print(u); assert u['has'] and u['kaz']
        print('errs',errs); assert not errs
asyncio.run(main())
