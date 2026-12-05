# t177 — Örnek 2 katlı bina (güncel kurgu: Yeni bina sihirbazı): sayılar, çakışma 0, düşey denge, donatı hesabı çalışıyor, uyarı penceresi
import asyncio, sys, json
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
        await ev(pg,"doc.entities=[];insSample();true");await pg.wait_for_timeout(1500)
        m=await ev(pg,"$('#modal').textContent")
        chk('pencere: güncel özet + AFAD/zemin uyarısı',('TS 498:2021' in m) and ('AFAD' in m),m[:120])
        r=await ev(pg,"""(()=>{const n=f=>doc.entities.filter(f).length,st=k=>n(e=>e.st&&e.st.k===k&&e.st.zt==null&&e.st.tip!=='bag'&&e.st.tip!=='zemin');return {kat:bldDoc().k.length,kol:st('kolon'),kir:st('kiris'),dos:st('doseme'),tem:st('temel'),bag:n(e=>e.st&&e.st.tip==='bag'),zd:n(e=>e.st&&e.st.tip==='zemin'),mer:n(e=>e.ar&&e.ar.k==='merdiven'),duv:n(e=>e.ar&&e.ar.k==='duvar'),pf:(doc.sheets||[]).length,clash:clashFind(null).length,name:doc.name};})()""")
        print(json.dumps(r,ensure_ascii=False))
        chk('2 kat, 24 kolon, bağ kirişi, zemin döşemesi, merdiven, duvar, pafta',r['kat']==2 and r['kol']==24 and r['kir']==34 and r['dos']==12 and r['bag']>0 and r['zd']>0 and r['mer']>=1 and r['duv']>0 and r['pf']>0,r)
        chk('çakışma yok',r['clash']==0,r['clash'])
        s=await ev(pg,"(()=>{const y=yukDoc(),M=anaModel(),R=feSolve(M,y);return {app:R.stat.applied,Rz:R.stat.R.z,T1:R.modes[0].T,lost:M.lost,q:y.q,g:y.g}})()")
        print(s);chk('düşey denge: tepki = yük, kayıp yük yok',abs(s['app']-s['Rz'])<1e-6*abs(s['app']) and not s['lost'],s)
        chk('TS 498:2021 konut q = 2 kN/m²',s['q']==2,s['q'])
        d=await ev(pg,"(()=>{const y=yukDoc(),R=feSolve(anaModel(),y,{crack:true}),res=rcAll(R,null,{cc:25,pe:8});return {n:res.length,ok:res.filter(x=>x&&!x.err).length};})()")
        chk('donatı hesabı çalışıyor',d['n']>0,d)
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
