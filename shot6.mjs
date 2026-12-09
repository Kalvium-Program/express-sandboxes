import { chromium } from "/Users/srikarkumar/dev/campusbazaar/web/node_modules/@playwright/test/index.mjs";
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:800}});
p.on('console',m=>{const t=m.text(); if(/isolat|COEP|blocked|credentialless/i.test(t)) console.log('C:',t.slice(0,200))});
await p.goto("http://localhost:8766/embed.html");
await p.waitForTimeout(110000); await p.screenshot({path:`/tmp/sb/h4.png`});
console.log(await p.evaluate(()=>self.crossOriginIsolated));
await b.close();
