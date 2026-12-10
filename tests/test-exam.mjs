import assert from 'node:assert/strict';
import {bank} from '../exam/bank.mjs';
import {assemble,score,sections} from '../exam/model.mjs';
import {recommend} from '../lab/model.mjs';
const map=new Map(bank.map(q=>[q.id,q]));
assert.equal(map.size,44);
const forms=new Set();
for(let round=0;round<1000;round++){
  const ids=assemble();forms.add(ids.join(','));
  assert.equal(new Set(ids).size,22);
  const questions=ids.map(id=>map.get(id));
  for(const [i,section] of sections.entries()){
    const pool=questions.filter(q=>q.section===section);
    assert.equal(pool.length,[12,4,6][i]);
    assert.equal(pool.filter(q=>q.year===2025).length,pool.length/2);
  }
  assert.equal(questions.reduce((s,q)=>s+score(q,q.key),0),10);
  assert.equal(questions.reduce((s,q)=>s+score(q,null),0),0);
}
assert.ok(forms.size>1);
const tf={section:'II',key:'ĐSĐS'};
for(let n=0;n<=4;n++)assert.equal(score(tf,tf.key.slice(0,n)),[0,.1,.25,.5,1][n]);
assert.equal(score({section:'III',key:'1,04'},'1.040'),.5);
for(const bad of ['',' ','0x1','Infinity'])assert.equal(score({section:'III',key:'0'},bad),0);
const events=[];
for(let i=0;i<60;i++){
  const {skill}=recommend(events,i);assert.equal(skill,i%3);
  events.push({skill,ok:false,at:i});
}
console.log('PASS · 44 nguồn, 1.000 đề SYNTHETIC, thang điểm và 60 lượt sai liên tục.');
