/* NODE_PATH=... [BROWSER_PATH=...] node tht-a/test-theme.cjs
   Tùy chọn: BASE_DIR (tht-a avant), TEST_OUTPUT (captures). */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const url = dir => dir===__dirname?"http://127.0.0.1:8145/tht-a/":pathToFileURL(path.join(path.resolve(dir), 'index.html')).href;
const selector = '#aTheme';
const pick = (p,mode)=>p.locator(selector).evaluate((el,m)=>{el.click();document.querySelector('[data-mode-choice='+m+']').click();},mode);
const output = process.env.TEST_OUTPUT;
const widths = [390, 1280];
const attr = (p, name) => p.locator('html').getAttribute('data-theme' + name);
const palette = p => p.evaluate(() => {
  const {backgroundColor, color} = getComputedStyle(document.body);
  return [backgroundColor, color];
});
const done = (p, mode) => p.waitForFunction(mode =>
  document.documentElement.dataset.themePref === mode &&
  !document.documentElement.classList.contains('a-theme-crossfade') &&
  !document.querySelector('#aTheme').getAnimations({subtree:true}).some(a => a.playState === 'running'),
mode);
const screenshot = async (p, name, height) => {
  if (!output) return;
  await p.screenshot({path:path.join(output, name + '.png'), animations:name.startsWith('transition-')?'allow':'disabled', clip:{x:0,y:0,width:p.viewportSize().width,height}});
};
const center = p => p.locator(selector).evaluate(button => {
  const glyph = button.querySelector('[data-glyph="' + button.dataset.mode + '"]');
  const a = button.getBoundingClientRect(), b = glyph.getBoundingClientRect(), drawing = glyph.getBBox();
  return {
    dx:Math.abs(a.left + a.width/2 - b.left - b.width/2),
    dy:Math.abs(a.top + a.height/2 - b.top - b.height/2),
    drawingX:Math.abs(drawing.x + drawing.width/2 - 12),
    drawingY:Math.abs(drawing.y + drawing.height/2 - 12),
    rect:[b.width,b.height], opacity:getComputedStyle(glyph).opacity,
    overflow:document.documentElement.scrollWidth > innerWidth,
    shown:[...button.querySelectorAll('svg')].filter(s => getComputedStyle(s).opacity === '1').length
  };
});
async function page(browser, width, opts) {
  const p = await browser.newPage({viewport:{width,height:800},colorScheme:'light',...opts});
  await p.route('https://**/*', r => r.abort());
  return p;
}

async function run(){
  if(output) fs.mkdirSync(output,{recursive:true});
  const browser = await chromium.launch({executablePath:process.env.BROWSER_PATH||undefined});
  try {
    for(const width of widths) {
      if(process.env.BASE_DIR && output) {
        const before = await page(browser,width,{reducedMotion:'reduce'});
        await before.goto(url(process.env.BASE_DIR));
        for(const mode of ['auto','light','dark']) {
          if(mode!=='auto') await before.locator(selector).click();
          await before.mouse.move(0,260);
          await screenshot(before,'before-'+width+'-'+mode,200);
        }
        await before.close();
      }
      const p = await page(browser,width,{reducedMotion:'no-preference'});
      const errors = [];
      p.on('pageerror', e => errors.push(e.message));
      await p.goto(url(__dirname));
      await done(p,'auto');
      const initial = await palette(p);
      for(const mode of ['auto','light','dark']) {
        if(mode!=='auto') await pick(p,mode);
        await done(p, mode);
        await p.mouse.move(0,260);
        await p.waitForFunction(() => document.querySelector('#aTheme').getBoundingClientRect().width===parseInt(getComputedStyle(document.documentElement).getPropertyValue('--round-size'),10));
        const metrics = await center(p);
        assert(metrics.dx < 0.5 && metrics.dy < 0.5, JSON.stringify(metrics));
        assert(metrics.drawingX < 0.6 && metrics.drawingY < 0.6, JSON.stringify(metrics));
        assert.deepEqual(metrics.rect.map(Math.round),[20,20]);
        assert.equal(metrics.opacity,'1');
        assert.equal(metrics.shown,1);
        assert.equal(metrics.overflow,false);
        await screenshot(p,'after-'+width+'-'+mode,200);
      }
      assert.notEqual((await palette(p))[0],initial[0]);
      assert.notEqual((await palette(p))[1],initial[1]);
      assert.equal(await attr(p,''),'dark');
      assert.match(await p.locator(selector).getAttribute('aria-label'),/Tối/);
      await p.reload();
      await done(p,'dark');
      assert.equal(await attr(p,''),'dark');
      assert.deepEqual(errors,[]);
      await p.close();
      console.log('PASS · Tự động, Sáng, Tối căn giữa; không tràn ở '+width+' px');
    }

    const p = await page(browser,390,{reducedMotion:'no-preference'});
    await p.goto(url(__dirname));
    await done(p,'auto');
    const theme = p.locator(selector);
    // Không đổi màu khi Tự động (hệ sáng) → Sáng: hai SVG tự xoay và đổi độ mờ.
    await pick(p,'light');
    const active = await p.evaluate(() => {
      const el = document.querySelector('#aTheme');
      return el.getAnimations({subtree:true}).map(a=>[a.transitionProperty,a.effect.getTiming().duration]);
    });
    assert.deepEqual([...new Set(active.map(a=>a[0]))].sort(),['opacity','transform']);
    assert(active.every(a=>a[1]===350));
    await done(p,'light');

    // Với đổi bảng màu, chốt đúng giữa hiệu ứng để xác minh cả 3 lớp.
    await pick(p,'dark');
    await p.waitForFunction(() => document.getAnimations().some(a=>a.animationName==='a-theme-page-out'));
    const mid = await p.evaluate(() => {
      const root = document.documentElement;
      const names = ['a-theme-page-out','a-theme-glyph-out','a-theme-glyph-in'];
      return names.map((name,i)=>{
        const a = document.getAnimations().find(a=>a.animationName===name);
        a.pause(); a.currentTime=175;
        const pseudo = ['::view-transition-old(root)','::view-transition-old(a-theme-glyph)','::view-transition-new(a-theme-glyph)'][i];
        const {opacity,transform} = getComputedStyle(root,pseudo);
        return {name,opacity:+opacity,transform,ms:a.effect.getTiming().duration};
      });
    });
    assert(mid.every(a=>a.opacity>0 && a.opacity<1 && a.ms===350),JSON.stringify(mid));
    assert(mid.slice(1).every(a=>a.transform.startsWith('matrix(')),JSON.stringify(mid));
    await screenshot(p,'transition-390',280);
    await p.evaluate(() => document.getAnimations().filter(a=>a.animationName?.startsWith('a-theme-')).forEach(a=>a.play()));
    await done(p,'dark');

    // Đổi liên tiếp trong lúc chuyển cảnh: lựa chọn cuối phải thắng.
    await theme.evaluate(el=>{for(const m of ['auto','dark','light','auto']){el.click();document.querySelector('[data-mode-choice='+m+']').click();}});
    await done(p,'auto');
    await p.emulateMedia({colorScheme:'dark'});
    await p.waitForFunction(() => document.documentElement.dataset.theme==='dark');
    await done(p,'auto');
    await p.emulateMedia({reducedMotion:'reduce'});
    await pick(p,'light');
    assert.equal(await attr(p,'-pref'),'light');
    assert.equal(await p.evaluate(()=>document.documentElement.classList.contains('a-theme-crossfade') || !!document.querySelector('#aTheme').getAnimations({subtree:true}).length),false);
    console.log('PASS · 350 ms; xoay/mờ cả hai chiều, nền/chữ mờ dần, bấm nhanh, Tự động theo hệ thống và giảm chuyển động');
    await p.close();

    const legacy = await page(browser,390,{reducedMotion:'no-preference'});
    await legacy.addInitScript(()=>{document.startViewTransition=undefined;});
    await legacy.goto(url(__dirname));
    await pick(legacy,'dark');
    assert.equal(await attr(legacy,''),'dark');
    await done(legacy,'dark');
    assert.equal((await center(legacy)).opacity,'1');
    console.log('PASS · Trình duyệt thiếu View Transition vẫn đổi màu và biểu tượng đúng');
    await legacy.close();
  } finally { await browser.close(); }
}
run().catch(e=>{console.error(e);process.exitCode=1;});
