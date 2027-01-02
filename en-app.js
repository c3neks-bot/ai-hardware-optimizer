'use strict';
const $=id=>document.getElementById(id);
const fmt=(x,d=2)=>x.toLocaleString('en-US',{maximumFractionDigits:d});
const gb=x=>fmt(x)+' GiB';
const tokens=n=>fmt(n)+(n===1?' token':' tokens');

const opt=(id,items,val)=>{
 $(id).replaceChildren(...items.map(a=>Array.isArray(a)?new Option(a[1],a[0]):new Option(a,a)));
 $(id).value=val;
};
const read=(k,v)=>{try{return JSON.parse(localStorage.getItem('aho1:'+k))??v}catch{return v}};
const save=(k,v)=>{try{localStorage.setItem('aho1:'+k,JSON.stringify(v));return true}catch{return false}};
let timer;
function toast(text){$('toast').hidden=false;$('toast').textContent=text;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,2400)}
const gpus=[
 ['RTX 5090',32],['RTX 5080',16],['RTX 5070 Ti',16],['RTX 5070',12],['RTX 5060 Ti',16],['RTX 5060 Ti',8],['RTX 5060',8],['RTX 5050',8],
 ['RTX 4090',24],['RTX 4080',16],['RTX 4070 Ti Super',16],['RTX 4070 Ti',12],['RTX 4070 Super',12],['RTX 4070',12],['RTX 4060 Ti',16],['RTX 4060 Ti',8],['RTX 4060',8],
 ['RTX 3090',24],['RTX 3080 Ti',12],['RTX 3080',10],['RTX 3080',12],['RTX 3070',8],['RTX 3060 Ti',8],['RTX 3060',12],['RTX 3060',8],['RTX 3050',8],['RTX 2060',6],['GTX 1660 Super',6],['GTX 1650',4],
 ['RX 9070 XT',16],['RX 7900 XTX',24],['RX 7900 XT',20],['RX 7800 XT',16],['RX 7700 XT',12],['RX 7600',8],['RX 6800 XT',16],['RX 6600',8],['Arc B580',12],['Arc A770',16],
 ...[2,3,4,5,6,8,10,11,12,16,20,22,24,32,40,48,64,80,96].map(n=>['Other GPU',n]),['CPU only',0]];
const gpuItems=gpus.map(([name,n])=>[(name==='Other GPU'?'\u0414\u0440\u0443\u0433\u0430\u044f \u043a\u0430\u0440\u0442\u0430':name==='CPU only'?'\u0422\u043e\u043b\u044c\u043a\u043e CPU':name)+'-'+n,n?name+' · '+gb(n):name]);
const sizes=arr=>arr.map(n=>[n,gb(n)]);
const options={gpu:gpuItems,ram:sizes([4,8,12,16,24,32,48,64,96,128,192,256]),ctx:[512,1024,2048,4096,8192,16384,32768,65536,131072].map(n=>[n,fmt(n)+' tokens']),quant:['Q4_K_M','Q5_K_M','Q8_0'],kv:['F16','Q8_0'],reserve:sizes([0,.25,.5,1,1.5,2,3,4,6,8,10,12,16]),buffer:sizes([.25,.5,.75,1,1.5,2,3,4])};
const defaults={gpu:'RTX 4060-8',ram:32,ctx:4096,quant:'Q4_K_M',kv:'F16',reserve:1,buffer:.5};
const cfg={...defaults};
const stored=read('config',{});
for(const k in defaults)if(options[k].some(a=>(Array.isArray(a)?a[0]:a)===stored[k]))cfg[k]=stored[k];
function derive(){
 cfg.vram=gpus[gpuItems.findIndex(x=>x[0]===cfg.gpu)][1];
 if($('reserve')) $('reserve').disabled=!cfg.vram;
 if($('gpuPin'))$('gpuPin').textContent=cfg.vram?gb(cfg.vram)+' VRAM':gb(cfg.ram)+' RAM';
}
derive();
let starred=new Set(models.map(m=>m.id).filter(k=>Array.isArray(read('saved',[]))&&read('saved',[]).includes(k)));
function paintWidths(){
 document.querySelectorAll('[data-meter]').forEach(el=>{
  const v=parseFloat(el.dataset.meter);
  if(Number.isFinite(v))el.style.width=Math.min(100,Math.max(0,v))+'%';
  el.removeAttribute('data-meter');
 });
}
function updateSaved(){
 paintWidths();
 $('savedCount').hidden=!starred.size;$('savedCount').textContent=starred.size;
 document.querySelectorAll('[data-star]').forEach(btn=>{
  let model=models[btn.dataset.star],on=starred.has(model.id);
  btn.setAttribute('aria-pressed',String(on));btn.setAttribute('aria-label',(on?'Remove from saved · ':'Save model · ')+model.name);
  btn.title=btn.getAttribute('aria-label');
 });
}
function star(m){return `<button type="button" class="star square" data-star="${models.indexOf(m)}">${icon('bookmark')}</button>`}
function logo(m){return `<img class="provider" alt="" width="40" height="40" src="./${m.logo}.svg">`}
const names={fit:'VRAM',mix:'GPU + RAM',cpu:'CPU only',low:'Low memory',context:'Context too long'};
function status(r){return `<span class="state ${r.status}">${r.status==='fit'?icon('check'):''}${r.status==='fit'?'Fits in VRAM':names[r.status]}</span>`}
const pct=(x,y)=>Math.min(100,Math.max(0,100*x/y||0));
function usage(r){
 return `<div class="usage"><div class="scale"><span>${cfg.vram?'VRAM':'RAM'} incl. reserve</span><b>${fmt(r.total)} <em>/ ${gb(r.limit)}</em></b></div><div class="meter" aria-hidden="true"><i class="${r.status}" data-meter="${pct(r.total,r.limit)}%"></i></div></div>`
}
const desc={qwen:'Writing, chat and step-by-step reasoning.',deepseek:'A reasoning model distilled into Qwen.',mistral:'Instructions, drafting and editing.',huggingface:'A small model for short prompts, primarily in English.',microsoft:'Math, logic and coding.'};
function explain(m,r){
 if(r.status==='context')return 'The catalog lists a context limit of '+fmt(m.ctx)+' tokens for this architecture. Shorten the context.';
 if(r.status==='low')return 'The model exceeds the combined memory budget. Shorten the context or choose a smaller file.';
 if(r.status==='mix')return 'The weights exceed the remaining VRAM by '+gb(-r.remaining)+'. Try running some layers on the CPU. Allow at least '+gb(r.needRam)+' of RAM including the operating system.';
 if(r.status==='cpu')return 'Running on CPU alone, with 4 GiB reserved for the OS, requires approximately '+gb(r.needRam)+' of RAM. Speed depends on the CPU and memory.';
 return 'After reserves, you have about '+gb(r.remaining)+' of VRAM left.'+(r.remaining<.5?' That leaves little room. Try a shorter context.':'');
}
function report(m,r){
 const amounts=[['GGUF file size',r.weight],['KV cache · '+cfg.kv,r.cache],['Runtime buffer',r.buffer],['Other apps',r.reserve]];
 const divisor=Math.max(r.limit,r.total);
 return `<div class="spread">${status(r)}<a class="method" href="./en-method.html">Method</a></div>
 <div class="big">${fmt(r.total)} <small>/ ${gb(r.limit)}</small></div>
 <p class="note">${cfg.vram?'Includes the VRAM reserve':'RAM budget after reserving 4 GiB for the OS'}</p>
 <div class="stack">${amounts.map(([,a],i)=>`<i class="c${i}" data-meter="${pct(a,divisor)}%"></i>`).join('')}</div>
 <dl>${amounts.map(([k,a],i)=>`<div><dt><i class="dot c${i}"></i>${k}</dt><dd>${gb(a)}</dd></div>`).join('')}</dl>
 <p class="advice">${explain(m,r)}</p>
 <p class="note">Estimated context limit ${cfg.vram?'on GPU':'on CPU'} with these settings — ${tokens(r.max)}. ${r.max?'Count both the prompt and the reply.':''}</p>`;
}
function sources(m){return `<div class="links"><a href="https://huggingface.co/${m.file}/tree/main" target="_blank" rel="noopener">GGUF files</a><a href="https://huggingface.co/${m.id}/blob/main/config.json" target="_blank" rel="noopener">Architecture</a></div>`}
let modalType='',returnSaved=false;
function modal(type,html){
 modalType=type;
 $('inside').innerHTML=html;updateSaved();
 if(!$('modal').open)$('modal').showModal();
 $('modal').scrollTop=0;$('dismiss').focus({preventScroll:true});
}
function favorites(){
 const chosen=models.filter(m=>starred.has(m.id));
 modal('favorites',`<h2 id="dialogTitle">Saved</h2>${chosen.length?chosen.map(m=>`<div class="favrow"><button class="plain" data-open="${models.indexOf(m)}">${logo(m)}${m.name}</button>${star(m)}</div>`).join(''):'<p>Use the bookmark on a model card to find it here later.</p><a class="dark" href="./en-models.html#results">Browse models</a>'}`);
}
function details(m){
 returnSaved=$('modal').open&&modalType==='favorites';
 let r=calc.memory(m,cfg);
 modal('detail',`<div class="mtitle">${logo(m)}<h2 id="dialogTitle">${m.name}</h2>${star(m)}</div><p>${m.task==='Code'?'Write, review and debug code.':desc[m.logo]}</p>
 <p class="note">${cfg.quant} · ${fmt(cfg.ctx)} tokens · ${gpuItems.find(g=>g[0]===cfg.gpu)[1]}</p>${report(m,r)}
 <div class="links"><a class="accent" href="${linkModel(m)}">Edit settings</a>${returnSaved?'<button class="quiet" id="backSaved">Back to saved</button>':''}</div>${sources(m)}`)
}
function linkModel(m){
 let query=new URLSearchParams({model:m.id});
 for(let k in defaults)query.set(k,cfg[k]);
 return './en-vram.html#'+query
}
$('saved').onclick=favorites;$('dismiss').onclick=()=>$('modal').close();
$('modal').onclick=e=>{if(e.target===$('modal'))$('modal').close()};
$('menu').onclick=()=>{
 let active=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',active);$('menu').innerHTML=icon(active?'close':'menu');
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open'))$('menu').click()});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='backSaved')favorites();
 if(b.dataset.open!==undefined)details(models[b.dataset.open]);
 if(b.dataset.star!==undefined){
  const k=models[b.dataset.star].id;starred.has(k)?starred.delete(k):starred.add(k);
  if(!save('saved',[...starred]))toast('Your list will only last until you close this page');
  updateSaved();
  if(modalType==='favorites'&&$('modal').open)favorites()
 }
});
updateSaved();
function number(id,max,integer=false){
 const el=$(id),s=el.value.trim().replace(',','.'),n=Number(s);
 const valid=/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)&&n>=.001&&n<=max&&(!integer||Number.isInteger(n));
 el.setAttribute('aria-invalid',!valid);return valid?n:NaN;
}
let task='All';
function drawCatalog(){
 const query=$('search').value.toLowerCase().trim().replace(/[-.\s]/g,'');
 const ranking=['fit','mix','cpu','low','context'];
 let list=models.filter(m=>(task==='All'||m.task===task)&&(m.name+' '+m.id).toLowerCase().replace(/[-.\s]/g,'').includes(query)).map(m=>({m,r:calc.memory(m,cfg)}));
 const total=list.length, fits=list.filter(x=>x.r.status==='fit').length;
 if($('only').checked)list=list.filter(x=>x.r.status==='fit');
 const sort=$('sort').value;
 list.sort(({m:a,r:x},{m:b,r:y})=>sort==='az'?a.name.localeCompare(b.name):sort==='low'?x.total-y.total:sort==='high'?y.total-x.total:ranking.indexOf(x.status)-ranking.indexOf(y.status));
 $('count').textContent=list.length;
 $('fits').textContent=cfg.vram?('Models that fit '+fits+' of '+total):'OS reserve · 4 GiB';
 $('cards').innerHTML=list.map(({m,r})=>`<article class="card">
 <div class="modelTop">${logo(m)}<div><h3><button data-open="${models.indexOf(m)}">${m.name}</button></h3><p>${m.task} <span>·</span> ${cfg.quant}</p></div></div>
 ${star(m)}${usage(r)}<div class="bottom">${status(r)}<span>${gb(r.weight)} GGUF</span></div></article>`).join('')||`<div class="empty"><h3>No matching models</h3><p>${!fits&&$('only').checked?'Try a shorter context or allow mixed GPU and CPU results.':'Check the model name or select a different task.'}</p><button id="emptyReset" class="dark">Reset filters</button></div>`;
 if($('emptyReset'))$('emptyReset').onclick=()=>{$('search').value='';$('only').checked=false;document.querySelector('[data-task="All"]').click()};
 updateSaved();
}
function renderMem(){
 const m=models[$('model').value],custom=$('customWeight').checked;
 $('customFile').hidden=!custom;$('quant').disabled=custom;
 const w=custom?number('weight',2048):undefined;
 $('modelInfo').innerHTML=`<div class="mtitle">${logo(m)}<b>${m.name}</b>${star(m)}</div><p class="note">${m.layers} layers · ${m.heads} KV heads · head size ${m.dim}. Context up to ${tokens(m.ctx)}.</p>${sources(m)}`;
 $('budget').innerHTML=custom&&!w?'<h2>Check the file size</h2><p>Enter a number between 0.001 and 2,048 GiB.</p>':report(m,calc.memory(m,cfg,w));
 updateSaved()
}
if($('gpu')){
 const params=new URLSearchParams(location.hash.slice(1));
 for(let k in options){
   const selected=options[k].map(a=>Array.isArray(a)?a[0]:a).find(v=>String(v)===params.get(k));
   if(selected!==undefined)cfg[k]=selected;
   opt(k,options[k],cfg[k]);
   $(k).onchange=()=>{
     cfg[k]=typeof defaults[k]==='number'?Number($(k).value):$(k).value;
     refresh();
   }
 }
 const refresh=(persist=true)=>{
  derive();
  if(persist)save('config',cfg);
  if($('model')){
   if(persist&&location.protocol!=='file:')history.replaceState(null,'',linkModel(models[$('model').value]));
   renderMem();
  }else{
   if(persist&&location.protocol!=='file:')history.replaceState(null,'','#'+new URLSearchParams(Object.keys(defaults).map(k=>[k,cfg[k]])));
   $('only').disabled=!cfg.vram;
   if(!cfg.vram)$('only').checked=false;
   drawCatalog();
  }
 };
 $('advanced').onclick=()=>{$('extra').hidden=!$('extra').hidden;$('advanced').setAttribute('aria-expanded',!$('extra').hidden)};
 $('defaults').onclick=()=>{Object.assign(cfg,defaults);for(const k in defaults)$(k).value=cfg[k];if($('customWeight'))$('customWeight').checked=false;refresh();toast('Default settings restored')};
 if($('model')){
  let at=models.findIndex(m=>m.id===params.get('model'));
  opt('model',models.map((m,i)=>[i,m.name]),Math.max(at,0));
  $('model').onchange=()=>{$('customWeight').checked=false;refresh()};
  addEventListener('hashchange',()=>{if(location.hash.startsWith('#model=')) location.reload()});
  $('weight').oninput=renderMem;$('customWeight').onchange=renderMem;
 }else{
  if(params.get('fit')==='yes'){$('only').checked=true; requestAnimationFrame(()=>$('results').scrollIntoView({block:'start'}))}
  $('search').oninput=drawCatalog;
  $('sort').onchange=$('only').onchange=drawCatalog;
  document.querySelectorAll('[data-task]').forEach(b=>b.onclick=()=>{
    task=b.dataset.task;
    document.querySelectorAll('[data-task]').forEach(v=>v.setAttribute('aria-pressed',v===b));drawCatalog()
  });
  const switchView=list=>{
   $('cards').classList.toggle('asList',list);$('grid').setAttribute('aria-pressed',!list);$('list').setAttribute('aria-pressed',list);
  }
  switchView(read('list',false));
  for(const mode of ['grid','list'])$(mode).onclick=()=>{switchView(mode==='list');save('list',mode==='list')};
 }
 refresh(false)
}
if($('speedResult')){
 function drawSpeed(){
  let time=$('mode').value==='time';
  $('times').hidden=!time;
  $('before').previousElementSibling.textContent=time?'Time before, s':'Before, tok/s';
  $('after').previousElementSibling.textContent=time?'Time after, s':'After, tok/s';
  let a=number('before',1e6),b=number('after',1e6),n=number('len',1e7,true);
  if(time){a=number('n1',1e7,true)/a;b=number('n2',1e7,true)/b}
  if(!a||!b||!n){$('speedResult').innerHTML='<h2>Enter two readings</h2><p>Speed or time must be between 0.001 and 1,000,000. Enter a whole number from 1 to 10,000,000 for the token count.</p>';return}
  const {pct:change,ta,tb,delta}=calc.speed(a,b,n);
  const pretty=v=>v!==0&&Math.abs(v)<.01?'≈ 0':fmt(v);
  $('speedResult').innerHTML=`<h2>Change in speed</h2><div class="big ${change<0?'negative':''}">${change>0?'+':''}${pretty(change)}%</div>${[a,b].map((x,i)=>`<div class="scale"><span>${i?'After':'Before'}</span><b>${pretty(x)} tok/s</b></div><div class="stripe"><i class="c${i}" data-meter="${pct(x,Math.max(a,b))}%"></i></div>`).join('')}
  <div class="advice">${tokens(n)} · ${pretty(tb)} s vs. ${pretty(ta)} s</div>
  <p class="note">${delta===0?'Response time is unchanged.':(delta>0?'Extra time: ':'Time saved: ')+pretty(Math.abs(delta))+' s at a constant speed.'}</p>`
  paintWidths();
 }
 for(const id of ['before','after','n1','n2','len'])$(id).oninput=()=>{$('illustration').textContent='Your data';drawSpeed()};
 $('mode').onchange=()=>{
  const time=$('mode').value==='time';
  for(let i=0;i<2;i++){
   let k=['before','after'][i],n='n'+(i+1),v=number(k,1e6);
   if(time&&(!number(n,1e7,true)))$(n).value=500;
   $(k).value=v&&number(n,1e7,true)?String(+(Number($(n).value)/v).toFixed(6)):''
  }
  drawSpeed();
 };
 $('clear').onclick=()=>{for(const k of ['before','after','n1','n2'])$(k).value='';$('len').value=500;$('illustration').textContent='Enter readings';drawSpeed();$('before').focus()};
 drawSpeed()
}
document.querySelectorAll('pre').forEach(pre=>{
 let code=pre.textContent;
 const button=document.createElement('button');button.className='square';button.innerHTML=icon('copy');button.setAttribute('aria-label','Copy command');button.title='Copy command';
 button.onclick=async()=>{try{await navigator.clipboard.writeText(code);toast('Command copied')}catch{let range=new Range();range.selectNodeContents(pre.firstChild);let sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);toast('Press Ctrl+C to copy')}};
 pre.append(button)
});

const localeLink=document.getElementById('switchLanguage');
if(localeLink){
 const mirror=()=>{localeLink.hash=location.hash};
 mirror();
 localeLink.addEventListener('pointerdown',mirror);
 localeLink.addEventListener('click',mirror);
 window.addEventListener('hashchange',mirror);
}
