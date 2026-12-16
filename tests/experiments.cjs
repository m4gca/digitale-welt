const assert = require('node:assert/strict');

module.exports=async function checkExperiments({page,go,step,click,text,byId,sections}) {
  await page.setViewportSize({width:390,height:844});
  await go('start');
  await page.evaluate(()=>document.fonts.ready);
  assert(await page.evaluate(()=>document.fonts.check('16px "DM Sans"')));
  assert.equal(await page.locator('.lab-card').count(),8);
  assert.equal(await page.locator('.chapter-tile').count(),10);
  await page.locator('.enlarge').click();
  assert(await page.locator('dialog[open] img').isVisible());
  await page.keyboard.press('Escape');
  const deck=await page.evaluate(()=>RL.quizItems);
  assert.equal(deck.length,20);
  assert.equal(new Set(deck.map(x=>x.name)).size,20);
  assert.equal(deck.filter(x=>x.ai).length,10);
  assert.equal(deck.filter(x=>x.sound).length,4);
  for(const [i,item] of deck.entries()){
    const answer=item.ai?'yes':'no';
    assert.equal(await page.evaluate(()=>RL.progress.has('quiz')),false);
    assert.equal(await page.locator('.round-info span').last().innerText(),'Runde '+(i+1)+' von 20');
    if(await page.locator('.quiz-media img').count())await page.locator('.quiz-media img').evaluate(img=>img.decode());
    if(await page.locator('.quiz-media audio').count()){
      await page.locator('audio').evaluate(async sound=>{await sound.play();sound.pause();});
      assert(await page.locator('audio').evaluate(sound=>sound.duration>1));
    }
    await page.locator('[data-guess-ai="'+answer+'"]').click();
    assert.match(await page.locator('.verdict').innerText(),/Richtig/);
    assert(await page.locator('.proof-link').isVisible());
    assert.equal(await page.locator('.verdict').getAttribute('data-result'),'right');
    assert.equal(await page.evaluate(()=>RL.progress.has('quiz')),i===19);
    if(!item.ai)assert(await page.locator('.proof-link a').count());
    await click('next-round');
  }
  assert.match(await page.locator('h1').innerText(),/20 von 20/);
  assert.equal(await page.locator('[data-review]').count(),20);
  await page.locator('[data-review="14"]').click();
  assert.match(await text('next-round'),/Zur Auswertung/);
  await click('next-round');
  await click('replay');
  const again=await page.locator('.quiz-copy>p').innerText();
  const wrongAnswer=deck.find(item=>item.question===again).ai?'no':'yes';
  await page.locator('[data-guess-ai="'+wrongAnswer+'"]').click();
  assert.match(await page.locator('.verdict').innerText(),/daneben/);
  await go('bildstudio');
  await page.locator('[data-detail="0"]').waitFor();
  const changeSettings=async values=>{
    for(const [index,value] of values.entries())await page.locator('.choices').nth(index).locator('label').nth(value).click();
  };
  await changeSettings([1,1,1]);
  await click('generate');
  await page.locator('.render-meter').waitFor({state:'visible'});
  await page.waitForFunction(()=>document.querySelector('#image-status')?.textContent.includes('fertig'));
  assert.equal(await byId('output').getAttribute('aria-label'),'Leuchtturm, Siebdruck, Abendrot, Panorama');
  for(let i=0;i<4;i++){
    await page.locator('[data-detail="'+i+'"]').click();
    assert(await byId('focus-point').isVisible());
    assert((await text('effect')).length>30);
  }
  await byId('compare-slider').fill('87');
  assert.match(await byId('compare-slider').getAttribute('aria-valuetext'),/87 Prozent/);
  await page.locator('[data-version="2"]').click();
  assert.match(await byId('after-photo').getAttribute('alt'),/Siebdruck/);
  await byId('before-photo').evaluate(img=>img.decode());
  await byId('after-photo').evaluate(img=>img.decode());
  await page.emulateMedia({reducedMotion:'reduce'});
  // Verify every prepared image is reachable, including in the single-file edition.
  for(let i=0;i<8;i++){
    await changeSettings([i>>2,i>>1&1,i&1]);
    await click('generate');
    await page.waitForFunction(()=>document.querySelector('#image-status')?.textContent.includes('fertig'));
    assert.equal(await page.locator('[data-detail]').count(),4);
  }
  await page.setViewportSize({width:1280,height:800});
  await go('musikstudio');
  for(let i=0;i<8;i++){
    await changeSettings([i>>2,i>>1&1,i&1]);
    await click('compose');
    await page.waitForFunction(()=>document.querySelector('#listen')?.textContent.includes('Pause'));
    assert.match(await text('song-name'),i&1?/105 BPM/:/90 BPM/);
    await click('listen');
  }
  await page.emulateMedia({reducedMotion:'no-preference'});
  await go('feed');await go('musikstudio');
  await click('compose');
  await page.waitForFunction(()=>document.querySelector('#listen')?.textContent.includes('Pause'));
  await page.waitForFunction(()=>Number(document.querySelector('#seek').value)>5);
  for(const toggle of await page.locator('[data-mute]').all()){
    await toggle.click();assert.equal(await toggle.getAttribute('aria-pressed'),'true');
  }
  assert.match(await text('music-state'),/Alle Spuren/);
  await page.locator('[data-mute="2"]').click();
  await click('listen');
  await byId('seek').fill('500');
  await click('listen');
  await page.waitForFunction(()=>Number(document.querySelector('#seek').value)>500);
  await go('wortspiel');
  for(const [n,best] of [1,0,2,2].entries()){
    await page.locator('[data-word]').nth(best).click();
    assert.match(await page.locator('.wordgame .overline').innerText(),new RegExp((n+1)+' Treffer'));
    const counts=await page.locator('.distribution>div>b:last-child').allTextContents();
    if(n===2)assert.deepEqual(counts,['5 %','40 %','55 %']);
    assert.equal(counts.reduce((sum,n)=>sum+parseInt(n),0),100);
    if(n!==3)await click('word-next');
  }
  assert.match(await text('word-result'),/4 von 4/);
  await go('feed');
  for(const i of [0,1,2]){
    await page.locator('[data-like]').nth(i).click();
    assert.equal(await text('feed-count'),(5-i)+' Themen in 6 Beiträgen');
  }
  await click('mix');assert.match(await text('feed-count'),/^6 /);
  await click('mix');assert.match(await text('feed-count'),/^3 /);
  await click('feed-reset');assert.equal(await text('like-count'),'0 / 3');
  await go('fortschritt');
  assert.equal(await byId('keep-progress').count(),page.url().startsWith('file:')?0:1);
  await byId('main').locator('.award').first().waitFor();
  assert.equal(await page.locator('.award.earned').count(),5);
  assert.equal(await page.locator('.award').count(),19);
  assert.equal(await page.locator('[data-count]').innerText(),'5 von 66');
  for(const [group] of sections){
    await go(group);
    await page.locator('[data-chapter-answer]').first().click();
    assert((await text('mini-answer')).length>25);
  }
  await go('begriffe');
  await byId('term').fill('Inpainting');
  assert.equal(await page.locator('.glossary>div:visible').count(),1);
  await page.locator('.glossary>div:visible a').click();
  await byId('mask-cells').waitFor();
  await go('ki/alltag');
  await byId('case-0').selectOption('fixed');
  await click('step-more');await click('step-back');
  assert.equal(await byId('case-0').inputValue(),'fixed');
  for(const id of sections[0][1]){
    await go(sections[0][0]+'/'+id);await step('abschluss');await click('mark-done');
  }
  await go('fortschritt');assert.equal(await page.locator('.award.earned').count(),6);
  assert.equal(await page.locator('[data-count]').innerText(),(5+sections[0][1].length)+' von 66');
  console.log('PASS: Quiz, 8 Bildvarianten, 8 Mixe, Tonspuren, Wortspiel, Feed, 10 Einstiege, Eingaben, Fortschritt und Abzeichen.');
};
