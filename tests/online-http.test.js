// Runs against the configured project using only its public browser key.
// Test trips have a unique TEST_online_ name; remove only that fixture afterwards.
const assert=require('node:assert/strict');
require('../js/online.js');
const {balances,settle}=require('../js/calculations.js');
(async()=>{
  const name='TEST_online_'+Date.now();
  let t=await TripStore.call('create',null,{name,selfName:'Asha'});
  const code=t.id,asha=t.newFriendId;
  console.log('Fixture for cleanup: '+name);
  t=await TripStore.call('add_friend',code,{name:'Ravi'},t.version);const ravi=t.newFriendId;
  t=await TripStore.call('add_friend',code,{name:'Meera'},t.version);const meera=t.newFriendId;
  t=await TripStore.call('save_expense',code,{purpose:'Hotel',amount:3000,payer:asha,between:[asha,ravi,meera]},t.version);
  t=await TripStore.call('save_expense',code,{purpose:'Dinner',amount:600,payer:ravi,between:[asha,ravi,meera]},t.version);
  const secondReader=await TripStore.call('get',code);
  assert.deepEqual(balances(secondReader),{[asha]:1800,[ravi]:-600,[meera]:-1200});
  assert.deepEqual(settle(balances(secondReader)),[{from:meera,to:asha,amount:1200},{from:ravi,to:asha,amount:600}]);
  await assert.rejects(()=>TripStore.call('get','0'.repeat(64)),/Trip not found/);
  await assert.rejects(()=>TripStore.call('add_friend',code,{name:'Stale'},0),/changed on another device/);
  t=await TripStore.call('save_expense',code,{purpose:'Taxi',amount:300,payer:asha,between:[ravi,meera]},t.version);
  assert.deepEqual(balances(t),{[asha]:2100,[ravi]:-750,[meera]:-1350});
  t=await TripStore.call('save_expense',code,{purpose:'Snacks',amount:100,payer:asha,between:[meera,ravi,asha]},t.version);
  assert.deepEqual(balances(t),{[asha]:2166,[ravi]:-783,[meera]:-1383});
  await assert.rejects(()=>TripStore.call('save_expense',code,{purpose:'Invalid',amount:100,payer:asha,between:[]},t.version),/at least one/);
  const taxi=t.expenses.find(e=>e.purpose==='Taxi');
  t=await TripStore.call('save_expense',code,{id:taxi.id,purpose:'Taxi',amount:600,payer:asha,between:[ravi,meera]},t.version);
  assert.equal(t.expenses.reduce((n,e)=>n+e.amount,0),4300);
  t=await TripStore.call('delete_expense',code,{id:taxi.id},t.version);
  assert.deepEqual(balances(t),{[asha]:1866,[ravi]:-633,[meera]:-1233});
  const source=require('node:fs').readFileSync('js/online.js','utf8');
  const url=source.match(/const url='([^']+)'/)[1],key=source.match(/const key='([^']+)'/)[1];
  for(const table of ['trips','friends','expenses','expense_shares']){
    const response=await fetch(url+'/rest/v1/'+table+'?select=*',{headers:{apikey:key}});
    assert([401,403].includes(response.status),'Direct table read must be denied: '+table);
  }
  console.log('PASS: public HTTP create, independent reader, exact Goa settlement, subset split, remainder, stale-write rejection, invalid split, edit/delete, and direct-table denial.');
})().catch(e=>{console.error(e.message);process.exitCode=1;});
