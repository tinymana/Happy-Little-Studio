import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";var t=`#version 300 es
in vec2 aPos; uniform vec4 uRect; uniform vec2 uTarget; out vec2 vPx; out vec2 vUv;
void main(){ vUv=aPos; vec2 p=mix(uRect.xy,uRect.zw,aPos); vPx=p; gl_Position=vec4(p/uTarget*2.-1.,0.,1.); }`,n=`#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D uS0,uS1,uB0,uB1,uTooth;
uniform vec2 uTexel,uSize; uniform vec2 uP0,uP1,uRot,uHalf,uDir,uTap; uniform float uScale,uSeed;
uniform int uShape;
uniform float uPress,uKd,uKp,uSmear,uDiff,uBrN,uBrVar,uTooth1,uLoadHelp,uThresh,uSoft,uMaxH,uCap,uLam,uStep,uSurfTooth,uCover,uStreak,uLevel; 
float uEdge;
float sat(float x){return clamp(x,0.,1.);}
vec2 toLocal(vec2 d){ return vec2(d.x*uRot.x+d.y*uRot.y, -d.x*uRot.y+d.y*uRot.x)/uHalf; }
vec2 toWorld(vec2 l){ l*=uHalf; return vec2(l.x*uRot.x-l.y*uRot.y, l.x*uRot.y+l.y*uRot.x); }
vec4 nz(vec2 p){ return texture(uTooth,p/256.); }
float bristle(vec2 l){
  float a=nz(vec2(l.x*uBrN*.5+uSeed*91.7, l.y*1.3+uSeed*37.)).b;
  float c=nz(vec2(l.x*uBrN*.13+uSeed*53.1, l.y*.8+uSeed*11.)).b;
  return a*.62+c*.38;
}
// footprint coverage: x = mask
float shape(vec2 l,float br){
  if(uShape==0){ float ex=1.-br*.10; return smoothstep(ex,ex-.05,abs(l.x))*smoothstep(1.,.62,abs(l.y)); }
  if(uShape==1){ // fan: an arc of separate clumps
    float v=l.y-(.62*l.x*l.x*1.25-.42)-(br-.5)*.5; float clump=nz(vec2(l.x*7.+uSeed*71.,uSeed*19.)).b;
    return smoothstep(1.,.93,abs(l.x))*smoothstep(.46,.16,abs(v))*smoothstep(.26,.44,clump+.12*(1.-abs(l.x))); }
  if(uShape==2){ return smoothstep(1.,.95,abs(l.x)+uEdge)*smoothstep(1.,.5,abs(l.y)); }
  if(uShape==3){ return smoothstep(1.,.45,length(l)); }
  if(uShape==4){ float r=pow(pow(abs(l.x),2.4)+pow(abs(l.y),2.),.5); return smoothstep(1.,.8,r+(br-.5)*.16); }
  if(uShape==5){ return pow(sat(1.-dot(l,l)),.8); }
  float r=length(l)+(nz(l*9.+uSeed*83.).g-.5)*.7; // sponge
  return smoothstep(1.,.86,r);
}
float spongePores(vec2 l){ vec2 q=l*13.+uSeed*61.; return nz(q).b*.6+nz(q*.41+7.).b*.4; }
struct Ex{ float c; float dep; float pick; float streak; };
Ex exchange(vec2 l, vec2 px, vec4 C0, vec4 C1, vec4 B0, vec4 B1, float hpass){
  uEdge=uShape==2?nz(px/uScale*.16+uSeed*200.).g*.34+nz(px/uScale*.9).g*.08:0.;
  float br=uShape==6?spongePores(l):bristle(l);
  float m=shape(l,br);
  float hc=C1.x, hb=B1.x;
  vec4 t=nz(px/uScale*1.0);
  float tooth=mix(t.r,t.g,.42);
  if(uShape==2){ // a rigid blade rides on the high spots and skips the valleys
    vec4 t2=nz(px/uScale*.31+17.); tooth=t.r*.13+t.g*.40+t2.g*.47; tooth=sat((tooth-.5)*1.7+.5)+hpass*.5; }
  else tooth+=hpass*.12;
  tooth=mix(.5,tooth,uSurfTooth);
  float amp=uTooth1*mix(1.,.55,sat(hc*.8));
  float reach=uPress*1.35+(br-.5)*uBrVar+(tooth-.5)*amp+sat(hb*1.2)*uLoadHelp-uThresh;
  Ex e; e.c=smoothstep(0.,uSoft,reach)*m;
  float fb=hb>1e-4?B1.y/hb:0., fc=hc>1e-4?C1.y/hc:0.;
  float room=sat((uMaxH-hc)/uMaxH*1.6+.08);
  float grip=mix(.8,1.15,sat(fb))*mix(1.,.8,sat((fc-fb)*hc));
  e.streak=mix(1.,smoothstep(.18,.78,br)*1.5,uStreak);
  e.dep=min(uKd*e.c*min(hb,1.05)*room*grip*e.streak, hb*.9);
  float space=sat(1.25-hb/uCap);
  e.pick=min(uKp*e.c*hc*space*mix(.62,1.1,sat(fc)), hc*.92);
  return e;
}
`,r=n+`
in vec2 vPx; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
void main(){
  vec2 x=vPx; vec2 seg=uP1-uP0; float q=dot(seg,seg);
  float t=q<1e-4?1.:clamp(dot(x-uP0,seg)/q,0.,1.);
  vec2 l=toLocal(x-mix(uP0,uP1,t));
  vec4 A0=texture(uS0,x*uTexel), A1=texture(uS1,x*uTexel);
  if(max(abs(l.x),abs(l.y))>1.05||x.x<0.||x.y<0.||x.x>uSize.x||x.y>uSize.y){ o0=A0;o1=A1;return; }
  vec2 e=vec2(5.*uScale,0.)*uTexel;
  vec2 uv=x*uTexel;
  float hn=(texture(uS1,uv+e.xy).x+texture(uS1,uv-e.xy).x+texture(uS1,uv+e.yx).x+texture(uS1,uv-e.yx).x)*.25;
  vec2 buv=l*.5+.5;
  vec4 B0=texture(uB0,buv), B1=texture(uB1,buv);
  Ex ex=exchange(l,x,A0,A1,B0,B1,clamp(A1.x-hn,-.6,.6));
  // drag wet paint along the stroke
  float wet=.35+.65*(A1.x>1e-4?sat(A1.y/A1.x+.25):0.);
  vec2 suv=clamp((x-uDir*uSmear*ex.c*wet)*uTexel, uTexel, uSize*uTexel-uTexel);
  vec4 C0=texture(uS0,suv), C1=texture(uS1,suv);
  C0=mix(A0,C0,min(1.,ex.c*1.5)); C1=mix(A1,C1,min(1.,ex.c*1.5));
  if(uDiff>0.){ vec2 r=uTexel*3.*uScale; vec2 r2=r*vec2(1.,-1.);
    vec4 a=(texture(uS0,suv+r)+texture(uS0,suv-r)+texture(uS0,suv+r2)+texture(uS0,suv-r2))*.25;
    vec4 b=(texture(uS1,suv+r)+texture(uS1,suv-r)+texture(uS1,suv+r2)+texture(uS1,suv-r2))*.25;
    C0=mix(C0,a,uDiff*ex.c); C1=mix(C1,b,uDiff*ex.c); }
  float hc=C1.x, hb=B1.x;
  if(uLevel>0.){ float k=uLevel*ex.c; if(hc>1e-4){ float nh=mix(hc,hn,k); C1*=nh/hc; C0*=nh/hc; hc=nh; } }
  float keep=hc>1e-5?1.-min(ex.pick/hc,.95):1.; float add=hb>1e-5?ex.dep/hb:0.;
  keep*=1.-min(.96,uCover*ex.dep*1.); // thick paint laid on top hides what is under it
  o0=C0*keep+B0*add; o1=C1*keep+B1*add;
}`,i=n+`
in vec2 vUv; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; uniform vec2 uBTexel; uniform float uLoadBoost;
void main(){
  vec2 l=vUv*2.-1.; vec4 B0=texture(uB0,vUv), B1=texture(uB1,vUv);
  // paint creeps a little between neighbouring bristles
  vec2 d=vec2(uBTexel.x,0.), dv=vec2(0.,uBTexel.y);
  vec4 n0=(texture(uB0,vUv+d)+texture(uB0,vUv-d))*.5, n1=(texture(uB1,vUv+d)+texture(uB1,vUv-d))*.5;
  vec4 m0=(texture(uB0,vUv+dv)+texture(uB0,vUv-dv))*.5, m1=(texture(uB1,vUv+dv)+texture(uB1,vUv-dv))*.5;
  B0=B0*.90+n0*.02+m0*.08; B1=B1*.90+n1*.02+m1*.08;
  vec2 x=uP1+toWorld(l);
  if(x.x<0.||x.y<0.||x.x>uSize.x||x.y>uSize.y){ o0=B0;o1=B1;return; }
  vec2 uv=x*uTexel, r=uTexel*1.5;
  vec4 C0=(texture(uS0,uv+r)+texture(uS0,uv-r)+texture(uS0,uv+r*vec2(1,-1))+texture(uS0,uv-r*vec2(1,-1)))*.25;
  vec4 C1=(texture(uS1,uv+r)+texture(uS1,uv-r)+texture(uS1,uv+r*vec2(1,-1))+texture(uS1,uv-r*vec2(1,-1)))*.25;
  Ex e=exchange(l,x,C0,C1,B0,B1,0.);
  float hb=B1.x, hc=C1.x;
  float lam=mix(1.,uLam,smoothstep(0.02,.7,hb));
  float dep=e.dep*lam, pick=e.pick*lam*(1.+uLoadBoost);
  if(uLoadBoost>0.) pick=e.c*uLoadBoost*min(hc,1.6)*(.055+.42*max(0.,1.-hb/uCap)); // on the palette even a full brush keeps trading paint, so colours fold together
  float keep=hb>1e-5?1.-min(dep/hb,.98):1.; float add=hc>1e-5?pick/hc:0.;
  vec4 r0=B0*keep+C0*add, r1=B1*keep+C1*add;
  float over=r1.x>uCap?uCap/r1.x:1.;
  o0=r0*over; o1=r1*over;
}`,a=`#version 300 es
precision highp float; precision highp sampler2D; in vec2 vUv; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
uniform sampler2D uB0,uB1,uTooth; uniform vec4 uK; uniform vec2 uH; uniform vec2 uReg; uniform float uKeep,uSeed;
void main(){
  float n=texture(uTooth,vec2(vUv.x*24.+uSeed*77.,uSeed*13.)/256.*2.).b;
  float m=smoothstep(uReg.x-.06,uReg.x+.06,vUv.x+(n-.5)*.12)*(1.-smoothstep(uReg.y-.06,uReg.y+.06,vUv.x+(n-.5)*.12));
  if(uReg.x<=0.&&uReg.y>=1.) m=1.;
  float a=m*(.8+.4*n);
  vec4 B0=texture(uB0,vUv)*mix(1.,uKeep,m), B1=texture(uB1,vUv)*mix(1.,uKeep,m);
  o0=B0+uK*uH.x*a; o1=B1+vec4(uH.x*a,uH.y*uH.x*a,0,0);
}`,o=`#version 300 es
precision highp float; precision highp sampler2D; in vec2 vPx; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
uniform sampler2D uS0,uS1,uTooth; uniform vec2 uTexel; uniform vec4 uK; uniform vec2 uH; uniform vec3 uBlob; uniform float uKeep,uSeed; uniform float uScale;
void main(){
  vec4 A0=texture(uS0,vPx*uTexel), A1=texture(uS1,vPx*uTexel);
  float a;
  if(uBlob.z>0.){ vec2 d=(vPx-uBlob.xy)/uBlob.z; float r=length(d); float an=atan(d.y,d.x);
    float w=.86+.07*sin(an*2.+uSeed*20.)+.05*sin(an*5.-uSeed*31.)+.03*sin(an*9.+uSeed*50.); r/=w;
    float swirl=.84+.16*sin(length(d-vec2(.12*sin(uSeed*40.),.1*cos(uSeed*23.)))*19.+an);
    a=smoothstep(1.,.55,r)*swirl*(1.25-.55*r); }
  else { vec4 n=texture(uTooth,vPx/uScale/vec2(900.,140.)); a=.82+.36*n.b; }
  o0=A0*uKeep+uK*uH.x*a; o1=A1*uKeep+vec4(uH.x*a,uH.x*uH.y*a,0,0);
}`,s=`
vec3 kmFilm(vec4 ks, vec3 Rg){
  float S=max(ks.a,1e-4)*7.; vec3 a=1.+ks.rgb/max(ks.a,1e-4); vec3 b=sqrt(max(a*a-1.,1e-6)); vec3 bs=min(b*S,vec3(30.));
  vec3 e=exp(-2.*bs); vec3 co=(1.+e)/max(1.-e,1e-5); // coth
  return clamp((1.-Rg*(a-b*co))/(a-Rg+b*co),0.,1.);
}
vec3 toSrgb(vec3 c){ return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); }
`,c=`#version 300 es
precision highp float; precision highp sampler2D; in vec2 vPx; out vec4 o;
uniform sampler2D uS0,uS1,uDry,uTooth; uniform vec2 uTexel; uniform float uScale,uWeave,uRelief,uGloss,uWood;
${s}
float H(vec2 p){ vec2 uv=p*uTexel; float h=texture(uS1,uv).x+texture(uDry,uv).a; return h*uRelief+texture(uTooth,p/uScale/256.).r*uWeave*exp(-h*1.6); }
void main(){
  vec2 uv=vPx*uTexel; vec4 ks=texture(uS0,uv); vec4 w=texture(uS1,uv); vec4 dry=texture(uDry,uv);
  if(uWood>.5){ float g=texture(uTooth,vPx/vec2(2600.,190.)).a*.6+texture(uTooth,vPx/vec2(1400.,36.)+.3).b*.4; dry.rgb*=mix(.42,1.05,g); }
  vec3 col=ks.a>1e-5?kmFilm(ks,dry.rgb):dry.rgb;
  float e=max(1.,uScale); vec2 g=vec2(H(vPx+vec2(e,0))-H(vPx-vec2(e,0)),H(vPx+vec2(0,e))-H(vPx-vec2(0,e)));
  vec3 n=normalize(vec3(-g*1.15,1.)); vec3 L=normalize(vec3(-.55,-.72,1.05));
  float d=dot(n,L)/L.z; float lit=mix(1.,d,.62);
  float sp=pow(max(dot(n,normalize(L+vec3(0,0,1.))),0.),42.); float base=pow(normalize(L+vec3(0,0,1.)).z,42.);
  col=col*clamp(lit,.45,1.45)+max(sp-base,0.)*uGloss*(.35+.65*smoothstep(.0,.4,w.x));
  o=vec4(toSrgb(col),1.);
}`,l=`#version 300 es
precision highp float; precision highp sampler2D; in vec2 vPx; out vec4 o; uniform sampler2D uS0,uS1,uDry; uniform vec2 uTexel;
${s}
void main(){ vec2 uv=vPx*uTexel; vec4 ks=texture(uS0,uv); vec4 d=texture(uDry,uv);
 o=vec4(ks.a>1e-5?kmFilm(ks,d.rgb):d.rgb, min(d.a+texture(uS1,uv).x*.7,2.5)); }`,u=`#version 300 es
precision highp float; precision highp sampler2D; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; uniform vec4 uC; void main(){o0=uC;o1=vec4(0.);}`,d=`#version 300 es
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 o; uniform sampler2D uT; void main(){o=texture(uT,vUv);}`,f=`#version 300 es
precision highp float; precision highp sampler2D; precision highp int; in vec2 vPx; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; uniform sampler2D uT;
vec4 by(uint u){ return vec4(float(u&255u),float((u>>8)&255u),float((u>>16)&255u),float(u>>24))/255.; }
void main(){ vec4 t=texelFetch(uT,ivec2(vPx),0); o0=by(packHalf2x16(t.xy)); o1=by(packHalf2x16(t.zw)); }`,p=`#version 300 es
precision highp float; precision highp sampler2D; in vec2 vPx; out vec4 o; uniform sampler2D uT,uT2; void main(){ ivec2 p=ivec2(vPx); o=vec4(texelFetch(uT,p,0).xy,texelFetch(uT2,p,0).xy); }`,m=`#version 300 es
precision highp float; precision highp sampler2D; in vec2 vPx; in vec2 vUv; out vec4 o; uniform sampler2D uT; uniform int uKind; uniform float uAlpha; uniform float uAspect;
void main(){ vec4 c=texture(uT,vUv); float a=1.;
 if(uKind==1){ vec2 p=(vUv-.5)*2.; float r=pow(abs(p.x),2.7)+pow(abs(p.y),2.7); a=smoothstep(1.,.985,r);
   vec2 h=(vUv-vec2(.5,.93))*vec2(uAspect,1.); a*=smoothstep(.052,.058,length(h*vec2(.62,1.))); 
   c.rgb*=mix(.72,1.,smoothstep(1.,.93,r)); }
 o=vec4(c.rgb,1.)*a*uAlpha; }`,h=`#version 300 es
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 o; uniform sampler2D uB0,uB1; uniform float uCap;
${s}
void main(){ vec4 k=texture(uB0,vUv); float h=texture(uB1,vUv).x; vec3 c=kmFilm(k*vec4(1.)/max(h,.02)*1.4,vec3(.55,.42,.25)); o=vec4(toSrgb(c),clamp(h/uCap,0.,1.)); }`,g=e({GLCore:()=>C,Program:()=>S,Tex:()=>x,clip:()=>b,createContext:()=>w,emptyRect:()=>_,grow:()=>y,isEmpty:()=>v}),_=()=>({x0:1e9,y0:1e9,x1:-1e9,y1:-1e9}),v=e=>e.x1<=e.x0||e.y1<=e.y0,y=(e,t)=>{e.x0=Math.min(e.x0,t.x0),e.y0=Math.min(e.y0,t.y0),e.x1=Math.max(e.x1,t.x1),e.y1=Math.max(e.y1,t.y1)},b=(e,t,n)=>({x0:Math.max(0,Math.floor(e.x0)),y0:Math.max(0,Math.floor(e.y0)),x1:Math.min(t,Math.ceil(e.x1)),y1:Math.min(n,Math.ceil(e.y1))}),x=class{t;w;h;ifmt;fmt;type;constructor(e,t,n,r,i,a){this.t=e,this.w=t,this.h=n,this.ifmt=r,this.fmt=i,this.type=a}},S=class{gl;p;loc=new Map;constructor(e,t){this.gl=e,this.p=t;let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let n=e.getActiveUniform(t,r);this.loc.set(n.name,{l:e.getUniformLocation(t,n.name),type:n.type})}}set(e){let t=this.gl,n=0;for(let r in e){let i=this.loc.get(r);if(!i)continue;let a=e[r];a instanceof x?(t.activeTexture(t.TEXTURE0+n),t.bindTexture(t.TEXTURE_2D,a.t),t.bindSampler(n,null),t.uniform1i(i.l,n++)):typeof a==`number`?i.type===t.INT?t.uniform1i(i.l,a):t.uniform1f(i.l,a):Array.isArray(a)&&(a.length===2?t.uniform2f(i.l,a[0],a[1]):a.length===3?t.uniform3f(i.l,a[0],a[1],a[2]):t.uniform4f(i.l,a[0],a[1],a[2],a[3]))}}},C=class{gl;vao;fbos=new Map;ids=new WeakMap;nid=1;constructor(e){this.gl=e,this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let t=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}program(e,n=t){let r=this.gl,i=(e,t)=>{let n=r.createShader(e);if(r.shaderSource(n,t),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS)&&!r.isContextLost())throw Error(`Shader: `+r.getShaderInfoLog(n));return n},a=r.createProgram();if(r.attachShader(a,i(r.VERTEX_SHADER,n)),r.attachShader(a,i(r.FRAGMENT_SHADER,e)),r.bindAttribLocation(a,0,`aPos`),r.linkProgram(a),!r.getProgramParameter(a,r.LINK_STATUS)&&!r.isContextLost())throw Error(`Link: `+r.getProgramInfoLog(a));return new S(r,a)}tex(e,t,n,r={}){let i=this.gl,a=i.createTexture(),[o,s,c]=n===`rgba16f`?[i.RGBA16F,i.RGBA,i.HALF_FLOAT]:n===`rg16f`?[i.RG16F,i.RG,i.HALF_FLOAT]:n===`rgb8`?[i.RGB8,i.RGB,i.UNSIGNED_BYTE]:[i.RGBA8,i.RGBA,i.UNSIGNED_BYTE];i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,a),this.unpackDefaults(),i.texImage2D(i.TEXTURE_2D,0,o,e,t,0,s,c,r.data??null);let l=r.linear!==!1,u=r.repeat?i.REPEAT:i.CLAMP_TO_EDGE;return i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,r.mips?i.LINEAR_MIPMAP_LINEAR:l?i.LINEAR:i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,l?i.LINEAR:i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,u),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,u),r.mips&&i.generateMipmap(i.TEXTURE_2D),this.ids.set(a,this.nid++),new x(a,e,t,o,s,c)}unpackDefaults(){let e=this.gl;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.bindBuffer(e.PIXEL_UNPACK_BUFFER,null)}free(...e){for(let t of e)if(t){let e=this.ids.get(t.t);for(let[t,n]of this.fbos)t.split(`,`).includes(String(e))&&(this.gl.deleteFramebuffer(n),this.fbos.delete(t));this.gl.deleteTexture(t.t)}}fbo(...e){let t=e.map(e=>this.ids.get(e.t)).join(`,`),n=this.fbos.get(t);if(n)return n;let r=this.gl;return n=r.createFramebuffer(),r.bindFramebuffer(r.FRAMEBUFFER,n),e.forEach((e,t)=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+t,r.TEXTURE_2D,e.t,0)),r.drawBuffers(e.map((e,t)=>r.COLOR_ATTACHMENT0+t)),this.fbos.set(t,n),n}begin(){let e=this.gl;e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.disable(e.POLYGON_OFFSET_FILL),e.colorMask(!0,!0,!0,!0),e.depthMask(!0),e.bindVertexArray(this.vao)}draw(e,t,n,r,i){let a=this.gl,o=t?t[0].w:i[0],s=t?t[0].h:i[1];a.bindFramebuffer(a.FRAMEBUFFER,t?this.fbo(...t):null),a.viewport(0,0,o,s),a.useProgram(e.p),e.set({uRect:[n.x0,n.y0,n.x1,n.y1],uTarget:[o,s],...r}),a.drawArrays(a.TRIANGLE_STRIP,0,4)}copy(e,t,n,r=n.x0,i=n.y0){if(v(n))return;let a=this.gl;a.bindFramebuffer(a.READ_FRAMEBUFFER,this.fbo(e)),a.readBuffer(a.COLOR_ATTACHMENT0),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,t.t),a.copyTexSubImage2D(a.TEXTURE_2D,0,r,i,n.x0,n.y0,n.x1-n.x0,n.y1-n.y0)}readRGBA(e,t={x0:0,y0:0,x1:e.w,y1:e.h}){let n=this.gl,r=t.x1-t.x0,i=t.y1-t.y0,a=new Uint8Array(r*i*4);return n.bindFramebuffer(n.FRAMEBUFFER,this.fbo(e)),n.bindBuffer(n.PIXEL_PACK_BUFFER,null),n.pixelStorei(n.PACK_ALIGNMENT,4),n.readPixels(t.x0,t.y0,r,i,n.RGBA,n.UNSIGNED_BYTE,a),a}async readAsync(e){let t=this.gl,n=e.w*e.h*4,r=t.createBuffer();t.bindFramebuffer(t.FRAMEBUFFER,this.fbo(e)),t.bindBuffer(t.PIXEL_PACK_BUFFER,r),t.bufferData(t.PIXEL_PACK_BUFFER,n,t.STREAM_READ),t.pixelStorei(t.PACK_ALIGNMENT,4),t.readPixels(0,0,e.w,e.h,t.RGBA,t.UNSIGNED_BYTE,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null);let i=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();for(let e=0;i&&e<600;e++){await new Promise(e=>setTimeout(e,6));let e=t.clientWaitSync(i,0,0);if(e===t.ALREADY_SIGNALED||e===t.CONDITION_SATISFIED||e===t.WAIT_FAILED||t.isContextLost())break}i&&t.deleteSync(i);let a=new Uint8Array(n);return t.bindBuffer(t.PIXEL_PACK_BUFFER,r),t.getBufferSubData(t.PIXEL_PACK_BUFFER,0,a),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),t.deleteBuffer(r),a}};function w(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!0,depth:!0,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1,powerPreference:`high-performance`});return t?!t.getExtension(`EXT_color_buffer_float`)&&!t.getExtension(`EXT_color_buffer_half_float`)?{error:`This graphics chip cannot draw to floating-point textures, which the oil paint simulation needs.`}:(t.getExtension(`OES_texture_float_linear`),t.getExtension(`EXT_float_blend`),{gl:t}):{error:`This browser does not offer WebGL 2, which the oil paint simulation needs. Try an up-to-date Chrome, Safari, Edge or Firefox.`}}export{h as _,g as a,l as c,d,r as f,f as g,u as h,_ as i,i as l,a as m,b as n,y as o,c as p,w as r,v as s,C as t,o as u,p as v,m as y};