import { chromium } from "/Users/srikarkumar/dev/campusbazaar/web/node_modules/@playwright/test/index.mjs";
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:760}});
p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto("http://localhost:8770/index.html?ex=read-the-body");await p.waitForTimeout(2000);
await p.fill('#code',(await p.inputValue('#code')).replace('app.use(express.json());','//app.use(express.json());'));
await p.click('#run');await p.waitForTimeout(300);
await p.click('.chip >> nth=1');await p.waitForTimeout(300);
console.log('TERM:',(await p.innerText('#term')).split('\n').slice(0,4).join(' | '));
console.log('CARD:',await p.$$eval('.card .head',e=>e.map(x=>x.innerText.replace(/\n/g,' '))));
await p.screenshot({path:'/tmp/sb/play/nojson.png'});
// syntax error check
await p.fill('#code','import express from "express";\nconst app = express(;\n');await p.click('#run');await p.waitForTimeout(300);
console.log('SYN:',(await p.innerText('#term')).slice(0,120));
await b.close();
