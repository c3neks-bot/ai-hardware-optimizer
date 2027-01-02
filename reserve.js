(()=>{
'use strict';
const id=s=>document.getElementById('reserve-'+s);
const ru=document.documentElement.lang==='ru';
const free=id('free'),target=id('target'),ctx=id('ctx'),result=id('answer'),cmd=id('cmd'),copy=id('copy'),box=id('box');
const caption=copy.textContent;
function refresh(){
  const m=Number(free.value),t=Number(target.value),c=Number(ctx.value);
  const valid=/^(0|[1-9]\d{0,5})$/.test(free.value)&&m<=524288&&[512,1024,1536,2048,3072,4096].includes(t)&&[2048,4096,8192,16384,32768].includes(c);
  const ok=valid&&m>t;
  free.setAttribute('aria-invalid',String(!valid));
  const units=ru?' МиБ':' MiB';
  result.textContent=!valid?(ru?'Введите целое число от 0 до 524288 МиБ.':'Enter a whole number from 0 to 524288 MiB.'):
    !ok?(ru?'Свободной памяти не хватает даже на резерв и запуск модели. Уменьшите резерв.':'No room remains for the model. Reduce the reserve or free more memory.'):
    m+units+' − '+t+units+' = '+(m-t)+units;
  box.hidden=!ok;
  cmd.textContent=ok?'.\\llama-server.exe -m "MODEL.gguf" -c '+c+' --fit on --fit-target '+t:'';
  copy.textContent=caption;
}
for(const el of [free,target,ctx])el.addEventListener('input',refresh);
copy.addEventListener('click',async()=>{
  const text=cmd.textContent;
  if(!text||box.hidden)return;
  try{
    await navigator.clipboard.writeText(text);
    if(cmd.textContent===text)copy.textContent=ru?'Скопировано':'Copied';
  }catch{
    if(cmd.textContent===text)copy.textContent=ru?'Выделите команду вручную':'Select the command manually';
  }
});
refresh();
id('tool').hidden=false;
})();
