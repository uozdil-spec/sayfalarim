# t220 — ahşap çivili birleşim (Esaslar Denk 4.252-4.254, Tablo 4.21, 4.22): elle hesapla
import asyncio, sys, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
sys.path.insert(0,'/tmp')
from ref import ref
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
        call=lambda a:"(()=>{const r=ahBolt(Object.assign({tur:'civi',mal1:'kereste',sn1:'C24',mal2:'kereste',sn2:'C24',kesme:'tek',nr:1,nem:'az',sure:'kalici'},%s));return r.err?{err:r.err}:{Fv:r.Fv,nef:r.nef,Rd:r.Rd,sp:r.sp}})()"%a
        # 1) yuvarlak, delik yok, d=4
        r=await ev(pg,call("{d:4,t1:40,t2:60,n:4,sa:70,cs:'yuv',pre:0}"))
        fh=.082*350*4**-.3;fu=600
        # My = .3 fu d^2.6 : ref() fu parametresi .3*fu d^2.6 kullanır
        Fv,_=ref(40,60,4,fu,1,fh,False)
        chk('Fv,Rk yuvarlak elle',abs(r['Fv']-Fv)<1e-6,(r['Fv'],Fv))
        chk('nef = n^1 (a1=17,5d ≥14d)',abs(r['nef']-4)<1e-9,r['nef'])
        chk('Rd',abs(r['Rd']-.6*4*Fv/1.3/1000)<1e-9,r['Rd'])
        # 2) delikli, kare, d=6, a1=7d=42 → kef .7
        r=await ev(pg,call("{d:6,t1:40,t2:60,n:4,sa:42,cs:'kare',pre:1,fu:600}"))
        fh=.082*(1-.06)*350
        Fv,_=ref(40,60,6,fu*1.5,1,fh,False)      # .45 = .3·1,5
        chk('Fv,Rk kare delikli',abs(r['Fv']-Fv)<1e-6,(r['Fv'],Fv))
        chk('nef = 4^0,7',abs(r['nef']-4**.7)<1e-9,r['nef'])
        # aralık: delikli a1 min (4+1)·6 = 30 ≤ 42 ok
        r=await ev(pg,call("{d:5,t1:40,t2:60,n:2,sa:30,sb:20,u3:40,u4:20,cs:'yuv',pre:0,Fd:1}"))
        l={x['k']:x['l'] for x in r['sp']}
        chk('delik yok d≥5: a1=(5+7)d=60, a2=5d=25, a3t=15d=75, a4c=5d=25',abs(l['a1']-60)<1e-9 and abs(l['a2']-25)<1e-9 and abs(l['a3,t']-75)<1e-9 and abs(l['a4,c']-25)<1e-9,l)
        r=await ev(pg,call("{d:9,t1:40,t2:60,n:2}"))
        chk('d>8 reddedilir',r.get('err') is not None,r)
        h=await ev(pg,"(()=>{const e={ah:{k:'kiris',b:10,h:20,mal:'kereste',sn:'C24',len:3}};const w=ahBoltCard(e);e.ah.bo.tur='civi';e.ah.bo.d=4;const w2=ahBoltCard(e);return [w.textContent.includes('YABANCI STANDART'),w2.textContent.includes('YABANCI STANDART'),w2.textContent.includes('Çivi')]})()")
        chk('kart çizilir, yabancı etiket var (bulon + çivi)',h==[True,True,True],h)
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
