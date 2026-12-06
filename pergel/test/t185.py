# t185 — Korunumlu kaçış merdiveni (Yangın Yön. md. 38/3, 47, 48/5): 8 kat konutta 1. merdiven duvarla çevrili, kapı 90 dk; okulda tümü, kapı 60 dk; 3 kat konutta yok; çakışma 0
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
Q=r"""(()=>{const W=doc.entities.filter(e=>e.ar&&e.ar.k==='duvar'&&e.ar.kor),doors=W.flatMap(e=>(e.ar.ac||[]).filter(a=>a.k==='kapi').map(a=>[a.ad,a.w,a.yk])),hol=doc.entities.filter(e=>e.ar&&e.ar.k==='korkuluk'&&e.ar.side==='hol').length,ks=bldDoc().k.length,
  mer=doc.entities.filter(e=>e.ar&&e.ar.k==='merdiven').length,cl=clashFind(),t=$('#modal').textContent;
  let ov=[];const m=um();for(const w of W)for(const q of doc.entities.filter(e=>(e.ar&&(e.ar.k==='merdiven'||e.ar.k==='korkuluk'))&&e.kat===w.kat)){let v=0;try{v=OK.getVolume(OK.common(occShape(w),occShape(q)))}catch(er){}if(v*m**3>1e-6)ov.push([w.ad,q.ad,v*m**3]);}
  return {nW:W.length,doors,hol,ks,mer,cl:cl.length,cls:cl.slice(0,3).map(c=>[c.a.ad,c.b.ad,+c.v.toFixed(4)]),ov,msg:t.includes('Korunumlu kaçış merdiveni')?t.slice(t.indexOf('Korunumlu kaçış merdiveni'),t.indexOf('Korunumlu kaçış merdiveni')+400):''};})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        async def build(o):
            await ev(pg,"(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');return 1})()");await pg.wait_for_timeout(400);await ev(pg,"closeModal(false)");await ev(pg,"(()=>{binaBuild(Object.assign({},BINA0,"+o+"));return 1})()");await pg.wait_for_timeout(800)
            r=await ev(pg,Q);await ev(pg,'closeModal(false)');return r
        r=await build("{nk:8,dx:'4*5',pf:false}");print('8 kat',json.dumps(r,ensure_ascii=False)[:600])
        chk('8 kat konut (yapı yük. 24 m): 1 merdiven korunumlu, 8 katta 3 duvar, 8 kapı 90 dk',r['nW']==24 and len(r['doors'])==8 and all(d[2]==90 for d in r['doors']),(r['nW'],r['doors'][:2]))
        chk('8 kat: korunumlu merdivende hol korkuluğu kalktı, diğerinde var',r['hol']==7,r['hol'])
        chk('8 kat: çakışma yok, duvarlar merdiven/korkulukla kesişmiyor',r['cl']==0 and not r['ov'],(r['cls'],r['ov']))
        chk('8 kat: pencerede md. 38/3 + 47/3',('38/3' in r['msg']) and ('90 dk' in r['msg']),r['msg'][:160])
        r=await build("{nk:3,kul:'okul',pf:false}");print('okul',json.dumps(r,ensure_ascii=False)[:400])
        chk('3 kat okul: merdiven korunumlu (md. 38/3), kapı 60 dk, çakışma 0',r['nW']==9 and len(r['doors'])==3 and all(d[2]==60 for d in r['doors']) and r['cl']==0 and not r['ov'],(r['nW'],r['doors'],r['cls'],r['ov']))
        r=await build("{nk:3,pf:false}")
        chk('3 kat konut: korunumlu duvar yok (md. 48/5-a)',r['nW']==0 and r['msg']=='',r['nW'])
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
