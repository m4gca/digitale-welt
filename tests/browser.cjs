const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const site = process.env.TEST_URL || pathToFileURL(path.resolve(__dirname,'../index.html')).href;
    const context = await browser.newContext({viewport:{width:1360,height:940},reducedMotion:'reduce'});
    const page = await context.newPage();
    page.setDefaultTimeout(7500);
    const errors = [];
    const external = [];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('console',message=>{if(message.type()==='error')errors.push(message.text().slice(0,200));});
    page.on('response',response=>{if(response.status()>=400)errors.push(response.status()+' '+response.url().slice(0,150));});
    page.on('request',req=>{
      const url=req.url();
      if(/^https?:/.test(url)&&new URL(url).origin!==new URL(site).origin)external.push(url);
    });
    const go = async route=>{
      await page.goto(site+'#'+route);
      await page.waitForFunction(expected=>document.querySelector('main').dataset.route===expected,route);
    };
    const byId = id=>page.locator('#'+id);
    const step = name=>page.locator('.task-sections [data-page-jump="'+name+'"]').click();
    const click = id=>byId(id).click();
    const text = id=>byId(id).textContent();
    const choose = (id,val)=>byId(id).selectOption(String(val));
    const shot = (name)=>process.env.QA_DIR&&page.screenshot({path:process.env.QA_DIR+'/'+name+'.png',fullPage:true,animations:'disabled'});
    await go('start');
    assert.match(await page.title(),/Digitale Welt/);
    const sections=await page.evaluate(()=>RL.topics.map(topic=>[topic.id,topic.entries.map(entry=>entry.id)]));
    assert.equal(sections.length,10);
    assert.equal(sections.flatMap(([,ids])=>ids).length,47);
    if(process.env.ONLY_PLUS){
      await require('./zusatz.cjs')({page,go,click,sections});
      assert.deepEqual(errors,[]);assert.deepEqual(external,[]);return;
    }
    if(process.env.ONLY_NEW){
      await require('./ausbau.cjs')({page,go,click,sections});
      assert.deepEqual(errors,[]);assert.deepEqual(external,[]);return;
    }
    if(process.env.ONLY_EXPERIMENTS){
      await page.emulateMedia({reducedMotion:'no-preference'});
      await require('./experiments.cjs')({page,go,step,click,text,byId,sections});
      assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
      return;
    }
    const depth = await page.evaluate(()=>RL.depth.pages);
    assert.deepEqual(Object.keys(depth).sort(),sections.flatMap(([,ids])=>ids).sort());
    assert(Object.values(depth).every(item=>item.activities.length===2 && item.explanation && item.example));
    const mainTasks = await page.evaluate(()=>RL.mainPractice.tasks);
    assert.deepEqual(Object.keys(mainTasks).sort(),Object.keys(depth).sort());
    assert(Object.values(mainTasks).every(task=>task.explanation && task.steps.length>=3 && task.review));
    assert.equal(new Set(Object.values(mainTasks).map(task=>task.review.type)).size,6);
    const [checkpoints,workshops] = await page.evaluate(()=>[Object.keys(RL.workshopCheckpoints),RL.workshopCases]);
    assert.deepEqual(checkpoints.sort(),Object.keys(depth).sort());
    for (const [,ids] of sections) assert.equal(ids.filter(id=>Object.hasOwn(workshops,id)).length,1);
    assert(Object.values(workshops).every(item=>item.documents.length>=3 && item.questions.length===3 && item.solution));
    const routes=['start','experimente','bildstudio','musikstudio','wortspiel','feed','fortschritt','stimmen','quellencheck','lerncoach','ranking',...await page.evaluate(()=>RL.labs.map(l=>l.id+'/plus')),...sections.flatMap(([group,ids])=>[group,...ids.map(id=>group+'/'+id)]),'themen','werkzeugkasten','begriffe','quellen'];

    await shot('digitale-welt-start');
    const sizes = [[1920,1080],[1600,686],[1280,720],[1024,768],[820,1180],[390,844],[844,390],[320,740]];
    for(const [width,height] of sizes){
      await page.setViewportSize({width,height});
      for(const route of routes){
        await go(route);
        const info=await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,document.querySelector('main').innerText,document.querySelectorAll('.depth-activity').length,document.querySelectorAll('.counter-case').length,!!document.querySelector('#werkstatt'),document.querySelectorAll('#aufgabe .howto li').length,document.querySelectorAll('#aufgabe .task-review').length]);
        if(route.includes('/')&&!route.endsWith('/plus')) {
          assert(await page.evaluate(route=>RL.tools.has(route)===!!document.querySelector('[data-note]'),route),route+' Werkzeugkasten');
          assert(await page.locator('.mini-preview').isVisible(),route);
          const broken=await page.evaluate(()=>{
            const tabs=[...document.querySelectorAll('.task-sections button')];
            if(tabs.length!==(document.getElementById('werkstatt')?8:6))return ['Schritte fehlen'];
            const failures=[];
            for(const tab of tabs) {
              tab.click();
              const area=document.querySelector('.task-page');
              const visible=[...area.children].filter(n=>!n.matches('header,nav,details,.lesson-nav')&&n.getBoundingClientRect().height>0);
              if(!visible.length||document.documentElement.scrollWidth>innerWidth+1)failures.push([tab.dataset.pageJump,document.documentElement.scrollWidth,visible.length]);
            }
            return failures;
          });
          assert.deepEqual(broken,[],route+' @ '+width+'px '+JSON.stringify(broken));
          assert.equal(info[3],2,route+' benötigt zwei sichtbare Vertiefungsaufgaben');
          assert.equal(info[4],1,route+' benötigt eine Gegenprobe');
          assert.equal(info[5],Object.hasOwn(workshops,route.split('/')[1]),route);
          assert(info[6]>=3,route+' benötigt mehrere Schritte in der Hauptaufgabe');
          assert.equal(info[7],1,route+' benötigt eine Auswertung in der Hauptaufgabe');
        }
        assert(info[0]<=info[1]+1,`Überlauf bei ${route} @ ${width} × ${height}: ${info[0]}`);
        assert(!/\b(?:45 Min|9:50|Tagesplan|Selbsteinschätzung|Unterrichtsblock|Zielgruppe|Puffer|Rauschlabor)\b/i.test(info[2]),route);
      }
    }
    console.log('PASS: Layout aller Seiten und Schritte.');
    const review=page.locator('#aufgabe-auswertung');
    const checkMain=()=>review.locator('[data-depth-action="check"]').click();
    const resultMain=()=>review.locator('[data-depth-result]').innerText();
    await page.setViewportSize({width:820,height:1180});
    for (const [group,ids] of sections) for (const id of ids) {
      await go(group+'/'+id);
      await step('auswertung');
      const task=mainTasks[id].review;
      if (task.type==='reflect') {
        await review.locator('summary').click();
        assert(await review.locator('details[open]').isVisible(),id);
        continue;
      }
      if (task.type==='choose') await review.getByRole('radio').nth(task.correct).check();
      if (task.type==='match') for (const [index,[,value]] of task.rows.entries()) await review.locator('select').nth(index).selectOption(String(value));
      if (task.type==='numbers') for (const [index,[,value]] of task.fields.entries()) await review.locator('input').nth(index).fill(String(value).replace('.',','));
      if (task.type==='mark') for (const [index,[,target]] of task.phrases.entries()) if(target) await review.locator('[data-depth-mark]').nth(index).click();
      if (task.type==='order') for (const index of task.steps.keys()) {
        const row=review.locator('.depth-order li').nth(index);
        const up=review.locator('[data-depth-step="'+index+'"][data-depth-move="-1"]');
        while (!(await row.locator('[data-depth-step="'+index+'"]').count())) await up.click();
      }
      await checkMain();
      const success={choose:/^Das passt/,match:new RegExp('^'+task.rows?.length+' von '+task.rows?.length),numbers:new RegExp('^'+task.fields?.length+' von '+task.fields?.length),mark:/^Passend markiert/,order:/^Der Ablauf passt/};
      assert.match(await resultMain(),success[task.type],id);
    }
    console.log('PASS: Auswertungen aller Hauptaufgaben.');
    await page.setViewportSize({width:390,height:850});
    await go('start'); await shot('digitale-welt-mobil');
    await go('bearbeiten/maske'); await shot('digitale-welt-maske-mobil');
    await page.setViewportSize({width:1360,height:940});
    await go('bilder/bildpaar');
    assert.equal(await page.locator('.step-nav a[rel="prev"]').getAttribute('href'),'#ki-nutzen/einsatz');
    assert.equal(await page.locator('.step-nav a[rel="next"]').getAttribute('href'),'#bilder/rauschen');
    await page.locator('.step-nav a[rel="next"]').click();
    await page.getByRole('heading',{level:1,name:/Rauschen/}).waitFor();
    assert.match(await page.locator('h1').innerText(),/Rauschen/);
    await page.locator('.step-top a[rel="prev"]').click();
    await page.getByRole('heading',{level:1,name:/Zwei Bilder/}).waitFor();
    assert.match(await page.locator('h1').innerText(),/Zwei Bilder/);
    await page.locator('.topic-jumps a[rel="next"]').click();
    await page.getByRole('heading',{level:1,name:/Welche Stelle/}).waitFor();
    assert.match(await page.locator('h1').innerText(),/Welche Stelle/);
    await page.locator('.step-nav a[rel="prev"]').click();
    await page.getByRole('heading',{level:1,name:/zweite Versuch/}).waitFor();
    assert.match(await page.locator('h1').innerText(),/zweite Versuch/);
    await go('bilder/bildpaar');await click('run');assert.match(await text('activity-status'),/gleich/);
    assert(await page.evaluate(()=>document.getElementById('reference').toDataURL()===document.getElementById('result').toDataURL()));
    await choose('description',2);await click('run');assert.match(await text('activity-status'),/unterscheiden/);
    await click('pin');assert.match(await text('activity-status'),/festgehalten/);
    if(!await page.locator('.save').isVisible())await step('wissen');
    await page.locator('.save').click();
    await go('werkzeugkasten');assert.match(await page.locator('main').innerText(),/Bildvariante nachstellen/);
    assert.equal(await page.evaluate(()=>localStorage.length),0);
    await go('fortschritt');await go('werkzeugkasten');
    assert.match(await page.locator('main').innerText(),/Bildvariante nachstellen/);
    const bag=page.waitForEvent('download');await click('export-pocket');assert.equal((await bag).suggestedFilename(),'werkzeugkasten.txt');
    await page.locator('[data-remove]').click();assert.match(await page.locator('main').innerText(),/noch keinen Prüfschritt/);
    await go('bilder/rauschen');await byId('step').fill('24');assert.equal(await text('frame-caption'),'Erzeugtes Motiv');
    await byId('step').fill('14');await click('diffusion-pin');
    const pinned=await byId('pinned-frame').evaluate(canvas=>canvas.toDataURL());
    assert.match(await text('pinned-frame-caption'),/Schritt 14/);
    await page.getByText('Einen anderen Verlauf ausprobieren',{exact:true}).click();
    await choose('description',1);await click('rerun');await byId('step').fill('14');
    assert.equal(await byId('pinned-frame').evaluate(canvas=>canvas.toDataURL()),pinned);
    assert.notEqual(await byId('frame').evaluate(canvas=>canvas.toDataURL()),pinned);
    await go('bilder/prompt');for(const i of [0,1,2,3])await choose('prompt'+i,0);
    await click('prompt-check');assert.match(await text('activity-status'),/deckt die Vorgaben/);
    await go('bilder/versuchsplan');for(const [i,v] of ['AC','BC','CD'].entries())await choose('pair'+i,v);
    await click('pair-check');assert.equal((await text('activity-status')).match(/Passt/g).length,3);
    await go('bearbeiten/maske');await click('apply');assert.match(await text('activity-status'),/0 davon liegen außerhalb/);assert.doesNotMatch(await text('activity-status'),/^0 von/);
    await click('clear');await click('apply');assert.match(await text('activity-status'),/mindestens ein Feld/);
    const first=page.locator('[data-cell="0"]');await first.focus();await first.press('ArrowRight');await page.keyboard.press('Space');assert.equal(await page.locator('[data-cell="1"]').getAttribute('aria-pressed'),'true');
    await go('bearbeiten/reihenfolge');
    await page.locator('[data-step="2"][data-move="1"]').click();
    await page.locator('[data-step="2"][data-move="1"]').click();
    await page.locator('[data-step="1"][data-move="-1"]').click();
    await page.locator('[data-step="4"][data-move="1"]').click();
    await page.locator('[data-step="4"][data-move="1"]').click();
    await page.locator('[data-step="4"][data-move="1"]').click();
    await click('order-check');assert.match(await text('activity-status'),/Ablauf passt/);
    await go('bilder/bildserie');await click('series-run');assert.match(await text('activity-status'),/Motiv/);
    await go('bearbeiten/vergleich');await byId('wipe-slider').fill('75');assert.match(await text('wipe-output'),/75/);
    await page.getByText('Eigene Bilddateien vergleichen',{exact:true}).click();
    await byId('wipe-a-file').setInputFiles({name:'Test.svg',mimeType:'image/svg+xml',buffer:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>')});
    await page.getByText('Wähle ein Bild im Format PNG, JPEG oder WebP.').waitFor();
    await byId('wipe-a-file').setInputFiles({name:'Test.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==','base64')});
    await page.getByText('Test.png geladen.').waitFor();await click('wipe-reset');
    await go('ton/melodie');const before=await byId('notes').locator('li').allTextContents();
    await byId('lock').check();await click('new-music');
    const after=await byId('notes').locator('li').allTextContents();
    assert.deepEqual(after.slice(0,8),before.slice(0,8));
    await click('play');await page.getByText('Aktuelle Fassung wird abgespielt.').waitFor();await click('stop');
    await go('ton/hoervergleich');await click('reveal');assert.match(await text('blind-result'),/Temperatur/);await click('next-pair');assert.equal(await text('blind-result'),'');
    await click('reveal');await click('reveal');
    assert.equal(await page.locator('#blind-history li').count(),2);
    assert.match(await text('blind-tally'),/^2 Paare/);
    await go('fakten/termin');
    for(const [i,[document,judgment]] of [['B','widerspricht'],['B','widerspricht'],['C','belegt'],['C','offen']].entries()){
      await choose('d'+i,document);await choose('v'+i,judgment);
    }
    await click('evidence-check');assert.match(await text('activity-status'),/4 von 4/);
    await shot('neue-quellenakte');
    await go('fakten/zahl');for(const i of [0,1,2,3])await page.locator('[data-mark="'+i+'"]').click();
    await click('mark-check');assert.match(await text('activity-status'),/vier Ausschnitte/);
    await go('fakten/chat');for(let i=0;i<6;i++)await page.locator('[data-guess="-1"]').click();
    assert.match(await text('guess-heading'),/abgeschlossen/);
    await go('online/kasse');await click('cart-go');await click('view-cart');assert.match(await text('shop-body'),/23,00/);
    await click('cart-edit');await byId('extra').uncheck();await byId('ads').uncheck();await click('view-cart');assert.match(await text('activity-status'),/passt: 18 Euro/);
    await go('online/abo');await click('calculate');assert.equal(await text('cost-a'),'26 €');assert.equal(await text('cost-b'),'21 €');
    await go('online/abmelden');await click('leave-start');for(let i=0;i<5;i++)await click('next-panel');
    assert.equal(await text('leave-count'),'5');
    await go('online/zustimmung');for(const [id,value] of [['purpose','clear'],['default-choice','off'],['buttons-choice','equal']])await choose(id,value);
    await click('fair-check');assert.match(await text('activity-status'),/direkt erreichbar/);
    await go('auftraege/jugendhaus');for(const [i,v] of [1,1,1,0].entries())await choose('project-'+i,v);
    await click('project-check');assert.match(await text('activity-status'),/4 von 4/);
    await go('ki/alltag');
    const assertAligned = async () => {
      const [rule,copy,left,right] = await Promise.all(['.task-head','.task-body > .prose','#case-0','#case-1'].map(sel=>page.locator(sel).first().boundingBox()));
      assert(Math.abs(rule.x-copy.x)<=1 && Math.abs(rule.width-copy.width)<=1,'Text und Trennlinie benötigen dieselbe Breite');
      assert(rule.width<=1160 && rule.x>=100,'Die Aufgabe braucht auf dem Desktop deutlich mehr Freiraum');
      assert(Math.abs(left.y-right.y)<=1 && Math.abs(left.height-right.height)<=1,'Die Auswahlfelder einer Reihe müssen fluchten');
    };
    await assertAligned();
    await choose('case-0','fixed'); await click('case-check');
    assert.match(await text('case-result-0'),/^Passt/);
    await assertAligned();
    await go('ki/lernen'); await click('train-test');assert.match(await text('activity-status'),/3 von 4/);
    await choose('dataset','broad');await click('train-test');assert.match(await text('activity-status'),/4 von 4/);
    await choose('feature','color');await click('train-test');assert.doesNotMatch(await text('activity-status'),/4 von 4/);
    await go('ki/fehlerquote'); await byId('separate').check(); assert.match(await text('rates-table'),/60 %/);
    await choose('rate-answer','test');await click('rate-check');assert.match(await text('activity-status'),/Dämmerung/);
    await go('ki-nutzen/lernhilfe');
    for(let i=0;i<4;i++)await choose('prompt-part-'+i,0);
    await click('study-check');assert.match(await text('activity-status'),/eigene[n]? Antworten/);
    await go('ki-nutzen/daten');
    for(let i=0;i<3;i++)await byId('keep-'+i).uncheck();
    await click('redact-check');assert.match(await text('activity-status'),/drei Sachangaben/);
    assert.doesNotMatch(await text('redact-preview'),/example.invalid|W-1234/);
    await go('ki-nutzen/entwurf'); await byId('line-0').check();await byId('line-2').check();
    await click('draft-check');assert.match(await text('activity-status'),/genau die Sätze/);
    await go('technik/roboter');
    const move = direction=>page.locator('[data-direction="'+direction+'"]').click();
    for(let i=0;i<4;i++)await move('east');
    await click('robot-run');assert.match(await text('activity-status'),/Ziel erreicht/);
    await byId('robot-block').check();await click('robot-run');assert.match(await text('activity-status'),/stoppt vor dem Hindernis/);
    await byId('robot-sensor').uncheck();await click('robot-run');assert.match(await text('activity-status'),/stößt an die Kiste/);
    await byId('robot-sensor').check();await click('robot-clear');
    for(const direction of ['north','east','east','east','east','south'])await move(direction);
    await click('robot-run');assert.match(await text('activity-status'),/Ziel erreicht/);
    await shot('digitale-welt-roboter');
    await go('technik/system');for(const [id,value] of [['gripper','soft'],['frame','steady'],['presence','sense']])await choose(id,value);
    await click('design-check');assert.match(await text('activity-status'),/berücksichtigt/);
    await go('arbeit/bestellungen');await choose('flow-mode','shared');await click('flow-next');await click('flow-next');
    assert.match(await text('flow-trace'),/Änderungsverlauf/);
    await go('arbeit/rechte');for(const [i,value] of ['edit','read','none'].entries())await choose('permission-'+i,value);
    await choose('role-preview',1);assert.match(await text('permission-preview'),/gesperrt/);
    await click('permission-check');assert.match(await text('activity-status'),/Rechte passen/);
    await go('arbeit/berufe');await choose('job-right',2);assert.match(await text('jobs-table'),/Digitalisierungsmanagement/);
    console.log('PASS: Werkzeuge und Fallbeispiele.');
    const activity = index=>page.locator('[data-depth-activity="'+index+'"]');
    const checkDepth = index=>activity(index).locator('[data-depth-action="check"]').click();
    const depthResult = index=>activity(index).locator('[data-depth-result]').innerText();
    await go('ki/fehlerquote');
    await page.locator('.task-sections [data-page-jump="vertiefung"]').click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'vertiefung');
    assert.match(page.url(),/#ki\/fehlerquote$/);
    await step('uebungen');
    await activity(0).locator('input').nth(0).fill('60');
    await activity(0).locator('input').nth(1).fill('153');
    await checkDepth(0);assert.match(await depthResult(0),/2 von 2/);
    await activity(0).locator('input').nth(1).fill('zu viele');
    await checkDepth(0);assert.match(await depthResult(0),/eine Zahl ein/);
    const thresholds=activity(1);
    await thresholds.locator('select').selectOption('1');
    await thresholds.locator('input').fill('2');
    assert.equal(await thresholds.locator('[data-rate="2"]').innerText(),'4');
    assert.equal(await thresholds.locator('[data-rate="1"]').innerText(),'5');
    await checkDepth(1);assert.match(await depthResult(1),/Vier Fehlalarme/);
    if(process.env.QA_DIR)await page.locator('#vertiefung').screenshot({path:process.env.QA_DIR+'/vertiefung-fehlerquote.png',animations:'disabled'});
    await page.locator('.task-sections [data-page-jump="werkstatt"]').click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'werkstatt');
    await step('entscheidung');
    await page.locator('[data-workshop-check]').click();
    assert.match(await page.locator('[data-workshop-summary]').innerText(),/3 noch offen/);
    for(const [i,value] of [1,2,0].entries()) await page.locator(`[name="workshop-fehlerquote-${i}"][value="${value}"]`).check();
    await page.locator('[data-workshop-check]').click();
    assert.match(await page.locator('[data-workshop-summary]').innerText(),/^3 von 3/);
    await page.getByText('Mögliche Lösung ansehen',{exact:true}).click();
    assert.match(await page.locator('.workshop-conclusion details[open]').innerText(),/sieben intakte Dosen/);
    for (const route of ['ki/fehlerquote','bilder/prompt','technik/roboter']) {
      await go(route);
      await step('werkstatt');
      const image=page.locator('#werkstatt > .workshop-material .workshop-photo img');
      await image.scrollIntoViewIfNeeded();
      await page.waitForFunction(()=>document.querySelector('.workshop-photo img')?.naturalWidth>0);
    }
    await page.setViewportSize({width:390,height:844});
    const records=page.locator('#werkstatt > .workshop-material .workshop-records');
    assert(await records.isVisible());
    assert.match(await records.innerText(),/Beobachtung\s+Kiste berührt/);
    assert.equal(await page.locator('#werkstatt > .workshop-material .workshop-table').isVisible(),false);
    await go('bilder/prompt');
    await step('werkstatt');
    await page.locator('#werkstatt > .workshop-material').getByText('Zwei Ausschnitte vergleichen',{exact:true}).click();
    const crop=page.locator('.workshop-crop img').first();
    const size=await crop.boundingBox();
    assert(Math.abs(size.width/size.height-9/16)<0.02,'Der Bildvergleich muss beide Ausschnitte im Hochformat zeigen');
    await page.setViewportSize({width:1360,height:940});
    await go('ki/lernen'); await step('uebungen');
    await activity(0).getByText('Beobachtung abgleichen',{exact:true}).click();
    assert.equal(await activity(0).locator('details').getAttribute('open'),'');
    await activity(0).locator('[data-page-jump="aufgabe"]').click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'aufgabe');
    await step('uebungen');
    await checkDepth(1);assert.match(await depthResult(1),/Wähle zuerst/);
    await activity(1).getByRole('radio').nth(1).check();
    await checkDepth(1);assert.match(await depthResult(1),/^Das passt/);
    await go('bilder/bildpaar'); await step('uebungen');
    for(const i of [0,1,2]) await activity(1).locator('[data-depth-mark]').nth(i).click();
    await checkDepth(1);assert.match(await depthResult(1),/^Passend markiert/);
    await go('ki/alltag'); await step('uebungen');
    for(const i of [0,1,2]) await activity(0).locator('select').nth(i).selectOption(String(i));
    await checkDepth(0);assert.match(await depthResult(0),/3 von 3/);
    await activity(1).getByText('Beispielantwort ansehen',{exact:true}).click();
    assert.equal(await activity(1).locator('details').getAttribute('open'),'');
    await go('bilder/rauschen'); await step('uebungen');
    for(const step of [0,1,2,3]){
      const moves=activity(0).locator('[data-depth-step="'+step+'"][data-depth-move="-1"]');
      while(await moves.isEnabled() && await activity(0).locator('.depth-order li').nth(step).locator('[data-depth-step="'+step+'"]').count()===0) await moves.click();
    }
    await checkDepth(0);assert.match(await depthResult(0),/^Der Ablauf passt/);
    await page.emulateMedia({reducedMotion:'no-preference'});
    await require('./experiments.cjs')({page,go,step,click,text,byId,sections});
    await require('./ausbau.cjs')({page,go,click,sections});
    await require('./zusatz.cjs')({page,go,click,sections});
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
    assert.deepEqual(await page.evaluate(()=>[localStorage.length,sessionStorage.length]),[0,0]);
    const fallback=await context.newPage();
    await fallback.goto(site+'#editing');
    await fallback.waitForFunction(()=>document.querySelector('main').dataset.route==='bearbeiten/maske');
    assert.match(await fallback.locator('h1').textContent(),/Geschenk umfärben/);
    console.log('PASS: '+routes.length+' Ansichten in '+sizes.length+' Bildschirmformaten, 47 verlängerte Hauptaufgaben, 94 Vertiefungsübungen, 47 Gegenproben, 10 Praxisfälle, Bildmaterial, Navigation, Audio und lokaler Export.');
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exit(1);});
