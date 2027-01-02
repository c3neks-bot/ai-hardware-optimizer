'use strict';
(()=>{
 const en=document.documentElement.lang==='en', t=(ru,eng)=>en?eng:ru;
 const params=c=>new URLSearchParams(Object.keys(defaults).map(k=>[k,c[k]]));
 const detail=(m,c)=>'./'+(en?'en-':'')+'vram.html#'+params(c)+'&model='+encodeURIComponent(m.id);
 const size=m=>{const [,n,s]=m.name.match(/([\d.]+)([BM])$/);return Number(n)*(s==='B'?1000:1)};
 const bySize=(a,b)=>size(b.m)-size(a.m)||Number(b.m.task===t('Универсальная','General'))-Number(a.m.task===t('Универсальная','General'))||b.r.remaining-a.r.remaining;
 const fits=(m,c,r)=>c.ctx<=m.ctx&&r.remaining>=0&&r.status===(c.vram?'fit':'cpu');
 const spare=x=>x.r.remaining>=.5;
 const path=(c)=>c.quant+' · '+tokens(c.ctx)+' · KV '+c.kv;
 function draw(){
  const box=$('advice'),clean=s=>s.toLowerCase().trim().replace(/[-.\s]/g,'');
  const list=models.filter(m=>(task===t('Все','All')||m.task===task)&&clean(m.name+' '+m.id).includes(clean($('search').value)));
  box.hidden=!list.length;
  if(box.hidden){box.replaceChildren();return}
  function rank(c){
   return list.map(m=>({m,c,r:calc.memory(m,c)})).filter(({m,r})=>fits(m,c,r)).sort((a,b)=>Number(spare(b))-Number(spare(a))||bySize(a,b));
  }
  let choices=rank(cfg),changed=!choices.length;
  if(changed){
   // Keep the requested context whenever possible. Never reduce reserved memory.
   for(const [ctx] of [...options.ctx].reverse()){
    if(ctx>cfg.ctx)continue;
    for(const quant of options.quant.slice(0,options.quant.indexOf(cfg.quant)+1).reverse()){
     choices=rank({...cfg,ctx,quant});
     if(choices.length)break;
    }
    if(choices.length)break;
   }
  }
  if(!choices.length){
   // A split load is a separate option, never counted as a full GPU fit.
   const mix=cfg.vram&&!$('only').checked&&list.map(m=>({m,r:calc.memory(m,cfg)}))
    .filter(x=>x.r.status==='mix').sort((a,b)=>a.r.needRam-b.r.needRam)[0];
   if(mix){
    const {m,r}=mix;
    box.innerHTML='<div><span class="fitTag">'+t('Часть слоёв на CPU','Partial CPU offload')+'</span><h2>'+m.name+'</h2><strong>'+path(cfg)+'</strong><p>'+t('Для полной загрузки не хватает ','A full GPU load needs ')+gb(-r.remaining)+t(' видеопамяти. Перенос части слоёв на CPU может замедлить ответы.',' more VRAM. Running some layers on CPU can slow replies.')+'</p></div>'+
      '<div><span class="fitTag">'+t('Минимум ОЗУ по оценке','Estimated RAM minimum')+'</span><b class="fitNum">'+gb(Math.ceil(r.needRam*100)/100)+'</b><p>'+t('С учётом 4 ГиБ для системы. Движку может потребоваться больше.','Includes 4 GiB for the OS. Your engine may need more.')+'</p></div>'+
      '<div class="fitActs"><a class="fitMain" href="'+detail(m,cfg)+'">'+t('Проверить расчёт','Inspect settings')+' ↗</a><a href="'+(en?'./en-':'./')+'qwen3-14b-rtx-4060.html">'+t('Пример с Qwen3 14B','Qwen3 14B example')+'</a></div>';
    return;
   }
   box.textContent=cfg.vram?t('Даже при 512 токенах подходящие модели целиком в видеопамять не помещаются. Проверьте резерв, выберите другую задачу или попробуйте режим CPU.','No full GPU fit even at 512 tokens. Check your reserve, change the task or try CPU only.'):t('После резерва в 4 ГиБ для системы оперативной памяти недостаточно. Попробуйте другую модель или увеличьте объём ОЗУ.','No match after reserving 4 GiB for the system. Try a smaller model or more RAM.');
   return;
  }
  const first=choices[0],{m,c,r}=first;
  const light=choices.filter(x=>x.r.total<r.total-.5).sort((a,b)=>b.r.total-a.r.total)[0];
  const title=changed?t('Вариант с другими настройками','Alternative settings'):t('С чего начать','Start here');
  const why=spare(first)?t('Самая крупная по числу параметров из найденных моделей с запасом от 0,5 ГиБ.','Largest parameter count among matches with at least 0.5 GiB to spare.'):t('Запас меньше 0,5 ГиБ. При запуске памяти может не хватить.','Less than 0.5 GiB left. Loading may fail.');
  const more=light?'<a href="'+detail(light.m,c)+'">'+t('Легче','Lighter')+' · '+light.m.name+' (−'+gb(r.total-light.r.total)+')</a>':'';
  box.innerHTML='<div><span class="fitTag">'+title+' / '+(c.vram?'GPU':'CPU')+'</span><h2>'+m.name+'</h2><strong>'+path(c)+'</strong><p>'+(changed?t('С текущими настройками совпадений нет. Вариант откроется в калькуляторе. ','No match at your settings. Open the calculator to try this alternative. '):'')+why+'</p></div>'+
   '<div><span class="fitTag">'+t('Свободно после резервов','Estimated headroom')+'</span><b class="fitNum">'+gb(r.remaining)+'</b><p>'+gb(r.total)+' / '+gb(r.limit)+(c.vram?' VRAM':t(' ОЗУ после вычета 4 ГиБ',' RAM after 4 GiB set aside'))+'</p></div>'+
   '<div class="fitActs"><a class="fitMain" href="'+detail(m,c)+'">'+t('Проверить расчёт','Inspect settings')+' ↗</a><a href="https://huggingface.co/'+m.file+'/tree/main" rel="noreferrer">'+t('Файлы GGUF','GGUF files')+' ↗</a>'+more+'</div>';
 }
 if($('advice')){
  new MutationObserver(draw).observe($('cards'),{childList:true});
  draw();
 }
 if($('board')){
  function update(){
   const vram=Number($('boardRam').value);
   const c={...defaults,vram,gpu:$('board').dataset.gpu+'-'+vram,ctx:Number($('boardCtx').value),quant:$('boardQuant').value,kv:$('boardKv').value};
   const rows=models.map(m=>({m,r:calc.memory(m,c)})).filter(({m})=>c.ctx<=m.ctx).sort(bySize);
   const count=rows.filter(({m,r})=>fits(m,c,r)).length;
   $('boardCount').textContent=count+' of '+models.length+' fit in '+vram+' GiB';
   $('boardAll').href='./en-models.html#'+params(c)+'&fit=yes';
   $('boardRows').innerHTML=rows.filter(({m})=>$('board').dataset.picks.split('|').includes(m.name)).map(({m,r})=>{
    const yes=fits(m,c,r);
    return '<li><a href="'+detail(m,c)+'">'+m.name+' ↗</a><span>'+gb(r.total)+'</span><strong class="'+(yes?spare({r})?'room':'tight':'over')+'">'+gb(Math.abs(r.remaining))+(yes?' left':' over')+'</strong></li>';
   }).join('');
  }
  $('board').addEventListener('change',update);
  update();
  $('board').hidden=false;
 }
})();
