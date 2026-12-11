# t221 — ahşap eksenel çivi/vida + vida yatay + çelik-ahşap çivi aralığı (Esaslar 4.11.1.2-3, 4.11.3)
import asyncio, sys, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,"closeModal(false);true")
        ax=lambda a:"(()=>{const r=ahAxial(Object.assign({mal:'kereste',sn:'C24',nem:'az',sure:'orta'},%s));return r.err?{err:r.err}:{Rk:r.Rk,Rd:r.Rd,uy:r.uy,comb:r.comb}})()"%a
        fax=20e-6*350**2;fb=70e-6*350**2
        r=await ev(pg,ax("{tur:'civi',cs:'duz',d:3,dh:7,t:30,tpen:36,n:2}"))
        Rk=2*min(fax*3*36,fax*3*30+fb*49)
        chk('düz çivi 4.258.a elle',abs(r['Rk']-Rk)<1e-9,(r['Rk'],Rk))
        chk('Rd = CN·CY·Rk/1,3 (orta süreli .8)',abs(r['Rd']-.8*Rk/1.3/1000)<1e-12,r['Rd'])
        r=await ev(pg,ax("{tur:'civi',cs:'yuv',d:3,dh:7,tpen:24,n:2}"))
        Rk=2*min(fax*3*24,fb*49)
        chk('dişli/yivli çivi 4.258.b',abs(r['Rk']-Rk)<1e-9,(r['Rk'],Rk))
        r=await ev(pg,ax("{tur:'civi',cs:'yuv',d:3,dh:7,tpen:18,n:2}"))
        chk('tpen=6d: (tpen/2d−3)=0 → kapasite 0',r['Rk']==0,r['Rk'])
        r=await ev(pg,ax("{tur:'civi',cs:'duz',d:3,dh:7,t:30,tpen:30,n:2}"))
        red=30/12-2;Rk=2*min(fax*3*30,fax*3*30+fb*49)*red
        chk('düz çivi tpen=10d: ×(tpen/4d−2)',abs(r['Rk']-Rk)<1e-9,(r['Rk'],Rk))
        r=await ev(pg,ax("{tur:'civi',cs:'duz',d:3,dh:7,t:30,tpen:36,n:2,kuru:1}"))
        chk('kuruma −%33',abs(r['Rk']-2*min(fax*.67*3*36,fax*.67*3*30+fb*.67*49))<1e-9,r['Rk'])
        r=await ev(pg,ax("{tur:'vida',d:8,tpen:64,n:3,al:90}"))
        fv=.52*8**-.5*64**-.1*350**.8;Fw=3**.9*fv*8*64
        chk('vida çekilme 4.263 elle (α=90, kd=1)',abs(r['Rk']-Fw)<1e-6,(r['Rk'],Fw))
        chk('fbaşlık/ftens girilmedi → DENETLENMEDİ uyarıları',sum('DENETLENMEDİ' in x for x in r['uy'])==2,r['uy'])
        r=await ev(pg,ax("{tur:'vida',d:8,tpen:64,n:3,al:45,fh:10,dh:14,ft:20000}"))
        ne=3**.9;Fw=ne*fv*8*64/(1.2*.5+.5);Fh=ne*10*196*1.0;Ft=ne*20000
        chk('vida 45°: min(4.263, 4.265, 4.266)',abs(r['Rk']-min(Fw,Fh,Ft))<1e-6,(r['Rk'],Fw,Fh,Ft))
        r=await ev(pg,ax("{tur:'vida',d:8,tpen:64,n:3,al:20}"))
        chk('α<30° reddedilir',r.get('err') is not None)
        r=await ev(pg,ax("{tur:'civi',cs:'yuv',d:3,dh:7,tpen:30,n:2,Fax:.1,Fv:.2,Rv:.4}"))
        x=.1/r['Rd'];chk('bileşik 4.260.b',abs(r['comb']-(x*x+.25))<1e-9,r['comb'])
        r=await ev(pg,ax("{tur:'civi',cs:'duz',d:3,dh:7,t:30,tpen:36,n:2,Fax:.1,Fv:.2,Rv:.4}"))
        chk('bileşik 4.260.a (düz çivi, doğrusal)',abs(r['comb']-(.1/r['Rd']+.5))<1e-9,r['comb'])
        # vida yatay: d=5 → çivi kuralları; d=8 → bulon kuralları
        lat=lambda a:"(()=>{const r=ahBolt(Object.assign({mal1:'kereste',sn1:'C24',mal2:'kereste',sn2:'C24',t1:40,t2:60,kesme:'tek',n:1,nr:1,nem:'az',sure:'kalici',fu:600},%s));return r.err?{err:r.err}:{Fv:r.Fv}})()"%a
        r=await ev(pg,lat("{tur:'vida',d:5,cs:'yuv',pre:0}"));r2=await ev(pg,lat("{tur:'civi',d:5,cs:'yuv',pre:0}"))
        chk('vida d_ef ≤ 6 → çivi kuralları',abs(r['Fv']-r2['Fv'])<1e-9,r)
        r=await ev(pg,lat("{tur:'vida',d:8,kl:'4.6',fu:400}"));r2=await ev(pg,lat("{tur:'bulon',d:8,kl:'4.6'}"))
        chk('vida d_ef > 6 → bulon kuralları',abs(r['Fv']-r2['Fv'])<1e-9,(r,r2))
        # çelik-ahşap çivi aralığı ×0,7
        sp=lambda c:"(()=>{const r=ahBolt({tur:'civi',mal1:'kereste',sn1:'C24',mal2:'kereste',sn2:'C24',celik:%d,tp:4,d:4,cs:'yuv',pre:0,t1:40,t2:60,kesme:'tek',n:2,nr:1,sa:50,sb:30,u3:40,u4:20,Fd:1,nem:'az',sure:'kalici'});return r.err?{err:r.err}:Object.fromEntries(r.sp.map(x=>[x.k,x.l]))})()"%c
        a=await ev(pg,sp(0));c=await ev(pg,sp(1))
        chk('çelik-ahşap çivi a1,a2 ×0,7',a.get('a1') and abs(c['a1']-.7*a['a1'])<1e-9 and abs(c['a2']-.7*a['a2'])<1e-9,(a,c))
        h=await ev(pg,"(()=>{const e={ah:{k:'kiris',b:10,h:20,mal:'kereste',sn:'C24',len:3}};const w=ahAxCard(e);e.ah.ax.tur='vida';e.ah.ax.d=8;e.ah.ax.tpen=64;const w2=ahAxCard(e);return [w.textContent.includes('Fax,Rd'),w2.textContent.includes('4.263')]})()")
        chk('kart çizilir',h==[True,True],h)
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
