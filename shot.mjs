import { chromium } from "/Users/srikarkumar/dev/campusbazaar/web/node_modules/@playwright/test/index.mjs";
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:720}});
await p.goto("file:///tmp/sb/embed.html");
for (const t of [40000,40000]) { await p.waitForTimeout(t); await p.screenshot({path:`/tmp/sb/e_L${Math.random().toString(36).slice(2,5)}.png`}); }
await b.close();
