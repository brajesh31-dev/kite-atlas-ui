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
    if(!mobile)await el.evaluate(e=>{window.steps=[];const v=e.shadowRoot.querySelector('.viewer'),f=e.shadowRoot.querySelector('.flap');new MutationObserver(()=>steps.push({pos:v.getAttribute('transform'),flap:f.getAttribute('transform'),o:+v.getAttribute('opacity')})).observe(v,{attributes:true});});
    await activate(play);
    if(mobile){assert(await el.getByText('Preview complete. Saved order unchanged.').isVisible());assert(await el.getByRole('button',{name:'Stop preview'}).isDisabled());}
    else{
     await page.waitForFunction(()=>steps.some(s=>s.o>.7&&Number(s.pos?.split('(')[1]?.split(' ')[0])<365&&s.flap?.includes('skewX')&&parseFloat(s.flap.split('skewX(')[1])>3));
     if(process.env.CAPTURE)await el.locator('svg').screenshot({path:process.env.CAPTURE});
     await page.keyboard.press('Escape');assert(await el.getByText('Preview canceled. Saved order unchanged.').isVisible());
     await activate(play);await el.getByText('Preview complete. Saved order unchanged.').waitFor();
    }
    assert.deepEqual(await info(),['river','pier','tram','arch','tower']);assert(await page.evaluate(()=>events.length===1&&events[0].composed&&events[0].bubbles));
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
  assert.deepEqual(faults,[]);await page.close();console.log(mobile?'390px touch + reduced motion: PASS':'1024px keyboard + paper flap and Escape: PASS');
 }
}finally{await browser?.close();await new Promise(r=>server.close(r));}
