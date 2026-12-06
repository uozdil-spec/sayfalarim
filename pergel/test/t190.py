# t190 — Nasıl kullanılır denetimi: 1360/1024/390 px × TR/EN × açık/koyu tema; kart ve canlandırma şeridi başka panellerle çakışmıyor, metin taşmıyor, Esc kapatıyor, koyu temada okunur kontrast
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
OV=r"""(()=>{const c=$('#howC');if(!c)return {none:1};const a=c.getBoundingClientRect(),hit=[];
 for(const s of ['#tipAct','#ptBox','#viewbar','#resBar','#v3w','#hud','#katBar','#side','#rail','#cmd','#status']){const e=$(s);if(!e||!e.offsetParent&&getComputedStyle(e).position!=='fixed')continue;const st=getComputedStyle(e);if(st.display==='none'||st.visibility==='hidden')continue;const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;
  if(a.left<r.right-1&&r.left<a.right-1&&a.top<r.bottom-1&&r.top<a.bottom-1)hit.push(s);}
 const over=[...c.querySelectorAll('*')].filter(x=>x.scrollWidth>x.clientWidth+1&&getComputedStyle(x).overflowX!=='visible').length;
 const cs=getComputedStyle(c),fg=getComputedStyle(c.querySelector('li')||c).color,bg=cs.backgroundColor;
 const L=v=>{const m=v.match(/\d+(\.\d+)?/g).slice(0,3).map(Number).map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*m[0]+.7152*m[1]+.0722*m[2]};const l1=L(fg),l2=L(bg),cr=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
 const ctr=document.elementFromPoint((a.left+a.right)/2,(a.top+a.bottom)/2),top=!!(ctr&&c.contains(ctr));
 return {top,hit,over,cr:+cr.toFixed(2),inV:a.left>=0&&a.top>=0&&a.right<=innerWidth&&a.bottom<=innerHeight,min:c.classList.contains('min')};})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,"closeModal(false);S.howOff={};S.howHide=false;doc.entities=[];insSample();closeModal(false);true");await pg.wait_for_timeout(500)
        bad=[]
        for w in [1360,1024,390]:
            await pg.set_viewport_size({'width':w,'height':820 if w>400 else 800});await pg.wait_for_timeout(250)
            for th in ['light','dark']:
                await ev(pg,f"document.documentElement.setAttribute('data-theme','{th}');true")
                for lg in ['tr','en']:
                    await ev(pg,f"S.lang='{lg}';S.howOpen={'true' if w<=820 else 'false'};true")
                    for t in ['line','kolon','pafta','analiz','istinat','hakedis','pushpull','temel']:
                        await ev(pg,"closeModal(false);setTool(null);true")
                        ws='ins' if t in ('kolon','pafta','analiz','istinat','temel') else 'gen'
                        await ev(pg,f"(()=>{{if(S.ws!=='{ws}')wsSet('{ws}');closeModal(false);setTool('{t}');closeModal(false);howShow('{t}');return 1}})()");await pg.wait_for_timeout(120)
                        r=await ev(pg,OV)
                        hit=[h for h in r.get('hit',[]) if not (w<=820 and h=='#ptBox' and r.get('top'))]
                        if r.get('none') or hit or r['over'] or r['cr']<4.5 or not r['inV']:bad.append((w,th,lg,t,r))
        print('sorunlu',len(bad));[print(x) for x in bad[:12]]
        chk('kart: 3 genişlik × 2 tema × 2 dil × 8 araç — çakışma yok, taşma yok, kontrast ≥ 4,5, ekranda',not bad,len(bad))
        await ev(pg,"S.lang='tr';document.documentElement.setAttribute('data-theme','light');true")
        await pg.set_viewport_size({'width':1360,'height':820});await ev(pg,"wsSet('gen');closeModal(false);setTool('line');true")
        await pg.keyboard.press('Escape');await pg.wait_for_timeout(150)
        chk('Esc aracı ve kartı kapatır',not await ev(pg,"!!$('#howC')"))
        # 3B penceresi açıkken kart
        await ev(pg,"wsSet('ins');closeModal(false);v3Open&&v3Open(true);setTool('kolon');true");await pg.wait_for_timeout(300)
        r=await ev(pg,OV);chk('⧉ 3B penceresi açıkken kart çakışmıyor',not r.get('hit'),r)
        await ev(pg,"v3Open&&v3Open(false);setTool(null);true")
        # canlandırma şeridi koyu tema + EN, telefon
        for (w,th,lg) in [(1360,'dark','en'),(390,'dark','tr'),(390,'light','en')]:
            await pg.set_viewport_size({'width':w,'height':820 if w>400 else 800});await ev(pg,f"document.documentElement.setAttribute('data-theme','{th}');S.lang='{lg}';DEMO.k=1;howDemo('rect');true");await pg.wait_for_timeout(1500)
            r=await ev(pg,"(()=>{const d=$('#demoL .dBar').getBoundingClientRect(),hit=[];for(const s of ['#viewbar','#tipAct','#hud','#howC']){const e=$(s);if(!e)continue;const st=getComputedStyle(e);if(st.display==='none')continue;const q=e.getBoundingClientRect();if(!q.width)continue;if(d.left<q.right&&q.left<d.right&&d.top<q.bottom&&q.top<d.bottom)hit.push(s);}return {hit,in:d.left>=0&&d.right<=innerWidth,w:d.width}})()")
            await pg.screenshot(path=f'/home/claude/work/t190_{w}_{th}_{lg}.png')
            await pg.click('#demoL .dStop')
            for i in range(50):
                if not await ev(pg,"DEMO.on"):break
                await pg.wait_for_timeout(150)
            chk(f'canlandırma şeridi {w}px {th} {lg}: ekranda, çakışma yok',r['in'] and not r['hit'],r)
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
