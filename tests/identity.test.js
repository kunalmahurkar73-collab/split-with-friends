const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function boot(saved,hash=''){
 const els={};const el=id=>els[id]||(els[id]={innerHTML:'',addEventListener(){},textContent:''});let storage=saved?JSON.stringify(saved):null;
 const ctx={console,document:{querySelector:el},location:{hash},localStorage:{getItem:()=>storage,setItem:(k,v)=>storage=v},FormData:class{constructor(v){this.v=v}get(k){return this.v[k]||''}getAll(k){return this.v[k]||[]}},confirm:()=>true,alert:()=>{},window:{addEventListener(){},scrollTo(){}},SplitMath:require('../js/calculations.js')};
 vm.createContext(ctx);vm.runInContext(fs.readFileSync('js/app.js','utf8'),ctx);
 return {ctx,els,run:s=>vm.runInContext(s,ctx),saved:()=>JSON.parse(storage)};
}
const b=boot();assert(b.els['#app'].innerHTML.includes('Your name'));
b.els['#create'].onsubmit({preventDefault(){},target:{name:'Goa',selfName:'   '}});assert(b.els['#form-error'].textContent.includes('Enter your name'));
b.els['#create'].onsubmit({preventDefault(){},target:{name:'Goa',selfName:' Kunal '}});
const trip=b.saved().trips[0];assert.equal(trip.friends.length,1);assert.equal(trip.friends[0].name,'Kunal');assert.equal(trip.selfId,trip.friends[0].id);
trip.friends.push({id:'asha',name:'Asha'});trip.expenses.push({id:'e',purpose:'Dinner',amount:100,payer:trip.selfId,between:[trip.selfId,'asha']});
const c=boot({trips:[trip]},'#'+trip.id);assert(c.els['#app'].innerHTML.includes('You get back ₹50'));c.run("expense(current())");assert(c.els['#app'].innerHTML.includes(`value="${trip.selfId}" selected`));
c.run("expense(current(),'e')");assert(c.els['#app'].innerHTML.includes('Kunal (You)'));
const old=JSON.parse(JSON.stringify(trip));delete old.selfId;const before=JSON.stringify(old.expenses);const d=boot({trips:[old]},'#'+old.id);assert(d.els['#app'].innerHTML.includes('Which friend is you?'));
d.els['#identity'].onsubmit({preventDefault(){},target:{existing:'asha'}});assert.equal(d.saved().trips[0].selfId,'asha');assert.equal(JSON.stringify(d.saved().trips[0].expenses),before);assert(d.els['#app'].innerHTML.includes('You owe ₹50'));
console.log('Passed: required name, creator inclusion, persisted identity, personal balance, payer default, and old-trip selection without expense changes.');
