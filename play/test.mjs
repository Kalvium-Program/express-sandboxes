import { chromium } from "/Users/srikarkumar/dev/campusbazaar/web/node_modules/@playwright/test/index.mjs";
const b=await chromium.launch();
for (const ex of ["first-server","quotes-routes","read-the-body","route-order"]) {
  const p=await b.newPage({viewport:{width:1100,height:700}});
  p.on('pageerror',e=>console.log(ex,'PAGEERR',e.message));
  await p.goto("http://localhost:8770/index.html?ex="+ex);
  await p.waitForTimeout(2500);
  const chips=await p.$$('.chip');
  for (const c of chips) { await c.click(); await p.waitForTimeout(150); }
  const cards=await p.$$eval('.card',els=>els.map(e=>e.querySelector('.head').innerText.replace(/\n/g,' ')+' | '+e.querySelector('pre').innerText.replace(/\s+/g,' ').slice(0,70)));
  console.log('==',ex,'term:',(await p.innerText('#term')).trim());
  console.log(cards.reverse().join('\n'));
  await p.screenshot({path:`/tmp/sb/play/s_${ex}.png`});
  await p.close();
}
await b.close();
