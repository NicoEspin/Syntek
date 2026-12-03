import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

// Audit tools are temporary, outside package.json and the application bundle.
const [mode, base, output, toolRoot] = process.argv.slice(2);
await fs.mkdir(output, { recursive: true });
if (mode === 'lighthouse') {
  const { default: lighthouse } = await import(pathToFileURL(`${toolRoot}/lighthouse/core/index.js`));
  const chromeLauncher = await import(pathToFileURL(`${toolRoot}/chrome-launcher/dist/index.js`));
  for (let run = 1; run <= 3; run++) {
    const chrome = await chromeLauncher.launch({ chromePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', chromeFlags: ['--headless', '--no-sandbox'] });
    try {
      const { lhr } = await lighthouse(`${base}/es`, { port: chrome.port, output: 'json', onlyCategories: ['performance'], logLevel: 'error' });
      const ids = ['largest-contentful-paint', 'first-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time', 'lcp-breakdown-insight', 'render-blocking-insight', 'font-display-insight'];
      const evidence = { requestedUrl: lhr.requestedUrl, finalDisplayedUrl: lhr.finalDisplayedUrl, fetchTime: lhr.fetchTime, lighthouseVersion: lhr.lighthouseVersion, userAgent: lhr.userAgent, environment: lhr.environment, configSettings: lhr.configSettings, score: lhr.categories.performance.score, audits: Object.fromEntries(ids.map(id => [id, lhr.audits[id]])) };
      await fs.writeFile(`${output}/run-${run}.json`, JSON.stringify(evidence, null, 2));
      console.log(JSON.stringify({ run, lcp: lhr.audits['largest-contentful-paint'].numericValue, fcp: lhr.audits['first-contentful-paint'].numericValue, cls: lhr.audits['cumulative-layout-shift'].numericValue, tbt: lhr.audits['total-blocking-time'].numericValue }));
    } finally { await chrome.kill(); }
  }
} else if (mode === 'verify') {
  const { chromium } = await import(pathToFileURL(`${toolRoot}/playwright/index.mjs`));
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const results = [];
  try {
    for (const locale of ['es', 'en']) {
      for (const javaScriptEnabled of [false, true]) {
        const context = await browser.newContext({javaScriptEnabled,viewport:{width:412,height:823},reducedMotion:'reduce'});
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror',error=>errors.push(error.message));
        await page.goto(`${base}/${locale}`,{waitUntil:'networkidle'});
        const result = await page.evaluate(() => {
          const h1 = document.querySelector('h1');
          const p = document.querySelector('main > section p');
          const ancestors = [];
          for (let el=p;el;el=el.parentElement) ancestors.push({opacity:getComputedStyle(el).opacity,display:getComputedStyle(el).display,visibility:getComputedStyle(el).visibility});
          const r=p.getBoundingClientRect();
          return {h1:h1.textContent,label:h1.getAttribute('aria-label'),paragraph:p.textContent,ancestors,paragraphBounds:{x:r.x,y:r.y,width:r.width,height:r.height},font:getComputedStyle(p).fontFamily,links:[...document.querySelectorAll('#services h3 a')].map(el=>({href:el.getAttribute('href'),text:el.textContent})),overflow:document.documentElement.scrollWidth>innerWidth};
        });
        assert.equal(result.h1,result.label,'H1 text and accessible name must preserve spaces');
        assert.ok(result.ancestors.every(s=>s.opacity!=='0'&&s.display!=='none'&&s.visibility!=='hidden'),'Hero paragraph must be visible without JS');
        assert.equal(result.links.length,6,'All six service titles must be HTML links without interaction');
        assert.equal(result.overflow,false,'No mobile horizontal overflow');
        if(javaScriptEnabled) {
          await page.screenshot({path:`${output}/home-${locale}-mobile.png`});
          await page.setViewportSize({width:1440,height:900});
          await page.screenshot({path:`${output}/home-${locale}-desktop.png`});
          const software = page.locator(`#services h3 a[href*="software-a-medida"]`);
          await software.focus();
          await page.waitForTimeout(800);
          result.focusActivatesSoftware = await page.locator('#services a[href*="software-a-medida"]').count() === 2;
          assert.ok(result.focusActivatesSoftware,'Keyboard focus must reveal the service details');
        }
        results.push({locale,javaScriptEnabled,...result,errors});
        await context.close();
      }
    }
    await fs.writeFile(`${output}/regressions.json`,JSON.stringify(results,null,2));
    console.log('PASS: ES/EN, JS on/off, visible hero, H1 spaces, six links, keyboard focus, reduced motion and mobile overflow. Runtime errors recorded separately.');
  } finally { await browser.close(); }
} else if (mode === 'redirects') {
  const results = [];
  for (const path of ['/es', '/es/servicios/desarrollo-web', '/es/servicios/software-a-medida', '/es/cordoba', '/es/villa-carlos-paz']) {
    for (const origin of ['http://synttek.com', 'http://www.synttek.com', 'https://synttek.com', 'https://www.synttek.com']) {
      for (const slash of ['', '/']) {
        let url = `${origin}${path}${slash}`;
        const chain = [];
        for (let step = 0; step < 8; step++) {
          const response = await fetch(url, {redirect:'manual',headers:{Accept:'text/html'}});
          const location = response.headers.get('location');
          chain.push({url,status:response.status,location});
          await response.arrayBuffer();
          if (!location || response.status < 300 || response.status >= 400) break;
          url = new URL(location,url).href;
        }
        results.push(chain);
      }
    }
  }
  await fs.writeFile(`${output}/redirects.json`, JSON.stringify(results,null,2));
  console.log(`${results.length} redirect variants checked`);
} else if (mode === 'inspect') {
  const { chromium } = await import(pathToFileURL(`${toolRoot}/playwright/index.mjs`));
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  const paths = ['/es', '/es/servicios', '/es/servicios/desarrollo-web', '/es/servicios/software-a-medida', '/es/cordoba', '/es/villa-carlos-paz', '/en/services/desarrollo-web', '/en/services/software-a-medida', '/en/cordoba', '/en/villa-carlos-paz'];
  const results = [];
  const extract = () => {
    const main = document.querySelector('main');
    const heading = document.querySelector('h1');
    const p = [...document.querySelectorAll('p')].find(el => el.textContent.startsWith('Desde Villa Carlos Paz'));
    const hidden = p ? [...(function* () { for(let el=p;el;el=el.parentElement) yield el; })()].filter(el => getComputedStyle(el).opacity === '0').map(el => ({tag:el.tagName, style:el.getAttribute('style')})) : [];
    return { canonical: document.querySelector('link[rel=canonical]')?.href, robots:[...document.querySelectorAll('meta[name=robots]')].map(el=>el.content), alternates:[...document.querySelectorAll('link[hreflang]')].map(el=>({lang:el.hreflang,href:el.href})), h1:heading?.textContent, h1Label:heading?.getAttribute('aria-label'), mainText:main?.textContent, links:[...document.querySelectorAll('a[href]')].map(el=>({href:el.getAttribute('href'),text:el.textContent.trim()})), heroHiddenAncestors:hidden };
  };
  try {
    for (const path of paths) {
      const response = await fetch(`${base}${path}`, {headers:{Accept:'text/html'}});
      const html = await response.text();
      const context = await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
      const page = await context.newPage();
      // Parse the actual initial response without executing Flight scripts.
      await page.goto(base, {waitUntil:'domcontentloaded'});
      await page.setContent(html, {waitUntil:'domcontentloaded'});
      const initial = await page.evaluate(extract);
      await context.close();
      const liveContext = await browser.newContext({viewport:{width:390,height:844}});
      const live = await liveContext.newPage();
      await live.goto(`${base}${path}`, {waitUntil:'networkidle'});
      const rendered = await live.evaluate(extract);
      if (path === '/es') {
        await live.screenshot({path:`${output}/home-mobile.png`,fullPage:false});
        await live.setViewportSize({width:1440,height:900});
        await live.screenshot({path:`${output}/home-desktop.png`,fullPage:false});
        const software = live.locator('#services h3').filter({hasText:/Software/});
        await software.hover();
        rendered.linksAfterServiceHover = await live.locator('#services a').evaluateAll(els=>els.map(el=>({href:el.getAttribute('href'),text:el.textContent.trim()})));
      }
      await liveContext.close();
      const entry = {path,status:response.status,finalUrl:response.url,headers:Object.fromEntries(response.headers),sitemapEntry:sitemap.match(new RegExp(`<url>\\s*<loc>https://www\\.synttek\\.com${path}</loc>[\\s\\S]*?</url>`))?.[0],initial,rendered};
      results.push(entry);
      console.log(path,response.status,initial.h1,initial.heroHiddenAncestors);
    }
    const internal = [...new Set(results.filter(r=>r.path.startsWith('/es')).flatMap(r=>r.initial.links.map(l=>l.href)).filter(h=>h.startsWith('/es')))];
    const linkStatuses = [];
    for (const href of internal) {
      const response = await fetch(new URL(href,base), {redirect:'manual',headers:{Accept:'text/html'}});
      linkStatuses.push({href,status:response.status,location:response.headers.get('location')});
    }
    await fs.writeFile(`${output}/inspection.json`, JSON.stringify({time:new Date().toISOString(),base,robots:await(await fetch(`${base}/robots.txt`)).text(),results,linkStatuses},null,2));
  } finally { await browser.close(); }
}
