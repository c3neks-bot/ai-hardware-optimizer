'use strict';
(() => {
  const en=document.documentElement.lang==='en';
  const model=models.find(item=>item.id==='Qwen/Qwen3-8B');
  const get=id=>document.getElementById(id);
  const num=n=>n.toFixed(2).replace('.',en?'.':',');
  const unit=en?' GiB':' ГиБ';
  function draw(){
    const ctx=Number(get('roomLength').value), reserve=Number(get('roomReserve').value);
    const quant=get('roomQuant').value;
    const totals=['F16','Q8_0'].map((kv,i)=>{
      const input={ram:32,vram:8,ctx,quant,kv,reserve,buffer:0.5};
      const result=calc.memory(model,input);
      const card=get('room'+i);
      card.querySelector('strong').textContent=num(result.total)+unit;
      card.querySelector('progress').value=Math.min(8,result.total);
      const balance=card.querySelector('span');
      const fits=result.remaining>=0;
      balance.dataset.fit=String(fits);
      balance.textContent=(fits?(en?'Left ':'Останется '):(en?'Short by ':'Не хватает '))+num(Math.abs(result.remaining))+unit;
      const link=card.querySelector('a');
      const params=new URLSearchParams({model:model.id,gpu:'RTX 4060-8',ram:32,ctx,quant,kv,reserve,buffer:0.5});
      link.href='./'+(en?'en-':'')+'vram.html#'+params;
      return result;
    });
    const [a,b]=totals;
    const result=a.remaining>=0?(en?'Both fit the budget. Start with F16.':'Оба варианта укладываются. Начните с F16.'):
        b.remaining>=0?(en?'Only Q8_0 fits this budget. Check engine support.':'В бюджет укладывается только Q8_0. Проверьте поддержку в движке.'):
        (en?'Neither fits. Try a shorter context or smaller file.':'Оба варианта превышают бюджет. Попробуйте короче контекст или меньший файл.');
    get('roomAnswer').textContent=result+' '+(en?'Cache savings with Q8_0 are ':'Экономия с Q8_0 составит ')+num(a.cache-b.cache)+unit+'.';
  }
  for(const id of ['roomQuant','roomLength','roomReserve'])get(id).addEventListener('change',draw);
  draw();
})();
