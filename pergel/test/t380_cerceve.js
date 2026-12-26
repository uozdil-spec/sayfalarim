/* Çizim alanı çerçevesi: düğme grupları, menüler ve iletiler çizim alanının (tuval) üstüne binmesin; tuval alanı ölçülür.
   Q: &w=1920&h=1080&ws=gen|ins&t=point&v=top|iso&mob=1 */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));const Q=new URLSearchParams(location.search);const w=+(Q.get('w')||1920),h=+(Q.get('h')||1080);
  W.frameElement.style.width=w+'px';W.frameElement.style.height=h+'px';await wait(400);
  const J=c=>JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=false;loadDoc(newDoc());closeModal(false);wsSet('${Q.get('ws')||'gen'}');${Q.get('mob')?"S.tb=S.tb||{};S.tb.mob=1;tbBuild();":""}closeModal(false);setView('${Q.get('v')||'top'}');})()`);await wait(500);ev(`closeModal(false)`);await wait(200);
  const t=Q.get('t')||'point';ev(`setTool('${t}')`);await wait(300);if(Q.get('toast')!=='0')ev(`toast('Deneme iletisi: Ekle ile nokta konuldu, uzun bir ileti metni burada')`);await wait(600);
  const q=J(`const R=e=>{if(!e)return null;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return null;const r=e.getBoundingClientRect();return r.width>2&&r.height>2?{l:r.left,t:r.top,r:r.right,b:r.bottom}:null;};
    const g=R($('#gl')),A=[];const add=(nm,e)=>{const r=R(e);if(r)A.push([nm,r]);};
    document.querySelectorAll('.tbar').forEach(b=>add('çubuk '+b.dataset.tb,b));for(const id of ['viewbar','hint','ptBox','howC','hud','toast','katBar','stpBar'])add(id,$('#'+id));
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
  log('SONUÇ '+ok+'/'+n);}
