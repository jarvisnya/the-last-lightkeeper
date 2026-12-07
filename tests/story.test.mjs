import test from 'node:test';
import assert from 'node:assert/strict';
import {newStory,interact,alignLens,finishStory,keeperReply,objective,LENS_SEQUENCE} from '../game/src/story.js';

function solve(){
  const s=newStory();
  interact(s,'door','key');interact(s,'logbook');interact(s,'drawer');interact(s,'tin');
  interact(s,'telescope','chart');interact(s,'gull','biscuit');interact(s,'gull');interact(s,'beacon','fuse');
  s.dials=[...LENS_SEQUENCE];assert.equal(alignLens(s).ok,true);interact(s,'beacon','winder');return s;
}

test('the repairs follow story clues and cannot finish early',()=>{
  const s=newStory();assert.equal(interact(s,'door').kind,'say');assert.equal(s.doorOpen,false);
  assert.equal(finishStory(s,'song'),false);s.dials=[...LENS_SEQUENCE];assert.equal(alignLens(s).ok,false);
  assert.match(interact(s,'beacon','winder').text,/fuse/);assert.equal(s.mechanismWound,false);
  interact(s,'door','key');assert.equal(s.doorOpen,true);assert.equal(interact(s,'door').room,'archive');
});
test('the gull accepts food, then the fuse can be recovered exactly once',()=>{
  const s=newStory();interact(s,'tin');assert.ok(s.inventory.includes('biscuit'));
  interact(s,'gull','key');assert.equal(s.gullFed,false);interact(s,'gull','biscuit');assert.equal(s.gullFed,true);assert.ok(!s.inventory.includes('biscuit'));
  assert.equal(interact(s,'gull').item,'fuse');interact(s,'gull');assert.equal(s.inventory.filter(x=>x==='fuse').length,1);
  interact(s,'beacon','fuse');assert.equal(s.fuseInstalled,true);assert.ok(!s.inventory.includes('fuse'));
});
test('a correct sky sequence still needs the chart and power',()=>{
  const s=newStory();s.dials=[...LENS_SEQUENCE];assert.equal(alignLens(s).ok,false);
  interact(s,'tin');interact(s,'gull','biscuit');interact(s,'gull');interact(s,'beacon','fuse');assert.equal(alignLens(s).ok,false);
  interact(s,'telescope','chart');s.dials=[0,0,0];assert.equal(alignLens(s).ok,false);s.dials=[...LENS_SEQUENCE];assert.equal(alignLens(s).ok,true);
});
test('Ivo remembers the open door, recovered fuse, and working clockwork',()=>{
  const s=newStory();assert.match(keeperReply(s,'repair'),/key/);
  interact(s,'door','key');assert.match(keeperReply(s,'repair'),/archive door/);
  const complete=solve();assert.match(keeperReply(complete,'repair'),/ready/);assert.match(keeperReply(complete,'gull'),/Diplomacy/);
});
test('both endings are reachable through the same coherent repairs',()=>{
  for(const ending of ['song','new']){const s=solve();assert.equal(finishStory(s,ending),true);assert.equal(s.completed,true);assert.equal(s.ending,ending);assert.match(objective(s),/home/);assert.ok(s.journal.some(e=>e.title==='A light kept'));}
});
test('repeated inspections do not duplicate journal entries or inventory',()=>{
  const s=solve();for(let i=0;i<4;i++){interact(s,'logbook');interact(s,'drawer');interact(s,'telescope','chart');interact(s,'tin');}
  assert.equal(new Set(s.inventory).size,s.inventory.length);assert.equal(new Set(s.journal.map(e=>e.title)).size,s.journal.length);
});
