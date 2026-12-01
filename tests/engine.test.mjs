import test from 'node:test';
import assert from 'node:assert/strict';
import {RaceEngine,CountEngine} from '../docs/engine.js';
import {circuitScene} from '../docs/art.js';
import {QUESTIONS} from '../docs/engine.js';

test('Race only counts taps inside the race window and rejects rapid duplicate inputs',()=>{
 const r=new RaceEngine({duration:15});
 assert.equal(r.tap(1000),false);r.start(2000);
 assert.equal(r.tap(1900),false);assert.equal(r.tap(2000),true);
 assert.equal(r.tap(2020),false);assert.equal(r.tap(2070),true);
 assert.equal(r.players[0].taps,2);
 assert.equal(r.tap(17000),false);assert.equal(r.status,'finished');
 const snapshot=JSON.stringify(r.players);r.tap(18000);r.update(19000);
 assert.equal(JSON.stringify(r.players),snapshot);
});
test('Race player can cross the finish and further taps never change the result',()=>{
 const r=new RaceEngine();r.start(0);
 for(let t=0;t<10000;t+=100)r.tap(t);
 assert.equal(r.players[0].distance,100);assert.notEqual(r.players[0].finishedAt,null);
 assert.equal(r.tap(12000),false);assert.equal(r.ranking()[0].id,0);
});
test('Race ends on the third finisher or the configured time limit',()=>{
 const r=new RaceEngine({duration:45});r.start(0);
 for(let t=0;t<40000;t+=100){r.update(t);if(r.status==='finished')break;}
 assert.equal(r.status,'finished');assert.ok(r.players.filter(p=>p.finishedAt!==null).length>=3);
 const short=new RaceEngine({duration:15});short.start(0);short.update(15000);
 assert.equal(short.status,'finished');assert.equal(short.remaining(18000),0);
 assert.ok(short.ranking()[0].distance>short.ranking().at(-1).distance);
});
test('Count rejects invalid, early, repeated and late submissions',()=>{
 const c=new CountEngine();assert.equal(c.submit(7,0),false);c.start(1000);
 assert.equal(c.submit(7,900),false);assert.equal(c.submit('7x',1300),false);
 assert.equal(c.submit(-1,1400),false);assert.equal(c.submit(7,2000),true);
 assert.equal(c.submit(8,2200),false);assert.equal(c.answer.value,7);
 const late=new CountEngine();late.start(0);assert.equal(late.submit(7,10000),false);
});
test('Count does not reveal before deadline, awards only correct answers, and prevents repeat winners',()=>{
 const c=new CountEngine();c.start(0);c.submit(7,1000);
 assert.equal(c.update(9999),null);let r=c.update(10000);
 assert.equal(r.winner.id,'you');assert.equal(c.update(11000),null);
 assert.equal(c.next(),true);c.start(20000);c.submit(11,21000);r=c.update(30000);
 assert.notEqual(r.winner.id,'you');assert.equal(r.winner.id,'demo3');
 c.next();c.start(40000);r=c.update(50000);assert.equal(r.answer,null);
 assert.notEqual(r.winner.id,'you');assert.notEqual(r.winner.id,'demo3');
 assert.equal(c.next(),true);assert.equal(c.status,'finished');assert.equal(c.records.length,3);
});
test('Five-round mode has enough eligible opponents to award five unique winners',()=>{
 const c=new CountEngine({total:5});
 for(let i=0;i<5;i++){c.start(i*20000);c.update(i*20000+10000);c.next();}
 assert.equal(c.status,'finished');assert.equal(c.records.length,5);
 assert.equal(c.winners.size,5);assert.equal(c.records[4].winner.id,'demo6');
});
test('Every generated puzzle has the exact number of visible targets and reveal labels',()=>{
 for(const q of QUESTIONS){
  const normal=circuitScene(q);const reveal=circuitScene(q,{reveal:true});
  assert.equal((normal.match(/class="target-sheep"/g)||[]).length,q.count);
  assert.equal((reveal.match(/class="target-sheep"/g)||[]).length,q.count);
  assert.equal((reveal.match(/fill="#ffe500"/g)||[]).length,q.count);
  assert.equal(circuitScene(q),normal);
 }
});
