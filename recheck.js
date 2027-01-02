'use strict';
(function(){
  function compare(values){
    if(values.length!==6)return null;
    const rates=values.map(v=>{
      const text=String(v).trim();
      if(!/^\d{1,5}([.,]\d{1,6})?$/.test(text))return NaN;
      return Number(text.replace(',','.'));
    });
    if(!rates.every(r=>r>=0.01&&r<=10000))return null;
    const [a,b,c]=rates.slice(0,3).sort((x,y)=>x-y);
    const [x,y,z]=rates.slice(3).sort((x,y)=>x-y);
    return {before:b,after:y,delta:(y/b-1)*100,seconds:1000/y-1000/b,
      overlap:c>=x&&z>=a,noisy:c/a>1.12||z/x>1.12};
  }
  if(typeof module!=='undefined'&&module.exports){module.exports=compare;return;}
  const inputs=Array.from(document.querySelectorAll('[data-series]')).sort((a,b)=>Number(a.dataset.series)-Number(b.dataset.series));
  const text=(id,s)=>{document.getElementById(id).textContent=s;};
  const fmt=n=>Math.abs(n)<0.005&&n!==0?'менее 0,01':Math.abs(n).toLocaleString('ru-RU',{maximumFractionDigits:2});
  function recalc(){
    const r=compare(inputs.map(input=>input.value));
    if(!r){text('rateDiff','Заполните шесть полей скоростями от 0,01 до 10 000 ток/с.');text('rateNote','');return;}
    const change=r.delta===0?'одинаковые медианы':(r.delta>0?'рост на ':'снижение на ')+fmt(r.delta)+'%';
    const time=r.seconds===0?'':'. На 1 000 токенов '+(r.seconds>0?'дольше':'быстрее')+' на '+fmt(r.seconds)+' с';
    text('rateDiff',fmt(r.before)+' → '+fmt(r.after)+' ток/с, '+change+time+'.');
    text('rateNote',r.noisy?'Разброс внутри серии превышает 12%. Освободите ресурсы и повторите обе серии.':
      r.overlap?'Диапазоны пересекаются. Проведите ещё две серии перед выводами.':
      'Диапазоны не пересекаются. Повторите тест с тем же профилем. Причину изменения скорости эти цифры не показывают.');
  }
  inputs.forEach(i=>i.addEventListener('input',()=>{text('rateSource','Ваши значения');recalc();}));
  document.querySelectorAll('[data-triplets]').forEach(button=>button.addEventListener('click',()=>{
    const values=button.dataset.triplets.split('/');
    inputs.forEach((i,k)=>{i.value=values[k]||'';});
    text('rateSource',values.length===6?'Пример из двух серий без обновления · '+button.textContent:'Ваши значения');
    recalc();
    if(values.length!==6)inputs[0].focus();
  }));
  recalc();
})();

