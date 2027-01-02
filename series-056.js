'use strict';
(()=>{
 const en=document.documentElement.lang==='en';
 const t=(ru,english)=>en?english:ru;
 const get=k=>document.getElementById(k);
 const fmt=(x,d=4)=>x.toLocaleString(en?'en-US':'ru-RU',{maximumFractionDigits:d});
 const unit=t(' ток/с',' tok/s');
 function stats(raw){
  if(raw.length>65536)return null;
  const json=raw.trimStart().startsWith('{');
  let numbers;
  if(json){
   const lines=raw.split(/[\r\n]+/).map(x=>x.trim()).filter(Boolean);
   if(lines.length<3||lines.length>30)return null;
   try{
    numbers=lines.map(line=>{
     if(!line.startsWith('{'))return NaN;
     const obj=JSON.parse(line);
     if(obj.done!==undefined&&obj.done!==true)return NaN;
     const {eval_duration:ns,eval_count:n}=obj;
     if(!Number.isSafeInteger(ns)||!Number.isSafeInteger(n)||ns<=0||n<=0)return NaN;
     return n*1e9/ns;
    });
   }catch{return null;}
  }else{
   if(raw.length>2048)return null;
   const fields=raw.trim().split(/[;\s]+/);
   if(fields.length<3||fields.length>30)return null;
   numbers=fields.map(v=>/^\d{1,7}(?:[.,]\d{1,3})?$/.test(v)?Number(v.replace(',','.')):NaN);
  }
  if(!numbers.every(n=>n>=.001&&n<=1000000))return null;
  numbers.sort((a,b)=>a-b);
  const n=numbers.length;
  return {json,lo:numbers[0],hi:numbers[n-1],mid:(numbers[(n-1)>>1]+numbers[n>>1])/2,n};
 }
 function rate(id){
  const input=get(id),r=stats(input.value);
  input.setAttribute('aria-invalid',String(!r&&input.value.trim()!==''));
  get(id+'Summary').textContent=r?t('Медиана ','Median ')+fmt(r.mid)+unit+' · '+fmt(r.lo)+'–'+fmt(r.hi)+' · n = '+r.n+(r.json?' · JSON':''):
     input.value.trimStart().startsWith('{')?t('Нужны 3–30 итоговых строк JSON. Проверьте eval_count и eval_duration.','Use 3–30 final JSON lines. Check eval_count and eval_duration.'):t('Введите от 3 до 30 скоростей.','Enter 3 to 30 rates.');
  return r;
 }
 function draw(){
  const batch=get('seriesBatch'),qty=get('seriesCount');
  const validCount=/^[1-9]\d{0,3}$/.test(qty.value.trim())&&Number(qty.value)<=1000;
  qty.setAttribute('aria-invalid',String(!validCount));
  batch.textContent=validCount?'':t('Укажите от 1 до 1000 ответов.','Choose 1 to 1,000 replies.');
  const a=rate('seriesA'),b=rate('seriesB');
  const n=get('seriesLength').value.trim();
  const ok=/^[1-9]\d{0,7}$/.test(n)&&Number(n)<=10000000;
  get('seriesLength').setAttribute('aria-invalid',String(!ok));
  const headline=get('seriesResult'),hint=get('seriesHint');
  if(!a||!b||!ok){
   headline.textContent='';
   hint.textContent=ok?t('Заполните обе серии. В каждом поле используйте один формат.','Enter both sets. Use one format per field.'):t('Укажите от 1 до 10 000 000 токенов.','Enter 1 to 10,000,000 tokens.');
   return;
  }
  const diff=100*(b.mid/a.mid-1);
  const pct=diff!==0&&Math.abs(diff)<.01?(diff>0?'+<0.01':'−<0.01').replace('.',en?'.':','):(diff>0?'+':'')+fmt(diff,2);
  const seconds=val=>val<.01?t('<0,01 с','<0.01 s'):fmt(val,2)+t(' с',' s');
  headline.textContent=pct+'%  ·  '+seconds(n/a.mid)+' → '+seconds(n/b.mid);
  if(validCount){
    const duration=value=>{
      if(value<59.995)return seconds(value);
      const ticks=Math.round(value*100),minutes=Math.floor(ticks/6000);
      return [minutes>=60?fmt(Math.floor(minutes/60))+t(' ч',' h'):'',
        minutes%60?(minutes%60)+t(' мин',' min'):'',
        ticks%6000?seconds(ticks%6000/100):''].filter(Boolean).join(' ');
    };
    const tokens=Number(qty.value)*Number(n),first=tokens/a.mid,last=tokens/b.mid;
    const delta=first===last?t('Без изменений','No change'):
      (last<first?t('Экономия ','Save '):t('Дольше на ','Extra '))+duration(Math.abs(last-first));
    batch.textContent=t('Всего за серию · ','Total time · ')+duration(first)+' → '+duration(last)+' · '+delta;
  }
  hint.textContent=(a.hi>=b.lo&&b.hi>=a.lo)?
   t('Диапазоны пересекаются. Повторите серии в обратном порядке, чтобы проверить разницу.','The ranges overlap. Repeat the sets in reverse order to check the difference.'):
   t('Диапазоны не пересекаются. Сравните ещё раз при той же нагрузке на видеокарту.','The ranges do not overlap. Recheck under the same GPU load.');
 }
 for(const k of ['seriesA','seriesB','seriesLength','seriesCount'])get(k).addEventListener('input',()=>{
   get('seriesSource').textContent=t('Расчёт по полям','Using current inputs');draw();
 });
 get('seriesJson').addEventListener('click',()=>{
   const sample=values=>values.map(n=>JSON.stringify({eval_count:n,eval_duration:2000000000})).join('\n');
   get('seriesA').value=sample([58,60,62]);
   get('seriesB').value=sample([70,72,74]);
   for(const k of ['seriesLength','seriesCount'])get(k).value=get(k).defaultValue;
   get('seriesSource').textContent=t('Пример из API Ollama','Ollama API example');
   draw();
 });
 window.addEventListener('pagehide',()=>{
   for(const k of ['seriesA','seriesB'])if(get(k).value.includes('{'))get(k).value='';
   draw();
 });
 get('seriesReset').addEventListener('click',()=>{
   for(const k of ['seriesA','seriesB'])get(k).value='';
   get('seriesLength').value='500';get('seriesCount').value='30';get('seriesSource').textContent='';draw();get('seriesA').focus();
 });
 get('seriesDemo').addEventListener('click',()=>{
   for(const k of ['seriesA','seriesB','seriesLength','seriesCount'])get(k).value=get(k).defaultValue;
   get('seriesSource').textContent=t('Учебный пример','Example data');draw();
 });
 draw();
})();
