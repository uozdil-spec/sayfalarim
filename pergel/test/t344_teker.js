/* t344: tekerle yakınlaştırma akıcılığı — gerçek olay döngüsünde teker olayları (16 ms aralık, çentik dizileri ve aralarda duraklar),
   kare aralıkları (rAF), uzun görevler, şüpheli işlerin süresi (rebuildAll, rebuildWires, drawOverlay, updGrid, renderer.render ...).
   Çizim t333'ün sahte veritabanından (n 300 → ~100 bin nesne); far: çizimden çok uzak birkaç dev nesne (gerçek DWG'lerdeki gibi).
   kosu.html?s=t344_teker.js&c={"n":300,"far":1,"pat":1}   nogl: ekran kartı çizimini atla (yalnız işlemci tarafı ölçülür; yazılımla çizen tarayıcıda)  */
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}'),n=cfg.n||300,errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  const s333=await (await fetch('t333_dwg.js',{cache:'no-store'})).text(),a=s333.indexOf('W.__pat='),b=s333.indexOf('  const mem=');
  new Function('W',s333.slice(a,b))(W);
  const mem=()=>{try{const m=W.performance.memory;return m?' bellek '+(m.usedJSHeapSize/1048576).toFixed(0)+' MB':'';}catch(e){return '';}};
  ev(`(()=>{const db=__mk(${n},${JSON.stringify({pat:cfg.pat?1:0})});
    /* uzak dev nesneler (example_2018.dwg'deki gibi): çizimin 1e6 uzağında */
    if(${cfg.far?1:0})for(let i=0;i<5;i++)db.entities.push({type:'LINE',layer:'YAPI',colorIndex:256,startPoint:{x:-2.6e6+i*1e5,y:-1.6e6,z:0},endPoint:{x:7e5,y:1e6+i*1e4,z:0}});
    /* yazı kalabalığı: her alan için iki yazı daha */
    for(const e of db.entities.slice())if(e.type==='TEXT'){const p=e.text.startPoint;db.entities.push({type:'TEXT',layer:'YAZI',colorIndex:256,text:{text:'ALAN '+e.text.text,textHeight:.4,startPoint:{x:p.x+4,y:p.y+20},rotation:0,halign:0}});
      db.entities.push({type:'MTEXT',layer:'YAZI',colorIndex:256,text:'NOT: \\\\P'+e.text.text+' m\\\\S2^;',textHeight:.3,insertionPoint:{x:p.x+1,y:p.y+30,z:0},rectWidth:6,attachmentPoint:1,direction:{x:1,y:0,z:0}});}
    window.__R=dwgToRaw(db);window.__res=importRaw(__R,'t344');return __res.doc.entities.length;})()`);
  ev(`finishImport(__res,'t344.dwg')`);ev(`(()=>{try{closeModal(false);}catch(e){}})()`);
  log('açıldı: '+ev('doc.entities.length')+' nesne, O '+ev('JSON.stringify(O)')+mem());
  /* hafif çizim: desenli taramalar ortalama renk + düşük çözünürlük — ekran kartı süresi (yazılımla çizen tarayıcıda göreli) */
  if(cfg.lite){const r=ev(`(()=>{zoomFit(false);V.d*=${cfg.lz||.25};updCam();const g=renderer.getContext(),T=(l,pr)=>{HPLITE.value=l;renderer.setPixelRatio(pr);renderer.render(scene,cam);g.finish();const t=performance.now();for(let i=0;i<3;i++){renderer.render(scene,cam);g.finish();}return (performance.now()-t)/3;};
      const o={tam:T(0,dpr),desenOrtalama:T(1,dpr),dusukCoz:T(0,Math.min(dpr,.7)),ikisi:T(1,Math.min(dpr,.7))};HPLITE.value=0;renderer.setPixelRatio(dpr);for(const k in o)o[k]=+o[k].toFixed(1);o.lite=LITE();o.gpu=GPUI.k;return o;})()`);
    log('hafif çizim, kare başına ekran kartı süresi ms (yazılımla çizimde göreli): '+JSON.stringify(r));}
  /* ölçüm sargıları */
  ev(`(()=>{window.__pf={};const w=(n)=>{const f=eval(n);if(typeof f!=='function')return;eval(n+'=function(){const t=performance.now();try{return f.apply(this,arguments);}finally{const d=performance.now()-t,q=__pf[n]||(__pf[n]={n:0,s:0,m:0});q.n++;q.s+=d;if(d>q.m)q.m=d;}}');};
    for(const n of ['rebuildAll','rebuildWires','rebuildSel','drawOverlay','updGrid','updShadow','updArrow','updCam','zoomAt','buildSnap','updateCursor','resLabels','uiCounts','planSwap','lookSync','applyQuality','autoSave','putRecent'])try{w(n);}catch(e){}
    if(!renderer)return 1;const rr=${cfg.nogl?1:0}?(()=>{}):renderer.render.bind(renderer);renderer.render=function(s,c){const t=performance.now();try{return rr(s,c);}finally{const d=performance.now()-t,q=__pf['renderer.render']||(__pf['renderer.render']={n:0,s:0,m:0});q.n++;q.s+=d;if(d>q.m)q.m=d;}};return 1;})()`);
  const run=(nm,prog)=>ev(`new Promise(res=>{const fr=[],lt=[];let last=performance.now(),on=true;
      const po=window.PerformanceObserver?new PerformanceObserver(l=>{for(const e of l.getEntries())lt.push(Math.round(e.duration));}):null;try{po&&po.observe({entryTypes:['longtask']});}catch(e){}
      const tick=t=>{fr.push(t-last);last=t;if(on)requestAnimationFrame(tick);};requestAnimationFrame(t=>{last=t;requestAnimationFrame(tick);});
      for(const k in __pf)__pf[k]={n:0,s:0,m:0};
      const steps=${JSON.stringify(prog)};let i=0,x=innerWidth*.5,y=innerHeight*.45;
      const go=()=>{if(i>=steps.length){setTimeout(()=>{on=false;po&&po.disconnect();fr.sort((a,b)=>a-b);const q=p=>fr[Math.min(fr.length-1,Math.floor(fr.length*p))];
          res({nm:${JSON.stringify(nm)},kare:fr.length,orta:q(.5),p95:q(.95),p99:q(.99),enUzun:fr[fr.length-1],uzun50:fr.filter(v=>v>50).length,uzunGorev:lt.slice(0,12),pf:JSON.parse(JSON.stringify(__pf,(k,v)=>typeof v==='number'?Math.round(v*10)/10:v))});},1500);return;}
        const s=steps[i++];if(s.p){if(s.x!=null){x=innerWidth*s.x;y=innerHeight*s.y;}setTimeout(go,s.p);return;}
        gl.dispatchEvent(new WheelEvent('wheel',{deltaY:s.d,deltaMode:0,clientX:x+gl.getBoundingClientRect().left,clientY:y+gl.getBoundingClientRect().top,bubbles:true,cancelable:true}));setTimeout(go,s.t||16);};go();})`);
  /* çentik dizileri: yakınlaş (deltaY −100), dur, uzaklaş */
  const burst=(d,k,t)=>Array.from({length:k},()=>({d,t}));
  const P1=[{p:300,x:.5,y:.45},...burst(-100,12,16),{p:500},...burst(-100,12,16),{p:1100},...burst(100,12,16),{p:400},...burst(100,12,16),{p:1100}];
  const P2=[{p:300,x:.15,y:.2},...burst(-100,30,16),{p:1200},...burst(-100,20,16),{p:1200},...burst(100,50,16),{p:1200}];
  ev('zoomFit(false);updCam();requestRender()');await new Promise(r=>setTimeout(r,1500));
  const r1=await run('orta, iki yöne',P1);log(JSON.stringify(r1));
  ev('zoomFit(false);updCam();requestRender()');await new Promise(r=>setTimeout(r,1500));
  const r2=await run('köşeye derin yakınlaşma',P2);log(JSON.stringify(r2));
  /* yazı katmanının taşınması: tam çizimdeki ekran yeri, taşıma matrisiyle şimdiki ekran yerine düşmeli */
  const mv=ev(`(()=>{zoomFit(false);updCam();drawOverlay();TXL.ms=10;const ts=doc.entities.filter(e=>e.t==='text').slice(0,400),p0=ts.map(e=>{const o={x:0,y:0};toScr(e.p[0],e.p[1],e.p[2],o);return o;});
    const out=[];for(const [x,y,f] of [[.3,.4,.6],[.7,.2,.5],[.5,.5,1.8]]){NAVT=performance.now();zoomAt(innerWidth*x,innerHeight*y,f);const M=txlReuse();if(!M)return 'taşıma yok';let mx=0;
      ts.forEach((e,i)=>{const o={x:0,y:0};toScr(e.p[0],e.p[1],e.p[2],o);const X=(M[0]*dpr*p0[i].x+M[2]*dpr*p0[i].y+M[4])/dpr,Y=(M[1]*dpr*p0[i].x+M[3]*dpr*p0[i].y+M[5])/dpr;mx=Math.max(mx,Math.hypot(X-o.x,Y-o.y));});out.push(+mx.toFixed(4),+M[0].toFixed(3));}
    NAVT=0;return out;})()`);
  log((Array.isArray(mv)&&mv.filter((v,i)=>i%2===0).every(v=>v<.5)&&mv.some((v,i)=>i%2&&Math.abs(v-1)>.1)?'✓':'✗')+' yazı katmanı taşınınca yazılar yerinde (en büyük sapma px, ölçek): '+JSON.stringify(mv));
  log('O sonra '+ev('JSON.stringify(O)')+' V.d '+ev('V.d.toFixed(3)')+mem());
  /* grafik birimi: tanınıyor, Ayarlar satırı, yazılımla çizimde uyarı bir kez */
  {const g=ev(`(()=>{const r={k:GPUI.k,nm:GPUI.nm,line:gpuLine()};const T=document.getElementById('toast'),rd=()=>{const v=T.textContent;T.textContent='';return v;};rd();delete S.gpuSeen;gpuWarn(true);const m1=rd();gpuWarn(true);const m2=rd();gpuWarn();const m3=rd();r.m=m1.slice(0,90);r.n=(m1?1:0)+(m3?1:0);r.once=!!m1&&!!m2&&!m3;
      const pp=renderer.getContext().getContextAttributes();r.pp=pp&&pp.powerPreference;showSettings();r.set=(document.getElementById('seGPU')||{}).textContent||'';closeModal(false);return r;})()`);
   log((g.k&&g.line&&g.set===g.line&&g.pp==='high-performance'&&(g.k!=='sw'&&g.k!=='igpu'||g.once)?'✓':'✗')+' grafik birimi: '+JSON.stringify(g));}
  log('hatalar: '+JSON.stringify(errs.slice(0,5)));
}
