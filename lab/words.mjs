const cards=[
 ['displacement','From A(1, 1) to B(4, 1), the horizontal ___ is 3.','Độ dịch chuyển theo phương ngang bằng 4 − 1.'],
 ['magnitude','For v = (3, 4), the ___ of v is 5.','Độ lớn của vectơ là căn bậc hai của 9 + 16.'],
 ['dot product','For perpendicular nonzero vectors u and v, their ___ is zero.','Tích vô hướng bằng 0 vì góc giữa hai vectơ bằng 90°.']
];
const key='pks.vector.words.v1',day=86400000,el=id=>document.getElementById(id);
let state=[];
try{const stored=JSON.parse(localStorage.getItem(key));if(Array.isArray(stored)&&stored.length===3&&stored.every(x=>Number.isInteger(x.level)&&x.level>=0&&x.level<=3&&Number.isFinite(x.due)))state=stored;}catch{}
if(!state.length)state=cards.map(()=>({level:0,due:0}));
let current;
function show(){
 current=state.reduce((i,c,j)=>c.due<state[i].due?j:i,0);
 const due=state[current].due;el('context').textContent=(due>Date.now()?'Ôn tự chọn trước hạn. ':'')+cards[current][1];
 el('wordanswer').value='';el('wordfeedback').textContent='';el('wordquiz').hidden=false;el('wordnext').hidden=true;
}
el('wordquiz').onsubmit=e=>{
 e.preventDefault();if(el('wordquiz').hidden)return;
 const card=cards[current],s=state[current],correct=el('wordanswer').value.trim().toLowerCase().replace(/\s+/g,' ')===card[0];
 s.level=correct?Math.min(s.level+1,3):0;s.due=Date.now()+(correct?[0,1,3,7][s.level]*day:60000);
 let note='';try{localStorage.setItem(key,JSON.stringify(state));}catch{note=' Phiên này chưa lưu được.';}
 el('wordfeedback').textContent=(correct?'Đúng. ':'Từ cần điền: '+card[0]+'. ')+card[2]+' Lượt ôn dự kiến: '+new Date(s.due).toLocaleString('vi-VN')+'.'+note;
 el('wordquiz').hidden=true;el('wordnext').hidden=false;
};
el('wordnext').onclick=show;show();
