/* Gerçekçi görünüm: doku tuvalleri, mahale göre zemin kaplaması (alan = mahal alanı), cephe/fayans/tavan yüz grupları, yürürken tavan lambaları.
   Test ortamında WebGL yok: REALON elle açılır, buildObj malzemeleri ve CanvasTexture'lar oluşturulur (çizim yok). Dokular ana belgeye resim olarak eklenir (göz denetimi). */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const ce=W.console.error.bind(W.console);W.console.error=(...a)=>{errs.push('CE '+a.map(x=>x&&x.stack||x&&x.message||String(x)).join(' ').slice(0,300));ce(...a);};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const PQ=new URLSearchParams(W.parent.location.search);
  if(PQ.get('tex')){/* doku önizlemesi */
    const urls=ev(`(()=>['plaster','paint','ceiling','facade','screed','concrete','marble','granite','ceramic','walltile','parquet','wood','grass'].map(k=>{const T=realTex(k);return [k,T.cv.toDataURL('image/jpeg',.7),T.nc.toDataURL('image/jpeg',.7)];}))()`);
    const D=W.parent.document,box=D.createElement('div');box.style.cssText='display:flex;flex-wrap:wrap;gap:4px;background:#222;padding:4px';
    for(const [k,a,b] of urls){const f=D.createElement('figure');f.style.cssText='margin:0;color:#fff;font:11px sans-serif';f.innerHTML='<img src="'+a+'" width=150><img src="'+(PQ.get('tex')==='n'?b:a)+'" width='+(PQ.get('tex')==='n'?150:0)+'><figcaption>'+k+'</figcaption>';box.appendChild(f);}
    D.body.prepend(box);log('doku: '+urls.length);}
  const Q=PQ.get('o')||'rc,hc,st';
  for(const k of Q.split(',')){if(!k)continue;
    const fn={rc:'insSampleRC',hc:'insSampleHC',st:'insSampleST'}[k];const t0=Date.now();ev(`(()=>{try{closeModal(false);}catch(e){}doc.entities=[];${fn}();})()`);
    for(let i=0;i<500;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
    ev(`closeModal(false)`);
    const r=ev(`(()=>{const R0=REALON;REALON=true;const nm=m=>{for(const k in RMAT)if(RMAT[k]===m)return k.split('|')[0];return '?';},cnt={},fl={},rm={},bad=[];let nObj=0;
      try{for(const e of doc.entities){if(e.t!=='mesh'||!(e.wa||e.st))continue;let o;try{o=buildObj(e);}catch(x){bad.push((e.ad||e.id)+': '+x.message);continue;}if(!o)continue;nObj++;
        o.traverse(c=>{if(!c.isMesh)return;if(c.userData.fin){const g=c.geometry,P=g.attributes.position.array,I=g.index?g.index.array:null;let A=0;const tri=(a,b,d)=>{A+=Math.abs((P[b*3]-P[a*3])*(P[d*3+1]-P[a*3+1])-(P[d*3]-P[a*3])*(P[b*3+1]-P[a*3+1]))/2;};
            if(I)for(let t=0;t<I.length;t+=3)tri(I[t],I[t+1],I[t+2]);else for(let t=0;t<P.length/3;t+=3)tri(t,t+1,t+2);const zz=P[2]+O[2];let kat='?';for(const K of (bldDoc().k||[]))if(Math.abs(K.kot/um()-zz)<stCm(3))kat=K.id;fl[kat]=fl[kat]||{};fl[kat][c.userData.fin]=(fl[kat][c.userData.fin]||0)+A*um()*um();return;}
          const ms=Array.isArray(c.material)?c.material:[c.material];for(const m of ms){const n=nm(m);cnt[n]=(cnt[n]||0)+1;}});}
        for(const K of (bldDoc().k||[])){const rr=realRooms(K.id);if(!rr)continue;for(const q of rr){if(q.same||!RFIN[q.k])continue;rm[K.id]=rm[K.id]||{};rm[K.id][RFIN[q.k]]=(rm[K.id][RFIN[q.k]]||0)+q.A;}}
      }finally{REALON=R0;}
      const ks=(bldDoc().k||[]).map(K=>({id:K.id,ad:K.ad}));return {nObj,cnt,fl,rm,ks,bad};})()`);
    log(k+' '+(Date.now()-t0)+' ms, nesne '+r.nObj+', malzeme '+JSON.stringify(r.cnt));
    for(const x of r.bad)log('  ⚠ '+x);
    for(const K of r.ks){const f=r.fl[K.id]||{},m=r.rm[K.id]||{};const s=Object.keys(Object.assign({},f,m)).map(x=>x+' kaplama '+(f[x]||0).toFixed(2)+' / mahal '+(m[x]||0).toFixed(2)+' m²').join('; ');log('  '+K.ad+': '+(s||'—'));}
    /* lambalar: ilk normal katın en büyük mahaline gir */
    const L=ev(`(()=>{const R0=REALON,W0=WALK,ks=wkKs();let K=ks.find(k=>k.kot>0)||ks[0];const rr=realRooms(K.id)||[];const r=rr.filter(q=>!q.same&&q.cells).sort((a,b)=>b.A-a.A)[0];if(!r)return 'mahal yok';
      const u=um(),cx=(r.bb[0]+r.bb[2])/2,cy=(r.bb[1]+r.bb[3])/2;REALON=true;WALK={h:stCm(160)};const v0=[V.t.x,V.t.y,V.t.z,V.d];V.d=1e-6;V.t.set(cx-O[0],cy-O[1],K.kot/u+stCm(160)-O[2]);RLAMP.t=0;
      let s='';try{realLamps();const on=RLAMP.L.filter(([l])=>l.intensity>0);s='kat '+K.ad+', mahal '+r.name+' '+r.A.toFixed(1)+' m², lamba '+on.length+'; '+on.map(([l,f])=>'z '+((l.position.z+O[2])*u-K.kot).toFixed(2)+' m, menzil '+(l.distance*u).toFixed(1)+' m').join(' | ');
        REALON=false;realLamps();s+='; kapatınca '+(RLAMP.g?'KALDI':'kalktı');}finally{REALON=R0;WALK=W0;V.t.set(v0[0],v0[1],v0[2]);V.d=v0[3];}return s;})()`);
    log('  lamba: '+L);
  }
  if(PQ.get('en'))ev(`(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='EN');if(b)b.click();})()`);if(PQ.get('dk'))ev(`(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Açık \\/ koyu|Light \\/ dark/.test(x.textContent));if(b)b.click();})()`);
  if(PQ.get('ui')){ev(`(()=>{S.real=true;setTool('gorunum');})()`);await wait(800);log('panel: '+ev(`(()=>{const m=document.querySelector('#vsLamp');const p=m&&m.closest('div,section,fieldset');const r=p&&p.getBoundingClientRect();return m?('var, '+Math.round(r.width)+'px, metin '+(m.parentElement.textContent||'').trim()):'YOK'})()`));}
  log('hata: '+JSON.stringify(errs.slice(0,5)));
}
