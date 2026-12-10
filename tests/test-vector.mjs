import assert from 'node:assert/strict';
import {skills,question,profile,recommend} from '../lab/model.mjs';
const test=(name,fn)=>{fn();console.log('PASS',name);};
test('SYNTHETIC cold start',()=>assert.equal(recommend([]).skill,0));
test('SYNTHETIC correct then wrong',()=>assert.equal(profile([{skill:0,ok:true},{skill:0,ok:false}],0).score,2/5));
test('SYNTHETIC unanswered first',()=>assert.equal(recommend([{skill:0,ok:false}]).skill,1));
test('SYNTHETIC rolling window',()=>assert.equal(profile(Array(8).fill({skill:0,ok:true}),0).count,6));
test('SYNTHETIC three-day review',()=>assert.match(recommend(skills.flatMap((_,skill)=>Array(3).fill({skill,ok:true,at:0})),4*86400000).reason,/ba ngày/));
test('SYNTHETIC 105 generated answers',()=>{for(let n=0;n<35;n++){let a=1+n%7,b=2+n%5;[b-a,Math.hypot(3*a,4*a),-a+2*b].forEach((answer,i)=>assert.equal(question(i,n).answer,answer));}});
