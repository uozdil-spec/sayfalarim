import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 390)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        r=await ev(pg,"""(()=>{const h=hkDoc();h.s.bedel=1e6;h.r.kdv=20;h.it=[{poz:'X1',d:'Beton',u:'m3',q:100,p:500}];
          const A=q=>{h.pr=[{no:1,tar:'05.01.2027',q:[q]}];return hkCalc(h,0).A;};const o={a150:A(150),a118:A(118),a125:A(125),a121:A(121)};
          h.s.rev=false;o.off=A(150);h.s.rev=true;h.s.tur='gb';o.gb=A(150);h.s.tur='bf';
          h.pr=[{no:1,tar:'05.01.2027',q:[150]},{no:2,tar:'05.02.2027',q:[150],kesin:true}];const K=hkCalc(h,1);o.X=K.X;o.C=K.C;o.E=K.E;
          h.s.tur='hz';o.Xhz=hkCalc(h,1).X;h.s.tur='bf';h.s.gktar='10.03.2027';h.s.artL=[{tn:'1',tut:250000}];
          S.hkP=1;showHakedis('r');const t1=document.querySelector('#modal').innerText;closeModal(false);showHakedis('s');const t2=document.querySelector('#modal').innerText;const ow=document.querySelector('#modal').scrollWidth-document.querySelector('#modal').clientWidth;closeModal(false);
          const X=hkXlsx(h,1);o.xl=!!X;o.t1=/KESİN HAKEDİŞ/.test(t1)&&/Kesin hesap süreleri/.test(t1)&&/İş eksilişi bedeli/.test(t1)&&/Revize birim fiyat/.test(t1);o.d=t1.match(/teslimi en geç[^\\n]*\\t([0-9.]+)/);
          o.t2=/Ek kesin teminat/.test(t2)&&/15.000,00/.test(t2)&&/yasal artış sınırı aşıldı/.test(t2);o.ow=ow;h.ff={on:true,B:.9,k:{a1:.3,a2:.5,b1:.2},o:{a2:100,b1:50}};h.s.tur='hz';h.s.rev=false;h.pr=[{no:1,tar:'05.01.2027',q:[100],n:{a2:120,b1:60},isf:1000}];const K2=hkCalc(h,0);o.pnH=K2.Pn;o.FH=K2.F;
          h.s.tur='bf';h.ff={on:true,B:.9,k:{a:.4,b6:.6},o:{a:100,b6:100}};h.pr=[{no:1,tar:'05.01.2027',q:[100],n:{a:110,b6:120}}];const K3=hkCalc(h,0);o.pnY=K3.Pn;o.FY=K3.F;o.keys=hkK(h).join(',');return o;})()""")
        print(r)
        assert r['a150']==74625 and r['a118']==59000 and r['a125']==62468.75 and r['a121']==60494.75, r
        assert r['off']==75000 and r['gb']==75000
        assert abs(r['X']-(800000-74625)*.05)<.005 and r['Xhz']==0
        assert abs(r['C']-(74625+r['X']))<.005 and abs(r['E']-r['X'])<.005
        assert r['t1'] and r['t2'] and r['ow']<=2 and r['xl']
        assert r['d'] and r['d'][1]=='06.09.2027', r['d']
        assert abs(r['pnH']-1.14)<1e-12 and abs(r['FH']-(round(50000*.9*.14,2)+1000))<.005, r
        assert abs(r['pnY']-(.4*1.1+.6*1.2))<1e-12 and abs(r['FY']-round(50000*.9*(r['pnY']-1),2))<.005 and r['keys']=='a,b1,b2,b3,b4,b5,b6,c'
        print('errs',errs); assert not errs
asyncio.run(main())
