# t175 — Gerilme analizi 1. adım: dört yüzlü ağ (fTetWild): hacim kesin hacimle, yüz eşleme, ters eleman yok; araç paneli, telefon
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
        r=await ev(pg,"""(async()=>{doc.entities=[];const L0=doc.layers[0].id,add=e=>{e.l=L0;addEnt(e);return e;},R={};
          const bx=add({t:'box',p:[0,0,0],sx:200,sy:100,sz:50,rot:0});
          const cy=add({t:'cyl',c:[400,0,0],r:50,h:200});
          let a=add({t:'box',p:[0,300,0],sx:200,sy:200,sz:20,rot:0}),h=add({t:'cyl',c:[0,300,-10],r:30,h:40});const pl=boolRun('s',a,[h]);
          for(const [k,e] of [['kutu',bx],['silindir',cy],['delikli',pl]]){const m=await feaMesh(e,{lvl:'orta'});const seen=new Set(m.Bf);R[k]={nn:m.nn,ne:m.ne,vol:m.vol,vol0:m.vol0,neg:m.neg,q:m.qmin,dmax:m.dmax,dg:m.dg,nf:m.nf,used:seen.size,un:seen.has(-1),ms:m.ms};}
          return R;})()""")
        for k,v in r.items():
            print(k,json.dumps(v))
            chk(k+': ağ hacmi kesin hacimle %0,5',abs(v['vol']/v['vol0']-1)<.005,round(abs(v['vol']/v['vol0']-1)*100,4))
            chk(k+': ters/dejenere eleman yok',v['neg']==0 and v['q']>0,(v['neg'],round(v['q'],3)))
            chk(k+': her dış üçgen bir katı yüzüne eşlendi, tüm yüzler var',(not v['un']) and v['used']==v['nf'],(v['used'],v['nf']))
            chk(k+': yüzeyden sapma < köşegenin %0,5’i',v['dmax']<.005*v['dg'],(v['dmax'],v['dg']))
        # araç akışı
        await ev(pg,"setTool('fea')");await pg.wait_for_timeout(200)
        await clickW(pg,1,.5,.5)
        n=await ev(pg,"S.feaId");chk('katıya tıklayınca parça seçildi',n is not None,n)
        await pg.click('#feaGo');
        for i in range(60):
            await pg.wait_for_timeout(500)
            if await ev(pg,"!!(FEA&&FEA.ne&&$('#feaSh'))"):break
        s=await ev(pg,"[FEA.ne,!!feaG,$('#ptBox').textContent.includes('Ağ hacmi')]")
        chk('Ağ oluştur: panelde sonuç ve ekranda ağ',s[0]>0 and s[1] and s[2],s)
        await pg.screenshot(path='/home/claude/work/fea1360.png')
        await pg.set_viewport_size({'width':390,'height':800});await pg.wait_for_timeout(300)
        ov=await ev(pg,"(()=>{let n=0;$('#ptBox').querySelectorAll('*').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>innerWidth+1)n++;});return n;})()")
        chk('telefon 390 panel taşmıyor',ov==0,ov)
        await pg.screenshot(path='/home/claude/work/fea390.png')
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
