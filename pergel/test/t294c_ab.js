/* gizli çizgi A/B: eski ışın (window.__hlRay) ile yeni ızgara araması aynı çizgileri mi veriyor */
async function T(ev,log,W){
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}loadDoc(newDoc());})()`);await wait(300);ev('insSampleST()');
  for(let i=0;i<600;i++){await wait(1000);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/i.test(s)&&!/hazırlanıyor/.test(s))break;}
  await wait(800);
  log(ev(`(()=>{try{closeModal(false);}catch(e){}pfDetail(false);const out=[];const segs=svg=>{const S=new Set();for(const m of svg.matchAll(/d="([^"]+)"/g))for(const q of m[1].split('M'))if(q.trim())S.add(q.trim().split(/[ L]+/).map(v=>Math.round(+v*2)/2).join(','));return S;};
    const L=doc.sheets.filter(s=>s.o.det);const pick=[0,25,36,41,51,52].map(i=>L[i]).filter(Boolean);
    for(const sh of pick){window.__hlRay=1;SHC=null;let t0=performance.now();const A=sheetSVG(sh.o).svg,ta=performance.now()-t0;window.__hlRay=0;SHC=null;t0=performance.now();const B=sheetSVG(sh.o).svg,tb=performance.now()-t0;const SA=segs(A),SB=segs(B);let oa=0,ob=0;for(const x of SA)if(!SB.has(x))oa++;for(const x of SB)if(!SA.has(x))ob++;
      out.push(sh.t.slice(0,40)+' ışın '+ta.toFixed(0)+'ms ızgara '+tb.toFixed(0)+'ms parça '+SA.size+'/'+SB.size+' yalnız ışında '+oa+' yalnız ızgarada '+ob);}
    return out.join('\\n');})()`));
}
