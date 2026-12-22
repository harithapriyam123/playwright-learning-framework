// ==========================================
// LESSON 39 - AUTHENTICATION STATE REUSE
// ==========================================

const { test, expect } = require('@playwright/test');
const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');

let server;
let baseURL;
const authFile = path.join('test-results', 'auth-state.json');

test.beforeAll(async () => {
    server = http.createServer((req, res) => {
        const url = new URL(req.url, 'http://localhost');

        // Login page sets an auth cookie and redirects to /dashboard
        if (url.pathname === '/login') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            return res.end(`
                <h1>Login Portal</h1>
                <button id="loginBtn" type="button">Sign In as Robert</button>
                <script>
                    document.getElementById('loginBtn').addEventListener('click', () => {
                        document.cookie = 'session=EMP001_TOKEN; path=/';
                        localStorage.setItem('userRole', 'QA Lead');
                        window.location.href = '/dashboard';
                    });
                </script>
            `);
        }

        // Protected dashboard checks for the session cookie
        if (url.pathname === '/dashboard') {
            const isAuthed = (req.headers.cookie || '').includes('session=EMP001_TOKEN');
            res.writeHead(200, { 'Content-Type': 'text/html' });
            if (!isAuthed) {
                return res.end('<h1 id="status">Unauthorized - Please Log In</h1>');
            }
            return res.end(`
                <h1 id="status">Welcome to Employee Dashboard</h1>
                <p id="role"></p>
                <script>
                    document.getElementById('role').textContent = localStorage.getItem('userRole') || 'Guest';
                </script>
            `);
        }

        res.writeHead(404);
        res.end('Not found');
    });

    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    baseURL = `http://127.0.0.1:${port}`;
});

test.afterAll(async () => {
    await new Promise(resolve => server.close(resolve));
    if (fs.existsSync(authFile)) {
        fs.unlinkSync(authFile);
    }
});

test.describe('Lesson 39 - StorageState Auth Reuse', () => {

    test('AUTH_001 - Log in once and save storageState JSON', async ({ page, context }) => {
        await page.goto(`${baseURL}/login`);
        await page.locator('#loginBtn').click();

        await expect(page.locator('#status')).toHaveText('Welcome to Employee Dashboard');
        await expect(page.locator('#role')).toHaveText('QA Lead');

        // Save cookies + localStorage to disk
        await context.storageState({ path: authFile });
        expect(fs.existsSync(authFile)).toBe(true);
        console.log('AUTH_001 - Saved auth state to:', authFile);
    });

    test('AUTH_002 - Reuse saved storageState to bypass login screen', async ({ browser }) => {
        // Create a brand new browser context pre-loaded with the saved cookies & localStorage
        const authedContext = await browser.newContext({ storageState: authFile });
        const page = await authedContext.newPage();

        await page.goto(`${baseURL}/dashboard`);
        await expect(page.locator('#status')).toHaveText('Welcome to Employee Dashboard');
        await expect(page.locator('#role')).toHaveText('QA Lead');

        await authedContext.close();
        console.log('AUTH_002 - Bypassed login using storageState - PASSED');
    });

});
