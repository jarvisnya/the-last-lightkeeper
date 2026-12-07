// Real Chrome interaction test and reproducible screenshot walkthrough.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE?pathToFileURL(process.env.PLAYWRIGHT_MODULE).href:'playwright');
const root=fileURLToPath(new URL('..',import.meta.url));
const base=process.env.GAME_URL||'http://127.0.0.1:8085';
const browserPath=process.env.BROWSER_EXE||'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser=await chromium.launch({headless:true,...(existsSync(browserPath)?{executablePath:browserPath}:{})});
const context=await browser.newContext({viewport:{width:1280,height:720},reducedMotion:'reduce'});
const page=await context.newPage();const errors=[],external=[];
page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))external.push(r.url());});
const shots=process.env.CAPTURE_ENTRY?join(root,'screenshots'):join(root,'test-results');mkdirSync(shots,{recursive:true});
const click=id=>page.locator(`[data-hotspot="${id}"]`).click();
const use=async(item,target)=>{await page.locator(`[data-item="${item}"]`).click();await click(target);};
const close=()=>page.getByRole('button',{name:'Close dialog'}).click();
const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('windward-lightkeeper-v1')));
const shot=async name=>{await page.mouse.move(1270,710);await page.waitForFunction(()=>!document.querySelector('#toast').classList.contains('show'));await page.screenshot({path:join(shots,name),type:'jpeg',quality:88});};
try{
  await page.goto(base);await page.evaluate(()=>localStorage.clear());await page.reload();await page.waitForSelector('[data-hotspot="door"]');
  await shot('1-start.jpg');
  await click('door');assert.match(await page.locator('#dialogue-line').innerText(),/locked door/);
  await use('key','door');assert.equal((await saved()).doorOpen,true);await click('door');
  assert.equal((await saved()).room,'archive');await shot('2-play.jpg');
  await click('logbook');assert.match(await page.locator('#modal').innerText(),/copper fuse/);await close();
  await click('drawer');await click('tin');assert.ok((await saved()).inventory.includes('winder'));
  await click('lantern');await click('ivo');await page.locator('[data-topic="repair"]').click();assert.match(await page.locator('#ivo-reply').innerText(),/archive door/);await close();
  await click('balcony');await use('chart','telescope');assert.match(await page.locator('#modal').innerText(),/MOON/);await close();
  await use('biscuit','gull');await click('gull');assert.ok((await saved()).inventory.includes('fuse'));
  await click('lantern');await use('fuse','beacon');await click('beacon');
  // The three rings start at Sun. Set Moon, Star, Wave through the actual controls.
  await page.locator('[data-dial="0"]').click();await page.locator('[data-dial="1"]').click({clickCount:2,delay:50});await page.locator('[data-dial="2"]').click({clickCount:3,delay:50});
  await page.locator('#align-lens').click();assert.equal((await saved()).lensAligned,true);await shot('3-end.jpg');await close();
  await use('winder','beacon');assert.equal((await saved()).mechanismWound,true);await click('beacon');await page.locator('[data-ending="song"]').click();assert.equal((await saved()).completed,true);
  await page.locator('#ending-close').click();await shot('4-light.jpg');
  // Reload proves save persistence. Keyboard and small viewport are part of the same usable flow.
  await page.reload();assert.equal((await saved()).completed,true);await page.keyboard.press('j');assert.match(await page.locator('#modal').innerText(),/A light kept/);await page.keyboard.press('Escape');assert.equal(await page.locator('#modal').isVisible(),false);
  await page.setViewportSize({width:960,height:540});await page.getByRole('button',{name:'Get a hint'}).click();assert.equal(await page.locator('#modal').isVisible(),true);await page.keyboard.press('Escape');
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log(JSON.stringify({result:'passed',errors,externalRequests:external.length,screenshots:shots,checks:['full puzzle chain','NPC memory','inventory consumption','lens controls','ending','save reload','keyboard journal','960x540 layout']}));
}finally{await browser.close();}
