import {replay,limit} from './trial-model.mjs';
import {skills} from './model.mjs';
const el=id=>document.getElementById(id),rows=[];
let session,kind,exported=true;
window.addEventListener('beforeunload',e=>{if(!exported){e.preventDefault();e.returnValue='';}});
function render(){
 el('list').replaceChildren(...rows.map(r=>{
 const label=document.createElement('label'),input=document.createElement('input');
 label.textContent=r.id+' · '+r.arm+' · điểm sau';input.type='number';input.min=0;input.max=10;input.step=.1;input.value=r.post;
 input.onchange=()=>{if(!input.checkValidity()){input.reportValidity();input.value=r.post;return;}r.post=input.value===''?'':String(Number(input.value));exported=false;render();};label.append(input);
 const box=document.createElement('div'),link=document.createElement('a');
 const assignment={kind,session,id:r.id,arm:r.arm};
 link.href='trial.html#'+new URLSearchParams(assignment);link.textContent='Mở hoặc sao chép liên kết luyện riêng';
 const audit=document.createElement('label'),file=document.createElement('input'),result=document.createElement('p');
 file.type='file';file.accept='.json';audit.append('Đối chiếu nhật ký đã nhận',file);
 result.textContent=r.audit||'';result.setAttribute('role','status');
 file.onchange=async()=>{
   try{
     const f=file.files[0];if(!f||f.size>20000)throw Error('Tệp không hợp lệ.');
     const events=replay(assignment,JSON.parse(await f.text()));
     const counts=skills.map((skill,i)=>skill.name+' '+events.filter(e=>e.skill===i&&e.ok).length+'/'+events.filter(e=>e.skill===i).length);
     result.textContent=events.length+'/'+limit+' lượt · đúng/đã làm: '+counts.join(' · ');r.audit=result.textContent;
   }catch(err){result.textContent='Chưa đối chiếu được. '+err.message;r.audit=result.textContent;}
 };
 box.append(label,link,audit,result);return box;
 }));
 el('summary').textContent=['fixed','adaptive'].map(group=>{
 const records=rows.filter(r=>r.arm===group),paired=records.filter(r=>r.post!=='');
 const gain=paired.reduce((sum,r)=>sum+Number(r.post)-r.pre,0);
 return group+': '+paired.length+'/'+records.length+' cặp đủ điểm'+(paired.length?', tiến bộ trung bình '+(gain/paired.length).toFixed(2):'');
 }).join(' · ');el('export').hidden=!rows.length;
}
el('setup').onsubmit=e=>{e.preventDefault();kind=el('kind').value;session=crypto.randomUUID();el('session').textContent=kind+' · '+session;el('setup').hidden=true;el('resume').hidden=true;el('record').hidden=false;};
el('record').onsubmit=e=>{e.preventDefault();rows.push({id:crypto.randomUUID(),arm:el('arm').value,pre:Number(el('pre').value),post:el('post').value===''?'':String(Number(el('post').value))});exported=false;el('pre').value=el('post').value='';render();};
el('export').onclick=()=>{const lines=['type,session,participant,arm,pre,post',...rows.map(r=>[kind,session,r.id,r.arm,r.pre,r.post].join(','))];const url=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=kind+'-'+session+'.csv';a.click();exported=true;setTimeout(()=>URL.revokeObjectURL(url),1000);};

el('importfile').onchange=async()=>{
 try{
  const file=el('importfile').files[0];if(!file || file.size>2_000_000)throw Error();
  const [header,...lines]=(await file.text()).trim().split(/\r?\n/);
  if(header!=='type,session,participant,arm,pre,post'||!lines.length)throw Error();
  const uuid=/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
  const score=s=>/^(?:[0-9](?:\.[0-9])?|10(?:\.0)?)$/.test(s);
  const parsed=lines.map(line=>line.split(','));
  const [type,sid]=parsed[0],ids=new Set();
  if(!['DEMO','RESEARCH'].includes(type)||!uuid.test(sid))throw Error();
  const records=parsed.map(fields=>{
   const [t,s,id,arm,pre,post]=fields;
   if(fields.length!==6||t!==type||s!==sid||!uuid.test(id)||ids.has(id)||!['adaptive','fixed'].includes(arm)||!score(pre)||(post!==''&&!score(post)))throw Error();
   ids.add(id);return {id,arm,pre:Number(pre),post};
  });
  rows.push(...records);kind=type;session=sid;el('session').textContent=kind+' · '+session;
  el('setup').hidden=true;el('resume').hidden=true;el('record').hidden=false;render();
 }catch{el('importmsg').textContent='Không đọc được phiên. Hãy chọn CSV nguyên bản do trang này xuất.';}
};
