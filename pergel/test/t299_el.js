/* elektrik iç tesisatı: örnekler — kurulum, linye sınırları, Ib ≤ In ≤ Iz, talep formülü, gerilim düşümü bağımsız (geometriden ΣPℓ), kutuların yapı/eşya/boru/duvarla çakışması */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const Q=(W.parent&&W.parent.location.search.match(/only=([a-z,]+)/)||[])[1],on=k=>!Q||Q.split(',').includes(k);
  const run=async(fn,nm)=>{ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev(fn+'()');
    for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
    log(nm+': '+ev(`(()=>{try{closeModal(false);}catch(e){}const oto=doc.entities.filter(e=>e.el).length;const t0=performance.now();const R=elBuild();const dt=performance.now()-t0;if(!R)return 'yok';
      const u=um(),c=ucm(),Y=ELY;const E=doc.entities.filter(e=>e.el),lin=E.filter(e=>e.el.k==='linye'),dv=E.filter(e=>e.t==='box');
      const len=P=>{let s=0;for(let i=1;i<P.length;i++)s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],P[i][2]-P[i-1][2]);return s*u;};
      /* bağımsız ΣPℓ: koşu çizgisinde cihazın tavan noktasına kadarki boy + iniş */
      let mErr=0,eErr=0,nLin=0,lim=0,izBad=0;const key=e=>e.el.u+'.'+e.el.n;const runs=new Map(),drops=new Map();for(const e of lin){const k=key(e);if(e.el.drop){(drops.get(k)||drops.set(k,[]).get(k)).push(e);}else runs.set(k,e);}
      for(const [k,r] of runs){nLin++;const P=r.pts,l=r.el,ds=dv.filter(d=>d.el.n===l.n&&String(d.el.u)===String(l.u)&&d.el.k!=='pano');let M=0;
        for(const d of ds){let best=-1,acc=0,cum=[0];for(let i=1;i<P.length;i++){acc+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],P[i][2]-P[i-1][2]);cum.push(acc);}
          const dr0=d.el.k!=='lamba'?(drops.get(k)||[]).find(q=>Math.hypot(q.pts[0][0]-d.p[0],q.pts[0][1]-d.p[1])<.05):null,zj=d.el.k==='lamba'?d.p[2]+d.sz:dr0?dr0.pts[0][2]:NaN;for(let i=1;i<P.length;i++)if(Math.hypot(P[i][0]-d.p[0],P[i][1]-d.p[1])<.05&&Math.abs(P[i][2]-zj)<.05){best=i;break;}
          if(best<0){M=NaN;break;}let ell=cum[best]*u;if(d.el.k!=='lamba'){const dr=(drops.get(k)||[]).find(q=>Math.hypot(q.pts[0][0]-d.p[0],q.pts[0][1]-d.p[1])<.05);ell+=dr?len(dr.pts):NaN;}M+=d.el.W*ell;}
        const rel=Math.abs(M-l.M)/Math.max(1,l.M);mErr=Math.max(mErr,isNaN(rel)?9:rel);const e=200*l.M/(56*l.S*230*230);eErr=Math.max(eErr,Math.abs(e-l.e));
        if((l.t==='a'&&l.nd>Y.lMax)||(l.t==='p'&&(l.nd>Y.pMax||l.P>Y.pVA)))lim++;const Iz=elIz(l.S,1);if(!(l.I<=l.In+1e-9&&l.In<=Iz+1e-9))izBad++;}
      /* bölümler: talep, faz, kolon Ib ≤ In ≤ Iz, toplam %e */
      let tBad=0,kBad=0,eBad=0,worst=0;for(const x of R.units){const Pt=x.P<=8000?.6*x.P:4800+.4*(x.P-8000),pt=R.kon?Pt:x.P;if(Math.abs(pt-x.Pt)>1)tBad++;const ph=pt>5000?3:1;if(ph!==x.ph)tBad++;const I=ph===3?pt/(Math.sqrt(3)*400):pt/230;if(!(I<=x.In+1e-9&&x.In<=elIz(x.S,ph)+1e-9))kBad++;if(x.eT>1.5+1e-9)eBad++;worst=Math.max(worst,x.eT);}
      /* çakışma: kutu ↔ yapı, duvar, eşya, boru, birbiri */
      const bb=e=>{const b=tesBB(e);return b&&!b.isEmpty()?{e,a:[b.min.x+O[0],b.min.y+O[1],b.min.z+O[2]],b:[b.max.x+O[0],b.max.y+O[1],b.max.z+O[2]]}:null;};
      const obs=tesObs(),wf=doc.entities.filter(e=>e.wa).map(e=>({P:planFoot(e),z0:e.wa.z,z1:e.wa.z+e.wa.h})).filter(w=>w.P&&w.P.length>2),fx=tesFixBox().filter(q=>!q.e.el),pp=doc.entities.filter(e=>e.tes).map(bb).filter(Boolean),bx=dv.map(bb).filter(Boolean);
      const ov=(A,B,g)=>[0,1,2].every(i=>A.b[i]>B.a[i]+g&&A.a[i]<B.b[i]-g);let cs=0,cw=0,cf=0,cp=0,cb=0;const ex=[];
      for(const A of bx){if(obs.some(B=>ov(A,B,.3)))cs++;if(wf.some(w=>{if(A.b[2]<=w.z0+.3||A.a[2]>=w.z1-.3)return false;const g=.3,xs=[A.a[0]+g,(A.a[0]+A.b[0])/2,A.b[0]-g],ys=[A.a[1]+g,(A.a[1]+A.b[1])/2,A.b[1]-g];return xs.some(x=>ys.some(y=>ptInPoly([x,y],w.P)));})){cw++;if(ex.length<3)ex.push(A.e.ad+' '+A.e.p.map(v=>v.toFixed(0)));}if(fx.some(B=>ov(A,B,.3)))cf++;if(pp.some(B=>ov(A,B,.3)))cp++;}
      for(let i=0;i<bx.length;i++)for(let j=i+1;j<bx.length;j++)if(ov(bx[i],bx[j],.3))cb++;
      const vb=dv.reduce((s,e)=>s+okVol(e)*u*u*u,0),vf=dv.reduce((s,e)=>s+e.sx*e.sy*e.sz*u*u*u,0);
      return 'oto '+oto+' · süre '+dt.toFixed(0)+' ms · bölüm '+R.nu+' linye '+R.nl+' lamba '+R.nL+' priz '+R.nP+' özel '+R.nO+' anahtar '+R.nA+' · uyarı '+JSON.stringify(R.warn)+' · ΣPℓ bağımsız fark '+(mErr*100).toFixed(3)+'% · %e formül fark '+eErr.toExponential(1)+' · linye sınır aşımı '+lim+' · Ib≤In≤Iz bozuk linye '+izBad+' kolon '+kBad+' · talep/faz hatası '+tBad+' · %e>1,5 '+eBad+' (en kötü '+worst.toFixed(3)+') · ana '+JSON.stringify(R.ana)+' · kutu hacmi OCC '+vb.toFixed(6)+' formül '+vf.toFixed(6)+' · çakışma yapı '+cs+' duvar '+cw+' '+ex.join(';')+' eşya '+cf+' boru '+cp+' kutu-kutu '+cb+' · denetim satırı '+elChk().length+' · örnek bölüm '+JSON.stringify(R.units[0]).slice(0,600);})()`));};
  if(on('rc'))await run('insSampleRC','betonarme apartman');
  if(on('hc'))await run('insSampleHC','hafif çelik ev');
  if(on('st'))await run('insSampleST','çelik ofis');
  log('hatalar: '+JSON.stringify(errs));
}
