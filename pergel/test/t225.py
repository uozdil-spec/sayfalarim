# t225 — panel–ahşap: bulon 4.272, çivi 4.257, aralık ×0,85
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
        B=lambda a:"(()=>{const r=ahBolt(Object.assign({mal1:'kereste',sn1:'C24',mal2:'kereste',sn2:'C24',t1:40,t2:18,kesme:'tek',n:1,nr:1,nem:'az',sure:'kalici',pn2:'kont',rp2:450,kl:'4.6',tur:'bulon',d:12},%s));return r.err?{err:r.err}:{Fv:r.Fv,note:r.note,sp:r.sp}})()"%a
        # elle: ahşap 1 (C24 ρ350) + kontrplak 2: fh2 = .11(1-.12)450
        d=12;fu=400;My=.3*fu*d**2.6;fh1=.082*(1-.12)*350/(1.35+.015*12)*0+ .082*(1-.12)*350/(1.35*0+ (1.35+.015*d)*0+1)  # a1=0 -> k90 etkisiz (sin0=0, cos=1)
        fh2=.11*(1-.01*d)*450;be=fh2/fh1;t1,t2=40,18;r_=t2/t1
        a=fh1*t1*d;bb=fh2*t2*d;c=fh1*t1*d/(1+be)*(math.sqrt(be+2*be*be*(1+r_+r_*r_)+be**3*r_*r_)-be*(1+r_))
        dd=1.05*fh1*t1*d/(2+be)*(math.sqrt(2*be*(1+be)+4*be*(2+be)*My/(fh1*d*t1*t1))-be)
        e=1.05*fh1*t2*d/(1+2*be)*(math.sqrt(2*be*be*(1+be)+4*be*(1+2*be)*My/(fh1*d*t2*t2))-be)
        f=1.15*math.sqrt(2*be/(1+be))*math.sqrt(2*My*fh1*d)
        r=await ev(pg,B("{a1:0}"))
        chk('bulon–kontrplak Fv,Rk (4.272.a + tek kesme modları)',abs(r['Fv']-min(a,bb,c,dd,e,f))<1e-6,(r['Fv'],min(a,bb,c,dd,e,f)))
        r=await ev(pg,B("{pn2:'yonga',a1:0}"))
        fh2=50*d**-.6*t2**.2;be=fh2/fh1
        c=fh1*t1*d/(1+be)*(math.sqrt(be+2*be*be*(1+r_+r_*r_)+be**3*r_*r_)-be*(1+r_))
        dd=1.05*fh1*t1*d/(2+be)*(math.sqrt(2*be*(1+be)+4*be*(2+be)*My/(fh1*d*t1*t1))-be)
        e=1.05*fh1*t2*d/(1+2*be)*(math.sqrt(2*be*be*(1+be)+4*be*(1+2*be)*My/(fh1*d*t2*t2))-be)
        f=1.15*math.sqrt(2*be/(1+be))*math.sqrt(2*My*fh1*d)
        chk('OSB/yonga 4.272.b',abs(r['Fv']-min(fh1*t1*d,fh2*t2*d,c,dd,e,f))<1e-6,r['Fv'])
        # çivi: kontrplak 4.257.a / sert lifli b / yonga c
        N=lambda pn:"(()=>{const r=ahBolt({tur:'civi',cs:'yuv',pre:0,d:3,mal1:'kereste',sn1:'C24',pn2:'%s',rp2:450,t1:40,t2:12,kesme:'tek',n:2,nr:1,nem:'az',sure:'kalici',sa:60,sb:30});return r.err?{err:r.err}:{Fv:r.Fv,sp:Object.fromEntries(r.sp.map(x=>[x.k,x.l]))}})()"%pn
        rr=[await ev(pg,N(x)) for x in ('kont','kontS','yonga')]
        chk('çivi panel modları farklı ve hata yok',all('Fv' in x for x in rr) and len({round(x['Fv'],3) for x in rr})==3,rr)
        ref=await ev(pg,"(()=>{const r=ahBolt({tur:'civi',cs:'yuv',pre:0,d:3,mal1:'kereste',sn1:'C24',mal2:'kereste',sn2:'C24',t1:40,t2:12,kesme:'tek',n:2,nr:1,nem:'az',sure:'kalici',sa:60,sb:30});return Object.fromEntries(r.sp.map(x=>[x.k,x.l]))})()")
        chk('çivi panel aralığı ×0,85',abs(rr[0]['sp']['a1']-.85*ref['a1'])<1e-9 and abs(rr[0]['sp']['a2']-.85*ref['a2'])<1e-9,(rr[0]['sp'],ref))
        r=await ev(pg,B("{rp2:0}"));chk('panel ρk yoksa reddedilir',r.get('err') is not None,r)
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
