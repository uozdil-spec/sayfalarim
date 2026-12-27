/* t402d: yoklama — tarif katılarının nesne listesi (tür, ağ üçgeni, kutu) özgün / DXF 2018 yeniden açılmış */
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__own=`kutu 2 x 1 x 0.5 konum 0,0 ad k1
silindir çap 0.6 yükseklik 2 konum 1,0.5 ad d
çıkar k1 d
küre çap 1 konum 4,0
koni çap 1 yükseklik 1.5 konum 6,0
simit çap 1.2 kalınlık 0.2 konum 0,4`;
  const L=ev(`(()=>{loadDoc(newDoc());const r=tfRun(__own);const ls=d=>d.entities.map(e=>{let v=e.v;if(e.br&&(!v||!v.length)){try{occDress(e);v=e.v;}catch(_){}}let b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];if(v)for(let i=0;i<v.length;i+=3)for(let k=0;k<3;k++){b[k]=Math.min(b[k],v[i+k]);b[k+3]=Math.max(b[k+3],v[i+k]);}return [e.t,e.ad||e.nm||'',!!e.br,v?v.length/3:0,e.f?e.f.length/3:0,b.map(x=>+x.toFixed(3))];});
    const a=ls(doc);const s=dxf2013(1);const r2=importRaw(parseDXF(s),'c');loadDoc(r2.doc,true);return {r:r.ok,msg:r.msg,a,c:ls(doc)};})()`);
  log(JSON.stringify(L));}
