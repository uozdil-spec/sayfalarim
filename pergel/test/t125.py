import asyncio, sys, json, math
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
        # --- 1) kesit formülleri: elle (Python) hesapla ile karşılaştır
        fck,fyk,b_,d_=30,420,300,560
        fcd=fck/1.5; fyd=fyk/1.15; k1=.85-.006*(fck-25); q=.85*fcd*b_
        r=await ev(pg,"(()=>{const m=rcMat('C30','B420C');const f=rcFlex(m,300,560,50,250);const f2=rcFlex(m,300,560,50,600);return {m,f,f2,Mr:rcMr(m,300,560,50,f.As,0),Mr2:rcMr(m,300,560,50,f2.As,f2.Asc)}})()")
        a=d_-math.sqrt(d_*d_-2*250e6/q); As=q*a/fyd
        print('k1',r['m']['k1'],k1,'fyd',r['m']['fyd'],fyd)
        assert near(r['m']['k1'],k1) and near(r['m']['fyd'],fyd)
        print('As tek',r['f']['As'],As, 'dbl',r['f']['dbl'])
        assert near(r['f']['As'],As,1e-9) and not r['f']['dbl']
        assert near(r['Mr'],250,1e-6), r['Mr']
        assert r['f2']['dbl'] and r['f2']['Asc']>0
        print('cift',r['f2'],'Mr',r['Mr2']); assert near(r['Mr2'],600,2e-3), r['Mr2']
        # rmin
        fctd=.35*math.sqrt(fck)/1.5
        assert near(r['m']['rmin'],.8*fctd/fyd,1e-9)
        # kesme
        s=await ev(pg,"(()=>{const m=rcMat('C30','B420C');return rcStir(m,300,560,250,false,1e9,25,16)})()")
        Vcr=.65*fctd*300*560; Vc=.8*Vcr; req=max((250e3-Vc)/(fyd*560), .3*fctd/fyd*300)
        legs=2; A=legs*math.pi*64/4; sexp=math.floor(min(A/req,.5*560)/5)*5
        print('etriye',s['ph'],s['s'],'beklenen s',sexp,'req',req,s['req'])
        assert s['ph']==8 and s['s']==sexp and near(s['req'],req,1e-9)
        assert near(s['Vcr']*1e3,Vcr,1e-9)
        # --- 2) örnek bina uçtan uca
        await ev(pg,"insSample1&&insSample1(true)"); await pg.wait_for_timeout(1500)
        out=await ev(pg,"""(()=>{const y=yukDoc(),R=feSolve(anaModel(),y,{crack:true}),res=rcAll(R,null,{cc:25,pe:8});
          return {n:res.length,ok:res.filter(r=>r.ok).length,w:res.map(r=>r.w.length),first:res.slice(0,2).map(r=>({ad:r.ad,b:r.b,h:r.h,L:r.L,ln:r.ln,mom:r.mom,tL:r.topL&&[r.topL.n,r.topL.ph,r.topL.As],tR:r.topR&&[r.topR.n,r.topR.ph],bot:r.bot&&[r.bot.n,r.bot.ph,r.bot.lay],Mr:r.Mr,Ve:r.Ve,Vdy:r.Vdy,sar:r.sar,ort:r.ort,Vc0:r.Vc0,dts:r.dts,msg:r.w})),
          chk:res.filter(r=>r.ok).map(r=>[r.Mr.tL>=r.mom.negL-.01,r.Mr.tR>=r.mom.negR-.01,r.Mr.bL>=r.mom.posL-.01,r.Mr.bR>=r.mom.posR-.01,r.Mr.bL>=r.mom.posS-.01||r.Mr.bR>=r.mom.posS-.01,!r.sar.fail&&r.sar.Vr>=r.Ve.max-.01])}})()""")
        print(json.dumps(out['first'],ensure_ascii=False)[:1800])
        print('n',out['n'],'ok',out['ok'],'uyarı sayıları',sorted(set(out['w'])))
        bad=[c for c in out['chk'] if not all(c)]
        print('kapasite>=talep dışı:',len(bad),bad[:3])
        assert out['n']>0 and out['ok']==out['n']
        # --- 3) arayüz: bilgisayar
        await ev(pg,"setTool('donati')"); await pg.wait_for_timeout(1500)
        print('modal',await ev(pg,"!!$('#modal')&&$('#modal').innerText.slice(0,200)"))
        rows=await ev(pg,"document.querySelectorAll('#modal .ckR').length"); print('satır',rows)
        await ev(pg,"closeModal(false)")
        print('errs',errs[:5])
        # --- 4) telefon 390
        pg2,errs2=await setup(b,390)
        for i in range(40):
            if await ev(pg2,'!!OK'):break
            await pg2.wait_for_timeout(500)
        await ev(pg2,"insSample1&&insSample1(true)"); await pg2.wait_for_timeout(1500)
        await ev(pg2,"setTool('donati')"); await pg2.wait_for_timeout(1500)
        ov=await ev(pg2,"(()=>{const m=$('#modal');const r=m.getBoundingClientRect();return {w:r.width,l:r.left,sw:m.scrollWidth,cw:m.clientWidth}})()")
        print('telefon',ov); await pg2.screenshot(path='/home/claude/work/donati390.png')
        print('errs2',errs2[:5])
        await b.close()
asyncio.run(main())
