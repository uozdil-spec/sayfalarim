# t189 — Kılavuz: arama, konular, araçlar adım adım (kart + ▶ Göster), karttan kılavuza araç adıyla, İnşaat turu 7 adım, telefon 390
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
        await ev(pg,"closeModal(false);showGuide();true");await pg.wait_for_timeout(200)
        r=await ev(pg,"(()=>{const m=$('#modal');return {sec:m.querySelectorAll('.guide > details[data-i]').length,tp:m.querySelectorAll('.gTp').length,cards:m.querySelectorAll('.gcT').length,demo:m.querySelectorAll('.gcD').length}})()")
        chk('kılavuz: bölümler, konu düğmeleri, tüm araç kartları, 22 Göster',r['sec']>10 and r['tp']==r['sec'] and r['cards']>=120 and r['demo']>=22,r)
        await pg.fill('#gQ','merdiven');await pg.wait_for_timeout(150)
        r=await ev(pg,"(()=>{const m=$('#modal'),vis=[...m.querySelectorAll('.guide > details[data-i]')].filter(d=>!d.hidden).map(d=>d.querySelector('summary').textContent),cv=[...m.querySelectorAll('.gcT')].filter(d=>!d.hidden).map(d=>d.querySelector('b').textContent);return {vis,cv,n:$('#gN').textContent}})()")
        chk('ara “merdiven”: Merdiven bölümü + Merdiven kartı bulunur, diğerleri gizli',any('Merdiven' in v for v in r['vis']) and 'Merdiven' in r['cv'] and len(r['vis'])<6,r)
        await pg.fill('#gQ','radye');await pg.wait_for_timeout(150)
        r2=await ev(pg,"[...$('#modal').querySelectorAll('.gcT')].filter(d=>!d.hidden).map(d=>d.querySelector('b').textContent)")
        chk('Türkçe harfsiz arama da bulur (“radye” → Temel kartı)','Temel' in r2,r2)
        await pg.fill('#gQ','');await ev(pg,"closeModal(false);true")
        await ev(pg,"setTool('kolon');true");await pg.click('#howC .hcG');await pg.wait_for_timeout(200)
        r=await ev(pg,"(()=>({q:$('#gQ').value,cv:[...$('#modal').querySelectorAll('.gcT')].filter(d=>!d.hidden).map(d=>d.querySelector('b').textContent)}))()")
        chk('karttaki Kılavuz: araç adıyla aranmış açılır',r['q']=='Kolon' and 'Kolon' in r['cv'],r)
        await ev(pg,"closeModal(false);setTool(null);true")
        # İnşaat turu
        await ev(pg,"tourIns();true");await pg.wait_for_timeout(600)
        steps=[]
        for i in range(8):
            t=await ev(pg,"(()=>{const c=$('#tourCard'),s=$('#tourSpot');if(!c)return null;const r=s.getBoundingClientRect();return {n:c.querySelector('.n').textContent,h:c.querySelector('h3').textContent,w:r.width}})()")
            if not t:break
            steps.append(t)
            await ev(pg,"($('#tourCard [data-tour=next]')||{click(){}}).click();true");await pg.wait_for_timeout(200)
        print([s['h'] for s in steps])
        chk('İnşaat turu: 7 adım, her biri bir öğeyi gösteriyor, sonda kapanır',len(steps)==7 and all(s['w']>0 for s in steps) and steps[0]['h']=='Yeni bina' and not await ev(pg,"!!$('#tour')"),steps)
        chk('tur bitince genel tur kipi geri',await ev(pg,"TOUR_MODE==='gen'"))
        await pg.set_viewport_size({'width':390,'height':800});await ev(pg,"showGuide();true");await pg.wait_for_timeout(300)
        r=await ev(pg,"(()=>{const q=$('#gQ').getBoundingClientRect();return {r:q.right,w:document.documentElement.scrollWidth}})()")
        chk('telefon: arama kutusu ekrana sığıyor, yatay kaydırma yok',r['r']<=390 and r['w']<=392,r)
        await pg.screenshot(path='/home/claude/work/t189.png')
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
