const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const schedule=require('node:vm').runInNewContext(html.split('<script id="scheduler">')[1].split('</script>')[0]+';schedule')
const jobs=[[0,7],[2,4],[4,1],[5,4]]
for(const [mode,order,wait] of [['FCFS','0123',4.75],['SJF','0213',4],['SRTF','012130',3],['RR','010213030',5]]){
 const x=schedule(jobs,mode)
 console.log(mode,x.segments.map(s=>s.id).join(''),x.wait)
 assert.equal(x.wait,wait)
 assert.equal(x.segments.map(s=>s.id).join(''),order)
}
assert.equal(schedule([[2,2],[7,4],[8,2]],'SRTF').t,13)
assert.equal(schedule([[0,4],[2,1]],'RR').jobs[1].first,2)
assert.throws(()=>schedule([[0,1]],'RR',0))
for(let n=1;n<=8;n++)for(const mode of ['FCFS','SJF','SRTF','RR'])for(let q=1;q<=20;q++){
 const x=schedule(Array.from({length:n},(_,i)=>[(i*7+q)%13,1+(i*q)%30]),mode,q)
 let time=0
 for(const s of x.segments){
  assert.equal(s.start,time)
  assert.ok(s.end>time)
  if(s.id>=0)assert.ok(x.jobs[s.id].a<=time)
  time=s.end
 }
 assert.equal(time,x.t)
 for(const j of x.jobs){
  assert.equal(x.segments.filter(s=>s.id===j.id).reduce((a,s)=>a+s.end-s.start,0),j.b)
  assert.ok(j.wait>=j.response&&j.response>=0)
 }
}
console.log('All scheduling checks passed')
const daily = require('node:fs').readFileSync(__dirname+'/daily.html','utf8')
const {plan,split,target}=require('node:vm').runInNewContext(daily.split('<script id="logic">')[1].split('</script>')[0]+';({plan,split,target})')
assert.equal(target(8,30,5),3.72)
assert.equal(target(10,80,5),0)
const week=plan([{name:'B',date:'2026-01-02',mins:100},{name:'A',date:'2026-01-01',mins:130}],['2026-01-01','2026-01-02'],100)
assert.equal(week.week[0][0].name,'A')
assert.equal(week.week[1][0].late,true)
assert.equal(week.rest,30)
for(let n=2;n<10;n++)for(let amount=1;amount<=1000;amount++){
 const people=Array.from({length:n},(_,i)=>String(i))
 const {transfers}=split(people,[{who:'0',cents:amount}])
 assert.equal(transfers.reduce((s,t)=>s+t.cents,0),amount-Math.ceil(amount/n))
}
console.log('Planner, grade and cost checks passed')
const {due,report,validMoney}=require('node:vm').runInNewContext(daily.split('<script id="logic">')[1].split('</script>')[0]+';({due,report,validMoney})')
const monthly={name:'Music',start:'2026-01-31',cycle:1,until:'',cents:999}
const yearly={...monthly,cycle:12,start:'2024-02-29'}
assert.equal(due(monthly,'2027-02'),'2027-02-28')
assert.equal(due(monthly,'2028-02'),'2028-02-29')
assert.equal(due(monthly,'2028-03'),'2028-03-31')
assert.equal(due(yearly,'2027-02'),'2027-02-28')
assert.equal(due(yearly,'2027-03'),null)
assert.equal(due({...monthly,until:'2027-02-25'},'2027-02'),null)
const money={limits:{'2026-12':{amount:60000,reserve:5000}},entries:[{date:'2026-12-01',cents:2050,category:'Food',memo:''}],subs:[monthly,yearly]}
assert.ok(validMoney(money))
assert.equal(report(money,'2026-12','2026-12-22').perDay,5195)
assert.equal(report(money,'2026-12','2026-12-31').perDay,51951)
assert.equal(report(money,'2027-01','2026-12-31').spent,0)
money.limits['2026-12'].amount=1
assert.equal(report(money,'2026-12','2026-12-22').perDay,0)
console.log('Budget and renewal checks passed')
