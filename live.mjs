import { chromium } from "/Users/srikarkumar/dev/campusbazaar/web/node_modules/@playwright/test/index.mjs";
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:720}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto("file:///tmp/sb/live.html");await p.waitForTimeout(4000);
const f=p.frames().find(x=>x.url().includes('github.io'));
await f.click('.chip >> nth=0');await p.waitForTimeout(300);
console.log(await f.innerText('#term'));
console.log(await f.$$eval('.card .head',e=>e.map(x=>x.innerText.replace(/\n/g,' '))));
await p.screenshot({path:'/tmp/sb/live.png'});await b.close();
