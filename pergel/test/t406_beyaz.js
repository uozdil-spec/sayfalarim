/* t406: Pergel'in beyazı (#ffffff) DXF 2013/2018'de AutoCAD 7 numaralı renk olarak yazılır, gerçek renk (420) yazılmaz
   (önce 420 = 16777215 yazılıyordu: AutoCAD/Autodesk görüntüleyicide beyaz kâğıtta görünmüyordu). Katı ağında keskin kenarda köşe ayrılır (düz yüz gölgesiz). */
async function T(ev,log,W){let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__tf=`kutu 3 x 2 x 1 konum 0,0 ad k1
silindir çap 0.8 yükseklik 3 konum 1.5,1 ad d
çıkar k1 d`;
  const A=await ev(`(async()=>{loadDoc(newDoc());const r=tfRun(__tf);if(!r.ok)throw new Error(r.msg);
    const L0=doc.layers[0];L0.color='#ffffff';doc.layers.push({id:'lyK',name:'KIRMIZI',color:'#ff0000',on:true});indexLayers();
    doc.entities.push({id:'w1',t:'line',p1:[0,5,0],p2:[5,5,0],l:L0.id,col:'#ffffff'},{id:'r1',t:'line',p1:[0,6,0],p2:[5,6,0],l:'lyK'},{id:'g1',t:'line',p1:[0,7,0],p2:[5,7,0],l:L0.id,col:'#33aa55'});
    const out={};for(const v of [0,1]){const s=dxf2013(v),X=dxf2013.last||{},ln=s.split(/\\r?\\n/),pr=[];for(let i=0;i+1<ln.length;i+=2)pr.push([ln[i].trim(),ln[i+1]]);
      const rec=(typ,nm)=>{for(let i=0;i<pr.length;i++)if(pr[i][0]==='0'&&pr[i][1]===typ){let j=i+1,g=[];while(j<pr.length&&pr[j][0]!=='0'){g.push(pr[j]);j++;}if(nm(g))return g;}return null;};
      const ly=rec('LAYER',g=>g.some(q=>q[0]==='2'&&q[1]==='0')),lr=rec('LAYER',g=>g.some(q=>q[0]==='2'&&q[1]==='KIRMIZI'));
      const ent=y=>rec('LINE',g=>g.some(q=>q[0]==='20'&&Math.abs(+q[1]-y)<1e-9));
      const c=(g,k)=>g?(g.find(q=>q[0]===k)||[])[1]:undefined;
      /* çok yüzlü ağ: köşe kayıtları (70 192) ve farklı konum sayısı */
      let nv=0;const P=new Set();for(let i=0;i<pr.length;i++)if(pr[i][0]==='0'&&pr[i][1]==='VERTEX'){let j=i+1,g=[];while(j<pr.length&&pr[j][0]!=='0'){g.push(pr[j]);j++;}if(c(g,'70')==='192'){nv++;P.add([c(g,'10'),c(g,'20'),c(g,'30')].map(x=>(+x).toFixed(6)).join());}}
      out[v]={err:X.err||0,l0:[c(ly,'62'),c(ly,'420')],lk:[c(lr,'62'),c(lr,'420')],w:[c(ent(5),'62'),c(ent(5),'420')],r:[c(ent(6),'62'),c(ent(6),'420')],g:[c(ent(7),'62'),c(ent(7),'420')],nv,np:P.size};}
    return out;})()`);
  for(const v of ['0','1']){const o=A[v],n=v==='1'?'DXF 2018':'DXF 2013';
    chk(!o.err,n+': yazılırken hata yok');
    chk(Math.abs(+o.l0[0])===7&&o.l0[1]===undefined,n+': beyaz katman 0 → renk 7, gerçek renk yok: '+JSON.stringify(o.l0));
    chk(o.w[0]==='7'&&o.w[1]===undefined,n+': beyaz çizgi → renk 7, gerçek renk yok: '+JSON.stringify(o.w));
    chk(Math.abs(+o.lk[0])===1&&o.lk[1]===undefined,n+': kırmızı (#ff0000, AutoCAD 1 ile aynı) katman yalnız 1 numarayla: '+JSON.stringify(o.lk));
    chk(o.g[1]!==undefined&&+o.g[1]===0x33aa55,n+': yeşil çizgi gerçek renkle (değişmedi): '+JSON.stringify(o.g));
    chk(o.nv>o.np&&o.np>0,n+': delikli kutu ağında keskin kenarlarda köşe ayrı (köşe kaydı '+o.nv+' > farklı konum '+o.np+')');}
  log('SONUÇ '+ok+'/'+(ok+bad));}
