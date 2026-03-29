const puppeteer = require('puppeteer');

(async () => {

const browser = await puppeteer.launch({ headless: false, slowMo: 200 });

const page = await browser.newPage();

await page.goto('https://duckduckgo.com');

await new Promise(resolve => setTimeout(resolve, 3000));

await page.waitForSelector('input[name="q"]');

await page.type('input[name="q"]', 'the general ticket YouTube');

await new Promise(resolve => setTimeout(resolve, 3000));

await page.keyboard.press('Enter');

await new Promise(resolve => setTimeout(resolve, 5000));

await page.screenshot({
path: 'result.png',
fullPage: true
});

console.log("Screenshot saved!");

await new Promise(resolve => setTimeout(resolve, 5000));

await browser.close();

})();