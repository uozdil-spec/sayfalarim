/* ahşap örnek ev: temel ankrajları — sayım, OCC hacim = formül, başka nesnelerle ortak hacim 0, hesap elle, metraj */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleAW()`);
  for(let i=0;i<300;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms');ev(`closeModal(false)`);
  log('özet: '+ev(`(()=>{const S=HCLAST.R.AWS,A=S.anc;return JSON.stringify({nHD:A.nHD,nSA:A.nSA,bad:A.bad,gMax:A.gMax,w:A.w,row:S.rows.filter(r=>/ankraj|anchor/i.test(r.k)).map(r=>r.k+' = '+r.v+' | '+r.ok)});})()`));
  log('hacim: '+ev(`(()=>{const P=Math.PI;let n=0,mx=0;const bad=[];for(const e of doc.entities){const s=e.hcs;if(!s||(s.k!=='hd'&&s.k!=='ank'))continue;const p=s.pp,v=okVol(e)*um()**3;let f;
      if(s.k==='hd')f=p.tp*p.bw*(p.hb-p.ts)+p.Ls*p.bw*p.ts-P*(p.dr/2+1)**2*p.ts+p.n*(P*(p.d/2)**2*p.tg+P*(.8*p.d)**2*.7*p.d)+P*(p.dr/2)**2*(p.hef+p.tb+p.ts+p.tw+p.tn)+P*(p.dr**2-(p.dr/2)**2)*p.tw+P*((.8*p.dr)**2-(p.dr/2)**2)*p.tn;
      else f=P*(p.d/2)**2*(p.hef+p.tb+p.tw+p.tn)+P*((1.5*p.d)**2-(p.d/2)**2)*p.tw+P*((.8*p.d)**2-(p.d/2)**2)*p.tn;
      f*=1e-9;const r=Math.abs(v-f)/f;n++;mx=Math.max(mx,r);if(r>1e-6&&bad.length<4)bad.push(s.k+' '+v.toExponential(6)+' / '+f.toExponential(6));}return JSON.stringify({n,mx,bad});})()`));
  log('delikli üye hacmi: '+ev(`(()=>{let n=0,mx=0;for(const e of doc.entities){const s=e.hcs;if(!s||!s.hv)continue;const v=okVol(e)*um()**3,m=/^(\\d+)×(\\d+)/.exec(s.n),f=+m[1]*+m[2]*1e-6*s.len-s.hv;n++;mx=Math.max(mx,Math.abs(v-f)/f);}return JSON.stringify({n,mx});})()`));
  log('ortak hacim (ankraj × tüm nesneler): '+ev(`(()=>{const BB=e=>{const b=occBB(e);if(!b)return null;const P=b.P;return [0,1,2].map(i=>[Math.min(...P.map(p=>p[i])),Math.max(...P.map(p=>p[i]))]);};const A=doc.entities.filter(e=>e.hcs&&(e.hcs.k==='hd'||e.hcs.k==='ank')),LN=l=>{const L=doc.layers.find(q=>q.id===l)||doc.layers[l];return L&&(L.name||L.n)||'';},O=doc.entities.filter(e=>e.br&&!(e.hcs&&(e.hcs.k==='hd'||e.hcs.k==='ank'))&&!/^(Duvarlar|Walls|Zemin betonu|Ground slab)/.test(LN(e.l)));const ob=O.map(BB);let n=0,t=0;const bad=[];
    for(const a of A){const ab=BB(a);if(!ab)continue;O.forEach((o,j)=>{const b=ob[j];if(!b||[0,1,2].some(k=>ab[k][1]<b[k][0]+.01||b[k][1]<ab[k][0]+.01))return;t++;try{const v=OK.getVolume(OK.common(occShape(a),occShape(o)));if(v>1e-3){n++;bad.length<8&&bad.push(a.hcs.k+'×'+(o.ad||o.l)+' '+v.toFixed(3)+' cm³');}}catch(er){}});}
    for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=BB(A[i]),b=BB(A[j]);if([0,1,2].some(k=>a[k][1]<b[k][0]+.01||b[k][1]<a[k][0]+.01))continue;t++;const v=OK.getVolume(OK.common(occShape(A[i]),occShape(A[j])));if(v>1e-3){n++;bad.push('ankraj×ankraj '+v.toFixed(3));}}
    return JSON.stringify({n,t,bad});})()`));
  log('gömülme (zemin betonu içinde): '+ev(`(()=>{const zl=doc.layers.find(l=>/^(Zemin betonu|Ground slab)/.test(l.name)),sl=zl&&doc.entities.find(e=>e.l===zl.id&&e.br),b=sl&&occBB(sl),z0=b?Math.min(...b.P.map(p=>p[2])):null;let n=0,out=0,mn=1e9;for(const e of doc.entities){if(!e.hcs||(e.hcs.k!=='hd'&&e.hcs.k!=='ank'))continue;n++;const zb=e.hcs.cl[0][2]/um();mn=Math.min(mn,zb-z0);if(zb<z0+1)out++;}return JSON.stringify({z0,n,out,minCover:mn});})()`));
  log('elle: '+ev(`(()=>{const R=HCLAST.R,S=R.AWS,m=R.M.filter(m=>m.k==='hd').reduce((p,q)=>!p||q.r.u>p.r.u?q:p,null),p=m.pp,T=S.hold[R.M.find(()=>1)&&Object.keys(S.hold).find(k=>Math.abs(S.hold[k]-+(/T = ([0-9.,]+)/.exec(m.r.W[0].d)[1].replace(',','.')))<.01)];
    const Rr=.75*600*Math.PI*p.dr*p.dr/4/1000,er=Math.max(1.3*p.dr,{16:22,20:26,24:32}[p.dr]||0),Mp=.9*235*100*p.ts*p.ts/4/1e6,M=T*er/1000;
    return JSON.stringify({u:m.r.u,T,dr:p.dr,Rr,Rrow:m.r.W[2].v,elleRow:T/Rr,seat:[M/Mp,m.r.W[4].v],n:p.n,d:p.d,W:m.r.W.map(x=>x.k.slice(0,40)+' '+(+x.v).toFixed(3))});})()`));
  log('metraj: '+ev(`JSON.stringify(hcsRows(doc.entities.filter(e=>e.hcs)).filter(r=>/Ankraj|Bulon|ankraj|anchor|Bolt|Anchor/.test(r.type)).map(r=>r.type+' n'+r.n+' t'+(+r.ton).toFixed(4)))`));
  log('rapor: '+ev(`(()=>{showHcRep();const t=document.querySelector('#modal').textContent;closeModal(false);return t.slice(0,200)+' … '+(t.match(/Temel ankrajları[^]{0,400}/)||[''])[0];})()`));
  log('hatalar: '+JSON.stringify(errs));}
