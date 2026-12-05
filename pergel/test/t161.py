# t161: DXF yaz-oku: çizgi/daire/yay/çoklu çizgi/yazı konum-ölçü aynı; inşaat aksları (axg) DXF'e çıkıyor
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
        r=await ev(pg,r"""(()=>{doc.entities=[];const L0=doc.layers[0].id;const A=e=>{e.l=L0;addEnt(e);};
          A({t:'line',p1:[1.25,2.5,0],p2:[7.75,-3.125,0]});A({t:'circle',c:[3,4,0],r:2.5});A({t:'arc',c:[-2,1,0],r:1.5,a1:30,a2:150});
          A({t:'poly',pts:[[0,0,0],[4,0,0],[4,3,0],[0,3,0]],closed:true});A({t:'text',p:[2,2,0],h:.25,text:'Çğış Aks-1',al:'l',rot:0});
          const P=parseDXF(dxfString()),by=t=>P.ents.filter(e=>e.type===t);
          return {units:doc.units,ucm:ucm(),line:by('LINE').map(e=>[e.p1,e.p2]),circ:by('CIRCLE').map(e=>[e.c,e.r]),arc:by('ARC').map(e=>[e.c,e.r,e.a1,e.a2]),
            poly:P.ents.filter(e=>/POLY/.test(e.type)).map(e=>e.pts),text:by('TEXT').map(e=>[e.p||e.pts,e.text||e.t||e.str,e.h])};})()""")
        print(json.dumps(r,ensure_ascii=False)[:1500])
        L=r['line'][0]; sc=L[1][0]/7.75
        near=lambda a,b:abs(a-b)<1e-6*max(1,abs(b))
        assert near(L[0][0],1.25*sc) and near(L[0][1],2.5*sc) and near(L[1][1],-3.125*sc), L
        c=r['circ'][0]; assert near(c[0][0],3*sc) and near(c[0][1],4*sc) and near(c[1],2.5*sc), c
        a=r['arc'][0]; assert near(a[1],1.5*sc) and near(a[2],30) and near(a[3],150), a
        pl=r['poly'][0]; assert len(pl)>=4 and near(pl[2][0],4*sc) and near(pl[2][1],3*sc), pl
        assert len(r['text'])==1, r['text']
        # akslar
        q=await ev(pg,r"""(()=>{doc.entities=[];insSample1(true);closeModal&&closeModal(false);const P=parseDXF(dxfString());
          const g=doc.entities.find(e=>e.t==='axg'),pp=axPos(g);return {nx:pp.X.length,ny:pp.Y.length,dd:P.ents.filter(e=>e.type==='LINE'&&/Aks/.test(e.layer)&&/DASHDOT/i.test(e.lt||'')).length,ci:P.ents.filter(e=>e.type==='CIRCLE'&&/Aks/.test(e.layer)).length,ln:P.ents.filter(e=>e.type==='LINE'&&/Aks/.test(e.layer)).length,tx:P.ents.filter(e=>e.type==='TEXT'&&/Aks/.test(e.layer)).length,nax:doc.entities.filter(e=>e.t==='axg').length};})()""")
        print(q); assert q['nax']>=1 and q['ln']>0 and q['tx']>0, q
        assert q['dd']==q['nx']+q['ny'] and q['ci']==2*(q['nx']+q['ny']) and q['ln']<100, q
        print('scale',sc,'errs',errs); assert not errs, errs
        await b.close()
asyncio.run(main())
