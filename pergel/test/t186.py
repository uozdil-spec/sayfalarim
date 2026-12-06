# t186 — AFAD TDTH sonucunu yapıştırıp SS/S1 okuma: üç biçim + Türkçe virgül, okunamayan metin, Analiz modeli ve Yeni bina pencerelerinde doldurma, telefon 390
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
F1="""Deprem Yer Hareketi Düzeyi\tSs\tS1\tPGA\tPGV
DD-1 (%2 / 50 yıl, 2475 yıl)\t1,897\t0,532\t0,749\t48,2
DD-2 (%10 / 50 yıl, 475 yıl)\t1,090\t0,300\t0,448\t27,1
DD-3 (%50 / 50 yıl, 72 yıl)\t0,414\t0,112\t0,179\t10,9
DD-4 (%68 / 50 yıl, 43 yıl)\t0,264\t0,070\t0,114\t6,8"""
F2="""Parametre DD-1 DD-2 DD-3 DD-4
Ss 1.897 1.090 0.414 0.264
S1 0.532 0.300 0.112 0.070
PGA 0.749 0.448 0.179 0.114"""
F3="""Tekrarlanma periyodu (yıl)
PGA SS S1
43 0.114 0.264 0.070
72 0.179 0.414 0.112
475 0.448 1.090 0.300
2475 0.749 1.897 0.532"""
F4="""Seçilen deprem yer hareketi düzeyi: DD-2
Ss = 1,090
S1 = 0,300
PGA = 0,448"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        for nm,t,d3 in [('satır=düzey (virgüllü)',F1,True),('satır=parametre',F2,True),('ÇŞB örneği (yıl)',F3,True),('anahtar=değer',F4,False)]:
            r=await ev(pg,"afadParse("+json.dumps(t)+")")
            chk(nm+': DD-2 SS 1,09 S1 0,30'+(' + DD-3 0,414/0,112' if d3 else ''),r['ok'] and r['ss']==1.09 and r['s1']==0.3 and ((r.get('ss3')==0.414 and r.get('s13')==0.112) if d3 else 'ss3' not in r),r)
        F5="Konum\nEnlem 41.0996716\nBoylam 28.7612854\nTASARIM SPEKTRUMU (TBDY 2018)\nZC\nDD-2 (475 yıl)\nSs / S1\t0.771 / 0.221\nFs / F1\t1.20 / 1.50\nSDS / SD1\t0.925 / 0.331\nTA / TB / TL\t0.072 / 0.358 / 6"
        r=await ev(pg,"afadParse("+json.dumps(F5)+")")
        chk('AFAD Bilgi Al paneli (kullanıcının sorgusu): SS 0,771 S1 0,221, ZC, SDS/SD1 Pergel ile aynı',r['ok'] and r['ss']==0.771 and r['s1']==0.221 and r.get('zs')=='ZC' and r['chk']['ok'] and not r.get('noLv'),r)
        F6="Ss / S1\n0,771 / 0,221"
        r=await ev(pg,"afadParse("+json.dumps(F6)+")")
        chk('yalnız Ss / S1 (alt satırda değer, düzey yok): okunur + DD-2 uyarısı',r['ok'] and r['ss']==0.771 and r['s1']==0.221 and r.get('noLv'),r)
        r=await ev(pg,"afadParse("+json.dumps(F5.replace('DD-2 (475 yıl)','DD-3 (72 yıl)'))+")")
        chk('DD-3 seçiliyken yapıştırılan: yalnız DD-3 alanları',r['ok'] and r.get('ss3')==0.771 and 'ss' not in r,r)
        r=await ev(pg,"afadParse('merhaba 1.2 3.4\\nbaşka satır')")
        chk('anlamsız metin: okunmaz, değer yazılmaz',not r['ok'],r)
        r=await ev(pg,"afadParse('SS S1\\nDD-2 0.30 1.09')")
        chk('S1 > SS (sütunlar karışık): reddedilir',not r['ok'],r)
        # Analiz modeli penceresi
        await ev(pg,"doc.entities=[];insSample();closeModal(false);showAna();true");await pg.wait_for_timeout(500)
        await pg.evaluate("t=>{const md=document.querySelector('#modal');md.querySelector('.afadB').open=true;md.querySelector('.afadT').value=t;md.querySelector('.afadGo').click();}",F1)
        await pg.wait_for_timeout(300)
        y=await ev(pg,"(()=>{const y=yukDoc();return {ss:y.ss,s1:y.s1,ss3:y.ss3,s13:y.s13,m:($('#modal .afadM')||{}).textContent||''}})()")
        chk('Analiz modeli: alanlar doldu ve kaydedildi (DD-2 + DD-3)',str(y['ss'])=='1.09' and str(y['s1'])=='0.3' and str(y['ss3'])=='0.414' and str(y['s13'])=='0.112',y)
        await ev(pg,"closeModal(false)")
        # Yeni bina penceresi (telefon)
        await pg.set_viewport_size({'width':390,'height':800});await ev(pg,"showBina();true");await pg.wait_for_timeout(400)
        await pg.evaluate("t=>{const md=document.querySelector('#modal');md.querySelector('.afadB').open=true;md.querySelector('.afadT').value=t;md.querySelector('.afadGo').click();}",F3)
        await pg.wait_for_timeout(300)
        w=await ev(pg,"(()=>{const md=$('#modal'),bx=md.querySelector('.afadB').getBoundingClientRect(),ta=md.querySelector('.afadT').getBoundingClientRect();return {ss:md.querySelector('#bnSs').value,s1:md.querySelector('#bnS1').value,ss3:md.querySelector('#bnSs3').value,info:$('#bnInfo').textContent.slice(0,80),bw:bx.width,tr:ta.right}})()")
        print(w)
        chk('Yeni bina (390 px): SS/S1 doldu, bilgi satırı SDS gösteriyor, kutu taşmıyor',w['ss']=='1.09' and w['s1']=='0.3' and w['ss3']=='0.414' and 'SDS' in w['info'] and w['tr']<=390,w)
        await pg.screenshot(path='/home/claude/work/t186.png')
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
