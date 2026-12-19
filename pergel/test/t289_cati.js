/* çatı takımı: katmanlar, parapet, süzgeç, yağmur borusu — hacim formülle, çakışma (OCC common), döşeme yükü, metraj */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));W.addEventListener('unhandledrejection',e=>errs.push(String(e.reason&&e.reason.message||e.reason)));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const Q=(W.parent&&W.parent.location.search.match(/only=([a-z,]+)/)||[])[1],on=k=>!Q||Q.split(',').includes(k);
  const run=async(fn,nm,quick)=>{ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev(fn+'()');
    let em=0;for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;em=s?0:em+1;if(quick&&em>=4&&+ev('doc.entities.length')>0)break;}
    await wait(800);
    log(nm+': '+ev(`(()=>{try{closeModal(false);}catch(e){}const u=um(),N=doc.entities.filter(e=>e.ar&&/^(katman|suzgec|inis|parapet)$/.test(e.ar.k)&&e.ar.yer!=='cephe'),MT=doc.entities.filter(e=>e.ar&&e.ar.yer==='cephe');
      const by={};for(const e of N){const k=e.ar.k+(e.ar.tip?':'+e.ar.tip+(e.ar.kiv?'+':''):'');const v=okVol(e)||0;by[k]=by[k]||{n:0,v:0};by[k].n++;by[k].v+=v*u*u*u;}
      /* formül: iç dikdörtgen (parapet iç yüzü) − kova izleri, × kalınlık */
      const pr=N.filter(e=>e.ar.k==='parapet'),bb=pr.map(e=>occBB(e)),xs=bb.flatMap(b=>b.P.map(p=>p[0])),ys=bb.flatMap(b=>b.P.map(p=>p[1])),t=stCm(pr[0]?+pr[0].ar.t:15),Ai=(Math.max(...xs)-Math.min(...xs)-2*t)*(Math.max(...ys)-Math.min(...ys)-2*t);
      const kv=doc.entities.filter(e=>e.ar&&(e.ar.k==='kova'||(e.ar.k==='asansor'&&e.ar.tepe))).map(e=>occBB(e)).filter(Boolean),ix0=Math.min(...xs)+t,ix1=Math.max(...xs)-t,iy0=Math.min(...ys)+t,iy1=Math.max(...ys)-t,Ak=kv.reduce((a,b)=>{const X=b.P.map(p=>p[0]),Y=b.P.map(p=>p[1]);return a+Math.max(0,Math.min(ix1,Math.max(...X))-Math.max(ix0,Math.min(...X)))*Math.max(0,Math.min(iy1,Math.max(...Y))-Math.max(iy0,Math.min(...Y)));},0),A=(Ai-Ak)*u*u;
      const fx=YON.uyg.cat.map(r=>{const e=N.find(q=>q.ar.k==='katman'&&q.ar.tip===r[0]&&!q.ar.kiv);const v=e?okVol(e)*u*u*u:0;return r[0]+' '+v.toFixed(4)+'/'+(A*r[3]/100).toFixed(4);});
      /* çakışma: yeni nesneler × tüm katılar (kutu süzgeci + OCC common) */
      let cl=[],nt=0;const all=doc.entities.filter(e=>e.t==='mesh'||e.br);for(const a of N.filter(e=>e.ar.k!=='parapet')){const ba=occBB(a),ha=occShape(a);if(!ba||!ha)continue;const ax=ba.P.map(p=>p[0]),ay=ba.P.map(p=>p[1]);
        for(const b of all){if(b===a)continue;const bq=occBB(b);if(!bq)continue;const bx=bq.P.map(p=>p[0]),by2=bq.P.map(p=>p[1]);if(Math.max(...bx)<Math.min(...ax)||Math.min(...bx)>Math.max(...ax)||Math.max(...by2)<Math.min(...ay)||Math.min(...by2)>Math.max(...ay))continue;if(bq.z&&ba.z&&(bq.z[1]<ba.z[0]||bq.z[0]>ba.z[1]))continue;
          const hb=occShape(b);if(!hb)continue;nt++;try{const c=OK.common(ha,hb),v=c?Math.abs(OK.getVolume(c)):0;if(v*u*u*u>1e-7)cl.push((a.ad||a.ar.k)+'×'+(b.ad||(b.ar&&b.ar.k)||(b.st&&b.st.k)||b.l)+' '+(v*u*u*u*1e6).toFixed(1)+'cm³');}catch(_){}}}
      /* mantolama: katman başına hacim; formül = (dış − iç dikdörtgen) × yükseklik − boşluklar − taşan katılar (OCC common ile) */
      const mt={};for(const e of MT){mt[e.ar.tip]=(mt[e.ar.tip]||0)+okVol(e)*u*u*u;}let mc=[],mn=0;const allM=doc.entities.filter(e=>(e.t==='mesh'||e.br)&&!(e.ar&&e.ar.yer==='cephe'));for(const a of MT){const ba=occBB(a),ha=occShape(a);if(!ba||!ha)continue;const ax=ba.P.map(p=>p[0]),ay=ba.P.map(p=>p[1]);for(const b of allM){const bq=occBB(b);if(!bq)continue;const bx=bq.P.map(p=>p[0]),by2=bq.P.map(p=>p[1]);if(Math.max(...bx)<Math.min(...ax)||Math.min(...bx)>Math.max(...ax)||Math.max(...by2)<Math.min(...ay)||Math.min(...by2)>Math.max(...ay))continue;if(bq.z&&ba.z&&(bq.z[1]<ba.z[0]||bq.z[0]>ba.z[1]))continue;const hb=occShape(b);if(!hb)continue;mn++;try{const cc=OK.common(ha,hb),v=cc?Math.abs(OK.getVolume(cc)):0;if(v*u*u*u>1e-7)mc.push((a.ad)+'×'+(b.ad||(b.ar&&(b.ar.tip||b.ar.k))||(b.st&&b.st.k)||b.l)+' '+(v*u*u*u*1e6).toFixed(1)+'cm³');}catch(_){}}}
      const top=bldDoc().k.reduce((a,k)=>k.kot>a.kot?k:a,bldDoc().k[0]),gr=[...new Set(doc.entities.filter(e=>e.kat===top.id&&e.st&&e.st.k==='doseme'&&!e.st.blk).map(e=>e.st.gr))];
      const q=insQ(doc.entities.filter(e=>e.ar||e.st)).filter(r=>/şap|Buhar|yalıtım|süzgeç|boru|parapet/i.test(r.type)||/EPS|Yapıştırma|Donatılı|ince sıva/.test(r.type)).map(r=>r.type+' '+(r.area?fmt(+r.area.toFixed(2))+' m² ':'')+(r.vol?fmt(+r.vol.toFixed(3))+' m³ ':'')+(r.len?fmt(+r.len.toFixed(2))+' m ':'')+(r.n?r.n+' ad':''));
      const bad=archCheck().filter(x=>x.ok===false).length;
      return JSON.stringify(by)+' ·· A '+A.toFixed(2)+' m² ·· '+fx.join(' | ')+' ·· çakışma '+cl.length+'/'+nt+': '+cl.slice(0,8).join(', ')+' ·· gr '+JSON.stringify(gr)+' ·· metraj: '+q.join(' | ')+' ·· mantolama '+JSON.stringify(Object.fromEntries(Object.entries(mt).map(([k,v])=>[k,+v.toFixed(4)])))+' n '+MT.length+' çakışma '+mc.length+'/'+mn+': '+mc.slice(0,10).join(', ')+' ·· lost '+(anaModel().lost)+' ·· U '+envU().map(r=>r.el+' '+r.U.toFixed(4)+' ['+r.ly.map(q=>q[1]+'/'+q[2]).join(',')+']').join(' ; ')+' ·· mimari yetmeyen '+bad+' ·· clashFind '+clashFind().length;})()`));};
  if(on('ks'))await run('insSample','küçük betonarme',1);
  if(on('rc'))await run('insSampleRC','betonarme apartman');
  if(on('st'))await run('insSampleST','çelik ofis');
  log('hatalar: '+JSON.stringify(errs));
}
