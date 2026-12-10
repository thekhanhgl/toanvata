export const skills = [
  {name:'Tọa độ vectơ', term:'displacement', lesson:'g10-vec-04', hint:'Lấy tọa độ điểm cuối trừ tọa độ điểm đầu.'},
  {name:'Độ dài vectơ', term:'magnitude', lesson:'g10-vec-01', hint:'Dùng căn bậc hai của tổng bình phương hai tọa độ.'},
  {name:'Tích vô hướng', term:'dot product', lesson:'g10-vec-05', hint:'Nhân các tọa độ tương ứng rồi cộng hai tích.'}
];
export function profile(events, skill) {
  const recent = events.filter(e => e.skill === skill).slice(-6);
  const weight = recent.reduce((a,e,i)=>a+i+1,0);
  const correct = recent.reduce((a,e,i)=>a+(e.ok ? i+1 : 0),0);
  return {count:recent.length, score:(1+correct)/(2+weight)};
}
export function recommend(events, now=Date.now()) {
  const scores=skills.map((s,i)=>profile(events,i));
  const unseen=scores.findIndex(s=>!s.count);
  if(unseen>=0) return {skill:unseen,reason:'Khảo sát ban đầu: cần một lần thử cho mỗi kỹ năng.'};
  // Among skills still needing practice, revisit the least recently attempted.
  const candidates=skills.map((_,i)=>i).filter(i=>scores[i].score<0.72 || scores[i].count<3);
  const lastIndex=i=>events.map(event=>event.skill).lastIndexOf(i);
  const weak=candidates.sort((a,b)=>lastIndex(a)-lastIndex(b))[0] ?? -1;
  if(weak>=0) return {skill:weak,reason:scores[weak].score<0.72?'Củng cố kỹ năng còn yếu đã chờ lâu nhất trong lượt ôn.':'Thử thêm một biến thể để kiểm tra độ ổn định.'};
  const oldest=skills.map((_,i)=>events.filter(e=>e.skill===i).at(-1).at);
  const skill=oldest.indexOf(Math.min(...oldest));
  return {skill,reason:now-oldest[skill]>=3*86400000?'Đã đến lượt ôn sau ba ngày.':'Đã đạt ngưỡng thử nghiệm. Em có thể nghỉ hoặc thử thêm.'};
}
export function question(skill,n) {
  const a=1+n%7, b=2+n%5;
  if(skill===0) return {vi:'Cho A('+a+', 1), B('+b+', 4). Hoành độ vectơ AB bằng bao nhiêu?',en:'What is the horizontal displacement from A('+a+', 1) to B('+b+', 4)?',answer:b-a};
  if(skill===1) return {vi:'Vectơ có tọa độ ('+3*a+', '+4*a+'). Tính độ dài.',en:'Find the magnitude of the vector ('+3*a+', '+4*a+').',answer:5*a};
  return {vi:'Tính tích vô hướng của ('+a+', 2) và (−1, '+b+').',en:'Find the dot product of ('+a+', 2) and (−1, '+b+').',answer:2*b-a};
}
