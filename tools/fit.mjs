// Başlık satırlarını aynı ölçüye oturtan genişlik (wdth) değerlerini hesaplar -> tools/fit.json
// NODE_PATH="$(npm root -g)" node tools/fit.mjs
import {createRequire} from 'node:module';import fs from 'node:fs';import {L} from './content.mjs';
const {chromium}=createRequire(process.env.NODE_PATH+'/x.js')('playwright');
const f=n=>`url(data:font/woff2;base64,${fs.readFileSync('assets/fonts/'+n).toString('base64')})`;
const b=await chromium.launch(),p=await b.newPage();
await p.setContent(`<style>@font-face{font-family:A;src:${f('anybody.woff2')};font-weight:100 900;font-stretch:50% 150%}@font-face{font-family:A;src:${f('anybody-tr.woff2')};font-weight:100 900;font-stretch:50% 150%;unicode-range:U+11E-11F,U+130,U+15E-15F}span{font:800 100px A;white-space:nowrap;letter-spacing:-.015em}</style><span id=s>ağşİ</span>`);
const lines=[...new Set(Object.values(L).flatMap(l=>[...l.h1.map(x=>'h|'+x),...l.s.flatMap(s=>s.t.map(x=>'t|'+x))]))];
const r=await p.evaluate(async lines=>{await document.fonts.load('800 100px A','ağşİ');await document.fonts.ready;const s=document.getElementById('s'),o={};
 for(const k of lines){s.textContent=k.slice(2);const W=k[0]==='h'?600:540;let a=50,b=150;for(let i=0;i<12;i++){const m=(a+b)/2;s.style.fontStretch=m+'%';s.getBoundingClientRect().width>W?b=m:a=m}o[k]=Math.floor(a);}return o},lines);
fs.writeFileSync('tools/fit.json',JSON.stringify(r,null,1));console.log(r);await b.close();
