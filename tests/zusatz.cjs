const assert=require('node:assert/strict');

module.exports=async function checkExtras({page,go}){
  await page.emulateMedia({reducedMotion:'reduce'});
  const el=selector=>page.locator(selector);
  const hit=selector=>el(selector).click();
  const press=name=>hit('[data-'+name+']');
  const fill=(selector,value)=>el(selector).fill(String(value));
  const size=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),page.url().slice(-32)+' zu breit');
  const next=async(i)=>{
    assert(await el('.challenge-end').isVisible(),page.url().slice(-32)+' Runde '+(i+1));
    await size();
    if(i<2)await hit('.challenge-end button');
    else assert(await el('.extra-check').isVisible());
  };
  await page.setViewportSize({width:320,height:780});
  await go('bildstudio');
  await press('lab-mode="1"');
  for(const [i,coords] of [[175,125,55],[483,120,62],[470,306,75]].entries()){
    await press('whole');await press('apply');
    assert(await el('.challenge-end').isHidden());
    await press('whole');await press('original');await press('original');
    for(const [j,key] of ['x','y','r'].entries())await fill('[data-dial="'+key+'"]',coords[j]);
    await press('apply');await next(i);
  }
  await press('lab-mode="0"');assert(await el('#generate').isVisible());
  await press('lab-mode="1"');assert(await el('.challenge-end').isVisible());
  await go('musikstudio/plus');
  for(let n=0;n<3;n++){
    await press('playback="own"');
    await page.waitForFunction(()=>document.querySelector('.seq-line .playing'));
    await fill('[data-dial="tempo"]',120);await press('playback="goal"');
    await press('peek');
    await page.evaluate(()=>document.querySelectorAll('[data-beat]').forEach(b=>{
      if(b.classList.contains('expected')!==(b.getAttribute('aria-pressed')==='true'))b.click();
    }));
    await press('check');await next(n);
  }
  await press('playback="own"');await press('lab-mode="0"');
  assert.equal(await el('[data-playback="own"]').getAttribute('aria-pressed'),'false');
  await go('wortspiel/plus');
  for(const [i,v] of [3,35,10].entries()){
    await fill('.temp-grid input',v);await press('one');await press('batch');
    assert.match(await el('.sample-count').innerText(),/51 Ziehungen/);
    assert.doesNotMatch(await el('.chance-table').innerText(),/\d[.,]\d{2,}\s*%/);
    await next(i);
  }
  await go('feed/plus');
  await press('view="1"');await press('undo');
  for(let k=0;k<3;k++)for(let n=0;n<7;n++)await press('view="'+k+'"');
  assert(await el('.extra-check').isVisible());await size();
  await press('clear');assert.equal(await el('.feed-strip img').count(),12);
  await go('quellencheck/plus');
  for(const [i,pair] of [[1,2],[1,3],[0,2]].entries()){
    await press('source="0"');await press('source="1"');await press('verify');
    assert.match(await el('.source-review p').innerText(),/Ursprung/);
    await press('source="0"');await press('source="1"');
    for(const k of pair)await press('source="'+k+'"');
    await press('verify');await next(i);
  }
  await go('stimmen/plus');
  for(const [i,idx] of [1,0,2].entries()){
    await fill('[data-dial="speed"]',75);
    assert.equal(await el('.voice-bank audio').evaluate(async a=>{await a.play();return a.playbackRate;}),.75);
    if(await el('.voice-bank input[type=checkbox]').isEnabled())await hit('.voice-bank input[type=checkbox]');
    await press('natural');await press('heard="'+idx+'"');await next(i);
  }
  await go('lerncoach/plus');
  for(const [i,idx] of [1,2,0].entries()){
    assert(await el('[data-transfer]').isDisabled());
    await hit('[data-piece-0="0"]');await hit('[data-piece-1="1"]');await hit('[data-piece-2="0"]');
    await press('transfer');await hit('.follow-up [data-answer="'+idx+'"]');await next(i);
  }
  await go('ranking/plus');
  for(const [i,[metric,threshold,first]] of [[0,0,'Skatepark'],[1,0,'Sternenhimmel'],[1,100,'Beat-Tutorial']].entries()){
    await press('metric="'+metric+'"');await fill('.rate-game input',threshold);
    assert.match(await el('[data-clip="0"]').innerText(),new RegExp(first));
    await press('clip="0"');await next(i);
  }
  await go('fortschritt');assert.equal(await el('.bonus-overview a.passed').count(),8);
  await hit('.bonus-overview a[href="#wortspiel/plus"]');
  await el('.temp-grid').waitFor();
  await go('fortschritt');
  assert.equal(await el('a[href="#datenschutz"],a[href="#impressum"]').count(),0);
  assert.equal(await el('#keep-progress').count(),page.url().startsWith('file:')?0:1);
  console.log('PASS: alle 8 Zusatzversuche mit 21 Runden und zwei Feed-Aufträgen, Audio, Auflösungen und Wechsel der Modi.');
};
