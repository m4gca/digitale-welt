const assert=require('node:assert/strict');

module.exports=async function testNewContent({page,go,click,sections}){
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:320,height:780});
  const noOverflow=async id=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' ist zu breit');
  const press=async selector=>page.locator(selector).click();
  await go('quellencheck');
  assert.deepEqual(await page.evaluate(()=>[RL.percent(11,20),RL.percent(1,3),RL.percent(2,3)]),['55 %','33,3 %','66,7 %']);
  for(const answers of [[0,1,2],[2,0,1],[1,2,0]]){
    for(const i of answers)await press('[data-pick="'+i+'"]');
    await noOverflow('Quellenvergleich');
    await press('.case-end button');
  }
  await go('stimmen');
  for(const [check,answer] of [[0,1],[1,0],[2,2]]){
    assert(await page.locator('audio').evaluate(async a=>{await a.play();a.pause();return a.duration>2;}));
    await press('[data-pick="'+(check+1)%3+'"]');
    assert(await page.locator('.check-line').isHidden());
    assert.equal(await page.locator('.verify p').getAttribute('data-result'),'wrong');
    await press('[data-pick="'+check+'"]');
    assert.equal(await page.locator('.verify p').getAttribute('data-result'),'right');
    assert(await page.locator('.check-line').isVisible());
    await press('[data-decide="'+(answer+1)%3+'"]');
    assert.equal(await page.locator('.check-line p').getAttribute('data-result'),'wrong');
    await press('[data-decide="'+answer+'"]');
    await noOverflow('Stimmencheck');await press('.case-end button');
  }
  await go('lerncoach');
  for(const answer of [1,2,0]){
    for(const n of [0,1,2])await press('[data-pick="'+n+'"]');
    await press('[data-solve="'+answer+'"]');
    await noOverflow('Lerncoach');await press('.case-end button');
  }
  await go('ranking');
  for(const w of [[0,10,0],[1,1,1],[5,0,5]]){
    for(const [i,v] of w.entries())await page.locator('[data-weight]').nth(i).fill(String(v));
    await press('.video-order li:first-child button');
    assert.match(await page.locator('#calculation').innerText(),/×/);
    await click('rank-next');
    assert(await page.locator('[data-weight]').first().isDisabled(),'Ranking '+w);
    await noOverflow('Ranking');await click('rank-next');
  }
  assert(await page.evaluate(()=>['quellencheck','stimmen','lerncoach','ranking'].every(RL.progress.has)));
  console.log('PASS: 4 neue Experimente mit je 3 Fällen, alle Audios und Rundung.');
  for(const [group,entries] of sections)for(const id of entries){
    await go(group+'/'+id);
    for(const variant of [0,1]){
    const result=await page.evaluate(([id,variant])=>{
      const data=(variant?RL.moreStarts:RL.starts)[id],root=document.querySelector('.mini-preview');
      root.querySelectorAll('[data-example-case]')[variant].click();
      const all=s=>[...root.querySelectorAll(s)];
      const hit=s=>root.querySelector(s).click();
      const set=n=>{const el=root.querySelector('input');el.value=n;el.dispatchEvent(new Event('input',{bubbles:true}));};
      switch(data.kind){
        case 'budget':data.items.forEach(([, ,selected],i)=>{if(selected)hit('[data-extra="'+i+'"]');});hit('[data-budget]');break;
        case 'pair':data.turns.forEach(([, ,value])=>hit('[data-mini="'+value+'"]'));break;
        case 'sort':data.items.forEach(([,bin],i)=>{hit('[data-tile="'+i+'"]');hit('[data-bin="'+bin+'"]');});break;
        case 'spot':data.lines.forEach(([,bad],i)=>{if(bad)hit('[data-mini="'+i+'"]');});break;
        case 'chain':data.items.forEach((_,i)=>hit('[data-mini="'+i+'"]'));break;
        case 'scale':set(Array.from({length:data.max+1},(_,i)=>i).find(data.test));break;
        case 'wipe':set(23);hit('[data-mini="'+data.correct+'"]');break;
        case 'mask':[7,8,13,14,19,20].forEach(i=>all('.mask-demo [aria-pressed]')[i].click());hit('.mask-demo>div:last-child button');break;
        case 'path':[3,3,2,2].forEach(i=>hit('[data-mini="'+i+'"]'));break;
        case 'rhythm':data.goal.forEach((v,i)=>{if(v!==data.initial[i])all('.pulses button')[i].click();});hit('[data-test]');break;
        case 'toggle':all('input').forEach(x=>x.click());break;
      }
      const result=root.classList.contains('solved')&&document.documentElement.scrollWidth<=innerWidth+1;
      const message=root.querySelector('.mini-feedback').textContent;
      hit('.mini-top button');
      return result&&!root.classList.contains('solved')?'ok':message+' / '+document.documentElement.scrollWidth;
    },[id,variant]);
    assert.equal(result,'ok',group+'/'+id+' Beispiel '+(variant+1));
    }
  }
  await page.setViewportSize({width:1280,height:890});
  await go('ki/alltag');
  await page.locator('[data-tile="0"]').dragTo(page.locator('[data-bin="0"]'));
  assert(await page.locator('[data-tile="0"]').isHidden());
  await page.locator('[data-tile="1"]').press('Enter');
  await page.locator('[data-bin="1"]').press('Enter');
  assert(await page.locator('[data-tile="1"]').isHidden());
  console.log('PASS: 94 interaktive Beispiele gelöst und neu gestartet, Drag & Drop und Tastatur.');
  await go('bildstudio');
  await page.locator('[data-detail="0"]').waitFor();
  await click('hold-image');
  await press('[data-preset="1"]');
  assert.deepEqual(await page.evaluate(()=>RL.settings()),[3,1,1,0]);
  await click('generate');
  await page.waitForFunction(()=>!document.getElementById('frozen').hidden);
  assert.match(await page.locator('#prompt-change').innerText(),/Seilbahn.*\n.*Zug/);
  await click('clear-hold');
  assert(await page.locator('#frozen').isHidden());
  const labels=await page.evaluate(async()=>{
    const seen=new Set(),canvas=document.getElementById('output');
    for(let i=0;i<192;i++){
      const values=[Math.floor(i/48),Math.floor(i/8)%6,Math.floor(i/2)%4,i%2];
      [...document.querySelectorAll('.choices')].forEach((el,j)=>el.querySelectorAll('input')[values[j]].checked=true);
      const gen=document.querySelector('#generate');gen.click();
      while(gen.disabled)await new Promise(r=>requestAnimationFrame(r));
      if(!document.getElementById('image-status').textContent.includes('fertig'))throw Error(values);
      seen.add(canvas.getAttribute('aria-label'));
    }
    return seen.size;
  });
  assert.equal(labels,192);
  await go('musikstudio');
  await press('[data-preset="2"]');
  assert.deepEqual(await page.evaluate(()=>RL.settings()),[2,1,2]);
  await page.locator('[data-level]').nth(2).fill('23');
  assert.match(await page.locator('.mix-faders output').nth(2).innerText(),/23 %/);
  const mixes=new Set();
  for(let i=0;i<27;i++){
    await page.evaluate(i=>{
      const values=[Math.floor(i/9),Math.floor(i/3)%3,i%3];
      [...document.querySelectorAll('.choices')].forEach((el,j)=>el.querySelectorAll('input')[values[j]].checked=true);
      document.getElementById('compose').click();
    },i);
    await page.waitForFunction(()=>document.querySelector('#listen').textContent.includes('Pause'));
    mixes.add(await page.locator('#song-name').innerText());
    await page.locator('#listen').evaluate(el=>el.click());
  }
  assert.equal(mixes.size,27);
  await go('fortschritt');
  console.log('PASS: 192 verschiedene Bildaufträge, 27 abspielbare Musikmixe und Lautstärke.');
};
