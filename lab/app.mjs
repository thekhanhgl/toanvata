import {skills,profile,recommend,question} from './model.mjs';
const el=id=>document.getElementById(id);
const mode=new URLSearchParams(location.search).get('mode')==='fixed'?'fixed':'adaptive';
el('mode').value=mode;el('mode').onchange=()=>{const u=new URL(location.href);u.searchParams.set('mode',el('mode').value);location.assign(u);};
const key='pks.vector.practice.v1.'+mode;
let events=[],saved=true;
try{
 const data=JSON.parse(localStorage.getItem(key)||'[]');
 if(!Array.isArray(data)||!data.every(e=>e&&Number.isInteger(e.skill)&&skills[e.skill]&&typeof e.ok==='boolean'&&Number.isFinite(e.at))) throw Error();
 events=data;
}catch{saved=false;el('saveStatus').textContent='Bộ nhớ không đọc được. Phiên này chỉ chạy tạm thời.'}
let task, item, locked=false;
function translate(){el('prompt').textContent=el('lang').value==='bi'?item.vi+' '+item.en:item[el('lang').value];}
function overview(){el('scores').replaceChildren(...skills.map((s,i)=>{
 const p=document.createElement('p'),bar=document.createElement('progress'),v=profile(events,i);
 p.textContent=s.name+' · '+(v.count?Math.round(100*v.score)+'% trên '+v.count+' lượt gần nhất':'chưa có dữ liệu');
 bar.max=1;bar.value=v.count?v.score:0;p.append(bar);return p;
}));}
function start(){
 locked=false;task=mode==='fixed'?{skill:events.length%skills.length,reason:'Luyện lần lượt ba kỹ năng theo thứ tự cố định.'}:recommend(events);item=question(task.skill,events.filter(e=>e.skill===task.skill).length);
 const s=skills[task.skill];el('reason').textContent=task.reason;el('skill').textContent=s.name+' · '+s.term;
 el('lesson').href='../#/lesson/'+s.lesson;el('feedback').textContent='';el('next').hidden=true;el('quiz').hidden=false;el('answer').value='';translate();overview();
}
el('quiz').onsubmit=e=>{
 e.preventDefault();if(locked||!el('answer').value.trim())return;locked=true;
 const ok=Number(el('answer').value)===item.answer;
 events.push({skill:task.skill,ok,at:Date.now()});
 if(saved)try{localStorage.setItem(key,JSON.stringify(events));}catch{saved=false;el('saveStatus').textContent='Không lưu được. Kết quả hiện chỉ có trong phiên này.'}
 el('feedback').textContent=(ok?'Đúng. ':'Đáp số đúng là '+item.answer+'. ')+skills[task.skill].hint;el('next').hidden=false;el('quiz').hidden=true;overview();
};
el('log').onclick=()=>{
 const rows=['mode,skill,correct,at_ms',...events.map(e=>[mode,e.skill,Number(e.ok),e.at].join(','))];
 const url=URL.createObjectURL(new Blob([rows.join('\r\n')],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.download='practice-'+mode+'.csv';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
el('next').onclick=start;el('lang').onchange=translate;
el('speak').onclick=()=>{if(!window.speechSynthesis){el('feedback').textContent=item.en;return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(item.en);u.lang='en-US';u.onerror=()=>el('feedback').textContent=item.en;speechSynthesis.speak(u);};
function draw(){const x=Number(el('x').value),y=Number(el('y').value);el('vec').setAttribute('x2',20*x);el('vec').setAttribute('y2',-20*y);el('point').setAttribute('cx',20*x);el('point').setAttribute('cy',-20*y);el('measure').textContent='v = ('+x+', '+y+') · |v| = √'+(x*x+y*y)+' ≈ '+Math.hypot(x,y).toLocaleString('vi-VN',{maximumFractionDigits:2});}
const svg=document.querySelector('svg');
function move(e){const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());el('x').value=Math.round(p.x/20);el('y').value=Math.round(-p.y/20);draw();}
svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);move(e)};svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))move(e)};
el('x').oninput=el('y').oninput=draw;draw();start();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
