
const { test, expect } = require('@playwright/test');

test('TC_001 - Verify application launch', async ({ page }) => {

    await page.goto(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );

    await expect(page).toHaveTitle('Admin/Login');

    console.log('Application launched successfully');

});


