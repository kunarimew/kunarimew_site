// Paylaşım görselleri: sitenin girişinden 1200x630. Önce `npm run dev`, sonra
// NODE_PATH="$(npm root -g)" node tools/og.mjs http://localhost:8795/
import {createRequire} from 'node:module';const {chromium}=createRequire(process.env.NODE_PATH+'/x.js')('playwright');
const b=await chromium.launch({channel:'chromium',args:['--use-angle=d3d11','--ignore-gpu-blocklist']});
await Promise.all([['tr',''],['en','en/']].map(async([l,u])=>{const p=await b.newPage({viewport:{width:1200,height:630}});await p.goto(process.argv[2]+u);
 await p.addStyleTag({content:'.top nav,.lang,.hero .btn{display:none!important}.brand{font-size:30px!important}.brand img{width:56px;height:56px}.hero h1{font-size:78px!important}.lead{font-size:24px!important}.hero-text{padding-top:0!important}.hero .slot{height:560px!important}'});
 await p.waitForTimeout(3500);await p.screenshot({path:`assets/img/og-${l}.jpg`,type:'jpeg',quality:88})}));await b.close();
