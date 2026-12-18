// Small, self-contained parametric models for the room visualisations.
// Coordinates use Y up, Z toward the visitor. Each part is a rounded solid.
function geometry(key,preview=false){
 const P=[],T=[],tau=2*Math.PI,cs=Math.cos,sn=Math.sin,pow=(x,n)=>Math.sign(x)*Math.pow(Math.abs(x),n)
 const ink=0x26282d,soft=0x494850,grey=0x878588,white=0xefe9dc,ivory=0xdac9ae,metal=0xb2bbc2,brass=0xc69050,glass=0x112b37,ice=0x61dafb,coral=0xff4935,wood=0xcb8c58
 function part(x,y,z,w,h,d,c,e=.21,r=0,a=0,b=0,ring=e,glow=0,res=24){
  // Sample each latitude and longitude once per part.
  if(preview)res=Math.max(8,Math.round(res/8)*4);
  const from=P.length/10,lat=res/2;
  const cr=cs(r),sr=sn(r),ca=cs(a),sa=sn(a),cb=cs(b),sb=sn(b);
  const ux=[],uz=[],nu=[],nw=[];
  for(let i=0;i<=res;i++){
   const u=i/res*tau;
   ux.push(pow(cs(u),ring));uz.push(pow(sn(u),ring));
   nu.push(pow(cs(u),2-ring));nw.push(pow(sn(u),2-ring));
  }
  for(let j=0;j<=lat;j++){
   const v=(j/lat-.5)*Math.PI,cv=pow(cs(v),e),sv=pow(sn(v),e);
   const nv=pow(cs(v),2-e),ny0=pow(sn(v),2-e)/h;
   for(let i=0;i<=res;i++){
    const X=cv*ux[i]*w/2,Y=sv*h/2,Z=cv*uz[i]*d/2;
    const U=nv*nu[i]/w,V=ny0,W=nv*nw[i]/d;
    const yr=Y*cr-Z*sr,zr=Y*sr+Z*cr,xa=zr*sa+X*ca;
    const dy=xa*sb+yr*cb,dx=xa*cb-yr*sb,dz=zr*ca-X*sa;
    const vr=V*cr-W*sr,wr=V*sr+W*cr,ua=wr*sa+U*ca;
    const nx=ua*cb-vr*sb,ny=ua*sb+vr*cb,nz=wr*ca-U*sa;
    const length=Math.hypot(nx,ny,nz)||1;
    P.push(x+dx,y+dy,z+dz,nx/length,ny/length,nz/length,(c>>16)/255,((c>>8)&255)/255,(c&255)/255,glow);
    if(j&&i){let k=from+j*(res+1)+i;T.push(k-res-2,k-1,k,k-res-2,k,k-res-1)}
   }
  }
 }
 const cyl=(x,y,z,w,h,d,c,r=0,b=0)=>part(x,y,z,w,h,d,c,.13,r,0,b,1)
 const light=(x,y,z,w,h,d,c)=>part(x,y,z,w,h,d,c,.26,0,0,0,.26,1,12);
 function screen(x,y,z,w,h){
  part(x,y,z,w,h,.07,ink,.17);part(x,y,z+.037,w*.9,h*.89,.012,glass);
  light(x-w*.11,y+h*.29,z+.047,w*.44,h*.025,.01,ice)
  for(let i=0;i<4;i++)light(x,y+h*(.09-i*.11),z+.047,w*(i%2?.62:.48),h*.016,.01,i?metal:ice)
 }
 function base(){cyl(0,.26,0,1.16,.5,1.16,0x846452);cyl(0,.53,0,1.23,.07,1.23,ivory);cyl(0,.03,0,1.18,.05,1.18,brass)}
 function seat(){
  part(0,.08,0,2.75,.13,.95,ink);part(.91,.33,0,.2,.62,.86,ink,.22,0,0,-.3)
  part(-.95,.18,0,.21,.34,.86,ink,.22,0,0,.45);
  let curve=x=>.33+.16*cs((x+.88)*3.2)+.62/(1+Math.exp(-6*(x-.8)))
  for(let i=0;i<22;i++){let x=-1.47+.14*i,y=curve(x),a=Math.atan((curve(x+.01)-curve(x-.01))*50);
   part(x,y,0,.20,.168,1,ink,.32,0,0,a,.31,0,16);part(x,y+.09,0,.175,.115,1.01,soft,.47,0,0,a,.33,0,16)
  }
 }
 if(['red-couch-360','pemf-bed','activ-couch-v2'].includes(key)){
  seat();
  if(key!=='activ-couch-v2'){
   for(let i=0;i<22;i++){
    let x=-1.47+.14*i,y=.33+.16*cs((x+.88)*3.2)+.62/(1+Math.exp(-6*(x-.8)));
    for(let k=-3;k<4;k++)light(x,y+.151,.135*k,.032,.021,.067,coral)
    light(x,y+.088,.503,.098,.019,.012,coral)
   }
   part(.38,.91,-.54,.17,1.8,.18,ink);part(.38,1.76,-.1,.18,.12,1.06,metal);
   if(key==='pemf-bed'){
    part(0,1.74,0,2.5,.13,1.05,ink,.28);part(.02,1.83,0,.24,.14,1.08,grey);light(0,1.673,.47,2.32,.02,.03,coral)
   }else{
    for(let i of [-1,1]){part(.22,1.72,.24*i,1.78,.17,.29,ink);light(.22,1.648,.24*i,1.64,.035,.24,coral);light(.22,1.708,.24*i+.145,1.44,.027,.012,coral)}
    part(.38,1.86,-.1,.34,.14,.5,soft)
   }
  }
 }else if(key==='janus-hybrid'){
  base();part(0,1.09,0,.99,1.08,.91,white,.46);part(0,1.1,.435,.89,.98,.105,brass,.7);part(0,1.1,.455,.85,.943,.109,ivory,.68)
  part(0,1.1,.507,.71,.78,.08,white,.66);
  cyl(0,1.16,.57,.24,.1,.24,ink,Math.PI/2);cyl(0,1.16,.626,.16,.022,.16,glass,Math.PI/2);
  for(let s of [-1,1])light(.28*s,1.13,.545,.033,.36,.03,white)
  part(0,.815,.61,.38,.075,.24,ink,.5);part(0,.76,.565,.12,.15,.09,metal)
 }else if(key==='neoskin'||key==='r-sona'){
  base();let c=key==='neoskin'?white:ink,N=key==='neoskin'?5:3;
  part(0,.74,0,1.08,.35,.79,c,.27);part(0,.84,0,1.095,.05,.81,grey);part(0,.939,0,1.05,.15,.79,c);
  screen(0,1.19,.287,.78,.45);light(0,.71,.401,.61,.016,.01,ice)
  for(let i=0;i<N;i++){let x=(i-(N-1)/2)*.185;cyl(x,1.255,-.16,.103,.56,.103,c);cyl(x,1.53,-.16,.134,.12,.134,metal);cyl(x,1.47,-.16,.109,.026,.109,brass)}
 }else if(key==='va-body-sculpt'){
  let c=white;
  for(let s of [-1,1])for(let q of [-1,1])cyl(s*.43,.079,q*.3,.16,.088,.16,ink,0,Math.PI/2);
  part(0,.74,0,1.05,1.27,.83,c);part(0,.73,.405,.81,1.11,.06,brass);part(0,.72,.445,.74,1.025,.05,c);part(0,1.44,0,1.08,.39,.85,c,.26,.22);screen(0,1.464,.435,.8,.4)
  for(let s of [-1,1]){
   for(let i=0;i<2;i++){let z=i*.36-.18;part(.588*s,1.13,z,.19,.48,.23,metal,.43,0,0,-.16*s);part(.59*s,1.31,z,.22,.26,.24,c,.43)
   for(let t=0;t<30;t++){let u=t/29;part(s*(.55+.24*sn(u*Math.PI)),.91-.78*sn(u*Math.PI*.82),z+.2*u,.045,.096,.045,ink,.7,0,0,0,.7,0,8)}}
  }
 }else if(key==='halo-renew'){
  part(0,.09,0,2.61,.16,1.04,ink);part(0,.955,0,2.97,1.83,1.51,ivory,.63,0,0,.055,.42,0,48)
  for(let s of [-1,1]){
   part(0,.99,s*.718,2.31,1.46,.23,brass,.64,0,0,.095);
   part(0,1,s*.787,2.2,1.35,.19,ink,.66,0,0,.095);
   part(-.06,1,s*.839,1.91,1.09,.143,0x6f1914,.64,0,0,.095);
   part(-.06,1,s*.866,1.8,.963,.127,0x351416,.61,0,0,.095);
   for(let i=0;i<4;i++)light(-.5+i*.26,1.348+i*.026,s*.908,.098,.038,.018,coral)
  }
  screen(1.18,1,.616,.21,.4)
 }else if(key==='hbot'){
  part(0,.11,0,1.57,.22,1.52,white);
  part(0,1.15,0,2.02,2.12,1.69,white,.48,0,0,0,.35,0,48);
  part(0,1.15,.78,1.56,1.92,.3,ink,.33);
  part(0,1.16,.91,1.45,1.78,.11,0x43171a,.31);
  for(let k of [-1,1]){
   let x=.326*k;
   part(x,1.26,.974,.61,.81,.12,0x993337,.32)
   part(x,1.68,.97,.59,.256,.13,0xb9433d,.44)
   part(x,.795,1,.61,.19,.21,0xe66a57,.32)
   part(x,.57,.985,.61,.34,.125,0xd1887b,.33)
   light(x,1.921,.986,.481,.04,.02,coral)
   part(k*.981,1.14,0,.075,1.37,1.08,metal,.54)
   part(k*1.014,1.14,0,.061,1.3,1,white,.54)
  }
  part(-1.08,.673,.18,.42,1.09,.812,white,.21);screen(-1.088,.79,.586,.287,.55)
 }else if(key==='starpool-zerobody'){
  part(0,.08,0,2.64,.14,1.23,ink);part(0,.39,0,3.25,.64,1.63,ink,.42);part(0,.694,0,2.94,.12,1.32,white,.38);part(0,.74,0,2.73,.06,1.17,0x74c2d1,.28)
  for(let i=0;i<5;i++)part(.66+i*.115,.76,0,.165,.075,.86,0xa5d5df,.58)
  cyl(.96,.82,-.706,.075,.27,.075,metal);part(.96,.949,-.66,.31,.051,.2,ink)
 }else if(key==='body-roll'){
  for(let s of [-1,1]){part(.84*s,.49,0,.34,1.06,1.05,ink,.6);part(s*.84,1,0,.31,.12,.91,soft,.43);cyl(s*1.006,.5,0,.853,.029,.853,ice,0,Math.PI/2);cyl(s*1.022,.5,0,.814,.035,.814,soft,0,Math.PI/2)}
  cyl(0,.61,0,.798,1.46,.798,ink,0,Math.PI/2)
  for(let i=0;i<18;i++)cyl(0,.61+.4*sn(i*tau/18),.4*cs(i*tau/18),.12,1.43,.12,wood,0,Math.PI/2)
  part(0,.093,.43,1.89,.14,1.53,ink);part(0,.191,.96,1.24,.1,.49,soft)
 }else if(key==='carna-healthviewer'){
  part(0,.052,0,1.01,.1,.73,white);part(0,.59,0,.46,1.07,.365,ivory);part(0,1.45,0,.877,1.3,.245,white);screen(0,1.45,.114,.806,1.18);cyl(0,2.01,.162,.068,.028,.068,metal,Math.PI/2)
 }else if(key==='visbody'||key==='vibrashape'){
  let tall=key==='visbody',h=tall?2.2:1.56;
  cyl(0,.1,0,1.59,.2,1.52,ink);cyl(0,.201,0,1.5,.067,1.43,soft);
  part(0,h/2,-.507,.29,h,.194,ink)
  if(tall){screen(0,1.41,-.395,.5,1.77);light(0,2.14,-.346,.07,.025,.02,white)}
  else{screen(0,1.51,-.399,.41,.27);part(0,.51,-.479,.57,.66,.34,soft,.72);light(0,.52,-.306,.09,.091,.016,coral)}
  for(let s of [-1,1]){
   part(.267*s,.246,.12,.397,.05,.742,ink,.58);
   if(tall){cyl(.586*s,.682,-.242,.046,1.12,.046,metal);part(.586*s,1.23,-.116,.071,.082,.324,soft,.57)}
   else{part(.56*s,.401,0,.32,.46,.96,ink,.72);light(.55*s,.5,.419,.111,.095,.055,0xff8a21);light(.246*s,.531,-.287,.072,.092,.042,0xff8a21);part(.29*s,1.415,-.42,.34,.073,.074,metal);part(.435*s,1.379,-.247,.074,.081,.42,ink,.5,.22)}
  }
 }else throw Error('Unknown machine');
 let lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
 for(let i=0;i<P.length;i+=10)for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],P[i+j]);hi[j]=Math.max(hi[j],P[i+j])}
 const span=hi.map((x,j)=>x-lo[j]),size=Math.max(Math.hypot(span[0],span[2]),span[1]*1.24);
 for(let i=0;i<P.length;i+=10)for(let j=0;j<3;j++)P[i+j]=(P[i+j]-(lo[j]+hi[j])/2)/size;
 return {vertices:new Float32Array(P),faces:new Uint32Array(T),size:span.map(v=>v/size)}
}
// A cold tap can use the same interactive geometry without waiting for WebGL.
let firstMesh;
function primeMesh(key){
 if(firstMesh?.key!==key)firstMesh={key,mesh:geometry(key,true)};
}
function createRoom(canvas,instant=false){
 let theme=0,gl,cpu,uniform,vbo,ibo;
 let starter,paintStarter,ready=false;
 function initGraphics(){
 gl=canvas.getContext("webgl2",{antialias:true,alpha:true,preserveDrawingBuffer:true});
 cpu=gl?null:software(canvas);
 if(gl){
 const pg=gl.createProgram()
 function shader(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(pg,s)
 }
 shader(gl.VERTEX_SHADER,`#version 300 es
 in vec3 pos,normal,col;in float emit;
 uniform vec2 fit,angle;
 uniform vec3 size;
 uniform highp int shadow;
 out vec3 n,p,c;out float emissive;out vec2 uv;
 void main(){
 float a=angle.x,b=angle.y;
 mat3 turn=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));
 mat3 tilt=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));
 mat3 R=tilt*turn;
 n=R*normal;c=col;emissive=emit;
 vec3 v=pos;
 if(shadow==1){uv=pos.xz;v=vec3(pos.x*size.x*.81,-size.y*.505,pos.z*size.z*.85);}
 p=R*v;
 float depth=1.-p.z*.20;
 float anchor=.355-size.y*.69*cos(b);
 gl_Position=vec4(p.xy*fit-vec2(0.,anchor*depth),-p.z,depth);
 }`);
 shader(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec3 n,p,c;in float emissive;in vec2 uv;
 uniform highp int shadow;uniform vec3 tint;out vec4 pixel;
 void main(){
 if(shadow==1){float d=length(uv);pixel=vec4(.01,.008,.005,.69*(1.-smoothstep(.17,1.,d)));return;}
 vec3 N=normalize(n);vec3 E=normalize(vec3(0.,0.,4.8)-p);
 vec3 L=normalize(vec3(-.65,1.,.68));
 float soft=dot(L,N)*.5+.5;
 float fres=pow(1.-max(0.,dot(N,E)),3.);
 vec3 gloss=reflect(-E,N);
 float strip=smoothstep(.972,.997,dot(gloss,normalize(vec3(-.6,.8,.3))));
 float stripe=smoothstep(.91,.993,dot(gloss,normalize(vec3(.8,.65,-.4))));
 vec3 light=c*(.38+.71*soft+.14*N.y)*mix(tint,vec3(1.),.73);
 light+=.16*tint*pow(max(0.,dot(N,normalize(vec3(.6,.6,-.5)))),2.)+.12*fres*tint;
 light+=.36*strip+.19*stripe+.085*pow(max(0.,gloss.y),6.);
 light+=.09*pow(max(0.,dot(reflect(-L,N),E)),32.);
 pixel=vec4(mix(light,c*1.35,emissive),1.);
 }`);
 gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pg));gl.useProgram(pg);
 uniform=k=>gl.getUniformLocation(pg,k),vbo=gl.createBuffer(),ibo=gl.createBuffer()
 gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);
 for(let [s,l,k] of [['pos',3,0],['normal',3,3],['col',3,6],['emit',1,9]]){
  const i=gl.getAttribLocation(pg,s);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,l,gl.FLOAT,false,40,4*k)
 }
 }
 ready=true;
 }
 if(instant){
  // Keep pointer capture on the original canvas through the entire handoff.
  starter=document.createElement('canvas');
  starter.setAttribute('aria-hidden','true');
  starter.style.pointerEvents='none';
  paintStarter=software(starter,true);
  canvas.after(starter);
 }else initGraphics();
 let angle=-.51,init=angle,pitch=.24,scale=1,count=0,model,frame=0
 const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
 // Keep recent models for repeat visits.
 const cache=new Map();
 let current,preview;
 function draw(){
  frame=0;if(!current||!canvas.clientWidth)return;
  if(!ready){
   const w=canvas.clientWidth,h=canvas.clientHeight;
   if(starter.width!==w||starter.height!==h){starter.width=w;starter.height=h}
   paintStarter(preview,angle,pitch,scale,theme);
   scheduleUpgrade();
   return;
  }
  if(starter){starter.remove();starter=paintStarter=null}
  const moving=cpu && pts.size>0;
  const dpr=Math.min(devicePixelRatio||1,moving ? .85:cpu?1.35:2),w=Math.round(canvas.clientWidth*dpr),h=Math.round(canvas.clientHeight*dpr);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  if(cpu)return cpu(moving?preview:model,angle,pitch,scale,theme);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const fit=1.54*scale*Math.min(w,h);
  gl.uniform2f(uniform('fit'),fit/w,fit/h);gl.uniform2f(uniform('angle'),angle,pitch);
  gl.uniform3fv(uniform('size'),model.size);
  gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.uniform1i(uniform('shadow'),1);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.uniform1i(uniform('shadow'),0);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
  gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,0);
 }
 const redraw=()=>{if(!frame)frame=requestAnimationFrame(draw)};
 function reset(){angle=init;pitch=.24;scale=1;redraw()}
 function zoom(s){scale=clamp(scale*s,.62,2.25);redraw()}
 function rotate(dx,dy){angle+=dx;pitch=clamp(pitch+dy,.035,1.22);redraw()}
 // Allow the first frame to be presented before requesting a GPU context.
 let scheduled=false;
 function presentStarter(){
  if(ready || !frame)return;
  cancelAnimationFrame(frame);
  draw();
 }
 function scheduleUpgrade(){
  if(scheduled || ready || pts.size)return;
  scheduled=true;
  // Two animation frames give the starter a paint even on an early tap.
  requestAnimationFrame(()=>requestAnimationFrame(()=>whenIdle(()=>{
   if(pts.size){scheduled=false;return}
   try{
    initGraphics();
    loadModel();
    redraw();
   }catch(err){
    ready=false;
    console.warn(err);
   }
  },150)));
 }
 function loadModel(){
  const key=current;
  let entry=cache.get(key);
  if(!entry)entry={full:geometry(key),preview:cpu?(preview||geometry(key,true)):null};
  cache.delete(key);
  cache.set(key,entry);
  if(cache.size>4)cache.delete(cache.keys().next().value);
  model=entry.full;preview=entry.preview;
  count=model.faces.length;
  if(gl){const v=new Float32Array(model.vertices.length+40);
  for(let j=0;j<4;j++)v.set([j%2?1:-1,0,j<2?-1:1],10*j)
  v.set(model.vertices,40);
  gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,model.faces.map(t=>t+4),gl.STATIC_DRAW)
  gl.uniform3fv(uniform('tint'),[[1,.61,.52],[1,.75,.43],[.7,1,.7],[.4,.76,1]][theme]);
  }
 }
 function set(key,i){
  if(current===key){reset();return}
  current=key;theme=i;
  preview=firstMesh?.key===key?firstMesh.mesh:null;
  firstMesh=null;
  if(ready)loadModel();
  else preview??=geometry(key,true);
  init=key==='hbot'?-.38:['red-couch-360','activ-couch-v2','pemf-bed','halo-renew','starpool-zerobody'].includes(key)?-.55:.5;
  reset()
 }
 const pts=new Map(),gap=()=>{let [a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pts.set(e.pointerId,e)};
 canvas.onpointermove=e=>{let prev=pts.get(e.pointerId);if(!prev)return;let dist=pts.size===2&&gap();pts.set(e.pointerId,e);if(dist)zoom(gap()/dist);else rotate((e.x-prev.x)*.011,(e.y-prev.y)*.007)};
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{
  if(pts.delete(e.pointerId) && (cpu || !ready) && !pts.size)redraw();
 };
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-.001*e.deltaY))},{passive:false});
 canvas.ondblclick=reset;
 canvas.onkeydown=e=>{const keys={ArrowLeft:()=>rotate(-.17,0),ArrowRight:()=>rotate(.17,0),ArrowDown:()=>rotate(0,.1),ArrowUp:()=>rotate(0,-.1),'+':()=>zoom(1.12),'-':()=>zoom(.88),Home:reset};if(keys[e.key]){e.preventDefault();keys[e.key]()}};
 new ResizeObserver(()=>{
  if(!ready && starter.width===canvas.clientWidth && starter.height===canvas.clientHeight)return;
  redraw();
 }).observe(canvas);
 return {set,reset,zoom,presentStarter}
}

// Triangle rasterizer for devices without WebGL2.
function software(canvas,starter=false){
 const ctx=canvas.getContext('2d',{willReadFrequently:starter});
 if(!ctx)throw Error('No graphics context');
 let pixels,depth,transformed,lighting;
 return function drawCPU(model,angle,pitch,scale,theme){
  const W=canvas.width,H=canvas.height,verts=model.vertices,faces=model.faces,n=verts.length/10;
  if(!pixels||pixels.width!==W||pixels.height!==H){pixels=ctx.createImageData(W,H);depth=new Float32Array(W*H)}
  if(!transformed||transformed.length<3*n){transformed=new Float32Array(3*n);lighting=new Float32Array(3*n)}
  const p=transformed,col=lighting,data=pixels.data;
  data.fill(0);depth.fill(-Infinity);
  let ca=Math.cos(angle),sa=Math.sin(angle),cp=Math.cos(pitch),sp=Math.sin(pitch);
  let fit=.77*scale*Math.min(W,H),anchor=.355-model.size[1]*.69*cp,cy=(1+anchor)*H/2;
  let tint=[[1,.65,.52],[1,.75,.43],[.7,1,.7],[.4,.76,1]][theme];
  for(let i=0;i<n;i++){
   let k=i*10,j=i*3;
   for(let off=0;off<=3;off+=3){
    let x=verts[k+off],y=verts[k+off+1],z=verts[k+off+2];
    let u=x*ca+z*sa,v=z*ca-x*sa,b=y*cp-v*sp,d=v*cp+y*sp;
    if(off===0){let f=fit/(1-d*.2);p[j]=W/2+f*u;p[j+1]=cy-f*b;p[j+2]=d;continue}
    let light=.735+.36*(-.47*u+.73*b+.49*d)+.14*b;
    let spec=.36*Math.pow(Math.max(0,-.33*u+.4*b+.85*d),86)+.2*Math.pow(Math.max(0,.49*u+.5*b+.71*d),66)+.13*Math.pow(1-Math.abs(d),3);
    for(let channel=0;channel<3;channel++)col[j+channel]=255*(verts[k+9]?verts[k+6+channel]*1.3:verts[k+6+channel]*light*(.68+.32*tint[channel])+spec*tint[channel])
   }
  }
  for(let i=0;i<faces.length;i+=3){
   let a=faces[i]*3,b=faces[i+1]*3,c=faces[i+2]*3;
   let ax=p[a],ay=p[a+1],bx=p[b],by=p[b+1],cx=p[c],cyy=p[c+1];
   let den=(by-cyy)*(ax-cx)+(cx-bx)*(ay-cyy);if(Math.abs(den)<.0001)continue;
   let x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.floor(Math.max(ax,bx,cx))),y0=Math.max(0,Math.ceil(Math.min(ay,by,cyy))),y1=Math.min(H-1,Math.floor(Math.max(ay,by,cyy)));
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
    let u=((by-cyy)*(x-cx)+(cx-bx)*(y-cyy))/den;
    let v=((cyy-ay)*(x-cx)+(ax-cx)*(y-cyy))/den,w=1-u-v;
    if(u<-.0001||v<-.0001||w<-.0001)continue;
    let t=x+y*W,d=u*p[a+2]+v*p[b+2]+w*p[c+2];if(d<depth[t])continue;
    depth[t]=d;for(let j=0;j<3;j++)data[t*4+j]=u*col[a+j]+v*col[b+j]+w*col[c+j];data[t*4+3]=255;
   }
  }
  ctx.putImageData(pixels,0,0);
  ctx.save();ctx.globalCompositeOperation='destination-over';
  ctx.translate(W/2,cy+model.size[1]*fit*cp/2);ctx.scale(fit*.59,fit*.14);
  let g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#000b');g.addColorStop(1,'#0000');ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
}
