# t160: geometri doğruluk matrisi — hacim/alan analitik formülle; Boolean, delik, yuvarlatma/pah, dönüşümler; STEP yaz-oku
import asyncio, sys, json, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
JS = r"""(async()=>{const k=OK,pi=Math.PI,R={};doc.entities=[];const L0=doc.layers[0].id;
 const V=e=>k.getVolume(occShape(e)),A=e=>k.getSurfaceArea(occShape(e)),add=e=>{e.l=L0;addEnt(e);return e;};
 const box=(x,y,z,sx,sy,sz,rot)=>({t:'box',l:L0,p:[x,y,z],sx,sy,sz,rot:rot||0});
 const B=box(0,0,0,2,3,4);R.box=[V(B),24,A(B),52];
 const C={t:'cyl',l:L0,c:[0,0,0],r:1,h:2};R.cyl=[V(C),2*pi,A(C),6*pi];
 const K={t:'cone',l:L0,c:[0,0,0],r:1,h:3};R.cone=[V(K),pi,A(K),pi+pi*Math.sqrt(10)];
 const Sp={t:'sphere',l:L0,c:[0,0,0],r:1.5};R.sphere=[V(Sp),4/3*pi*3.375,A(Sp),4*pi*2.25];
 const Lx={t:'extrude',l:L0,pts:[[0,0],[4,0],[4,1],[1,1],[1,3],[0,3]],z:0,h:2.5};R.extL=[V(Lx),6*2.5,null,null];
 const Hx={t:'extrude',l:L0,pts:[[0,0],[4,0],[4,4],[0,4]],z:0,h:1,holes:[[[1,1],[2,1],[2,2],[1,2]]]};R.hole=[V(Hx),15,A(Hx),2*15+16+4];
 const Rb=box(1,1,0,2,3,4,30);R.boxRot=[V(Rb),24,A(Rb),52];
 /* Boolean (uygulamanın kendi yolu: boolRun → OpenCascade) */
 let a=add(box(0,0,0,2,2,2)),b=add(box(1,0,0,2,2,2));let u=boolRun('u',a,[b]);R.union=[V(u),12,A(u),2*(3*2+3*2+2*2)];
 a=add(box(0,0,0,2,2,2));b=add({t:'cyl',l:L0,c:[0,0,-1],r:.5,h:4});u=boolRun('s',a,[b]);R.cut=[V(u),8-pi*.25*2,A(u),24-2*pi*.25+2*pi*.5*2];
 a=add(box(0,0,0,2,2,2));b=add(box(1,0,0,2,2,2));u=boolRun('i',a,[b]);R.inter=[V(u),4,A(u),2*(1*2+1*2+2*2)];
 /* yuvarlatma / pah: 4 düşey kenar */
 const vert=h=>k.getSubShapes(h,'edge').filter(E=>{const b=k.getBoundingBox(E);return Math.abs(b.xmax-b.xmin)<1e-9&&Math.abs(b.ymax-b.ymin)<1e-9&&b.zmax-b.zmin>1e-6;});
 {const h=occShape(box(0,0,0,2,3,4)),r=.3,f=k.fillet(h,vert(h),r);R.fillet=[k.getVolume(f),24-4*(1-pi/4)*r*r*4,k.getSurfaceArea(f),52-4*2*r*4-8*(1-pi/4)*r*r+4*(pi*r/2)*4];}
 {const h=occShape(box(0,0,0,2,3,4)),c=.3,f=k.chamfer(h,vert(h),c);R.chamfer=[k.getVolume(f),24-4*c*c/2*4,k.getSurfaceArea(f),52-4*2*c*4-8*c*c/2+4*c*Math.SQRT2*4];}
 /* dönüşümler (xfEnt): taşı, döndür, aynala, ölçekle — hacim ve konum */
 const T=add(box(0,0,0,2,3,4));const v0=V(T);
 xfEnt(T,{k:'m',d:[5,-2,1]});const bm=k.getBoundingBox(occShape(T));R.move=[V(T),v0,bm.xmin,4];
 xfEnt(T,{k:'r',b:[5,-2],a:90});const br=k.getBoundingBox(occShape(T));R.rot=[V(T),v0,br.xmax-br.xmin,3];
 xfEnt(T,{k:'f',a:[0,0],b:[0,1]});const bf=k.getBoundingBox(occShape(T));R.mirror=[V(T),v0,bf.xmax,-bm.xmin+0 /*yaklaşık değil: aşağıda*/];R.mirror[3]=-(br.xmin);
 xfEnt(T,{k:'s',b:[0,0,0],f:2});R.scale=[V(T),8*v0,null,null];
 const Cy=add({t:'cyl',l:L0,c:[1,1,0],r:1,h:2});xfEnt(Cy,{k:'s',b:[0,0,0],f:.5});R.cylScale=[V(Cy),2*pi/8,Cy.c[0],.5];
 /* STEP: uygulamanın exportSTEP'i → metni yakala → geri oku */
 doc.entities=[];const P=[box(0,0,0,2,3,4),{t:'cyl',l:L0,c:[5,0,0],r:1,h:2},{t:'sphere',l:L0,c:[-5,0,2],r:1},{t:'extrude',l:L0,pts:[[0,6],[4,6],[4,10],[0,10]],z:0,h:1,holes:[[[1,7],[2,7],[2,8],[1,8]]]}];
 P.forEach(add);const vsum=P.reduce((s,e)=>s+V(e),0);let txt=null;const sf=saveFile;saveFile=(n,t)=>{txt=t;return Promise.resolve();};try{exportSTEP();}finally{saveFile=sf;}
 const sc=um()*1000,h=k.importStep(txt),SL=k.getSubShapes(h,'solid');R.step=[SL.reduce((s,x)=>s+k.getVolume(x),0)/sc**3,vsum,SL.length,P.length];
 R.stepRound=[SL.map(x=>k.getSurfaceArea(x)).reduce((a,b)=>a+b,0)/sc**2,P.reduce((s,e)=>s+A(e),0),null,null];
 return R;})()"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        R = await ev(pg, JS)
        bad=[]
        for k,(v,ve,a,ae) in R.items():
            okv=abs(v-ve)<=1e-7*max(1,abs(ve)); oka=a is None or abs(a-ae)<=1e-6*max(1,abs(ae))
            print(f"{k:10s} {v:.9f} vs {ve:.9f} {'OK' if okv else 'XX'}   {'' if a is None else f'{a:.6f} vs {ae:.6f} '+('OK' if oka else 'XX')}")
            if not(okv and oka): bad.append(k)
        print('errs',errs)
        assert not bad, bad
        assert not errs, errs
        await b.close()
asyncio.run(main())
