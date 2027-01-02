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
  const fmt=n=>Math.abs(n)<0.005&&n!==0?'under 0.01':Math.abs(n).toLocaleString('en-US',{maximumFractionDigits:2});
  function recalc(){
    const r=compare(inputs.map(input=>input.value));
    if(!r){text('rateDiff','Enter six speeds between 0.01 and 10,000 tok/s.');text('rateNote','');return;}
    const change=r.delta===0?'equal medians':(r.delta>0?'up ':'down ')+fmt(r.delta)+'%';
    const time=r.seconds===0?'':'. Per 1,000 tokens, '+(r.seconds>0?'slower':'faster')+' by '+fmt(r.seconds)+' s';
    text('rateDiff',fmt(r.before)+' → '+fmt(r.after)+' tok/s, '+change+time+'.');
    text('rateNote',r.noisy?'The spread within a set exceeds 12%. Close other workloads and repeat both sets.':
      r.overlap?'The ranges overlap. Run two more sets before drawing a conclusion.':
      'The ranges do not overlap. Repeat with the same profile. These results alone cannot explain the change.');
  }
  inputs.forEach(i=>i.addEventListener('input',()=>{text('rateSource','Your readings');recalc();}));
  document.querySelectorAll('[data-triplets]').forEach(button=>button.addEventListener('click',()=>{
    const values=button.dataset.triplets.split('/');
    inputs.forEach((i,k)=>{i.value=values[k]||'';});
    text('rateSource',values.length===6?'Two sets without an update · '+button.textContent:'Your readings');
    recalc();
    if(values.length!==6)inputs[0].focus();
  }));
  recalc();
})();

