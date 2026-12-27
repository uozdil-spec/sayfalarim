/* t403v: Pergel'in kendi DWG kaydıyla (dwg2018: ayrı çalışan, doğrudan kurulan nesneler) görsel denetim — çizim DXF 2018 olarak yazılıp Pergel'de açılmış (sol; DXF yolu t376/t399'da özgünle denetli) ve ACadSharp ile DWG 2018 olarak yazılıp Pergel'in DWG okuyucusuyla açılmış hâli (sağ),
   eğik (izometrik) izdüşüm, aynı ölçek; katılar üçgen kenarlarıyla (ekran kartı olmayan tarayıcıda da). ?f=pergel:katılar | veri/... | LibreDWG yolu */
const RAW='https://raw.githubusercontent.com/LibreDWG/libredwg/master/test/test-data/';
async function T(ev,log,W){ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const f=new URLSearchParams(location.search).get('f')||'pergel:katılar';
    W.__own=`kutu 2 x 1 x 0.5 konum 0,0 ad k1
silindir çap 0.6 yükseklik 2 konum 1,0.5 ad d
çıkar k1 d
küre çap 1 konum 4,0
koni çap 1 yükseklik 1.5 konum 6,0
simit çap 1.2 kalınlık 0.2 konum 0,4
daire çap 2 konum 5,5
yay merkez 0,0 yarıçap 2 0 90`;
  W.__own2=`kutu 3 x 2 x 1 konum 0,0 ad k1
silindir çap 0.8 yükseklik 3 konum 1.5,1 ad d
çıkar k1 d
koni çap 1 yükseklik 1.5 konum 5,0
kutu 1 x 1 x 2 konum 7,0
daire çap 2 konum 2,5
yay merkez 6,5 yarıçap 1 0 180`;
  if(f.endsWith('.dwg'))W.__buf=await (await fetch(RAW+f)).arrayBuffer();else if(f.indexOf('pergel:')!==0)W.__tx=await (await fetch(f.startsWith('veri/')?f:RAW+f)).text();
  const A=await ev(`(async()=>{const dump=d=>{const L=[];const col=e=>e.col||((d.layers.find(q=>q.id===e.l)||{}).color)||'#ddd';
      const walk=(e,dep)=>{if(e.t==='ins'&&dep<6){for(const c of insEnts(e,dep))walk(c,dep+1);return;}
        if(e.t==='mesh'){let v=e.v,fc=e.f;if(e.br&&(!v||!v.length)){try{occDress(e);v=e.v;fc=e.f;}catch(_){}}if(v&&fc)for(let i=0;i+2<fc.length&&i<60000;i+=3){const a=fc[i]*3,b=fc[i+1]*3,c=fc[i+2]*3;L.push([col(e),[v[a],v[a+1],v[a+2]],[v[b],v[b+1],v[b+2]],[v[c],v[c+1],v[c+2]],1]);}return;}
        if(e.t==='line'&&(e.xl||e.ray))return;if(e.t==='line')L.push([col(e),e.p1,e.p2]);else if(e.pts&&e.pts.length>1)L.push([col(e)].concat(e.pts.slice(0,400)).concat(e.closed?[e.pts[0]]:[]));
        else if(e.t==='circle'||e.t==='arc'){const a1=e.t==='arc'?e.a1:0,a2=e.t==='arc'?e.a2:360;let s=a2-a1;if(s<=0)s+=360;const Q=[];for(let k=0;k<=48;k++){const t=(a1+s*k/48)*Math.PI/180;Q.push([e.c[0]+e.r*Math.cos(t),e.c[1]+e.r*Math.sin(t),e.c[2]||0]);}L.push([col(e)].concat(Q));}};
      for(const e of d.entities)walk(e,0);return L;};
    
    if(${JSON.stringify(f)}.indexOf('pergel:')===0){loadDoc(newDoc());const r=tfRun(${JSON.stringify(f)}==='pergel:katılar'?__own:__own2);if(${JSON.stringify(f)}==='pergel:deneme'){const L={id:'lyTR',name:'Yeşil Ağaç ÇİZGİ ışğü',color:'#33aa55',on:true};doc.layers.push(L);indexLayers();const l=L.id;doc.entities.push({id:'t1',t:'text',p:[0,-150,0],h:30,text:'Şişli Göçük ığüşöç İĞÜŞÖÇ — 1.234,56 m²',l,rot:0,al:'l'},{id:'t2',t:'text',p:[0,-220,0],h:20,text:'Ağaç dikimi\\nÇim alanı ığüşöç',l,ml:1,mw:600,rot:0,al:'l'},{id:'l1',t:'line',p1:[0,-260,0],p2:[600,-260,0],l,col:'#d03a2f',lw:.35},{id:'p1',t:'poly',pts:[[0,-300,0],[300,-300,0],[300,-450,0]],closed:false,l,bv:[[0,-300,0],[300,-300,0],[300,-450,0]],bg:[0.4142,0,0]});}if(!r.ok)throw new Error(r.msg);}
    else if(${JSON.stringify(f)}.endsWith('.dwg')){const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}loadDoc(importRaw(dwgToRaw(db),'a').doc,true);}
    else loadDoc(importRaw(parseDXF(__tx),'a').doc,true);
    window.__bufO=(await dwg2018()).b;window.__dumpF=dump;window.__o18=dxf2013(1);loadDoc(importRaw(parseDXF(window.__o18),'c').doc,true);return dump(doc);})()`);
  const nb=await ev(`(async()=>{const r=await dwg2018();window.__buf=r.b.buffer.slice(r.b.byteOffset,r.b.byteOffset+r.b.byteLength);return r.b.length;})()`);log('DWG '+nb+' bayt');
  /* ?img=1: DWG baytları ekranda renk kareleri olarak (2×2 piksel, bayt başına R 3 bit, G 3 bit, B 2 bit), ekran görüntüsünden geri okunur; özet SHA-256 */
  if(new URLSearchParams(location.search).get('img')){/* dışarı alınan: özgün çizimin kendi DWG kaydı (DXF ile yeniden açılmışın değil) */const u=ev('window.__bufO');const h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',u))).map(x=>x.toString(16).padStart(2,'0')).join('');
    const d=new Uint8Array(4+u.length);new DataView(d.buffer).setUint32(0,u.length);d.set(u,4);const W2=700,H2=Math.ceil(d.length/W2);const c=document.createElement('canvas');c.width=W2*2;c.height=H2*2;c.style.cssText='position:fixed;left:0;top:0;width:'+W2*2+'px;height:'+H2*2+'px;z-index:99;image-rendering:pixelated';const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);
    for(let i=0;i<d.length;i++){const b=d[i],r=(b>>5)&7,g=(b>>2)&7,bl=b&3;x.fillStyle='rgb('+(r*36+2)+','+(g*36+2)+','+(bl*85)+')';x.fillRect((i%W2)*2,Math.floor(i/W2)*2,2,2);}
    document.body.appendChild(c);log('img '+u.length+' bayt sha256 '+h+' satır '+H2);}
  if(new URLSearchParams(location.search).get('b64')){const b64=ev(`(()=>{const u=new Uint8Array(window.__buf);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);})()`);const el=document.createElement('pre');el.id='b64';el.textContent='B64:'+b64+':B64';document.body.appendChild(el);log('b64 '+b64.length);}
  const B=await ev(`(async()=>{const {lib,inst}=await loadDwgLib();const dwg=inst.dwg_read_data(__buf,lib.Dwg_File_Type?lib.Dwg_File_Type.DWG:0);const db=inst.convert(dwg);try{inst.dwg_free(dwg);}catch(_){}loadDoc(importRaw(dwgToRaw(db),'b').doc,true);return __dumpF(doc);})()`);
  const G={A,B};
  const cv=document.createElement('canvas');cv.width=1600;cv.height=800;cv.style.cssText='position:fixed;left:0;top:0;width:100%;background:#111;z-index:20';document.body.appendChild(cv);const g=cv.getContext('2d');
  const iso=p=>[(p[0]-p[1])*0.8660254,(p[0]+p[1])*0.5+(p[2]||0)];let x0=1e18,x1=-1e18,y0=1e18,y1=-1e18;
  {const X=[],Y=[];for(const s of G.A.concat(G.B))for(const p of s.slice(1)){if(!Array.isArray(p))continue;const q=iso(p);X.push(q[0]);Y.push(q[1]);}X.sort((a,b)=>a-b);Y.sort((a,b)=>a-b);const pc=(A,f)=>A[Math.floor(f*(A.length-1))];x0=X[0];x1=X[X.length-1];y0=Y[0];y1=Y[Y.length-1];const mx=(x1-x0)*.08,my=(y1-y0)*.08;x0-=mx;x1+=mx;y0-=my;y1+=my;}
  const k=Math.min(760/(x1-x0),760/(y1-y0));
  const draw=(L,ox)=>{g.save();g.beginPath();g.rect(ox,0,800,800);g.clip();for(const s of L){const tri=s.length===5&&s[4]===1;g.strokeStyle=s[0]==='#ffffff'?'#ccc':s[0];g.globalAlpha=tri?0.35:1;g.lineWidth=1;g.beginPath();const P=s.slice(1,tri?4:undefined).filter(Array.isArray);P.forEach((p,i)=>{const q=iso(p),X=ox+20+(q[0]-x0)*k,Y=780-(q[1]-y0)*k;i?g.lineTo(X,Y):g.moveTo(X,Y);});if(tri)g.closePath();g.stroke();}g.globalAlpha=1;g.restore();};
  draw(G.A,0);draw(G.B,800);g.fillStyle='#fff';g.font='22px sans-serif';g.fillText('DXF 2018 → Pergel',20,30);g.fillText('Pergel DWG 2018 kaydı → Pergel',820,30);
  log('çizildi: özgün '+G.A.length+', yeniden açılan '+G.B.length+' parça');}
