const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
  const browser=await chromium.launch();
  try{
    const site=process.env.TEST_URL||pathToFileURL(path.resolve(__dirname,'../index.html')).href;
    const c=await browser.newContext({reducedMotion:'reduce'}),p=await c.newPage(),errors=[];
    p.setDefaultTimeout(4500);
    p.on('pageerror',err=>errors.push(err.message));
    p.on('request',req=>{if(/^https?:/.test(req.url())&&new URL(req.url()).origin!==new URL(site).origin)errors.push(req.url());});
    const go=async id=>{await p.goto(site+'#'+id);await p.waitForFunction(id=>document.querySelector('main').dataset.route===id,id);};
    const shot=async(name,sel)=>{if(process.env.QA_DIR)await p.locator(sel).screenshot({path:process.env.QA_DIR+'/'+name+'.jpg',quality:85,animations:'disabled'});};
    const fit=async id=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' zu breit');
    await go('themen');
    const all=await p.evaluate(()=>RL.topics.map(t=>[t.id,t.entries.map(e=>e.id)]));
    await shot('themen','.chapter-grid');
    const click=sel=>p.locator('.station '+sel).click();
    const opt=(n,sel='.st-options')=>click(sel+' [data-opt="'+n+'"]');
    const range=async(v,n=0)=>p.locator('.station input[type=range]').nth(n).evaluate((b,v)=>{b.value=v;b.dispatchEvent(new Event('input',{bubbles:true}));},v);
    const play={
      ki:i=>range([75,35,50][i]),
      'ki-nutzen':async i=>{for(const n of [[1,2],[1,4,5],[2,6]][i])await click('[data-note-id="'+n+'"]');},
      bilder:async i=>{if(i===0)await range(6);else if(i===1)await opt(1);else{await opt(0);await range(9);await range(20,1);}},
      bearbeiten:async i=>{await opt(i,'.st-area');await opt(i===1?2:1,'.st-color');if(i!==2)await click('input');await opt(1,'.st-view');await opt(0,'.st-view');},
      ton:async i=>{if(i===2)await opt(1);else for(const j of i?[2,5,6]:[3,5,7])await click('.st-beats button:nth-child('+j+')');await click('.st-listen');await click('.st-listen');},
      fakten:async i=>{await opt(2-i,'.st-sources');await opt([1,0,2][i]);},
      online:async i=>{await opt(i);await opt(i?2:0,'.st-shop');},
      technik:async i=>{if(i<2)await opt(i+1);else await range(80);},
      arbeit:async i=>{for(const n of [[10],[8],[4,6]][i])await click('.st-pixels button:nth-child('+n+')');},
      auftraege:async i=>{await opt([3,0,4,2,1][i],'.st-map');await opt([0,0,1,1,1][i]);}
    };
    let total=0,questions=0,measures=0;
    for(const [id,entries] of all){
      await go(id);
      const n=await p.evaluate(id=>RL.station.games[id].missions.length,id);
      for(let i=0;i<n;i++){
        await p.setViewportSize([{width:1320,height:940},{width:375,height:812},{width:320,height:680},{width:768,height:960},{width:844,height:390}][i]);
        await click('[data-test]');
        assert(!await p.locator('.st-msg.pass').count(),id+' startet gelöst '+i);
        await fit(id);
        await click('[data-reset]');
        await play[id](i);
        await fit(id);await shot(id+i,'.station');
        await click('[data-test]');
        assert(await p.locator('.st-msg.pass').count(),id+' '+i+' '+await p.locator('.st-msg').innerText());
        await fit(id);total++;
        if(i<n-1)await click('[data-next]');
      }
      assert(await p.evaluate(id=>RL.progress.has('station/'+id),id));
      await click('[data-next]');
      assert.equal(await p.locator('.st-instructions>small').innerText(),'Auftrag 1 von '+n);
      for(const item of entries){
        await go(id+'/'+item);
        await p.locator('[data-page-jump="wissen"]').click();
        const correct=await p.evaluate(key=>RL.insights[key][5],item);
        for(const a of [1-correct,correct]){
          await p.locator('.tech-case [data-opt="'+a+'"]').click();
          assert.equal(await p.locator('.tech-why.pass').count(),+(a===correct));
          await fit(item);
        }
        const slider=p.locator('.measure input');
        if(await slider.count()){
          const before=await slider.inputValue();
          await slider.press('End');
          await fit(item);
          await p.locator('.measure button').click();
          assert.equal(await slider.inputValue(),before);
          measures++;
        }
        questions++;
      }
    }
    assert.equal(measures,13);assert.equal(total,32);assert.equal(questions,47);
    assert.deepEqual(errors,[]);
    await go('fortschritt');assert.equal(await p.locator('[data-count]').innerText(),'10 von 66');
    console.log('PASS · 32 Aufträge, 47 Wissensfragen, 13 Messreihen, falsche und richtige Antworten, Fortschritt, Neustart und mobile Ansicht.');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
