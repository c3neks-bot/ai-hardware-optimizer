'use strict';
(()=>{
 const en=document.documentElement.lang==='en';
 const t=(ru,english)=>en?english:ru;
 const get=k=>document.getElementById(k);
 const fmt=(x,d=4)=>x.toLocaleString(en?'en-US':'ru-RU',{maximumFractionDigits:d});
 const unit=t(' ток/с',' tok/s');
 function stats(raw){
  if(raw.length>2048)return null;
  const fields=raw.trim().split(/[;\s]+/);
  if(fields.length<3||fields.length>30)return null;
  const numbers=fields.map(v=>/^\d{1,7}(?:[.,]\d{1,3})?$/.test(v)?Number(v.replace(',','.')):NaN);
  if(!numbers.every(n=>n>=.001&&n<=1000000))return null;
  numbers.sort((a,b)=>a-b);
  const n=numbers.length;
  return {lo:numbers[0],hi:numbers[n-1],mid:(numbers[(n-1)>>1]+numbers[n>>1])/2,n};
 }
 function rate(id){
  const input=get(id),r=stats(input.value);
  input.setAttribute('aria-invalid',String(!r&&input.value.trim()!==''));
  get(id+'Summary').textContent=r?t('Медиана ','Median ')+fmt(r.mid)+unit+' · '+fmt(r.lo)+'–'+fmt(r.hi)+' · n = '+r.n:
     t('Введите от 3 до 30 скоростей.','Enter 3 to 30 rates.');
  return r;
 }
 function draw(){
  const a=rate('seriesA'),b=rate('seriesB');
  const n=get('seriesLength').value.trim();
  const ok=/^[1-9]\d{0,7}$/.test(n)&&Number(n)<=10000000;
  get('seriesLength').setAttribute('aria-invalid',String(!ok));
  const headline=get('seriesResult'),hint=get('seriesHint');
  if(!a||!b||!ok){
   headline.textContent='';
   hint.textContent=ok?t('Нужны обе серии. Разделяйте замеры пробелами или переносами строк.','Enter both sets, separated by spaces or line breaks.'):t('Укажите от 1 до 10 000 000 токенов.','Enter 1 to 10,000,000 tokens.');
   return;
  }
  const diff=100*(b.mid/a.mid-1);
  const pct=diff!==0&&Math.abs(diff)<.01?(diff>0?'+<0.01':'−<0.01').replace('.',en?'.':','):(diff>0?'+':'')+fmt(diff,2);
  const seconds=val=>val<.01?t('<0,01 с','<0.01 s'):fmt(val,2)+t(' с',' s');
  headline.textContent=pct+'%  ·  '+seconds(n/a.mid)+' → '+seconds(n/b.mid);
  hint.textContent=(a.hi>=b.lo&&b.hi>=a.lo)?
   t('Диапазоны пересекаются. Повторите серии в обратном порядке, чтобы проверить разницу.','The ranges overlap. Repeat the sets in reverse order to check the difference.'):
   t('Диапазоны не пересекаются. Сравните ещё раз при той же нагрузке на видеокарту.','The ranges do not overlap. Recheck under the same GPU load.');
 }
 for(const k of ['seriesA','seriesB','seriesLength'])get(k).addEventListener('input',()=>{
   get('seriesSource').textContent=t('Расчёт по полям','Using current inputs');draw();
 });
 get('seriesReset').addEventListener('click',()=>{
   for(const k of ['seriesA','seriesB'])get(k).value='';
   get('seriesLength').value='500';get('seriesSource').textContent='';draw();get('seriesA').focus();
 });
 get('seriesDemo').addEventListener('click',()=>{
   for(const k of ['seriesA','seriesB','seriesLength'])get(k).value=get(k).defaultValue;
   get('seriesSource').textContent=t('Учебный пример','Example data');draw();
 });
 draw();
})();
