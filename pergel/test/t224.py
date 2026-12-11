# t224 — kesilmiş halka/kayma plakası (4.282-4.287, Tablo 4.27) ve dişli plaka (4.288-4.289, Tablo 4.28-4.29) elle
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
        R=lambda a:"(()=>{const r=ahRing(Object.assign({mal:'kereste',sn:'C24',nem:'az',sure:'kalici'},%s));return r.err?{err:r.err}:{Rd:r.Rd,F:r.Fchar,ne:r.nef,uy:r.uy,sp:r.sp}})()"%a
        # C24 ρk=350 -> k3=1
        dc,he,t1,t2=102,15,50,100   # ring: t1>=2.25he=33.75 ok, t2>=3.75he=56.25 ok
        r=await ev(pg,R("{tur:'halka',dc:%d,he:%d,t1:%d,t2:%d,al:0,n:1,nk:1,a3t:204}"%(dc,he,t1,t2)))
        k1=min(1,t1/(3*he),t2/(5*he));k2=min(1.25,204/(2*dc));k3=min(1.75,350/350);
        Fb=k1*k2*k3*1.0*35*dc**1.5;Fg=k1*k3*he*31.5*dc;F0=min(Fb,Fg)
        chk('Fv,0,Rk 4.282 elle (α=0, k2=min(ka=1,25 ; 1))',abs(r['F']-F0)<1e-6,(r['F'],F0,Fb,Fg))
        r=await ev(pg,R("{tur:'halka',dc:%d,he:%d,t1:%d,t2:%d,al:90,n:1,nk:1,a3t:204,celik:1}"%(dc,he,t1,t2)))
        k4=1.1;Fb=k1*1.0*k3*k4*35*dc**1.5;F0=min(Fb,Fg);k90=1.3+.001*dc;Fa=F0/(k90*1+0)
        chk('α=90 çelik–ahşap: k4 1,1, k2=1, 4.284–4.285',abs(r['F']-Fa)<1e-6,(r['F'],Fa))
        r=await ev(pg,R("{tur:'halka',dc:%d,he:%d,t1:%d,t2:%d,al:0,n:6,nk:2,a3t:300}"%(dc,he,t1,t2)))
        ne=2+(1-6/20)*4
        chk('nef 4.287 (n=6)',abs(r['ne']-ne)<1e-12,r['ne'])
        chk('Rd = CN·CY·nef·F/1,3 (kalıcı .6, k2: ka=1,0 çok eleman)',abs(r['Rd']-.6*ne*r['F']/1.3/1000)<1e-9,r['Rd'])
        r=await ev(pg,R("{tur:'halka',dc:100,he:15,t1:30,t2:40,al:0,n:1,a3t:200}"))
        chk('t1<2,25he ve t2<3,75he uyarıları',sum(('2,25' in x or '3,75' in x) for x in r['uy'])==2,r['uy'])
        # aralık Tablo 4.27 (α=0): a1=(1.2+.8)dc, a2=1.2dc, a3t=2dc, a4c=.6dc
        r=await ev(pg,R("{tur:'halka',dc:100,he:15,t1:50,t2:100,al:0,n:1,a3t:200,sa:150,sb:119}"))
        l={x['k']:x for x in r['sp']}
        chk('Tablo 4.27 α=0: a1 200, a2 120, a3t 200',abs(l['a1']['l']-200)<1e-9 and abs(l['a2']['l']-120)<1e-9 and abs(l['a3,t']['l']-200)<1e-9 and l['a1']['ok']==False and l['a2']['ok']==False and l['a3,t']['ok']==True,l)
        r=await ev(pg,R("{tur:'halka',dc:100,he:15,t1:50,t2:100,al:180,n:1,a3t:200,a3c:120}"))
        l={x['k']:x for x in r['sp']};chk('a3,c α=180: 1,2dc',abs(l['a3,c']['l']-120)<1e-9 and l['a3,c']['ok'],l['a3,c'])
        r=await ev(pg,R("{tur:'halka',dc:100,he:15,t1:50,t2:100,al:120,n:1,a3t:200}"))
        l={x['k']:x for x in r['sp']};chk('a3,c α=120: (0,4+1,6sin120)dc',abs(l['a3,c']['l']-(0.4+1.6*math.sin(math.radians(120)))*100)<1e-9,l['a3,c'])
        # ks_red
        r=await ev(pg,R("{tur:'halka',dc:100,he:15,t1:50,t2:100,al:0,n:1,a3t:200,ks:.8}"))
        ref=await ev(pg,R("{tur:'halka',dc:100,he:15,t1:50,t2:100,al:0,n:1,a3t:200}"))
        chk('kR,red = 0,2+0,8·ks',abs(r['Rd']-ref['Rd']*(.2+.8*.8))<1e-12,(r['Rd'],ref['Rd']))
        # dişli plaka C2, dc=62, d=12, he=7?, t1=60,t2=100
        r=await ev(pg,R("{tur:'disli',tip:'C2',dc:62,d:12,he:8,t1:60,t2:100,a3t:100,n:1,np:2,Fbul:5000}"))
        k1=min(1,60/(3*8),100/(5*8));k2=min(1,100/(1.5*62));F=18*k1*k2*1.0*62**1.5
        chk('dişli C2 4.288 (plaka başına) + 2 plaka + bulon',abs(r['F']-(2*F+5000))<1e-6,(r['F'],2*F+5000))
        r=await ev(pg,R("{tur:'disli',tip:'C10',dc:62,d:12,he:8,t1:60,t2:100,a3t:50,n:1,np:1}"))
        k2=min(1,50/(2*62));F=25*k1*k2*62**1.5
        chk('dişli C10: 25·…, k2 = a3t/(2dc)',abs(r['F']-F)<1e-6,(r['F'],F))
        r=await ev(pg,"ahRing.toString().includes('rhoMax')&&YON_AH.halka.rhoMax===500")
        chk('ρk>500 dişli plaka kuralı tanımlı (tabloda sert ağaç yok → tetiklenemez)',r is True,r)
        h=await ev(pg,"(()=>{const e={ah:{k:'kiris',b:10,h:20,mal:'kereste',sn:'C24',len:3}};const w=ahRgCard(e);return w.textContent.includes('YABANCI')})()")
        chk('kart çizilir, YABANCI satırı var',h is True,h)
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
