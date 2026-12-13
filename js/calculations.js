/* Whole rupees only. Any remainder goes to participants in saved friend order. */
(function(root){
  function balances(trip){
    const result=Object.fromEntries(trip.friends.map(f=>[f.id,0]));
    for(const e of trip.expenses){
      result[e.payer]+=e.amount;
      if(e.shares){for(const [id,share] of Object.entries(e.shares))result[id]-=share;continue;}
      const people=trip.friends.filter(f=>e.between.includes(f.id));
      const share=Math.floor(e.amount/people.length), extra=e.amount%people.length;
      people.forEach((f,i)=>result[f.id]-=share+(i<extra?1:0));
    }
    return result;
  }
  function settle(values){
    const creditors=Object.entries(values).filter(([,v])=>v>0).map(([id,v])=>({id,n:v}));
    const debtors=Object.entries(values).filter(([,v])=>v<0).map(([id,v])=>({id,n:-v}));
    const payments=[];
    while(creditors.length&&debtors.length){
      creditors.sort((a,b)=>b.n-a.n);debtors.sort((a,b)=>b.n-a.n);
      const c=creditors[0],d=debtors[0],amount=Math.min(c.n,d.n);
      payments.push({from:d.id,to:c.id,amount});c.n-=amount;d.n-=amount;
      if(!c.n)creditors.shift();if(!d.n)debtors.shift();
    }
    return payments;
  }
  root.SplitMath={balances,settle};
  if(typeof module!=='undefined')module.exports=root.SplitMath;
})(typeof window!=='undefined'?window:globalThis);
