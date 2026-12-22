'use strict';
// Solo las demos de Surco comparten el inventario local del navegador.
const SurcoStock=(()=>{
  const key='if:gestion:panel-v1', storeKey='if:surco:orders-v1';
  const opening=[0,42,33,20,22,51,11];
  const sample=[[1,5,2,1],[3,4,1],[1,6,5,1],[4,2,2,3,1],[3,6],[1,1,4,3,5],[2,1,3,6,5,1],[4,2],[1,5,6],[1,2],[3,1,2],[1,4],[1,6,2],[3,5]];
  const amount=(orders,id)=>orders.reduce((n,o)=>n+o.items.reduce((a,item)=>a+(item.id===id?item.qty:0),0),0);
  function read(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
  function relative(date,days){
    const t=new Date(date);
    t.setDate(t.getDate()-days);
    return t;
  }
  function localSale(id,p,qty,date,initial=0){
    const total=p.price*qty;
    return {id,items:[{id:p.id,name:p.name,qty,price:p.price}],total,subtotal:total,discount:0,shipping:0,delivery:'Retiro en Tigre',payment:'Efectivo',date,initial};
  }
  const units=(i,j)=>(j===1&&i%2===1)?2:1;
  sample.forEach((ids,i)=>ids.forEach((id,j)=>opening[id]-=units(i,j)));
  function examples(base){
    let seq=1270;
    return sample.flatMap((ids,i)=>ids.map((id,j)=>{
      const t=relative(base,i);
      if(i===0)t.setTime(Math.max(+new Date(t).setHours(0,0,0,0),t.getTime()-(j+1)*900000));
      else t.setHours(18-j,22);
      return localSale('SU-'+seq--,tienda.products.find(p=>p.id===id),units(i,j),t.toISOString(),i?3:[0,1,2,3][j]);
    }));
  }
  function snapshot(state=read(key)){
    const online=read(storeKey);
    const sales=[...(Array.isArray(online)?online:[]),...(state?.manual||[])];
    const net=id=>opening[id]+(state?.moves?.[id]||0)-amount(sales,id);
    return {sales,net,available:id=>Math.max(0,net(id))};
  }
  // Una caja y una compra en pestañas distintas pueden disputar la última unidad.
  function transaction(fn){
    if(/^https?:$/.test(location.protocol) && navigator.locks)return navigator.locks.request('if:surco:stock',fn);
    return fn();
  }
  return {key,storeKey,read,relative,localSale,amount,examples,snapshot,transaction};
})();
