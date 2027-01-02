/* Bağımsız doğrulama için elle kurulan çubuk modeller (Pergel'in model kurucusu kullanılmaz). X,Y aks koordinatları (m), n kat, h kat yüksekliği; skip(i,j) düğüm yok; colF(i,j,k) → [t3,t2,açı] */
(function(g){g.dgModel=function(o){const {X,Y,n=1,h=3,col=[.4,.4,0],bm=[.5,.25],gk=20,q=5,skip=()=>false,colF,pr}=o;const J=[],F=[],SEC=new Map(),LD=[],id={};
 const jt=(i,j,k)=>{const s=[i,j,k].join();if(!id[s]){J.push({x:X[i],y:Y[j],z:k*h});id[s]=J.length;}return id[s];};
 const S=(t3,t2,p)=>{const nm=(p?'ST':'S')+t3+'x'+t2;if(!SEC.has(nm))SEC.set(nm,Object.assign({nm,t3,t2,mat:p?'S275':'C30'},p?{pr:p}:{}));return nm;};
 for(let k=0;k<n;k++){X.forEach((_,i)=>Y.forEach((_,j)=>{if(skip(i,j))return;const c=colF?colF(i,j,k):col;F.push({id:F.length+1,i:jt(i,j,k),j:jt(i,j,k+1),k:c[0]/c[1]>5?'perde':'kolon',sec:S(c[0],c[1],pr&&pr.c),ang:c[2]||0,e:{ad:'S'+(k+1)+'-'+i+j,id:F.length+1}});}));
  const B=(a,b)=>{F.push({id:F.length+1,i:a,j:b,k:'kiris',sec:S(bm[0],bm[1],pr&&pr.b),ang:0,e:{ad:'K'+(F.length+1),id:F.length+1}});const f=F.length,w=typeof gk==='function'?gk(J[a-1],J[b-1],k):gk;LD.push({f,pat:'G',ra:0,rb:1,wa:w,wb:w},{f,pat:'Q',ra:0,rb:.5,wa:0,wb:q},{f,pat:'Q',ra:.5,rb:1,wa:q,wb:0});};
  X.forEach((_,i)=>Y.forEach((_,j)=>{if(skip(i,j))return;if(i+1<X.length&&!skip(i+1,j))B(jt(i,j,k+1),jt(i+1,j,k+1));if(j+1<Y.length&&!skip(i,j+1))B(jt(i,j,k+1),jt(i,j+1,k+1));}));}
 const sup=J.map((p,i)=>p.z===0?i+1:0).filter(Boolean),dia=[];for(let k=1;k<=n;k++)dia.push({nm:'D_K'+k,js:J.map((p,i)=>Math.abs(p.z-k*h)<1e-6?i+1:0).filter(Boolean)});
 return {J,F,SEC,sup,dia,LD,PL:[],SL:[],lost:0,W:{G:0,Q:0,self:0},ks:dia.map((_,k)=>({id:k+1,kot:k*h,h,ad:'K'+(k+1)}))};};
const ST={c:{A:.0149,I3:2.517e-4,I2:8.563e-5,J:1.85e-6,As:.0033,E:2e8,G:7.72e7},b:{A:.00538,I3:8.356e-5,I2:6.04e-6,J:2.0e-7,As:.0023,E:2e8,G:7.72e7}};
g.DGM={sim:{m:{X:[0,5,10,15,20],Y:[0,6],n:3},y:{sys:'A11'}},
 L:{m:{X:[0,5,10,16],Y:[0,4,10,14],n:3,skip:(i,j)=>i>1&&j>1,gk:(a,b)=>a.x<6?30:15},y:{sys:'A11'}},
 perde:{m:{X:[0,5,10,15,20],Y:[0,6,11],n:4,colF:(i,j,k)=>i===0&&j===1?[3,.25,90]:i===2&&j===0?[2.5,.25,0]:[.5,.4,i%2?90:0]},y:{sys:'A15'}},
 egik:{m:{X:[0,4,9],Y:[0,5,9],n:2,colF:(i,j)=>[.6,.3,30*i+15*j]},y:{sys:'A11'}},
 celik:{m:{X:[0,6,12,18],Y:[0,6,13],n:4,h:3.5,col:[.3,.3,0],bm:[.3,.15],pr:ST},y:{sys:'C11'}}};
})(typeof window!=='undefined'?window:globalThis);
