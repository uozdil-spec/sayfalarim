/* Adım satırı: sol panel açık/daraltılmış/kapalı, açık/koyu tema; sağ panel sekmesi, görünüm düğmeleri, "Geçmiş" yazısı ve araç çubuklarıyla binmesin.
   Q: &w=1360&rail=open|min|off&dark=1 */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));const Q=new URLSearchParams(location.search);const w=+(Q.get('w')||1360),h=+(Q.get('h')||Math.round(w*9/16)-80);W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';await wait(400);let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
 const rail=Q.get('rail')||'open';
 ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=false;loadDoc(newDoc());closeModal(false);${Q.get('dark')?"document.documentElement.dataset.theme='dark';try{applyTheme();}catch(e){}":"document.documentElement.dataset.theme='light';try{applyTheme();}catch(e){}"}S.sidePin=true;sideMinSync();${rail==='min'?'railOffSet(false,true);railMinSet(true,true);':rail==='off'?'railMinSet(false,true);railOffSet(true,true);':'railMinSet(false,true);railOffSet(false,true);'}wsSet('ins');const c=Object.assign({},BINA0,{sys:'A15',nk:3,nb:0,duv:true,mer:true,pf:false});binaBuild(c);try{closeModal(false);}catch(_){}katBar();stpBar();})()`);await wait(1500);ev(`try{closeModal(false);}catch(_){};stpBar();`);await wait(500);
 for(const step of ['ilk','araç','panel']){
  if(step==='araç'){ev(`setTool('insmetraj')`);await wait(700);ev(`try{closeModal(false);}catch(_){}`);await wait(400);}
  if(step==='panel'){ev(`railMinSet(${rail!=='min'},true)`);await wait(500);ev(`railMinSet(${rail==='min'},true);${rail==='off'?'railOffSet(true,true);':''}`);await wait(700);}
  const r=JSON.parse(ev(`JSON.stringify((()=>{const R=e=>{if(!e)return null;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return null;const r=e.getBoundingClientRect();return r.width>1&&r.height>1?r:null;};const b=$('#stpBar'),br=R(b);if(!br)return {none:1};
   const hit=(q)=>q&&br.left<q.right-.5&&br.right>q.left+.5&&br.top<q.bottom-.5&&br.bottom>q.top+.5;const H=[];
   const tabs=[...document.querySelectorAll('#side [role=tab], #side .tab, #side button')].slice(0,8);for(const t of tabs)if(hit(R(t)))H.push('sağ sekme '+t.textContent.trim().slice(0,12));
   for(const v of document.querySelectorAll('#viewbar button'))if(hit(R(v)))H.push('görünüm '+(v.title||v.textContent).trim().slice(0,10));
   for(const v of document.querySelectorAll('#katBar, .tbBar, [id^=tb] .tbG, #tbT>*, #tbL>*, #tbR>*'))if(!b.contains(v)&&!v.contains(b)&&hit(R(v)))H.push('çubuk '+(v.id||v.className).slice(0,16));
   const gs=[...document.querySelectorAll('body *')].filter(x=>x.children.length===0&&/Geçmiş|History/.test(x.textContent)&&!b.contains(x));for(const g of gs)if(hit(R(g)))H.push('Geçmiş yazısı');
   const bs=[...b.querySelectorAll('button')].map(x=>x.getBoundingClientRect());let ov=0;for(let i=0;i+1<bs.length;i++)if(bs[i].right>bs[i+1].left+.5)ov++;
   const cut=[...b.querySelectorAll('button')].filter(x=>x.scrollWidth>x.clientWidth+1).length;return {x:Math.round(br.left),y:Math.round(br.top),r:Math.round(br.right),cls:b.className,H,ov,cut,out:br.right>innerWidth+.5||br.left<-.5};})())`));
  log(step+' '+JSON.stringify(r));chk(step+': adım satırı başka şeye binmiyor',r&&!r.none&&!r.H.length&&!r.ov&&!r.cut&&!r.out);}
 log('SONUÇ '+ok+'/'+n);}
