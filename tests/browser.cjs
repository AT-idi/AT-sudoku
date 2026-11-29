const {chromium,webkit,devices}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs/promises');
(async()=>{
 await fs.mkdir('test-results',{recursive:true});
 for(const [name,type,device] of [['android-chrome',chromium,'Pixel 7'],['iphone-safari',webkit,'iPhone 13']]){
  const browser=await type.launch();
  const context=await browser.newContext({...devices[device]});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8765/');
  await page.evaluate(()=>navigator.serviceWorker.ready);
  await page.reload();
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  assert.equal(await page.getByRole('gridcell').count(),81);
  await page.getByRole('button',{name:'音乐与音效设置',exact:true}).click();
  await page.waitForFunction(()=>atMusic.ctx?.state==='running'&&!!atMusic.bus);
  assert.equal(await page.locator('#music-volume').inputValue(),'40');
  await page.locator('#music-track').selectOption('4');
  await page.locator('#music-mode').selectOption('single');
  await page.waitForFunction(()=>atMusic.active===4&&atMusic.bus);
  await page.locator('#effects-enabled').uncheck();
  await page.locator('#music-volume').evaluate(el=>{el.value='25';el.dispatchEvent(new Event('input',{bubbles:true}))});
  assert(await page.evaluate(()=>atMusic.volume===.25&&!atMusic.effectsEnabled));
  await page.getByRole('button',{name:'返回游戏',exact:true}).last().click();
  // Every transition must retain the live music bus and audio context.
  await page.evaluate(()=>{window.__musicBus=atMusic.bus;window.__musicContext=atMusic.ctx});
  await page.getByRole('button',{name:'第 1 关 ▾',exact:true}).click();
  await page.getByRole('button',{name:'第2关',exact:true}).click();
  assert(await page.evaluate(()=>atMusic.bus===window.__musicBus&&atMusic.ctx===window.__musicContext));
  // Lifecycle hooks are exercised; physical screen lock/phone interruptions still require a device.
  assert(await page.evaluate(async()=>{const bus=atMusic.bus;atMusic.backgroundPause();await Promise.resolve();await atMusic.ctx.suspend();atMusic.background=false;await atMusic.start();return atMusic.ctx.state==='running'&&atMusic.bus===bus}));
  await context.setOffline(true);
  await page.reload();
  await page.getByRole('button',{name:'音乐与音效设置',exact:true}).click();
  await page.waitForFunction(()=>atMusic.ctx?.state==='running'&&atMusic.bus);
  assert.equal(await page.locator('#music-track').inputValue(),'4');
  assert.equal(await page.locator('#music-mode').inputValue(),'single');
  assert.equal(await page.locator('#music-volume').inputValue(),'25');
  assert.equal(await page.getByRole('gridcell').count(),81);
  await page.locator('#music-enabled').uncheck();
  await page.locator('#effects-enabled').check();
  assert(await page.evaluate(async()=>{await atMusic.effect('win');return atMusic.active===-1&&atMusic.effectsEnabled}));
  await page.screenshot({path:`test-results/${name}.png`,fullPage:true});
  assert.deepEqual(errors,[]);
  await context.close();await browser.close();console.log('PASS:',name,'mobile browser emulation, offline reload, transport, controls, saved settings');
 }
})().catch(e=>{console.error(e);process.exitCode=1});
