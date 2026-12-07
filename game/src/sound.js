// Optional original soundscape, synthesized after an explicit user gesture.
export class SeaSound{
  constructor(){this.enabled=false;this.ctx=null;this.master=null;}
  toggle(){
    if(!this.ctx){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return false;this.ctx=new Audio();this.master=this.ctx.createGain();this.master.gain.value=0;this.master.connect(this.ctx.destination);
      const buffer=this.ctx.createBuffer(1,this.ctx.sampleRate*4,this.ctx.sampleRate);const data=buffer.getChannelData(0);let n=17;for(let i=0;i<data.length;i++){n=(n*16807)%2147483647;data[i]=(n/2147483647*2-1)*.28;}
      const sea=this.ctx.createBufferSource();sea.buffer=buffer;sea.loop=true;const low=this.ctx.createBiquadFilter();low.type='lowpass';low.frequency.value=360;sea.connect(low);low.connect(this.master);sea.start();
      [110,164.81,220,329.63].forEach((f,i)=>{const osc=this.ctx.createOscillator(),g=this.ctx.createGain();osc.type='sine';osc.frequency.value=f;g.gain.value=i===0?.02:.007;osc.connect(g);g.connect(this.master);osc.start();});
    }
    this.enabled=!this.enabled;this.ctx.resume();this.master.gain.setTargetAtTime(this.enabled?.38:0,this.ctx.currentTime,.3);return this.enabled;
  }
  chime(kind='click'){
    if(!this.enabled||!this.ctx)return;const times=kind==='repair'?[0,.15,.3]:[0];times.forEach((t,i)=>{const osc=this.ctx.createOscillator(),g=this.ctx.createGain();osc.frequency.value=(kind==='repair'?440:570)*[1,1.25,1.5][i];g.gain.setValueAtTime(.035,this.ctx.currentTime+t);g.gain.exponentialRampToValueAtTime(.0001,this.ctx.currentTime+t+.65);osc.connect(g);g.connect(this.master);osc.start(this.ctx.currentTime+t);osc.stop(this.ctx.currentTime+t+.7);});
  }
}
