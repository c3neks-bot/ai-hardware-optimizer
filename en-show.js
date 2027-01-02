'use strict';
(()=>{
 const art=$('art'),stopList=[4,6,8,12,16,24,32,48],contexts=[1024,2048,4096,8192,16384,32768];
 let size=stopList.includes(cfg.vram)?cfg.vram:8;
 if(cfg.vram&&!stopList.includes(cfg.vram)){size=cfg.vram;stopList.push(size);stopList.sort((a,b)=>a-b)}
 const originalGpu=cfg.gpu,originalVram=cfg.vram;
 const taskCfg={...defaults,ram:cfg.ram};
 const notes=[
 ['Cooling','A hot chip may reduce its clock speed. If long replies slow down, compare temperatures at the start and end of the run.'],
 ['VRAM','The chips around the GPU hold weights and cache. When space runs out, part of the model may need to sit in system RAM.'],
 ['Graphics processor','The GPU runs many operations in parallel. Two cards with the same VRAM can generate text at different speeds.']
 ];
 function close(){document.querySelectorAll('.spot').forEach(b=>b.setAttribute('aria-expanded','false'));$('callout').hidden=true}
 document.querySelectorAll('.spot').forEach(b=>b.onclick=e=>{
   e.stopPropagation();
   let active=b.getAttribute('aria-expanded')==='true';close();if(active)return;
   const [title,body]=notes[b.dataset.part];$('partTitle').textContent=title;$('partText').textContent=body;
   $('callout').hidden=false;b.setAttribute('aria-expanded','true')
 });
 $('closePart').onclick=close;
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 document.addEventListener('click',e=>{if(!e.target.closest('.spot,#callout'))close()});
 const motion=matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
 function animate(){
   if(!motion.matches||innerWidth<701)return;
   let shift=Math.min(1,Math.max(0,scrollY/art.offsetHeight));
   art.style.setProperty('--drift',shift*38+'px');
   art.style.setProperty('--rot',shift*-6+'deg');
 }
 let ready=true;
 addEventListener('scroll',()=>{if(ready){ready=false;requestAnimationFrame(()=>{animate();ready=true})}},{passive:true});
 art.addEventListener('pointermove',e=>{
  if(!motion.matches||innerWidth<701)return;
  const r=art.getBoundingClientRect();
  art.style.setProperty('--mx',((e.clientX-r.x)/r.width-.5)*14+'px');
  art.style.setProperty('--my',((e.clientY-r.y)/r.height-.5)*10+'px');
 });
 art.addEventListener('pointerleave',()=>{art.style.setProperty('--mx','0px');art.style.setProperty('--my','0px')});
 const stops=$('stops');
 stops.innerHTML=stopList.map(n=>`<button aria-label="${n} GiB" aria-pressed="false" data-size="${n}"><i></i>${n}</button>`).join('');
 stops.addEventListener('click',e=>{let b=e.target.closest('button');if(b){size=+b.dataset.size;render()}});
 function pageLink(base,more={}){
  const p=new URLSearchParams({...taskCfg,...more});p.delete('vram');return './en-'+base+'.html#'+p
 }
 const level=$('lengthBar');
 const smallGrid=$('matrix');
 smallGrid.innerHTML='<i></i>'.repeat(100);
 function demo(){
   const ctx=contexts[Number(level.value)],r=calc.memory(models[0],{...taskCfg,ctx});
   level.style.setProperty('--percent',20*Number(level.value)+'%');
   level.setAttribute('aria-valuetext',tokens(ctx));
   $('ctxValue').textContent=tokens(ctx);
   $('howMuch').textContent=fmt(r.total);$('from').textContent='/ '+gb(size);
   $('verdict').textContent=r.remaining>=0?'Free '+gb(r.remaining):'Short by '+gb(-r.remaining);
   $('verdict').classList.toggle('warning',r.remaining<0);
   const rows=[['Model weights',r.weight],['Conversation cache',r.cache],['Runtime buffer',r.buffer],['App reserve',r.reserve]];
   const denom=Math.max(size,r.total);
   let acc=0;
   const thresholds=rows.map(([,a])=>Math.round((acc+=a)/denom*100));
   [...smallGrid.children].forEach((el,i)=>{const k=thresholds.findIndex(t=>i<t);el.className=k<0?'blank':'c'+k});
   $('key').innerHTML=rows.map(([title,n],k)=>`<div><dt><i class="dot c${k}"></i>${title}</dt><dd>${gb(n)}</dd></div>`).join('');
   $('changeExample').href=pageLink('vram',{model:models[0].id,ctx});
   level.setAttribute('aria-describedby','verdict');
 }
 level.oninput=render;
 function render(){
   const gpu=size===originalVram?originalGpu:'\u0414\u0440\u0443\u0433\u0430\u044f \u043a\u0430\u0440\u0442\u0430-'+size;
   Object.assign(taskCfg,{gpu,vram:size,ctx:contexts[Number(level.value)]});
   $('artLabel').textContent=String(size).padStart(2,'0')+' GiB';
   $('sizeVal').textContent=gb(size);
   [...stops.children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.size===size));
   const fits=models.map(m=>[m,calc.memory(m,taskCfg)]).filter(([,r])=>r.status==='fit');
   $('howMany').textContent=fits.length+' of '+models.length;
   $('goFit').href=pageLink('models',{fit:fits.length?'yes':'no'});
   $('goFit').setAttribute('aria-label','Show models that fit, '+fits.length+' of '+models.length);
   $('whyCount').textContent='Models that fit';
   $('toCatalog').href=$('allModels').href=pageLink('models');
   document.querySelector('#nav a').href=pageLink('models');
   $('pickContext').textContent=gb(size)+' VRAM · context '+tokens(taskCfg.ctx)+' · Q4_K_M · 1.5 GiB for the runtime and other apps.';
   const shortlist=[];
   for(const [m,r] of fits){if(!shortlist.some(([a])=>a.task===m.task))shortlist.push([m,r])}
   $('choices').innerHTML=shortlist.map(([m,r])=>`<a href="${pageLink('vram',{model:m.id})}">${logo(m)}<b>${m.name}</b><span>${m.task}</span><i><u data-meter="${pct(r.total,size)}%"></u></i><strong>${gb(r.total)}</strong>${icon('tune')}</a>`).join('')||'<p>Reduce the reserve or select more VRAM.</p>';
   paintWidths();demo()
 }
 render();animate();
})();
