import { chromium } from "/Users/srikarkumar/dev/campusbazaar/web/node_modules/@playwright/test/index.mjs";
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:800}});
await p.goto("http://localhost:8765/embed.html");
await p.waitForTimeout(70000); await p.screenshot({path:`/tmp/sb/h2.png`});
await b.close();
