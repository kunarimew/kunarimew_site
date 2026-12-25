import fs from 'node:fs';import crypto from 'node:crypto';import {L,SCENES,SITE,UPDATED} from './content.mjs';
const fit=JSON.parse(fs.readFileSync('tools/fit.json'));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const V=crypto.createHash('md5').update(['assets/css/site.css','assets/js/main.js','assets/js/blocks.js','assets/js/shapes.js','assets/js/portrait.js'].map(f=>fs.readFileSync(f,'utf8')).join('')).digest('hex').slice(0,8);
// modül importlarına sürüm ekleyen import haritası
const N=SCENES.length;
const lines=(a,k)=>a.map((x,i)=>`<span class="ln"><span style="--w:${fit[k+'|'+x]};--i:${i}">${esc(x)}</span></span>`).join(' ');
function ld(t){
  const u=SITE+t.path,id=SITE+'#kunarimew';
  return {'@context':'https://schema.org','@graph':[
   {'@type':'WebSite','@id':SITE+'#website',url:SITE,name:'Kunarimew',inLanguage:['tr','en'],publisher:{'@id':id}},
   {'@type':'Person','@id':id,name:'Kunarimew',url:SITE,image:{'@type':'ImageObject',url:SITE+'assets/img/kunarimew.jpg',width:460,height:460},description:t.about[0],knowsAbout:t.s.map(s=>s.n),
    makesOffer:t.s.map(s=>({'@type':'Offer',itemOffered:{'@id':u+'#'+s.id}}))},
   {'@type':'WebPage','@id':u+'#webpage',url:u,name:t.title,description:t.desc,inLanguage:t.lang,isPartOf:{'@id':SITE+'#website'},about:{'@id':id},dateModified:UPDATED,primaryImageOfPage:{'@type':'ImageObject',url:`${SITE}assets/img/og-${t.lang}.jpg`,width:1200,height:630}},
   ...t.s.map(s=>({'@type':'Service','@id':u+'#'+s.id,name:s.n,serviceType:s.n,description:s.d,url:u+'#'+s.id,provider:{'@id':id},hasOfferCatalog:{'@type':'OfferCatalog',name:s.n,itemListElement:s.i.map(x=>({'@type':'Offer',itemOffered:{'@type':'Service',name:x}}))}}))]};
}
const head=(t,{title=t.title,desc=t.desc,root=t.root,index=true}={})=>`<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${index?'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1':'noindex'}">
<meta name="author" content="Kunarimew">
<meta name="theme-color" content="#DF1E36">
<meta name="color-scheme" content="light">
${index?`<link rel="canonical" href="${SITE+t.path}">
<link rel="alternate" hreflang="tr" href="${SITE}">
<link rel="alternate" hreflang="en" href="${SITE}en/">
<link rel="alternate" hreflang="x-default" href="${SITE}en/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kunarimew">
<meta property="og:url" content="${SITE+t.path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${t.lang==='tr'?'en_US':'tr_TR'}">
<meta property="og:image" content="${SITE}assets/img/og-${t.lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}assets/img/og-${t.lang}.jpg">
`:''}<link rel="icon" href="${root}favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="192x192" href="${root}assets/icons/icon-192.png">
<link rel="apple-touch-icon" href="${root}assets/icons/apple-touch-icon.png">
<link rel="manifest" href="${root}site.webmanifest">
<link rel="preload" href="${root}assets/fonts/anybody.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${root}assets/fonts/schibsted-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/css/site.css?v=${V}">`;
const edge=(c)=>`<div class="edge" aria-hidden="true" style="--c:${c}">${[3,1,4,2,5,2,1,3,5,2,4,1,3,2,5,3,1,4,2,3,1,5,2,4].map(h=>`<i style="--h:${h}"></i>`).join('')}</div>`;
function page(t){
  const o=L[t.lang==='tr'?'en':'tr'],r=t.root,other=t.lang==='tr'?'en/':'../';
  const sw=`<p class="lang" role="group" aria-label="${t.langLabel}">${['tr','en'].map(k=>k===t.lang?`<a href="./" aria-current="true" hreflang="${k}" lang="${k}" aria-label="${k==='tr'?'Türkçe':'English'}">${k.toUpperCase()}</a>`:`<a href="${other}" data-lang hreflang="${k}" lang="${k}" aria-label="${k==='tr'?'Türkçe':'English'}">${k.toUpperCase()}</a>`).join('')}</p>`;
  return `<!doctype html>
<html lang="${t.lang}">
<head>
${head(t)}
<script type="importmap">{"imports":{"${r||'./'}assets/js/blocks.js":"${r||'./'}assets/js/blocks.js?v=${V}","${r||'./'}assets/js/shapes.js":"${r||'./'}assets/js/shapes.js?v=${V}","${r||'./'}assets/js/portrait.js":"${r||'./'}assets/js/portrait.js?v=${V}"}}</script>
<link rel="modulepreload" href="${r}assets/js/main.js?v=${V}">
<link rel="modulepreload" href="${r}assets/js/blocks.js?v=${V}">
<link rel="modulepreload" href="${r}assets/js/shapes.js?v=${V}">
<link rel="modulepreload" href="${r}assets/js/portrait.js?v=${V}">
<script>document.documentElement.classList.add('js')</script>
<script type="application/ld+json">${JSON.stringify(ld(t)).replace(/</g,'\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<canvas id="blocks" aria-hidden="true"></canvas>
<header class="top">
<a class="brand" href="#main"><img src="${r}assets/img/kunarimew-96.webp" width="44" height="44" alt=""><span>Kunarimew</span></a>
<nav aria-label="${t.navLabel}">${t.nav.map(([h,n])=>`<a href="#${h}">${n}</a>`).join('')}</nav>
${sw}
</header>
<main id="main" tabindex="-1">
<section class="hero" data-bg="#DF1E36" data-fg="#FFFFFF">
<div class="hero-text">
<h1>${lines(t.h1,'h')}</h1>
<p class="lead">${t.lead}</p>
<a class="btn" href="#${t.nav[0][0]}">${t.cta}</a>
</div>
<div class="slot" data-shape="portrait" data-align="bottom"><noscript><img src="${r}assets/img/kunarimew.jpg" width="460" height="460" alt="${esc(t.alt)}"></noscript></div>
</section>
<section class="stage" id="${t.nav[0][0]}" style="--n:${N}" aria-labelledby="sh">
${t.s.map((s,i)=>`<span class="mark" id="${s.id}" style="--i:${i}"></span>`).join('')}
<div class="pin">
<h2 class="vh" id="sh">${t.servicesH}</h2>
<div class="panels">
${t.s.map((s,i)=>`<article class="panel${i?'':' on'}" data-i="${i}" data-bg="${SCENES[i][0]}" data-fg="${SCENES[i][1]}" data-shape="${SCENES[i][2]}" style="--pbg:${SCENES[i][0]};--pfg:${SCENES[i][1]}">
<h3 aria-label="${esc(s.n)}">${lines(s.t,'t')}</h3>
<div class="body"><p>${s.d}</p>
<ul>${s.i.map((x,j)=>`<li style="--j:${j}">${x}</li>`).join('')}</ul></div>
</article>`).join('\n')}
</div>
<div class="slot"></div>
<nav class="index" aria-label="${t.indexLabel}">${t.s.map((s,i)=>`<a href="#${s.id}" data-i="${i}"><i aria-hidden="true"></i><span>${s.n}</span></a>`).join('')}</nav>
</div>
</section>
<section class="pick" id="${t.nav[1][0]}">
${edge('#E9E7F1')}
<div class="wrap">
<h2>${t.pickH}</h2>
<p class="sub">${t.pickP}</p>
<div class="cases">
${t.pick.map(([q,a],i)=>`<div class="case${i?'':' on'}"><h3><button type="button" aria-expanded="${!i}" aria-controls="c${i}">${q}</button></h3>
<ul id="c${i}">${a.map(([k,why],j)=>`<li style="--bg:${SCENES[k][0]};--fg:${SCENES[k][1]};--j:${a.length-1-j}"><a href="#${t.s[k].id}"><strong>${t.s[k].n}</strong><span>${why}</span></a></li>`).join('')}</ul></div>`).join('\n')}
</div>
</div>
</section>
<section class="about" id="${t.nav[2][0]}">
${edge('#F4B48E')}
<div class="wrap">
<img src="${r}assets/img/kunarimew.webp" width="460" height="460" loading="lazy" decoding="async" alt="${esc(t.alt)}">
<div><h2>${t.aboutH}</h2>${t.about.map(p=>`<p>${p}</p>`).join('')}</div>
</div>
</section>
<section class="faq" id="${t.nav[3][0]}">
${edge('#FFFFFF')}
<div class="wrap">
<h2>${t.faqH}</h2>
<div>${t.faq.map(([q,a],i)=>`<details${i?'':' open'}><summary><h3>${q}</h3><i aria-hidden="true"></i></summary><p>${a}</p></details>`).join('\n')}</div>
</div>
</section>
</main>
<footer class="end" data-bg="#181224" data-fg="#FFFFFF">
${edge('#181224')}
<div class="slot" data-shape="word"></div>
<div class="foot"><nav aria-label="${t.footNav}">${t.nav.map(([h,n])=>`<a href="#${h}">${n}</a>`).join('')}<a href="#main">${t.top}</a></nav><p>© ${UPDATED.slice(0,4)} Kunarimew</p></div>
</footer>
<script type="module" src="${r}assets/js/main.js?v=${V}"></script>
</body>
</html>
`;}
fs.writeFileSync('index.html',page(L.tr));fs.writeFileSync('en/index.html',page(L.en));
const nf=k=>`<section lang="${k}"><h1>${L[k].nf[0]}</h1><p>${L[k].nf[1]}</p><a class="btn" href="${SITE+L[k].path}">${L[k].nf[2]}</a></section>`;
fs.writeFileSync('404.html',`<!doctype html>
<html lang="tr"><head>${head(L.tr,{title:'404 | Kunarimew',desc:L.tr.nf[0],root:'/kunarimew_site/',index:false})}</head>
<body class="nf"><main>${nf('tr')}${nf('en')}</main></body></html>
`);
const alt=`<xhtml:link rel="alternate" hreflang="tr" href="${SITE}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}en/"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITE}en/"/>`;
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${['','en/'].map(p=>`<url><loc>${SITE+p}</loc><lastmod>${UPDATED}</lastmod>${alt}<image:image><image:loc>${SITE}assets/img/kunarimew.jpg</image:loc></image:image></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync('robots.txt',`User-agent: *
Allow: /

# AI search and assistants
${['OAI-SearchBot','ChatGPT-User','GPTBot','Claude-SearchBot','Claude-User','ClaudeBot','PerplexityBot','Perplexity-User','Google-Extended','Applebot-Extended','CCBot'].map(b=>'User-agent: '+b).join('\n')}
Allow: /

Sitemap: ${SITE}sitemap.xml
`);
fs.writeFileSync('llms.txt',`# Kunarimew

> ${L.en.desc}

Pages: Turkish (default) and English. Last updated: ${UPDATED}.

- [Türkçe](${SITE}): ${L.tr.desc}
- [English](${SITE}en/): ${L.en.desc}

## Services

${L.en.s.map(s=>`- [${s.n}](${SITE}en/#${s.id}): ${s.d} Includes: ${s.i.join('; ')}.`).join('\n')}

## Hizmetler

${L.tr.s.map(s=>`- [${s.n}](${SITE}#${s.id}): ${s.d} Kapsam: ${s.i.join('; ')}.`).join('\n')}

## Questions

${L.en.faq.map(([q,a])=>`### ${q}\n\n${a}`).join('\n\n')}
`);
fs.writeFileSync('site.webmanifest',JSON.stringify({name:'Kunarimew',short_name:'Kunarimew',description:L.tr.desc,lang:'tr',start_url:'./',scope:'./',display:'browser',background_color:'#DF1E36',theme_color:'#DF1E36',icons:[{src:'assets/icons/icon-192.png',sizes:'192x192',type:'image/png'},{src:'assets/icons/icon-512.png',sizes:'512x512',type:'image/png'},{src:'assets/icons/icon-maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]},null,1));
fs.writeFileSync('.nojekyll','');console.log('ok',V);
