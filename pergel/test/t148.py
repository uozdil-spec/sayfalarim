import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def main():
    txt=open('/home/claude/work/pergel-pozlar-2026.json',encoding='utf-8').read()
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await pg.evaluate("t=>{window.__pz=t;}",txt)
        r=await ev(pg,"""(async()=>{const n=await pozImport(window.__pz);const L=await pozLoad();const by={};for(const x of L.p)by[x[0]]=(by[x[0]]||0)+1;
          const c30=pozGet('15.150.1006'),f=pozFind('beton c 30/37','',50).map(x=>x[1]),r10=L.p.filter(x=>x[0]==='ÇŞB'&&/^10\\./.test(x[1])).length,dsi=L.p.filter(x=>x[0]==='DSİ'&&/^5[01]\\./.test(x[1])).length;
          const rec=await listRecent();
          /* ikinci içe aktarma çoğaltmaz */const n2=await pozImport(window.__pz);const L2=await pozLoad();
          return {n,by,c30,f:f.includes('15.150.1006'),r10,dsi,rec:rec.some(x=>x.key==='§poz'),tot2:L2.p.length,tot:L.p.length}})()""")
        print(r)
        assert r['n']==19206 and r['by']=={'ÇŞB':13393,'İLB':2962,'DSİ':1766,'PTT':249,'KGM':836}
        assert 'C 30/37' in r['c30'][2] and r['c30'][3]=='m³' and r['f'] and r['r10']==0 and r['dsi']==0 and not r['rec'] and r['tot2']==r['tot']
        # kalıcılık: sayfayı yeniden yükle
        await pg.reload()
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        q=await ev(pg,"""(async()=>{POZL=null;const L=await pozLoad();return L.p.length})()""")
        print('reload',q); assert q==19206
        # hakediş: kütüphaneden ekle + poz yazınca tanım/birim
        h=await ev(pg,"""(async()=>{loadDoc(newDoc());showHakedis('p');await pozLoad();document.querySelector('#hkLib').click();await new Promise(r=>setTimeout(r,300));
          const qi=document.querySelector('#pzQ');qi.value='15.160.1003';qi.oninput();await new Promise(r=>setTimeout(r,400));const b=document.querySelector('[data-pzi]');b.click();
          const it=hkDoc().it.slice();[...document.querySelectorAll('#modal button')].find(x=>/Bitti|Done/.test(x.textContent)).click();await new Promise(r=>setTimeout(r,300));
          document.querySelector('#hkAdd').click();await new Promise(r=>setTimeout(r,100));const ins=[...document.querySelectorAll('input[data-k$=".poz"]')];const last=ins[ins.length-1];last.value='15.220.1015';last.onchange();
          return {it,h:hkDoc().it}})()""")
        print(h); assert h['it'][0]['poz']=='15.160.1003' and h['it'][0]['u']=='ton' and 'nervürlü' in h['it'][0]['d']
        assert h['h'][-1]['u']=='m²' and 'tuğla' in h['h'][-1]['d']
        # inşaat metrajı öneri pozları
        m=await ev(pg,"""(()=>{closeModal&&closeModal(false);insSample1(true);closeModal&&closeModal(false);const Q=insQ(doc.entities.filter(e=>e.st||e.ar));return Q.filter(r=>r.pz).map(r=>[r.type,r.pz])})()""")
        print(m); d=dict(m)
        assert any(v=='15.150.1006' for v in d.values()) and any(v=='15.220.1015' for v in d.values()) and any(v=='15.180.1003' for v in d.values())
        print('errs',errs); assert not errs
asyncio.run(main())
