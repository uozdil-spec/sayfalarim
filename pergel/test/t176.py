# t176 — Gerilme analizi 2. adım: TET10 çözücü (çekme çubuğu, konsol Timoshenko, delikli levha Kirsch/Heywood), eğri yüzeyin kesin izlenmesi, panel akışı (malzeme, yüz seçerek mesnet/yük, Çöz), geri al, kaydet-aç, telefon, EN
import asyncio, sys, json, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
FB=r"""window.faceBy=(m,test)=>{const acc=new Map();const X=m.X,B=m.B;for(let t=0;t<B.length/3;t++){const P=k=>[X[B[t*3+k]*3],X[B[t*3+k]*3+1],X[B[t*3+k]*3+2]],a=P(0),b=P(1),c=P(2),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);const f=m.Bf[t];if(!acc.has(f))acc.set(f,{n:[0,0,0],c:[0,0,0],k:0});const q=acc.get(f);for(let i=0;i<3;i++){q.n[i]+=n[i]/l;q.c[i]+=(a[i]+b[i]+c[i])/3;}q.k++;}
 for(const [f,q] of acc){const n=q.n.map(x=>x/q.k),c=q.c.map(x=>x/q.k);if(test(n,c))return {f,p:c.map(x=>x/um())};}return null;};true"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,FB)
        r=await ev(pg,r"""(async()=>{doc.entities=[];const L0=doc.layers[0].id,add=e=>{e.l=L0;addEnt(e);return e;},R={},mU=um();
          const bar=add({t:'box',p:[500,50,0],sx:1000,sy:100,sz:100,rot:0});let m=await feaMesh(bar,{lvl:'orta'});
          const x0=faceBy(m,n=>n[0]<-.99).f,y0=faceBy(m,n=>n[1]<-.99).f,z0=faceBy(m,n=>n[2]<-.99).f,x1=faceBy(m,n=>n[0]>.99).f;
          let s=feaSolve(m,{mat:'s235',bc:[{k:'slide',f:[x0]},{k:'slide',f:[y0]},{k:'slide',f:[z0]}],ld:[{k:'force',f:[x1],v:[1e4,0,0]}]});let sx=[1e30,-1e30];for(let i=0;i<s.nn;i++){sx[0]=Math.min(sx[0],s.S[i*6]);sx[1]=Math.max(sx[1],s.S[i*6]);}
          R.bar={um:s.um,sx,R:s.R,mU};
          s=feaSolve(m,{mat:'s235',bc:[{k:'fix',f:[x0]}],ld:[{k:'force',f:[x1],v:[0,0,-1e3]}]});let uz=0;const X=m.q10.X;let n2=0;for(let i=0;i<s.nn;i++)if(X[i*3]>1000*mU*.99999){uz+=s.u[i*3+2];n2++;}
          R.kon={uz:uz/n2,R:s.R};
          s=feaSolve(m,{mat:'s235',bc:[{k:'fix',f:[x0]}],ld:[{k:'grav'}]});R.grav={R:s.R,W:7850*9.81*(1000*mU)*(100*mU)**2};
          doc.entities=[];let a=add({t:'box',p:[25,5,0],sx:50,sy:10,sz:1,rot:0}),c=add({t:'cyl',c:[0,0,-1],r:2,h:3});const pl=boolRun('s',a,[c]);
          m=await feaMesh(pl,{h:.01});const q10=feaTet10(m);let dr=0;const cy=m.FA.findIndex(x=>x&&x.k==='c');
          for(let t=0;t<m.Bf.length;t++)if(m.Bf[t]===cy)for(let k=0;k<6;k++){const v=q10.B6[t*6+k];dr=Math.max(dr,Math.abs(Math.hypot(q10.X[v*3],q10.X[v*3+1])-.02));}
          const fx0=faceBy(m,n=>n[0]<-.99).f,fy0=faceBy(m,n=>n[1]<-.99).f,fz0=faceBy(m,n=>n[2]<-.99).f,fx1=faceBy(m,n=>n[0]>.99).f;
          s=feaSolve(m,{mat:'s235',bc:[{k:'slide',f:[fx0]},{k:'slide',f:[fy0]},{k:'slide',f:[fz0]}],ld:[{k:'force',f:[fx1],v:[1e4,0,0]}]});const Xp=m.q10.X;let sm=-1e30;for(let i=0;i<s.nn;i++)if(Xp[i*3]<1e-6&&s.S[i*6]>sm)sm=s.S[i*6];
          R.kirsch={Kt:sm/1e7,dr,cyl:cy};return R;})()""")
        print(json.dumps(r))
        bar=r['bar'];mU=bar['mU'];L=1000*mU;bh=100*mU;A=bh*bh;sg=1e4/A
        chk('çekme çubuğu: uç yer değiştirme σL/E',abs(bar['um']/(sg*L/200e9)-1)<1e-3,(bar['um'],sg*L/200e9))
        chk('çekme çubuğu: σx her düğümde P/A',abs(bar['sx'][0]/sg-1)<1e-4 and abs(bar['sx'][1]/sg-1)<1e-4,bar['sx'])
        chk('çekme çubuğu: tepki = −yük',abs(bar['R'][0]+1e4)<1e-3,bar['R'])
        I=bh**4/12;E=200e9;G=E/2.6;d=1e3*L**3/(3*E*I)+1e3*L/(5/6*G*A)
        chk('konsol: uç sehimi Timoshenko PL³/3EI+PL/κGA ±%3',abs(-r['kon']['uz']/d-1)<.03,(r['kon']['uz'],d))
        chk('öz ağırlık: düşey tepki = ρgV',abs(r['grav']['R'][2]/r['grav']['W']-1)<1e-6,r['grav'])
        k=r['kirsch'];kh=(2+(1-.2)**3)/(1-.2)
        chk('delikli levha (d/W=0,2): Kt Heywood %s, 3B orta düzlem ≤ +%%6'%round(kh,3),kh*.99<k['Kt']<kh*1.06,k['Kt'])
        chk('eğri yüzey: delik yüzündeki köşe + orta düğümler gerçek silindirde (<1 µm)',k['cyl']>=0 and k['dr']<1e-6,k['dr'])
        # panel akışı
        await ev(pg,"doc.entities=[];(()=>{const e={t:'box',p:[500,50,0],sx:1000,sy:100,sz:100,rot:0,l:doc.layers[0].id};addEnt(e);})();zoomFit&&zoomFit();true")
        await ev(pg,"setTool('fea')");await pg.wait_for_timeout(200)
        await clickW(pg,1,.5,.5)
        if not await ev(pg,"S.feaId!=null"):await ev(pg,"S.feaId=doc.entities[0].id;feaPanel();true")
        await pg.click('#feaGo')
        for i in range(60):
            await pg.wait_for_timeout(500)
            if await ev(pg,"!!(FEA&&FEA.ne&&$('#feaC'))"):break
        chk('ağdan sonra malzeme/mesnet/yük bölümü',await ev(pg,"!!$('#feaC')&&!!$('#feaSv')"))
        await pg.click('[data-add="fix"]');chk('mesnet eklenince yüz seçme açık',await ev(pg,"feaPk===0"))
        await ev(pg,"feaPickFace({p:faceBy(FEA,n=>n[0]<-.99).p});true")
        await pg.click('[data-pk="0"]')
        await pg.click('[data-add="force"]')
        await ev(pg,"feaPickFace({p:faceBy(FEA,n=>n[0]>.99).p});true")
        c=await ev(pg,"JSON.stringify(doc.entities[0].fea)");print(c)
        chk('yüzler katıya kaydedildi (1 mesnet yüzü, 1 kuvvet yüzü, kuvvet −10 kN z)',json.loads(c)['it'][0]['f'].__len__()==1 and json.loads(c)['it'][1]['v']==[0,0,-10])
        await pg.fill('[data-v="1:2"]','-1');await pg.dispatch_event('[data-v="1:2"]','change')
        await pg.click('#feaSv')
        for i in range(60):
            await pg.wait_for_timeout(500)
            if await ev(pg,"!!$('.feaR')"):break
        t=await ev(pg,"$('.feaR').textContent");print(t)
        um=await ev(pg,"FEA.res.um")
        chk('Çöz: sonuç kutusu, denge ✓, sehim formülle ±%3',('✓' in t) and abs(um/d-1)<.03,um)
        chk('güvenlik katsayısı gösterildi',('fy/σvM' in t))
        await pg.screenshot(path='/home/claude/work/fea2_1360.png')
        mp=await ev(pg,"(()=>{let vc=0;feaG&&feaG.traverse(o=>{if(o.geometry&&o.geometry.getAttribute('color'))vc++;});return [FEA.rv,vc,!!$('#feaRv'),!!$('#feaDf')];})()")
        chk('renk haritası: çözünce von Mises haritası çizildi, lejant + seçenekler',mp[0]=='vm' and mp[1]>0 and mp[2] and mp[3],mp)
        await pg.check('#feaDf');await pg.wait_for_timeout(200)
        dz=await ev(pg,"(()=>{let mn=1e30;feaG.traverse(o=>{const a=o.geometry&&o.geometry.getAttribute('color')&&o.geometry.getAttribute('position');if(a)for(let i=2;i<a.array.length;i+=3)mn=Math.min(mn,a.array[i]);});return [mn+O[2],feaDefSc(FEA)*FEA.res.um/FEA.dg];})()")
        chk('şekil değiştirmiş görünüm: uç aşağı iner, ölçek = köşegenin %5i',dz[0]<-1 and abs(dz[1]-.05)<1e-9,dz)
        await pg.select_option('#feaRv','u');await pg.wait_for_timeout(200)
        lg=await ev(pg,"$('#ptBox').textContent.includes('Yer değiştirme')&&feaResVal(FEA).hi")
        chk('yer değiştirme haritası: üst değer = en büyük yer değiştirme mm',abs(lg-await ev(pg,'FEA.res.um*1000'))<1e-9,lg)
        await pg.screenshot(path='/home/claude/work/fea3_1360.png')
        await ev(pg,"undo();true");await pg.wait_for_timeout(200)
        chk('geri al: son değişiklik (kuvvet değeri) döner',await ev(pg,"doc.entities[0].fea.it[1].v[2]")==-10)
        sv=await ev(pg,"JSON.parse(JSON.stringify(cleanDoc?cleanDoc(doc):doc)).entities[0].fea.it.length")
        chk('kaydet: ayarlar dosyaya yazılıyor',sv==2,sv)
        await pg.set_viewport_size({'width':390,'height':800});await pg.wait_for_timeout(300);await ev(pg,"feaPanel();true")
        ov=await ev(pg,"(()=>{let n=0;$('#ptBox').querySelectorAll('*').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>innerWidth+1)n++;});return n;})()")
        chk('telefon 390 panel taşmıyor',ov==0,ov)
        await pg.screenshot(path='/home/claude/work/fea2_390.png')
        await ev(pg,"S.lang='en';(typeof applyLang==='function')&&applyLang();feaPanel();true");await pg.wait_for_timeout(200)
        ov=await ev(pg,"(()=>{let n=0;$('#ptBox').querySelectorAll('*').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>innerWidth+1)n++;});return n;})()")
        chk('EN 390 taşma yok',ov==0,ov)
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
