// @ts-nocheck
// Vanta Supply gradient, "Fall · Copper" (Deidre, via the owner, 2026-12-16): a trial ground for the Home
// hero in place of the Topography terrain, at /?ground=copper, seen through the cut-out letters.
// vantaGradient() below is Vanta Supply's embed code (WebGL2, no library or image; loops every 13.8s,
// holds still under reduced motion). The drawing is theirs; four Ares changes around it: start() returns a
// stop function (the embed never stops, and Home unmounts on a page change), it calls onFrame after its
// first frame (the hero's load-in starts on it, as it does on the terrain's), size() reads the box's layout
// size rather than its on-screen rect (the load-in scales the layer to 1.08, which made the canvas 8% larger
// than its box for good), and the embed's page wrapper (it found its box with document.currentScript) is
// this component instead. Like Topography, the cleanup doesn't lose the context: React's development Strict
// Mode mounts twice on the same canvas.
import { useEffect, useRef } from 'react';

// The recipe, tuned in the letters (owner, 2026-12-16: "more of our rust color, plenty of movement and
// dynamic fluid stuff, less white"; and every line must stay readable). From Vanta's Fall · Copper:
// - colors: the site's copper and rust family (#E0884F, rust #BC6F40, deep rust #8B4920, #5A2A10) in place
//   of Vanta's pale peach #F6C7A0 and hotter oranges; the darkest, bg, is umber #2A1208 (was #100C0A,
//   nearly black), so a letter never drops out to black.
// - zoom 0.45 (was 1): the noise runs about twice as fine, so several folds cross the headline at once; ta
//   1.45 (was 0.22) and my -0.1 (was 0.06) stretch and lower the light to match, so it reaches "Colorado".
// - warp 7 and move 5 (were 0.18 and 0.66): the folds bend and drift visibly; rot 0.25 tilts the fall a
//   little off vertical; sat 1.1 and con 1.05 (were 1) a touch more rust.
// Vanta's original: colors ["#F6C7A0","#E07A2E","#A94A12","#3E1A08", ...], bg "#100C0A", zoom 1, ta 0.22,
// my 0.06, warp 0.18, move 0.66, rot 0, sat 1, con 1.
const RECIPE = {"style":12,"seed":0,"gcol":0,"gmove":true,"step":true,"grain":0.38,"soft":0.5,"warp":7,"gsize":1,"zoom":0.45,"rot":0.25,"mx":0.02,"my":-0.1,"ta":1.45,"tb":0,"hue":0,"sat":1.1,"bri":0,"con":1.05,"blend":1,"move":5,"acc":0,"colors":["#E0884F","#BC6F40","#8B4920","#5A2A10","#1FA6A0","#241812"],"bg":"#2A1208","fix":{"R":[0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5]}};
// Upright screens (phones, tablets held upright): the headline sits in the top third of a tall field, so the
// light reaches less far and sits lower, or the letters would all take the brightest band (2026-12-16).
const UPRIGHT = { ta: 0.7, my: 0.35 };
const LOOP_SECONDS = 13.8;

function vantaGradient(canvas){
const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl) return null;
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS=`#version 300 es
precision highp float;out vec4 o;uniform vec2 uRes;uniform float uT;uniform vec3 uCol[6];uniform vec3 uBg;uniform float uR[24];uniform float uGrain,uSoft,uWarp,uGSeed,uGPx,uStep,uGCol,uBlend,uMove;uniform vec4 uView,uAdj;uniform vec2 uTune;uniform float uAcc;uniform float uRefAsp;uniform vec2 uFlip;vec2 gIso;vec3 permute(vec3 x){return mod(((x*34.)+1.)*x,289.);}float snoise(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.);vec3 p=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;m*=1.79284291400159-.85373472095314*(a0*a0+h*h);vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}float h21(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}vec2 orb(float ph,float r){return r*vec2(cos(uT+ph),sin(uT+ph));}vec2 warp(vec2 p,float amp,float fr){vec2 off=vec2(uR[0],uR[1])*40.;vec2 f1=orb(uR[2]*6.283,.42);vec2 n=vec2(snoise(p*fr+off+f1),snoise(p*fr+off+vec2(31.7,-12.3)-f1.yx));vec2 p2=p+amp*n;vec2 f2=orb(uR[3]*6.283+1.7,.3);vec2 n2=vec2(snoise(p2*fr*1.7+off.yx+f2),snoise(p2*fr*1.7-off+f2.yx+9.1));return p2+amp*.3*n2;}vec2 flow(vec2 q,float t){vec2 o=vec2(cos(t),sin(t))*.6+vec2(uR[0],uR[1])*30.;return vec2(snoise(q*.22+o),snoise(q*.22+o.yx+vec2(17.3,-8.1)));}vec3 cr(vec3 a,vec3 b,vec3 c,vec3 d,float t){return .5*(2.*b+(c-a)*t+(2.*a-5.*b+4.*c-d)*t*t+(3.*b-a-3.*c+d)*t*t*t);}vec3 lightA(float I){vec3 c=mix(uBg,uCol[3],smoothstep(0.,.17,I));c=mix(c,uCol[2],smoothstep(.12,.43,I));c=mix(c,uCol[1],smoothstep(.36,.72,I));c=mix(c,uCol[0],smoothstep(.64,1.,I));float J=clamp(I,0.,1.),u=J<.17?J/.17:J<.4?1.+(J-.17)/.23:J<.68?2.+(J-.4)/.28:3.+(J-.68)/.32;vec3 P0=uBg,P1=uCol[3],P2=uCol[2],P3=uCol[1],P4=uCol[0];vec3 f=u<1.?cr(P0,P0,P1,P2,u):u<2.?cr(P0,P1,P2,P3,u-1.):u<3.?cr(P1,P2,P3,P4,u-2.):cr(P2,P3,P4,P4,u-3.);return mix(c,f,uBlend);}vec3 xcol(){return vec3(min(uCol[4].x+.1,1.),uCol[4].yz*1.2);}vec3 lab2rgb(vec3 c){float l_=c.x+.3963377774*c.y+.2158037573*c.z;float m_=c.x-.1055613458*c.y-.0638541728*c.z;float s_=c.x-.0894841775*c.y-1.2914855480*c.z;float l=l_*l_*l_,m=m_*m_*m_,s=s_*s_*s_;vec3 lin=vec3(4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.7076147010*s);lin=clamp(lin,0.,1.);return mix(12.92*lin,1.055*pow(lin,vec3(1./2.4))-.055,step(.0031308,lin));}
#define D(i) (uR[i]-.5)
float cGs(float x,float w){x/=w;return exp(-x*x);}float cAcc(){return min(uAcc*1.43,1.);}vec3 lightS(float I){I=clamp(I,0.,1.);float w0=cGs(I,.16),w1=cGs(I-.2,.16),w2=cGs(I-.42,.16),w3=cGs(I-.64,.16),w4=cGs(I-.88,.16);return(uBg*w0+uCol[3]*w1+uCol[2]*w2+uCol[1]*w3+uCol[0]*w4)/(w0+w1+w2+w3+w4);}vec3 sRise(vec2 q,vec2 sk,float L,float sf,float ty){vec2 C=vec2(0.,-sk.y-mix(.35,.25,L));vec2 R=vec2(mix(2.3,1.8,L)*sk.x*exp(ty*.8+D(4)*.5),mix(2.7,1.6,L)*exp(uTune.x*.6+D(5)*.5))*(1.+.02*sin(uT));float d=length((q-C)/R);float I=exp(-pow(d/.85,3./sf));vec3 c=uStep>.5?lightA(I):lightS(I);float ax=exp(-pow(max(q.y+sk.y,0.)/mix(.34,.26,L),2.))*cGs(q.x,1.2*sk.x);return mix(c,xcol(),ax*.45*cAcc());}vec3 sFall(vec2 q,vec2 sk,float L,float sf){if(uStep<.5)return sRise(vec2(q.x,-q.y),sk,L,sf,-uTune.y);float dy=max(sk.y-q.y,0.);float reach=mix(clamp(.68-D(5)*.4-uTune.y*.3,.3,1.),1.,cGs(q.x,mix(1.25,.75,L)*sk.x*exp(D(6)*.5)))*mix(1.5,1.15,L)*exp(uTune.x*.6+D(4)*.4)*(1.+.03*sin(uT));float t=dy/reach;vec3 c=lightA(exp(-pow(t,1.6/sf)*1.9));float rim=cGs(t-.88,.14)*cGs(q.x,.85*sk.x);return mix(c,xcol(),rim*.45*cAcc());}vec3 sSheet(vec2 q,vec2 sk){float L=smoothstep(.75,1.35,uRes.x/uRes.y),sf=exp((uSoft-.5)*1.6);q=warp(q,.12*uWarp,.3);return sFall(q,sk,L,sf);}void main(){vec2 uv=gl_FragCoord.xy/uRes;float asp=uRes.x/uRes.y;vec2 sk=pow(vec2(max(asp,1.),max(1./asp,1.)),vec2(.55));gIso=vec2(max(asp,1.),max(1./asp,1.))/sk;if((false||false)&&uRefAsp>0.){float rr=asp/uRefAsp;uv=.5+(uv-.5)*(rr>1.?vec2(1.,pow(rr,-.45)):vec2(pow(rr,.45),1.));sk=pow(vec2(max(uRefAsp,1.),max(1./uRefAsp,1.)),vec2(.55));}vec2 q=(uv-.5)*2.*sk;float vc=cos(uView.y),vs=sin(uView.y);q=(mat2(vc,-vs,vs,vc)*q/uView.x-uView.zw*sk)*uFlip;if(uMove>0.)q+=uMove*.3*(flow(q,uT)-flow(q,1.2));vec3 c;c=sSheet(q,sk);float hc=cos(uAdj.x),hs=sin(uAdj.x);c.yz=mat2(hc,-hs,hs,hc)*c.yz*uAdj.y;c.x=(c.x-.5)*uAdj.w+.5+uAdj.z;vec3 rgb=lab2rgb(c);vec2 gp=floor(gl_FragCoord.xy/uGPx);float g=h21(gp+uGSeed*17.13)+h21(gp*1.31+71.7+uGSeed*5.7)-1.;float lum=dot(rgb,vec3(.299,.587,.114));vec3 gv=vec3(g);if(uGCol>0.)gv=mix(gv,vec3(g,h21(gp+uGSeed*13.7+9.2)+h21(gp*1.19+41.9+uGSeed*7.3)-1.,h21(gp+uGSeed*11.3+2.7)+h21(gp*1.43+23.1+uGSeed*2.9)-1.)*1.5,uGCol);rgb+=gv*uGrain*.2*mix(.5,1.,1.-abs(2.*lum-1.));rgb+=(h21(gl_FragCoord.xy+3.3)+h21(gl_FragCoord.xy+7.7)-1.)/255.;o=vec4(rgb,1.);}`;
function sh(t,s){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x}
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));
gl.useProgram(pr);
const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const U={};['uRes','uT','uStyle','uCol','uN','uBg','uR','uPts','uW','uGrain','uSoft','uWarp','uGSeed','uGPx','uPale','uStep','uGCol','uBlend','uMove','uEdge','uView','uAdj','uTune','uAcc','uLa','uLb','uLc','uLw','uLn','uRefAsp','uLg','uFlip'].forEach(n=>U[n]=gl.getUniformLocation(pr,n));
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function lab(hex){
if(Array.isArray(hex))return hex;
const n=parseInt(hex.slice(1),16),f=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};
const r=f(n>>16&255),g=f(n>>8&255),bl=f(n&255);
const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*bl),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*bl),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*bl);
return[.2104542553*l+.7936177850*m-.0040720468*s,1.9779984951*l-2.4285922050*m+.4505937099*s,.0259040371*l+.7827717662*m-.8086757660*s];
}
const AURA_ASP=736/1599;
const AURA=[];
function spread(rnd,n,lo,hi){const pts=[];for(let i=0;i<n;i++){let best=null,bd=-1;for(let k=0;k<14;k++){const c=[lo+rnd()*(hi-lo),lo+rnd()*(hi-lo)];let d=9;for(const p of pts)d=Math.min(d,Math.hypot(p[0]-c[0],p[1]-c[1]));if(d>bd){bd=d;best=c}}pts.push(best)}return pts}
let cur=null;
function set(r){
const rnd=rng((r.seed>>>0)*2654435761+(r.style+1)*97);
const R=new Float32Array(24);for(let i=0;i<24;i++)R[i]=rnd();
const cols=r.colors.slice(0,6);
const j=()=>(rnd()-.5);
let pts=[[.5,.5]],w0=1;
if(r.style===0)pts=spread(rnd,6,-.08,1.08);
else if(r.style===1){
const m=Math.floor(rnd()*5);
const a=[[.5+j()*.4,1.02+j()*.12],[.5+j()*.4,-.02+j()*.12],[.5+j()*.14,.52+j()*.14],[rnd()<.5?.06:.94,rnd()<.5?.04:.96],[rnd()<.5?-.02:1.02,.5+j()*.4]][m];
w0=[1.5,1.5,.98,1.75,1.45][m]*(.85+rnd()*.3);
pts=[a,[a[0]<.5?1.02:-.02,(a[1]<.5?.95:.05)+j()*.3]];
}
else if(r.style===2)pts=[[.5+j()*.3,.5+j()*.3]];
else if(r.style===3){const a=[.5+j()*.5,.42+j()*.36],ph=-1.5708+(R[4]-.5)*2.2+(R[5]<.18?3.1416:0);pts=[a,[.5-Math.cos(ph)*.62,.5-Math.sin(ph)*.62]]}
else if(r.style>=4)pts=spread(rnd,2,.25,.75);
if(r.fix){(r.fix.R||[]).forEach((v,i)=>{if(v!=null)R[i]=v});if(r.fix.pts)pts=r.fix.pts}
const fixW=r.fix&&r.fix.W;
const P=new Float32Array(12),W=new Float32Array(6),C=new Float32Array(18);
pts.forEach((p,i)=>{P[i*2]=p[0];P[i*2+1]=p[1]});
for(let i=0;i<6;i++)W[i]=(.6+rnd()*.8)*(i===5?.3:i===4?.55:1);
if(r.style===1)W[0]=w0;
if(fixW)fixW.forEach((v,i)=>{if(v!=null)W[i]=v});
cols.forEach((h,i)=>C.set(lab(h),i*3));
let lights=r.lights,lg=[0,1];
if(r.style===7){
const lc=cols.map(lab),e0=lab(r.edge||r.colors[2]),ac=Math.min((r.acc||0)*1.45,1),e=e0.map((v,i)=>v+(lc[4][i]-v)*ac),bgl=lab(r.bg);
const up=(c,dl,ka,kb)=>[Math.min(1,c[0]+dl),c[1]*ka,c[2]*(kb??ka)],mx=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const RC=[...(r.light?[up(e,.04,1.25),up(e,-.06,1.5),up(e,.02,1.3)]:[up(e,.32,1.1,2.3),up(e,.2,2),up(e,.23,1.7,1.05)]),[1,lc[0][1],lc[0][2]],up(lc[1],0,1.6),mx(lc[1],lc[0],.2),up(lc[2],.1,1.2),up(lc[3],.05,1),up(bgl,.07,1)];
const V=(r.seed===0||r.v0)?0:1,fx=V&&rnd()<.5,fy=V&&rnd()<.3,pool=1+V*(rnd()-.45)*.5,strk=1+V*(rnd()-.45)*.3;
lg=[V*(rnd()-.5)*.6,Math.exp(V*(.04+rnd()*.22))];
const gx=V*j()*.1,gy=V*j()*.1,sT=Math.exp((r.ta||0)*.9),pT=Math.exp((r.tb||0)*1.1);
lights=AURA.map(t=>{const role=t[8],warm=role<3,cool=role===4||role===5;
let x=t[0]+gx,y=t[1]+gy,rot=t[4],a=t[7];
if(fx){x=1-x;rot=-rot}if(fy){y=1-y;rot=-rot}
if(warm)a*=strk*sT;if(cool)a*=pool*pT;if(role===3)a*=sT;
return[x,y,t[2]*(warm?Math.sqrt(sT):1),t[3],rot,t[5],t[6],Math.min(1,a),r.orig?t[10]:RC[role],t[9]]});
}
const L=(lights||[]).slice(0,12),La=new Float32Array(48),Lb=new Float32Array(48),Lc=new Float32Array(36),Lw=new Float32Array(12).fill(1),jt=r.jit||0;
L.forEach((l,i)=>{La.set([l[0]+j()*jt,l[1]+j()*jt,l[2]*Math.exp(j()*jt*1.5),l[3]*Math.exp(j()*jt*1.5)],i*4);Lb.set([l[4]+j()*jt*2,l[5],l[6],l[7]],i*4);Lc.set(lab(l[8]),i*3);Lw[i]=l[9]||1});
cur={style:r.style,La,Lb,Lc,Lw,Ln:L.length,lg,flip:r.flip||[1,1],refAsp:r.refAsp||(r.style===7?AURA_ASP:0),R,P,W,C,n:cols.length,bg:lab(r.bg),edge:lab(r.edge||r.colors[2]),grain:r.grain,soft:r.soft,warp:r.warp,
view:[r.zoom||1,r.rot||0,r.mx||0,r.my||0],adj:[r.hue||0,r.sat??1,r.bri||0,r.con??1],tune:[r.ta||0,r.tb||0],gsize:r.gsize||1,acc:r.acc||0,pale:r.light?1:0,step:r.step?1:0,gcol:r.gcol||0,blend:r.blend||0,move:r.move||0};
}
function render(tau,gseed){
if(!cur)return;
const w=canvas.width,h=canvas.height;gl.viewport(0,0,w,h);
gl.uniform2f(U.uRes,w,h);gl.uniform1f(U.uT,tau);gl.uniform1i(U.uStyle,cur.style);
gl.uniform3fv(U.uCol,cur.C);gl.uniform1f(U.uN,cur.n);gl.uniform3fv(U.uBg,cur.bg);gl.uniform3fv(U.uEdge,cur.edge);
gl.uniform1fv(U.uR,cur.R);gl.uniform2fv(U.uPts,cur.P);gl.uniform1fv(U.uW,cur.W);
gl.uniform1f(U.uGrain,cur.grain*Math.min(1,Math.max(.45,Math.min(w,h)/700)));gl.uniform1f(U.uSoft,cur.soft);gl.uniform1f(U.uWarp,cur.warp);
gl.uniform1f(U.uGSeed,gseed||0);gl.uniform1f(U.uPale,cur.pale);gl.uniform1f(U.uStep,cur.step);gl.uniform1f(U.uGCol,cur.gcol);gl.uniform1f(U.uBlend,cur.blend);gl.uniform1f(U.uMove,cur.move);gl.uniform1f(U.uGPx,Math.max(1,Math.round(Math.min(w,h)/1100*cur.gsize)));
gl.uniform4fv(U.uView,cur.view);gl.uniform4fv(U.uAdj,cur.adj);gl.uniform2fv(U.uTune,cur.tune);gl.uniform1f(U.uAcc,cur.acc);
gl.uniform4fv(U.uLa,cur.La);gl.uniform4fv(U.uLb,cur.Lb);gl.uniform3fv(U.uLc,cur.Lc);gl.uniform1fv(U.uLw,cur.Lw);gl.uniform1i(U.uLn,cur.Ln);gl.uniform1f(U.uRefAsp,cur.refAsp);gl.uniform2fv(U.uLg,cur.lg);gl.uniform2fv(U.uFlip,cur.flip);
gl.drawArrays(gl.TRIANGLES,0,3);
}
// Ares: onFrame after the first frame; returns stop().
function start(recipe,loopSeconds,onFrame){
set(recipe);const host=canvas.parentElement;let t0=performance.now();
function size(){const r={width:host.clientWidth,height:host.clientHeight};if(r.width<1||r.height<1)return;const d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*d);canvas.height=Math.round(r.height*d)}
const ro=new ResizeObserver(size);ro.observe(host);size();
const still=matchMedia('(prefers-reduced-motion: reduce)').matches||!loopSeconds;
let vis=true,raf=0,stopped=false,ro2=null,io=null;
function tick(now){raf=0;if(stopped)return;const s=(now-t0)/1000;render(still?1.2:1.2+s/loopSeconds*6.2831853,still||recipe.gmove===false?0:Math.floor(s*12));if(onFrame){const f=onFrame;onFrame=null;f()}if(!still&&vis)raf=requestAnimationFrame(tick)}
tick(t0);
if(still){ro2=new ResizeObserver(()=>render(1.2,0));ro2.observe(host)}
else if('IntersectionObserver' in window){io=new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;if(vis&&!raf&&!stopped)raf=requestAnimationFrame(tick)});io.observe(host)}
return function stop(){stopped=true;if(raf)cancelAnimationFrame(raf);ro.disconnect();ro2&&ro2.disconnect();io&&io.disconnect()};
}
return{gl,set,render,start};
}

// The canvas fills its parent (the hero's light layer), which sizes it.
export default function VantaGradient({ onReady }: { onReady?: () => void }) {
  const ref = useRef(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let g = null;
    try {
      g = vantaGradient(canvas);
    } catch {
      g = null;
    }
    // No WebGL2 (or the shader failed): the light layer's own CSS copper shows, and the load-in goes on.
    if (!g) {
      onReadyRef.current?.();
      return;
    }
    // Dev only: tune the recipe live from the console (__vanta.g.set({...__vanta.RECIPE, ...})).
    if (import.meta.env.DEV) window.__vanta = { g, RECIPE };
    const host = canvas.parentElement;
    const recipe = host && host.clientHeight > host.clientWidth ? { ...RECIPE, ...UPRIGHT } : RECIPE;
    return g.start(recipe, LOOP_SECONDS, () => onReadyRef.current?.());
  }, []);
  return <canvas ref={ref} className="nx-hero-gradient" aria-hidden="true" />;
}
