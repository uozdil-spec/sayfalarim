# t184 — Kaçış kapasitesi (Yangın Yön. md. 32–33, Ek-5/A–B; konut NFPA 101 18,6 m²/kişi): kişi sayısı, gereken genişlik elle; okulda 1,50 m kol; md. 48/1 istisnası
import asyncio, sys, json, math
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
        # elle: konut 135 m² → ceil(135/18,6)=8 kişi; 8/30·50 = 13,3 cm; <50 kişi → en az 80
        r=await ev(pg,"escCap({kul:'konut'},135,1,false)")
        chk('konut 135 m²: 8 kişi, toplam 13,3 cm, en az 80',r['N']==8 and abs(r['wTot']-8/30*50)<1e-9 and r['wMin']==80 and r['wEach']==80,r)
        r=await ev(pg,"escCap({kul:'okul'},648,1,false)")
        chk('okul 648 m²: 432 kişi (1,5), 60 kişi/birim → 360 cm, kişi 50–500 → en az 100',r['N']==432 and abs(r['wTot']-360)<1e-9 and r['wMin']==100 and r['wEach']==360,r)
        r=await ev(pg,"escCap({kul:'okul'},648,2,true)")
        chk('iki merdiven, yüksek bina: her biri max(360/2, yarı yük 180, 120) = 180',r['wEach']==180 and r['wMin']==120,r)
        r=await ev(pg,"escCap({kul:'depo'},1200,1,false)")
        chk('depo 1200 m²: 40 kişi (30 m²/kişi), otopark/depo 60 kişi/birim → 33,3 cm, en az 80',r['N']==40 and abs(r['wTot']-40/60*50)<1e-9 and r['wEach']==80,r)
        # sihirbaz: okul 3 kat → kol 150 (umumi), mesaj
        m=await ev(pg,"(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:3,kul:'okul',duv:true,pf:false}));const t=$('#modal').textContent;const M=doc.entities.find(e=>e.ar&&e.ar.k==='merdiven');closeModal(false);return {t,kw:M&&M.ar.kw}})()")
        print(m['kw'],[x for x in m['t'].split('.') if 'Kaçış kapasitesi' in x][:1])
        chk('okul: kol genişliği 150 cm (umumi), kapasite mesajı',m['kw']==150 and 'Kaçış kapasitesi' in m['t'] and '135' in m['t'],m['kw'])
        m=await ev(pg,"(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:3,duv:true,pf:false}));const t=$('#modal').textContent;closeModal(false);return t})()")
        chk('3 katlı konut: md. 48/1 kaçış mesafesi istisnası, kapasite uygun',('md. 48/1' in m) and ('uygun' in m),m[m.find('Kaçış'):m.find('Kaçış')+260])
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
