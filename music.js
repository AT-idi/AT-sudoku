
const tracks = [
  {
    name: "晴天小镇",
    bpm: 116,
    version: 3,
    ch: [
      [48,60,64,67,71],[45,57,60,64,67],
      [53,57,60,64,69],[55,59,62,65,69],
      [52,59,64,67,71],[45,57,60,64,67],
      [50,57,60,65,69],[55,59,62,65,67]
    ],
    mel: [
      [76,0,79,81,0,79,76,74],
      [72,76,0,79,76,0,74,72],
      [69,0,72,76,77,76,72,0],
      [74,0,71,69,67,0,74,0],
      [79,81,83,0,81,79,76,0],
      [76,0,72,76,79,76,72,0],
      [77,76,74,72,69,0,72,74],
      [71,74,0,79,74,71,72,0]
    ]
  },
  {
    name: "猫咪咖啡馆",
    bpm: 112,
    version: 3,
    ch: [
      [48,59,62,64,67],[45,55,59,60,64],
      [50,60,64,65,69],[55,59,62,65,69],
      [52,62,64,67,71],[45,55,60,64,67],
      [50,60,65,69,72],[55,59,65,69,74]
    ],
    mel: [
      [76,0,79,0,81,79,74,0],
      [72,0,76,79,0,76,71,0],
      [69,72,0,76,77,0,76,72],
      [74,0,71,69,0,67,0,71],
      [76,79,0,83,81,79,0,76],
      [72,0,76,79,0,81,79,0],
      [77,76,0,72,69,72,0,74],
      [71,0,74,77,76,74,71,0]
    ]
  },
  {
    name: "森林旅行",
    bpm: 120,
    version: 3,
    ch: [
      [50,57,62,66,69],[47,54,59,62,66],
      [43,55,59,62,66],[45,57,61,64,69],
      [50,57,62,66,69],[42,54,57,61,64],
      [43,55,59,62,67],[45,57,61,64,69]
    ],
    mel: [
      [74,78,81,0,78,76,74,69],
      [71,74,78,81,0,78,74,71],
      [67,71,74,79,78,74,71,0],
      [73,76,81,0,79,76,73,0],
      [81,83,86,0,83,81,78,76],
      [78,81,85,81,0,78,76,73],
      [79,78,74,71,74,79,0,78],
      [76,73,69,73,76,81,0,0]
    ]
  },
  {
    name: "微风与向日葵",
    bpm: 98,
    version: 4,
    ch: [
      [48,60,64,67,74],[52,59,64,67,71],
      [45,57,60,64,71],[43,55,59,62,67],
      [53,57,60,64,69],[52,59,64,67,71],
      [50,57,60,65,69],[55,59,62,65,69],
      [48,60,64,67,72],[52,59,64,67,74],
      [45,57,60,64,72],[40,55,59,64,67],
      [53,57,60,65,69],[48,55,60,64,67],
      [50,57,60,65,69],[55,59,62,67,72]
    ],
    mel: [
      [76,0,79,81,0,79,76,0],
      [74,76,79,0,76,0,71,0],
      [72,0,76,79,81,0,79,76],
      [74,0,71,0,67,69,71,0],
      [72,76,0,77,81,0,79,77],
      [76,0,79,76,74,0,71,0],
      [69,72,74,77,0,76,72,0],
      [71,0,74,0,79,0,0,0],
      [84,0,83,79,81,0,79,76],
      [79,0,76,74,76,79,0,0],
      [81,79,76,0,72,76,79,0],
      [76,0,71,0,67,0,71,74],
      [77,81,84,0,81,79,77,0],
      [76,0,79,76,72,0,67,0],
      [69,72,77,0,76,74,72,0],
      [71,74,79,0,72,0,0,0]
    ]
  },
  {
    name: "傍晚的电车",
    bpm: 92,
    version: 4,
    ch: [
      [53,57,60,64,67],[52,55,59,62,67],
      [45,55,60,64,71],[50,57,60,65,69],
      [55,59,62,65,69],[48,55,59,64,67],
      [45,55,60,64,67],[48,58,62,64,67],
      [53,57,60,64,69],[54,57,60,63,69],
      [55,58,62,65,70],[48,58,62,64,69],
      [53,57,60,64,67],[50,57,60,65,69],
      [55,59,62,65,69],[48,55,59,64,69]
    ],
    mel: [
      [77,0,76,72,74,0,76,0],
      [79,0,76,74,71,0,74,0],
      [72,76,79,0,83,81,79,0],
      [77,0,76,72,69,0,72,0],
      [74,77,81,0,79,77,74,0],
      [76,0,79,0,74,72,0,0],
      [72,0,76,79,81,0,76,0],
      [74,0,70,0,67,0,72,76],
      [81,0,84,81,79,0,77,76],
      [78,0,81,0,75,72,0,0],
      [82,81,77,0,74,77,79,0],
      [76,0,79,0,82,79,76,0],
      [77,81,0,79,76,0,72,0],
      [69,0,72,77,76,0,72,0],
      [74,77,79,0,81,79,74,0],
      [76,0,72,0,69,0,0,0]
    ]
  }
];

// Original V3/V4 score and synthesis above/below are unchanged.
// Only transport, lifecycle, settings and independent effects are integrated.
class ATMusic {
  constructor() {
    this.ctx=null; this.bus=null; this.timer=null; this.noise=null;
    this.active=-1; this.selected=0; this.step=0; this.next=0;
    this.enabled=true; this.volume=.4; this.mode='all';
    this.effectsEnabled=true; this.effectsVolume=.4;
    this.generation=0; this.background=false; this.pending=false;
    this.notice='首次点击游戏后播放音乐';
    try {
      const s=JSON.parse(localStorage.getItem('AT_music_settings'));
      if(s){
        if(typeof s.enabled==='boolean')this.enabled=s.enabled;
        if(Number.isFinite(s.volume))this.volume=Math.max(0,Math.min(1,s.volume));
        if(Number.isInteger(s.selected)&&s.selected>=0&&s.selected<5)this.selected=s.selected;
        this.mode=s.mode==='single'||/^[0-4]$/.test(String(s.mode))?'single':'all';
        if(/^[0-4]$/.test(String(s.mode)))this.selected=Number(s.mode);
        if(typeof s.effectsEnabled==='boolean')this.effectsEnabled=s.effectsEnabled;
        if(Number.isFinite(s.effectsVolume))this.effectsVolume=Math.max(0,Math.min(1,s.effectsVolume));
      }
    }catch{}
  }
  save(){try{localStorage.setItem('AT_music_settings',JSON.stringify({
    enabled:this.enabled,volume:this.volume,mode:this.mode,selected:this.selected,
    effectsEnabled:this.effectsEnabled,effectsVolume:this.effectsVolume
  }))}catch{}this.updateUI?.()}
  async init(){
    if(!this.ctx){
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC){this.notice='此浏览器暂不支持声音';this.updateUI?.();return false}
      this.ctx=new AC();
      this.compressor=this.ctx.createDynamicsCompressor();
      this.compressor.connect(this.ctx.destination);
      this.effectsBus=this.ctx.createGain();
      this.effectsBus.gain.value=this.effectsEnabled?this.effectsVolume:0;
      this.effectsBus.connect(this.compressor);
      this.noise=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.3),this.ctx.sampleRate);
      const data=this.noise.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
      this.ctx.onstatechange=()=>{
        this.updateUI?.();
        if(this.ctx.state==='running'&&!this.background&&this.enabled&&this.active>=0&&!this.pending)this.runTimer();
      };
    }
    try{if(this.ctx.state!=='running')await this.ctx.resume()}
    catch{this.notice='点击游戏即可恢复声音';this.updateUI?.();return false}
    return this.ctx.state==='running';
  }
  voice(n, t, d, a, kind, version) {
    if (!n || !this.bus) return;

    const ctx = this.ctx;
    const out = this.bus;
    const f = 440 * 2 ** ((n - 69) / 12);

    const v3 = {
      piano: [1,.32,.11,.045],
      pluck: [1,.24,.15,.07],
      bell: [1,.12,.04],
      pad: [1,.12],
      bass: [1,.18]
    };

    const v4 = {
      piano: [1,.25,.09,.025],
      pluck: [1,.3,.11,.06],
      bell: [1,.12,.04],
      pad: [1,.15,.05],
      bass: [1,.12]
    };

    const parts =
      (version === 3 ? v3 : v4)[kind];

    parts.forEach((p, j) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();

      o.type =
        kind === "bass" && j === 0
          ? "triangle" : "sine";

      o.frequency.value = f * (j + 1);

      const atk =
        kind === "pad"
          ? (version === 3 ? .18 : .3)
          : kind === "bass"
          ? .025
          : version === 3 ? .006 : .012;

      const end = Math.max(
        atk + .05,
        d / (1 + j * (version === 3 ? .35 : .4))
      );

      g.gain.setValueAtTime(.0001, t);

      g.gain.exponentialRampToValueAtTime(
        Math.max(.0002, a * p), t + atk
      );

      g.gain.exponentialRampToValueAtTime(
        .0001, t + end
      );

      o.connect(g);
      g.connect(out);
      o.start(t);
      o.stop(t + end + .03);

      o.onended = () => {
        o.disconnect();
        g.disconnect();
      };
    });
  }

  drum(t, kind, a, version) {
    const ctx = this.ctx;
    const g = ctx.createGain();

    g.connect(this.bus);

    if (kind === "kick") {
      const o = ctx.createOscillator();

      o.frequency.setValueAtTime(
        version === 3 ? 105 : 85, t
      );

      o.frequency.exponentialRampToValueAtTime(
        version === 3 ? 42 : 43,
        t + (version === 3 ? .12 : .13)
      );

      g.gain.setValueAtTime(a, t);

      g.gain.exponentialRampToValueAtTime(
        .0001, t + (version === 3 ? .17 : .19)
      );

      o.connect(g);
      o.start(t);
      o.stop(t + .2);

      o.onended = () => {
        o.disconnect();
        g.disconnect();
      };

      return;
    }

    const src = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();

    src.buffer = this.noise;
    filter.type = "highpass";
    filter.frequency.value =
      kind === "hat" ? 6500 : 1800;

    g.gain.setValueAtTime(a, t);

    const decay = kind === "hat"
      ? (version === 3 ? .055 : .06)
      : (version === 3 ? .16 : .17);

    g.gain.exponentialRampToValueAtTime(
      .0001, t + decay
    );

    src.connect(filter);
    filter.connect(g);
    src.start(t);
    src.stop(t + .2);

    src.onended = () => {
      src.disconnect();
      filter.disconnect();
      g.disconnect();
    };
  }

  scheduleV3(i, step, t) {
    const s = tracks[i];
    const beat = 60 / s.bpm;
    const bar = Math.floor(step / 8) % 8;
    const k = step % 8;
    const section = Math.floor(step / 64) % 3;
    const c = s.ch[bar];
    const n = s.mel[bar][k];

    const v = (n,t,d,a,kind) =>
      this.voice(n,t,d,a,kind,3);

    const drum = (t,kind,a) =>
      this.drum(t,kind,a,3);

    if (n) {
      v(
        n + (section === 1 && k === 6 ? 12 : 0),
        t,
        beat * (k === 7 ? 1.5 : 1.1),
        .14,
        i === 2 ? "bell" : "piano"
      );

      if (section === 1 && k % 4 === 0) {
        v(n-12,t,beat*1.3,.035,"piano");
      }
    }

    if (k === 0 || k === 4) {
      v(c[0]+(k===4?7:0),t,beat*1.8,.13,"bass");
    }

    if (i === 1 && (k === 2 || k === 6)) {
      v(c[0]+(k===2?4:9),t,beat*.9,.08,"bass");
    }

    if ([1,3,5,6].includes(k)) {
      const p = c[1+Math.floor(k/2)%4];
      v(p,t,beat*.8,.055,"pluck");

      if (i === 1 || section === 1) {
        v(c[1+(k+1)%4],t+.025,beat*.9,.035,"piano");
      }
    }

    if (k === 0) {
      c.slice(1).forEach(
        p => v(p,t,beat*3.8,.018,"pad")
      );
    }

    if (k === 0 || k === 4) {
      drum(t,"kick",.09);
    }

    if (k === 2 || k === 6) {
      drum(t,"brush",.055);
    }

    if (k % 2 === 1 || i === 2) {
      drum(t,"hat",.025);
    }

    if (section === 2 && k === 3) {
      v(c[3]+12,t,beat*.9,.035,"bell");
    }

    return beat*.5*(
      i === 1 ? (k%2===0?1.18:.82) : 1
    );
  }

  scheduleV4(i, step, t) {
    const s = tracks[i];
    const beat = 60 / s.bpm;
    const bar = Math.floor(step / 8) % 16;
    const k = step % 8;
    const c = s.ch[bar];
    const n = s.mel[bar][k];
    const jazz = i === 4;

    const v = (n,t,d,a,kind) =>
      this.voice(n,t,d,a,kind,4);

    const drum = (t,kind,a) =>
      this.drum(t,kind,a,4);

    if (n) {
      v(
        n,t,
        beat*(s.mel[bar][(k+1)%8]?1.1:2.1),
        .14,"piano"
      );

      if (bar >= 8 && k === 0) {
        v(n-12,t,beat*1.5,.032,"piano");
      }
    }

    if (k === 0 || k === 4) {
      v(c[0]+(k===4?7:0),t,beat*2.1,.11,"bass");
    }

    if (jazz && k === 6) {
      v(c[0]+12,t,beat,.055,"bass");
    }

    if ([1,3,5,7].includes(k)) {
      v(
        c[1+Math.floor(k/2)],
        t,beat*1.4,.055,
        jazz?"piano":"pluck"
      );

      if (jazz) {
        v(c[1+(k+1)%4],t+.025,beat*1.2,.035,"piano");
      }
    }

    if (k === 0) {
      c.slice(1).forEach(
        p => v(p,t,beat*4.5,.023,"pad")
      );
    }

    if (k === 0 || k === 4) {
      drum(t,"kick",.055);
    }

    if (k === 2 || k === 6) {
      drum(t,"brush",.032);
    }

    if (k % 2 === 1) {
      drum(t,"hat",.016);
    }

    return beat*.5*(
      jazz ? (k%2===0?1.12:.88) : 1
    );
  }

  fadeOut(bus,at){
    if(!bus||!this.ctx)return;
    const now=this.ctx.currentTime;
    if(bus.gain.cancelAndHoldAtTime)bus.gain.cancelAndHoldAtTime(now);
    else{const value=bus.gain.value;bus.gain.cancelScheduledValues(now);bus.gain.setValueAtTime(value,now)}
    bus.gain.setTargetAtTime(.0001,Math.max(now,at??now),.12);
    setTimeout(()=>bus.disconnect(),1500);
  }
  newBus(at){
    this.bus=this.ctx.createGain();this.bus.connect(this.compressor);
    this.bus.gain.setValueAtTime(.0001,this.ctx.currentTime);
    this.bus.gain.setValueAtTime(.0001,at);
    this.bus.gain.linearRampToValueAtTime(this.volume,at+.4);
  }
  async play(index=this.selected,startAt=null){
    index=Math.max(0,Math.min(4,Number(index)||0));
    const old=this.bus;
    clearInterval(this.timer);this.timer=null;
    this.generation++;const generation=this.generation;
    this.bus=null;this.active=index;this.selected=index;this.step=0;this.pending=true;
    this.fadeOut(old,startAt===null?null:startAt-.08);
    if(this.background){this.pending=false;this.save();return}
    const ready=await this.init();
    if(generation!==this.generation)return;
    this.pending=false;
    if(!ready||!this.enabled||this.background){this.active=-1;this.updateUI?.();return}
    this.next=Math.max(this.ctx.currentTime+.07,startAt??0);
    this.newBus(this.next);this.notice='';this.save();this.runTimer();
  }
  runTimer(){
    if(this.timer!==null||!this.bus||this.background||!this.enabled||this.ctx.state!=='running')return;
    const generation=this.generation;
    const tick=()=>{
      if(generation!==this.generation||this.background||this.ctx.state!=='running')return;
      const index=this.active,song=tracks[index];if(!song)return;
      const length=song.version===3?192:128;
      if(this.next<this.ctx.currentTime)this.next=this.ctx.currentTime+.07;
      while(this.next<this.ctx.currentTime+.15){
        if(this.step>=length){
          if(this.mode==='all'){void this.play((index+1)%tracks.length,this.next);return}
          this.step=0;
        }
        this.next+=song.version===3?this.scheduleV3(index,this.step,this.next):this.scheduleV4(index,this.step,this.next);
        this.step++;
      }
    };
    this.timer=setInterval(tick,45);tick();
  }
  stop(){
    this.generation++;this.pending=false;
    clearInterval(this.timer);this.timer=null;
    this.fadeOut(this.bus);this.bus=null;this.active=-1;this.updateUI?.();
  }
  setVolume(value){
    if(!Number.isFinite(Number(value)))return;
    this.volume=Math.max(0,Math.min(1,Number(value)));
    if(this.bus&&this.ctx){const now=this.ctx.currentTime;
      if(this.bus.gain.cancelAndHoldAtTime)this.bus.gain.cancelAndHoldAtTime(now);
      else this.bus.gain.cancelScheduledValues(now);
      this.bus.gain.setTargetAtTime(this.volume,now,.04)
    }this.save();
  }
  setEnabled(enabled){this.enabled=Boolean(enabled);this.save();if(!this.enabled)this.stop();else return this.start()}
  select(index){this.selected=Math.max(0,Math.min(4,Number(index)||0));this.save();if(this.enabled)return this.play(this.selected)}
  setMode(mode){this.mode=mode==='single'?'single':'all';this.save()}
  setEffects(enabled,volume=this.effectsVolume){
    this.effectsEnabled=Boolean(enabled);
    if(Number.isFinite(Number(volume)))this.effectsVolume=Math.max(0,Math.min(1,Number(volume)));
    if(this.effectsBus)this.effectsBus.gain.setTargetAtTime(this.effectsEnabled?this.effectsVolume:0,this.ctx.currentTime,.04);
    this.save();
  }
  async start(){
    if(this.background||!this.enabled||this.pending)return;
    if(this.active<0)return this.play(this.selected);
    const generation=this.generation;
    if(await this.init()){
      if(generation!==this.generation||this.background||!this.enabled)return;
      if(!this.bus){this.next=this.ctx.currentTime+.07;this.newBus(this.next)}
      this.runTimer();this.updateUI?.();
    }
  }
  async effect(kind='tap'){
    if(!this.effectsEnabled||this.background)return;
    if(!await this.init()||this.background||!this.effectsEnabled)return;
    const ns=kind==='win'?[72,76,79,84,88]:kind==='collect'?[79,83,86,91]:kind==='correct'?[76,83]:kind==='error'?[55,50]:[kind==='note'?84:76];
    ns.forEach((n,i)=>{
      const o=this.ctx.createOscillator(),g=this.ctx.createGain(),t=this.ctx.currentTime+.01+i*.09;
      o.type='sine';o.frequency.value=440*2**((n-69)/12);
      g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.11,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.16);
      o.connect(g);g.connect(this.effectsBus);o.start(t);o.stop(t+.18);
      o.onended=()=>{o.disconnect();g.disconnect()};
    });
  }
  backgroundPause(){
    if(this.background)return;this.background=true;
    clearInterval(this.timer);this.timer=null;
    if(this.ctx&&this.ctx.state==='running')this.ctx.suspend().catch(()=>{});
  }
  foreground(){this.background=false;if(this.ctx)void this.start();this.updateUI?.()}
}
const atMusic=new ATMusic();
const audioEl=id=>document.getElementById(id);
atMusic.updateUI=()=>{
  if(!audioEl('music-enabled'))return;
  audioEl('music-enabled').checked=atMusic.enabled;
  audioEl('music-volume').value=Math.round(atMusic.volume*100);
  audioEl('music-volume-value').textContent=Math.round(atMusic.volume*100)+'%';
  audioEl('music-track').value=atMusic.selected;
  audioEl('music-mode').value=atMusic.mode;
  audioEl('effects-enabled').checked=atMusic.effectsEnabled;
  audioEl('effects-volume').value=Math.round(atMusic.effectsVolume*100);
  audioEl('effects-volume-value').textContent=Math.round(atMusic.effectsVolume*100)+'%';
  audioEl('music-status').textContent=!atMusic.enabled?'背景音乐已关闭':atMusic.background?'后台已暂停，返回后继续':atMusic.ctx?.state==='running'&&atMusic.bus?'正在播放：'+tracks[atMusic.active].name:atMusic.notice||'点击游戏即可恢复声音';
};
audioEl('audio-settings').onclick=()=>{atMusic.updateUI();audioEl('audio-dialog').showModal()};
audioEl('close-audio').onclick=()=>audioEl('audio-dialog').close();
audioEl('music-enabled').onchange=e=>void atMusic.setEnabled(e.target.checked);
audioEl('music-volume').oninput=e=>atMusic.setVolume(Number(e.target.value)/100);
audioEl('music-track').onchange=e=>void atMusic.select(Number(e.target.value));
audioEl('music-mode').onchange=e=>atMusic.setMode(e.target.value);
audioEl('effects-enabled').onchange=e=>atMusic.setEffects(e.target.checked);
audioEl('effects-volume').oninput=e=>atMusic.setEffects(atMusic.effectsEnabled,Number(e.target.value)/100);
// Keep retrying on real gestures: Safari may suspend/interupt audio after a call or screen lock.
const unlockAudio=()=>{if(!atMusic.background){if(atMusic.ctx&&atMusic.ctx.state!=='running')void atMusic.init();if(atMusic.enabled)void atMusic.start();else if(atMusic.effectsEnabled)void atMusic.init()}};
document.addEventListener('pointerdown',unlockAudio,{passive:true});
document.addEventListener('keydown',unlockAudio);
document.addEventListener('visibilitychange',()=>document.hidden?atMusic.backgroundPause():atMusic.foreground());
window.addEventListener('pagehide',()=>atMusic.backgroundPause());
window.addEventListener('pageshow',()=>{if(!document.hidden)atMusic.foreground()});
atMusic.updateUI();
