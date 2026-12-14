/* B-1: çelik ofis örneği — kiriş kayma levhaları: sayı, oranlar, OCC çakışma 0, hacim formülle, hata kaydı */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,400));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const t0=Date.now();ev(`insSampleST()`);
  for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;if(errs.length&&i>4&&!/hazırlanıyor|bekleyin/.test(s))break;}
  log('süre '+(Date.now()-t0)+' ms; STTM '+ev(`JSON.stringify((STTM||[]).map((t,i,a)=>i?Math.round(t-a[i-1]):0))`));
  log('modal: '+ev(`(document.querySelector('#modal')||{}).textContent.slice(0,1400)`));
  const r=ev(`(()=>{const C=doc.entities.filter(e=>e.bir);const by={};let bad=[];for(const e of C){const b=e.bir,k=b.sup+(b.cope?'+kertik':'');by[k]=by[k]||{n:0,u:0,cfg:{}};by[k].n++;by[k].u=Math.max(by[k].u,b.u);const cf=b.nr+'xM'+b.d+' t'+b.tp+' a'+b.aw+(b.cope?' c'+b.cope.c+'/'+b.cope.dct+'/'+b.cope.dcb:'');by[k].cfg[cf]=(by[k].cfg[cf]||0)+1;if(!b.ok)bad.push(e.ad+' '+b.bm+' V'+b.V+' u'+b.u);}
    return {n:C.length,by,bad:bad.slice(0,10),nbad:bad.length};})()`);log('birleşim: '+JSON.stringify(r));
  /* ilk yetersiz birleşimin başarısız satırları */
  log('ilk yetersiz: '+ev(`(()=>{const e=doc.entities.find(e=>e.bir&&!e.bir.ok);if(!e)return 'yok';const r=stFinCalc(e.bir.o);return r.rows.filter(x=>x.ok===false||(x.u===''&&x.v>1)).map(x=>x.k+' = '+(x.v!=null?(+x.v).toFixed(3):x.ok)).join(' | ');})()`));
  /* hacim formülle */
  log('hacim: '+ev(`(()=>{const out=[];const u3=um()**3;for(const e of doc.entities.filter(e=>e.bir).slice(0,6)){const b=e.bir,iso=YON_FIN.iso[b.d],dh=stcHole(b.d,'std')[0],s=iso[0],hexA=Math.sqrt(3)/2*s*s,tw=stlGet(doc.entities.find(q=>q.ad===b.bm).stl.n).tw,lg=b.aw*Math.SQRT2;
      const vp=b.tp*b.hp*b.Lp-b.nr*Math.PI*dh*dh/4*b.tp,vw=2*lg*lg/2*b.hp,Lsh=iso[2]+3+tw+b.tp,vb=b.nr*(hexA*iso[1]+Math.PI*b.d*b.d/4*Lsh+(hexA-Math.PI*b.d*b.d/4)*iso[2]),vf=(vp+vw+vb)/1e9,vo=okVol(e)*u3;out.push(e.ad+' '+vo.toExponential(5)+' / '+vf.toExponential(5)+' ('+((vo/vf-1)*100).toFixed(3)+'%)');}return out.join(' ; ');})()`));
  /* OCC çakışma: her birleşim ile kutusu kesişen diğer katılar */
  const cl=ev(`(()=>{const bb=e=>{const b=OK.getBoundingBox(occShape(e));return b.min?[b.min.x??b.min[0],b.min.y??b.min[1],b.min.z??b.min[2],b.max.x??b.max[0],b.max.y??b.max[1],b.max.z??b.max[2]]:[b.xmin,b.ymin,b.zmin,b.xmax,b.ymax,b.zmax];};
    const S=doc.entities.filter(e=>(e.br||e.t==='mesh')&&!HID.has?true:true).filter(e=>{try{return !!occShape(e);}catch(er){return false;}}),B=new Map();for(const e of S){try{B.set(e,bb(e));}catch(er){}}
    const hit=(P,Q)=>!(P[0]>Q[3]||Q[0]>P[3]||P[1]>Q[4]||Q[1]>P[4]||P[2]>Q[5]||Q[2]>P[5]);const out=[];let n=0,vmax=0;const u3=um()**3;
    for(const c of S.filter(e=>e.bir)){const P=B.get(c);for(const q of S){if(q===c||!B.has(q)||!hit(P,B.get(q)))continue;n++;let v=0;try{v=Math.abs(OK.getVolume(OK.common(occShape(c),occShape(q))))*u3;}catch(er){v=-1;}if(v>1e-9||v<0){vmax=Math.max(vmax,v);out.length<10&&out.push(c.ad+'('+c.bir.bm+'→'+c.bir.supAd+')×'+(q.ad||'')+' L:'+((doc.layers[q.l]||{}).name||q.l)+' t:'+q.t+(q.ar?' ar:'+q.ar.k:'')+(q.st?' st:'+q.st.k:'')+(q.stl?' stl:'+q.stl.k:'')+' '+(v*1e6).toFixed(2)+' cm³');}}}
    return {cift:n,vmax,out};})()`);log('çakışma (OCC common): '+JSON.stringify(cl));
  log('kuvvetsiz kirişler: '+ev(`(()=>{const R=RESV&&RESV.R,y=yukDoc(),out=[];for(const e of doc.entities.filter(e=>e.bir)){const b=doc.entities.find(q=>q.ad===e.bir.bm&&q.stl);if(!b)continue;const F=R?stForces(R,b,y):null;if(!F&&out.length<8)out.push(e.ad+' '+b.ad+' '+b.stl.n+' kat'+b.kat+' cl '+JSON.stringify(b.stl.cl&&b.stl.cl.map(p=>p.map(v=>+v.toFixed(2)))));}
    const L=doc.entities.filter(e=>e.bir&&e.bir.V<=1).map(e=>{const b=doc.entities.find(q=>q.ad===e.bir.bm&&q.stl);const F=stForces(R,b,y);return e.ad+' '+b.ad+' '+b.stl.n+' k'+b.kat+' →'+e.bir.supAd+' T'+(F?F.T.length:'-')+' Vmax'+(F?Math.max(...F.T.map(t=>Math.abs(t.V2))).toFixed(2):'-');});const n=L.length;return n+' adet V≤1: '+L.slice(0,6).join(' | ')+' ; '+out.join(' | ')+' ; stale '+(RESV&&RESV.stale)+' ; ok sayı '+doc.entities.filter(e=>e.bir&&e.bir.ok).length;})()`));
  log('hesap kartı: '+ev(`(()=>{const e=doc.entities.find(e=>e.bir&&e.bir.cope);if(!e)return 'kertikli yok';showBirCalc(e);const t=document.querySelector('#modal').textContent;closeModal(false);return t.length+' harf; '+t.slice(0,300);})()`));
  log('hatalar: '+JSON.stringify(errs.slice(0,8)));
}
