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
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);
          doc.entities=doc.entities.filter(e=>!(e.st&&e.st.k==='kiris'&&e.st.zt==null));for(const e of doc.entities)if(e.st&&e.st.k==='doseme'&&e.st.zt==null){e.st.tip='kirissiz';e.st.b=25;}strRefresh();
          const mU=um(),k1=bldDoc().k.slice().sort((a,c)=>a.kot-c.kot)[0].id,cols=doc.entities.filter(q=>q.st&&q.st.k==='kolon'&&q.kat===k1&&flatAt(q).length);
          const R0=feSolve(anaModel(),yukDoc(),{crack:true}),Z0=rcAllFlat(R0,null,RCDEF).filter(x=>x.kind==='zim'),M0=anaModel();
          pushUndo();const out=capPlace(cols,{tip:'ikisi'});strRefresh(k1);
          const M1=anaModel(),R1=feSolve(M1,yukDoc(),{crack:true}),F1=rcAllFlat(R1,null,RCDEF),Z1=F1.filter(x=>x.kind==='zim');
          const res=[];for(const c of cols){const cp=capOf(c),Fc=planFoot(c),B=bbOf(Fc),S0=flatAt(c),zs=Math.min(...S0.map(s=>slZ(s)[0]));
            const tb=cp.tb,bs=cp.bs,tbb=tb.st.bb,bbb=bs.st.bb,vt=okVol(tb),vb=okVol(bs);
            const z=(()=>{const h=occShape(bs),bx=OK.getBoundingBox(h);return [bx.zmin,bx.zmax];})(),zt=(()=>{const h=occShape(tb),bx=OK.getBoundingBox(h);return [bx.zmin,bx.zmax];})();
            const zr=Z1.find(x=>x.e.id===c.id),z0=Z0.find(x=>x.e.id===c.id);
            res.push({ad:c.ad,B,tbb,bbb,vt,vb,t:tb.st.t,ax:tb.st.ax,ay:tb.st.ay,c:bs.st.c,zs,z,zt,typ:zr&&zr.typ,secs:zr&&zr.secs.map(s=>({k:s.k,d:s.d,r:s.Vpd/s.Vpr})),r0:z0&&z0.Vpd/z0.Vpr,r1:zr&&zr.Vpd/zr.Vpr,d0:z0&&z0.d});}
          const fl=F1.filter(x=>x.kind==='kirissiz');
          const app=R1.stat?R1.stat.applied:null;
          const tot=doc.entities.filter(e=>e.st&&e.st.k==='tabla').reduce((s,e)=>s+okVol(e),0);const qc=insQ(doc.entities.filter(e=>e.st&&e.kat===k1&&e.st.k==='tabla')).find(r=>/beton|concrete/i.test(r.type));
          const tos=fl.flatMap(f=>['u','v'].flatMap(k=>f.bars[k].t.map(x=>x.to)));
          const nE=doc.entities.length;undo();const nU=doc.entities.filter(e=>e.st&&e.st.k==='tabla').length;
          return {mU,n:out.length,nc:cols.length,res,dG:M1.W.G-M0.W.G,tot,qc:qc&&qc.vol,tos,nU,ln:fl.map(f=>[f.dir.u.ln,f.dir.u.l1,f.c[0]]),
            Rz:R1.stat&&R1.stat.Rz, err:null}})()""")
        mU=r['mU']; print(r['n'],r['nc'],r['dG'],r['tot']*mU**3*25, r['tos'][:8], r['nU'])
        assert r['n']==2*r['nc'] and r['nU']==0
        assert near(r['dG'],25*r['tot']*mU**3,1e-9)
        assert near(r['qc'],r['tot']*mU**3,1e-9)
        cm=lambda v: v*mU*100
        for x in r['res']:
            B=x['B']; a=(B[2]-B[0]); bb=(B[3]-B[1])
            # tabla: kutu − kolon
            T=x['tbb']; t=x['t']/100/mU
            assert near(x['vt'],((T[2]-T[0])*(T[3]-T[1])-a*bb)*t,1e-7), ('tabla',x['ad'])
            assert near(x['zt'][1],x['zs'],1e-9) and near(x['zt'][0],x['zs']-t,1e-9)
            assert x['t']==15
            # başlık: üst kotu tabla altı; hacim prizmatoid − kolon
            c=x['c']/100/mU; Bb=x['bbb']
            assert near(x['z'][1],x['zs']-t,1e-9) and near(x['z'][0],x['zs']-t-c,1e-9)
            # kesilmemiş yönlerde 45°: alt = kolon, üst = bb; prizmatoid (kenarlar ayrı ayrı kesik olabilir)
            ex=[B[0]-Bb[0],Bb[2]-B[2],B[1]-Bb[1],Bb[3]-B[3]]   # üstte kolon yüzünden çıkıntılar
            full=[abs(e-c)<1e-9 for e in ex]
            bot=[0 if f else e for f,e in zip(full,ex)]  # altta: tam 45° ise 0, kesikse (döşeme kenarı) sabit çıkıntı
            A1=(a+bot[0]+bot[1])*(bb+bot[2]+bot[3]); A2=(Bb[2]-Bb[0])*(Bb[3]-Bb[1]); Am=(a+(bot[0]+ex[0])/2+(bot[1]+ex[1])/2)*(bb+(bot[2]+ex[2])/2+(bot[3]+ex[3])/2)
            V=c/6*(A1+A2+4*Am)-a*bb*c
            assert near(x['vb'],V,1e-6),('baslik',x['ad'],x['vb'],V)
            ks=[s['k'] for s in x['secs']]; assert ks==['bas','tab'], ks
            assert near(x['secs'][0]['d'],x['d0']+150) and near(x['secs'][1]['d'],x['d0'])
            assert x['r1']<=x['r0']+1e-9, (x['ad'],x['r0'],x['r1'])
        print([ (x['ad'],x['typ'],round(x['r0'],2),round(x['r1'],2)) for x in r['res']])
        assert 150 in r['tos']
        print(r['ln'][:3])
        q=await ev(pg,"""(()=>{const ks=bldDoc().k.slice().sort((a,c)=>a.kot-c.kot),k1=ks[0].id,k2=ks[1].id,c=doc.entities.find(q=>q.st&&q.st.k==='kolon'&&q.kat===k1&&flatAt(q).length);capPlace([c],{tip:'tabla'});const e=capOf(c).tb,z1=OK.getBoundingBox(occShape(e)).zmax;
          const cl=cloneEnt(e);delete cl.id;cl.kat=k2;cl.ad=strName('tabla',k2);addEnt(cl);strRefresh(k2);const c2=doc.entities.find(q=>q.id===cl.st.col),z2=OK.getBoundingBox(occShape(cl)).zmax;
          return {k2ok:c2&&c2.kat===k2,dz:(z2-z1)*um(),h:ks[1].kot-ks[0].kot}})()""")
        print(q); assert q['k2ok'] and near(q['dz'],q['h'],1e-9)
        print('errs',errs); assert not errs
asyncio.run(main())
