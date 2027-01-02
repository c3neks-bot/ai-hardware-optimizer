(()=>{
'use strict';
const by=k=>document.getElementById('lmc-'+k);
const ru=document.documentElement.lang==='ru';
const t=(a,b)=>ru?a:b;
const keys=['lm','gpu','quant','reserve'];
const ctxs=[4096,8192,16384,32768];
const fmt=n=>n.toFixed(2).replace('.',ru?',':'.');
const copy=by('copy'),link=by('link');
function compute(m,quant,vram,reserve){
 const cfg={quant,vram,reserve,ram:32,buffer:0.5};
 return ctxs.map(ctx=>['F16','Q8_0'].map(kv=>{
  if(ctx>m.ctx)return null;
  const r=calc.memory(m,{...cfg,kv,ctx});
  return {total:r.total,remaining:r.remaining,fit:r.remaining>=0};
 }));
}
function paint(){
 const m=models.find(x=>x.id===by('lm').value);
 const rows=compute(m,by('quant').value,Number(by('gpu').value),Number(by('reserve').value));
 rows.forEach((row,i)=>row.forEach((r,j)=>{
  const cell=by('n'+i+j);
  cell.className=!r?'na':r.fit?'yes':'no';
  by('v'+i+j).textContent=r?fmt(r.total):'—';
  by('d'+i+j).textContent=!r?t('Вне окна','Over limit'):
   (r.fit?t('Запас ','Free '):t('Не хватает ','Short '))+(Math.abs(r.remaining)<0.005&&r.remaining!==0?'< '+fmt(0.01):fmt(Math.abs(r.remaining)));
 }));
 const longest=[0,1].map(j=>{
  const good=ctxs.filter((_,i)=>rows[i][j]?.fit);
  return good.length?good[good.length-1]/1024+'K':t('нет','none');
 });
 by('summary').textContent=t('Самое длинное окно из таблицы, которое укладывается в бюджет памяти','Longest context within budget in this table')+' · F16 — '+longest[0]+' · Q8_0 — '+longest[1];
 const url=new URL(location.href);
 url.hash=new URLSearchParams(keys.map(k=>[k,by(k).value])).toString();
 link.value=url.href;
 const alt=document.getElementById('switchLanguage');
 if(alt)alt.hash=url.hash;
 link.hidden=true;
 by('status').textContent='';
}
function init(){
 const p=new URLSearchParams(location.hash.slice(1));
 const ok=keys.every(k=>p.getAll(k).length===1&&Array.from(by(k).options).some(o=>o.value===p.get(k)));
 for(const k of keys){
  const el=by(k);
  if(ok)el.value=p.get(k);else el.selectedIndex=Array.from(el.options).findIndex(o=>o.defaultSelected);
 }
 paint();
 by('tool').hidden=false;
 if(ok)document.getElementById('compare').scrollIntoView();
}
for(const k of keys)by(k).addEventListener('change',paint);
const language=document.getElementById('switchLanguage');
if(language){
 const transfer=()=>{language.hash=new URL(link.value).hash};
 language.addEventListener('pointerdown',transfer);
 language.addEventListener('click',transfer);
}
copy.addEventListener('click',async()=>{
 const href=link.value;
 try{
  await navigator.clipboard.writeText(href);
  if(href===link.value)by('status').textContent=t('Ссылка скопирована','Link copied');
 }catch{
  if(href===link.value){
   link.hidden=false;link.select();
   by('status').textContent=t('Скопируйте выделенную ссылку','Copy the selected link');
  }
 }
});
window.addEventListener('hashchange',init);
init();
})();
