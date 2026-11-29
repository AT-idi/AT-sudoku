'use strict';
const $=id=>document.getElementById(id), KEY='at-sudoku-v1';
let saved;try{saved=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}
let records=saved?.records||{},theme=saved?.theme||0,s=saved?.game,selected=-1,notesMode=false,paused=false,history=[];
const themes=['','mint','rose'];document.body.className=themes[theme];
function puzzle(d,l){return PUZZLES[d][l]}
let feedbackToken=0,levelPage=0,levelDifficulty=0;
function start(d=0,l=0){const p=puzzle(d,l);s={d,l,values:[...p.p],notes:Array.from({length:81},()=>[]),seconds:0,mistakes:0,hints:0,won:false,rewarded:[]};selected=-1;history=[];paused=false;render();save()}
function save(){try{localStorage.setItem(KEY,JSON.stringify({game:s,records,theme}))}catch{$('status').textContent='浏览器存储不可用，请保持此页面打开。'}}
function snapshot(){history.push(JSON.stringify({values:s.values,notes:s.notes}));if(history.length>100)history.shift()}
function render(){const p=puzzle(s.d,s.l);$('difficulty').value=s.d;$('levels').textContent=`第 ${s.l+1} 关 ▾`;$('mistakes').textContent=s.mistakes;$('hints').textContent=s.hints;$('time').textContent=format(s.seconds);$('curtain').hidden=!paused;$('pause').textContent=paused?'▶':'Ⅱ';$('notes').classList.toggle('active',notesMode);$('notes').setAttribute('aria-pressed',notesMode);$('board').replaceChildren();
for(let i=0;i<81;i++){const b=document.createElement('button'),v=s.values[i],r=Math.floor(i/9),c=i%9,sr=Math.floor(selected/9),sc=selected%9;b.className='cell';b.setAttribute('role','gridcell');b.setAttribute('data-value',v||'');b.setAttribute('aria-label',`第${r+1}行第${c+1}列，${v||'空白'}${p.p[i]?'，题目数字':''}`);b.setAttribute('aria-selected',i===selected);if(p.p[i])b.classList.add('fixed');if(selected>=0&&(r===sr||c===sc||Math.floor(r/3)===Math.floor(sr/3)&&Math.floor(c/3)===Math.floor(sc/3)))b.classList.add('peer');if(selected>=0&&v&&v===s.values[selected])b.classList.add('same');if(i===selected)b.classList.add('selected');if(v&&v!==p.s[i])b.classList.add('wrong');if(v)b.textContent=v;else{const n=document.createElement('div');n.className='pencil';for(let j=1;j<=9;j++){const a=document.createElement('span');a.textContent=s.notes[i].includes(j)?j:'';n.append(a)}b.append(n)}b.onclick=()=>{if(paused||s.won)return;selected=i;render()};$('board').append(b)}
$('numbers').replaceChildren();for(let n=1;n<=9;n++){const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-label',`填入${n}`);if(numberComplete(n))b.className='done';b.onclick=()=>input(n);$('numbers').append(b)}}
function numberComplete(n){
 const solution=puzzle(s.d,s.l).s;
 return s.values.filter(v=>v===n).length===9&&s.values.every((v,i)=>v!==n||solution[i]===n);
}
function rating(mistakes,hints){return mistakes===0&&hints===0?3:mistakes<=3&&hints<=3?2:1}
function sparkleBurst(big=false){
 const target=$(big?'winconfetti':'confetti');target.innerHTML=Array.from({length:big?36:18},(_,i)=>
 `<i style="--x:${(i*37)%100}%;--drift:${(i%2?1:-1)*(30+i*3)}px;--delay:${(i%9)*.035}s;--color:${['#eebf55','#72a1ee','#81bea9','#dc98ba'][i%4]};--turn:${i*43}deg"></i>`).join('');
 target.className='confetti '+(big?'victory':'little');
}
function feedback(text,kind='correct'){
 const token=++feedbackToken,el=$('feedback');el.textContent=text;el.className='feedback visible '+kind;
 if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)el.animate?.([{opacity:0,transform:'translateY(10px) scale(.9)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:240,easing:'ease-out'});
 setTimeout(()=>{if(token===feedbackToken)el.className='feedback'},1600);
}
function flashCell(index,correct){
 const cell=$('board').children[index];if(!cell)return;
 cell.classList.add(correct?'correct-flash':'error-shake');
}
function input(n,hint=false){
 if(paused||s.won||selected<0)return;
 const p=puzzle(s.d,s.l),index=selected;if(p.p[index])return;
 const isNote=notesMode&&!hint&&n;
 if(isNote&&s.values[index])return;
 if(!isNote&&s.values[index]===n)return;
 const completeBefore=n?numberComplete(n):false;
 snapshot();
 if(isNote){const ns=s.notes[index];s.notes[index]=ns.includes(n)?ns.filter(v=>v!==n):[...ns,n];render();void atMusic.effect('note');save();return}
 const correct=n>0&&n===p.s[index];
 if(n&&!correct)s.mistakes++;
 s.values[index]=n;s.notes[index]=[];
 if(correct){for(let i=0;i<81;i++){
  if(Math.floor(i/9)===Math.floor(index/9)||i%9===index%9||Math.floor(i/27)===Math.floor(index/27)&&Math.floor(i%9/3)===Math.floor(index%9/3))s.notes[i]=s.notes[i].filter(v=>v!==n);
 }}
 render();
 if(n){flashCell(index,correct);void atMusic.effect(correct?'correct':'error');
  if(!correct)feedback('差一点点，再想想就好 ♡','error');
  else if(!hint){$('status').textContent=['漂亮，继续加油！','聪明如你，稳稳拿下！','这一步很棒！'][s.values.filter(Boolean).length%3]}
 }
 s.rewarded??=[];
 if(correct&&!completeBefore&&numberComplete(n)&&!s.rewarded.includes(n)){
  s.rewarded.push(n);void atMusic.effect('collect');
  feedback(`${['你好厉害呀！','聪明如你！','太棒了，全部找到啦！'][n%3]} 数字 ${n} 集齐啦 ✨`,'collect');
  sparkleBurst();for(const cell of $('board').children){if(cell.getAttribute?.('data-value')===String(n))cell.classList.add('digit-celebrate')}
 }
 checkWin();save();
}
function checkWin(){
 if(s.won||!s.values.every((v,i)=>v===puzzle(s.d,s.l).s[i]))return;
 s.won=true;void atMusic.effect('win');
 const stars=rating(s.mistakes,s.hints),k=`${s.d}-${s.l}`,old=records[k];
 records[k]={seconds:Math.min(old?.seconds??Infinity,s.seconds),stars:Math.max(old?.stars||0,stars)};
 $('winstars').innerHTML=[1,2,3].map((n)=>`<span class="rating-star ${n<=stars?'earned':'empty'}" style="--delay:${(n-1)*.28}s" aria-hidden="true">★</span>`).join('');
 $('winstars').setAttribute('aria-label',`获得 ${stars} 颗星，满分 3 颗星`);
 $('wintitle').textContent=stars===3?'聪明如你，三星通关！':'你好厉害，又解开一关！';
 $('wintext').textContent=`用时 ${format(s.seconds)} · 错误 ${s.mistakes} 次 · 提示 ${s.hints} 次`;
 $('rating-reason').textContent=stars===3?'零错误、零提示，三颗星全都属于你！':stars===2?'错误及提示均不超过3次，获得两颗星。':'本关已完成，获得一颗星。错误或提示超过3次。';
 $('best').textContent=`本关最佳 ${format(records[k].seconds)} · 最高 ${records[k].stars} 星`;
 $('windialog').showModal();sparkleBurst(true);
}
function format(t){return `${Math.floor(t/60).toString().padStart(2,'0')}:${(t%60).toString().padStart(2,'0')}`}
$('notes').onclick=()=>{notesMode=!notesMode;render()};$('erase').onclick=()=>input(0);$('undo').onclick=()=>{if(paused||s.won||!history.length)return;Object.assign(s,JSON.parse(history.pop()));render();save()};$('hint').onclick=()=>{if(paused||s.won)return;const p=puzzle(s.d,s.l);if(selected<0||p.p[selected]||s.values[selected]===p.s[selected])selected=s.values.findIndex((v,i)=>v!==p.s[i]);if(selected<0)return;s.hints++;input(p.s[selected],true)};
function pause(value){paused=value;render();save()};$('pause').onclick=()=>pause(!paused);$('resume').onclick=()=>pause(false);document.addEventListener('visibilitychange',()=>{if(document.hidden&&!s.won)pause(true)});
$('newgame').onclick=()=>{if(confirm('重新开始本关？当前填写会被清空。'))start(s.d,s.l)};$('difficulty').onchange=e=>{start(+e.target.value,0)};
$('settings').onclick=()=>{theme=(theme+1)%themes.length;document.body.className=themes[theme];save()};
function renderLevels(){
 $('levelgrid').replaceChildren();const begin=levelPage*20;
 for(let l=begin;l<Math.min(begin+20,100);l++){
  const rec=records[`${levelDifficulty}-${l}`],b=document.createElement('button');
  b.innerHTML=`<strong>${l+1}</strong><small>${rec?'★'.repeat(rec.stars)+'☆'.repeat(3-rec.stars):'· · ·'}</small>`;
  b.setAttribute('aria-label',`第${l+1}关${rec?'，'+rec.stars+'星':''}`);
  if(rec)b.className='cleared';if(levelDifficulty===s.d&&l===s.l)b.classList.add('current-level');
  b.onclick=()=>{$('leveldialog').close();start(levelDifficulty,l)};$('levelgrid').append(b);
 }
 const count=Array.from({length:100},(_,l)=>records[`${levelDifficulty}-${l}`]).filter(Boolean).length;
 $('progress').textContent=`已完成 ${count} / 100 关`;
 $('levelpage').textContent=`${begin+1}–${Math.min(begin+20,100)} / 100`;
 $('levelprev').disabled=levelPage===0;$('levelnext').disabled=levelPage===4;
 $('leveldifficulty').value=levelDifficulty;
}
$('levels').onclick=()=>{levelDifficulty=s.d;levelPage=Math.floor(s.l/20);renderLevels();$('leveldialog').showModal()};
$('levelprev').onclick=()=>{if(levelPage>0){levelPage--;renderLevels()}};
$('levelnext').onclick=()=>{if(levelPage<4){levelPage++;renderLevels()}};
$('leveldifficulty').onchange=e=>{levelDifficulty=Number(e.target.value);levelPage=0;renderLevels()};
$('closelevels').onclick=()=>$('leveldialog').close();$('closewin').onclick=()=>$('windialog').close();$('next').onclick=()=>{$('windialog').close();if(s.l<99)start(s.d,s.l+1);else start((s.d+1)%4,0)};
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if(/^[1-9]$/.test(e.key))input(+e.key);else if(['Backspace','Delete','0'].includes(e.key))input(0);else if(e.key.toLowerCase()==='n')$('notes').click();else if(e.key.startsWith('Arrow')){e.preventDefault();const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9}[e.key];selected=selected<0?0:Math.max(0,Math.min(80,selected+delta));render()}});
setInterval(()=>{if(!paused&&!s.won&&!document.hidden&&!document.querySelector('dialog[open]')){s.seconds++;$('time').textContent=format(s.seconds);save()}},1000);
if(!s||!PUZZLES[s.d]?.[s.l]||s.values?.length!==81)start();else render();
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
