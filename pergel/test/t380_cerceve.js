/* Çizim alanı çerçevesi: düğme grupları, menüler ve iletiler çizim alanının (tuval) üstüne binmesin; tuval alanı ölçülür.
   Q: &w=1920&h=1080&ws=gen|ins&t=point&v=top|iso&mob=1 */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));const Q=new URLSearchParams(location.search);const w=+(Q.get('w')||1920),h=+(Q.get('h')||1080);
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';await wait(400);
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=false;loadDoc(newDoc());closeModal(false);${Q.get('dark')?"document.documentElement.dataset.theme='dark';try{applyTheme();}catch(e){}":''}${Q.get('rail')==='min'?'railOffSet(false,true);railMinSet(true,true);':Q.get('rail')==='off'?'railMinSet(false,true);railOffSet(true,true);':'railMinSet(false,true);railOffSet(false,true);'}wsSet('${Q.get('ws')||'gen'}');${Q.get('mob')?"S.tb=S.tb||{};S.tb.mob=1;tbBuild();":""}closeModal(false);setView('${Q.get('v')||'top'}');})()`);await wait(500);ev(`closeModal(false)`);await wait(200);
  if(Q.get('bina')){ev(`(()=>{const c=Object.assign({},BINA0,{sys:'${Q.get('bina')}',dx:'3*5',dy:'2*4.5',nk:3,nb:0,duv:true,mer:true,pf:false});binaBuild(c);try{closeModal(false);}catch(_){}katBar();stpBar();zoomFit();})()`);await wait(1500);ev(`(()=>{try{closeModal(false);}catch(_){}stpBar();})()`);await wait(600);}
  if(Q.get('lyt')){W.__tx=await (await fetch('veri/t384_pafta.dxf')).text();await ev(`(async()=>{const res=importRaw(parseDXF(__tx),'v');finishImport(res,'v');await new Promise(r=>setTimeout(r,600));try{closeModal(false);}catch(_){}zoomFit&&zoomFit();})()`);await wait(900);chk('pafta sekmeleri var',ev(`!!document.querySelector('#lytBar [data-l]')`));}
  const sp=()=>J(`render();const o={x:0,y:0};toScr(100,50,0,o);const r=$('#gl').getBoundingClientRect();return [o.x+r.left,o.y+r.top]`);const P0=sp();
  const t=Q.get('t')||'point';if(t!=='none')ev(`setTool('${t}')`);await wait(300);const P1=sp();if(Q.get('toast')!=='0')ev(`toast('Deneme iletisi: Ekle ile nokta konuldu, uzun bir ileti metni burada')`);await wait(600);
  const q=J(`const R=e=>{if(!e)return null;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return null;const r=e.getBoundingClientRect();return r.width>2&&r.height>2?{l:r.left,t:r.top,r:r.right,b:r.bottom}:null;};
    const g=R($('#gl')),A=[];const add=(nm,e)=>{const r=R(e);if(r)A.push([nm,r]);};
    document.querySelectorAll('.tbar').forEach(b=>add('çubuk '+b.dataset.tb,b));for(const id of ['viewbar','hint','ptBox','howC','hud','toast','katBar','stpBar','lytBar'])add(id,$('#'+id));
    const ov=(a,b)=>Math.max(0,Math.min(a.r,b.r)-Math.max(a.l,b.l))*Math.max(0,Math.min(a.b,b.b)-Math.max(a.t,b.t));
    const onCv=A.filter(([nm,r])=>nm!=='toast'&&ov(r,g)>4).map(([nm,r])=>nm+' '+Math.round(ov(r,g)));
    const cross=[];for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(ov(A[i][1],A[j][1])>4)cross.push(A[i][0]+'×'+A[j][0]);
    /* ileti en üstte mi: orta noktasında elementFromPoint ileti mi */
    const ts=$('#toast'),tr=ts.getBoundingClientRect(),top=ts.classList.contains('on')?document.elementFromPoint(tr.left+tr.width/2,tr.top+tr.height/2):null;
    const fr=g?((g.r-g.l)*(g.b-g.t)-A.filter(([nm])=>nm!=='toast').reduce((t,[nm,r])=>t+ov(r,g),0))/innerWidth/innerHeight:0;return {free:Math.round(fr*1000)/10,win:[innerWidth,innerHeight],gl:g&&[Math.round(g.r-g.l),Math.round(g.b-g.t)],pct:g?Math.round((g.r-g.l)*(g.b-g.t)/innerWidth/innerHeight*1000)/10:0,vw,vh,onCv,cross,toastTop:!top||top===ts||ts.contains(top)};`);
  log('Pencere '+q.win.join('×')+' · çizim alanı '+(q.gl||[]).join('×')+' = %'+q.pct+' · boş (üstünde düğme olmayan) %'+q.free+' · vw/vh '+Math.round(q.vw)+'×'+Math.round(q.vh));
  chk('Çizim alanının üstünde düğme/ileti yok',!q.onCv.length,q.onCv.join(' | '));
  chk('Düğme grupları ve ileti birbirine binmiyor',!q.cross.length,q.cross.join(' | '));
  chk('Tuval ölçüsü = çizim ölçüsü (vw,vh)',q.gl&&Math.abs(q.gl[0]-q.vw)<1.5&&Math.abs(q.gl[1]-q.vh)<1.5,JSON.stringify([q.gl,q.vw,q.vh]));
  chk('Araç açılınca çizim ekranda yerinde kalır (nokta 100,50)',Math.hypot(P1[0]-P0[0],P1[1]-P0[1])<1,JSON.stringify([P0,P1]));
  ev(`setTool(null)`);await wait(300);const P2=sp();chk('Araç bitince de yerinde',Math.hypot(P2[0]-P0[0],P2[1]-P0[1])<1,JSON.stringify(P2));
  if(Q.get('lyt')){const m=await ev(`(async()=>{document.querySelector('#lytBar [data-l]').click();await new Promise(r=>setTimeout(r,900));const pv=document.querySelector('#lyPrev svg');const r=[!!document.querySelector('#modal.on, #modal[open], #modal:not([hidden])')&&!!pv,pv?pv.querySelectorAll('path,line,polyline').length:0];closeModal(false);return r;})()`);chk('sekmeye basınca pafta penceresi açılıyor',m[0]&&m[1]>0,JSON.stringify(m));}
  if(Q.get('keep')&&t!=='none'){ev(`setTool('${t}')`);await wait(400);}
  if(Q.get('bina')){const sr=J(`const b=$('#stpBar');if(!b||b.hidden)return null;const r=b.getBoundingClientRect(),bs=[...b.querySelectorAll('button')].map(x=>x.getBoundingClientRect());let ov=0;for(let i=0;i+1<bs.length;i++)if(bs[i].right>bs[i+1].left+.5)ov++;const cut=[...b.querySelectorAll('button')].filter(x=>x.scrollWidth>x.clientWidth+1||[...x.children].some(c=>c.getBoundingClientRect().right>x.getBoundingClientRect().right+.5)).length;return {x:r.left,y:r.top,w:r.width,h:r.height,cls:b.className,ov,cut,clip:b.scrollWidth>b.clientWidth+1,bg:[...b.querySelectorAll('button')].map(x=>getComputedStyle(x).backgroundColor).join('|')}`);log('STP '+JSON.stringify(sr));chk('adım düğmeleri kesilmiyor, üst üste binmiyor',sr&&!sr.ov&&!sr.cut&&!sr.clip);}
  log('SONUÇ '+ok+'/'+n);}
