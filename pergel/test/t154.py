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
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);doc.entities=[];const mU=um();
          S.ar=S.ar||{};S.ar.istinat={tip:'T',H:4,tu:.25,ta:.4,b1:.8,b2:1.6,hf:.4,dd:0,sd:1};
          const e=istMake([0,0],[10/mU,0],istSet());commit([e]);const v=okVol(e)*mU**3;
          istSetD({g:18,phi:30,qt:300,q:0,beta:0,r:1,tb:.6,gd:1.3});const R=istCalc(istSet(),istDoc());
          const Q=insQ(doc.entities);const rows=[...Q.values?Q.values():Q].map?null:null;
          const sp=depSp(yukDoc());const L=e.ar.L;
          const sug=istSug('T',5),sugL=istSug('L',5),sugA=istSug('ag',5),eA=istMake([0,5/mU],[4/mU,5/mU],sugA),vA=okVol(eA)*mU**3;
          return {v,L,R:{kh:R.kh,kv:R.kv,cs:R.cs.map(x=>({nm:x.nm,ov:x.ov,slide:x.slide,okO:x.okO,okS:x.okS,okB:x.okB,c:{Ks:x.c.Ks,Kt:x.c.Kt,Pt:x.c.Pt,N:x.c.N,Mr:x.c.Mr,Mo:x.c.Mo,H:x.c.H,e:x.c.e,smax:x.c.sig.max,Rpk:x.c.Rpk},cd:{e:x.cd.e,smax:x.cd.sig.max}})),rc:R.rc&&{Ms:R.rc.Ms,st:R.rc.st,Mh:R.rc.Mh,Mt:R.rc.Mt},w:R.w,ok:R.ok},SDS:sp&&sp.SDS,sugA,vA,q:JSON.stringify([...insQ(doc.entities)].map?0:0)};})()""")
        cs=r['R']['cs'];s0=cs[0]['c'];print(cs[0]);print(r['R']['rc'],r['R']['w'])
        # kesit alanı elle: taban 2.8*.4 + gövde (0.25+0.4)/2*3.6
        A=2.8*.4+(.25+.4)/2*3.6; assert near(r['v'],A*10,1e-6), (r['v'],A*10)
        phi=math.radians(30); Ka=math.tan(math.pi/4-phi/2)**2; assert near(s0['Ks'],Ka,1e-9)
        g=18;H=4;P=.5*Ka*g*H*H; assert near(s0['H'],P,1e-9) and near(s0['Pt'],P,1e-9)
        # ağırlıklar ve devirme (ön uç x=-0.8)
        Wb=25*2.8*.4; xb=-.8+1.4
        # gövde trapez: ön yüz düşey u=0, arka (0.4,0.4)->(0.25,4): dikdörtgen .25 + üçgen .15
        Wr=25*.25*3.6; xr=.125; Wt=25*.5*.15*3.6; xt=.25+.15/3
        Ws=g*(1.6*3.6+.5*.15*3.6); xs=(1.6*3.6*(.4+.8)+.5*.15*3.6*(.25+.1))/(1.6*3.6+.5*.15*3.6)
        N=Wb+Wr+Wt+Ws; Mr=Wb*(xb+.8)+Wr*(xr+.8)+Wt*(xt+.8)+Ws*(xs+.8); Mo=P*H/3
        assert near(s0['N'],N,1e-9) and near(s0['Mr'],Mr,1e-9) and near(s0['Mo'],Mo,1e-9),(s0,N,Mr,Mo)
        assert near(cs[0]['ov'],Mr/Mo/1.3,1e-9)
        Kp=math.tan(math.pi/4+phi/2)**2; Rpk=.5*Kp*g*.4**2; assert near(s0['Rpk'],Rpk,1e-9)
        assert near(cs[0]['slide'],(N*.6/1.1+.3*Rpk/1.4)/P,1e-9)
        e=2.8/2-(Mr-Mo)/N; assert near(s0['e'],e,1e-9)
        smax=N/2.8*(1+6*e/2.8) if abs(e)<=2.8/6 else 2*N/(3*(1.4-abs(e))); assert near(s0['smax'],smax,1e-9)
        # deprem: Mononobe–Okabe (δ=0, β=0, ψ=90°) bağımsız formül
        if r['SDS']:
            kh=.4*r['SDS'];kv=.5*kh
            for x in cs[1:]:
                sv=1 if '↓' in x['nm'] else -1; kvs=sv*kv; th=math.atan(kh/(1-kvs))
                KAE=math.cos(phi-th)**2/(math.cos(th)*math.cos(th)*(1+math.sqrt(math.sin(phi)*math.sin(phi-th)/math.cos(th)))**2) if th<=phi else math.cos(phi-th)**2/(math.cos(th)*math.cos(th))
                assert near(x['c']['Kt'],KAE,1e-9),(x['c']['Kt'],KAE)
                assert near(x['c']['Pt'],KAE*(1-kvs)*.5*g*H*H,1e-9)
        # gövde momenti statik 1,6·Ka·γ·hs³/6 ile en az
        hs=3.6; assert r['R']['rc']['Ms']>=1.6*Ka*g*hs**3/6-1e-9
        assert r['sugA']['hf']==0 and near(r['vA'],(r['sugA']['tu']+r['sugA']['ta'])/2*5*4,1e-6)
        print('errs',errs); assert not errs
        # arayüz: araç paneli + hesap penceresi telefonda
        pg2,e2=await setup(b,390)
        for i in range(40):
            if await ev(pg2,'!!OK'):break
            await pg2.wait_for_timeout(500)
        await ev(pg2,"(()=>{insSample1(true);return 1})()");await pg2.wait_for_timeout(1500)
        t=await ev(pg2,"""(()=>{closeModal(false);setTool('istinat');const box=document.querySelector('#ptBox');const ok1=box.classList.contains('on')&&!!box.querySelector('#isCalc');istSetD({g:18,phi:30,qt:250});document.querySelector('#isCalc').click();const m=document.querySelector('#modal');return {ok1,txt:/Devrilme/.test(m.innerText),ow:m.scrollWidth-m.clientWidth}})()""")
        await pg2.wait_for_timeout(500);await pg2.screenshot(path='/tmp/t154.png')
        print(t,e2); assert t['ok1'] and t['txt'] and t['ow']<=2 and not e2
asyncio.run(main())
