// ==========================================
// LESSON 34 - VISUAL REGRESSION & SOFT ASSERTIONS
// ==========================================

const { test, expect } = require('@playwright/test');

test.describe('Lesson 34 - Visual Testing & Soft Assertions', () => {

    test('VIS_001 - Compare status card against baseline screenshot', async ({ page }) => {
        await page.setContent(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Status Card</title>
                <style>
                    body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 40px; }
                    .card {
                        width: 400px;
                        background: white;
                        padding: 24px;
                        border-radius: 10px;
                        border-left: 6px solid #16a34a;
                        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
                    }
                    h2 { margin: 0 0 8px 0; color: #0f172a; }
                    p { margin: 0; color: #475569; }
                </style>
            </head>
            <body>
                <div class="card" id="statusCard">
                    <h2>System Status: Healthy</h2>
                    <p>All employee services are running normally.</p>
                </div>
            </body>
            </html>
        `);

        const card = page.locator('#statusCard');
        await expect(card).toBeVisible();

        // First run with --update-snapshots creates the baseline image;
        // subsequent runs compare pixel-by-pixel against that baseline.
        await expect(card).toHaveScreenshot('status-card.png');
        console.log('VIS_001 - PASSED');
    });

    test('SOFT_001 - Validate multiple dashboard fields with soft assertions', async ({ page }) => {
        await page.setContent(`
            <!DOCTYPE html>
            <html>
            <head><title>Summary Dashboard</title></head>
            <body>
                <h1 id="pageTitle">Employee Summary</h1>
                <div id="totalCount">6</div>
                <div id="activeCount">4</div>
                <div id="department">DEV</div>
            </body>
            </html>
        `);

        // Soft assertions check EVERY field instead of stopping at the first mismatch
        await expect.soft(page.locator('#pageTitle')).toHaveText('Employee Summary');
        await expect.soft(page.locator('#totalCount')).toHaveText('6');
        await expect.soft(page.locator('#activeCount')).toHaveText('4');
        await expect.soft(page.locator('#department')).toHaveText('DEV');

        console.log('SOFT_001 - PASSED');
    });

});