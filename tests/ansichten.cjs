const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const site=process.env.TEST_URL||require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'../index.html')).href;
(async()=>{
 const browser=await chromium.launch();
 try{
 const p=await browser.newPage({reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(7500);p.on('pageerror',err=>errors.push(err.message));
 const go=async r=>{await p.goto(site+'#'+r);await p.waitForFunction(r=>document.querySelector('main').dataset.route===r,r);};
 const snap=async (name,s)=>{if(process.env.QA_DIR)await p.locator(s).first().screenshot({path:process.env.QA_DIR+'/'+name+'.jpg',quality:85})};
 await go('start');
 const routes=await p.evaluate(()=>RL.topics.flatMap(t=>t.entries.map(e=>t.id+'/'+e.id)).concat(RL.labs.map(l=>l.id)));
 assert.equal(routes.length,55);
 for(const width of [320,1280]){
  await p.setViewportSize({width,height:865});
  for(const route of routes){
   await go(route);
   const id=route.split('/').at(-1);
   const task=route.includes('/');
   const result=await p.evaluate(([id,task])=>{
     const root=document.querySelector('.investigation'),s=RL.investigations[id];
     if(task)document.querySelector('[data-visual-switch]').click();
     if(!root.offsetWidth||document.documentElement.scrollWidth>innerWidth+1)return 'width '+document.documentElement.scrollWidth;
     const controls=sel=>[...root.querySelectorAll(sel)];
     const test=()=>root.querySelector('[data-check-visual]').click(),msg=root.querySelector('.v-response');
     test();if(msg.dataset.result!=='wrong')return 'initial';
     if(s.keys||s.answer)(s.keys||s.answer).forEach(i=>controls('.source-slip,[data-note-b]')[i].click());
     else if(s.check)controls('.switches button').forEach((el,i)=>{if(s.check[i]!==Number(el.getAttribute('aria-pressed')==='true'))el.click()});
     else {
       const slider=root.querySelector('input');let i=s.min;while(i<=s.max&&!s.test(i))i++;
       slider.value=i;slider.dispatchEvent(new Event('input'));
     }
     test();if(msg.dataset.result!=='right'||document.documentElement.scrollWidth>innerWidth+1)return msg.textContent;
     if(task){
       document.querySelector('[data-page-jump=vertiefung]').click();
       if(!root.closest('.depth-intro')||!root.offsetWidth)return 'depth';
       document.querySelector('[data-page-jump=aufgabe]').click();
     }
     return 'ok';
   },[id,task]);
   assert.equal(result,'ok',route+' '+width+' '+result);
   if(['system','melodie','bildserie','lernen','stimmen','daten','maske','roboter','alltag','wortspiel'].includes(id))await snap(id+width,'.investigation');
   if(id==='melodie'){await p.locator('[data-v-action=A]').click();await p.locator('.roll .playing').first().waitFor();}
   await p.evaluate(()=>document.querySelector('[data-v-action=reset]').click());
   assert.equal(await p.locator('.v-response').innerText(),'');
  }
 }
 await go('bilder/bildpaar');await p.waitForSelector('#reference[width="864"]');
 await p.selectOption('#description','2');await p.click('#run');await p.click('#difference');await p.waitForSelector('#delta-map');
 await snap('varianten','.photo-machine');
 const save=p.waitForEvent('download');await p.click('#save-photo');assert.equal((await save).suggestedFilename(),'Digitale-Welt-24.png');
 await p.click('#vary');await p.locator('.photo-strip button').last().click();assert.equal(await p.inputValue('#seed'),'24');
 await p.click('[data-full=result]');await p.keyboard.press('Escape');
 await go('bearbeiten/maske');await p.click('#clear');
 const first=await p.locator('[data-cell="67"]').boundingBox();
 await p.mouse.move(first.x+4,first.y+4);await p.mouse.down();await p.mouse.move(first.x+2*first.width+4,first.y+5,{steps:10});await p.mouse.up();
 assert.equal(await p.locator('#mask-cells [aria-pressed=true]').count(),3);
 await p.click('#apply');assert.match(await p.locator('#activity-status').innerText(),/0 davon liegen außerhalb/);
 await go('bilder/prompt');for(let i=0;i<4;i++)await p.selectOption('#prompt'+i,'0');
 await p.locator('.artboard img').evaluate(img=>img.decode());
 await p.selectOption('#prompt0','1');await p.locator('.artboard img').evaluate(img=>img.decode());
 await p.selectOption('#prompt0','2');await p.locator('.artboard img').evaluate(img=>img.decode());
 await go('bilder/bildpruefung');assert.equal(await p.locator('.sample-poster').count(),4);
 await go('bearbeiten/wegewahl');assert.equal(await p.locator('.sample-job').count(),6);
 await go('bildstudio');await p.click('.studio-phases button:first-child');
 assert(await p.locator('#hold-image').isDisabled());await p.click('.studio-phases button:last-child');
 assert(await p.locator('#hold-image').isEnabled());
 await go('musikstudio');await p.click('#compose');await p.click('#keep-mix');
 const bass=p.locator('[data-level="1"]');await bass.fill('23');await p.click('#switch-mix');
 assert.equal(await bass.inputValue(),'100');await p.click('#switch-mix');assert.equal(await bass.inputValue(),'23');
 assert.deepEqual(errors,[]);console.log('PASS · 55 investigations at 320 and 1280, repeat, depth, audio, gallery, PNG, zoom, drag mask.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
