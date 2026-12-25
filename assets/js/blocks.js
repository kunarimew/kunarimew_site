// Küçük WebGL2 blok motoru: tek çizim çağrısı, yay fiziği, kütüphane yok.
import {SHAPES} from './shapes.js';
const VS=`#version 300 es
in vec3 aP;in vec3 aN;in vec2 aU;in vec3 iP;in vec2 iS;in vec4 iC;
uniform vec2 uV;uniform vec2 uC;uniform vec2 uR;
out vec3 vC;out vec3 vN;out vec2 vU;
mat3 rot(vec3 a,float t){float c=cos(t),s=sin(t),o=1.-c;return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.x*a.z-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s,o*a.x*a.z+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c);}
void main(){
 float id=float(gl_InstanceID);vec3 ax=normalize(vec3(sin(id*1.7),cos(id*2.3),sin(id*.9)+.2));
 mat3 r=rot(ax,iC.a);
 vec3 l=aP*vec3(iS.x,iS.x,iS.y);l.z-=iS.y*.5;
 float cy=cos(uR.x),sy=sin(uR.x),cx=cos(uR.y),sx=sin(uR.y);
 mat3 g=mat3(1,0,0,0,cx,sx,0,-sx,cx)*mat3(cy,0,-sy,0,1,0,sy,0,cy);
 vec3 w=g*(r*l+iP);vN=g*r*aN;vC=iC.rgb;vU=aU;
 w.xy+=uC;float D=1500.;float q=max(.05,(D-w.z)/D);
 vec2 c=uC;w.xy=c+(w.xy-c);
 gl_Position=vec4((c+(w.xy-c)/q)/uV*q,-w.z/1600.*q,q);
}`;
const FS=`#version 300 es
precision mediump float;in vec3 vC;in vec3 vN;in vec2 vU;out vec4 o;
void main(){vec3 n=normalize(vN);
 float L=.62+.34*max(n.z,0.)+.3*max(n.y,0.)-.16*max(-n.y,0.);
 vec3 c=vC*L;
 c+=vec3(.10,.30,.75)*max(-n.x,0.)*.55+vec3(.80,.10,.18)*max(n.x,0.)*.5;
 vec2 e=min(vU,1.-vU);float b=min(e.x,e.y);float a=fwidth(b)+.001;
 float line=1.-smoothstep(.05,.05+a*1.5,b);
 float up=step(vU.y,1.)*smoothstep(.0,1.,vU.y);
 c+=line*mix(-.09,.11,up)*clamp(.12/a,0.,1.);
 o=vec4(c,1.);}`;
export function createBlocks(canvas,{still=false}={}){
  const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'high-performance'});
  if(!gl)return null;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
  // küp
  const v=[];[[0,0,1],[0,0,-1],[0,1,0],[0,-1,0],[1,0,0],[-1,0,0]].forEach(n=>{
    const u=n[2]?[1,0,0]:n[1]?[1,0,0]:[0,0,1],w=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];
    [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]].forEach(([a,b])=>{for(let k=0;k<3;k++)v.push(n[k]*.5+u[k]*(a-.5)+w[k]*(b-.5));v.push(...n,a,b)})});
  const at=(n,s,st,off,div)=>{const l=gl.getAttribLocation(pr,n);if(l<0)return;gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,st*4,off*4);gl.vertexAttribDivisor(l,div)};
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);at('aP',3,8,0,0);at('aN',3,8,3,0);at('aU',2,8,6,0);
  const cache={},get=n=>cache[n]||(cache[n]=SHAPES[n]());
  const N=2700,B=new Float32Array(N*9);
  const ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,B.byteLength,gl.DYNAMIC_DRAW);at('iP',3,9,0,1);at('iS',2,9,3,1);at('iC',4,9,5,1);
  const uV=gl.getUniformLocation(pr,'uV'),uC=gl.getUniformLocation(pr,'uC'),uR=gl.getUniformLocation(pr,'uR');
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);
  const f=()=>new Float32Array(N),px=f(),py=f(),pz=f(),vx=f(),vy=f(),vz=f(),rt=f(),vr=f(),sc=f(),dp=f(),dl=f(),rn=f().map(()=>Math.random());
  const T=new Array(N).fill(null);let W=1,H=1,dpr=1,maxDpr=2,cur=null,shape=null,slot=null,unit=1,cx=0,cy=0,yaw=0,pit=0,time=0,mx=-9999,my=-9999,tx=0,ty=0,power=0;
  function size(){W=canvas.clientWidth;H=canvas.clientHeight;dpr=Math.min(devicePixelRatio||1,maxDpr);canvas.width=W*dpr;canvas.height=H*dpr;gl.viewport(0,0,canvas.width,canvas.height);fit()}
  function fit(){if(!slot||!shape)return;const r=slot.getBoundingClientRect();unit=Math.min(r.width/shape.w,r.height/shape.h)}
  function track(){const r=slot.getBoundingClientRect();cx=r.left+r.width/2-W/2;
    const bottom=slot.dataset.align==='bottom';cy=H/2-(bottom?r.bottom-shape.h*unit/2:r.top+r.height/2)}
  function show(name,el,{from}={}){
    if(name===cur&&el===slot)return;
    const ox=cx,oy=cy,first=!cur;cur=name;slot=el;shape=get(name);fit();track();
    const l=shape.list.slice(0,N).map(q=>({q,k:q.y*.7+q.x*.5+Math.random()*26})).sort((a,b)=>a.k-b.k);
    const idx=[...Array(N).keys()].map(i=>({i,k:py[i]*.7+px[i]*.5+Math.random()*60})).sort((a,b)=>a.k-b.k);
    // hedefi olmayan bloklar aralara dağılıp küçülür
    T.fill(null);l.forEach((e,j)=>{T[idx[Math.floor(j*N/l.length)].i]=e.q});
    for(let i=0;i<N;i++){
      const q=T[i];
      if(first||from){const a=Math.random()*6.28;if(from==='below'||first){px[i]=(Math.random()-.5)*W*.9;py[i]=-H*(.7+Math.random()*.9);pz[i]=(Math.random()-.5)*500}
        vx[i]=vy[i]=vz[i]=0;rt[i]=a;sc[i]=unit;dp[i]=unit;if(q){B[i*9+5]=q.c[0];B[i*9+6]=q.c[1];B[i*9+7]=q.c[2]}}
      else{px[i]+=ox-cx;py[i]+=oy-cy;const a=Math.atan2(py[i],px[i])+(rn[i]-.5),s=180+rn[i]*620;vx[i]+=Math.cos(a)*s;vy[i]+=Math.sin(a)*s+120;vz[i]+=200+rn[i]*900;vr[i]+=(rn[i]-.5)*26}
      dl[i]=first?.1+(q?(q.y/shape.h+.5)*.75:0)+rn[i]*.25:(q?(q.x/shape.w+.5)*.22:0)+rn[i]*.16;
      if(still&&q){px[i]=q.x*unit;py[i]=q.y*unit;pz[i]=q.z*unit;rt[i]=0;sc[i]=unit;dp[i]=q.d*unit;dl[i]=0;B[i*9+5]=q.c[0];B[i*9+6]=q.c[1];B[i*9+7]=q.c[2]}
      if(still&&!q)sc[i]=dp[i]=0;
    }
  }
  function burst(x,y){const gx=x-W/2-cx,gy=H/2-y-cy;for(let i=0;i<N;i++){const dx=px[i]-gx,dy=py[i]-gy,d=Math.hypot(dx,dy);if(d<230){const k=(1-d/230)*1700;vx[i]+=dx/(d+8)*k;vy[i]+=dy/(d+8)*k;vz[i]+=k*(.4+rn[i]);vr[i]+=(rn[i]-.5)*40}}}
  function frame(dt){
    if(!shape)return;dt=Math.min(dt,.033);if(!still)time+=dt;track();
    const an=!still&&shape.anim,k=95,c=13.5,gx=mx-W/2-cx,gy=H/2-my-cy,R=Math.min(120,W*.2),R2=R*R;
    const ease=1-Math.exp(-dt*7),ec=1-Math.exp(-dt*5);
    for(let i=0;i<N;i++){
      const q=T[i],o=i*9;
      if(still){vx[i]=vy[i]=vz[i]=vr[i]=rt[i]=dl[i]=0;if(q){px[i]=q.x*unit;py[i]=q.y*unit;pz[i]=q.z*unit;sc[i]=unit;dp[i]=q.d*unit}else sc[i]=dp[i]=0}
      let X=px[i],Y=py[i],Z=pz[i];
      if(dl[i]>0){dl[i]-=dt;dp[i]+=(sc[i]*1.3-dp[i])*ease;vx[i]*=.97;vy[i]*=.97;vz[i]*=.97}
      else if(q){
        let ax=q.x,ay=q.y,az=q.z,g=0;if(an){const e=an(q,time);if(e){ax+=e.x||0;ay+=e.y||0;az+=e.z||0;g=e.c||0}}
        vx[i]+=((ax*unit-X)*k-vx[i]*c)*dt;vy[i]+=((ay*unit-Y)*k-vy[i]*c)*dt;vz[i]+=((az*unit-Z)*k-vz[i]*c)*dt;
        vr[i]+=(-rt[i]*k-vr[i]*c)*dt;
        sc[i]+=(unit-sc[i])*ease;dp[i]+=(q.d*unit-dp[i])*ease;
        B[o+5]+=((g?.94:q.c[0])-B[o+5])*(g?.3:ec);B[o+6]+=((g?.16:q.c[1])-B[o+6])*(g?.3:ec);B[o+7]+=((g?.25:q.c[2])-B[o+7])*(g?.3:ec);
      }else{sc[i]-=sc[i]*ease;dp[i]=Math.min(dp[i],sc[i]);vx[i]*=.96;vy[i]*=.96;vz[i]*=.96}
      const dx=X-gx,dy=Y-gy,d2=dx*dx+dy*dy;
      if(d2<R2){const d=Math.sqrt(d2)+1,s=(1-d/R);vx[i]+=dx/d*s*700*dt;vy[i]+=dy/d*s*700*dt;vz[i]+=s*(5000+rn[i]*5000)*dt;vr[i]+=(rn[i]-.5)*s*24*dt}
      px[i]=X+=vx[i]*dt;py[i]=Y+=vy[i]*dt;pz[i]=Z+=vz[i]*dt;rt[i]+=vr[i]*dt;
      B[o]=X;B[o+1]=Y;B[o+2]=Z;B[o+3]=sc[i];B[o+4]=dp[i];B[o+8]=rt[i];
    }
    const base=cur==='word'?0:cur==='portrait'?-.12:-.42;
    const wy=still?base:base+tx*.3+Math.sin(time*.5)*.07,wp=still?.1:.1+ty*.16+Math.sin(time*.37)*.03;
    yaw+=(wy-yaw)*(still?1:.06);pit+=(wp-pit)*(still?1:.06);
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.bufferSubData(gl.ARRAY_BUFFER,0,B);gl.uniform2f(uV,W/2,H/2);gl.uniform2f(uC,cx,cy);gl.uniform2f(uR,yaw,pit);
    gl.drawArraysInstanced(gl.TRIANGLES,0,36,N);
  }
  return{size,show,frame,burst,clear(){gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)},
    pointer(x,y){mx=x;my=y;tx=x/W*2-1;ty=y/H*2-1},leave(){mx=my=-9999},
    lower(){if(maxDpr>1){maxDpr=Math.max(1,maxDpr-.5);size()}},get name(){return cur}};
}
