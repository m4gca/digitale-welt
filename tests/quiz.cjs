const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
  const browser=await chromium.launch();
  try{
    const site=process.env.TEST_URL||pathToFileURL(path.resolve(__dirname,'../index.html')).href;
    const c=await browser.newContext({reducedMotion:'reduce'}),p=await c.newPage(),errors=[];
    p.setDefaultTimeout(5000);
    p.on('pageerror',err=>errors.push(err.message));
    p.on('request',req=>{if(/^https?:/.test(req.url())&&new URL(req.url()).origin!==new URL(site).origin)errors.push(req.url());});
    const go=async id=>{await p.goto(site+'#'+id);await p.waitForFunction(id=>document.querySelector('main').dataset.route===id,id);};
    const shot=async(name,sel)=>{if(process.env.QA_DIR)await p.locator(sel).screenshot({path:process.env.QA_DIR+'/'+name+'.jpg',quality:90,animations:'disabled'});};
    const fit=async id=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' zu breit');
    const bg=sel=>p.locator(sel).evaluate(el=>getComputedStyle(el).backgroundColor);
    const red='rgb(255, 235, 237)';
    await go('start');
    const deck=await p.evaluate(()=>RL.quizItems);
    assert.deepEqual(['file','text','sound'].map(key=>deck.filter(i=>i[key]).length),[10,6,4]);
    await p.setViewportSize({width:1400,height:940});
    if(process.env.QA_DIR)await p.screenshot({path:process.env.QA_DIR+'/startseite.jpg',quality:89});
    for(let i=0;i<20;i++){
      const item=deck[i],right=i%3!==0;
      if(item.file)await p.locator('.quiz-media img').evaluate(el=>el.decode());
      if(item.sound)await p.waitForFunction(()=>document.querySelector('.quiz-media audio')?.duration>1);
      const sizes=[[320,700],[390,840],[844,390],[1380,900]];
      for(const [width,height] of sizes){await p.setViewportSize({width,height});await fit(i);}
      if(i===7)await shot('lok','#quiz');
      const guess=item.ai===right?'yes':'no';
      await p.locator('[data-guess-ai="'+guess+'"]').click();
      assert.equal(await bg('.verdict')===red,!right);
      if(i===0)await shot('falsch','#quiz');
      for(const [width,height] of sizes.reverse()){await p.setViewportSize({width,height});await fit(i);}
      if(i===10)await shot('ton','#quiz');
      if(i===3){await go('themen');await go('start');assert.match(await p.locator('.round-info').innerText(),/4 von 20/);}
      await p.locator('#next-round').click();
    }
    await fit('summary');await shot('result-mobile','#quiz');
    await p.setViewportSize({width:1360,height:860});
    await shot('result','#quiz');
    assert.equal(await p.locator('.quiz-grid .miss').count(),7);
    assert.match(await p.locator('#quiz h1').innerText(),/13 von 20/);
    await p.locator('[data-review="0"]').click();
    assert.equal(await bg('.verdict'),red);
    assert.equal(await p.locator('.quiz-copy>p').first().innerText(),deck[0].question);
    await p.locator('#next-round').click();
    await p.locator('#replay').click();
    assert.equal(await p.locator('.quiz-dots .miss,.quiz-dots .hit').count(),0);
    await go('ki/alltag');
    await p.selectOption('#case-0','pred');
    assert.equal(await bg('#case-result-0'),red);
    await shot('zuordnung','.review-list>section:first-child');
    await p.click('#case-check');assert.equal(await bg('#case-result-0'),red);
    assert.notEqual(await bg('#case-result-1'),red);
    await p.selectOption('#case-0','fixed');
    assert.equal(await bg('#case-result-0'),'rgb(229, 247, 237)');
    await p.selectOption('#case-0','');
    assert.equal(await p.locator('#case-result-0').innerText(),'');
    assert.deepEqual(errors,[]);
    console.log('PASS · 20 Quizrunden, 4 Formate der Anzeige, Medien, Fehlerfarben, Auswertung, Wiederholung, Korrektur und neutrale Zuordnung.');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
