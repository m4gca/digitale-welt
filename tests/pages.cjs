// Run against the exact output from tools/build.py, at the root of an HTTP origin.
const assert = require('node:assert/strict');
const path = require('node:path');
const http = require('node:http');
const {readFile} = require('node:fs/promises');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(process.argv[2] || path.join(__dirname,'../_site'));
const mime = {'.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg','.woff2':'font/woff2','.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.jpg':'image/jpeg','.xml':'application/xml'};
const server = http.createServer(async (req,res)=>{
  const pathname = new URL(req.url,'http://127.0.0.1').pathname;
  const file = path.resolve(root,'.'+(pathname==='/' ? '/index.html' : pathname));
  try {
    assert(file.startsWith(root+path.sep));
    const data = await readFile(file);
    res.writeHead(200,{'Content-Type':mime[path.extname(file)] || 'text/plain'});
    res.end(data);
  } catch {
    res.writeHead(404,{'Content-Type':'text/html'});
    res.end(await readFile(path.join(root,'404.html')));
  }
});
const repo = 'https://github.com/m4gca/digitale-welt';
const live = 'https://digitale-welt.app/';
const preference = 'digitale-welt:merken:1', progress = 'digitale-welt:fortschritt:1', notes = 'bild-ton-klick-v2';
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port+'/';
  const browser=await chromium.launch();
  try {
    const context=await browser.newContext({reducedMotion:'reduce'});
    const errors=[];
    context.setDefaultTimeout(5000);
    context.on('request',req=>{
      if (/^https?:/.test(req.url()) && !req.url().startsWith(base)) errors.push(req.url());
    });
    context.on('page',p=>{
      p.on('pageerror',err=>errors.push(err.message));
      p.on('response',res=>{
        const pathname=new URL(res.url()).pathname;
        if(res.status()>=400 && pathname!=='/nicht/vorhanden')errors.push(res.status()+' '+pathname);
      });
      p.on('console',message=>{
        if(message.type()==='error' && !message.text().includes('404'))errors.push(message.text().slice(0,200));
      });
    });
    const page=await context.newPage();
    const go=async route=>{
      await page.goto(base+'#'+route);
      await page.waitForFunction(route=>document.querySelector('main').dataset.route===route,route);
    };
    const storage=()=>page.evaluate(()=>({...localStorage}));
    const click=id=>page.locator('#'+id).click();
    const checkRepo=async()=>{
      const link=page.getByRole('link',{name:/Quellcode auf GitHub/});
      assert.equal(await link.getAttribute('href'),repo);
      assert.equal(await link.getAttribute('target'),'_blank');
      assert.match(await link.getAttribute('rel'),/noreferrer/);
      assert(await link.locator('img').evaluate(img=>img.complete && img.naturalWidth>0));
    };
    const shot=async(name,el=page)=>{if(process.env.QA_DIR)await el.screenshot({path:process.env.QA_DIR+'/'+name+'.jpg',type:'jpeg',quality:88,animations:'disabled'});};
    for (const resource of ['tests/browser.cjs','js/content/recht-entwurf.js','js/components/datenschutz.js','tools/build.py','instruction.md','README.md','assets/material/grundlagen.pdf','assets/material/loesungshinweise.pdf','.github/workflows/pages.yml','.git/config']) {
      assert.equal((await context.request.get(base+resource)).status(),404,resource);
    }
    for (const resource of ['CNAME','robots.txt','sitemap.xml','assets/font/OFL.txt','assets/readme/startseite.jpg']) {
      assert.equal((await context.request.get(base+resource)).status(),200,resource);
    }
    await go('start');
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),live);
    assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'),live);
    assert.equal(await page.evaluate(()=>document.documentElement.lang),'de');
    assert.equal(await page.locator('meta[name=referrer]').getAttribute('content'),'no-referrer');
    assert.match(await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content'),/connect-src 'none'/);
    await checkRepo();
    await page.keyboard.press('Tab');
    assert(await page.locator('.skip').evaluate(el=>el===document.activeElement));
    await page.keyboard.press('Enter');
    assert(await page.locator('main').evaluate(el=>el===document.activeElement));
    assert.equal(await page.locator('a[href="#datenschutz"],a[href="#impressum"]').count(),0);
    await page.locator('footer a[href="#fortschritt"]').click();
    await page.locator('.device').waitFor();
    assert.equal(await page.locator('footer a[href="#impressum"],.draft,mark').count(),0);
    assert.equal(await page.locator('#keep-progress').count(),1);
    assert.equal(await page.evaluate(()=>document.activeElement.id),'main');
    for (const [width,height] of [[1280,820],[1024,768],[820,1180],[390,844],[320,600]]) {
      await page.setViewportSize({width,height});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await shot('fuss-'+width,page.locator('footer'));
      if (width===1280 || width===390) {await page.evaluate(()=>window.scrollTo(0,0));await shot('daten-'+width);}
    }
    await page.evaluate(()=>{RL.progress.finish('quiz');RL.saved.toggle('bilder/bildpaar');});
    await go('werkzeugkasten');
    assert.match(await page.locator('.pocket-items').innerText(),/Bildvariante nachstellen/);
    await go('fortschritt');
    assert.equal(await page.locator('[data-count]').innerText(),'1 von 66');
    assert.deepEqual(await storage(),{});
    const other=await context.newPage();
    await other.goto(base+'#fortschritt');
    assert(await other.evaluate(()=>!RL.progress.has('quiz') && RL.saved.items.length===0));
    await other.close();
    await page.reload();
    assert(await page.evaluate(()=>!RL.progress.has('quiz') && RL.saved.items.length===0));
    await page.evaluate(({notes,progress,preference})=>{
      localStorage.setItem(preference,'yes');
      localStorage.setItem(progress,'["quiz"]');
      localStorage.setItem(notes,'["bilder/bildpaar"]');
    },{notes,progress,preference});
    const before=await storage();
    await page.reload();
    assert(await page.evaluate(()=>!RL.progress.has('quiz') && RL.saved.items.length===0));
    await page.evaluate(()=>{RL.progress.finish('feed');RL.saved.toggle('bearbeiten/maske');});
    assert.deepEqual(await storage(),before);
    assert.equal(await page.evaluate(()=>sessionStorage.length),0);
    await page.click('#skip-cookie');
    assert.deepEqual(await context.cookies(),[]);
    await page.click('#keep-progress');
    const cookies=await context.cookies();
    assert.equal(cookies.length,1);
    assert.equal(cookies[0].name,'dw_lernen_v1');
    assert.equal(cookies[0].sameSite,'Strict');
    assert(Math.abs(cookies[0].expires-Date.now()/1000-7776000)<30);
    assert.deepEqual(await storage(),before);
    await page.reload();
    assert(await page.evaluate(()=>RL.progress.has('feed') && RL.saved.has('bearbeiten/maske')));
    const reopened=await context.newPage();
    await reopened.goto(base+'#fortschritt');
    assert(await reopened.evaluate(()=>RL.progress.has('feed')));
    await reopened.click('#keep-progress');
    await reopened.close();
    await page.reload();
    assert(await page.evaluate(()=>!RL.progress.has('feed') && !RL.saved.items.length));
    assert.deepEqual(await storage(),before);
    const locked=await context.newPage();
    await locked.addInitScript(()=>{
      window.reads=0;
      for(const key of ['localStorage','sessionStorage','indexedDB']) Object.defineProperty(window,key,{get(){window.reads++;throw new Error('Zugriff gesperrt');}});
    });
    await locked.goto(base+'#fortschritt');
    await locked.evaluate(()=>{RL.progress.finish('feed');RL.saved.toggle('bilder/bildpaar');});
    assert.equal(await locked.locator('[data-count]').innerText(),'1 von 66');
    await locked.goto(base+'#werkzeugkasten');
    await locked.locator('.pocket-items').waitFor();
    assert.equal(await locked.evaluate(()=>window.reads),0);
    await locked.close();
    assert.equal((await page.goto(base+'nicht/vorhanden')).status(),404);
    await checkRepo();
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await shot('fehler',page);
    await page.locator('a[href="/#themen"]').click();
    await page.waitForFunction(()=>document.querySelector('main').dataset.route==='themen');
    assert.deepEqual(await context.cookies(),[]);
    assert.deepEqual(errors,[]);
    console.log('PASS: Pages-Dateien, 404, GitHub-Link, CSP, Tastatur, Neuladen, unberührter Altbestand, Speichern und Löschen, gesperrter Speicher, Cookie nur nach Wahl, keine Fremdanfragen.');
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;}).finally(()=>server.close());
