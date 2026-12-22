// ==========================================
// LESSON 31 - COMBINED API + UI E2E TEST
// ==========================================

const { test, expect } = require('@playwright/test');
const http = require('node:http');

let server;
let baseURL;
let employees;

test.beforeAll(async () => {
    employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV', salary: 50000, active: true },
        { id: 'EMP002', name: 'Sarah', department: 'QA', salary: 40000, active: true }
    ];

    server = http.createServer((req, res) => {
        const url = new URL(req.url, 'http://localhost');
        const path = url.pathname;

        const sendJSON = (statusCode, payload) => {
            res.writeHead(statusCode, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(payload));
        };

        const readBody = callback => {
            let body = '';
            req.on('data', chunk => { body += chunk; });
            req.on('end', () => callback(JSON.parse(body || '{}')));
        };

        // API: GET /api/employees
        if (req.method === 'GET' && path === '/api/employees') {
            return sendJSON(200, employees);
        }

        // API: POST /api/employees
        if (req.method === 'POST' && path === '/api/employees') {
            return readBody(newEmp => {
                employees.push(newEmp);
                return sendJSON(201, newEmp);
            });
        }

        // API: DELETE /api/employees/:id
        if (req.method === 'DELETE' && path.startsWith('/api/employees/')) {
            const id = path.split('/').pop();
            const index = employees.findIndex(e => e.id === id);
            if (index === -1) return sendJSON(404, { error: 'Not found' });
            const [removed] = employees.splice(index, 1);
            return sendJSON(200, { deleted: removed.id });
        }

        // UI: GET /
        if (req.method === 'GET' && path === '/') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            return res.end(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>API + UI Employee Portal</title>
                    <style>
                        body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
                        .container { max-width: 800px; margin: auto; background: white; padding: 24px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
                        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                        th { background: #2563eb; color: white; text-align: left; padding: 12px; }
                        td { padding: 12px; border-bottom: 1px solid #ddd; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h1>Employee Portal</h1>
                        <p>Total Employees: <strong id="totalCount">0</strong></p>
                        <table id="employeeTable">
                            <thead>
                                <tr><th>ID</th><th>Name</th><th>Department</th><th>Salary</th></tr>
                            </thead>
                            <tbody id="employeeRows"></tbody>
                        </table>
                    </div>
                    <script>
                        async function loadEmployees() {
                            const res = await fetch('/api/employees');
                            const data = await res.json();
                            const tbody = document.getElementById('employeeRows');
                            tbody.replaceChildren();
                            for (const emp of data) {
                                const tr = document.createElement('tr');
                                [emp.id, emp.name, emp.department, emp.salary].forEach(val => {
                                    const td = document.createElement('td');
                                    td.textContent = String(val);
                                    tr.appendChild(td);
                                });
                                tbody.appendChild(tr);
                            }
                            document.getElementById('totalCount').textContent = String(data.length);
                        }
                        loadEmployees();
                    </script>
                </body>
                </html>
            `);
        }

        return sendJSON(404, { error: 'Route not found' });
    });

    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    baseURL = `http://127.0.0.1:${port}`;
});

test.afterAll(async () => {
    await new Promise(resolve => server.close(resolve));
});

test('E2E_001 - Create via API, verify in UI, and delete via API', async ({ page, request }) => {
    const newEmployee = {
        id: 'EMP003',
        name: 'Jessica',
        department: 'HR',
        salary: 55000,
        active: true
    };

    // 1. Setup: Create employee via API
    await test.step('Create employee via POST API', async () => {
        const res = await request.post(`${baseURL}/api/employees`, { data: newEmployee });
        expect(res.status()).toBe(201);
        expect(await res.json()).toEqual(newEmployee);
        console.log('API Setup: Created', newEmployee.id);
    });

    // 2. Verify: Open UI and confirm the new employee is displayed
    await test.step('Verify new employee appears in UI table', async () => {
        await page.goto(baseURL);
        await expect(page.locator('#totalCount')).toHaveText('3');
        const rows = page.locator('#employeeTable tbody tr');
        await expect(rows).toHaveCount(3);
        await expect(rows.nth(2)).toContainText('EMP003');
        await expect(rows.nth(2)).toContainText('Jessica');
        console.log('UI Check: Verified EMP003 in browser table');
    });

    // 3. Teardown: Delete employee via API and confirm removal in UI
    await test.step('Delete employee via DELETE API and verify UI', async () => {
        const delRes = await request.delete(`${baseURL}/api/employees/EMP003`);
        expect(delRes.status()).toBe(200);
        expect(await delRes.json()).toEqual({ deleted: 'EMP003' });

        await page.reload();
        await expect(page.locator('#totalCount')).toHaveText('2');
        await expect(page.locator('#employeeTable tbody tr')).toHaveCount(2);
        console.log('API Teardown: Deleted EMP003 and confirmed UI reset');
    });

    console.log('E2E_001 - PASSED');
});