import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.txt':'text/plain','.json':'application/json'};
const dist=resolve('dist');
const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname.endsWith('/') ? url.pathname+'index.html':url.pathname;
    const file=join(dist,name);
    if(!file.startsWith(dist+'/'))throw new Error('Invalid path');
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':type[extname(file)]??'text/plain'});
    res.end(body);
  }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
  const binary=process.env.CHROME_PATH??['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
  browser=await chromium.launch({headless:true,...(binary?{executablePath:binary}:{}),args:['--no-sandbox']});
  const origin='http://127.0.0.1:'+server.address().port;
 const slugs=['trip-montage','packing-mass','zone-offset','map-scale','waypoint-bearing','seat-tally','walking-estimate','daylight-fit','fare-compare','note-queue'],tags=slugs.map(s=>'kite-atlas-'+s);
 for(const mobile of [false,true]){
  const page=await browser.newPage({viewport:mobile?{width:390,height:850}:{width:1024,height:900},hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference'});
  const faults=[];page.on('pageerror',e=>faults.push(e.message));page.on('response',r=>{if(r.status()>=400)faults.push(r.url());});
  assert.equal((await page.goto(origin+'/')).status(),200);
  for(const tag of tags)assert.equal(await page.locator(tag).count(),1);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const galleryPack=page.locator('kite-atlas-packing-mass'),galleryInput=galleryPack.getByLabel('Item count');
  if(mobile)await galleryInput.tap();await galleryInput.fill('5');
  assert(await galleryPack.getByText('2100 g packed · 100 g remaining').isVisible());
  const activate=async b=>{if(mobile)await b.tap();else await b.press('Enter');};
  for(const slug of slugs){
   assert.equal((await page.goto(origin+'/'+slug+'/')).status(),200);
   const tag='kite-atlas-'+slug,el=page.locator(tag);await el.getByRole('heading').waitFor();
   assert.deepEqual(await page.evaluate(ts=>ts.filter(t=>customElements.get(t)),tags),[tag]);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.evaluate(()=>{window.events=[];document.addEventListener('kite-atlas-change',e=>events.push({detail:e.detail,composed:e.composed,bubbles:e.bubbles}));});
   if(slug==='trip-montage'){
    const info=()=>el.evaluate(e=>e.value),play=el.getByRole('button',{name:'Preview route'});
    await el.getByLabel('Frame',{exact:true}).selectOption('river');await el.getByLabel('Move to position').selectOption('0');
    await activate(el.getByRole('button',{name:'Save position'}));
    assert.deepEqual(await info(),['river','pier','tram','arch','tower']);
    const scene=el.locator('svg'),selected=()=>el.evaluate(e=>e.selectedFrame);
    if(!mobile)await el.evaluate(e=>{window.steps=[];const svg=e.shadowRoot.querySelector('svg'),v=svg.querySelector('.viewer'),f=svg.querySelector('.flap');new MutationObserver(()=>steps.push({phase:svg.dataset.phase,frame:svg.dataset.frame,pos:v.getAttribute('transform'),flap:f.getAttribute('transform'),o:+svg.querySelector('.strike').getAttribute('opacity'),light:+svg.querySelector('.fieldLight').getAttribute('opacity'),trail:svg.querySelector('.trace').getAttribute('d')})).observe(svg,{attributes:true,subtree:true});});
    await activate(play);
    if(mobile){assert(await el.getByText('Preview complete. Saved order unchanged.').isVisible());assert(await el.getByRole('button',{name:'Stop preview'}).isDisabled());assert.equal(await scene.getAttribute('data-phase'),'reduced');}
    else{
     await page.waitForFunction(()=>steps.some(s=>s.phase==='travel'&&s.flap?.includes('skewX')&&parseFloat(s.flap.split('skewX(')[1])>3));
     await page.keyboard.press('Escape');assert(await el.getByText('Preview canceled. Saved order unchanged.').isVisible());
     await activate(play);
     if(process.env.ATLAS_PHASES){for(const phase of ['press','travel','impact','rest']){
      await page.waitForFunction(p=>steps.at(-1)?.phase===p,phase,{timeout:3300});
      await scene.screenshot({path:process.env.ATLAS_PHASES+'/'+phase+'.png'});
     }}
     await el.getByText('Preview complete. Saved order unchanged.').waitFor();
     assert(await page.evaluate(()=>steps.some(s=>s.phase==='press'&&s.light<.8)&&steps.some(s=>s.phase==='impact'&&s.o>.65&&s.light>.9&&s.trail.includes('Q'))&&steps.some(s=>s.phase==='settle')));
    }
    assert.deepEqual(await info(),['river','pier','tram','arch','tower']);assert(await page.evaluate(()=>events.length===1&&events[0].composed&&events[0].bubbles));assert.equal(await selected(),'pier');
    const lock=el.getByRole('button',{name:'Lock viewfinder'});
    await el.getByLabel('View frame').selectOption('tram');await activate(lock);await el.getByText('Viewfinder locked at Hill tram.').waitFor();assert.equal(await selected(),'tram');
    await scene.scrollIntoViewIfNeeded();
    await scene.evaluate(svg=>{window.pEvents=[];for(const n of ['pointerdown','pointerup','gotpointercapture','lostpointercapture','pointercancel','pointermove','dragstart'])svg.addEventListener(n,e=>pEvents.push([e.type,e.target.tagName,e.pointerId,e.buttons,svg.dataset.phase,svg.hasPointerCapture(e.pointerId)]));});
    const point=async(x,y)=>scene.evaluate((svg,[a,b])=>{const p=new DOMPoint(a,b).matrixTransform(svg.getScreenCTM());return {x:p.x,y:p.y};},[x,y]);
    const grip=async()=>{const box=await el.locator('.grab').boundingBox();return {x:box.x+box.width/2,y:box.y+box.height/2};};
    const from=await grip(),to=await point(251,121);
    if(mobile){
     const session=await page.context().newCDPSession(page);await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[from]});
     await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[to]});assert.equal(await selected(),'tram');
     await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await session.detach();
    }else{
     const miss=await point(227,181);
     await page.mouse.move(from.x,from.y);await page.mouse.down();await page.mouse.move(miss.x,miss.y,{steps:7});await page.mouse.up();
     await el.getByText('No frame under the glass.',{exact:false}).waitFor();assert.equal(await selected(),'tram');
     const again=await grip();await page.mouse.move(again.x,again.y);await page.mouse.down();assert.equal(await scene.getAttribute('data-phase'),'press');await page.mouse.move(to.x,to.y,{steps:7});assert.equal(await scene.getAttribute('data-phase'),'aim',JSON.stringify(await page.evaluate(()=>pEvents)));assert.equal(await selected(),'tram');await page.mouse.up();
    }
    await el.getByText('Viewfinder locked at Arcade roofs.').waitFor({timeout:3000});assert.equal(await selected(),'arch');
    assert.deepEqual(await info(),['river','pier','tram','arch','tower']);
   }else if(slug==='note-queue'){
    const f=el.getByLabel('New prompt');if(mobile)await f.tap();await f.fill('<b>Bridges</b>');await activate(el.getByRole('button',{name:'Add prompt'}));
    assert(await el.getByText('<b>Bridges</b>',{exact:true}).isVisible());
    await activate(el.getByRole('button',{name:'Mark done <b>Bridges</b>'}));
    await el.getByLabel('Show').selectOption('open');assert.equal(await el.getByText('<b>Bridges</b>',{exact:true}).count(),0);
    await el.getByLabel('Show').selectOption('done');await activate(el.getByRole('button',{name:'Remove <b>Bridges</b>'}));assert.equal(await el.evaluate(e=>e.value.length),2);
    assert(await page.evaluate(()=>events.length===3&&events.every(e=>e.composed&&e.bubbles)));
   }else{
    const tests={
     'packing-mass':['Item count','6','2400 g packed · 200 g over'],
     'zone-offset':['Destination UTC offset (min)','-120','16:10 destination · same day'],
     'map-scale':['Measured line (mm)','50','1,250 m on the ground'],
     'waypoint-bearing':['East offset (m)','-40','315.0° clockwise from grid north · 56.6 m displacement'],
     'seat-tally':['Group size','28','27 seats free · 7 row equivalents · 1 seats short'],
     'walking-estimate':['Pause minutes','12','24.0 min moving · 12 min pauses · 36.0 min total'],
     'daylight-fit':['Trip end (minute of day)','1100','140 min in entered daylight · 0 min outside'],
     'fare-compare':['Ride count','4','120¢ less with singles']
    };
    const [label,amount,expected]=tests[slug],f=el.getByLabel(label,{exact:true});
    if(mobile)await f.tap();else await f.focus();
    await f.fill(amount);assert(await el.getByText(expected,{exact:true}).isVisible());
    assert(await page.evaluate(()=>events.length===1&&events[0].composed&&events[0].bubbles));
    assert.equal(await el.locator('.ink').evaluate(e=>getComputedStyle(e).animationName),mobile?'none':'paper');
    if(!mobile&&process.env.ATLAS_ART)await el.locator('svg').screenshot({path:process.env.ATLAS_ART+'/'+slug+'.png'});
   }
  }
  await page.goto(origin+'/examples/travel-card/');
  const field=page.locator('#note'),pause=page.locator('kite-atlas-walking-estimate').getByLabel('Pause minutes');
  assert.match(await field.textContent(),/32\.0 min total.*150 min in daylight, 90 min outside/);
  await pause.fill('12');
  assert.match(await field.textContent(),/36\.0 min total.*150 min in daylight, 90 min outside/);
  await pause.fill('-1');
  assert.match(await field.textContent(),/36\.0 min total.*150 min in daylight, 90 min outside/);
  await page.evaluate(()=>{window.travelEvents=0;document.addEventListener('kite-atlas-change',()=>window.travelEvents++)});
  await page.getByRole('button',{name:'Restore sample'}).click();
  assert.match(await field.textContent(),/32\.0 min total.*150 min in daylight, 90 min outside/);
  assert.equal(await page.evaluate(()=>window.travelEvents),0);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  assert.deepEqual(faults,[]);await page.close();console.log(mobile?'390px touch + reduced motion: PASS':'1024px keyboard + paper flap and Escape: PASS');
 }
}finally{await browser?.close();await new Promise(r=>server.close(r));}
