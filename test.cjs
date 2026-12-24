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
const {trip,efficiency,scheduleDay}=require('node:vm').runInNewContext(daily.split('<script id="logic">')[1].split('</script>')[0]+';({trip,efficiency,scheduleDay})')
const costs=trip({km:150,legs:2,rate:7,price:1.8,toll:10,park:0,n:3,wear:0.03})
assert.equal(costs.cash,5780)
assert.equal(costs.full,6680)
assert.equal(costs.each*3+costs.extra,costs.cash)
assert.equal(efficiency([{km:200,full:1,litres:45},{km:300,full:0,litres:10},{km:700,full:1,litres:24},{km:800,full:0,litres:5}]).rate,6.8)
assert.equal(efficiency([]),null)
const classes=[['10:00','12:00'],['11:30','13:00'],['15:00','17:00']].map(([from,to])=>({from,to,date:'2027-01-04',last:'2027-02-01',repeat:14}))
const testDay=scheduleDay(classes,'2027-01-18')
assert.equal(testDay.total,300)
assert.equal(testDay.gap,120)
assert.equal(testDay.conflicts,1)
assert.equal(scheduleDay(classes,'2027-01-11').slots.length,0)
assert.equal(scheduleDay(classes,'2027-02-15').slots.length,0)
console.log('Travel and timetable checks passed')

const calendar=require('node:vm').runInNewContext(daily.split('<script id="logic">')[1].split('</script>')[0]+';maintenanceCalendar')
const mileage={name:'Service',date:'',km:10000}
const leap={name:'ΚΤΕΟ',date:'2028-02-29',km:35000}
const year={name:'Ασφάλεια',date:'2026-12-31',km:0}
assert.equal(calendar([]).length,0)
assert.equal(calendar([mileage]).length,0)
const events=calendar([mileage,leap,year,leap],new Date('2026-12-23T12:34:56Z'))
assert.equal(events.filter(x=>x==='BEGIN:VEVENT').length,3)
assert.equal(events.filter(x=>x==='END:VEVENT').length,3)
for(const line of ['DTSTAMP:20261223T123456Z','DTSTART;VALUE=DATE:20280229',
 'DTEND;VALUE=DATE:20280301','DTEND;VALUE=DATE:20270101','DESCRIPTION:Όριο χιλιομέτρων 35000 km'])
 assert.ok(events.includes(line),line)
assert.equal(events.filter(x=>x.startsWith('DESCRIPTION:')).length,2)
assert.ok(!events.join('').includes('10000 km'))
const ids=lines=>lines.filter(x=>x.startsWith('UID:')).sort()
assert.equal(new Set(ids(events)).size,3)
assert.deepEqual(ids(events),ids(calendar([year,leap,leap])))
const title='Έλεγχος, Α; Β\\Γ\r\nBEGIN:VEVENT '+'Ω'.repeat(30)
const special=calendar([{...leap,name:title}])
assert.ok(special.includes('SUMMARY:Έλεγχος\\, Α\\; Β\\\\Γ  BEGIN:VEVENT '+'Ω'.repeat(30)))
let output
const writer=daily.slice(daily.indexOf('function writeCalendar('),daily.indexOf('\n}',daily.indexOf('function writeCalendar('))+2)
require('node:vm').runInNewContext(writer+';writeCalendar(lines,"maintenance.ics")',
 {TextEncoder,lines:special,download:(name,text,type)=>{output={name,text,type}}})
assert.equal(output.type,'text/calendar')
assert.equal(output.name,'maintenance.ics')
assert.ok(output.text.endsWith('END:VCALENDAR\r\n'))
assert.ok(output.text.split('\r\n').every(line=>Buffer.byteLength(line)<=75))
assert.equal(output.text.replace(/\r\n /g,''),special.join('\r\n'))
console.log('Maintenance calendar checks passed')

// Exercise the real button handler and redraw after changing or restoring the list.
{
 const vm=require('node:vm')
 const ui=daily.slice(daily.indexOf("$('serviceCalendar').onclick"),daily.indexOf('function monday()'))
 const logic=daily.split('<script id="logic">')[1].split('</script>')[0]
 const controls={serviceCalendar:{},odo:{},measured:{}}
 const files=[]
 const context=vm.createContext({
  TextEncoder,db:{tools:{routes:[],fuel:[],service:[mileage],odo:0}},
  $:id=>controls[id],currentDay:'2027-01-01',shortDate:d=>d,
  item:()=>({classList:{add(){}}}),set(){},drawTrip(){},
  download:(name,text,type)=>files.push({name,text,type})
 })
 vm.runInContext([logic,writer,ui].join('\n'),context)
 const button=controls.serviceCalendar
 function checkExport(disabled){
  context.drawCar()
  assert.equal(button.disabled,disabled)
  const before=files.length
  button.onclick()
  assert.equal(files.length,before+(disabled?0:1))
 }
 checkExport(true)
 context.db.tools.service.push({...leap,name:'Αλλαγή',date:'2027-03-28'})
 checkExport(false)
 assert.equal(files[0].name,'maintenance.ics')
 assert.equal(files[0].type,'text/calendar')
 assert.ok(files[0].text.includes('DTSTART;VALUE=DATE:20270328\r\nDTEND;VALUE=DATE:20270329'))
 assert.ok(!files[0].text.includes('SUMMARY:Service'))
 context.db.tools.service.pop()
 checkExport(true)
 context.db={tools:{routes:[],fuel:[],service:[year],odo:0}}
 checkExport(false)
 assert.ok(files[1].text.includes('SUMMARY:Ασφάλεια'))
 assert.ok(!files[1].text.includes('SUMMARY:Αλλαγή'))
 context.db.tools.service=[]
 checkExport(true)
 console.log('Maintenance export controls passed')
}
