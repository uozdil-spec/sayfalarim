/* Örnek betonarme apartman: merdiven katıları geçerli, merdiven betonu, kalıp satırı (önce/sonra ölçümü için) */
async function T(ev,log,W){let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}S.tourDone=1;S.howHide=true;})()`);
  const r=await ev(`(async()=>{const c=Object.assign({},BINA0,INSRC,{ad:'Örnek',perF:rcPerF});binaBuild(c);try{closeModal(false);}catch(_){}rcSampPost(c);
    const E=doc.entities,M=E.filter(e=>e.ar&&e.ar.k==='merdiven'),u3=Math.pow(um(),3),val=M.map(e=>{try{return OK.isValid(occShape(e));}catch(_){return false;}}),mv=M.reduce((s,e)=>s+(okVol(e)||0),0)*u3;
    const rows=insQ(E.filter(e=>e.st||e.ar)),kr=rows.find(r=>/Kalıp \\(betonarme, üst yapı\\)/.test(r.type)),bt=rows.filter(r=>/Betonarme betonu/.test(r.type)).reduce((s,r)=>s+r.vol,0),tv=rows.find(r=>/Tavan sıvası/.test(r.type));
    const y=yukDoc(),G=M.reduce((s,e)=>{const L=arLoad(e,y);return s+(L?L.G:0);},0);return {n:M.length,val,mv,bt,kal:kr?kr.area:0,why:kr&&kr.why,tav:tv?tv.area:0,G};})()`);
  log('merdiven '+r.n+', merdiven betonu '+r.mv.toFixed(3)+' m³, toplam betonarme betonu '+r.bt.toFixed(3)+' m³, merdiven G '+r.G.toFixed(1)+' kN, kalıp '+r.kal.toFixed(2)+' m², tavan sıvası '+r.tav.toFixed(2)+' m²');
  chk('merdiven katıları geçerli',r.val.every(x=>x),r.val.join(','));chk('kalıp satırı dolu, nedensiz',r.kal>1&&!(r.why&&r.why.length),r.why?r.why.join('; '):'');
  log('SONUÇ '+ok+'/'+n);}
