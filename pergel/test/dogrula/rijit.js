/* rijit kollu modeller: perde orta düğümüne rijit bağlı kiriş uçları (TBDY 4.5.3.8), perde ucuna dik kiriş, kirişe saplanan kiriş */
(function(g){g.DGR={};
 const kur=(o)=>{const M=g.dgModel({X:[0,6,12],Y:[0,6],n:o.n,gk:20,colF:(i,j,k)=>i===1&&j===0?[3,.25,0]:[.5,.5,0]}),J=M.J,at=(x,y,z)=>{let q=J.findIndex(p=>Math.hypot(p.x-x,p.y-y,p.z-z)<1e-6);if(q<0){J.push({x,y,z});q=J.length-1;}return q+1;};M.rig=[];const F=[],LD=[];let id=0;
  const koy=(f,i,j,sec,ld)=>{F.push(Object.assign({},f,{id:++id,i,j,sec}));for(const l of ld)LD.push(Object.assign({},l,{f:F.length}));};
  M.F.forEach((f,q)=>{const ld=M.LD.filter(l=>l.f===q+1);if(f.k!=='kiris')return koy(f,f.i,f.j,f.sec,[]);const a=J[f.i-1],b=J[f.j-1],z=a.z,W=p=>Math.abs(p.x-6)<1e-6&&Math.abs(p.y)<1e-6;
    /* y = 0 kirişleri perde ucunda (x = 4,5 / 7,5) biter */
    if(Math.abs(a.y-b.y)<1e-6&&a.y<1e-6){const w=at(6,0,z),s=at(W(b)?4.5:7.5,0,z);if(!M.rig.some(r=>r.s===s))M.rig.push({w,s});return koy(f,W(a)?s:f.i,W(b)?s:f.j,f.sec,ld);}
    /* y = 6 kirişi x = 4,5'te ikiye bölünür: saplama kiriş mesnedi */
    if(Math.abs(a.y-b.y)<1e-6&&a.x<1e-6){const c=at(4.5,6,z),G={pat:'G',ra:0,rb:1,wa:20,wb:20};koy(f,f.i,c,f.sec,[G]);koy(f,c,f.j,f.sec,[G]);return;}
    koy(f,f.i,f.j,f.sec,ld);});
  for(let k=1;k<=o.n;k++)koy({k:'kiris',ang:0,e:{ad:'KS'+k,id:900+k}},at(4.5,0,3*k),at(4.5,6,3*k),M.F.find(f=>f.k==='kiris').sec,[{pat:'G',ra:0,rb:1,wa:15,wb:15},{pat:'Q',ra:0,rb:1,wa:6,wb:6}]);
  M.F=F;M.LD=LD;M.sup=J.map((p,i)=>p.z===0?i+1:0).filter(Boolean);M.dia=[];for(let k=1;k<=o.n;k++)M.dia.push({nm:'D_K'+k,js:J.map((p,i)=>Math.abs(p.z-3*k)<1e-6?i+1:0).filter(Boolean)});return M;};
 /* bağ kirişli (boşluklu) perde: y = 0'da 3 m + 2 m iki perde, arada 1,5 m bağ kirişi (rijit kollarla) */
 const bag=()=>{const M=g.dgModel({X:[0,4,8],Y:[0,6],n:4,gk:20,colF:(i,j,k)=>j===0&&i===0?[3,.25,0]:j===0&&i===1?[2,.25,0]:[.5,.5,0]}),J=M.J,at=(x,y,z)=>{J.push({x,y,z});return J.length;};M.rig=[];for(const f of M.F){if(f.k!=='kiris')continue;const a=J[f.i-1],b=J[f.j-1];if(a.y||b.y)continue;const z=a.z;if(a.x===0){const s=at(1.5,0,z),q=at(3,0,z);M.rig.push({w:f.i,s},{w:f.j,s:q});f.i=s;f.j=q;f.bg=1;}else{const s=at(5,0,z);M.rig.push({w:f.i,s});f.i=s;}}
  M.dia=[];for(let k=1;k<=4;k++)M.dia.push({nm:'D_K'+k,js:J.map((p,i)=>Math.abs(p.z-3*k)<1e-6?i+1:0).filter(Boolean)});return M;};
 g.DGR={bag:{m:bag,y:{sys:'A15'}},rijit:{m:()=>kur({n:3}),y:{sys:'A15'}}};})(typeof window!=='undefined'?window:globalThis);
