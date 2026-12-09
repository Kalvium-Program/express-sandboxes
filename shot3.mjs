import { chromium } from "/Users/srikarkumar/dev/campusbazaar/web/node_modules/@playwright/test/index.mjs";
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:850}});
await p.goto("https://stackblitz.com/github/Kalvium-Program/express-sandboxes/tree/main/2-quotes-routes?file=index.ts&startScript=start");
await p.waitForTimeout(100000); await p.screenshot({path:`/tmp/sb/g1.png`});
console.log(await p.evaluate(()=>({coi:self.crossOriginIsolated,sab:typeof SharedArrayBuffer})));
await b.close();
