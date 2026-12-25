import {createBlocks} from './blocks.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const canvas=$('#blocks'),hero=$('.hero'),stage=$('.stage'),end=$('.end'),top=$('.top');
const panels=$$('.panel'),links=$$('.index a'),bars=links.map(a=>a.firstElementChild),N=panels.length;
const heroSlot=$('.slot',hero),pinSlot=$('.pin .slot'),endSlot=$('.slot',end),solidFrom=$('.pick');
let blocks=null;try{blocks=createBlocks(canvas,{still})}catch(e){console.warn(e)}
if(!blocks)canvas.remove();

const meta=$('meta[name=theme-color]');let bg='';
function paint(el){if(bg===el.dataset.bg)return;bg=el.dataset.bg;root.style.setProperty('--bg',bg);root.style.setProperty('--fg',el.dataset.fg);meta.content=bg}
let active=-1,lastY=scrollY,seen=true,dirty=true;
function read(){
  const vh=innerHeight,s=stage.getBoundingClientRect(),e=end.getBoundingClientRect(),y=scrollY;
  const span=s.height-vh,p=Math.min(.9999,Math.max(0,-s.top/span)),i=Math.floor(p*N);
  bars.forEach((b,k)=>b.style.setProperty('--p',k<i?1:k===i?(p*N-i).toFixed(3):0));
  if(i!==active){active=i;panels.forEach((el,k)=>{el.classList.toggle('on',k===i);el.classList.toggle('next',k>i)});links.forEach((a,k)=>{a.classList.toggle('on',k===i);k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}
  const g=solidFrom.getBoundingClientRect().top;
  if(e.top<vh*1.4&&g<-40)paint(end);
  if(e.top<vh*.7){blocks?.show('word',endSlot,{from:'below'})}
  else if(s.top<vh*.45){if(g>0){paint(panels[i]);blocks?.show(panels[i].dataset.shape,pinSlot)}}
  else{paint(hero);blocks?.show('portrait',heroSlot)}
  seen=g>-40||e.top<vh;                       // tuval tamamen örtülüyken çizim durur
  const d=y-lastY;if(Math.abs(d)>6){top.classList.toggle('away',d>0&&y>vh*.6&&g<vh*.2);lastY=y}
  top.classList.toggle('solid',g<76&&e.top>76);
  dirty=true;
}
addEventListener('scroll',read,{passive:true});
let rw=0;addEventListener('resize',()=>{blocks?.size();read()});

if(blocks){
  blocks.size();read();
  let t0=0,slow=0,count=0;
  const loop=t=>{
    const dt=(t-t0)/1000;t0=t;
    if(seen&&(!still||dirty)){blocks.frame(dt||.016);dirty=false;
      if(dt<.2&&count<240){count++;if(dt>.024)slow++;if(count===80||count===240){if(slow>count*.4){blocks.lower();slow=0;count=0}}}}
    requestAnimationFrame(loop)};
  requestAnimationFrame(loop);
  if(!still){
    const fine=matchMedia('(pointer:fine)').matches;
    addEventListener('pointermove',e=>{if(fine)blocks.pointer(e.clientX,e.clientY)},{passive:true});
    document.addEventListener('pointerleave',()=>blocks.leave());
    addEventListener('click',e=>{if(e.detail&&!e.target.closest('a,button,summary'))blocks.burst(e.clientX,e.clientY)});
  }
}else read();

// hizmet bağlantıları: uzun atlamada ara sahnelerden geçmeden git
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1),el=document.getElementById(id);if(!el)return;
  e.preventDefault();history.replaceState(null,'',id==='main'?location.pathname:'#'+id);
  const y=id==='main'?0:el.getBoundingClientRect().top+scrollY-(el.classList.contains('mark')||el===stage?0:40);
  scrollTo({top:y,behavior:!still&&Math.abs(y-scrollY)<innerHeight*1.6?'smooth':'instant'});
  if(id==='main')$('#main').focus({preventScroll:true})});
// dil değişince aynı bölümde kal
$('[data-lang]').addEventListener('click',()=>{const s=[...$$('.mark'),...$$('main>section[id]')];let k=-1;
  if(scrollY>innerHeight*.6)s.forEach((el,i)=>{if(el.getBoundingClientRect().top<innerHeight*.5&&(k<0||el.getBoundingClientRect().top>=s[k].getBoundingClientRect().top))k=i});
  sessionStorage.setItem('sec',k)});
const sec=+(sessionStorage.getItem('sec')??-1);sessionStorage.removeItem('sec');
if(sec>=0&&!location.hash){const el=[...$$('.mark'),...$$('main>section[id]')][sec];if(el)scrollTo({top:el.getBoundingClientRect().top+scrollY+2,behavior:'instant'})}

$$('.case button').forEach(b=>b.addEventListener('click',()=>{const c=b.closest('.case'),phone=getComputedStyle($('ul',c)).position==='static',was=c.classList.contains('on');
  $$('.case').forEach(x=>{const on=x===c&&!(phone&&was);x.classList.toggle('on',on);$('button',x).setAttribute('aria-expanded',on)})}));
$$('.faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('.faq details[open]').forEach(o=>{if(o!==d)o.open=false})}));
