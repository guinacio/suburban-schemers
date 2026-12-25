/* All shaders. World units are CSS pixels: x right, y DOWN, z up out of the ground. */
window.RL = window.RL || {};
(function (RL) {
  'use strict';

  var HEAD = 'precision highp float;precision highp int;precision highp sampler2D;\n';

  /* Camera: straight above, but standing a little south, so things have a front. z = 0 maps 1:1 to the page. */
  var CAMERA = `
uniform vec2 uView; uniform vec3 uCam; uniform vec3 uEye;
vec4 project(vec3 p){
  vec2 q=uEye.xy+(p.xy-uEye.xy)*uEye.z/(uEye.z-p.z);
  vec2 s=(q-uCam.xy)*uCam.z/(uView*.5);
  return vec4(s.x,-s.y,-p.z/1600.,1.);
}`;

  /* One set of lights for everything: sun, sky, and a hand torch. */
  var LIGHT = `
uniform vec3 uSun,uSunC,uSky; uniform vec4 uTorch; uniform vec3 uTorchP,uTorchC; uniform vec4 uFence;
uniform vec4 uFly[2];
float flyShade(vec2 p){ float k=1.; for(int i=0;i<2;i++){ if(uFly[i].w<=0.)continue; vec2 q=abs(p-uFly[i].xy)-uFly[i].z; float e=max(q.x,q.y), s=4.+uFly[i].w*26.; k*=1.-.82*(1.-uFly[i].w*.45)*smoothstep(s,-s,e); } return k; }
float torchSpot(vec2 p){
  vec2 ax=uTorch.xy-uTorchP.xy; float L=length(ax); ax=L>1.?ax/L:vec2(0.,-1.);
  vec2 e=p-uTorch.xy; float st=1.+min(L/uTorch.z*.16,.7);
  e=vec2(dot(e,ax)/st,dot(e,vec2(-ax.y,ax.x)));
  float r=length(e)/uTorch.z;
  return exp(-r*r*2.3)+.26*smoothstep(1.22,.86,r)+.1*exp(-pow((r-.93)*11.,2.))+.03*exp(-r*.8);
}
/* The shadow of a picket fence that stands just off the top of the page. */
float fence(vec2 p){
  if(uFence.w<=0.)return 1.;
  float z=(p.y-uFence.x)/(-uSun.y/uSun.z); if(z<0.)return 1.;
  float x=p.x+uSun.x/uSun.z*z, l=abs(mod(x,uFence.z)-uFence.z*.5), hw=uFence.z*.33, s=1.+z*.030;
  float top=uFence.y-max(0.,l-hw*.12)*1.05;
  float a=smoothstep(hw+s,hw-s,l)*smoothstep(top+s*1.5,top-s*1.5,z);
  float r=smoothstep(s*1.5,-s*1.5,abs(z-uFence.y*.62)-uFence.y*.055);
  return 1.-uFence.w*max(a,r);
}
vec3 lit(vec3 p,vec3 N,vec3 alb,float thru,float gloss,float vis,float ao){
  float d=dot(N,uSun), fs=flyShade(p.xy); vis*=fs;
  vec3 c=alb*uSunC*vis*(max(d,0.)+thru*max(-d,0.));
  vec3 V=normalize(vec3(0.,.4,1.));
  c+=uSunC*vis*gloss*pow(max(dot(N,normalize(uSun+V)),0.),22.);
  c+=alb*uSky*ao*(.62+.38*N.z)+uSky*gloss*.35*ao*pow(max(N.z,0.),6.);
  if(uTorch.w>0.){
    vec3 L=normalize(uTorchP-p); float s=torchSpot(p.xy)*uTorch.w*fs, k=dot(N,L);
    c+=uTorchC*s*(alb*(max(k,0.)+thru*max(-k,0.)+.1)*mix(.35,1.,ao)+gloss*1.4*pow(max(dot(N,normalize(L+V)),0.),18.));
  }
  return c;
}
vec3 tone(vec3 c){ c=max(c,0.); c=c/(1.+c*.22); return pow(c,vec3(1./2.2)); }`;

  /* The sod sheet: flat ground, a fillet, a ramp, then round the roll. a = arc length behind the lift-off line.
     Everything returns position in the (u,z) plane and the outward (grass side) normal. */
  var ROLL = `
uniform vec2 uAx;            /* rolling direction, unit: (1,0) or (0,1) */
uniform vec4 uRa;            /* lift-off u, radius, ramp angle, fillet radius */
uniform vec4 uRb;            /* ramp length, sod thickness, roll centre u, roll centre z */
uniform vec4 uRv;            /* lawn from v0 to v1, first u, last u */
const float TAU=6.2831853;
void sheet(float u,out vec2 P,out vec2 N,out float ph){
  float a=uRa.x-u,al=uRa.z,rf=uRa.w; ph=-1.;
  if(a<=0.){P=vec2(u,0.);N=vec2(0.,1.);return;}
  if(a<rf*al){float f=a/rf;P=vec2(uRa.x-rf*sin(f),rf*(1.-cos(f)));N=vec2(sin(f),cos(f));return;}
  N=vec2(sin(al),cos(al)); float b=a-rf*al;
  if(b<uRb.x){P=vec2(uRa.x-rf*sin(al),rf*(1.-cos(al)))+b*vec2(-cos(al),sin(al));return;}
  ph=(b-uRb.x)/uRa.y; float g=al-ph; N=vec2(sin(g),cos(g));
  P=uRb.zw+(uRa.y-uRb.y*ph/TAU)*N;
}
`;
  var SHADE = `
/* 1 = sunlit, 0 = the roll is in the way. */
float rollShade(vec3 p){
  if(uRa.y<=0.)return 1.;
  float u=dot(p.xy,uAx); vec2 vx=vec2(uAx.y,uAx.x); float v=dot(p.xy,vx);
  vec2 s=vec2(dot(uSun.xy,uAx),uSun.z); float sl=length(s); s/=sl;
  vec2 w=uRb.zw-vec2(u,p.z); float al=dot(w,s), pe=abs(w.x*s.y-w.y*s.x);
  if(al<0.)return 1.;
  float soft=6.+al*.10, vh=v+dot(uSun.xy,vx)/sl*al;
  float inside=smoothstep(uRa.y+soft,uRa.y-soft,pe)*smoothstep(uRv.y+soft,uRv.y-soft,vh);
  return 1.-inside*smoothstep(0.,uRa.y*.5,al);
}`;

  /* ---------- grass ---------- */
  RL.bladeVS = function (sod) {
    return HEAD + (sod ? '#define SOD\n' : '') + CAMERA + LIGHT + (sod ? '' : ROLL + SHADE) + `
layout(location=0) in vec2 aP; layout(location=1) in vec4 aR; layout(location=2) in vec4 aK;
uniform sampler2D uNoise,uMask,uWake;
uniform float uS,uMow,uThick; uniform vec2 uFront;     /* blade scale, how much of the headline is mown, width boost */
uniform vec4 uStripe;             /* mowing direction, stripe width, strength */
uniform vec4 uBl;                 /* height, width, untidiness, clumping */
uniform vec2 uLet;                /* which way the letters lie */
uniform vec4 uMaskR;              /* world rect of the letter mask */
uniform vec3 uPal[6];             /* root, cool tip, warm tip, mown letter tip, straw, sheen */
uniform float uGloss;
#ifdef SOD
uniform vec4 uSod;                /* centre x,y, cell size, rotation */
uniform vec4 uSodL;               /* lift, tilt x, tilt y, wet */
uniform vec4 uHome;               /* home centre x,y (noise and stripes), slot x,y while in the air */
#endif
out vec3 vC; out float vS;
void main(){
  int id=gl_VertexID; float t=id==6?1.:float(id/2)/3., sd=id==6?0.:float(id&1)*2.-1.;
  int kind=int(aK.x*255.+.5);
#ifdef SOD
  vec2 lc=(aP-.5)*uSod.z; vec2 b=uHome.xy+lc; float cs=cos(uSod.w),sn=sin(uSod.w); mat2 R=mat2(cs,sn,-sn,cs); vec2 lb=uSod.xy+R*lc;
#else
  vec2 b=aP, lb=aP;
#endif
  vec4 n1=textureLod(uNoise,b/(1500.*uS),0.), n2=textureLod(uNoise,b.yx/(420.*uS)+.37,0.);
  float an=aR.x*6.2831853;
  vec2 rd=vec2(cos(an),sin(an));

  float m=0.,ms=0.; vec2 sun2=normalize(uSun.xy+vec2(1e-4));
  if(uMow>0.){
    vec2 jb=lb+rd*uS*2.5;
    float fr=uMow*smoothstep(uFront.x+uFront.y,uFront.x-uFront.y,lb.x);
    m=smoothstep(.34,.66,textureLod(uMask,(jb-uMaskR.xy)/uMaskR.zw,0.).r)*fr;
    ms=smoothstep(.3,.7,textureLod(uMask,(jb+sun2*9.*uS-uMaskR.xy)/uMaskR.zw,0.).r)*fr;
  }
  float q=dot(b,vec2(-uStripe.y,uStripe.x))/uStripe.z+(n2.r-.5)*.07+(aR.y-.5)*.03;
  float sg=smoothstep(-.05,.05,abs(fract(q*.5)-.5)-.25)*2.-1.;
  vec2 lean=uStripe.xy*sg*uStripe.w;
#ifdef SOD
  lean=mix(lean,(uLet*R)*1.25,m);
#else
  lean=mix(lean,uLet*1.25,m);
#endif
  lean+=(n2.gb-.5)*uBl.w+rd*uBl.z*(.35+aR.y);
  vec2 wk=vec2(0.);
#ifndef SOD
  wk=(textureLod(uWake,b/uView,0.).rg)*2.;
  lean+=wk*1.9;
#endif
  float l=length(lean); vec2 d=l>1e-3?lean/l:vec2(1.,0.);
  float th=1.5*(1.-exp(-1.15*l));
  float H=uBl.x*uS*(.68+.55*aR.y)*(.82+.4*n1.g)*mix(1.,clamp(12.6/uBl.x,.36,1.3),m), w=uBl.y*uS*(.75+.5*aR.w)*uThick, z0=0.;
  vec3 tip,root=uPal[0];
  float gls=uGloss,aoB=.2,thru=.55;
  if(kind==0){
    float warm=clamp(n1.r*1.25-.12+(aR.z-.5)*.55,0.,1.);
    tip=mix(uPal[1],uPal[2],warm); tip=mix(tip,uPal[3]*(.86+.3*n1.g+.07*sg),m*.82);
    if(aR.w>.968)tip=mix(tip,uPal[4],.75);
    tip*=.8+.4*aR.z;
    aoB=mix(.16,.42,m);
  }else{
    /* hand-placed: 1 broad leaf, 2 yellow petal, 3 clipping, 4 white petal, 5 pink petal, 6 stalk */
    float an2=aK.y*6.2831853; d=vec2(cos(an2),sin(an2)); th=aK.z*1.57; H=aK.w*64.*uS; aoB=.5;
    if(kind==1){w=7.5*uS;tip=vec3(.13,.27,.055);root=vec3(.05,.12,.03);z0=5.*uS;}
    else if(kind==2){w=3.4*uS;tip=vec3(.95,.62,.03);root=vec3(.75,.36,.01);z0=15.*uS;aoB=.8;}
    else if(kind==3){w=2.3*uS;tip=vec3(.36,.46,.13);root=vec3(.22,.33,.08);z0=(11.+aR.y*6.)*uS;aoB=.85;}
    else if(kind==4){w=4.2*uS;tip=vec3(.85,.86,.8);root=vec3(.55,.6,.42);z0=15.*uS;aoB=.8;}
    else if(kind==5){w=5.*uS;tip=vec3(.86,.05,.2);root=vec3(.42,.02,.09);z0=17.*uS;aoB=.6;}
    else {w=3.2*uS;tip=vec3(.16,.3,.08);root=tip*.6;}
    m=0.;ms=0.;
  }
  vec2 sv=vec2(-d.y,d.x); float tw=(aR.z-.5)*.9;
  float ho=H*sin(th)*(.55*t+.45*t*t), ve=z0+H*cos(th)*(1.25*t-.25*t*t);
  float dh=sin(th)*(.55+.9*t), dz=cos(th)*(1.25-.5*t);
  float ww=w*(1.-.42*t);
  vec2 of=d*ho+sv*sd*ww*.5*cos(tw)+d*sd*ww*.5*sin(tw);
  vec3 N=normalize(vec3(-d*dz,dh+.08)+vec3(sv*tw*.7,0.));
  vec3 p;
#ifdef SOD
  vec2 o2=R*(lc+of); vec2 n=R*N.xy;
  p=vec3(uSod.xy+o2,ve+uSodL.x+dot(R*lc,uSodL.yz)); N=normalize(vec3(n-uSodL.yz*N.z*.6,N.z));
  float vis=fence(p.xy);
#else
  float u=dot(b,uAx); vec2 P,Nr; float ph; sheet(u,P,Nr,ph);
  vec2 vx=vec2(uAx.y,uAx.x), Tn=vec2(Nr.y,-Nr.x);
  float du=dot(of,uAx), nu=dot(N.xy,uAx);
  if(ph>uRa.z+1.95||u<uRv.z||u>uRv.w){gl_Position=vec4(2.,2.,2.,1.);return;}
  /* blades stand up a little where the sheet is bent backwards */
  vec2 q2=P+du*Tn+ve*Nr;
  p=vec3(uAx*q2.x+vx*(dot(b,vx)+dot(of,vx)),q2.y);
  vec2 n2_=nu*Tn+N.z*Nr;
  N=vec3(uAx*n2_.x+vx*dot(N.xy,vx),n2_.y);
  float vis=fence(b)*rollShade(vec3(uAx*P.x+vx*dot(b,vx),P.y+3.));
#endif
  float ao=mix(aoB,1.,smoothstep(0.,.9,t));
  vis*=1.-.72*m*(1.-ms)*(1.-t*.35);
  float rim=(1.-m)*ms;
  vec3 alb=mix(root,tip,smoothstep(.0,.85,t))*(1.+rim*.35);
#ifndef SOD
  ao*=1.-.45*clamp(length(wk)-.15,0.,1.);
#endif
  vC=tone(lit(p,N,alb,thru,gls*(.4+.6*t),vis*mix(.45,1.,ao),ao));
  vS=sd;
  gl_Position=project(p);
}`;
  };
  RL.bladeFS = HEAD + `in vec3 vC;in float vS;out vec4 o;void main(){o=vec4(vC*(1.+.13*vS),1.);}`;

  /* ---------- the sod itself: 0 top, 1 cut edge, 2 the dark under the ramp ---------- */
  RL.sheetVS = HEAD + CAMERA + ROLL + `
uniform int uPart; uniform float uArc; const float SEG=120.;
out vec3 vP; out vec3 vN; out vec2 vQ;
void main(){
  float i=float(gl_VertexID/2), e=float(gl_VertexID&1);
  float u=min(i>SEG?uRv.w:max(uRa.x-uArc*(1.-i/SEG),uRv.z),uRv.w);
  vec2 P,N; float ph; sheet(u,P,N,ph); float v=uPart==0?mix(uRv.x,uRv.y,e):uRv.y;
  vec2 S=P; if(uPart==2&&ph>=0.){sheet(uRa.x-uRa.w*uRa.z-uRb.x+.01,P,N,ph);S=P;} if(uPart==1)S=P-N*uRb.y*e; if(uPart==2)S=mix(P-N*uRb.y,vec2(P.x,-uRb.y),e);
  vQ=vec2(u,uPart==0?v:e);
  vec2 vx=vec2(uAx.y,uAx.x);
  vP=vec3(uAx*S.x+vx*v,S.y); vN=uPart==0?vec3(uAx*N.x,N.y):vec3(vx,0.);
  gl_Position=project(vP);
}`;
  RL.sheetFS = HEAD + LIGHT + ROLL + SHADE + `
uniform sampler2D uNoise; uniform int uPart; uniform float uS; uniform vec3 uPal[6];
in vec3 vP;in vec3 vN;in vec2 vQ;out vec4 o;
void main(){
  vec4 n=texture(uNoise,vQ/(220.*uS)), k=texture(uNoise,vP.xz/(120.*uS));
  if(uPart==0){
    vec3 a=mix(vec3(.018,.03,.010),uPal[0]*1.1,n.b);
    o=vec4(tone(lit(vP,normalize(vN),a,.2,0.,rollShade(vP)*.5,.6)),1.);return;
  }
  if(uPart==2){ o=vec4(tone(vec3(.010,.007,.004)*(1.+3.*k.b*(1.-vQ.y))),1.);return; }
  float f=vQ.y; vec3 soil=mix(vec3(.045,.024,.012),vec3(.13,.078,.042),k.b);
  vec3 c=mix(vec3(.03,.06,.012),soil,smoothstep(.0,.3,f+(k.g-.5)*.3));
  o=vec4(tone(c*(uSky*1.6+uSunC*.10)),1.);
}`;

  /* ---------- end of the roll: the spiral ---------- */
  RL.discVS = HEAD + CAMERA + ROLL + `
out vec2 vD; out vec3 vP;
void main(){
  vec2 c=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.; vD=c*uRa.y*1.03;
  vec2 q=uRb.zw+vD; vec2 vx=vec2(uAx.y,uAx.x); vP=vec3(uAx*q.x+vx*(uRv.y+1.),q.y);
  gl_Position=project(vP); gl_Position.z-=.0008;
}`;
  RL.discFS = HEAD + LIGHT + ROLL + `
uniform sampler2D uNoise; uniform float uS; uniform float uTurn; uniform vec3 uPal[6];
in vec2 vD;in vec3 vP;out vec4 o;
void main(){
  float r=length(vD), g=atan(vD.x,vD.y), ph=mod(uRa.z-g,TAU);
  float th=ph+uTurn; /* material coordinate, so the texture turns with the roll */
  vec4 n=texture(uNoise,vec2(th*.35,r/(90.*uS))), k=texture(uNoise,vec2(th*1.6,r/(26.*uS)));
  float s=(uRa.y-uRb.y*ph/TAU-r)/uRb.y+(n.g-.5)*.16;
  if(s<0.)discard;
  float f=fract(s), lay=floor(s); f+=(texture(uNoise,vec2(th*3.1,lay*.21)).b-.5)*.22*smoothstep(0.,.1,f);
  float blade=clamp(.5+.8*(texture(uNoise,vec2(th*9.,lay*.37+f*.25)).b-.5)+.3*sin(th*120.+n.b*40.+lay*9.),0.,1.);
  vec3 green=mix(uPal[0]*1.4,mix(uPal[1],uPal[2],n.r),blade*.8);
  vec3 soil=mix(vec3(.050,.027,.014),vec3(.21,.13,.072),k.b*.75+k.r*.25);
  float root=smoothstep(.80,.96,texture(uNoise,vec2(th*7.+n.g*1.5,r/(150.*uS))).b);
  soil=mix(soil,vec3(.46,.36,.23),root*.55*smoothstep(.95,.4,f));
  vec3 c=mix(green,soil,smoothstep(.24,.36,f+(k.b-.5)*.14));
  c*=smoothstep(.0,.07,f)*.75+.25;                 /* shade in the seam */
  c*=1.-.72*smoothstep(.84,.99,f+(k.g-.5)*.12);
  float core=smoothstep(uRb.y*.9,uRb.y*.45,r); c=mix(c,vec3(.006,.005,.003),core);
  float up=.55+.45*vD.y/uRa.y;
  o=vec4(tone(c*(uSky*(1.5+up)+uSunC*(.10+.22*up)+uTorchC*uTorch.w*torchSpot(vP.xy))),1.);
}`;

  /* ---------- one cut square: a slab of soil with a grass top ---------- */
  RL.slabVS = HEAD + CAMERA + `
uniform vec4 uSod,uSodL; uniform float uTh; out vec3 vP; out vec3 vN; out vec3 vQ;
void main(){
  int f=gl_VertexID/6, k=gl_VertexID%6; vec2 c=vec2(k==1||k==3||k==4?1.:0.,k==2||k==4||k==5?1.:0.)-.5;
  vec3 l,n; if(f==0){l=vec3(c,0.);n=vec3(0.,0.,1.);} else { float a=float(f-1)*1.5707963; vec2 d=vec2(cos(a),sin(a)); l=vec3(d*.5+vec2(-d.y,d.x)*c.x,c.y-.5); n=vec3(d,0.); }
  float cs=cos(uSod.w),sn=sin(uSod.w); mat2 R=mat2(cs,sn,-sn,cs); vec2 o=R*(l.xy*uSod.z);
  vP=vec3(uSod.xy+o,uSodL.x+l.z*uTh+dot(o,uSodL.yz)); vN=vec3(R*n.xy,n.z); vQ=vec3(l.xy*uSod.z+(f>0?vec2(float(f)*50.):vec2(0.)),f==0?0.:-l.z+.001);
  gl_Position=project(vP);
}`;
  RL.slabFS = HEAD + LIGHT + `
uniform sampler2D uNoise; uniform vec3 uPal[6]; uniform float uS; in vec3 vP;in vec3 vN;in vec3 vQ;out vec4 o;
void main(){
  vec4 n=texture(uNoise,(vQ.xy+vec2(0.,vQ.z*30.))/(110.*uS)); vec3 c; float ao=.7;
  if(vQ.z<=0.){c=mix(uPal[0]*.4,uPal[0]*1.1,n.b);ao=.45;} else { c=mix(vec3(.05,.027,.014),vec3(.17,.10,.055),n.b); c=mix(uPal[0],c,smoothstep(.0,.22,vQ.z)); ao=.9-.5*vQ.z; }
  o=vec4(tone(lit(vP,normalize(vN),c,.0,0.,vQ.z<=0.?.5:.9,ao)),1.);
}`;
  /* ---------- soft dark on the ground ---------- */
  RL.shadeVS = HEAD + CAMERA + `uniform vec4 uBox; uniform float uSoft; out vec2 vO; void main(){vec2 c=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;vO=c*(uBox.zw+uSoft);gl_Position=project(vec3(uBox.xy+vO,0.));}`;
  RL.shadeFS = HEAD + `uniform vec4 uBox; uniform float uSoft,uDark; in vec2 vO; out vec4 o; void main(){vec2 q=abs(vO)-uBox.zw;float e=max(q.x,q.y);o=vec4(0.,0.,0.,uDark*smoothstep(uSoft,-uSoft,e));}`;
  /* ---------- small upright or flat things that travel with a square ---------- */
  RL.spriteVS = HEAD + CAMERA + `uniform vec3 uO,uX,uY; uniform vec4 uUV; out vec2 vT; out vec3 vP; void main(){vec2 c=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));vT=uUV.xy+c*uUV.zw;vP=uO+uX*c.x+uY*c.y;gl_Position=project(vP);}`;
  RL.spriteFS = HEAD + LIGHT + `uniform sampler2D uTex; uniform vec3 uNr; uniform float uDark; in vec2 vT; in vec3 vP; out vec4 o;
void main(){ if(uDark>0.){o=vec4(0.,0.,0.,textureLod(uTex,vT,3.2).a*uDark);return;} vec4 t=texture(uTex,vT); if(t.a<.5)discard; o=vec4(tone(lit(vP,uNr,pow(t.rgb/t.a,vec3(2.2)),.25,.03,1.,1.)),1.); }`;

  /* ---------- crumbs of soil ---------- */
  RL.crumbVS = HEAD + CAMERA + `
layout(location=0) in vec4 aQ; layout(location=1) in float aZ; uniform float uPx; out float vR; out vec3 vP;
void main(){ vP=aQ.xyz; vR=aZ; gl_Position=project(aQ.xyz); if(aQ.w<=0.)gl_Position=vec4(9.,9.,9.,1.); gl_PointSize=max(1.5,aQ.w*uPx*uCam.z*uEye.z/(uEye.z-aQ.z)); }`;
  RL.crumbFS = HEAD + LIGHT + `
in float vR; in vec3 vP; out vec4 o; uniform float uWater;
void main(){
  if(uWater>0.){ if(length(gl_PointCoord-.5)>.5)discard; o=vec4(tone(vec3(.55,.62,.62)*(uSky*2.2+uSunC*.6+uTorchC*uTorch.w*(torchSpot(vP.xy)*1.2+.02))),1.); return; }
  vec2 q=gl_PointCoord*2.-1.; float a=atan(q.y,q.x), r=length(q)*(1.12+.16*sin(a*3.+vR*40.)+.10*sin(a*5.+vR*90.));
  if(r>1.)discard; vec3 N=normalize(vec3(q,sqrt(max(0.,1.-r*r))+.15));
  vec3 al=vR>.86?vec3(.10,.17,.03):mix(vec3(.055,.030,.016),vec3(.17,.105,.06),fract(vR*7.));
  o=vec4(tone(lit(vP,N,al,.1,.02,1.,.8)),1.);
}`;

  /* ---------- ground, step 1: height field. RG = 16 bit height, B = what it is made of, A = damp ---------- */
  RL.quadVS = HEAD + `out vec2 vT;void main(){vec2 c=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));vT=vec2(c.x,1.-c.y);gl_Position=vec4(c*2.-1.,0.,1.);}`;
  RL.heightFS = HEAD + `
uniform sampler2D uNoise,uDecH,uRake; uniform vec4 uRect; uniform float uS; uniform vec4 uPath; uniform vec2 uPathJ; uniform vec4 uBed; uniform vec4 uRakeR; uniform vec2 uRakeD;
in vec2 vT; out vec4 o;
vec3 h3(vec2 p){ vec3 q=vec3(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9))); return fract(sin(q)*43758.5453); }
float lumps(vec2 p,float dens){
  vec2 i=floor(p),f=p-i; float h=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec3 r=h3(i+g); if(r.z>dens)continue;
    vec2 v=g+.12+.76*r.xy-f; float a=r.z*40.; v=mat2(cos(a),-sin(a),sin(a),cos(a))*v; v.x*=1.+.5*r.x;
    float R=.28+.42*r.y; h=max(h,R*sqrt(max(0.,1.-dot(v,v)/(R*R)))); }
  return h;
}
void main(){
  vec2 w=uRect.xy+vT*uRect.zw, p=w/uS;
  mat2 r1=mat2(.8,.6,-.6,.8), r2=mat2(.39,.921,-.921,.39);
  vec4 a=texture(uNoise,p/1400.), b=texture(uNoise,r1*p/330.+.3), c=.5*(texture(uNoise,r1*p/97.+.6)+texture(uNoise,r2*p/71.+.1)); c=clamp((c-.5)*1.35+.5,0.,1.);
  vec2 dp=p+(b.gr-.5)*26.+(c.gr-.5)*9.;
  float cl=smoothstep(.35,.7,a.g*.6+b.r*.4);
  float h=a.r*16.+b.g*7.;
  dp=p+(b.gr-.5)*9.+(c.gr-.5)*3.;
  float big=max(lumps(dp/52.,.34)*30.*cl,lumps(dp/24.+7.,.55)*15.*(.3+.7*cl));
  float sm=max(lumps(dp/12.+3.,.8)*9.,lumps(dp/6.4+9.,1.)*5.2+1.2);
  float cr=big+sm*(.7+.5*cl)+lumps(p/3.1+5.,1.)*2.3+(c.b-.5)*2.6;
  /* raked letters: the tines comb the soil flat and leave lines across the light */
  vec2 rq=(w-uRakeR.xy)/uRakeR.zw; float rk=0.;
  float calm=0.;
  if(uRakeR.z>0.&&rq.x>0.&&rq.x<1.&&rq.y>0.&&rq.y<1.) calm=texture(uRake,rq).g;
  if(uRakeR.z>0.&&rq.x>0.&&rq.x<1.&&rq.y>0.&&rq.y<1.) rk=smoothstep(.4,.6,texture(uRake,rq+((b.gb-.5)*16.+(c.gb-.5)*12.)*uS/uRakeR.zw).r+(c.b-.5)*.2);
  float tl=dot(p,uRakeD)+(b.r-.5)*9.+(c.r-.5)*3.; float ti=abs(fract(tl/14.)-.5)*2.;
  float gr=pow(ti,.8)*11.5+c.b*2.;
  calm=smoothstep(.05,.95,calm*(.62+.9*c.b)+calm*calm*.25)*(1.-rk); cr=mix(cr,cr*.42+2.,calm);
  h=mix(h+cr,h*.55-3.+gr+(sm+lumps(p/3.1+5.,1.)*2.3)*.42+big*.12,rk);
  float damp=clamp(1.-cr/22.+(a.g-.5)*.8,0.,1.); damp=mix(damp,.30,calm);
  float ma=calm>.004&&rk<.02?.215+.07*calm:.2*rk;
  /* path */
  float along=uPathJ.x<.5?w.x:w.y;
  if(uPath.z>uPath.x){
    vec2 e2=min(w-uPath.xy,uPath.zw-w); float e=min(e2.x,e2.y);
    if(uBed.z>uBed.x){ vec2 b2=max(uBed.xy-w,w-uBed.zw); e=min(e,max(b2.x,b2.y)); }
    e+=(b.b-.5)*5.*uS;
    if(e>0.){
      float J=uPathJ.y; float cell=floor(along/J+.35), jx=abs(fract(along/J+.35)-.5)*J; jx=J*.5-jx;
      float ed=min(e,jx+(b.b-.5)*3.*uS)/uS;
      /* worn smooth where people stand and read */
      float wr=1.-.82*smoothstep(.08,.85,calm); h=24.*smoothstep(0.,7.,ed)+(c.b*1.1+c.b*.8)*wr+b.g*1.8*mix(.6,1.,wr)+a.r*1.5+(texture(uNoise,p/vec2(900.,26.)).b)*.7*wr;
      h-=lumps(p/6.,.10)*1.3*wr*wr; h+=lumps(p/2.6,1.)*.45*wr;
      ma=ed>1.2?.5+.004*mod(cell,20.):0.; damp=fract(cell*.37)*.6;
    }
  }
  /* things that were under the lawn; the soil keeps what it was already holding */
  vec4 d=texture(uDecH,vT);
  if(d.a>.5){
    float dh=d.r*52.; float so=d.g*52.+ (h-14.)*.55;
    if(dh>so){h=dh+10.+(d.b>.5?(c.b-.5)*2.4+(b.b-.5)*2.4+lumps(p/3.4,.6)*.7:0.);ma=d.b>.5?.96:1.;} else h=max(h,so+10.);
  }
  h=clamp(h+24.,0.,127.)/128.; float v=h*65535.; o=vec4(floor(v/256.)/255.,mod(v,256.)/255.,ma,damp);
}`;

  /* step 2: colour, normal, and the sun's own small shadows */
  RL.groundFS = HEAD + `
uniform sampler2D uNoise,uHgt,uDecC,uDecH; uniform vec4 uRect; uniform float uS,uPx; uniform vec3 uSunB;
in vec2 vT; layout(location=0) out vec4 oA; layout(location=1) out vec4 oN;
ivec2 SZ; 
vec4 T(ivec2 i){return texelFetch(uHgt,clamp(i,ivec2(0),SZ-1),0);}
float H(ivec2 i){vec4 t=T(i);return (t.r*255.*256.+t.g*255.)/65535.*128.;}
void main(){
  SZ=textureSize(uHgt,0); ivec2 i=ivec2(gl_FragCoord.xy);
  vec4 t=T(i); float h=H(i), k=uPx/uS;  /* texels per unit */
  float hx=H(i+ivec2(1,0))-H(i-ivec2(1,0)), hy=H(i-ivec2(0,1))-H(i+ivec2(0,1));
  float wx=H(i+ivec2(4,0))-H(i-ivec2(4,0)), wy=H(i-ivec2(0,4))-H(i+ivec2(0,4));
  vec3 N=normalize(vec3(clamp(-vec2(hx,hy)*.5*k*.75,-1.7,1.7)-vec2(wx,wy)*.125*k*.45,1.));
  float av=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)av+=H(i+ivec2(x,y)*int(ceil(5.*k))); av/=9.;
  float cav=clamp((h-av)/7.,-1.,1.);
  float vis=1.; vec2 sd=uSunB.xy/max(length(uSunB.xy),.01); float sl=uSunB.z/max(length(uSunB.xy),.01);
  for(int j=1;j<=22;j++){ float D=float(j)*float(j)*.13+float(j)*.7; vec2 of=sd*D*k; float hh=H(i+ivec2(of.x,-of.y)); if(t.b>.3&&t.b<.9)hh=min(hh,51.);
    vis=min(vis,1.-smoothstep(0.,2.6,hh-(h+D*sl+.8))); }
  vec2 w=uRect.xy+vT*uRect.zw, p=w/uS; vec4 a=texture(uNoise,p/700.), c=texture(uNoise,p/64.);
  vec3 al; float gloss;
  if(t.b>.9){ vec4 d=texture(uDecC,vT); al=pow(d.rgb/max(d.a,.01),vec3(2.2)); if(t.b<.98)al*=.72+.5*c.b*a.r+.25*c.a*c.b; al=mix(al,vec3(.07,.042,.022),smoothstep(.6,.95,c.b*.6+a.g*.45)*(t.b<.98?.35:.6)); gloss=t.b<.98?.012:.06; }
  else if(t.b>.3){ float ce=fract(t.b*255./5.); 
    al=mix(vec3(.30,.31,.29),vec3(.40,.39,.35),a.r)*(.86+.28*fract(t.b*97.)); al*=.86+.3*c.a*c.b; al=mix(al,vec3(.12,.15,.07),smoothstep(.62,.9,a.g*.7+c.b*.35)*.5); gloss=.012; }
  else { float dr=1.-t.a; al=mix(vec3(.020,.0110,.0058),vec3(.112,.063,.033),clamp(cav*.45+.36+dr*.16+(a.r-.5)*.35,0.,1.));
    al=mix(al,vec3(.17,.115,.068),smoothstep(.5,1.,cav)*.3); 
    if(t.b>.21)al*=1.-.34*clamp((t.b-.215)/.07,0.,1.); else al*=1.+t.b*2.8;
    vec4 rt=texture(uDecC,vT); if(rt.a>.05&&texture(uDecH,vT).a<.02)al=mix(al,pow(rt.rgb/rt.a,vec3(2.2))*(.7+.6*c.b),rt.a*.85); gloss=(.022+.075*t.a*smoothstep(.35,.75,a.g))*(t.b>.21?.4:1.); }
  float ao=clamp(.72+cav*.42,.18,1.);
  oA=vec4(sqrt(clamp(al,0.,1.)),ao); oN=vec4(N.xy*.5+.5,clamp(gloss*8.,0.,1.),vis);
}`;

  /* step 3, every frame: light it */
  RL.groundVS = HEAD + CAMERA + `uniform vec4 uRect; out vec2 vT; out vec2 vW;
void main(){vec2 c=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));vT=c;vW=uRect.xy+c*uRect.zw;
  vec2 s=(vW-uCam.xy)*uCam.z/(uView*.5); gl_Position=vec4(s.x,-s.y,.999,1.);}`;
  RL.groundLitFS = HEAD + LIGHT + ROLL + SHADE + `
uniform sampler2D uA,uN; uniform vec4 uDusk; uniform vec3 uTint; in vec2 vT; in vec2 vW; out vec4 o;
void main(){
  vec2 t=vec2(vT.x,1.-vT.y); vec4 a=texture(uA,t), n=texture(uN,t); vec2 q=n.xy*2.-1.; vec3 N=vec3(q,sqrt(max(.02,1.-dot(q,q))));
  float vis=n.a*fence(vW)*rollShade(vec3(vW,-6.)), ao=a.a;
  if(uRa.y>0.){ /* the roll presses its own dark into the ground it stands on */
    float u=dot(vW,uAx), v=dot(vW,vec2(uAx.y,uAx.x)), x=(uRb.z-uRa.y*.55-u)/uRa.y;
    float k=exp(-max(x,0.)*2.6)*smoothstep(uRv.y+uRa.y*.55,uRv.y-uRa.y*.1,v); ao*=1.-.85*k; vis*=1.-.55*k; }
  vec3 c=lit(vec3(vW,0.),N,a.rgb*a.rgb,0.,n.b/8.,vis,ao);
  c*=mix(vec3(1.),uTint,smoothstep(uDusk.x,uDusk.y,vW.y));
  o=vec4(tone(c),1.);
}`;
})(window.RL);
