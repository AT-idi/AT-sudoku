var TEST_RESULT={checks:[],error:null};
var elements=new Map(), storage={}, timers=new Map(), id=0, handlers={}, windows={};
function element(){return {value:'',textContent:'',hidden:false,children:[],className:'',checked:false,classList:{add(){},toggle(){}},setAttribute(){},append(x){this.children.push(x)},replaceChildren(){this.children=[]},showModal(){this.open=true},close(){this.open=false}}}
var document={hidden:false,body:{},getElementById(id){if(!elements.has(id))elements.set(id,element());return elements.get(id)},createElement:element,querySelector(){return null},addEventListener(name,fn){(handlers[name]??=[]).push(fn)}};
var localStorage={getItem:k=>storage[k]||null,setItem:(k,v)=>storage[k]=v};
var setInterval=fn=>{timers.set(++id,fn);return id},clearInterval=i=>timers.delete(i),setTimeout=()=>0;
var navigator={},confirm=()=>true;
class Param{constructor(){this.value=0;this.ops=[]}setValueAtTime(v,t){if(!Number.isFinite(v)||!Number.isFinite(t))throw Error('invalid audio param');this.value=v;this.ops.push(['set',v,t])}exponentialRampToValueAtTime(v,t){this.setValueAtTime(v,t)}linearRampToValueAtTime(v,t){this.setValueAtTime(v,t)}setTargetAtTime(v,t,c){this.setValueAtTime(v,t)}cancelScheduledValues(){}cancelAndHoldAtTime(){}}
class AudioNode{constructor(){this.gain=new Param();this.frequency=new Param();this.connections=[]}connect(node){this.connections.push(node)}disconnect(){this.connections=[]}start(t){if(t<0)throw Error('negative start')}stop(){} }
class AC{constructor(){this.state='suspended';this.currentTime=0;this.sampleRate=44100;this.destination={};this.oscillators=0}createGain(){return new AudioNode()}createDynamicsCompressor(){return new AudioNode()}createOscillator(){this.oscillators++;return new AudioNode()}createBufferSource(){return new AudioNode()}createBiquadFilter(){return new AudioNode()}createBuffer(c,l,s){return {getChannelData:()=>new Float32Array(l)}}resume(){this.state='running';this.onstatechange?.();return Promise.resolve()}suspend(){this.state='suspended';this.onstatechange?.();return Promise.resolve()}}
var window={AudioContext:AC,addEventListener(name,fn){(windows[name]??=[]).push(fn)}};
'fixtures ready';
