// Story, puzzle rules, inventory and save state are independent of rendering.
export const SAVE_KEY='windward-lightkeeper-v1';
export const ITEMS={
  key:{name:'Brass key',note:'A salt-worn keepsake',type:'key',description:'Dad wore this on a cord. A tiny chart-room door is engraved on its bow.'},
  chart:{name:'Star chart',note:'His handwriting, my stars',type:'chart',description:'A folded chart. Three empty circles are labelled FIRST, SECOND and LAST. A note reads: “Look through the glass. The sky will finish the sentence.”'},
  biscuit:{name:'Oat biscuit',note:'Definitely gull approved',type:'biscuit',description:'From Ivo’s tin. The lid says: “For difficult conversations, and difficult birds.”'},
  fuse:{name:'Copper fuse',note:'A stolen piece of sunlight',type:'fuse',description:'A copper fuse wrapped in pale ceramic. It belongs in the brass console below the great lens.'},
  winder:{name:'Winding handle',note:'For the lens clockwork',type:'winder',description:'A square-ended handle with a crescent cut in the grip. Made for the lens’s clockwork socket.'},
};
export const ROOM_INFO={
  lantern:{title:'The lantern room',subtitle:'One last night. One light left to keep.',number:'01 / 03',caption:'THE LANTERN ROOM',
    hotspots:[
      {id:'door',name:'Chart archive',x:135,y:310,walk:345,icon:'⌁'},
      {id:'beacon',name:'Fresnel lantern',x:632,y:348,walk:575,icon:'✦'},
      {id:'ivo',name:'Talk to Ivo',x:925,y:303,walk:852,icon:'·'},
      {id:'balcony',name:'Rain balcony',x:1121,y:441,walk:887,icon:'↗',exit:true},
    ]},
  archive:{title:'The chart archive',subtitle:'Everything he could not say, carefully written down.',number:'02 / 03',caption:'THE CHART ARCHIVE',
    hotspots:[
      {id:'logbook',name:'Keeper’s logbook',x:522,y:355,walk:505,icon:'▤'},
      {id:'drawer',name:'Instrument drawer',x:1004,y:383,walk:857,icon:'⌁'},
      {id:'tin',name:'Ivo’s biscuit tin',x:1045,y:255,walk:874,icon:'◌'},
      {id:'lantern',name:'Lantern room',x:39,y:454,walk:323,icon:'↖',exit:true},
    ]},
  balcony:{title:'The rain balcony',subtitle:'Beyond the reef, a small ship is waiting for a sign.',number:'03 / 03',caption:'THE RAIN BALCONY',
    hotspots:[
      {id:'telescope',name:'Brass telescope',x:738,y:259,walk:670,icon:'◉'},
      {id:'gull',name:'A stubborn gull',x:1040,y:351,walk:907,icon:'⌁'},
      {id:'ferry',name:'The ferry',x:868,y:439,walk:760,icon:'◇'},
      {id:'lantern',name:'Lantern room',x:60,y:422,walk:321,icon:'↖',exit:true},
    ]},
};
export function newStory(){return {version:1,room:'lantern',inventory:['key','chart'],doorOpen:false,logRead:false,chartRead:false,biscuitTaken:false,gullFed:false,fuseTaken:false,fuseInstalled:false,winderTaken:false,lensAligned:false,mechanismWound:false,completed:false,ending:null,dials:[0,0,0],talks:0,visited:['lantern'],journal:[{title:'Home, after seven years',text:'The ferry is stranded beyond the reef. Ivo says the old lighthouse can still guide it. Dad left me a brass key and a star chart. I need to understand why.'}]};}
export function loadStory(){try{const saved=JSON.parse(localStorage.getItem(SAVE_KEY));if(saved?.version===1&&ROOM_INFO[saved.room]&&Array.isArray(saved.inventory)&&Array.isArray(saved.journal))return {...newStory(),...saved};}catch{}return newStory();}
export function saveStory(state){try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));return true;}catch{return false;}}
export function addEntry(s,title,text){if(!s.journal.some(e=>e.title===title))s.journal.push({title,text});}
function say(text,who='mara'){return {kind:'say',who,text};}
function panel(name){return {kind:'panel',name};}
function enter(room){return {kind:'enter',room};}
function grant(s,item){if(!s.inventory.includes(item))s.inventory.push(item);}
function remove(s,item){s.inventory=s.inventory.filter(x=>x!==item);}
export const SYMBOLS=[{glyph:'☀',name:'Sun'},{glyph:'☾',name:'Moon'},{glyph:'✦',name:'Star'},{glyph:'≈',name:'Wave'}];
export const LENS_SEQUENCE=[1,2,3];

export function objective(s){
  if(s.completed)return 'The ferry has found its way home.';
  if(!s.doorOpen)return 'Find what Dad left in the archive.';
  if(!s.logRead)return 'Read the keeper’s last entry.';
  if(!s.chartRead)return 'Let the sky finish the star chart.';
  if(!s.fuseInstalled)return 'Find the lantern’s missing fuse.';
  if(!s.lensAligned)return 'Align the three lens rings.';
  if(!s.mechanismWound)return 'Wind the sleeping clockwork.';
  return 'Choose the signal you will send.';
}
export function hint(s){
  if(!s.doorOpen)return 'Select the brass key in your pockets, then click the chart archive door.';
  if(!s.logRead)return 'Go into the chart archive and read the logbook on the desk. It explains what the lantern needs.';
  if(!s.chartRead)return 'Take the star chart to the brass telescope on the rain balcony. Select the chart before looking through the glass.';
  if(!s.fuseInstalled){if(!s.biscuitTaken)return 'Ivo keeps oat biscuits in the tin in the archive. The gull on the balcony has stolen something shiny.';if(!s.gullFed)return 'Select the oat biscuit, then offer it to the gull on the rain balcony.';if(!s.fuseTaken)return 'The gull has flown away. Click the empty nest to collect the copper fuse.';return 'Select the copper fuse, then click the Fresnel lantern in the lantern room.';}
  if(!s.lensAligned)return 'Open the Fresnel lantern. Set its rings to Moon, Star, Wave — the order revealed by the star chart.';
  if(!s.winderTaken)return 'The winding handle is in the instrument drawer in the archive.';
  if(!s.mechanismWound)return 'Select the winding handle, then use it on the Fresnel lantern.';
  return 'The repairs are complete. Open the lantern console and choose the message you want to leave.';
}

export function interact(s,id,item=null){
  if(id==='lantern')return enter('lantern');
  if(id==='balcony')return enter('balcony');
  if(id==='door'){
    if(s.doorOpen)return enter('archive');
    if(item==='key'){
      s.doorOpen=true;addEntry(s,'The key still fits','Dad’s key opens the chart archive. It is a room of things kept, not things forgotten.');
      return {kind:'unlock',text:'The lock turns as if it has been waiting for me. The chart archive is open.'};
    }
    if(item)return say('The chart-room lock is simple. It needs the key Dad left me.');
    return say('A locked door, with a little chart engraved above it. The key in my pocket has the same mark.');
  }
  if(id==='ivo')return panel('ivo');
  if(id==='logbook'){s.logRead=true;addEntry(s,'Three things to wake a lighthouse','The last log lists a copper fuse, the three sky signs, and a winding handle. The fuse was stolen by a gull. Ivo keeps spare parts in the instrument drawer.');return panel('logbook');}
  if(id==='drawer'){
    if(item&&item!=='key')return say('No need to force it. The instrument drawer has an ordinary pull handle.');
    if(s.winderTaken)return say('Only a pencil and the smell of machine oil. I have the winding handle already.');
    s.winderTaken=true;grant(s,'winder');addEntry(s,'The square-ended handle','Found in the instrument drawer. It winds the lens’s clockwork, once the lens rings are aligned.');
    return {kind:'found',item:'winder',text:'A winding handle, polished by the hands of every keeper before me. This belongs in the lantern’s clockwork.'};
  }
  if(id==='tin'){
    if(s.biscuitTaken)return say('One was enough. Ivo’s last biscuit should stay Ivo’s last biscuit.');
    s.biscuitTaken=true;grant(s,'biscuit');return {kind:'found',item:'biscuit',text:'“For difficult conversations, and difficult birds.” Ivo has written it right on the tin.'};
  }
  if(id==='telescope'){
    if(item==='chart'){
      if(s.chartRead)return panel('stars');
      s.chartRead=true;addEntry(s,'The sky finishes the sentence','Through the telescope the chart reads: First the MOON remembers. Then the STAR answers. Last, the WAVE carries us home. The lens rings must follow that order.');return panel('stars');
    }
    if(item)return say('The eyepiece has a flat slot for a paper chart. A tool won’t tell me what the sky is saying.');
    return say(s.chartRead?'Moon, star, wave. A route home, written in the sky.':'Three bright shapes. I can see them, but Dad’s star chart might tell me their order.');
  }
  if(id==='gull'){
    if(item==='biscuit'&&!s.gullFed){s.gullFed=true;remove(s,'biscuit');addEntry(s,'A fair trade','The gull accepted an oat biscuit and left the nest. Its stolen copper fuse is now within reach.');return say('A biscuit for a piece of sunlight. The gull takes the deal. I can reach its nest now.');}
    if(!s.gullFed){if(item)return say('The gull does not want that. Ivo said it negotiates with its stomach.');return say('A copper fuse glints under the gull’s wing. It looks hungry and thoroughly unwilling to share.');}
    if(!s.fuseTaken){s.fuseTaken=true;grant(s,'fuse');return {kind:'found',item:'fuse',text:'There’s the missing fuse. The copper has kept its shine beneath all those feathers.'};}
    return say('The gull circles above the reef. For once, both of us got what we needed.');
  }
  if(id==='ferry')return say(s.completed?'A little bell from the harbour. They made it.':'Five people aboard, Ivo said. They can see the island, but not the narrow way through the reef.');
  if(id==='beacon'){
    if(s.completed)return panel('ending');
    if(item==='fuse'){
      if(s.fuseInstalled)return say('The copper fuse is already in place.');
      s.fuseInstalled=true;remove(s,'fuse');addEntry(s,'A heartbeat in the glass','The copper fuse is installed. The lantern has power; now the lens rings need to follow Dad’s sky signs.');
      return {kind:'repair',text:'A warm hum runs through the glass. One heartbeat back. Now the three lens rings need their bearings.'};
    }
    if(item==='winder'){
      if(!s.fuseInstalled)return say('The clockwork can wait. There is an empty fuse cradle in the console.');
      if(!s.lensAligned)return say('The rings are locked out of alignment. I should set the three sky signs before winding.');
      if(s.mechanismWound)return say('The clockwork is running. All that remains is choosing the signal.');
      s.mechanismWound=true;addEntry(s,'The sleeping clockwork wakes','I wound the lens. The machine is ready. I can send Dad’s private harbour song or the standard call for safe passage. Both will guide the ferry.');
      return {kind:'repair',text:'The handle turns. The old gears begin their slow dance. “He would have liked that,” Ivo says. The lantern is ready.'};
    }
    if(item==='key')return say('The key belongs to the chart archive. The lantern needs a fuse, its sky signs, and the winding handle.');
    if(item==='chart'){
      if(!s.chartRead)return say('Three blank circles. Dad wrote: “Look through the glass.” There is a telescope on the balcony.');
      return panel('lens');
    }
    if(item)return say('That has another purpose. I can inspect the lantern with no object selected.');
    return panel('lens');
  }
  return say('There is something worth noticing in everything here.');
}

export function alignLens(s){
  if(!s.fuseInstalled)return {ok:false,text:'No power yet. The empty fuse cradle needs a copper fuse.'};
  if(!s.chartRead)return {ok:false,text:'The rings are unmarked. The star chart and telescope will reveal the order.'};
  if(!s.dials.every((v,i)=>v===LENS_SEQUENCE[i]))return {ok:false,text:'The rings resist. Read your sky notes: what remembers, what answers, what carries us home?'};
  s.lensAligned=true;addEntry(s,'The light has its bearings','Moon, star, wave. The lens rings are aligned. Now the square-ended winding handle can wake the clockwork.');
  return {ok:true,text:'Moon. Star. Wave. The rings settle into place with three soft clicks.'};
}

export function finishStory(s,ending){
  if(!s.fuseInstalled||!s.lensAligned||!s.mechanismWound)return false;
  s.completed=true;s.ending=ending;
  addEntry(s,'A light kept',ending==='song'?'I sent Dad’s harbour song. The ferry answered with three small flashes. The promise was never to stay here forever. It was to bring people home.':'I sent the safe-passage signal, in my own hand. The ferry found the channel. I do not have to be the keeper Dad was. I can become the keeper I am.');return true;
}

export function keeperReply(s,topic){
  s.talks++;
  if(topic==='dad')return s.mechanismWound?'“That handle used to leave a mark on his palm. Yours, too, now. He was not asking you to become him, Mara. Only to keep a light for somebody.”':'“Your father measured a good night in people brought home. Not ships. People. He left the chart where you would know to look.”';
  if(topic==='gull')return s.gullFed?'“You fed it? Diplomacy. Your father always tried shouting. I suppose there is progress after all.”':'“The gull has taken our copper fuse for its nest. Shiny things are its weakness. Oat biscuits are its greater weakness. My tin is in the archive.”';
  if(topic==='repair'){
    if(s.completed)return '“Five people are home because you came back. That is enough for one night, Lightkeeper.”';
    if(s.mechanismWound)return '“The light is ready. Choose a signal. His song or your own clear call — the sea understands both.”';
    if(s.lensAligned)return '“The rings are true. There’s a winding handle in the archive’s instrument drawer. Give the old clockwork a turn.”';
    if(s.fuseInstalled)return '“You found the fuse! I heard that little hum. Set the three lens rings to the sky signs on his chart.”';
    if(s.doorOpen)return '“I heard the archive door. It still knows your hand. Read the log on the desk. He wrote down the repairs, for once.”';
    return '“The lamp needs a fuse, the sky signs, and a little winding. Your key opens the archive. Read the last page of his log.”';
  }
  return s.talks>2?'“You always did ask one more question before leaving. Just like him.”':'“Sit a moment, if you need. The sea can wait one breath.”';
}
