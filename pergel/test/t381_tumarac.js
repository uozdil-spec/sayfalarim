/* Tüm araçlar: her aracı aç, düğme grupları / araç kutusu / ileti / küçük pencereler çizimin üstüne ya da birbirine biniyor mu. Q: &w=&h=&ws=gen|ins */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));const Q=new URLSearchParams(location.search);const w=+(Q.get('w')||1920),h=+(Q.get('h')||1080),ws=Q.get('ws')||'gen';
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';await wait(400);let ok=0,n=0;
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=false;loadDoc(newDoc());closeModal(false);${Q.get('dark')?"document.documentElement.dataset.theme='dark';try{applyTheme();}catch(e){}":''}${Q.get('rail')==='min'?'railOffSet(false,true);railMinSet(true,true);':Q.get('rail')==='off'?'railMinSet(false,true);railOffSet(true,true);':'railMinSet(false,true);railOffSet(false,true);'}wsSet('${ws}');})()`);await wait(500);ev(`closeModal(false)`);
  ev(`(()=>{addEnt({t:'box',p:[0,0,0],sx:100,sy:60,sz:40,rot:0,l:1});zoomFit();})()`);await wait(300);
  const names=J(`const s=new Set();for(const [g,ts] of TOOLS)for(const t of ts)s.add(t);return [...s];`);const bad=[];
  for(const t of names){if(t==='present')continue;ev(`(()=>{try{closeModal(false);}catch(e){}try{setTool(null);}catch(e){}try{setTool('${t}');}catch(e){}})()`);await wait(80);
    const q=J(`if($('#modal').classList.contains('on'))return {modal:1};const R=e=>{if(!e||!e.isConnected)return null;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return null;let p=e.parentElement;while(p){const c2=getComputedStyle(p);if(c2.display==='none')return null;p=p.parentElement;}const r=e.getBoundingClientRect();return r.width>2&&r.height>2?{l:r.left,t:r.top,r:r.right,b:r.bottom}:null;};
      const g=R($('#gl')),A=[],F=[];const add=(nm,e,fl)=>{const r=R(e);if(r)(fl?F:A).push([nm,r]);};
      document.querySelectorAll('.tbar').forEach(b=>add('çubuk '+b.dataset.tb,b));for(const id of ['viewbar','hint','ptBox','howC','hud','katBar','stpBar'])add(id,$('#'+id));
      for(const id of ['subHud','insHud','secHud','hidBar','walkBar','visHud','sunHud','verBar','tipAct','beBar','skBar','resBar','startBox','toast'])add(id,$('#'+id),1);
      const ov=(a,b)=>Math.max(0,Math.min(a.r,b.r)-Math.max(a.l,b.l))*Math.max(0,Math.min(a.b,b.b)-Math.max(a.t,b.t));
      const onCv=A.filter(([nm,r])=>g&&ov(r,g)>4).map(([nm])=>nm);const X=A.concat(F),cross=[];for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++)if(ov(X[i][1],X[j][1])>4)cross.push(X[i][0]+'×'+X[j][0]);
      return {onCv,cross,fl:F.map(f=>f[0])};`);
    n++;if(q.modal){ok++;continue;}const e=[];if(q.onCv.length)e.push('çizim üstünde: '+q.onCv.join(','));if(q.cross.length)e.push('çakışma: '+q.cross.join(','));if(e.length)bad.push(t+' → '+e.join(' ; '));else ok++;}
  ev(`setTool(null)`);bad.forEach(b=>log('✗ '+b));log('SONUÇ '+ok+'/'+n+' araç temiz');}
