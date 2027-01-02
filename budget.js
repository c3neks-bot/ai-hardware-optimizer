'use strict';
(()=>{
 const en=document.documentElement.lang==='en', t=(ru,us)=>en?us:ru, pre=en?'en-':'';
 const builtIn={"RUB":{"date":"2026-12-31","prices":{"RTX 3050-6":28910,"RTX 3050-8":37094,"RTX 3060-12":47670,"RTX 5060 Ti-16":110470,"RTX 5060 Ti-8":72640,"RTX 5060-8":64760,"RTX 5070 Ti-16":181380,"RTX 5070-12":124330,"RTX 5080-16":234990,"RTX 5090-32":844950,"RX 7600-8":49990,"RX 9060 XT-16":89980,"RX 9070 XT-16":133219}},"USD":{"date":"2026-12-31","prices":{"RTX 5060 Ti-16":850,"RTX 5060-8":520,"RTX 5070 Ti-16":1483,"RTX 5070-12":920,"RTX 5080-16":2099,"RTX 5090-32":7400,"RX 9070 XT-16":1350}},"history":{"RUB":{"2026-12-31":{"RTX 3050-6":28910,"RTX 3050-8":37094,"RTX 3060-12":47670,"RTX 5060 Ti-16":110470,"RTX 5060 Ti-8":72640,"RTX 5060-8":64760,"RTX 5070 Ti-16":181380,"RTX 5070-12":124330,"RTX 5080-16":234990,"RTX 5090-32":844950,"RX 7600-8":49990,"RX 9060 XT-16":89980,"RX 9070 XT-16":133219}},"USD":{"2026-12-31":{"RTX 5060 Ti-16":850,"RTX 5060-8":520,"RTX 5070 Ti-16":1483,"RTX 5070-12":920,"RTX 5080-16":2099,"RTX 5090-32":7400,"RX 9070 XT-16":1350}}},"version":1};
 const active={...builtIn,history:{...builtIn.history}},refs={RUB:active.RUB.prices,USD:active.USD.prices};
 const cards=gpus.map(([name,vram],i)=>({name,vram,key:gpuItems[i][0],link:gpuItems[i][0]})).filter(g=>g.vram&&/^(RTX|GTX|Arc|RX)/.test(g.name));
 const other=n=>'Другая карта-'+n;
 cards.push({name:"RTX 3050",vram:6,key:"RTX 3050-6",link:other(6)});
 for(const name of ['RX 9060 XT','RX 9070'])cards.push({name,vram:16,key:name+'-16',link:other(16)});
 for(const [name,n] of gpus)if(name===t('Другая карта','Other GPU'))cards.push({name,vram:n,key:other(n),link:other(n)});
 const label=g=>g.name+' · '+g.vram+t(' ГБ',' GB');
 const unit=()=> $('currency').value;
 const amount=x=>unit()==='USD'?'$'+fmt(x,0):fmt(x,0)+' ₽';
 const mem=x=>fmt(x,2)+t(' ГиБ',' GiB');
 const positive=s=>/^[0-9]{1,9}$/.test(s)&&Number(s)>0;
 const budgets={RUB:'60000',USD:'850'},custom={RUB:new Map(),USD:new Map()};
 const edits=()=>custom[unit()];
 const own=k=>edits().has(k);
 const price=k=>own(k)?edits().get(k):String(refs[unit()][k]??'');
 const selected=()=>cards.filter(g=>own(g.key)||refs[unit()][g.key]);
 const lookup=k=>cards.find(g=>g.key===k);
 const make=(tag,s)=>{const el=document.createElement(tag);el.textContent=s;return el};
 let last=en?'USD':'RUB';
 $('currency').value=last;
 $('money').value=budgets[last];
 opt('target',models.map((m,i)=>[i,m.name]),models.findIndex(m=>m.name==='Qwen3 14B'));
 for(const k of ['ctx','quant','kv','reserve','buffer'])opt('b'+k,options[k],defaults[k]);
 opt('extraCard',cards.map(g=>[g.key,label(g)]),'RTX 3090-24');
 function loadPrices(){
  renderDay();
  $('prices').replaceChildren();
  for(const g of selected()){
   const field=make('label',label(g)),input=document.createElement('input');
   input.type='text';input.inputMode='numeric';input.maxLength=12;input.autocomplete='off';
   input.value=price(g.key);input.dataset.key=g.key;input.setAttribute('aria-label',label(g)+' '+unit());
   field.append(input);
   $('prices').append(field);
  }
  $('ruPrice').hidden=unit()!=='RUB';$('usPrice').hidden=unit()!=='USD';
 }
 function show(){
  const m=models[Number($('target').value)],money=$('money').value.trim();
  const c={...defaults,vram:8,ctx:+$('bctx').value,quant:$('bquant').value,kv:$('bkv').value,reserve:+$('breserve').value,buffer:+$('bbuffer').value};
  const extra=+$('margin').value, r=calc.memory(m,c);
  const need=r.total+extra;
  const balance=$('recommend'), list=$('matches');
  balance.replaceChildren();list.replaceChildren();
  $('need').textContent=mem(Math.ceil(need*100)/100);
  $('pieces').textContent=t('Веса ','Weights ')+mem(r.weight)+' · KV '+mem(r.cache)+' · '+t('движок и резерв ','runtime and reserve ')+mem(r.buffer+r.reserve)+' · '+t('запас ','margin ')+mem(extra);
  const valid=positive(money);
  $('money').setAttribute('aria-invalid',String(!valid));
  let bad=0;
  for(const input of $('prices').querySelectorAll('input')){
   const wrong=!!input.value.trim()&&!positive(input.value.trim());
   input.setAttribute('aria-invalid',String(wrong));if(wrong)bad++;
  }
  $('invalid').hidden=!bad;
  const note=(s,p='')=>{balance.append(make('h2',s));if(p)balance.append(make('p',p))};
  if(c.ctx>m.ctx){
   $('need').textContent='—';$('pieces').textContent=m.name;
   note(t('Слишком длинный контекст','Context too long'),t('Предел этой модели в каталоге — ','Catalog limit for this model is ')+tokens(m.ctx)+'.');return;
  }
  if(!valid){note(t('Укажите бюджет','Enter a budget'),t('Введите целое число от 1 до 999 999 999.','Use a whole number from 1 to 999,999,999.'));return}
  const brand=$('vendor').value;
  const rows=selected().filter(g=>(!$('ownOnly').checked||own(g.key))&&positive(price(g.key))&&(!brand||g.name.startsWith(brand)||(brand==='RTX'&&g.name.startsWith('GTX'))))
   .map(g=>({...g,cost:Number(price(g.key)),room:g.vram-r.total}))
   .sort((a,b)=>a.cost-b.cost||b.vram-a.vram||a.key.localeCompare(b.key));
  const fit=rows.filter(g=>g.room>=extra),winner=fit.find(g=>g.cost<=Number(money));
  const link=g=>{
   const a=make('a',t('Расчёт памяти','Memory details')+' ↗');
   const args=new URLSearchParams({model:m.id});
   for(const k in defaults)args.set(k,k==='gpu'?g.link:c[k]);
   a.href='./'+pre+'vram.html#'+args;return a;
  };
  if(winner){
   balance.append(make('small',t('Самый дешёвый подходящий вариант','Lowest matching price')));
   note(label(winner),amount(winner.cost)+' · '+t('остаток бюджета ','budget left ')+amount(+money-winner.cost));
   balance.append(make('p',t('После загрузки и резервов останется ','After loading and reserves, ')+mem(winner.room)+t(' свободно.',' remains free.')),link(winner));
  }else if(!rows.length){
   note(t('Нет цен для сравнения','No prices to compare'),t('Добавьте свою цену или снимите фильтр.','Add a price or clear the filters.'));
  }else if(fit.length){
   note(t('Не хватает ','Short by ')+amount(fit[0].cost-Number(money)),label(fit[0])+' · '+amount(fit[0].cost)+t(' — минимальная цена с нужным объёмом памяти.',' is the lowest price that covers the memory requirement.'));
  }else{
   note(t('Мало видеопамяти','More VRAM needed'),t('Самая вместительная карта в списке — ','Largest card in this list has ')+mem(Math.max(...rows.map(g=>g.vram)))+'.');
  }
  if(!winner&&rows.length){
   const cheap=rows.filter(g=>g.cost<=+money);
   let alt;
   for(const [ctx] of options.ctx.slice().reverse()){
    if(alt||ctx>c.ctx)continue;
    for(const quant of options.quant.slice(0,options.quant.indexOf(c.quant)+1).reverse()){
     const req=calc.memory(m,{...c,ctx,quant}).total+extra;
     const g=cheap.find(q=>q.vram>=req);
     if(g){alt={g,ctx,quant};break}
    }
   }
   if(alt){
    const b=make('button',t('Попробовать ','Try ')+alt.g.name+' · '+alt.quant+' · '+tokens(alt.ctx)+' →');
    b.onclick=()=>{$('bctx').value=alt.ctx;$('bquant').value=alt.quant;show();$('bctx').focus()};
    balance.append(b);
   }
  }
  for(const g of rows){
   const li=make('li',''),good=g.room>=extra,affordable=g.cost<=+money;
   const desc=make('div','');desc.append(make('strong',label(g)),make('small',own(g.key)?t('Ваша цена','Your price'):t('Ориентир','Reference')));
   const cost=make('div',amount(g.cost));
   if(!affordable)cost.append(make('small','+'+amount(g.cost-Number(money))+t(' к бюджету',' over budget')));
   const status=make('div',good?t('Свободно ','Free ')+mem(g.room):t('Не хватает ','Short by ')+mem(Math.ceil((extra-g.room)*100)/100));
   status.className=good?'enough':'short';
   if(good&&affordable)status.append(make('small',t('Подходит','In budget')));
   else if(!good)status.append(make('small',t('С учётом запаса','Including margin')));
   li.append(desc,cost,status,link(g));list.append(li);
  }
 }
 $('currency').onchange=()=>{
  budgets[last]=$('money').value;last=unit();$('money').value=budgets[last];$('offer').value='';
  $('offerError').hidden=true;loadPrices();show();
 };
 $('prices').oninput=e=>{
  const k=e.target.dataset.key;
  if(lookup(k)){edits().set(k,e.target.value.trim());show()}
 };
 $('addOffer').onclick=()=>{
  const s=$('offer').value.trim(),k=$('extraCard').value;
  $('offerError').hidden=positive(s);
  if(!positive(s)){$('offer').focus();return}
  edits().set(k,s);$('offer').value='';$('vendor').value='';
  $('savedPrice').textContent=label(lookup(k))+' · '+amount(+s);
  loadPrices();show();
 };
 $('resetPrices').onclick=()=>{
  edits().clear();$('ownOnly').checked=false;$('savedPrice').textContent='';$('offerError').hidden=true;
  loadPrices();show();
 };
 for(const id of ['target','money','vendor','bctx','bquant','bkv','breserve','bbuffer','margin','ownOnly']){
  $(id).addEventListener(id==='money'?'input':'change',show);
 }
 $('currency').addEventListener('change',()=>{$('savedPrice').textContent=''});
 const requested=new URLSearchParams(location.hash.slice(1));
 const selectedModel=models.findIndex(m=>m.id===requested.get('model'));
 if(selectedModel>=0)$('target').value=selectedModel;
 if(options.ctx.some(([n])=>String(n)===requested.get('ctx')))$('bctx').value=requested.get('ctx');
// Runs inside budget.js. Only a fixed, public, credential-free data URL is allowed.
const feedURL='https://raw.githubusercontent.com/c3neks-bot/ai-hardware-optimizer/main/feed/prices.json';
const pref='aho:price-refresh:v1', savedFeed='aho:price-cache:v1';
const refreshBox=$('autoPrices'), status=$('refreshStatus'), manual=$('tryAgain');
const DAY=86400000;
const supported=new Set(['RTX 3050-6','RTX 3050-8','RTX 3060-12','RTX 3090-24','RTX 4090-24','RTX 5050-8','RTX 5060-8','RTX 5060 Ti-8','RTX 5060 Ti-16','RTX 5070-12','RTX 5070 Ti-16','RTX 5080-16','RTX 5090-32','RX 7600-8','RX 9060 XT-16','RX 9070-16','RX 9070 XT-16']);
let canceled, lastTry=0,run=0;
const stamp=(day)=>Date.parse(day+'T00:00:00Z');
function validMarket(u,x,prior=false){
 if(!x||typeof x.date!=='string'||!/^\d{4}-\d\d-\d\d$/.test(x.date)||!Number.isFinite(stamp(x.date))||
 new Date(stamp(x.date)).toISOString().slice(0,10)!==x.date||stamp(x.date)>Date.now()+3*3600000||
 (!prior&&x.date<active[u].date)||!x.prices||typeof x.prices!=='object'||Array.isArray(x.prices))return false;
 const keys=Object.keys(x.prices),ru=u==='RUB';
 return keys.length>=(ru?7:4)&&keys.every(k=>supported.has(k)&&Number.isSafeInteger(x.prices[k])&&
 x.prices[k]>=(ru?7000:80)&&x.prices[k]<=(ru?2500000:25000));
}
function merge(data){
 if(!data||data.version!==1)return 0;
 let count=0;
 for(const u of ['RUB','USD'])if(validMarket(u,data[u])){
  const series=data.history?.[u];
  if(series){
   const keys=Object.keys(series);
   if(keys.length>90||!keys.length||keys.some(d=>!validMarket(u,{date:d,prices:series[d]},true)||d>data[u].date||stamp(data[u].date)-stamp(d)>=90*DAY))continue;
   if(!series[data[u].date])continue;
   active.history[u]={...series,[data[u].date]:data[u].prices};
  }else{
   active.history[u]={...active.history[u],[data[u].date]:data[u].prices};
  }
  active[u]={date:data[u].date,prices:data[u].prices};
  refs[u]=active[u].prices;count++;
 }
 return count;
}
function renderDay(){
 const market=active[unit()];
 const old=Date.now()-stamp(market.date)>3*DAY;
 const formatted=new Date(stamp(market.date)).toLocaleDateString(en?'en-US':'ru-RU',{dateStyle:'long',timeZone:'UTC'});
 $('asof').textContent=t('Цены на ','Prices as of ')+formatted+' · '+unit();
 $('marketNote').textContent=(old?t('Цены устарели. ','Outdated prices. '):'')+
 (refreshBox.checked?t('Дата цен ','Price date '):t('Встроенные цены · ','Built-in prices · '))+formatted;
 $('marketNote').classList.toggle('late',old);
 $('priceWarning').hidden=!old;
}
function reloadList(){
 const focus=document.activeElement, key=focus?.dataset?.key;
 const caret=key?focus.selectionStart:null;
 loadPrices();show();
 if(key){
  const next=Array.from($('prices').querySelectorAll('input')).find(e=>e.dataset.key===key);
  if(next){next.focus({preventScroll:true});next.setSelectionRange(caret,caret)}
 }
}
async function refresh(){
 if(!refreshBox.checked||canceled)return;
 const current=++run,control=new AbortController();
 canceled=control;lastTry=Date.now();manual.disabled=true;
 status.textContent=t('Проверяем цены…','Checking prices…');
 const timeout=setTimeout(()=>control.abort(),9500);
 try{
  const res=await fetch(feedURL,{credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',cache:'no-store',signal:control.signal});
  if(!res.ok||Number(res.headers.get('content-length'))>90000)throw Error();
  const raw=await res.text();
  if(raw.length>90000||current!==run||!refreshBox.checked)throw Error();
  const count=merge(JSON.parse(raw));
  if(!count)throw Error();
  try{if(localStorage.getItem(pref)==='yes')localStorage.setItem(savedFeed,JSON.stringify(active))}catch{}
  reloadList();
  status.textContent=count===2?t('Прайс проверен. Сверьте дату выбранного рынка.','Price list checked. See the selected market date.'):t('Один рынок не прошёл проверку. Для него оставлены прежние цены.','One market failed validation. Its prior prices remain in use.');
 }catch{
  if(current===run)status.textContent=t('Связи с прайсом нет или данные некорректны. Используем сохранённые цены.','Price feed unavailable or invalid. Keeping the last available prices.');
 }finally{
  clearTimeout(timeout);
  if(current===run){canceled=null;manual.disabled=false}
 }
}
window.addEventListener('storage',e=>{
 if((e.key===pref||e.key===null)&&e.newValue!=='yes'&&refreshBox.checked){refreshBox.checked=false;switchFeed()}
});
function switchFeed(){
 manual.hidden=!refreshBox.checked;
 if(refreshBox.checked){
  try{localStorage.setItem(pref,'yes')}catch{}
  renderDay();refresh();
 }else{
  run++;canceled?.abort();canceled=null;manual.disabled=false;
  try{localStorage.removeItem(pref);localStorage.removeItem(savedFeed)}catch{}
  for(const u of ['RUB','USD']){active.history[u]=builtIn.history[u];active[u]=builtIn[u];refs[u]=active[u].prices}
  status.textContent=t('Автообновление выключено.','Automatic updates off.');
  reloadList();
 }
}
refreshBox.checked=false;
try{
 refreshBox.checked=localStorage.getItem(pref)==='yes';
 if(refreshBox.checked)merge(JSON.parse(localStorage.getItem(savedFeed)));
}catch{}
manual.hidden=!refreshBox.checked;
refreshBox.onchange=switchFeed;
manual.onclick=refresh;
reloadList();
if(refreshBox.checked)refresh();
function checkDay(){
 renderDay();
 if(refreshBox.checked&&document.visibilityState==='visible'&&Date.now()-lastTry>=DAY)refresh();
}
document.addEventListener('visibilitychange',checkDay);
setInterval(checkDay,3600000);

})();