// RustField: the Home hero's moving gradient grounds (owner, 2026-12-16), our own WebGL2 shader, written
// after browsing Vanta Supply's gradient vault (vanta.supply/vault/gradients) for the kinds of light it
// draws: a ribbon of light, drifting streaks, rays from above. Nothing of Vanta's paid code is used; the
// simplex noise is Ashima Arts' / Stefan Gustavson's (MIT) and the OKLab conversion is Björn Ottosson's
// published formula.
//
// One fragment shader, three shapes (`shape`): the light is drawn as an intensity, bent by a slow noise
// warp, and mapped through the site's rust ramp in OKLab (umber, deep rust, rust, copper, a warm highlight;
// no white), over a rust floor so every letter of the cut-out headline stays readable. Grain on top.
//
// The pointer (owner: "mouse movement effects like the React Bits one"): with a mouse, the field swirls
// and warms around the cursor, eased in and out; a click or tap sends a ring out through it (up to four at
// once). The hero's scroll control speeds the drift up as the camera flies into the C (control.current.speed,
// as it did the terrain). Pauses off screen; one still frame under reduced motion; draws at most 1.5x.
import { useEffect, useRef } from 'react';

export type RustShape = 'ribbon' | 'drift' | 'rays';
const SHAPES: Record<RustShape, number> = { ribbon: 0, drift: 1, rays: 2 };
// How far the slow noise bends each shape: the ribbon stays a clean sweep of silk.
const WARP: Record<RustShape, number> = { ribbon: 0.07, drift: 0.22, rays: 0.14 };

// The ramp, dark to light: umber, deep rust, rust (#bc6f40, the site's), copper, a warm highlight.
const RAMP = ['#2a1208', '#5a2a10', '#8b4920', '#bc6f40', '#e0884f', '#f3ac78'];

const VS = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FS = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 uRes;
uniform float uT;
uniform int uShape;
uniform vec3 uRamp[6];
uniform vec2 uMouse;
uniform float uHover;
uniform vec4 uPulse[4];
uniform float uLift;
uniform float uWarp;
uniform float uScale;

// Simplex noise 2D: Ashima Arts / Stefan Gustavson (MIT).
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec2 mod289(vec2 x){return x-floor(x*(1./289.))*289.;}
vec3 permute(vec3 x){return mod289(((x*34.)+1.)*x);}
float snoise(vec2 v){
  const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
  vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);
  vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
  vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod289(i);
  vec3 p=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
  vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;
  vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;
  m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
  vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);
}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*snoise(p);p=p*2.07+vec2(13.1,-7.7);a*=.5;}return s;}
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}

// OKLab to sRGB (Björn Ottosson).
vec3 toRgb(vec3 c){
  float l_=c.x+.3963377774*c.y+.2158037573*c.z,m_=c.x-.1055613458*c.y-.0638541728*c.z,s_=c.x-.0894841775*c.y-1.2914855480*c.z;
  float l=l_*l_*l_,m=m_*m_*m_,s=s_*s_*s_;
  vec3 lin=clamp(vec3(4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.7076147010*s),0.,1.);
  return mix(12.92*lin,1.055*pow(lin,vec3(1./2.4))-.055,step(.0031308,lin));
}
vec3 ramp(float x){
  x=clamp(x,0.,1.)*5.;
  float i=min(floor(x),4.);
  float f=smoothstep(0.,1.,x-i);
  int k=int(i);
  return mix(uRamp[k],uRamp[k+1],f);
}

float ribbon(vec2 q,float t){
  q.y-=uLift;
  float x=q.x;
  // Two sweeps of light crossing the field on a diagonal, pinching and widening as they turn.
  float c=.3*x+.32*sin(x*1.05+t*.33)+.14*sin(x*2.4-t*.47+1.3);
  float w=abs(.2+.13*sin(x*1.6+t*.41))+.05;
  float d=(q.y-c)/w;
  float face=.5+.5*sin(x*1.6+t*.41);
  float I=exp(-d*d)*.62+exp(-d*d*7.)*.38*face+exp(-abs(q.y-c)*2.)*.16;
  float c2=c-.95+.12*sin(x*1.3-t*.29);
  float w2=abs(.14+.08*sin(x*1.9-t*.37+2.))+.04;
  float d2=(q.y-c2)/w2;
  I+=exp(-d2*d2)*.42;
  return I;
}
float drift(vec2 q,float t){
  // Five silky streaks across the field, each a wave that drifts sideways at its own pace.
  float I=0.;
  for(int i=0;i<6;i++){
    float fi=float(i);
    float y0=mix(1.05,-1.05,fi/5.);
    float wave=.09*sin(q.x*(1.1+fi*.27)+t*(.38+fi*.06)+fi*1.7)+.07*snoise(vec2(q.x*.7-t*.12,fi*3.1));
    float w=.055+.06*(.5+.5*sin(q.x*.8+t*.27+fi*2.3));
    float d=(q.y-y0-wave)/w;
    I+=exp(-d*d)*(.42+.26*sin(fi*2.1+t*.21+q.x*.6));
  }
  return I;
}
float rays(vec2 q,float t){
  // Beams fanning down from a light above the top edge, swaying slowly.
  vec2 s=vec2(.35*sin(t*.13)+.2,1.75);
  vec2 v=q-s;
  float ang=atan(v.x,-v.y);
  float r=length(v);
  float b=.5+.5*sin(ang*11.+t*.25+snoise(vec2(ang*2.6,t*.09))*2.2);
  b=pow(b,2.6);
  float b2=.5+.5*sin(ang*5.-t*.17+1.7);
  float cone=exp(-ang*ang*1.1);
  float fall=exp(-r*.26);
  return ((b*1.05+b2*.4)*cone*fall+cone*fall*.18)*1.15;
}

void main(){
  vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y*2.;
  float t=uT;
  // A slow warp, so no edge stays straight.
  vec2 q=p+uWarp*vec2(fbm(p*.65+vec2(0.,t*.07)),fbm(p*.65+vec2(5.2,-t*.06)));
  // The cursor: a swirl and a warm lift around it.
  vec2 dm=q-uMouse;
  float near=exp(-dot(dm,dm)/.2)*uHover;
  float a=near*1.8;
  q=uMouse+mat2(cos(a),-sin(a),sin(a),cos(a))*dm;
  // Rings from clicks: each bends the field outward as it passes and lights it.
  float ringLight=0.;
  for(int i=0;i<4;i++){
    vec4 P=uPulse[i];
    if(P.w<.5)continue;
    vec2 dp=p-P.xy;
    float r=length(dp);
    float ring=exp(-pow((r-P.z*.95)/.11,2.))*exp(-P.z*1.1);
    q+=dp/max(r,.001)*ring*.12;
    ringLight+=ring;
  }
  vec2 qs=q*uScale;
  float I=uShape==0?ribbon(qs,t):uShape==1?drift(qs,t):rays(qs,t);
  // The floor: deep rust everywhere, breathing a little, so a letter never goes dark.
  float base=.25+.05*fbm(p*.5+t*.04);
  float v=base+I*.78+near*.3+ringLight*.4;
  vec3 rgb=toRgb(ramp(v));
  float g=hash(floor(gl_FragCoord.xy)+fract(t*7.13)*91.7)-.5;
  rgb+=g*.055;
  o=vec4(rgb,1.);
}`;

function oklab(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const r = f((n >> 16) & 255), g = f((n >> 8) & 255), b = f(n & 255);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

type Control = { current: Record<string, unknown> & { wake?: () => void } };

export default function RustField({ shape, control, onReady }: { shape: RustShape; control?: Control; onReady?: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;
  const controlRef = useRef(control);
  controlRef.current = control;

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ready = () => {
      const f = onReadyRef.current;
      onReadyRef.current = undefined;
      f?.();
    };
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) {
      ready();
      return;
    }
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
      return s;
    };
    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || 'link');
    } catch {
      ready();
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uScale = U('uScale');
    const uRes = U('uRes'), uT = U('uT'), uMouse = U('uMouse'), uHover = U('uHover'), uPulse = U('uPulse'), uLift = U('uLift');
    gl.uniform1i(U('uShape'), SHAPES[shape]);
    gl.uniform1f(U('uWarp'), WARP[shape]);
    gl.uniform3fv(U('uRamp'), new Float32Array(RAMP.flatMap(oklab)));

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Size from the layout box (the load-in scales this layer).
    const size = () => {
      const w = host.clientWidth, h = host.clientHeight;
      if (w < 1 || h < 1) return;
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * d);
      canvas.height = Math.round(h * d);
      // Upright screens: the headline is small and high in a tall field, so the light runs finer (about
      // twice as many streaks and beams across it) and the ribbon rides higher.
      const upright = h > w;
      gl.uniform1f(uScale, upright ? 1.9 : 1);
      gl.uniform1f(uLift, upright ? 0.85 : 0.12);
      if (still) draw();
    };

    // Pointer state, in the shader's units (height = 2, centered).
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, hover: 0, inside: false };
    const pulses: { x: number; y: number; age: number }[] = [];
    const toField = (cx: number, cy: number) => {
      const r = canvas.getBoundingClientRect();
      return { x: ((cx - r.left - r.width / 2) / r.height) * 2, y: (-(cy - r.top - r.height / 2) / r.height) * 2, r };
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const f = toField(e.clientX, e.clientY);
      mouse.inside = e.clientX >= f.r.left && e.clientX <= f.r.right && e.clientY >= f.r.top && e.clientY <= f.r.bottom;
      mouse.tx = f.x;
      mouse.ty = f.y;
      wake();
    };
    const onLeave = () => {
      mouse.inside = false;
      wake();
    };
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element | null)?.closest?.('a, button, input, select, textarea, summary')) return;
      const f = toField(e.clientX, e.clientY);
      if (e.clientX < f.r.left || e.clientX > f.r.right || e.clientY < f.r.top || e.clientY > f.r.bottom) return;
      pulses.push({ x: f.x, y: f.y, age: 0 });
      if (pulses.length > 4) pulses.shift();
      wake();
    };

    const pulseData = new Float32Array(16);
    let t = 7;
    let last = performance.now();
    let raf = 0;
    let visible = true;
    let stopped = false;
    let first = true;

    function draw() {
      gl!.viewport(0, 0, canvas!.width, canvas!.height);
      gl!.uniform2f(uRes, canvas!.width, canvas!.height);
      gl!.uniform1f(uT, t);
      gl!.uniform2f(uMouse, mouse.x, mouse.y);
      gl!.uniform1f(uHover, mouse.hover);
      pulseData.fill(0);
      pulses.forEach((p, i) => pulseData.set([p.x, p.y, p.age, 1], i * 4));
      gl!.uniform4fv(uPulse, pulseData);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      if (first) {
        first = false;
        ready();
      }
    }
    function frame(now: number) {
      raf = 0;
      if (stopped) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // The hero's scroll speeds the drift up on the fly-in (speed runs 0.25 to 1.65).
      const speed = Number(controlRef.current?.current?.speed ?? 0.25);
      t += dt * (1 + Math.max(0, speed - 0.25) * 1.6);
      const k = 1 - Math.pow(0.001, dt);
      mouse.x += (mouse.tx - mouse.x) * Math.min(1, k * 2.2);
      mouse.y += (mouse.ty - mouse.y) * Math.min(1, k * 2.2);
      mouse.hover += ((mouse.inside ? 1 : 0) - mouse.hover) * Math.min(1, k * 0.9);
      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].age += dt;
        if (pulses[i].age > 3.2) pulses.splice(i, 1);
      }
      draw();
      if (visible) raf = requestAnimationFrame(frame);
    }
    function wake() {
      if (still || stopped || raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    const ro = new ResizeObserver(size);
    ro.observe(host);
    size();
    let io: IntersectionObserver | null = null;
    if (still) {
      draw();
    } else {
      raf = requestAnimationFrame(frame);
      io = new IntersectionObserver((entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        wake();
      });
      io.observe(host);
      if (finePointer) {
        window.addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('pointerleave', onLeave);
      }
      window.addEventListener('pointerdown', onDown, { passive: true });
    }
    if (import.meta.env.DEV) (window as unknown as { __rust?: unknown }).__rust = { mouse, pulses };

    return () => {
      stopped = true;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      // As with Topography, the context isn't lost here: React's development Strict Mode mounts twice
      // on the same canvas.
    };
  }, [shape]);

  return <canvas ref={ref} className="nx-hero-gradient" aria-hidden="true" />;
}
