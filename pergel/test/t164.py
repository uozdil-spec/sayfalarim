# t164: görsel tur — koyu tema + EN + telefon 390: donatı, analiz, istinat pencerelerinde taşma ve hata yok; ekran görüntüsü
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
OVF = r"""(()=>{const m=document.querySelector('#modal');if(!m)return {none:1};const box=m.getBoundingClientRect(),bad=[];
  m.querySelectorAll('*').forEach(el=>{const r=el.getBoundingClientRect();if(r.width<2||r.height<2)return;const cs=getComputedStyle(el);
    let sc=false;for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement){const o=getComputedStyle(p).overflowX;if((o==='auto'||o==='scroll')&&p.getBoundingClientRect().right<=innerWidth+1){sc=true;break;}}
    if(!sc&&r.right>innerWidth+1&&cs.position!=='fixed')bad.push((el.tagName+' '+(el.id||'')+' '+(el.textContent||'').trim().slice(0,30)+' R'+Math.round(r.right)));});
  const txt=m.innerText;return {w:Math.round(box.width),right:Math.round(box.right),bad:bad.slice(0,6),nbad:bad.length,hasTR:/[ğışçöü]{1}.{0,3}(dır|lar|ler)\b/.test(txt)&&0,txt:txt.slice(0,160),upI:/[A-Z]İ|İ[A-Z]/.test(txt)&&document.documentElement.lang==='en'};})()"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        res={}
        for W,lang,th in [(390,'en','dark'),(390,'tr','dark'),(1360,'en','dark'),(390,'tr','light')]:
            pg, errs = await setup(b, W, lang)
            await ev(pg,f"(()=>{{S.lang='{lang}';buildStatic();S.theme='{th}';document.documentElement.dataset.theme='{th}';applyTheme();doc.entities=[];insSample1(true);closeModal&&closeModal(false);const y=yukDoc();y.ss3=y.ss*.5;y.s13=y.s1*.5;}})()")
            out={}
            for name,js in [('donati',"S.don=Object.assign({},RCDEF,S.don||{},{t:'kolon',all:true});showDonati();"),('solve',"showSolve();"),('ist',"showIst();")]:
                await ev(pg,"(()=>{"+js+"})()")
                await pg.wait_for_timeout(400)
                o=await ev(pg,OVF); out[name]=o
                await pg.screenshot(path=f'/tmp/v_{W}_{lang}_{th}_{name}.png')
                await ev(pg,"closeModal(false)")
            out['errs']=errs; res[f'{W}-{lang}-{th}']=out
            await pg.close()
        print(json.dumps(res,ensure_ascii=False,indent=1)[:4000])
        for k,o in res.items():
            assert not o['errs'], (k,o['errs'])
            for n in ['donati','solve','ist']:
                assert o[n].get('nbad',0)==0, (k,n,o[n])
                assert not o[n].get('upI'), (k,n,o[n]['txt'])
        await b.close()
asyncio.run(main())
