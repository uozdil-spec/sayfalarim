# t219 — ahşap bulonlu birleşim (Esaslar Tablo 4.20, Denk 4.268-4.271): elle hesapla
import asyncio, sys, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
def ref(t1,t2,d,fu,be,fh1,cift):
    My=.3*fu*d**2.6;r=t2/t1
    if not cift:
        m=[fh1*t1*d,be*fh1*t2*d,fh1*t1*d/(1+be)*(math.sqrt(be+2*be*be*(1+r+r*r)+be**3*r*r)-be*(1+r)),
           1.05*fh1*t1*d/(2+be)*(math.sqrt(2*be*(1+be)+4*be*(2+be)*My/(fh1*d*t1*t1))-be),
           1.05*fh1*t2*d/(1+2*be)*(math.sqrt(2*be*be*(1+be)+4*be*(1+2*be)*My/(fh1*d*t2*t2))-be),
           1.15*math.sqrt(2*be/(1+be))*math.sqrt(2*My*fh1*d)]
    else:
        m=[fh1*t1*d,.5*be*fh1*t2*d,1.05*fh1*t1*d/(2+be)*(math.sqrt(2*be*(1+be)+4*be*(2+be)*My/(fh1*d*t1*t1))-be),1.15*math.sqrt(2*be/(1+be))*math.sqrt(2*My*fh1*d)]
    return min(m),My
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,"closeModal(false);true")
        fh=.082*(1-.12)*350
        for cift in (False,True):
            r=await ev(pg,"(()=>{const r=ahBolt({mal1:'kereste',sn1:'C24',mal2:'kereste',sn2:'C24',d:12,kl:'4.6',t1:50,t2:100,kesme:'%s',n:2,nr:1,sa:100,Fd:5,nem:'az',sure:'kalici'});return {Fv:r.Fv,nef:r.nef,Rd:r.Rd,My:r.My}})()"%('cift' if cift else 'tek'))
            Fv,My=ref(50,100,12,400,1,fh,cift)
            chk('Fv,Rk '+('çift' if cift else 'tek')+' elle',abs(r['Fv']-Fv)<1e-6,(r['Fv'],Fv))
            nef=min(2,2**.9*(100/(13*12))**.25)
            pl=2 if cift else 1
            chk('Rd = nef·planes·Fv/1,3',abs(r['Rd']-.6*nef*pl*Fv/1.3/1000)<1e-9,(r['Rd'],.6*nef*pl*Fv/1.3/1000))
        # çelik ince plaka tek etkili (t=4 ≤ 0,5d=6): min(0,4 fh t1 d ; 1,15 √(2My fh d))
        r=await ev(pg,"(()=>{const r=ahBolt({mal1:'kereste',sn1:'C24',celik:1,d:12,kl:'4.6',t1:60,tp:4,kesme:'tek',n:1,nr:1,sa:0,nem:'az',sure:'kalici'});return {Fv:r.Fv}})()")
        My=.3*400*12**2.6;ex=min(.4*fh*60*12,1.15*math.sqrt(2*My*fh*12))
        chk('çelik ince tek elle',abs(r['Fv']-ex)<1e-6,(r['Fv'],ex))
        # kalın plaka tek: min(c,d,e)
        r=await ev(pg,"(()=>{const r=ahBolt({mal1:'kereste',sn1:'C24',celik:1,d:12,kl:'4.6',t1:60,tp:12,kesme:'tek',n:1,nr:1,sa:0});return {Fv:r.Fv}})()")
        ex=min(fh*60*12,fh*60*12*(math.sqrt(2+4*My/(fh*12*3600))-1),2.3*math.sqrt(My*fh*12))
        chk('çelik kalın tek elle',abs(r['Fv']-ex)<1e-6,(r['Fv'],ex))
        # açılı: α=90 → fh azalır, nef=n
        r=await ev(pg,"(()=>{const r=ahBolt({mal1:'kereste',sn1:'C24',mal2:'kereste',sn2:'C24',d:12,kl:'4.6',t1:50,t2:100,a1:90,a2:90,kesme:'tek',n:3,nr:1,sa:100});return {nef:r.nef,Fv:r.Fv}})()")
        k90=1.35+.015*12;f90=.082*(1-.12)*350/k90
        Fv,_=ref(50,100,12,400,1,f90,False)
        chk('α=90: nef=n, fh/k90',r['nef']==3 and abs(r['Fv']-Fv)<1e-6,(r,Fv))
        r=await ev(pg,"ahBolt({mal1:'kereste',sn1:'C24',mal2:'kereste',sn2:'C24',d:12,t1:50,t2:100,kesme:'tek',n:2,nr:1,sa:40,Fd:1}).sp")
        chk('aralık a1 ≥ (4+|cosα|)d = 60 → 40 yetersiz',r and not r[0]['ok'] and abs(r[0]['l']-60)<1e-9,r)
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
