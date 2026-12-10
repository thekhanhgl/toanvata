import {bank} from './bank.mjs';
import {assemble,score} from './model.mjs';
const work=document.querySelector('#work'), archive=document.querySelector('#archive');
const byId=new Map(bank.map(q=>[q.id,q])), storage='pks-exam-v1';
const sources={2025:'https://www.mathvn.com/2025/06/e-thi-tot-nghiep-thpt-2025-mon-toan-ma.html',2026:'https://xaydungchinhsach.chinhphu.vn/thi-tot-nghiep-thpt-2026-de-thi-mon-toan-vua-suc-co-tinh-phan-hoa-ro-ret-119260611164121523.htm'};
for(const [year,form,count] of [[2026,'0103',5],[2025,'0101',4]]) {
  const details=document.createElement('details');
  details.innerHTML='<summary>'+year+' · Mã đề '+form+'</summary>';
  details.addEventListener('toggle',()=>{
    if(!details.open||details.children.length>1)return;
    const block=document.createElement('div');
    block.innerHTML='<p><a href="'+sources[year]+'">Nguồn bản đề</a> · <a href="assets/'+year+'-key.webp">Bảng đáp án chính thức</a></p>';
    for(let i=1;i<=count;i++)block.insertAdjacentHTML('beforeend','<a href="assets/'+year+'-'+i+'.webp"><img loading="lazy" alt="Đề '+year+', ảnh '+i+'" src="assets/'+year+'-'+i+'.webp"></a>');
    details.append(block);
  });
  archive.append(details);
}
let state;
try {
  const s=JSON.parse(localStorage.getItem(storage));
  if(s?.ids?.length===22&&s.ids.every(id=>byId.has(id))&&Number.isFinite(s.end)&&Number.isInteger(s.pos)&&s.pos>=0&&s.pos<22&&s.answers&&typeof s.answers==='object')state=s;
} catch {}
function save(){try{localStorage.setItem(storage,JSON.stringify(state));}catch{document.querySelector('#notice').textContent='Trình duyệt chưa lưu được bài. Hãy giữ trang này mở.';}}
function newExam(){state={ids:assemble(),pos:0,answers:{},end:Date.now()+90*60000,done:false};save();render();}
function finish(){state.done=true;save();render();}
function tick(){
  if(!state||state.done)return;
  const secs=Math.ceil((state.end-Date.now())/1000);
  if(secs<=0){finish();return;}
  const clock=work.querySelector('output');
  if(clock)clock.textContent=Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0');
}
function render(){
  if(!state){work.innerHTML='<h2>Thi thử 90 phút</h2><p>Mỗi đề gồm 12 câu chọn đáp án, 4 câu đúng/sai và 6 câu trả lời ngắn. Mỗi phần lấy một nửa số câu từ mỗi năm. Hệ thống ưu tiên đề bao phủ nhiều chủ đề. Bài đang làm được lưu trên thiết bị này.</p><button id="start">Tạo đề và bắt đầu</button>';work.querySelector('button').onclick=newExam;return;}
  if(state.done){
    const items=state.ids.map(id=>byId.get(id));
    const pts=q=>score(q,state.answers[q.id]);
    const total=items.reduce((v,q)=>v+pts(q),0);
    work.innerHTML='<h2>Kết quả thi thử · '+total.toLocaleString('vi-VN',{maximumFractionDigits:2})+'/10</h2><p>Điểm của lượt luyện này. Đối chiếu từng câu với đề gốc bên dưới.</p><table><thead><tr><th>Câu</th><th>Đề gốc</th><th>Em chọn</th><th>Đáp án</th><th>Điểm</th></tr></thead><tbody>'+items.map((q,i)=>'<tr><td>'+(i+1)+'</td><td>'+q.year+' · '+q.form+' · '+q.section+'.'+q.number+'</td><td data-answer></td><td>'+q.key+'</td><td>'+pts(q)+'</td></tr>').join('')+'</tbody></table><p><button>Tạo đề thử mới</button></p>';work.querySelectorAll('[data-answer]').forEach((cell,i)=>{
      const q=items[i], value=state.answers[q.id];
      cell.textContent=q.section==='II'?Array.from({length:4},(_,j)=>value?.[j]||'–').join(''):(value||'–');
    });
    const lost=new Map();
    for(const q of items){
      const gap=score(q,q.key)-pts(q);
      if(gap>0)lost.set(q.topic,(lost.get(q.topic)||0)+gap);
    }
    if(lost.size){
      const note=document.createElement('p');
      note.textContent='Nên ôn lại theo số điểm còn mất trong lượt này: '+[...lost].sort((a,b)=>b[1]-a[1]).slice(0,3).map(([topic,gap])=>topic+' ('+gap.toLocaleString('vi-VN')+' điểm)').join(', ')+'.';
      work.querySelector('table').before(note);
    }
    work.querySelector('button').onclick=newExam;return;
  }
  const q=byId.get(state.ids[state.pos]);
  work.innerHTML='<div class="bar"><h2>Thi thử · Phần '+q.section+'</h2><span>Còn <output></output></span></div><label>Đến câu <select></select></label><h3>Câu '+(state.pos+1)+' / 22</h3><div id="scan"></div><fieldset><legend>Trả lời</legend></fieldset><div class="controls"><button id="prev">Câu trước</button><button id="next">Câu tiếp</button><button id="submit">Nộp bài</button></div>';
  const select=work.querySelector('select');
  state.ids.forEach((id,i)=>select.add(new Option(String(i+1),i)));
  select.value=state.pos;select.onchange=()=>move(Number(select.value));
  for(const [page,top,bottom] of q.parts){
    const piece=document.createElement('div');piece.className='piece';piece.style.aspectRatio='580 / '+(bottom-top);
    const img=new Image();img.src='assets/'+q.year+'-'+page+'.webp';img.alt='Nội dung câu '+q.number+' phần '+q.section+', đề '+q.year;img.style.top=(-100*top/(bottom-top))+'%';piece.append(img);work.querySelector('#scan').append(piece);
  }
  const field=work.querySelector('fieldset');
  if(q.section==='III'){
    const input=document.createElement('input');input.type='text';input.inputMode='decimal';input.setAttribute('aria-label','Kết quả số');input.placeholder='Nhập kết quả số';input.value=state.answers[q.id]??'';input.oninput=()=>{state.answers[q.id]=input.value;save();};field.append(input);
  }else{
    const multiple=q.section==='II';
    for(let i=0;i<(multiple?4:1);i++){
      const row=document.createElement('div');row.className='choices';
      if(multiple)row.append('Ý '+('abcd'[i])+' ');
      for(const value of multiple?['Đ','S']:['A','B','C','D']){
        const label=document.createElement('label'),input=document.createElement('input');input.type='radio';input.name='choice'+i;input.value=value;
        input.checked=(multiple?state.answers[q.id]?.[i]:state.answers[q.id])===value;
        input.onchange=()=>{if(multiple){(state.answers[q.id]??=[])[i]=value;}else state.answers[q.id]=value;save();};
        label.append(input,value==='Đ'?'Đúng':value==='S'?'Sai':value);row.append(label);
      }
      field.append(row);
    }
  }
  function move(i){state.pos=i;save();render();}
  for(const [id,delta] of [['prev',-1],['next',1]]){const b=work.querySelector('#'+id);b.disabled=state.pos+delta<0||state.pos+delta>=22;b.onclick=()=>move(state.pos+delta);}
  work.querySelector('#submit').onclick=()=>{if(confirm('Nộp bài ngay? Các câu bỏ trống sẽ không được điểm.'))finish();};tick();
}
render();setInterval(tick,1000);
