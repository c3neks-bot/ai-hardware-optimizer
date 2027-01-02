(()=>{
'use strict';
const byId=id=>document.getElementById('ot-'+id);
const ru=document.documentElement.lang==='ru';
const loc=(a,b)=>ru?a:b;
const fields=['load_duration','prompt_eval_duration','eval_duration'];
const labels=ru?['Загрузка модели','Обработка запроса','Генерация ответа']:['Model loading','Prompt processing','Token generation'];
const valid=n=>Number.isSafeInteger(n)&&n>=0;
function duration(value){
 const unit={h:36e11,m:60e9,s:1e9,ms:1e6,'µs':1e3,'μs':1e3,us:1e3,ns:1};
 const rx=/(\d+(?:\.\d+)?)(ms|[μµu]s|ns|h|m|s)/gy;
 let n=0,pos=0;
 while(pos<value.length){
  const found=rx.exec(value);
  if(!found)return NaN;
  n+=Number(found[1])*unit[found[2]];
  pos=rx.lastIndex;
 }
 return pos?Math.round(n):NaN;
}
function parse(text){
 if(!text.trim()||text.length>32768)throw Error();
 const input=text.trim();
 let data;
 if(input.startsWith('{')){
  data=JSON.parse(input);
  if(data.done===false)throw Error();
 }else{
  data=Object.create(null);
  for(const raw of input.split(/\r?\n/)){
   const row=raw.trim().match(/^(load duration|prompt eval duration|eval duration|eval count|total duration):\s*(.*?)\s*$/);
   if(!row)continue;
   const name=row[1].replace(/ /g,'_');
   if(name in data)throw Error();
   data[name]=name==='eval_count'?(/^\d+(?:\s+tokens?)?$/.test(row[2])?parseInt(row[2],10):NaN):duration(row[2]);
  }
 }
 const ns=fields.map(k=>data[k]===undefined?null:data[k]);
 if(ns.some(n=>n!==null&&!valid(n))||!valid(data.eval_count)||!data.eval_count||!ns[2])throw Error();
 const total=data.total_duration;
 if(total!==undefined&&(!valid(total)||!total||ns.some(n=>n>total)))throw Error();
 return {ns,total,rate:data.eval_count*1e9/ns[2]};
}
const format=(n,d=2)=>n.toLocaleString(ru?'ru-RU':'en-US',{maximumFractionDigits:d});
const time=n=>n===null?'—':n===0?'0 '+loc('с','s'):n<1e6?format(n/1000,3)+' '+loc('мкс','µs'):n<1e9?format(n/1e6)+' '+loc('мс','ms'):format(n/1e9,3)+' '+loc('с','s');
function show(){
 const input=byId('input'),out=byId('result'),err=byId('error');
 err.hidden=true;out.hidden=true;
 input.setAttribute('aria-invalid','false');
 if(!input.value.trim())return;
 try{
  const {ns,total,rate}=parse(input.value);
  const max=Math.max(...ns);
  const complete=ns.every(n=>n!==null);
  const slow=ns.indexOf(max);
  byId('rate').textContent=(rate<0.01?'< 0.01':format(rate))+' '+loc('ток/с','tok/s');
  byId('total').textContent=total===undefined?'—':time(total);
  ns.forEach((v,i)=>{
   const bar=byId('bar'+i);
   bar.max=max;
   bar.value=v??0;
   bar.hidden=v===null;
   byId('value'+i).textContent=time(v);
  });
  const advice=ru?['Повторите запрос, пока модель в памяти.','Сравните с коротким запросом на той же модели.','Сравните скорость генерации при одинаковой длине ответа.']:['Repeat the request while the model is in memory.','Try a shorter prompt with the same model.','Compare generation rates at the same reply length.'];
  byId('note').textContent=!complete?loc('Для сравнения этапов добавьте load_duration и prompt_eval_duration.','Include load_duration and prompt_eval_duration to compare stages.'):
    ns.filter(n=>n===max).length>1?loc('Два или три этапа заняли одинаковое время.','Two or more stages took equally long.'):
    labels[slow]+loc(' заняла больше всего времени из трёх этапов. ',' took the longest of the three stages. ')+advice[slow];
  out.hidden=false;
 }catch{
  input.setAttribute('aria-invalid','true');
  err.hidden=false;
 }
}
const input=byId('input');
const sample=input.value;
byId('example').addEventListener('click',()=>{input.value=sample;show()});
byId('clear').addEventListener('click',()=>{input.value='';show();input.focus()});
input.addEventListener('input',show);
window.addEventListener('pagehide',()=>{input.value='';show()});
show();
byId('tool').hidden=false;
})();
