/* AISC 358-22 alın levhası satırları: TR + EN, NaN/undefined yok, hata kaydı boş */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));
  const B=`{sys:'C11',alt:'mac',rol:'kiris',yon:'ydkt',kl:'S275',ur:'erw',P:0,P2:0,Lb:1.5,kb:'',kbk:'',nb:2,ust:'',Vd:50,ln:5.6,lh:0,bc:'gen',Hort:3,pz:'a',tdp:0,M1:0,M2:0,K:1,L:0,tip:'x',U:1,dA:0,e:0,Vu:0,VE:0,Lbay:0,nl:'tek',kol:0,di:0,hi:3,I:1,Asc:0,Fysc:0,w:0,be:0,dn:0,dcl:300,kt:'I',tp:0,bp:0,gb:0,pf:0,pb:0,hst:0,ts:0,bk:'8.8',lk:'S275',dbt:0,nbt:0,s1:0,sb:0,tfl:0,hp:0,n:'IPE 400'}`;
  for(const lg of ['tr','en'])log(lg+': '+ev(`(()=>{const L0=S.lang;S.lang='${lg}';const out=[];
    for(const x of [{bc:'a4',tp:25,bp:200,gb:110,pf:50,dbt:24,bk:'10.9',kpn:'HE 300 B'},{bc:'a4s',tp:30,bp:200,gb:120,pf:45,hst:100,dbt:24,bk:'10.9',ts:12},{n:'IPE 600',bc:'a8s',tp:35,bp:250,gb:130,pf:45,pb:95,hst:200,dbt:27,bk:'10.9',ln:7,ts:15}]){
      const r=stl9(Object.assign(${B},x));if(r.err){out.push('err '+r.err);continue;}
      const txt=JSON.stringify(r.rows)+JSON.stringify(r.uy);const a=r.rows.filter(q=>/358/.test((q.h||'')+(q.k||''))).length,kol=r.rows.filter(q=>/6\.7-1[3-9]|6\.7-2[0-2]|9\.14/.test(q.k||'')).length;
      out.push(x.bc+' satır '+r.rows.length+' 358 '+a+' kolon '+kol+' NaN '+/NaN|undefined/.test(txt)+' Sumner '+/Sumner/.test(txt)+' esaslar139 '+r.rows.filter(q=>/13\.2[4-6]|13\.9/.test(q.k||'')).length+' EKSİK '+/EKSİK|not checked/.test(txt)+' örnek: '+(r.rows.find(q=>/tp,req/.test(q.k||''))||{}).k);}
    S.lang=L0;return out.join(' | ');})()`));
  log('kart: '+ev(`(()=>{const e=doc.entities.find(e=>e.st&&e.st.k==='kiris');return 'kiriş var '+!!e;})()`));
  log('hatalar: '+JSON.stringify(errs));}
