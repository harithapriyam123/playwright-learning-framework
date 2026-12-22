
// ==========================================
// LESSON 27.18 - ARRAYS IN PLAYWRIGHT
// ==========================================

const { test, expect } = require('@playwright/test');


// ==========================================
// ARR_001 - Verify department dropdown
// ==========================================

test('ARR_001 - Verify department dropdown options', async ({ page }) => {

    console.log('\nARR_001 - Execution Started');


    // Step 1: Define expected test data.

    const expectedDepartments = [
        'Human Resources',
        'Quality Assurance',
        'Development',
        'Finance',
        'Administration'
    ];

    const expectedValues = [
        'HR',
        'QA',
        'DEV',
        'FIN',
        'ADMIN'
    ];


    // Step 2: Load simulated employee registration page.

    await page.setContent(`

        <!DOCTYPE html>

        <html>

        <head>

            <title>Employee Management</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f1f5f9;
                    padding: 40px;
                }

                .container {
                    max-width: 600px;
                    margin: auto;
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px #ddd;
                }

                h1 {
                    color: #1e293b;
                }

                label {
                    display: block;
                    margin-top: 20px;
                    font-weight: bold;
                }

                input, select {
                    width: 100%;
                    padding: 12px;
                    margin-top: 8px;
                    box-sizing: border-box;
                    border: 1px solid #cbd5e1;
                    border-radius: 5px;
                }

                button {
                    margin-top: 25px;
                    width: 100%;
                    padding: 12px;
                    background: #2563eb;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                }

                #selectedDepartment {
                    margin-top: 20px;
                    color: #15803d;
                    font-weight: bold;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Management</h1>

                <h2>Employee Registration</h2>

                <form id="registrationForm">

                    <label for="employeeName">
                        Employee Name
                    </label>

                    <input
                        id="employeeName"
                        placeholder="Enter employee name"
                        required
                    >

                    <label for="email">
                        Email Address
                    </label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Enter email address"
                        required
                    >

                    <label for="department">
                        Department
                    </label>

                    <select id="department" required>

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

                        <option value="ADMIN">
                            Administration
                        </option>

                    </select>

                    <p id="selectedDepartment">
                        No department selected
                    </p>

                    <button type="submit">
                        Register Employee
                    </button>

                    <p id="message"></p>

                </form>

            </div>

            <script>

                const department =
                    document.getElementById('department');

                department.addEventListener('change', () => {

                    document.getElementById(
                        'selectedDepartment'
                    ).textContent = department.value
                        ? department.value
                        : 'No department selected';

                });

                document.getElementById(
                    'registrationForm'
                ).addEventListener('submit', event => {

                    event.preventDefault();

                    document.getElementById(
                        'message'
                    ).textContent =
                        'Employee registered successfully';

                });

            </script>

        </body>

        </html>

    `);


    // Step 3: Verify page and dropdown visibility.

    await expect(page).toHaveTitle(
        'Employee Management'
    );

    await expect(
        page.getByRole('heading', {
            name: 'Employee Management'
        })
    ).toBeVisible();

    const departmentDropdown =
        page.locator('#department');

    await expect(departmentDropdown).toBeVisible();

    await expect(departmentDropdown).toBeEnabled();

    await expect(departmentDropdown).toHaveValue('');

    console.log('Page and dropdown validation: PASS');


    // Step 4: Extract all option texts.

    const options = departmentDropdown.locator('option');

    const rawTexts = await options.allTextContents();

    console.log('Raw dropdown texts:', rawTexts);


    // Step 5: Normalize extracted texts.

    const actualTexts = rawTexts.map(
        text => text.trim()
    );

    console.log('Normalized dropdown texts:', actualTexts);


    // Step 6: Extract placeholder and department names.

    const [placeholder, ...actualDepartments] =
        actualTexts;

    expect(placeholder).toBe('Select Department');

    expect(actualDepartments).toEqual(
        expectedDepartments
    );

    console.log('Placeholder:', placeholder);

    console.log('Departments:', actualDepartments);


    // Step 7: Validate dropdown option count.

    await expect(options).toHaveCount(6);

    expect(actualDepartments.length).toBe(5);

    console.log(
        'Total dropdown options:',
        actualTexts.length
    );

    console.log(
        'Total department options:',
        actualDepartments.length
    );


    // Step 8: Validate mandatory department options.

    const allDepartmentsPresent =
        expectedDepartments.every(
            department =>
                actualDepartments.includes(department)
        );

    expect(allDepartmentsPresent).toBe(true);

    console.log(
        'All mandatory departments present:',
        allDepartmentsPresent
    );


    // Step 9: Validate unexpected options.

    const unexpectedDepartments =
        actualDepartments.filter(
            department =>
                !expectedDepartments.includes(department)
        );

    expect(unexpectedDepartments).toEqual([]);

    console.log(
        'Unexpected departments:',
        unexpectedDepartments
    );


    // Step 10: Verify duplicate options.

    const uniqueDepartments = [
        ...new Set(actualDepartments)
    ];

    expect(uniqueDepartments.length).toBe(
        actualDepartments.length
    );

    console.log(
        'Unique department count:',
        uniqueDepartments.length
    );


    // Step 11: Extract HTML option values.

    const actualValues = await options.evaluateAll(
        elements => elements.map(
            element => element.value
        )
    );

    expect(actualValues).toEqual([
        '',
        ...expectedValues
    ]);

    console.log('Actual option values:', actualValues);


    // Step 12: Verify all department options individually.

    const selectionResults = [];

    for (const value of expectedValues) {

        console.log('Selecting department:', value);

        await departmentDropdown.selectOption(value);

        await expect(departmentDropdown).toHaveValue(value);

        await expect(
            page.locator('#selectedDepartment')
        ).toHaveText(value);

        selectionResults.push({
            department: value,
            result: 'PASS'
        });
    }


    // Step 13: Validate selection execution results.

    expect(selectionResults.length).toBe(5);

    expect(
        selectionResults.every(
            result => result.result === 'PASS'
        )
    ).toBe(true);

    expect(
        selectionResults.map(
            result => result.department
        )
    ).toEqual(expectedValues);


    // Step 14: Reset dropdown to default value.

    await departmentDropdown.selectOption('');

    await expect(departmentDropdown).toHaveValue('');

    await expect(
        page.locator('#selectedDepartment')
    ).toHaveText('No department selected');


    // Step 15: Generate execution summary.

    console.log('\nDepartment Selection Results:');

    console.table(selectionResults);

    console.log('\nValidation Summary:');

    console.table({
        totalOptions: actualTexts.length,
        totalDepartments: actualDepartments.length,
        uniqueDepartments: uniqueDepartments.length,
        unexpectedDepartments: unexpectedDepartments.length,
        successfulSelections: selectionResults.length,
        allMandatoryDepartmentsPresent: allDepartmentsPresent
    });

    console.log('Dropdown Reset: PASS');

    console.log('ARR_001 - PASSED');

});



// ==========================================
// ARR_002 - Verify employee table data
// ==========================================

test('ARR_002 - Extract and validate employee table data', async ({ page }) => {

    console.log('\nARR_002 - Execution Started');


    // Step 1: Define expected table headers.

    const expectedHeaders = [
        'Employee ID',
        'Name',
        'Department',
        'Salary',
        'Leave',
        'Status'
    ];


    // Step 2: Define expected multidimensional array.

    const expectedEmployees = [
        ['EMP001', 'Robert', 'DEV', '50000', '12', 'Active'],
        ['EMP002', 'Sarah', 'QA', '40000', '5', 'Active'],
        ['EMP003', 'David', 'HR', '45000', '8', 'Inactive'],
        ['EMP004', 'James', 'DEV', '60000', '10', 'Active'],
        ['EMP005', 'Emily', 'QA', '35000', '10', 'Inactive'],
        ['EMP006', 'Michael', 'FIN', '70000', '15', 'Active']
    ];


    // Step 3: Load simulated employee dashboard.

    await page.setContent(`

        <!DOCTYPE html>
        <html>

        <head>

            <title>Employee Management</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f1f5f9;
                    padding: 30px;
                    color: #1e293b;
                }

                .container {
                    max-width: 1100px;
                    margin: auto;
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                }

                .dashboard {
                    display: flex;
                    gap: 20px;
                    margin-bottom: 30px;
                }

                .card {
                    flex: 1;
                    padding: 20px;
                    background: #eff6ff;
                    border: 1px solid #bfdbfe;
                    border-radius: 8px;
                }

                .card span {
                    display: block;
                    font-size: 25px;
                    font-weight: bold;
                    margin-top: 10px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th, td {
                    padding: 15px;
                    text-align: left;
                    border-bottom: 1px solid #e2e8f0;
                }

                th {
                    background: #1e293b;
                    color: white;
                }

                tr:nth-child(even) {
                    background: #f8fafc;
                }

                .active {
                    color: #15803d;
                    font-weight: bold;
                }

                .inactive {
                    color: #64748b;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Management</h1>

                <div class="dashboard">

                    <div class="card">
                        Total Employees
                        <span id="employeeCount">6</span>
                    </div>

                    <div class="card">
                        Active Employees
                        <span id="activeCount">4</span>
                    </div>

                    <div class="card">
                        Total Monthly Salary
                        <span id="totalPayroll">300000</span>
                    </div>

                </div>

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

                    <tbody>

                        <tr>
                            <td>EMP001</td>
                            <td>Robert</td>
                            <td>DEV</td>
                            <td>50000</td>
                            <td>12</td>
                            <td class="active">Active</td>
                        </tr>

                        <tr>
                            <td>EMP002</td>
                            <td>Sarah</td>
                            <td>QA</td>
                            <td>40000</td>
                            <td>5</td>
                            <td class="active">Active</td>
                        </tr>

                        <tr>
                            <td>EMP003</td>
                            <td>David</td>
                            <td>HR</td>
                            <td>45000</td>
                            <td>8</td>
                            <td class="inactive">Inactive</td>
                        </tr>

                        <tr>
                            <td>EMP004</td>
                            <td>James</td>
                            <td>DEV</td>
                            <td>60000</td>
                            <td>10</td>
                            <td class="active">Active</td>
                        </tr>

                        <tr>
                            <td>EMP005</td>
                            <td>Emily</td>
                            <td>QA</td>
                            <td>35000</td>
                            <td>10</td>
                            <td class="inactive">Inactive</td>
                        </tr>

                        <tr>
                            <td>EMP006</td>
                            <td>Michael</td>
                            <td>FIN</td>
                            <td>70000</td>
                            <td>15</td>
                            <td class="active">Active</td>
                        </tr>

                    </tbody>

                </table>

            </div>

        </body>

        </html>

    `);


    // Step 4: Validate page visibility.

    await expect(page).toHaveTitle(
        'Employee Management'
    );

    await expect(
        page.getByRole('heading', {
            name: 'Employee Management',
            exact: true
        })
    ).toBeVisible();

    const table = page.locator('#employeeTable');

    await expect(table).toBeVisible();

    console.log('Page and table visibility: PASS');


    // Step 5: Extract actual table headers.

    const headerLocators = table.locator('thead th');

    await expect(headerLocators).toHaveCount(6);

    const rawHeaders =
        await headerLocators.allTextContents();

    const actualHeaders = rawHeaders.map(
        header => header.trim()
    );

    expect(actualHeaders).toEqual(expectedHeaders);

    console.log('Actual headers:', actualHeaders);

    console.log('Table header validation: PASS');


    // Step 6: Validate row count.

    const rows = table.locator('tbody tr');

    await expect(rows).toHaveCount(
        expectedEmployees.length
    );

    const rowCount = await rows.count();

    expect(rowCount).toBe(6);

    console.log('Total employee rows:', rowCount);


    // Step 7: Extract table as a multidimensional array.

    const actualEmployees = [];

    for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {

        const cells = rows.nth(rowIndex).locator('td');

        await expect(cells).toHaveCount(6);

        const rawValues = await cells.allTextContents();

        const normalizedValues = rawValues.map(
            value => value.trim()
        );

        actualEmployees.push(normalizedValues);

        console.log(
            'Extracted row ' + (rowIndex + 1) + ':',
            normalizedValues
        );
    }

    console.log('\nExtracted Employee Table:');

    console.table(actualEmployees);


    // Step 8: Validate multidimensional array structure.

    expect(Array.isArray(actualEmployees)).toBe(true);

    expect(actualEmployees.length).toBe(6);

    const validDimensions = actualEmployees.every(
        row =>
            Array.isArray(row) &&
            row.length === expectedHeaders.length
    );

    expect(validDimensions).toBe(true);

    const totalCells = actualEmployees.reduce(
        (sum, row) => sum + row.length,
        0
    );

    expect(totalCells).toBe(36);

    console.log('Matrix dimensions: 6 x 6');

    console.log('Total data cells:', totalCells);


    // Step 9: Validate individual cell values.

    expect(actualEmployees[0][0]).toBe('EMP001');

    expect(actualEmployees[1][1]).toBe('Sarah');

    expect(actualEmployees[2][2]).toBe('HR');

    expect(actualEmployees[3][3]).toBe('60000');

    expect(actualEmployees[4][4]).toBe('10');

    expect(actualEmployees[5][5]).toBe('Active');

    console.log('Individual cell validation: PASS');


    // Step 10: Compare every cell using nested loops.

    const mismatches = [];

    let validatedCells = 0;

    for (
        let rowIndex = 0;
        rowIndex < expectedEmployees.length;
        rowIndex++
    ) {

        for (
            let columnIndex = 0;
            columnIndex < expectedHeaders.length;
            columnIndex++
        ) {

            const expectedValue =
                expectedEmployees[rowIndex][columnIndex];

            const actualValue =
                actualEmployees[rowIndex][columnIndex];

            if (expectedValue !== actualValue) {

                mismatches.push({
                    row: rowIndex + 1,

                    column: expectedHeaders[columnIndex],

                    expected: expectedValue,

                    actual: actualValue
                });

            } else {

                validatedCells++;
            }
        }
    }

    console.log('Successfully validated cells:', validatedCells);

    console.log('Detected mismatches:', mismatches.length);

    if (mismatches.length > 0) {

        console.table(mismatches);
    }

    expect(mismatches).toEqual([]);

    expect(validatedCells).toBe(36);


    // Step 11: Compare the complete table.

    expect(actualEmployees).toEqual(expectedEmployees);

    console.log('Complete table comparison: PASS');


    // Step 12: Extract specific columns.

    const employeeIds = actualEmployees.map(
        row => row[0]
    );

    const employeeNames = actualEmployees.map(
        row => row[1]
    );

    const departments = actualEmployees.map(
        row => row[2]
    );

    const salaries = actualEmployees.map(
        row => Number(row[3])
    );

    const leaveBalances = actualEmployees.map(
        row => Number(row[4])
    );

    const statuses = actualEmployees.map(
        row => row[5]
    );

    expect(employeeIds).toEqual([
        'EMP001', 'EMP002', 'EMP003',
        'EMP004', 'EMP005', 'EMP006'
    ]);

    expect(employeeNames).toEqual([
        'Robert', 'Sarah', 'David',
        'James', 'Emily', 'Michael'
    ]);

    expect(salaries).toEqual([
        50000, 40000, 45000,
        60000, 35000, 70000
    ]);

    expect(leaveBalances).toEqual([
        12, 5, 8, 10, 10, 15
    ]);

    console.log('Employee names:', employeeNames);

    console.log('Employee salaries:', salaries);


    // Step 13: Validate data integrity.

    const uniqueIds = [...new Set(employeeIds)];

    expect(uniqueIds.length).toBe(rowCount);

    expect(
        salaries.every(
            salary =>
                Number.isFinite(salary) &&
                salary > 0
        )
    ).toBe(true);

    expect(
        leaveBalances.every(
            leave =>
                Number.isInteger(leave) &&
                leave >= 0
        )
    ).toBe(true);

    expect(
        statuses.every(
            status =>
                ['Active', 'Inactive'].includes(status)
        )
    ).toBe(true);

    const uniqueDepartments =
        [...new Set(departments)].toSorted();

    expect(uniqueDepartments).toEqual([
        'DEV', 'FIN', 'HR', 'QA'
    ]);

    console.log('Data integrity validation: PASS');


    // Step 14: Calculate business totals.

    const totalPayroll = salaries.reduce(
        (sum, salary) => sum + salary,
        0
    );

    const totalLeave = leaveBalances.reduce(
        (sum, leave) => sum + leave,
        0
    );

    const activeEmployees = actualEmployees.filter(
        row => row[5] === 'Active'
    );

    const inactiveEmployees = actualEmployees.filter(
        row => row[5] === 'Inactive'
    );

    const activePayroll = activeEmployees.reduce(
        (sum, row) => sum + Number(row[3]),
        0
    );

    expect(totalPayroll).toBe(300000);

    expect(totalLeave).toBe(60);

    expect(activeEmployees.length).toBe(4);

    expect(inactiveEmployees.length).toBe(2);

    expect(activePayroll).toBe(220000);


    // Step 15: Compare table totals against dashboard.

    await expect(
        page.locator('#employeeCount')
    ).toHaveText(String(rowCount));

    await expect(
        page.locator('#activeCount')
    ).toHaveText(String(activeEmployees.length));

    await expect(
        page.locator('#totalPayroll')
    ).toHaveText(String(totalPayroll));

    console.log('Dashboard consistency validation: PASS');


    // Step 16: Generate execution summary.

    console.log('\nARR_002 - Validation Summary');

    console.table({
        totalHeaders: actualHeaders.length,
        totalRows: rowCount,
        columnsPerRow: expectedHeaders.length,
        totalCells,
        validatedCells,
        mismatches: mismatches.length,
        uniqueEmployeeIds: uniqueIds.length,
        uniqueDepartments: uniqueDepartments.length,
        activeEmployees: activeEmployees.length,
        inactiveEmployees: inactiveEmployees.length,
        totalPayroll,
        activePayroll,
        totalLeave
    });

    console.log('ARR_002 - PASSED');

});




// ==========================================
// ARR_003 - Convert and validate employee records
// ==========================================

test('ARR_003 - Convert employee table into arrays of objects', async ({ page }) => {

    console.log('\nARR_003 - Execution Started');


    // Step 1: Define expected employee records.

    const expectedEmployees = [
        {
            id: 'EMP001',
            name: 'Robert',
            department: 'DEV',
            salary: 50000,
            leave: 12,
            active: true
        },
        {
            id: 'EMP002',
            name: 'Sarah',
            department: 'QA',
            salary: 40000,
            leave: 5,
            active: true
        },
        {
            id: 'EMP003',
            name: 'David',
            department: 'HR',
            salary: 45000,
            leave: 8,
            active: false
        },
        {
            id: 'EMP004',
            name: 'James',
            department: 'DEV',
            salary: 60000,
            leave: 10,
            active: true
        },
        {
            id: 'EMP005',
            name: 'Emily',
            department: 'QA',
            salary: 35000,
            leave: 10,
            active: false
        },
        {
            id: 'EMP006',
            name: 'Michael',
            department: 'FIN',
            salary: 70000,
            leave: 15,
            active: true
        }
    ];


    // Step 2: Load simulated employee application.

    await page.setContent(`

        <!DOCTYPE html>
        <html>

        <head>

            <title>Employee Management</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f1f5f9;
                    padding: 30px;
                }

                .container {
                    max-width: 1100px;
                    margin: auto;
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px #ddd;
                }

                h1 {
                    color: #1e293b;
                }

                .dashboard {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 15px;
                    margin: 25px 0;
                }

                .metric {
                    background: #eff6ff;
                    padding: 20px;
                    border-radius: 8px;
                }

                .metric strong {
                    display: block;
                    font-size: 24px;
                    margin-top: 10px;
                    color: #1e40af;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th {
                    background: #2563eb;
                    color: white;
                    padding: 14px;
                    text-align: left;
                }

                td {
                    padding: 14px;
                    border-bottom: 1px solid #ddd;
                }

                tbody tr:nth-child(even) {
                    background: #f8fafc;
                }

                .active {
                    color: #15803d;
                    font-weight: bold;
                }

                .inactive {
                    color: #64748b;
                    font-weight: bold;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Management</h1>

                <h2>Employee Records Directory</h2>

                <div class="dashboard">

                    <div class="metric">
                        Total Employees
                        <strong id="totalEmployees">6</strong>
                    </div>

                    <div class="metric">
                        Total Payroll
                        <strong id="totalPayroll">300000</strong>
                    </div>

                    <div class="metric">
                        Total Leave Balance
                        <strong id="totalLeave">60</strong>
                    </div>

                    <div class="metric">
                        Active Employees
                        <strong id="activeEmployees">4</strong>
                    </div>

                    <div class="metric">
                        Inactive Employees
                        <strong id="inactiveEmployees">2</strong>
                    </div>

                    <div class="metric">
                        Active Payroll
                        <strong id="activePayroll">220000</strong>
                    </div>

                </div>

                <table id="employeeTable">

                    <thead>

                        <tr>
                            <th>Employee ID</th>
                            <th>Employee Name</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Leave Balance</th>
                            <th>Status</th>
                        </tr>

                    </thead>

                    <tbody>

                        <tr>
                            <td>EMP001</td>
                            <td>Robert</td>
                            <td>DEV</td>
                            <td>50000</td>
                            <td>12</td>
                            <td class="active">Active</td>
                        </tr>

                        <tr>
                            <td>EMP002</td>
                            <td>Sarah</td>
                            <td>QA</td>
                            <td>40000</td>
                            <td>5</td>
                            <td class="active">Active</td>
                        </tr>

                        <tr>
                            <td>EMP003</td>
                            <td>David</td>
                            <td>HR</td>
                            <td>45000</td>
                            <td>8</td>
                            <td class="inactive">Inactive</td>
                        </tr>

                        <tr>
                            <td>EMP004</td>
                            <td>James</td>
                            <td>DEV</td>
                            <td>60000</td>
                            <td>10</td>
                            <td class="active">Active</td>
                        </tr>

                        <tr>
                            <td>EMP005</td>
                            <td>Emily</td>
                            <td>QA</td>
                            <td>35000</td>
                            <td>10</td>
                            <td class="inactive">Inactive</td>
                        </tr>

                        <tr>
                            <td>EMP006</td>
                            <td>Michael</td>
                            <td>FIN</td>
                            <td>70000</td>
                            <td>15</td>
                            <td class="active">Active</td>
                        </tr>

                    </tbody>

                </table>

            </div>

        </body>

        </html>

    `);


    // Step 3: Validate application visibility.

    await expect(page).toHaveTitle(
        'Employee Management'
    );

    await expect(
        page.getByRole('heading', {
            name: 'Employee Management',
            exact: true
        })
    ).toBeVisible();

    const employeeTable = page.locator('#employeeTable');

    await expect(employeeTable).toBeVisible();

    console.log('Application visibility: PASS');


    // Step 4: Validate table headers.

    const expectedHeaders = [
        'Employee ID',
        'Employee Name',
        'Department',
        'Salary',
        'Leave Balance',
        'Status'
    ];

    await expect(
        employeeTable.locator('thead th')
    ).toHaveText(expectedHeaders);


    // Step 5: Extract browser table rows.

    const rows = employeeTable.locator('tbody tr');

    await expect(rows).toHaveCount(6);

    const rowCount = await rows.count();

    const actualTableData = [];

    for (let index = 0; index < rowCount; index++) {

        const cells = rows.nth(index).locator('td');

        await expect(cells).toHaveCount(6);

        const values = await cells.allTextContents();

        actualTableData.push(
            values.map(value => value.trim())
        );
    }

    expect(actualTableData.length).toBe(6);

    expect(actualTableData.flat().length).toBe(36);

    console.log('Table extraction: PASS');

    console.log('\nRaw browser table data:');

    console.table(actualTableData);


    // Step 6: Validate raw browser values before conversion.

    expect(

        actualTableData.every(
            row => row.every(value => value !== '')
        )

    ).toBe(true);

    expect(

        actualTableData.every(
            row => ['Active', 'Inactive'].includes(row[5])
        )

    ).toBe(true);

    console.log('Raw browser values: PASS');


    // Step 7: Convert multidimensional array into objects.

    const actualEmployees = actualTableData.map(

        ([id, name, department, salary, leave, status]) => ({

            id,
            name,
            department,

            salary: Number(salary),

            leave: Number(leave),

            active: status === 'Active'
        })
    );

    expect(actualEmployees.length).toBe(6);

    expect(typeof actualEmployees[0]).toBe('object');

    expect(Array.isArray(actualEmployees[0])).toBe(false);

    console.log('Array of objects conversion: PASS');

    console.table(actualEmployees);


    // Step 8: Compare complete employee datasets.

    expect(actualEmployees).toEqual(expectedEmployees);

    console.log('Complete employee dataset comparison: PASS');


    // Step 9: Define reusable employee validation function.

    const allowedDepartments = [
        'HR', 'QA', 'DEV', 'FIN'
    ];

    function isValidEmployee(employee) {

        return (

            employee !== null &&

            typeof employee === 'object' &&

            !Array.isArray(employee) &&

            typeof employee.id === 'string' &&

            /^EMP\d{3}$/.test(employee.id) &&

            typeof employee.name === 'string' &&

            employee.name.trim().length > 0 &&

            allowedDepartments.includes(
                employee.department
            ) &&

            Number.isFinite(employee.salary) &&

            employee.salary > 0 &&

            Number.isInteger(employee.leave) &&

            employee.leave >= 0 &&

            typeof employee.active === 'boolean'
        );
    }


    // Step 10: Validate all employee objects.

    expect(actualEmployees.length).toBeGreaterThan(0);

    const allRecordsValid = actualEmployees.every(
        isValidEmployee
    );

    expect(allRecordsValid).toBe(true);

    console.log('Employee object validation: PASS');


    // Step 11: Validate mandatory properties.

    const requiredFields = [
        'id',
        'name',
        'department',
        'salary',
        'leave',
        'active'
    ];

    const allFieldsPresent = actualEmployees.every(

        employee => requiredFields.every(

            field => Object.hasOwn(employee, field) &&

                employee[field] !== undefined &&

                employee[field] !== null
        )
    );

    expect(allFieldsPresent).toBe(true);

    console.log('Mandatory properties validation: PASS');


    // Step 12: Validate unique employee IDs.

    const employeeIds = actualEmployees.map(
        employee => employee.id
    );

    const uniqueIds = [...new Set(employeeIds)];

    expect(uniqueIds.length).toBe(
        actualEmployees.length
    );

    console.log('Unique employee IDs: PASS');


    // Step 13: Retrieve a specific employee.

    const sarah = actualEmployees.find(
        employee => employee.id === 'EMP002'
    );

    expect(sarah).toBeDefined();

    expect(sarah).toEqual({
        id: 'EMP002',
        name: 'Sarah',
        department: 'QA',
        salary: 40000,
        leave: 5,
        active: true
    });

    console.log('Retrieved employee:', sarah);

    console.log('Employee lookup: PASS');


    // Step 14: Validate selected employee properties.

    const michael = actualEmployees.find(
        employee => employee.name === 'Michael'
    );

    expect(michael).toBeDefined();

    expect(michael).toMatchObject({
        id: 'EMP006',
        department: 'FIN',
        salary: 70000
    });

    console.log('Partial object validation: PASS');


    // Step 15: Validate employee positions.

    const jamesIndex = actualEmployees.findIndex(
        employee => employee.id === 'EMP004'
    );

    expect(jamesIndex).toBe(3);

    expect(actualEmployees[jamesIndex].name).toBe('James');

    console.log('Employee index validation: PASS');


    // Step 16: Validate missing employee behavior.

    const missingEmployee = actualEmployees.find(
        employee => employee.id === 'EMP999'
    );

    const missingIndex = actualEmployees.findIndex(
        employee => employee.id === 'EMP999'
    );

    expect(missingEmployee).toBeUndefined();

    expect(missingIndex).toBe(-1);

    const missingName = missingEmployee?.name
        ?? 'Employee not found';

    expect(missingName).toBe('Employee not found');

    console.log('Missing employee validation: PASS');


    // Step 17: Filter active and inactive employees.

    const activeEmployees = actualEmployees.filter(
        employee => employee.active
    );

    const inactiveEmployees = actualEmployees.filter(
        employee => !employee.active
    );

    expect(activeEmployees.length).toBe(4);

    expect(inactiveEmployees.length).toBe(2);

    expect(
        activeEmployees.map(employee => employee.id)
    ).toEqual([
        'EMP001',
        'EMP002',
        'EMP004',
        'EMP006'
    ]);

    expect(
        inactiveEmployees.map(employee => employee.id)
    ).toEqual([
        'EMP003',
        'EMP005'
    ]);

    console.log('Employee status classification: PASS');


    // Step 18: Validate department-level records.

    const developmentEmployees = actualEmployees.filter(
        employee => employee.department === 'DEV'
    );

    const qaEmployees = actualEmployees.filter(
        employee => employee.department === 'QA'
    );

    expect(developmentEmployees.length).toBe(2);

    expect(qaEmployees.length).toBe(2);

    expect(
        developmentEmployees.map(employee => employee.name)
    ).toEqual(['Robert', 'James']);

    expect(
        qaEmployees.map(employee => employee.name)
    ).toEqual(['Sarah', 'Emily']);

    console.log('Department employee validation: PASS');


    // Step 19: Calculate employee business totals.

    const totalPayroll = actualEmployees.reduce(
        (sum, employee) => sum + employee.salary,
        0
    );

    const activePayroll = activeEmployees.reduce(
        (sum, employee) => sum + employee.salary,
        0
    );

    const inactivePayroll = inactiveEmployees.reduce(
        (sum, employee) => sum + employee.salary,
        0
    );

    const totalLeave = actualEmployees.reduce(
        (sum, employee) => sum + employee.leave,
        0
    );

    expect(totalPayroll).toBe(300000);

    expect(activePayroll).toBe(220000);

    expect(inactivePayroll).toBe(80000);

    expect(totalLeave).toBe(60);

    expect(activePayroll + inactivePayroll).toBe(
        totalPayroll
    );

    console.log('Business totals validation: PASS');


    // Step 20: Compare calculated values with browser dashboard.

    await expect(
        page.locator('#totalEmployees')
    ).toHaveText(String(actualEmployees.length));

    await expect(
        page.locator('#activeEmployees')
    ).toHaveText(String(activeEmployees.length));

    await expect(
        page.locator('#inactiveEmployees')
    ).toHaveText(String(inactiveEmployees.length));

    await expect(
        page.locator('#totalPayroll')
    ).toHaveText(String(totalPayroll));

    await expect(
        page.locator('#activePayroll')
    ).toHaveText(String(activePayroll));

    await expect(
        page.locator('#totalLeave')
    ).toHaveText(String(totalLeave));

    console.log('Browser dashboard comparison: PASS');


    // Step 21: Generate department-level summary.

    const departments = [

        ...new Set(
            actualEmployees.map(
                employee => employee.department
            )
        )

    ].toSorted();

    const departmentSummary = departments.map(

        department => {

            const records = actualEmployees.filter(
                employee =>
                    employee.department === department
            );

            return {
                department,

                count: records.length,

                payroll: records.reduce(
                    (sum, employee) =>
                        sum + employee.salary,
                    0
                )
            };
        }
    );

    expect(departmentSummary).toEqual([
        { department: 'DEV', count: 2, payroll: 110000 },
        { department: 'FIN', count: 1, payroll: 70000 },
        { department: 'HR', count: 1, payroll: 45000 },
        { department: 'QA', count: 2, payroll: 75000 }
    ]);

    console.log('Department summary: PASS');

    console.table(departmentSummary);


    // Step 22: Validate invalid employee data detection.
    // These are intentionally corrupted JavaScript records.

    const invalidEmployees = [
        {
            ...actualEmployees[0],
            salary: -1000
        },
        {
            ...actualEmployees[1],
            active: 'true'
        },
        {
            ...actualEmployees[2],
            leave: -5
        },
        {
            ...actualEmployees[3],
            department: 'INVALID'
        },
        {
            ...actualEmployees[4],
            name: ''
        },
        {
            ...actualEmployees[5],
            id: 'INVALID001'
        }
    ];

    const detectedInvalidRecords = invalidEmployees.filter(
        employee => !isValidEmployee(employee)
    );

    expect(detectedInvalidRecords.length).toBe(6);

    expect(

        invalidEmployees.some(
            employee => !isValidEmployee(employee)
        )

    ).toBe(true);

    // Zero leave and inactive status are valid values.

    expect(

        isValidEmployee({
            ...actualEmployees[0],
            leave: 0,
            active: false
        })

    ).toBe(true);

    console.log('Negative data validation: PASS');

    console.log(
        'Invalid records correctly detected:',
        detectedInvalidRecords.length
    );


    // Step 23: Verify original browser records remain valid.

    expect(actualEmployees).toEqual(expectedEmployees);

    await expect(rows).toHaveCount(6);

    const currentBrowserData = await rows.evaluateAll(

        elements => elements.map(

            row => Array.from(
                row.querySelectorAll('td'),
                cell => cell.textContent.trim()
            )
        )
    );

    expect(currentBrowserData).toEqual(actualTableData);

    console.log('Original dataset preservation: PASS');


    // Step 24: Generate final execution summary.

    console.log('\nFinal Employee Records:');

    console.table(actualEmployees);

    console.log('\nEmployee Validation Summary:');

    console.table({
        totalEmployees: actualEmployees.length,
        activeEmployees: activeEmployees.length,
        inactiveEmployees: inactiveEmployees.length,
        uniqueEmployeeIds: uniqueIds.length,
        totalDataCells: actualTableData.flat().length,
        totalPayroll,
        activePayroll,
        inactivePayroll,
        totalLeave,
        uniqueDepartments: departments.length,
        allRecordsValid,
        allFieldsPresent,
        invalidRecordsDetected:
            detectedInvalidRecords.length
    });


    // Step 25: Mark test completion.

    console.log('ARR_003 - PASSED');

});



// ==========================================
// ARR_004 - Dynamic employee filtering
// ==========================================

test('ARR_004 - Verify dynamic employee filtering', async ({ page }) => {

    console.log('\nARR_004 - Execution Started');


    // Step 1: Define expected employee test data.

    const expectedEmployees = [
        {
            id: 'EMP001',
            name: 'Robert',
            department: 'DEV',
            salary: 50000,
            active: true
        },
        {
            id: 'EMP002',
            name: 'Sarah',
            department: 'QA',
            salary: 40000,
            active: true
        },
        {
            id: 'EMP003',
            name: 'David',
            department: 'HR',
            salary: 45000,
            active: false
        },
        {
            id: 'EMP004',
            name: 'James',
            department: 'DEV',
            salary: 60000,
            active: true
        },
        {
            id: 'EMP005',
            name: 'Emily',
            department: 'QA',
            salary: 35000,
            active: false
        },
        {
            id: 'EMP006',
            name: 'Michael',
            department: 'FIN',
            salary: 70000,
            active: true
        }
    ];

    const originalSnapshot =
        structuredClone(expectedEmployees);


    // Step 2: Load the dynamic employee application.

    await page.setContent(`

        <!DOCTYPE html>

        <html>

        <head>

            <title>Employee Management</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f1f5f9;
                    padding: 30px;
                }

                .container {
                    max-width: 1050px;
                    margin: auto;
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px #ddd;
                }

                h1 {
                    color: #1e293b;
                }

                .filters {
                    display: flex;
                    align-items: flex-end;
                    gap: 20px;
                    margin: 25px 0;
                }

                label {
                    display: block;
                    font-weight: bold;
                    margin-bottom: 8px;
                }

                select, button {
                    padding: 12px;
                    border-radius: 5px;
                    border: 1px solid #cbd5e1;
                    min-width: 160px;
                }

                button {
                    background: #2563eb;
                    color: white;
                    cursor: pointer;
                }

                .dashboard {
                    display: flex;
                    gap: 20px;
                    margin-bottom: 25px;
                }

                .metric {
                    flex: 1;
                    padding: 20px;
                    background: #eff6ff;
                    border-radius: 8px;
                }

                .metric strong {
                    display: block;
                    font-size: 25px;
                    margin-top: 10px;
                    color: #1e40af;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th {
                    background: #2563eb;
                    color: white;
                    text-align: left;
                    padding: 14px;
                }

                td {
                    padding: 14px;
                    border-bottom: 1px solid #ddd;
                }

                tbody tr:nth-child(even) {
                    background: #f8fafc;
                }

                .active {
                    color: #15803d;
                    font-weight: bold;
                }

                .inactive {
                    color: #64748b;
                    font-weight: bold;
                }

                #noResults {
                    text-align: center;
                    padding: 25px;
                    color: #b91c1c;
                    font-weight: bold;
                }

                #recordSummary {
                    margin-top: 20px;
                    color: #475569;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Management</h1>

                <h2>Dynamic Employee Directory</h2>

                <div class="filters">

                    <div>

                        <label for="statusFilter">
                            Employee Status
                        </label>

                        <select id="statusFilter">

                            <option value="All">All</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>

                        </select>

                    </div>

                    <div>

                        <label for="departmentFilter">
                            Department
                        </label>

                        <select id="departmentFilter">

                            <option value="All">All</option>
                            <option value="DEV">DEV</option>
                            <option value="QA">QA</option>
                            <option value="HR">HR</option>
                            <option value="FIN">FIN</option>

                        </select>

                    </div>

                    <button id="resetFilters">
                        Reset Filters
                    </button>

                </div>

                <div class="dashboard">

                    <div class="metric">

                        Displayed Employees

                        <strong id="displayedCount">0</strong>

                    </div>

                    <div class="metric">

                        Filtered Payroll

                        <strong id="filteredPayroll">0</strong>

                    </div>

                </div>

                <table id="employeeTable">

                    <thead>

                        <tr>
                            <th>Employee ID</th>
                            <th>Employee Name</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Status</th>
                        </tr>

                    </thead>

                    <tbody id="employeeRows"></tbody>

                </table>

                <p id="noResults" hidden>
                    No employees found
                </p>

                <p id="recordSummary"></p>

            </div>

            <script>

                // Application-side employee data.

                const employees = [
                    {
                        id: 'EMP001',
                        name: 'Robert',
                        department: 'DEV',
                        salary: 50000,
                        active: true
                    },
                    {
                        id: 'EMP002',
                        name: 'Sarah',
                        department: 'QA',
                        salary: 40000,
                        active: true
                    },
                    {
                        id: 'EMP003',
                        name: 'David',
                        department: 'HR',
                        salary: 45000,
                        active: false
                    },
                    {
                        id: 'EMP004',
                        name: 'James',
                        department: 'DEV',
                        salary: 60000,
                        active: true
                    },
                    {
                        id: 'EMP005',
                        name: 'Emily',
                        department: 'QA',
                        salary: 35000,
                        active: false
                    },
                    {
                        id: 'EMP006',
                        name: 'Michael',
                        department: 'FIN',
                        salary: 70000,
                        active: true
                    }
                ];

                const statusFilter =
                    document.getElementById('statusFilter');

                const departmentFilter =
                    document.getElementById('departmentFilter');

                function renderEmployees() {

                    const filtered = [];

                    // Apply application filtering rules.

                    for (const employee of employees) {

                        if (
                            statusFilter.value === 'Active' &&
                            !employee.active
                        ) {
                            continue;
                        }

                        if (
                            statusFilter.value === 'Inactive' &&
                            employee.active
                        ) {
                            continue;
                        }

                        if (
                            departmentFilter.value !== 'All' &&
                            employee.department !==
                                departmentFilter.value
                        ) {
                            continue;
                        }

                        filtered.push(employee);
                    }

                    const tableBody =
                        document.getElementById('employeeRows');

                    tableBody.replaceChildren();

                    let payroll = 0;

                    for (const employee of filtered) {

                        const row = document.createElement('tr');

                        const values = [
                            employee.id,
                            employee.name,
                            employee.department,
                            employee.salary,
                            employee.active
                                ? 'Active'
                                : 'Inactive'
                        ];

                        values.forEach((value, index) => {

                            const cell =
                                document.createElement('td');

                            cell.textContent = String(value);

                            if (index === 4) {

                                cell.className = employee.active
                                    ? 'active'
                                    : 'inactive';
                            }

                            row.appendChild(cell);
                        });

                        tableBody.appendChild(row);

                        payroll += employee.salary;
                    }

                    document.getElementById(
                        'displayedCount'
                    ).textContent = filtered.length;

                    document.getElementById(
                        'filteredPayroll'
                    ).textContent = payroll;

                    document.getElementById(
                        'noResults'
                    ).hidden = filtered.length !== 0;

                    document.getElementById(
                        'recordSummary'
                    ).textContent =
                        'Showing ' +
                        filtered.length +
                        ' of ' +
                        employees.length +
                        ' employees';
                }

                statusFilter.addEventListener(
                    'change',
                    renderEmployees
                );

                departmentFilter.addEventListener(
                    'change',
                    renderEmployees
                );

                document.getElementById(
                    'resetFilters'
                ).addEventListener('click', () => {

                    statusFilter.value = 'All';

                    departmentFilter.value = 'All';

                    renderEmployees();
                });

                renderEmployees();

            </script>

        </body>

        </html>

    `);


    // Step 3: Define reusable browser locators.

    const statusDropdown =
        page.locator('#statusFilter');

    const departmentDropdown =
        page.locator('#departmentFilter');

    const rows =
        page.locator('#employeeTable tbody tr');

    const displayedCount =
        page.locator('#displayedCount');

    const filteredPayroll =
        page.locator('#filteredPayroll');

    const noResults =
        page.locator('#noResults');

    const recordSummary =
        page.locator('#recordSummary');

    const resetButton =
        page.locator('#resetFilters');


    // Step 4: Validate application visibility.

    await expect(page).toHaveTitle(
        'Employee Management'
    );

    await expect(
        page.getByRole('heading', {
            name: 'Employee Management',
            exact: true
        })
    ).toBeVisible();

    await expect(statusDropdown).toBeVisible();

    await expect(statusDropdown).toBeEnabled();

    await expect(departmentDropdown).toBeVisible();

    await expect(departmentDropdown).toBeEnabled();

    await expect(resetButton).toBeVisible();

    await expect(statusDropdown).toHaveValue('All');

    await expect(departmentDropdown).toHaveValue('All');

    await expect(rows).toHaveCount(6);

    console.log('Application visibility: PASS');


    // Step 5: Validate filter dropdown options.

    const actualStatusOptions = await statusDropdown

        .locator('option')

        .allTextContents();

    expect(
        actualStatusOptions.map(value => value.trim())
    ).toEqual([
        'All', 'Active', 'Inactive'
    ]);

    const actualDepartmentOptions = await departmentDropdown

        .locator('option')

        .allTextContents();

    expect(
        actualDepartmentOptions.map(value => value.trim())
    ).toEqual([
        'All', 'DEV', 'QA', 'HR', 'FIN'
    ]);

    console.log('Filter dropdown options: PASS');


    // Step 6: Create a reusable table extraction function.

    async function getActualEmployees() {

        const tableData = await rows.evaluateAll(

            elements => elements.map(

                row => Array.from(
                    row.querySelectorAll('td'),

                    cell => cell.textContent.trim()
                )
            )
        );

        expect(
            tableData.every(row => row.length === 5)
        ).toBe(true);

        expect(
            tableData.every(
                row => ['Active', 'Inactive'].includes(row[4])
            )
        ).toBe(true);

        return tableData.map(

            ([id, name, department, salary, status]) => ({

                id,
                name,
                department,
                salary: Number(salary),
                active: status === 'Active'
            })
        );
    }


    // Step 7: Define reusable filtering logic.

    function getExpectedEmployees(status, department) {

        return expectedEmployees.filter(employee => {

            const statusMatches =

                status === 'All' ||

                (status === 'Active' && employee.active) ||

                (status === 'Inactive' && !employee.active);

            const departmentMatches =

                department === 'All' ||

                employee.department === department;

            return statusMatches && departmentMatches;
        });
    }


    // Step 8: Validate initial unfiltered records.

    const initialEmployees =
        await getActualEmployees();

    expect(initialEmployees).toEqual(expectedEmployees);

    await expect(displayedCount).toHaveText('6');

    await expect(filteredPayroll).toHaveText('300000');

    await expect(noResults).toBeHidden();

    console.log('Initial employee dataset: PASS');


    // Step 9: Define the 15 filtering scenarios.
    //
    // Each scenario contains independently specified
    // expected IDs and expected payroll.

    const scenarios = [
        {
            id: 'SC_001',
            status: 'All',
            department: 'All',
            ids: [
                'EMP001', 'EMP002', 'EMP003',
                'EMP004', 'EMP005', 'EMP006'
            ],
            payroll: 300000
        },
        {
            id: 'SC_002',
            status: 'Active',
            department: 'All',
            ids: ['EMP001', 'EMP002', 'EMP004', 'EMP006'],
            payroll: 220000
        },
        {
            id: 'SC_003',
            status: 'Inactive',
            department: 'All',
            ids: ['EMP003', 'EMP005'],
            payroll: 80000
        },
        {
            id: 'SC_004',
            status: 'All',
            department: 'DEV',
            ids: ['EMP001', 'EMP004'],
            payroll: 110000
        },
        {
            id: 'SC_005',
            status: 'All',
            department: 'QA',
            ids: ['EMP002', 'EMP005'],
            payroll: 75000
        },
        {
            id: 'SC_006',
            status: 'All',
            department: 'HR',
            ids: ['EMP003'],
            payroll: 45000
        },
        {
            id: 'SC_007',
            status: 'All',
            department: 'FIN',
            ids: ['EMP006'],
            payroll: 70000
        },
        {
            id: 'SC_008',
            status: 'Active',
            department: 'DEV',
            ids: ['EMP001', 'EMP004'],
            payroll: 110000
        },
        {
            id: 'SC_009',
            status: 'Active',
            department: 'QA',
            ids: ['EMP002'],
            payroll: 40000
        },
        {
            id: 'SC_010',
            status: 'Active',
            department: 'HR',
            ids: [],
            payroll: 0
        },
        {
            id: 'SC_011',
            status: 'Active',
            department: 'FIN',
            ids: ['EMP006'],
            payroll: 70000
        },
        {
            id: 'SC_012',
            status: 'Inactive',
            department: 'DEV',
            ids: [],
            payroll: 0
        },
        {
            id: 'SC_013',
            status: 'Inactive',
            department: 'QA',
            ids: ['EMP005'],
            payroll: 35000
        },
        {
            id: 'SC_014',
            status: 'Inactive',
            department: 'HR',
            ids: ['EMP003'],
            payroll: 45000
        },
        {
            id: 'SC_015',
            status: 'Inactive',
            department: 'FIN',
            ids: [],
            payroll: 0
        }
    ];

    const executionResults = [];


    // Step 10: Create a reusable filtering test function.

    async function validateFilterScenario(scenario) {

        console.log(
            '\nExecuting ' + scenario.id +
            ' | Status: ' + scenario.status +
            ' | Department: ' + scenario.department
        );

        // Calculate expected records using filter().

        const expected = getExpectedEmployees(
            scenario.status,
            scenario.department
        );

        const expectedIds = expected.map(
            employee => employee.id
        );

        // Validate calculated expectations against
        // independently defined scenario test data.

        expect(expectedIds).toEqual(scenario.ids);

        // Apply browser filters sequentially.

        await statusDropdown.selectOption(
            scenario.status
        );

        await departmentDropdown.selectOption(
            scenario.department
        );

        // Verify selected dropdown values.

        await expect(statusDropdown).toHaveValue(
            scenario.status
        );

        await expect(departmentDropdown).toHaveValue(
            scenario.department
        );

        // Wait for the expected table row count.

        await expect(rows).toHaveCount(
            expected.length
        );

        // Extract actual records from the browser.

        const actual = await getActualEmployees();

        const actualIds = actual.map(
            employee => employee.id
        );

        // Compare the complete employee datasets.

        expect(actual).toEqual(expected);

        expect(actualIds).toEqual(scenario.ids);

        // Verify no duplicate records exist.

        expect(
            new Set(actualIds).size
        ).toBe(actual.length);

        // Verify no unexpected records exist.

        const hasUnexpectedRecords = actual.some(
            employee =>
                !expectedIds.includes(employee.id)
        );

        expect(hasUnexpectedRecords).toBe(false);

        // Verify every record matches the status filter.

        if (scenario.status === 'Active') {

            expect(
                actual.every(employee => employee.active)
            ).toBe(true);
        }

        if (scenario.status === 'Inactive') {

            expect(
                actual.every(employee => !employee.active)
            ).toBe(true);
        }

        // Verify every record matches the department.

        if (scenario.department !== 'All') {

            expect(
                actual.every(
                    employee =>
                        employee.department ===
                        scenario.department
                )
            ).toBe(true);
        }

        // Calculate actual filtered payroll.

        const payroll = actual.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        expect(payroll).toBe(scenario.payroll);

        // Validate the browser dashboard.

        await expect(displayedCount).toHaveText(
            String(expected.length)
        );

        await expect(filteredPayroll).toHaveText(
            String(scenario.payroll)
        );

        await expect(recordSummary).toHaveText(
            'Showing ' +
            expected.length +
            ' of 6 employees'
        );

        // Validate empty and non-empty result states.

        if (expected.length === 0) {

            await expect(noResults).toBeVisible();

            await expect(noResults).toHaveText(
                'No employees found'
            );

            await expect(rows).toHaveCount(0);

            console.log('Empty result message: PASS');

        } else {

            await expect(noResults).toBeHidden();
        }

        // Record scenario results.

        executionResults.push({
            scenario: scenario.id,
            status: scenario.status,
            department: scenario.department,
            expectedCount: scenario.ids.length,
            actualCount: actual.length,
            payroll,
            result: 'PASS'
        });

        console.log('Expected IDs:', expectedIds);

        console.log('Actual IDs:', actualIds);

        console.log('Filtered payroll:', payroll);

        console.log(scenario.id + ' - PASSED');
    }


    // Step 11: Execute all filtering scenarios.

    for (const scenario of scenarios) {

        await test.step(

            scenario.id +
            ' - ' +
            scenario.status +
            ' / ' +
            scenario.department,

            async () => {

                await validateFilterScenario(scenario);
            }
        );
    }


    // Step 12: Validate filter reset functionality.

    // The last scenario contains zero matching records.

    await expect(rows).toHaveCount(0);

    await expect(noResults).toBeVisible();

    await resetButton.click();

    await expect(statusDropdown).toHaveValue('All');

    await expect(departmentDropdown).toHaveValue('All');

    await expect(rows).toHaveCount(6);

    await expect(displayedCount).toHaveText('6');

    await expect(filteredPayroll).toHaveText('300000');

    await expect(noResults).toBeHidden();

    await expect(recordSummary).toHaveText(
        'Showing 6 of 6 employees'
    );

    const restoredEmployees =
        await getActualEmployees();

    expect(restoredEmployees).toEqual(expectedEmployees);

    console.log('\nFilter reset functionality: PASS');


    // Step 13: Verify original expected dataset.

    expect(expectedEmployees).toEqual(originalSnapshot);

    console.log('Original dataset preservation: PASS');


    // Step 14: Validate scenario execution results.

    expect(executionResults.length).toBe(15);

    const passedScenarios = executionResults.filter(
        result => result.result === 'PASS'
    );

    const emptyResultScenarios = executionResults.filter(
        result => result.actualCount === 0
    );

    const nonEmptyResultScenarios = executionResults.filter(
        result => result.actualCount > 0
    );

    expect(passedScenarios.length).toBe(15);

    expect(emptyResultScenarios.length).toBe(3);

    expect(nonEmptyResultScenarios.length).toBe(12);

    expect(
        emptyResultScenarios.map(
            result => result.scenario
        )
    ).toEqual([
        'SC_010',
        'SC_012',
        'SC_015'
    ]);

    expect(
        executionResults.every(
            result =>
                result.expectedCount === result.actualCount
        )
    ).toBe(true);


    // Step 15: Generate final execution report.

    console.log('\nFiltering Scenario Results:');

    console.table(executionResults);

    console.log('\nFiltering Validation Summary:');

    console.table({
        totalScenarios: scenarios.length,

        passedScenarios: passedScenarios.length,

        failedScenarios:
            scenarios.length - passedScenarios.length,

        emptyResultScenarios:
            emptyResultScenarios.length,

        nonEmptyResultScenarios:
            nonEmptyResultScenarios.length,

        restoredEmployees: restoredEmployees.length,

        restoredPayroll: restoredEmployees.reduce(
            (sum, employee) => sum + employee.salary,
            0
        ),

        filterReset: 'PASS',

        originalDatasetPreserved: true
    });

    console.log('ARR_004 - PASSED');

});



// ==========================================
// ARR_005 - Dynamic employee salary sorting
// ==========================================

test('ARR_005 - Verify dynamic employee salary sorting', async ({ page }) => {

    // Allow sufficient time for all sorting scenarios
    // when running with slowMo enabled.

    test.setTimeout(180000);

    console.log('\nARR_005 - Execution Started');


    // Step 1: Define expected employee records.

    const expectedEmployees = [
        {
            id: 'EMP001',
            name: 'Robert',
            department: 'DEV',
            salary: 50000,
            active: true
        },
        {
            id: 'EMP002',
            name: 'Sarah',
            department: 'QA',
            salary: 40000,
            active: true
        },
        {
            id: 'EMP003',
            name: 'David',
            department: 'HR',
            salary: 45000,
            active: false
        },
        {
            id: 'EMP004',
            name: 'James',
            department: 'DEV',
            salary: 60000,
            active: true
        },
        {
            id: 'EMP005',
            name: 'Emily',
            department: 'QA',
            salary: 35000,
            active: false
        },
        {
            id: 'EMP006',
            name: 'Michael',
            department: 'FIN',
            salary: 70000,
            active: true
        },
        {
            id: 'EMP007',
            name: 'Jessica',
            department: 'HR',
            salary: 50000,
            active: true
        }
    ];

    const originalSnapshot =
        structuredClone(expectedEmployees);

    const originalIds = expectedEmployees.map(
        employee => employee.id
    );

    const executionResults = [];


    // Step 2: Load simulated employee application.

    await page.setContent(`

        <!DOCTYPE html>

        <html>

        <head>

            <title>Employee Management</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f1f5f9;
                    padding: 30px;
                }

                .container {
                    max-width: 1100px;
                    margin: auto;
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px #ddd;
                }

                h1 {
                    color: #1e293b;
                }

                .controls {
                    display: flex;
                    gap: 20px;
                    align-items: flex-end;
                    margin: 25px 0;
                    flex-wrap: wrap;
                }

                label {
                    display: block;
                    font-weight: bold;
                    margin-bottom: 8px;
                }

                select, button {
                    padding: 12px;
                    border: 1px solid #cbd5e1;
                    border-radius: 5px;
                    min-width: 150px;
                }

                button {
                    background: #2563eb;
                    color: white;
                    cursor: pointer;
                }

                #resetSorting {
                    background: #475569;
                }

                .dashboard {
                    display: flex;
                    gap: 20px;
                    margin-bottom: 25px;
                }

                .metric {
                    background: #eff6ff;
                    padding: 20px;
                    border-radius: 8px;
                    flex: 1;
                }

                .metric strong {
                    display: block;
                    font-size: 24px;
                    margin-top: 10px;
                    color: #1e40af;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th {
                    background: #2563eb;
                    color: white;
                    padding: 14px;
                    text-align: left;
                }

                td {
                    padding: 14px;
                    border-bottom: 1px solid #ddd;
                }

                tbody tr:nth-child(even) {
                    background: #f8fafc;
                }

                .active {
                    color: #15803d;
                    font-weight: bold;
                }

                .inactive {
                    color: #64748b;
                }

                #sortSummary {
                    color: #1e40af;
                    font-weight: bold;
                    margin: 20px 0;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Management</h1>

                <h2>Employee Sorting Directory</h2>

                <div class="controls">

                    <div>

                        <label for="sortField">
                            Sort By
                        </label>

                        <select id="sortField">

                            <option value="id">
                                Employee ID
                            </option>

                            <option value="name">
                                Employee Name
                            </option>

                            <option value="department">
                                Department
                            </option>

                            <option value="salary" selected>
                                Salary
                            </option>

                        </select>

                    </div>

                    <div>

                        <label for="sortDirection">
                            Sort Direction
                        </label>

                        <select id="sortDirection">

                            <option value="asc">
                                Ascending
                            </option>

                            <option value="desc">
                                Descending
                            </option>

                        </select>

                    </div>

                    <button id="applySorting">
                        Apply Sorting
                    </button>

                    <button id="resetSorting">
                        Reset Sorting
                    </button>

                </div>

                <div class="dashboard">

                    <div class="metric">

                        Total Employees

                        <strong id="totalEmployees">0</strong>

                    </div>

                    <div class="metric">

                        Total Payroll

                        <strong id="totalPayroll">0</strong>

                    </div>

                </div>

                <p id="sortSummary"></p>

                <table id="employeeTable">

                    <thead>

                        <tr>

                            <th>Employee ID</th>
                            <th>Employee Name</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody id="employeeRows"></tbody>

                </table>

            </div>

            <script>

                // Application-side employee records.

                const employees = [
                    {
                        id: 'EMP001',
                        name: 'Robert',
                        department: 'DEV',
                        salary: 50000,
                        active: true
                    },
                    {
                        id: 'EMP002',
                        name: 'Sarah',
                        department: 'QA',
                        salary: 40000,
                        active: true
                    },
                    {
                        id: 'EMP003',
                        name: 'David',
                        department: 'HR',
                        salary: 45000,
                        active: false
                    },
                    {
                        id: 'EMP004',
                        name: 'James',
                        department: 'DEV',
                        salary: 60000,
                        active: true
                    },
                    {
                        id: 'EMP005',
                        name: 'Emily',
                        department: 'QA',
                        salary: 35000,
                        active: false
                    },
                    {
                        id: 'EMP006',
                        name: 'Michael',
                        department: 'FIN',
                        salary: 70000,
                        active: true
                    },
                    {
                        id: 'EMP007',
                        name: 'Jessica',
                        department: 'HR',
                        salary: 50000,
                        active: true
                    }
                ];

                const sortField =
                    document.getElementById('sortField');

                const sortDirection =
                    document.getElementById('sortDirection');


                // Render employee records in the browser.

                function renderEmployees(records, summary) {

                    const body =
                        document.getElementById('employeeRows');

                    body.replaceChildren();

                    let payroll = 0;

                    for (const employee of records) {

                        const row = document.createElement('tr');

                        const values = [
                            employee.id,
                            employee.name,
                            employee.department,
                            employee.salary,

                            employee.active
                                ? 'Active'
                                : 'Inactive'
                        ];

                        values.forEach((value, index) => {

                            const cell =
                                document.createElement('td');

                            cell.textContent = String(value);

                            if (index === 4) {

                                cell.className =
                                    employee.active
                                        ? 'active'
                                        : 'inactive';
                            }

                            row.appendChild(cell);
                        });

                        body.appendChild(row);

                        payroll += employee.salary;
                    }

                    document.getElementById(
                        'totalEmployees'
                    ).textContent = records.length;

                    document.getElementById(
                        'totalPayroll'
                    ).textContent = payroll;

                    document.getElementById(
                        'sortSummary'
                    ).textContent = summary;
                }


                // Application-side sorting function.

                function applySorting() {

                    const field = sortField.value;

                    const direction = sortDirection.value;

                    // Copy before sorting.

                    const sorted = employees.slice();

                    sorted.sort((first, second) => {

                        let comparison;

                        if (field === 'salary') {

                            comparison =
                                first.salary - second.salary;

                        } else {

                            comparison =
                                first[field].localeCompare(
                                    second[field]
                                );
                        }

                        return direction === 'asc'
                            ? comparison
                            : -comparison;
                    });

                    renderEmployees(

                        sorted,

                        'Sorted by ' +
                        field +
                        ' - ' +
                        (
                            direction === 'asc'
                                ? 'Ascending'
                                : 'Descending'
                        )
                    );
                }


                // Apply selected sorting.

                document.getElementById(
                    'applySorting'
                ).addEventListener(
                    'click',
                    applySorting
                );


                // Restore original employee order.

                document.getElementById(
                    'resetSorting'
                ).addEventListener('click', () => {

                    sortField.value = 'salary';

                    sortDirection.value = 'asc';

                    renderEmployees(
                        employees,
                        'Original employee order'
                    );
                });


                // Initial application rendering.

                renderEmployees(
                    employees,
                    'Original employee order'
                );

            </script>

        </body>

        </html>

    `);


    // Step 3: Define reusable browser locators.

    const fieldDropdown =
        page.locator('#sortField');

    const directionDropdown =
        page.locator('#sortDirection');

    const applyButton =
        page.locator('#applySorting');

    const resetButton =
        page.locator('#resetSorting');

    const rows =
        page.locator('#employeeTable tbody tr');

    const totalEmployees =
        page.locator('#totalEmployees');

    const totalPayroll =
        page.locator('#totalPayroll');

    const sortSummary =
        page.locator('#sortSummary');


    // Step 4: Validate application visibility.

    await expect(page).toHaveTitle(
        'Employee Management'
    );

    await expect(
        page.getByRole('heading', {
            name: 'Employee Management',
            exact: true
        })
    ).toBeVisible();

    await expect(fieldDropdown).toBeVisible();

    await expect(directionDropdown).toBeVisible();

    await expect(applyButton).toBeEnabled();

    await expect(resetButton).toBeEnabled();

    await expect(rows).toHaveCount(7);

    await expect(totalEmployees).toHaveText('7');

    await expect(totalPayroll).toHaveText('350000');

    await expect(sortSummary).toHaveText(
        'Original employee order'
    );

    console.log('Application visibility: PASS');


    // Step 5: Validate sorting options.

    const fields = (
        await fieldDropdown
            .locator('option')
            .allTextContents()
    ).map(text => text.trim());

    expect(fields).toEqual([
        'Employee ID',
        'Employee Name',
        'Department',
        'Salary'
    ]);

    const directions = (
        await directionDropdown
            .locator('option')
            .allTextContents()
    ).map(text => text.trim());

    expect(directions).toEqual([
        'Ascending',
        'Descending'
    ]);

    await expect(fieldDropdown).toHaveValue('salary');

    await expect(directionDropdown).toHaveValue('asc');

    console.log('Sorting dropdown options: PASS');


    // Step 6: Reusable browser table extraction.

    async function getActualEmployees() {

        const tableData = await rows.evaluateAll(

            elements => elements.map(

                row => Array.from(
                    row.querySelectorAll('td'),

                    cell => cell.textContent.trim()
                )
            )
        );

        expect(
            tableData.every(row => row.length === 5)
        ).toBe(true);

        expect(
            tableData.every(
                row => ['Active', 'Inactive'].includes(row[4])
            )
        ).toBe(true);

        return tableData.map(

            ([id, name, department, salary, status]) => ({

                id,
                name,
                department,
                salary: Number(salary),
                active: status === 'Active'
            })
        );
    }


    // Step 7: Calculate expected sorting.

    function getExpectedEmployees(field, direction) {

        return expectedEmployees.toSorted((a, b) => {

            const comparison = field === 'salary'

                ? a.salary - b.salary

                : a[field].localeCompare(b[field]);

            return direction === 'asc'
                ? comparison
                : -comparison;
        });
    }


    // Step 8: Verify adjacent element ordering.

    function isCorrectlySorted(records, field, direction) {

        return records.every((employee, index) => {

            if (index === 0) {
                return true;
            }

            const previous = records[index - 1];

            const comparison = field === 'salary'

                ? previous.salary - employee.salary

                : previous[field].localeCompare(
                    employee[field]
                );

            return direction === 'asc'

                ? comparison <= 0

                : comparison >= 0;
        });
    }


    // Step 9: Verify record integrity.

    function validateRecordIntegrity(records) {

        expect(records.length).toBe(7);

        const ids = records.map(
            employee => employee.id
        );

        expect(new Set(ids).size).toBe(7);

        expect(ids.toSorted()).toEqual(
            originalIds.toSorted()
        );

        // Sort by ID to compare the complete datasets
        // independently of their current display order.

        expect(

            records.toSorted(
                (a, b) => a.id.localeCompare(b.id)
            )

        ).toEqual(

            expectedEmployees.toSorted(
                (a, b) => a.id.localeCompare(b.id)
            )
        );

        expect(
            records.every(
                employee =>
                    Number.isFinite(employee.salary) &&
                    employee.salary > 0
            )
        ).toBe(true);

        const payroll = records.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        expect(payroll).toBe(350000);

        return payroll;
    }


    // Step 10: Validate initial employee records.

    const initialEmployees =
        await getActualEmployees();

    expect(initialEmployees).toEqual(
        expectedEmployees
    );

    validateRecordIntegrity(initialEmployees);

    console.log('Initial employee dataset: PASS');


    // Step 11: Define eight sorting combinations.
    //
    // Expected IDs are independently specified
    // to verify the calculated sorting results.

    const scenarios = [
        {
            id: 'SC_001',
            field: 'salary',
            direction: 'asc',
            ids: [
                'EMP005', 'EMP002', 'EMP003',
                'EMP001', 'EMP007', 'EMP004',
                'EMP006'
            ]
        },
        {
            id: 'SC_002',
            field: 'salary',
            direction: 'desc',
            ids: [
                'EMP006', 'EMP004', 'EMP001',
                'EMP007', 'EMP003', 'EMP002',
                'EMP005'
            ]
        },
        {
            id: 'SC_003',
            field: 'name',
            direction: 'asc',
            ids: [
                'EMP003', 'EMP005', 'EMP004',
                'EMP007', 'EMP006', 'EMP001',
                'EMP002'
            ]
        },
        {
            id: 'SC_004',
            field: 'name',
            direction: 'desc',
            ids: [
                'EMP002', 'EMP001', 'EMP006',
                'EMP007', 'EMP004', 'EMP005',
                'EMP003'
            ]
        },
        {
            id: 'SC_005',
            field: 'id',
            direction: 'asc',
            ids: [
                'EMP001', 'EMP002', 'EMP003',
                'EMP004', 'EMP005', 'EMP006',
                'EMP007'
            ]
        },
        {
            id: 'SC_006',
            field: 'id',
            direction: 'desc',
            ids: [
                'EMP007', 'EMP006', 'EMP005',
                'EMP004', 'EMP003', 'EMP002',
                'EMP001'
            ]
        },
        {
            id: 'SC_007',
            field: 'department',
            direction: 'asc',
            ids: [
                'EMP001', 'EMP004', 'EMP006',
                'EMP003', 'EMP007', 'EMP002',
                'EMP005'
            ]
        },
        {
            id: 'SC_008',
            field: 'department',
            direction: 'desc',
            ids: [
                'EMP002', 'EMP005', 'EMP003',
                'EMP007', 'EMP006', 'EMP001',
                'EMP004'
            ]
        }
    ];


    // Step 12: Reusable browser sorting function.

    async function applyBrowserSorting(field, direction) {

        await fieldDropdown.selectOption(field);

        await directionDropdown.selectOption(direction);

        await applyButton.click();

        await expect(fieldDropdown).toHaveValue(field);

        await expect(directionDropdown).toHaveValue(
            direction
        );

        await expect(sortSummary).toHaveText(

            'Sorted by ' +
            field +
            ' - ' +
            (
                direction === 'asc'
                    ? 'Ascending'
                    : 'Descending'
            )
        );

        await expect(rows).toHaveCount(7);
    }


    // Step 13: Reusable scenario validation.

    async function validateSortingScenario(scenario) {

        const expected = getExpectedEmployees(
            scenario.field,
            scenario.direction
        );

        const expectedIds = expected.map(
            employee => employee.id
        );

        // Verify calculated expected order.

        expect(expectedIds).toEqual(scenario.ids);

        // Apply sorting in Chromium.

        await applyBrowserSorting(
            scenario.field,
            scenario.direction
        );

        // Wait for the exact expected UI record order.

        await expect(

            rows.locator('td:first-child')

        ).toHaveText(scenario.ids);

        const actual = await getActualEmployees();

        const actualIds = actual.map(
            employee => employee.id
        );

        // Compare complete employee records.

        expect(actual).toEqual(expected);

        expect(actualIds).toEqual(scenario.ids);

        // Verify adjacent element ordering.

        expect(

            isCorrectlySorted(
                actual,
                scenario.field,
                scenario.direction
            )

        ).toBe(true);

        // Verify no records have been lost or modified.

        const payroll =
            validateRecordIntegrity(actual);

        await expect(totalEmployees).toHaveText('7');

        await expect(totalPayroll).toHaveText(
            String(payroll)
        );

        executionResults.push({
            scenario: scenario.id,
            field: scenario.field,
            direction: scenario.direction,
            records: actual.length,
            payroll,
            result: 'PASS'
        });

        console.log('Expected order:', expectedIds);

        console.log('Actual order:', actualIds);

        console.log(
            'Sorted values:',
            actual.map(employee => employee[scenario.field])
        );

        console.log(scenario.id + ' - PASSED');
    }


    // Step 14: Execute eight sorting scenarios.

    for (const scenario of scenarios) {

        await test.step(

            scenario.id +
            ' - ' +
            scenario.field +
            ' / ' +
            scenario.direction,

            async () => {

                await validateSortingScenario(scenario);

            }
        );
    }


    // SC_009 - Duplicate salary and stable sorting.

    await test.step(
        'SC_009 - Verify duplicate salary handling',
        async () => {

            for (const direction of ['asc', 'desc']) {

                await applyBrowserSorting(
                    'salary',
                    direction
                );

                const expected = getExpectedEmployees(
                    'salary',
                    direction
                );

                await expect(
                    rows.locator('td:first-child')
                ).toHaveText(
                    expected.map(employee => employee.id)
                );

                const actual = await getActualEmployees();

                expect(actual).toEqual(expected);

                const duplicateSalaryEmployees =
                    actual.filter(
                        employee => employee.salary === 50000
                    );

                expect(
                    duplicateSalaryEmployees.length
                ).toBe(2);

                expect(

                    duplicateSalaryEmployees.map(
                        employee => employee.id
                    )

                ).toEqual([
                    'EMP001',
                    'EMP007'
                ]);

                const robertIndex = actual.findIndex(
                    employee => employee.id === 'EMP001'
                );

                const jessicaIndex = actual.findIndex(
                    employee => employee.id === 'EMP007'
                );

                expect(robertIndex).toBeGreaterThanOrEqual(0);

                expect(jessicaIndex).toBe(
                    robertIndex + 1
                );

                validateRecordIntegrity(actual);

                console.log(
                    'Duplicate salary validation:',
                    direction,
                    duplicateSalaryEmployees.map(
                        employee => employee.name
                    )
                );
            }

            executionResults.push({
                scenario: 'SC_009',
                field: 'salary',
                direction: 'both',
                records: 7,
                payroll: 350000,
                result: 'PASS'
            });

            console.log('SC_009 - PASSED');
        }
    );


    // SC_010 - Repeated sorting consistency.

    await test.step(
        'SC_010 - Verify repeated sorting consistency',
        async () => {

            await applyBrowserSorting('salary', 'asc');

            const firstResult =
                await getActualEmployees();

            expect(firstResult).toEqual(
                getExpectedEmployees('salary', 'asc')
            );

            // Change sorting direction.

            await applyBrowserSorting('salary', 'desc');

            const descendingResult =
                await getActualEmployees();

            expect(descendingResult).toEqual(
                getExpectedEmployees('salary', 'desc')
            );

            // Restore ascending order.

            await applyBrowserSorting('salary', 'asc');

            const repeatedResult =
                await getActualEmployees();

            expect(repeatedResult).toEqual(firstResult);

            // Apply the same sorting again.

            await applyButton.click();

            expect(
                await getActualEmployees()
            ).toEqual(firstResult);

            validateRecordIntegrity(repeatedResult);

            executionResults.push({
                scenario: 'SC_010',
                field: 'salary',
                direction: 'repeated',
                records: 7,
                payroll: 350000,
                result: 'PASS'
            });

            console.log('SC_010 - PASSED');
        }
    );


    // SC_011 - Reset sorting.

    await test.step(
        'SC_011 - Verify original order restoration',
        async () => {

            await resetButton.click();

            await expect(fieldDropdown).toHaveValue(
                'salary'
            );

            await expect(directionDropdown).toHaveValue(
                'asc'
            );

            await expect(sortSummary).toHaveText(
                'Original employee order'
            );

            await expect(
                rows.locator('td:first-child')
            ).toHaveText(originalIds);

            const restored =
                await getActualEmployees();

            expect(restored).toEqual(
                expectedEmployees
            );

            await expect(totalEmployees).toHaveText('7');

            await expect(totalPayroll).toHaveText('350000');

            executionResults.push({
                scenario: 'SC_011',
                field: 'all',
                direction: 'reset',
                records: 7,
                payroll: 350000,
                result: 'PASS'
            });

            console.log('Original employee order restored');

            console.log('SC_011 - PASSED');
        }
    );


    // SC_012 - Final data integrity.

    await test.step(
        'SC_012 - Verify employee data integrity',
        async () => {

            const finalEmployees =
                await getActualEmployees();

            const payroll =
                validateRecordIntegrity(finalEmployees);

            const activeEmployees = finalEmployees.filter(
                employee => employee.active
            );

            const inactiveEmployees = finalEmployees.filter(
                employee => !employee.active
            );

            const activePayroll = activeEmployees.reduce(
                (sum, employee) => sum + employee.salary,
                0
            );

            const inactivePayroll = inactiveEmployees.reduce(
                (sum, employee) => sum + employee.salary,
                0
            );

            expect(activeEmployees.length).toBe(5);

            expect(inactiveEmployees.length).toBe(2);

            expect(activePayroll).toBe(270000);

            expect(inactivePayroll).toBe(80000);

            expect(
                activePayroll + inactivePayroll
            ).toBe(payroll);

            expect(expectedEmployees).toEqual(
                originalSnapshot
            );

            expect(finalEmployees).toEqual(
                originalSnapshot
            );

            executionResults.push({
                scenario: 'SC_012',
                field: 'all',
                direction: 'integrity',
                records: 7,
                payroll,
                result: 'PASS'
            });

            console.log('Original dataset preservation: PASS');

            console.log('Payroll integrity: PASS');

            console.log('SC_012 - PASSED');
        }
    );


    // Step 15: Verify execution results.

    expect(executionResults.length).toBe(12);

    const passedScenarios = executionResults.filter(
        result => result.result === 'PASS'
    );

    expect(passedScenarios.length).toBe(12);

    expect(

        executionResults.every(
            result => result.records === 7
        )

    ).toBe(true);

    expect(

        executionResults.every(
            result => result.payroll === 350000
        )

    ).toBe(true);


    // Step 16: Generate final execution summary.

    console.log('\nSorting Scenario Results:');

    console.table(executionResults);

    console.log('\nSorting Validation Summary:');

    console.table({
        totalScenarios: executionResults.length,

        passedScenarios: passedScenarios.length,

        failedScenarios:
            executionResults.length - passedScenarios.length,

        sortingFields: 4,

        sortingDirections: 2,

        totalEmployees: 7,

        uniqueEmployeeIds: 7,

        duplicateSalaryEmployees: 2,

        totalPayroll: 350000,

        stableSorting: 'PASS',

        repeatedSorting: 'PASS',

        originalOrderRestored: true,

        dataIntegrity: 'PASS'
    });

    console.log('ARR_005 - PASSED');

});


// ==========================================
// ARR_006 - Dynamic employee searching
// ==========================================

test('ARR_006 - Verify dynamic employee searching', async ({ page }) => {

    test.setTimeout(180000);

    console.log('\nARR_006 - Execution Started');


    // Step 1: Define expected employee records.

    const expectedEmployees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV', salary: 50000, active: true },
        { id: 'EMP002', name: 'Sarah', department: 'QA', salary: 40000, active: true },
        { id: 'EMP003', name: 'David', department: 'HR', salary: 45000, active: false },
        { id: 'EMP004', name: 'James', department: 'DEV', salary: 60000, active: true },
        { id: 'EMP005', name: 'Emily', department: 'QA', salary: 35000, active: false },
        { id: 'EMP006', name: 'Michael', department: 'FIN', salary: 70000, active: true },
        { id: 'EMP007', name: 'Jessica', department: 'HR', salary: 50000, active: true }
    ];

    const originalSnapshot = structuredClone(expectedEmployees);
    const executionResults = [];


    // Step 2: Load simulated employee search application.

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Management</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
                .container { max-width: 1050px; margin: auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
                h1 { color: #1e293b; }
                .controls { display: flex; gap: 15px; align-items: flex-end; margin: 20px 0; flex-wrap: wrap; }
                label { display: block; font-weight: bold; margin-bottom: 6px; }
                input { padding: 12px; width: 320px; border: 1px solid #cbd5e1; border-radius: 5px; }
                button { padding: 12px 20px; background: #475569; color: white; border: none; border-radius: 5px; cursor: pointer; }
                .dashboard { display: flex; gap: 20px; margin-bottom: 20px; }
                .metric { flex: 1; padding: 18px; background: #eff6ff; border-radius: 8px; }
                .metric strong { display: block; font-size: 24px; margin-top: 8px; color: #1e40af; }
                table { width: 100%; border-collapse: collapse; }
                th { background: #2563eb; color: white; text-align: left; padding: 14px; }
                td { padding: 14px; border-bottom: 1px solid #ddd; }
                #noResults { text-align: center; padding: 20px; color: #b91c1c; font-weight: bold; }
                #searchSummary { margin-top: 15px; color: #475569; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Employee Management</h1>
                <h2>Employee Search Directory</h2>

                <div class="controls">
                    <div>
                        <label for="searchInput">Search Employee</label>
                        <input id="searchInput" type="text" placeholder="Search by ID, name, or department" />
                    </div>
                    <button id="clearSearch">Clear Search</button>
                </div>

                <div class="dashboard">
                    <div class="metric">
                        Matching Employees
                        <strong id="matchCount">0</strong>
                    </div>
                    <div class="metric">
                        Matching Payroll
                        <strong id="matchPayroll">0</strong>
                    </div>
                </div>

                <table id="employeeTable">
                    <thead>
                        <tr>
                            <th>Employee ID</th>
                            <th>Employee Name</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody id="employeeRows"></tbody>
                </table>

                <p id="noResults" hidden>No matching employees found</p>
                <p id="searchSummary"></p>
            </div>

            <script>
                const employees = ${JSON.stringify(expectedEmployees)};
                const searchInput = document.getElementById('searchInput');

                function renderSearch() {
                    const query = searchInput.value.trim().toLowerCase();
                    const matches = [];

                    for (const emp of employees) {
                        if (!query) {
                            matches.push(emp);
                            continue;
                        }
                        const idMatch = emp.id.toLowerCase().includes(query);
                        const nameMatch = emp.name.toLowerCase().includes(query);
                        const deptMatch = emp.department.toLowerCase().includes(query);

                        if (idMatch || nameMatch || deptMatch) {
                            matches.push(emp);
                        }
                    }

                    const tbody = document.getElementById('employeeRows');
                    tbody.replaceChildren();

                    let payroll = 0;
                    for (const emp of matches) {
                        const row = document.createElement('tr');
                        [emp.id, emp.name, emp.department, emp.salary, emp.active ? 'Active' : 'Inactive']
                            .forEach(val => {
                                const td = document.createElement('td');
                                td.textContent = String(val);
                                row.appendChild(td);
                            });
                        tbody.appendChild(row);
                        payroll += emp.salary;
                    }

                    document.getElementById('matchCount').textContent = matches.length;
                    document.getElementById('matchPayroll').textContent = payroll;
                    document.getElementById('noResults').hidden = matches.length !== 0;
                    document.getElementById('searchSummary').textContent =
                        'Showing ' + matches.length + ' of ' + employees.length + ' employees';
                }

                searchInput.addEventListener('input', renderSearch);
                document.getElementById('clearSearch').addEventListener('click', () => {
                    searchInput.value = '';
                    renderSearch();
                });

                renderSearch();
            </script>
        </body>
        </html>
    `);


    // Step 3: Define locators and helpers.

    const searchInput = page.locator('#searchInput');
    const clearButton = page.locator('#clearSearch');
    const rows = page.locator('#employeeTable tbody tr');
    const matchCount = page.locator('#matchCount');
    const matchPayroll = page.locator('#matchPayroll');
    const noResults = page.locator('#noResults');
    const searchSummary = page.locator('#searchSummary');

    await expect(page).toHaveTitle('Employee Management');
    await expect(searchInput).toBeVisible();
    await expect(rows).toHaveCount(7);

    async function getActualEmployees() {
        const data = await rows.evaluateAll(elements =>
            elements.map(row => Array.from(row.querySelectorAll('td'), td => td.textContent.trim()))
        );
        return data.map(([id, name, department, salary, status]) => ({
            id,
            name,
            department,
            salary: Number(salary),
            active: status === 'Active'
        }));
    }

    function getExpectedMatches(rawQuery) {
        const query = rawQuery.trim().toLowerCase();
        if (!query) return expectedEmployees;

        return expectedEmployees.filter(employee =>
            [employee.id, employee.name, employee.department]
                .some(field => field.toLowerCase().includes(query))
        );
    }


    // Step 4: Define search scenarios.

    const scenarios = [
        { id: 'SC_001', query: '' },
        { id: 'SC_002', query: 'EMP004', expectedIds: ['EMP004'] },
        { id: 'SC_003', query: 'emp002', expectedIds: ['EMP002'] },
        { id: 'SC_004', query: 'Sarah', expectedIds: ['EMP002'] },
        { id: 'SC_005', query: 'ja', expectedIds: ['EMP004'] },
        { id: 'SC_006', query: 'DEV', expectedIds: ['EMP001', 'EMP004'] },
        { id: 'SC_007', query: '  michael  ', expectedIds: ['EMP006'] },
        { id: 'SC_008', query: 'e' },
        { id: 'SC_009', query: 'ZZZ999', expectedIds: [] }
    ];


    // Step 5: Execute search scenarios.

    for (const scenario of scenarios) {
        await test.step(`${scenario.id} - Search "${scenario.query}"`, async () => {
            const expected = getExpectedMatches(scenario.query);
            const expectedIds = expected.map(emp => emp.id);
            const expectedPayroll = expected.reduce((sum, emp) => sum + emp.salary, 0);

            if (scenario.expectedIds) {
                expect(expectedIds).toEqual(scenario.expectedIds);
            }

            await searchInput.fill(scenario.query);
            await expect(rows).toHaveCount(expected.length);

            const actual = await getActualEmployees();
            const actualIds = actual.map(emp => emp.id);

            expect(actual).toEqual(expected);
            expect(actualIds).toEqual(expectedIds);

            await expect(matchCount).toHaveText(String(expected.length));
            await expect(matchPayroll).toHaveText(String(expectedPayroll));
            await expect(searchSummary).toHaveText(`Showing ${expected.length} of 7 employees`);

            if (expected.length === 0) {
                await expect(noResults).toBeVisible();
                await expect(noResults).toHaveText('No matching employees found');
            } else {
                await expect(noResults).toBeHidden();
            }

            executionResults.push({
                scenario: scenario.id,
                query: scenario.query,
                matches: actual.length,
                payroll: expectedPayroll,
                result: 'PASS'
            });

            console.log(`${scenario.id} ("${scenario.query}") -> ${actualIds.join(', ') || 'No matches'} - PASSED`);
        });
    }


    // SC_010 - Clear search and verify reset.

    await test.step('SC_010 - Clear search and restore records', async () => {
        await expect(rows).toHaveCount(0);
        await clearButton.click();

        await expect(searchInput).toHaveValue('');
        await expect(rows).toHaveCount(7);
        await expect(noResults).toBeHidden();
        await expect(matchCount).toHaveText('7');
        await expect(matchPayroll).toHaveText('350000');

        const restored = await getActualEmployees();
        expect(restored).toEqual(expectedEmployees);

        executionResults.push({
            scenario: 'SC_010',
            query: '[CLEARED]',
            matches: restored.length,
            payroll: 350000,
            result: 'PASS'
        });

        console.log('SC_010 (Clear Search) - PASSED');
    });


    // Step 6: Final integrity and summary.

    expect(expectedEmployees).toEqual(originalSnapshot);
    expect(executionResults.length).toBe(10);

    console.table(executionResults);
    console.log('ARR_006 - PASSED');
});

// ==========================================
// ARR_007 - Validate payroll dashboard
// ==========================================

test('ARR_007 - Validate payroll dashboard using reduce', async ({ page }) => {

    console.log('\nARR_007 - Execution Started');


    // Step 1: Define expected employee records.

    const expectedEmployees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV', salary: 50000, active: true },
        { id: 'EMP002', name: 'Sarah', department: 'QA', salary: 40000, active: true },
        { id: 'EMP003', name: 'David', department: 'HR', salary: 45000, active: false },
        { id: 'EMP004', name: 'James', department: 'DEV', salary: 60000, active: true },
        { id: 'EMP005', name: 'Emily', department: 'QA', salary: 35000, active: false },
        { id: 'EMP006', name: 'Michael', department: 'FIN', salary: 70000, active: true },
        { id: 'EMP007', name: 'Jessica', department: 'HR', salary: 50000, active: true }
    ];

    const executionResults = [];


    // Step 2: Load simulated payroll dashboard.

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Payroll Dashboard</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
                .container { max-width: 1050px; margin: auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
                h1 { color: #1e293b; }
                .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin: 20px 0; }
                .card { background: #eff6ff; padding: 16px; border-radius: 8px; }
                .card strong { display: block; font-size: 20px; margin-top: 6px; color: #1e40af; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th { background: #2563eb; color: white; text-align: left; padding: 12px; }
                td { padding: 12px; border-bottom: 1px solid #ddd; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Payroll Dashboard</h1>

                <div class="grid">
                    <div class="card">Total Employees <strong id="totalEmployees">7</strong></div>
                    <div class="card">Active Employees <strong id="activeCount">5</strong></div>
                    <div class="card">Inactive Employees <strong id="inactiveCount">2</strong></div>
                    <div class="card">Total Payroll <strong id="totalPayroll">350000</strong></div>
                    <div class="card">Annual Payroll <strong id="annualPayroll">4200000</strong></div>
                    <div class="card">Active Payroll <strong id="activePayroll">270000</strong></div>
                    <div class="card">Inactive Payroll <strong id="inactivePayroll">80000</strong></div>
                    <div class="card">Average Salary <strong id="averageSalary">50000</strong></div>
                    <div class="card">Highest Salary <strong id="maxSalary">70000</strong></div>
                    <div class="card">Lowest Salary <strong id="minSalary">35000</strong></div>
                </div>

                <h3>Department Payroll</h3>
                <table id="departmentTable">
                    <thead>
                        <tr><th>Department</th><th>Payroll</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>DEV</td><td>110000</td></tr>
                        <tr><td>QA</td><td>75000</td></tr>
                        <tr><td>HR</td><td>95000</td></tr>
                        <tr><td>FIN</td><td>70000</td></tr>
                    </tbody>
                </table>

                <h3>Employees</h3>
                <table id="employeeTable">
                    <thead>
                        <tr><th>ID</th><th>Name</th><th>Department</th><th>Salary</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                        ${expectedEmployees.map(emp => `
                            <tr>
                                <td>${emp.id}</td>
                                <td>${emp.name}</td>
                                <td>${emp.department}</td>
                                <td>${emp.salary}</td>
                                <td>${emp.active ? 'Active' : 'Inactive'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </body>
        </html>
    `);


    // Step 3: Extract employee rows from browser.

    const rows = page.locator('#employeeTable tbody tr');
    await expect(rows).toHaveCount(7);

    const actualEmployees = (await rows.evaluateAll(elements =>
        elements.map(row => Array.from(row.querySelectorAll('td'), td => td.textContent.trim()))
    )).map(([id, name, department, salary, status]) => ({
        id,
        name,
        department,
        salary: Number(salary),
        active: status === 'Active'
    }));

    expect(actualEmployees).toEqual(expectedEmployees);


    // Step 4: Aggregate all metrics in a single reduce().

    const summary = actualEmployees.reduce((acc, emp) => {
        acc.totalEmployees++;
        acc.totalPayroll += emp.salary;
        acc.maxSalary = Math.max(acc.maxSalary, emp.salary);
        acc.minSalary = Math.min(acc.minSalary, emp.salary);

        if (emp.active) {
            acc.activeCount++;
            acc.activePayroll += emp.salary;
        } else {
            acc.inactiveCount++;
            acc.inactivePayroll += emp.salary;
        }

        acc.departmentPayroll[emp.department] =
            (acc.departmentPayroll[emp.department] ?? 0) + emp.salary;

        return acc;
    }, {
        totalEmployees: 0,
        activeCount: 0,
        inactiveCount: 0,
        totalPayroll: 0,
        activePayroll: 0,
        inactivePayroll: 0,
        maxSalary: -Infinity,
        minSalary: Infinity,
        departmentPayroll: {}
    });

    const annualPayroll = summary.totalPayroll * 12;
    const averageSalary = summary.totalPayroll / summary.totalEmployees;


    // Step 5: Execute dashboard validation scenarios.

    await test.step('SC_001 - Headcount metrics', async () => {
        await expect(page.locator('#totalEmployees')).toHaveText(String(summary.totalEmployees));
        await expect(page.locator('#activeCount')).toHaveText(String(summary.activeCount));
        await expect(page.locator('#inactiveCount')).toHaveText(String(summary.inactiveCount));
        executionResults.push({ scenario: 'SC_001', result: 'PASS' });
    });

    await test.step('SC_002 - Total and annual payroll', async () => {
        await expect(page.locator('#totalPayroll')).toHaveText(String(summary.totalPayroll));
        await expect(page.locator('#annualPayroll')).toHaveText(String(annualPayroll));
        executionResults.push({ scenario: 'SC_002', result: 'PASS' });
    });

    await test.step('SC_003 - Active and inactive payroll', async () => {
        await expect(page.locator('#activePayroll')).toHaveText(String(summary.activePayroll));
        await expect(page.locator('#inactivePayroll')).toHaveText(String(summary.inactivePayroll));
        executionResults.push({ scenario: 'SC_003', result: 'PASS' });
    });

    await test.step('SC_004 - Average salary', async () => {
        expect(averageSalary).toBe(50000);
        await expect(page.locator('#averageSalary')).toHaveText(String(averageSalary));
        executionResults.push({ scenario: 'SC_004', result: 'PASS' });
    });

    await test.step('SC_005 - Min and max salary', async () => {
        await expect(page.locator('#maxSalary')).toHaveText(String(summary.maxSalary));
        await expect(page.locator('#minSalary')).toHaveText(String(summary.minSalary));
        executionResults.push({ scenario: 'SC_005', result: 'PASS' });
    });

    await test.step('SC_006 - Department payroll breakdown', async () => {
        const deptRows = await page.locator('#departmentTable tbody tr').evaluateAll(elements =>
            elements.map(row => Array.from(row.querySelectorAll('td'), td => td.textContent.trim()))
        );
        const actualDeptPayroll = Object.fromEntries(
            deptRows.map(([dept, payroll]) => [dept, Number(payroll)])
        );
        expect(actualDeptPayroll).toEqual(summary.departmentPayroll);
        executionResults.push({ scenario: 'SC_006', result: 'PASS' });
    });

    await test.step('SC_007 - Active + inactive equals total', async () => {
        expect(summary.activePayroll + summary.inactivePayroll).toBe(summary.totalPayroll);
        executionResults.push({ scenario: 'SC_007', result: 'PASS' });
    });

    await test.step('SC_008 - Sum of departments equals total', async () => {
        const deptTotal = Object.values(summary.departmentPayroll)
            .reduce((sum, val) => sum + val, 0);
        expect(deptTotal).toBe(summary.totalPayroll);
        executionResults.push({ scenario: 'SC_008', result: 'PASS' });
    });


    expect(executionResults.length).toBe(8);
    console.table(summary.departmentPayroll);
    console.table(executionResults);
    console.log('ARR_007 - PASSED');
});


// ==========================================
// ARR_008 - Validate pagination using slice
// ==========================================

test('ARR_008 - Validate pagination using slice', async ({ page }) => {

    console.log('\nARR_008 - Execution Started');


    // Step 1: Define expected employee records and page size.

    const expectedEmployees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV', salary: 50000, active: true },
        { id: 'EMP002', name: 'Sarah', department: 'QA', salary: 40000, active: true },
        { id: 'EMP003', name: 'David', department: 'HR', salary: 45000, active: false },
        { id: 'EMP004', name: 'James', department: 'DEV', salary: 60000, active: true },
        { id: 'EMP005', name: 'Emily', department: 'QA', salary: 35000, active: false },
        { id: 'EMP006', name: 'Michael', department: 'FIN', salary: 70000, active: true },
        { id: 'EMP007', name: 'Jessica', department: 'HR', salary: 50000, active: true }
    ];

    const pageSize = 3;
    const totalPages = Math.ceil(expectedEmployees.length / pageSize);
    const collectedPages = [];
    const executionResults = [];


    // Step 2: Load simulated paginated employee table.

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Paginated Employee Directory</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
                .container { max-width: 960px; margin: auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th { background: #2563eb; color: white; text-align: left; padding: 12px; }
                td { padding: 12px; border-bottom: 1px solid #ddd; }
                .pagination { display: flex; align-items: center; justify-content: space-between; margin-top: 20px; }
                button { padding: 10px 18px; background: #2563eb; color: white; border: none; border-radius: 5px; cursor: pointer; }
                button:disabled { background: #94a3b8; cursor: not-allowed; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Employee Management</h1>
                <h2>Paginated Directory</h2>

                <table id="employeeTable">
                    <thead>
                        <tr><th>ID</th><th>Name</th><th>Department</th><th>Salary</th><th>Status</th></tr>
                    </thead>
                    <tbody id="employeeRows"></tbody>
                </table>

                <div class="pagination">
                    <button id="prevPage">Previous</button>
                    <span id="pageInfo"></span>
                    <button id="nextPage">Next</button>
                </div>
            </div>

            <script>
                const employees = ${JSON.stringify(expectedEmployees)};
                const pageSize = ${pageSize};
                const totalPages = Math.ceil(employees.length / pageSize);
                let currentPage = 1;

                function renderPage() {
                    const start = (currentPage - 1) * pageSize;
                    const pageRecords = employees.slice(start, start + pageSize);

                    const tbody = document.getElementById('employeeRows');
                    tbody.replaceChildren();

                    for (const emp of pageRecords) {
                        const row = document.createElement('tr');
                        [emp.id, emp.name, emp.department, emp.salary, emp.active ? 'Active' : 'Inactive']
                            .forEach(val => {
                                const td = document.createElement('td');
                                td.textContent = String(val);
                                row.appendChild(td);
                            });
                        tbody.appendChild(row);
                    }

                    document.getElementById('pageInfo').textContent =
                        'Page ' + currentPage + ' of ' + totalPages;
                    document.getElementById('prevPage').disabled = currentPage === 1;
                    document.getElementById('nextPage').disabled = currentPage === totalPages;
                }

                document.getElementById('prevPage').addEventListener('click', () => {
                    if (currentPage > 1) {
                        currentPage--;
                        renderPage();
                    }
                });

                document.getElementById('nextPage').addEventListener('click', () => {
                    if (currentPage < totalPages) {
                        currentPage++;
                        renderPage();
                    }
                });

                renderPage();
            </script>
        </body>
        </html>
    `);


    // Step 3: Helpers and locators.

    const rows = page.locator('#employeeTable tbody tr');
    const prevButton = page.locator('#prevPage');
    const nextButton = page.locator('#nextPage');
    const pageInfo = page.locator('#pageInfo');

    async function getActualPageEmployees() {
        const data = await rows.evaluateAll(elements =>
            elements.map(row => Array.from(row.querySelectorAll('td'), td => td.textContent.trim()))
        );
        return data.map(([id, name, department, salary, status]) => ({
            id,
            name,
            department,
            salary: Number(salary),
            active: status === 'Active'
        }));
    }

    function getExpectedPage(pageNumber) {
        const start = (pageNumber - 1) * pageSize;
        return expectedEmployees.slice(start, start + pageSize);
    }

    async function verifyPage(scenarioId, pageNumber, expectPrevDisabled, expectNextDisabled) {
        const expected = getExpectedPage(pageNumber);

        await expect(pageInfo).toHaveText(`Page ${pageNumber} of ${totalPages}`);
        await expect(rows).toHaveCount(expected.length);

        const actual = await getActualPageEmployees();
        expect(actual).toEqual(expected);

        if (expectPrevDisabled) {
            await expect(prevButton).toBeDisabled();
        } else {
            await expect(prevButton).toBeEnabled();
        }

        if (expectNextDisabled) {
            await expect(nextButton).toBeDisabled();
        } else {
            await expect(nextButton).toBeEnabled();
        }

        executionResults.push({
            scenario: scenarioId,
            page: pageNumber,
            records: actual.length,
            ids: actual.map(emp => emp.id).join(', '),
            result: 'PASS'
        });

        return actual;
    }


    // Step 4: Execute pagination scenarios.

    await test.step('SC_001 - Verify Page 1 of 3', async () => {
        collectedPages.push(await verifyPage('SC_001', 1, true, false));
    });

    await test.step('SC_002 - Navigate to Page 2 of 3', async () => {
        await nextButton.click();
        collectedPages.push(await verifyPage('SC_002', 2, false, false));
    });

    await test.step('SC_003 - Navigate to Page 3 of 3', async () => {
        await nextButton.click();
        collectedPages.push(await verifyPage('SC_003', 3, false, true));
    });

    await test.step('SC_004 - Navigate back to Page 2 of 3', async () => {
        await prevButton.click();
        await verifyPage('SC_004', 2, false, false);
    });

    await test.step('SC_005 - Navigate back to Page 1 of 3', async () => {
        await prevButton.click();
        await verifyPage('SC_005', 1, true, false);
    });

    await test.step('SC_006 - Recombine all pages and verify integrity', async () => {
        const allRecords = collectedPages.flat();
        const allIds = allRecords.map(emp => emp.id);

        expect(allRecords).toEqual(expectedEmployees);
        expect(new Set(allIds).size).toBe(expectedEmployees.length);

        executionResults.push({
            scenario: 'SC_006',
            page: 'ALL',
            records: allRecords.length,
            ids: '7 unique',
            result: 'PASS'
        });
    });


    expect(executionResults.length).toBe(6);
    console.table(executionResults);
    console.log('ARR_008 - PASSED');
});

// ==========================================
// ARR_009 - Validate employee registration
// ==========================================

test('ARR_009 - Validate employee registration using push and spread', async ({ page }) => {

    console.log('\nARR_009 - Execution Started');


    // Step 1: Define initial baseline records (keep immutable).

    const baselineEmployees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV', salary: 50000, active: true },
        { id: 'EMP002', name: 'Sarah', department: 'QA', salary: 40000, active: true },
        { id: 'EMP003', name: 'David', department: 'HR', salary: 45000, active: false },
        { id: 'EMP004', name: 'James', department: 'DEV', salary: 60000, active: true },
        { id: 'EMP005', name: 'Emily', department: 'QA', salary: 35000, active: false }
    ];

    const baselineSnapshot = structuredClone(baselineEmployees);
    const expectedEmployees = [...baselineEmployees];
    const executionResults = [];


    // Step 2: Load simulated registration application.

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Registration</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
                .container { max-width: 1000px; margin: auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
                form { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 20px 0; }
                input, select, button { padding: 10px; border: 1px solid #cbd5e1; border-radius: 5px; }
                button { background: #2563eb; color: white; border: none; cursor: pointer; }
                .summary { display: flex; gap: 20px; margin-bottom: 15px; }
                .card { flex: 1; background: #eff6ff; padding: 14px; border-radius: 6px; }
                #statusMessage { font-weight: bold; min-height: 22px; margin-bottom: 10px; }
                .success { color: #15803d; }
                .error { color: #b91c1c; }
                table { width: 100%; border-collapse: collapse; }
                th { background: #2563eb; color: white; text-align: left; padding: 12px; }
                td { padding: 12px; border-bottom: 1px solid #ddd; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Employee Registration</h1>

                <form id="registerForm">
                    <input id="empId" placeholder="ID (e.g. EMP006)" required />
                    <input id="empName" placeholder="Name" required />
                    <select id="empDept">
                        <option value="DEV">DEV</option>
                        <option value="QA">QA</option>
                        <option value="HR">HR</option>
                        <option value="FIN">FIN</option>
                    </select>
                    <input id="empSalary" type="number" placeholder="Salary" required />
                    <button id="registerBtn" type="submit">Register</button>
                </form>

                <p id="statusMessage"></p>

                <div class="summary">
                    <div class="card">Total Employees: <strong id="totalEmployees">0</strong></div>
                    <div class="card">Total Payroll: <strong id="totalPayroll">0</strong></div>
                </div>

                <table id="employeeTable">
                    <thead>
                        <tr><th>ID</th><th>Name</th><th>Department</th><th>Salary</th><th>Status</th></tr>
                    </thead>
                    <tbody id="employeeRows"></tbody>
                </table>
            </div>

            <script>
                const employees = ${JSON.stringify(baselineEmployees)};

                function renderTable() {
                    const tbody = document.getElementById('employeeRows');
                    tbody.replaceChildren();

                    let payroll = 0;
                    for (const emp of employees) {
                        const row = document.createElement('tr');
                        [emp.id, emp.name, emp.department, emp.salary, emp.active ? 'Active' : 'Inactive']
                            .forEach(val => {
                                const td = document.createElement('td');
                                td.textContent = String(val);
                                row.appendChild(td);
                            });
                        tbody.appendChild(row);
                        payroll += emp.salary;
                    }

                    document.getElementById('totalEmployees').textContent = employees.length;
                    document.getElementById('totalPayroll').textContent = payroll;
                }

                document.getElementById('registerForm').addEventListener('submit', event => {
                    event.preventDefault();
                    const id = document.getElementById('empId').value.trim();
                    const name = document.getElementById('empName').value.trim();
                    const department = document.getElementById('empDept').value;
                    const salary = Number(document.getElementById('empSalary').value);
                    const msg = document.getElementById('statusMessage');

                    if (employees.some(emp => emp.id === id)) {
                        msg.textContent = 'Duplicate employee ID: ' + id;
                        msg.className = 'error';
                        return;
                    }

                    employees.push({ id, name, department, salary, active: true });
                    msg.textContent = 'Employee registered: ' + id;
                    msg.className = 'success';
                    event.target.reset();
                    renderTable();
                });

                renderTable();
            </script>
        </body>
        </html>
    `);


    // Step 3: Helpers and locators.

    const rows = page.locator('#employeeTable tbody tr');
    const statusMessage = page.locator('#statusMessage');
    const totalEmployees = page.locator('#totalEmployees');
    const totalPayroll = page.locator('#totalPayroll');

    async function getActualEmployees() {
        const data = await rows.evaluateAll(elements =>
            elements.map(row => Array.from(row.querySelectorAll('td'), td => td.textContent.trim()))
        );
        return data.map(([id, name, department, salary, status]) => ({
            id,
            name,
            department,
            salary: Number(salary),
            active: status === 'Active'
        }));
    }

    async function submitEmployee(emp) {
        await page.locator('#empId').fill(emp.id);
        await page.locator('#empName').fill(emp.name);
        await page.locator('#empDept').selectOption(emp.department);
        await page.locator('#empSalary').fill(String(emp.salary));
        await page.locator('#registerBtn').click();
    }


    // Step 4: Execute registration scenarios.

    await test.step('SC_001 - Verify initial baseline dataset', async () => {
        const actual = await getActualEmployees();
        expect(actual).toEqual(expectedEmployees);
        await expect(totalEmployees).toHaveText('5');
        await expect(totalPayroll).toHaveText('230000');
        executionResults.push({ scenario: 'SC_001', count: 5, payroll: 230000, result: 'PASS' });
    });

    await test.step('SC_002 - Register EMP006 (Michael)', async () => {
        const emp6 = { id: 'EMP006', name: 'Michael', department: 'FIN', salary: 70000, active: true };
        await submitEmployee(emp6);
        expectedEmployees.push(emp6);

        await expect(statusMessage).toHaveText('Employee registered: EMP006');
        await expect(rows).toHaveCount(6);
        expect(await getActualEmployees()).toEqual(expectedEmployees);

        const payroll = expectedEmployees.reduce((sum, emp) => sum + emp.salary, 0);
        await expect(totalPayroll).toHaveText(String(payroll));
        executionResults.push({ scenario: 'SC_002', count: 6, payroll, result: 'PASS' });
    });

    await test.step('SC_003 - Register EMP007 (Jessica)', async () => {
        const emp7 = { id: 'EMP007', name: 'Jessica', department: 'HR', salary: 50000, active: true };
        await submitEmployee(emp7);
        expectedEmployees.push(emp7);

        await expect(statusMessage).toHaveText('Employee registered: EMP007');
        await expect(rows).toHaveCount(7);
        expect(await getActualEmployees()).toEqual(expectedEmployees);

        const payroll = expectedEmployees.reduce((sum, emp) => sum + emp.salary, 0);
        await expect(totalPayroll).toHaveText(String(payroll));
        executionResults.push({ scenario: 'SC_003', count: 7, payroll, result: 'PASS' });
    });

    await test.step('SC_004 - Reject duplicate employee ID (EMP006)', async () => {
        const duplicate = { id: 'EMP006', name: 'Duplicate', department: 'QA', salary: 99000, active: true };
        await submitEmployee(duplicate);

        await expect(statusMessage).toHaveText('Duplicate employee ID: EMP006');
        await expect(rows).toHaveCount(7);
        expect(await getActualEmployees()).toEqual(expectedEmployees);
        executionResults.push({ scenario: 'SC_004', count: 7, payroll: 350000, result: 'PASS' });
    });

    await test.step('SC_005 - Verify baseline array remains immutable', async () => {
        expect(baselineEmployees).toEqual(baselineSnapshot);
        expect(baselineEmployees.length).toBe(5);
        expect(expectedEmployees.length).toBe(7);
        executionResults.push({ scenario: 'SC_005', count: 5, payroll: 230000, result: 'PASS' });
    });


    expect(executionResults.length).toBe(5);
    console.table(executionResults);
    console.log('ARR_009 - PASSED');
});


// ==========================================
// ARR_010 - Validate employee modification
// ==========================================

test('ARR_010 - Validate employee modification using findIndex and map', async ({ page }) => {

    console.log('\nARR_010 - Execution Started');


    // Step 1: Define baseline dataset (keep immutable).

    const baselineEmployees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV', salary: 50000, active: true },
        { id: 'EMP002', name: 'Sarah', department: 'QA', salary: 40000, active: true },
        { id: 'EMP003', name: 'David', department: 'HR', salary: 45000, active: false },
        { id: 'EMP004', name: 'James', department: 'DEV', salary: 60000, active: true },
        { id: 'EMP005', name: 'Emily', department: 'QA', salary: 35000, active: false }
    ];

    const baselineSnapshot = structuredClone(baselineEmployees);
    let expectedEmployees = structuredClone(baselineEmployees);
    const executionResults = [];


    // Step 2: Load simulated employee modification app.

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Modification</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
                .container { max-width: 1000px; margin: auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
                form { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 20px 0; }
                input, select, button { padding: 10px; border: 1px solid #cbd5e1; border-radius: 5px; }
                button { background: #2563eb; color: white; border: none; cursor: pointer; }
                .summary { display: flex; gap: 20px; margin-bottom: 15px; }
                .card { flex: 1; background: #eff6ff; padding: 14px; border-radius: 6px; }
                #statusMessage { font-weight: bold; min-height: 22px; margin-bottom: 10px; }
                .success { color: #15803d; }
                .error { color: #b91c1c; }
                table { width: 100%; border-collapse: collapse; }
                th { background: #2563eb; color: white; text-align: left; padding: 12px; }
                td { padding: 12px; border-bottom: 1px solid #ddd; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Employee Modification</h1>

                <form id="updateForm">
                    <input id="empId" placeholder="ID (e.g. EMP002)" required />
                    <select id="empDept">
                        <option value="DEV">DEV</option>
                        <option value="QA">QA</option>
                        <option value="HR">HR</option>
                        <option value="FIN">FIN</option>
                    </select>
                    <input id="empSalary" type="number" placeholder="New Salary" required />
                    <select id="empStatus">
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                    <button id="updateBtn" type="submit">Update</button>
                </form>

                <p id="statusMessage"></p>

                <div class="summary">
                    <div class="card">Active Employees: <strong id="activeCount">0</strong></div>
                    <div class="card">Total Payroll: <strong id="totalPayroll">0</strong></div>
                </div>

                <table id="employeeTable">
                    <thead>
                        <tr><th>ID</th><th>Name</th><th>Department</th><th>Salary</th><th>Status</th></tr>
                    </thead>
                    <tbody id="employeeRows"></tbody>
                </table>
            </div>

            <script>
                const employees = ${JSON.stringify(baselineEmployees)};

                function renderTable() {
                    const tbody = document.getElementById('employeeRows');
                    tbody.replaceChildren();

                    let payroll = 0;
                    let activeCount = 0;
                    for (const emp of employees) {
                        const row = document.createElement('tr');
                        [emp.id, emp.name, emp.department, emp.salary, emp.active ? 'Active' : 'Inactive']
                            .forEach(val => {
                                const td = document.createElement('td');
                                td.textContent = String(val);
                                row.appendChild(td);
                            });
                        tbody.appendChild(row);
                        payroll += emp.salary;
                        if (emp.active) activeCount++;
                    }

                    document.getElementById('activeCount').textContent = activeCount;
                    document.getElementById('totalPayroll').textContent = payroll;
                }

                document.getElementById('updateForm').addEventListener('submit', event => {
                    event.preventDefault();
                    const id = document.getElementById('empId').value.trim();
                    const department = document.getElementById('empDept').value;
                    const salary = Number(document.getElementById('empSalary').value);
                    const active = document.getElementById('empStatus').value === 'Active';
                    const msg = document.getElementById('statusMessage');

                    const index = employees.findIndex(emp => emp.id === id);
                    if (index === -1) {
                        msg.textContent = 'Employee not found: ' + id;
                        msg.className = 'error';
                        return;
                    }

                    employees[index] = { ...employees[index], department, salary, active };
                    msg.textContent = 'Employee updated: ' + id;
                    msg.className = 'success';
                    renderTable();
                });

                renderTable();
            </script>
        </body>
        </html>
    `);


    // Step 3: Helpers and locators.

    const rows = page.locator('#employeeTable tbody tr');
    const statusMessage = page.locator('#statusMessage');
    const activeCount = page.locator('#activeCount');
    const totalPayroll = page.locator('#totalPayroll');

    async function getActualEmployees() {
        const data = await rows.evaluateAll(elements =>
            elements.map(row => Array.from(row.querySelectorAll('td'), td => td.textContent.trim()))
        );
        return data.map(([id, name, department, salary, status]) => ({
            id,
            name,
            department,
            salary: Number(salary),
            active: status === 'Active'
        }));
    }

    async function submitUpdate(id, department, salary, status) {
        await page.locator('#empId').fill(id);
        await page.locator('#empDept').selectOption(department);
        await page.locator('#empSalary').fill(String(salary));
        await page.locator('#empStatus').selectOption(status);
        await page.locator('#updateBtn').click();
    }


    // Step 4: Execute modification scenarios.

    await test.step('SC_001 - Verify initial dataset', async () => {
        expect(await getActualEmployees()).toEqual(expectedEmployees);
        await expect(activeCount).toHaveText('3');
        await expect(totalPayroll).toHaveText('230000');
        executionResults.push({ scenario: 'SC_001', active: 3, payroll: 230000, result: 'PASS' });
    });

    await test.step('SC_002 - Update EMP002 department and salary', async () => {
        await submitUpdate('EMP002', 'DEV', 48000, 'Active');

        expectedEmployees = expectedEmployees.map(emp =>
            emp.id === 'EMP002' ? { ...emp, department: 'DEV', salary: 48000, active: true } : emp
        );

        await expect(statusMessage).toHaveText('Employee updated: EMP002');
        expect(await getActualEmployees()).toEqual(expectedEmployees);

        const payroll = expectedEmployees.reduce((sum, emp) => sum + emp.salary, 0);
        await expect(totalPayroll).toHaveText(String(payroll));
        executionResults.push({ scenario: 'SC_002', active: 3, payroll, result: 'PASS' });
    });

    await test.step('SC_003 - Activate EMP003 (David)', async () => {
        await submitUpdate('EMP003', 'HR', 45000, 'Active');

        expectedEmployees = expectedEmployees.map(emp =>
            emp.id === 'EMP003' ? { ...emp, active: true } : emp
        );

        await expect(statusMessage).toHaveText('Employee updated: EMP003');
        expect(await getActualEmployees()).toEqual(expectedEmployees);

        await expect(activeCount).toHaveText('4');
        executionResults.push({ scenario: 'SC_003', active: 4, payroll: 238000, result: 'PASS' });
    });

    await test.step('SC_004 - Reject missing employee EMP999', async () => {
        await submitUpdate('EMP999', 'FIN', 99000, 'Active');

        await expect(statusMessage).toHaveText('Employee not found: EMP999');
        expect(await getActualEmployees()).toEqual(expectedEmployees);
        executionResults.push({ scenario: 'SC_004', active: 4, payroll: 238000, result: 'PASS' });
    });

    await test.step('SC_005 - Verify baseline array immutability', async () => {
        expect(baselineEmployees).toEqual(baselineSnapshot);
        expect(baselineEmployees[1].salary).toBe(40000);
        expect(baselineEmployees[2].active).toBe(false);
        executionResults.push({ scenario: 'SC_005', active: 3, payroll: 230000, result: 'PASS' });
    });


    expect(executionResults.length).toBe(5);
    console.table(executionResults);
    console.log('ARR_010 - PASSED');
});


// ==========================================
// ARR_011 - Validate employee deletion
// ==========================================

test('ARR_011 - Validate employee deletion using splice', async ({ page }) => {

    console.log('\nARR_011 - Execution Started');


    // Step 1: Define baseline dataset (keep immutable).

    const baselineEmployees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV', salary: 50000, active: true },
        { id: 'EMP002', name: 'Sarah', department: 'QA', salary: 40000, active: true },
        { id: 'EMP003', name: 'David', department: 'HR', salary: 45000, active: false },
        { id: 'EMP004', name: 'James', department: 'DEV', salary: 60000, active: true },
        { id: 'EMP005', name: 'Emily', department: 'QA', salary: 35000, active: false }
    ];

    const baselineSnapshot = structuredClone(baselineEmployees);
    const expectedEmployees = structuredClone(baselineEmployees);
    const executionResults = [];


    // Step 2: Load simulated employee deletion application.

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Deletion</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
                .container { max-width: 1000px; margin: auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
                form { display: flex; gap: 10px; margin: 20px 0; }
                input, button { padding: 10px; border: 1px solid #cbd5e1; border-radius: 5px; }
                button { background: #dc2626; color: white; border: none; cursor: pointer; }
                .summary { display: flex; gap: 20px; margin-bottom: 15px; }
                .card { flex: 1; background: #eff6ff; padding: 14px; border-radius: 6px; }
                #statusMessage { font-weight: bold; min-height: 22px; margin-bottom: 10px; }
                .success { color: #15803d; }
                .error { color: #b91c1c; }
                table { width: 100%; border-collapse: collapse; }
                th { background: #2563eb; color: white; text-align: left; padding: 12px; }
                td { padding: 12px; border-bottom: 1px solid #ddd; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Employee Deletion</h1>

                <form id="deleteForm">
                    <input id="deleteId" placeholder="Enter ID (e.g. EMP005)" required />
                    <button id="deleteByIdBtn" type="submit">Delete by ID</button>
                </form>

                <p id="statusMessage"></p>

                <div class="summary">
                    <div class="card">Total Employees: <strong id="totalEmployees">0</strong></div>
                    <div class="card">Total Payroll: <strong id="totalPayroll">0</strong></div>
                </div>

                <table id="employeeTable">
                    <thead>
                        <tr><th>ID</th><th>Name</th><th>Department</th><th>Salary</th><th>Status</th><th>Action</th></tr>
                    </thead>
                    <tbody id="employeeRows"></tbody>
                </table>
            </div>

            <script>
                const employees = ${JSON.stringify(baselineEmployees)};

                function deleteEmployee(id) {
                    const msg = document.getElementById('statusMessage');
                    const index = employees.findIndex(emp => emp.id === id);
                    if (index === -1) {
                        msg.textContent = 'Employee not found: ' + id;
                        msg.className = 'error';
                        return;
                    }
                    employees.splice(index, 1);
                    msg.textContent = 'Employee deleted: ' + id;
                    msg.className = 'success';
                    renderTable();
                }

                function renderTable() {
                    const tbody = document.getElementById('employeeRows');
                    tbody.replaceChildren();

                    let payroll = 0;
                    for (const emp of employees) {
                        const row = document.createElement('tr');
                        [emp.id, emp.name, emp.department, emp.salary, emp.active ? 'Active' : 'Inactive']
                            .forEach(val => {
                                const td = document.createElement('td');
                                td.textContent = String(val);
                                row.appendChild(td);
                            });

                        const actionTd = document.createElement('td');
                        const btn = document.createElement('button');
                        btn.textContent = 'Delete';
                        btn.type = 'button';
                        btn.setAttribute('data-delete-id', emp.id);
                        btn.addEventListener('click', () => deleteEmployee(emp.id));
                        actionTd.appendChild(btn);
                        row.appendChild(actionTd);

                        tbody.appendChild(row);
                        payroll += emp.salary;
                    }

                    document.getElementById('totalEmployees').textContent = employees.length;
                    document.getElementById('totalPayroll').textContent = payroll;
                }

                document.getElementById('deleteForm').addEventListener('submit', event => {
                    event.preventDefault();
                    deleteEmployee(document.getElementById('deleteId').value.trim());
                    event.target.reset();
                });

                renderTable();
            </script>
        </body>
        </html>
    `);


    // Step 3: Helpers and locators.

    const rows = page.locator('#employeeTable tbody tr');
    const statusMessage = page.locator('#statusMessage');
    const totalEmployees = page.locator('#totalEmployees');
    const totalPayroll = page.locator('#totalPayroll');

    async function getActualEmployees() {
        const data = await rows.evaluateAll(elements =>
            elements.map(row => Array.from(row.querySelectorAll('td'), td => td.textContent.trim()).slice(0, 5))
        );
        return data.map(([id, name, department, salary, status]) => ({
            id,
            name,
            department,
            salary: Number(salary),
            active: status === 'Active'
        }));
    }


    // Step 4: Execute deletion scenarios.

    await test.step('SC_001 - Verify initial dataset', async () => {
        expect(await getActualEmployees()).toEqual(expectedEmployees);
        await expect(totalEmployees).toHaveText('5');
        await expect(totalPayroll).toHaveText('230000');
        executionResults.push({ scenario: 'SC_001', count: 5, payroll: 230000, result: 'PASS' });
    });

    await test.step('SC_002 - Delete EMP003 (David) via row button', async () => {
        await page.locator('[data-delete-id="EMP003"]').click();

        const index = expectedEmployees.findIndex(emp => emp.id === 'EMP003');
        expect(index).not.toBe(-1);
        const [removed] = expectedEmployees.splice(index, 1);
        expect(removed.name).toBe('David');

        await expect(statusMessage).toHaveText('Employee deleted: EMP003');
        await expect(rows).toHaveCount(4);
        const actual = await getActualEmployees();
        expect(actual).toEqual(expectedEmployees);
        expect(actual.some(emp => emp.id === 'EMP003')).toBe(false);

        const payroll = expectedEmployees.reduce((sum, emp) => sum + emp.salary, 0);
        await expect(totalPayroll).toHaveText(String(payroll));
        executionResults.push({ scenario: 'SC_002', count: 4, payroll, result: 'PASS' });
    });

    await test.step('SC_003 - Delete EMP005 (Emily) via ID form', async () => {
        await page.locator('#deleteId').fill('EMP005');
        await page.locator('#deleteByIdBtn').click();

        const index = expectedEmployees.findIndex(emp => emp.id === 'EMP005');
        expect(index).not.toBe(-1);
        expectedEmployees.splice(index, 1);

        await expect(statusMessage).toHaveText('Employee deleted: EMP005');
        await expect(rows).toHaveCount(3);
        const actual = await getActualEmployees();
        expect(actual).toEqual(expectedEmployees);

        const payroll = expectedEmployees.reduce((sum, emp) => sum + emp.salary, 0);
        await expect(totalPayroll).toHaveText(String(payroll));
        executionResults.push({ scenario: 'SC_003', count: 3, payroll, result: 'PASS' });
    });

    await test.step('SC_004 - Reject nonexistent employee EMP999', async () => {
        await page.locator('#deleteId').fill('EMP999');
        await page.locator('#deleteByIdBtn').click();

        await expect(statusMessage).toHaveText('Employee not found: EMP999');
        await expect(rows).toHaveCount(3);
        expect(await getActualEmployees()).toEqual(expectedEmployees);
        executionResults.push({ scenario: 'SC_004', count: 3, payroll: 150000, result: 'PASS' });
    });

    await test.step('SC_005 - Verify baseline array immutability', async () => {
        expect(baselineEmployees).toEqual(baselineSnapshot);
        expect(baselineEmployees.length).toBe(5);
        expect(expectedEmployees.length).toBe(3);
        executionResults.push({ scenario: 'SC_005', count: 5, payroll: 230000, result: 'PASS' });
    });


    expect(executionResults.length).toBe(5);
    console.table(executionResults);
    console.log('ARR_011 - PASSED');
});


// ==========================================
// ARR_012 - Asynchronous browser operations
// ==========================================

test('ARR_012 - Validate asynchronous browser operations using Promise.all', async ({ page }) => {

    console.log('\nARR_012 - Execution Started');


    // Step 1: Define baseline dataset.

    const employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV', salary: 50000, active: true },
        { id: 'EMP002', name: 'Sarah', department: 'QA', salary: 40000, active: true },
        { id: 'EMP003', name: 'David', department: 'HR', salary: 45000, active: false },
        { id: 'EMP004', name: 'James', department: 'DEV', salary: 60000, active: true },
        { id: 'EMP005', name: 'Emily', department: 'QA', salary: 35000, active: false }
    ];

    const executionResults = [];


    // Step 2: Load simulated async dashboard application.

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Async Employee Dashboard</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
                .container { max-width: 1000px; margin: auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
                .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin: 20px 0; }
                .card { background: #eff6ff; padding: 16px; border-radius: 8px; }
                .card strong { display: block; font-size: 20px; margin-top: 6px; color: #1e40af; }
                button { padding: 10px 16px; background: #2563eb; color: white; border: none; border-radius: 5px; cursor: pointer; margin-bottom: 15px; }
                table { width: 100%; border-collapse: collapse; }
                th { background: #2563eb; color: white; text-align: left; padding: 12px; }
                td { padding: 12px; border-bottom: 1px solid #ddd; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1 id="pageHeading">Async Employee Dashboard</h1>

                <div class="grid">
                    <div class="card">Total Employees <strong id="totalEmployees">0</strong></div>
                    <div class="card">Active Count <strong id="activeCount">0</strong></div>
                    <div class="card">Inactive Count <strong id="inactiveCount">0</strong></div>
                    <div class="card">Total Payroll <strong id="totalPayroll">0</strong></div>
                </div>

                <button id="toggleEMP003" type="button">Activate EMP003</button>

                <table id="employeeTable">
                    <thead>
                        <tr><th>ID</th><th>Name</th><th>Department</th><th>Salary</th><th>Status</th></tr>
                    </thead>
                    <tbody id="employeeRows"></tbody>
                </table>
            </div>

            <script>
                const records = ${JSON.stringify(employees)};

                function render() {
                    const tbody = document.getElementById('employeeRows');
                    tbody.replaceChildren();

                    let active = 0;
                    let payroll = 0;

                    for (const emp of records) {
                        const row = document.createElement('tr');
                        [emp.id, emp.name, emp.department, emp.salary, emp.active ? 'Active' : 'Inactive']
                            .forEach(val => {
                                const td = document.createElement('td');
                                td.textContent = String(val);
                                row.appendChild(td);
                            });
                        tbody.appendChild(row);
                        if (emp.active) active++;
                        payroll += emp.salary;
                    }

                    document.getElementById('totalEmployees').textContent = records.length;
                    document.getElementById('activeCount').textContent = active;
                    document.getElementById('inactiveCount').textContent = records.length - active;
                    document.getElementById('totalPayroll').textContent = payroll;
                }

                document.getElementById('toggleEMP003').addEventListener('click', () => {
                    const target = records.find(emp => emp.id === 'EMP003');
                    if (target) {
                        target.active = !target.active;
                        render();
                    }
                });

                render();
            </script>
        </body>
        </html>
    `);


    // Step 3: Execute concurrent and sequential scenarios.

    await test.step('SC_001 - Concurrent dashboard metric reads', async () => {
        const [totalText, activeText, inactiveText, payrollText] = await Promise.all([
            page.locator('#totalEmployees').textContent(),
            page.locator('#activeCount').textContent(),
            page.locator('#inactiveCount').textContent(),
            page.locator('#totalPayroll').textContent()
        ]);

        expect(totalText.trim()).toBe('5');
        expect(activeText.trim()).toBe('3');
        expect(inactiveText.trim()).toBe('2');
        expect(payrollText.trim()).toBe('230000');

        executionResults.push({ scenario: 'SC_001', method: 'Promise.all (reads)', result: 'PASS' });
    });

    await test.step('SC_002 - Concurrent visibility checks', async () => {
        const locators = [
            page.locator('#pageHeading'),
            page.locator('#totalEmployees'),
            page.locator('#toggleEMP003'),
            page.locator('#employeeTable')
        ];

        await Promise.all(locators.map(locator => expect(locator).toBeVisible()));
        executionResults.push({ scenario: 'SC_002', method: 'Promise.all (asserts)', result: 'PASS' });
    });

    await test.step('SC_003 - Parallel column extraction & sync validation', async () => {
        const rows = page.locator('#employeeTable tbody tr');
        const [ids, names, salaryTexts] = await Promise.all([
            rows.locator('td:nth-child(1)').allTextContents(),
            rows.locator('td:nth-child(2)').allTextContents(),
            rows.locator('td:nth-child(4)').allTextContents()
        ]);

        const salaries = salaryTexts.map(val => Number(val.trim()));
        expect(ids.map(v => v.trim())).toEqual(['EMP001', 'EMP002', 'EMP003', 'EMP004', 'EMP005']);
        expect(names.map(v => v.trim())).toEqual(['Robert', 'Sarah', 'David', 'James', 'Emily']);
        expect(salaries.every(s => Number.isFinite(s) && s > 0)).toBe(true);
        expect(salaries.reduce((sum, s) => sum + s, 0)).toBe(230000);

        executionResults.push({ scenario: 'SC_003', method: 'Promise.all + every/reduce', result: 'PASS' });
    });

    await test.step('SC_004 - Promise.allSettled for mixed outcomes', async () => {
        const settled = await Promise.allSettled([
            page.locator('#pageHeading').textContent(),
            Promise.reject(new Error('Simulated optional endpoint failure')),
            page.locator('#totalPayroll').textContent()
        ]);

        expect(settled[0].status).toBe('fulfilled');
        expect(settled[1].status).toBe('rejected');
        expect(settled[2].status).toBe('fulfilled');
        expect(settled[0].value.trim()).toBe('Async Employee Dashboard');
        expect(settled[2].value.trim()).toBe('230000');

        executionResults.push({ scenario: 'SC_004', method: 'Promise.allSettled', result: 'PASS' });
    });

    await test.step('SC_005 - Sequential action then concurrent re-read', async () => {
        await page.locator('#toggleEMP003').click();

        const [activeText, inactiveText, emp3Status] = await Promise.all([
            page.locator('#activeCount').textContent(),
            page.locator('#inactiveCount').textContent(),
            page.locator('#employeeTable tbody tr').nth(2).locator('td:nth-child(5)').textContent()
        ]);

        expect(activeText.trim()).toBe('4');
        expect(inactiveText.trim()).toBe('1');
        expect(emp3Status.trim()).toBe('Active');

        executionResults.push({ scenario: 'SC_005', method: 'Sequential + Promise.all', result: 'PASS' });
    });


    expect(executionResults.length).toBe(5);
    console.table(executionResults);
    console.log('ARR_012 - PASSED');
});


// ==========================================
// ARR_013 - Integrated employee workflow
// ==========================================

test('ARR_013 - Integrated employee workflow using method chaining', async ({ page }) => {

    console.log('\nARR_013 - Execution Started');


    // Step 1: Define baseline dataset.

    const baselineEmployees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV', salary: 50000, active: true },
        { id: 'EMP002', name: 'Sarah', department: 'QA', salary: 40000, active: true },
        { id: 'EMP003', name: 'David', department: 'HR', salary: 45000, active: false },
        { id: 'EMP004', name: 'James', department: 'DEV', salary: 60000, active: true },
        { id: 'EMP005', name: 'Emily', department: 'QA', salary: 35000, active: false },
        { id: 'EMP006', name: 'Michael', department: 'FIN', salary: 70000, active: true }
    ];

    const expectedEmployees = structuredClone(baselineEmployees);
    const executionResults = [];


    // Step 2: Load integrated Employee Management app.

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Integrated Employee Workflow</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
                .container { max-width: 1050px; margin: auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
                .actions { display: flex; gap: 12px; margin: 20px 0; flex-wrap: wrap; }
                button { padding: 10px 16px; background: #2563eb; color: white; border: none; border-radius: 5px; cursor: pointer; }
                #deleteEMP003 { background: #dc2626; }
                .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin-bottom: 20px; }
                .card { background: #eff6ff; padding: 14px; border-radius: 8px; }
                .card strong { display: block; font-size: 20px; margin-top: 6px; color: #1e40af; }
                table { width: 100%; border-collapse: collapse; }
                th { background: #2563eb; color: white; text-align: left; padding: 12px; }
                td { padding: 12px; border-bottom: 1px solid #ddd; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Integrated Employee Workflow</h1>

                <div class="actions">
                    <button id="addEMP007" type="button">Register EMP007</button>
                    <button id="applyRaise" type="button">Apply 10% Raise (Active >= 50k)</button>
                    <button id="deleteEMP003" type="button">Delete EMP003</button>
                </div>

                <div class="grid">
                    <div class="card">Total Employees <strong id="totalEmployees">0</strong></div>
                    <div class="card">Active Count <strong id="activeCount">0</strong></div>
                    <div class="card">Total Payroll <strong id="totalPayroll">0</strong></div>
                    <div class="card">Active Payroll <strong id="activePayroll">0</strong></div>
                </div>

                <table id="employeeTable">
                    <thead>
                        <tr><th>ID</th><th>Name</th><th>Department</th><th>Salary</th><th>Status</th></tr>
                    </thead>
                    <tbody id="employeeRows"></tbody>
                </table>
            </div>

            <script>
                let records = ${JSON.stringify(baselineEmployees)};

                function render() {
                    const tbody = document.getElementById('employeeRows');
                    tbody.replaceChildren();

                    let activeCount = 0;
                    let totalPayroll = 0;
                    let activePayroll = 0;

                    for (const emp of records) {
                        const row = document.createElement('tr');
                        [emp.id, emp.name, emp.department, emp.salary, emp.active ? 'Active' : 'Inactive']
                            .forEach(val => {
                                const td = document.createElement('td');
                                td.textContent = String(val);
                                row.appendChild(td);
                            });
                        tbody.appendChild(row);
                        totalPayroll += emp.salary;
                        if (emp.active) {
                            activeCount++;
                            activePayroll += emp.salary;
                        }
                    }

                    document.getElementById('totalEmployees').textContent = records.length;
                    document.getElementById('activeCount').textContent = activeCount;
                    document.getElementById('totalPayroll').textContent = totalPayroll;
                    document.getElementById('activePayroll').textContent = activePayroll;
                }

                document.getElementById('addEMP007').addEventListener('click', () => {
                    if (!records.some(emp => emp.id === 'EMP007')) {
                        records.push({ id: 'EMP007', name: 'Jessica', department: 'HR', salary: 55000, active: true });
                        render();
                    }
                });

                document.getElementById('applyRaise').addEventListener('click', () => {
                    records = records.map(emp =>
                        emp.active && emp.salary >= 50000
                            ? { ...emp, salary: Math.round(emp.salary * 1.10) }
                            : emp
                    );
                    render();
                });

                document.getElementById('deleteEMP003').addEventListener('click', () => {
                    const idx = records.findIndex(emp => emp.id === 'EMP003');
                    if (idx !== -1) {
                        records.splice(idx, 1);
                        render();
                    }
                });

                render();
            </script>
        </body>
        </html>
    `);


    // Step 3: Helpers.

    const rows = page.locator('#employeeTable tbody tr');

    async function getActualEmployees() {
        const data = await rows.evaluateAll(elements =>
            elements.map(row => Array.from(row.querySelectorAll('td'), td => td.textContent.trim()))
        );
        return data.map(([id, name, department, salary, status]) => ({
            id,
            name,
            department,
            salary: Number(salary),
            active: status === 'Active'
        }));
    }


    // Step 4: Execute integrated scenarios.

    await test.step('SC_001 - Verify baseline table', async () => {
        expect(await getActualEmployees()).toEqual(expectedEmployees);
        await expect(page.locator('#totalPayroll')).toHaveText('300000');
        executionResults.push({ scenario: 'SC_001', result: 'PASS' });
    });

    await test.step('SC_002 - Register EMP007 (Jessica)', async () => {
        await page.locator('#addEMP007').click();
        expectedEmployees.push({
            id: 'EMP007',
            name: 'Jessica',
            department: 'HR',
            salary: 55000,
            active: true
        });
        await expect(rows).toHaveCount(7);
        expect(await getActualEmployees()).toEqual(expectedEmployees);
        executionResults.push({ scenario: 'SC_002', result: 'PASS' });
    });

    await test.step('SC_003 - Apply 10% raise via map()', async () => {
        await page.locator('#applyRaise').click();

        const raised = expectedEmployees.map(emp =>
            emp.active && emp.salary >= 50000
                ? { ...emp, salary: Math.round(emp.salary * 1.10) }
                : emp
        );
        expectedEmployees.length = 0;
        expectedEmployees.push(...raised);

        expect(await getActualEmployees()).toEqual(expectedEmployees);
        executionResults.push({ scenario: 'SC_003', result: 'PASS' });
    });

    await test.step('SC_004 - Delete inactive EMP003 (David)', async () => {
        await page.locator('#deleteEMP003').click();

        const idx = expectedEmployees.findIndex(emp => emp.id === 'EMP003');
        expect(idx).not.toBe(-1);
        expectedEmployees.splice(idx, 1);

        await expect(rows).toHaveCount(6);
        expect(await getActualEmployees()).toEqual(expectedEmployees);
        executionResults.push({ scenario: 'SC_004', result: 'PASS' });
    });

    await test.step('SC_005 - Chained pipeline & concurrent dashboard validation', async () => {
        const actual = await getActualEmployees();

        // Chained analytics pipeline: filter -> toSorted -> slice -> map
        const topTwoActiveIds = actual
            .filter(emp => emp.active)
            .toSorted((a, b) => b.salary - a.salary)
            .slice(0, 2)
            .map(emp => emp.id);

        expect(topTwoActiveIds).toEqual(['EMP006', 'EMP004']);
        expect(new Set(actual.map(emp => emp.id)).size).toBe(6);

        const expectedTotalPayroll = actual.reduce((sum, emp) => sum + emp.salary, 0);
        const expectedActivePayroll = actual
            .filter(emp => emp.active)
            .reduce((sum, emp) => sum + emp.salary, 0);
        const expectedActiveCount = actual.filter(emp => emp.active).length;

        const [totalText, activeText, totalPayText, activePayText] = await Promise.all([
            page.locator('#totalEmployees').textContent(),
            page.locator('#activeCount').textContent(),
            page.locator('#totalPayroll').textContent(),
            page.locator('#activePayroll').textContent()
        ]);

        expect(totalText.trim()).toBe('6');
        expect(activeText.trim()).toBe(String(expectedActiveCount));
        expect(totalPayText.trim()).toBe(String(expectedTotalPayroll));
        expect(activePayText.trim()).toBe(String(expectedActivePayroll));

        console.log('Top 2 Active Earners:', topTwoActiveIds);
        console.log('Final Total Payroll:', expectedTotalPayroll);
        console.log('Final Active Payroll:', expectedActivePayroll);
        executionResults.push({ scenario: 'SC_005', result: 'PASS' });
    });


    expect(executionResults.length).toBe(5);
    console.table(executionResults);
    console.log('ARR_013 - PASSED');
});


// ==========================================
// LESSON 27.19 - DATA-DRIVEN TEST EXECUTION
// ==========================================

const registrationTestCases = [
    {
        id: 'DDT_001',
        name: 'Robert',
        department: 'DEV',
        salary: '50000',
        expectedMessage: 'Employee registered: Robert'
    },
    {
        id: 'DDT_002',
        name: 'Sarah',
        department: 'QA',
        salary: '40000',
        expectedMessage: 'Employee registered: Sarah'
    },
    {
        id: 'DDT_003',
        name: '   ',
        department: 'HR',
        salary: '45000',
        expectedMessage: 'Name is required'
    },
    {
        id: 'DDT_004',
        name: 'David',
        department: 'FIN',
        salary: '-5000',
        expectedMessage: 'Salary must be positive'
    },
    {
        id: 'DDT_005',
        name: 'Jessica',
        department: 'DEV',
        salary: '0',
        expectedMessage: 'Salary must be positive'
    }
];

for (const data of registrationTestCases) {
    test(`${data.id} - Data-driven registration (${data.department}, salary: ${data.salary})`, async ({ page }) => {

        await page.setContent(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Data-Driven Registration</title>
                <style>
                    body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
                    .card { max-width: 480px; margin: auto; background: white; padding: 24px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
                    input, select, button { width: 100%; padding: 10px; margin: 8px 0; box-sizing: border-box; }
                    button { background: #2563eb; color: white; border: none; border-radius: 5px; cursor: pointer; }
                    #message { font-weight: bold; margin-top: 12px; }
                </style>
            </head>
            <body>
                <div class="card">
                    <h2>Employee Registration</h2>
                    <form id="ddtForm">
                        <input id="empName" placeholder="Employee Name" />
                        <select id="empDept">
                            <option value="DEV">DEV</option>
                            <option value="QA">QA</option>
                            <option value="HR">HR</option>
                            <option value="FIN">FIN</option>
                        </select>
                        <input id="empSalary" type="number" placeholder="Salary" />
                        <button id="submitBtn" type="submit">Submit</button>
                    </form>
                    <p id="message"></p>
                </div>

                <script>
                    document.getElementById('ddtForm').addEventListener('submit', event => {
                        event.preventDefault();
                        const name = document.getElementById('empName').value.trim();
                        const salary = Number(document.getElementById('empSalary').value);
                        const msg = document.getElementById('message');

                        if (!name) {
                            msg.textContent = 'Name is required';
                            return;
                        }
                        if (!Number.isFinite(salary) || salary <= 0) {
                            msg.textContent = 'Salary must be positive';
                            return;
                        }

                        msg.textContent = 'Employee registered: ' + name;
                    });
                </script>
            </body>
            </html>
        `);

        await page.locator('#empName').fill(data.name);
        await page.locator('#empDept').selectOption(data.department);
        await page.locator('#empSalary').fill(data.salary);
        await page.locator('#submitBtn').click();

        await expect(page.locator('#message')).toHaveText(data.expectedMessage);
        console.log(`${data.id} - PASSED (${data.expectedMessage})`);
    });
}