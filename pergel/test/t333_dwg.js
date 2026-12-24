/* t333: DWG içe aktarma — saat yönü yaylı taramalar, ada, oransal spline, blok içi tarama; açılış süresi ve çizim çağrısı sayısı; yazılımla çizim (WebGL yok).
   kosu.html?s=t333_dwg.js&c={"n":1}   n: çoğaltma (1 → ~100 nesne, 300 → ~100 bin nesne); "v":[{az,el,t}] görünüşler */
async function T(ev,log,W){
  const cfg=JSON.parse(new URLSearchParams(location.search).get('c')||'{}'),n=cfg.n||1,errs=[];W.addEventListener('error',e=>errs.push(e.message));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  /* libredwg-web convert() çıktısı biçiminde sahte veritabanı (isCCW sayı: 0/1, spline kontrol noktası {point,weight}) */
  /* desenli tarama (AutoCAD acad.pat satırları; DWG'de açı radyan, taban ve kaydırma çizim koordinatında, kesikler ölçekli) */
  W.__pat=(rows,s,rot)=>rows.map(r=>{const a=(r[0]+rot)*Math.PI/180,c=Math.cos(a),q=Math.sin(a),cr=Math.cos(rot*Math.PI/180),sr=Math.sin(rot*Math.PI/180);
    return {angle:a,base:{x:(r[1]*cr-r[2]*sr)*s,y:(r[1]*sr+r[2]*cr)*s},offset:{x:(r[3]*c-r[4]*q)*s,y:(r[3]*q+r[4]*c)*s},numberOfDashLengths:r.length-5,dashLengths:r.slice(5).map(d=>d*s)};});
  W.__GRASS=[[90,0,0,.707106781,.707106781,.1875,-1.226713563],[45,0,0,0,1,.1875,-.8125],[135,0,0,0,1,.1875,-.8125]];
  W.__SAND=[[37.5,0,0,1.123,1.567,0,-1.52],[7.5,0,0,2.5,1.5,0,-.8],[-32.5,-1.5,0,2,1.8,0,-1.75],[-62.5,0,1.5,1.5,2.75,0,-1]];
  W.__mk=(n,op)=>{op=op||{};const E=[],P=(x,y)=>({x,y}),R=2000,BX=410000,BY=4550000;let k=0;
    const L=(a,b)=>({type:1,start:P(...a),end:P(...b)});
    for(let i=0;i<n;i++)for(let j=0;j<4;j++){const x=BX+(i%30)*60+j*12,y=BY+Math.floor(i/30)*40;k++;
      /* üst kenarı büyük yarıçaplı, saat yönünde yay olan alan (yol kenarı gibi) */
      const s=10,a=Math.asin(s/2/R),cx=x+s/2,cy=y+s-R*Math.cos(a),st=Math.PI/2+a,en=Math.PI/2-a;
      E.push({type:'HATCH',layer:'TARAMA_'+(j%3),colorIndex:256,solidFill:j%2?1:0,extrusionDirection:{x:0,y:0,z:1},definitionLines:[{angle:Math.PI/4,offset:{x:0,y:.6}}],
        boundaryPaths:[{edges:[{type:2,center:P(cx,cy),radius:R,startAngle:2*Math.PI-st,endAngle:2*Math.PI-en,isCCW:0},L([x+s,y+s-R*(1-Math.cos(a))+0*0],[x+s,y]),L([x+s,y],[x,y]),L([x,y],[x,y+s-R*(1-Math.cos(a))])]}]});
      /* delikli ve adalı alan */
      E.push({type:'HATCH',layer:'ALAN',colorIndex:256,solidFill:1,extrusionDirection:{x:0,y:0,z:1},definitionLines:[],boundaryPaths:[
        {vertices:[{x:x,y:y+14},{x:x+10,y:y+14},{x:x+10,y:y+24},{x:x,y:y+24}]},{vertices:[{x:x+2,y:y+16},{x:x+8,y:y+16},{x:x+8,y:y+22},{x:x+2,y:y+22}]},{vertices:[{x:x+4,y:y+18},{x:x+6,y:y+18},{x:x+6,y:y+20},{x:x+4,y:y+20}]}]});
      /* oransal spline kenarlı çeyrek daire */
      const w=Math.SQRT1_2;E.push({type:'HATCH',layer:'ALAN',colorIndex:3,solidFill:1,extrusionDirection:{x:0,y:0,z:1},definitionLines:[],boundaryPaths:[{edges:[{type:4,degree:2,knots:[0,0,0,1,1,1],controlPoints:[{point:P(x+12,y+26),weight:1},{point:P(x+12,y+34),weight:w},{point:P(x+4,y+34),weight:1}],fitDatum:[]},L([x+4,y+34],[x+4,y+26]),L([x+4,y+26],[x+12,y+26])]}]});
      for(let q=0;q<10;q++)E.push({type:'LINE',layer:'YAPI',colorIndex:256,startPoint:{x:x+q,y:y-2,z:0},endPoint:{x:x+q+.5,y:y-4,z:0}});
      E.push({type:'LWPOLYLINE',layer:'SEV',colorIndex:256,flag:0,elevation:0,vertices:[0,1,2,3,4,5].map(t=>({x:x+t*2,y:y+36+Math.sin(t),bulge:0}))});
      for(let q=0;q<4;q++)E.push({type:'INSERT',layer:'AGAC',colorIndex:256,name:'AGAC1',insertionPoint:{x:x+2+q*2,y:y-7,z:0},xScale:.5,yScale:.5,zScale:.5,rotation:0});
      if(op.pat){E.push({type:'HATCH',layer:'CIM',colorIndex:96,solidFill:0,extrusionDirection:{x:0,y:0,z:1},definitionLines:W.__pat(W.__GRASS,op.pat,0),boundaryPaths:[{vertices:[{x:x,y:y+12},{x:x+11,y:y+12},{x:x+11,y:y+38},{x:x,y:y+38}]}]});
        E.push({type:'HATCH',layer:'KUM',colorIndex:42,solidFill:0,extrusionDirection:{x:0,y:0,z:1},definitionLines:W.__pat(W.__SAND,op.pat,30),boundaryPaths:[{vertices:[{x:x,y:y-12},{x:x+11,y:y-12},{x:x+11,y:y-8},{x:x,y:y-8}]}]});}
      for(let q=0;q<(op.pt||0);q++)E.push({type:'POINT',layer:'NOKTA',colorIndex:7,position:{x:x+((q*37)%110)/10,y:y+12+((q*53)%260)/10,z:0}});
      E.push({type:'TEXT',layer:'YAZI',colorIndex:256,text:{text:'A'+k,textHeight:.6,startPoint:{x:x,y:y-9},rotation:0,halign:0}});}
    /* çizim sırası: kırmızı çizgi → üstüne mavi dolu tarama → üstüne sarı çizgi (tarama kırmızıyı örter, sarı taramanın üstünde) */
    {const x=BX-40,y=BY;E.push({type:'LINE',layer:'YAPI',colorIndex:1,startPoint:{x:x,y:y+5,z:0},endPoint:{x:x+20,y:y+5,z:0}});
     E.push({type:'HATCH',layer:'ALAN',colorIndex:5,solidFill:1,extrusionDirection:{x:0,y:0,z:1},definitionLines:[],boundaryPaths:[{vertices:[{x:x+5,y:y},{x:x+15,y:y},{x:x+15,y:y+10},{x:x+5,y:y+10}]}]});
     E.push({type:'LINE',layer:'YAPI',colorIndex:2,startPoint:{x:x,y:y+7,z:0},endPoint:{x:x+20,y:y+7,z:0}});}
    const tree=[{type:'CIRCLE',layer:'0',colorIndex:0,center:{x:0,y:0,z:0},radius:2},{type:'HATCH',layer:'0',colorIndex:0,solidFill:1,extrusionDirection:{x:0,y:0,z:1},definitionLines:[],boundaryPaths:[{edges:[{type:2,center:P(0,0),radius:1.5,startAngle:0,endAngle:2*Math.PI,isCCW:1}]}]},
      {type:'LINE',layer:'0',colorIndex:0,startPoint:{x:-2,y:0,z:0},endPoint:{x:2,y:0,z:0}},{type:'LINE',layer:'0',colorIndex:0,startPoint:{x:0,y:-2,z:0},endPoint:{x:0,y:2,z:0}}];
    return {entities:E,header:{INSUNITS:6,PDMODE:op.pdm||0,PDSIZE:op.pds||0},tables:{LAYER:{entries:['TARAMA_0','TARAMA_1','TARAMA_2','ALAN','YAPI','SEV','AGAC','YAZI','CIM','KUM','NOKTA'].map((nm,i)=>({name:nm,colorIndex:[8,9,253,4,1,3,92,7,96,42,7][i]}))},BLOCK_RECORD:{entries:[{name:'AGAC1',basePoint:{x:0,y:0,z:0},entities:tree}]}}};};
  const mem=()=>{try{const m=W.performance.memory;return m?' bellek '+(m.usedJSHeapSize/1048576).toFixed(0)+' MB':'';}catch(e){return '';}};
  const t0=performance.now();ev(`(()=>{const db=__mk(${n},${JSON.stringify(cfg.op||{})});window.__R=dwgToRaw(db);return 1;})()`);const t1=performance.now();
  ev(`(()=>{window.__res=importRaw(__R,'t333');return __res.doc.entities.length;})()`);const t2=performance.now();
  log('içe aktarıldı'+mem());ev(`(()=>{window.__pf={};const w=(n)=>{const f=eval(n);eval(n+'=function(){const t=performance.now();try{return f.apply(this,arguments);}finally{__pf[n]=(__pf[n]||0)+performance.now()-t;}}');};for(const n of ['loadDoc','rebuildAll','setOrigin','preOrigin','zoomFit','putRecent','uiLayers','uiProps','extents','pushUndo'])try{w(n);}catch(e){}return 1;})()`);ev(`finishImport(__res,'t333.dwg')`);const t3=performance.now();log('açıldı '+(t3-t2).toFixed(0)+' ms'+mem()+' · '+JSON.stringify(ev('__pf'),(k,v)=>typeof v==='number'?Math.round(v):v));ev(`(()=>{try{closeModal(false);}catch(e){}})()`);
  ev(`(()=>{rebuildAll();return 1;})()`);const t4=performance.now();log('rebuildAll '+(t4-t3).toFixed(0)+' ms'+mem());ev(`rebuildWires()`);const t5=performance.now();log('rebuildWires '+(t5-t4).toFixed(0)+' ms'+mem());ev('updCam()');
  const ovT=ev(`(()=>{try{zoomFit(false);}catch(e){}updCam();const t=performance.now();for(let i=0;i<5;i++)drawOverlay();const a=(performance.now()-t)/5;V.d*=.05;updCam();const t2=performance.now();for(let i=0;i<5;i++)drawOverlay();return [a,(performance.now()-t2)/5];})()`);log('yazı/üst katman çizimi (kare başına, CPU): tüm çizim '+ovT[0].toFixed(1)+' ms, yakın '+ovT[1].toFixed(1)+' ms');
  if(cfg.zt){const r=ev(`(()=>{zoomFit(false);updCam();const t=[];for(let i=0;i<${cfg.zt};i++){const s=performance.now();zoomAt(innerWidth/2,innerHeight/2,i<${cfg.zt}/2?1.15:1/1.15);render();t.push(performance.now()-s);}t.sort((a,b)=>a-b);return [t[Math.floor(t.length/2)],t[t.length-1]];})()`);log('tekerle yakınlaştırma karesi (orta / en uzun): '+r[0].toFixed(1)+' / '+r[1].toFixed(1)+' ms');}
  if(cfg.q)try{log('q: '+JSON.stringify(ev(cfg.q)));}catch(e){log('q HATA '+e.message);}
  const st=ev(`(()=>{let dc=0,hid=0,tri=0,seg=0;scene.updateMatrixWorld(true);scene.traverse(o=>{if(!(o.isMesh||o.isLine||o.isLineSegments))return;let p=o,vis=true;while(p){if(p.visible===false){vis=false;break;}p=p.parent;}if(!vis){hid++;return;}dc++;const g=o.geometry;if(o.isMesh)tri+=(g.index?g.index.count:g.attributes.position.count)/3;else seg+=g.attributes.position.count/2;});return {ent:doc.entities.length,dc,hid,tri:Math.round(tri),seg:Math.round(seg)};})()`);
  log('nesne '+st.ent+' · içe aktarma '+(t2-t0).toFixed(0)+' ms (dwgToRaw '+(t1-t0).toFixed(0)+', importRaw '+(t2-t1).toFixed(0)+') · açılış '+(t3-t2).toFixed(0)+' ms · rebuildAll '+(t4-t3).toFixed(0)+' ms · rebuildWires '+(t5-t4).toFixed(0)+' ms');
  log('çizim çağrısı (görünür nesne) '+st.dc+' · gizli (toplu çizilen) '+st.hid+' · üçgen '+st.tri+' · çizgi parçası '+st.seg);
  /* geometri sınır denetimi: sahnede çizilen her şeyin kutusu çizim alanının içinde mi */
  const u=ev('um()'),O=ev('O.slice()');
  const BIG=n>200;ev(`(()=>{window.__geo={t:[],l:[]};window.__bx=[1e300,-1e300,1e300,-1e300,1e300,-1e300];const v=new THREE.Vector3();scene.traverse(o=>{if(!(o.isMesh||o.isLineSegments||o.isLine)||!o.geometry||!o.geometry.attributes.position)return;let p=o;while(p){if(p.visible===false)return;p=p.parent;}if(o.parent===gridGroup||o.userData.ghost)return;
    const g=o.geometry,P=g.attributes.position,I=g.index?g.index.array:null,nn=I?I.length:P.count,m=Array.isArray(o.material)?o.material[0]:o.material,col=m&&m.color?'#'+m.color.getHexString():'#999',op=m&&m.transparent?m.opacity:1,out=[];
    const B=__bx,uu=um();for(let i=0;i<nn;i++){const k=I?I[i]:i;v.fromBufferAttribute(P,k).applyMatrix4(o.matrixWorld);const x=(v.x+O[0])*uu,y=(v.y+O[1])*uu,z=(v.z+O[2])*uu;if(x<B[0])B[0]=x;if(x>B[1])B[1]=x;if(y<B[2])B[2]=y;if(y>B[3])B[3]=y;if(z<B[4])B[4]=z;if(z>B[5])B[5]=z;if(!${BIG})out.push(x,y,z);}
    if(!${BIG})(o.isMesh?__geo.t:__geo.l).push({col,op,p:out,ro:o.renderOrder});});return 1;})()`);
  const G=ev('__geo'),bx=ev('__bx');
  const rows=Math.ceil(n/30),EX=[410000-50,410000+Math.min(n,30)*60+50,4550000-12,4550000+rows*40+40];
  const out=bx[0]<EX[0]||bx[1]>EX[1]||bx[2]<EX[2]||bx[3]>EX[3];log('çizilen geometri kutusu x '+bx[0].toFixed(1)+'..'+bx[1].toFixed(1)+' y '+bx[2].toFixed(1)+'..'+bx[3].toFixed(1)+' z '+bx[4].toFixed(2)+'..'+bx[5].toFixed(2)+(out?'  HATA: çizim alanı dışına taşıyor':'  ok: çizim alanı içinde'));
  /* yazılımla çizim: üst, ön, sağ, 3B; çizim sırası renderOrder */
  if(cfg.draw===false){log('hatalar: '+JSON.stringify(errs));return;}
  const views=cfg.v||[{az:0,el:90,t:'Üst'},{az:0,el:0,t:'Ön'},{az:90,el:0,t:'Sağ'},{az:35,el:30,t:'3B'}];const cv=document.createElement('canvas'),Wd=innerWidth,Hd=innerHeight;cv.width=Wd;cv.height=Hd;cv.style.cssText='position:fixed;left:0;top:0;z-index:20;background:#1b1e27';document.body.appendChild(cv);
  const g=cv.getContext('2d'),nc=2,nr=Math.ceil(views.length/2),cw=Wd/nc,ch=(Hd-60)/nr;g.fillStyle='#1b1e27';g.fillRect(0,0,Wd,Hd);const clip=cfg.clip;
  views.forEach((V,vi)=>{const ox=(vi%nc)*cw,oy=Math.floor(vi/nc)*ch,az=V.az*Math.PI/180,el=V.el*Math.PI/180;
    const r=[Math.cos(az),Math.sin(az),0],up=[-Math.sin(el)*Math.sin(az),Math.sin(el)*Math.cos(az),Math.cos(el)],pr=P3=>[P3[0]*r[0]+P3[1]*r[1]+P3[2]*r[2],P3[0]*up[0]+P3[1]*up[1]+P3[2]*up[2]];
    const it=[];let b=[1e300,-1e300,1e300,-1e300];const inC=(x,y)=>!clip||(x>=clip[0]&&x<=clip[1]&&y>=clip[2]&&y<=clip[3]);
    for(const m of G.t)for(let i=0;i+8<m.p.length;i+=9){if(!inC(m.p[i],m.p[i+1]))continue;const A=pr(m.p.slice(i,i+3)),B=pr(m.p.slice(i+3,i+6)),C=pr(m.p.slice(i+6,i+9));it.push([0,m.ro,A,B,C,m.col,m.op]);for(const s of [A,B,C]){b[0]=Math.min(b[0],s[0]);b[1]=Math.max(b[1],s[0]);b[2]=Math.min(b[2],s[1]);b[3]=Math.max(b[3],s[1]);}}
    for(const m of G.l)for(let i=0;i+5<m.p.length;i+=6){if(!inC(m.p[i],m.p[i+1]))continue;const A=pr(m.p.slice(i,i+3)),B=pr(m.p.slice(i+3,i+6));it.push([1,m.ro,A,B,null,m.col,1]);for(const s of [A,B]){b[0]=Math.min(b[0],s[0]);b[1]=Math.max(b[1],s[0]);b[2]=Math.min(b[2],s[1]);b[3]=Math.max(b[3],s[1]);}}
    it.sort((p,q)=>p[1]-q[1]);const w=Math.max(b[1]-b[0],1e-9),h=Math.max(b[3]-b[2],1e-9),sc=Math.min((cw-20)/w,(ch-30)/h),X=x=>ox+10+(x-b[0])*sc,Y=y=>oy+24+(b[3]-y)*sc;
    for(const t of it){g.globalAlpha=t[6];if(t[0]===0){g.beginPath();g.moveTo(X(t[2][0]),Y(t[2][1]));g.lineTo(X(t[3][0]),Y(t[3][1]));g.lineTo(X(t[4][0]),Y(t[4][1]));g.closePath();g.fillStyle=t[5];g.fill();}
      else{g.beginPath();g.moveTo(X(t[2][0]),Y(t[2][1]));g.lineTo(X(t[3][0]),Y(t[3][1]));g.strokeStyle=t[5];g.lineWidth=1;g.stroke();}}
    g.globalAlpha=1;g.fillStyle='#ddd';g.font='13px sans-serif';g.fillText(V.t+' · '+it.length+' parça · genişlik '+w.toFixed(1)+' m',ox+8,oy+16);g.strokeStyle='#555';g.strokeRect(ox,oy,cw,ch);});
  log('hatalar: '+JSON.stringify(errs));
  const lines=document.getElementById('out').textContent.split('\n').slice(-6);g.fillStyle='#ffe';g.fillRect(0,Hd-60,Wd,60);g.fillStyle='#000';g.font='12px monospace';lines.forEach((t,i)=>g.fillText(t.slice(0,230),6,Hd-60+12+i*10));
}
