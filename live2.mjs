import { chromium } from "/Users/srikarkumar/dev/campusbazaar/web/node_modules/@playwright/test/index.mjs";
const b=await chromium.launch();
for (const [w,h,ex] of [[900,760,'read-the-body'],[390,1080,'route-order']]) {
  const p=await b.newPage({viewport:{width:w,height:h+60}});
  await p.setContent(`<body style="margin:0"><iframe src="https://kalvium-program.github.io/express-sandboxes/index.html?ex=${ex}" style="width:100%;height:${h}px;border:1px solid #ccc"></iframe></body>`);
  await p.waitForTimeout(5000);
  const f=p.frames().find(x=>x.url().includes('github.io'));
  await f.click('.chip >> nth=1');await p.waitForTimeout(300);
  console.log(w,ex,(await f.$$eval('.card .head',e=>e.map(x=>x.innerText.replace(/\n/g,' ')))).join(' ; '));
  await p.screenshot({path:`/tmp/sb/live_${w}.png`});await p.close();
}
await b.close();
