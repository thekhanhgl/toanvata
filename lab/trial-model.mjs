import {question,recommend,skills} from './model.mjs';

export const limit=18;
const uuid=/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
export function validAssignment(a){
  return a && ['DEMO','RESEARCH'].includes(a.kind) && uuid.test(a.session) &&
    uuid.test(a.id) && ['fixed','adaptive'].includes(a.arm);
}
export function nextItem(assignment,events){
  if(events.length>=limit)return null;
  const task=assignment.arm==='fixed'
    ? {skill:events.length%skills.length,reason:'Luân phiên ba kỹ năng theo thứ tự đã định.'}
    : recommend(events,events.length+1);
  const variant=events.filter(e=>e.skill===task.skill).length;
  return {...task,variant,...question(task.skill,variant)};
}
export function replay(assignment,trace){
  if(!validAssignment(assignment)||trace?.version!==1||!validAssignment(trace.assignment)||
     ['kind','session','id','arm'].some(k=>assignment[k]!==trace.assignment[k]))
    throw Error('Mã phiên, người tham gia hoặc nhóm không khớp.');
  if(!Array.isArray(trace.responses)||trace.responses.length>limit)throw Error('Số lượt không hợp lệ.');
  const events=[];
  for(const row of trace.responses){
    const q=nextItem(assignment,events);
    if(!row||row.skill!==q.skill||row.variant!==q.variant||!Number.isFinite(row.answer))
      throw Error('Không tái hiện được câu ở lượt '+(events.length+1)+'.');
    events.push({skill:q.skill,ok:row.answer===q.answer,at:events.length+1});
  }
  return events;
}
