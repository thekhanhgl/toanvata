import {limit,nextItem,replay,validAssignment} from './trial-model.mjs';
import {skills} from './model.mjs';
const el=id=>document.getElementById(id);
window.addEventListener('hashchange',()=>location.reload());
const a=Object.fromEntries(new URLSearchParams(location.hash.slice(1)));
if(validAssignment(a))run();
function run(){
  const assignment={kind:a.kind,session:a.session,id:a.id,arm:a.arm};
  const key=['pks.trial.v1',a.kind,a.session,a.id,a.arm].join('.');
  let trace,events,item,raw;
  try{
    raw=localStorage.getItem(key);
    trace=raw===null?{version:1,assignment,responses:[]}:JSON.parse(raw);
    events=replay(assignment,trace);
  }catch{el('warning').textContent='Không đọc được nhật ký trên máy. Liên hệ giáo viên trước khi tiếp tục.';return;}
  el('assigned').textContent=a.kind+' · Mã người tham gia …'+a.id.slice(-8)+' · '+(a.arm==='fixed'?'Thứ tự cố định':'Thích ứng');
  el('panel').hidden=el('record').hidden=false;
  function show(){
    item=nextItem(assignment,events);
    el('step').textContent=item?'Lượt '+(events.length+1)+' / '+limit:'Đã hoàn thành '+limit+' lượt';
    el('vi').textContent=item?.vi||'Hãy tải nhật ký để giáo viên đối chiếu.';
    el('en').textContent=item?.en||'';el('reason').textContent=item?.reason||'';
    el('next').hidden=true;el('form').hidden=!item;
    el('feedback').textContent='';el('answer').value='';
  }
  el('form').onsubmit=e=>{
    e.preventDefault();
    const answer=el('answer').valueAsNumber;
    if(!item||!Number.isFinite(answer))return;
    const updated={...trace,responses:[...trace.responses,{skill:item.skill,variant:item.variant,answer}]};
    try{
      if(localStorage.getItem(key)!==raw){el('warning').textContent='Lượt luyện đã đổi ở cửa sổ khác. Tải lại trang để tiếp tục.';return;}
      const serialized=JSON.stringify(updated);localStorage.setItem(key,serialized);raw=serialized;
    }catch{el('warning').textContent='Máy chưa lưu được câu này. Tải nhật ký các câu trước và báo giáo viên.';return;}
    trace=updated;events=replay(assignment,trace);
    el('feedback').textContent=(answer===item.answer?'Đúng. ':'Đáp số đúng là '+item.answer+'. ')+skills[item.skill].hint;
    item=null;el('form').hidden=true;el('next').hidden=false;
    el('next').textContent=events.length===limit?'Kết thúc':'Câu tiếp theo';
  };
  el('next').onclick=show;
  el('download').onclick=()=>{
    const u=URL.createObjectURL(new Blob([JSON.stringify(trace)],{type:'application/json'}));
    const link=document.createElement('a');link.href=u;link.download=a.kind+'-'+a.id+'-vector-v1.json';link.click();setTimeout(()=>URL.revokeObjectURL(u),1000);
  };
  show();
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
