// Pure, deterministic prototype rules. Production timing and validation belong on a server.
export const RACE_TARGET = 100;
export class RaceEngine {
  constructor({duration=30, name='我的機器羊'}={}) {
    this.duration=duration; this.status='ready'; this.startedAt=0; this.lastTap=-Infinity;
    this.players=Array.from({length:8},(_,i)=>({id:i,name:i===0?name:`機器羊 ${String(i+1).padStart(2,'0')}`,distance:0,taps:0,finishedAt:null,rate:2.35+i*.18,phase:i*.9}));
  }
  start(now) {if(this.status!=='ready')return false;this.startedAt=now;this.status='running';return true;}
  tap(now) {
    this.update(now);
    if(this.status!=='running'||now<this.startedAt||now-this.lastTap<70)return false;
    const p=this.players[0];if(p.finishedAt!==null)return false;
    this.lastTap=now;p.taps++;p.distance=Math.min(RACE_TARGET,p.distance+1.15);
    if(p.distance>=RACE_TARGET)p.finishedAt=now-this.startedAt;
    this.update(now);return true;
  }
  update(now) {
    if(this.status!=='running')return;
    const elapsed=Math.max(0,Math.min((now-this.startedAt)/1000,this.duration));
    for(const p of this.players.slice(1)) {
      if(p.finishedAt!==null)continue;
      const previous=p.distance;
      p.distance=Math.min(RACE_TARGET,p.rate*elapsed + .5*(Math.sin(elapsed*1.3+p.phase)-Math.sin(p.phase)));
      p.distance=Math.max(previous,p.distance);
      if(p.distance>=RACE_TARGET)p.finishedAt=elapsed*1000;
    }
    if(elapsed>=this.duration||this.players.filter(p=>p.finishedAt!==null).length>=3)this.status='finished';
  }
  remaining(now) {return this.status==='ready'?this.duration:Math.max(0,this.duration-(now-this.startedAt)/1000);}
  ranking() {return [...this.players].sort((a,b)=>{
    if(a.finishedAt!==null&&b.finishedAt!==null)return a.finishedAt-b.finishedAt||a.id-b.id;
    if(a.finishedAt!==null)return -1;if(b.finishedAt!==null)return 1;
    return b.distance-a.distance||a.id-b.id;
  });}
}
export const QUESTIONS = [
  {count:7, label:'暖身題', title:'電路裡，藏了幾隻羊？',seed:17},
  {count:11,label:'進階題',title:'羊群增加了，你跟得上嗎？',seed:36},
  {count:15,label:'決勝題',title:'最後一題，眼力全開！',seed:81},
  {count:9,label:'加賽題',title:'再看仔細一點。',seed:53},
  {count:13,label:'加賽題',title:'誰是今晚的眼力王？',seed:91}
];
export class CountEngine {
  constructor({total=3}={}) {this.total=total;this.index=0;this.status='ready';this.startedAt=0;this.answer=null;this.records=[];this.winners=new Set();}
  get question(){return QUESTIONS[this.index];}
  start(now){if(this.status!=='ready')return false;this.startedAt=now;this.status='running';return true;}
  submit(value,now){
    if(this.status!=='running'||this.answer!==null||now<this.startedAt||now-this.startedAt>=10000||!/^\d{1,2}$/.test(String(value)))return false;
    this.answer={value:Number(value),ms:now-this.startedAt};return true;
  }
  remaining(now){return this.status==='ready'?10:Math.max(0,10-(now-this.startedAt)/1000);}
  update(now){if(this.status==='running'&&now-this.startedAt>=10000)return this.finish();return null;}
  finish(){
    if(this.status!=='running')return null;
    const q=this.question;
    const submissions=[
      {id:'demo2',name:'模擬玩家 02',correct:this.index!==1,ms:4100+this.index*280,value:this.index===1?q.count-1:q.count},
      {id:'demo3',name:'模擬玩家 03',correct:true,ms:5700-this.index*200,value:q.count},
      {id:'demo4',name:'模擬玩家 04',correct:true,ms:7100-this.index*190,value:q.count}
    ];
    if(this.total>3)submissions.push(
      {id:'demo5',name:'模擬玩家 05',correct:true,ms:8100-this.index*130,value:q.count},
      {id:'demo6',name:'模擬玩家 06',correct:true,ms:9100-this.index*120,value:q.count}
    );
    if(this.answer)submissions.push({id:'you',name:'你',correct:this.answer.value===q.count,...this.answer});
    submissions.sort((a,b)=>Number(b.correct)-Number(a.correct)||a.ms-b.ms);
    const winner=submissions.find(s=>s.correct&&!this.winners.has(s.id));
    if(winner)this.winners.add(winner.id);
    const record={index:this.index,correctCount:q.count,answer:this.answer,submissions,winner};
    this.records.push(record);this.status='reveal';return record;
  }
  next(){if(this.status!=='reveal')return false;if(this.index+1>=this.total){this.status='finished';return true;}this.index++;this.status='ready';this.answer=null;return true;}
}
