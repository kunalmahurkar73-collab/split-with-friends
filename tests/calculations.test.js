const assert=require('node:assert/strict');
const {balances,settle}=require('../js/calculations.js');
const friends=['a','b','c'].map(id=>({id}));
assert.deepEqual(balances({friends,expenses:[]}),{a:0,b:0,c:0});
assert.deepEqual(balances({friends,expenses:[{payer:'a',amount:100,between:['a','b','c']}]}),{a:66,b:-33,c:-33});
assert.deepEqual(balances({friends,expenses:[{payer:'a',amount:1,between:['c','b']}]}),{a:1,b:-1,c:0});
for(let i=1;i<=200;i++){
 const t={friends,expenses:[{payer:'a',amount:i,between:['a','b','c']},{payer:'c',amount:73,between:['a','b']}]};
 const b=balances(t);assert.equal(Object.values(b).reduce((a,n)=>a+n,0),0);
 const payments=settle(b);for(const p of payments){assert(p.amount>0&&Number.isInteger(p.amount));b[p.from]+=p.amount;b[p.to]-=p.amount;}
 assert(Object.values(b).every(n=>n===0));assert(payments.length<=friends.length-1);
}
console.log('Passed: empty trip, remainder allocation, excluded payer, 200 balanced settlement cases.');
