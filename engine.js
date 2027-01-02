'use strict';
const calc = (()=>{
  const GiB=2**30;
  function memory(model,cfg,weightGiB){
    const {ram,vram,ctx,quant,kv}=cfg;
    const cpu=vram===0;
    const reserve=cpu?0:cfg.reserve,buffer=cfg.buffer;
    const weight=weightGiB??model.sizes[quant]/GiB;
    const unit=2*model.layers*model.heads*model.dim*(kv==='F16'?2:34/32)/GiB;
    const cache=unit*ctx,extra=cache+buffer+reserve,total=weight+extra;
    const limit=cpu?Math.max(0,ram-4):vram;
    const remaining=limit-total;
    const max=Math.min(model.ctx,Math.max(0,Math.floor((limit-reserve-buffer-weight)/unit)));
    const needRam=4+(cpu?total:extra>=vram?weight+cache+buffer:Math.max(0,-remaining));
    let status=ctx>model.ctx?'context':(!cpu&&remaining>=0)?'fit':needRam>ram?'low':cpu||extra>=vram?'cpu':'mix';
    return {status,weight,cache,buffer,reserve,total,limit,remaining,max,needRam,unit};
  }
  function speed(a,b,n){return {pct:100*(b-a)/a,ta:n/a,tb:n/b,delta:n/b-n/a}}
  return {memory,speed};
})();
if(typeof module!=='undefined') module.exports=calc;
