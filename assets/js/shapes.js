// Her sahne bir "yükseklik haritası": hücre başına bir blok. [x, y, z, derinlik, renk, etiket]
import {G,P} from './portrait.js';
const C={w:'#F6F3FC',k:'#181224',b:'#2F7BFF',s:'#86C8FF',v:'#7B3BF2',r:'#F0283F',p:'#F4B48E',m:'#6E1734',g:'#CFCBDD',n:'#2E2545'};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
function board(w,h){
  const a=new Array(w*h).fill(null);
  const put=(x,y,z,c,tag)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<w&&y<h)a[y*w+x]=c?{z,c,tag}:null};
  const o={w,h,put,
    rect(x,y,ww,hh,z,c,tag){for(let j=0;j<hh;j++)for(let i=0;i<ww;i++)put(x+i,y+j,z,c,tag);return o},
    round(x,y,ww,hh,z,c,tag,r=2){for(let j=0;j<hh;j++)for(let i=0;i<ww;i++){const dx=Math.min(i,ww-1-i),dy=Math.min(j,hh-1-j);if(dx+dy>=r)put(x+i,y+j,z,c,tag)}return o},
    disc(cx,cy,r,z,c,tag){for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(Math.hypot(i-cx,j-cy)<=r)put(i,j,z,typeof c==='function'?c(i-cx,j-cy):c,tag);return o},
    bits(x,y,rows,z,c,k=1,tag){rows.forEach((r,j)=>[...r].forEach((q,i)=>{if(q!==' ')o.rect(x+i*k,y+j*k,k,k,z,c,tag)}));return o},
    out(base=3,anim){const list=[];a.forEach((q,i)=>{if(q)list.push({x:i%w-(w-1)/2,y:(h-1)/2-Math.floor(i/w),z:q.z,d:q.z+base,c:rgb(q.c),tag:q.tag})});return{w,h,list,anim}}};
  return o;
}
function portrait(){
  const s=atob(P),list=[];let x0=99,x1=0,y0=99;
  for(let i=0;i<s.length;i+=7){const b=k=>s.charCodeAt(i+k);x0=Math.min(x0,b(0));x1=Math.max(x1,b(0));y0=Math.min(y0,b(1));
    const lift=v=>Math.min(1,Math.pow(v/255,.86)*1.08);
    list.push({x:b(0),y:b(1),z:b(2)*1.25,d:b(3)*1.25+1,c:[lift(b(4)),lift(b(5)),lift(b(6))]})}
  const w=x1-x0+1,h=G-y0;list.forEach(q=>{q.x-=(x0+x1)/2;q.y=(y0+G-1)/2-q.y;q.z-=10});
  return{w,h,list};
}
function browser(){
  const o=board(56,40);
  o.round(0,0,56,40,2,C.w).round(0,0,56,6,4,C.k).rect(0,4,56,2,4,C.k);
  o.rect(3,2,2,2,6,C.r).rect(7,2,2,2,6,C.p).rect(11,2,2,2,6,C.s).rect(18,2,30,2,5,C.n);
  o.rect(4,9,27,17,4,C.v);
  for(let i=0;i<27;i++){const h1=Math.round(5+4*Math.sin(i/4)+3*Math.sin(i/2.1));for(let j=0;j<h1;j++)o.put(4+i,25-j,6,i%9<5?C.r:C.m)}
  o.rect(24,11,4,4,7,C.p);
  o.rect(35,9,17,3,5,C.k).rect(35,14,12,3,5,C.k).rect(35,19,16,1,3,C.g).rect(35,21,13,1,3,C.g).rect(35,23,9,3,7,C.r,'btn');
  [[4,C.s],[21,C.p],[38,C.b]].forEach(([x,c])=>{o.rect(x,29,14,7,5,c).rect(x+2,33,8,1,6,C.k)});
  return o.out(3,(q,t)=>q.tag==='btn'?{z:2.4*Math.max(0,Math.sin(t*2.2))}:0);
}
function phone(){
  const o=board(29,56);
  o.round(0,0,29,56,5,C.k,0,4).rect(2,3,25,50,3,C.w).rect(10,3,9,2,5,C.k);
  o.rect(4,8,8,2,4,C.k).rect(21,7,4,4,5,C.v);
  o.rect(4,13,21,13,5,C.v).rect(6,15,9,2,6,C.w);
  for(let i=0;i<10;i++)o.rect(6+(i%5)*4-(i%5>3?0:0),19+(i>4?4:0),2,2,8,i<7?C.p:C.n,'dot'+i);
  [[29,C.r],[36,C.b]].forEach(([y,c])=>{o.rect(4,y,5,5,6,c).rect(11,y,12,1,4,C.k).rect(11,y+3,8,1,4,C.g)});
  o.rect(4,43,21,5,7,C.r,'btn').rect(10,45,9,1,8,C.w,'btn').rect(11,51,7,1,4,C.k);
  return o.out(3,(q,t)=>q.tag==='btn'?{z:2*Math.max(0,Math.sin(t*2))}:q.tag&&q.tag[0]==='d'?{z:2.5*Math.max(0,Math.sin(t*3-+q.tag[3]*.55))}:0);
}
function camera(){
  const o=board(58,56);
  for(let i=0;i<20;i++){o.rect(23-Math.round(i*.62),36+i,3,1,1,C.g).rect(27,36+i,3,1,3,C.g).rect(31+Math.round(i*.62),36+i,3,1,1,C.g)}
  o.round(9,18,34,18,7,C.p).rect(9,32,34,2,8,C.r).rect(13,22,10,6,9,C.k).rect(15,24,6,2,10,C.s).rect(36,21,3,3,11,C.r,'rec').rect(28,22,5,1,8,C.k).rect(28,24,5,1,8,C.k).rect(28,26,5,1,8,C.k);
  o.rect(43,23,5,9,6,C.w).rect(48,21,4,13,8,C.v).rect(52,19,4,17,10,C.b);
  const reel=(cx,cy,r,c,tag)=>{o.disc(cx,cy,r,5,(x,y)=>{const a=Math.atan2(y,x),d=Math.hypot(x,y);return d>r-1.6?C.w:d<2?C.w:[0,1,2,3,4].some(n=>Math.hypot(x-4.6*Math.cos(n*1.2566+.3),y-4.6*Math.sin(n*1.2566+.3))<1.35)?C.k:c},tag)};
  reel(16,8.5,8.4,C.r,'a');reel(34,8.5,8.4,C.b,'b');
  const s=o.out(3),ctr={a:[16-28.5,27.5-8.5],b:[34-28.5,27.5-8.5]};
  s.anim=(q,t)=>{if(q.tag==='rec')return{z:Math.sin(t*4)>0?1.5:-1};const c=ctr[q.tag];if(!c)return 0;const a=-t*.9,x=q.x-c[0],y=q.y-c[1],k=Math.cos(a),n=Math.sin(a);return{x:x*k-y*n-x,y:x*n+y*k-y,z:0,r:a}};
  return s;
}
function picture(){
  const o=board(56,42),pal=[C.r,C.b,C.p,C.w,C.s,C.k];
  o.rect(0,0,56,42,5,C.k).rect(3,3,50,36,1,C.s);
  o.disc(17,14,5.5,4,C.p);
  for(let i=0;i<50;i++){const a=Math.round(15+7*Math.sin(i/6+1)),b=Math.round(8+4*Math.sin(i/4));o.rect(3+i,39-a,1,a,3,C.b).rect(3+i,39-b,1,b,5,i%7<4?C.k:C.n);if(39-a>3)o.rect(3+i,39-a,1,2,4,C.w)}
  const s=o.out(3);let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  s.list.forEach(q=>{const f=(q.x-4+q.y*.25)/22;if(f>0){const p=Math.min(1,f);if(rnd()<p*.95){q.c=rgb(pal[rnd()*6|0]);q.tag='n';q.ph=rnd()*6.3;q.z+=rnd()*p*16;q.d=1.4;q.x+=rnd()*p*p*11;q.y+=(rnd()-.5)*p*p*12}}});
  s.w=64;s.list.forEach(q=>q.x-=4);
  s.anim=(q,t)=>q.tag?{z:2.2*Math.sin(t*1.6+q.ph)}:0;return s;
}
function flow(){
  const o=board(62,48);
  const seg=(x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);o.rect(x,y,2,2,1,C.g,'w'+x)}};
  [[14,23,23,23],[22,7,22,40],[22,7,28,7],[22,40,28,40],[38,7,44,7],[38,40,44,40],[44,7,44,40],[22,23,28,23],[38,23,50,23]].forEach(a=>seg(...a));
  const node=(x,y,s,c)=>o.round(x,y,s,s,5,c);
  node(0,16,15,C.k);node(27,1,13,C.b);node(27,17,13,C.v);node(27,34,13,C.r);node(48,16,14,C.k);
  o.rect(3,20,9,7,7,C.p).bits(3,20,['#       #',' #     # ','  #   #  ','   ###   '],8,C.k);
  o.bits(30,4,['### ###','       ','### ###','       ','### ###'].map(r=>r),7,C.w).bits(31,20,['  #  ',' ### ','#####',' ### ','  #  '],7,C.w).bits(30,38,['#######','       ','#####  ','       ','### '],7,C.w);
  o.bits(51,20,['       #','      ##','#    ## ','##  ##  ',' ####   ','  ##    '],7,C.p);
  return o.out(3,(q,t)=>{if(!q.tag)return 0;const p=(+q.tag.slice(1)/62*3.4-t*1.1)%1,k=((p%1)+1)%1;return k>.74?{z:3,c:1}:0});
}
function target(){
  const o=board(56,60);
  o.disc(26,26,26,1,C.w,'r').disc(26,26,21,3,C.b,'r').disc(26,26,16,5,C.w,'r').disc(26,26,11,7,C.b,'r').disc(26,26,6,9,C.k,'r');
  const cur=['X','XX','X.X','X..X','X...X','X....X','X.....X','X......X','X.......X','X....XXXXX','X..X..X','X.X X..X','XX  X..X','X    XXX'];
  cur.forEach((r,j)=>[...r].forEach((q,i)=>{if(q!==' ')o.rect(26+i*2.5,25+j*2.5,3,3,q==='X'?14:16,q==='X'?C.k:C.p,'c')}));
  return o.out(3,(q,t)=>{if(q.tag==='c'){const k=Math.max(0,Math.sin(t*2.4));return{z:-5*k*k*k}}const d=Math.hypot(q.x+1.5,q.y-1.5);return{z:2.2*Math.max(0,Math.sin(d*.28-t*2.4))}});
}
function bubble(){
  const o=board(58,50);
  o.round(0,0,42,31,4,C.w,0,4);for(let i=0;i<8;i++)o.rect(7,31+i,8-i,1,4,C.w);
  o.bits(10,5,[' ###   ### ','##### #####','###########','###########',' ######### ','  #######  ','   #####   ','    ###    ','     #     '],9,C.r,2,'h');
  o.round(26,27,32,17,7,C.k,0,3);for(let i=0;i<6;i++)o.rect(47+i,44+i,6-i,1,7,C.k);
  [32,40,48].forEach((x,i)=>o.rect(x,34,4,4,10,[C.r,C.p,C.b][i],'d'+i));
  return o.out(3,(q,t)=>{if(!q.tag)return 0;if(q.tag==='h'){const b=Math.pow(Math.max(0,Math.sin(t*3)),6);return{z:3*b,x:(q.x+8)*.07*b,y:(q.y-11)*.07*b}}return{y:2*Math.max(0,Math.sin(t*4-+q.tag[1]*.8))}});
}
function bars(){
  const o=board(58,50),hs=[9,15,13,23,33],cs=[C.p,C.b,C.w,C.v,C.r];
  o.rect(0,48,58,2,9,C.w);
  hs.forEach((h,i)=>o.rect(2+i*11,48-h,9,h,6,cs[i],'b'+i));
  const pts=hs.map((h,i)=>[6+i*11,48-h-7]);
  for(let i=0;i<4;i++){const[a,b]=[pts[i],pts[i+1]];for(let k=0;k<=12;k++)o.rect(Math.round(a[0]+(b[0]-a[0])*k/12),Math.round(a[1]+(b[1]-a[1])*k/12),2,2,9,C.s,'l')}
  pts.forEach(p=>o.rect(p[0]-1,p[1]-1,4,4,11,C.w,'l'));
  return o.out(4,(q,t)=>q.tag&&q.tag[0]==='b'?{z:2.5*Math.max(0,Math.sin(t*1.8-+q.tag[1]*.7))}:0);
}
const F={k:['#  #','# # ','##  ','# # ','#  #'],u:['#  #','#  #','#  #','#  #',' ## '],n:['#  #','## #','# ##','#  #','#  #'],a:[' ## ','#  #','####','#  #','#  #'],r:['### ','#  #','### ','# # ','#  #'],i:['#','#','#','#','#'],m:['#   #','## ##','# # #','#   #','#   #'],e:['####','#   ','### ','#   ','####'],w:['#   #','#   #','# # #','## ##','#   #']};
function word(){
  const t='kunarimew',W=[...t].reduce((s,c)=>s+F[c][0].length+1,-1),k=3,o=board(W*k,5*k);let x=0;
  [...t].forEach((c,i)=>{const a=i/8,col=a<.34?C.b:a<.67?C.v:C.r;o.bits(x*k,0,F[c],4,col,k);x+=F[c][0].length+1});
  return o.out(3,(q,t)=>({z:2.5*Math.sin(q.x*.09-t*1.7)}));
}
export const SHAPES={portrait,browser,phone,camera,picture,flow,target,bubble,bars,word};
