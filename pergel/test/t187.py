# t187 — Nasıl kullanılır kartları: araç seçince kart, adımlar TR/EN, ×, bir daha gösterme, Ayarlar kapatma, telefon küçük düğme, üst düğmelerle çakışma yok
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
        await ev(pg,"closeModal&&closeModal(false);S.howOff={};S.howHide=false;true")
        n=await ev(pg,"Object.keys(HOWTO).filter(t=>TOOLG[t]).length")
        miss=await ev(pg,"Object.keys(HOWTO).filter(t=>!(TOOLG[t]||['insert','frect','fcirc','gradedir'].includes(t))||!(I18N.tr['t_'+t])||!HOWTO[t].en||HOWTO[t].en.length!==HOWTO[t].tr.length)")
        chk('kart içeriği: en az 40 araç, hepsi gerçek araç, TR/EN adım sayısı eşit',n>=40 and not miss,(n,miss))
        await ev(pg,"setTool('line');true");await pg.wait_for_timeout(200)
        r=await ev(pg,"(()=>{const c=$('#howC');if(!c)return null;const a=c.getBoundingClientRect(),v=$('#viewbar').getBoundingClientRect();return {t:c.textContent.slice(0,80),li:c.querySelectorAll('li').length,ov:!(a.top>=v.bottom||a.bottom<=v.top||a.left>=v.right||a.right<=v.left)}})()")
        chk('Çizgi seçince kart: başlık + 4 adım, sağ üst düğmelerle çakışmıyor',r and 'Çizgi' in r['t'] and r['li']==4 and not r['ov'],r)
        await ev(pg,"setTool(null);true");chk('araç bırakılınca kart kapanır',not await ev(pg,"!!$('#howC')"))
        await ev(pg,"setTool('move');true");await pg.click('#howC .hcX');chk('× kapatır',not await ev(pg,"!!$('#howC')"))
        await ev(pg,"setTool('move');true");await pg.click('#howC .hcN');await ev(pg,"setTool(null);setTool('move');true")
        chk('bir daha gösterme: aynı araçta yok, başka araçta var',not await ev(pg,"!!$('#howC')") and await ev(pg,"setTool(null);setTool('rect');!!$('#howC')"))
        await ev(pg,"setTool(null);S.howHide=true;setTool('line');true");chk('Ayarlar kapatınca kart yok',not await ev(pg,"!!$('#howC')"))
        await ev(pg,"setTool(null);S.howHide=false;S.lang='en';setTool('line');true")
        chk('İngilizce kart',await ev(pg,"($('#howC')||{}).textContent.includes('Click the first point')"))
        await ev(pg,"setTool(null);S.lang='tr';true")
        # İnşaat aracı + modal açan araç
        await ev(pg,"wsSet('ins');closeModal(false);setTool('kolon');true");await pg.wait_for_timeout(300)
        r=await ev(pg,"(()=>{const c=$('#howC'),p=$('#ptBox');if(!c)return null;const a=c.getBoundingClientRect(),q=p&&p.getBoundingClientRect();return {t:c.textContent.slice(0,60),ov:q?!(a.top>=q.bottom||a.bottom<=q.top||a.left>=q.right||a.right<=q.left):false}})()")
        chk('Kolon kartı, sol paneli kapatmıyor',r and 'Kolon' in r['t'] and not r['ov'],r)
        await pg.screenshot(path='/home/claude/work/t187a.png')
        # telefon
        await ev(pg,"setTool(null);true");await pg.set_viewport_size({'width':390,'height':800});await pg.wait_for_timeout(300)
        await ev(pg,"wsSet('gen');closeModal(false);setTool('line');true");await pg.wait_for_timeout(200)
        r=await ev(pg,"(()=>{const c=$('#howC');return c?{min:c.classList.contains('min'),w:c.getBoundingClientRect().width,r:c.getBoundingClientRect().right}:null})()")
        chk('telefon: küçük ? Nasıl düğmesi, ekrana sığıyor',r and r['min'] and r['r']<=390,r)
        await pg.click('#howC .hcO');await pg.wait_for_timeout(100)
        r=await ev(pg,"(()=>{const c=$('#howC').getBoundingClientRect();return {l:c.left,r:c.right,t:c.top,b:c.bottom,li:$('#howC').querySelectorAll('li').length}})()")
        tc=await ev(pg,"(()=>{const t=document.querySelector('#tipAct.on');if(!t||!t.offsetParent)return null;const a=t.getBoundingClientRect();return [a.top,a.bottom,a.left,a.right]})()")
        chk('telefon: dokununca açılır, ekrana sığar, ipucu kartıyla çakışmaz',r['li']==4 and r['l']>=0 and r['r']<=390 and r['t']>=0 and r['b']<=800 and (not tc or r['b']<=tc[0] or r['t']>=tc[1] or r['r']<=tc[2] or r['l']>=tc[3]),(r,tc))
        await pg.screenshot(path='/home/claude/work/t187b.png')
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
