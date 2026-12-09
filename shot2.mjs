import { chromium } from "/Users/srikarkumar/dev/campusbazaar/web/node_modules/@playwright/test/index.mjs";
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:900}});
await p.goto("file:///tmp/sb/embed.html");
await p.waitForTimeout(90000); await p.screenshot({path:`/tmp/sb/f1.png`});
await b.close();
