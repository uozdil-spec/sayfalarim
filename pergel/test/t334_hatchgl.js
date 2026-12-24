/* t334: desenli taramanın ekran kartı gölgelendiricisi (hatchMat) gerçek WebGL'de (headless-gl) çizilir ve aynı desenin işlemcide çizilen (hatchPat) çizgileriyle
   piksel piksel karşılaştırılır. Çalıştır: xvfb-run -a node pergel/test/t334_hatchgl.js  (THREE, GL ortam değişkenleri: node_modules yolları)
   Çıktı: /tmp/hg/*.ppm (GPU | CPU yan yana) ve fark oranı. */
const fs=require('fs'),path=require('path');
const S=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
function fn(n){const i=S.indexOf('function '+n+'(');if(i<0)throw n;let d=0,k=S.indexOf('{',i);for(;;k++){if(S[k]==='{')d++;else if(S[k]==='}'&&--d===0)break;}return S.slice(i,k+1);}
const blk=p=>{const i=S.indexOf(p);let j=S.indexOf('`;',S.indexOf('`',i)+1);return S.slice(i,j+2);};
const THREE=require(process.env.THREE||'three');
const src=['const RAD=Math.PI/180,O=[0,0,0];let meshMats={};const HPMAX=1e9;',blk('const HPV='),blk('const HPF='),fn('hatchMat'),fn('polyArea'),fn('hatchPat'),'return {hatchMat,hatchPat,O};'].join('\n');
const P=new Function('THREE',src)(THREE);
const W=480,H=480,gl=require(process.env.GL||'gl')(W,H,{preserveDrawingBuffer:true,antialias:false});
const canvas={width:W,height:H,style:{},addEventListener(){},removeEventListener(){},getContext:()=>gl};gl.canvas=canvas;
const R=new THREE.WebGLRenderer({canvas,context:gl,antialias:false});R.setSize(W,H,false);R.setClearColor(0x141a23,1);
const GRASS=[[90,0,0,.707106781,.707106781,.1875,-1.226713563],[45,0,0,0,1,.1875,-.8125],[135,0,0,0,1,.1875,-.8125]];
const SAND=[[37.5,0,0,1.123,1.567,0,-1.52],[7.5,0,0,2.5,1.5,0,-.8],[-32.5,-1.5,0,2,1.8,0,-1.75],[-62.5,0,1.5,1.5,2.75,0,-1]];
const ANSI31=[[45,0,0,0,.125]];
/* .pat satırı (yerel kaydırma) → Pergel pl (dünya kaydırma, ölçek s, döndürme r) */
const RAD=Math.PI/180,pl=(rows,s,r)=>rows.map(q=>{const a=(q[0]+r)*RAD,c=Math.cos(a),n=Math.sin(a),cr=Math.cos(r*RAD),sr=Math.sin(r*RAD);return [q[0]+r,(q[1]*cr-q[2]*sr)*s,(q[1]*sr+q[2]*cr)*s,(q[3]*c-q[4]*n)*s,(q[3]*n+q[4]*c)*s,q.slice(5).map(d=>d*s)];});
let bad=0;const ok=(c,m)=>{console.log((c?'  ok ':'HATA ')+m);if(!c)bad++;};
function run(name,rows,s,r,box,org){P.O[0]=org[0];P.O[1]=org[1];const e={t:'hatch',pts:[[box[0],box[1]],[box[2],box[1]],[box[2],box[3]],[box[0],box[3]]],z:0,pl:pl(rows,s,r)};
  const sc=new THREE.Scene(),sh=new THREE.Shape();e.pts.forEach((p,i)=>i?sh.lineTo(p[0]-org[0],p[1]-org[1]):sh.moveTo(p[0]-org[0],p[1]-org[1]));
  const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),P.hatchMat(e,'#30d050'));sc.add(m);
  const w=box[2]-box[0],h=box[3]-box[1],cx=(box[0]+box[2])/2-org[0],cy=(box[1]+box[3])/2-org[1],cam=new THREE.OrthographicCamera(-w/2,w/2,h/2,-h/2,-10,10);cam.position.set(cx,cy,5);cam.lookAt(cx,cy,0);
  R.render(sc,cam);const px=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,px);const err=gl.getError();
  /* GPU: yeşil piksel (çizgi) haritası */
  const G=new Uint8Array(W*H);for(let i=0;i<W*H;i++)G[i]=px[i*4+1]>110?1:0;
  /* CPU: aynı desen hatchPat ile, Bresenham */
  const a=[];P.hatchPat(e,a);const C=new Uint8Array(W*H),X=x=>(x-box[0])/w*W,Y=y=>(y-box[1])/h*H;
  for(let k=0;k+5<a.length;k+=6){let x0=X(a[k]),y0=Y(a[k+1]),x1=X(a[k+3]),y1=Y(a[k+4]);const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)*2));for(let t=0;t<=n;t++){const x=Math.floor(x0+(x1-x0)*t/n),y=Math.floor(y0+(y1-y0)*t/n);if(x>=0&&x<W&&y>=0&&y<H)C[y*W+x]=1;}}
  /* karşılaştırma: GPU pikseli CPU çizgisinin 1 piksel komşuluğunda mı, CPU pikseli GPU'da mı */
  const near=(M,i)=>{const x=i%W,y=(i/W)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&xx<W&&yy>=0&&yy<H&&M[yy*W+xx])return true;}return false;};
  let g=0,gm=0,c=0,cm=0;for(let i=0;i<W*H;i++){if(G[i]){g++;if(!near(C,i))gm++;}if(C[i]){c++;if(!near(G,i))cm++;}}
  const img=Buffer.alloc(W*2*H*3);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(H-1-y)*W*2*3;const q=(y*W+x)*4;img[i+x*3]=px[q];img[i+x*3+1]=px[q+1];img[i+x*3+2]=px[q+2];const v=C[y*W+x]?220:20;img[i+(W+x)*3]=v;img[i+(W+x)*3+1]=v;img[i+(W+x)*3+2]=v;}
  fs.mkdirSync('/tmp/hg',{recursive:true});fs.writeFileSync('/tmp/hg/'+name+'.ppm',Buffer.concat([Buffer.from('P6 '+(W*2)+' '+H+' 255\n'),img]));
  ok(err===0&&g>0&&gm/g<.02&&cm/c<.02,name+': GPU '+g+' px ('+(100*gm/g).toFixed(2)+'% CPU dışında), CPU '+c+' px ('+(100*cm/c).toFixed(2)+'% GPU dışında), gl hata '+err);}
run('cim',GRASS,.4,0,[410000,4550000,410006,4550006],[410000,4550000]);
run('cim_donuk_uzak',GRASS,.4,17,[410003.3,4549996.1,410009.3,4550002.1],[410000,4550000]);
run('kum',SAND,.25,30,[0,0,4,4],[0,0]);
run('ansi31',ANSI31,2,0,[-3,-3,3,3],[0,0]);
console.log(bad?'HATA '+bad:'TAMAM');
