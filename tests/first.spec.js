
const { test, expect } = require('@playwright/test');

test('My First Playwright Test', async ({ page }) => {

    await page.goto('https://qaadminkeyloggers.pranathiss.com/kloggeradmin');

    await expect(page).toHaveTitle('Admin/Login');

});
