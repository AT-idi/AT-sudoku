const {chromium,webkit,devices}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),http=require('node:http'),path=require('node:path');
let online=true;
const server=http.createServer(async(req,res)=>{
 if(!online){req.socket.destroy();return}
 const name=new URL(req.url,'http://localhost').pathname;
 const file=path.join(__dirname,'..',name==='/'?'index.html':name);
 try{const data=await fs.readFile(file);res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'})[path.extname(file)]||'text/plain');res.end(data)}catch{res.statusCode=404;res.end('Not found')}
});
(async()=>{
 await fs.mkdir('test-results',{recursive:true});
 await new Promise(resolve=>server.listen(8765,'127.0.0.1',resolve));
 for(const [name,type,device] of [['android-chrome',chromium,'Pixel 7'],['iphone-safari',webkit,'iPhone 13']]){
  online=true;
  const browser=await type.launch();
  const context=await browser.newContext({...devices[device]});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8765/');
  await page.evaluate(()=>navigator.serviceWorker.ready);
  await page.reload();
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  assert.equal(await page.getByRole('gridcell').count(),81);
  for(const [width,height] of [[375,667],[390,844],[320,568]]){
   await page.setViewportSize({width,height});
   assert(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1),'portrait should fit without vertical scrolling');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no horizontal overflow');
   assert(await page.locator('.cell').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>=22),'readable larger digits');
  }
  await page.setViewportSize({width:390,height:844});
  await page.screenshot({path:`test-results/${name}-large-board.png`,fullPage:true});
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
  assert.equal(await page.locator('#levelgrid button').count(),20);
  await page.getByRole('button',{name:'下一页关卡',exact:true}).click();
  assert.equal(await page.locator('#levelpage').textContent(),'21–40 / 100');
  await page.getByRole('button',{name:'上一页关卡',exact:true}).click();
  await page.screenshot({path:`test-results/${name}-level-pages.png`,fullPage:true});
  await page.getByRole('button',{name:'第2关',exact:true}).click();
  assert(await page.evaluate(()=>atMusic.bus===window.__musicBus&&atMusic.ctx===window.__musicContext));
  // Lifecycle hooks are exercised; physical screen lock/phone interruptions still require a device.
  assert(await page.evaluate(async()=>{const bus=atMusic.bus;atMusic.backgroundPause();await Promise.resolve();await atMusic.ctx.suspend();atMusic.background=false;await atMusic.start();return atMusic.ctx.state==='running'&&atMusic.bus===bus}));
  // Finish the board through a genuine final keypad click: zero errors and zero hints.
  const final=await page.evaluate(()=>{
   const solution=puzzle(s.d,s.l).s,index=puzzle(s.d,s.l).p.findIndex(v=>!v);
   s.values=[...solution];s.values[index]=0;s.mistakes=0;s.hints=0;s.won=false;render();
   return {index,n:solution[index]};
  });
  await page.getByRole('gridcell').nth(final.index).click();
  await page.getByRole('button',{name:'填入'+final.n,exact:true}).click();
  assert.equal(await page.locator('#winstars .earned').count(),3);
  assert.equal(await page.locator('#winstars').getAttribute('aria-label'),'获得 3 颗星，满分 3 颗星');
  assert((await page.locator('#rating-reason').textContent()).includes('零错误'));
  assert.equal(await page.locator('#winconfetti i').count(),36);
  await page.screenshot({path:`test-results/${name}-three-star-victory.png`,fullPage:true});
  await page.locator('#closewin').click();
  // Deny the origin server itself, including service-worker network fetches.
  // This avoids WebKit's synthetic-offline navigation error and proves real cache-only loading.
  online=false;
  await assert.rejects(context.request.get('http://127.0.0.1:8765/uncached-offline-probe',{timeout:3000}));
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
 await new Promise(resolve=>server.close(resolve));
})().catch(e=>{console.error(e);process.exit(1)});
