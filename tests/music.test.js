function assert(ok,name){if(!ok)throw Error(name);TEST_RESULT.checks.push(name)}
async function runTests(){
 assert(atMusic.enabled&&atMusic.volume===.4&&atMusic.mode==='all'&&atMusic.selected===0,'default music on, 40%, sequential playlist');
 assert(tracks.map(t=>t.bpm).join(',')==='116,112,120,98,92','five original tempos');
 for(let i=0;i<5;i++){
  const kinds=new Set(),drums=new Set(),engine=new ATMusic();engine.voice=(n,t,d,a,kind)=>kinds.add(kind);engine.drum=(t,kind)=>drums.add(kind);
  let seconds=0;for(let step=0;step<(i<3?192:128);step++)seconds+=i<3?engine.scheduleV3(i,step,seconds):engine.scheduleV4(i,step,seconds);
  assert(kinds.has('bass')&&kinds.has('pad')&&(kinds.has('piano')||kinds.has('bell'))&&drums.size===3&&kinds.size>=3,'track '+(i+1)+' complete polyphonic arrangement');
 }
 await atMusic.start();assert(atMusic.active===0&&atMusic.ctx.state==='running'&&atMusic.bus,'first gesture starts audio');
 const firstBus=atMusic.bus;atMusic.step=192;atMusic.next=atMusic.ctx.currentTime+.01;timers.get(atMusic.timer)();await Promise.resolve();await Promise.resolve();
 assert(atMusic.active===1&&atMusic.bus!==firstBus,'automatic sequential transition');
 assert(firstBus.gain.ops.some(v=>v[1]===.0001),'transition fades previous bus');
 await atMusic.select(4);atMusic.setMode('single');const singleBus=atMusic.bus;
 atMusic.step=128;atMusic.next=atMusic.ctx.currentTime+.01;timers.get(atMusic.timer)();
 assert(atMusic.active===4&&atMusic.bus===singleBus&&atMusic.step>0,'single repeat keeps same transport');
 atMusic.setVolume(.18);atMusic.setEffects(false,.7);
 assert(atMusic.volume===.18&&atMusic.effectsVolume===.7&&atMusic.effectsBus.gain.value===0,'independent effects control');
 const restored=new ATMusic();assert(restored.volume===.18&&restored.selected===4&&restored.mode==='single'&&!restored.effectsEnabled,'settings restored locally');
 const osc=atMusic.ctx.oscillators;await atMusic.effect();assert(osc===atMusic.ctx.oscillators,'disabled effects stay silent');
 atMusic.setEffects(true);await atMusic.setEnabled(false);assert(atMusic.bus===null&&atMusic.active===-1,'music off');
 await atMusic.effect('win');assert(atMusic.ctx.oscillators>osc,'effects still work with music off');
 await atMusic.setEnabled(true);const ctx=atMusic.ctx,bus=atMusic.bus;start(2,45);
 assert(atMusic.ctx===ctx&&atMusic.bus===bus&&atMusic.active===4,'level change leaves music uninterrupted');
 const step=atMusic.step;atMusic.backgroundPause();assert(atMusic.ctx.state==='suspended'&&atMusic.timer===null,'background suspends without timer leak');
 atMusic.foreground();await Promise.resolve();await Promise.resolve();await Promise.resolve();
 assert(atMusic.ctx.state==='running'&&atMusic.bus===bus&&atMusic.step>=step&&atMusic.timer!==null,'foreground resumes existing transport');
 await Promise.all([atMusic.play(0),atMusic.play(1),atMusic.play(3)]);assert(atMusic.active===3&&atMusic.bus,'rapid selections keep newest track');
 assert([...timers.keys()].length===2,'one music scheduler plus game timer');
 // Safari fallback constructor.
 window.webkitAudioContext=AC;delete window.AudioContext;const safari=new ATMusic();safari.enabled=true;await safari.start();assert(safari.ctx.state==='running','webkitAudioContext fallback');safari.stop();
 // Existing game regression: input / notes / undo / hint / save.
 selected=s.values.findIndex(v=>!v);const answer=puzzle(s.d,s.l).s[selected];input(answer);assert(s.values[selected]===answer,'game numeric input');
 elements.get('undo').onclick();assert(s.values[selected]===0,'game undo');elements.get('notes').onclick();input(answer);assert(s.notes[selected].includes(answer),'game notes');elements.get('hint').onclick();assert(s.values[selected]===answer&&s.hints===1,'game hint');
 assert(JSON.parse(storage['at-sudoku-v1']).game.l===45,'game save unaffected');

 // UX regressions: the large stars must be the actual rating, not a single decorative glyph.
 assert(rating(0,0)===3&&rating(1,0)===2&&rating(4,0)===1,'rating thresholds unchanged');
 start(0,0);notesMode=false;let heard=[];const effect=atMusic.effect;atMusic.effect=kind=>{heard.push(kind);return Promise.resolve()};
 selected=s.values.findIndex(v=>!v);const sol=puzzle(s.d,s.l).s[selected];
 input(sol===9?1:sol+1);assert(heard.includes('error')&&s.mistakes===1,'wrong answer sound and count');
 input(sol);assert(heard.includes('correct'),'correct answer sound');
 start(0,0);const solution=puzzle(s.d,s.l).s;
 const blanks=solution.map((v,i)=>!puzzle(s.d,s.l).p[i]?i:-1).filter(i=>i>=0),last=blanks[0],digit=solution[last];
 for(let i=0;i<81;i++)if(solution[i]===digit&&i!==last)s.values[i]=digit;
 selected=last;input(digit);assert(numberComplete(digit)&&heard.includes('collect')&&s.rewarded.includes(digit),'digit completion sound, correct collection and reward');
 input(0);input(digit);assert(heard.filter(v=>v==='collect').length===1,'undo/re-entry cannot repeatedly earn collection');
 start(0,0);s.values=[...puzzle(0,0).s];checkWin();
 assert(s.mistakes===0&&s.hints===0&&records['0-0'].stars===3,'zero error zero hint earns three stars');
 assert((elements.get('winstars').innerHTML.match(/rating-star earned/g)||[]).length===3,'three large visible earned stars');
 assert(elements.get('rating-reason').textContent.includes('零错误'),'explicit rating reason');
 elements.get('windialog').close();elements.get('levels').onclick();assert(elements.get('levelgrid').children.length===20&&levelPage===0,'level list limited to 20');
 elements.get('levelnext').onclick();assert(levelPage===1&&elements.get('levelpage').textContent==='21–40 / 100','level pagination next');
 levelPage=4;renderLevels();assert(elements.get('levelnext').disabled,'last level page disabled next');
 levelPage=0;renderLevels();assert(elements.get('levelprev').disabled,'first level page disabled previous');
 atMusic.effect=effect;
 TEST_RESULT.passed=true;
}
var testPromise=runTests().catch(e=>{TEST_RESULT.error=e.stack||String(e)});
'async tests queued';
