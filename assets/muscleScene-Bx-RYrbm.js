import{l as Q,P as Z,W as ae,S as ee,A as se,a as re,R as ie,B as ce,b as P,C as k,M as le,c as N,d as ue,G as me,e as K,f as ve,g as de,H as pe,D as fe,h as ge,i as he,L as $,N as we,j as ye,V as Se,k as xe}from"./FigureGL-duTTo9kN.js";import{aw as _}from"./index-BuTIsTGL.js";const Me=[0,.04,.1,.22,.36],j=26,J=.855,ke=n=>{const t=Math.tan(j*Math.PI/360);return Math.max(.94/t,.62/(t*n))};function Ce(n){const t=new Uint8Array(n.vertices).fill(255),o=new Uint8Array(n.vertices);_.forEach((r,l)=>{const u=n.masks[r];if(u)for(let i=0;i<u.index.length;i++){const g=u.index[i];u.value[i]>70&&u.value[i]>o[g]&&(o[g]=u.value[i],t[g]=l)}});const s=new Float32Array(n.vertices);for(let r=0;r<n.index.length;r+=3){const l=n.index[r],u=n.index[r+1],i=n.index[r+2];(t[l]!==t[u]||t[u]!==t[i])&&(s[l]=s[u]=s[i]=1)}return{owner:t,seam:s}}function be(n,t){n.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aGar;
attribute vec3 aTint;
attribute vec3 aMix;
attribute float aSel;
attribute float aWeak;
varying float vWeak;
varying vec3 vSpot;
varying vec3 vGar;
varying vec3 vTint;
varying vec3 vMix;
varying float vSel;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGar = aGar;
vTint = aTint;
vMix = aMix;
vSel = aSel;
vWeak = aWeak;
vSpot = position;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGar;
varying vec3 vTint;
varying vec3 vMix;
varying float vSel;
varying float vWeak;
varying vec3 vSpot;
uniform vec3 uWeak;
uniform vec3 uSkin;
uniform vec3 uShorts;
uniform vec3 uShoes;
uniform vec3 uSel;
uniform float uPulse;
uniform float uIgnite;
uniform float uDim;
uniform float uRim;
uniform float uEdge;`).replace("#include <color_fragment>",`#include <color_fragment>
float mShorts = 1.0 - smoothstep(-0.0011, 0.0011, vGar.x);
float mShoes = 1.0 - smoothstep(-0.0011, 0.0011, vGar.y);
float mCav = 0.52 + 0.96 * clamp(vGar.z, 0.0, 1.0);
vec3 mBase = mix(mix(uSkin, uShorts, mShorts), uShoes, mShoes);
float mHeat = vMix.x * (1.0 - 0.28 * mShorts) * (1.0 - mShoes) * uIgnite;
vec3 mColor = mix(mBase, vTint, mHeat) * mCav * (1.0 - 0.56 * vMix.z);
diffuseColor.rgb = mix(mColor, uSel, vSel * 0.62);
// Slanted stripes mark a neglected muscle, readable whatever its heat colour is.
float mBand = fract((vSpot.y + vSpot.x * 0.8) * 30.0);
// The tapped muscle shows its own highlight without them.
float mStripe = vWeak * (1.0 - vSel) * smoothstep(0.46, 0.54, mBand) * (1.0 - smoothstep(0.9, 0.98, mBand));
diffuseColor.rgb = mix(diffuseColor.rgb, uWeak, mStripe * 0.8);
float mBack = uDim * (1.0 - clamp(vSel * 1.6, 0.0, 1.0));
diffuseColor.rgb *= 1.0 - 0.5 * mBack;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float mRim = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
totalEmissiveRadiance += vTint * vMix.y * mCav * (1.0 - mShoes) * (1.0 - 0.35 * mShorts) * (0.85 + 0.3 * uPulse) * uIgnite;
totalEmissiveRadiance += uSel * vSel * (0.12 + 0.4 * uPulse) * mCav;
totalEmissiveRadiance += uWeak * mStripe * (0.08 + 0.26 * uPulse) * mCav * uIgnite;
totalEmissiveRadiance *= 1.0 - 0.6 * mBack;
totalEmissiveRadiance += vec3(uRim * mRim);`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb *= 1.0 - uEdge * mRim;`)},n.customProgramCacheKey=()=>"stahl-muscle-v3"}const U=(n,t)=>{const o=getComputedStyle(document.documentElement).getPropertyValue(n).trim();return o?new k(o):new k().setScalar(t)},Ae=()=>{const n=U("--bg",0);return n.r+n.g+n.b>1.5};function Ee(){const t=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){const l=Math.min(1,Math.hypot(r+.5-64,s+.5-64)/64),u=l<.45?.9-.6*(l/.45):.3*(1-(l-.45)/.55),i=(s*128+r)*4;t[i]=t[i+1]=t[i+2]=255,t[i+3]=Math.round(255*u)}const o=new ge(t,128,128,he);return o.colorSpace=ee,o.magFilter=$,o.minFilter=$,o.generateMipmaps=!1,o.needsUpdate=!0,o}function te(n){const t=n.vertices,o=Ce(n),s=new ce;s.setAttribute("position",new P(n.position,3));const r=new Float32Array(t*3);for(let a=0;a<t;a++)r[a*3]=n.cloth[a*2],r[a*3+1]=n.cloth[a*2+1],r[a*3+2]=n.cavity[a]/255;s.setAttribute("aGar",new P(r,3));const l=new P(new Float32Array(t*3),3),u=new P(new Float32Array(t*3),3),i=new P(new Float32Array(t),1);s.setAttribute("aTint",l),s.setAttribute("aMix",u),s.setAttribute("aSel",i);const g=new P(new Float32Array(t),1);s.setAttribute("aWeak",g),s.setIndex(new P(n.index,1)),s.computeVertexNormals();const v={uSkin:{value:new k},uShorts:{value:new k},uShoes:{value:new k},uSel:{value:new k},uWeak:{value:new k},uPulse:{value:.5},uIgnite:{value:1},uDim:{value:0},uRim:{value:0},uEdge:{value:0}},x=new le({roughness:.55,metalness:.05});be(x,v);const y=new N(s,x),C=new ue,b=new me;b.add(y),C.add(b);const w=Ee(),M=new K({map:w,transparent:!0,depthWrite:!1}),F=new N(new ve(.62,64),M);F.rotation.x=-Math.PI/2;const A=new K({transparent:!0,depthWrite:!1}),E=new N(new de(.455,.462,80),A);E.rotation.x=-Math.PI/2,E.position.y=.002,C.add(F,E);const f=new pe(void 0,void 0,1);C.add(f);const V=[[2.1,1.6,2.6,2.6],[1.3,-2.4,1.2,-1.8],[1.8,2.4,1.8,-1.8]].map(([a,e,c,m])=>{const d=new fe(void 0,a);return d.position.set(e,c,m),C.add(d),d}),h=[0,1,2,3,4].map(()=>new k),G=_.map(a=>n.masks[a]);let L={};const z=()=>{const a=Ae(),e=[0,1,2,3,4].map(m=>U(`--heat-${m}`,m/4)),c=U("--text",a?0:1);a?(v.uSkin.value.copy(e[1]).lerp(e[2],.6),v.uShorts.value.copy(e[3]),v.uShoes.value.copy(e[4])):(v.uSkin.value.copy(e[1]).lerp(e[2],.55),v.uShorts.value.copy(e[1]).multiplyScalar(.55),v.uShoes.value.copy(e[0])),v.uSel.value.copy(c),v.uWeak.value.copy(c),v.uRim.value=a?0:.2,v.uEdge.value=a?.6:0,h[0].copy(v.uSkin.value),a?(h[1].copy(e[2]).lerp(e[3],.4),h[2].copy(e[2]).lerp(e[3],.85),h[3].copy(e[3]).lerp(e[4],.55),h[4].copy(e[4])):(h[1].copy(e[2]),h[2].copy(e[2]).lerp(e[3],.5),h[3].copy(e[3]),h[4].copy(e[4])),M.color.copy(c),M.opacity=a?.06:.14,M.blending=a?we:ye,M.needsUpdate=!0,A.color.copy(U("--line-strong",.3)),A.opacity=.9,f.color.setScalar(1),f.groundColor.copy(a?e[2]:e[1]),f.intensity=a?1:.75,V.forEach(m=>m.color.setScalar(1))};return z(),{scene:C,turn:b,mesh:y,uniforms:v,regions:o,setLevels(a){L=a;const e=new Float32Array(t),c=new Float32Array(t),m=new Float32Array(t),d=new Float32Array(t*3);_.forEach((p,W)=>{const I=G[W];if(!I)return;const O=a[p]??0,H=h[O];for(let T=0;T<I.index.length;T++){const R=I.index[T],D=I.value[T]/255,B=D*D*D;e[R]+=B,d[R*3]+=H.r*B,d[R*3+1]+=H.g*B,d[R*3+2]+=H.b*B,m[R]+=Me[O]*B;const q=Math.min(1,D*1.7)*(O?.96:.55);q>c[R]&&(c[R]=q)}});const S=l.array,X=u.array;for(let p=0;p<t;p++){const W=e[p]||1;S[p*3]=d[p*3]/W,S[p*3+1]=d[p*3+1]/W,S[p*3+2]=d[p*3+2]/W,X[p*3]=c[p],X[p*3+1]=m[p]/W*c[p],X[p*3+2]=o.seam[p]}l.needsUpdate=!0,u.needsUpdate=!0},select(a){const e=i.array;e.fill(0),v.uDim.value=a?1:0;const c=a&&n.masks[a];if(c)for(let m=0;m<c.index.length;m++)e[c.index[m]]=Math.min(1,c.value[m]/255*1.5);i.needsUpdate=!0},setWeak(a){const e=g.array;e.fill(0);for(const c of a){const m=n.masks[c];if(m)for(let d=0;d<m.index.length;d++){const S=m.index[d];e[S]=Math.max(e[S],Math.min(1,Math.max(0,m.value[d]/255-.3)*2.5))}}g.needsUpdate=!0},setPalette(){z(),this.setLevels(L)},dispose(){s.dispose(),x.dispose(),F.geometry.dispose(),M.dispose(),E.geometry.dispose(),A.dispose(),w.dispose()}}}function ne(n){const t=new ae({antialias:!0,alpha:!0,preserveDrawingBuffer:n});t.outputColorSpace=ee,t.toneMapping=se,t.setClearColor(0,0);const o=new re(t),s=new ie,r=o.fromScene(s,.04).texture;return s.dispose(),o.dispose(),{renderer:t,environment:r}}function oe(n,t){const o=ke(t);n.aspect=t,n.position.set(0,J+o*.07,o),n.lookAt(0,J,0),n.updateProjectionMatrix()}async function Fe(n,t,o){const s=await Q(),{renderer:r,environment:l}=ne(!0),u=te(s);try{u.scene.environment=l,u.scene.environmentIntensity=.35,u.setLevels(n),r.setPixelRatio(2),r.setSize(t,o,!1);const i=new Z(j,1,.1,30);return oe(i,t/2/o),r.setScissorTest(!0),[.12,Math.PI-.12].forEach((g,v)=>{u.turn.rotation.y=g,r.setViewport(v*t/2,0,t/2,o),r.setScissor(v*t/2,0,t/2,o),r.render(u.scene,i)}),r.domElement.toDataURL("image/png")}finally{u.dispose(),l.dispose(),r.dispose(),r.forceContextLoss()}}async function We(n,t){const o=await Q(),{renderer:s,environment:r}=ne(!1),l=te(o);l.scene.environment=r,l.scene.environmentIntensity=.35;const u=new Z(j,1,.1,30),i=s.domElement;i.setAttribute("aria-hidden","true"),n.appendChild(i);const g=document.documentElement.dataset.motion==="reduced"||matchMedia("(prefers-reduced-motion: reduce)").matches;let v=g?0:-1.1,x=0,y=0;const C=performance.now();let b=0,w=!0;const M=()=>{const e=Math.max(1,n.clientWidth),c=Math.max(1,n.clientHeight);s.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),s.setSize(e,c,!1),oe(u,e/c),w=!0},F=new ResizeObserver(M);F.observe(n),M();const A=new MutationObserver(()=>{l.setPalette(),w=!0});A.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]});const E=e=>{b=requestAnimationFrame(E),f||(x+=y,y*=.92);const c=x-v;v=g?x:v+c*.13,!(g&&!w&&Math.abs(c)<.001)&&(w=!1,l.turn.rotation.y=v,l.uniforms.uIgnite.value=g?1:Math.min(1,Math.max(0,(e-C-250)/900)),l.uniforms.uPulse.value=g?.5:.5+.5*Math.sin(e/420),s.render(l.scene,u))};let f;const Y=e=>{f={x:e.clientX,y:e.clientY,lastX:e.clientX,moved:!1},y=0,i.setPointerCapture(e.pointerId)},V=e=>{f&&(Math.hypot(e.clientX-f.x,e.clientY-f.y)>7&&(f.moved=!0,t.touched(!0)),y=(e.clientX-f.lastX)*.012,x+=y,f.lastX=e.clientX,w=!0)},h=new xe,G=new Se,L=e=>{const c=i.getBoundingClientRect();G.set((e.clientX-c.left)/c.width*2-1,-((e.clientY-c.top)/c.height)*2+1),l.turn.updateMatrixWorld(),h.setFromCamera(G,u);const m=h.intersectObject(l.mesh)[0]?.face;if(!m)return;const d=[m.a,m.b,m.c].map(S=>l.regions.owner[S]).find(S=>S!==255);return d===void 0?void 0:_[d]},z=e=>{f&&!f.moved&&(t.touched(!1),t.pick(L(e)),y=0),f=void 0},a=()=>f=void 0;return i.addEventListener("pointerdown",Y),i.addEventListener("pointermove",V),i.addEventListener("pointerup",z),i.addEventListener("pointercancel",a),b=requestAnimationFrame(E),{setLevels(e){l.setLevels(e),w=!0},select(e){l.select(e),w=!0},setWeak(e){l.setWeak(e),w=!0},turnTo(e){const c=Math.PI*2;x=e+Math.round((v-e)/c)*c,y=0},dispose(){cancelAnimationFrame(b),F.disconnect(),A.disconnect(),l.dispose(),r.dispose(),s.dispose(),s.forceContextLoss(),i.remove()}}}export{We as createMuscleView,Fe as snapshotMuscles};
