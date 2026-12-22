
const { test, expect } = require('@playwright/test');


// ==========================================
// FUN_001 - VERIFY BASIC REUSABLE FUNCTIONS
// ==========================================

test('FUN_001 - Verify basic reusable functions', async ({ page }) => {

    test.setTimeout(300000);


    // ======================================
    // REUSABLE FUNCTION 1 - LOAD APPLICATION
    // ======================================

    async function loadApplication() {

        await page.setContent(`
            <!DOCTYPE html>
            <html>
            <head>

                <title>Employee Registration Portal</title>

                <style>

                    * {
                        box-sizing: border-box;
                    }

                    body {
                        font-family: Arial, sans-serif;
                        background: #eef3f8;
                        padding: 24px;
                        margin: 0;
                        color: #24364b;
                    }

                    .container {
                        max-width: 1100px;
                        margin: auto;
                    }

                    h1 {
                        color: #244c80;
                    }

                    .panel {
                        background: white;
                        padding: 22px;
                        border-radius: 10px;
                        margin-bottom: 20px;
                    }

                    .summary {
                        display: grid;
                        grid-template-columns: repeat(4, 1fr);
                        gap: 15px;
                        margin-bottom: 20px;
                    }

                    .summary-card {
                        padding: 18px;
                        background: white;
                        border-radius: 8px;
                    }

                    .summary-card span {
                        display: block;
                        font-size: 25px;
                        margin-top: 10px;
                        font-weight: bold;
                        color: #244c80;
                    }

                    .form-grid {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 15px;
                    }

                    label {
                        display: block;
                        margin-bottom: 6px;
                        font-weight: bold;
                    }

                    input, select {
                        width: 100%;
                        padding: 10px;
                        border: 1px solid #cbd5e1;
                        border-radius: 5px;
                        font-size: 14px;
                    }

                    button {
                        padding: 11px 18px;
                        border: 0;
                        border-radius: 5px;
                        cursor: pointer;
                        margin-top: 15px;
                    }

                    #registerButton {
                        background: #244c80;
                        color: white;
                    }

                    #resetButton {
                        background: #e2e8f0;
                    }

                    #message {
                        padding: 10px;
                        font-weight: bold;
                        min-height: 35px;
                    }

                    .success {
                        color: #16805b;
                    }

                    .error {
                        color: #c62828;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                    }

                    th, td {
                        text-align: left;
                        padding: 12px;
                        border-bottom: 1px solid #e2e8f0;
                    }

                    th {
                        background: #244c80;
                        color: white;
                    }

                </style>

            </head>

            <body>

                <div class="container">

                    <h1>Employee Registration Portal</h1>

                    <div class="summary">

                        <div class="summary-card">
                            Total Employees
                            <span id="totalEmployees">0</span>
                        </div>

                        <div class="summary-card">
                            Active Employees
                            <span id="activeEmployees">0</span>
                        </div>

                        <div class="summary-card">
                            Inactive Employees
                            <span id="inactiveEmployees">0</span>
                        </div>

                        <div class="summary-card">
                            Monthly Payroll
                            <span id="monthlyPayroll">0</span>
                        </div>

                    </div>


                    <div class="panel">

                        <h2>Register Employee</h2>

                        <div class="form-grid">

                            <div>
                                <label for="employeeId">
                                    Employee ID
                                </label>
                                <input id="employeeId">
                            </div>

                            <div>
                                <label for="employeeName">
                                    Employee Name
                                </label>
                                <input id="employeeName">
                            </div>

                            <div>
                                <label for="email">Email</label>
                                <input id="email">
                            </div>

                            <div>
                                <label for="department">
                                    Department
                                </label>

                                <select id="department">
                                    <option value="">
                                        Select Department
                                    </option>
                                    <option value="HR">
                                        Human Resources
                                    </option>
                                    <option value="QA">
                                        Quality Assurance
                                    </option>
                                    <option value="DEV">
                                        Development
                                    </option>
                                    <option value="FIN">
                                        Finance
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label for="salary">
                                    Monthly Salary
                                </label>
                                <input id="salary" type="number">
                            </div>

                            <div>
                                <label for="status">Status</label>

                                <select id="status">
                                    <option value="Active">
                                        Active
                                    </option>
                                    <option value="Inactive">
                                        Inactive
                                    </option>
                                </select>
                            </div>

                        </div>

                        <button id="registerButton">
                            Register Employee
                        </button>

                        <button id="resetButton">
                            Reset Application
                        </button>

                        <div id="message" role="status"></div>

                    </div>


                    <div class="panel">

                        <h2>Registered Employees</h2>

                        <table id="employeeTable">

                            <thead>
                                <tr>
                                    <th>Employee ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>Salary</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody></tbody>

                        </table>

                    </div>

                </div>


                <script>

                    const employees = [];

                    function getValue(id) {

                        return document
                            .getElementById(id)
                            .value
                            .trim();
                    }


                    function showMessage(text, success) {

                        const message =
                            document.getElementById('message');

                        message.textContent = text;

                        message.className =
                            success ? 'success' : 'error';
                    }


                    function clearForm() {

                        document.getElementById('employeeId')
                            .value = '';

                        document.getElementById('employeeName')
                            .value = '';

                        document.getElementById('email')
                            .value = '';

                        document.getElementById('department')
                            .value = '';

                        document.getElementById('salary')
                            .value = '';

                        document.getElementById('status')
                            .value = 'Active';
                    }


                    function updateDashboard() {

                        const active = employees.filter(
                            employee =>
                                employee.status === 'Active'
                        ).length;

                        const payroll = employees.reduce(
                            (sum, employee) =>
                                sum + employee.salary,
                            0
                        );

                        document.getElementById('totalEmployees')
                            .textContent = employees.length;

                        document.getElementById('activeEmployees')
                            .textContent = active;

                        document.getElementById('inactiveEmployees')
                            .textContent = employees.length - active;

                        document.getElementById('monthlyPayroll')
                            .textContent = payroll;
                    }


                    function updateEmployeeTable() {

                        const tbody = document.querySelector(
                            '#employeeTable tbody'
                        );

                        tbody.replaceChildren();

                        for (const employee of employees) {

                            const row =
                                document.createElement('tr');

                            const values = [

                                employee.id,

                                employee.name,

                                employee.email,

                                employee.department,

                                employee.salary,

                                employee.status

                            ];

                            for (const value of values) {

                                const cell =
                                    document.createElement('td');

                                cell.textContent = value;

                                row.appendChild(cell);
                            }

                            tbody.appendChild(row);
                        }
                    }


                    function registerEmployee() {

                        const id = getValue('employeeId');

                        const name = getValue('employeeName');

                        const email = getValue('email');

                        const department =
                            getValue('department');

                        const salaryText = getValue('salary');

                        const salary = Number(salaryText);

                        const status = getValue('status');


                        if (!id) {

                            showMessage(
                                'Employee ID is required',
                                false
                            );

                            return;
                        }


                        if (
                            employees.some(
                                employee => employee.id === id
                            )
                        ) {

                            showMessage(
                                'Employee ID already exists',
                                false
                            );

                            return;
                        }


                        if (!name) {

                            showMessage(
                                'Employee name is required',
                                false
                            );

                            return;
                        }


                        const emailPattern =
                            /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;


                        if (!emailPattern.test(email)) {

                            showMessage(
                                'Invalid email address',
                                false
                            );

                            return;
                        }


                        if (!department) {

                            showMessage(
                                'Department is required',
                                false
                            );

                            return;
                        }


                        if (
                            !salaryText ||
                            !Number.isFinite(salary) ||
                            salary <= 0
                        ) {

                            showMessage(
                                'Salary must be greater than zero',
                                false
                            );

                            return;
                        }


                        employees.push({

                            id,

                            name,

                            email,

                            department,

                            salary,

                            status
                        });


                        updateEmployeeTable();

                        updateDashboard();

                        clearForm();

                        showMessage(
                            'Employee registered successfully',
                            true
                        );
                    }


                    document
                        .getElementById('registerButton')
                        .addEventListener(
                            'click',
                            registerEmployee
                        );


                    document
                        .getElementById('resetButton')
                        .addEventListener('click', () => {

                            employees.length = 0;

                            updateEmployeeTable();

                            updateDashboard();

                            clearForm();

                            showMessage(
                                'Application reset successfully',
                                true
                            );

                        });

                </script>

            </body>

            </html>
        `);

        console.log('Employee Registration Portal loaded');
    }



    // ======================================
    // REUSABLE FUNCTION 2 - FILL INPUT
    // ======================================

    async function fillField(label, value) {

        await page.getByLabel(label, {
            exact: true
        }).fill(String(value));
    }



    // ======================================
    // REUSABLE FUNCTION 3 - SELECT OPTION
    // ======================================

    async function selectOption(label, value) {

        await page.getByLabel(label, {
            exact: true
        }).selectOption(value);
    }



    // ======================================
    // REUSABLE FUNCTION 4 - CLICK BUTTON
    // ======================================

    async function clickButton(buttonName) {

        await page.getByRole('button', {
            name: buttonName,
            exact: true
        }).click();
    }



    // ======================================
    // REUSABLE FUNCTION 5 - VERIFY MESSAGE
    // ======================================

    async function verifyMessage(expectedMessage) {

        await expect(
            page.locator('#message')
        ).toHaveText(expectedMessage);

        console.log('Message:', expectedMessage);
    }



    // ======================================
    // REUSABLE FUNCTION 6 - FILL EMPLOYEE FORM
    // ======================================

    async function fillEmployeeForm(employee) {

        await fillField(
            'Employee ID',
            employee.id
        );

        await fillField(
            'Employee Name',
            employee.name
        );

        await fillField(
            'Email',
            employee.email
        );

        await selectOption(
            'Department',
            employee.department
        );

        await fillField(
            'Monthly Salary',
            employee.salary
        );

        await selectOption(
            'Status',
            employee.status
        );
    }



    // ======================================
    // REUSABLE FUNCTION 7 - REGISTER EMPLOYEE
    // ======================================

    async function registerEmployee(
        employee,
        expectedMessage
    ) {

        await fillEmployeeForm(employee);

        await clickButton('Register Employee');

        await verifyMessage(expectedMessage);
    }



    // ======================================
    // REUSABLE FUNCTION 8 - VERIFY DASHBOARD
    // ======================================

    async function verifyDashboard(
        total,
        active,
        inactive,
        payroll
    ) {

        await expect(
            page.locator('#totalEmployees')
        ).toHaveText(String(total));

        await expect(
            page.locator('#activeEmployees')
        ).toHaveText(String(active));

        await expect(
            page.locator('#inactiveEmployees')
        ).toHaveText(String(inactive));

        await expect(
            page.locator('#monthlyPayroll')
        ).toHaveText(String(payroll));

        console.log(
            'Dashboard:',
            {
                total,
                active,
                inactive,
                payroll
            }
        );
    }



    // ======================================
    // REUSABLE FUNCTION 9 - GET TABLE RECORDS
    // ======================================

    async function getEmployeeRecords() {

        const rows = page.locator(
            '#employeeTable tbody tr'
        );

        const records = [];

        const rowCount = await rows.count();

        for (let i = 0; i < rowCount; i++) {

            const cells = await rows
                .nth(i)
                .locator('td')
                .allTextContents();

            records.push({

                id: cells[0],

                name: cells[1],

                email: cells[2],

                department: cells[3],

                salary: Number(cells[4]),

                status: cells[5]
            });
        }

        return records;
    }



    // ======================================
    // REUSABLE FUNCTION 10 - VERIFY ROW COUNT
    // ======================================

    async function verifyEmployeeCount(expectedCount) {

        await expect(

            page.locator('#employeeTable tbody tr')

        ).toHaveCount(expectedCount);
    }



    // ======================================
    // REUSABLE FUNCTION 11 - VERIFY FORM RESET
    // ======================================

    async function verifyEmptyForm() {

        await expect(
            page.getByLabel('Employee ID', {
                exact: true
            })
        ).toHaveValue('');

        await expect(
            page.getByLabel('Employee Name', {
                exact: true
            })
        ).toHaveValue('');

        await expect(
            page.getByLabel('Email', {
                exact: true
            })
        ).toHaveValue('');

        await expect(
            page.getByLabel('Department', {
                exact: true
            })
        ).toHaveValue('');

        await expect(
            page.getByLabel('Monthly Salary', {
                exact: true
            })
        ).toHaveValue('');

        await expect(
            page.getByLabel('Status', {
                exact: true
            })
        ).toHaveValue('Active');
    }



    // ======================================
    // REUSABLE FUNCTION 12 - RESET APPLICATION
    // ======================================

    async function resetApplication() {

        await clickButton('Reset Application');

        await verifyMessage(
            'Application reset successfully'
        );

        await verifyDashboard(0, 0, 0, 0);

        await verifyEmployeeCount(0);

        await verifyEmptyForm();
    }



    // ======================================
    // TEST DATA
    // ======================================

    const employees = [

        {
            id: 'EMP001',
            name: 'Robert James',
            email: 'robert@example.com',
            department: 'DEV',
            salary: 50000,
            status: 'Active'
        },

        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            email: 'sarah@example.com',
            department: 'QA',
            salary: 40000,
            status: 'Active'
        },

        {
            id: 'EMP003',
            name: 'David Smith',
            email: 'david@example.com',
            department: 'HR',
            salary: 45000,
            status: 'Inactive'
        },

        {
            id: 'EMP004',
            name: 'James Martin',
            email: 'james@example.com',
            department: 'DEV',
            salary: 60000,
            status: 'Active'
        }

    ];

    const successMessage =
        'Employee registered successfully';

    let completedScenarios = 0;

    let successfulRegistrations = 0;

    let rejectedRegistrations = 0;



    // ======================================
    // SC_001 - VERIFY PAGE ELEMENTS
    // ======================================

    await test.step('SC_001 - Verify registration page', async () => {

        await loadApplication();

        await expect(

            page.getByRole('heading', {
                name: 'Employee Registration Portal'
            })

        ).toBeVisible();


        for (const label of [

            'Employee ID',

            'Employee Name',

            'Email',

            'Department',

            'Monthly Salary',

            'Status'

        ]) {

            await expect(

                page.getByLabel(label, {
                    exact: true
                })

            ).toBeVisible();
        }


        await expect(

            page.getByRole('button', {
                name: 'Register Employee',
                exact: true
            })

        ).toBeVisible();


        await expect(

            page.getByRole('button', {
                name: 'Reset Application',
                exact: true
            })

        ).toBeVisible();


        await verifyDashboard(0, 0, 0, 0);

        await verifyEmployeeCount(0);

        completedScenarios++;

        console.log('SC_001 - PASSED');
    });



    // ======================================
    // SC_002 TO SC_004 - VALID REGISTRATIONS
    // ======================================

    const expectedDashboards = [

        [1, 1, 0, 50000],

        [2, 2, 0, 90000],

        [3, 2, 1, 135000]

    ];


    for (let i = 0; i < 3; i++) {

        const employee = employees[i];

        const scenarioId =
            'SC_' + String(i + 2).padStart(3, '0');

        await test.step(

            scenarioId + ' - Register ' + employee.name,

            async () => {

                await registerEmployee(
                    employee,
                    successMessage
                );

                await verifyEmployeeCount(i + 1);

                await verifyDashboard(
                    ...expectedDashboards[i]
                );

                await verifyEmptyForm();

                successfulRegistrations++;

                completedScenarios++;

                console.log(
                    scenarioId,
                    '- PASSED'
                );
            }
        );
    }



    // ======================================
    // SC_005 TO SC_010 - INVALID REGISTRATIONS
    // ======================================

    const invalidScenarios = [

        {
            id: 'SC_005',
            description: 'Duplicate employee ID',
            changes: {
                id: 'EMP001'
            },
            expected:
                'Employee ID already exists'
        },

        {
            id: 'SC_006',
            description: 'Missing employee ID',
            changes: {
                id: ''
            },
            expected:
                'Employee ID is required'
        },

        {
            id: 'SC_007',
            description: 'Missing employee name',
            changes: {
                name: ''
            },
            expected:
                'Employee name is required'
        },

        {
            id: 'SC_008',
            description: 'Invalid email address',
            changes: {
                email: 'invalid-email'
            },
            expected:
                'Invalid email address'
        },

        {
            id: 'SC_009',
            description: 'Missing department',
            changes: {
                department: ''
            },
            expected:
                'Department is required'
        },

        {
            id: 'SC_010',
            description: 'Zero salary',
            changes: {
                salary: 0
            },
            expected:
                'Salary must be greater than zero'
        }

    ];


    for (const scenario of invalidScenarios) {

        await test.step(

            scenario.id + ' - ' + scenario.description,

            async () => {

                const invalidEmployee = {

                    ...employees[3],

                    ...scenario.changes

                };


                const recordsBefore =
                    await getEmployeeRecords();


                await registerEmployee(

                    invalidEmployee,

                    scenario.expected
                );


                // Rejected registrations must not
                // modify existing employee records.

                await verifyEmployeeCount(3);

                await verifyDashboard(
                    3,
                    2,
                    1,
                    135000
                );


                const recordsAfter =
                    await getEmployeeRecords();


                expect(recordsAfter).toEqual(
                    recordsBefore
                );


                rejectedRegistrations++;

                completedScenarios++;

                console.log(
                    scenario.id,
                    '- PASSED'
                );
            }
        );
    }



    // ======================================
    // SC_011 - REGISTER FINAL VALID EMPLOYEE
    // ======================================

    await test.step('SC_011 - Register James Martin', async () => {

        await registerEmployee(

            employees[3],

            successMessage
        );


        await verifyEmployeeCount(4);

        await verifyDashboard(

            4,

            3,

            1,

            195000
        );

        await verifyEmptyForm();

        successfulRegistrations++;

        completedScenarios++;

        console.log('SC_011 - PASSED');
    });



    // ======================================
    // SC_012 - VERIFY ALL TABLE RECORDS
    // ======================================

    await test.step('SC_012 - Verify employee records', async () => {

        const actualEmployees =
            await getEmployeeRecords();


        expect(actualEmployees).toEqual(employees);

        expect(actualEmployees.length).toBe(4);


        const employeeIds = actualEmployees.map(

            employee => employee.id
        );


        expect(

            new Set(employeeIds).size

        ).toBe(4);


        for (const employee of actualEmployees) {

            console.log(

                employee.id,

                '|', employee.name,

                '|', employee.department,

                '| Salary:', employee.salary,

                '|', employee.status
            );
        }

        completedScenarios++;

        console.log('SC_012 - PASSED');
    });



    // ======================================
    // SC_013 - VERIFY EMPLOYEE SUMMARY
    // ======================================

    await test.step('SC_013 - Verify employee summary', async () => {

        const records = await getEmployeeRecords();


        const active = records.filter(

            employee => employee.status === 'Active'

        );


        const inactive = records.filter(

            employee => employee.status === 'Inactive'

        );


        const payroll = records.reduce(

            (sum, employee) => sum + employee.salary,

            0

        );


        const activePayroll = active.reduce(

            (sum, employee) => sum + employee.salary,

            0

        );


        const annualPayroll = payroll * 12;


        expect(records.length).toBe(4);

        expect(active.length).toBe(3);

        expect(inactive.length).toBe(1);

        expect(payroll).toBe(195000);

        expect(activePayroll).toBe(150000);

        expect(annualPayroll).toBe(2340000);


        await verifyDashboard(

            records.length,

            active.length,

            inactive.length,

            payroll
        );


        console.log('Total Payroll:', payroll);

        console.log('Active Payroll:', activePayroll);

        console.log('Annual Payroll:', annualPayroll);

        completedScenarios++;

        console.log('SC_013 - PASSED');
    });



    // ======================================
    // SC_014 - RESET APPLICATION
    // ======================================

    await test.step('SC_014 - Reset application', async () => {

        await resetApplication();

        expect(

            await getEmployeeRecords()

        ).toEqual([]);

        completedScenarios++;

        console.log('SC_014 - PASSED');
    });



    // ======================================
    // FINAL VALIDATION
    // ======================================

    expect(completedScenarios).toBe(14);

    expect(successfulRegistrations).toBe(4);

    expect(rejectedRegistrations).toBe(6);


    console.log('\n==============================');

    console.log('FUN_001 - VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Reusable Functions Implemented: 12');

    console.log('Total Scenarios:', completedScenarios);

    console.log('Successful Registrations:', successfulRegistrations);

    console.log('Expected Rejected Registrations:', rejectedRegistrations);

    console.log('Employee Records Validation: PASS');

    console.log('Duplicate Employee Validation: PASS');

    console.log('Mandatory Field Validation: PASS');

    console.log('Email Validation: PASS');

    console.log('Salary Validation: PASS');

    console.log('Dashboard Validation: PASS');

    console.log('Form Reset Validation: PASS');

    console.log('Application Reset Validation: PASS');

    console.log('Data Integrity Validation: PASS');

    console.log('Final Employee Count: 0');

    console.log('Final Monthly Payroll: 0');

    console.log('==============================');

    console.log('FUN_001 - PASSED');

    console.log('==============================');

});



// ==========================================
// FUN_002 - PARAMETERIZED LOGIN FUNCTIONS
// ==========================================

test('FUN_002 - Verify parameterized reusable login functions', async ({ page }) => {

    test.setTimeout(300000);


    // ======================================
    // REUSABLE FUNCTION 1 - LOAD APPLICATION
    // ======================================

    async function loadLoginApplication() {

        await page.setContent(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Employee Management Portal</title>
                <style>
                    * {
                        box-sizing: border-box;
                    }

                    body {
                        font-family: Arial, sans-serif;
                        background: #eef3f8;
                        color: #24364b;
                        padding: 30px;
                    }

                    .container {
                        max-width: 800px;
                        margin: auto;
                    }

                    .panel {
                        background: white;
                        padding: 25px;
                        border-radius: 10px;
                        margin-bottom: 20px;
                    }

                    h1 {
                        color: #244c80;
                    }

                    label {
                        display: block;
                        margin: 12px 0 6px;
                        font-weight: bold;
                    }

                    input:not([type="checkbox"]) {
                        width: 100%;
                        padding: 12px;
                        border: 1px solid #cbd5e1;
                        border-radius: 5px;
                    }

                    button {
                        padding: 10px 18px;
                        margin-top: 12px;
                        border: 0;
                        border-radius: 5px;
                        background: #244c80;
                        color: white;
                        cursor: pointer;
                    }

                    #message {
                        padding: 12px;
                        min-height: 35px;
                        font-weight: bold;
                    }

                    .success {
                        color: #16805b;
                    }

                    .error {
                        color: #c62828;
                    }

                    .module {
                        padding: 12px;
                        border: 1px solid #e2e8f0;
                        margin: 8px 0;
                        border-radius: 5px;
                    }

                    [hidden] {
                        display: none !important;
                    }

                    .allowed {
                        color: #16805b;
                    }

                    .restricted {
                        color: #c62828;
                    }
                </style>
            </head>

            <body>

                <div class="container">

                    <h1>Employee Management Portal</h1>

                    <section id="loginPanel" class="panel">

                        <h2>Login to your account</h2>

                        <label for="username">
                            Username
                        </label>

                        <input id="username">

                        <label for="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                        >

                        <button id="togglePassword">
                            Show Password
                        </button>

                        <label for="rememberMe">
                            <input
                                id="rememberMe"
                                type="checkbox"
                            >
                            Remember Me
                        </label>

                        <button id="loginButton">
                            Login
                        </button>

                    </section>

                    <section
                        id="dashboard"
                        class="panel"
                        hidden
                    >

                        <h2>Employee Dashboard</h2>

                        <p>
                            Username:
                            <strong id="sessionUsername"></strong>
                        </p>

                        <p>
                            Role:
                            <strong id="sessionRole"></strong>
                        </p>

                        <p>
                            Session:
                            <strong id="sessionStatus"></strong>
                        </p>

                        <p>
                            Remember Me:
                            <strong id="sessionRemember"></strong>
                        </p>

                        <h3>Module Permissions</h3>

                        <div id="modules"></div>

                        <button id="logoutButton">
                            Logout
                        </button>

                    </section>

                    <div id="message" role="status"></div>

                    <button id="resetButton">
                        Reset Application
                    </button>

                </div>

                <script>

                    const users = {

                        Admin: {
                            password: 'Admin@123',
                            role: 'Administrator',
                            modules: [
                                'Employees',
                                'Payroll',
                                'Leave',
                                'Reports',
                                'Settings'
                            ]
                        },

                        HRManager: {
                            password: 'HR@123',
                            role: 'HR Manager',
                            modules: [
                                'Employees',
                                'Payroll',
                                'Leave',
                                'Reports'
                            ]
                        },

                        Manager: {
                            password: 'Manager@123',
                            role: 'Manager',
                            modules: [
                                'Employees',
                                'Leave',
                                'Reports'
                            ]
                        },

                        Employee: {
                            password: 'Emp@123',
                            role: 'Employee',
                            modules: ['Leave']
                        }

                    };

                    const allModules = [
                        'Employees',
                        'Payroll',
                        'Leave',
                        'Reports',
                        'Settings'
                    ];

                    let session = null;

                    let rememberedUsername = '';

                    function element(id) {

                        return document.getElementById(id);

                    }

                    function showMessage(text, success) {

                        element('message').textContent = text;

                        element('message').className =
                            success ? 'success' : 'error';
                    }

                    function renderPermissions(allowedModules) {

                        const container = element('modules');

                        container.replaceChildren();

                        for (const module of allModules) {

                            const allowed =
                                allowedModules.includes(module);

                            const row =
                                document.createElement('div');

                            row.className = 'module';

                            row.dataset.module = module;

                            const name =
                                document.createElement('span');

                            name.className = 'module-name';

                            name.textContent = module;

                            const permission =
                                document.createElement('span');

                            permission.className =
                                allowed ? 'allowed' : 'restricted';

                            permission.textContent =
                                allowed ? 'Allowed' : 'Restricted';

                            row.append(
                                name,
                                document.createTextNode(' : '),
                                permission
                            );

                            container.appendChild(row);
                        }
                    }

                    function clearSession() {

                        session = null;

                        element('sessionUsername').textContent = '';

                        element('sessionRole').textContent = '';

                        element('sessionStatus').textContent = '';

                        element('sessionRemember').textContent = '';

                        element('modules').replaceChildren();
                    }

                    function restorePasswordMask() {

                        element('password').type = 'password';

                        element('togglePassword').textContent =
                            'Show Password';
                    }

                    function login() {

                        const username =
                            element('username').value.trim();

                        const password =
                            element('password').value;

                        const remember =
                            element('rememberMe').checked;

                        if (!username) {

                            showMessage(
                                'Username is required',
                                false
                            );

                            return;
                        }

                        if (!password.trim()) {

                            showMessage(
                                'Password is required',
                                false
                            );

                            return;
                        }

                        if (
                            !Object.hasOwn(users, username) ||
                            users[username].password !== password
                        ) {

                            showMessage(
                                'Invalid username or password',
                                false
                            );

                            return;
                        }

                        const user = users[username];

                        session = {
                            username,
                            role: user.role,
                            remember
                        };

                        rememberedUsername =
                            remember ? username : '';

                        element('sessionUsername').textContent =
                            session.username;

                        element('sessionRole').textContent =
                            session.role;

                        element('sessionStatus').textContent =
                            'Authenticated';

                        element('sessionRemember').textContent =
                            remember ? 'Enabled' : 'Disabled';

                        renderPermissions(user.modules);

                        element('password').value = '';

                        restorePasswordMask();

                        element('loginPanel').hidden = true;

                        element('dashboard').hidden = false;

                        showMessage(
                            'Login successful',
                            true
                        );
                    }

                    function logout() {

                        clearSession();

                        element('dashboard').hidden = true;

                        element('loginPanel').hidden = false;

                        element('username').value =
                            rememberedUsername;

                        element('password').value = '';

                        element('rememberMe').checked =
                            rememberedUsername !== '';

                        restorePasswordMask();

                        showMessage(
                            'Logout successful',
                            true
                        );
                    }

                    function resetApplication() {

                        rememberedUsername = '';

                        clearSession();

                        element('dashboard').hidden = true;

                        element('loginPanel').hidden = false;

                        element('username').value = '';

                        element('password').value = '';

                        element('rememberMe').checked = false;

                        restorePasswordMask();

                        showMessage(
                            'Application reset successfully',
                            true
                        );
                    }

                    element('togglePassword')
                        .addEventListener('click', () => {

                            const password =
                                element('password');

                            const masked =
                                password.type === 'password';

                            password.type =
                                masked ? 'text' : 'password';

                            element('togglePassword').textContent =
                                masked
                                    ? 'Hide Password'
                                    : 'Show Password';
                        });

                    element('loginButton')
                        .addEventListener('click', login);

                    element('logoutButton')
                        .addEventListener('click', logout);

                    element('resetButton')
                        .addEventListener(
                            'click',
                            resetApplication
                        );

                </script>

            </body>
            </html>
        `);

        console.log('Employee Management Portal loaded');
    }


    // ======================================
    // REUSABLE FUNCTION 2 - FILL CREDENTIALS
    // ======================================

    async function fillCredentials(username, password) {

        await page.getByLabel('Username', {
            exact: true
        }).fill(username);

        await page.getByLabel('Password', {
            exact: true
        }).fill(password);
    }


    // ======================================
    // REUSABLE FUNCTION 3 - REMEMBER ME
    // ======================================

    async function setRememberMe(remember = false) {

        await page.getByLabel('Remember Me', {
            exact: true
        }).setChecked(remember);
    }


    // ======================================
    // REUSABLE FUNCTION 4 - CLICK BUTTON
    // ======================================

    async function clickButton(buttonName) {

        await page.getByRole('button', {
            name: buttonName,
            exact: true
        }).click();
    }


    // ======================================
    // REUSABLE FUNCTION 5 - VERIFY MESSAGE
    // ======================================

    async function verifyMessage(expectedMessage) {

        await expect(
            page.locator('#message')
        ).toHaveText(expectedMessage);

        console.log('Message:', expectedMessage);
    }


    // ======================================
    // REUSABLE FUNCTION 6 - LOGIN
    // ======================================

    async function login(
        username,
        password,
        remember = false
    ) {

        await fillCredentials(username, password);

        await setRememberMe(remember);

        await clickButton('Login');
    }


    // ======================================
    // REUSABLE FUNCTION 7 - GET SESSION
    // ======================================

    async function getSessionDetails() {

        const [
            username,
            role,
            status,
            remember
        ] = await Promise.all([

            page.locator('#sessionUsername').textContent(),

            page.locator('#sessionRole').textContent(),

            page.locator('#sessionStatus').textContent(),

            page.locator('#sessionRemember').textContent()

        ]);

        return {
            username,
            role,
            status,
            remember
        };
    }


    // ======================================
    // REUSABLE FUNCTION 8 - VERIFY PERMISSIONS
    // ======================================

    const allModules = [
        'Employees',
        'Payroll',
        'Leave',
        'Reports',
        'Settings'
    ];

    let permissionChecks = 0;

    let allowedChecks = 0;

    let restrictedChecks = 0;

    async function verifyPermissions(allowedModules) {

        for (const module of allModules) {

            const allowed =
                allowedModules.includes(module);

            const row = page.locator(
                '[data-module="' + module + '"]'
            );

            await expect(row).toBeVisible();

            await expect(
                row.locator('.module-name')
            ).toHaveText(module);

            await expect(
                row.locator(
                    allowed ? '.allowed' : '.restricted'
                )
            ).toHaveText(
                allowed ? 'Allowed' : 'Restricted'
            );

            permissionChecks++;

            if (allowed) {

                allowedChecks++;

            } else {

                restrictedChecks++;
            }

            console.log(
                'Module:', module,
                '| Access:',
                allowed ? 'Allowed' : 'Restricted',
                '| PASS'
            );
        }
    }


    // ======================================
    // REUSABLE FUNCTION 9 - VERIFY SESSION
    // ======================================

    async function verifyAuthenticatedSession(
        account,
        remember = false
    ) {

        await expect(
            page.locator('#dashboard')
        ).toBeVisible();

        await expect(
            page.locator('#loginPanel')
        ).toBeHidden();

        const session =
            await getSessionDetails();

        expect(session).toEqual({

            username: account.username,

            role: account.role,

            status: 'Authenticated',

            remember: remember
                ? 'Enabled'
                : 'Disabled'

        });

        console.log('Session:', session);

        await verifyPermissions(
            account.modules
        );

        return session;
    }


    // ======================================
    // REUSABLE FUNCTION 10 - LOGOUT
    // ======================================

    async function logout(
        expectedUsername = ''
    ) {

        await clickButton('Logout');

        await verifyMessage('Logout successful');

        await expect(
            page.locator('#dashboard')
        ).toBeHidden();

        await expect(
            page.locator('#loginPanel')
        ).toBeVisible();

        await expect(
            page.locator('#username')
        ).toHaveValue(expectedUsername);

        await expect(
            page.locator('#password')
        ).toHaveValue('');

        await expect(
            page.locator('#password')
        ).toHaveAttribute('type', 'password');

        expect(
            await getSessionDetails()
        ).toEqual({

            username: '',

            role: '',

            status: '',

            remember: ''

        });

        await expect(
            page.locator('#modules .module')
        ).toHaveCount(0);
    }


    // ======================================
    // REUSABLE FUNCTION 11 - REJECTED LOGIN
    // ======================================

    async function verifyRejectedLogin(
        username,
        password,
        expectedMessage
    ) {

        await login(username, password);

        await verifyMessage(expectedMessage);

        await expect(
            page.locator('#loginPanel')
        ).toBeVisible();

        await expect(
            page.locator('#dashboard')
        ).toBeHidden();

        expect(
            await getSessionDetails()
        ).toEqual({

            username: '',

            role: '',

            status: '',

            remember: ''

        });

        await expect(
            page.locator('#modules .module')
        ).toHaveCount(0);
    }


    // ======================================
    // REUSABLE FUNCTION 12 - RESET APPLICATION
    // ======================================

    async function resetApplication() {

        await clickButton('Reset Application');

        await verifyMessage(
            'Application reset successfully'
        );

        await expect(
            page.locator('#loginPanel')
        ).toBeVisible();

        await expect(
            page.locator('#dashboard')
        ).toBeHidden();

        await expect(
            page.locator('#username')
        ).toHaveValue('');

        await expect(
            page.locator('#password')
        ).toHaveValue('');

        await expect(
            page.locator('#rememberMe')
        ).not.toBeChecked();

        await expect(
            page.locator('#password')
        ).toHaveAttribute('type', 'password');

        expect(
            await getSessionDetails()
        ).toEqual({

            username: '',

            role: '',

            status: '',

            remember: ''

        });

        await expect(
            page.locator('#modules .module')
        ).toHaveCount(0);
    }


    // ======================================
    // TEST DATA
    // ======================================

    const accounts = [

        {
            username: 'Admin',
            password: 'Admin@123',
            role: 'Administrator',
            modules: [
                'Employees',
                'Payroll',
                'Leave',
                'Reports',
                'Settings'
            ]
        },

        {
            username: 'HRManager',
            password: 'HR@123',
            role: 'HR Manager',
            modules: [
                'Employees',
                'Payroll',
                'Leave',
                'Reports'
            ]
        },

        {
            username: 'Manager',
            password: 'Manager@123',
            role: 'Manager',
            modules: [
                'Employees',
                'Leave',
                'Reports'
            ]
        },

        {
            username: 'Employee',
            password: 'Emp@123',
            role: 'Employee',
            modules: ['Leave']
        }

    ];

    let completedScenarios = 0;

    let successfulLogins = 0;

    let rejectedLogins = 0;

    let successfulLogouts = 0;


    // ======================================
    // SC_001 - VERIFY LOGIN PAGE
    // ======================================

    await test.step('SC_001 - Verify login page elements', async () => {

        await loadLoginApplication();

        await expect(
            page.getByRole('heading', {
                name: 'Employee Management Portal',
                exact: true
            })
        ).toBeVisible();

        for (const label of [
            'Username',
            'Password',
            'Remember Me'
        ]) {

            await expect(
                page.getByLabel(label, {
                    exact: true
                })
            ).toBeVisible();
        }

        await expect(
            page.getByRole('button', {
                name: 'Login',
                exact: true
            })
        ).toBeVisible();

        await expect(
            page.locator('#password')
        ).toHaveAttribute('type', 'password');

        await expect(
            page.locator('#rememberMe')
        ).not.toBeChecked();

        await expect(
            page.locator('#dashboard')
        ).toBeHidden();

        completedScenarios++;

        console.log('SC_001 - PASSED');
    });


    // ======================================
    // SC_002 TO SC_005 - VALID LOGINS
    // ======================================

    for (const [index, account] of accounts.entries()) {

        const scenarioId =
            'SC_' + String(index + 2).padStart(3, '0');

        await test.step(

            scenarioId + ' - Login as ' + account.role,

            async () => {

                await login(
                    account.username,
                    account.password
                );

                await verifyMessage('Login successful');

                const session =
                    await verifyAuthenticatedSession(account);

                expect(session.username).toBe(
                    account.username
                );

                successfulLogins++;

                await logout();

                successfulLogouts++;

                completedScenarios++;

                console.log(scenarioId, '- PASSED');
            }
        );
    }


    // ======================================
    // SC_006 TO SC_013 - INVALID LOGINS
    // ======================================

    const invalidScenarios = [

        {
            id: 'SC_006',
            description: 'Invalid username',
            username: 'Unknown',
            password: 'Admin@123',
            expected: 'Invalid username or password'
        },

        {
            id: 'SC_007',
            description: 'Invalid password',
            username: 'Admin',
            password: 'WrongPassword',
            expected: 'Invalid username or password'
        },

        {
            id: 'SC_008',
            description: 'Empty username',
            username: '',
            password: 'Admin@123',
            expected: 'Username is required'
        },

        {
            id: 'SC_009',
            description: 'Empty password',
            username: 'Admin',
            password: '',
            expected: 'Password is required'
        },

        {
            id: 'SC_010',
            description: 'Both credentials empty',
            username: '',
            password: '',
            expected: 'Username is required'
        },

        {
            id: 'SC_011',
            description: 'Incorrect username case',
            username: 'admin',
            password: 'Admin@123',
            expected: 'Invalid username or password'
        },

        {
            id: 'SC_012',
            description: 'Whitespace username',
            username: '   ',
            password: 'Admin@123',
            expected: 'Username is required'
        },

        {
            id: 'SC_013',
            description: 'Whitespace password',
            username: 'Admin',
            password: '   ',
            expected: 'Password is required'
        }

    ];

    for (const scenario of invalidScenarios) {

        await test.step(

            scenario.id + ' - ' + scenario.description,

            async () => {

                await verifyRejectedLogin(

                    scenario.username,

                    scenario.password,

                    scenario.expected
                );

                rejectedLogins++;

                completedScenarios++;

                console.log(scenario.id, '- PASSED');
            }
        );
    }


    // ======================================
    // SC_014 - REMEMBER ME ENABLED
    // ======================================

    await test.step('SC_014 - Remember Me enabled', async () => {

        const account = accounts[0];

        await login(

            account.username,

            account.password,

            true
        );

        await verifyMessage('Login successful');

        await verifyAuthenticatedSession(
            account,
            true
        );

        successfulLogins++;

        await logout(account.username);

        successfulLogouts++;

        await expect(
            page.locator('#rememberMe')
        ).toBeChecked();

        await expect(
            page.locator('#username')
        ).toHaveValue('Admin');

        await expect(
            page.locator('#password')
        ).toHaveValue('');

        completedScenarios++;

        console.log('SC_014 - PASSED');
    });


    // ======================================
    // SC_015 - REMEMBER ME DISABLED
    // ======================================

    await test.step('SC_015 - Remember Me disabled', async () => {

        const account = accounts[1];

        await login(

            account.username,

            account.password,

            false
        );

        await verifyMessage('Login successful');

        await verifyAuthenticatedSession(
            account,
            false
        );

        successfulLogins++;

        await logout();

        successfulLogouts++;

        await expect(
            page.locator('#rememberMe')
        ).not.toBeChecked();

        await expect(
            page.locator('#username')
        ).toHaveValue('');

        completedScenarios++;

        console.log('SC_015 - PASSED');
    });


    // ======================================
    // SC_016 - PASSWORD VISIBILITY
    // ======================================

    await test.step('SC_016 - Password visibility', async () => {

        await fillCredentials(
            'Admin',
            'Admin@123'
        );

        await expect(
            page.locator('#password')
        ).toHaveAttribute('type', 'password');

        await clickButton('Show Password');

        await expect(
            page.locator('#password')
        ).toHaveAttribute('type', 'text');

        await expect(
            page.locator('#password')
        ).toHaveValue('Admin@123');

        await clickButton('Hide Password');

        await expect(
            page.locator('#password')
        ).toHaveAttribute('type', 'password');

        await expect(
            page.locator('#password')
        ).toHaveValue('Admin@123');

        completedScenarios++;

        console.log('SC_016 - PASSED');
    });


    // ======================================
    // SC_017 - RECOVERY AFTER INVALID LOGIN
    // ======================================

    await test.step('SC_017 - Login recovery', async () => {

        await verifyRejectedLogin(

            'Employee',

            'IncorrectPassword',

            'Invalid username or password'
        );

        rejectedLogins++;

        const account = accounts[3];

        // Reuse the same login function
        // with valid credentials.

        await login(
            account.username,
            account.password
        );

        await verifyMessage('Login successful');

        await verifyAuthenticatedSession(account);

        successfulLogins++;

        await logout();

        successfulLogouts++;

        completedScenarios++;

        console.log('SC_017 - PASSED');
    });


    // ======================================
    // SC_018 - FINAL APPLICATION RESET
    // ======================================

    await test.step('SC_018 - Reset application', async () => {

        await resetApplication();

        completedScenarios++;

        console.log('SC_018 - PASSED');
    });


    // ======================================
    // FINAL VALIDATIONS
    // ======================================

    expect(completedScenarios).toBe(18);

    expect(successfulLogins).toBe(7);

    expect(rejectedLogins).toBe(9);

    expect(successfulLogouts).toBe(7);

    expect(permissionChecks).toBe(35);

    expect(allowedChecks).toBe(23);

    expect(restrictedChecks).toBe(12);

    expect(
        allowedChecks + restrictedChecks
    ).toBe(permissionChecks);


    // ======================================
    // FINAL VALIDATION SUMMARY
    // ======================================

    console.log('\n==============================');

    console.log('FUN_002 - VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Reusable Functions Implemented: 12');

    console.log('Total Scenarios:', completedScenarios);

    console.log('User Roles Validated:', accounts.length);

    console.log('Successful Logins:', successfulLogins);

    console.log('Expected Rejected Logins:', rejectedLogins);

    console.log('Successful Logouts:', successfulLogouts);

    console.log('Permission Checks:', permissionChecks);

    console.log('Allowed Permission Checks:', allowedChecks);

    console.log('Restricted Permission Checks:', restrictedChecks);

    console.log('Parameterized Login Validation: PASS');

    console.log('Default Parameter Validation: PASS');

    console.log('Mandatory Field Validation: PASS');

    console.log('Invalid Credentials Validation: PASS');

    console.log('Role Permission Validation: PASS');

    console.log('Remember Me Enabled: PASS');

    console.log('Remember Me Disabled: PASS');

    console.log('Password Visibility Validation: PASS');

    console.log('Session Isolation Validation: PASS');

    console.log('Login Recovery Validation: PASS');

    console.log('Application Reset Validation: PASS');

    console.log('Final Session: Cleared');

    console.log('==============================');

    console.log('FUN_002 - PASSED');

    console.log('==============================');

});



// ==========================================
// FUN_003 - FUNCTIONS RETURNING BROWSER DATA
// ==========================================

test('FUN_003 - Verify functions returning browser data', async ({ page }) => {

    test.setTimeout(300000);

    // ======================================
    // SIMULATED APPLICATION
    // ======================================

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Information Dashboard</title>

            <style>

                * {
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, sans-serif;
                    background: #eef3f8;
                    color: #24364b;
                    padding: 25px;
                }

                .container {
                    max-width: 1200px;
                    margin: auto;
                }

                h1 {
                    color: #244c80;
                }

                .panel {
                    background: white;
                    border-radius: 8px;
                    padding: 20px;
                    margin-bottom: 20px;
                }

                .summary {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 12px;
                    margin-bottom: 20px;
                }

                .card {
                    background: white;
                    border-radius: 8px;
                    padding: 15px;
                }

                .card span {
                    display: block;
                    font-size: 24px;
                    font-weight: bold;
                    color: #244c80;
                    margin-top: 10px;
                }

                .form-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                }

                label {
                    display: block;
                    font-weight: bold;
                    margin-bottom: 5px;
                }

                input:not([type="checkbox"]),
                select {
                    width: 100%;
                    border: 1px solid #cbd5e1;
                    padding: 10px;
                    border-radius: 5px;
                }

                button {
                    background: #244c80;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    padding: 10px 18px;
                    margin-top: 15px;
                    cursor: pointer;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 15px;
                }

                th, td {
                    text-align: left;
                    padding: 10px;
                    border-bottom: 1px solid #e2e8f0;
                }

                th {
                    background: #244c80;
                    color: white;
                }

                #message {
                    min-height: 25px;
                    color: #16805b;
                    font-weight: bold;
                }

            </style>
        </head>

        <body>

            <div class="container">

                <h1>Employee Information Dashboard</h1>

                <div class="summary">

                    <div class="card">
                        Total Employees
                        <span id="totalEmployees">0</span>
                    </div>

                    <div class="card">
                        Active Employees
                        <span id="activeEmployees">0</span>
                    </div>

                    <div class="card">
                        Monthly Payroll
                        <span id="monthlyPayroll">0</span>
                    </div>

                    <div class="card">
                        Annual Payroll
                        <span id="annualPayroll">0</span>
                    </div>

                </div>

                <section class="panel">

                    <h2>Employee Profile</h2>

                    <div class="form-grid">

                        <div>
                            <label for="employeeId">
                                Employee ID
                            </label>

                            <input id="employeeId" readonly>
                        </div>

                        <div>
                            <label for="employeeName">
                                Employee Name
                            </label>

                            <input id="employeeName">
                        </div>

                        <div>
                            <label for="email">Email</label>

                            <input id="email">
                        </div>

                        <div>

                            <label for="department">
                                Department
                            </label>

                            <select id="department">

                                <option value="HR">
                                    Human Resources
                                </option>

                                <option value="QA">
                                    Quality Assurance
                                </option>

                                <option value="DEV">
                                    Development
                                </option>

                                <option value="FIN">
                                    Finance
                                </option>

                            </select>

                        </div>

                        <div>

                            <label for="salary">
                                Monthly Salary
                            </label>

                            <input id="salary" type="number">

                        </div>

                        <div>

                            <label for="leaveBalance">
                                Leave Balance
                            </label>

                            <input
                                id="leaveBalance"
                                type="number"
                            >

                        </div>

                    </div>

                    <p>

                        <label for="active">

                            <input id="active" type="checkbox">

                            Active Employee

                        </label>

                    </p>

                    <button id="updateButton">
                        Update Profile
                    </button>

                    <button id="resetButton">
                        Reset Application
                    </button>

                    <p id="message" role="status"></p>

                </section>

                <section class="panel">

                    <h2>Employee Directory</h2>

                    <label for="search">
                        Search Employees
                    </label>

                    <input
                        id="search"
                        placeholder="Search by ID or name"
                    >

                    <p>

                        Matching Records:

                        <span id="matchingRecords">0</span>

                    </p>

                    <table id="employeeTable">

                        <thead>

                            <tr>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Salary</th>
                                <th>Leave</th>
                                <th>Status</th>
                            </tr>

                        </thead>

                        <tbody></tbody>

                    </table>

                </section>

            </div>

            <script>

                const initialEmployees = [

                    {
                        id: 'EMP001',
                        name: 'Robert James',
                        email: 'robert@example.com',
                        department: 'DEV',
                        salary: 50000,
                        leave: 12,
                        active: true
                    },

                    {
                        id: 'EMP002',
                        name: 'Sarah Wilson',
                        email: 'sarah@example.com',
                        department: 'QA',
                        salary: 40000,
                        leave: 0,
                        active: true
                    },

                    {
                        id: 'EMP003',
                        name: 'David Smith',
                        email: 'david@example.com',
                        department: 'HR',
                        salary: 45000,
                        leave: 8,
                        active: false
                    },

                    {
                        id: 'EMP004',
                        name: 'James Martin',
                        email: 'james@example.com',
                        department: 'DEV',
                        salary: 60000,
                        leave: 5,
                        active: true
                    },

                    {
                        id: 'EMP005',
                        name: 'Emily Brown',
                        email: 'emily@example.com',
                        department: 'QA',
                        salary: 35000,
                        leave: 10,
                        active: false
                    },

                    {
                        id: 'EMP006',
                        name: 'Michael Johnson',
                        email: 'michael@example.com',
                        department: 'FIN',
                        salary: 70000,
                        leave: 15,
                        active: true
                    }

                ];

                let employees = initialEmployees.map(
                    employee => ({ ...employee })
                );

                const element = id =>
                    document.getElementById(id);


                function loadProfile(employee) {

                    element('employeeId').value =
                        employee.id;

                    element('employeeName').value =
                        employee.name;

                    element('email').value =
                        employee.email;

                    element('department').value =
                        employee.department;

                    element('salary').value =
                        employee.salary;

                    element('leaveBalance').value =
                        employee.leave;

                    element('active').checked =
                        employee.active;
                }


                function renderDashboard() {

                    const payroll = employees.reduce(
                        (sum, employee) =>
                            sum + employee.salary,
                        0
                    );

                    const active = employees.filter(
                        employee => employee.active
                    ).length;

                    element('totalEmployees').textContent =
                        employees.length;

                    element('activeEmployees').textContent =
                        active;

                    element('monthlyPayroll').textContent =
                        payroll;

                    element('annualPayroll').textContent =
                        payroll * 12;
                }


                function renderTable() {

                    const search = element('search')
                        .value.trim().toLowerCase();

                    const matching = employees.filter(
                        employee =>
                            employee.id.toLowerCase()
                                .includes(search) ||
                            employee.name.toLowerCase()
                                .includes(search)
                    );

                    const tbody = document.querySelector(
                        '#employeeTable tbody'
                    );

                    tbody.replaceChildren();

                    for (const employee of matching) {

                        const row =
                            document.createElement('tr');

                        const values = [

                            employee.id,

                            employee.name,

                            employee.email,

                            employee.department,

                            employee.salary,

                            employee.leave,

                            employee.active
                                ? 'Active'
                                : 'Inactive'

                        ];

                        for (const value of values) {

                            const cell =
                                document.createElement('td');

                            cell.textContent = value;

                            row.appendChild(cell);
                        }

                        tbody.appendChild(row);
                    }

                    element('matchingRecords').textContent =
                        matching.length;
                }


                function updateProfile() {

                    const id = element('employeeId').value;

                    const employee = employees.find(
                        record => record.id === id
                    );

                    if (!employee) {
                        return;
                    }

                    const name =
                        element('employeeName').value.trim();

                    const salaryText =
                        element('salary').value;

                    const leaveText =
                        element('leaveBalance').value;

                    const salary = Number(salaryText);

                    const leave = Number(leaveText);

                    if (
                        !name ||
                        !salaryText ||
                        !leaveText ||
                        !Number.isFinite(salary) ||
                        salary <= 0 ||
                        !Number.isInteger(leave) ||
                        leave < 0
                    ) {

                        element('message').textContent =
                            'Invalid profile data';

                        return;
                    }

                    employee.name = name;

                    employee.email =
                        element('email').value;

                    employee.department =
                        element('department').value;

                    employee.salary = salary;

                    employee.leave = leave;

                    employee.active =
                        element('active').checked;

                    renderDashboard();

                    renderTable();

                    element('message').textContent =
                        'Profile updated successfully';
                }


                function resetApplication() {

                    employees = initialEmployees.map(
                        employee => ({ ...employee })
                    );

                    element('search').value = '';

                    loadProfile(employees[0]);

                    renderDashboard();

                    renderTable();

                    element('message').textContent =
                        'Application reset successfully';
                }


                element('search').addEventListener(
                    'input',
                    renderTable
                );

                element('updateButton').addEventListener(
                    'click',
                    updateProfile
                );

                element('resetButton').addEventListener(
                    'click',
                    resetApplication
                );

                loadProfile(employees[0]);

                renderDashboard();

                renderTable();

            </script>

        </body>
        </html>
    `);


    // ======================================
    // REUSABLE FUNCTION 1 - RETURN INPUT TEXT
    // ======================================

    async function getInputValue(label) {

        return await page.getByLabel(label, {
            exact: true
        }).inputValue();
    }


    // ======================================
    // REUSABLE FUNCTION 2 - RETURN NUMBER
    // ======================================

    async function getNumericInput(label) {

        const value = await getInputValue(label);

        if (
            value.trim() === '' ||
            !Number.isFinite(Number(value))
        ) {

            throw new Error(
                'Invalid numeric value for ' + label
            );
        }

        return Number(value);
    }


    // ======================================
    // REUSABLE FUNCTION 3 - RETURN BOOLEAN
    // ======================================

    async function getCheckboxStatus(label) {

        return await page.getByLabel(label, {
            exact: true
        }).isChecked();
    }


    // ======================================
    // REUSABLE FUNCTION 4 - RETURN TEXT
    // ======================================

    async function getElementText(selector) {

        return await page.locator(selector).innerText();
    }


    // ======================================
    // REUSABLE FUNCTION 5 - RETURN NUMERIC TEXT
    // ======================================

    async function getNumericText(selector) {

        const text = await getElementText(selector);

        if (
            text.trim() === '' ||
            !Number.isFinite(Number(text))
        ) {

            throw new Error(
                'Invalid numeric text: ' + selector
            );
        }

        return Number(text);
    }


    // ======================================
    // REUSABLE FUNCTION 6 - RETURN SELECTED OPTION
    // ======================================

    async function getSelectedOption(label) {

        const dropdown = page.getByLabel(label, {
            exact: true
        });

        const value = await dropdown.inputValue();

        const optionLabel = await dropdown
            .locator('option:checked')
            .innerText();

        return {
            value,
            label: optionLabel.trim()
        };
    }


    // ======================================
    // REUSABLE FUNCTION 7 - RETURN ALL OPTIONS
    // ======================================

    async function getDropdownOptions(label) {

        return await page.getByLabel(label, {
            exact: true
        }).locator('option').evaluateAll(options =>

            options.map(option => ({

                value: option.value,

                label: option.textContent.trim()

            }))

        );
    }


    // ======================================
    // REUSABLE FUNCTION 8 - RETURN PROFILE
    // ======================================

    async function getEmployeeProfile() {

        const [

            id,

            name,

            email,

            department,

            salary,

            leave,

            active

        ] = await Promise.all([

            getInputValue('Employee ID'),

            getInputValue('Employee Name'),

            getInputValue('Email'),

            getSelectedOption('Department'),

            getNumericInput('Monthly Salary'),

            getNumericInput('Leave Balance'),

            getCheckboxStatus('Active Employee')

        ]);

        return {

            id,

            name,

            email,

            department,

            salary,

            leave,

            active
        };
    }


    // ======================================
    // REUSABLE FUNCTION 9 - RETURN TABLE RECORDS
    // ======================================

    async function getEmployeeRecords() {

        return await page.locator(
            '#employeeTable tbody tr'
        ).evaluateAll(rows =>

            rows.map(row => {

                const cells = Array.from(
                    row.querySelectorAll('td')
                ).map(cell => cell.textContent.trim());

                return {

                    id: cells[0],

                    name: cells[1],

                    email: cells[2],

                    department: cells[3],

                    salary: Number(cells[4]),

                    leave: Number(cells[5]),

                    active: cells[6] === 'Active'
                };

            })
        );
    }


    // ======================================
    // REUSABLE FUNCTION 10 - RETURN ONE RECORD
    // ======================================

    async function getEmployeeById(employeeId) {

        const records = await getEmployeeRecords();

        return records.find(
            employee => employee.id === employeeId
        ) ?? null;
    }


    // ======================================
    // REUSABLE FUNCTION 11 - RETURN DASHBOARD
    // ======================================

    async function getDashboardSummary() {

        const [
            total,
            active,
            monthlyPayroll,
            annualPayroll
        ] = await Promise.all([

            getNumericText('#totalEmployees'),

            getNumericText('#activeEmployees'),

            getNumericText('#monthlyPayroll'),

            getNumericText('#annualPayroll')

        ]);

        return {

            total,

            active,

            inactive: total - active,

            payroll: {

                monthly: monthlyPayroll,

                annual: annualPayroll

            }
        };
    }


    // ======================================
    // REUSABLE FUNCTION 12 - RETURN SEARCH DATA
    // ======================================

    async function searchEmployees(
        searchText,
        expectedCount
    ) {

        await page.getByLabel('Search Employees', {
            exact: true
        }).fill(searchText);

        await expect(
            page.locator('#matchingRecords')
        ).toHaveText(String(expectedCount));

        await expect(
            page.locator('#employeeTable tbody tr')
        ).toHaveCount(expectedCount);

        return {

            count: await getNumericText(
                '#matchingRecords'
            ),

            records: await getEmployeeRecords()

        };
    }


    // ======================================
    // REUSABLE FUNCTION 13 - CALCULATE PAYROLL
    // ======================================

    function calculatePayroll(records) {

        const active = records.filter(
            employee => employee.active
        );

        const monthly = records.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        return {

            total: records.length,

            active: active.length,

            inactive: records.length - active.length,

            monthly,

            annual: monthly * 12,

            average: records.length
                ? monthly / records.length
                : 0,

            activePayroll: active.reduce(

                (sum, employee) =>
                    sum + employee.salary,

                0
            ),

            leaveBalance: records.reduce(

                (sum, employee) =>
                    sum + employee.leave,

                0
            )
        };
    }


    // ======================================
    // REUSABLE FUNCTION 14 - RETURN PAGE STATE
    // ======================================

    async function getPageState() {

        const [
            headingVisible,
            updateEnabled,
            resetEnabled,
            rowCount,
            readonlyAttribute
        ] = await Promise.all([

            page.getByRole('heading', {
                name: 'Employee Information Dashboard',
                exact: true
            }).isVisible(),

            page.getByRole('button', {
                name: 'Update Profile',
                exact: true
            }).isEnabled(),

            page.getByRole('button', {
                name: 'Reset Application',
                exact: true
            }).isEnabled(),

            page.locator(
                '#employeeTable tbody tr'
            ).count(),

            page.locator(
                '#employeeId'
            ).getAttribute('readonly')

        ]);

        return {

            headingVisible,

            updateEnabled,

            resetEnabled,

            rowCount,

            employeeIdReadonly:
                readonlyAttribute !== null
        };
    }


    // ======================================
    // EXPECTED TEST DATA
    // ======================================

    const expectedRecords = [

        {
            id: 'EMP001',
            name: 'Robert James',
            email: 'robert@example.com',
            department: 'DEV',
            salary: 50000,
            leave: 12,
            active: true
        },

        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            email: 'sarah@example.com',
            department: 'QA',
            salary: 40000,
            leave: 0,
            active: true
        },

        {
            id: 'EMP003',
            name: 'David Smith',
            email: 'david@example.com',
            department: 'HR',
            salary: 45000,
            leave: 8,
            active: false
        },

        {
            id: 'EMP004',
            name: 'James Martin',
            email: 'james@example.com',
            department: 'DEV',
            salary: 60000,
            leave: 5,
            active: true
        },

        {
            id: 'EMP005',
            name: 'Emily Brown',
            email: 'emily@example.com',
            department: 'QA',
            salary: 35000,
            leave: 10,
            active: false
        },

        {
            id: 'EMP006',
            name: 'Michael Johnson',
            email: 'michael@example.com',
            department: 'FIN',
            salary: 70000,
            leave: 15,
            active: true
        }

    ];

    const expectedProfile = {

        ...expectedRecords[0],

        department: {

            value: 'DEV',

            label: 'Development'

        }
    };

    const expectedDashboard = {

        total: 6,

        active: 4,

        inactive: 2,

        payroll: {

            monthly: 300000,

            annual: 3600000

        }
    };

    let completedScenarios = 0;

    let searchChecks = 0;

    let individualRecordChecks = 0;

    let dataTypeChecks = 0;


    // ======================================
    // SC_001 - APPLICATION STATE
    // ======================================

    await test.step(
        'SC_001 - Verify application state',
        async () => {

            const state = await getPageState();

            expect(state).toEqual({

                headingVisible: true,

                updateEnabled: true,

                resetEnabled: true,

                rowCount: 6,

                employeeIdReadonly: true

            });

            console.log('Page State:', state);

            completedScenarios++;

            console.log('SC_001 - PASSED');
        }
    );


    // ======================================
    // SC_002 - STRING RETURN VALUES
    // ======================================

    await test.step(
        'SC_002 - Verify returned strings',
        async () => {

            const id = await getInputValue(
                'Employee ID'
            );

            const name = await getInputValue(
                'Employee Name'
            );

            const email = await getInputValue(
                'Email'
            );

            expect(id).toBe('EMP001');

            expect(name).toBe('Robert James');

            expect(email).toBe('robert@example.com');

            expect(typeof id).toBe('string');

            expect(typeof name).toBe('string');

            expect(typeof email).toBe('string');

            console.log('Employee ID:', id);

            console.log('Employee Name:', name);

            console.log('Email:', email);

            completedScenarios++;

            console.log('SC_002 - PASSED');
        }
    );


    // ======================================
    // SC_003 - NUMERIC RETURN VALUES
    // ======================================

    await test.step(
        'SC_003 - Verify returned numbers',
        async () => {

            const rawSalary = await getInputValue(
                'Monthly Salary'
            );

            const salary = await getNumericInput(
                'Monthly Salary'
            );

            const leave = await getNumericInput(
                'Leave Balance'
            );

            expect(rawSalary).toBe('50000');

            expect(typeof rawSalary).toBe('string');

            expect(salary).toBe(50000);

            expect(typeof salary).toBe('number');

            expect(leave).toBe(12);

            expect(typeof leave).toBe('number');

            expect(salary * 12).toBe(600000);

            console.log('Raw Salary:', rawSalary);

            console.log('Raw Type:', typeof rawSalary);

            console.log('Converted Salary:', salary);

            console.log('Converted Type:', typeof salary);

            console.log('Leave Balance:', leave);

            completedScenarios++;

            console.log('SC_003 - PASSED');
        }
    );


    // ======================================
    // SC_004 - BOOLEAN RETURN VALUES
    // ======================================

    await test.step(
        'SC_004 - Verify returned booleans',
        async () => {

            const initialStatus =
                await getCheckboxStatus(
                    'Active Employee'
                );

            expect(initialStatus).toBe(true);

            await page.getByLabel(
                'Active Employee',
                { exact: true }
            ).uncheck();

            const uncheckedStatus =
                await getCheckboxStatus(
                    'Active Employee'
                );

            expect(uncheckedStatus).toBe(false);

            expect(typeof uncheckedStatus)
                .toBe('boolean');

            await page.getByLabel(
                'Active Employee',
                { exact: true }
            ).check();

            expect(

                await getCheckboxStatus(
                    'Active Employee'
                )

            ).toBe(true);

            console.log('Initial Status:', initialStatus);

            console.log('Unchecked Status:', uncheckedStatus);

            completedScenarios++;

            console.log('SC_004 - PASSED');
        }
    );


    // ======================================
    // SC_005 - SELECTED DEPARTMENT
    // ======================================

    await test.step(
        'SC_005 - Return selected department',
        async () => {

            const department =
                await getSelectedOption('Department');

            expect(department).toEqual({

                value: 'DEV',

                label: 'Development'

            });

            console.log(
                'Selected Department:',
                department
            );

            completedScenarios++;

            console.log('SC_005 - PASSED');
        }
    );


    // ======================================
    // SC_006 - RETURN DROPDOWN ARRAY
    // ======================================

    await test.step(
        'SC_006 - Return all dropdown options',
        async () => {

            const options =
                await getDropdownOptions('Department');

            expect(Array.isArray(options)).toBe(true);

            expect(options).toEqual([

                {
                    value: 'HR',
                    label: 'Human Resources'
                },

                {
                    value: 'QA',
                    label: 'Quality Assurance'
                },

                {
                    value: 'DEV',
                    label: 'Development'
                },

                {
                    value: 'FIN',
                    label: 'Finance'
                }

            ]);

            expect(options.length).toBe(4);

            console.log('Dropdown Options:', options);

            completedScenarios++;

            console.log('SC_006 - PASSED');
        }
    );


    // ======================================
    // SC_007 - RETURN COMPLETE PROFILE
    // ======================================

    await test.step(
        'SC_007 - Return complete profile object',
        async () => {

            const profile = await getEmployeeProfile();

            expect(profile).toEqual(expectedProfile);

            console.log('Employee Profile:', profile);

            completedScenarios++;

            console.log('SC_007 - PASSED');
        }
    );


    // ======================================
    // SC_008 - RETURN COMPLETE TABLE
    // ======================================

    await test.step(
        'SC_008 - Return employee table records',
        async () => {

            const records = await getEmployeeRecords();

            expect(Array.isArray(records)).toBe(true);

            expect(records.length).toBe(6);

            expect(records).toEqual(expectedRecords);

            for (const employee of records) {

                console.log(

                    employee.id,

                    '|', employee.name,

                    '| Salary:', employee.salary,

                    '| Leave:', employee.leave,

                    '| Active:', employee.active
                );
            }

            completedScenarios++;

            console.log('SC_008 - PASSED');
        }
    );


    // ======================================
    // SC_009 - RETURN INDIVIDUAL RECORDS
    // ======================================

    await test.step(
        'SC_009 - Retrieve individual employees',
        async () => {

            for (const expected of expectedRecords) {

                const actual =
                    await getEmployeeById(expected.id);

                expect(actual).toEqual(expected);

                individualRecordChecks++;

                console.log(
                    'Retrieved:',
                    actual.id,
                    actual.name
                );
            }

            const missingEmployee =
                await getEmployeeById('EMP999');

            expect(missingEmployee).toBeNull();

            individualRecordChecks++;

            expect(individualRecordChecks).toBe(7);

            console.log(
                'Missing Employee:',
                missingEmployee
            );

            completedScenarios++;

            console.log('SC_009 - PASSED');
        }
    );


    // ======================================
    // SC_010 - RETURN DASHBOARD OBJECT
    // ======================================

    await test.step(
        'SC_010 - Return nested dashboard object',
        async () => {

            const dashboard =
                await getDashboardSummary();

            expect(dashboard).toEqual(expectedDashboard);

            console.log('Dashboard:', dashboard);

            completedScenarios++;

            console.log('SC_010 - PASSED');
        }
    );


    // ======================================
    // SC_011 - DATA TYPE VALIDATION
    // ======================================

    await test.step(
        'SC_011 - Verify employee data types',
        async () => {

            const records = await getEmployeeRecords();

            for (const employee of records) {

                expect(typeof employee.id)
                    .toBe('string');

                expect(typeof employee.name)
                    .toBe('string');

                expect(typeof employee.email)
                    .toBe('string');

                expect(typeof employee.department)
                    .toBe('string');

                expect(typeof employee.salary)
                    .toBe('number');

                expect(typeof employee.leave)
                    .toBe('number');

                expect(typeof employee.active)
                    .toBe('boolean');

                dataTypeChecks += 7;

                console.log(
                    employee.id,
                    '| Data Types: PASS'
                );
            }

            expect(dataTypeChecks).toBe(42);

            const sarah =
                await getEmployeeById('EMP002');

            const david =
                await getEmployeeById('EMP003');

            expect(sarah.leave).toBe(0);

            expect(david.active).toBe(false);

            console.log('Zero Value Preservation: PASS');

            console.log('False Value Preservation: PASS');

            completedScenarios++;

            console.log('SC_011 - PASSED');
        }
    );


    // ======================================
    // SC_012 - PAYROLL CALCULATIONS
    // ======================================

    await test.step(
        'SC_012 - Calculate returned employee payroll',
        async () => {

            const records = await getEmployeeRecords();

            const payroll = calculatePayroll(records);

            expect(payroll).toEqual({

                total: 6,

                active: 4,

                inactive: 2,

                monthly: 300000,

                annual: 3600000,

                average: 50000,

                activePayroll: 220000,

                leaveBalance: 50

            });

            const dashboard =
                await getDashboardSummary();

            expect(dashboard.payroll.monthly)
                .toBe(payroll.monthly);

            expect(dashboard.payroll.annual)
                .toBe(payroll.annual);

            console.log('Calculated Payroll:', payroll);

            completedScenarios++;

            console.log('SC_012 - PASSED');
        }
    );


    // ======================================
    // SC_013 - SEARCH RETURN VALUES
    // ======================================

    await test.step(
        'SC_013 - Verify search return values',
        async () => {

            const searchScenarios = [

                {
                    text: 'EMP001',
                    ids: ['EMP001']
                },

                {
                    text: 'Sarah',
                    ids: ['EMP002']
                },

                {
                    text: 'James',
                    ids: ['EMP001', 'EMP004']
                },

                {
                    text: 'EMP00',
                    ids: expectedRecords.map(
                        employee => employee.id
                    )
                },

                {
                    text: 'michael',
                    ids: ['EMP006']
                },

                {
                    text: 'Unknown',
                    ids: []
                },

                {
                    text: '',
                    ids: expectedRecords.map(
                        employee => employee.id
                    )
                }

            ];

            for (const scenario of searchScenarios) {

                const result = await searchEmployees(

                    scenario.text,

                    scenario.ids.length
                );

                expect(result.count)
                    .toBe(scenario.ids.length);

                expect(

                    result.records.map(
                        employee => employee.id
                    )

                ).toEqual(scenario.ids);

                expect(

                    await getDashboardSummary()

                ).toEqual(expectedDashboard);

                searchChecks++;

                console.log(

                    'Search:', scenario.text || '(empty)',

                    '| Count:', result.count,

                    '| PASS'
                );
            }

            expect(searchChecks).toBe(7);

            completedScenarios++;

            console.log('SC_013 - PASSED');
        }
    );


    // ======================================
    // SC_014 - UPDATED PROFILE RETURN VALUES
    // ======================================

    await test.step(
        'SC_014 - Return updated employee profile',
        async () => {

            await page.getByLabel(
                'Employee Name',
                { exact: true }
            ).fill('Robert James Updated');

            await page.getByLabel(
                'Department',
                { exact: true }
            ).selectOption('QA');

            await page.getByLabel(
                'Monthly Salary',
                { exact: true }
            ).fill('55000');

            await page.getByLabel(
                'Leave Balance',
                { exact: true }
            ).fill('0');

            await page.getByLabel(
                'Active Employee',
                { exact: true }
            ).uncheck();

            await page.getByRole('button', {
                name: 'Update Profile',
                exact: true
            }).click();

            await expect(
                page.locator('#message')
            ).toHaveText(
                'Profile updated successfully'
            );

            const updatedProfile =
                await getEmployeeProfile();

            expect(updatedProfile).toEqual({

                id: 'EMP001',

                name: 'Robert James Updated',

                email: 'robert@example.com',

                department: {

                    value: 'QA',

                    label: 'Quality Assurance'

                },

                salary: 55000,

                leave: 0,

                active: false
            });

            const updatedRecord =
                await getEmployeeById('EMP001');

            expect(updatedRecord).toEqual({

                ...expectedRecords[0],

                name: 'Robert James Updated',

                department: 'QA',

                salary: 55000,

                leave: 0,

                active: false
            });

            const dashboard =
                await getDashboardSummary();

            expect(dashboard).toEqual({

                total: 6,

                active: 3,

                inactive: 3,

                payroll: {

                    monthly: 305000,

                    annual: 3660000

                }
            });

            console.log(
                'Updated Profile:',
                updatedProfile
            );

            console.log(
                'Updated Dashboard:',
                dashboard
            );

            completedScenarios++;

            console.log('SC_014 - PASSED');
        }
    );


    // ======================================
    // SC_015 - DATA INTEGRITY
    // ======================================

    await test.step(
        'SC_015 - Verify returned data integrity',
        async () => {

            const records = await getEmployeeRecords();

            expect(records.length).toBe(6);

            // All other employee records remain unchanged.

            expect(records.slice(1))
                .toEqual(expectedRecords.slice(1));

            const payroll = calculatePayroll(records);

            expect(payroll.total).toBe(6);

            expect(payroll.active).toBe(3);

            expect(payroll.monthly).toBe(305000);

            expect(payroll.annual).toBe(3660000);

            expect(payroll.activePayroll).toBe(170000);

            expect(payroll.leaveBalance).toBe(38);

            // Modifying extracted data must not
            // modify the application's employee data.

            records[0].salary = 999999;

            records[0].name = 'Modified Outside Browser';

            const actual =
                await getEmployeeById('EMP001');

            expect(actual.salary).toBe(55000);

            expect(actual.name)
                .toBe('Robert James Updated');

            console.log(
                'Unchanged Employee Records: 5'
            );

            console.log(
                'Returned Data Isolation: PASS'
            );

            completedScenarios++;

            console.log('SC_015 - PASSED');
        }
    );


    // ======================================
    // SC_016 - RESET APPLICATION
    // ======================================

    await test.step(
        'SC_016 - Verify application reset',
        async () => {

            await page.getByRole('button', {
                name: 'Reset Application',
                exact: true
            }).click();

            await expect(
                page.locator('#message')
            ).toHaveText(
                'Application reset successfully'
            );

            expect(

                await getEmployeeProfile()

            ).toEqual(expectedProfile);

            expect(

                await getEmployeeRecords()

            ).toEqual(expectedRecords);

            expect(

                await getDashboardSummary()

            ).toEqual(expectedDashboard);

            expect(

                await getInputValue(
                    'Search Employees'
                )

            ).toBe('');

            completedScenarios++;

            console.log('SC_016 - PASSED');
        }
    );


    // ======================================
    // FINAL ASSERTIONS
    // ======================================

    expect(completedScenarios).toBe(16);

    expect(searchChecks).toBe(7);

    expect(individualRecordChecks).toBe(7);

    expect(dataTypeChecks).toBe(42);

    const finalRecords = await getEmployeeRecords();

    const finalPayroll = calculatePayroll(finalRecords);


    // ======================================
    // FINAL VALIDATION SUMMARY
    // ======================================

    console.log('\n==============================');

    console.log('FUN_003 - VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Reusable Functions Implemented: 14');

    console.log('Total Scenarios:', completedScenarios);

    console.log('String Return Validation: PASS');

    console.log('Numeric Return Validation: PASS');

    console.log('Boolean Return Validation: PASS');

    console.log('Array Return Validation: PASS');

    console.log('Object Return Validation: PASS');

    console.log('Nested Object Validation: PASS');

    console.log('Dropdown Options Validated: 4');

    console.log('Employee Records:', finalRecords.length);

    console.log(
        'Individual Record Checks:',
        individualRecordChecks
    );

    console.log('Data Type Checks:', dataTypeChecks);

    console.log('Search Checks:', searchChecks);

    console.log('Zero Value Preservation: PASS');

    console.log('False Value Preservation: PASS');

    console.log('Numeric Conversion: PASS');

    console.log('Updated Profile Validation: PASS');

    console.log('Returned Data Isolation: PASS');

    console.log('Original Data Restoration: PASS');

    console.log('Final Active Employees:', finalPayroll.active);

    console.log('Final Inactive Employees:', finalPayroll.inactive);

    console.log('Final Monthly Payroll:', finalPayroll.monthly);

    console.log('Final Annual Payroll:', finalPayroll.annual);

    console.log('Final Average Salary:', finalPayroll.average);

    console.log('Final Leave Balance:', finalPayroll.leaveBalance);

    console.log('==============================');

    console.log('FUN_003 - PASSED');

    console.log('==============================');

});



// ==========================================
// FUN_004 - DEFAULT PARAMETER UTILITIES
// ==========================================

test('FUN_004 - Verify default parameter utilities', async ({ page }) => {

    test.setTimeout(300000);


    // ======================================
    // SIMULATED APPLICATION
    // ======================================

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>

            <title>Employee Configuration Portal</title>

            <style>

                * {
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, sans-serif;
                    background: #eef3f8;
                    color: #24364b;
                    padding: 25px;
                }

                .container {
                    max-width: 1100px;
                    margin: auto;
                }

                h1 {
                    color: #244c80;
                }

                .panel {
                    background: white;
                    padding: 20px;
                    border-radius: 8px;
                    margin-bottom: 20px;
                }

                .form-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                }

                label {
                    display: block;
                    margin-bottom: 6px;
                    font-weight: bold;
                }

                input:not([type="checkbox"]),
                select {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #cbd5e1;
                    border-radius: 5px;
                }

                button {
                    background: #244c80;
                    color: white;
                    padding: 10px 18px;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    margin-top: 12px;
                }

                .summary {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 12px;
                    margin-bottom: 20px;
                }

                .card {
                    padding: 15px;
                    background: white;
                    border-radius: 8px;
                }

                .card span {
                    display: block;
                    font-size: 24px;
                    font-weight: bold;
                    color: #244c80;
                    margin-top: 8px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th, td {
                    text-align: left;
                    padding: 10px;
                    border-bottom: 1px solid #e2e8f0;
                }

                th {
                    background: #244c80;
                    color: white;
                }

                #message {
                    min-height: 25px;
                    font-weight: bold;
                }

                .success {
                    color: #16805b;
                }

                .error {
                    color: #c62828;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Configuration Portal</h1>

                <div class="summary">

                    <div class="card">
                        Total Employees
                        <span id="totalEmployees">0</span>
                    </div>

                    <div class="card">
                        Active Employees
                        <span id="activeEmployees">0</span>
                    </div>

                    <div class="card">
                        Monthly Payroll
                        <span id="monthlyPayroll">0</span>
                    </div>

                    <div class="card">
                        Total Leave Balance
                        <span id="totalLeave">0</span>
                    </div>

                </div>

                <section class="panel">

                    <h2>Employee Registration</h2>

                    <div class="form-grid">

                        <div>
                            <label for="employeeId">
                                Employee ID
                            </label>

                            <input id="employeeId">
                        </div>

                        <div>
                            <label for="employeeName">
                                Employee Name
                            </label>

                            <input id="employeeName">
                        </div>

                        <div>
                            <label for="email">
                                Email
                            </label>

                            <input id="email">
                        </div>

                        <div>
                            <label for="department">
                                Department
                            </label>

                            <select id="department">

                                <option value="HR">
                                    Human Resources
                                </option>

                                <option value="QA">
                                    Quality Assurance
                                </option>

                                <option value="DEV">
                                    Development
                                </option>

                                <option value="FIN">
                                    Finance
                                </option>

                            </select>
                        </div>

                        <div>
                            <label for="salary">
                                Monthly Salary
                            </label>

                            <input id="salary" type="number">
                        </div>

                        <div>
                            <label for="leaveBalance">
                                Leave Balance
                            </label>

                            <input
                                id="leaveBalance"
                                type="number"
                            >
                        </div>

                    </div>

                    <p>

                        <label for="active">

                            <input
                                id="active"
                                type="checkbox"
                            >

                            Active Employee

                        </label>

                    </p>

                    <button id="registerButton">
                        Register Employee
                    </button>

                    <button id="defaultsButton">
                        Restore Defaults
                    </button>

                    <button id="resetButton">
                        Reset Application
                    </button>

                    <p id="message" role="status"></p>

                </section>

                <section class="panel">

                    <h2>Employee Records</h2>

                    <table id="employeeTable">

                        <thead>

                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Salary</th>
                                <th>Leave</th>
                                <th>Status</th>
                            </tr>

                        </thead>

                        <tbody></tbody>

                    </table>

                </section>

            </div>


            <script>

                const employees = [];

                const element = id =>
                    document.getElementById(id);


                function showMessage(text, success) {

                    element('message').textContent = text;

                    element('message').className =
                        success ? 'success' : 'error';
                }


                function restoreDefaults() {

                    element('employeeId').value = 'EMP001';

                    element('employeeName').value =
                        'New Employee';

                    element('email').value =
                        'employee@example.com';

                    element('department').value = 'HR';

                    element('salary').value = 30000;

                    element('leaveBalance').value = 12;

                    element('active').checked = true;
                }


                function renderDashboard() {

                    const active = employees.filter(
                        employee => employee.active
                    ).length;

                    const payroll = employees.reduce(
                        (sum, employee) =>
                            sum + employee.salary,
                        0
                    );

                    const leave = employees.reduce(
                        (sum, employee) =>
                            sum + employee.leave,
                        0
                    );

                    element('totalEmployees').textContent =
                        employees.length;

                    element('activeEmployees').textContent =
                        active;

                    element('monthlyPayroll').textContent =
                        payroll;

                    element('totalLeave').textContent =
                        leave;
                }


                function renderTable() {

                    const tbody = document.querySelector(
                        '#employeeTable tbody'
                    );

                    tbody.replaceChildren();

                    for (const employee of employees) {

                        const row =
                            document.createElement('tr');

                        const values = [

                            employee.id,

                            employee.name,

                            employee.email,

                            employee.department,

                            employee.salary,

                            employee.leave,

                            employee.active
                                ? 'Active'
                                : 'Inactive'
                        ];

                        for (const value of values) {

                            const cell =
                                document.createElement('td');

                            cell.textContent = value;

                            row.appendChild(cell);
                        }

                        tbody.appendChild(row);
                    }
                }


                function registerEmployee() {

                    const id =
                        element('employeeId').value.trim();

                    const name =
                        element('employeeName').value.trim();

                    const email =
                        element('email').value.trim();

                    const department =
                        element('department').value;

                    const salaryText =
                        element('salary').value;

                    const leaveText =
                        element('leaveBalance').value;

                    const salary = Number(salaryText);

                    const leave = Number(leaveText);

                    const active =
                        element('active').checked;


                    if (!id) {

                        showMessage(
                            'Employee ID is required',
                            false
                        );

                        return;
                    }


                    if (
                        employees.some(
                            employee => employee.id === id
                        )
                    ) {

                        showMessage(
                            'Employee ID already exists',
                            false
                        );

                        return;
                    }


                    if (!name) {

                        showMessage(
                            'Employee name is required',
                            false
                        );

                        return;
                    }


                    const emailPattern =
                        /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;


                    if (!emailPattern.test(email)) {

                        showMessage(
                            'Invalid email address',
                            false
                        );

                        return;
                    }


                    if (
                        !salaryText ||
                        !Number.isFinite(salary) ||
                        salary <= 0
                    ) {

                        showMessage(
                            'Salary must be greater than zero',
                            false
                        );

                        return;
                    }


                    if (
                        leaveText === '' ||
                        !Number.isInteger(leave) ||
                        leave < 0
                    ) {

                        showMessage(
                            'Invalid leave balance',
                            false
                        );

                        return;
                    }


                    employees.push({

                        id,

                        name,

                        email,

                        department,

                        salary,

                        leave,

                        active
                    });


                    renderTable();

                    renderDashboard();

                    restoreDefaults();

                    showMessage(
                        'Employee registered successfully',
                        true
                    );
                }


                element('registerButton')
                    .addEventListener(
                        'click',
                        registerEmployee
                    );


                element('defaultsButton')
                    .addEventListener('click', () => {

                        restoreDefaults();

                        showMessage(
                            'Default values restored',
                            true
                        );
                    });


                element('resetButton')
                    .addEventListener('click', () => {

                        employees.length = 0;

                        restoreDefaults();

                        renderTable();

                        renderDashboard();

                        showMessage(
                            'Application reset successfully',
                            true
                        );
                    });


                restoreDefaults();

                renderDashboard();

                renderTable();

            </script>

        </body>
        </html>
    `);


    // ======================================
    // REUSABLE FUNCTION 1 - EMPLOYEE DEFAULTS
    // ======================================

    function createEmployee({

        id = 'EMP001',

        name = 'New Employee',

        email = 'employee@example.com',

        department = 'HR',

        salary = 30000,

        leave = 12,

        active = true

    } = {}) {

        return {

            id,

            name,

            email,

            department,

            salary,

            leave,

            active
        };
    }


    // ======================================
    // REUSABLE FUNCTION 2 - FILL FIELD
    // ======================================

    async function fillField(
        label,
        value = '',
        timeout = 5000
    ) {

        await page.getByLabel(label, {
            exact: true
        }).fill(
            String(value ?? ''),
            { timeout }
        );
    }


    // ======================================
    // REUSABLE FUNCTION 3 - SELECT DEPARTMENT
    // ======================================

    async function selectDepartment(
        department = 'HR',
        timeout = 5000
    ) {

        await page.getByLabel('Department', {
            exact: true
        }).selectOption(
            department,
            { timeout }
        );
    }


    // ======================================
    // REUSABLE FUNCTION 4 - SET ACTIVE STATUS
    // ======================================

    async function setActiveStatus(
        active = true,
        timeout = 5000
    ) {

        await page.getByLabel('Active Employee', {
            exact: true
        }).setChecked(
            active,
            { timeout }
        );
    }


    // ======================================
    // REUSABLE FUNCTION 5 - CLICK BUTTON
    // ======================================

    async function clickButton(
        buttonName = 'Register Employee',
        timeout = 5000
    ) {

        await page.getByRole('button', {
            name: buttonName,
            exact: true
        }).click({ timeout });
    }


    // ======================================
    // REUSABLE FUNCTION 6 - VERIFY MESSAGE
    // ======================================

    async function verifyMessage(
        expectedMessage =
            'Employee registered successfully',
        timeout = 5000
    ) {

        await expect(
            page.locator('#message')
        ).toHaveText(
            expectedMessage,
            { timeout }
        );
    }


    // ======================================
    // REUSABLE FUNCTION 7 - FILL EMPLOYEE FORM
    // ======================================

    async function fillEmployeeForm(
        employeeData = {},
        timeout = 5000
    ) {

        const employee =
            createEmployee(employeeData);

        await fillField(
            'Employee ID',
            employee.id,
            timeout
        );

        await fillField(
            'Employee Name',
            employee.name,
            timeout
        );

        await fillField(
            'Email',
            employee.email,
            timeout
        );

        await selectDepartment(
            employee.department,
            timeout
        );

        await fillField(
            'Monthly Salary',
            employee.salary,
            timeout
        );

        await fillField(
            'Leave Balance',
            employee.leave,
            timeout
        );

        await setActiveStatus(
            employee.active,
            timeout
        );

        return employee;
    }


    // ======================================
    // REUSABLE FUNCTION 8 - REGISTER EMPLOYEE
    // ======================================

    async function registerEmployee(

        employeeData = {},

        {

            expectedMessage =
                'Employee registered successfully',

            timeout = 5000

        } = {}

    ) {

        const employee =
            await fillEmployeeForm(
                employeeData,
                timeout
            );

        await clickButton(
            undefined,
            timeout
        );

        await verifyMessage(
            expectedMessage,
            timeout
        );

        return employee;
    }


    // ======================================
    // REUSABLE FUNCTION 9 - GET FORM VALUES
    // ======================================

    async function getFormValues() {

        const [
            id,
            name,
            email,
            department,
            salary,
            leave,
            active
        ] = await Promise.all([

            page.locator('#employeeId').inputValue(),

            page.locator('#employeeName').inputValue(),

            page.locator('#email').inputValue(),

            page.locator('#department').inputValue(),

            page.locator('#salary').inputValue(),

            page.locator('#leaveBalance').inputValue(),

            page.locator('#active').isChecked()

        ]);

        return {

            id,

            name,

            email,

            department,

            salary:
                salary === '' ? null : Number(salary),

            leave:
                leave === '' ? null : Number(leave),

            active
        };
    }


    // ======================================
    // REUSABLE FUNCTION 10 - VERIFY FORM
    // ======================================

    async function verifyForm(
        expectedEmployee = createEmployee()
    ) {

        expect(
            await getFormValues()
        ).toEqual(expectedEmployee);
    }


    // ======================================
    // REUSABLE FUNCTION 11 - GET TABLE DATA
    // ======================================

    async function getEmployeeRecords() {

        return await page.locator(
            '#employeeTable tbody tr'
        ).evaluateAll(rows =>

            rows.map(row => {

                const cells = Array.from(
                    row.querySelectorAll('td')
                ).map(cell => cell.textContent.trim());

                return {

                    id: cells[0],

                    name: cells[1],

                    email: cells[2],

                    department: cells[3],

                    salary: Number(cells[4]),

                    leave: Number(cells[5]),

                    active: cells[6] === 'Active'
                };

            })
        );
    }


    // ======================================
    // REUSABLE FUNCTION 12 - VERIFY DASHBOARD
    // ======================================

    async function verifyDashboard({

        total = 0,

        active = 0,

        payroll = 0,

        leave = 0

    } = {}) {

        const expected = {

            totalEmployees: total,

            activeEmployees: active,

            monthlyPayroll: payroll,

            totalLeave: leave
        };

        for (const [id, value] of Object.entries(expected)) {

            await expect(

                page.locator('#' + id)

            ).toHaveText(String(value));
        }
    }


    // ======================================
    // REUSABLE FUNCTION 13 - RESTORE DEFAULTS
    // ======================================

    async function restoreDefaults(
        timeout = 5000
    ) {

        await clickButton(
            'Restore Defaults',
            timeout
        );

        await verifyMessage(
            'Default values restored',
            timeout
        );

        await verifyForm();
    }


    // ======================================
    // REUSABLE FUNCTION 14 - RESET APPLICATION
    // ======================================

    async function resetApplication(
        timeout = 5000
    ) {

        await clickButton(
            'Reset Application',
            timeout
        );

        await verifyMessage(
            'Application reset successfully',
            timeout
        );

        await verifyDashboard();

        await verifyForm();

        await expect(

            page.locator('#employeeTable tbody tr')

        ).toHaveCount(0);
    }


    // ======================================
    // EXPECTED TEST DATA
    // ======================================

    const defaultEmployee = {

        id: 'EMP001',

        name: 'New Employee',

        email: 'employee@example.com',

        department: 'HR',

        salary: 30000,

        leave: 12,

        active: true
    };


    const customEmployee = {

        id: 'EMP002',

        name: 'Robert James',

        email: 'robert@example.com',

        department: 'DEV',

        salary: 50000,

        leave: 12,

        active: true
    };


    const inactiveEmployee = {

        id: 'EMP003',

        name: 'David Smith',

        email: 'david@example.com',

        department: 'QA',

        salary: 45000,

        leave: 0,

        active: false
    };


    let completedScenarios = 0;

    let successfulRegistrations = 0;

    let rejectedRegistrations = 0;


    // ======================================
    // SC_001 - INITIAL APPLICATION DEFAULTS
    // ======================================

    await test.step('SC_001 - Initial defaults', async () => {

        await expect(

            page.getByRole('heading', {
                name: 'Employee Configuration Portal',
                exact: true
            })

        ).toBeVisible();

        await verifyForm(defaultEmployee);

        await verifyDashboard();

        expect(
            await getEmployeeRecords()
        ).toEqual([]);

        completedScenarios++;

        console.log('SC_001 - PASSED');
    });


    // ======================================
    // SC_002 - ALL DEFAULT PARAMETERS
    // ======================================

    await test.step('SC_002 - All default parameters', async () => {

        const employee = createEmployee();

        expect(employee).toEqual(defaultEmployee);

        await fillEmployeeForm();

        await verifyForm();

        completedScenarios++;

        console.log('Default Employee:', employee);

        console.log('SC_002 - PASSED');
    });


    // ======================================
    // SC_003 - PARTIAL OVERRIDES
    // ======================================

    await test.step('SC_003 - Partial overrides', async () => {

        const employee = await fillEmployeeForm({

            name: 'Robert James',

            department: 'DEV'

        });

        const expected = {

            ...defaultEmployee,

            name: 'Robert James',

            department: 'DEV'
        };

        expect(employee).toEqual(expected);

        await verifyForm(expected);

        completedScenarios++;

        console.log('Partial Employee:', employee);

        console.log('SC_003 - PASSED');
    });


    // ======================================
    // SC_004 - EXPLICIT UNDEFINED
    // ======================================

    await test.step('SC_004 - Explicit undefined', async () => {

        const employee = await fillEmployeeForm({

            name: undefined,

            department: undefined,

            salary: undefined,

            leave: undefined,

            active: undefined

        });

        expect(employee).toEqual(defaultEmployee);

        await verifyForm();

        completedScenarios++;

        console.log('Undefined Defaults: PASS');

        console.log('SC_004 - PASSED');
    });


    // ======================================
    // SC_005 - EXPLICIT NULL
    // ======================================

    await test.step('SC_005 - Explicit null', async () => {

        const employee = createEmployee({

            name: null

        });

        expect(employee.name).toBeNull();

        await registerEmployee(

            { name: null },

            {
                expectedMessage:
                    'Employee name is required'
            }
        );

        // The helper converts null into an empty
        // browser input rather than the text "null".

        await expect(

            page.locator('#employeeName')

        ).toHaveValue('');

        expect(
            await getEmployeeRecords()
        ).toEqual([]);

        await verifyDashboard();

        rejectedRegistrations++;

        await restoreDefaults();

        completedScenarios++;

        console.log('SC_005 - PASSED');
    });


    // ======================================
    // SC_006 - ZERO LEAVE BALANCE
    // ======================================

    await test.step('SC_006 - Zero leave balance', async () => {

        const employee = await fillEmployeeForm({

            leave: 0

        });

        expect(employee.leave).toBe(0);

        await verifyForm({

            ...defaultEmployee,

            leave: 0

        });

        completedScenarios++;

        console.log('Zero Leave Balance: PASS');

        console.log('SC_006 - PASSED');
    });


    // ======================================
    // SC_007 - FALSE EMPLOYEE STATUS
    // ======================================

    await test.step('SC_007 - False employee status', async () => {

        const employee = await fillEmployeeForm({

            active: false

        });

        expect(employee.active).toBe(false);

        await verifyForm({

            ...defaultEmployee,

            active: false

        });

        await expect(

            page.locator('#active')

        ).not.toBeChecked();

        completedScenarios++;

        console.log('False Status Preservation: PASS');

        console.log('SC_007 - PASSED');
    });


    // ======================================
    // SC_008 - REGISTER DEFAULT EMPLOYEE
    // ======================================

    await test.step('SC_008 - Register default employee', async () => {

        const employee = await registerEmployee();

        expect(employee).toEqual(defaultEmployee);

        expect(

            await getEmployeeRecords()

        ).toEqual([defaultEmployee]);

        await verifyDashboard({

            total: 1,

            active: 1,

            payroll: 30000,

            leave: 12

        });

        await verifyForm();

        successfulRegistrations++;

        completedScenarios++;

        console.log('SC_008 - PASSED');
    });


    // ======================================
    // SC_009 - REGISTER CUSTOM EMPLOYEE
    // ======================================

    await test.step('SC_009 - Register custom employee', async () => {

        const employee = await registerEmployee({

            id: 'EMP002',

            name: 'Robert James',

            email: 'robert@example.com',

            department: 'DEV',

            salary: 50000

        });

        expect(employee).toEqual(customEmployee);

        expect(

            await getEmployeeRecords()

        ).toEqual([

            defaultEmployee,

            customEmployee

        ]);

        await verifyDashboard({

            total: 2,

            active: 2,

            payroll: 80000,

            leave: 24

        });

        successfulRegistrations++;

        completedScenarios++;

        console.log('SC_009 - PASSED');
    });


    // ======================================
    // SC_010 - REGISTER INACTIVE EMPLOYEE
    // ======================================

    await test.step('SC_010 - Register inactive employee', async () => {

        const employee =
            await registerEmployee(inactiveEmployee);

        expect(employee).toEqual(inactiveEmployee);

        expect(

            await getEmployeeRecords()

        ).toEqual([

            defaultEmployee,

            customEmployee,

            inactiveEmployee

        ]);

        await verifyDashboard({

            total: 3,

            active: 2,

            payroll: 125000,

            leave: 24

        });

        successfulRegistrations++;

        completedScenarios++;

        console.log('SC_010 - PASSED');
    });


    // ======================================
    // SC_011 TO SC_014 - NEGATIVE SCENARIOS
    // ======================================

    const invalidScenarios = [

        {

            id: 'SC_011',

            description: 'Duplicate employee',

            changes: {

                id: 'EMP001'

            },

            expected:
                'Employee ID already exists'
        },

        {

            id: 'SC_012',

            description: 'Empty name',

            changes: {

                name: ''

            },

            expected:
                'Employee name is required'
        },

        {

            id: 'SC_013',

            description: 'Zero salary',

            changes: {

                salary: 0

            },

            expected:
                'Salary must be greater than zero'
        },

        {

            id: 'SC_014',

            description: 'Invalid email',

            changes: {

                email: 'invalid-email'

            },

            expected:
                'Invalid email address'
        }

    ];


    for (const scenario of invalidScenarios) {

        await test.step(

            scenario.id + ' - ' + scenario.description,

            async () => {

                const recordsBefore =
                    await getEmployeeRecords();

                const employeeData = {

                    id: 'EMP004',

                    ...scenario.changes

                };

                await registerEmployee(

                    employeeData,

                    {

                        expectedMessage:
                            scenario.expected

                    }
                );

                expect(

                    await getEmployeeRecords()

                ).toEqual(recordsBefore);

                await verifyDashboard({

                    total: 3,

                    active: 2,

                    payroll: 125000,

                    leave: 24

                });

                rejectedRegistrations++;

                completedScenarios++;

                console.log(

                    scenario.id,

                    '|', scenario.expected,

                    '| PASSED'
                );
            }
        );
    }


    // ======================================
    // SC_015 - CONFIGURABLE TIMEOUTS
    // ======================================

    await test.step('SC_015 - Configurable timeouts', async () => {

        // Default timeout.

        await restoreDefaults();

        // Explicit custom timeout.

        await restoreDefaults(10000);

        // Skip the value parameter by passing
        // undefined and provide a custom timeout.

        await fillField(

            'Employee Name',

            undefined,

            10000
        );

        await expect(

            page.locator('#employeeName')

        ).toHaveValue('');

        // Restore the default department.

        await selectDepartment(

            undefined,

            10000
        );

        await expect(

            page.locator('#department')

        ).toHaveValue('HR');

        // Set an explicit false value.

        await setActiveStatus(false, 10000);

        await expect(

            page.locator('#active')

        ).not.toBeChecked();

        await restoreDefaults(10000);

        // Verify that the helper forwards a timeout
        // to Playwright for a nonexistent button.

        await expect(

            clickButton('Nonexistent Button', 300)

        ).rejects.toThrow(/Timeout/);

        completedScenarios++;

        console.log('Default Timeout: PASS');

        console.log('Custom Timeout: PASS');

        console.log('Timeout Forwarding: PASS');

        console.log('SC_015 - PASSED');
    });


    // ======================================
    // SC_016 - INDEPENDENT DEFAULT OBJECTS
    // ======================================

    await test.step('SC_016 - Independent default objects', async () => {

        const firstEmployee = createEmployee();

        const secondEmployee = createEmployee();

        expect(firstEmployee)
            .not.toBe(secondEmployee);

        firstEmployee.name = 'Modified Employee';

        firstEmployee.salary = 999999;

        firstEmployee.active = false;

        expect(secondEmployee)
            .toEqual(defaultEmployee);

        expect(createEmployee())
            .toEqual(defaultEmployee);

        const customInput = {

            name: 'Temporary Employee',

            salary: 65000

        };

        const originalInput = {

            ...customInput

        };

        const generatedEmployee =
            createEmployee(customInput);

        expect(generatedEmployee.salary)
            .toBe(65000);

        expect(customInput)
            .toEqual(originalInput);

        completedScenarios++;

        console.log('Independent Objects: PASS');

        console.log('Input Object Preservation: PASS');

        console.log('SC_016 - PASSED');
    });


    // ======================================
    // SC_017 - FINAL RECORD VALIDATION
    // ======================================

    await test.step('SC_017 - Verify records and payroll', async () => {

        const records = await getEmployeeRecords();

        expect(records).toEqual([

            defaultEmployee,

            customEmployee,

            inactiveEmployee

        ]);

        const activeEmployees = records.filter(

            employee => employee.active

        );

        const inactiveEmployees = records.filter(

            employee => !employee.active

        );

        const payroll = records.reduce(

            (sum, employee) => sum + employee.salary,

            0
        );

        const activePayroll = activeEmployees.reduce(

            (sum, employee) => sum + employee.salary,

            0
        );

        const leave = records.reduce(

            (sum, employee) => sum + employee.leave,

            0
        );

        expect(records.length).toBe(3);

        expect(activeEmployees.length).toBe(2);

        expect(inactiveEmployees.length).toBe(1);

        expect(payroll).toBe(125000);

        expect(activePayroll).toBe(80000);

        expect(payroll * 12).toBe(1500000);

        expect(leave).toBe(24);

        expect(records[2].leave).toBe(0);

        expect(records[2].active).toBe(false);

        await verifyDashboard({

            total: 3,

            active: 2,

            payroll: 125000,

            leave: 24

        });

        console.log('Total Employees:', records.length);

        console.log('Active Employees:', activeEmployees.length);

        console.log('Inactive Employees:', inactiveEmployees.length);

        console.log('Monthly Payroll:', payroll);

        console.log('Active Payroll:', activePayroll);

        console.log('Annual Payroll:', payroll * 12);

        console.log('Total Leave Balance:', leave);

        completedScenarios++;

        console.log('SC_017 - PASSED');
    });


    // ======================================
    // SC_018 - RESET APPLICATION
    // ======================================

    await test.step('SC_018 - Reset application', async () => {

        await resetApplication();

        expect(

            await getEmployeeRecords()

        ).toEqual([]);

        await verifyForm(defaultEmployee);

        await verifyDashboard();

        completedScenarios++;

        console.log('SC_018 - PASSED');
    });


    // ======================================
    // FINAL ASSERTIONS
    // ======================================

    expect(completedScenarios).toBe(18);

    expect(successfulRegistrations).toBe(3);

    expect(rejectedRegistrations).toBe(5);


    // ======================================
    // FINAL VALIDATION SUMMARY
    // ======================================

    console.log('\n==============================');

    console.log('FUN_004 - VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Reusable Functions Implemented: 14');

    console.log('Total Scenarios:', completedScenarios);

    console.log(
        'Successful Registrations:',
        successfulRegistrations
    );

    console.log(
        'Expected Rejected Registrations:',
        rejectedRegistrations
    );

    console.log('Default Employee Data: PASS');

    console.log('Partial Overrides: PASS');

    console.log('Explicit Undefined Handling: PASS');

    console.log('Explicit Null Handling: PASS');

    console.log('Zero Value Preservation: PASS');

    console.log('False Value Preservation: PASS');

    console.log('Empty String Validation: PASS');

    console.log('Default Timeout Validation: PASS');

    console.log('Custom Timeout Validation: PASS');

    console.log('Timeout Forwarding: PASS');

    console.log('Independent Default Objects: PASS');

    console.log('Input Object Preservation: PASS');

    console.log('Employee Registration Validation: PASS');

    console.log('Duplicate Employee Validation: PASS');

    console.log('Dashboard Validation: PASS');

    console.log('Data Integrity Validation: PASS');

    console.log('Application Reset Validation: PASS');

    console.log('Final Employee Count: 0');

    console.log('Final Monthly Payroll: 0');

    console.log('Default Form Restoration: PASS');

    console.log('==============================');

    console.log('FUN_004 - PASSED');

    console.log('==============================');

});



// ==========================================
// FUN_005 - ARROW FUNCTIONS AND EMPLOYEE TABLES
// ==========================================

test('FUN_005 - Verify arrow functions and employee tables', async ({ page }) => {

    test.setTimeout(300000);

    // ======================================
    // EXPECTED EMPLOYEE DATA
    // ======================================

    const expectedEmployees = [
        {
            id: 'EMP001',
            name: 'Robert James',
            department: 'DEV',
            salary: 50000,
            leave: 12,
            active: true
        },
        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            department: 'QA',
            salary: 40000,
            leave: 0,
            active: true
        },
        {
            id: 'EMP003',
            name: 'David Smith',
            department: 'HR',
            salary: 45000,
            leave: 8,
            active: false
        },
        {
            id: 'EMP004',
            name: 'James Martin',
            department: 'DEV',
            salary: 60000,
            leave: 5,
            active: true
        },
        {
            id: 'EMP005',
            name: 'Emily Brown',
            department: 'QA',
            salary: 35000,
            leave: 10,
            active: false
        },
        {
            id: 'EMP006',
            name: 'Michael Johnson',
            department: 'FIN',
            salary: 70000,
            leave: 15,
            active: true
        },
        {
            id: 'EMP007',
            name: 'Jessica Davis',
            department: 'HR',
            salary: 55000,
            leave: 6,
            active: true
        },
        {
            id: 'EMP008',
            name: 'Daniel Taylor',
            department: 'DEV',
            salary: 65000,
            leave: 4,
            active: false
        }
    ];

    const originalSnapshot = expectedEmployees.map(
        employee => ({ ...employee })
    );


    // ======================================
    // SIMULATED APPLICATION
    // ======================================

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Analytics Dashboard</title>

            <style>
                * {
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, sans-serif;
                    background: #eef3f8;
                    color: #24364b;
                    padding: 25px;
                }

                .container {
                    max-width: 1200px;
                    margin: auto;
                }

                h1 {
                    color: #244c80;
                }

                .summary {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 12px;
                    margin-bottom: 20px;
                }

                .card, .panel {
                    background: white;
                    padding: 20px;
                    border-radius: 8px;
                    margin-bottom: 15px;
                }

                .card span {
                    display: block;
                    color: #244c80;
                    font-size: 24px;
                    font-weight: bold;
                    margin-top: 10px;
                }

                .filters {
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr 1fr;
                    gap: 12px;
                }

                label {
                    display: block;
                    margin-bottom: 6px;
                    font-weight: bold;
                }

                input, select {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #cbd5e1;
                    border-radius: 5px;
                }

                button {
                    background: #244c80;
                    color: white;
                    padding: 10px 18px;
                    border: none;
                    border-radius: 5px;
                    margin-top: 15px;
                    cursor: pointer;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th, td {
                    padding: 12px;
                    border-bottom: 1px solid #e2e8f0;
                    text-align: left;
                }

                th {
                    background: #244c80;
                    color: white;
                }

                #message {
                    color: #244c80;
                    font-weight: bold;
                }
            </style>
        </head>

        <body>

            <div class="container">

                <h1>Employee Analytics Dashboard</h1>

                <div class="summary">

                    <div class="card">
                        Matching Employees
                        <span id="totalEmployees">0</span>
                    </div>

                    <div class="card">
                        Active Employees
                        <span id="activeEmployees">0</span>
                    </div>

                    <div class="card">
                        Monthly Payroll
                        <span id="monthlyPayroll">0</span>
                    </div>

                    <div class="card">
                        Total Leave Balance
                        <span id="totalLeave">0</span>
                    </div>

                </div>

                <section class="panel">

                    <h2>Employee Filters</h2>

                    <div class="filters">

                        <div>
                            <label for="search">
                                Search Employees
                            </label>

                            <input id="search"
                                placeholder="Search ID or name">
                        </div>

                        <div>
                            <label for="department">
                                Department
                            </label>

                            <select id="department">
                                <option value="All">All</option>
                                <option value="HR">HR</option>
                                <option value="QA">QA</option>
                                <option value="DEV">Development</option>
                                <option value="FIN">Finance</option>
                            </select>
                        </div>

                        <div>
                            <label for="status">Status</label>

                            <select id="status">
                                <option value="All">All</option>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>

                        <div>
                            <label for="sort">Salary Sort</label>

                            <select id="sort">
                                <option value="default">Default</option>
                                <option value="asc">Ascending</option>
                                <option value="desc">Descending</option>
                            </select>
                        </div>

                    </div>

                    <button id="resetButton">
                        Reset Filters
                    </button>

                    <p id="message" role="status"></p>

                </section>

                <section class="panel">

                    <h2>Employee Records</h2>

                    <table id="employeeTable">

                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Department</th>
                                <th>Salary</th>
                                <th>Leave</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody></tbody>

                    </table>

                </section>

            </div>

            <script>

                const employees = [
                    ['EMP001', 'Robert James', 'DEV', 50000, 12, true],
                    ['EMP002', 'Sarah Wilson', 'QA', 40000, 0, true],
                    ['EMP003', 'David Smith', 'HR', 45000, 8, false],
                    ['EMP004', 'James Martin', 'DEV', 60000, 5, true],
                    ['EMP005', 'Emily Brown', 'QA', 35000, 10, false],
                    ['EMP006', 'Michael Johnson', 'FIN', 70000, 15, true],
                    ['EMP007', 'Jessica Davis', 'HR', 55000, 6, true],
                    ['EMP008', 'Daniel Taylor', 'DEV', 65000, 4, false]
                ].map(row => ({
                    id: row[0],
                    name: row[1],
                    department: row[2],
                    salary: row[3],
                    leave: row[4],
                    active: row[5]
                }));

                const element = id =>
                    document.getElementById(id);

                const getFilteredEmployees = () => {

                    const search = element('search')
                        .value.trim().toLowerCase();

                    const department =
                        element('department').value;

                    const status =
                        element('status').value;

                    const sort =
                        element('sort').value;

                    const records = employees.filter(employee => {

                        const searchMatch =
                            employee.id.toLowerCase().includes(search) ||
                            employee.name.toLowerCase().includes(search);

                        const departmentMatch =
                            department === 'All' ||
                            employee.department === department;

                        const statusMatch =
                            status === 'All' ||
                            (status === 'Active'
                                ? employee.active
                                : !employee.active);

                        return searchMatch &&
                            departmentMatch &&
                            statusMatch;
                    });

                    if (sort === 'asc') {

                        records.sort(
                            (a, b) => a.salary - b.salary
                        );

                    } else if (sort === 'desc') {

                        records.sort(
                            (a, b) => b.salary - a.salary
                        );
                    }

                    return records;
                };

                const renderDashboard = records => {

                    element('totalEmployees').textContent =
                        records.length;

                    element('activeEmployees').textContent =
                        records.filter(
                            employee => employee.active
                        ).length;

                    element('monthlyPayroll').textContent =
                        records.reduce(
                            (sum, employee) => sum + employee.salary,
                            0
                        );

                    element('totalLeave').textContent =
                        records.reduce(
                            (sum, employee) => sum + employee.leave,
                            0
                        );
                };

                const renderTable = records => {

                    const tbody = document.querySelector(
                        '#employeeTable tbody'
                    );

                    tbody.replaceChildren();

                    records.forEach(employee => {

                        const row =
                            document.createElement('tr');

                        const values = [
                            employee.id,
                            employee.name,
                            employee.department,
                            employee.salary,
                            employee.leave,
                            employee.active
                                ? 'Active'
                                : 'Inactive'
                        ];

                        values.forEach(value => {

                            const cell =
                                document.createElement('td');

                            cell.textContent = value;

                            row.appendChild(cell);
                        });

                        tbody.appendChild(row);
                    });

                    element('message').textContent =
                        records.length === 0
                            ? 'No matching employees'
                            : records.length + ' employee records found';
                };

                const refreshApplication = () => {

                    const records = getFilteredEmployees();

                    renderTable(records);

                    renderDashboard(records);
                };

                const resetFilters = () => {

                    element('search').value = '';

                    element('department').value = 'All';

                    element('status').value = 'All';

                    element('sort').value = 'default';

                    refreshApplication();
                };

                element('search').addEventListener(
                    'input',
                    refreshApplication
                );

                ['department', 'status', 'sort'].forEach(id => {

                    element(id).addEventListener(
                        'change',
                        refreshApplication
                    );
                });

                element('resetButton').addEventListener(
                    'click',
                    resetFilters
                );

                refreshApplication();

            </script>

        </body>
        </html>
    `);


    // ======================================
    // REUSABLE ARROW FUNCTIONS
    // ======================================

    // 1. Extract employee records.

    const getEmployeeRecords = async () =>

        await page.locator(
            '#employeeTable tbody tr'
        ).evaluateAll(rows =>

            rows.map(row => {

                const cells = Array.from(
                    row.querySelectorAll('td')
                ).map(cell => cell.textContent.trim());

                return {
                    id: cells[0],
                    name: cells[1],
                    department: cells[2],
                    salary: Number(cells[3]),
                    leave: Number(cells[4]),
                    active: cells[5] === 'Active'
                };
            })
        );


    // 2. Extract employee IDs.

    const getEmployeeIds = records =>
        records.map(employee => employee.id);


    // 3. Extract employee names.

    const getEmployeeNames = records =>
        records.map(employee => employee.name);


    // 4. Filter active employees.

    const getActiveEmployees = records =>
        records.filter(employee => employee.active);


    // 5. Filter inactive employees.

    const getInactiveEmployees = records =>
        records.filter(employee => !employee.active);


    // 6. Find employee by ID.

    const findEmployee = (records, id) =>
        records.find(employee => employee.id === id);


    // 7. Find employee index.

    const findEmployeeIndex = (records, id) =>
        records.findIndex(employee => employee.id === id);


    // 8. Calculate total payroll.

    const calculatePayroll = records =>
        records.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );


    // 9. Calculate total leave.

    const calculateLeave = records =>
        records.reduce(
            (sum, employee) => sum + employee.leave,
            0
        );


    // 10. Filter by department.

    const filterByDepartment = (records, department) =>
        records.filter(
            employee => employee.department === department
        );


    // 11. Sort salary without modifying input.

    const sortBySalary = (records, direction = 'asc') =>

        [...records].sort(
            (a, b) => direction === 'asc'
                ? a.salary - b.salary
                : b.salary - a.salary
        );


    // 12. Generate employee summary.

    const summarizeEmployees = records => ({

        total: records.length,

        active: getActiveEmployees(records).length,

        inactive: getInactiveEmployees(records).length,

        payroll: calculatePayroll(records),

        activePayroll: calculatePayroll(
            getActiveEmployees(records)
        ),

        annualPayroll: calculatePayroll(records) * 12,

        averageSalary: records.length
            ? calculatePayroll(records) / records.length
            : 0,

        leave: calculateLeave(records)
    });


    // 13. Verify dashboard values.

    const verifyDashboard = async records => {

        const summary = summarizeEmployees(records);

        await expect(
            page.locator('#totalEmployees')
        ).toHaveText(String(summary.total));

        await expect(
            page.locator('#activeEmployees')
        ).toHaveText(String(summary.active));

        await expect(
            page.locator('#monthlyPayroll')
        ).toHaveText(String(summary.payroll));

        await expect(
            page.locator('#totalLeave')
        ).toHaveText(String(summary.leave));

        return summary;
    };


    // 14. Select department.

    const selectDepartment = async department =>

        await page.getByLabel(
            'Department',
            { exact: true }
        ).selectOption(department);


    // 15. Select status.

    const selectStatus = async status =>

        await page.getByLabel(
            'Status',
            { exact: true }
        ).selectOption(status);


    // 16. Search employees.

    const searchEmployees = async text =>

        await page.getByLabel(
            'Search Employees',
            { exact: true }
        ).fill(text);


    // 17. Select sorting order.

    const selectSort = async direction =>

        await page.getByLabel(
            'Salary Sort',
            { exact: true }
        ).selectOption(direction);


    // 18. Verify displayed records.

    const verifyRecords = async expected => {

        await expect(
            page.locator('#employeeTable tbody tr')
        ).toHaveCount(expected.length);

        const actual = await getEmployeeRecords();

        expect(actual).toEqual(expected);

        await verifyDashboard(expected);

        return actual;
    };


    // 19. Reset filters.

    const resetFilters = async () => {

        await page.getByRole('button', {
            name: 'Reset Filters',
            exact: true
        }).click();

        await expect(
            page.locator('#search')
        ).toHaveValue('');

        await expect(
            page.locator('#department')
        ).toHaveValue('All');

        await expect(
            page.locator('#status')
        ).toHaveValue('All');

        await expect(
            page.locator('#sort')
        ).toHaveValue('default');

        await verifyRecords(expectedEmployees);
    };


    let completedScenarios = 0;
    let departmentChecks = 0;
    let statusChecks = 0;
    let searchChecks = 0;
    let sortingChecks = 0;
    let combinedFilterChecks = 0;


    // ======================================
    // SC_001 - APPLICATION ELEMENTS
    // ======================================

    await test.step('SC_001 - Application elements', async () => {

        await expect(
            page.getByRole('heading', {
                name: 'Employee Analytics Dashboard',
                exact: true
            })
        ).toBeVisible();

        for (const label of [
            'Search Employees',
            'Department',
            'Status',
            'Salary Sort'
        ]) {

            await expect(
                page.getByLabel(label, {
                    exact: true
                })
            ).toBeVisible();
        }

        await expect(
            page.getByRole('button', {
                name: 'Reset Filters',
                exact: true
            })
        ).toBeVisible();

        await verifyRecords(expectedEmployees);

        completedScenarios++;

        console.log('SC_001 - PASSED');
    });


    // ======================================
    // SC_002 - EXTRACT TABLE DATA
    // ======================================

    await test.step('SC_002 - Extract employee table', async () => {

        const records = await getEmployeeRecords();

        expect(records.length).toBe(8);

        expect(records).toEqual(expectedEmployees);

        expect(Array.isArray(records)).toBe(true);

        console.log('Extracted Records:', records.length);

        completedScenarios++;

        console.log('SC_002 - PASSED');
    });


    // ======================================
    // SC_003 - MAP FUNCTION
    // ======================================

    await test.step('SC_003 - Map employee records', async () => {

        const records = await getEmployeeRecords();

        const ids = getEmployeeIds(records);

        const names = getEmployeeNames(records);

        const salaries = records.map(
            employee => employee.salary
        );

        const annualSalaries = records.map(employee => ({

            id: employee.id,

            annualSalary: employee.salary * 12
        }));

        expect(ids).toEqual([
            'EMP001', 'EMP002', 'EMP003', 'EMP004',
            'EMP005', 'EMP006', 'EMP007', 'EMP008'
        ]);

        expect(names.length).toBe(8);

        expect(salaries).toEqual([
            50000, 40000, 45000, 60000,
            35000, 70000, 55000, 65000
        ]);

        expect(annualSalaries[0]).toEqual({
            id: 'EMP001',
            annualSalary: 600000
        });

        expect(annualSalaries[7]).toEqual({
            id: 'EMP008',
            annualSalary: 780000
        });

        console.log('Employee IDs:', ids);

        console.log('Annual Salaries:', annualSalaries);

        completedScenarios++;

        console.log('SC_003 - PASSED');
    });


    // ======================================
    // SC_004 - FILTER FUNCTION
    // ======================================

    await test.step('SC_004 - Filter employee records', async () => {

        const records = await getEmployeeRecords();

        const active = getActiveEmployees(records);

        const inactive = getInactiveEmployees(records);

        expect(getEmployeeIds(active)).toEqual([
            'EMP001', 'EMP002', 'EMP004',
            'EMP006', 'EMP007'
        ]);

        expect(getEmployeeIds(inactive)).toEqual([
            'EMP003', 'EMP005', 'EMP008'
        ]);

        expect(active.length).toBe(5);

        expect(inactive.length).toBe(3);

        console.log('Active Employees:', active.length);

        console.log('Inactive Employees:', inactive.length);

        completedScenarios++;

        console.log('SC_004 - PASSED');
    });


    // ======================================
    // SC_005 - FIND FUNCTION
    // ======================================

    await test.step('SC_005 - Find employees', async () => {

        const records = await getEmployeeRecords();

        expect(
            findEmployee(records, 'EMP004')
        ).toEqual(expectedEmployees[3]);

        expect(
            findEmployee(records, 'EMP006').name
        ).toBe('Michael Johnson');

        expect(
            findEmployee(records, 'EMP999')
        ).toBeUndefined();

        completedScenarios++;

        console.log('SC_005 - PASSED');
    });


    // ======================================
    // SC_006 - FINDINDEX FUNCTION
    // ======================================

    await test.step('SC_006 - Find employee index', async () => {

        const records = await getEmployeeRecords();

        expect(
            findEmployeeIndex(records, 'EMP001')
        ).toBe(0);

        expect(
            findEmployeeIndex(records, 'EMP004')
        ).toBe(3);

        expect(
            findEmployeeIndex(records, 'EMP008')
        ).toBe(7);

        expect(
            findEmployeeIndex(records, 'EMP999')
        ).toBe(-1);

        completedScenarios++;

        console.log('SC_006 - PASSED');
    });


    // ======================================
    // SC_007 - SOME AND EVERY
    // ======================================

    await test.step('SC_007 - Some and every validations', async () => {

        const records = await getEmployeeRecords();

        expect(
            records.some(employee => employee.salary >= 70000)
        ).toBe(true);

        expect(
            records.some(employee => employee.salary > 100000)
        ).toBe(false);

        expect(
            records.some(employee => employee.leave === 0)
        ).toBe(true);

        expect(
            records.every(employee => employee.salary > 0)
        ).toBe(true);

        expect(
            records.every(employee => employee.active)
        ).toBe(false);

        expect(
            records.every(employee => employee.leave >= 0)
        ).toBe(true);

        expect(
            records.every(employee =>
                typeof employee.active === 'boolean'
            )
        ).toBe(true);

        completedScenarios++;

        console.log('SC_007 - PASSED');
    });


    // ======================================
    // SC_008 - REDUCE FUNCTION
    // ======================================

    await test.step('SC_008 - Payroll aggregation', async () => {

        const records = await getEmployeeRecords();

        const summary = summarizeEmployees(records);

        expect(summary).toEqual({
            total: 8,
            active: 5,
            inactive: 3,
            payroll: 420000,
            activePayroll: 275000,
            annualPayroll: 5040000,
            averageSalary: 52500,
            leave: 60
        });

        expect(
            calculatePayroll(getInactiveEmployees(records))
        ).toBe(145000);

        await verifyDashboard(records);

        console.log('Employee Summary:', summary);

        completedScenarios++;

        console.log('SC_008 - PASSED');
    });


    // ======================================
    // SC_009 - DEPARTMENT FILTERS
    // ======================================

    await test.step('SC_009 - Department filters', async () => {

        const scenarios = [
            {
                department: 'HR',
                ids: ['EMP003', 'EMP007'],
                payroll: 100000
            },
            {
                department: 'QA',
                ids: ['EMP002', 'EMP005'],
                payroll: 75000
            },
            {
                department: 'DEV',
                ids: ['EMP001', 'EMP004', 'EMP008'],
                payroll: 175000
            },
            {
                department: 'FIN',
                ids: ['EMP006'],
                payroll: 70000
            }
        ];

        for (const scenario of scenarios) {

            await selectDepartment(scenario.department);

            const expected = filterByDepartment(
                expectedEmployees,
                scenario.department
            );

            const actual = await verifyRecords(expected);

            expect(
                getEmployeeIds(actual)
            ).toEqual(scenario.ids);

            expect(
                calculatePayroll(actual)
            ).toBe(scenario.payroll);

            departmentChecks++;

            console.log(
                scenario.department,
                '| Records:', actual.length,
                '| PASS'
            );
        }

        await resetFilters();

        completedScenarios++;

        console.log('SC_009 - PASSED');
    });


    // ======================================
    // SC_010 - STATUS FILTERS
    // ======================================

    await test.step('SC_010 - Status filters', async () => {

        await selectStatus('Active');

        const active = await verifyRecords(
            getActiveEmployees(expectedEmployees)
        );

        expect(active.length).toBe(5);

        expect(calculatePayroll(active)).toBe(275000);

        statusChecks++;

        await selectStatus('Inactive');

        const inactive = await verifyRecords(
            getInactiveEmployees(expectedEmployees)
        );

        expect(inactive.length).toBe(3);

        expect(calculatePayroll(inactive)).toBe(145000);

        statusChecks++;

        await resetFilters();

        completedScenarios++;

        console.log('SC_010 - PASSED');
    });


    // ======================================
    // SC_011 - SEARCH EMPLOYEES
    // ======================================

    await test.step('SC_011 - Employee search', async () => {

        const scenarios = [
            {
                query: 'EMP001',
                ids: ['EMP001']
            },
            {
                query: 'Sarah',
                ids: ['EMP002']
            },
            {
                query: 'James',
                ids: ['EMP001', 'EMP004']
            },
            {
                query: 'michael',
                ids: ['EMP006']
            },
            {
                query: '  Jessica  ',
                ids: ['EMP007']
            },
            {
                query: 'EMP00',
                ids: getEmployeeIds(expectedEmployees)
            },
            {
                query: '',
                ids: getEmployeeIds(expectedEmployees)
            }
        ];

        for (const scenario of scenarios) {

            await searchEmployees(scenario.query);

            const expected = expectedEmployees.filter(
                employee => scenario.ids.includes(employee.id)
            );

            const actual = await verifyRecords(expected);

            expect(
                getEmployeeIds(actual)
            ).toEqual(scenario.ids);

            searchChecks++;

            console.log(
                'Search:', scenario.query || '(empty)',
                '| Matches:', actual.length,
                '| PASS'
            );
        }

        completedScenarios++;

        console.log('SC_011 - PASSED');
    });


    // ======================================
    // SC_012 - ASCENDING SALARY SORT
    // ======================================

    await test.step('SC_012 - Ascending salary sorting', async () => {

        await selectSort('asc');

        const expected = sortBySalary(
            expectedEmployees,
            'asc'
        );

        const actual = await verifyRecords(expected);

        expect(
            actual.map(employee => employee.salary)
        ).toEqual([
            35000, 40000, 45000, 50000,
            55000, 60000, 65000, 70000
        ]);

        expect(actual[0].id).toBe('EMP005');

        expect(actual[7].id).toBe('EMP006');

        sortingChecks++;

        completedScenarios++;

        console.log('SC_012 - PASSED');
    });


    // ======================================
    // SC_013 - DESCENDING SALARY SORT
    // ======================================

    await test.step('SC_013 - Descending salary sorting', async () => {

        await selectSort('desc');

        const expected = sortBySalary(
            expectedEmployees,
            'desc'
        );

        const actual = await verifyRecords(expected);

        expect(
            actual.map(employee => employee.salary)
        ).toEqual([
            70000, 65000, 60000, 55000,
            50000, 45000, 40000, 35000
        ]);

        expect(actual[0].id).toBe('EMP006');

        expect(actual[7].id).toBe('EMP005');

        sortingChecks++;

        await resetFilters();

        completedScenarios++;

        console.log('SC_013 - PASSED');
    });


    // ======================================
    // SC_014 - COMBINED FILTERS
    // ======================================

    await test.step('SC_014 - Combined employee filters', async () => {

        const scenarios = [
            {
                department: 'DEV',
                status: 'Active',
                sort: 'desc',
                ids: ['EMP004', 'EMP001']
            },
            {
                department: 'QA',
                status: 'Inactive',
                sort: 'asc',
                ids: ['EMP005']
            },
            {
                department: 'HR',
                status: 'Active',
                sort: 'asc',
                ids: ['EMP007']
            },
            {
                department: 'FIN',
                status: 'Inactive',
                sort: 'default',
                ids: []
            }
        ];

        for (const scenario of scenarios) {

            await selectDepartment(scenario.department);

            await selectStatus(scenario.status);

            await selectSort(scenario.sort);

            const expected = scenario.ids.map(
                id => findEmployee(expectedEmployees, id)
            );

            const actual = await verifyRecords(expected);

            expect(
                getEmployeeIds(actual)
            ).toEqual(scenario.ids);

            combinedFilterChecks++;

            console.log(
                scenario.department,
                '|', scenario.status,
                '| Records:', actual.length,
                '| PASS'
            );
        }

        await resetFilters();

        completedScenarios++;

        console.log('SC_014 - PASSED');
    });


    // ======================================
    // SC_015 - FUNCTION CHAINING
    // ======================================

    await test.step('SC_015 - Function chaining', async () => {

        const records = await getEmployeeRecords();

        const eligible = records

            .filter(employee => employee.active)

            .filter(employee => employee.salary >= 50000)

            .map(employee => ({

                id: employee.id,

                revisedSalary: Math.round(
                    employee.salary * 1.10
                )
            }));

        expect(eligible).toEqual([
            {
                id: 'EMP001',
                revisedSalary: 55000
            },
            {
                id: 'EMP004',
                revisedSalary: 66000
            },
            {
                id: 'EMP006',
                revisedSalary: 77000
            },
            {
                id: 'EMP007',
                revisedSalary: 60500
            }
        ]);

        const revisedPayroll = eligible.reduce(

            (sum, employee) =>
                sum + employee.revisedSalary,

            0
        );

        expect(revisedPayroll).toBe(258500);

        console.log('Eligible Employees:', eligible.length);

        console.log('Revised Eligible Payroll:', revisedPayroll);

        completedScenarios++;

        console.log('SC_015 - PASSED');
    });


    // ======================================
    // SC_016 - EMPTY RESULTS
    // ======================================

    await test.step('SC_016 - Empty employee results', async () => {

        await searchEmployees('EMP999');

        const records = await verifyRecords([]);

        expect(records).toEqual([]);

        expect(
            summarizeEmployees(records)
        ).toEqual({
            total: 0,
            active: 0,
            inactive: 0,
            payroll: 0,
            activePayroll: 0,
            annualPayroll: 0,
            averageSalary: 0,
            leave: 0
        });

        await expect(
            page.locator('#message')
        ).toHaveText('No matching employees');

        searchChecks++;

        await resetFilters();

        completedScenarios++;

        console.log('SC_016 - PASSED');
    });


    // ======================================
    // SC_017 - DATA INTEGRITY
    // ======================================

    await test.step('SC_017 - Data integrity', async () => {

        const records = await getEmployeeRecords();

        const snapshot = records.map(
            employee => ({ ...employee })
        );

        const sorted = sortBySalary(records, 'desc');

        expect(sorted[0].id).toBe('EMP006');

        // Sorting must not modify the input array.

        expect(records).toEqual(snapshot);

        // Extracted objects are separate from browser data.

        records[0].salary = 999999;

        records[0].name = 'External Modification';

        const freshRecords = await getEmployeeRecords();

        expect(freshRecords).toEqual(expectedEmployees);

        expect(freshRecords[0].salary).toBe(50000);

        expect(freshRecords[0].name).toBe('Robert James');

        expect(expectedEmployees).toEqual(originalSnapshot);

        expect(
            new Set(getEmployeeIds(freshRecords)).size
        ).toBe(8);

        completedScenarios++;

        console.log('Original Array Preservation: PASS');

        console.log('Browser Data Isolation: PASS');

        console.log('Unique Employee IDs: PASS');

        console.log('SC_017 - PASSED');
    });


    // ======================================
    // SC_018 - FINAL APPLICATION RESET
    // ======================================

    await test.step('SC_018 - Reset application', async () => {

        await selectDepartment('DEV');

        await selectStatus('Active');

        await selectSort('desc');

        await searchEmployees('James');

        await resetFilters();

        const records = await getEmployeeRecords();

        expect(records).toEqual(expectedEmployees);

        await expect(
            page.locator('#message')
        ).toHaveText('8 employee records found');

        completedScenarios++;

        console.log('SC_018 - PASSED');
    });


    // ======================================
    // FINAL ASSERTIONS
    // ======================================

    expect(completedScenarios).toBe(18);

    expect(departmentChecks).toBe(4);

    expect(statusChecks).toBe(2);

    expect(searchChecks).toBe(8);

    expect(sortingChecks).toBe(2);

    expect(combinedFilterChecks).toBe(4);

    const finalRecords = await getEmployeeRecords();

    const finalSummary = summarizeEmployees(finalRecords);


    // ======================================
    // FINAL VALIDATION SUMMARY
    // ======================================

    console.log('\n==============================');

    console.log('FUN_005 - VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Reusable Arrow Functions: 19');

    console.log('Total Scenarios:', completedScenarios);

    console.log('Map Function Validation: PASS');

    console.log('Filter Function Validation: PASS');

    console.log('Find Function Validation: PASS');

    console.log('FindIndex Validation: PASS');

    console.log('Some and Every Validation: PASS');

    console.log('Reduce Function Validation: PASS');

    console.log('Department Filter Checks:', departmentChecks);

    console.log('Status Filter Checks:', statusChecks);

    console.log('Search Checks:', searchChecks);

    console.log('Sorting Checks:', sortingChecks);

    console.log('Combined Filter Checks:', combinedFilterChecks);

    console.log('Function Chaining: PASS');

    console.log('Empty Results Validation: PASS');

    console.log('Original Array Preservation: PASS');

    console.log('Browser Data Isolation: PASS');

    console.log('Application Reset Validation: PASS');

    console.log('Final Employees:', finalSummary.total);

    console.log('Active Employees:', finalSummary.active);

    console.log('Inactive Employees:', finalSummary.inactive);

    console.log('Monthly Payroll:', finalSummary.payroll);

    console.log('Active Payroll:', finalSummary.activePayroll);

    console.log('Annual Payroll:', finalSummary.annualPayroll);

    console.log('Average Salary:', finalSummary.averageSalary);

    console.log('Total Leave Balance:', finalSummary.leave);

    console.log('==============================');

    console.log('FUN_005 - PASSED');

    console.log('==============================');

});



// ==========================================
// FUN_006 - REST PARAMETER VALIDATION UTILITIES
// ==========================================

test('FUN_006 - Verify rest parameter validation utilities', async ({ page }) => {

    test.setTimeout(300000);

    // ======================================
    // SIMULATED APPLICATION
    // ======================================

    await page.setContent(String.raw`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Bulk Registration Portal</title>

            <style>
                * {
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, sans-serif;
                    background: #eef3f8;
                    color: #24364b;
                    padding: 25px;
                }

                main {
                    max-width: 1100px;
                    margin: auto;
                }

                h1 {
                    color: #244c80;
                }

                section {
                    background: white;
                    padding: 20px;
                    border-radius: 8px;
                    margin-bottom: 20px;
                }

                .grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                }

                .summary {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 15px;
                }

                .metric {
                    background: #f1f5f9;
                    padding: 15px;
                    border-radius: 6px;
                }

                .metric span {
                    display: block;
                    font-size: 24px;
                    font-weight: bold;
                    margin-top: 8px;
                    color: #244c80;
                }

                label {
                    display: block;
                    font-weight: bold;
                    margin-bottom: 5px;
                }

                input:not([type="checkbox"]), select {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #cbd5e1;
                    border-radius: 5px;
                }

                button {
                    background: #244c80;
                    color: white;
                    border: none;
                    padding: 10px 18px;
                    border-radius: 5px;
                    margin-top: 15px;
                    cursor: pointer;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th, td {
                    padding: 10px;
                    border-bottom: 1px solid #e2e8f0;
                    text-align: left;
                }

                th {
                    background: #244c80;
                    color: white;
                }

                #message {
                    min-height: 25px;
                    font-weight: bold;
                }

                .success {
                    color: #16805b;
                }

                .error {
                    color: #c62828;
                }
            </style>
        </head>

        <body>
            <main>

                <h1>Employee Bulk Registration Portal</h1>

                <section class="summary">

                    <div class="metric">
                        Total Employees
                        <span id="totalEmployees">0</span>
                    </div>

                    <div class="metric">
                        Active Employees
                        <span id="activeEmployees">0</span>
                    </div>

                    <div class="metric">
                        Monthly Payroll
                        <span id="monthlyPayroll">0</span>
                    </div>

                    <div class="metric">
                        Total Leave
                        <span id="totalLeave">0</span>
                    </div>

                </section>

                <section>

                    <h2>Register Employee</h2>

                    <div class="grid">

                        <div>
                            <label for="employeeId">
                                Employee ID
                            </label>
                            <input id="employeeId">
                        </div>

                        <div>
                            <label for="employeeName">
                                Employee Name
                            </label>
                            <input id="employeeName">
                        </div>

                        <div>
                            <label for="email">Email</label>
                            <input id="email">
                        </div>

                        <div>
                            <label for="department">
                                Department
                            </label>

                            <select id="department">
                                <option value="">Select Department</option>
                                <option value="HR">Human Resources</option>
                                <option value="QA">Quality Assurance</option>
                                <option value="DEV">Development</option>
                                <option value="FIN">Finance</option>
                            </select>
                        </div>

                        <div>
                            <label for="salary">Monthly Salary</label>
                            <input id="salary" type="number">
                        </div>

                        <div>
                            <label for="leave">Leave Balance</label>
                            <input id="leave" type="number">
                        </div>

                    </div>

                    <p>
                        <label for="active">
                            <input id="active" type="checkbox" checked>
                            Active Employee
                        </label>
                    </p>

                    <button id="registerButton">
                        Register Employee
                    </button>

                    <button id="clearButton">
                        Clear Form
                    </button>

                    <button id="resetButton">
                        Reset Application
                    </button>

                    <p id="message" role="status"></p>

                </section>

                <section>

                    <h2>Registered Employees</h2>

                    <table id="employeeTable">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Salary</th>
                                <th>Leave</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody></tbody>
                    </table>

                </section>

            </main>

            <script>

                const employees = [];

                const element = id =>
                    document.getElementById(id);

                function showMessage(message, success) {

                    element('message').textContent = message;

                    element('message').className =
                        success ? 'success' : 'error';
                }

                function clearForm() {

                    [
                        'employeeId',
                        'employeeName',
                        'email',
                        'department',
                        'salary',
                        'leave'
                    ].forEach(id => {

                        element(id).value = '';

                    });

                    element('active').checked = true;
                }

                function renderApplication() {

                    const tbody = document.querySelector(
                        '#employeeTable tbody'
                    );

                    tbody.replaceChildren();

                    for (const employee of employees) {

                        const row =
                            document.createElement('tr');

                        const values = [
                            employee.id,
                            employee.name,
                            employee.email,
                            employee.department,
                            employee.salary,
                            employee.leave,
                            employee.active
                                ? 'Active'
                                : 'Inactive'
                        ];

                        for (const value of values) {

                            const cell =
                                document.createElement('td');

                            cell.textContent = value;

                            row.appendChild(cell);
                        }

                        tbody.appendChild(row);
                    }

                    element('totalEmployees').textContent =
                        employees.length;

                    element('activeEmployees').textContent =
                        employees.filter(
                            employee => employee.active
                        ).length;

                    element('monthlyPayroll').textContent =
                        employees.reduce(
                            (sum, employee) =>
                                sum + employee.salary,
                            0
                        );

                    element('totalLeave').textContent =
                        employees.reduce(
                            (sum, employee) =>
                                sum + employee.leave,
                            0
                        );
                }

                function registerEmployee() {

                    const id =
                        element('employeeId').value.trim();

                    const name =
                        element('employeeName').value.trim();

                    const email =
                        element('email').value.trim();

                    const department =
                        element('department').value;

                    const salaryText =
                        element('salary').value;

                    const leaveText =
                        element('leave').value;

                    const salary = Number(salaryText);

                    const leave = Number(leaveText);

                    const active =
                        element('active').checked;

                    const errors = [];

                    if (!id) {
                        errors.push('Employee ID is required');
                    }

                    if (!name) {
                        errors.push('Employee name is required');
                    }

                    if (
                        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                    ) {
                        errors.push('Invalid email address');
                    }

                    if (!department) {
                        errors.push('Department is required');
                    }

                    if (
                        salaryText === '' ||
                        !Number.isFinite(salary) ||
                        salary <= 0
                    ) {
                        errors.push('Invalid salary');
                    }

                    if (
                        leaveText === '' ||
                        !Number.isInteger(leave) ||
                        leave < 0
                    ) {
                        errors.push('Invalid leave balance');
                    }

                    if (errors.length > 0) {

                        showMessage(
                            errors.join(' | '),
                            false
                        );

                        return;
                    }

                    if (
                        employees.some(
                            employee => employee.id === id
                        )
                    ) {

                        showMessage(
                            'Employee ID already exists',
                            false
                        );

                        return;
                    }

                    employees.push({
                        id,
                        name,
                        email,
                        department,
                        salary,
                        leave,
                        active
                    });

                    renderApplication();

                    clearForm();

                    showMessage(
                        'Employee registered successfully',
                        true
                    );
                }

                element('registerButton')
                    .addEventListener(
                        'click',
                        registerEmployee
                    );

                element('clearButton')
                    .addEventListener('click', () => {

                        clearForm();

                        showMessage(
                            'Form cleared successfully',
                            true
                        );
                    });

                element('resetButton')
                    .addEventListener('click', () => {

                        employees.length = 0;

                        clearForm();

                        renderApplication();

                        showMessage(
                            'Application reset successfully',
                            true
                        );
                    });

                renderApplication();

            </script>

        </body>
        </html>
    `);


    // ======================================
    // REUSABLE FUNCTION 1 - BULK VISIBILITY
    // ======================================

    async function verifyVisible(...selectors) {

        for (const selector of selectors) {

            await expect(
                page.locator(selector)
            ).toBeVisible();
        }

        return selectors.length;
    }


    // ======================================
    // REUSABLE FUNCTION 2 - BULK ENABLED
    // ======================================

    async function verifyEnabled(...selectors) {

        for (const selector of selectors) {

            await expect(
                page.locator(selector)
            ).toBeEnabled();
        }

        return selectors.length;
    }


    // ======================================
    // REUSABLE FUNCTION 3 - BULK FIELD ENTRY
    // ======================================

    async function fillFields(...fields) {

        for (const [selector, value] of fields) {

            await page.locator(selector).fill(
                String(value ?? '')
            );
        }

        return fields.length;
    }


    // ======================================
    // REUSABLE FUNCTION 4 - BULK FIELD VALUES
    // ======================================

    async function verifyFieldValues(...fields) {

        for (const [selector, expected] of fields) {

            await expect(
                page.locator(selector)
            ).toHaveValue(
                String(expected ?? '')
            );
        }

        return fields.length;
    }


    // ======================================
    // REUSABLE FUNCTION 5 - BULK TEXT VALUES
    // ======================================

    async function verifyTextValues(...elements) {

        for (const [selector, expected] of elements) {

            await expect(
                page.locator(selector)
            ).toHaveText(String(expected));
        }

        return elements.length;
    }


    // ======================================
    // REUSABLE FUNCTION 6 - DROPDOWN OPTIONS
    // ======================================

    async function verifyDropdownOptions(
        selector,
        ...expectedOptions
    ) {

        const actualOptions = await page.locator(
            selector + ' option'
        ).evaluateAll(options =>

            options.map(option => option.value)

        );

        expect(actualOptions).toEqual(expectedOptions);

        return actualOptions.length;
    }


    // ======================================
    // REUSABLE FUNCTION 7 - FILL EMPLOYEE
    // ======================================

    async function fillEmployee(employee) {

        await fillFields(
            ['#employeeId', employee.id],
            ['#employeeName', employee.name],
            ['#email', employee.email],
            ['#salary', employee.salary],
            ['#leave', employee.leave]
        );

        await page.locator('#department')
            .selectOption(employee.department);

        await page.locator('#active')
            .setChecked(employee.active);
    }


    // ======================================
    // REUSABLE FUNCTION 8 - REGISTER ONE
    // ======================================

    async function registerEmployee(
        employee,
        expectedMessage =
            'Employee registered successfully'
    ) {

        await fillEmployee(employee);

        await page.locator('#registerButton').click();

        await expect(
            page.locator('#message')
        ).toHaveText(expectedMessage);
    }


    // ======================================
    // REUSABLE FUNCTION 9 - REGISTER MULTIPLE
    // ======================================

    async function registerEmployees(...employees) {

        for (const employee of employees) {

            await registerEmployee(employee);

            console.log(
                'Registered:',
                employee.id,
                employee.name
            );
        }

        return employees.length;
    }


    // ======================================
    // REUSABLE FUNCTION 10 - EXTRACT RECORDS
    // ======================================

    async function getEmployeeRecords() {

        return await page.locator(
            '#employeeTable tbody tr'
        ).evaluateAll(rows =>

            rows.map(row => {

                const cells = Array.from(
                    row.querySelectorAll('td')
                ).map(cell => cell.textContent.trim());

                return {
                    id: cells[0],
                    name: cells[1],
                    email: cells[2],
                    department: cells[3],
                    salary: Number(cells[4]),
                    leave: Number(cells[5]),
                    active: cells[6] === 'Active'
                };
            })
        );
    }


    // ======================================
    // REUSABLE FUNCTION 11 - VERIFY RECORDS
    // ======================================

    async function verifyEmployeeRecords(
        ...expectedEmployees
    ) {

        await expect(
            page.locator('#employeeTable tbody tr')
        ).toHaveCount(expectedEmployees.length);

        const actual = await getEmployeeRecords();

        expect(actual).toEqual(expectedEmployees);

        return actual.length;
    }


    // ======================================
    // REUSABLE FUNCTION 12 - VERIFY MESSAGES
    // ======================================

    async function verifyErrors(...expectedErrors) {

        const actualMessage = await page.locator(
            '#message'
        ).innerText();

        const actualErrors = actualMessage
            ? actualMessage.split(' | ')
            : [];

        expect(actualErrors).toEqual(expectedErrors);

        return expectedErrors.length;
    }


    // ======================================
    // REUSABLE FUNCTION 13 - NUMERIC REST
    // ======================================

    function calculateTotal(...numbers) {

        if (
            !numbers.every(
                number => Number.isFinite(number)
            )
        ) {

            throw new TypeError(
                'All arguments must be finite numbers'
            );
        }

        return numbers.reduce(
            (sum, number) => sum + number,
            0
        );
    }


    // ======================================
    // REUSABLE FUNCTION 14 - REST FORWARDING
    // ======================================

    async function verifyApplicationElements(
        ...selectors
    ) {

        const visible = await verifyVisible(
            ...selectors
        );

        const enabled = await verifyEnabled(
            ...selectors
        );

        return {
            visible,
            enabled
        };
    }


    // ======================================
    // REUSABLE FUNCTION 15 - MULTIPLE READS
    // ======================================

    async function readTextValues(...selectors) {

        return await Promise.all(

            selectors.map(
                selector =>
                    page.locator(selector).innerText()
            )

        );
    }


    // ======================================
    // REUSABLE FUNCTION 16 - PROPERTY CHECKS
    // ======================================

    function verifyProperties(
        actual,
        ...expectedProperties
    ) {

        for (const [property, expected] of expectedProperties) {

            expect(
                Object.hasOwn(actual, property)
            ).toBe(true);

            expect(actual[property]).toEqual(expected);
        }

        return expectedProperties.length;
    }


    // ======================================
    // REUSABLE FUNCTION 17 - CLEAR FIELDS
    // ======================================

    async function clearFields(...selectors) {

        for (const selector of selectors) {

            await page.locator(selector).fill('');

            await expect(
                page.locator(selector)
            ).toHaveValue('');
        }

        return selectors.length;
    }


    // ======================================
    // REUSABLE FUNCTION 18 - DASHBOARD
    // ======================================

    async function verifyDashboard(...employees) {

        const activeEmployees = employees.filter(
            employee => employee.active
        );

        const payroll = calculateTotal(
            ...employees.map(
                employee => employee.salary
            )
        );

        const leave = calculateTotal(
            ...employees.map(
                employee => employee.leave
            )
        );

        await verifyTextValues(
            ['#totalEmployees', employees.length],
            ['#activeEmployees', activeEmployees.length],
            ['#monthlyPayroll', payroll],
            ['#totalLeave', leave]
        );

        return {
            total: employees.length,
            active: activeEmployees.length,
            payroll,
            leave
        };
    }


    // ======================================
    // EXPECTED EMPLOYEE DATA
    // ======================================

    const employees = [
        {
            id: 'EMP001',
            name: 'Robert James',
            email: 'robert@example.com',
            department: 'DEV',
            salary: 50000,
            leave: 12,
            active: true
        },
        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            email: 'sarah@example.com',
            department: 'QA',
            salary: 40000,
            leave: 0,
            active: true
        },
        {
            id: 'EMP003',
            name: 'David Smith',
            email: 'david@example.com',
            department: 'HR',
            salary: 45000,
            leave: 8,
            active: false
        },
        {
            id: 'EMP004',
            name: 'James Martin',
            email: 'james@example.com',
            department: 'DEV',
            salary: 60000,
            leave: 5,
            active: true
        },
        {
            id: 'EMP005',
            name: 'Emily Brown',
            email: 'emily@example.com',
            department: 'QA',
            salary: 35000,
            leave: 10,
            active: false
        },
        {
            id: 'EMP006',
            name: 'Michael Johnson',
            email: 'michael@example.com',
            department: 'FIN',
            salary: 70000,
            leave: 15,
            active: true
        }
    ];

    const originalSnapshot = employees.map(
        employee => ({ ...employee })
    );

    const inputSelectors = [
        '#employeeId',
        '#employeeName',
        '#email',
        '#salary',
        '#leave'
    ];

    const formSelectors = [
        ...inputSelectors,
        '#department',
        '#active'
    ];

    const buttonSelectors = [
        '#registerButton',
        '#clearButton',
        '#resetButton'
    ];

    let completedScenarios = 0;

    let registeredEmployees = 0;

    let rejectedRegistrations = 0;

    let mandatoryErrors = 0;

    let propertyChecks = 0;

    let visibilityChecks = 0;

    let enabledChecks = 0;


    // ======================================
    // SC_001 - BULK VISIBILITY
    // ======================================

    await test.step('SC_001 - Bulk visibility', async () => {

        visibilityChecks = await verifyVisible(
            'h1',
            ...formSelectors,
            ...buttonSelectors,
            '#employeeTable'
        );

        expect(visibilityChecks).toBe(12);

        completedScenarios++;

        console.log('SC_001 - PASSED');
    });


    // ======================================
    // SC_002 - BULK ENABLED VALIDATION
    // ======================================

    await test.step('SC_002 - Bulk enabled validation', async () => {

        enabledChecks = await verifyEnabled(
            ...formSelectors,
            ...buttonSelectors
        );

        expect(enabledChecks).toBe(10);

        completedScenarios++;

        console.log('SC_002 - PASSED');
    });


    // ======================================
    // SC_003 - BULK FIELD ENTRY
    // ======================================

    await test.step('SC_003 - Bulk field entry', async () => {

        const filled = await fillFields(
            ['#employeeId', 'EMP001'],
            ['#employeeName', 'Robert James'],
            ['#email', 'robert@example.com'],
            ['#salary', 50000],
            ['#leave', 12]
        );

        expect(filled).toBe(5);

        await page.locator('#department')
            .selectOption('DEV');

        await page.locator('#active').check();

        completedScenarios++;

        console.log('SC_003 - PASSED');
    });


    // ======================================
    // SC_004 - BULK FIELD VALUE VALIDATION
    // ======================================

    await test.step('SC_004 - Bulk field values', async () => {

        const validated = await verifyFieldValues(
            ['#employeeId', 'EMP001'],
            ['#employeeName', 'Robert James'],
            ['#email', 'robert@example.com'],
            ['#salary', 50000],
            ['#leave', 12],
            ['#department', 'DEV']
        );

        expect(validated).toBe(6);

        await expect(
            page.locator('#active')
        ).toBeChecked();

        completedScenarios++;

        console.log('SC_004 - PASSED');
    });


    // ======================================
    // SC_005 - DROPDOWN REST ARGUMENTS
    // ======================================

    await test.step('SC_005 - Dropdown options', async () => {

        const optionCount = await verifyDropdownOptions(
            '#department',
            '',
            'HR',
            'QA',
            'DEV',
            'FIN'
        );

        expect(optionCount).toBe(5);

        completedScenarios++;

        console.log('SC_005 - PASSED');
    });


    // ======================================
    // SC_006 - BULK EMPLOYEE REGISTRATION
    // ======================================

    await test.step('SC_006 - Bulk employee registration', async () => {

        registeredEmployees = await registerEmployees(
            ...employees
        );

        expect(registeredEmployees).toBe(6);

        await expect(
            page.locator('#employeeTable tbody tr')
        ).toHaveCount(6);

        completedScenarios++;

        console.log('SC_006 - PASSED');
    });


    // ======================================
    // SC_007 - BULK EMPLOYEE RECORDS
    // ======================================

    await test.step('SC_007 - Bulk record verification', async () => {

        const count = await verifyEmployeeRecords(
            ...employees
        );

        expect(count).toBe(6);

        const records = await getEmployeeRecords();

        expect(records[1].leave).toBe(0);

        expect(records[2].active).toBe(false);

        completedScenarios++;

        console.log('SC_007 - PASSED');
    });


    // ======================================
    // SC_008 - BULK MANDATORY FIELD ERRORS
    // ======================================

    await test.step('SC_008 - Mandatory field validation', async () => {

        const invalidEmployee = {
            id: '',
            name: '',
            email: '',
            department: '',
            salary: '',
            leave: '',
            active: true
        };

        const expectedErrors = [
            'Employee ID is required',
            'Employee name is required',
            'Invalid email address',
            'Department is required',
            'Invalid salary',
            'Invalid leave balance'
        ];

        await registerEmployee(
            invalidEmployee,
            expectedErrors.join(' | ')
        );

        mandatoryErrors = await verifyErrors(
            ...expectedErrors
        );

        expect(mandatoryErrors).toBe(6);

        await verifyEmployeeRecords(...employees);

        rejectedRegistrations++;

        completedScenarios++;

        console.log('SC_008 - PASSED');
    });


    // ======================================
    // SC_009 - DUPLICATE EMPLOYEE
    // ======================================

    await test.step('SC_009 - Duplicate employee', async () => {

        const duplicate = {
            ...employees[0],
            name: 'Duplicate Employee'
        };

        await registerEmployee(
            duplicate,
            'Employee ID already exists'
        );

        await verifyErrors(
            'Employee ID already exists'
        );

        await verifyEmployeeRecords(...employees);

        rejectedRegistrations++;

        completedScenarios++;

        console.log('SC_009 - PASSED');
    });


    // ======================================
    // SC_010 - BULK DASHBOARD VALIDATION
    // ======================================

    await test.step('SC_010 - Dashboard validation', async () => {

        const summary = await verifyDashboard(
            ...employees
        );

        expect(summary).toEqual({
            total: 6,
            active: 4,
            payroll: 300000,
            leave: 50
        });

        console.log('Dashboard:', summary);

        completedScenarios++;

        console.log('SC_010 - PASSED');
    });


    // ======================================
    // SC_011 - MULTIPLE NUMERIC ARGUMENTS
    // ======================================

    await test.step('SC_011 - Numeric rest parameters', async () => {

        expect(
            calculateTotal(10, 20, 30)
        ).toBe(60);

        expect(
            calculateTotal(50000)
        ).toBe(50000);

        expect(
            calculateTotal(10, -5, 0)
        ).toBe(5);

        const salaries = employees.map(
            employee => employee.salary
        );

        expect(
            calculateTotal(...salaries)
        ).toBe(300000);

        expect(
            calculateTotal(...salaries) * 12
        ).toBe(3600000);

        expect(
            () => calculateTotal(10, '20')
        ).toThrow(TypeError);

        expect(
            () => calculateTotal(NaN)
        ).toThrow(TypeError);

        expect(
            () => calculateTotal(Infinity)
        ).toThrow(TypeError);

        completedScenarios++;

        console.log('SC_011 - PASSED');
    });


    // ======================================
    // SC_012 - REST AND SPREAD FORWARDING
    // ======================================

    await test.step('SC_012 - Rest and spread forwarding', async () => {

        const selectors = [
            '#employeeId',
            '#employeeName',
            '#email',
            '#registerButton'
        ];

        const result =
            await verifyApplicationElements(
                ...selectors
            );

        expect(result).toEqual({
            visible: 4,
            enabled: 4
        });

        visibilityChecks += result.visible;

        enabledChecks += result.enabled;

        completedScenarios++;

        console.log('SC_012 - PASSED');
    });


    // ======================================
    // SC_013 - ASYNCHRONOUS REST FUNCTIONS
    // ======================================

    await test.step('SC_013 - Multiple asynchronous reads', async () => {

        const results = await readTextValues(
            '#totalEmployees',
            '#activeEmployees',
            '#monthlyPayroll',
            '#totalLeave'
        );

        expect(results).toEqual([
            '6',
            '4',
            '300000',
            '50'
        ]);

        const numericValues = results.map(
            value => Number(value)
        );

        expect(numericValues).toEqual([
            6,
            4,
            300000,
            50
        ]);

        console.log('Concurrent Read Results:', results);

        completedScenarios++;

        console.log('SC_013 - PASSED');
    });


    // ======================================
    // SC_014 - EMPTY REST ARGUMENTS
    // ======================================

    await test.step('SC_014 - Empty arguments', async () => {

        expect(await verifyVisible()).toBe(0);

        expect(await verifyEnabled()).toBe(0);

        expect(await fillFields()).toBe(0);

        expect(await verifyFieldValues()).toBe(0);

        expect(await verifyTextValues()).toBe(0);

        expect(await registerEmployees()).toBe(0);

        expect(calculateTotal()).toBe(0);

        expect(await readTextValues()).toEqual([]);

        expect(await clearFields()).toBe(0);

        expect(verifyProperties({})).toBe(0);

        await verifyEmployeeRecords(...employees);

        completedScenarios++;

        console.log('Empty Argument Validation: PASS');

        console.log('SC_014 - PASSED');
    });


    // ======================================
    // SC_015 - DYNAMIC PROPERTY VALIDATION
    // ======================================

    await test.step('SC_015 - Dynamic property checks', async () => {

        const records = await getEmployeeRecords();

        for (const expected of employees) {

            const actual = records.find(
                employee =>
                    employee.id === expected.id
            );

            expect(actual).toBeDefined();

            propertyChecks += verifyProperties(
                actual,
                ['id', expected.id],
                ['name', expected.name],
                ['email', expected.email],
                ['department', expected.department],
                ['salary', expected.salary],
                ['leave', expected.leave],
                ['active', expected.active]
            );
        }

        expect(propertyChecks).toBe(42);

        expect(
            () => verifyProperties(
                records[0],
                ['unknownProperty', undefined]
            )
        ).toThrow();

        completedScenarios++;

        console.log('Property Checks:', propertyChecks);

        console.log('SC_015 - PASSED');
    });


    // ======================================
    // SC_016 - BULK FIELD RESET
    // ======================================

    await test.step('SC_016 - Bulk field reset', async () => {

        await fillEmployee(employees[2]);

        const cleared = await clearFields(
            ...inputSelectors
        );

        expect(cleared).toBe(5);

        await page.locator('#clearButton').click();

        await verifyFieldValues(
            ['#employeeId', ''],
            ['#employeeName', ''],
            ['#email', ''],
            ['#salary', ''],
            ['#leave', ''],
            ['#department', '']
        );

        await expect(
            page.locator('#active')
        ).toBeChecked();

        await expect(
            page.locator('#message')
        ).toHaveText('Form cleared successfully');

        await verifyEmployeeRecords(...employees);

        completedScenarios++;

        console.log('SC_016 - PASSED');
    });


    // ======================================
    // SC_017 - DATA INTEGRITY
    // ======================================

    await test.step('SC_017 - Employee data integrity', async () => {

        const records = await getEmployeeRecords();

        expect(records).toEqual(originalSnapshot);

        const active = records.filter(
            employee => employee.active
        );

        const inactive = records.filter(
            employee => !employee.active
        );

        const activePayroll = calculateTotal(
            ...active.map(
                employee => employee.salary
            )
        );

        const inactivePayroll = calculateTotal(
            ...inactive.map(
                employee => employee.salary
            )
        );

        expect(active.length).toBe(4);

        expect(inactive.length).toBe(2);

        expect(activePayroll).toBe(220000);

        expect(inactivePayroll).toBe(80000);

        expect(
            new Set(
                records.map(employee => employee.id)
            ).size
        ).toBe(6);

        // Changing extracted data must not change
        // the browser's employee records.

        records[0].salary = 999999;

        await verifyEmployeeRecords(
            ...originalSnapshot
        );

        expect(employees).toEqual(originalSnapshot);

        completedScenarios++;

        console.log('SC_017 - PASSED');
    });


    // ======================================
    // SC_018 - FINAL APPLICATION RESET
    // ======================================

    await test.step('SC_018 - Reset application', async () => {

        await page.locator('#resetButton').click();

        await expect(
            page.locator('#message')
        ).toHaveText(
            'Application reset successfully'
        );

        expect(
            await verifyEmployeeRecords()
        ).toBe(0);

        expect(
            await verifyDashboard()
        ).toEqual({
            total: 0,
            active: 0,
            payroll: 0,
            leave: 0
        });

        await verifyFieldValues(
            ['#employeeId', ''],
            ['#employeeName', ''],
            ['#email', ''],
            ['#salary', ''],
            ['#leave', ''],
            ['#department', '']
        );

        await expect(
            page.locator('#active')
        ).toBeChecked();

        completedScenarios++;

        console.log('SC_018 - PASSED');
    });


    // ======================================
    // FINAL ASSERTIONS
    // ======================================

    expect(completedScenarios).toBe(18);

    expect(registeredEmployees).toBe(6);

    expect(rejectedRegistrations).toBe(2);

    expect(mandatoryErrors).toBe(6);

    expect(propertyChecks).toBe(42);

    expect(visibilityChecks).toBe(16);

    expect(enabledChecks).toBe(14);


    // ======================================
    // FINAL VALIDATION SUMMARY
    // ======================================

    console.log('\n==============================');

    console.log('FUN_006 - VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Reusable Functions Implemented: 18');

    console.log('Total Scenarios:', completedScenarios);

    console.log('Visibility Checks:', visibilityChecks);

    console.log('Enabled Checks:', enabledChecks);

    console.log('Bulk Field Entry: PASS');

    console.log('Bulk Field Validation: PASS');

    console.log('Dropdown Options Validated: 5');

    console.log('Registered Employees:', registeredEmployees);

    console.log(
        'Expected Rejected Registrations:',
        rejectedRegistrations
    );

    console.log('Mandatory Errors Validated:', mandatoryErrors);

    console.log('Employee Property Checks:', propertyChecks);

    console.log('Bulk Record Validation: PASS');

    console.log('Duplicate Employee Validation: PASS');

    console.log('Numeric Rest Parameters: PASS');

    console.log('Invalid Numeric Input Validation: PASS');

    console.log('Rest and Spread Forwarding: PASS');

    console.log('Concurrent Read Validation: PASS');

    console.log('Empty Argument Validation: PASS');

    console.log('Zero Value Preservation: PASS');

    console.log('False Value Preservation: PASS');

    console.log('Bulk Field Reset: PASS');

    console.log('Browser Data Isolation: PASS');

    console.log('Original Dataset Preservation: PASS');

    console.log('Application Reset Validation: PASS');

    console.log('Final Employee Count: 0');

    console.log('Final Monthly Payroll: 0');

    console.log('==============================');

    console.log('FUN_006 - PASSED');

    console.log('==============================');

});



// ==========================================
// FUN_007 - CALLBACK-BASED TEST EXECUTION
// ==========================================

test('FUN_007 - Verify callback-based test execution', async ({ page }) => {

    test.setTimeout(300000);


    // ======================================
    // SIMULATED APPLICATION
    // ======================================

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Leave Management Portal</title>

            <style>
                * {
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, sans-serif;
                    background: #eef3f8;
                    color: #24364b;
                    padding: 25px;
                }

                main {
                    max-width: 1100px;
                    margin: auto;
                }

                h1 {
                    color: #244c80;
                }

                section {
                    background: white;
                    padding: 20px;
                    border-radius: 8px;
                    margin-bottom: 20px;
                }

                .summary {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 12px;
                }

                .metric {
                    background: #f1f5f9;
                    padding: 15px;
                    border-radius: 6px;
                }

                .metric span {
                    display: block;
                    font-size: 24px;
                    font-weight: bold;
                    color: #244c80;
                    margin-top: 8px;
                }

                label {
                    display: block;
                    font-weight: bold;
                    margin: 12px 0 6px;
                }

                input, select, textarea {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #cbd5e1;
                    border-radius: 5px;
                }

                button {
                    background: #244c80;
                    color: white;
                    padding: 10px 18px;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    margin-top: 15px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th, td {
                    padding: 10px;
                    text-align: left;
                    border-bottom: 1px solid #e2e8f0;
                }

                th {
                    background: #244c80;
                    color: white;
                }

                #message {
                    min-height: 25px;
                    font-weight: bold;
                }

                .success {
                    color: #16805b;
                }

                .error {
                    color: #c62828;
                }
            </style>
        </head>

        <body>

            <main>

                <h1>Employee Leave Management Portal</h1>

                <section class="summary">

                    <div class="metric">
                        Total Requests
                        <span id="totalRequests">0</span>
                    </div>

                    <div class="metric">
                        Approved Requests
                        <span id="approvedRequests">0</span>
                    </div>

                    <div class="metric">
                        Rejected Requests
                        <span id="rejectedRequests">0</span>
                    </div>

                    <div class="metric">
                        Approved Leave Days
                        <span id="approvedDays">0</span>
                    </div>

                </section>

                <section>

                    <h2>Submit Leave Request</h2>

                    <label for="employee">
                        Employee
                    </label>

                    <select id="employee">

                        <option value="EMP001">
                            Robert James
                        </option>

                        <option value="EMP002">
                            Sarah Wilson
                        </option>

                        <option value="EMP003">
                            David Smith
                        </option>

                        <option value="EMP004">
                            James Martin
                        </option>

                    </select>

                    <p>

                        Available Leave:

                        <strong id="availableLeave">12</strong>

                    </p>

                    <p>

                        Employee Status:

                        <strong id="employeeStatus">Active</strong>

                    </p>

                    <label for="days">
                        Leave Days
                    </label>

                    <input id="days" type="number">

                    <label for="reason">
                        Leave Reason
                    </label>

                    <textarea id="reason"></textarea>

                    <button id="submitButton">
                        Submit Leave Request
                    </button>

                    <button id="resetButton">
                        Reset Application
                    </button>

                    <p id="message" role="status"></p>

                </section>

                <section>

                    <h2>Employee Leave Balances</h2>

                    <table id="employeeTable">

                        <thead>

                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Balance</th>
                                <th>Status</th>
                            </tr>

                        </thead>

                        <tbody></tbody>

                    </table>

                </section>

                <section>

                    <h2>Transaction History</h2>

                    <table id="transactionTable">

                        <thead>

                            <tr>
                                <th>Request ID</th>
                                <th>Employee ID</th>
                                <th>Days</th>
                                <th>Result</th>
                                <th>Message</th>
                            </tr>

                        </thead>

                        <tbody></tbody>

                    </table>

                </section>

            </main>

            <script>

                const initialEmployees = [

                    {
                        id: 'EMP001',
                        name: 'Robert James',
                        balance: 12,
                        active: true
                    },

                    {
                        id: 'EMP002',
                        name: 'Sarah Wilson',
                        balance: 5,
                        active: true
                    },

                    {
                        id: 'EMP003',
                        name: 'David Smith',
                        balance: 8,
                        active: false
                    },

                    {
                        id: 'EMP004',
                        name: 'James Martin',
                        balance: 10,
                        active: true
                    }

                ];

                let employees = initialEmployees.map(
                    employee => ({ ...employee })
                );

                const transactions = [];

                const element = id =>
                    document.getElementById(id);


                function getSelectedEmployee() {

                    return employees.find(
                        employee =>
                            employee.id === element('employee').value
                    );
                }


                function updateEmployeeDetails() {

                    const employee = getSelectedEmployee();

                    element('availableLeave').textContent =
                        employee.balance;

                    element('employeeStatus').textContent =
                        employee.active
                            ? 'Active'
                            : 'Inactive';
                }


                function showMessage(message, success) {

                    element('message').textContent = message;

                    element('message').className =
                        success ? 'success' : 'error';
                }


                function createTableRow(values) {

                    const row = document.createElement('tr');

                    for (const value of values) {

                        const cell =
                            document.createElement('td');

                        cell.textContent = value;

                        row.appendChild(cell);
                    }

                    return row;
                }


                function renderEmployeeTable() {

                    const tbody = document.querySelector(
                        '#employeeTable tbody'
                    );

                    tbody.replaceChildren();

                    for (const employee of employees) {

                        tbody.appendChild(

                            createTableRow([
                                employee.id,
                                employee.name,
                                employee.balance,
                                employee.active
                                    ? 'Active'
                                    : 'Inactive'
                            ])

                        );
                    }
                }


                function renderTransactions() {

                    const tbody = document.querySelector(
                        '#transactionTable tbody'
                    );

                    tbody.replaceChildren();

                    for (const transaction of transactions) {

                        tbody.appendChild(

                            createTableRow([
                                transaction.id,
                                transaction.employeeId,
                                transaction.days,
                                transaction.result,
                                transaction.message
                            ])

                        );
                    }

                    const approved = transactions.filter(
                        transaction =>
                            transaction.result === 'Approved'
                    );

                    element('totalRequests').textContent =
                        transactions.length;

                    element('approvedRequests').textContent =
                        approved.length;

                    element('rejectedRequests').textContent =
                        transactions.length - approved.length;

                    element('approvedDays').textContent =
                        approved.reduce(
                            (sum, transaction) =>
                                sum + transaction.days,
                            0
                        );
                }


                function submitLeaveRequest() {

                    const employee = getSelectedEmployee();

                    const daysText = element('days').value;

                    const days = Number(daysText);

                    const reason =
                        element('reason').value.trim();

                    let success = false;

                    let message;

                    if (!employee.active) {

                        message = 'Employee is inactive';

                    } else if (
                        daysText === '' ||
                        !Number.isInteger(days) ||
                        days <= 0
                    ) {

                        message = 'Invalid leave days';

                    } else if (!reason) {

                        message = 'Leave reason is required';

                    } else if (days > employee.balance) {

                        message = 'Insufficient leave balance';

                    } else {

                        employee.balance -= days;

                        success = true;

                        message = 'Leave approved successfully';
                    }

                    transactions.push({

                        id: 'LR' +
                            String(transactions.length + 1)
                                .padStart(3, '0'),

                        employeeId: employee.id,

                        days,

                        result: success
                            ? 'Approved'
                            : 'Rejected',

                        message
                    });

                    updateEmployeeDetails();

                    renderEmployeeTable();

                    renderTransactions();

                    showMessage(message, success);
                }


                function resetApplication() {

                    employees = initialEmployees.map(
                        employee => ({ ...employee })
                    );

                    transactions.length = 0;

                    element('employee').value = 'EMP001';

                    element('days').value = '';

                    element('reason').value = '';

                    updateEmployeeDetails();

                    renderEmployeeTable();

                    renderTransactions();

                    showMessage(
                        'Application reset successfully',
                        true
                    );
                }


                element('employee').addEventListener(
                    'change',
                    updateEmployeeDetails
                );

                element('submitButton').addEventListener(
                    'click',
                    submitLeaveRequest
                );

                element('resetButton').addEventListener(
                    'click',
                    resetApplication
                );

                updateEmployeeDetails();

                renderEmployeeTable();

                renderTransactions();

            </script>

        </body>
        </html>
    `);


    // ======================================
    // EXECUTION COUNTERS
    // ======================================

    const executionHistory = [];

    const callbackHistory = [];

    let completedScenarios = 0;

    let successCallbacks = 0;

    let failureCallbacks = 0;

    let unexpectedErrorCallbacks = 0;


    // ======================================
    // FUNCTION 1 - EXECUTION WRAPPER
    // ======================================

    async function executeStep(name, callback) {

        if (typeof callback !== 'function') {

            throw new TypeError(
                'Callback must be a function'
            );
        }

        executionHistory.push({
            name,
            status: 'Started'
        });

        try {

            const result = await callback();

            executionHistory.push({
                name,
                status: 'Completed'
            });

            console.log(
                'Completed:',
                name
            );

            return result;

        } catch (error) {

            executionHistory.push({
                name,
                status: 'Failed'
            });

            console.log(
                'Execution error:',
                name,
                error.message
            );

            throw error;
        }
    }


    // ======================================
    // FUNCTION 2 - CALLBACK WITH ARGUMENTS
    // ======================================

    async function executeWithArguments(
        callback,
        ...args
    ) {

        if (typeof callback !== 'function') {

            throw new TypeError(
                'Callback must be a function'
            );
        }

        return await callback(...args);
    }


    // ======================================
    // FUNCTION 3 - SELECT EMPLOYEE
    // ======================================

    async function selectEmployee(employeeId) {

        await page.getByLabel('Employee', {
            exact: true
        }).selectOption(employeeId);
    }


    // ======================================
    // FUNCTION 4 - GET EMPLOYEE DETAILS
    // ======================================

    async function getSelectedEmployeeDetails() {

        const [
            id,
            balance,
            status
        ] = await Promise.all([

            page.locator('#employee').inputValue(),

            page.locator('#availableLeave').innerText(),

            page.locator('#employeeStatus').innerText()

        ]);

        return {
            id,
            balance: Number(balance),
            active: status === 'Active'
        };
    }


    // ======================================
    // FUNCTION 5 - GET EMPLOYEE TABLE
    // ======================================

    async function getEmployeeRecords() {

        return await page.locator(
            '#employeeTable tbody tr'
        ).evaluateAll(rows =>

            rows.map(row => {

                const cells = Array.from(
                    row.querySelectorAll('td')
                ).map(cell => cell.textContent.trim());

                return {
                    id: cells[0],
                    name: cells[1],
                    balance: Number(cells[2]),
                    active: cells[3] === 'Active'
                };
            })
        );
    }


    // ======================================
    // FUNCTION 6 - GET TRANSACTIONS
    // ======================================

    async function getTransactions() {

        return await page.locator(
            '#transactionTable tbody tr'
        ).evaluateAll(rows =>

            rows.map(row => {

                const cells = Array.from(
                    row.querySelectorAll('td')
                ).map(cell => cell.textContent.trim());

                return {
                    id: cells[0],
                    employeeId: cells[1],
                    days: Number(cells[2]),
                    result: cells[3],
                    message: cells[4]
                };
            })
        );
    }


    // ======================================
    // FUNCTION 7 - SUCCESS CALLBACK
    // ======================================

    async function onSuccess(transaction) {

        successCallbacks++;

        callbackHistory.push({
            employeeId: transaction.employeeId,
            type: 'Success',
            message: transaction.message
        });

        console.log(
            'SUCCESS CALLBACK:',
            transaction.employeeId,
            transaction.message
        );

        return 'Success handled';
    }


    // ======================================
    // FUNCTION 8 - FAILURE CALLBACK
    // ======================================

    async function onFailure(transaction) {

        failureCallbacks++;

        callbackHistory.push({
            employeeId: transaction.employeeId,
            type: 'Failure',
            message: transaction.message
        });

        console.log(
            'FAILURE CALLBACK:',
            transaction.employeeId,
            transaction.message
        );

        return 'Failure handled';
    }


    // ======================================
    // FUNCTION 9 - SUBMIT LEAVE REQUEST
    // ======================================

    async function submitLeaveRequest(

        request,

        successCallback,

        failureCallback

    ) {

        const transactionsBefore =
            await getTransactions();

        await selectEmployee(
            request.employeeId
        );

        await page.getByLabel('Leave Days', {
            exact: true
        }).fill(String(request.days));

        await page.getByLabel('Leave Reason', {
            exact: true
        }).fill(request.reason);

        await page.getByRole('button', {
            name: 'Submit Leave Request',
            exact: true
        }).click();

        await expect(

            page.locator('#transactionTable tbody tr')

        ).toHaveCount(
            transactionsBefore.length + 1
        );

        const transactions =
            await getTransactions();

        const transaction =
            transactions[transactions.length - 1];

        await expect(
            page.locator('#message')
        ).toHaveText(transaction.message);

        let callbackResult;

        if (transaction.result === 'Approved') {

            callbackResult = await successCallback(
                transaction
            );

        } else {

            callbackResult = await failureCallback(
                transaction
            );
        }

        return {
            transaction,
            callbackResult
        };
    }


    // ======================================
    // FUNCTION 10 - VALIDATION CALLBACK
    // ======================================

    async function validateResult(
        actual,
        validationCallback
    ) {

        await validationCallback(actual);

        return true;
    }


    // ======================================
    // FUNCTION 11 - ERROR HANDLING CALLBACK
    // ======================================

    async function executeWithErrorHandler(

        operation,

        errorCallback

    ) {

        try {

            return {
                success: true,
                result: await operation()
            };

        } catch (error) {

            await errorCallback(error);

            throw error;
        }
    }


    // ======================================
    // FUNCTION 12 - GET DASHBOARD
    // ======================================

    async function getDashboard() {

        const values = await Promise.all([

            page.locator('#totalRequests').innerText(),

            page.locator('#approvedRequests').innerText(),

            page.locator('#rejectedRequests').innerText(),

            page.locator('#approvedDays').innerText()

        ]);

        return {

            total: Number(values[0]),

            approved: Number(values[1]),

            rejected: Number(values[2]),

            approvedDays: Number(values[3])
        };
    }


    // ======================================
    // FUNCTION 13 - VERIFY DASHBOARD
    // ======================================

    async function verifyDashboard(expected) {

        const selectors = {

            total: '#totalRequests',

            approved: '#approvedRequests',

            rejected: '#rejectedRequests',

            approvedDays: '#approvedDays'
        };

        for (const [property, selector] of
            Object.entries(selectors)) {

            await expect(

                page.locator(selector)

            ).toHaveText(
                String(expected[property])
            );
        }

        expect(
            await getDashboard()
        ).toEqual(expected);
    }


    // ======================================
    // FUNCTION 14 - EXECUTE SCENARIO
    // ======================================

    async function runScenario(name, callback) {

        await test.step(name, async () => {

            await executeStep(
                name,
                callback
            );

            completedScenarios++;

            console.log(name, '- PASSED');
        });
    }


    // ======================================
    // FUNCTION 15 - RESET APPLICATION
    // ======================================

    async function resetApplication() {

        await page.getByRole('button', {

            name: 'Reset Application',

            exact: true

        }).click();

        await expect(
            page.locator('#message')
        ).toHaveText(
            'Application reset successfully'
        );
    }


    // ======================================
    // EXPECTED EMPLOYEE DATA
    // ======================================

    const expectedEmployees = [

        {
            id: 'EMP001',
            name: 'Robert James',
            balance: 12,
            active: true
        },

        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            balance: 5,
            active: true
        },

        {
            id: 'EMP003',
            name: 'David Smith',
            balance: 8,
            active: false
        },

        {
            id: 'EMP004',
            name: 'James Martin',
            balance: 10,
            active: true
        }

    ];

    const initialSnapshot = expectedEmployees.map(
        employee => ({ ...employee })
    );

    const expectedTransactions = [];


    // ======================================
    // SC_001 - INITIAL APPLICATION
    // ======================================

    await runScenario('SC_001 - Initial application', async () => {

        await expect(

            page.getByRole('heading', {
                name: 'Employee Leave Management Portal',
                exact: true
            })

        ).toBeVisible();

        expect(
            await getEmployeeRecords()
        ).toEqual(initialSnapshot);

        expect(
            await getTransactions()
        ).toEqual([]);

        await verifyDashboard({
            total: 0,
            approved: 0,
            rejected: 0,
            approvedDays: 0
        });

        expect(
            await getSelectedEmployeeDetails()
        ).toEqual({
            id: 'EMP001',
            balance: 12,
            active: true
        });
    });


    // ======================================
    // SC_002 - BASIC ASYNC CALLBACK
    // ======================================

    await runScenario('SC_002 - Basic callback', async () => {

        const result = await executeStep(

            'Select Sarah',

            async () => {

                await selectEmployee('EMP002');

                await expect(

                    page.locator('#availableLeave')

                ).toHaveText('5');

                return 'Employee selected';
            }
        );

        expect(result).toBe('Employee selected');

        await executeStep(

            'Restore Robert selection',

            async () => {

                await selectEmployee('EMP001');
            }
        );
    });


    // ======================================
    // SC_003 - CALLBACK WITH ARGUMENTS
    // ======================================

    await runScenario('SC_003 - Callback arguments', async () => {

        const result = await executeWithArguments(

            async (employeeId, expectedBalance) => {

                await selectEmployee(employeeId);

                await expect(

                    page.locator('#availableLeave')

                ).toHaveText(
                    String(expectedBalance)
                );

                return await getSelectedEmployeeDetails();
            },

            'EMP004',

            10
        );

        expect(result).toEqual({
            id: 'EMP004',
            balance: 10,
            active: true
        });

        const total = await executeWithArguments(

            (a, b, c) => a + b + c,

            10,

            20,

            30
        );

        expect(total).toBe(60);
    });


    // ======================================
    // SC_004 - CALLBACK RETURN VALUES
    // ======================================

    await runScenario('SC_004 - Callback return values', async () => {

        const employee = await executeStep(

            'Retrieve inactive employee',

            async () => {

                await selectEmployee('EMP003');

                return await getSelectedEmployeeDetails();
            }
        );

        expect(employee).toEqual({
            id: 'EMP003',
            balance: 8,
            active: false
        });

        const validated = await validateResult(

            employee,

            result => {

                expect(result.id).toBe('EMP003');

                expect(result.balance).toBe(8);

                expect(result.active).toBe(false);
            }
        );

        expect(validated).toBe(true);
    });


    // ======================================
    // SC_005 TO SC_013 - LEAVE REQUESTS
    // ======================================

    const leaveScenarios = [

        {
            id: 'SC_005',
            description: 'Robert valid leave',
            employeeId: 'EMP001',
            days: 3,
            reason: 'Personal leave',
            approved: true,
            message: 'Leave approved successfully',
            balance: 9
        },

        {
            id: 'SC_006',
            description: 'Sarah exact leave balance',
            employeeId: 'EMP002',
            days: 5,
            reason: 'Family event',
            approved: true,
            message: 'Leave approved successfully',
            balance: 0
        },

        {
            id: 'SC_007',
            description: 'Insufficient balance',
            employeeId: 'EMP002',
            days: 1,
            reason: 'Personal leave',
            approved: false,
            message: 'Insufficient leave balance',
            balance: 0
        },

        {
            id: 'SC_008',
            description: 'Inactive employee',
            employeeId: 'EMP003',
            days: 2,
            reason: 'Personal leave',
            approved: false,
            message: 'Employee is inactive',
            balance: 8
        },

        {
            id: 'SC_009',
            description: 'Zero leave days',
            employeeId: 'EMP001',
            days: 0,
            reason: 'Personal leave',
            approved: false,
            message: 'Invalid leave days',
            balance: 9
        },

        {
            id: 'SC_010',
            description: 'Negative leave days',
            employeeId: 'EMP001',
            days: -2,
            reason: 'Personal leave',
            approved: false,
            message: 'Invalid leave days',
            balance: 9
        },

        {
            id: 'SC_011',
            description: 'Missing reason',
            employeeId: 'EMP001',
            days: 2,
            reason: '',
            approved: false,
            message: 'Leave reason is required',
            balance: 9
        },

        {
            id: 'SC_012',
            description: 'Fractional leave days',
            employeeId: 'EMP004',
            days: 1.5,
            reason: 'Personal leave',
            approved: false,
            message: 'Invalid leave days',
            balance: 10
        },

        {
            id: 'SC_013',
            description: 'James valid leave',
            employeeId: 'EMP004',
            days: 4,
            reason: 'Vacation',
            approved: true,
            message: 'Leave approved successfully',
            balance: 6
        }

    ];

    for (const scenario of leaveScenarios) {

        await runScenario(

            scenario.id + ' - ' + scenario.description,

            async () => {

                const recordsBefore =
                    await getEmployeeRecords();

                const successBefore =
                    successCallbacks;

                const failureBefore =
                    failureCallbacks;

                const result = await submitLeaveRequest(

                    scenario,

                    onSuccess,

                    onFailure
                );

                const expectedTransaction = {

                    id: 'LR' +
                        String(expectedTransactions.length + 1)
                            .padStart(3, '0'),

                    employeeId: scenario.employeeId,

                    days: scenario.days,

                    result: scenario.approved
                        ? 'Approved'
                        : 'Rejected',

                    message: scenario.message
                };

                await validateResult(

                    result,

                    actual => {

                        expect(actual.transaction)
                            .toEqual(expectedTransaction);

                        expect(actual.callbackResult)
                            .toBe(
                                scenario.approved
                                    ? 'Success handled'
                                    : 'Failure handled'
                            );
                    }
                );

                expectedTransactions.push(
                    expectedTransaction
                );

                // Verify exactly one correct callback.

                expect(successCallbacks).toBe(

                    successBefore +
                    (scenario.approved ? 1 : 0)

                );

                expect(failureCallbacks).toBe(

                    failureBefore +
                    (scenario.approved ? 0 : 1)

                );

                const employee =
                    await getSelectedEmployeeDetails();

                expect(employee.balance)
                    .toBe(scenario.balance);

                if (scenario.approved) {

                    const expectedEmployee =
                        expectedEmployees.find(
                            record =>
                                record.id === scenario.employeeId
                        );

                    expectedEmployee.balance -=
                        scenario.days;

                } else {

                    // Rejected requests must not
                    // change any employee balance.

                    expect(
                        await getEmployeeRecords()
                    ).toEqual(recordsBefore);
                }

                expect(
                    await getEmployeeRecords()
                ).toEqual(expectedEmployees);

                const approved =
                    expectedTransactions.filter(
                        transaction =>
                            transaction.result === 'Approved'
                    );

                await verifyDashboard({

                    total: expectedTransactions.length,

                    approved: approved.length,

                    rejected:
                        expectedTransactions.length -
                        approved.length,

                    approvedDays: approved.reduce(

                        (sum, transaction) =>
                            sum + transaction.days,

                        0
                    )
                });

                console.log(

                    'Employee:', scenario.employeeId,

                    '| Balance:', employee.balance,

                    '| Callback:', result.callbackResult
                );
            }
        );
    }


    // ======================================
    // SC_014 - CALLBACK EXECUTION LOGGING
    // ======================================

    await runScenario('SC_014 - Execution logging', async () => {

        expect(successCallbacks).toBe(3);

        expect(failureCallbacks).toBe(6);

        expect(callbackHistory.length).toBe(9);

        const callbackTypes = callbackHistory.map(
            record => record.type
        );

        expect(callbackTypes).toEqual([

            'Success',

            'Success',

            'Failure',

            'Failure',

            'Failure',

            'Failure',

            'Failure',

            'Failure',

            'Success'

        ]);

        const successfulRecords = callbackHistory.filter(
            record => record.type === 'Success'
        );

        expect(

            successfulRecords.map(
                record => record.employeeId
            )

        ).toEqual([

            'EMP001',

            'EMP002',

            'EMP004'

        ]);

        const started = executionHistory.filter(
            entry => entry.status === 'Started'
        );

        const completed = executionHistory.filter(
            entry => entry.status === 'Completed'
        );

        // The current scenario has started
        // but has not completed yet.

        expect(started.length)
            .toBe(completed.length + 1);

        expect(

            executionHistory.filter(
                entry => entry.status === 'Failed'
            )

        ).toEqual([]);

        console.log(
            'Success Callbacks:',
            successCallbacks
        );

        console.log(
            'Failure Callbacks:',
            failureCallbacks
        );
    });


    // ======================================
    // SC_015 - UNEXPECTED ERROR HANDLING
    // ======================================

    await runScenario('SC_015 - Error handling', async () => {

        const successful = await executeWithErrorHandler(

            async () => 'Operation successful',

            async () => {

                unexpectedErrorCallbacks++;
            }
        );

        expect(successful).toEqual({

            success: true,

            result: 'Operation successful'
        });

        expect(unexpectedErrorCallbacks).toBe(0);


        // Intentional exception.
        // Verify the original error is preserved.

        await expect(

            executeWithErrorHandler(

                async () => {

                    await executeStep(

                        'Intentional execution error',

                        async () => {

                            throw new Error(
                                'Simulated execution failure'
                            );
                        }
                    );
                },

                async error => {

                    unexpectedErrorCallbacks++;

                    expect(error.message)
                        .toBe(
                            'Simulated execution failure'
                        );

                    console.log(
                        'ERROR CALLBACK:',
                        error.message
                    );
                }
            )

        ).rejects.toThrow(
            'Simulated execution failure'
        );

        expect(unexpectedErrorCallbacks).toBe(1);

        await expect(

            executeWithArguments('Not a function')

        ).rejects.toThrow(
            'Callback must be a function'
        );

        await expect(

            executeStep(
                'Invalid callback',
                null
            )

        ).rejects.toThrow(
            'Callback must be a function'
        );

        const failedExecutions =
            executionHistory.filter(
                entry => entry.status === 'Failed'
            );

        expect(failedExecutions).toEqual([

            {
                name: 'Intentional execution error',
                status: 'Failed'
            }

        ]);

        expect(
            await getTransactions()
        ).toEqual(expectedTransactions);
    });


    // ======================================
    // SC_016 - TRANSACTION HISTORY
    // ======================================

    await runScenario('SC_016 - Transaction history', async () => {

        const transactions =
            await getTransactions();

        expect(transactions)
            .toEqual(expectedTransactions);

        expect(transactions.length).toBe(9);

        const approved = transactions.filter(
            transaction =>
                transaction.result === 'Approved'
        );

        const rejected = transactions.filter(
            transaction =>
                transaction.result === 'Rejected'
        );

        expect(approved.length).toBe(3);

        expect(rejected.length).toBe(6);

        expect(

            approved.reduce(

                (sum, transaction) =>
                    sum + transaction.days,

                0
            )

        ).toBe(12);

        expect(

            new Set(
                transactions.map(
                    transaction => transaction.id
                )
            ).size

        ).toBe(9);

        await verifyDashboard({

            total: 9,

            approved: 3,

            rejected: 6,

            approvedDays: 12
        });

        for (const transaction of transactions) {

            console.log(

                transaction.id,

                '|', transaction.employeeId,

                '| Days:', transaction.days,

                '|', transaction.result
            );
        }
    });


    // ======================================
    // SC_017 - DATA INTEGRITY
    // ======================================

    await runScenario('SC_017 - Data integrity', async () => {

        const records = await getEmployeeRecords();

        expect(records)
            .toEqual(expectedEmployees);

        expect(

            records.map(
                employee => employee.balance
            )

        ).toEqual([9, 0, 8, 6]);

        const originalBalance =
            initialSnapshot.reduce(

                (sum, employee) =>
                    sum + employee.balance,

                0
            );

        const finalBalance =
            records.reduce(

                (sum, employee) =>
                    sum + employee.balance,

                0
            );

        expect(originalBalance).toBe(35);

        expect(finalBalance).toBe(23);

        expect(
            originalBalance - finalBalance
        ).toBe(12);

        expect(

            records.filter(
                employee => employee.active
            ).length

        ).toBe(3);

        // Changing a returned object must not
        // modify the browser data.

        records[0].balance = 999;

        expect(

            await getEmployeeRecords()

        ).toEqual(expectedEmployees);

        // Verify the original snapshot is intact.

        expect(

            initialSnapshot.map(
                employee => employee.balance
            )

        ).toEqual([12, 5, 8, 10]);

        console.log(
            'Original Leave Balance:',
            originalBalance
        );

        console.log(
            'Final Leave Balance:',
            finalBalance
        );

        console.log(
            'Approved Leave Days:',
            originalBalance - finalBalance
        );
    });


    // ======================================
    // SC_018 - CALLBACK-BASED RESET
    // ======================================

    await runScenario('SC_018 - Application reset', async () => {

        await executeStep(

            'Reset leave application',

            resetApplication
        );

        expect(

            await getEmployeeRecords()

        ).toEqual(initialSnapshot);

        expect(

            await getTransactions()

        ).toEqual([]);

        await verifyDashboard({

            total: 0,

            approved: 0,

            rejected: 0,

            approvedDays: 0
        });

        await expect(

            page.locator('#days')

        ).toHaveValue('');

        await expect(

            page.locator('#reason')

        ).toHaveValue('');

        expect(

            await getSelectedEmployeeDetails()

        ).toEqual({

            id: 'EMP001',

            balance: 12,

            active: true
        });
    });


    // ======================================
    // FINAL ASSERTIONS
    // ======================================

    expect(completedScenarios).toBe(18);

    expect(successCallbacks).toBe(3);

    expect(failureCallbacks).toBe(6);

    expect(unexpectedErrorCallbacks).toBe(1);

    expect(callbackHistory.length).toBe(9);


    const startedExecutions =
        executionHistory.filter(
            entry => entry.status === 'Started'
        ).length;

    const completedExecutions =
        executionHistory.filter(
            entry => entry.status === 'Completed'
        ).length;

    const failedExecutions =
        executionHistory.filter(
            entry => entry.status === 'Failed'
        ).length;


    expect(startedExecutions).toBe(23);

    expect(completedExecutions).toBe(22);

    expect(failedExecutions).toBe(1);

    expect(

        completedExecutions + failedExecutions

    ).toBe(startedExecutions);


    // ======================================
    // FINAL VALIDATION SUMMARY
    // ======================================

    console.log('\n==============================');

    console.log('FUN_007 - VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Reusable Functions Implemented: 15');

    console.log('Total Scenarios:', completedScenarios);

    console.log('Basic Callback Validation: PASS');

    console.log('Callback Arguments: PASS');

    console.log('Callback Return Values: PASS');

    console.log('Async Callback Execution: PASS');

    console.log('Success Callback Calls:', successCallbacks);

    console.log('Failure Callback Calls:', failureCallbacks);

    console.log(
        'Unexpected Error Callback Calls:',
        unexpectedErrorCallbacks
    );

    console.log('Total Leave Requests: 9');

    console.log('Approved Leave Requests: 3');

    console.log('Expected Rejected Requests: 6');

    console.log('Approved Leave Days: 12');

    console.log('Original Leave Balance: 35');

    console.log('Leave Balance Before Reset: 23');

    console.log('Execution Wrappers Started:', startedExecutions);

    console.log(
        'Execution Wrappers Completed:',
        completedExecutions
    );

    console.log(
        'Expected Failed Wrapper Executions:',
        failedExecutions
    );

    console.log('Callback Execution Order: PASS');

    console.log('Callback Exclusivity: PASS');

    console.log('Dynamic Validation Callback: PASS');

    console.log('Invalid Callback Validation: PASS');

    console.log('Error Propagation Validation: PASS');

    console.log('Transaction History Validation: PASS');

    console.log('Employee Balance Validation: PASS');

    console.log('Data Integrity Validation: PASS');

    console.log('Application Reset Validation: PASS');

    console.log('Final Leave Balance After Reset: 35');

    console.log('Final Transaction Count: 0');

    console.log('==============================');

    console.log('FUN_007 - PASSED');

    console.log('==============================');

});



// ==========================================
// FUN_008 - HIGHER-ORDER AUTOMATION FUNCTIONS
// ==========================================

test('FUN_008 - Verify higher-order automation functions', async ({ page }) => {

    test.setTimeout(300000);


    // ======================================
    // EXPECTED EMPLOYEE DATA
    // ======================================

    const initialEmployees = [

        { id: 'EMP001', name: 'Robert James',
          salary: 50000, score: 95, active: true },

        { id: 'EMP002', name: 'Sarah Wilson',
          salary: 40000, score: 80, active: true },

        { id: 'EMP003', name: 'David Smith',
          salary: 45000, score: 90, active: false },

        { id: 'EMP004', name: 'James Martin',
          salary: 60000, score: 85, active: true },

        { id: 'EMP005', name: 'Emily Brown',
          salary: 35000, score: 55, active: true },

        { id: 'EMP006', name: 'Michael Johnson',
          salary: 70000, score: 98, active: true }

    ];

    const expectedEmployees = initialEmployees.map(
        employee => ({ ...employee })
    );

    const expectedTransactions = [];


    // ======================================
    // SIMULATED APPLICATION
    // ======================================

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Salary Revision Portal</title>

            <style>

                * { box-sizing: border-box; }

                body {
                    font-family: Arial, sans-serif;
                    background: #eef3f8;
                    color: #24364b;
                    padding: 25px;
                }

                main {
                    max-width: 1100px;
                    margin: auto;
                }

                h1 { color: #244c80; }

                section {
                    background: white;
                    padding: 20px;
                    border-radius: 8px;
                    margin-bottom: 20px;
                }

                .summary, .grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                }

                .metric {
                    background: #f1f5f9;
                    padding: 15px;
                    border-radius: 6px;
                }

                .metric span {
                    display: block;
                    font-size: 24px;
                    font-weight: bold;
                    margin-top: 8px;
                    color: #244c80;
                }

                label {
                    display: block;
                    margin: 10px 0 6px;
                    font-weight: bold;
                }

                input, select {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #cbd5e1;
                    border-radius: 5px;
                }

                button {
                    background: #244c80;
                    color: white;
                    padding: 12px 18px;
                    border: none;
                    border-radius: 5px;
                    margin-top: 15px;
                    cursor: pointer;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th, td {
                    padding: 10px;
                    border-bottom: 1px solid #e2e8f0;
                    text-align: left;
                }

                th {
                    background: #244c80;
                    color: white;
                }

                #message {
                    font-weight: bold;
                    min-height: 25px;
                }

                .success { color: #16805b; }

                .error { color: #c62828; }

            </style>

        </head>

        <body>

            <main>

                <h1>Employee Salary Revision Portal</h1>

                <section class="summary">

                    <div class="metric">
                        Total Employees
                        <span id="totalEmployees">0</span>
                    </div>

                    <div class="metric">
                        Monthly Payroll
                        <span id="monthlyPayroll">0</span>
                    </div>

                    <div class="metric">
                        Approved Revisions
                        <span id="approvedRevisions">0</span>
                    </div>

                    <div class="metric">
                        Rejected Revisions
                        <span id="rejectedRevisions">0</span>
                    </div>

                </section>

                <section>

                    <h2>Salary Revision</h2>

                    <label for="employee">Employee</label>

                    <select id="employee">
                        <option value="EMP001">Robert James</option>
                        <option value="EMP002">Sarah Wilson</option>
                        <option value="EMP003">David Smith</option>
                        <option value="EMP004">James Martin</option>
                        <option value="EMP005">Emily Brown</option>
                        <option value="EMP006">Michael Johnson</option>
                    </select>

                    <div class="grid">

                        <div>
                            <label for="employeeName">
                                Employee Name
                            </label>
                            <input id="employeeName" readonly>
                        </div>

                        <div>
                            <label for="salary">
                                Current Salary
                            </label>
                            <input id="salary" readonly>
                        </div>

                        <div>
                            <label for="score">
                                Performance Score
                            </label>
                            <input id="score" readonly>
                        </div>

                        <div>
                            <label for="percentage">
                                Increment Percentage
                            </label>
                            <input id="percentage" type="number">
                        </div>

                    </div>

                    <p>
                        Employment Status:
                        <strong id="employeeStatus"></strong>
                    </p>

                    <button id="applyButton">
                        Apply Salary Revision
                    </button>

                    <button id="resetButton">
                        Reset Application
                    </button>

                    <p id="message" role="status"></p>

                </section>

                <section>

                    <h2>Employee Records</h2>

                    <table id="employeeTable">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Salary</th>
                                <th>Score</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody></tbody>

                    </table>

                </section>

                <section>

                    <h2>Revision History</h2>

                    <table id="transactionTable">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Employee</th>
                                <th>Percentage</th>
                                <th>Old Salary</th>
                                <th>New Salary</th>
                                <th>Result</th>
                                <th>Message</th>
                            </tr>
                        </thead>

                        <tbody></tbody>

                    </table>

                </section>

            </main>

            <script>

                const original = [
                    ['EMP001', 'Robert James', 50000, 95, true],
                    ['EMP002', 'Sarah Wilson', 40000, 80, true],
                    ['EMP003', 'David Smith', 45000, 90, false],
                    ['EMP004', 'James Martin', 60000, 85, true],
                    ['EMP005', 'Emily Brown', 35000, 55, true],
                    ['EMP006', 'Michael Johnson', 70000, 98, true]
                ].map(row => ({
                    id: row[0],
                    name: row[1],
                    salary: row[2],
                    score: row[3],
                    active: row[4]
                }));

                let employees = original.map(
                    employee => ({ ...employee })
                );

                const transactions = [];

                const element = id =>
                    document.getElementById(id);

                const selectedEmployee = () =>
                    employees.find(
                        employee =>
                            employee.id === element('employee').value
                    );


                function showMessage(message, success) {

                    element('message').textContent = message;

                    element('message').className =
                        success ? 'success' : 'error';
                }


                function loadEmployee() {

                    const employee = selectedEmployee();

                    element('employeeName').value =
                        employee.name;

                    element('salary').value =
                        employee.salary;

                    element('score').value =
                        employee.score;

                    element('employeeStatus').textContent =
                        employee.active ? 'Active' : 'Inactive';
                }


                function renderRows(selector, rows) {

                    const tbody = document.querySelector(selector);

                    tbody.replaceChildren();

                    for (const values of rows) {

                        const row =
                            document.createElement('tr');

                        for (const value of values) {

                            const cell =
                                document.createElement('td');

                            cell.textContent = value;

                            row.appendChild(cell);
                        }

                        tbody.appendChild(row);
                    }
                }


                function renderApplication() {

                    renderRows(

                        '#employeeTable tbody',

                        employees.map(employee => [

                            employee.id,
                            employee.name,
                            employee.salary,
                            employee.score,
                            employee.active ? 'Active' : 'Inactive'

                        ])
                    );

                    renderRows(

                        '#transactionTable tbody',

                        transactions.map(transaction => [

                            transaction.id,
                            transaction.employeeId,
                            transaction.percentage,
                            transaction.oldSalary,
                            transaction.newSalary,
                            transaction.result,
                            transaction.message

                        ])
                    );

                    element('totalEmployees').textContent =
                        employees.length;

                    element('monthlyPayroll').textContent =
                        employees.reduce(
                            (sum, employee) =>
                                sum + employee.salary,
                            0
                        );

                    const approved = transactions.filter(
                        transaction =>
                            transaction.result === 'Approved'
                    ).length;

                    element('approvedRevisions').textContent =
                        approved;

                    element('rejectedRevisions').textContent =
                        transactions.length - approved;

                    loadEmployee();
                }


                function applyRevision() {

                    const employee = selectedEmployee();

                    const percentageText =
                        element('percentage').value;

                    const percentage = Number(percentageText);

                    const oldSalary = employee.salary;

                    let approved = false;

                    let message;

                    if (!employee.active) {

                        message = 'Employee is inactive';

                    } else if (employee.score < 60) {

                        message = 'Insufficient performance score';

                    } else if (
                        percentageText === '' ||
                        !Number.isFinite(percentage) ||
                        percentage <= 0 ||
                        percentage > 30
                    ) {

                        message = 'Invalid increment percentage';

                    } else {

                        employee.salary = Math.round(

                            employee.salary *
                            (1 + percentage / 100)
                        );

                        approved = true;

                        message = 'Salary revised successfully';
                    }

                    transactions.push({

                        id: 'SR' +
                            String(transactions.length + 1)
                                .padStart(3, '0'),

                        employeeId: employee.id,

                        percentage,

                        oldSalary,

                        newSalary: employee.salary,

                        result: approved
                            ? 'Approved'
                            : 'Rejected',

                        message

                    });

                    renderApplication();

                    showMessage(message, approved);
                }


                function resetApplication() {

                    employees = original.map(
                        employee => ({ ...employee })
                    );

                    transactions.length = 0;

                    element('employee').value = 'EMP001';

                    element('percentage').value = '';

                    renderApplication();

                    showMessage(
                        'Application reset successfully',
                        true
                    );
                }


                element('employee').addEventListener(
                    'change',
                    loadEmployee
                );

                element('applyButton').addEventListener(
                    'click',
                    applyRevision
                );

                element('resetButton').addEventListener(
                    'click',
                    resetApplication
                );

                renderApplication();

            </script>

        </body>
        </html>
    `);


    // ======================================
    // HIGHER-ORDER FUNCTION 1
    // FIELD VALIDATOR FACTORY
    // ======================================

    function createFieldValidator(selector) {

        return async expected => {

            await expect(

                page.locator(selector)

            ).toHaveValue(String(expected));
        };
    }


    // ======================================
    // HIGHER-ORDER FUNCTION 2
    // TEXT VALIDATOR FACTORY
    // ======================================

    function createTextValidator(selector) {

        return async expected => {

            await expect(

                page.locator(selector)

            ).toHaveText(String(expected));
        };
    }


    // ======================================
    // HIGHER-ORDER FUNCTION 3
    // RANGE VALIDATOR FACTORY
    // ======================================

    function createRangeValidator(minimum, maximum) {

        return value =>

            Number.isFinite(value) &&

            value >= minimum &&

            value <= maximum;
    }


    // ======================================
    // HIGHER-ORDER FUNCTION 4
    // SALARY INCREMENT FACTORY
    // ======================================

    function createSalaryIncrement(percentage) {

        if (
            !Number.isFinite(percentage) ||
            percentage <= 0 ||
            percentage > 30
        ) {

            throw new RangeError(
                'Invalid increment percentage'
            );
        }

        return salary =>

            Math.round(
                salary * (1 + percentage / 100)
            );
    }


    // ======================================
    // HIGHER-ORDER FUNCTION 5
    // PERFORMANCE PREDICATE FACTORY
    // ======================================

    function createPerformanceFilter(minimumScore) {

        return employee =>
            employee.score >= minimumScore;
    }


    // ======================================
    // HIGHER-ORDER FUNCTION 6
    // COMBINE ALL CONDITIONS
    // ======================================

    function allConditions(...conditions) {

        return value =>

            conditions.every(
                condition => condition(value)
            );
    }


    // ======================================
    // HIGHER-ORDER FUNCTION 7
    // COMBINE ANY CONDITION
    // ======================================

    function anyCondition(...conditions) {

        return value =>

            conditions.some(
                condition => condition(value)
            );
    }


    // ======================================
    // HIGHER-ORDER FUNCTION 8
    // SYNCHRONOUS FUNCTION COMPOSITION
    // ======================================

    function pipe(...operations) {

        return initialValue =>

            operations.reduce(

                (value, operation) => operation(value),

                initialValue
            );
    }


    // ======================================
    // HIGHER-ORDER FUNCTION 9
    // ASYNCHRONOUS FUNCTION COMPOSITION
    // ======================================

    function asyncPipe(...operations) {

        return async initialValue => {

            let value = initialValue;

            for (const operation of operations) {

                value = await operation(value);
            }

            return value;
        };
    }


    // ======================================
    // HIGHER-ORDER FUNCTION 10
    // LOGGING WRAPPER
    // ======================================

    const executionHistory = [];

    function withLogging(name, operation) {

        return async (...args) => {

            executionHistory.push({
                name,
                status: 'Started'
            });

            try {

                const result = await operation(...args);

                executionHistory.push({
                    name,
                    status: 'Completed'
                });

                return result;

            } catch (error) {

                executionHistory.push({
                    name,
                    status: 'Failed'
                });

                throw error;
            }
        };
    }


    // ======================================
    // REUSABLE BROWSER FUNCTIONS
    // ======================================

    async function getEmployeeRecords() {

        return await page.locator(
            '#employeeTable tbody tr'
        ).evaluateAll(rows =>

            rows.map(row => {

                const cells = Array.from(
                    row.querySelectorAll('td')
                ).map(cell => cell.textContent.trim());

                return {

                    id: cells[0],

                    name: cells[1],

                    salary: Number(cells[2]),

                    score: Number(cells[3]),

                    active: cells[4] === 'Active'
                };
            })
        );
    }


    async function getTransactions() {

        return await page.locator(
            '#transactionTable tbody tr'
        ).evaluateAll(rows =>

            rows.map(row => {

                const cells = Array.from(
                    row.querySelectorAll('td')
                ).map(cell => cell.textContent.trim());

                return {

                    id: cells[0],

                    employeeId: cells[1],

                    percentage: Number(cells[2]),

                    oldSalary: Number(cells[3]),

                    newSalary: Number(cells[4]),

                    result: cells[5],

                    message: cells[6]
                };
            })
        );
    }


    async function selectEmployee(id) {

        await page.locator('#employee').selectOption(id);

        return id;
    }


    async function getSelectedEmployee() {

        const [id, name, salary, score, status] =
            await Promise.all([

                page.locator('#employee').inputValue(),

                page.locator('#employeeName').inputValue(),

                page.locator('#salary').inputValue(),

                page.locator('#score').inputValue(),

                page.locator('#employeeStatus').innerText()

            ]);

        return {

            id,

            name,

            salary: Number(salary),

            score: Number(score),

            active: status === 'Active'
        };
    }


    const calculatePayroll = records =>

        records.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );


    // ======================================
    // CREATE CUSTOM VALIDATORS
    // ======================================

    const verifyEmployeeId =
        createFieldValidator('#employee');

    const verifyEmployeeName =
        createFieldValidator('#employeeName');

    const verifySalary =
        createFieldValidator('#salary');

    const verifyScore =
        createFieldValidator('#score');

    const verifyPercentage =
        createFieldValidator('#percentage');

    const verifyStatus =
        createTextValidator('#employeeStatus');

    const verifyMessage =
        createTextValidator('#message');

    const verifyEmployeeCount =
        createTextValidator('#totalEmployees');

    const verifyPayroll =
        createTextValidator('#monthlyPayroll');

    const verifyApproved =
        createTextValidator('#approvedRevisions');

    const verifyRejected =
        createTextValidator('#rejectedRevisions');


    // ======================================
    // CREATE ELIGIBILITY PREDICATES
    // ======================================

    const isActive =
        employee => employee.active;

    const hasRequiredPerformance =
        createPerformanceFilter(60);

    const isEligible = allConditions(

        isActive,

        hasRequiredPerformance
    );

    const isNotEligible = anyCondition(

        employee => !employee.active,

        employee => employee.score < 60
    );


    // ======================================
    // CREATE AUTOMATION COMPOSITION
    // ======================================

    const readEmployee = asyncPipe(

        selectEmployee,

        async () => getSelectedEmployee()
    );


    // ======================================
    // HIGHER-ORDER FUNCTION 11
    // REVISION OPERATION FACTORY
    // ======================================

    function createRevisionOperation(percentage) {

        return async employeeId => {

            await selectEmployee(employeeId);

            await page.locator('#percentage')
                .fill(String(percentage));

            const before = await getTransactions();

            await page.locator('#applyButton').click();

            await expect(

                page.locator('#transactionTable tbody tr')

            ).toHaveCount(before.length + 1);

            const after = await getTransactions();

            return after[after.length - 1];
        };
    }


    // ======================================
    // HIGHER-ORDER FUNCTION 12
    // CONFIGURABLE VALIDATION WORKFLOW
    // ======================================

    function createEmployeeValidator(...validators) {

        return async employee => {

            for (const validator of validators) {

                await validator(employee);
            }

            return validators.length;
        };
    }


    const validateSelectedEmployee =
        createEmployeeValidator(

            employee => verifyEmployeeId(employee.id),

            employee => verifyEmployeeName(employee.name),

            employee => verifySalary(employee.salary),

            employee => verifyScore(employee.score),

            employee => verifyStatus(
                employee.active ? 'Active' : 'Inactive'
            )
        );


    let completedScenarios = 0;

    let successfulRevisions = 0;

    let rejectedRevisions = 0;


    // ======================================
    // REUSABLE DASHBOARD VALIDATION
    // ======================================

    async function verifyDashboard() {

        await verifyEmployeeCount(
            expectedEmployees.length
        );

        await verifyPayroll(
            calculatePayroll(expectedEmployees)
        );

        await verifyApproved(successfulRevisions);

        await verifyRejected(rejectedRevisions);
    }


    // ======================================
    // REUSABLE SCENARIO EXECUTION
    // ======================================

    async function runScenario(name, operation) {

        await test.step(name, async () => {

            const loggedOperation =
                withLogging(name, operation);

            await loggedOperation();

            completedScenarios++;

            console.log(name, '- PASSED');
        });
    }


    // ======================================
    // REUSABLE REVISION VALIDATION
    // ======================================

    async function verifyRevision(
        employeeId,
        percentage,
        approved,
        expectedMessage,
        expectedSalary
    ) {

        const recordsBefore =
            await getEmployeeRecords();

        const employee = expectedEmployees.find(
            record => record.id === employeeId
        );

        const oldSalary = employee.salary;

        const revisionOperation =
            createRevisionOperation(percentage);

        const transaction =
            await revisionOperation(employeeId);

        const expectedTransaction = {

            id: 'SR' +
                String(expectedTransactions.length + 1)
                    .padStart(3, '0'),

            employeeId,

            percentage,

            oldSalary,

            newSalary: expectedSalary,

            result: approved
                ? 'Approved'
                : 'Rejected',

            message: expectedMessage
        };

        expect(transaction)
            .toEqual(expectedTransaction);

        await verifyMessage(expectedMessage);

        await verifyPercentage(percentage);

        if (approved) {

            expect(isEligible(employee)).toBe(true);

            const calculateRevision =
                createSalaryIncrement(percentage);

            expect(
                calculateRevision(oldSalary)
            ).toBe(expectedSalary);

            employee.salary = expectedSalary;

            successfulRevisions++;

        } else {

            rejectedRevisions++;

            expect(

                await getEmployeeRecords()

            ).toEqual(recordsBefore);
        }

        expectedTransactions.push(
            expectedTransaction
        );

        expect(

            await validateSelectedEmployee(employee)

        ).toBe(5);

        expect(

            await getEmployeeRecords()

        ).toEqual(expectedEmployees);

        await verifyDashboard();

        console.log(

            employeeId,

            '| Percentage:', percentage,

            '| Result:', transaction.result,

            '| Salary:', transaction.newSalary
        );
    }


    // ======================================
    // SC_001 - INITIAL APPLICATION
    // ======================================

    await runScenario(
        'SC_001 - Initial application',
        async () => {

            await expect(

                page.getByRole('heading', {
                    name: 'Employee Salary Revision Portal',
                    exact: true
                })

            ).toBeVisible();

            expect(

                await getEmployeeRecords()

            ).toEqual(initialEmployees);

            expect(

                await getTransactions()

            ).toEqual([]);

            await verifyDashboard();

            expect(

                await validateSelectedEmployee(
                    initialEmployees[0]
                )

            ).toBe(5);
        }
    );


    // ======================================
    // SC_002 - FIELD VALIDATOR FACTORIES
    // ======================================

    await runScenario(
        'SC_002 - Field validator factories',
        async () => {

            await selectEmployee('EMP002');

            await verifyEmployeeId('EMP002');

            await verifyEmployeeName('Sarah Wilson');

            await verifySalary(40000);

            await verifyScore(80);

            await selectEmployee('EMP004');

            await verifyEmployeeName('James Martin');

            await verifySalary(60000);

            await verifyScore(85);
        }
    );


    // ======================================
    // SC_003 - TEXT VALIDATOR FACTORIES
    // ======================================

    await runScenario(
        'SC_003 - Text validator factories',
        async () => {

            await selectEmployee('EMP003');

            await verifyStatus('Inactive');

            await selectEmployee('EMP001');

            await verifyStatus('Active');

            await verifyEmployeeCount(6);

            await verifyPayroll(300000);

            await verifyApproved(0);

            await verifyRejected(0);
        }
    );


    // ======================================
    // SC_004 - RANGE VALIDATOR FACTORIES
    // ======================================

    await runScenario(
        'SC_004 - Configurable range validation',
        async () => {

            const validScore =
                createRangeValidator(0, 100);

            const validSalary =
                createRangeValidator(10000, 200000);

            const scenarios = [

                [validScore, -1, false],

                [validScore, 0, true],

                [validScore, 100, true],

                [validScore, 101, false],

                [validScore, '80', false],

                [validSalary, 9999, false],

                [validSalary, 10000, true],

                [validSalary, 50000, true],

                [validSalary, 200000, true],

                [validSalary, 200001, false]

            ];

            for (const [
                validator,
                value,
                expected
            ] of scenarios) {

                expect(
                    validator(value)
                ).toBe(expected);
            }

            expect(scenarios.length).toBe(10);

            expect(validScore(NaN)).toBe(false);

            console.log('Range Validation: PASS');
        }
    );


    // ======================================
    // SC_005 - SALARY FACTORIES
    // ======================================

    await runScenario(
        'SC_005 - Salary increment factories',
        async () => {

            const incrementFive =
                createSalaryIncrement(5);

            const incrementTen =
                createSalaryIncrement(10);

            const incrementTwenty =
                createSalaryIncrement(20);

            expect(incrementFive(40000))
                .toBe(42000);

            expect(incrementTen(50000))
                .toBe(55000);

            expect(incrementTwenty(70000))
                .toBe(84000);

            expect(
                createSalaryIncrement(30)(50000)
            ).toBe(65000);

            for (const value of [0, -5, 31, NaN]) {

                expect(

                    () => createSalaryIncrement(value)

                ).toThrow(RangeError);
            }
        }
    );


    // ======================================
    // SC_006 - COMBINED PREDICATES
    // ======================================

    await runScenario(
        'SC_006 - Employee eligibility predicates',
        async () => {

            const records = await getEmployeeRecords();

            const eligible = records.filter(isEligible);

            const ineligible = records.filter(
                isNotEligible
            );

            expect(

                eligible.map(employee => employee.id)

            ).toEqual([

                'EMP001',
                'EMP002',
                'EMP004',
                'EMP006'

            ]);

            expect(

                ineligible.map(employee => employee.id)

            ).toEqual([

                'EMP003',
                'EMP005'

            ]);

            const topPerformers = records.filter(

                allConditions(

                    isActive,

                    createPerformanceFilter(90)
                )
            );

            expect(

                topPerformers.map(employee => employee.id)

            ).toEqual(['EMP001', 'EMP006']);

            expect(calculatePayroll(eligible))
                .toBe(220000);

            console.log(
                'Eligible Employees:',
                eligible.length
            );
        }
    );


    // ======================================
    // SC_007 - SYNCHRONOUS COMPOSITION
    // ======================================

    await runScenario(
        'SC_007 - Synchronous composition',
        async () => {

            const trim = value => value.trim();

            const uppercase =
                value => value.toUpperCase();

            const formatName = pipe(
                trim,
                uppercase
            );

            expect(

                formatName('  Robert James  ')

            ).toBe('ROBERT JAMES');

            const annualSalaryPipeline = pipe(

                createSalaryIncrement(10),

                salary => salary * 12
            );

            expect(

                annualSalaryPipeline(50000)

            ).toBe(660000);

            const employeePayrollPipeline = pipe(

                records => records.filter(isEligible),

                calculatePayroll
            );

            expect(

                employeePayrollPipeline(initialEmployees)

            ).toBe(220000);

            expect(pipe()(100)).toBe(100);
        }
    );


    // ======================================
    // SC_008 - ASYNCHRONOUS COMPOSITION
    // ======================================

    await runScenario(
        'SC_008 - Asynchronous composition',
        async () => {

            const employee =
                await readEmployee('EMP006');

            expect(employee)
                .toEqual(initialEmployees[5]);

            const annualSalaryPipeline = asyncPipe(

                readEmployee,

                employee => employee.salary,

                salary => salary * 12
            );

            expect(

                await annualSalaryPipeline('EMP004')

            ).toBe(720000);

            expect(

                await asyncPipe()(500)

            ).toBe(500);
        }
    );


    // ======================================
    // SC_009 - ROBERT SALARY REVISION
    // ======================================

    await runScenario(
        'SC_009 - Robert salary revision',
        async () => {

            await verifyRevision(

                'EMP001',

                10,

                true,

                'Salary revised successfully',

                55000
            );
        }
    );


    // ======================================
    // SC_010 - SARAH SALARY REVISION
    // ======================================

    await runScenario(
        'SC_010 - Sarah salary revision',
        async () => {

            await verifyRevision(

                'EMP002',

                5,

                true,

                'Salary revised successfully',

                42000
            );
        }
    );


    // ======================================
    // SC_011 - INACTIVE EMPLOYEE
    // ======================================

    await runScenario(
        'SC_011 - Reject inactive employee',
        async () => {

            await verifyRevision(

                'EMP003',

                10,

                false,

                'Employee is inactive',

                45000
            );
        }
    );


    // ======================================
    // SC_012 - INSUFFICIENT PERFORMANCE
    // ======================================

    await runScenario(
        'SC_012 - Reject insufficient performance',
        async () => {

            await verifyRevision(

                'EMP005',

                10,

                false,

                'Insufficient performance score',

                35000
            );
        }
    );


    // ======================================
    // SC_013 - INVALID PERCENTAGES
    // ======================================

    await runScenario(
        'SC_013 - Invalid increment percentages',
        async () => {

            for (const percentage of [0, -5, 31]) {

                await verifyRevision(

                    'EMP004',

                    percentage,

                    false,

                    'Invalid increment percentage',

                    60000
                );
            }
        }
    );


    // ======================================
    // SC_014 - JAMES SALARY REVISION
    // ======================================

    await runScenario(
        'SC_014 - James salary revision',
        async () => {

            await verifyRevision(

                'EMP004',

                15,

                true,

                'Salary revised successfully',

                69000
            );
        }
    );


    // ======================================
    // SC_015 - MICHAEL SALARY REVISION
    // ======================================

    await runScenario(
        'SC_015 - Michael salary revision',
        async () => {

            await verifyRevision(

                'EMP006',

                20,

                true,

                'Salary revised successfully',

                84000
            );
        }
    );


    // ======================================
    // SC_016 - AUTOMATION WRAPPER
    // ======================================

    await runScenario(
        'SC_016 - Automation wrapper error handling',
        async () => {

            const loggedAddition = withLogging(

                'Addition operation',

                (a, b) => a + b
            );

            expect(

                await loggedAddition(10, 20)

            ).toBe(30);


            const loggedRead = withLogging(

                'Read employee operation',

                readEmployee
            );

            const employee =
                await loggedRead('EMP001');

            expect(employee.salary).toBe(55000);


            const failedOperation = withLogging(

                'Intentional failure',

                async () => {

                    throw new Error(
                        'Simulated automation failure'
                    );
                }
            );

            await expect(

                failedOperation()

            ).rejects.toThrow(
                'Simulated automation failure'
            );


            expect(

                executionHistory.filter(
                    entry => entry.status === 'Failed'
                )

            ).toEqual([

                {
                    name: 'Intentional failure',
                    status: 'Failed'
                }

            ]);

            console.log(
                'Wrapper Error Propagation: PASS'
            );
        }
    );


    // ======================================
    // SC_017 - PAYROLL AND DATA INTEGRITY
    // ======================================

    await runScenario(
        'SC_017 - Payroll and transaction integrity',
        async () => {

            const records = await getEmployeeRecords();

            const transactions = await getTransactions();

            expect(records)
                .toEqual(expectedEmployees);

            expect(transactions)
                .toEqual(expectedTransactions);

            expect(transactions.length).toBe(9);

            expect(successfulRevisions).toBe(4);

            expect(rejectedRevisions).toBe(5);

            expect(

                records.map(employee => employee.salary)

            ).toEqual([

                55000,
                42000,
                45000,
                69000,
                35000,
                84000

            ]);

            const originalPayroll =
                calculatePayroll(initialEmployees);

            const revisedPayroll =
                calculatePayroll(records);

            const payrollIncrease =
                revisedPayroll - originalPayroll;

            expect(originalPayroll).toBe(300000);

            expect(revisedPayroll).toBe(330000);

            expect(payrollIncrease).toBe(30000);

            expect(revisedPayroll * 12).toBe(3960000);

            expect(

                calculatePayroll(
                    records.filter(isActive)
                )

            ).toBe(285000);

            expect(

                calculatePayroll(
                    records.filter(isEligible)
                )

            ).toBe(250000);


            const approved = transactions.filter(
                transaction =>
                    transaction.result === 'Approved'
            );

            const rejected = transactions.filter(
                transaction =>
                    transaction.result === 'Rejected'
            );

            expect(approved.length).toBe(4);

            expect(rejected.length).toBe(5);

            expect(

                rejected.every(
                    transaction =>
                        transaction.oldSalary ===
                        transaction.newSalary
                )

            ).toBe(true);

            expect(

                approved.reduce(

                    (sum, transaction) =>

                        sum + transaction.newSalary -
                        transaction.oldSalary,

                    0
                )

            ).toBe(30000);

            expect(

                new Set(
                    transactions.map(
                        transaction => transaction.id
                    )
                ).size

            ).toBe(9);


            // Verify original dataset preservation.

            expect(

                initialEmployees.map(
                    employee => employee.salary
                )

            ).toEqual([

                50000,
                40000,
                45000,
                60000,
                35000,
                70000

            ]);


            // Verify returned browser data isolation.

            records[0].salary = 999999;

            expect(

                await getEmployeeRecords()

            ).toEqual(expectedEmployees);

            await verifyDashboard();

            console.log('Original Payroll:', originalPayroll);

            console.log('Revised Payroll:', revisedPayroll);

            console.log('Payroll Increase:', payrollIncrease);

            console.log('Annual Payroll:', revisedPayroll * 12);
        }
    );


    // ======================================
    // SC_018 - APPLICATION RESET
    // ======================================

    await runScenario(
        'SC_018 - Reset application',
        async () => {

            const resetOperation = withLogging(

                'Reset application operation',

                async () => {

                    await page.locator('#resetButton')
                        .click();
                }
            );

            await resetOperation();

            await verifyMessage(
                'Application reset successfully'
            );

            await verifyEmployeeCount(6);

            await verifyPayroll(300000);

            await verifyApproved(0);

            await verifyRejected(0);

            await verifyPercentage('');

            expect(

                await getEmployeeRecords()

            ).toEqual(initialEmployees);

            expect(

                await getTransactions()

            ).toEqual([]);

            expect(

                await validateSelectedEmployee(
                    initialEmployees[0]
                )

            ).toBe(5);
        }
    );


    // ======================================
    // FINAL ASSERTIONS
    // ======================================

    expect(completedScenarios).toBe(18);

    expect(successfulRevisions).toBe(4);

    expect(rejectedRevisions).toBe(5);

    expect(expectedTransactions.length).toBe(9);

    const startedExecutions =
        executionHistory.filter(
            entry => entry.status === 'Started'
        ).length;

    const completedExecutions =
        executionHistory.filter(
            entry => entry.status === 'Completed'
        ).length;

    const failedExecutions =
        executionHistory.filter(
            entry => entry.status === 'Failed'
        ).length;

    expect(startedExecutions).toBe(22);

    expect(completedExecutions).toBe(21);

    expect(failedExecutions).toBe(1);

    expect(

        completedExecutions + failedExecutions

    ).toBe(startedExecutions);


    // ======================================
    // FINAL VALIDATION SUMMARY
    // ======================================

    console.log('\n==============================');

    console.log('FUN_008 - VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Higher-Order Functions Implemented: 12');

    console.log('Total Scenarios:', completedScenarios);

    console.log('Field Validator Factory: PASS');

    console.log('Text Validator Factory: PASS');

    console.log('Range Validator Factory: PASS');

    console.log('Salary Increment Factory: PASS');

    console.log('Performance Predicate Factory: PASS');

    console.log('Combined Predicates: PASS');

    console.log('Synchronous Composition: PASS');

    console.log('Asynchronous Composition: PASS');

    console.log('Configurable Employee Validators: PASS');

    console.log('Revision Operation Factory: PASS');

    console.log('Successful Revisions:', successfulRevisions);

    console.log('Expected Rejected Revisions:', rejectedRevisions);

    console.log('Total Revision Transactions: 9');

    console.log('Original Payroll: 300000');

    console.log('Revised Payroll: 330000');

    console.log('Payroll Increase: 30000');

    console.log('Revised Annual Payroll: 3960000');

    console.log('Execution Wrappers Started:', startedExecutions);

    console.log('Execution Wrappers Completed:', completedExecutions);

    console.log('Expected Failed Executions:', failedExecutions);

    console.log('Error Propagation: PASS');

    console.log('Transaction Integrity: PASS');

    console.log('Original Dataset Preservation: PASS');

    console.log('Browser Data Isolation: PASS');

    console.log('Application Reset Validation: PASS');

    console.log('Final Payroll After Reset: 300000');

    console.log('Final Transaction Count: 0');

    console.log('==============================');

    console.log('FUN_008 - PASSED');

    console.log('==============================');

});



// ==========================================
// FUN_009 - CLOSURE-BASED PAGE UTILITIES
// ==========================================

test('FUN_009 - Verify closure-based page utilities', async ({ page, browser }) => {

    test.setTimeout(300000);

    const initialEmployees = [
        {
            id: 'EMP001',
            name: 'Robert James',
            salary: 50000,
            leave: 12,
            active: true
        },
        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            salary: 40000,
            leave: 5,
            active: true
        },
        {
            id: 'EMP003',
            name: 'David Smith',
            salary: 45000,
            leave: 8,
            active: false
        },
        {
            id: 'EMP004',
            name: 'James Martin',
            salary: 60000,
            leave: 10,
            active: true
        }
    ];


    // ======================================
    // SIMULATED APPLICATION
    // ======================================

    async function loadApplication(targetPage) {

        await targetPage.setContent(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Employee Account Management Portal</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        background: #eef3f8;
                        color: #24364b;
                        padding: 24px;
                    }

                    main {
                        max-width: 1100px;
                        margin: auto;
                    }

                    section {
                        background: white;
                        padding: 20px;
                        margin-bottom: 18px;
                        border-radius: 8px;
                    }

                    h1, h2 {
                        color: #244c80;
                    }

                    .grid {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 12px;
                    }

                    label {
                        display: block;
                        margin: 10px 0 5px;
                        font-weight: bold;
                    }

                    input:not([type="checkbox"]), select {
                        box-sizing: border-box;
                        width: 100%;
                        padding: 10px;
                        border: 1px solid #cbd5e1;
                        border-radius: 5px;
                    }

                    button {
                        background: #244c80;
                        color: white;
                        padding: 10px 15px;
                        border: none;
                        border-radius: 5px;
                        margin: 12px 5px 0 0;
                        cursor: pointer;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                    }

                    th, td {
                        padding: 10px;
                        text-align: left;
                        border-bottom: 1px solid #e2e8f0;
                    }

                    th {
                        background: #244c80;
                        color: white;
                    }

                    #message {
                        min-height: 25px;
                        font-weight: bold;
                    }

                    .success { color: #16805b; }
                    .error { color: #c62828; }
                </style>
            </head>

            <body>
                <main>

                    <h1>Employee Account Management Portal</h1>

                    <section class="grid">

                        <div>
                            Total Employees:
                            <strong id="totalEmployees">0</strong>
                        </div>

                        <div>
                            Active Employees:
                            <strong id="activeEmployees">0</strong>
                        </div>

                        <div>
                            Monthly Payroll:
                            <strong id="monthlyPayroll">0</strong>
                        </div>

                        <div>
                            Total Leave:
                            <strong id="totalLeave">0</strong>
                        </div>

                        <div>
                            Successful Transactions:
                            <strong id="successfulTransactions">0</strong>
                        </div>

                        <div>
                            Rejected Transactions:
                            <strong id="rejectedTransactions">0</strong>
                        </div>

                    </section>

                    <section>

                        <h2>Register Employee</h2>

                        <div class="grid">

                            <div>
                                <label for="employeeId">
                                    Employee ID
                                </label>
                                <input id="employeeId">
                            </div>

                            <div>
                                <label for="employeeName">
                                    Employee Name
                                </label>
                                <input id="employeeName">
                            </div>

                            <div>
                                <label for="salary">
                                    Monthly Salary
                                </label>
                                <input id="salary" type="number">
                            </div>

                            <div>
                                <label for="leave">
                                    Leave Balance
                                </label>
                                <input id="leave" type="number">
                            </div>

                        </div>

                        <label for="active">
                            <input id="active" type="checkbox" checked>
                            Active Employee
                        </label>

                        <button id="registerButton">
                            Register Employee
                        </button>

                    </section>

                    <section>

                        <h2>Manage Employee Account</h2>

                        <label for="selectedEmployee">
                            Select Employee
                        </label>

                        <select id="selectedEmployee"></select>

                        <p>
                            Name:
                            <strong id="currentName"></strong>
                        </p>

                        <p>
                            Salary:
                            <strong id="currentSalary"></strong>
                        </p>

                        <p>
                            Leave:
                            <strong id="currentLeave"></strong>
                        </p>

                        <p>
                            Status:
                            <strong id="currentStatus"></strong>
                        </p>

                        <div class="grid">

                            <div>
                                <label for="increment">
                                    Increment Percentage
                                </label>
                                <input id="increment" type="number">
                            </div>

                            <div>
                                <label for="requestedLeave">
                                    Requested Leave
                                </label>
                                <input id="requestedLeave" type="number">
                            </div>

                        </div>

                        <button id="reviseButton">
                            Revise Salary
                        </button>

                        <button id="approveButton">
                            Approve Leave
                        </button>

                        <button id="activateButton">
                            Activate Employee
                        </button>

                        <button id="deactivateButton">
                            Deactivate Employee
                        </button>

                        <button id="resetButton">
                            Reset Application
                        </button>

                        <p id="message" role="status"></p>

                    </section>

                    <section>

                        <h2>Employee Records</h2>

                        <table id="employeeTable">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Salary</th>
                                    <th>Leave</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody></tbody>
                        </table>

                    </section>

                    <section>

                        <h2>Transaction History</h2>

                        <table id="transactionTable">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Employee</th>
                                    <th>Operation</th>
                                    <th>Result</th>
                                    <th>Message</th>
                                </tr>
                            </thead>
                            <tbody></tbody>
                        </table>

                    </section>

                </main>

                <script>

                    const original = [
                        {
                            id: 'EMP001',
                            name: 'Robert James',
                            salary: 50000,
                            leave: 12,
                            active: true
                        },
                        {
                            id: 'EMP002',
                            name: 'Sarah Wilson',
                            salary: 40000,
                            leave: 5,
                            active: true
                        },
                        {
                            id: 'EMP003',
                            name: 'David Smith',
                            salary: 45000,
                            leave: 8,
                            active: false
                        },
                        {
                            id: 'EMP004',
                            name: 'James Martin',
                            salary: 60000,
                            leave: 10,
                            active: true
                        }
                    ];

                    let employees = original.map(
                        employee => ({ ...employee })
                    );

                    const transactions = [];

                    const element = id =>
                        document.getElementById(id);

                    function getSelectedEmployee() {

                        return employees.find(
                            employee =>
                                employee.id ===
                                element('selectedEmployee').value
                        );
                    }

                    function showMessage(message, success) {

                        element('message').textContent = message;

                        element('message').className =
                            success ? 'success' : 'error';
                    }

                    function renderRows(selector, records) {

                        const tbody =
                            document.querySelector(selector);

                        tbody.replaceChildren();

                        for (const values of records) {

                            const row =
                                document.createElement('tr');

                            for (const value of values) {

                                const cell =
                                    document.createElement('td');

                                cell.textContent = value;

                                row.appendChild(cell);
                            }

                            tbody.appendChild(row);
                        }
                    }

                    function loadSelectedEmployee() {

                        const employee = getSelectedEmployee();

                        element('currentName').textContent =
                            employee.name;

                        element('currentSalary').textContent =
                            employee.salary;

                        element('currentLeave').textContent =
                            employee.leave;

                        element('currentStatus').textContent =
                            employee.active ? 'Active' : 'Inactive';
                    }

                    function renderApplication() {

                        const dropdown =
                            element('selectedEmployee');

                        const previousSelection = dropdown.value;

                        dropdown.replaceChildren();

                        employees.forEach(employee => {

                            const option =
                                document.createElement('option');

                            option.value = employee.id;

                            option.textContent = employee.name;

                            dropdown.appendChild(option);
                        });

                        dropdown.value = employees.some(
                            employee =>
                                employee.id === previousSelection
                        )
                            ? previousSelection
                            : employees[0].id;

                        renderRows(
                            '#employeeTable tbody',
                            employees.map(employee => [
                                employee.id,
                                employee.name,
                                employee.salary,
                                employee.leave,
                                employee.active ? 'Active' : 'Inactive'
                            ])
                        );

                        renderRows(
                            '#transactionTable tbody',
                            transactions.map(transaction => [
                                transaction.id,
                                transaction.employeeId,
                                transaction.operation,
                                transaction.result,
                                transaction.message
                            ])
                        );

                        element('totalEmployees').textContent =
                            employees.length;

                        element('activeEmployees').textContent =
                            employees.filter(
                                employee => employee.active
                            ).length;

                        element('monthlyPayroll').textContent =
                            employees.reduce(
                                (sum, employee) =>
                                    sum + employee.salary,
                                0
                            );

                        element('totalLeave').textContent =
                            employees.reduce(
                                (sum, employee) =>
                                    sum + employee.leave,
                                0
                            );

                        const successful = transactions.filter(
                            transaction =>
                                transaction.result === 'Success'
                        ).length;

                        element('successfulTransactions')
                            .textContent = successful;

                        element('rejectedTransactions')
                            .textContent =
                                transactions.length - successful;

                        loadSelectedEmployee();
                    }

                    function recordTransaction(
                        employeeId,
                        operation,
                        success,
                        message
                    ) {

                        transactions.push({

                            id: 'TX' +
                                String(transactions.length + 1)
                                    .padStart(3, '0'),

                            employeeId,

                            operation,

                            result: success
                                ? 'Success'
                                : 'Rejected',

                            message
                        });

                        renderApplication();

                        showMessage(message, success);
                    }

                    function clearRegistrationForm() {

                        [
                            'employeeId',
                            'employeeName',
                            'salary',
                            'leave'
                        ].forEach(id => {
                            element(id).value = '';
                        });

                        element('active').checked = true;
                    }

                    function registerEmployee() {

                        const id =
                            element('employeeId').value.trim();

                        const name =
                            element('employeeName').value.trim();

                        const salaryText =
                            element('salary').value;

                        const leaveText =
                            element('leave').value;

                        const salary = Number(salaryText);

                        const leave = Number(leaveText);

                        if (
                            !id ||
                            !name ||
                            !salaryText ||
                            !Number.isFinite(salary) ||
                            salary <= 0 ||
                            leaveText === '' ||
                            !Number.isInteger(leave) ||
                            leave < 0
                        ) {

                            recordTransaction(
                                id,
                                'Registration',
                                false,
                                'Invalid employee data'
                            );

                            return;
                        }

                        if (
                            employees.some(
                                employee => employee.id === id
                            )
                        ) {

                            recordTransaction(
                                id,
                                'Registration',
                                false,
                                'Employee ID already exists'
                            );

                            return;
                        }

                        employees.push({
                            id,
                            name,
                            salary,
                            leave,
                            active: element('active').checked
                        });

                        clearRegistrationForm();

                        recordTransaction(
                            id,
                            'Registration',
                            true,
                            'Employee registered successfully'
                        );
                    }

                    function reviseSalary() {

                        const employee = getSelectedEmployee();

                        const percentage =
                            Number(element('increment').value);

                        if (!employee.active) {

                            recordTransaction(
                                employee.id,
                                'Salary Revision',
                                false,
                                'Employee is inactive'
                            );

                            return;
                        }

                        if (
                            !Number.isFinite(percentage) ||
                            percentage <= 0 ||
                            percentage > 30
                        ) {

                            recordTransaction(
                                employee.id,
                                'Salary Revision',
                                false,
                                'Invalid increment percentage'
                            );

                            return;
                        }

                        employee.salary = Math.round(
                            employee.salary *
                            (1 + percentage / 100)
                        );

                        recordTransaction(
                            employee.id,
                            'Salary Revision',
                            true,
                            'Salary revised successfully'
                        );
                    }

                    function approveLeave() {

                        const employee = getSelectedEmployee();

                        const days =
                            Number(element('requestedLeave').value);

                        if (!employee.active) {

                            recordTransaction(
                                employee.id,
                                'Leave Approval',
                                false,
                                'Employee is inactive'
                            );

                            return;
                        }

                        if (
                            !Number.isInteger(days) ||
                            days <= 0
                        ) {

                            recordTransaction(
                                employee.id,
                                'Leave Approval',
                                false,
                                'Invalid leave days'
                            );

                            return;
                        }

                        if (days > employee.leave) {

                            recordTransaction(
                                employee.id,
                                'Leave Approval',
                                false,
                                'Insufficient leave balance'
                            );

                            return;
                        }

                        employee.leave -= days;

                        recordTransaction(
                            employee.id,
                            'Leave Approval',
                            true,
                            'Leave approved successfully'
                        );
                    }

                    function updateStatus(active) {

                        const employee = getSelectedEmployee();

                        employee.active = active;

                        recordTransaction(
                            employee.id,
                            'Status Update',
                            true,
                            active
                                ? 'Employee activated successfully'
                                : 'Employee deactivated successfully'
                        );
                    }

                    function resetApplication() {

                        employees = original.map(
                            employee => ({ ...employee })
                        );

                        transactions.length = 0;

                        clearRegistrationForm();

                        element('increment').value = '';

                        element('requestedLeave').value = '';

                        element('selectedEmployee').value =
                            'EMP001';

                        renderApplication();

                        showMessage(
                            'Application reset successfully',
                            true
                        );
                    }

                    element('registerButton')
                        .addEventListener('click', registerEmployee);

                    element('selectedEmployee')
                        .addEventListener('change', loadSelectedEmployee);

                    element('reviseButton')
                        .addEventListener('click', reviseSalary);

                    element('approveButton')
                        .addEventListener('click', approveLeave);

                    element('activateButton')
                        .addEventListener('click', () => {
                            updateStatus(true);
                        });

                    element('deactivateButton')
                        .addEventListener('click', () => {
                            updateStatus(false);
                        });

                    element('resetButton')
                        .addEventListener('click', resetApplication);

                    renderApplication();

                </script>

            </body>
            </html>
        `);
    }


    // ======================================
    // CLOSURE FACTORY 1 - LOCATOR UTILITIES
    // ======================================

    function createLocatorUtility(targetPage, selector) {

        const locator = targetPage.locator(selector);

        return {

            async fill(value) {

                await locator.fill(String(value));
            },

            async click() {

                await locator.click();
            },

            async value() {

                return await locator.inputValue();
            },

            async text() {

                return await locator.innerText();
            },

            async verifyValue(expected) {

                await expect(locator)
                    .toHaveValue(String(expected));
            },

            async verifyText(expected) {

                await expect(locator)
                    .toHaveText(String(expected));
            },

            async verifyVisible() {

                await expect(locator).toBeVisible();
            }
        };
    }


    // ======================================
    // CLOSURE FACTORY 2 - EXECUTION COUNTER
    // ======================================

    function createCounter(initialValue = 0) {

        let count = initialValue;

        return {

            increment() {

                count++;

                return count;
            },

            getCount() {

                return count;
            },

            reset() {

                count = initialValue;
            }
        };
    }


    // ======================================
    // CLOSURE FACTORY 3 - EXECUTION TRACKER
    // ======================================

    function createExecutionTracker(name) {

        const history = [];

        return {

            async execute(operationName, operation) {

                try {

                    const result = await operation();

                    history.push({
                        operation: operationName,
                        status: 'Completed'
                    });

                    return result;

                } catch (error) {

                    history.push({
                        operation: operationName,
                        status: 'Failed'
                    });

                    throw error;
                }
            },

            getHistory() {

                return history.map(
                    entry => ({ ...entry })
                );
            },

            getSummary() {

                return {

                    name,

                    total: history.length,

                    completed: history.filter(
                        entry => entry.status === 'Completed'
                    ).length,

                    failed: history.filter(
                        entry => entry.status === 'Failed'
                    ).length
                };
            },

            reset() {

                history.length = 0;
            }
        };
    }


    // ======================================
    // CLOSURE FACTORY 4 - EMPLOYEE PAGE
    // ======================================

    function createEmployeePage(targetPage, name) {

        const tracker = createExecutionTracker(name);

        const operationCounter = createCounter();

        // Private configuration.

        const selectors = {

            id: '#employeeId',
            name: '#employeeName',
            salary: '#salary',
            leave: '#leave',
            active: '#active',
            employee: '#selectedEmployee',
            message: '#message'
        };

        const idField = createLocatorUtility(
            targetPage,
            selectors.id
        );

        const nameField = createLocatorUtility(
            targetPage,
            selectors.name
        );

        const salaryField = createLocatorUtility(
            targetPage,
            selectors.salary
        );

        const leaveField = createLocatorUtility(
            targetPage,
            selectors.leave
        );

        const messageField = createLocatorUtility(
            targetPage,
            selectors.message
        );


        // Private execution method.

        async function execute(operationName, callback) {

            operationCounter.increment();

            return await tracker.execute(
                operationName,
                callback
            );
        }


        // Private employee selection method.

        async function selectEmployee(employeeId) {

            await targetPage.locator(
                selectors.employee
            ).selectOption(employeeId);
        }


        // Public page utilities.

        return {

            async register(employee, expectedMessage) {

                return await execute(
                    'Registration',
                    async () => {

                        await idField.fill(employee.id);

                        await nameField.fill(employee.name);

                        await salaryField.fill(employee.salary);

                        await leaveField.fill(employee.leave);

                        await targetPage.locator(
                            selectors.active
                        ).setChecked(employee.active);

                        await targetPage.locator(
                            '#registerButton'
                        ).click();

                        await messageField.verifyText(
                            expectedMessage
                        );

                        return await messageField.text();
                    }
                );
            },

            async reviseSalary(
                employeeId,
                percentage,
                expectedMessage
            ) {

                return await execute(
                    'Salary Revision',
                    async () => {

                        await selectEmployee(employeeId);

                        await targetPage.locator('#increment')
                            .fill(String(percentage));

                        await targetPage.locator('#reviseButton')
                            .click();

                        await messageField.verifyText(
                            expectedMessage
                        );

                        return Number(

                            await targetPage.locator('#currentSalary')
                                .innerText()
                        );
                    }
                );
            },

            async approveLeave(
                employeeId,
                days,
                expectedMessage
            ) {

                return await execute(
                    'Leave Approval',
                    async () => {

                        await selectEmployee(employeeId);

                        await targetPage.locator('#requestedLeave')
                            .fill(String(days));

                        await targetPage.locator('#approveButton')
                            .click();

                        await messageField.verifyText(
                            expectedMessage
                        );

                        return Number(

                            await targetPage.locator('#currentLeave')
                                .innerText()
                        );
                    }
                );
            },

            async updateStatus(
                employeeId,
                active,
                expectedMessage
            ) {

                return await execute(
                    'Status Update',
                    async () => {

                        await selectEmployee(employeeId);

                        await targetPage.locator(

                            active
                                ? '#activateButton'
                                : '#deactivateButton'

                        ).click();

                        await messageField.verifyText(
                            expectedMessage
                        );

                        return await targetPage.locator(
                            '#currentStatus'
                        ).innerText();
                    }
                );
            },

            async getEmployees() {

                return await targetPage.locator(
                    '#employeeTable tbody tr'
                ).evaluateAll(rows =>

                    rows.map(row => {

                        const cells = Array.from(
                            row.querySelectorAll('td')
                        ).map(cell => cell.textContent.trim());

                        return {
                            id: cells[0],
                            name: cells[1],
                            salary: Number(cells[2]),
                            leave: Number(cells[3]),
                            active: cells[4] === 'Active'
                        };
                    })
                );
            },

            async getEmployee(employeeId) {

                const records = await this.getEmployees();

                return records.find(
                    employee => employee.id === employeeId
                ) ?? null;
            },

            async getTransactions() {

                return await targetPage.locator(
                    '#transactionTable tbody tr'
                ).evaluateAll(rows =>

                    rows.map(row => {

                        const cells = Array.from(
                            row.querySelectorAll('td')
                        ).map(cell => cell.textContent.trim());

                        return {
                            id: cells[0],
                            employeeId: cells[1],
                            operation: cells[2],
                            result: cells[3],
                            message: cells[4]
                        };
                    })
                );
            },

            async getDashboard() {

                const values = await Promise.all(

                    [
                        '#totalEmployees',
                        '#activeEmployees',
                        '#monthlyPayroll',
                        '#totalLeave',
                        '#successfulTransactions',
                        '#rejectedTransactions'
                    ].map(

                        selector =>
                            targetPage.locator(selector).innerText()
                    )
                );

                return {
                    total: Number(values[0]),
                    active: Number(values[1]),
                    payroll: Number(values[2]),
                    leave: Number(values[3]),
                    successful: Number(values[4]),
                    rejected: Number(values[5])
                };
            },

            async resetApplication() {

                return await execute(
                    'Application Reset',
                    async () => {

                        await targetPage.locator('#resetButton')
                            .click();

                        await messageField.verifyText(
                            'Application reset successfully'
                        );
                    }
                );
            },

            getOperationCount() {

                return operationCounter.getCount();
            },

            getExecutionHistory() {

                return tracker.getHistory();
            },

            getExecutionSummary() {

                return tracker.getSummary();
            },

            resetTracking() {

                operationCounter.reset();

                tracker.reset();
            }
        };
    }


    // ======================================
    // INITIALIZE APPLICATION
    // ======================================

    await loadApplication(page);

    const employeePage = createEmployeePage(
        page,
        'Primary Employee Page'
    );

    const expectedEmployees = initialEmployees.map(
        employee => ({ ...employee })
    );

    const expectedTransactions = [];

    let completedScenarios = 0;


    // ======================================
    // REUSABLE SCENARIO EXECUTION
    // ======================================

    async function runScenario(name, callback) {

        await test.step(name, async () => {

            await callback();

            completedScenarios++;

            console.log(name, '- PASSED');
        });
    }


    async function verifyCurrentState() {

        expect(
            await employeePage.getEmployees()
        ).toEqual(expectedEmployees);

        expect(
            await employeePage.getTransactions()
        ).toEqual(expectedTransactions);

        const successful = expectedTransactions.filter(
            transaction => transaction.result === 'Success'
        ).length;

        expect(
            await employeePage.getDashboard()
        ).toEqual({

            total: expectedEmployees.length,

            active: expectedEmployees.filter(
                employee => employee.active
            ).length,

            payroll: expectedEmployees.reduce(
                (sum, employee) => sum + employee.salary,
                0
            ),

            leave: expectedEmployees.reduce(
                (sum, employee) => sum + employee.leave,
                0
            ),

            successful,

            rejected:
                expectedTransactions.length - successful
        });
    }


    function addExpectedTransaction(
        employeeId,
        operation,
        success,
        message
    ) {

        expectedTransactions.push({

            id: 'TX' +
                String(expectedTransactions.length + 1)
                    .padStart(3, '0'),

            employeeId,

            operation,

            result: success
                ? 'Success'
                : 'Rejected',

            message
        });
    }


    // ======================================
    // SC_001 - INITIAL APPLICATION
    // ======================================

    await runScenario(
        'SC_001 - Initial application',
        async () => {

            await expect(

                page.getByRole('heading', {
                    name: 'Employee Account Management Portal',
                    exact: true
                })

            ).toBeVisible();

            await verifyCurrentState();

            expect(
                await employeePage.getDashboard()
            ).toEqual({
                total: 4,
                active: 3,
                payroll: 195000,
                leave: 35,
                successful: 0,
                rejected: 0
            });

            expect(
                employeePage.getOperationCount()
            ).toBe(0);
        }
    );


    // ======================================
    // SC_002 - LOCATOR CLOSURES
    // ======================================

    await runScenario(
        'SC_002 - Locator closures',
        async () => {

            const idField = createLocatorUtility(
                page,
                '#employeeId'
            );

            const nameField = createLocatorUtility(
                page,
                '#employeeName'
            );

            await idField.verifyVisible();

            await nameField.verifyVisible();

            await idField.fill('TEMP001');

            await nameField.fill('Temporary Employee');

            await idField.verifyValue('TEMP001');

            await nameField.verifyValue('Temporary Employee');

            expect(await idField.value())
                .toBe('TEMP001');

            expect(await nameField.value())
                .toBe('Temporary Employee');

            await idField.fill('');

            await nameField.fill('');

            await verifyCurrentState();
        }
    );


    // ======================================
    // SC_003 - INDEPENDENT COUNTERS
    // ======================================

    await runScenario(
        'SC_003 - Independent counters',
        async () => {

            const counterA = createCounter();

            const counterB = createCounter(10);

            expect(counterA.increment()).toBe(1);

            expect(counterA.increment()).toBe(2);

            expect(counterB.increment()).toBe(11);

            expect(counterA.getCount()).toBe(2);

            expect(counterB.getCount()).toBe(11);

            counterA.reset();

            expect(counterA.getCount()).toBe(0);

            expect(counterB.getCount()).toBe(11);

            counterB.reset();

            expect(counterB.getCount()).toBe(10);
        }
    );


    // ======================================
    // SC_004 - PRIVATE AUTOMATION STATE
    // ======================================

    await runScenario(
        'SC_004 - Private automation state',
        async () => {

            expect(employeePage.selectors)
                .toBeUndefined();

            expect(employeePage.operationCounter)
                .toBeUndefined();

            expect(employeePage.tracker)
                .toBeUndefined();

            expect(employeePage.execute)
                .toBeUndefined();

            expect(employeePage.getExecutionHistory())
                .toEqual([]);

            const trackerA = createExecutionTracker('A');

            const trackerB = createExecutionTracker('B');

            expect(

                await trackerA.execute(
                    'Addition',
                    async () => 10 + 20
                )

            ).toBe(30);

            await expect(

                trackerA.execute(
                    'Expected failure',
                    async () => {
                        throw new Error('Simulated failure');
                    }
                )

            ).rejects.toThrow('Simulated failure');

            expect(trackerA.getSummary()).toEqual({
                name: 'A',
                total: 2,
                completed: 1,
                failed: 1
            });

            expect(trackerB.getSummary()).toEqual({
                name: 'B',
                total: 0,
                completed: 0,
                failed: 0
            });

            trackerA.reset();

            expect(trackerA.getHistory()).toEqual([]);
        }
    );


    // ======================================
    // SC_005 - EMPLOYEE LOOKUP
    // ======================================

    await runScenario(
        'SC_005 - Employee lookup',
        async () => {

            for (const employee of initialEmployees) {

                expect(

                    await employeePage.getEmployee(employee.id)

                ).toEqual(employee);
            }

            expect(

                await employeePage.getEmployee('EMP999')

            ).toBeNull();
        }
    );


    // ======================================
    // SC_006 - REGISTER EMPLOYEE
    // ======================================

    const newEmployee = {
        id: 'EMP005',
        name: 'Emily Brown',
        salary: 35000,
        leave: 10,
        active: true
    };

    await runScenario(
        'SC_006 - Register employee',
        async () => {

            const message =
                'Employee registered successfully';

            expect(

                await employeePage.register(
                    newEmployee,
                    message
                )

            ).toBe(message);

            expectedEmployees.push({
                ...newEmployee
            });

            addExpectedTransaction(
                'EMP005',
                'Registration',
                true,
                message
            );

            await verifyCurrentState();
        }
    );


    // ======================================
    // SC_007 - DUPLICATE EMPLOYEE
    // ======================================

    await runScenario(
        'SC_007 - Duplicate registration',
        async () => {

            const message =
                'Employee ID already exists';

            await employeePage.register(
                newEmployee,
                message
            );

            addExpectedTransaction(
                'EMP005',
                'Registration',
                false,
                message
            );

            await verifyCurrentState();
        }
    );


    // ======================================
    // SC_008 - VALID SALARY REVISION
    // ======================================

    await runScenario(
        'SC_008 - Valid salary revision',
        async () => {

            const message =
                'Salary revised successfully';

            expect(

                await employeePage.reviseSalary(
                    'EMP001',
                    10,
                    message
                )

            ).toBe(55000);

            expectedEmployees[0].salary = 55000;

            addExpectedTransaction(
                'EMP001',
                'Salary Revision',
                true,
                message
            );

            await verifyCurrentState();
        }
    );


    // ======================================
    // SC_009 - INACTIVE EMPLOYEE
    // ======================================

    await runScenario(
        'SC_009 - Inactive salary revision',
        async () => {

            const message = 'Employee is inactive';

            expect(

                await employeePage.reviseSalary(
                    'EMP003',
                    10,
                    message
                )

            ).toBe(45000);

            addExpectedTransaction(
                'EMP003',
                'Salary Revision',
                false,
                message
            );

            await verifyCurrentState();
        }
    );


    // ======================================
    // SC_010 - INVALID INCREMENT
    // ======================================

    await runScenario(
        'SC_010 - Invalid increment',
        async () => {

            const message =
                'Invalid increment percentage';

            expect(

                await employeePage.reviseSalary(
                    'EMP002',
                    40,
                    message
                )

            ).toBe(40000);

            addExpectedTransaction(
                'EMP002',
                'Salary Revision',
                false,
                message
            );

            await verifyCurrentState();
        }
    );


    // ======================================
    // SC_011 - VALID LEAVE REQUEST
    // ======================================

    await runScenario(
        'SC_011 - Valid leave approval',
        async () => {

            const message =
                'Leave approved successfully';

            expect(

                await employeePage.approveLeave(
                    'EMP001',
                    3,
                    message
                )

            ).toBe(9);

            expectedEmployees[0].leave = 9;

            addExpectedTransaction(
                'EMP001',
                'Leave Approval',
                true,
                message
            );

            await verifyCurrentState();
        }
    );


    // ======================================
    // SC_012 - INSUFFICIENT LEAVE
    // ======================================

    await runScenario(
        'SC_012 - Insufficient leave',
        async () => {

            const message =
                'Insufficient leave balance';

            expect(

                await employeePage.approveLeave(
                    'EMP002',
                    6,
                    message
                )

            ).toBe(5);

            addExpectedTransaction(
                'EMP002',
                'Leave Approval',
                false,
                message
            );

            await verifyCurrentState();
        }
    );


    // ======================================
    // SC_013 - ACTIVATE EMPLOYEE
    // ======================================

    await runScenario(
        'SC_013 - Activate employee',
        async () => {

            const message =
                'Employee activated successfully';

            expect(

                await employeePage.updateStatus(
                    'EMP003',
                    true,
                    message
                )

            ).toBe('Active');

            expectedEmployees[2].active = true;

            addExpectedTransaction(
                'EMP003',
                'Status Update',
                true,
                message
            );

            await verifyCurrentState();
        }
    );


    // ======================================
    // SC_014 - LEAVE AFTER ACTIVATION
    // ======================================

    await runScenario(
        'SC_014 - Leave after activation',
        async () => {

            const message =
                'Leave approved successfully';

            expect(

                await employeePage.approveLeave(
                    'EMP003',
                    2,
                    message
                )

            ).toBe(6);

            expectedEmployees[2].leave = 6;

            addExpectedTransaction(
                'EMP003',
                'Leave Approval',
                true,
                message
            );

            await verifyCurrentState();
        }
    );


    // ======================================
    // SC_015 - INDEPENDENT BROWSER SESSIONS
    // ======================================

    await runScenario(
        'SC_015 - Independent browser sessions',
        async () => {

            const secondContext =
                await browser.newContext();

            try {

                const secondPage =
                    await secondContext.newPage();

                await loadApplication(secondPage);

                const secondUtility =
                    createEmployeePage(
                        secondPage,
                        'Secondary Employee Page'
                    );

                expect(

                    await secondUtility.getEmployees()

                ).toEqual(initialEmployees);

                expect(

                    secondUtility.getOperationCount()

                ).toBe(0);

                expect(

                    await secondUtility.reviseSalary(
                        'EMP001',
                        20,
                        'Salary revised successfully'
                    )

                ).toBe(60000);

                expect(

                    secondUtility.getOperationCount()

                ).toBe(1);

                const primaryEmployee =
                    await employeePage.getEmployee('EMP001');

                const secondaryEmployee =
                    await secondUtility.getEmployee('EMP001');

                expect(primaryEmployee.salary)
                    .toBe(55000);

                expect(secondaryEmployee.salary)
                    .toBe(60000);

                expect(primaryEmployee.leave)
                    .toBe(9);

                expect(secondaryEmployee.leave)
                    .toBe(12);

                expect(

                    employeePage.getOperationCount()

                ).toBe(9);

                expect(

                    await secondUtility.getTransactions()

                ).toHaveLength(1);

                expect(

                    await employeePage.getTransactions()

                ).toHaveLength(9);

                console.log(
                    'Primary Salary:',
                    primaryEmployee.salary
                );

                console.log(
                    'Secondary Salary:',
                    secondaryEmployee.salary
                );

                console.log('Browser Session Isolation: PASS');

            } finally {

                await secondContext.close();
            }

            await verifyCurrentState();
        }
    );


    // ======================================
    // SC_016 - DATA AND TRANSACTION INTEGRITY
    // ======================================

    await runScenario(
        'SC_016 - Data integrity',
        async () => {

            await verifyCurrentState();

            const records =
                await employeePage.getEmployees();

            const transactions =
                await employeePage.getTransactions();

            expect(records.length).toBe(5);

            expect(transactions.length).toBe(9);

            expect(

                transactions.filter(
                    transaction =>
                        transaction.result === 'Success'
                )

            ).toHaveLength(5);

            expect(

                transactions.filter(
                    transaction =>
                        transaction.result === 'Rejected'
                )

            ).toHaveLength(4);

            expect(

                await employeePage.getDashboard()

            ).toEqual({
                total: 5,
                active: 5,
                payroll: 235000,
                leave: 40,
                successful: 5,
                rejected: 4
            });

            expect(

                records.map(employee => employee.salary)

            ).toEqual([
                55000,
                40000,
                45000,
                60000,
                35000
            ]);

            expect(

                records.map(employee => employee.leave)

            ).toEqual([
                9,
                5,
                6,
                10,
                10
            ]);

            // Returned data must not modify browser data.

            records[0].salary = 999999;

            expect(

                await employeePage.getEmployees()

            ).toEqual(expectedEmployees);

            expect(initialEmployees[0].salary)
                .toBe(50000);

            expect(initialEmployees[0].leave)
                .toBe(12);

            expect(initialEmployees[2].active)
                .toBe(false);
        }
    );


    // ======================================
    // SC_017 - PROTECTED EXECUTION HISTORY
    // ======================================

    await runScenario(
        'SC_017 - Protected execution history',
        async () => {

            expect(

                employeePage.getOperationCount()

            ).toBe(9);

            const history =
                employeePage.getExecutionHistory();

            expect(history.length).toBe(9);

            expect(

                employeePage.getExecutionSummary()

            ).toEqual({
                name: 'Primary Employee Page',
                total: 9,
                completed: 9,
                failed: 0
            });

            history[0].status = 'Modified';

            history.push({
                operation: 'External operation',
                status: 'Failed'
            });

            const freshHistory =
                employeePage.getExecutionHistory();

            expect(freshHistory.length).toBe(9);

            expect(freshHistory[0].status)
                .toBe('Completed');

            expect(

                freshHistory.every(
                    entry => entry.status === 'Completed'
                )

            ).toBe(true);
        }
    );


    // ======================================
    // SC_018 - APPLICATION RESET
    // ======================================

    await runScenario(
        'SC_018 - Application reset',
        async () => {

            await employeePage.resetApplication();

            expect(

                await employeePage.getEmployees()

            ).toEqual(initialEmployees);

            expect(

                await employeePage.getTransactions()

            ).toEqual([]);

            expect(

                await employeePage.getDashboard()

            ).toEqual({
                total: 4,
                active: 3,
                payroll: 195000,
                leave: 35,
                successful: 0,
                rejected: 0
            });

            expect(

                employeePage.getOperationCount()

            ).toBe(10);

            employeePage.resetTracking();

            expect(

                employeePage.getOperationCount()

            ).toBe(0);

            expect(

                employeePage.getExecutionHistory()

            ).toEqual([]);
        }
    );


    // ======================================
    // FINAL ASSERTIONS
    // ======================================

    expect(completedScenarios).toBe(18);

    expect(expectedTransactions.length).toBe(9);

    expect(

        await employeePage.getEmployees()

    ).toEqual(initialEmployees);


    // ======================================
    // FINAL VALIDATION SUMMARY
    // ======================================

    console.log('\n==============================');

    console.log('FUN_009 - VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Closure Factories Implemented: 4');

    console.log('Total Scenarios:', completedScenarios);

    console.log('Locator Closure Validation: PASS');

    console.log('Independent Counter Validation: PASS');

    console.log('Private State Validation: PASS');

    console.log('Employee Lookup Validation: PASS');

    console.log('Registration Validation: PASS');

    console.log('Duplicate Registration Validation: PASS');

    console.log('Salary Revision Validation: PASS');

    console.log('Leave Approval Validation: PASS');

    console.log('Employee Activation Validation: PASS');

    console.log('Independent Browser Sessions: PASS');

    console.log('Execution History Protection: PASS');

    console.log('Error Propagation Validation: PASS');

    console.log('Browser Data Isolation: PASS');

    console.log('Total Business Transactions: 9');

    console.log('Successful Transactions: 5');

    console.log('Expected Rejected Transactions: 4');

    console.log('Employees Before Reset: 5');

    console.log('Active Employees Before Reset: 5');

    console.log('Payroll Before Reset: 235000');

    console.log('Leave Balance Before Reset: 40');

    console.log('Primary Operations Before Reset: 9');

    console.log('Secondary Operations: 1');

    console.log('Application Reset Validation: PASS');

    console.log('Tracking Reset Validation: PASS');

    console.log('Final Employee Count: 4');

    console.log('Final Monthly Payroll: 195000');

    console.log('Final Leave Balance: 35');

    console.log('Final Transaction Count: 0');

    console.log('Final Operation Counter: 0');

    console.log('==============================');

    console.log('FUN_009 - PASSED');

    console.log('==============================');

});



// ==========================================
// FUN_010 - ASYNCHRONOUS REUSABLE FUNCTIONS
// ==========================================

test('FUN_010 - Verify asynchronous reusable functions', async ({ page, browser }) => {

    test.setTimeout(300000);

    // ======================================
    // EXPECTED EMPLOYEE DATA
    // ======================================

    const employees = [
        {
            id: 'EMP001',
            name: 'Robert James',
            department: 'DEV',
            salary: 50000,
            leave: 12,
            active: true
        },
        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            department: 'QA',
            salary: 40000,
            leave: 0,
            active: true
        },
        {
            id: 'EMP003',
            name: 'David Smith',
            department: 'HR',
            salary: 45000,
            leave: 8,
            active: false
        },
        {
            id: 'EMP004',
            name: 'James Martin',
            department: 'DEV',
            salary: 60000,
            leave: 5,
            active: true
        },
        {
            id: 'EMP005',
            name: 'Emily Brown',
            department: 'QA',
            salary: 35000,
            leave: 10,
            active: false
        },
        {
            id: 'EMP006',
            name: 'Michael Johnson',
            department: 'FIN',
            salary: 70000,
            leave: 15,
            active: true
        }
    ];

    const originalSnapshot = employees.map(
        employee => ({ ...employee })
    );

    const delay = ms =>
        new Promise(resolve => setTimeout(resolve, ms));

    let completedScenarios = 0;

    let apiRequestCount = 0;

    let retryAttempts = 0;

    let permanentAttempts = 0;

    let missingEmployeeAttempts = 0;

    const requestHistory = [];

    const apiBase = 'https://employee-api.test';


    // ======================================
    // FUNCTION 1 - LOAD APPLICATION
    // ======================================

    async function loadApplication(targetPage) {

        await targetPage.setContent(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Employee Data Processing Portal</title>

                <style>
                    body {
                        font-family: Arial, sans-serif;
                        background: #eef3f8;
                        color: #24364b;
                        padding: 25px;
                    }

                    main {
                        max-width: 1100px;
                        margin: auto;
                    }

                    h1, h2 {
                        color: #244c80;
                    }

                    section {
                        background: white;
                        padding: 20px;
                        border-radius: 8px;
                        margin-bottom: 20px;
                    }

                    .grid {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 15px;
                    }

                    label {
                        display: block;
                        margin: 10px 0 5px;
                        font-weight: bold;
                    }

                    input, select {
                        box-sizing: border-box;
                        width: 100%;
                        padding: 10px;
                        border: 1px solid #cbd5e1;
                        border-radius: 5px;
                    }

                    button {
                        background: #244c80;
                        color: white;
                        border: 0;
                        padding: 10px 18px;
                        margin-top: 15px;
                        border-radius: 5px;
                        cursor: pointer;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                    }

                    th, td {
                        padding: 12px;
                        border-bottom: 1px solid #e2e8f0;
                        text-align: left;
                    }

                    th {
                        background: #244c80;
                        color: white;
                    }

                    #message {
                        color: #16805b;
                        font-weight: bold;
                        min-height: 25px;
                    }
                </style>
            </head>

            <body>
                <main>

                    <h1>Employee Data Processing Portal</h1>

                    <section class="grid">

                        <div>
                            Total Employees:
                            <strong id="totalEmployees">0</strong>
                        </div>

                        <div>
                            Active Employees:
                            <strong id="activeEmployees">0</strong>
                        </div>

                        <div>
                            Monthly Payroll:
                            <strong id="monthlyPayroll">0</strong>
                        </div>

                        <div>
                            Annual Payroll:
                            <strong id="annualPayroll">0</strong>
                        </div>

                        <div>
                            Total Leave:
                            <strong id="totalLeave">0</strong>
                        </div>

                    </section>

                    <section>

                        <h2>Employee Profile</h2>

                        <label for="employee">
                            Select Employee
                        </label>

                        <select id="employee"></select>

                        <div class="grid">

                            <div>
                                <label for="employeeName">
                                    Employee Name
                                </label>

                                <input id="employeeName" readonly>
                            </div>

                            <div>
                                <label for="department">
                                    Department
                                </label>

                                <input id="department" readonly>
                            </div>

                            <div>
                                <label for="salary">
                                    Monthly Salary
                                </label>

                                <input id="salary" readonly>
                            </div>

                            <div>
                                <label for="leave">
                                    Leave Balance
                                </label>

                                <input id="leave" readonly>
                            </div>

                        </div>

                        <p>
                            Status:
                            <strong id="employeeStatus"></strong>
                        </p>

                        <p>
                            Employee Annual Salary:
                            <strong id="calculatedAnnual">0</strong>
                        </p>

                        <button id="calculateButton">
                            Calculate Annual Salary
                        </button>

                        <button id="resetButton">
                            Reset Application
                        </button>

                        <p id="message" role="status"></p>

                    </section>

                    <section>

                        <h2>Employee Directory</h2>

                        <table id="employeeTable">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Department</th>
                                    <th>Salary</th>
                                    <th>Leave</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody></tbody>
                        </table>

                    </section>

                </main>

                <script>

                    const records = [
                        ['EMP001', 'Robert James', 'DEV', 50000, 12, true],
                        ['EMP002', 'Sarah Wilson', 'QA', 40000, 0, true],
                        ['EMP003', 'David Smith', 'HR', 45000, 8, false],
                        ['EMP004', 'James Martin', 'DEV', 60000, 5, true],
                        ['EMP005', 'Emily Brown', 'QA', 35000, 10, false],
                        ['EMP006', 'Michael Johnson', 'FIN', 70000, 15, true]
                    ].map(row => ({
                        id: row[0],
                        name: row[1],
                        department: row[2],
                        salary: row[3],
                        leave: row[4],
                        active: row[5]
                    }));

                    const element = id =>
                        document.getElementById(id);

                    function selectedEmployee() {

                        return records.find(
                            record =>
                                record.id === element('employee').value
                        );
                    }

                    function loadProfile() {

                        const employee = selectedEmployee();

                        element('employeeName').value =
                            employee.name;

                        element('department').value =
                            employee.department;

                        element('salary').value =
                            employee.salary;

                        element('leave').value =
                            employee.leave;

                        element('employeeStatus').textContent =
                            employee.active ? 'Active' : 'Inactive';

                        element('calculatedAnnual').textContent = '0';

                        element('message').textContent = '';
                    }

                    function initializeApplication() {

                        const dropdown = element('employee');

                        const tbody = document.querySelector(
                            '#employeeTable tbody'
                        );

                        for (const record of records) {

                            const option =
                                document.createElement('option');

                            option.value = record.id;

                            option.textContent = record.name;

                            dropdown.appendChild(option);

                            const row =
                                document.createElement('tr');

                            const values = [
                                record.id,
                                record.name,
                                record.department,
                                record.salary,
                                record.leave,
                                record.active ? 'Active' : 'Inactive'
                            ];

                            for (const value of values) {

                                const cell =
                                    document.createElement('td');

                                cell.textContent = value;

                                row.appendChild(cell);
                            }

                            tbody.appendChild(row);
                        }

                        const payroll = records.reduce(
                            (sum, record) => sum + record.salary,
                            0
                        );

                        element('totalEmployees').textContent =
                            records.length;

                        element('activeEmployees').textContent =
                            records.filter(record => record.active).length;

                        element('monthlyPayroll').textContent =
                            payroll;

                        element('annualPayroll').textContent =
                            payroll * 12;

                        element('totalLeave').textContent =
                            records.reduce(
                                (sum, record) => sum + record.leave,
                                0
                            );

                        loadProfile();
                    }

                    element('employee').addEventListener(
                        'change',
                        loadProfile
                    );

                    element('calculateButton')
                        .addEventListener('click', () => {

                            const employee = selectedEmployee();

                            element('calculatedAnnual').textContent =
                                employee.salary * 12;

                            element('message').textContent =
                                'Annual salary calculated successfully';
                        });

                    element('resetButton')
                        .addEventListener('click', () => {

                            element('employee').value = 'EMP001';

                            loadProfile();

                            element('message').textContent =
                                'Application reset successfully';
                        });

                    initializeApplication();

                </script>

            </body>
            </html>
        `);
    }


    // ======================================
    // FUNCTION 2 - SELECT EMPLOYEE
    // ======================================

    async function selectEmployee(targetPage, id) {

        await targetPage.locator('#employee')
            .selectOption(id);

        await expect(
            targetPage.locator('#employee')
        ).toHaveValue(id);
    }


    // ======================================
    // FUNCTION 3 - GET EMPLOYEE PROFILE
    // ======================================

    async function getEmployeeProfile(targetPage) {

        const [
            id,
            name,
            department,
            salary,
            leave,
            status
        ] = await Promise.all([

            targetPage.locator('#employee').inputValue(),

            targetPage.locator('#employeeName').inputValue(),

            targetPage.locator('#department').inputValue(),

            targetPage.locator('#salary').inputValue(),

            targetPage.locator('#leave').inputValue(),

            targetPage.locator('#employeeStatus').innerText()

        ]);

        return {
            id,
            name,
            department,
            salary: Number(salary),
            leave: Number(leave),
            active: status === 'Active'
        };
    }


    // ======================================
    // FUNCTION 4 - READ SELECTED EMPLOYEE
    // ======================================

    async function readEmployee(targetPage, id) {

        await selectEmployee(targetPage, id);

        return await getEmployeeProfile(targetPage);
    }


    // ======================================
    // FUNCTION 5 - GET TABLE RECORDS
    // ======================================

    async function getEmployeeRecords(targetPage) {

        return await targetPage.locator(
            '#employeeTable tbody tr'
        ).evaluateAll(rows =>

            rows.map(row => {

                const cells = Array.from(
                    row.querySelectorAll('td')
                ).map(cell => cell.textContent.trim());

                return {
                    id: cells[0],
                    name: cells[1],
                    department: cells[2],
                    salary: Number(cells[3]),
                    leave: Number(cells[4]),
                    active: cells[5] === 'Active'
                };
            })
        );
    }


    // ======================================
    // FUNCTION 6 - CALCULATE ANNUAL SALARY
    // ======================================

    async function calculateAnnualSalary(
        targetPage,
        employeeId
    ) {

        await selectEmployee(
            targetPage,
            employeeId
        );

        await targetPage.locator(
            '#calculateButton'
        ).click();

        await expect(

            targetPage.locator('#message')

        ).toHaveText(
            'Annual salary calculated successfully'
        );

        return Number(

            await targetPage.locator(
                '#calculatedAnnual'
            ).innerText()

        );
    }


    // ======================================
    // FUNCTION 7 - GET DASHBOARD
    // ======================================

    async function getDashboard(targetPage) {

        const values = await Promise.all(

            [
                '#totalEmployees',
                '#activeEmployees',
                '#monthlyPayroll',
                '#annualPayroll',
                '#totalLeave'
            ].map(

                selector =>
                    targetPage.locator(selector).innerText()

            )
        );

        return {
            total: Number(values[0]),
            active: Number(values[1]),
            monthlyPayroll: Number(values[2]),
            annualPayroll: Number(values[3]),
            leave: Number(values[4])
        };
    }


    // ======================================
    // FUNCTION 8 - SIMULATED API ROUTING
    // ======================================

    async function configureMockApi(targetPage) {

        await targetPage.route(
            apiBase + '/**',
            async route => {

                const url = new URL(
                    route.request().url()
                );

                const endpoint = url.pathname;

                apiRequestCount++;

                requestHistory.push({
                    endpoint,
                    method: route.request().method()
                });

                let status = 200;

                let body;

                // Simulated temporary service failure.
                // First two attempts fail.

                if (endpoint === '/retry') {

                    retryAttempts++;

                    if (retryAttempts < 3) {

                        status = 503;

                        body = {
                            error: 'Temporary service failure'
                        };

                    } else {

                        body = {
                            success: true,
                            message: 'Service recovered'
                        };
                    }

                } else if (endpoint === '/permanent') {

                    permanentAttempts++;

                    status = 503;

                    body = {
                        error: 'Service unavailable'
                    };

                } else if (endpoint === '/employees') {

                    body = employees.map(
                        employee => ({ ...employee })
                    );

                } else if (
                    endpoint.startsWith('/employees/')
                ) {

                    const id = endpoint.split('/').pop();

                    const employee = employees.find(
                        record => record.id === id
                    );

                    if (!employee) {

                        missingEmployeeAttempts++;

                        status = 404;

                        body = {
                            error: 'Employee not found: ' + id
                        };

                    } else {

                        body = { ...employee };
                    }

                } else {

                    status = 404;

                    body = {
                        error: 'Endpoint not found'
                    };
                }

                // Simulated network latency.

                await delay(80);

                await route.fulfill({

                    status,

                    contentType: 'application/json',

                    headers: {
                        'access-control-allow-origin': '*'
                    },

                    body: JSON.stringify(body)
                });
            }
        );
    }


    // ======================================
    // FUNCTION 9 - REUSABLE API REQUEST
    // ======================================

    async function apiGet(targetPage, endpoint) {

        const response = await targetPage.evaluate(

            async url => {

                const result = await fetch(url);

                return {
                    status: result.status,
                    body: await result.json()
                };
            },

            apiBase + endpoint
        );

        if (response.status !== 200) {

            const error = new Error(

                response.body.error ||
                'API request failed'
            );

            error.status = response.status;

            throw error;
        }

        return response.body;
    }


    // ======================================
    // FUNCTION 10 - GET EMPLOYEE FROM API
    // ======================================

    async function fetchEmployee(targetPage, id) {

        return await apiGet(
            targetPage,
            '/employees/' + encodeURIComponent(id)
        );
    }


    // ======================================
    // FUNCTION 11 - SEQUENTIAL EXECUTION
    // ======================================

    async function executeSequentially(
        items,
        operation
    ) {

        const results = [];

        for (const item of items) {

            results.push(
                await operation(item)
            );
        }

        return results;
    }


    // ======================================
    // FUNCTION 12 - CONCURRENT EXECUTION
    // ======================================

    async function executeConcurrently(
        items,
        operation
    ) {

        return await Promise.all(

            items.map(item => operation(item))

        );
    }


    // ======================================
    // FUNCTION 13 - SETTLED EXECUTION
    // ======================================

    async function executeAllSettled(
        items,
        operation
    ) {

        return await Promise.allSettled(

            items.map(item =>

                Promise.resolve().then(
                    () => operation(item)
                )
            )
        );
    }


    // ======================================
    // FUNCTION 14 - BOUNDED RETRY
    // ======================================

    async function executeWithRetry(

        operation,

        {
            maxAttempts = 3,
            interval = 50,
            shouldRetry = error =>
                error.status === 503
        } = {}

    ) {

        if (
            !Number.isInteger(maxAttempts) ||
            maxAttempts < 1
        ) {

            throw new Error(
                'Invalid maximum attempts'
            );
        }

        for (
            let attempt = 1;
            attempt <= maxAttempts;
            attempt++
        ) {

            try {

                const result = await operation(attempt);

                return {
                    result,
                    attempts: attempt
                };

            } catch (error) {

                console.log(

                    'Attempt:', attempt,

                    '| Status:', error.status,

                    '| Message:', error.message
                );

                if (
                    attempt === maxAttempts ||
                    !shouldRetry(error)
                ) {

                    throw error;
                }

                await delay(interval);
            }
        }
    }


    // ======================================
    // FUNCTION 15 - EXECUTION TIMEOUT
    // ======================================

    async function executeWithTimeout(
        operation,
        milliseconds = 1000
    ) {

        let timer;

        try {

            return await Promise.race([

                Promise.resolve().then(operation),

                new Promise((resolve, reject) => {

                    timer = setTimeout(() => {

                        reject(

                            new Error(
                                'Operation timed out'
                            )
                        );

                    }, milliseconds);
                })

            ]);

        } finally {

            clearTimeout(timer);
        }
    }


    // ======================================
    // FUNCTION 16 - SUMMARIZE EMPLOYEES
    // ======================================

    function summarizeEmployees(records) {

        const monthlyPayroll = records.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        return {
            total: records.length,

            active: records.filter(
                employee => employee.active
            ).length,

            monthlyPayroll,

            annualPayroll: monthlyPayroll * 12,

            leave: records.reduce(
                (sum, employee) => sum + employee.leave,
                0
            )
        };
    }


    // ======================================
    // FUNCTION 17 - RUN SCENARIO
    // ======================================

    async function runScenario(name, callback) {

        await test.step(name, async () => {

            await callback();

            completedScenarios++;

            console.log(name, '- PASSED');
        });
    }


    // ======================================
    // FUNCTION 18 - RESET APPLICATION
    // ======================================

    async function resetApplication(targetPage) {

        await targetPage.locator(
            '#resetButton'
        ).click();

        await expect(

            targetPage.locator('#message')

        ).toHaveText(
            'Application reset successfully'
        );

        await expect(

            targetPage.locator('#calculatedAnnual')

        ).toHaveText('0');

        expect(

            await getEmployeeProfile(targetPage)

        ).toEqual(employees[0]);
    }


    // ======================================
    // INITIALIZATION
    // ======================================

    await loadApplication(page);

    await configureMockApi(page);

    const expectedDashboard = {
        total: 6,
        active: 4,
        monthlyPayroll: 300000,
        annualPayroll: 3600000,
        leave: 50
    };

    const selectedIds = [
        'EMP001',
        'EMP002',
        'EMP004',
        'EMP006'
    ];

    const expectedSelected = selectedIds.map(

        id => employees.find(
            employee => employee.id === id
        )
    );


    // ======================================
    // SC_001 - INITIAL APPLICATION
    // ======================================

    await runScenario(
        'SC_001 - Initial application',
        async () => {

            await expect(

                page.getByRole('heading', {
                    name: 'Employee Data Processing Portal',
                    exact: true
                })

            ).toBeVisible();

            expect(

                await getEmployeeRecords(page)

            ).toEqual(employees);

            expect(

                await getDashboard(page)

            ).toEqual(expectedDashboard);

            expect(

                await getEmployeeProfile(page)

            ).toEqual(employees[0]);
        }
    );


    // ======================================
    // SC_002 - REUSABLE ASYNC FUNCTIONS
    // ======================================

    await runScenario(
        'SC_002 - Reusable asynchronous functions',
        async () => {

            const pendingResult =
                getEmployeeProfile(page);

            expect(

                pendingResult instanceof Promise

            ).toBe(true);

            expect(

                await pendingResult

            ).toEqual(employees[0]);

            const david = await readEmployee(
                page,
                'EMP003'
            );

            expect(david).toEqual(employees[2]);

            expect(david.active).toBe(false);

            const sarah = await readEmployee(
                page,
                'EMP002'
            );

            expect(sarah.leave).toBe(0);
        }
    );


    // ======================================
    // SC_003 - SEQUENTIAL BROWSER WORKFLOW
    // ======================================

    await runScenario(
        'SC_003 - Sequential browser workflow',
        async () => {

            const annualSalary =
                await calculateAnnualSalary(
                    page,
                    'EMP001'
                );

            expect(annualSalary).toBe(600000);

            const michaelAnnual =
                await calculateAnnualSalary(
                    page,
                    'EMP006'
                );

            expect(michaelAnnual).toBe(840000);

            console.log(

                'Robert Annual Salary:', annualSalary,

                '| Michael Annual Salary:', michaelAnnual
            );
        }
    );


    // ======================================
    // SC_004 - CONCURRENT BROWSER READS
    // ======================================

    await runScenario(
        'SC_004 - Concurrent browser reads',
        async () => {

            await selectEmployee(
                page,
                'EMP004'
            );

            const [

                profile,

                records,

                dashboard

            ] = await Promise.all([

                getEmployeeProfile(page),

                getEmployeeRecords(page),

                getDashboard(page)

            ]);

            expect(profile).toEqual(employees[3]);

            expect(records).toEqual(employees);

            expect(dashboard)
                .toEqual(expectedDashboard);

            console.log(
                'Independent Browser Reads: PASS'
            );
        }
    );


    // ======================================
    // SC_005 - SEQUENTIAL EMPLOYEE RETRIEVAL
    // ======================================

    await runScenario(
        'SC_005 - Sequential employee retrieval',
        async () => {

            const results =
                await executeSequentially(

                    selectedIds,

                    id => readEmployee(page, id)
                );

            expect(results)
                .toEqual(expectedSelected);

            expect(

                results.reduce(
                    (sum, employee) =>
                        sum + employee.salary,
                    0
                )

            ).toBe(220000);

            console.log(
                'Sequential Browser Records:',
                results.length
            );
        }
    );


    // ======================================
    // SC_006 - CONCURRENT EMPLOYEE RETRIEVAL
    // ======================================

    await runScenario(
        'SC_006 - Concurrent employee retrieval',
        async () => {

            // Each operation uses its own page
            // to avoid conflicts on the same form.

            const context = await browser.newContext();

            try {

                const pages = await Promise.all(

                    selectedIds.map(
                        () => context.newPage()
                    )
                );

                await Promise.all(

                    pages.map(
                        targetPage =>
                            loadApplication(targetPage)
                    )
                );

                const results =
                    await executeConcurrently(

                        selectedIds.map(
                            (id, index) => ({
                                id,
                                targetPage: pages[index]
                            })
                        ),

                        item => readEmployee(
                            item.targetPage,
                            item.id
                        )
                    );

                expect(results)
                    .toEqual(expectedSelected);

                console.log(

                    'Concurrent Browser Records:',

                    results.length
                );

            } finally {

                await context.close();
            }
        }
    );


    // ======================================
    // SC_007 - INDEPENDENT BROWSER CONTEXTS
    // ======================================

    await runScenario(
        'SC_007 - Independent browser contexts',
        async () => {

            const context = await browser.newContext();

            try {

                const secondPage =
                    await context.newPage();

                await loadApplication(secondPage);

                const [primary, secondary] =
                    await Promise.all([

                        readEmployee(page, 'EMP001'),

                        readEmployee(secondPage, 'EMP006')

                    ]);

                expect(primary)
                    .toEqual(employees[0]);

                expect(secondary)
                    .toEqual(employees[5]);

                expect(

                    await getEmployeeProfile(page)

                ).toEqual(employees[0]);

                expect(

                    await getEmployeeProfile(secondPage)

                ).toEqual(employees[5]);

            } finally {

                await context.close();
            }
        }
    );


    // ======================================
    // SC_008 - SUCCESSFUL API REQUEST
    // ======================================

    await runScenario(
        'SC_008 - Successful API response',
        async () => {

            const employee = await fetchEmployee(
                page,
                'EMP001'
            );

            expect(employee)
                .toEqual(employees[0]);

            const allEmployees = await apiGet(
                page,
                '/employees'
            );

            expect(allEmployees)
                .toEqual(employees);

            expect(allEmployees.length).toBe(6);

            console.log('API Success Validation: PASS');
        }
    );


    // ======================================
    // SC_009 - INVALID API RESPONSE
    // ======================================

    await runScenario(
        'SC_009 - Invalid API response',
        async () => {

            await expect(

                fetchEmployee(page, 'EMP999')

            ).rejects.toMatchObject({

                message: 'Employee not found: EMP999',

                status: 404
            });

            await expect(

                apiGet(page, '/unknown-endpoint')

            ).rejects.toMatchObject({

                message: 'Endpoint not found',

                status: 404
            });

            console.log('API Error Validation: PASS');
        }
    );


    // ======================================
    // SC_010 - SEQUENTIAL API EXECUTION
    // ======================================

    let sequentialDuration = 0;

    let sequentialApiResults = [];

    await runScenario(
        'SC_010 - Sequential API execution',
        async () => {

            const started = Date.now();

            sequentialApiResults =
                await executeSequentially(

                    selectedIds,

                    id => fetchEmployee(page, id)
                );

            sequentialDuration =
                Date.now() - started;

            expect(sequentialApiResults)
                .toEqual(expectedSelected);

            console.log(

                'Sequential API Duration:',

                sequentialDuration + 'ms'
            );
        }
    );


    // ======================================
    // SC_011 - CONCURRENT API EXECUTION
    // ======================================

    let concurrentDuration = 0;

    await runScenario(
        'SC_011 - Concurrent API execution',
        async () => {

            const started = Date.now();

            const results =
                await executeConcurrently(

                    selectedIds,

                    id => fetchEmployee(page, id)
                );

            concurrentDuration =
                Date.now() - started;

            expect(results)
                .toEqual(expectedSelected);

            expect(results)
                .toEqual(sequentialApiResults);

            console.log(

                'Concurrent API Duration:',

                concurrentDuration + 'ms'
            );

            // No strict timing assertion:
            // system performance can vary.
        }
    );


    // ======================================
    // SC_012 - PROMISE.ALL FAILURE
    // ======================================

    await runScenario(
        'SC_012 - Promise.all failure handling',
        async () => {

            const requests = [

                fetchEmployee(page, 'EMP001'),

                fetchEmployee(page, 'EMP999'),

                fetchEmployee(page, 'EMP004')

            ];

            await expect(

                Promise.all(requests)

            ).rejects.toThrow(
                'Employee not found: EMP999'
            );

            // Promise.all does not cancel the
            // remaining requests. Let them settle.

            const settled =
                await Promise.allSettled(requests);

            expect(

                settled.filter(
                    result => result.status === 'fulfilled'
                )

            ).toHaveLength(2);

            expect(

                settled.filter(
                    result => result.status === 'rejected'
                )

            ).toHaveLength(1);

            expect(

                await executeConcurrently(
                    [],
                    id => fetchEmployee(page, id)
                )

            ).toEqual([]);
        }
    );


    // ======================================
    // SC_013 - PROMISE.ALLSETTLED
    // ======================================

    await runScenario(
        'SC_013 - Promise.allSettled mixed results',
        async () => {

            const ids = [
                'EMP001',
                'EMP999',
                'EMP004',
                'EMP888',
                'EMP006'
            ];

            const results =
                await executeAllSettled(

                    ids,

                    id => fetchEmployee(page, id)
                );

            const fulfilled = results.filter(

                result => result.status === 'fulfilled'

            );

            const rejected = results.filter(

                result => result.status === 'rejected'

            );

            expect(fulfilled.length).toBe(3);

            expect(rejected.length).toBe(2);

            expect(

                fulfilled.map(
                    result => result.value.id
                )

            ).toEqual([
                'EMP001',
                'EMP004',
                'EMP006'
            ]);

            expect(

                rejected.map(
                    result => result.reason.status
                )

            ).toEqual([404, 404]);

            expect(

                fulfilled.reduce(

                    (sum, result) =>
                        sum + result.value.salary,

                    0
                )

            ).toBe(180000);

            console.log(
                'Fulfilled Requests:', fulfilled.length
            );

            console.log(
                'Rejected Requests:', rejected.length
            );
        }
    );


    // ======================================
    // SC_014 - SUCCESSFUL BOUNDED RETRY
    // ======================================

    await runScenario(
        'SC_014 - Successful bounded retry',
        async () => {

            const result = await executeWithRetry(

                () => apiGet(page, '/retry'),

                {
                    maxAttempts: 3,
                    interval: 50
                }
            );

            expect(result).toEqual({

                result: {
                    success: true,
                    message: 'Service recovered'
                },

                attempts: 3
            });

            expect(retryAttempts).toBe(3);

            const immediateSuccess =
                await executeWithRetry(

                    () => fetchEmployee(
                        page,
                        'EMP001'
                    )
                );

            expect(immediateSuccess.attempts)
                .toBe(1);

            expect(immediateSuccess.result)
                .toEqual(employees[0]);
        }
    );


    // ======================================
    // SC_015 - RETRY EXHAUSTION
    // ======================================

    await runScenario(
        'SC_015 - Retry exhaustion and permanent errors',
        async () => {

            await expect(

                executeWithRetry(

                    () => apiGet(page, '/permanent'),

                    {
                        maxAttempts: 3,
                        interval: 50
                    }
                )

            ).rejects.toMatchObject({

                message: 'Service unavailable',

                status: 503
            });

            expect(permanentAttempts).toBe(3);

            const missingBefore =
                missingEmployeeAttempts;

            // A 404 must not be retried.

            await expect(

                executeWithRetry(

                    () => fetchEmployee(
                        page,
                        'EMP999'
                    )

                )

            ).rejects.toMatchObject({

                status: 404
            });

            expect(

                missingEmployeeAttempts -
                missingBefore

            ).toBe(1);

            await expect(

                executeWithRetry(

                    async () => true,

                    { maxAttempts: 0 }
                )

            ).rejects.toThrow(
                'Invalid maximum attempts'
            );
        }
    );


    // ======================================
    // SC_016 - EXECUTION TIMEOUT
    // ======================================

    await runScenario(
        'SC_016 - Execution timeout handling',
        async () => {

            const fastResult =
                await executeWithTimeout(

                    async () => {

                        await delay(30);

                        return 'Fast operation completed';
                    },

                    2000
                );

            expect(fastResult)
                .toBe('Fast operation completed');

            let slowOperationCompleted = false;

            const slowOperation = async () => {

                await delay(300);

                slowOperationCompleted = true;

                return 'Slow operation completed';
            };

            await expect(

                executeWithTimeout(
                    slowOperation,
                    30
                )

            ).rejects.toThrow(
                'Operation timed out'
            );

            // Promise.race does not cancel the
            // underlying operation.

            await expect.poll(

                () => slowOperationCompleted,

                { timeout: 5000 }

            ).toBe(true);

            console.log('Timeout Handling: PASS');

            console.log(
                'Underlying Operation Continued: PASS'
            );
        }
    );


    // ======================================
    // SC_017 - COMBINED DATA INTEGRITY
    // ======================================

    await runScenario(
        'SC_017 - Browser and API data integrity',
        async () => {

            const [

                browserRecords,

                apiRecords,

                dashboard

            ] = await Promise.all([

                getEmployeeRecords(page),

                apiGet(page, '/employees'),

                getDashboard(page)

            ]);

            expect(browserRecords)
                .toEqual(originalSnapshot);

            expect(apiRecords)
                .toEqual(originalSnapshot);

            expect(browserRecords)
                .toEqual(apiRecords);

            const summary =
                summarizeEmployees(apiRecords);

            expect(summary)
                .toEqual(expectedDashboard);

            expect(dashboard)
                .toEqual(summary);

            const activePayroll =
                apiRecords

                    .filter(employee => employee.active)

                    .reduce(
                        (sum, employee) =>
                            sum + employee.salary,
                        0
                    );

            expect(activePayroll).toBe(220000);

            expect(

                new Set(
                    apiRecords.map(
                        employee => employee.id
                    )
                ).size

            ).toBe(6);

            // Verify returned data isolation.

            apiRecords[0].salary = 999999;

            browserRecords[0].leave = 999;

            expect(

                await fetchEmployee(page, 'EMP001')

            ).toEqual(originalSnapshot[0]);

            expect(

                await getEmployeeRecords(page)

            ).toEqual(originalSnapshot);

            expect(employees)
                .toEqual(originalSnapshot);

            console.log(
                'Browser and API Data Equality: PASS'
            );

            console.log(
                'Monthly Payroll:',
                summary.monthlyPayroll
            );

            console.log(
                'Annual Payroll:',
                summary.annualPayroll
            );
        }
    );


    // ======================================
    // SC_018 - FINAL APPLICATION RESET
    // ======================================

    await runScenario(
        'SC_018 - Final application reset',
        async () => {

            await calculateAnnualSalary(
                page,
                'EMP006'
            );

            await resetApplication(page);

            expect(

                await getEmployeeRecords(page)

            ).toEqual(originalSnapshot);

            expect(

                await getDashboard(page)

            ).toEqual(expectedDashboard);

            expect(

                await getEmployeeProfile(page)

            ).toEqual(employees[0]);

            await expect(

                page.locator('#calculatedAnnual')

            ).toHaveText('0');
        }
    );


    // ======================================
    // FINAL ASSERTIONS
    // ======================================

    expect(completedScenarios).toBe(18);

    expect(retryAttempts).toBe(3);

    expect(permanentAttempts).toBe(3);

    expect(apiRequestCount)
        .toBe(requestHistory.length);

    expect(

        requestHistory.every(
            request => request.method === 'GET'
        )

    ).toBe(true);

    expect(

        requestHistory.filter(
            request => request.endpoint === '/retry'
        )

    ).toHaveLength(3);

    expect(

        requestHistory.filter(
            request => request.endpoint === '/permanent'
        )

    ).toHaveLength(3);


    // ======================================
    // FINAL VALIDATION SUMMARY
    // ======================================

    console.log('\n==============================');

    console.log('FUN_010 - VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Reusable Functions Implemented: 18');

    console.log('Total Scenarios:', completedScenarios);

    console.log('Async Function Validation: PASS');

    console.log('Sequential Browser Execution: PASS');

    console.log('Concurrent Browser Reads: PASS');

    console.log('Concurrent Employee Retrieval: PASS');

    console.log('Independent Browser Contexts: PASS');

    console.log('API Success Validation: PASS');

    console.log('API Error Validation: PASS');

    console.log('Sequential API Records: 4');

    console.log('Concurrent API Records: 4');

    console.log(
        'Sequential API Duration:',
        sequentialDuration + 'ms'
    );

    console.log(
        'Concurrent API Duration:',
        concurrentDuration + 'ms'
    );

    console.log(
        'Sequential and Concurrent Equality: PASS'
    );

    console.log('Promise.all Error Handling: PASS');

    console.log('Promise.allSettled Fulfilled: 3');

    console.log('Promise.allSettled Rejected: 2');

    console.log('Successful Retry Attempts:', retryAttempts);

    console.log('Exhausted Retry Attempts:', permanentAttempts);

    console.log('Non-Retryable Error Validation: PASS');

    console.log('Timeout Handling: PASS');

    console.log('Underlying Operation Continued: PASS');

    console.log('Browser and API Data Integrity: PASS');

    console.log('Returned Data Isolation: PASS');

    console.log('Original Dataset Preservation: PASS');

    console.log('Browser Resource Cleanup: PASS');

    console.log('Application Reset Validation: PASS');

    console.log('Total Intercepted API Requests:', apiRequestCount);

    console.log('Final Employees: 6');

    console.log('Final Active Employees: 4');

    console.log('Final Monthly Payroll: 300000');

    console.log('Final Annual Payroll: 3600000');

    console.log('Final Leave Balance: 50');

    console.log('==============================');

    console.log('FUN_010 - PASSED');

    console.log('==============================');

});



// ==========================================
// FUN_011 - COMBINED EMPLOYEE MANAGEMENT
// ==========================================

test('FUN_011 - Verify combined employee management workflow', async ({ page }) => {

    test.setTimeout(600000);

    // ======================================
    // INITIAL EMPLOYEE DATA
    // ======================================

    const initialEmployees = [
        {
            id: 'EMP001',
            name: 'Robert James',
            department: 'DEV',
            salary: 50000,
            leave: 12,
            active: true
        },
        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            department: 'QA',
            salary: 40000,
            leave: 5,
            active: true
        },
        {
            id: 'EMP003',
            name: 'David Smith',
            department: 'HR',
            salary: 45000,
            leave: 8,
            active: false
        },
        {
            id: 'EMP004',
            name: 'James Martin',
            department: 'DEV',
            salary: 60000,
            leave: 10,
            active: true
        },
        {
            id: 'EMP005',
            name: 'Emily Brown',
            department: 'QA',
            salary: 35000,
            leave: 10,
            active: true
        },
        {
            id: 'EMP006',
            name: 'Michael Johnson',
            department: 'FIN',
            salary: 70000,
            leave: 15,
            active: true
        }
    ];

    const originalSnapshot = initialEmployees.map(
        employee => ({ ...employee })
    );

    const expectedEmployees = initialEmployees.map(
        employee => ({ ...employee })
    );

    const expectedTransactions = [];

    // ======================================
    // FUNCTION DECLARATION
    // LOAD SIMULATED APPLICATION
    // ======================================

    async function loadApplication(targetPage) {

        await targetPage.setContent(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Integrated Employee Management</title>

                <style>
                    * {
                        box-sizing: border-box;
                    }

                    body {
                        font-family: Arial, sans-serif;
                        background: #eef3f8;
                        color: #24364b;
                        padding: 24px;
                    }

                    main {
                        max-width: 1200px;
                        margin: auto;
                    }

                    h1, h2 {
                        color: #244c80;
                    }

                    section {
                        background: white;
                        padding: 20px;
                        border-radius: 8px;
                        margin-bottom: 18px;
                    }

                    .grid {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 15px;
                    }

                    .summary {
                        display: grid;
                        grid-template-columns: repeat(3, 1fr);
                        gap: 12px;
                    }

                    .metric {
                        background: #f1f5f9;
                        padding: 15px;
                        border-radius: 6px;
                    }

                    .metric strong {
                        display: block;
                        font-size: 24px;
                        color: #244c80;
                        margin-top: 8px;
                    }

                    label {
                        display: block;
                        margin-bottom: 6px;
                        font-weight: bold;
                    }

                    input:not([type="checkbox"]), select {
                        width: 100%;
                        padding: 10px;
                        border: 1px solid #cbd5e1;
                        border-radius: 5px;
                    }

                    button {
                        background: #244c80;
                        color: white;
                        border: none;
                        padding: 10px 16px;
                        border-radius: 5px;
                        margin-top: 12px;
                        cursor: pointer;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                    }

                    th, td {
                        padding: 10px;
                        text-align: left;
                        border-bottom: 1px solid #e2e8f0;
                    }

                    th {
                        background: #244c80;
                        color: white;
                    }

                    #message {
                        font-weight: bold;
                        min-height: 25px;
                    }

                    .success {
                        color: #16805b;
                    }

                    .error {
                        color: #c62828;
                    }
                </style>
            </head>

            <body>
                <main>

                    <h1>Integrated Employee Management</h1>

                    <section class="summary">

                        <div class="metric">
                            Total Employees
                            <strong id="totalEmployees">0</strong>
                        </div>

                        <div class="metric">
                            Active Employees
                            <strong id="activeEmployees">0</strong>
                        </div>

                        <div class="metric">
                            Monthly Payroll
                            <strong id="monthlyPayroll">0</strong>
                        </div>

                        <div class="metric">
                            Total Leave
                            <strong id="totalLeave">0</strong>
                        </div>

                        <div class="metric">
                            Successful Transactions
                            <strong id="successCount">0</strong>
                        </div>

                        <div class="metric">
                            Rejected Transactions
                            <strong id="rejectedCount">0</strong>
                        </div>

                    </section>

                    <section>

                        <h2>Employee Registration</h2>

                        <div class="grid">

                            <div>
                                <label for="employeeId">
                                    Employee ID
                                </label>
                                <input id="employeeId">
                            </div>

                            <div>
                                <label for="employeeName">
                                    Employee Name
                                </label>
                                <input id="employeeName">
                            </div>

                            <div>
                                <label for="department">
                                    Department
                                </label>
                                <select id="department">
                                    <option value="">Select</option>
                                    <option value="HR">HR</option>
                                    <option value="QA">QA</option>
                                    <option value="DEV">Development</option>
                                    <option value="FIN">Finance</option>
                                </select>
                            </div>

                            <div>
                                <label for="salary">
                                    Monthly Salary
                                </label>
                                <input id="salary" type="number">
                            </div>

                            <div>
                                <label for="leave">
                                    Leave Balance
                                </label>
                                <input id="leave" type="number">
                            </div>

                            <div>
                                <label for="active">
                                    <input id="active"
                                        type="checkbox" checked>
                                    Active Employee
                                </label>
                            </div>

                        </div>

                        <button id="registerButton">
                            Register Employee
                        </button>

                    </section>

                    <section>

                        <h2>Employee Account Operations</h2>

                        <label for="selectedEmployee">
                            Select Employee
                        </label>

                        <select id="selectedEmployee"></select>

                        <p>
                            Name:
                            <strong id="currentName"></strong>
                        </p>

                        <p>
                            Salary:
                            <strong id="currentSalary"></strong>
                        </p>

                        <p>
                            Leave:
                            <strong id="currentLeave"></strong>
                        </p>

                        <p>
                            Status:
                            <strong id="currentStatus"></strong>
                        </p>

                        <div class="grid">

                            <div>
                                <label for="increment">
                                    Increment Percentage
                                </label>
                                <input id="increment" type="number">
                            </div>

                            <div>
                                <label for="requestedLeave">
                                    Requested Leave
                                </label>
                                <input id="requestedLeave" type="number">
                            </div>

                        </div>

                        <button id="reviseButton">
                            Revise Salary
                        </button>

                        <button id="leaveButton">
                            Approve Leave
                        </button>

                        <button id="activateButton">
                            Activate Employee
                        </button>

                        <button id="deactivateButton">
                            Deactivate Employee
                        </button>

                        <button id="resetButton">
                            Reset Application
                        </button>

                        <p id="message" role="status"></p>

                    </section>

                    <section>

                        <h2>Employee Records</h2>

                        <table id="employeeTable">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Department</th>
                                    <th>Salary</th>
                                    <th>Leave</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody></tbody>
                        </table>

                    </section>

                    <section>

                        <h2>Transaction History</h2>

                        <table id="transactionTable">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Employee</th>
                                    <th>Operation</th>
                                    <th>Result</th>
                                    <th>Message</th>
                                </tr>
                            </thead>
                            <tbody></tbody>
                        </table>

                    </section>

                </main>

                <script>

                    const original = ${JSON.stringify(initialEmployees)};

                    let employees = original.map(
                        employee => ({ ...employee })
                    );

                    const transactions = [];

                    const el = id =>
                        document.getElementById(id);

                    function selectedEmployee() {

                        return employees.find(
                            employee =>
                                employee.id ===
                                el('selectedEmployee').value
                        );
                    }

                    function showMessage(message, success) {

                        el('message').textContent = message;

                        el('message').className =
                            success ? 'success' : 'error';
                    }

                    function renderRows(selector, rows) {

                        const tbody =
                            document.querySelector(selector);

                        tbody.replaceChildren();

                        for (const values of rows) {

                            const row =
                                document.createElement('tr');

                            for (const value of values) {

                                const cell =
                                    document.createElement('td');

                                cell.textContent = value;

                                row.appendChild(cell);
                            }

                            tbody.appendChild(row);
                        }
                    }

                    function renderSelectedEmployee() {

                        const employee = selectedEmployee();

                        el('currentName').textContent =
                            employee.name;

                        el('currentSalary').textContent =
                            employee.salary;

                        el('currentLeave').textContent =
                            employee.leave;

                        el('currentStatus').textContent =
                            employee.active
                                ? 'Active'
                                : 'Inactive';
                    }

                    function renderApplication() {

                        const dropdown =
                            el('selectedEmployee');

                        const previous = dropdown.value;

                        dropdown.replaceChildren();

                        employees.forEach(employee => {

                            const option =
                                document.createElement('option');

                            option.value = employee.id;

                            option.textContent =
                                employee.name;

                            dropdown.appendChild(option);
                        });

                        dropdown.value = employees.some(
                            employee => employee.id === previous
                        )
                            ? previous
                            : employees[0].id;

                        renderRows(
                            '#employeeTable tbody',
                            employees.map(employee => [
                                employee.id,
                                employee.name,
                                employee.department,
                                employee.salary,
                                employee.leave,
                                employee.active
                                    ? 'Active'
                                    : 'Inactive'
                            ])
                        );

                        renderRows(
                            '#transactionTable tbody',
                            transactions.map(transaction => [
                                transaction.id,
                                transaction.employeeId,
                                transaction.operation,
                                transaction.result,
                                transaction.message
                            ])
                        );

                        el('totalEmployees').textContent =
                            employees.length;

                        el('activeEmployees').textContent =
                            employees.filter(
                                employee => employee.active
                            ).length;

                        el('monthlyPayroll').textContent =
                            employees.reduce(
                                (sum, employee) =>
                                    sum + employee.salary,
                                0
                            );

                        el('totalLeave').textContent =
                            employees.reduce(
                                (sum, employee) =>
                                    sum + employee.leave,
                                0
                            );

                        const successes =
                            transactions.filter(
                                transaction =>
                                    transaction.result === 'Success'
                            ).length;

                        el('successCount').textContent =
                            successes;

                        el('rejectedCount').textContent =
                            transactions.length - successes;

                        renderSelectedEmployee();
                    }

                    function recordTransaction(
                        employeeId,
                        operation,
                        success,
                        message
                    ) {

                        transactions.push({
                            id: 'TX' +
                                String(transactions.length + 1)
                                    .padStart(3, '0'),

                            employeeId,

                            operation,

                            result: success
                                ? 'Success'
                                : 'Rejected',

                            message
                        });

                        renderApplication();

                        showMessage(message, success);
                    }

                    function clearForm() {

                        [
                            'employeeId',
                            'employeeName',
                            'department',
                            'salary',
                            'leave'
                        ].forEach(id => {
                            el(id).value = '';
                        });

                        el('active').checked = true;
                    }

                    function registerEmployee() {

                        const id =
                            el('employeeId').value.trim();

                        const name =
                            el('employeeName').value.trim();

                        const department =
                            el('department').value;

                        const salaryText =
                            el('salary').value;

                        const leaveText =
                            el('leave').value;

                        const salary = Number(salaryText);

                        const leave = Number(leaveText);

                        if (employees.some(
                            employee => employee.id === id
                        )) {

                            return recordTransaction(
                                id,
                                'Registration',
                                false,
                                'Employee ID already exists'
                            );
                        }

                        if (
                            !id ||
                            !name ||
                            !['HR', 'QA', 'DEV', 'FIN']
                                .includes(department) ||
                            salaryText === '' ||
                            !Number.isFinite(salary) ||
                            salary <= 0 ||
                            leaveText === '' ||
                            !Number.isInteger(leave) ||
                            leave < 0
                        ) {

                            return recordTransaction(
                                id,
                                'Registration',
                                false,
                                'Invalid employee data'
                            );
                        }

                        employees.push({
                            id,
                            name,
                            department,
                            salary,
                            leave,
                            active: el('active').checked
                        });

                        clearForm();

                        recordTransaction(
                            id,
                            'Registration',
                            true,
                            'Employee registered successfully'
                        );
                    }

                    function reviseSalary() {

                        const employee = selectedEmployee();

                        const percentage =
                            Number(el('increment').value);

                        if (!employee.active) {

                            return recordTransaction(
                                employee.id,
                                'Salary Revision',
                                false,
                                'Employee is inactive'
                            );
                        }

                        if (
                            !Number.isFinite(percentage) ||
                            percentage <= 0 ||
                            percentage > 30
                        ) {

                            return recordTransaction(
                                employee.id,
                                'Salary Revision',
                                false,
                                'Invalid increment percentage'
                            );
                        }

                        employee.salary = Math.round(
                            employee.salary *
                            (1 + percentage / 100)
                        );

                        recordTransaction(
                            employee.id,
                            'Salary Revision',
                            true,
                            'Salary revised successfully'
                        );
                    }

                    function approveLeave() {

                        const employee = selectedEmployee();

                        const days =
                            Number(el('requestedLeave').value);

                        if (!employee.active) {

                            return recordTransaction(
                                employee.id,
                                'Leave Approval',
                                false,
                                'Employee is inactive'
                            );
                        }

                        if (
                            !Number.isInteger(days) ||
                            days <= 0
                        ) {

                            return recordTransaction(
                                employee.id,
                                'Leave Approval',
                                false,
                                'Invalid leave days'
                            );
                        }

                        if (days > employee.leave) {

                            return recordTransaction(
                                employee.id,
                                'Leave Approval',
                                false,
                                'Insufficient leave balance'
                            );
                        }

                        employee.leave -= days;

                        recordTransaction(
                            employee.id,
                            'Leave Approval',
                            true,
                            'Leave approved successfully'
                        );
                    }

                    function updateStatus(active) {

                        const employee = selectedEmployee();

                        if (employee.active === active) {

                            return recordTransaction(
                                employee.id,
                                'Status Update',
                                false,
                                'Employee already has this status'
                            );
                        }

                        employee.active = active;

                        recordTransaction(
                            employee.id,
                            'Status Update',
                            true,
                            active
                                ? 'Employee activated successfully'
                                : 'Employee deactivated successfully'
                        );
                    }

                    function resetApplication() {

                        employees = original.map(
                            employee => ({ ...employee })
                        );

                        transactions.length = 0;

                        clearForm();

                        el('increment').value = '';

                        el('requestedLeave').value = '';

                        el('selectedEmployee').value =
                            'EMP001';

                        renderApplication();

                        showMessage(
                            'Application reset successfully',
                            true
                        );
                    }

                    el('registerButton')
                        .addEventListener(
                            'click',
                            registerEmployee
                        );

                    el('selectedEmployee')
                        .addEventListener(
                            'change',
                            renderSelectedEmployee
                        );

                    el('reviseButton')
                        .addEventListener(
                            'click',
                            reviseSalary
                        );

                    el('leaveButton')
                        .addEventListener(
                            'click',
                            approveLeave
                        );

                    el('activateButton')
                        .addEventListener('click', () => {
                            updateStatus(true);
                        });

                    el('deactivateButton')
                        .addEventListener('click', () => {
                            updateStatus(false);
                        });

                    el('resetButton')
                        .addEventListener(
                            'click',
                            resetApplication
                        );

                    renderApplication();

                </script>
            </body>
            </html>
        `);
    }


    // ======================================
    // DEFAULT PARAMETERS
    // ======================================

    function createEmployee({

        id = 'EMP007',

        name = 'Jessica Davis',

        department = 'HR',

        salary = 55000,

        leave = 6,

        active = true

    } = {}) {

        return {
            id,
            name,
            department,
            salary,
            leave,
            active
        };
    }


    // ======================================
    // FUNCTION EXPRESSIONS AND REST PARAMETERS
    // ======================================

    const calculateTotal = function (...values) {

        return values.reduce(
            (sum, value) => sum + value,
            0
        );
    };


    // ======================================
    // ARROW FUNCTIONS
    // ======================================

    const calculatePayroll = records =>

        calculateTotal(
            ...records.map(employee => employee.salary)
        );


    const calculateLeave = records =>

        calculateTotal(
            ...records.map(employee => employee.leave)
        );


    const getActiveEmployees = records =>

        records.filter(employee => employee.active);


    const getEmployeeById = (records, id) =>

        records.find(employee => employee.id === id);


    // ======================================
    // HIGHER-ORDER FUNCTION
    // SALARY CALCULATION FACTORY
    // ======================================

    function createIncrementCalculator(percentage) {

        return salary => Math.round(
            salary * (1 + percentage / 100)
        );
    }


    // ======================================
    // HIGHER-ORDER FUNCTION
    // VALIDATION FACTORY
    // ======================================

    function createTextValidator(targetPage, selector) {

        return async expected => {

            await expect(
                targetPage.locator(selector)
            ).toHaveText(String(expected));
        };
    }


    // ======================================
    // CLOSURE-BASED EXECUTION TRACKER
    // ======================================

    function createExecutionTracker() {

        const history = [];

        return {

            async execute(name, callback) {

                try {

                    const result = await callback();

                    history.push({
                        name,
                        status: 'Completed'
                    });

                    return result;

                } catch (error) {

                    history.push({
                        name,
                        status: 'Failed'
                    });

                    throw error;
                }
            },

            getHistory() {

                return history.map(
                    entry => ({ ...entry })
                );
            },

            getSummary() {

                return {
                    total: history.length,

                    completed: history.filter(
                        entry =>
                            entry.status === 'Completed'
                    ).length,

                    failed: history.filter(
                        entry =>
                            entry.status === 'Failed'
                    ).length
                };
            }
        };
    }


    // ======================================
    // CLOSURE-BASED EMPLOYEE PAGE UTILITIES
    // ======================================

    function createEmployeePage(targetPage) {

        const verifyMessage = createTextValidator(
            targetPage,
            '#message'
        );

        async function fillFields(...fields) {

            for (const [selector, value] of fields) {

                await targetPage.locator(selector)
                    .fill(String(value ?? ''));
            }
        }

        async function selectEmployee(id) {

            await targetPage.locator(
                '#selectedEmployee'
            ).selectOption(id);
        }

        async function getRows(selector) {

            return await targetPage.locator(selector)
                .evaluateAll(rows =>

                    rows.map(row =>

                        Array.from(
                            row.querySelectorAll('td')
                        ).map(cell =>
                            cell.textContent.trim()
                        )

                    )
                );
        }

        async function getEmployees() {

            const rows = await getRows(
                '#employeeTable tbody tr'
            );

            return rows.map(cells => ({
                id: cells[0],
                name: cells[1],
                department: cells[2],
                salary: Number(cells[3]),
                leave: Number(cells[4]),
                active: cells[5] === 'Active'
            }));
        }

        async function getTransactions() {

            const rows = await getRows(
                '#transactionTable tbody tr'
            );

            return rows.map(cells => ({
                id: cells[0],
                employeeId: cells[1],
                operation: cells[2],
                result: cells[3],
                message: cells[4]
            }));
        }

        async function completeOperation(
            operation,
            expectedMessage
        ) {

            const before = await getTransactions();

            await operation();

            await verifyMessage(expectedMessage);

            await expect(

                targetPage.locator(
                    '#transactionTable tbody tr'
                )

            ).toHaveCount(before.length + 1);

            const after = await getTransactions();

            return after[after.length - 1];
        }

        // Public reusable functions.

        return {

            async register(employee, expectedMessage) {

                return await completeOperation(
                    async () => {

                        await fillFields(
                            ['#employeeId', employee.id],
                            ['#employeeName', employee.name],
                            ['#salary', employee.salary],
                            ['#leave', employee.leave]
                        );

                        await targetPage.locator('#department')
                            .selectOption(employee.department);

                        await targetPage.locator('#active')
                            .setChecked(employee.active);

                        await targetPage.locator('#registerButton')
                            .click();
                    },

                    expectedMessage
                );
            },

            async reviseSalary(
                id,
                percentage,
                expectedMessage
            ) {

                return await completeOperation(
                    async () => {

                        await selectEmployee(id);

                        await fillFields(
                            ['#increment', percentage]
                        );

                        await targetPage.locator('#reviseButton')
                            .click();
                    },

                    expectedMessage
                );
            },

            async approveLeave(id, days, expectedMessage) {

                return await completeOperation(
                    async () => {

                        await selectEmployee(id);

                        await fillFields(
                            ['#requestedLeave', days]
                        );

                        await targetPage.locator('#leaveButton')
                            .click();
                    },

                    expectedMessage
                );
            },

            async updateStatus(id, active, expectedMessage) {

                return await completeOperation(
                    async () => {

                        await selectEmployee(id);

                        await targetPage.locator(

                            active
                                ? '#activateButton'
                                : '#deactivateButton'

                        ).click();
                    },

                    expectedMessage
                );
            },

            getEmployees,

            getTransactions,

            async getDashboard() {

                const values = await Promise.all(

                    [
                        '#totalEmployees',
                        '#activeEmployees',
                        '#monthlyPayroll',
                        '#totalLeave',
                        '#successCount',
                        '#rejectedCount'
                    ].map(selector =>

                        targetPage.locator(selector)
                            .innerText()

                    )
                );

                return {
                    total: Number(values[0]),
                    active: Number(values[1]),
                    payroll: Number(values[2]),
                    leave: Number(values[3]),
                    successful: Number(values[4]),
                    rejected: Number(values[5])
                };
            },

            async reset() {

                await targetPage.locator('#resetButton')
                    .click();

                await verifyMessage(
                    'Application reset successfully'
                );
            }
        };
    }


    // ======================================
    // INITIALIZATION
    // ======================================

    await loadApplication(page);

    const employeePage = createEmployeePage(page);

    const tracker = createExecutionTracker();

    let completedScenarios = 0;

    let successfulTransactions = 0;

    let rejectedTransactions = 0;


    // ======================================
    // REUSABLE SCENARIO CALLBACK
    // ======================================

    async function runScenario(name, callback) {

        await test.step(name, async () => {

            await tracker.execute(name, callback);

            completedScenarios++;

            console.log(name, '- PASSED');
        });
    }


    // ======================================
    // VERIFY COMPLETE APPLICATION STATE
    // ======================================

    async function verifyApplicationState() {

        const [
            actualEmployees,
            actualTransactions,
            dashboard
        ] = await Promise.all([

            employeePage.getEmployees(),

            employeePage.getTransactions(),

            employeePage.getDashboard()

        ]);

        expect(actualEmployees)
            .toEqual(expectedEmployees);

        expect(actualTransactions)
            .toEqual(expectedTransactions);

        expect(dashboard).toEqual({

            total: expectedEmployees.length,

            active: getActiveEmployees(
                expectedEmployees
            ).length,

            payroll: calculatePayroll(
                expectedEmployees
            ),

            leave: calculateLeave(
                expectedEmployees
            ),

            successful: successfulTransactions,

            rejected: rejectedTransactions
        });
    }


    // ======================================
    // HIGHER-ORDER BUSINESS WORKFLOW
    // ======================================

    async function verifyBusinessOperation({

        employeeId,

        operation,

        success,

        message,

        execute,

        updateExpected = () => {}

    }) {

        const recordsBefore =
            await employeePage.getEmployees();

        const transaction = await execute();

        const expectedTransaction = {

            id: 'TX' +
                String(expectedTransactions.length + 1)
                    .padStart(3, '0'),

            employeeId,

            operation,

            result: success
                ? 'Success'
                : 'Rejected',

            message
        };

        expect(transaction)
            .toEqual(expectedTransaction);

        if (success) {

            updateExpected();

            successfulTransactions++;

        } else {

            expect(
                await employeePage.getEmployees()
            ).toEqual(recordsBefore);

            rejectedTransactions++;
        }

        expectedTransactions.push(
            expectedTransaction
        );

        await verifyApplicationState();

        console.log(
            employeeId,
            '|', operation,
            '|', expectedTransaction.result
        );
    }


    // ======================================
    // REGISTRATION SCENARIO FACTORY
    // ======================================

    function createRegistrationScenario(
        employee,
        success = true,
        message = 'Employee registered successfully'
    ) {

        return () => verifyBusinessOperation({

            employeeId: employee.id,

            operation: 'Registration',

            success,

            message,

            execute: () => employeePage.register(
                employee,
                message
            ),

            updateExpected: () => {

                expectedEmployees.push({
                    ...employee
                });
            }
        });
    }


    // ======================================
    // SALARY SCENARIO FACTORY
    // ======================================

    function createSalaryScenario(
        id,
        percentage,
        success = true,
        message = 'Salary revised successfully'
    ) {

        return () => verifyBusinessOperation({

            employeeId: id,

            operation: 'Salary Revision',

            success,

            message,

            execute: () => employeePage.reviseSalary(
                id,
                percentage,
                message
            ),

            updateExpected: () => {

                const employee = getEmployeeById(
                    expectedEmployees,
                    id
                );

                const revise =
                    createIncrementCalculator(percentage);

                employee.salary = revise(
                    employee.salary
                );
            }
        });
    }


    // ======================================
    // LEAVE SCENARIO FACTORY
    // ======================================

    function createLeaveScenario(
        id,
        days,
        success = true,
        message = 'Leave approved successfully'
    ) {

        return () => verifyBusinessOperation({

            employeeId: id,

            operation: 'Leave Approval',

            success,

            message,

            execute: () => employeePage.approveLeave(
                id,
                days,
                message
            ),

            updateExpected: () => {

                const employee = getEmployeeById(
                    expectedEmployees,
                    id
                );

                employee.leave -= days;
            }
        });
    }


    // ======================================
    // STATUS SCENARIO FACTORY
    // ======================================

    function createStatusScenario(
        id,
        active,
        success = true,
        message = active
            ? 'Employee activated successfully'
            : 'Employee deactivated successfully'
    ) {

        return () => verifyBusinessOperation({

            employeeId: id,

            operation: 'Status Update',

            success,

            message,

            execute: () => employeePage.updateStatus(
                id,
                active,
                message
            ),

            updateExpected: () => {

                const employee = getEmployeeById(
                    expectedEmployees,
                    id
                );

                employee.active = active;
            }
        });
    }


    // ======================================
    // SC_001 - INITIAL APPLICATION
    // ======================================

    await runScenario(
        'SC_001 - Initial application',
        async () => {

            await expect(

                page.getByRole('heading', {
                    name: 'Integrated Employee Management',
                    exact: true
                })

            ).toBeVisible();

            await verifyApplicationState();

            expect(
                await employeePage.getDashboard()
            ).toEqual({
                total: 6,
                active: 5,
                payroll: 300000,
                leave: 60,
                successful: 0,
                rejected: 0
            });

            expect(calculateTotal()).toBe(0);

            expect(calculateTotal(10, 20, 30))
                .toBe(60);
        }
    );


    // ======================================
    // REGISTRATION WORKFLOWS
    // ======================================

    const jessica = createEmployee();

    const daniel = createEmployee({

        id: 'EMP008',

        name: 'Daniel Taylor',

        department: 'DEV',

        salary: 65000,

        leave: 4,

        active: false
    });


    await runScenario(

        'SC_002 - Register Jessica',

        createRegistrationScenario(jessica)
    );


    await runScenario(

        'SC_003 - Register inactive Daniel',

        createRegistrationScenario(daniel)
    );


    await runScenario(

        'SC_004 - Duplicate registration',

        createRegistrationScenario(
            jessica,
            false,
            'Employee ID already exists'
        )
    );


    await runScenario(

        'SC_005 - Missing employee name',

        createRegistrationScenario(

            createEmployee({
                id: 'EMP009',
                name: ''
            }),

            false,

            'Invalid employee data'
        )
    );


    await runScenario(

        'SC_006 - Zero salary registration',

        createRegistrationScenario(

            createEmployee({
                id: 'EMP009',
                salary: 0
            }),

            false,

            'Invalid employee data'
        )
    );


    // ======================================
    // SALARY REVISION WORKFLOWS
    // ======================================

    await runScenario(

        'SC_007 - Robert salary revision',

        createSalaryScenario('EMP001', 10)
    );


    await runScenario(

        'SC_008 - Sarah salary revision',

        createSalaryScenario('EMP002', 20)
    );


    await runScenario(

        'SC_009 - Inactive salary revision',

        createSalaryScenario(
            'EMP003',
            10,
            false,
            'Employee is inactive'
        )
    );


    await runScenario(

        'SC_010 - Invalid salary increment',

        createSalaryScenario(
            'EMP004',
            40,
            false,
            'Invalid increment percentage'
        )
    );


    // ======================================
    // LEAVE APPROVAL WORKFLOWS
    // ======================================

    await runScenario(

        'SC_011 - Robert leave approval',

        createLeaveScenario('EMP001', 3)
    );


    await runScenario(

        'SC_012 - Sarah leave approval',

        createLeaveScenario('EMP002', 5)
    );


    await runScenario(

        'SC_013 - Insufficient leave balance',

        createLeaveScenario(
            'EMP002',
            1,
            false,
            'Insufficient leave balance'
        )
    );


    await runScenario(

        'SC_014 - Inactive employee leave',

        createLeaveScenario(
            'EMP003',
            2,
            false,
            'Employee is inactive'
        )
    );


    // ======================================
    // ACCOUNT ACTIVATION WORKFLOW
    // ======================================

    await runScenario(

        'SC_015 - Activate David',

        createStatusScenario('EMP003', true)
    );


    await runScenario(

        'SC_016 - David salary after activation',

        createSalaryScenario('EMP003', 10)
    );


    await runScenario(

        'SC_017 - David leave after activation',

        createLeaveScenario('EMP003', 2)
    );


    // ======================================
    // ACCOUNT DEACTIVATION WORKFLOW
    // ======================================

    await runScenario(

        'SC_018 - Deactivate Emily',

        createStatusScenario('EMP005', false)
    );


    await runScenario(

        'SC_019 - Emily leave after deactivation',

        createLeaveScenario(
            'EMP005',
            1,
            false,
            'Employee is inactive'
        )
    );


    await runScenario(

        'SC_020 - Activate Daniel',

        createStatusScenario('EMP008', true)
    );


    await runScenario(

        'SC_021 - Duplicate activation',

        createStatusScenario(
            'EMP008',
            true,
            false,
            'Employee already has this status'
        )
    );


    // ======================================
    // SC_022 - COMBINED DATA VALIDATION
    // ======================================

    await runScenario(
        'SC_022 - Combined payroll and data integrity',
        async () => {

            await verifyApplicationState();

            const records =
                await employeePage.getEmployees();

            const transactions =
                await employeePage.getTransactions();

            expect(records.length).toBe(8);

            expect(transactions.length).toBe(20);

            expect(successfulTransactions).toBe(11);

            expect(rejectedTransactions).toBe(9);

            expect(

                records.map(
                    employee => employee.salary
                )

            ).toEqual([
                55000,
                48000,
                49500,
                60000,
                35000,
                70000,
                55000,
                65000
            ]);

            expect(

                records.map(
                    employee => employee.leave
                )

            ).toEqual([
                9, 0, 6, 10, 10, 15, 6, 4
            ]);

            expect(

                records.map(
                    employee => employee.active
                )

            ).toEqual([
                true,
                true,
                true,
                true,
                false,
                true,
                true,
                true
            ]);

            const payroll =
                calculatePayroll(records);

            const activePayroll =
                calculatePayroll(
                    getActiveEmployees(records)
                );

            expect(payroll).toBe(437500);

            expect(activePayroll).toBe(402500);

            expect(payroll * 12).toBe(5250000);

            expect(calculateLeave(records)).toBe(60);

            expect(
                getActiveEmployees(records).length
            ).toBe(7);

            expect(

                new Set(
                    records.map(employee => employee.id)
                ).size

            ).toBe(8);

            expect(

                new Set(
                    transactions.map(
                        transaction => transaction.id
                    )
                ).size

            ).toBe(20);

            expect(

                transactions.filter(
                    transaction =>
                        transaction.result === 'Success'
                )

            ).toHaveLength(11);

            expect(

                transactions.filter(
                    transaction =>
                        transaction.result === 'Rejected'
                )

            ).toHaveLength(9);

            // Returned data isolation.

            records[0].salary = 999999;

            expect(

                await employeePage.getEmployees()

            ).toEqual(expectedEmployees);

            // Preserve original test dataset.

            expect(initialEmployees)
                .toEqual(originalSnapshot);

            expect(jessica.active).toBe(true);

            expect(daniel.active).toBe(false);

            console.log('Employees:', 8);

            console.log('Active Employees:', 7);

            console.log('Monthly Payroll:', payroll);

            console.log('Active Payroll:', activePayroll);

            console.log('Annual Payroll:', payroll * 12);

            console.log('Remaining Leave:', 60);
        }
    );


    // ======================================
    // SC_023 - EXECUTION TRACKING
    // ======================================

    await runScenario(
        'SC_023 - Execution tracking',
        async () => {

            // 22 previous scenarios have completed.

            expect(tracker.getSummary()).toEqual({

                total: 22,

                completed: 22,

                failed: 0
            });

            const history = tracker.getHistory();

            expect(history.length).toBe(22);

            // Modify returned history.

            history[0].status = 'Modified';

            history.push({
                name: 'External operation',
                status: 'Failed'
            });

            // Private closure history is protected.

            expect(tracker.getHistory().length)
                .toBe(22);

            expect(tracker.getHistory()[0].status)
                .toBe('Completed');

            // Verify intentional error propagation
            // using an independent tracker.

            const isolatedTracker =
                createExecutionTracker();

            await expect(

                isolatedTracker.execute(
                    'Intentional error',
                    async () => {
                        throw new Error(
                            'Simulated automation failure'
                        );
                    }
                )

            ).rejects.toThrow(
                'Simulated automation failure'
            );

            expect(

                isolatedTracker.getSummary()

            ).toEqual({
                total: 1,
                completed: 0,
                failed: 1
            });

            expect(tracker.getSummary().failed)
                .toBe(0);

            console.log('Closure State Protection: PASS');

            console.log('Error Propagation: PASS');

            console.log('Independent Trackers: PASS');
        }
    );


    // ======================================
    // SC_024 - FINAL APPLICATION RESET
    // ======================================

    await runScenario(
        'SC_024 - Reset application',
        async () => {

            await employeePage.reset();

            expect(

                await employeePage.getEmployees()

            ).toEqual(originalSnapshot);

            expect(

                await employeePage.getTransactions()

            ).toEqual([]);

            expect(

                await employeePage.getDashboard()

            ).toEqual({

                total: 6,

                active: 5,

                payroll: 300000,

                leave: 60,

                successful: 0,

                rejected: 0
            });

            for (const selector of [

                '#employeeId',

                '#employeeName',

                '#department',

                '#salary',

                '#leave',

                '#increment',

                '#requestedLeave'

            ]) {

                await expect(

                    page.locator(selector)

                ).toHaveValue('');
            }

            await expect(

                page.locator('#active')

            ).toBeChecked();

            await expect(

                page.locator('#selectedEmployee')

            ).toHaveValue('EMP001');
        }
    );


    // ======================================
    // FINAL ASSERTIONS
    // ======================================

    expect(completedScenarios).toBe(24);

    expect(successfulTransactions).toBe(11);

    expect(rejectedTransactions).toBe(9);

    expect(expectedTransactions.length).toBe(20);

    expect(tracker.getSummary()).toEqual({

        total: 24,

        completed: 24,

        failed: 0
    });


    // ======================================
    // FINAL VALIDATION SUMMARY
    // ======================================

    console.log('\n==============================');

    console.log('FUN_011 - VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);

    console.log('Function Declaration Validation: PASS');

    console.log('Function Expression Validation: PASS');

    console.log('Default Parameters: PASS');

    console.log('Arrow Functions: PASS');

    console.log('Rest Parameters: PASS');

    console.log('Callback Functions: PASS');

    console.log('Higher-Order Functions: PASS');

    console.log('Closure State Protection: PASS');

    console.log('Async Function Validation: PASS');

    console.log('Concurrent Data Retrieval: PASS');

    console.log('Registration Workflow: PASS');

    console.log('Salary Revision Workflow: PASS');

    console.log('Leave Approval Workflow: PASS');

    console.log('Account Activation Workflow: PASS');

    console.log('Account Deactivation Workflow: PASS');

    console.log('Total Business Transactions: 20');

    console.log(
        'Successful Transactions:',
        successfulTransactions
    );

    console.log(
        'Expected Rejected Transactions:',
        rejectedTransactions
    );

    console.log('Employees Before Reset: 8');

    console.log('Active Employees Before Reset: 7');

    console.log('Monthly Payroll Before Reset: 437500');

    console.log('Active Payroll Before Reset: 402500');

    console.log('Annual Payroll Before Reset: 5250000');

    console.log('Leave Balance Before Reset: 60');

    console.log('Execution Tracking: PASS');

    console.log('Error Propagation: PASS');

    console.log('Original Dataset Preservation: PASS');

    console.log('Rejected Transaction Integrity: PASS');

    console.log('Application Reset Validation: PASS');

    console.log('Final Employees: 6');

    console.log('Final Active Employees: 5');

    console.log('Final Monthly Payroll: 300000');

    console.log('Final Leave Balance: 60');

    console.log('Final Transaction Count: 0');

    console.log('==============================');

    console.log('FUN_011 - PASSED');

    console.log('==============================');

});



// ==========================================
// FUN_012 - INTEGRATED REUSABLE FRAMEWORK
// ==========================================

test('FUN_012 - Verify integrated reusable automation framework', async ({ page }) => {

    test.setTimeout(600000);


    // ======================================
    // IMPORT FRAMEWORK MODULES
    // ======================================

    const {

        getInitialEmployees,

        createEmployee

    } = require('../framework/data/employeeData');


    const {

        loadEmployeeApplication

    } = require('../framework/applications/employeeApp');


    const {

        createEmployeePage

    } = require('../framework/pages/employeePage');


    const {

        verifyProperties,

        calculateTotal,

        summarizeEmployees

    } = require('../framework/utils/assertions');


    const {

        createExecutionTracker

    } = require('../framework/utils/executionTracker');


    const {

        createEmployeeWorkflows

    } = require('../framework/workflows/employeeWorkflows');


    // ======================================
    // INITIALIZE FRAMEWORK
    // ======================================

    const initialEmployees =
        getInitialEmployees();

    const originalSnapshot =
        getInitialEmployees();

    await loadEmployeeApplication(page);

    const employeePage =
        createEmployeePage(page);

    const workflows =
        createEmployeeWorkflows(
            employeePage,
            initialEmployees
        );

    const tracker =
        createExecutionTracker(
            'FUN_012 Tracker'
        );

    let completedScenarios = 0;


    // ======================================
    // COMMON SCENARIO EXECUTION
    // ======================================

    async function runScenario(name, callback) {

        await test.step(name, async () => {

            await tracker.execute(
                name,
                callback
            );

            completedScenarios++;
        });
    }


    // ======================================
    // SC_001 - INITIAL APPLICATION
    // ======================================

    await runScenario(
        'SC_001 - Initialize framework',
        async () => {

            await employeePage.verifyPageLoaded();

            const dashboard =
                await workflows.verifyState();

            expect(dashboard).toEqual({

                total: 6,

                active: 5,

                payroll: 300000,

                leave: 60,

                successful: 0,

                rejected: 0
            });
        }
    );


    // ======================================
    // SC_002 - DATA MODULE VALIDATION
    // ======================================

    await runScenario(
        'SC_002 - Test data module',
        async () => {

            const first = getInitialEmployees();

            const second = getInitialEmployees();

            first[0].salary = 999999;

            expect(second[0].salary)
                .toBe(50000);

            expect(getInitialEmployees())
                .toEqual(originalSnapshot);

            expect(createEmployee()).toEqual({

                id: 'EMP007',

                name: 'Jessica Davis',

                department: 'HR',

                salary: 55000,

                leave: 6,

                active: true
            });

            expect(

                createEmployee({
                    leave: 0,
                    active: false
                })

            ).toMatchObject({

                leave: 0,

                active: false
            });
        }
    );


    // ======================================
    // SC_003 - COMMON ASSERTIONS
    // ======================================

    await runScenario(
        'SC_003 - Common assertion utilities',
        async () => {

            expect(calculateTotal(10, 20, 30))
                .toBe(60);

            expect(calculateTotal())
                .toBe(0);

            expect(
                () => calculateTotal(10, '20')
            ).toThrow(TypeError);

            const employee =
                await employeePage.getEmployee(
                    'EMP001'
                );

            expect(

                verifyProperties(

                    employee,

                    ['id', 'EMP001'],

                    ['name', 'Robert James'],

                    ['salary', 50000],

                    ['leave', 12],

                    ['active', true]
                )

            ).toBe(5);
        }
    );


    // ======================================
    // SC_004 - PAGE MODULE VALIDATION
    // ======================================

    await runScenario(
        'SC_004 - Page module data retrieval',
        async () => {

            for (const employee of initialEmployees) {

                expect(

                    await employeePage.getEmployee(
                        employee.id
                    )

                ).toEqual(employee);
            }

            expect(

                await employeePage.getEmployee(
                    'EMP999'
                )

            ).toBeNull();
        }
    );


    // ======================================
    // REGISTRATION TEST DATA
    // ======================================

    const jessica = createEmployee();

    const daniel = createEmployee({

        id: 'EMP008',

        name: 'Daniel Taylor',

        department: 'DEV',

        salary: 65000,

        leave: 4,

        active: false
    });


    // ======================================
    // SC_005 - REGISTER DEFAULT EMPLOYEE
    // ======================================

    await runScenario(

        'SC_005 - Register Jessica',

        () => workflows.register(jessica)
    );


    // ======================================
    // SC_006 - REGISTER INACTIVE EMPLOYEE
    // ======================================

    await runScenario(

        'SC_006 - Register inactive Daniel',

        () => workflows.register(daniel)
    );


    // ======================================
    // SC_007 - DUPLICATE REGISTRATION
    // ======================================

    await runScenario(

        'SC_007 - Duplicate registration',

        () => workflows.register(

            jessica,

            false,

            'Employee ID already exists'
        )
    );


    // ======================================
    // SC_008 - INVALID EMPLOYEE DATA
    // ======================================

    await runScenario(

        'SC_008 - Invalid employee data',

        () => workflows.register(

            createEmployee({

                id: 'EMP009',

                name: ''
            }),

            false,

            'Invalid employee data'
        )
    );


    // ======================================
    // SC_009 - ROBERT SALARY REVISION
    // ======================================

    await runScenario(

        'SC_009 - Robert salary revision',

        () => workflows.reviseSalary(
            'EMP001',
            10
        )
    );


    // ======================================
    // SC_010 - SARAH SALARY REVISION
    // ======================================

    await runScenario(

        'SC_010 - Sarah salary revision',

        () => workflows.reviseSalary(
            'EMP002',
            20
        )
    );


    // ======================================
    // SC_011 - INACTIVE EMPLOYEE REVISION
    // ======================================

    await runScenario(

        'SC_011 - Inactive employee revision',

        () => workflows.reviseSalary(

            'EMP003',

            10,

            false,

            'Employee is inactive'
        )
    );


    // ======================================
    // SC_012 - INVALID INCREMENT
    // ======================================

    await runScenario(

        'SC_012 - Invalid salary increment',

        () => workflows.reviseSalary(

            'EMP004',

            40,

            false,

            'Invalid increment percentage'
        )
    );


    // ======================================
    // SC_013 - ROBERT LEAVE
    // ======================================

    await runScenario(

        'SC_013 - Robert leave approval',

        () => workflows.approveLeave(
            'EMP001',
            3
        )
    );


    // ======================================
    // SC_014 - SARAH LEAVE
    // ======================================

    await runScenario(

        'SC_014 - Sarah leave approval',

        () => workflows.approveLeave(
            'EMP002',
            5
        )
    );


    // ======================================
    // SC_015 - INSUFFICIENT LEAVE
    // ======================================

    await runScenario(

        'SC_015 - Insufficient leave balance',

        () => workflows.approveLeave(

            'EMP002',

            1,

            false,

            'Insufficient leave balance'
        )
    );


    // ======================================
    // SC_016 - INACTIVE LEAVE
    // ======================================

    await runScenario(

        'SC_016 - Inactive employee leave',

        () => workflows.approveLeave(

            'EMP003',

            2,

            false,

            'Employee is inactive'
        )
    );


    // ======================================
    // SC_017 - ACTIVATE DAVID
    // ======================================

    await runScenario(

        'SC_017 - Activate David',

        () => workflows.updateStatus(
            'EMP003',
            true
        )
    );


    // ======================================
    // SC_018 - DAVID SALARY
    // ======================================

    await runScenario(

        'SC_018 - David salary after activation',

        () => workflows.reviseSalary(
            'EMP003',
            10
        )
    );


    // ======================================
    // SC_019 - DAVID LEAVE
    // ======================================

    await runScenario(

        'SC_019 - David leave after activation',

        () => workflows.approveLeave(
            'EMP003',
            2
        )
    );


    // ======================================
    // SC_020 - DEACTIVATE EMILY
    // ======================================

    await runScenario(

        'SC_020 - Deactivate Emily',

        () => workflows.updateStatus(
            'EMP005',
            false
        )
    );


    // ======================================
    // SC_021 - REJECT EMILY LEAVE
    // ======================================

    await runScenario(

        'SC_021 - Reject inactive Emily leave',

        () => workflows.approveLeave(

            'EMP005',

            1,

            false,

            'Employee is inactive'
        )
    );


    // ======================================
    // SC_022 - ACTIVATE DANIEL
    // ======================================

    await runScenario(

        'SC_022 - Activate Daniel',

        () => workflows.updateStatus(
            'EMP008',
            true
        )
    );


    // ======================================
    // SC_023 - DUPLICATE STATUS
    // ======================================

    await runScenario(

        'SC_023 - Duplicate activation',

        () => workflows.updateStatus(

            'EMP008',

            true,

            false,

            'Employee already has this status'
        )
    );


    // ======================================
    // SC_024 - DATA INTEGRITY
    // ======================================

    await runScenario(
        'SC_024 - Combined data integrity',
        async () => {

            const dashboard =
                await workflows.verifyState();

            const records =
                await employeePage.getEmployees();

            const transactions =
                await employeePage.getTransactions();

            expect(records.length).toBe(8);

            expect(transactions.length).toBe(19);

            expect(dashboard).toEqual({

                total: 8,

                active: 7,

                payroll: 437500,

                leave: 60,

                successful: 11,

                rejected: 8
            });

            expect(

                records.map(
                    employee => employee.salary
                )

            ).toEqual([

                55000,
                48000,
                49500,
                60000,
                35000,
                70000,
                55000,
                65000
            ]);

            expect(

                records.map(
                    employee => employee.leave
                )

            ).toEqual([
                9, 0, 6, 10, 10, 15, 6, 4
            ]);

            expect(

                calculateTotal(

                    ...records.filter(
                        employee => employee.active
                    ).map(
                        employee => employee.salary
                    )
                )

            ).toBe(402500);

            expect(dashboard.payroll * 12)
                .toBe(5250000);

            expect(

                summarizeEmployees(
                    records,
                    transactions
                )

            ).toEqual(dashboard);

            const external =
                workflows.getExpectedEmployees();

            external[0].salary = 999999;

            expect(

                workflows.getExpectedEmployees()[0].salary

            ).toBe(55000);

            const externalTransactions =
                workflows.getExpectedTransactions();

            externalTransactions[0].result =
                'Modified';

            expect(

                workflows.getExpectedTransactions()[0].result

            ).toBe('Success');

            expect(initialEmployees)
                .toEqual(originalSnapshot);

            expect(daniel.active).toBe(false);

            console.log('Employees:', dashboard.total);

            console.log('Active Employees:', dashboard.active);

            console.log('Monthly Payroll:', dashboard.payroll);

            console.log('Leave Balance:', dashboard.leave);
        }
    );


    // ======================================
    // SC_025 - EXECUTION TRACKER
    // ======================================

    await runScenario(
        'SC_025 - Execution tracking',
        async () => {

            expect(tracker.getSummary()).toEqual({

                name: 'FUN_012 Tracker',

                total: 24,

                completed: 24,

                failed: 0
            });

            const history = tracker.getHistory();

            expect(history).toHaveLength(24);

            expect(

                history.every(
                    entry => entry.duration >= 0
                )

            ).toBe(true);

            history[0].status = 'Modified';

            expect(tracker.getHistory()[0].status)
                .toBe('Completed');

            const isolatedTracker =
                createExecutionTracker(
                    'Independent Tracker'
                );

            await expect(

                isolatedTracker.execute(

                    'Expected exception',

                    async () => {

                        throw new Error(
                            'Simulated framework failure'
                        );
                    }
                )

            ).rejects.toThrow(
                'Simulated framework failure'
            );

            expect(

                isolatedTracker.getSummary()

            ).toEqual({

                name: 'Independent Tracker',

                total: 1,

                completed: 0,

                failed: 1
            });

            expect(tracker.getSummary().failed)
                .toBe(0);
        }
    );


    // ======================================
    // SC_026 - FRAMEWORK RESET
    // ======================================

    await runScenario(
        'SC_026 - Reset application',
        async () => {

            const dashboard =
                await workflows.reset();

            expect(dashboard).toEqual({

                total: 6,

                active: 5,

                payroll: 300000,

                leave: 60,

                successful: 0,

                rejected: 0
            });

            expect(

                await employeePage.getEmployees()

            ).toEqual(originalSnapshot);

            expect(

                await employeePage.getTransactions()

            ).toEqual([]);

            expect(

                workflows.getExpectedTransactions()

            ).toEqual([]);
        }
    );


    // ======================================
    // FINAL VALIDATION
    // ======================================

    expect(completedScenarios).toBe(26);

    expect(tracker.getSummary()).toEqual({

        name: 'FUN_012 Tracker',

        total: 26,

        completed: 26,

        failed: 0
    });

    const finalDashboard =
        await employeePage.getDashboard();


    // ======================================
    // FINAL VALIDATION SUMMARY
    // ======================================

    console.log('\n==============================');

    console.log('FUN_012 - VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Framework Modules: 6');

    console.log('Total Scenarios:', completedScenarios);

    console.log('Test Data Module: PASS');

    console.log('Application Module: PASS');

    console.log('Page Utility Module: PASS');

    console.log('Common Assertion Module: PASS');

    console.log('Execution Tracker Module: PASS');

    console.log('Business Workflow Module: PASS');

    console.log('Module Import and Export: PASS');

    console.log('Default Parameter Validation: PASS');

    console.log('Rest Parameter Validation: PASS');

    console.log('Callback Execution: PASS');

    console.log('Closure State Protection: PASS');

    console.log('Asynchronous Execution: PASS');

    console.log('Registration Workflow: PASS');

    console.log('Salary Revision Workflow: PASS');

    console.log('Leave Approval Workflow: PASS');

    console.log('Account Status Workflow: PASS');

    console.log('Total Business Transactions: 19');

    console.log('Successful Transactions: 11');

    console.log('Expected Rejected Transactions: 8');

    console.log('Employees Before Reset: 8');

    console.log('Active Employees Before Reset: 7');

    console.log('Payroll Before Reset: 437500');

    console.log('Active Payroll Before Reset: 402500');

    console.log('Annual Payroll Before Reset: 5250000');

    console.log('Data Integrity Validation: PASS');

    console.log('Independent Tracker Validation: PASS');

    console.log('Error Propagation Validation: PASS');

    console.log('Application Reset Validation: PASS');

    console.log('Final Employee Count:', finalDashboard.total);

    console.log('Final Active Employees:', finalDashboard.active);

    console.log('Final Monthly Payroll:', finalDashboard.payroll);

    console.log('Final Leave Balance:', finalDashboard.leave);

    console.log('Final Transaction Count: 0');

    console.log('Completed Framework Scenarios:', completedScenarios);

    console.log('Failed Framework Scenarios:', tracker.getSummary().failed);

    console.log('==============================');

    console.log('FUN_012 - PASSED');

    console.log('==============================');

});
