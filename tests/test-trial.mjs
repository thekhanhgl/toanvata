import assert from 'node:assert/strict';
import {limit,nextItem,replay} from '../lab/trial-model.mjs';
const assignment={kind:'DEMO',id:'00000000-0000-4000-8000-000000000001',session:'00000000-0000-4000-8000-000000000002'};
for(const weak of [0,1,2]){
 for(const arm of ['fixed','adaptive']){
  const a={...assignment,arm},trace={version:1,assignment:a,responses:[]};
  let events=[];
  while(events.length<limit){
    const q=nextItem(a,events);
    trace.responses.push({skill:q.skill,variant:q.variant,answer:q.answer+Number(q.skill===weak)});
    events=replay(a,trace);
  }
  assert.equal(nextItem(a,events),null);
  assert.equal(events.filter(e=>e.skill===weak).length,arm==='fixed'?6:12);
  assert.throws(()=>replay({...a,kind:'RESEARCH'},trace));
  assert.throws(()=>replay({...a,id:a.session},trace));
  assert.throws(()=>replay({...a,arm:arm==='fixed'?'adaptive':'fixed'},trace));
  assert.throws(()=>replay(a,{...trace,responses:[...trace.responses,trace.responses[0]]}));
  const changed=structuredClone(trace);changed.responses[3].variant+=1;assert.throws(()=>replay(a,changed));
 }
}
console.log('PASS · 3 kỹ năng giả định × 2 chế độ, giới hạn 18 lượt và kiểm tra nhật ký');
