const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const site=process.env.TEST_URL||require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'../index.html')).href;
(async()=>{
 const browser=await chromium.launch();
 try{
  const p=await browser.newPage({reducedMotion:'reduce'}),errors=[];
  p.setDefaultTimeout(6000);p.on('pageerror',err=>errors.push(err.message));
  const go=async r=>{await p.goto(site+'#'+r);await p.waitForFunction(r=>document.querySelector('main').dataset.route===r,r);};
  const snap=async (name,s)=>{if(process.env.QA_DIR)await p.locator(s).first().screenshot({path:process.env.QA_DIR+'/'+name+'.jpg',quality:85})};
  await p.setViewportSize({width:390,height:840});
  await go('start');
  const studio=p.locator('.atelier-link img');
  assert.equal(await studio.getAttribute('src'),null);
  const checkImages=async()=>{
    for(const pic of await p.locator('img[data-preview]').all()){
      await pic.scrollIntoViewIfNeeded();
      await p.waitForFunction(el=>el.naturalWidth>0,await pic.elementHandle());
    }
  };
  await checkImages();await go('experimente');await checkImages();
  await p.setViewportSize({width:1280,height:840});
  await go('bilder/bildpaar');await p.waitForSelector('#reference[width="864"]');
  const menu=await p.locator('#seed option').allTextContents();
  assert.equal(menu.length,6);
  for(const place of ['0','1','2','-1']){
   await p.selectOption('#location',place);
   const options=await p.locator('#seed option').allTextContents();
   assert.equal(options.length,place==='-1'?6:2);
   const start=await p.inputValue('#seed');
   for(const n of options)await p.click('#vary');
   assert.equal(await p.inputValue('#seed'),start);
  }
  assert(await p.evaluate(()=>{
   const m=RL.imageModel;
   for(let type=0;type<6;type++){
    const images=m.seeds().map(n=>m.sample(n,type).at(-1));
    for(let i=0;i<images.length;i++){
     if(m.difference(images[i],m.sample(images[i].seed,type).at(-1)).changed)return false;
     for(let j=0;j<i;j++)if(m.difference(images[i],images[j]).changed<.2*m.W*m.H)return false;
    }
   }
   return true;
  }));
  await go('bilder/bildserie');await p.waitForSelector('#series canvas');
  await snap('sechs','#series');
  for(const place of ['2','1','0','-1']){
   await p.selectOption('#location',place);await p.click('#series-run');
   const count=place==='-1'?6:2;
   assert.equal(await p.locator('#series canvas').count(),count);
   assert.equal(await p.evaluate(()=>new Set(Array.from(document.querySelectorAll('#series canvas'),c=>c.toDataURL('image/jpeg',.4))).size),count);
  }
  const topics=await p.evaluate(()=>RL.topics.map(t=>[t.id,t.entries.map(e=>e.id)]));
  for(const width of [1280,320]){
   await p.setViewportSize({width,height:840});
   for(const [chapter,keys] of topics){
    await go(chapter);
    await p.locator('.mini-case .lesson-drawing').waitFor();
    await p.locator('[data-chapter-answer]').first().click();
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),chapter);
    for(const key of keys){
     await go(chapter+'/'+key);
     await p.locator('[data-page-jump=wissen]').click();
     const result=await p.evaluate(()=>{
       const root=document.querySelector('.lesson-visual');
       const versions=new Set();
       for(const i of [1,0]){
        const btn=root.querySelectorAll('figcaption button')[i];btn.click();
        if(btn.getAttribute('aria-pressed')!=='true')return 'pressed';
        const svg=root.querySelector('svg');
        if(!svg||!svg.clientWidth||!root.querySelector('p').textContent)return 'drawing';
        versions.add(svg.innerHTML);
        if(root.scrollWidth>root.clientWidth+1||document.documentElement.scrollWidth>innerWidth+1)return 'overflow';
       }
       return versions.size;
     });
     assert.equal(result,2,key+' '+width+' '+result);
     if(key==="sensor"){await p.click(".drawing-slot");await p.locator(".drawing-dialog svg").waitFor();await p.keyboard.press("Escape");}
     if(["sensor","berufe","zahlen"].includes(key))await snap('blick-'+key+width,'.tech-case');
    }
   }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: 6 reproduzierbare und unterschiedliche Bilder je Beschreibung, 2 je Ort, alle Kapitel und 47 Schaubilder in beiden Zuständen bei 320/1280 px.');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1;});
