import { chromium } from "/Users/srikarkumar/dev/campusbazaar/web/node_modules/@playwright/test/index.mjs";
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:800}});
await p.goto("http://localhost:8765/embed2.html");
await p.waitForTimeout(60000); await p.screenshot({path:`/tmp/sb/c1.png`});
await b.close();
