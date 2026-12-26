/* Yeni bina: bina giriş kapısı her sistemde (perdeli dahil) zemin katta, perdesiz açıklıkta; perdeler ve taşıyıcı hacimleri değişmez.
   Q: &cs=1 (yalnız bir durum), &shot=1 (son durumda 3B için yerinde kalır) */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));const Q=new URLSearchParams(location.search);let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;})()`);
  const C=[['A11','3*5',3,0],['A13','3*5',3,0],['A15','3*5',4,0],['A12','4*5',2,0],['A13','2*5',1,0],['A15','5',2,0],['A14','3*5',3,1],['A33','5*4',5,0],['A13','3*5',1,1]];
  const sel=Q.get('cs')?[C[+Q.get('cs')]]:C;
  for(const [sys,dx,nk,nb] of sel){
    const r=await ev(`(async()=>{loadDoc(newDoc());wsSet('ins');try{closeModal(false);}catch(_){}const c=Object.assign({},BINA0,S.bina||{},{sys:'${sys}',dx:'${dx}',dy:'2*4.5',nk:${nk},nb:${nb},duv:true,mer:true,pf:false});
      binaBuild(c);try{closeModal(false);}catch(_){}
      const E=doc.entities,ks=doc.bld.k,K0=ks.find(k=>k.kot===0),per=E.filter(e=>e.st&&e.st.k==='perde');
      const doors=[];for(const e of E)if(e.ar&&e.ar.k==='duvar'&&e.wa&&e.kat===K0.id)for(const o of e.ar.ac||[])if(o.k==='kapi'){const w=e.wa,L=Math.hypot(w.b[0]-w.a[0],w.b[1]-w.a[1]),u=[(w.b[0]-w.a[0])/L,(w.b[1]-w.a[1])/L],p=[w.a[0]+u[0]*o.s,w.a[1]+u[1]*o.s];
        const inPer=per.some(q=>q.kat===K0.id&&isLM(q)&&Math.abs(q.st.A[1]-q.st.B[1])<1e-6&&Math.abs(q.st.A[1]-p[1])<1e-3&&Math.min(q.st.A[0],q.st.B[0])<p[0]&&Math.max(q.st.A[0],q.st.B[0])>p[0]);
        const WW=E.filter(q=>q.ar&&q.ar.k==='duvar'&&q.wa&&q.kat===K0.id),xs=WW.flatMap(q=>[q.wa.a[0],q.wa.b[0]]),ys=WW.flatMap(q=>[q.wa.a[1],q.wa.b[1]]),mx=[Math.min(...xs),Math.max(...xs)],my=[Math.min(...ys),Math.max(...ys)],on=(v,m)=>Math.abs(v-m[0])<1e-3||Math.abs(v-m[1])<1e-3,outer=(on(w.a[1],my)&&on(w.b[1],my)&&Math.abs(w.a[1]-w.b[1])<1e-6)||(on(w.a[0],mx)&&on(w.b[0],mx)&&Math.abs(w.a[0]-w.b[0])<1e-6);doors.push({p:p.map(v=>+v.toFixed(2)),w:o.w,inPer,outer,yk:!!o.yk});}
      const wd=wkDoor(),vol=k=>+E.filter(e=>e.st&&e.st.k===k).reduce((a,e)=>a+(entQty(e).vol||0),0).toFixed(6);
      const st=E.filter(e=>e.st&&e.st.k==='perde').map(e=>[e.st.A,e.st.B].map(p=>p.map(v=>+(+v).toFixed(3)).join(',')).join('-')).sort().join('|');
      return {doors,per:per.length,wd:wd&&wd.p?wd.p.map(v=>+v.toFixed(1)):null,vp:vol('perde'),vk:vol('kolon'),vki:vol('kiris'),vd:vol('doseme'),ndw:E.filter(e=>e.ar&&e.ar.k==='duvar').length,st:st.length,stH:st.split('').reduce((h,c)=>(h*31+c.charCodeAt(0))|0,0)};})()`);
    const ext=(r.doors||[]).filter(d=>d.outer&&!d.yk);
    log(`${sys} ${dx} ${nb}B+${nk}K: perde ${r.per}, dış kapı ${ext.length} ${JSON.stringify(ext.map(d=>d.p))}, Binaya gir ${JSON.stringify(r.wd)} · hacim perde ${r.vp} kolon ${r.vk} kiriş ${r.vki} döşeme ${r.vd} · perde imzası ${r.stH}`);
    chk(`${sys} ${dx}: zeminde dış giriş kapısı var`,ext.length>=1);
    chk(`${sys} ${dx}: kapı perde içinde değil`,!r.doors.some(d=>d.inPer));
  }
  log('SONUÇ '+ok+'/'+n);}
