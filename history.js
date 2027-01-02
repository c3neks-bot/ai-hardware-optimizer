'use strict';
(()=>{
 const en=document.documentElement.lang==='en',t=(ru,us)=>en?us:ru;
 const builtIn={"RUB":{"date":"2026-12-31","prices":{"RTX 3050-6":28910,"RTX 3050-8":37094,"RTX 3060-12":47670,"RTX 5060 Ti-16":110470,"RTX 5060 Ti-8":72640,"RTX 5060-8":64760,"RTX 5070 Ti-16":181380,"RTX 5070-12":124330,"RTX 5080-16":234990,"RTX 5090-32":844950,"RX 7600-8":49990,"RX 9060 XT-16":89980,"RX 9070 XT-16":133219}},"USD":{"date":"2026-12-31","prices":{"RTX 5060 Ti-16":850,"RTX 5060-8":520,"RTX 5070 Ti-16":1483,"RTX 5070-12":920,"RTX 5080-16":2099,"RTX 5090-32":7400,"RX 9070 XT-16":1350}},"history":{"RUB":{"2026-12-31":{"RTX 3050-6":28910,"RTX 3050-8":37094,"RTX 3060-12":47670,"RTX 5060 Ti-16":110470,"RTX 5060 Ti-8":72640,"RTX 5060-8":64760,"RTX 5070 Ti-16":181380,"RTX 5070-12":124330,"RTX 5080-16":234990,"RTX 5090-32":844950,"RX 7600-8":49990,"RX 9060 XT-16":89980,"RX 9070 XT-16":133219}},"USD":{"2026-12-31":{"RTX 5060 Ti-16":850,"RTX 5060-8":520,"RTX 5070 Ti-16":1483,"RTX 5070-12":920,"RTX 5080-16":2099,"RTX 5090-32":7400,"RX 9070 XT-16":1350}}},"version":1}, archive={"RTX 3050-6":{"url":"https://itvse.ru/product/palit-geforce-rtx-3050-stormx-v1-6-gb-ne63050018je-1072f/","product":"Palit GeForce RTX 3050 STORMX V1 6 ГБ (NE63050018JE-1072F)","points":{"2026-12-02":29770,"2026-12-03":29650,"2026-12-05":29030,"2026-12-09":29150,"2026-12-11":28560,"2026-12-16":28790,"2026-12-17":29290,"2026-12-18":29760,"2026-12-19":29330,"2026-12-23":29310,"2026-12-24":29150,"2026-12-26":28900,"2026-12-28":28850,"2026-12-31":28870}},"RTX 3050-8":{"url":"https://itvse.ru/product/afox-geforce-rtx-3050-gaming-af3050-8gd6h7-v2/","product":"Afox GeForce RTX 3050 GAMING (AF3050-8GD6H7-V2)","points":{"2026-12-04":37111,"2026-12-05":37020,"2026-12-07":37262,"2026-12-09":37205,"2026-12-11":37002,"2026-12-12":36991,"2026-12-14":37001,"2026-12-17":37254,"2026-12-19":37220,"2026-12-21":37292,"2026-12-23":37187,"2026-12-25":36794,"2026-12-26":36603,"2026-12-30":36634,"2026-12-31":36682}},"RTX 3060-12":{"url":"https://itvse.ru/product/palit-nvidia-geforce-rtx-3060-pa-rtx3060-infinity-2-oc-12gb-infinity-2/","product":"Palit GeForce RTX 3060 INFINITY 2 OC 12 ГБ (NE63060U19K9-PG190L)","points":{"2026-12-01":46600,"2026-12-04":47830,"2026-12-05":46840,"2026-12-09":47030,"2026-12-10":45690,"2026-12-11":45140,"2026-12-16":46300,"2026-12-18":47220,"2026-12-19":47170,"2026-12-23":47130,"2026-12-24":46880,"2026-12-26":46470,"2026-12-28":46390,"2026-12-31":47610}},"RX 7600-8":{"url":"https://itvse.ru/product/gigabyte-radeon-rx-7600-gv-r76gaming-oc-8gd/","product":"GIGABYTE Radeon RX 7600 (GV-R76GAMING OC-8GD)","points":{"2026-12-11":53840,"2026-12-13":53850,"2026-12-14":56510,"2026-12-15":56870,"2026-12-16":58130,"2026-12-17":55610,"2026-12-19":61220,"2026-12-20":61340,"2026-12-21":60750,"2026-12-22":54640,"2026-12-23":52850,"2026-12-25":49990,"2026-12-26":49630,"2026-12-30":49670,"2026-12-31":49730}},"RTX 5060-8":{"url":"https://itvse.ru/product/msi-geforce-rtx-5060-shadow-2x-oc-max-geforce-rtx-5060-8g-shadow-2x-oc-max/","product":"MSI GeForce RTX 5060 SHADOW 2X OC MAX (GeForce RTX 5060 8G SHADOW 2X OC MAX)","points":{"2026-12-04":69990,"2026-12-26":67410,"2026-12-31":64760}},"RTX 5060 Ti-8":{"url":"https://itvse.ru/product/gigabyte-geforce-rtx-5060-ti-windforce-max-oc-gv-n506twf2max-oc-8gd/","product":"GIGABYTE GeForce RTX 5060 TI WINDFORCE MAX OC (GV-N506TWF2MAX OC-8GD)","points":{"2026-12-05":79367,"2026-12-07":79885,"2026-12-08":69900,"2026-12-11":69420,"2026-12-16":69990,"2026-12-18":73770,"2026-12-19":74090,"2026-12-20":83249,"2026-12-21":83409,"2026-12-24":86450,"2026-12-25":75950,"2026-12-26":72610,"2026-12-29":78000,"2026-12-30":72550,"2026-12-31":72550}},"RX 9060 XT-16":{"url":"https://itvse.ru/product/sapphire-radeon-rx-9060-xt-pure-16-gb-11350-02-20g/","product":"Sapphire Radeon RX 9060 XT PURE 16 ГБ (11350-02-20G)","points":{"2026-12-04":81470,"2026-12-05":79770,"2026-12-09":105120,"2026-12-10":112900,"2026-12-11":112870,"2026-12-12":97334,"2026-12-14":97360,"2026-12-16":90390,"2026-12-18":91380,"2026-12-19":91300,"2026-12-23":91220,"2026-12-24":90730,"2026-12-26":89940,"2026-12-28":89790,"2026-12-31":89980}},"RTX 5060 Ti-16":{"url":"https://itvse.ru/product/pci-e-gigabyte-geforce-rtx-5060-ti-eagle-oc-gv-n506teagle-oc-16gd-16gb-gddr7-128bit-3-dp-h/","product":"GIGABYTE GeForce RTX 5060 TI EAGLE OC (GV-N506TEAGLE OC-16GD)","points":{"2026-12-04":123509,"2026-12-05":115228,"2026-12-07":115979,"2026-12-09":115801,"2026-12-11":105220,"2026-12-16":106090,"2026-12-18":109060,"2026-12-20":112090,"2026-12-23":122000,"2026-12-24":121360,"2026-12-25":120940,"2026-12-26":110420,"2026-12-29":120730,"2026-12-30":122588,"2026-12-31":110470}},"RTX 5070-12":{"url":"https://itvse.ru/product/gigabyte-geforce-rtx-5070-windforce-oc-sff-gv-n5070wf3oc-12gd/","product":"GIGABYTE GeForce RTX 5070 WINDFORCE OC SFF (GV-N5070WF3OC-12GD)","points":{"2026-12-02":128527,"2026-12-03":139350,"2026-12-05":136450,"2026-12-11":127010,"2026-12-16":128850,"2026-12-18":135390,"2026-12-19":135980,"2026-12-20":138340,"2026-12-21":134950,"2026-12-22":130270,"2026-12-23":124330,"2026-12-31":124330}},"RX 9070 XT-16":{"url":"https://itvse.ru/product/pci-e-asrock-radeon-rx-9070-xt-stell-legend-rx9070xt-sl-16g-16gb-gddr6-256bit-4nm-2970-200/","product":"ASRock Radeon RX 9070 XT Stell Legend (RX9070XT SL 16G)","points":{"2026-12-05":155114,"2026-12-07":156126,"2026-12-09":155886,"2026-12-11":155036,"2026-12-12":154990,"2026-12-14":155031,"2026-12-17":156092,"2026-12-19":155952,"2026-12-21":156252,"2026-12-23":133554,"2026-12-24":139475,"2026-12-25":132142,"2026-12-26":131456,"2026-12-30":131566,"2026-12-31":131740}},"RTX 5070 Ti-16":{"url":"https://itvse.ru/product/palit-geforce-rtx-5070-ti-gamingpro-s-16-gb-ne7507t019t2-gb2031u/","product":"Palit GeForce RTX 5070 TI GAMINGPRO-S 16 ГБ (NE7507T019T2-GB2031U)","points":{"2026-12-05":219473,"2026-12-06":220437,"2026-12-07":221874,"2026-12-08":195700,"2026-12-10":193140,"2026-12-11":190050,"2026-12-17":191620,"2026-12-18":194660,"2026-12-19":193640,"2026-12-23":193470,"2026-12-24":192420,"2026-12-26":190760,"2026-12-28":190430,"2026-12-30":181150,"2026-12-31":181150}},"RTX 5080-16":{"url":"https://itvse.ru/product/palit-nvidia-geforce-rtx-5080-pa-rtx5080-infinity-3-16gb-infinity-3/","product":"Palit GeForce RTX 5080 INFINITY 3 16 ГБ (NE75080019T2-GB2035S)","points":{"2026-12-02":257430,"2026-12-03":249750,"2026-12-05":244550,"2026-12-16":239990,"2026-12-18":235350,"2026-12-22":229990,"2026-12-25":244950,"2026-12-26":229990,"2026-12-29":234990,"2026-12-31":234990}},"RTX 5090-32":{"url":"https://itvse.ru/product/palit-geforce-rtx-5090-gamerock-32-gb-ne75090019r5-gb2020g/","product":"Palit GeForce RTX 5090 GameRock 32 ГБ (NE75090019R5-GB2020G)","points":{"2026-12-23":844950,"2026-12-31":844950}}};
 const active={...builtIn,history:{...builtIn.history}},refs={};
 const el=(name,s)=>{const a=document.createElement(name);a.textContent=s;return a};
 const money=n=>unit()==='USD'?'$'+fmt(n,0):fmt(n,0)+' ₽';
 const unit=()=>$('market').value==='USD'?'USD':'RUB';
 const specific=()=>$('market').value==='sku';
 const name=k=>k.replace(/-(\d+)$/,' · $1'+t(' ГБ',' GB'));
 const date=(day,year=true)=>new Date(stamp(day)).toLocaleDateString(en?'en-US':'ru-RU',{day:'numeric',month:'short',year:year?'numeric':undefined,timeZone:'UTC'});
 const focusKey=()=> $('cardPick').value;
 const hash=new URLSearchParams(location.hash.slice(1));
 if(['7','30','90'].includes(hash.get('days')))$('days').value=hash.get('days');
 $('market').value=['sku','RUB','USD'].includes(hash.get('market'))?hash.get('market'):'sku';
 let first=true;
 function reloadList(){
  const m=unit(),sku=specific();
  const keys=sku?Object.keys(archive):[...new Set(Object.values(active.history[m]).flatMap(Object.keys))].sort();
  const k=first?hash.get('gpu'):focusKey();
  opt('cardPick',keys.map(x=>[x,name(x)]),keys.includes(k)?k:keys.includes('RTX 5060 Ti-16')?'RTX 5060 Ti-16':keys[0]);
  first=false;
  renderDay();
  draw();
 }
 function renderDay(){
  const m=active[unit()];
  $('asof').textContent=t('Дата рыночных данных · ','Market data · ')+date(m.date);
  $('priceWarning').hidden=Date.now()-stamp(m.date)<=3*DAY;
  $('ruPrice').hidden=unit()==='USD';
  $('usPrice').hidden=unit()!=='USD';
 }
 function svg(parent,tag,attrs,text){
  const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
  if(text!==undefined)n.textContent=text;
  parent.append(n);return n;
 }
 function chart(points){
  const plot=$('plot'),slider=$('inspect'),w=Math.max(216,plot.clientWidth),h=w<470?232:258;
  plot.setAttribute('viewBox','0 0 '+w+' '+h);
  plot.setAttribute('height',h);
  plot.replaceChildren();$('readout').textContent='';
  slider.disabled=points.length<2;slider.max=Math.max(1,points.length-1);
  slider.value=points.length?points.length-1:0;
  plot.onpointermove=null;plot.onclick=null;slider.oninput=null;
  if(!points.length)return;
  const values=points.map(p=>p[1]),a=Math.min(...values),b=Math.max(...values);
  const x0=money(b).length*7.7+12,x1=w-13,y0=20,y1=h-37;
  const d0=stamp(points[0][0]),d1=stamp(points.at(-1)[0]);
  const gap=Math.max((b-a)*.09,b*.003,1),lo=Math.floor(a-gap),hi=Math.ceil(b+gap);
  const X=d=>d1===d0?(x0+x1)/2:x0+(x1-x0)*(stamp(d)-d0)/(d1-d0);
  const Y=v=>y1-(y1-y0)*(v-lo)/(hi-lo);
  for(let i=0;i<5;i++){
   const v=Math.round(lo+(hi-lo)*i/4),y=Y(v);
   svg(plot,'line',{x1:x0,y1:y,x2:x1,y2:y,stroke:'#d7dfdb'});
   svg(plot,'text',{x:x0-9,y:y+4,'text-anchor':'end'},money(v));
  }
  const pos=points.map(([day,v])=>[X(day),Y(v)]);
  let last=-1000;
  points.forEach(([day,v],i)=>{
   const [x,y]=pos[i];
   if(i){
    const [px,py]=pos[i-1],missing=stamp(day)-stamp(points[i-1][0])>DAY;
    svg(plot,'line',{x1:px,y1:py,x2:x,y2:y,stroke:'#126548','stroke-width':2.4,'stroke-dasharray':missing?'4 5':'none'});
   }
   svg(plot,'circle',{cx:x,cy:y,r:points.length>40?2.3:3.9,fill:'#146742'});
   if(i===0||i===points.length-1||(x-last>108&&x1-x>110)){
    svg(plot,'text',{x,y:h-10,'text-anchor':points.length===1?'middle':i===0?'start':i===points.length-1?'end':'middle'},date(day,false));last=x;
   }
  });
  const guide=svg(plot,'line',{y1:y0,y2:y1,stroke:'#ce511d','stroke-dasharray':'3 3'});
  const dot=svg(plot,'circle',{r:6.5,stroke:'#fff','stroke-width':2,fill:'#f34d12'});
  function select(i){
   const [x,y]=pos[i];guide.setAttribute('x1',x);guide.setAttribute('x2',x);
   dot.setAttribute('cx',x);dot.setAttribute('cy',y);slider.value=i;
   const val=date(points[i][0])+' · '+money(points[i][1]);
   slider.setAttribute('aria-valuetext',val);$('readout').textContent=val;
  }
  slider.oninput=()=>select(+slider.value);
  plot.onpointermove=plot.onclick=e=>{
   const x=e.clientX-plot.getBoundingClientRect().left;
   select(pos.reduce((best,p,i)=>Math.abs(x-p[0])<Math.abs(x-pos[best][0])?i:best,0));
  };
  select(points.length-1);
 }
 function draw(){
  const sku=specific(),m=unit(),key=focusKey(),src=$('sourceLink'),item=archive[key];
  const rows=sku?item.points:active.history[m];
  const end=sku?'2026-12-31':active[m].date;
  const start=stamp(end)-DAY*(+$('days').value-1);
  const entries=Object.keys(rows).sort().filter(d=>stamp(d)>=start&&d<=end)
   .map(d=>[d,sku?rows[d]:rows[d][key]]).filter(p=>p[1]!==undefined);
  $('series').textContent=sku?item.product:name(key)+' · '+t('минимумы по рынку','market lows');
  $('modeNote').textContent=sku?t('Архив за декабрь 2026 года. Цены конкретной модификации на даты из таблицы IT ВСЁ.','December 2026 archive. Prices for this specific board on dates listed by IT ВСЁ.'):
    t('Минимальные цены для выбранного GPU и объёма памяти. Исполнение карты может меняться.','Lowest listed prices for this GPU and memory size. The exact board may vary.');
  src.href=sku?item.url:m==='RUB'?'https://itvse.ru/stati/ceny-na-videokarty/':'https://www.gpurestock.com/agents';
  src.textContent=(sku?t('Карточка IT ВСЁ','IT ВСЁ product page'):m==='RUB'?'IT ВСЁ':'GPU Restock')+' ↗';
  $('sample').textContent=t('Наблюдений · ','Observations · ')+entries.length;
  const current=entries.at(-1)?.[1],values=entries.map(p=>p[1]);
  $('last').textContent=entries.length?money(current):'—';
  $('min').textContent=entries.length?money(Math.min(...values)):'—';
  $('max').textContent=entries.length?money(Math.max(...values)):'—';
  const diff=entries.length>1?100*(current/values[0]-1):null;
  $('delta').textContent=diff===null?'—':(diff>0?'+':'')+fmt(diff,2)+'%';
  $('hint').textContent=entries.length<1?t('Нет цен за этот период. Выберите более длинный интервал.','No observations in this window. Try a longer range.'):entries.length===1?t('Одна дата. Изменение появится после второго наблюдения.','One date so far. A change requires two observations.'):t('Пунктир соединяет даты с пропусками. Изменение рассчитано от первой до последней точки.','Dashes span missing dates. Change compares the first and last observations.');
  $('records').replaceChildren();
  for(const [d,v] of [...entries].reverse()){
   const row=el('tr','');row.append(el('td',date(d)),el('td',money(v)));$('records').append(row)
  }
  const params=new URLSearchParams({market:$('market').value,gpu:key,days:$('days').value});
  if(location.protocol!=='file:')history.replaceState(null,'','#'+params);
  chart(entries);
  const bars=$('bars');bars.replaceChildren();
  const group=Object.entries(active[m].prices).sort((a,b)=>a[1]-b[1]);
  for(const [id,n] of group){
   const btn=el('button',''),bar=el('meter','');
   btn.setAttribute('aria-pressed',String(!sku&&key===id));bar.max=group.at(-1)[1];bar.value=n;
   bar.setAttribute('aria-hidden','true');
   btn.append(el('span',name(id)),bar,el('b',money(n)));
   btn.onclick=()=>{$('market').value=m;reloadList();$('cardPick').value=id;draw();$('cardPick').focus();$('filters').scrollIntoView({block:'start'})};
   bars.append(btn);
  }
  $('barTitle').textContent=t('Цены на ','Market prices · ')+date(active[m].date)+' · '+m;
 }
 $('market').onchange=reloadList;
 $('days').onchange=$('cardPick').onchange=draw;
 let size=$('plot').clientWidth;
 new ResizeObserver(()=>{if($('plot').clientWidth!==size){size=$('plot').clientWidth;draw()}}).observe($('plot'));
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
