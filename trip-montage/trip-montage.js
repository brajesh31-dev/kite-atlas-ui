export const plates=Object.freeze({pier:'Morning pier',tram:'Hill tram',arch:'Arcade roofs',tower:'Bell tower',river:'Evening river'});
const xy={pier:[62,166],tram:[151,139],arch:[251,124],tower:[350,89],river:[480,90]};
export function reorder(v,from,to){
 if(!Array.isArray(v)||v.length!==5||[...v].some(id=>typeof id!=='string'||!Object.hasOwn(plates,id))||new Set(v).size!==5)throw new RangeError('Use all five distinct frames.');
 if(![from,to].every(n=>Number.isInteger(n)&&n>=0&&n<5))throw new RangeError('Positions run from 1 to 5.');
 const w=[...v];const [id]=w.splice(from,1);w.splice(to,0,id);return w;
}
const wakes=Array.from({length:13},(_,i)=>{const y=177+i*5;const dx=15+(i*47)%70;return `<path d="M${12+i*4} ${y}q${34+i*2} -6 ${81+i*5} 0t${121+i*3} 1q${64+i*2}-5 ${88+dx} -2" stroke="#75afbf" stroke-width=".65" opacity="${.13+(i%4)*.05}"/>`;}).join('');
const paperCuts=[
 {ink:'#273656',edge:'#335d82',d:'M18 165 40 136 76 146 92 123 111 125 134 109 152 119 186 101 219 117 239 83 278 98 299 70 322 82 348 55 377 73 405 46 443 51 472 41 507 66 551 55 554 206H18Z'},
 {ink:'#283252',edge:'#637a9a',d:'M18 185 49 157 62 157 64 144 70 144 71 135 76 135 79 148 97 148 99 161 129 150 130 138 141 138 141 126 148 126 148 139 159 139 159 143 173 143 181 130 196 130 196 116 207 111 227 124 242 117 242 98 255 98 255 110 268 110 268 95 283 85 297 95 297 110 315 106 315 81 322 81 327 63 332 81 338 81 338 100 353 100 355 80 379 80 379 66 392 66 392 80 402 80 402 74 422 74 422 61 432 61 432 67 445 67 445 60 457 53 470 60 470 75 490 65 508 75 532 70 551 79v135H18Z'},
 {ink:'#182a3e',edge:'#45657d',d:'M18 194 42 177 75 175 75 163 99 163 99 179 112 178 125 165 146 165 146 148 158 144 164 148 164 161 181 161 181 159 196 159 218 141 230 149 247 133 254 138 264 128 274 136 296 131 308 112 320 105 335 117 348 113 357 95 379 88 393 99 404 95 427 108 441 94 458 95 473 89 488 95 516 91 532 88 552 91v126H18Z'}
];
const tiles={
 pier:'<path d="M-21 7h43m-39 0v15m13-15v12m14-12v14m13-16v11" stroke="#b6f7ea" stroke-width="1.2"/><path d="M-14 3Q-4 10 17 3l-4 5H-10Z" fill="#f07978"/><path d="M0-21v25m0-24L14-2H1Z" fill="#f8c998" stroke="#fce2ae"/><path d="M-20 16q7-3 12 0m8 5q9-4 17-1" stroke="#85c7ce" fill="none"/>',
 tram:'<path d="M-22 16 24 11M-22 19l45-5m-34-19q11-14 27-15" fill="none" stroke="#9fd6d5"/><path d="M-18-5h32l6 11-4 6h-31l-3-5Z" fill="#f28774" stroke="#ffe3a7"/><path d="M-14-2h11v6h-11zm14 0h11v6H0Z" fill="#4e7d9a"/><circle cx="-11" cy="11" r="3" fill="#223747"/><circle cx="12" cy="11" r="3" fill="#223747"/>',
 arch:'<path d="M-21 16V-4l7-10 10 8 6-10L11-4l7-8 6 10v18h-8V7q-3-6-6 0v9H5V7q-3-8-6 0v9h-5V7q-3-6-6 0v9Z" fill="#c39292" stroke="#fee1af"/><path d="M-16-2v5m10-7v4m8-7v5m12-1v4m7-4v5" stroke="#592f51"/>',
 tower:'<path d="M-21 17h43M-14 16V-3l4-5h2v-7L0-24l8 9v8h3l3 5v19Z" fill="#7564a6" stroke="#d8f2ea"/><path d="M-9 10h18m-13 5v-4m8 4v-4m-7-4v-4m6 4v-4" stroke="#eabe9a"/><circle cy="-9" r="4" fill="#fbd891"/><path d="M0-12v4h2" stroke="#514177"/>',
 river:'<path d="M-24 9q16-3 23 0t24-2m-40 9q17-4 38-2m-25 7q8-3 18-2" fill="none" stroke="#88e2d3"/><path d="M-20 5q10-27 22-15q8 4 18 9M-16 5q8-20 18-14 8 4 13 8" fill="none" stroke="#f0bca0" stroke-width="1.6"/><circle cx="10" cy="-13" r="5" fill="#ffab8d"/>'
};
const stage=`<div class="folio"><svg viewBox="0 0 570 266" aria-hidden="true"><defs>
 <linearGradient id="sky" x2=".28" y2="1"><stop stop-color="#102a5c"/><stop offset=".28" stop-color="#3655a8"/><stop offset=".55" stop-color="#85578a"/><stop offset=".82" stop-color="#df767e"/><stop offset="1" stop-color="#ffc78e"/></linearGradient>
 <linearGradient id="sea" x2=".39" y2="1"><stop stop-color="#456b83"/><stop offset=".72" stop-color="#253a57"/><stop offset="1" stop-color="#14283c"/></linearGradient>
 <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#607d9b"/><stop offset=".15" stop-color="#2e4666"/><stop offset=".75" stop-color="#243348"/><stop offset="1" stop-color="#536989"/></linearGradient>
 <linearGradient id="edge" x2=".18" y2="1"><stop stop-color="#dae0d5"/><stop offset=".35" stop-color="#7a95aa"/><stop offset=".74" stop-color="#405772"/><stop offset="1" stop-color="#182a40"/></linearGradient>
 <linearGradient id="flap" x2=".39" y2="1"><stop stop-color="#abc8d3"/><stop offset=".32" stop-color="#658fa7"/><stop offset="1" stop-color="#2a435d"/></linearGradient>
 <linearGradient id="glass" x2=".3" y2="1"><stop stop-color="#d5fff2" stop-opacity=".5"/><stop offset=".42" stop-color="#6ac5cd" stop-opacity=".17"/><stop offset=".82" stop-color="#487aa9" stop-opacity=".53"/><stop offset="1" stop-color="#d3a2ab" stop-opacity=".43"/></linearGradient>
 <radialGradient id="aureole"><stop stop-color="#a8fff0" stop-opacity=".8"/><stop offset=".4" stop-color="#8bece5" stop-opacity=".28"/><stop offset="1" stop-color="#95fff0" stop-opacity="0"/></radialGradient>
 <radialGradient id="fall"><stop offset=".3" stop-color="#11213b" stop-opacity="0"/><stop offset="1" stop-color="#0b1328" stop-opacity=".64"/></radialGradient>
 <pattern id="fiber" width="42" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><path d="M2 3l9 2m4 8 8 2m-16 5 4 1m19-14 9 2m-6 11 4 1" stroke="#d4d5d5" stroke-width=".45" opacity=".3"/></pattern>
 <pattern id="clothGrain" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 1h7m-7 4h7M2 0v7m4-7v7" stroke="#b0cad6" stroke-width=".35" opacity=".5"/></pattern>
 <filter id="shade" x="-80%" y="-100%" width="260%" height="300%"><feGaussianBlur stdDeviation="3.4"/></filter>
 <clipPath id="artPage"><path d="M25 17H545v216H25Z"/></clipPath>
 <clipPath id="inspect"><circle class="lensClip" cx="62" cy="164" r="58"/></clipPath>
 ${Object.entries(tiles).map(([id,icon])=>`<g id="${id}">${icon}</g>`).join('')}
 </defs><rect x="3" y="3" width="564" height="260" rx="14" fill="url(#cloth)" stroke="#829caa"/><rect x="4" y="4" width="562" height="257" rx="14" fill="url(#clothGrain)"/>
 <path d="M18 16H553v222H18Z" fill="#121e32" opacity=".87"/><path d="M24 21H548v215H24Z" fill="#809198" stroke="#b1bcc0"/><path d="M25 17H545V232H25Z" fill="url(#sky)" stroke="#9aa9b5"/>
 <g clip-path="url(#artPage)">
 <path d="M25 17h520v215H25Z" fill="url(#fiber)"/>
 <circle cx="365" cy="56" r="32" fill="#fb9c88" opacity=".75" filter="url(#shade)"/><circle cx="365" cy="56" r="26" fill="#ffb28a"/><path d="M365 30a26 26 0 0 1 25 26" fill="none" stroke="#ffe0ae" opacity=".8"/>
 <path d="M26 60q53-20 130-9q80 16 139 2M91 31q49-9 119-8m176 18q70-15 158-8M27 83q43-10 123-3" fill="none" stroke="#eec9c2" stroke-width=".8" opacity=".42"/>
 ${paperCuts.map(({ink,edge,d},i)=>`<path d="${d}" fill="#111a31" transform="translate(1 ${4+i})" filter="url(#shade)" opacity=".7"/><path d="${d}" fill="${ink}" stroke="${edge}" stroke-width=".8"/><path d="${d}" fill="url(#fiber)" opacity=".4"/>`).join('')}
 <path d="M18 195q63-29 131-24t138-5q83-28 265-33v108H18Z" fill="url(#sea)" stroke="#7a879f"/>
 <g fill="none">${wakes}</g><path d="M283 185q33-7 60-4m40-9q46 1 83-4m-383 37q34-5 66-2" fill="none" stroke="#ffac93" stroke-opacity=".38"/>
 <path d="M270 18q10 92 4 213m5-212q5 71 1 212" fill="none" stroke="#b5afca" stroke-opacity=".21"/><path d="M277 20q7 102 2 211" fill="none" stroke="#13203a" stroke-opacity=".63" stroke-width="2"/>
 <path d="M26 17h519v215H26Z" fill="url(#fall)"/>
 <g clip-path="url(#inspect)"><circle class="fieldLight" cx="62" cy="164" r="74" fill="url(#aureole)"/><g class="brightStrata" opacity=".8">
 ${paperCuts.map(({d},i)=>`<path d="${d}" fill="none" stroke="${['#c4b5d9','#93c9d3','#c4f4ea'][i]}" stroke-opacity=".84" stroke-width="1.1"/>`).join('')}
 <path d="M42 166 102 138 155 151 192 148 226 123 283 139 337 105 369 115 413 103 464 81 526 95m-449 84 54-20 45 13 56-25 47 12 67-37m-24-19 60-20 67 1 56-18" fill="none" stroke="#def8e4" stroke-width="1.75"/><path d="M122 133v6m29-9v5m49-14v7m21 0v4m37-20v4m45-11v7m89-35v6m45-14v7m37-4v5" fill="none" stroke="#f8db94" stroke-width="1.6"/></g></g>
 <path class="trail" fill="none" stroke="#bce6dd" stroke-width="1.35" stroke-dasharray="4 5" stroke-opacity=".56" stroke-linecap="round"/><path class="trace" fill="none" stroke="#baffef" stroke-width="2.25" stroke-linecap="round"/><g class="pins"></g>
 </g><path d="M22 235H548v13H22z" fill="url(#cloth)" stroke="#738d9f"/><path d="M22 235H548v13H22z" fill="url(#clothGrain)"/>
 <path d="M18 27v194m534-194v194M32 242h137m231 0h137" stroke="#a0b7c0" stroke-opacity=".55" stroke-dasharray="3 4"/>
 <text x="286" y="245" text-anchor="middle" fill="#cce1df" font-family="Georgia" font-size="7" letter-spacing="2.5">T R A V E L   F O L I O   /   0 1</text>
 <text x="39" y="34" fill="#c9dee1" font-family="Georgia" font-size="7" letter-spacing="1.8">F I V E  C U T - P A P E R  V I E W S</text>
 <ellipse class="foot" rx="31" ry="11" fill="#081226" opacity=".68" filter="url(#shade)"/>
 <g class="viewer"><path d="M-24-14 25-20 33 19-18 26Z" fill="#162234" stroke="#536d83"/><path d="M-29-21 24-28 35 16-23 25Z" fill="url(#edge)" stroke="#b7dce0"/>
 <path d="M-24-17 21-23 30 13-19 20Z" fill="#2b5473" stroke="#314d68"/><path d="M-24-17 21-23 30 13-19 20Z" fill="url(#glass)"/>
 <path d="M-22-14 19-20m-34 35 42-6" stroke="#d1f5ec" stroke-opacity=".77"/><path d="M-15-13 2-17-9 16l-7 1z" fill="#d9fff5" opacity=".15"/>
 <use class="icon" href="#pier" transform="translate(2 -2) scale(.66)"/>
 <g class="flap"><path d="M-29-21 24-28 20-37-34-32Z" fill="url(#flap)" stroke="#c3dee0"/><path d="M-31-30 19-35m-44 3 2 9m8-10 2 9m28-12 2 8" stroke="#d3e7eb" stroke-opacity=".37"/></g>
 <path class="strike" d="M-24 24 32 16" stroke="#baffef" stroke-width="3" opacity="0"/><rect class="grab" x="-35" y="-36" width="70" height="64" fill="transparent"/></g>
 </svg></div>`;
const Base=globalThis.HTMLElement??class{};
class Montage extends Base{
 #r;#v=Object.keys(plates);#media=matchMedia('(prefers-reduced-motion: reduce)');#frame;#playing=false;#selected="pier";#drag=null;#drawn="pier";#p=xy.pier;#lastHeard=null;
 constructor(){
 super();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>
 :host{display:block;color:#fff4d1;font:15px/1.5 system-ui;padding:clamp(.8rem,3vw,1.65rem);background:linear-gradient(139deg,#302847,#211e38);border:1px solid #8b7eac;border-radius:25px;box-shadow:inset 0 0 0 4px #241e39}*{box-sizing:border-box}h2{margin:.2em 0;font:650 2.3rem Georgia}small{color:#f8c994;letter-spacing:.2em}.controls{display:flex;flex-wrap:wrap;gap:.45em;align-items:end}label{display:grid;flex:1 1 7.8rem}button,select{min-height:44px;border:1px solid #9784b2;color:#fff6dc;background:#493856;border-radius:8px;font:inherit;padding:.4em .65em}button:not(:disabled){cursor:pointer}button:disabled{opacity:.5}:focus-visible{outline:3px solid #ffe78d;outline-offset:2px}.folio{overflow:hidden;border:1px solid #7c99ac;border-radius:13px;background:#182436;box-shadow:0 13px 25px #101021}svg{display:block;width:100%;max-height:386px;touch-action:none}.grab{cursor:grab}.grab:active{cursor:grabbing}.viewControls{margin-top:.45em}.viewControls label{flex-grow:0;min-width:10em}ol{display:flex;flex-wrap:wrap;gap:.3em 1.9em;padding-left:1.45em}li::marker{color:#ffd793;font-weight:700}output{display:block;color:#ffe6a6;margin-top:.6em}.key{color:#dfc6dc}
 </style><small>KITE ATLAS / TRAVEL SKETCH 01</small><h2>Trip montage</h2><p>Lift the glass viewfinder and drag it to a numbered frame. The frame locks only when the glass lands in its seat. Use the native View frame menu for the same action.</p>
 ${stage}<ol aria-label="Saved frames"></ol><div class="controls"><label>Frame<select class="select" aria-label="Frame">${Object.entries(plates).map(([id,n])=>`<option value="${id}">${n}</option>`).join('')}</select></label><label>Move to position<select class="position" aria-label="Move to position">${[1,2,3,4,5].map(n=>`<option value="${n-1}">${n}</option>`).join('')}</select></label><button class="apply">Save position</button><button class="play">Preview route</button><button class="cancel" disabled>Stop preview</button></div><div class="controls viewControls"><label>View frame<select class="viewFrame" aria-label="View frame">${Object.entries(plates).map(([id,n])=>`<option value="${id}">${n}</option>`).join('')}</select></label><button class="lock">Lock viewfinder</button></div><output aria-live="polite"></output>`;
 const r=this.#r;r.querySelector('.select').onchange=()=>this.#sync();
 r.querySelector('.apply').onclick=()=>{const from=this.#v.indexOf(r.querySelector('.select').value),to=+r.querySelector('.position').value;if(from===to){this.#status('Frame is already in that position.');return;}this.value=reorder(this.#v,from,to);this.#status('Saved '+plates[this.#v[to]]+' at position '+(to+1)+'.');this.dispatchEvent(new CustomEvent('kite-atlas-change',{detail:this.value,bubbles:true,composed:true}));};
 r.querySelector('.play').onclick=()=>this.#preview();
 r.querySelector('.cancel').onclick=()=>this.#cancel(true);
 r.querySelector('.lock').onclick=()=>this.#seat(r.querySelector('.viewFrame').value);
 const svg=r.querySelector('svg');
 svg.addEventListener('dragstart',e=>e.preventDefault());svg.addEventListener('pointerdown',this.#begin);svg.addEventListener('pointermove',this.#move);svg.addEventListener('pointerup',this.#release);
 for(const event of ['pointercancel','lostpointercapture'])svg.addEventListener(event,e=>{if(this.#drag?.id===e.pointerId&&(event==='pointercancel'||!svg.hasPointerCapture(e.pointerId)))this.#cancel(false);});
 this.#draw();
 }
 connectedCallback(){this.ownerDocument.addEventListener('keydown',this.#key);this.#media.addEventListener('change',this.#syncPref);}
 disconnectedCallback(){this.ownerDocument.removeEventListener('keydown',this.#key);this.#media.removeEventListener('change',this.#syncPref);this.#releaseCapture();this.#stop();}
 #key=e=>{if(e.key==='Escape'&&(this.#drag||this.#playing&&this.#r.activeElement)){e.preventDefault();this.#cancel(!this.#drag);}};
 #syncPref=()=>{if(this.#playing||this.#drag)this.#cancel(false);};
 #sync(){this.#r.querySelector('.position').value=this.#v.indexOf(this.#r.querySelector('.select').value);}
 #status(s){this.#r.querySelector('output').textContent=s;}
 #stop(){cancelAnimationFrame(this.#frame);this.#playing=false;this.#r.querySelector('.cancel').disabled=true;}
 #releaseCapture(force=true){const svg=this.#r.querySelector('svg'),id=this.#drag?.id;this.#drag=null;if(force&&id!==undefined&&svg.hasPointerCapture(id))svg.releasePointerCapture(id);}
 #cancel(focus){this.#releaseCapture();this.#stop();this.#paint(this.#selected,xy[this.#selected],this.#media.matches?'reduced':'rest',0);this.#status('Preview canceled. Saved order unchanged.');if(focus)this.#r.querySelector('.play').focus();}
 #coords(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(this.#r.querySelector('svg').getScreenCTM().inverse());}
 #target([x,y],limit=38){let best=null;for(const [id,[a,b]] of Object.entries(xy)){const d=Math.hypot(a-x,b-y);if(d<limit){limit=d;best=id;}}return best;}
 #begin=e=>{
  if(e.button!==0||this.#drag||!e.target.matches('.grab'))return;
  e.preventDefault();const p=this.#coords(e);this.#stop();this.#drag={id:e.pointerId,dx:p.x-this.#p[0],dy:p.y-this.#p[1],x:this.#p[0],time:performance.now()};this.#lastHeard=null;
  this.#r.querySelector('svg').setPointerCapture(e.pointerId);this.#paint(this.#drawn,this.#p,this.#media.matches?'reduced':'press',.83);
 };
 #dragPoint(e){const p=this.#coords(e);return [Math.min(508,Math.max(56,p.x-this.#drag.dx)),Math.min(189,Math.max(64,p.y-this.#drag.dy))];}
 #move=e=>{
  if(this.#drag?.id!==e.pointerId)return;
  const pt=this.#dragPoint(e),target=this.#target(pt),now=performance.now(),delta=(pt[0]-this.#drag.x)/Math.max(12,now-this.#drag.time);
  this.#drag.x=pt[0];this.#drag.time=now;
  this.#paint(target??this.#drawn,pt,this.#media.matches?'reduced':target?'aim':'drag',Math.min(1,Math.abs(delta)),delta);
  if(target&&target!==this.#lastHeard){this.#lastHeard=target;this.#status(plates[target]+' is under the glass. Release to lock.');}
  else if(!target&&this.#lastHeard){this.#lastHeard=null;this.#status('Move the viewfinder close to a numbered frame.');}
 };
 #release=e=>{
  if(this.#drag?.id!==e.pointerId)return;const pt=this.#dragPoint(e),target=this.#target(pt);
  this.#releaseCapture(false);
  if(target)this.#seat(target,pt);else this.#seat(this.#selected,pt,false);
 };
 #path(order){const p=order.map(id=>xy[id]);return p.map(([x,y],i)=>i?`Q${(x+p[i-1][0])/2} ${(y+p[i-1][1])/2-22} ${x} ${y}`:`M${x} ${y}`).join(' ');}
 #draw(){
  const r=this.#r;r.querySelector('.trail').setAttribute('d',this.#path(this.#v));
  r.querySelector('.pins').innerHTML=this.#v.map((id,i)=>{const [x,y]=xy[id];return `<g data-pin="${id}" transform="translate(${x} ${y})"><circle r="14" fill="#172e4b" stroke="#bcdfdf" stroke-width=".8"/><circle r="10" fill="#253e60" stroke="#83a9b9" stroke-width=".7"/><text text-anchor="middle" y="3.3" fill="#f6e9cd" font-size="9" font-family="monospace">${i+1}</text></g>`;}).join('');
  r.querySelector('ol').innerHTML=this.#v.map(id=>`<li>${plates[id]}</li>`).join('');this.#sync();
  r.querySelector('.viewFrame').value=this.#selected;this.#paint(this.#selected,xy[this.#selected],'rest',0);this.#status('Five frames ready. Locked at '+plates[this.#selected]+'.');
 }
 #paint(id,point,state,power,velocity=0,traceFrame=this.#selected){
  const r=this.#r, [x,y]=point, svg=r.querySelector('svg'), flap=r.querySelector('.flap'),foot=r.querySelector('.foot'), glass=r.querySelector('.viewer');
  this.#drawn=id;this.#p=point;svg.dataset.phase=state;svg.dataset.frame=id;
  const lift=state==='press'?-1-power*1.2:state==='travel'?5+14*power:state==='drag'||state==='aim'?8:state==='release'?10*power:state==='settle'?2*power:0;
  const lean=state==='press'?-5*power:state==='travel'?7*power:(state==='drag'||state==='aim')?Math.max(-13,Math.min(13,-velocity*15)):state==='release'?-8*power:state==='settle'?1.8*power:0;
  glass.setAttribute('transform',`translate(${x.toFixed(2)} ${(y-lift).toFixed(2)}) rotate(${lean.toFixed(2)})`);
  flap.setAttribute('transform',`translate(0 ${(state==='press'?6*power:-Math.max(0,lift)*.7).toFixed(2)}) skewX(${(lean*.7).toFixed(2)})`);
  r.querySelector('.icon').setAttribute('href','#'+id);r.querySelector('.strike').setAttribute('opacity',state==='impact'?String(power):'0');
  foot.setAttribute('cx',String(x+5));foot.setAttribute('cy',String(y+19));foot.setAttribute('opacity',String(.68-Math.max(0,lift)*.022));
  for(const light of [r.querySelector('.lensClip'),r.querySelector('.fieldLight')]){light.setAttribute('cx',String(x));light.setAttribute('cy',String(y));}
  r.querySelector('.lensClip').setAttribute('r',String(state==='press'?46:state==='travel'?56+10*power:state==='impact'?63+power*9:59));
  r.querySelector('.fieldLight').setAttribute('opacity',String(state==='impact'?.7+power*.3:state==='travel'?.85:.63));
  r.querySelector('.brightStrata').setAttribute('opacity',String(state==='press'?.43:state==='impact'?.87:.69));
  r.querySelector('.trace').setAttribute('d',this.#path(this.#v.slice(0,this.#v.indexOf(traceFrame)+1)));
  for(const pin of r.querySelectorAll('[data-pin]'))pin.style.opacity=pin.dataset.pin===id?'1':'.74';
 }
 #seat(id,start=this.#p,commit=true){
  this.#stop();const dest=xy[id];if(!dest)return;
  const settle=()=>{this.#stop();if(commit){this.#selected=id;this.#r.querySelector('.viewFrame').value=id;}
   this.#paint(id,dest,this.#media.matches?'reduced':'rest',0);this.#status(commit?'Viewfinder locked at '+plates[id]+'.':'No frame under the glass. Returned to '+plates[id]+'.');
   if(commit)this.dispatchEvent(new CustomEvent('kite-atlas-view',{detail:{frame:id},bubbles:true,composed:true}));};
  if(this.#media.matches){settle();return;}
  this.#playing=true;this.#r.querySelector('.cancel').disabled=false;this.#status('Seating viewfinder.');
  const now=performance.now(), duration=580;
  const step=time=>{const t=Math.max(0,(time-now)/duration);if(t>=1){settle();return;}const q=Math.min(1,t/.66),f=q*q*(3-2*q),point=[start[0]+(dest[0]-start[0])*f,start[1]+(dest[1]-start[1])*f];
   if(t<.66)this.#paint(id,point,'release',Math.sin(q*Math.PI));
   else if(t<.83)this.#paint(id,dest,'impact',Math.sin(((t-.66)/.17*.7+.3)*Math.PI),0,commit?id:this.#selected);
   else this.#paint(id,dest,'settle',Math.max(0,(1-t)/.17),0,commit?id:this.#selected);this.#frame=requestAnimationFrame(step);};this.#frame=requestAnimationFrame(step);
 }
 #preview(){
  this.#releaseCapture();this.#stop();const complete=()=>{this.#stop();const id=this.#v.at(-1);this.#paint(id,xy[id],this.#media.matches?'reduced':'rest',0,0,id);this.#status('Preview complete. Saved order unchanged.');};
  if(this.#media.matches){complete();return;}
  this.#playing=true;this.#r.querySelector('.cancel').disabled=false;this.#status('Preview in progress. Escape stops playback.');
  const start=performance.now(),duration=540,earlier=this.#p;
  const frame=now=>{const t=Math.max(0,(now-start)/duration),i=Math.floor(t),u=t-i;if(i>=5){complete();return;}const id=this.#v[i],[x,y]=xy[id],[a,b]=i?xy[this.#v[i-1]]:earlier,previous=i?this.#v[i-1]:this.#v[0],q=Math.min(1,Math.max(0,(u-.13)/.58)),ease=q*q*(3-2*q);
   if(u<.13)this.#paint(id,[a,b],'press',u/.13,0,previous);
   else if(u<.71)this.#paint(id,[a+(x-a)*ease,b+(y-b)*ease-9*Math.sin(Math.PI*q)],'travel',Math.sin(Math.PI*q),0,previous);
   else if(u<.86)this.#paint(id,[x,y],'impact',Math.sin((.28+(u-.71)/.15*.72)*Math.PI),0,id);
   else this.#paint(id,[x,y],'settle',Math.max(0,(1-u)/.14),0,id);
   this.#frame=requestAnimationFrame(frame);};this.#frame=requestAnimationFrame(frame);
 }
 get selectedFrame(){return this.#selected;}
 get value(){return [...this.#v];}
 set value(v){const next=reorder(v,0,0);this.#releaseCapture();this.#stop();this.#v=next;this.#draw();}
}
if(globalThis.customElements&&!customElements.get('kite-atlas-trip-montage'))customElements.define('kite-atlas-trip-montage',Montage);
