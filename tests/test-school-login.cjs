const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const source=fs.readFileSync(__dirname+'/../js/progress.js','utf8');
function browser(host,values=new Map(),parent,request){
  const w={location:{hostname:host,pathname:'/toanvata/'},addEventListener(){}};
  w.parent=parent||w;
  vm.runInNewContext(source,{window:w,setTimeout(){},localStorage:{
    getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)
  },fetch:async(url,options)=>({json:async()=>request(JSON.parse(options.body))})});
  return w;
}
(async()=>{
  assert.equal(browser('example.org').MathBridgeAccount.enabled,false);
  let answer;
  const request=b=>b.action==='login'?{ok:true,token:b.user,user:{tk:b.user,ten:'DEMO'},progress:{}}:
    b.action==='progress'?new Promise(done=>{answer=done}):{ok:true};
  const w=browser('thekhanhgl.github.io',new Map(),null,request),a=w.MathBridgeAccount;
  assert.equal(a.enabled,true);
  assert.equal(browser('thekhanhgl.github.io',new Map(),w).MathBridgeProgress,w.MathBridgeProgress);
  await a.login('fixtureA','fixture');w.MathBridgeProgress.markComplete('sample');
  const delayed=a.refresh();await new Promise(resolve=>setImmediate(resolve));
  await a.login('fixtureB','fixture');answer({ok:true,progress:{completed:{foreign:{}}}});await delayed;
  assert.equal(w.MathBridgeProgress.isComplete('foreign'),false);
  assert.equal(w.MathBridgeProgress.isComplete('sample'),false);
  await a.changePass('fixture','new-fixture-secret');assert.equal(a.user(),null);
  console.log('PASS · cấu hình theo đúng website, iframe, cách ly tài khoản và đổi mật khẩu');
})().catch(e=>{console.error(e);process.exitCode=1});
