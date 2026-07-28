const {test } = require('@playwright/test');

test.only('@Web Browser Context-Validating Error login', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());

    // CSS
    await page.locator("#username").fill("learning");

});