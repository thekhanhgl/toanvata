import {bank} from './bank.mjs';
export const sections=['I','II','III'];
function shuffle(items,random) {
  const result=[...items];
  for(let i=result.length-1;i>0;i--) {
    const j=Math.floor(random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
function candidate(random) {
  return sections.flatMap(section=>{
    const pool=bank.filter(q=>q.section===section);
    const selected=[2025,2026].flatMap(year=>shuffle(pool.filter(q=>q.year===year),random).slice(0,pool.length/4));
    return shuffle(selected,random);
  });
}
export function assemble(random=Math.random) {
  // Prefer broad topic coverage, break ties by lower topic concentration.
  let best=[], bestValue=-Infinity;
  for(let attempt=0;attempt<24;attempt++){
    const questions=candidate(random), counts=new Map();
    for(const q of questions) counts.set(q.topic,(counts.get(q.topic)||0)+1);
    const concentration=[...counts.values()].reduce((sum,n)=>sum+n*n,0);
    const value=1000*counts.size-concentration;
    if(value>bestValue){best=questions;bestValue=value;}
  }
  return best.map(q=>q.id);
}
function numeric(value) {
  const text=String(value??'').trim().replace(',','.');
  return /^[+-]?\d+(\.\d+)?$/.test(text)?Number(text):NaN;
}
export function score(q,answer) {
  if(q.section==='I') return answer===q.key?0.25:0;
  if(q.section==='III') return numeric(answer)===numeric(q.key)?0.5:0;
  const count=[...q.key].filter((letter,i)=>answer?.[i]===letter).length;
  return [0,0.1,0.25,0.5,1][count];
}
