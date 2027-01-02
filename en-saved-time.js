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
  const fmt=v=>Math.abs(v)>0&&Math.abs(v)<0.01?'under 0.01':Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:2});
  function draw(){
    const x=estimate(...fields.map(f=>f.value));
    if(!x){$('savedTime').textContent='Enter 0.01 to 10,000 tok/s, 1 to 1,000,000 tokens and 1 to 10,000 replies a day.';return;}
    const timing='One reply with the new settings takes about '+fmt(x.seconds)+' s. ';
    $('savedTime').textContent=timing+(x.diff===0?'No change in time.':(x.diff>0?'Time saved':'Extra wait')+' per reply — '+fmt(x.diff)+' s. Over 30 days — '+fmt(x.minutes)+' min.');
  }
  for(const field of fields)field.addEventListener('input',draw);
  for(const b of document.querySelectorAll('[data-tps]'))b.addEventListener('click',()=>{
    [fields[0].value,fields[1].value]=b.dataset.tps.split('/');
    draw();
  });
  draw();
})();
