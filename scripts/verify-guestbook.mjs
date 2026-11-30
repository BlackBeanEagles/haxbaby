import assert from 'node:assert/strict';
const base=process.argv[2]||'http://127.0.0.1:8787';
if(!['127.0.0.1','localhost'].includes(new URL(base).hostname))throw Error('Use a local test database. This check creates sample notes.');
const sender='test-'+crypto.randomUUID();const note='Local test note '+crypto.randomUUID();
async function call(method,body,identity=sender,path='/api/guestbook'){
 const response=await fetch(base+path,{method,headers:{Origin:base,'Content-Type':'application/json','oai-authenticated-user-id':identity},...(body?{body:JSON.stringify(body)}:{})});return {status:response.status,data:await response.json()};
}
assert.equal((await call('POST',{message:note})).status,202);
assert.equal((await call('GET')).data.notes.some(row=>row.message===note),false);
assert.equal((await call('GET',null,sender,'/api/guestbook?review=1')).status,403);
const queue=await call('GET',null,'local-reviewer','/api/guestbook?review=1');assert.equal(queue.status,200);
const pending=queue.data.notes.find(row=>row.message===note);assert.ok(pending);
assert.equal((await call('PATCH',{id:pending.id,action:'approve'},'local-reviewer')).status,200);
assert.equal((await call('GET')).data.notes.some(row=>row.id===pending.id),true);
assert.equal((await call('POST',{message:'A second local test note.'})).status,202);
assert.equal((await call('POST',{message:'A third local test note.'})).status,202);
assert.equal((await call('POST',{message:'An extra note should be limited.'})).status,429);
const nextQueue=await call('GET',null,'local-reviewer','/api/guestbook?review=1');
const next=nextQueue.data.notes.find(row=>row.message==='A second local test note.');assert.ok(next);
assert.equal((await call('PATCH',{id:next.id,action:'reject'},'local-reviewer')).status,200);
assert.equal((await call('GET')).data.notes.some(row=>row.id===next.id),false);
console.log('Guestbook: pending privacy, owner-only review, approval, rejection, and daily limit passed.');
