/* Hero 3D — iridescent noise-displaced blob (Three.js) */
import * as THREE from "three";

const canvas = document.getElementById("hero3d");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

try {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.z = 6;

  const noise = /* glsl */ `
    vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
    vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
    vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
    vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
    float snoise(vec3 v){
      const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
      vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
      vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
      vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
      i=mod289(i);
      vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
      float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
      vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
      vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
      vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
      vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
      vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
      vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
      vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
      p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
      vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
      return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
    }`;

  const uniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2() },
    uC1: { value: new THREE.Color("#FF5A36") },
    uC2: { value: new THREE.Color("#FF2E88") },
    uC3: { value: new THREE.Color("#FFB547") },
    uC4: { value: new THREE.Color("#2B7BFF") }
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      uniform float uTime; uniform vec2 uMouse;
      varying vec3 vN; varying vec3 vView; varying float vD;
      ${noise}
      float disp(vec3 p){
        float n = snoise(p*.8 + vec3(uTime*.15)) * .26;
        n += snoise(p*1.8 - vec3(uTime*.1)) * .05;
        n += dot(normalize(p).xy, uMouse) * .12;
        return n;
      }
      void main(){
        vec3 p = position + normal * disp(position);
        // recompute normal via finite differences
        float e = .01;
        vec3 t = normalize(cross(normal, vec3(0.,1.,0.)) + 1e-4);
        vec3 b = normalize(cross(normal, t));
        vec3 pt = position + t*e; pt += normalize(pt) * disp(pt);
        vec3 pb = position + b*e; pb += normalize(pb) * disp(pb);
        vec3 n = normalize(cross(pt - p, pb - p));
        vN = normalize(normalMatrix * n);
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        vView = normalize(-mv.xyz);
        vD = disp(position);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uC4;
      varying vec3 vN; varying vec3 vView; varying float vD;
      void main(){
        float fres = pow(1. - max(dot(vN, vView), 0.), 2.2);
        float t = vN.y * .5 + .5 + vD * 1.4 + sin(uTime*.3)*.1;
        vec3 col = mix(uC1, uC2, smoothstep(.15, .7, t));
        col = mix(col, uC3, smoothstep(.65, 1.05, t + vN.x*.3));
        col = mix(col, uC4, smoothstep(.55, 1., -vN.x) * .55);
        col *= .32 + .68 * max(dot(vN, normalize(vec3(.4,.8,.6))), 0.);
        col += fres * mix(uC3, vec3(1.), .4) * 1.05;
        float spec = pow(max(dot(reflect(-normalize(vec3(-.5,.7,.6)), vN), vView), 0.), 32.);
        col += spec * .6;
        gl_FragColor = vec4(col, 1.);
      }`
  });

  const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 96), material);
  scene.add(mesh);

  // orbit ring of particles
  const ptsGeo = new THREE.BufferGeometry();
  const N = 900, arr = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const a = Math.random() * Math.PI * 2, r = 2 + Math.random() * 0.9;
    arr[i * 3] = Math.cos(a) * r; arr[i * 3 + 1] = (Math.random() - 0.5) * 0.25; arr[i * 3 + 2] = Math.sin(a) * r;
  }
  ptsGeo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
  const pts = new THREE.Points(ptsGeo, new THREE.PointsMaterial({ size: 0.014, color: 0xedebe6, transparent: true, opacity: 0.55 }));
  pts.rotation.x = 1.15; pts.rotation.y = 0.3;
  scene.add(pts);

  const group = new THREE.Group();
  group.add(mesh, pts);
  scene.add(group);

  function layout() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const rtl = document.documentElement.dir === "rtl";
    const mobile = w < 760;
    group.position.x = mobile ? 0 : (rtl ? -1 : 1) * Math.min(2.1, camera.aspect * 1.1);
    group.position.y = mobile ? 1.55 : 0.15;
    group.scale.setScalar(mobile ? 0.62 : 0.82);
  }
  layout();
  addEventListener("resize", layout);
  new MutationObserver(layout).observe(document.documentElement, { attributes: true, attributeFilter: ["dir"] });

  const target = new THREE.Vector2();
  addEventListener("pointermove", (e) => target.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1));

  let visible = true;
  new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(canvas);

  const clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop);
    if (!visible) return;
    const dt = clock.getDelta();
    if (!reduced) uniforms.uTime.value += dt;
    uniforms.uMouse.value.lerp(target, 0.05);
    mesh.rotation.y += dt * 0.12;
    group.rotation.x += (target.y * 0.25 - group.rotation.x) * 0.04;
    group.rotation.z += (-target.x * 0.15 - group.rotation.z) * 0.04;
    pts.rotation.z += dt * 0.05;
    renderer.render(scene, camera);
  })();
} catch (err) {
  console.warn("WebGL unavailable, hero 3D disabled", err);
  canvas.remove();
}
