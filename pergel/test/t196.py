# t196 — Yığma metrajı: lento beton + kalıp, hatıl donatısı (6Ø12 + Ø8/150, düşey hatılda 60Ø bindirme) elle; ton birimi, keşif pozu; donatılı yığma en az donatı
import asyncio, sys, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
kg=lambda d:math.pi*d*d/4e6*7850
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        base="Object.assign({},BINA0,{nb:0,nk:1,hz:3,hn:3,dx:'5',dy:'4',dos:'12',bc:'C25',ss:'0.8',s1:'0.25',zs:'ZC',bks:3,duv:true,pf:false,mer:false,ymal:'ygaz',yt:''})"
        await ev(pg,f"binaBuild(Object.assign({base},{{sys:'E21'}}));closeModal(false);true")
        r=await ev(pg,"""(()=>{const E=doc.entities,Q=insQ(E.filter(e=>e.st||e.ar)),f=s=>Q.filter(q=>q.type.startsWith(s));
          const hb=E.filter(e=>e.st&&e.st.tip==='hatil'&&e.st.k==='kiris').map(e=>[lmGeo(e).L*um(),e.st.b/100,e.st.h/100]),hc=E.filter(e=>e.st&&e.st.tip==='hatil'&&e.st.k==='kolon').map(e=>[e.st.b/100,e.st.h/100]),
           ln=E.filter(e=>e.ar&&e.ar.k==='lento').map(e=>{const bb=occBB(e);return [e.ar.L,e.ar.w/100,(bb.z[1]-bb.z[0])*um(),okVol(e)*Math.pow(um(),3)];});
          return {hb,hc,ln,b12:f('Hatıl donatısı').map(q=>[q.ton,q.pz]),b8:f('Hatıl etriyesi').map(q=>q.ton),lv:f('Lento betonu').map(q=>q.vol),lk:f('Kalıp (lento').map(q=>q.area),H:bldDoc().k[0].h};})()""")
        cc=.025;etr=lambda b,h:2*(b+h-4*cc)+2*10*.008
        e12=sum(6*L*kg(12) for L,_,_ in r['hb'])+sum(6*(r['H']+60*.012)*kg(12) for _ in r['hc'])
        e8=sum((math.floor(L/.15)+1)*etr(b2,h)*kg(8) for L,b2,h in r['hb'])+sum((math.floor(r['H']/.15)+1)*etr(b2,h)*kg(8) for b2,h in r['hc'])
        chk('Hatıl Ø12: 6Ø12 × (yatay hatıl boyu + düşey hatıl kat h + 60Ø) elle',r['b12'] and abs(r['b12'][0][0]*1000-e12)<1e-6,(r['b12'],e12,len(r['hb']),len(r['hc'])))
        chk('Hatıl etriyesi Ø8/150 elle',r['b8'] and abs(r['b8'][0]*1000-e8)<1e-6,(r['b8'],e8))
        chk('Hatıl donatısı pozu 15.160.1003 (ton)',r['b12'][0][1]=='15.160.1003')
        chk('Lento betonu = Σ hacim, kalıp = Σ (L·t + 2·L·h)',abs(r['lv'][0]-sum(x[3] for x in r['ln']))<1e-9 and abs(r['lk'][0]-sum(L*t+2*L*h for L,t,h,_ in r['ln']))<1e-9,(r['lv'],r['lk'],r['ln']))
        # ton birimi metraj/keşif penceresinde
        t=await ev(pg,"(()=>{const T=takeoffRows(false).rows.filter(x=>!x.sum&&/Hatıl donatısı/.test(x.type));const K=hkKesif(false).filter(x=>x.poz==='15.160.1003');return [T.length,K.map(x=>[x.u,x.q])];})()")
        chk('Metraj/keşif: hatıl donatısı Ton biriminde keşfe gelir',t[0]==1 and t[1] and t[1][0][0]=='Ton' and t[1][0][1]>0,t)
        n=await ev(pg,"showInsQ();[...document.querySelectorAll('#modal td,#modal th')].some(x=>/ton/.test(x.textContent))")
        chk('İnşaat metrajı penceresinde ton sütunu/birimi',n)
        await ev(pg,"closeModal(false);true")
        await ev(pg,f"binaBuild(Object.assign({base},{{sys:'E11',ymal:'ybeton'}}));closeModal(false);true")
        r=await ev(pg,"""(()=>{const E=doc.entities,Q=insQ(E.filter(e=>e.st||e.ar));const v=E.filter(isTasW).reduce((a,e)=>a+okVol(e)*Math.pow(um(),3),0);const op=E.filter(isTasW).flatMap(e=>e.ar.ac||[]);
          return {h:Q.filter(q=>/yatay derz/.test(q.type)).map(q=>q.ton),d:Q.filter(q=>/düşey donatı/.test(q.type)).map(q=>q.ton),v,op:op.map(o=>o.h/100)};})()""")
        eh=.0005*r['v']*7850;ed=.0008*r['v']*7850+sum(4*(h+1.2)*kg(12) for h in r['op'])
        chk('E11: yatay %0,05 ve düşey %0,08 brüt hacim + boşluk kenarı 2Ø12 elle',abs(r['h'][0]*1000-eh)<1e-6 and abs(r['d'][0]*1000-ed)<1e-6,(r,eh,ed))
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
