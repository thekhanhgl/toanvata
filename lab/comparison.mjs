import {skills} from './model.mjs';
import {limit,nextItem} from './trial-model.mjs';
const picker=document.querySelector('#weak'), output=document.querySelector('#comparison');
skills.forEach((s,i)=>picker.add(new Option(s.name,i)));
function compare(){
  output.replaceChildren();
  for(const [arm,name] of [['fixed','Thứ tự cố định'],['adaptive','Thích ứng']]){
    const events=[];
    while(events.length<limit){
      const {skill}=nextItem({arm},events);
      events.push({skill,ok:skill!==Number(picker.value),at:events.length+1});
    }
    const heading=document.createElement('h3'),summary=document.createElement('p');
    heading.textContent=name;
    summary.textContent=skills.map((s,i)=>s.name+': '+events.filter(e=>e.skill===i).length+' lượt').join(' · ');
    output.append(heading,summary);
  }
}
picker.onchange=compare;compare();
