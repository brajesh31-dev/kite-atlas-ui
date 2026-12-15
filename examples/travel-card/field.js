import '../../walking-estimate/walking-estimate.js';
import '../../daylight-fit/daylight-fit.js';

const walk=document.querySelector('kite-atlas-walking-estimate');
const light=document.querySelector('kite-atlas-daylight-fit');
const note=document.querySelector('#note');
const initial=[walk.value.inputs,light.value.inputs];

function render(){
  const {total}=walk.value;
  const {light:overlap,outside}=light.value;
  const copy=`Walking plan ${total.toFixed(1)} min total · Sample window ${overlap} min in daylight, ${outside} min outside`;
  if(note.value!==copy)note.value=copy;
}
for(const item of [walk,light]) item.addEventListener('kite-atlas-change',render);
document.querySelector('#restore').addEventListener('click',()=>{
  [walk.value,light.value]=initial;
  render();
});
document.querySelector('#print').addEventListener('click',()=>window.print());
render();
