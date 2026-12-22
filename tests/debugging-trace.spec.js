// ==========================================
// LESSON 33 - TRACE VIEWER & SCREENSHOTS
// ==========================================

const { test, expect } = require('@playwright/test');
const path = require('node:path');

test.describe('Lesson 33 - Debugging & Artifacts', () => {

    test('DBG_001 - Capture full-page screenshot and trace', async ({ page }) => {
        await page.setContent(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Debug Portal</title>
                <style>
                    body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
                    .card { max-width: 600px; margin: auto; background: white; padding: 24px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
                    button { padding: 10px 18px; background: #2563eb; color: white; border: none; border-radius: 5px; cursor: pointer; }
                    #status { margin-top: 16px; font-weight: bold; color: #15803d; }
                </style>
            </head>
            <body>
                <div class="card">
                    <h1>Employee Portal</h1>
                    <p>Debugging & Artifact Verification</p>
                    <button id="verifyBtn" type="button">Verify System</button>
                    <p id="status">Pending</p>
                </div>
                <script>
                    document.getElementById('verifyBtn').addEventListener('click', () => {
                        document.getElementById('status').textContent = 'System Healthy';
                    });
                </script>
            </body>
            </html>
        `);

        await expect(page.locator('#status')).toHaveText('Pending');
        await page.locator('#verifyBtn').click();
        await expect(page.locator('#status')).toHaveText('System Healthy');

        // Save a full-page screenshot directly inside test-results/
        const screenshotPath = path.join('test-results', 'DBG_001_healthy.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log('Screenshot saved to:', screenshotPath);
        console.log('DBG_001 - PASSED');
    });

});