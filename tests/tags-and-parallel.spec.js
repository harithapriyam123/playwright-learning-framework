// ==========================================
// LESSON 35 - TAGS, ANNOTATIONS & PARALLEL
// ==========================================

const { test, expect } = require('@playwright/test');

// Run tests inside this describe block concurrently when workers > 1
test.describe.configure({ mode: 'parallel' });

test.describe('Lesson 35 - Tagging & Execution Control', () => {

    test('TAG_001 - Smoke login check', { tag: ['@smoke', '@ui'] }, async ({ page }) => {
        await page.setContent(`
            <h1>Employee Login</h1>
            <input id="user" value="robert.dev" />
            <button id="loginBtn" type="button">Login</button>
            <p id="msg"></p>
            <script>
                document.getElementById('loginBtn').addEventListener('click', () => {
                    document.getElementById('msg').textContent = 'Welcome ' + document.getElementById('user').value;
                });
            </script>
        `);

        await page.locator('#loginBtn').click();
        await expect(page.locator('#msg')).toHaveText('Welcome robert.dev');
        console.log('TAG_001 [@smoke] - PASSED');
    });

    test('TAG_002 - Regression search check', { tag: ['@regression', '@ui'] }, async ({ page }) => {
        await page.setContent(`
            <input id="search" placeholder="Search employee" />
            <ul id="list">
                <li>Robert - DEV</li>
                <li>Sarah - QA</li>
            </ul>
        `);

        await expect(page.locator('#list li')).toHaveCount(2);
        console.log('TAG_002 [@regression] - PASSED');
    });

    test('TAG_003 - Smoke health check', { tag: ['@smoke', '@api'] }, async () => {
        const status = { ok: true, service: 'employee-portal' };
        expect(status.ok).toBe(true);
        console.log('TAG_003 [@smoke] - PASSED');
    });

    test.skip('TAG_004 - Future feature (skipped cleanly)', async () => {
        // Skipped until feature is deployed — shows up as "skipped" in reports
        expect(true).toBe(false);
    });

});