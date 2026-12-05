import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for W in (1360,390):
            pg, errs = await setup(b, W)
            for i in range(40):
                if await ev(pg,'!!OK'):break
                await pg.wait_for_timeout(500)
            await ev(pg,"(()=>{insSample1(true);return 1})()");await pg.wait_for_timeout(1500)
            r=await ev(pg,"""(()=>{closeModal(false);const o={};o.n=Object.keys(YON.ts498.bolge).length;o.b=karBolge('Erzurum','Palandöken');o.sk=[skOf(1,100),skOf(8,650),skOf(9,1200),skOf(9,1600)];
              const y=yukDoc();y.q=2;y.qc='';const M0=anaModel();o.Q0=M0.W.Q;
              y.krU='';y.krIl='Erzurum';y.krIlce='Palandöken';y.krH='1900';y.krA='10';const rc=roofCalc(y);o.rc=rc;
              y.qc=rc.qc;const M1=anaModel();o.Q1=M1.W.Q;
              const B=bldDoc(),top=B.k.reduce((a,k)=>k.kot>a.kot?k:a,B.k[0]);let At=0,Aa=0;const m=um();for(const e of doc.entities){if(!(e.st&&e.st.k==='doseme'&&(e.st.P||e.pts))||e.st.zt!=null)continue;const A=Math.abs(polyA2(e.st.P||e.pts))*m*m;Aa+=A;if(e.kat===top.id)At+=A;}o.At=At;o.Aa=Aa;
              showAna();const md=document.querySelector('#modal');o.ui=!!md.querySelector('#anQt')&&!!md.querySelector('#anKi')&&/Kar bölgesi/.test(md.innerText);o.ow=md.scrollWidth-md.clientWidth;
              const qt=md.querySelector('#anQt');qt.value='4';qt.onchange();o.qAfter=yukDoc().q;closeModal(false);
              istSetD({g:null,phi:null});showIst();const z=document.querySelector('#isZt');z.value='1:4';z.onchange({target:z});o.ist=[istDoc().g,istDoc().phi];o.ow2=document.querySelector('#modal').scrollWidth-document.querySelector('#modal').clientWidth;closeModal(false);return o;})()""")
            print(W,r)
            assert r['n']==81 and r['b']==8 and r['sk'][:2]==[.75,1.1] and abs(r['sk'][2]-1.76)<1e-9 and abs(r['sk'][3]-1.84)<1e-9
            rc=r['rc'];assert rc['b']==8 and abs(rc['Sk']-1.5*1.15)<1e-9 and abs(rc['S']-.8*1.5*1.15)<1e-9 and rc['qu'] is None and abs(rc['qc']-1.38)<1e-9
            assert abs(r['Q1']-(r['Q0']+(1.38-2)*r['At']))<1e-6, (r['Q1'],r['Q0'],r['At'])
            assert r['ui'] and r['ow']<=2 and r['qAfter']==3.5 and r['ist']==[18,35] and r['ow2']<=2
            print('errs',errs); assert not errs
asyncio.run(main())
