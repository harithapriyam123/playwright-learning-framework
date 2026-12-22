// ==========================================
// LESSON 28.2 - PLAYWRIGHT API TESTING (OBJECTS & JSON)
// ==========================================

const { test, expect } = require('@playwright/test');
const http = require('node:http');

let server;
let baseURL;
let employees;

test.beforeAll(async () => {
    employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV', salary: 50000, active: true },
        { id: 'EMP002', name: 'Sarah', department: 'QA', salary: 40000, active: true },
        { id: 'EMP003', name: 'David', department: 'HR', salary: 45000, active: false }
    ];

    server = http.createServer((req, res) => {
        const sendJSON = (statusCode, payload) => {
            res.writeHead(statusCode, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(payload));
        };

        const readBody = callback => {
            let body = '';
            req.on('data', chunk => { body += chunk; });
            req.on('end', () => {
                try {
                    callback(JSON.parse(body || '{}'));
                } catch {
                    sendJSON(400, { error: 'Invalid JSON payload' });
                }
            });
        };

        const url = new URL(req.url, 'http://localhost');
        const path = url.pathname;

        // GET /api/employees
        if (req.method === 'GET' && path === '/api/employees') {
            return sendJSON(200, { total: employees.length, data: employees });
        }

        // GET /api/employees/:id
        if (req.method === 'GET' && path.startsWith('/api/employees/')) {
            const id = path.split('/').pop();
            const emp = employees.find(e => e.id === id);
            if (!emp) return sendJSON(404, { error: `Employee not found: ${id}` });
            return sendJSON(200, emp);
        }

        // POST /api/employees
        if (req.method === 'POST' && path === '/api/employees') {
            return readBody(newEmp => {
                if (!newEmp.id || !newEmp.name) {
                    return sendJSON(400, { error: 'id and name are required' });
                }
                if (employees.some(e => e.id === newEmp.id)) {
                    return sendJSON(409, { error: `Duplicate employee ID: ${newEmp.id}` });
                }
                const record = {
                    id: newEmp.id,
                    name: newEmp.name,
                    department: newEmp.department ?? 'QA',
                    salary: Number(newEmp.salary ?? 30000),
                    active: Boolean(newEmp.active ?? true)
                };
                employees.push(record);
                return sendJSON(201, record);
            });
        }

        // PUT /api/employees/:id
        if (req.method === 'PUT' && path.startsWith('/api/employees/')) {
            const id = path.split('/').pop();
            const index = employees.findIndex(e => e.id === id);
            if (index === -1) return sendJSON(404, { error: `Employee not found: ${id}` });

            return readBody(updates => {
                employees[index] = { ...employees[index], ...updates, id };
                return sendJSON(200, employees[index]);
            });
        }

        // DELETE /api/employees/:id
        if (req.method === 'DELETE' && path.startsWith('/api/employees/')) {
            const id = path.split('/').pop();
            const index = employees.findIndex(e => e.id === id);
            if (index === -1) return sendJSON(404, { error: `Employee not found: ${id}` });

            const [removed] = employees.splice(index, 1);
            return sendJSON(200, { deleted: removed.id });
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

test('API_001 - GET all employees returns valid JSON object', async ({ request }) => {
    const response = await request.get(`${baseURL}/api/employees`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.total).toBe(3);
    expect(Array.isArray(body.data)).toBe(true);

    const requiredKeys = ['id', 'name', 'department', 'salary', 'active'];
    expect(body.data.every(emp => requiredKeys.every(k => Object.hasOwn(emp, k)))).toBe(true);
    console.log('API_001 - PASSED (total:', body.total + ')');
});

test('API_002 - GET single employee by ID', async ({ request }) => {
    const response = await request.get(`${baseURL}/api/employees/EMP002`);
    expect(response.status()).toBe(200);

    const employee = await response.json();
    expect(employee).toMatchObject({
        id: 'EMP002',
        name: 'Sarah',
        department: 'QA',
        salary: 40000
    });
    console.log('API_002 - PASSED:', employee);
});

test('API_003 - GET nonexistent employee returns 404', async ({ request }) => {
    const response = await request.get(`${baseURL}/api/employees/EMP999`);
    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body).toEqual({ error: 'Employee not found: EMP999' });
    console.log('API_003 - PASSED:', body);
});

test('API_004 - POST creates a new employee record', async ({ request }) => {
    const newEmployee = {
        id: 'EMP004',
        name: 'Jessica',
        department: 'FIN',
        salary: 55000,
        active: true
    };

    const response = await request.post(`${baseURL}/api/employees`, {
        data: newEmployee
    });
    expect(response.status()).toBe(201);

    const created = await response.json();
    expect(created).toEqual(newEmployee);

    const verify = await request.get(`${baseURL}/api/employees/EMP004`);
    expect(verify.status()).toBe(200);
    console.log('API_004 - PASSED:', created);
});

test('API_005 - POST duplicate employee ID returns 409', async ({ request }) => {
    const response = await request.post(`${baseURL}/api/employees`, {
        data: { id: 'EMP004', name: 'Duplicate' }
    });
    expect(response.status()).toBe(409);

    const body = await response.json();
    expect(body.error).toContain('Duplicate employee ID');
    console.log('API_005 - PASSED:', body);
});

test('API_006 - PUT updates existing employee properties', async ({ request }) => {
    const response = await request.put(`${baseURL}/api/employees/EMP002`, {
        data: { department: 'DEV', salary: 48000 }
    });
    expect(response.status()).toBe(200);

    const updated = await response.json();
    expect(updated).toMatchObject({
        id: 'EMP002',
        name: 'Sarah',
        department: 'DEV',
        salary: 48000
    });
    console.log('API_006 - PASSED:', updated);
});

test('API_007 - DELETE removes employee and confirms 404 on follow-up GET', async ({ request }) => {
    const delResponse = await request.delete(`${baseURL}/api/employees/EMP003`);
    expect(delResponse.status()).toBe(200);
    expect(await delResponse.json()).toEqual({ deleted: 'EMP003' });

    const checkResponse = await request.get(`${baseURL}/api/employees/EMP003`);
    expect(checkResponse.status()).toBe(404);
    console.log('API_007 - PASSED');
});