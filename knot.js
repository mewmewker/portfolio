(()=>{
const canvas=$('canvas'), motion=$('#motion'), turn=$('.turn');
const {sin,cos,PI,hypot}=Math;
const accent=getComputedStyle(canvas).getPropertyValue('--accent').trim();
const accentRGB=accent.slice(1).match(/../g).map(channel=>parseInt(channel,16)/255);
const gl=canvas.getContext('webgl',{alpha:false, antialias:true});
const count=gl?820:170, steps=gl?320:135;
$('#fibers').textContent='FIBERS: '+count;
let seed=111;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const data=new Float32Array(count*(steps+1)*8);
let offset=0;
// A trefoil with a moving orthonormal frame. Each filament spirals around its centreline.
for(let i=0;i<count;i++){
  const phase=rand()*2*PI, r=.79*(.78+.22*rand()+.14*rand()**12);
  const energy=rand(), start=rand()*2*PI;
  for(let j=0;j<=steps;j++){
    const t=j/steps*2*PI+start;
    const dx=cos(t)+4*cos(2*t),dy=-sin(t)+4*sin(2*t),dz=-3.3*cos(3*t);
    const len=hypot(dx,dy), h=hypot(len,dz);
    const a=phase+2*t+.28*sin(5*t+phase)+.055*sin(8*t+energy*12);
    const nx=(-dy*cos(a)-dx*dz/h*sin(a))/len;
    const ny=(dx*cos(a)-dy*dz/h*sin(a))/len;
    const nz=len/h*sin(a);
    const radius=r+.04*sin(7*t+energy*23);
    const highlight=Math.pow(.5+.5*cos(phase*2+t*2+.6*sin(3*t)),26);
    data.set([sin(t)+2*sin(2*t)+nx*radius,cos(t)-2*cos(2*t)+ny*radius+.46,-1.1*sin(3*t)+nz*radius,nx,ny,nz,energy,highlight],offset);
    offset+=8;
  }
}
function renderer(){
  const program=gl.createProgram();
  function shader(type,source){
    const s=gl.createShader(type);
    gl.shaderSource(s,source);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);
  }
  shader(gl.VERTEX_SHADER,`
  attribute vec3 position,normal;
  attribute vec2 fiber;
  uniform vec2 angle,scale;
  uniform float shift,time,burst;
  uniform vec2 pointer;
  uniform vec3 accent;
  varying vec3 color;
  void main(){
    vec2 c=cos(angle), s=sin(angle);
    mat3 rot=mat3(c.x,0.,-s.x,0.,1.,0.,s.x,0.,c.x)*mat3(1.,0.,0.,0.,c.y,s.y,0.,-s.y,c.y);
    vec3 p=rot*position,n=rot*normal;
    vec2 delta=p.xy-pointer;
    float glow=exp(-dot(delta,delta)*1.8);
    p.xy+=delta*glow*.52;
    float phase=fiber.x*254.3+position.z*2.;
    vec2 velocity=vec2(cos(phase),sin(phase))*(.4+fiber.x*2.);
    p.xy+=velocity*burst;
    p.y-=burst*burst*.7;
    gl_Position=vec4(p.xy*scale+vec2(shift,0.),-p.z*.2,1.);
    gl_PointSize=1.5+fiber.x*1.6;
    float light=max(0.,dot(n,vec3(-.48,.67,.56)));
    float shine=pow(light,9.)+pow(max(0.,dot(n,vec3(.69,-.61,.39))),12.)*.67;
    float pulse=.5+.5*sin(p.x*3.+p.y*2.-time*2.+fiber.x);
    float v=(.19+.45*light+.65*shine+.22*pulse+.65*pow(fiber.x,9.))*(.36+fiber.x*.75);
    color=mix(vec3(1.,.94,.88)*v,accent*(.85+fiber.x*.58+pulse*.36),fiber.y);
    color*=clamp(.84+.13*p.z,.33,1.15);
    color+=vec3(1.,.84,.67)*glow*(.5+.32*sin(time*6.-length(delta)*10.));
  }`);
  shader(gl.FRAGMENT_SHADER,'precision mediump float; varying vec3 color; void main(){gl_FragColor=vec4(color,1.);}');
  gl.linkProgram(program);gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
  ['position','normal','fiber'].forEach((name,i)=>{
    const a=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,i===2?2:3,gl.FLOAT,false,32,i*12);
  });
  const uniform=name=>gl.getUniformLocation(program,name);
  const angle=uniform('angle'),scale=uniform('scale'),shift=uniform('shift'),time=uniform('time');
  const pointer=uniform('pointer'),burst=uniform('burst');
  gl.clearColor(16/255,14/255,13/255,1);
  gl.uniform3fv(uniform('accent'),accentRGB);
  gl.enable(gl.DEPTH_TEST);
  return (x,y,t,w,h,cx,k)=>{
    gl.uniform2f(pointer,(mouseX*w-cx)/k,(.5-mouseY)*h/k);
    gl.uniform1f(burst,spread);
    gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(angle,x,y);gl.uniform2f(scale,2*k/w,2*k/h);gl.uniform1f(shift,2*cx/w-1);gl.uniform1f(time,t);
    for(let i=0;i<count;i++){
      const index=i*(steps+1);
      if(spread<.01) gl.drawArrays(gl.LINE_STRIP,index,steps+1);
      gl.drawArrays(gl.POINTS,index,spread<.01?1:steps+1);
    }
  };
}
// Canvas projection for browsers without accelerated graphics.
function software(){
  const ctx=canvas.getContext('2d');
  return (x,y,t,w,h,cx,k)=>{
    ctx.clearRect(0,0,w,h);
    ctx.lineWidth=Math.max(1,k*.013);
    for(let i=0;i<count;i++){
      ctx.beginPath();
      const start=i*(steps+1)*8;
      for(let j=start;j<start+(steps+1)*8;j+=8){
        const z=sin(y)*data[j+1]+cos(y)*data[j+2];
        ctx.lineTo(cx+k*(data[j]*cos(x)+z*sin(x)),h/2-k*(cos(y)*data[j+1]-sin(y)*data[j+2]));
      }
      ctx.strokeStyle=data[start+7]>.62?accent:'#fff0e0';
      ctx.globalAlpha=.12+.6*data[start+6]**3;
      ctx.stroke();
    }
  };
}
const draw=gl?renderer():software();
let x=.28,y=-.32,tx=x,ty=y,t=0,last=0,drag=null,visible=true,frame=0;
let mouseX=-10,mouseY=-10,explodedAt=-10,spread=0;
function scatter(){
  if(!paused && gl){explodedAt=t;wake()}
}
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function wake(){if(visible&&!frame)frame=requestAnimationFrame(render)}
function render(now){
  frame=0;
  if(!visible)return;
  const dt=Math.min(.05,(now-last)/1000);
  if(!paused && !drag && now-last<(gl?32:48)){wake();return}
  last=now;
  if(!paused&&!drag)t+=dt;
  const elapsed=Math.min(1,(t-explodedAt)/1.65);
  spread=Math.sin(elapsed*PI)**2;
  x+=(tx-x)*.19;y+=(ty-y)*.19;
  const w=canvas.width,h=canvas.height,small=innerWidth<=740;
  draw(x+.12*sin(t*.55),y+.08*sin(t*.8),t,w,h,w*(small ? .5 : .578),Math.min(w*(small ? .128 : .113),h*.132));
  $('#angle').textContent='α '+(x*180/PI%360).toFixed(1)+'°';
  if(!paused||Math.abs(tx-x)+Math.abs(ty-y)>.001)wake();
}
new ResizeObserver(()=>{
  const d=Math.min(devicePixelRatio,2);
  canvas.width=Math.round(canvas.clientWidth*d);canvas.height=Math.round(canvas.clientHeight*d);wake();
}).observe(canvas);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(canvas);
function sync(){
  motion.classList.toggle('play',paused);
  motion.setAttribute('aria-label',paused?'Запустить анимацию':'Приостановить анимацию');
  wake();
}
motion.onclick=()=>{paused=!paused;sync()};
sync();
turn.onclick=()=>{tx+=PI*.65;wake()};
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,tx,ty];
};
canvas.onpointermove=e=>{
  if(!paused && e.pointerType==='mouse'){
    const rect=canvas.getBoundingClientRect();
    mouseX=(e.clientX-rect.left)/rect.width;
    mouseY=(e.clientY-rect.top)/rect.height;
  }
  if(!drag)return;
  tx=drag[2]+(e.clientX-drag[0])*.012;
  ty=drag[3]+(e.clientY-drag[1])*.012;
  wake();
};
canvas.onpointerleave=()=>{mouseX=mouseY=-10};
canvas.onpointerup=e=>{
  if(drag && hypot(e.clientX-drag[0],e.clientY-drag[1])<6) scatter();
};
canvas.onlostpointercapture=()=>{drag=null;wake()};
canvas.onkeydown=e=>{
  if(e.key==='Enter') scatter();
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();
  tx+=.25*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));
  ty+=.25*((e.key==='ArrowDown')-(e.key==='ArrowUp'));wake();
};
})();

