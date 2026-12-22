// ==========================================
// LESSON 36 - NETWORK MOCKING & INTERCEPTION
// ==========================================

const { test, expect } = require('@playwright/test');

const htmlApp = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>Network Mocking Demo</title>
        <style>
            body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
            .card { max-width: 500px; margin: auto; background: white; padding: 24px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
            button { padding: 10px 16px; background: #2563eb; color: white; border: none; border-radius: 5px; cursor: pointer; }
            #error { color: #dc2626; font-weight: bold; margin-top: 12px; }
        </style>
    </head>
    <body>
        <div class="card">
            <h2>Employee Directory (API Driven)</h2>
            <button id="loadBtn" type="button">Load Employees</button>
            <ul id="employeeList"></ul>
            <p id="error"></p>
        </div>
        <script>
            document.getElementById('loadBtn').addEventListener('click', async () => {
                const list = document.getElementById('employeeList');
                const errorBox = document.getElementById('error');
                list.replaceChildren();
                errorBox.textContent = '';

                try {
                    const res = await fetch('https://mock.local/api/employees');
                    if (!res.ok) {
                        errorBox.textContent = 'Failed to load employees (Status: ' + res.status + ')';
                        return;
                    }
                    const data = await res.json();
                    for (const emp of data) {
                        const li = document.createElement('li');
                        li.textContent = emp.id + ' - ' + emp.name + ' (' + emp.department + ')';
                        list.appendChild(li);
                    }
                } catch {
                    errorBox.textContent = 'Network error occurred';
                }
            });
        </script>
    </body>
    </html>
`;

test.describe('Lesson 36 - Network Mocking with page.route()', () => {

    test('MOCK_001 - Fulfill API call with mocked employee JSON', async ({ page }) => {
        // Intercept the request before it ever leaves the browser
        await page.route('**/api/employees', async route => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    { id: 'MOCK01', name: 'Aarav', department: 'DEV' },
                    { id: 'MOCK02', name: 'Priya', department: 'QA' }
                ])
            });
        });

        await page.setContent(htmlApp);
        await page.locator('#loadBtn').click();

        const items = page.locator('#employeeList li');
        await expect(items).toHaveCount(2);
        await expect(items.nth(0)).toHaveText('MOCK01 - Aarav (DEV)');
        await expect(items.nth(1)).toHaveText('MOCK02 - Priya (QA)');
        console.log('MOCK_001 - PASSED');
    });

    test('MOCK_002 - Simulate 500 server error and verify UI error handling', async ({ page }) => {
        await page.route('**/api/employees', async route => {
            await route.fulfill({
                status: 500,
                contentType: 'application/json',
                body: JSON.stringify({ error: 'Internal Server Error' })
            });
        });

        await page.setContent(htmlApp);
        await page.locator('#loadBtn').click();

        await expect(page.locator('#error')).toHaveText('Failed to load employees (Status: 500)');
        await expect(page.locator('#employeeList li')).toHaveCount(0);
        console.log('MOCK_002 - PASSED');
    });

});