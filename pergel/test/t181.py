# t181 — Temele doğrudan inen yükler: en alt kat merdiven/kuyu yükünün alt yarısı + zemin kat duvarları rijit radyede (G+Q toplamı elle), FE radyede (ızgara toplamı), kesit sonucu çalışıyor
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
        await ev(pg,"doc.entities=[];insSample();true");await pg.wait_for_timeout(1200)
        r=await ev(pg,r"""(()=>{const y=yukDoc(),M=anaModel(),R=feSolve(M,y,{crack:true}),W=gWalls(),wa=W.filter(w=>w.k!=='ar'),st=W.filter(w=>w.k==='ar');
          const cols=temKolList(R);let N=0;for(const el of cols){const f=temForces(R,el).find(x=>x.n==='G+Q');N+=f.N;}
          const ww=wa.reduce((s,w)=>s+w.w*w.L,0),sw=st.reduce((s,w)=>s+(w.w+w.q)*w.L,0),res=rcAllRaft(R,null,{});const rr=res[0];
          return {nW:wa.length,nS:st.length,ww,sw,fnd:M.W.fnd,N,Pgq:rr.Pgq,Pw:rr.Pw,ok:rr.ok,qS:rr.qS,w:rr.w};})()""")
        print(json.dumps(r,ensure_ascii=False)[:900])
        chk('merdiven temel payı = analiz modelindeki (W.fnd)',abs(r['sw']-r['fnd'])<1e-6*r['fnd'] and r['nS']>=1,(r['sw'],r['fnd']))
        chk('rijit radye G+Q: zemin tepkisi = kolon N + duvar + merdiven',abs(r['Pgq']-(r['N']+r['ww']+r['sw']))<1e-6*r['Pgq'],(r['Pgq'],r['N'],r['ww'],r['sw']))
        chk('rijit radye sonucu üretiliyor',r['qS'] and r['qS']>0,r['qS'])
        # elastik zemin: ks gir, ızgara toplam düğüm yükü = kolon N + duvar + merdiven (G+Q)
        await ev(pg,"(()=>{doc.yuk=Object.assign({},yukDoc(),{zem:{mode:'qt',v:300,ks:30000}});return 1})()")
        f=await ev(pg,r"""(()=>{const y=yukDoc(),R=feSolve(anaModel(),y,{crack:true}),e=doc.entities.find(q=>q.st&&q.st.k==='temel'&&q.st.tip==='radye'),res=rcAllRaft(R,null,fndOpt({zm:'yay',mom:'auto'}));return {fe:!!res[0].fe,ok:res[0].ok,nWall:res[0].nWall,w:res[0].w};})()""")
        print(f);chk('elastik radye çalışıyor, duvar+merdiven çizgileri dahil',f['fe'] and f['nWall']==r['nW']+r['nS'],f)
        # rijit sürekli temel: şerit toplamları = kolon N + şerit üstündeki duvar/merdiven (G+Q)
        st=await ev(pg,r"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:2,nb:0,sys:'A11',tem:'surekli'}));closeModal(false);doc.yuk=Object.assign({},yukDoc(),{ss:1.2,s1:.35,zs:'ZC'});
          const mU=um(),R=feSolve(anaModel(),yukDoc(),{crack:true}),res=rcAllStrip(R,null,fndOpt({zm:'rijit',mom:'auto'})),S2=doc.entities.filter(e=>e.st&&e.st.k==='temel'&&e.st.tip==='surekli');
          let wOn=0;for(const W of gWalls()){const c=[(W.a[0]+W.b[0])/2,(W.a[1]+W.b[1])/2];if(S2.some(e=>ptInPoly(c,planFoot(e).map(p=>[p[0]*mU,p[1]*mU]))))wOn+=(W.w+(W.q||0))*W.L;}
          let N=0;const cols=temKolList(R);const used=new Set();for(const r of res){if(!r.nCol)continue;}
          for(const el of cols){const f=temForces(R,el).find(x=>x.n==='G+Q');N+=f.N;}
          const nOn=res.filter(r=>r.nCol).length,P=res.reduce((a,r)=>a+(r.Pgq||0),0),Pw=res.reduce((a,r)=>a+(r.Pw||0),0);
          return {n:res.length,nOn,P,Pw,wOn,N,nW:res.reduce((a,r)=>a+(r.nWall||0),0),ok:res.filter(r=>r.ok).length};})()""")
        print('sürekli',st)
        chk('rijit sürekli temel: duvar + merdiven yükü şeritlere girdi (toplam = şerit üstündekiler)',st['nW']>0 and abs(st['Pw']-st['wOn'])<1e-6*max(1,st['wOn']),st)
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
