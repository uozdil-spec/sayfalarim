# t200 — Elle yığma: kiriş aracında Yatay hatıl, kolon aracında Düşey hatıl (ad/katman), taşıyıcı duvarda otomatik lento (ekle/taşı/sil/duvar sil/ayar)
import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
LN="doc.entities.filter(e=>e.ar&&e.ar.k==='lento')"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        r=await ev(pg,"""(()=>{loadDoc(newDoc());wsSet('ins');closeModal(false);const k=1/um(),B=bldDoc();B.k=[{id:1,ad:'Zemin',kot:0,h:3}];B.nk=2;B.ak=1;katSet(1);
          const C=[[0,0],[5,0],[5,4],[0,4]].map(q=>[q[0]*k,q[1]*k]),ws=[];for(let i=0;i<4;i++){const e=wallMake(C[i],C[(i+1)%4],{tip:'ytugla',t:29});if(e)ws.push(e);}commit(ws);
          S.str=Object.assign(S.str||{},{kiris:{ks:'29/42',tip:'hatil'},kolon:{ks:'30/30',tip:'hatil',an:'auto',up:false,ox:0,oy:0,rot:0},doseme:{ks:'12',tip:'kirisli'}});
          const hs=[];for(let i=0;i<4;i++){const e=strBar('kiris',C[i],C[(i+1)%4],strSet('kiris'));if(e)hs.push(e);}strCommit(hs);
          const cs=[];for(const c of C){const e=strKolon([c[0],c[1],0],strSet('kolon'));if(e)cs.push(e);}strCommit(cs);
          return {h:hs.map(e=>[e.st.tip,e.ad,e.l]),c:cs.map(e=>[e.st.tip,e.ad])};})()""")
        chk('kiriş aracı Yatay hatıl: tip hatil, ad YH…',all(x[0]=='hatil' and x[1].startswith('YH') for x in r['h']) and len(r['h'])==4,r['h'])
        chk('kolon aracı Düşey hatıl: tip hatil, ad DH…',all(x[0]=='hatil' and x[1].startswith('DH') for x in r['c']) and len(r['c'])==4,r['c'])
        ly=await ev(pg,"(()=>{const e=doc.entities.find(e=>e.st&&e.st.tip==='hatil'&&e.st.k==='kiris'),f=doc.entities.find(e=>e.st&&e.st.tip==='hatil'&&e.st.k==='kolon');const nm=l=>(doc.layers.find(q=>q.id===l)||{}).name;return [nm(e.l),nm(f.l)];})()")
        chk('katmanlar Yatay hatıllar / Düşey hatıllar',ly==['Yatay hatıllar','Düşey hatıllar'],ly)
        # pencere ekle → lento
        await ev(pg,"(()=>{const k=1/um();S.ar=Object.assign(S.ar||{},{pencere:{w:120,h:120,p:90}});pushUndo();openingAdd([2.5*k,0,0],'pencere');})();true")
        r=await ev(pg,f"(()=>{{const L={LN};return L.map(e=>[okVol(e)*Math.pow(um(),3),occBB(e).P[0][0]*um(),e.ar.wid]);}})()")
        chk('pencere eklenince lento otomatik (hacim (1,2+0,4)·0,29·0,2)',len(r)==1 and abs(r[0][0]-1.6*.29*.2)<1e-9,r)
        x0=r[0][1] if r else None
        # pencereyi taşı
        await ev(pg,"(()=>{const w=doc.entities.find(e=>e.ar&&e.ar.k==='duvar'&&(e.ar.ac||[]).length);pushUndo();w.ar.ac[0].s+=1/um();wallRebuild(w);})();true")
        r=await ev(pg,f"(()=>{{const L={LN};return L.map(e=>occBB(e).P[0][0]*um());}})()")
        chk('pencere 1 m taşınınca lento da 1 m kayar (tek lento)',len(r)==1 and abs(r[0]-x0-1)<1e-6,(r,x0))
        w=await ev(pg,"yigmaCheck(null).map(r=>r[1]).join(' | ')")
        chk('Denetim: lento yok / yatay hatıl yok uyarısı yok',('lento yok' not in w) and ('yatay hatıl yok' not in w),w[:300])
        # pencereyi sil
        await ev(pg,"(()=>{const w=doc.entities.find(e=>e.ar&&e.ar.k==='duvar'&&(e.ar.ac||[]).length);pushUndo();w.ar.ac.splice(0,1);wallRebuild(w);})();true")
        chk('pencere silinince lento da silinir',await ev(pg,f"{LN}.length")==0)
        # yeniden ekle, sonra duvarı sil
        await ev(pg,"(()=>{const k=1/um();pushUndo();openingAdd([2.5*k,0,0],'pencere');const w=doc.entities.find(e=>e.ar&&e.ar.k==='duvar'&&(e.ar.ac||[]).length);sel.clear();sel.add(w.id);deleteSel();})();true")
        chk('duvar silinince lentosu da gider',await ev(pg,f"{LN}.length")==0)
        # ayar kapalı
        await ev(pg,"(()=>{S.lenAuto=false;const k=1/um();pushUndo();openingAdd([5*k,2,0],'pencere');})();true")
        n=await ev(pg,"[doc.entities.filter(e=>e.ar&&e.ar.k==='duvar').reduce((a,e)=>a+(e.ar.ac||[]).length,0),"+LN+".length]")
        chk('Ayarlar: otomatik lento kapalıyken lento konmaz',n[0]==1 and n[1]==0,n)
        await ev(pg,"S.lenAuto=true;true")
        # betonarme dolgu duvarı (tuğla) lento almaz
        await ev(pg,"(()=>{const k=1/um(),e=wallMake([0,6*k],[5*k,6*k],{tip:'tugla',t:19});commit([e]);pushUndo();openingAdd([2.5*k,6*k,0],'pencere');})();true")
        n=await ev(pg,f"{LN}.length")
        chk('taşıyıcı olmayan (dolgu tuğla) duvarda lento yok',n==0,n)
        # sihirbaz: lento sayısı = boşluk sayısı
        await ev(pg,"binaBuild(Object.assign({},BINA0,{nk:2,nb:0,dx:'3*5',dy:'2*4.5',dos:'12',bc:'C25',sys:'E21',ymal:'ygaz',duv:true,pf:false,mer:false}));closeModal(false);true")
        n=await ev(pg,"[doc.entities.filter(isTasW).reduce((a,e)=>a+(e.ar.ac||[]).length,0),"+LN+".length,(clashFind(true)||[]).length]")
        chk('Yeni bina (yığma): lento sayısı = boşluk sayısı, çakışma 0',n[0]==n[1] and n[0]>0 and n[2]==0,n)
        # kiriş aracı panelinde tür seçimi
        await ev(pg,"setTool('kiris');true");await pg.wait_for_timeout(200)
        o=await ev(pg,"[...document.querySelectorAll('#stTip option')].map(x=>x.value)")
        await ev(pg,"(()=>{const t=$('#stTip');t.value='hatil';t.dispatchEvent(new Event('change',{bubbles:true}));})();true");await pg.wait_for_timeout(200)
        ks=await ev(pg,"$('#stKs').value")
        chk('kiriş aracında Kiriş / Yatay hatıl seçimi; hatıl seçince kesit duvar kalınlığı / 30+döşeme',o==['','hatil'] and ks=='25/42',(o,ks))
        await ev(pg,"setTool(null);true")
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
