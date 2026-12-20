import{l as K,P as J,W as ne,S as Q,N as oe,a as ae,R as se,B as re,b as R,C as M,M as ie,c as X,d as ce,G as le,e as Y,f as ue,g as me,H as de,D as ve,h as pe,i as fe,L as q,V as he,j as ge}from"./FigureGL-DBAaYBC9.js";import{ay as U}from"./index-D3ZcaQ_v.js";const O=26,$=.855,we=n=>{const t=Math.tan(O*Math.PI/360);return Math.max(.94/t,.62/(t*n))};function ye(n){const t=new Uint8Array(n.vertices).fill(255),a=new Uint8Array(n.vertices);U.forEach((r,l)=>{const m=n.masks[r];if(m)for(let i=0;i<m.index.length;i++){const h=m.index[i];m.value[i]>70&&m.value[i]>a[h]&&(a[h]=m.value[i],t[h]=l)}});const s=new Float32Array(n.vertices);for(let r=0;r<n.index.length;r+=3){const l=n.index[r],m=n.index[r+1],i=n.index[r+2];(t[l]!==t[m]||t[m]!==t[i])&&(s[l]=s[m]=s[i]=1)}return{owner:t,seam:s}}function xe(n,t){n.onBeforeCompile=a=>{Object.assign(a.uniforms,t),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
vSpot = position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
uniform float uIgnite;
uniform float uDim;
uniform float uRim;
uniform float uEdge;`).replace("#include <color_fragment>",`#include <color_fragment>
float mShorts = 1.0 - smoothstep(-0.0011, 0.0011, vGar.x);
float mShoes = 1.0 - smoothstep(-0.0011, 0.0011, vGar.y);
// Valleys a little darker, ridges a little lighter (flat is 1.0): enough to read the muscles, not enough to muddy the colour.
float mCav = 0.74 + 0.52 * clamp(vGar.z, 0.0, 1.0);
vec3 mBase = mix(mix(uSkin, uShorts, mShorts), uShoes, mShoes);
// A neglected muscle drops its heat colour and shows slanted stripes instead (the blue of "cold"), so the two never mix up.
float mWeak = vWeak * (1.0 - vSel);
float mHeat = vMix.x * (1.0 - 0.28 * mShorts) * (1.0 - mShoes) * uIgnite * (1.0 - mWeak);
vec3 mColor = mix(mBase, vTint, mHeat) * mCav * (1.0 - 0.56 * vMix.z);
diffuseColor.rgb = mix(mColor, uSel, vSel * 0.05) * (1.0 + 0.08 * vSel);
float mBand = fract((vSpot.y + vSpot.x * 0.8) * 30.0);
float mStripe = mWeak * smoothstep(0.46, 0.54, mBand) * (1.0 - smoothstep(0.9, 0.98, mBand));
diffuseColor.rgb = mix(diffuseColor.rgb, uWeak, mStripe * 0.95);
// With a muscle chosen the others fade to the plain body, so the chosen one stands out in its own colour.
float mBack = uDim * (1.0 - clamp(vSel * 1.6, 0.0, 1.0));
diffuseColor.rgb = mix(diffuseColor.rgb, mBase * mCav, 0.95 * mBack) * (1.0 - 0.06 * mBack);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float mRim = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
totalEmissiveRadiance += vec3(uRim * mRim);`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb *= 1.0 - uEdge * mRim;`)},n.customProgramCacheKey=()=>"stahl-muscle-v4"}const P=(n,t)=>{const a=getComputedStyle(document.documentElement).getPropertyValue(n).trim();return a?new M(a):new M().setScalar(t)},Se=()=>{const n=P("--bg",0);return n.r+n.g+n.b>1.5};function Me(){const t=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){const l=Math.min(1,Math.hypot(r+.5-64,s+.5-64)/64),m=l<.45?.9-.6*(l/.45):.3*(1-(l-.45)/.55),i=(s*128+r)*4;t[i]=t[i+1]=t[i+2]=255,t[i+3]=Math.round(255*m)}const a=new pe(t,128,128,fe);return a.colorSpace=Q,a.magFilter=q,a.minFilter=q,a.generateMipmaps=!1,a.needsUpdate=!0,a}function Z(n){const t=n.vertices,a=ye(n),s=new re;s.setAttribute("position",new R(n.position,3));const r=new Float32Array(t*3);for(let c=0;c<t;c++)r[c*3]=n.cloth[c*2],r[c*3+1]=n.cloth[c*2+1],r[c*3+2]=n.cavity[c]/255;s.setAttribute("aGar",new R(r,3));const l=new R(new Float32Array(t*3),3),m=new R(new Float32Array(t*3),3),i=new R(new Float32Array(t),1);s.setAttribute("aTint",l),s.setAttribute("aMix",m),s.setAttribute("aSel",i);const h=new R(new Float32Array(t),1);s.setAttribute("aWeak",h),s.setIndex(new R(n.index,1)),s.computeVertexNormals();const d={uSkin:{value:new M},uShorts:{value:new M},uShoes:{value:new M},uSel:{value:new M},uWeak:{value:new M},uIgnite:{value:1},uDim:{value:0},uRim:{value:0},uEdge:{value:0}},x=new ie({roughness:.55,metalness:.05});xe(x,d);const g=new X(s,x),k=new ce,b=new le;b.add(g),k.add(b);const w=Me(),S=new Y({map:w,transparent:!0,depthWrite:!1}),W=new X(new ue(.62,64),S);W.rotation.x=-Math.PI/2;const C=new Y({transparent:!0,depthWrite:!1}),A=new X(new me(.455,.462,80),C);A.rotation.x=-Math.PI/2,A.position.y=.002,k.add(W,A);const v=new de(void 0,void 0,1);k.add(v);const V=[[2.1,1.6,2.6,2.6],[1.3,-2.4,1.2,-1.8],[1.8,2.4,1.8,-1.8]].map(([c,e,u,o])=>{const f=new ve(void 0,c);return f.position.set(e,u,o),k.add(f),f}),E=[0,1,2,3,4,5].map(()=>new M),z=U.map(c=>n.masks[c]);let G={};const L=()=>{const c=Se(),e=[0,1,2,3,4].map(o=>P(`--heat-${o}`,o/4)),u=P("--text",c?0:1);c?(d.uSkin.value.copy(e[1]).lerp(e[2],.6),d.uShorts.value.copy(e[3]),d.uShoes.value.copy(e[4])):(d.uSkin.value.copy(e[1]).lerp(e[2],.55),d.uShorts.value.copy(e[1]).multiplyScalar(.55),d.uShoes.value.copy(e[0])),d.uSel.value.copy(u),d.uWeak.value.copy(P("--warm-0",.5)),d.uRim.value=c?0:.12,d.uEdge.value=c?.6:0,E[0].copy(d.uSkin.value);for(let o=0;o<5;o++)E[o+1].copy(P(`--warm-${o}`,o/4));S.color.copy(u),S.opacity=c?.05:.07,S.needsUpdate=!0,C.color.copy(P("--line-strong",.3)),C.opacity=.9,v.color.setScalar(1),v.groundColor.copy(c?e[2]:e[1]),v.intensity=c?.8:.6,V.forEach(o=>o.color.setScalar(1))};return L(),{scene:k,turn:b,mesh:g,uniforms:d,regions:a,setLevels(c){G=c;const e=new Float32Array(t),u=new Float32Array(t),o=new Float32Array(t*3);U.forEach((p,B)=>{const I=z[B];if(!I)return;const _=E[(c[p]??-1)+1];for(let D=0;D<I.index.length;D++){const F=I.index[D],N=I.value[D]/255,T=N**6;e[F]+=T,o[F*3]+=_.r*T,o[F*3+1]+=_.g*T,o[F*3+2]+=_.b*T;const j=Math.min(1,Math.max(0,(N-.3)*4.5));j>u[F]&&(u[F]=j)}});const f=l.array,y=m.array;for(let p=0;p<t;p++){const B=e[p]||1;f[p*3]=o[p*3]/B,f[p*3+1]=o[p*3+1]/B,f[p*3+2]=o[p*3+2]/B,y[p*3]=u[p],y[p*3+1]=0,y[p*3+2]=a.seam[p]}l.needsUpdate=!0,m.needsUpdate=!0},select(c){const e=i.array;e.fill(0),d.uDim.value=c?1:0;const u=c&&n.masks[c];if(u)for(let o=0;o<u.index.length;o++)e[u.index[o]]=Math.min(1,u.value[o]/255*1.5);i.needsUpdate=!0},setWeak(c){const e=h.array;e.fill(0);for(const u of c){const o=n.masks[u];if(o)for(let f=0;f<o.index.length;f++){const y=o.index[f];e[y]=Math.max(e[y],Math.min(1,Math.max(0,o.value[f]/255-.3)*2.5))}}h.needsUpdate=!0},setPalette(){L(),this.setLevels(G)},dispose(){s.dispose(),x.dispose(),W.geometry.dispose(),S.dispose(),A.geometry.dispose(),C.dispose(),w.dispose()}}}function ee(n){const t=new ne({antialias:!0,alpha:!0,preserveDrawingBuffer:n});t.outputColorSpace=Q,t.toneMapping=oe,t.setClearColor(0,0);const a=new ae(t),s=new se,r=a.fromScene(s,.04).texture;return s.dispose(),a.dispose(),{renderer:t,environment:r}}function te(n,t){const a=we(t);n.aspect=t,n.position.set(0,$+a*.07,a),n.lookAt(0,$,0),n.updateProjectionMatrix()}async function Ce(n,t,a){const s=await K(),{renderer:r,environment:l}=ee(!0),m=Z(s);try{m.scene.environment=l,m.scene.environmentIntensity=.35,m.setLevels(n),r.setPixelRatio(2),r.setSize(t,a,!1);const i=new J(O,1,.1,30);return te(i,t/2/a),r.setScissorTest(!0),[.12,Math.PI-.12].forEach((h,d)=>{m.turn.rotation.y=h,r.setViewport(d*t/2,0,t/2,a),r.setScissor(d*t/2,0,t/2,a),r.render(m.scene,i)}),r.domElement.toDataURL("image/png")}finally{m.dispose(),l.dispose(),r.dispose(),r.forceContextLoss()}}async function Ae(n,t){const a=await K(),{renderer:s,environment:r}=ee(!1),l=Z(a);l.scene.environment=r,l.scene.environmentIntensity=.35;const m=new J(O,1,.1,30),i=s.domElement;i.setAttribute("aria-hidden","true"),n.appendChild(i);const h=document.documentElement.dataset.motion==="reduced"||matchMedia("(prefers-reduced-motion: reduce)").matches;let d=h?0:-1.1,x=0,g=0;const k=performance.now();let b=0,w=!0;const S=()=>{const e=Math.max(1,n.clientWidth),u=Math.max(1,n.clientHeight);s.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),s.setSize(e,u,!1),te(m,e/u),w=!0},W=new ResizeObserver(S);W.observe(n),S();const C=new MutationObserver(()=>{l.setPalette(),w=!0});C.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]});const A=e=>{b=requestAnimationFrame(A),v||(x+=g,g*=.92);const u=x-d;d=h?x:d+u*.13;const o=h?1:Math.min(1,Math.max(0,(e-k-250)/900));!w&&o===1&&l.uniforms.uIgnite.value===1&&Math.abs(u)<.001&&Math.abs(g)<5e-4||(w=!1,l.turn.rotation.y=d,l.uniforms.uIgnite.value=o,s.render(l.scene,m))};let v;const H=e=>{v={x:e.clientX,y:e.clientY,lastX:e.clientX,moved:!1},g=0,i.setPointerCapture(e.pointerId)},V=e=>{v&&(Math.hypot(e.clientX-v.x,e.clientY-v.y)>7&&(v.moved=!0,t.touched(!0)),g=(e.clientX-v.lastX)*.012,x+=g,v.lastX=e.clientX,w=!0)},E=new ge,z=new he,G=e=>{const u=i.getBoundingClientRect();z.set((e.clientX-u.left)/u.width*2-1,-((e.clientY-u.top)/u.height)*2+1),l.turn.updateMatrixWorld(),E.setFromCamera(z,m);const o=E.intersectObject(l.mesh)[0]?.face;if(!o)return;const f=[o.a,o.b,o.c].map(y=>l.regions.owner[y]).find(y=>y!==255);return f===void 0?void 0:U[f]},L=e=>{v&&!v.moved&&(t.touched(!1),t.pick(G(e)),g=0),v=void 0},c=()=>v=void 0;return i.addEventListener("pointerdown",H),i.addEventListener("pointermove",V),i.addEventListener("pointerup",L),i.addEventListener("pointercancel",c),b=requestAnimationFrame(A),{setLevels(e){l.setLevels(e),w=!0},select(e){l.select(e),w=!0},setWeak(e){l.setWeak(e),w=!0},turnTo(e){const u=Math.PI*2;x=e+Math.round((d-e)/u)*u,g=0},dispose(){cancelAnimationFrame(b),W.disconnect(),C.disconnect(),l.dispose(),r.dispose(),s.dispose(),s.forceContextLoss(),i.remove()}}}export{Ae as createMuscleView,Ce as snapshotMuscles};
