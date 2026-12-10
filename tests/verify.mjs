import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const baseURL=process.env.BASE_URL||'http://127.0.0.1:3100';
const output=path.resolve('screenshots/qa'); fs.mkdirSync(output,{recursive:true});
const viewports=[['desktop-1920x1080',1920,1080],['reference-1619x934',1619,934],['desktop-1440x900',1440,900],['laptop-1280x800',1280,800],['tablet-1024x768',1024,768],['tablet-768x1024',768,1024],['mobile-430x932',430,932],['mobile-390x844',390,844],['mobile-375x812',375,812],['mobile-320x812',320,812]];
const assert=(value,message)=>{if(!value)throw new Error(message)};
const browser=await chromium.launch({channel:'chrome',headless:true}); const page=await browser.newPage(); const errors=[];
page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
await page.goto(baseURL,{waitUntil:'networkidle'}); await page.evaluate(()=>document.fonts.ready);
assert((await page.locator('h1').innerText()).includes('Turn Your Ideas Into Reality.'),'Homepage hero missing');
assert(await page.locator('.hp-stage').count()===1,'Learning panel missing'); assert(await page.locator('.hp-dark-main').count()===1,'Dark showcase missing'); assert(await page.locator('.hp-phone').count()===5,'Device composition incomplete');
await page.locator('.hp-tabs button').nth(1).click(); await page.waitForTimeout(150); assert((await page.locator('.hp-stage h3').innerText()).includes('Design and Model'),'Learning tabs failed');
await page.locator('.hp-audience-tabs button').nth(1).click(); await page.waitForTimeout(150); assert((await page.locator('.hp-audience-panel small').innerText()).includes('WORKING PROFESSIONALS'),'Audience tabs failed');
await page.locator('.hp-story-controls button').last().click(); assert((await page.locator('.hp-story-controls span').innerText())==='2 / 4','Carousel control failed');
for(const [name,width,height] of viewports){await page.setViewportSize({width,height});await page.waitForTimeout(100);const size=await page.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,innerWidth}));assert(size.scrollWidth<=size.innerWidth,`Horizontal overflow at ${name}`);await page.screenshot({path:path.join(output,`${name}.png`),fullPage:true})}
await page.setViewportSize({width:390,height:844});await page.locator('.hp-menu').click();assert(await page.locator('.hp-links').evaluate(el=>getComputedStyle(el).display)!=='none','Mobile menu failed');
const homeMarkup=await page.locator('main.hp').innerText();assert(!homeMarkup.includes('Edmingle'),'Reference brand leaked into homepage');assert(errors.length===0,`Console errors: ${errors.join('; ')}`);
await page.goto(`${baseURL}/workshop`,{waitUntil:'networkidle'});assert(await page.locator('main .announcement').count()===1,'Workshop route failed');
console.log(JSON.stringify({viewports:viewports.map(([name,width,height])=>({name,width,height})),screenshots:output,consoleErrors:errors},null,2)); await browser.close();
