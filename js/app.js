const app=document.querySelector('#app'),notice=document.querySelector('#notice');
const PREFS='split-online-preferences-v1';
let prefs={codes:[],selves:{}},trips=new Map(),tab='expenses',busy=false,loadSequence=0;
try{const p=JSON.parse(localStorage.getItem(PREFS));if(p&&Array.isArray(p.codes)&&p.selves&&typeof p.selves==='object')prefs=p;}catch{}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'₹'+n.toLocaleString('en-IN');
const code=()=>location.hash.slice(1).split('/')[0];
const current=()=>trips.get(code());
const friend=(t,id)=>(t.friends.find(f=>f.id===id)?.name||'Unknown')+(t.selfId===id?' (You)':'');
const avatar=name=>`<span class="avatar" aria-hidden="true">${esc(name.slice(0,1).toUpperCase())}</span>`;
const back=()=>'<button class="back" data-action="home">← Back to trip</button>';
function remember(){try{localStorage.setItem(PREFS,JSON.stringify(prefs));}catch{notice.textContent='Your trip is online, but this browser cannot remember its link. Save the shared link somewhere safe.';}}
function accept(t){t.selfId=prefs.selves[t.id]||null;trips.set(t.id,t);if(!prefs.codes.includes(t.id)){prefs.codes.unshift(t.id);remember();}return t;}
function setSelf(t,id){prefs.selves[t.id]=id;t.selfId=id;remember();}
function error(message){const el=document.querySelector('#form-error');if(el){el.hidden=false;el.textContent=message;}else notice.textContent=message;}
async function work(fn){if(busy)return;busy=true;app.querySelectorAll('button').forEach(b=>b.disabled=true);try{await fn();}catch(e){error(e.message);}finally{busy=false;app.querySelectorAll('button').forEach(b=>b.disabled=false);}}
async function mutate(action,data){const t=current();const result=await TripStore.call(action,t.id,data,t.version);return accept(result);}
function go(path=''){if(location.hash==='#'+path)render();else location.hash=path;}
async function load(){
 const sequence=++loadSequence,c=code();notice.textContent='';
 if(!c){render();return;}
 if(!/^[a-f0-9]{64}$/.test(c)){app.innerHTML='<h1>Check your trip link</h1><p>This is not an online trip link. Older browser-only trips have not been uploaded.</p><a href="#">Create an online trip</a>';return;}
 app.innerHTML='<p role="status">Opening your trip…</p>';
 try{const t=await TripStore.call('get',c);if(sequence!==loadSequence||code()!==c)return;accept(t);render();}
 catch(e){if(sequence!==loadSequence)return;app.innerHTML=`<h1>Could not open this trip</h1><p class="error">${esc(e.message)}</p><button data-action="refresh">Try again</button> <a href="#">All trips</a>`;}
}
function render(){
 const t=current(),route=location.hash.slice(1).split('/')[1];
 if(t){
   if(route==='identity'||!t.friends.some(f=>f.id===t.selfId))return identify(t);
   if(route==='friends')return crew(t);
   if(route==='expense')return expense(t,location.hash.slice(1).split('/')[2]);
   return home(t);
 }
 app.innerHTML=`<div class="intro"><span class="eyebrow muted">Good trips. Clear tabs.</span><h1>Memories together.<br>Money sorted.</h1><p class="muted">One shared trip tab. Less maths, more moments.</p></div><section class="card"><h2>Create a trip</h2><form id="create"><label class="field">Your name<input name="selfName" required maxlength="50" placeholder="e.g. Kunal" autocomplete="given-name"></label><label class="field">Trip name<input name="name" required maxlength="80" placeholder="e.g. A weekend in Goa"></label><p class="hint">Anyone with the trip link can see and change it. A random code makes it hard to guess; it is not real privacy. No login needed.</p><p class="error" id="form-error" hidden role="alert"></p><button class="primary wide">Create trip →</button></form></section>${prefs.codes.length?`<h2>Your remembered trips</h2><p class="muted">These links are remembered on this browser. Trip data lives online.</p><div class="stack">${prefs.codes.map(c=>`<a class="card row" style="margin:0" href="#${esc(c)}"><span class="wrap">${esc(trips.get(c)?.name||'Open saved trip')}</span><span>↗</span></a>`).join('')}</div>`:''}<p class="split-note">Older browser-only trips are kept on this device and have not been uploaded automatically.</p>`;
 document.querySelector('#create').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),name=d.get('name').trim(),selfName=d.get('selfName').trim();if(!selfName)return error('Enter your name so we can include you in the trip.');if(!name)return error('Give your trip a name.');work(async()=>{const t=accept(await TripStore.call('create',null,{name,selfName}));setSelf(t,t.newFriendId);go(t.id);});};
}
function home(t){
 const b=SplitMath.balances(t),total=t.expenses.reduce((n,e)=>n+e.amount,0);
 app.innerHTML=`<a class="back" href="#">← All trips</a><div class="intro"><div class="row"><h1 class="wrap">${esc(t.name)}</h1><button class="mini" data-action="rename-trip">Rename</button></div><div class="row"><span class="muted">${t.friends.length} friends · All in INR</span><button class="mini" data-action="friends">Manage friends</button></div></div><p class="hint">${b[t.selfId]>0?`You get back ${money(b[t.selfId])}`:b[t.selfId]<0?`You owe ${money(-b[t.selfId])}`:"You're all square"} · <button class="mini" data-action="identity">Change who is you</button></p><section class="card hero"><span class="eyebrow">Total trip spending</span><div class="amount">${money(total)}</div><span>${t.expenses.length} expenses. Every rupee accounted for.</span></section><button class="primary wide" data-action="expense">＋ Add expense</button><div class="actions"><button data-action="share">Copy trip link</button><button data-action="refresh">Refresh trip</button></div><p class="split-note">Anyone with the link can view and edit. Changes refresh here every 20 seconds while this overview is open.</p><div class="tabs" role="group" aria-label="Trip views">${['expenses','balances','settle-up'].map(v=>`<button data-tab="${v}" class="${tab===v?'active':''}" aria-pressed="${tab===v}">${v==='settle-up'?'Settle up':v[0].toUpperCase()+v.slice(1)}</button>`).join('')}</div><div id="panel"></div>`;
 const panel=document.querySelector('#panel');
 if(tab==='expenses')panel.innerHTML=t.expenses.length?`<h2>The trip tab</h2><section class="card">${[...t.expenses].reverse().map(e=>`<div class="listrow"><div class="row"><div class="wrap"><h3>${esc(e.purpose)}</h3><p>${esc(friend(t,e.payer))} paid · ${e.between.length} sharing</p></div><span class="money">${money(e.amount)}</span></div><div class="row"><small>${esc(e.between.map(id=>friend(t,id)).join(', '))}</small><button class="mini" data-edit="${e.id}">Edit<span class="sr-only"> expense</span></button></div></div>`).join('')}</section>`:`<section class="card empty"><div class="symbol">◎</div><h2>The adventure starts here</h2><p class="muted">Add the crew, then your first expense. We'll take care of the split.</p><div class="stack"><button data-action="friends">Add friends</button><button data-action="expense">Add first expense →</button></div></section>`;
 if(tab==='balances')panel.innerHTML=`<h2>Everyone's balance</h2><p class="muted">Green gets back. Red pays. Everything adds up.</p><section class="card">${t.friends.map(f=>`<div class="row listrow">${avatar(f.name)}<div class="wrap" style="flex:1"><h3>${esc(friend(t,f.id))}</h3><small>${b[f.id]>0?'Gets back':b[f.id]<0?'Owes':'All square'}</small></div><span class="money ${b[f.id]>0?'positive':b[f.id]<0?'negative':''}">${b[f.id]>0?'+':b[f.id]<0?'−':''}${money(Math.abs(b[f.id]))}</span></div>`).join('')}</section>`;
 if(tab==='settle-up'){const payments=SplitMath.settle(b);panel.innerHTML=`<h2>A few payments. All sorted.</h2><p class="muted">Make these payments outside the app.</p>${payments.length?payments.map(p=>`<div class="settlement row"><div class="wrap"><strong>${esc(friend(t,p.from))} → ${esc(friend(t,p.to))}</strong><small>${esc(friend(t,p.from))} pays ${esc(friend(t,p.to))}</small></div><span class="money">${money(p.amount)}</span></div>`).join(''):`<section class="card empty"><div class="symbol">✓</div><h2>${t.expenses.length?'All square!':'Nothing to settle yet'}</h2><p class="muted">${t.expenses.length?'Nobody owes anything.':'Add an expense to see who pays whom.'}</p></section>`}<p class="split-note">Leftover rupees go to selected friends in their saved order. Suggested payments are not marked as paid.</p>`;}
}
function crew(t){
 app.innerHTML=`${back()}<h1>The travel crew</h1><p class="muted">Add everyone sharing this trip.</p><section class="card"><form id="friend"><label class="field">Friend's name<input name="name" required maxlength="50" placeholder="e.g. Ravi" autocomplete="off"></label><p class="error" id="form-error" hidden role="alert"></p><button class="primary wide">＋ Add friend</button></form></section><section class="card">${t.friends.map(f=>`<div class="listrow"><div class="row">${avatar(f.name)}<strong class="wrap" style="flex:1">${esc(friend(t,f.id))}</strong></div><div class="actions"><button class="mini" data-rename-friend="${f.id}">Rename</button><button class="mini danger" data-remove="${f.id}">Remove ${esc(friend(t,f.id))}</button></div></div>`).join('')}</section><button class="wide" data-action="home">Done →</button>`;
 document.querySelector('#friend').onsubmit=e=>{e.preventDefault();const name=new FormData(e.target).get('name').trim();if(!name)return error('Enter a friend name.');work(async()=>{await mutate('add_friend',{name});render();});};
}
function expense(t,id){
 const old=t.expenses.find(e=>e.id===id);
 if(id&&!old){app.innerHTML=`${back()}<p>This expense was removed. Return to the trip and refresh.</p>`;return;}
 app.innerHTML=`${back()}<h1>${old?'Edit expense':'Add an expense'}</h1><p class="muted">One person paid. Everyone chips in.</p><form id="expense"><label class="field">What was it for?<input name="purpose" required maxlength="100" placeholder="e.g. Dinner" value="${esc(old?.purpose||'')}"></label><label class="field">Amount in rupees<input name="amount" type="number" inputmode="numeric" min="1" max="1000000000" step="1" required placeholder="₹ 0" value="${old?.amount||''}"></label><label class="field">Who paid?<select name="payer">${t.friends.map(f=>`<option value="${f.id}" ${(old?old.payer:t.selfId)===f.id?'selected':''}>${esc(friend(t,f.id))}</option>`).join('')}</select></label><fieldset><legend>Split equally between</legend>${t.friends.map(f=>`<label class="choice"><input type="checkbox" name="between" value="${f.id}" ${!old||old.between.includes(f.id)?'checked':''}>${avatar(f.name)}<span>${esc(friend(t,f.id))}</span></label>`).join('')}</fieldset><p class="hint">Whole rupees only. Any leftover ₹1 goes to the first selected friends in this list.</p><p class="error" id="form-error" hidden role="alert"></p><button class="primary wide">${old?'Save changes':'Save expense'} →</button>${old?`<button type="button" class="danger wide" style="margin-top:12px" data-delete="${old.id}">Delete expense</button>`:''}</form>`;
 document.querySelector('#expense').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),amount=Number(d.get('amount')),purpose=d.get('purpose').trim(),between=d.getAll('between');if(!purpose)return error('Tell us what the expense was for.');if(!Number.isSafeInteger(amount)||amount<1||amount>1000000000)return error('Enter a positive whole-rupee amount, up to ₹1,00,00,00,000.');if(!between.length)return error('Choose at least one friend to split with.');work(async()=>{await mutate('save_expense',{id:old?.id||null,purpose,amount,payer:d.get('payer'),between});tab='expenses';go(t.id);});};
}
function identify(t){
 app.innerHTML=`<h1>Which friend is you?</h1><p class="muted">Choose your name for this browser. This is a label, not a login. Everyone with this link has the same access.</p><form id="identity"><label class="field">Choose your name<select name="existing"><option value="">I'm not listed — add my name</option>${t.friends.map(f=>`<option value="${f.id}" ${t.selfId===f.id?'selected':''}>${esc(f.name)}</option>`).join('')}</select></label><label class="field">Your name, if not listed<input name="newName" maxlength="50" autocomplete="given-name" placeholder="e.g. Kunal"></label><p class="error" id="form-error" hidden role="alert"></p><button class="primary wide">Save who is me →</button></form>`;
 document.querySelector('#identity').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),existing=d.get('existing'),name=d.get('newName').trim();if(!existing&&!name)return error('Choose a friend or enter your name.');work(async()=>{let updated=t,id=existing;if(!existing){updated=await mutate('add_friend',{name});id=updated.newFriendId;}if(!updated.friends.some(f=>f.id===id))throw Error('Choose a friend in this trip.');setSelf(updated,id);go(t.id);});};
}
app.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||busy)return;const t=current(),a=b.dataset.action;
 if(b.dataset.tab){tab=b.dataset.tab;home(t);return;}
 if(a==='home')return go(t.id);
 if(a==='refresh')return work(load);
 if(['friends','expense','identity'].includes(a))return go(t.id+'/'+a);
 if(a==='share'){const link=location.href.split('#')[0]+'#'+t.id;work(async()=>{try{await navigator.clipboard.writeText(link);notice.textContent='Trip link copied. Anyone with it can view and edit.';}catch{app.insertAdjacentHTML('afterbegin',`<label class="field">Copy this trip link<input readonly value="${esc(link)}"></label>`);}});return;}
 if(a==='rename-trip'){const name=prompt('Trip name',t.name);if(name===null)return;work(async()=>{await mutate('rename_trip',{name});render();});return;}
 if(b.dataset.renameFriend){const id=b.dataset.renameFriend,name=prompt('Friend name',t.friends.find(f=>f.id===id).name);if(name===null)return;work(async()=>{await mutate('rename_friend',{id,name});render();});return;}
 if(b.dataset.edit)return go(t.id+'/expense/'+b.dataset.edit);
 if(b.dataset.remove){const id=b.dataset.remove;if(id===t.selfId)return alert('Choose another friend as you before removing yourself.');if(confirm('Remove this friend? Friends used in expenses cannot be removed.'))work(async()=>{await mutate('remove_friend',{id});render();});return;}
 if(b.dataset.delete&&confirm('Delete this expense for everyone? Balances will update.'))work(async()=>{await mutate('delete_expense',{id:b.dataset.delete});go(t.id);});
});
window.addEventListener('hashchange',()=>{if(current()){++loadSequence;render();}else load();window.scrollTo(0,0);});
setInterval(async()=>{const t=current();if(!t||busy||document.hidden||location.hash.slice(1).includes('/'))return;const activeCode=t.id;try{const fresh=await TripStore.call('get',activeCode);if(code()===activeCode&&!busy&&!location.hash.slice(1).includes('/')&&fresh.version>=(current()?.version||0)){const changed=fresh.version!==current()?.version;accept(fresh);if(changed)render();}}catch{notice.textContent='Could not refresh online. Check your connection and tap Refresh trip.';}},20000);
load();
