/* t384: AutoCAD paftaları (yerleşim): kâğıt, kâğıttaki nesneler, görünüm pencereleri (ölçek, döndürme, pencerede dondurulmuş katman, çokgen kırpma, kapalı pencere),
   kapalı ve dondurulmuş katmanlar. veri/t384_pafta.dxf ezdxf ile kuruldu (AutoCAD'de denenmedi); konumlar elle formülle. */
async function T(ev,log,W){let ok=0,bad=0;const chk=(c,m)=>{if(c)ok++;else bad++;log((c?'✓ ':'✗ ')+m);};
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  W.__tx=await (await fetch('veri/t384_pafta.dxf')).text();
  const A=await ev(`(async()=>{const res=importRaw(parseDXF(__tx),'t384');finishImport(res,'t384');await new Promise(r=>setTimeout(r,400));
    const L=doc.lyts||[];const out={n:L.length,nm:L.map(x=>x.nm),vps:L.map(x=>x.vps.map(v=>({on:v.on,frz:v.frz,clip:v.clip&&v.clip.length,sc:v.h/v.vh,tw:v.tw}))),pe:L.map(x=>(doc.blocks[x.b]||{ents:[]}).ents.length),model:doc.entities.length,
      hid:doc.layers.filter(l=>!l.on).map(l=>l.name).sort(),tabs:[...document.querySelectorAll('#lytBar button')].map(b=>b.textContent)};
    const s0=lytSVG({lyt:0}),s1=lytSVG({lyt:1});out.W=[s0.W,s0.H,s1.W,s1.H];out.nv=[s0.nv,s1.nv];
    const grp=(svg,i)=>{const a=svg.indexOf('clip-path="url(#pgV'+i+')"');if(a<0)return '';return svg.slice(a,svg.indexOf('</g>',a));};
    const nums=t=>{const b=[1e9,1e9,-1e9,-1e9];for(const m of t.matchAll(/<path d="([^"]+)" stroke="#(?:ff0000|00ff00)"/g))for(const q of m[1].matchAll(/(-?[0-9.]+) (-?[0-9.]+)/g)){const x=+q[1],y=+q[2];if(x<b[0])b[0]=x;if(y<b[1])b[1]=y;if(x>b[2])b[2]=x;if(y>b[3])b[3]=y;}return b;};
    const g0=grp(s0.svg,0),g1=grp(s0.svg,1),g2=grp(s0.svg,2);out.bb0=nums(g0);out.rc=['20 207','220 207','220 87','20 87'].every(q=>g0.includes(q));
    out.aks=[g0.includes('#00ff00'),g1.includes('#00ff00')];out.diag=s0.svg.includes('M20 207L220 87')||s0.svg.includes('M220 87L20 207');out.rect=/M20 207L220 207|M20 207L20 87|M220 207L220 87/.test(g0)||g0.includes('20 207');
    out.title=s0.svg.includes('translate(300.000 277.000');out.oda=g0.includes('translate(100.000 147.000');out.g2=!!g2;
    /* döndürülmüş pencere: model köşesi (10000,6000) → c + R(30°)·x·s − vc·s */const s=100/10000,a=30*Math.PI/180,px=320+(10000*Math.cos(a)-6000*Math.sin(a))*s-5000*s,py=150+(10000*Math.sin(a)+6000*Math.cos(a))*s-3000*s;out.twp=[+px.toFixed(3),+(297-py).toFixed(3)];out.twIn=g1.includes(String(+px.toFixed(3))+' '+String(+(297-py).toFixed(3)));
    try{showLyt(0);await new Promise(r=>setTimeout(r,300));out.dlg=!!document.querySelector('#lyPrev svg');out.info=(document.getElementById('lyInfo')||{}).textContent||'';closeModal(true);}catch(e){out.dlgErr=String(e);}
    return out;})()`);
  log(JSON.stringify(A));
  chk(A.n===2&&A.nm.join('|')==='Layout1|Pafta 2','iki pafta, sekme sırasıyla: '+A.nm.join(', '));
  chk(JSON.stringify(A.tabs)==='["Model","Layout1","Pafta 2"]','altta Model | pafta sekmeleri');
  chk(A.vps[0].length===3&&A.vps[1].length===2,'pencereler (kâğıt penceresi sayılmadan): '+A.vps.map(v=>v.length));
  chk(Math.abs(A.vps[0][0].sc-1/50)<1e-12&&Math.abs(A.vps[0][1].sc-1/100)<1e-12&&A.vps[0][1].tw===30,'ölçekler 1:50, 1:100 ve döndürme 30°');
  chk(JSON.stringify(A.vps[0][1].frz)==='["AKS"]'&&A.vps[0][2].clip===3&&A.vps[1][1].on===false,'pencerede dondurulmuş katman, üçgen kırpma, kapalı pencere');
  chk(A.pe[0]===3&&A.pe[1]===1,'kâğıttaki nesneler paftanın bloğunda (çerçeve, yazı, kırpma çizgisi; daire): '+A.pe);
  chk(A.model===7,'model çizimine pafta nesnesi karışmadı: '+A.model+' nesne');
  chk(JSON.stringify(A.hid)==='["DONUK","GIZLI"]','kapalı ve dondurulmuş katman gizli: '+A.hid);
  chk(Math.abs(A.W[0]-420)<1e-9&&Math.abs(A.W[1]-297)<1e-9&&Math.abs(A.W[2]-297)<1e-9&&Math.abs(A.W[3]-210)<1e-9,'kâğıt boyu A3 ve A4 (mm): '+A.W);
  chk(A.nv[0]===3&&A.nv[1]===1,'çizilen pencere: '+A.nv);
  chk(A.rc&&JSON.stringify(A.bb0)==='[20,67,220,227]','1:50 pencerede duvar dikdörtgeni kâğıtta 20–220 × 87–207 mm, aks çizgisi 67–227 mm (elle): '+JSON.stringify(A.bb0));
  chk(A.aks[0]&&!A.aks[1],'aks katmanı ikinci pencerede dondurulmuş: '+A.aks);
  chk(!A.diag,'kapalı/dondurulmuş katmanın çizgisi paftada yok');
  chk(A.twIn,'döndürülmüş pencerede köşe elle hesapla aynı yerde '+A.twp);
  chk(A.title&&A.oda&&A.g2,'pafta başlığı, modeldeki yazı ve kırpılmış pencere çizildi');
  chk(A.dlg&&/420 × 297 mm · 3 görünüm penceresi \(ölçek 1:50, 1:100, 1:50\)/.test(A.info),'pafta penceresi: '+A.info);
  const RB=ev(`[0,1].map(k=>(((sheetSVG({lyt:k})||{}).svg||'').match(/<rect x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*" fill="none"/g)||[]).length)`),VO=ev(`doc.lyts.map(l=>l.vps.map(v=>(v.on?1:0)+(v.clip?'k':'')).join(''))`);
  chk(RB[0]===2&&RB[1]===2,'pencere kenarı: kırpma sınırı olmayan pencerelerde, kapalı pencerede de çizildi '+RB+' '+VO);
  /* kaydet-aç, geri al: paftalar ve pafta blokları korunur, sekmeler yeniden kurulur */
  const S0=ev(`(()=>{const sig=()=>JSON.stringify((doc.lyts||[]).map(l=>[l.nm,l.vps.length,(doc.blocks[l.b]||{ents:[]}).ents.length]));const s0=sig();
    const J=JSON.stringify(cleanDoc(doc));loadDoc(JSON.parse(J));const s1=sig();const tabs=[...document.querySelectorAll('#lytBar button')].map(b=>b.textContent).join('|');
    const svg=(sheetSVG({lyt:0})||{}).svg||'';pushUndo();const n0=doc.entities.length;doc.entities.splice(0,1);undo();const s2=sig();
    return {s0,s1,s2,tabs,svg:svg.length,n:doc.entities.length===n0};})()`);
  chk(S0.s0===S0.s1&&/Model\|Layout1\|Pafta 2/.test(S0.tabs)&&S0.svg>1000,'kaydet-aç: paftalar, bloklar ve sekmeler aynı '+S0.s1+' '+S0.tabs);
  chk(S0.s2===S0.s0&&S0.n,'geri al sonrası paftalar yerinde '+S0.s2);
  const S1=await ev(`(async()=>{const d=JSON.parse(JSON.stringify(cleanDoc(doc)));delete d.lyts;for(const k in d.blocks)if(/^ps_/.test(k))delete d.blocks[k];loadDoc(d);await new Promise(r=>setTimeout(r,60));return {bar:!!document.getElementById('lytBar'),ly:!!doc.lyts};})()`);
  chk(!S1.bar&&!S1.ly,'paftasız çizim açılınca sekme çubuğu kalkar');
  log('SONUÇ '+ok+'/'+(ok+bad));}
