'use strict';
(function(){
  function estimate(a,b,n,perDay){
    function read(s,whole,upper){
      s=String(s).trim();
      if(!(whole?/^\d{1,8}$/:/^\d{1,5}([.,]\d{1,6})?$/).test(s)) return NaN;
      const v=Number(s.replace(',','.'));
      return v>=(whole?1:0.01)&&v<=upper?v:NaN;
    }
    const before=read(a,false,10000),after=read(b,false,10000);
    const count=read(n,true,1000000),requests=read(perDay,true,10000);
    if(![before,after,count,requests].every(Number.isFinite))return null;
    const diff=count/before-count/after;
    return {diff,minutes:diff*requests*30/60,seconds:count/after};
  }
  if(typeof module!=='undefined'&&module.exports){module.exports=estimate;return;}
  const $=s=>document.getElementById(s);
  const fields=['oldTps','newTps','tokensOut','requestsDay'].map($);
  const fmt=v=>Math.abs(v)>0&&Math.abs(v)<0.01?'меньше 0,01':Math.abs(v).toLocaleString('ru-RU',{maximumFractionDigits:2});
  function draw(){
    const x=estimate(...fields.map(f=>f.value));
    if(!x){$('savedTime').textContent='Укажите скорость от 0,01 до 10 000 ток/с, длину от 1 до 1 000 000 токенов и от 1 до 10 000 ответов в день.';return;}
    const timing='После настройки один ответ займёт около '+fmt(x.seconds)+' с. ';
    $('savedTime').textContent=timing+(x.diff===0?'Время не изменится.':(x.diff>0?'Экономия':'Дополнительное ожидание')+' за ответ — '+fmt(x.diff)+' с, за 30 дней — '+fmt(x.minutes)+' мин.');
  }
  for(const field of fields)field.addEventListener('input',draw);
  for(const b of document.querySelectorAll('[data-tps]'))b.addEventListener('click',()=>{
    [fields[0].value,fields[1].value]=b.dataset.tps.split('/');
    draw();
  });
  draw();
})();
