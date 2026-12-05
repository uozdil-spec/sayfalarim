# t174 — Esnek döşeme (kabuk döşeme, rijit diyafram yok): kütle korunumu, rijit sınıra yakınlık, mod birleştirme + P-Delta çalışır, ekran; OpenSees (ShellDKGQ) karşılaştırması
import asyncio, sys, json, subprocess, os
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
H=os.path.dirname(os.path.abspath(__file__));W='/home/claude/work'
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
        await ev(pg,"doc.entities=[];insSample1(true);closeModal&&closeModal(false);")
        r=await ev(pg,"""(()=>{const y=yukDoc(),A=feSolve(anaModel(),y,{dos:true}),B=feSolve(anaModel(),y,{flex:true});
          const mw=B.masters.map(m=>m.mw.reduce((a,q)=>a+q[2],0)),Ws=B.masters.map((m,i)=>[mw[i],B.mass[i]]);
          const sumF=(()=>{const F=new Float64Array(B.nr);return 0;})();
          y.met='mod';const C=feSolve(anaModel(),y,{flex:true,pd:true});y.met='elf';
          return {TA:A.modes.slice(0,2).map(m=>m.T),TB:B.modes.slice(0,2).map(m=>m.T),Ws,bx:[A.elf.X.Rb,B.elf.X.Rb,B.elf.X.V],flex:B.flex&&B.flex.n,mod:C.elf.X.mod&&[C.elf.X.mod.meff,C.elf.X.mod.beta],pd:C.pd&&C.pd.nE,
            app:[B.stat.applied,B.stat.R.z]};})()""")
        print(r)
        chk('kat kütlesi düğümlere korunarak dağıtıldı',all(abs(a-b)<1e-9*b for a,b in r['Ws']))
        chk('kompakt planda esnek ≈ rijit (T1, T2 %1)',all(abs(a/b-1)<.01 for a,b in zip(r['TB'],r['TA'])),(r['TA'],r['TB']))
        chk('taban kesmesi = deprem yükü (esnek)',abs(abs(r['bx'][1])-r['bx'][2])<1e-6*r['bx'][2],r['bx'])
        chk('düşey denge (esnek)',abs(r['app'][0]-r['app'][1])<1e-6*r['app'][0],r['app'])
        chk('mod birleştirme + P-Delta esnekte çalışır',r['mod'] and r['mod'][0]>.9 and r['pd']>0,(r['mod'],r['pd']))
        # ekran: Analiz penceresinde seçenek
        await ev(pg,"yukDoc().flex=true;showSolve()");await pg.wait_for_timeout(500)
        t=await ev(pg,"(()=>{const c=$('#slFx');return [!!c,c&&c.checked,!!/Esnek döşemeli kat/.test($('#modal').textContent)];})()")
        chk('Analiz penceresi: esnek döşeme kutusu ve satırı',t==[True,True,True],t)
        await pg.set_viewport_size({'width':390,'height':800});await pg.wait_for_timeout(200)
        ov=await ev(pg,"(()=>{let n=0;$('#modal').querySelectorAll('label,p').forEach(e=>{if(e.closest('[style*=overflow]'))return;const r=e.getBoundingClientRect();if(r.width&&r.right>innerWidth+1)n++;});return n;})()")
        chk('telefon 390 taşma yok',ov==0,ov)
        await ev(pg,"closeModal(false);yukDoc().flex=false")
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    # OpenSees
    subprocess.run([sys.executable,f'{H}/opensees/osdump_flex.py',f'{W}/os_flex.json'],check=True,cwd=W,stderr=subprocess.DEVNULL)
    subprocess.run([sys.executable,f'{H}/opensees/osrun_flex.py',f'{W}/os_flex.json',f'{W}/os_flex_out.json'],check=True,cwd=W,stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL)
    R=json.load(open(f'{W}/os_flex_out.json'))
    for n,x in R.items():
        chk(n+' OpenSees periyot (≤%0,5)',x['T_fark']<=.005,round(x['T_fark'],5))
        chk(n+' OpenSees deprem yer değiştirmesi X/Y (≤%1)',x['u_X']<=.01 and x['u_Y']<=.01,(round(x['u_X'],5),round(x['u_Y'],5)))
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
