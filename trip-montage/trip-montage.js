export const plates=Object.freeze({pier:'Morning pier',tram:'Hill tram',arch:'Arcade roofs',tower:'Bell tower',river:'Evening river'});
const xy={pier:[51,157],tram:[143,129],arch:[234,103],tower:[325,74],river:[421,49]};
export function reorder(v,from,to){
 if(!Array.isArray(v)||v.length!==5||[...v].some(id=>typeof id!=='string'||!Object.hasOwn(plates,id))||new Set(v).size!==5)throw new RangeError('Use all five distinct frames.');
 if(![from,to].every(n=>Number.isInteger(n)&&n>=0&&n<5))throw new RangeError('Positions run from 1 to 5.');
 const w=[...v];const [id]=w.splice(from,1);w.splice(to,0,id);return w;
}
const Base=globalThis.HTMLElement??class{};
class Montage extends Base{
 #r;#v=Object.keys(plates);#media=matchMedia('(prefers-reduced-motion: reduce)');#frame;#playing=false;
 constructor(){
 super();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>
 :host{display:block;color:#fff4d1;font:15px/1.5 system-ui;padding:clamp(.8rem,3vw,1.65rem);background:linear-gradient(139deg,#302847,#211e38);border:1px solid #8b7eac;border-radius:25px;box-shadow:inset 0 0 0 4px #241e39}*{box-sizing:border-box}h2{margin:.2em 0;font:650 2.3rem Georgia}small{color:#f8c994;letter-spacing:.2em}.controls{display:flex;flex-wrap:wrap;gap:.45em;align-items:end}label{display:grid;flex:1 1 7.8rem}button,select{min-height:44px;border:1px solid #9784b2;color:#fff6dc;background:#493856;border-radius:8px;font:inherit;padding:.4em .65em}button:not(:disabled){cursor:pointer}button:disabled{opacity:.5}:focus-visible{outline:3px solid #ffe78d;outline-offset:2px}svg{display:block;width:100%;max-height:330px;border:1px solid #aa83ad;border-radius:14px;background:#171b39}ol{display:flex;flex-wrap:wrap;gap:.3em 1.9em;padding-left:1.45em}li::marker{color:#ffd793;font-weight:700}output{display:block;color:#ffe6a6;margin-top:.6em}.key{color:#dfc6dc}
 </style><small>KITE ATLAS / TRAVEL SKETCH 01</small><h2>Trip montage</h2><p>Put the five story frames in any order, then flip through an animated sketch of the route.</p>
 <svg viewBox="0 0 500 238" aria-hidden="true"><defs>
  <linearGradient id="sky" x2=".38" y2="1"><stop stop-color="#3140ab"/><stop offset=".47" stop-color="#852f91"/><stop offset=".78" stop-color="#e97480"/><stop offset="1" stop-color="#ffa35b"/></linearGradient>
  <linearGradient id="paste" x2=".4" y2="1"><stop stop-color="#ffe19c"/><stop offset=".48" stop-color="#f99788"/><stop offset="1" stop-color="#8272bd"/></linearGradient>
  <linearGradient id="land" x2=".4" y2="1"><stop stop-color="#50488f"/><stop offset="1" stop-color="#251f4b"/></linearGradient>
  <pattern id="ink" width="28" height="22" patternUnits="userSpaceOnUse"><path d="M2 2 7 3m5 5 8 2m-13 6 6 3m5-3 7 2" stroke="#fff2cb" stroke-width=".65" opacity=".22"/></pattern>
  <filter id="bloom" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter>
  <g id="pier"><path d="M-17 8h34M-15 3h26v5m-22 0v11m18-11v11M-1-3v-18L9-6Z" stroke="#ffe1ab" stroke-width="1.5" fill="#b46d9e"/></g>
  <g id="tram"><path d="M-14-7h28v13h-28Z" fill="#d27587" stroke="#ffe1ab"/><path d="M-10-4h20v5h-20zm13-4-5-10 11-7m-19 33h22" fill="none" stroke="#ffe1ab" stroke-width="1.5"/></g>
  <g id="arch"><path d="M-16 12V-2l8-9 8 8 8-9 8 8v16h-6V6q-3-8-7 0v6h-6V6q-3-8-7 0v6Z" fill="#c98493" stroke="#ffdfb1"/></g>
  <g id="tower"><path d="M-9 15v-25l9-12 9 12v25Z" fill="#8556a2" stroke="#ffe1ab"/><circle r="3" cy="-3" fill="#fbd68b"/><path d="M0-5v3h2m-6 7h8" stroke="#4b335f"/></g>
  <g id="river"><path d="M-17 6h34m-34 4h26m-26 4h34M-15 2q15-16 30 0" stroke="#ffe1ab" fill="none" stroke-width="1.5"/></g>
 </defs><path fill="url(#sky)" d="M0 0h500v238H0z"/><path fill="url(#ink)" d="M0 0h500v238H0z"/><circle cx="365" cy="77" r="38" fill="#ffc78f" opacity=".68" filter="url(#bloom)"/><circle cx="365" cy="77" r="29" fill="#ffc88b"/><path d="M0 55q51-30 119-10t124 6m118 12q89-21 139 3M0 77q45-22 91-17m260-43q71-14 149-10" stroke="#ffcbab" fill="none" opacity=".38"/>
 <path d="M0 176 37 139 85 160 115 119 154 144 200 111 234 135 296 85 346 116 388 77 427 103 500 61v177H0Z" fill="#c46a98" opacity=".64"/>
 <path d="M0 187 45 172 45 161 73 161 73 168 87 168 87 145 99 145 99 139 111 139 111 159 128 159 128 153 152 153 152 173 178 173 178 149 197 149 197 137 225 137 225 166 246 166 246 154 260 154 260 142 277 142 277 132 287 132 287 154 301 154 301 140 325 140 325 148 339 148 339 123 358 123 358 114 381 114 381 137 398 137 398 117 425 117 425 127 449 127 449 111 456 101 464 111 464 119 500 119v119H0Z" fill="#795287"/>
 <path d="M0 210q75-32 145-7t143-6q106-43 212-17v58H0Z" fill="url(#land)"/><path d="M0 226q135-35 228-12t272-13m-383 27q133-10 200 0" stroke="#d894a4" fill="none" opacity=".48"/><path d="M19 211h21m25 7h28m100 3h43m173-24h36" stroke="#f4b2a9" opacity=".44"/>
 <path class="trail" fill="none" stroke="#ffe6bc" stroke-width="1.6" stroke-dasharray="4 4" stroke-linecap="round"/><g class="pins"></g>
 <g class="viewer" opacity="0"><path d="M-39-26 35-34l12 57-76 10Z" fill="#30203e" opacity=".81"/><path d="M-43-30 29-38l12 54-74 10Z" fill="url(#paste)" stroke="#fff1c7"/><path class="flap" d="M-43-30 29-38 24-18-34-11Z" fill="#ffe0b0" stroke="#fff4ca"/><path d="M-35-25 23-32m-51 46 55-7" stroke="#744a96" opacity=".54"/><use class="icon" href="#pier" transform="translate(0 0)"/></g><text x="17" y="21" fill="#ffe7bd" font-family="monospace" font-size="9" letter-spacing="2">FIVE HAND-CUT VIEWS</text>
 </svg><ol aria-label="Saved frames"></ol><div class="controls"><label>Frame<select class="select" aria-label="Frame">${Object.entries(plates).map(([id,n])=>`<option value="${id}">${n}</option>`).join('')}</select></label><label>Move to position<select class="position" aria-label="Move to position">${[1,2,3,4,5].map(n=>`<option value="${n-1}">${n}</option>`).join('')}</select></label><button class="apply">Save position</button><button class="play">Preview route</button><button class="cancel" disabled>Stop preview</button></div><output aria-live="polite"></output>`;
 const r=this.#r;r.querySelector('.select').onchange=()=>this.#sync();
 r.querySelector('.apply').onclick=()=>{const from=this.#v.indexOf(r.querySelector('.select').value),to=+r.querySelector('.position').value;if(from===to){this.#status('Frame is already in that position.');return;}this.value=reorder(this.#v,from,to);this.#status('Saved '+plates[this.#v[to]]+' at position '+(to+1)+'.');this.dispatchEvent(new CustomEvent('kite-atlas-change',{detail:this.value,bubbles:true,composed:true}));};
 r.querySelector('.play').onclick=()=>this.#preview();
 r.querySelector('.cancel').onclick=()=>this.#cancel(true);
 this.#draw();
 }
 connectedCallback(){this.#r.addEventListener('keydown',this.#key);this.#media.addEventListener('change',this.#syncPref);}
 disconnectedCallback(){this.#r.removeEventListener('keydown',this.#key);this.#media.removeEventListener('change',this.#syncPref);this.#stop();}
 #key=e=>{if(e.key==='Escape'&&this.#playing){e.preventDefault();this.#cancel(true);}};
 #syncPref=()=>{if(this.#playing)this.#cancel(false);};
 #sync(){this.#r.querySelector('.position').value=this.#v.indexOf(this.#r.querySelector('.select').value);}
 #status(s){this.#r.querySelector('output').textContent=s;}
 #stop(){cancelAnimationFrame(this.#frame);this.#playing=false;this.#r.querySelector('.viewer').setAttribute('opacity',0);this.#r.querySelector('.cancel').disabled=true;}
 #cancel(focus){this.#stop();this.#status('Preview canceled. Saved order unchanged.');if(focus)this.#r.querySelector('.play').focus();}
 #draw(){const r=this.#r;const p=this.#v.map(id=>xy[id]);
 const d=p.map(([x,y],i)=>i?`Q${(x+p[i-1][0])/2} ${(y+p[i-1][1])/2-23} ${x} ${y}`:`M${x} ${y}`).join(' ');
 r.querySelector('.trail').setAttribute('d',d);r.querySelector('.pins').innerHTML=p.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="10" fill="#31244b" stroke="#f4bca4"/><text text-anchor="middle" y="3.1" fill="#fff1c9" font-size="9" font-family="monospace">${i+1}</text></g>`).join('');r.querySelector('ol').innerHTML=this.#v.map(id=>`<li>${plates[id]}</li>`).join('');this.#sync();this.#status('Five frames ready.');}
 #preview(){
 this.#stop();const r=this.#r,view=r.querySelector('.viewer'),icon=r.querySelector('.icon'),flap=r.querySelector('.flap');
 const complete=()=>{this.#stop();const [x,y]=xy[this.#v.at(-1)];view.setAttribute('transform',`translate(${x} ${Math.max(58,y-18)})`);flap.setAttribute('transform','translate(0 -7)');icon.setAttribute('href','#'+this.#v.at(-1));view.setAttribute('opacity',1);this.#status('Preview complete. Saved order unchanged.');};
 if(this.#media.matches){complete();return;}
 this.#playing=true;r.querySelector('.cancel').disabled=false;this.#status('Preview in progress. Escape stops playback.');
 const start=performance.now(),duration=430;
 const frame=now=>{const t=Math.max(0,(now-start)/duration),i=Math.floor(t),u=t-i;if(i>=5){complete();return;}const [x,y]=xy[this.#v[i]],[a,b]=i?xy[this.#v[i-1]]:[x-22,y+17],q=Math.min(1,Math.max(0,(u-.12)/.58)),ease=q*q*(3-2*q),lift=Math.sin(Math.PI*q);
 view.setAttribute('opacity',String(Math.min(1,u/.18)));
 view.setAttribute('transform',`translate(${a+(x-a)*ease} ${Math.max(58,b+(y-b)*ease-15-20*lift)}) rotate(${-8*(1-ease)+2*Math.sin((u-.65)*7)*Math.max(0,.95-u)})`);
 flap.setAttribute('transform',`translate(0 ${-17*lift-7*ease}) skewX(${12*lift})`);
 icon.setAttribute('href','#'+this.#v[i]);this.#frame=requestAnimationFrame(frame);};this.#frame=requestAnimationFrame(frame);
 }
 get value(){return [...this.#v];}
 set value(v){const next=reorder(v,0,0);this.#stop();this.#v=next;this.#draw();}
}
if(globalThis.customElements&&!customElements.get('kite-atlas-trip-montage'))customElements.define('kite-atlas-trip-montage',Montage);
