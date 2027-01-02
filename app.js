'use strict';
const $=id=>document.getElementById(id);
const fmt=(x,d=2)=>x.toLocaleString('ru-RU',{maximumFractionDigits:d});
const gb=x=>fmt(x)+' ГБ';
const tokens=n=>fmt(n)+' '+({one:'токен',few:'токена',many:'токенов'}[new Intl.PluralRules('ru').select(n)]||'токена');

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
 ...[2,3,4,5,6,8,10,11,12,16,20,22,24,32,40,48,64,80,96].map(n=>['Другая карта',n]),['Только CPU',0]];
const gpuItems=gpus.map(([name,n])=>[name+'-'+n,n?name+' · '+gb(n):name]);
const sizes=arr=>arr.map(n=>[n,gb(n)]);
const options={gpu:gpuItems,ram:sizes([4,8,12,16,24,32,48,64,96,128,192,256]),ctx:[512,1024,2048,4096,8192,16384,32768,65536,131072].map(n=>[n,fmt(n)+' ток.']),quant:['Q4_K_M','Q5_K_M','Q8_0'],kv:['F16','Q8_0'],reserve:sizes([0,.25,.5,1,1.5,2,3,4,6,8,10,12,16]),buffer:sizes([.25,.5,.75,1,1.5,2,3,4])};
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
  btn.setAttribute('aria-pressed',String(on));btn.setAttribute('aria-label',(on?'Убрать из избранного · ':'В избранное · ')+model.name);
  btn.title=btn.getAttribute('aria-label');
 });
}
function star(m){return `<button type="button" class="star square" data-star="${models.indexOf(m)}">${icon('bookmark')}</button>`}
function logo(m){return `<img class="provider" alt="" width="40" height="40" src="./${m.logo}.svg">`}
const names={fit:'Видеопамять',mix:'GPU + ОЗУ',cpu:'Только CPU',low:'Мало памяти',context:'Слишком длинный контекст'};
function status(r){return `<span class="state ${r.status}">${r.status==='fit'?icon('check'):''}${r.status==='fit'?'Входит в VRAM':names[r.status]}</span>`}
const pct=(x,y)=>Math.min(100,Math.max(0,100*x/y||0));
function usage(r){
 return `<div class="usage"><div class="scale"><span>${cfg.vram?'VRAM':'ОЗУ'} с запасом</span><b>${fmt(r.total)} <em>/ ${gb(r.limit)}</em></b></div><div class="meter" aria-hidden="true"><i class="${r.status}" data-meter="${pct(r.total,r.limit)}%"></i></div></div>`
}
const desc={qwen:'Текстовые задачи, диалог и пошаговое рассуждение.',deepseek:'Версия Distill на базе Qwen для разбора задач по шагам.',mistral:'Инструкции, переписка и работа с текстом.',huggingface:'Компактная модель для коротких запросов, в первую очередь на английском.',microsoft:'Математика, логика и работа с кодом.'};
function explain(m,r){
 if(r.status==='context')return 'Для этой архитектуры в каталоге указан предел '+fmt(m.ctx)+' токенов. Уменьшите контекст.';
 if(r.status==='low')return 'Не хватает даже суммарного бюджета памяти при выбранном запасе. Уменьшите контекст или выберите более компактный файл.';
 if(r.status==='mix')return 'Веса превышают доступный остаток VRAM на '+gb(-r.remaining)+'. Попробуйте частичную выгрузку на CPU. По этой оценке потребуется от '+gb(r.needRam)+' ОЗУ с учётом системы.';
 if(r.status==='cpu')return 'Оценка для запуска целиком на CPU с учётом 4 ГБ для системы составляет '+gb(r.needRam)+' ОЗУ. Скорость зависит от процессора и памяти.';
 return 'После всех резервов останется около '+gb(r.remaining)+' видеопамяти.'+(r.remaining<.5?' Запас небольшой. Попробуйте сократить контекст.':'');
}
function report(m,r){
 const amounts=[['Вес файла GGUF',r.weight],['KV-кэш · '+cfg.kv,r.cache],['Буфер движка',r.buffer],['Другие приложения',r.reserve]];
 const divisor=Math.max(r.limit,r.total);
 return `<div class="spread">${status(r)}<a class="method" href="./method.html">Как считаем</a></div>
 <div class="big">${fmt(r.total)} <small>/ ${gb(r.limit)}</small></div>
 <p class="note">${cfg.vram?'С учётом резерва VRAM':'Бюджет ОЗУ за вычетом 4 ГБ для системы'}</p>
 <div class="stack">${amounts.map(([,a],i)=>`<i class="c${i}" data-meter="${pct(a,divisor)}%"></i>`).join('')}</div>
 <dl>${amounts.map(([k,a],i)=>`<div><dt><i class="dot c${i}"></i>${k}</dt><dd>${gb(a)}</dd></div>`).join('')}</dl>
 <p class="advice">${explain(m,r)}</p>
 <p class="note">Предел по памяти ${cfg.vram?'на GPU':'на CPU'} при этих настройках — ${tokens(r.max)}. ${r.max?'Учитывайте и запрос, и ответ.':''}</p>`;
}
function sources(m){return `<div class="links"><a href="https://huggingface.co/${m.file}/tree/main" target="_blank" rel="noopener">Файлы GGUF</a><a href="https://huggingface.co/${m.id}/blob/main/config.json" target="_blank" rel="noopener">Архитектура</a></div>`}
let modalType='',returnSaved=false;
function modal(type,html){
 modalType=type;
 $('inside').innerHTML=html;updateSaved();
 if(!$('modal').open)$('modal').showModal();
 $('modal').scrollTop=0;$('dismiss').focus({preventScroll:true});
}
function favorites(){
 const chosen=models.filter(m=>starred.has(m.id));
 modal('favorites',`<h2 id="dialogTitle">Избранное</h2>${chosen.length?chosen.map(m=>`<div class="favrow"><button class="plain" data-open="${models.indexOf(m)}">${logo(m)}${m.name}</button>${star(m)}</div>`).join(''):'<p>Нажмите на закладку в карточке модели, чтобы вернуться к ней позже.</p><a class="dark" href="./models.html#results">Открыть каталог</a>'}`);
}
function details(m){
 returnSaved=$('modal').open&&modalType==='favorites';
 let r=calc.memory(m,cfg);
 modal('detail',`<div class="mtitle">${logo(m)}<h2 id="dialogTitle">${m.name}</h2>${star(m)}</div><p>${m.task==='Код'?'Помощь с написанием, разбором и исправлением кода.':desc[m.logo]}</p>
 <p class="note">${cfg.quant} · ${fmt(cfg.ctx)} ток. · ${gpuItems.find(g=>g[0]===cfg.gpu)[1]}</p>${report(m,r)}
 <div class="links"><a class="accent" href="${linkModel(m)}">Поменять настройки</a>${returnSaved?'<button class="quiet" id="backSaved">К избранному</button>':''}</div>${sources(m)}`)
}
function linkModel(m){
 let query=new URLSearchParams({model:m.id});
 for(let k in defaults)query.set(k,cfg[k]);
 return './vram.html#'+query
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
  if(!save('saved',[...starred]))toast('Избранное доступно только до закрытия страницы');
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
let task='Все';
function drawCatalog(){
 const query=$('search').value.toLowerCase().trim().replace(/[-.\s]/g,'');
 const ranking=['fit','mix','cpu','low','context'];
 let list=models.filter(m=>(task==='Все'||m.task===task)&&(m.name+' '+m.id).toLowerCase().replace(/[-.\s]/g,'').includes(query)).map(m=>({m,r:calc.memory(m,cfg)}));
 const total=list.length, fits=list.filter(x=>x.r.status==='fit').length;
 if($('only').checked)list=list.filter(x=>x.r.status==='fit');
 const sort=$('sort').value;
 list.sort(({m:a,r:x},{m:b,r:y})=>sort==='az'?a.name.localeCompare(b.name):sort==='low'?x.total-y.total:sort==='high'?y.total-x.total:ranking.indexOf(x.status)-ranking.indexOf(y.status));
 $('count').textContent=list.length;
 $('fits').textContent=cfg.vram?('В VRAM помещается '+fits+' из '+total):'Резерв для системы · 4 ГБ';
 $('cards').innerHTML=list.map(({m,r})=>`<article class="card">
 <div class="modelTop">${logo(m)}<div><h3><button data-open="${models.indexOf(m)}">${m.name}</button></h3><p>${m.task} <span>·</span> ${cfg.quant}</p></div></div>
 ${star(m)}${usage(r)}<div class="bottom">${status(r)}<span>${gb(r.weight)} GGUF</span></div></article>`).join('')||`<div class="empty"><h3>Подходящих моделей нет</h3><p>${!fits&&$('only').checked?'Попробуйте сократить контекст или показать смешанный режим.':'Проверьте название или выберите другую задачу.'}</p><button id="emptyReset" class="dark">Очистить фильтры</button></div>`;
 if($('emptyReset'))$('emptyReset').onclick=()=>{$('search').value='';$('only').checked=false;document.querySelector('[data-task="Все"]').click()};
 updateSaved();
}
function renderMem(){
 const m=models[$('model').value],custom=$('customWeight').checked;
 $('customFile').hidden=!custom;$('quant').disabled=custom;
 const w=custom?number('weight',2048):undefined;
 $('modelInfo').innerHTML=`<div class="mtitle">${logo(m)}<b>${m.name}</b>${star(m)}</div><p class="note">${m.layers} слоёв · ${m.heads} KV-голов · размер головы ${m.dim}. Контекст до ${tokens(m.ctx)}.</p>${sources(m)}`;
 $('budget').innerHTML=custom&&!w?'<h2>Проверьте размер</h2><p>Введите число от 0,001 до 2048 ГиБ.</p>':report(m,calc.memory(m,cfg,w));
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
 $('defaults').onclick=()=>{Object.assign(cfg,defaults);for(const k in defaults)$(k).value=cfg[k];if($('customWeight'))$('customWeight').checked=false;refresh();toast('Возвращены исходные настройки')};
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
  $('before').previousElementSibling.textContent=time?'Время до, с':'Было, ток/с';
  $('after').previousElementSibling.textContent=time?'Время после, с':'Стало, ток/с';
  let a=number('before',1e6),b=number('after',1e6),n=number('len',1e7,true);
  if(time){a=number('n1',1e7,true)/a;b=number('n2',1e7,true)/b}
  if(!a||!b||!n){$('speedResult').innerHTML='<h2>Нужны два замера</h2><p>Скорость или время — от 0,001 до 1 000 000. Количество токенов — целое от 1 до 10 000 000.</p>';return}
  const {pct:change,ta,tb,delta}=calc.speed(a,b,n);
  const pretty=v=>v!==0&&Math.abs(v)<.01?'≈ 0':fmt(v);
  $('speedResult').innerHTML=`<h2>Изменение скорости</h2><div class="big ${change<0?'negative':''}">${change>0?'+':''}${pretty(change)}%</div>${[a,b].map((x,i)=>`<div class="scale"><span>${i?'Стало':'Было'}</span><b>${pretty(x)} ток/с</b></div><div class="stripe"><i class="c${i}" data-meter="${pct(x,Math.max(a,b))}%"></i></div>`).join('')}
  <div class="advice">${tokens(n)} · ${pretty(tb)} с вместо прежних ${pretty(ta)} с</div>
  <p class="note">${delta===0?'Время ответа не изменилось.':(delta>0?'Дольше на ':'Быстрее на ')+pretty(Math.abs(delta))+' с при постоянной скорости.'}</p>`
  paintWidths();
 }
 for(const id of ['before','after','n1','n2','len'])$(id).oninput=()=>{$('illustration').textContent='Ваши данные';drawSpeed()};
 $('mode').onchange=()=>{
  const time=$('mode').value==='time';
  for(let i=0;i<2;i++){
   let k=['before','after'][i],n='n'+(i+1),v=number(k,1e6);
   if(time&&(!number(n,1e7,true)))$(n).value=500;
   $(k).value=v&&number(n,1e7,true)?String(+(Number($(n).value)/v).toFixed(6)):''
  }
  drawSpeed();
 };
 $('clear').onclick=()=>{for(const k of ['before','after','n1','n2'])$(k).value='';$('len').value=500;$('illustration').textContent='Введите замеры';drawSpeed();$('before').focus()};
 drawSpeed()
}
document.querySelectorAll('pre').forEach(pre=>{
 let code=pre.textContent;
 const button=document.createElement('button');button.className='square';button.innerHTML=icon('copy');button.setAttribute('aria-label','Скопировать команду');button.title='Скопировать команду';
 button.onclick=async()=>{try{await navigator.clipboard.writeText(code);toast('Команда скопирована')}catch{let range=new Range();range.selectNodeContents(pre.firstChild);let sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);toast('Нажмите Ctrl+C для копирования')}};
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
