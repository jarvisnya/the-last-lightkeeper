import {PaintedWorld,portraitSvg} from './art.js';
import {ITEMS,ROOM_INFO,SYMBOLS,loadStory,newStory,saveStory,interact,objective,hint,alignLens,finishStory,keeperReply,SAVE_KEY} from './story.js';
import {ICONS} from './icons.js';
import {SeaSound} from './sound.js';

const $=selector=>document.querySelector(selector);
const world=new PaintedWorld($('#scene'));
const sound=new SeaSound();
let state=loadStory(),selected=null,modalName=null,toastTimer=null,previousFocus=null;
let sayIndex=0,lastFrame=0;
const defaultLines=[
  ['mara','Dad left me two things: a key and a map of stars. Neither came with instructions.'],
  ['ivo','The ferry is beyond the reef. Five people aboard. Let’s give them a way home.'],
  ['mara','Seven years away, and the place still smells of salt and warm brass.'],
  ['ivo','A lighthouse is a promise, Mara. Not that the sea is safe. That someone is watching.'],
];
const roles={mara:'THE KEEPER’S DAUGHTER',ivo:'THE OLD WATCHMAN'};
const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function fitGame(){const scale=Math.min(innerWidth/1280,innerHeight/720);$('#game-shell').style.transform=`scale(${scale})`;}
function say(who,text){$('#speaker').textContent=who.toUpperCase();$('#speaker-role').textContent=roles[who]||'WINDWARD ISLAND';$('#portrait').innerHTML=portraitSvg(who);$('#dialogue-line').textContent=text;}
function toast(text){clearTimeout(toastTimer);$('#toast').textContent=text;$('#toast').classList.add('show');toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),4000);}
function save(){const ok=saveStory(state);$('#saved-message').textContent=ok?'YOUR STORY SAVES AS YOU GO':'THIS SESSION WILL NOT BE SAVED';}

function renderInventory(){
  const holder=$('#inventory-items');holder.replaceChildren();
  state.inventory.forEach(id=>{const item=ITEMS[id];if(!item)return;const b=document.createElement('button');b.className='item'+(selected===id?' selected':'');b.dataset.item=id;b.setAttribute('aria-label',`${item.name}: ${item.note}`);b.setAttribute('aria-pressed',String(selected===id));b.innerHTML=`<span class="item-icon">${ICONS[item.type]}</span><span><b>${item.name}</b><small>${item.note}</small></span>`;b.addEventListener('click',()=>{selected=selected===id?null:id;renderInventory();sound.chime();if(selected)say('mara',item.description);});holder.append(b);});
  $('#inventory-guide').innerHTML=selected?`<span style="color:#e8c689">${ITEMS[selected].name} selected</span><br>Click where it belongs.`:'Select an object.<br>Then click where it belongs.';
  $('#selection-label').textContent=selected?`USING ${ITEMS[selected].name.toUpperCase()} · ESC TO CANCEL`:'CLICK TO LOOK · SELECT AN ITEM TO USE · ESC TO CANCEL';
}

function renderRoom(){
  const info=ROOM_INFO[state.room];$('#scene-title').textContent=info.title;$('#scene-subtitle').textContent=info.subtitle;$('#room-number').textContent=info.number;$('#room-caption').textContent=info.caption;$('#objective-text').textContent=objective(state);
  $('#progress').textContent=[state.fuseInstalled,state.lensAligned,state.mechanismWound].map(done=>done?'●':'○').join(' ');
  const hotspots=$('#hotspots');hotspots.replaceChildren();
  info.hotspots.forEach(h=>{
    const b=document.createElement('button');b.className='hotspot'+(h.exit?' exit':'')+(h.id==='beacon'&&state.fuseInstalled?' ready':'')+(h.id==='beacon'&&state.completed?' repaired':'');b.dataset.hotspot=h.id;b.style.left=h.x+'px';b.style.top=h.y+'px';b.setAttribute('aria-label',h.name);b.innerHTML=`<span class="diamond">${h.icon}</span><span class="name">${h.id==='gull'&&state.gullFed?'Empty nest':h.id==='door'&&state.doorOpen?'Chart archive ↗':h.name}</span>`;
    b.addEventListener('mouseenter',()=>{const verb=selected?`Use ${ITEMS[selected].name.toLowerCase()} with ${h.name.toLowerCase()}`:h.exit?`Go to ${h.name.toLowerCase()}`:`Look at ${h.name.toLowerCase()}`;$('#verb').textContent=verb;$('#verb').classList.add('visible');});
    b.addEventListener('mouseleave',()=>$('#verb').classList.remove('visible'));
    b.addEventListener('click',()=>{world.moveTo(h.walk);runInteraction(h.id);});hotspots.append(b);
  });renderInventory();save();
}

function runInteraction(id){
  sound.chime();const result=interact(state,id,selected);
  if(!state.inventory.includes(selected))selected=null;
  if(result.kind==='enter'){enterRoom(result.room);return;}
  if(result.kind==='panel'){selected=null;renderRoom();openPanel(result.name);return;}
  say(result.who||'mara',result.text);
  if(result.kind==='found'){selected=null;sound.chime('repair');toast(`${ITEMS[result.item].name} added to your pockets`);}
  if(result.kind==='unlock'){selected=null;sound.chime('repair');toast('The chart archive is open. Click the door to enter.');}
  if(result.kind==='repair'){selected=null;sound.chime('repair');toast('One step closer. Your journal has been updated.');}
  renderRoom();
}

function enterRoom(room){
  const first=!state.visited.includes(room);state.room=room;if(first)state.visited.push(room);selected=null;world.enter(room);$('#verb').classList.remove('visible');$('#toast').classList.remove('show');renderRoom();
  if(room==='archive')say('mara',first?'He kept every chart. Every tide. As though a place could be held together with paper.':'The log, the drawer, the biscuit tin. Everything here had its place.');
  else if(room==='balcony')say('mara',first?'There’s the ferry. One little thread of light beyond the reef. Hold on.':'The rain tastes of salt. The gull is still a better negotiator than I am.');
  else say('ivo',state.completed?'Five people home. And one keeper, I think.':state.fuseInstalled?'I heard the copper hum. You found it. Now the sky signs, then the winding handle.':'The old light has weathered worse than this. So have we.');
}

function closePanel(){if(!modalName)return;modalName=null;$('#modal').hidden=true;$('#modal-shade').hidden=true;if(previousFocus?.isConnected)previousFocus.focus();else $('#journal-button').focus();}
function modalMarkup(eyebrow,title,content){return `<button class="modal-close" aria-label="Close dialog">×</button><div class="modal-eyebrow">${eyebrow}</div><h2 id="modal-title">${title}</h2>${content}`;}
function showModal(name,markup){previousFocus=document.activeElement;modalName=name;$('#modal').innerHTML=markup;$('#modal').hidden=false;$('#modal-shade').hidden=false;$('#modal').querySelector('.modal-close').addEventListener('click',closePanel);$('#modal').focus();}
function action(id,text,primary=false){return `<button id="${id}" class="action-button${primary?' primary':''}">${text}</button>`;}

function openPanel(name){
  if(name==='logbook'){
    showModal(name,modalMarkup('A PAGE LEFT FOR YOU','The keeper’s last entry',`<div class="paper"><small>23 OCTOBER · THE LIGHT BEFORE THE STORM</small><p>Mara — if you are reading this, the light has gone quiet. It needs three things:</p><p><strong>A copper fuse.</strong> The gull stole the spare. Ivo keeps biscuits for negotiations.</p><p><strong>The sky’s three signs.</strong> Put your chart against the telescope. Let the sky finish the sentence, then set the lens rings.</p><p><strong>A little winding.</strong> The square-ended handle is in the instrument drawer. Wind only after the rings are true.</p><p>You do not have to stay forever.<br>Just leave a light for someone.<br>— Dad</p></div>${action('log-close','I’ll leave the light on. →',true)}`));$('#log-close').onclick=closePanel;return;
  }
  if(name==='stars'){
    showModal(name,modalMarkup('THROUGH THE BRASS TELESCOPE','The sky finishes the sentence',`<div class="paper"><small>DAD’S CHART · THE THREE LENS RINGS</small><div style="display:flex;justify-content:space-around;font-size:51px;color:#40655c;margin:18px 0"><span>☾</span><span>✦</span><span>≈</span></div><p style="text-align:center">First, the <strong>MOON</strong> remembers.<br>Then, the <strong>STAR</strong> answers.<br>Last, the <strong>WAVE</strong> carries us home.</p></div><p>The circles on the chart match the three rings on the lantern console. For the first time tonight, his handwriting feels like a hand in mine.</p>${action('stars-close','Keep the sky in my journal →',true)}`));$('#stars-close').onclick=closePanel;return;
  }
  if(name==='lens'){openLens();return;}
  if(name==='ivo'){
    const greeting=state.completed?'“I can hear their bell. Five people, Mara. You did that.”':state.mechanismWound?'“The gears are singing again. It sounds like him. It sounds like you.”':state.fuseInstalled?'“That little hum. I haven’t heard it in years. You brought it back.”':state.doorOpen?'“I heard the archive door open. It still remembers you.”':'“Back to your father’s lighthouse. I hoped you would come.”';
    showModal(name,modalMarkup('IVO · THE OLD WATCHMAN','A familiar voice',`<p id="ivo-reply">${greeting}</p><button class="dialogue-choice" data-topic="repair">What does the light need?<small>Ask about the repairs.</small></button><button class="dialogue-choice" data-topic="dad">What was he trying to tell me?<small>Ask about Dad’s last message.</small></button><button class="dialogue-choice" data-topic="gull">Did the gull really steal our fuse?<small>Some problems are best solved with biscuits.</small></button>${action('ivo-close','I’ll be back.',true)}`));
    $('#modal').querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{const reply=keeperReply(state,b.dataset.topic);$('#ivo-reply').textContent=reply;say('ivo',reply);save();sound.chime();});$('#ivo-close').onclick=closePanel;return;
  }
  if(name==='journal'){
    const tasks=[['Open Dad’s chart archive',state.doorOpen],['Read the log and find the sky signs',state.logRead&&state.chartRead],['Recover and fit the copper fuse',state.fuseInstalled],['Align the lens rings',state.lensAligned],['Wind the clockwork',state.mechanismWound],['Guide the ferry home',state.completed]];
    showModal(name,modalMarkup('MARA’S FIELD NOTES','Things worth keeping',`<ul class="objective-list">${tasks.map(([t,d])=>`<li class="${d?'done':''}">${t}</li>`).join('')}</ul>${state.journal.map(e=>`<article class="journal-entry"><h3>${escapeHtml(e.title)}</h3><p>${escapeHtml(e.text)}</p></article>`).join('')}<p class="keyboard-note">J: journal · H: hint · Esc: close or put an item away · Tab / Enter: keyboard controls</p>`));return;
  }
  if(name==='hint'){
    showModal(name,modalMarkup('A SMALL NUDGE','When the fog gets thick',`<p>${hint(state)}</p><p class="keyboard-note">You can return to this hint whenever you need it. There is no timer and nothing here can be lost forever.</p>${action('hint-close','Back to the island →',true)}`));$('#hint-close').onclick=closePanel;return;
  }
  if(name==='settings'){
    showModal(name,modalMarkup('MAKE YOURSELF AT HOME','A quiet corner',`<div class="settings-row"><span>Original ambient sea & chords</span>${action('settings-sound',sound.enabled?'SOUND ON':'SOUND OFF')}</div><div class="settings-row"><span>Reduce motion</span>${action('reduce-motion',world.reduced?'ON':'OFF')}</div><p class="keyboard-note">Play with mouse or touch. Tab moves between objects; Enter activates them. J opens the journal. H offers a hint. Escape closes a panel or puts an object away. Your story saves on this device, when storage is available.</p><p class="intro-note">An original story, illustration and synthesized soundscape.<br>Made with care for a small light in a large sea.</p>${action('restart-button','START A NEW STORY')}`));
    $('#settings-sound').onclick=()=>{$('#sound-button').click();$('#settings-sound').textContent=sound.enabled?'SOUND ON':'SOUND OFF';};
    $('#reduce-motion').onclick=()=>{world.reduced=!world.reduced;$('#reduce-motion').textContent=world.reduced?'ON':'OFF';};
    $('#restart-button').onclick=()=>{showModal('restart',modalMarkup('TURNING THE PAGE','Start again?',`<p>Your saved journey on this device will be replaced. You can finish this story again and choose a different signal.</p>${action('confirm-restart','START AGAIN',true)}${action('cancel-restart','KEEP MY STORY')}`));$('#confirm-restart').onclick=()=>{state=newStory();selected=null;world.enter('lantern');world.invalidate();closePanel();renderRoom();say(...defaultLines[0]);};$('#cancel-restart').onclick=()=>openPanel('settings');};return;
  }
  if(name==='ending'){openEnding();}
}

function openLens(){
  const status=state.mechanismWound?'The clockwork is turning. The light is ready.':state.lensAligned?'The lens rings are true. The square socket awaits the winding handle.':state.fuseInstalled?'Power is restored. Set the three lens rings to the sky’s signs.':'An empty fuse cradle. The lamp has no power.';
  showModal('lens',modalMarkup('WINDWARD NO. 017 · FRESNEL ASSEMBLY','The sleeping light',`<p>${status}</p><div class="dial-row">${state.dials.map((v,i)=>`<button class="dial" data-dial="${i}" data-name="${['FIRST','SECOND','LAST'][i]}" aria-label="${['First','Second','Last'][i]} lens ring: ${SYMBOLS[v].name}">${SYMBOLS[v].glyph}</button>`).join('')}</div><p class="puzzle-status" id="puzzle-status">${state.chartRead?'Your chart says: Moon remembers. Star answers. Wave carries us home.':'Dad’s chart says: “Look through the glass.” The balcony telescope may help.'}</p>${state.mechanismWound?`<p class="subtitle-line">Two signals, one safe way home. What will you leave in the dark?</p><button class="dialogue-choice" data-ending="song">Send Dad’s harbour song.<small>Three warm flashes. A memory carried forward.</small></button><button class="dialogue-choice" data-ending="new">Send the safe-passage signal.<small>A clear blue beam. A promise in your own hand.</small></button>`:action('align-lens',state.lensAligned?'RINGS ALIGNED ✓':'ALIGN THE LENS RINGS',true)}<p class="keyboard-note">${state.lensAligned&&!state.mechanismWound?'Close the console and use the winding handle from your pockets.':'Click a ring to turn it. Your progress saves when you leave the console.'}</p>`));
  $('#modal').querySelectorAll('[data-dial]').forEach(b=>{b.disabled=state.lensAligned;b.onclick=()=>{const i=Number(b.dataset.dial);state.dials[i]=(state.dials[i]+1)%SYMBOLS.length;b.textContent=SYMBOLS[state.dials[i]].glyph;b.setAttribute('aria-label',`${['First','Second','Last'][i]} lens ring: ${SYMBOLS[state.dials[i]].name}`);sound.chime();save();};});
  if($('#align-lens')){$('#align-lens').disabled=state.lensAligned;$('#align-lens').onclick=()=>{const r=alignLens(state);$('#puzzle-status').textContent=r.text;if(r.ok){sound.chime('repair');say('mara',r.text);renderRoom();$('#align-lens').disabled=true;$('#align-lens').textContent='RINGS ALIGNED ✓';$('#modal').querySelectorAll('[data-dial]').forEach(b=>b.disabled=true);$('#modal .keyboard-note').textContent='Close the console and use the winding handle from your pockets.';}save();};}
  $('#modal').querySelectorAll('[data-ending]').forEach(b=>b.onclick=()=>{if(finishStory(state,b.dataset.ending)){world.invalidate();sound.chime('repair');renderRoom();say('ivo','Five people home. And one keeper, I think.');openEnding();}});
}

function openEnding(){
  const song=state.ending==='song';
  showModal('ending',modalMarkup('THE END · A LIGHT KEPT','They found their way home.',`<div class="ending-star">✧ ✦ ✧</div><p>${song?'Three warm flashes cross the water. A moment later, three small lights answer from the ferry. Dad’s harbour song, remembered by someone who needed it.':'The blue beam draws a steady path through the reef. The ferry turns toward the harbour. A new signal, sent in your hand. A promise that belongs to you.'}</p><div class="paper"><p>“You do not have to stay forever.<br>Just leave a light for someone.”</p></div><p>Ivo rests his hand on the warm brass. “Five people home,” he says. And for the first time, home feels like something ahead of you.</p><p class="subtitle-line">${song?'ENDING I · THE SONG REMEMBERED':'ENDING II · YOUR OWN LIGHT'}</p>${action('ending-close','Stay with the light →',true)}${action('ending-journal','READ YOUR JOURNAL')}`));$('#ending-close').onclick=closePanel;$('#ending-journal').onclick=()=>openPanel('journal');
}

$('#talk-next').onclick=()=>{sayIndex=(sayIndex+1)%defaultLines.length;say(...defaultLines[sayIndex]);};
$('#journal-button').onclick=()=>openPanel('journal');$('#hint-button').onclick=()=>openPanel('hint');$('#settings-button').onclick=()=>openPanel('settings');
$('#sound-button').onclick=()=>{const enabled=sound.toggle();$('#sound-button').innerHTML=`♪ <span>SOUND ${enabled?'ON':'OFF'}</span>`;$('#sound-button').setAttribute('aria-pressed',String(enabled));$('#sound-button').setAttribute('aria-label',enabled?'Disable ambient sound':'Enable ambient sound');};
$('#modal-shade').onclick=closePanel;
$('#scene').addEventListener('click',e=>{const box=$('#scene').getBoundingClientRect();world.moveTo((e.clientX-box.left)/box.width*1280);});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();if(modalName)closePanel();else{selected=null;renderInventory();$('#verb').classList.remove('visible');}return;}
  if(modalName&&e.key==='Tab'){const nodes=[...$('#modal').querySelectorAll('button:not([disabled]),[tabindex="0"]')];if(!nodes.length)return;const first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&(document.activeElement===first||document.activeElement===$('#modal'))){e.preventDefault();last.focus();}else if(!e.shiftKey&&(document.activeElement===last||document.activeElement===$('#modal'))){e.preventDefault();first.focus();}return;}
  if(!modalName&&e.key.toLowerCase()==='j'){e.preventDefault();openPanel('journal');}
  if(!modalName&&e.key.toLowerCase()==='h'){e.preventDefault();openPanel('hint');}
});
addEventListener('resize',fitGame);fitGame();world.enter(state.room);renderRoom();say(...defaultLines[0]);
if(state.completed)say('ivo','Five people home. And one keeper, I think.');
function animate(time){if(time-lastFrame>=32){world.render(time,state);lastFrame=time;}requestAnimationFrame(animate);}requestAnimationFrame(animate);
