
const { test, expect } = require('@playwright/test');


// LESSON 25.10.1 - Employee Table Validation

test('LOOP_001 - Verify employee table using for loops', async ({ page }) => {

    test.setTimeout(240000);


    // APPLICATION SETUP

    await page.setContent(`

        <!DOCTYPE html>

        <html>

        <head>

            <title>Employee Management System</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f4f6f9;
                    padding: 30px;
                    color: #243247;
                }

                .container {
                    max-width: 1100px;
                    margin: auto;
                    background: white;
                    padding: 25px;
                    border-radius: 10px;
                }

                h1 {
                    color: #17365d;
                }

                .controls {
                    display: flex;
                    gap: 12px;
                    align-items: center;
                    margin: 20px 0;
                    flex-wrap: wrap;
                }

                select, button {
                    padding: 10px;
                    border-radius: 5px;
                    border: 1px solid #b9c5d3;
                }

                button {
                    background: #245a91;
                    color: white;
                    cursor: pointer;
                }

                .summary {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 12px;
                    margin-bottom: 20px;
                }

                .summary-card {
                    padding: 15px;
                    background: #eef3f9;
                    border-radius: 6px;
                }

                .summary-card strong {
                    display: block;
                    font-size: 23px;
                    margin-top: 8px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th {
                    background: #17365d;
                    color: white;
                    padding: 12px;
                    text-align: left;
                }

                td {
                    padding: 12px;
                    border-bottom: 1px solid #ddd;
                }

                .active {
                    color: #16803b;
                    font-weight: bold;
                }

                .inactive {
                    color: #b42318;
                    font-weight: bold;
                }

                #noRecords {
                    padding: 20px;
                    text-align: center;
                    color: #666;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Management System</h1>

                <div class="controls">

                    <label for="department">
                        Department
                    </label>

                    <select id="department">

                        <option value="All">All</option>

                        <option value="HR">HR</option>

                        <option value="QA">QA</option>

                        <option value="Development">
                            Development
                        </option>

                        <option value="Finance">
                            Finance
                        </option>

                        <option value="IT">IT</option>

                    </select>


                    <button id="sortAscending">
                        Sort Salary Ascending
                    </button>


                    <button id="sortDescending">
                        Sort Salary Descending
                    </button>


                    <button id="reset">
                        Reset Application
                    </button>

                </div>


                <div class="summary">

                    <div class="summary-card">

                        Total Employees

                        <strong id="totalEmployees">0</strong>

                    </div>

                    <div class="summary-card">

                        Active Employees

                        <strong id="activeEmployees">0</strong>

                    </div>

                    <div class="summary-card">

                        Inactive Employees

                        <strong id="inactiveEmployees">0</strong>

                    </div>

                    <div class="summary-card">

                        Total Payroll

                        <strong id="totalPayroll">0</strong>

                    </div>

                    <div class="summary-card">

                        Total Leave Balance

                        <strong id="totalLeaveBalance">0</strong>

                    </div>

                    <div class="summary-card">

                        Zero Leave Balance

                        <strong id="zeroLeaveBalance">0</strong>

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

                    <tbody id="employeeRows"></tbody>

                </table>


                <div id="noRecords" hidden>

                    No Employees Found

                </div>

            </div>


            <script>

                const employees = [

                    {
                        id: 'EMP001',
                        name: 'Robert James',
                        department: 'Development',
                        salary: 50000,
                        balance: 12,
                        active: true
                    },

                    {
                        id: 'EMP002',
                        name: 'Sarah Wilson',
                        department: 'QA',
                        salary: 40000,
                        balance: 0,
                        active: true
                    },

                    {
                        id: 'EMP003',
                        name: 'David Smith',
                        department: 'HR',
                        salary: 45000,
                        balance: 8,
                        active: false
                    },

                    {
                        id: 'EMP004',
                        name: 'James Martin',
                        department: 'Development',
                        salary: 60000,
                        balance: 5,
                        active: true
                    },

                    {
                        id: 'EMP005',
                        name: 'Emily Brown',
                        department: 'QA',
                        salary: 35000,
                        balance: 10,
                        active: false
                    },

                    {
                        id: 'EMP006',
                        name: 'Michael Johnson',
                        department: 'Finance',
                        salary: 70000,
                        balance: 15,
                        active: true
                    }

                ];


                let sortOrder = 'original';


                function renderEmployees() {

                    const selectedDepartment =
                        document.getElementById('department').value;


                    let records = employees.filter(employee =>

                        selectedDepartment === 'All' ||

                        employee.department === selectedDepartment

                    );


                    if (sortOrder === 'ascending') {

                        records.sort((a, b) =>
                            a.salary - b.salary
                        );

                    } else if (sortOrder === 'descending') {

                        records.sort((a, b) =>
                            b.salary - a.salary
                        );

                    }


                    const tbody =
                        document.getElementById('employeeRows');

                    tbody.replaceChildren();


                    records.forEach(employee => {

                        const row =
                            document.createElement('tr');


                        const values = [

                            employee.id,

                            employee.name,

                            employee.department,

                            employee.salary,

                            employee.balance,

                            employee.active
                                ? 'Active'
                                : 'Inactive'

                        ];


                        values.forEach((value, index) => {

                            const cell =
                                document.createElement('td');

                            cell.textContent = value;


                            if (index === 5) {

                                cell.className =
                                    employee.active
                                        ? 'active'
                                        : 'inactive';

                            }

                            row.appendChild(cell);

                        });


                        tbody.appendChild(row);

                    });


                    const totalPayroll = records.reduce(

                        (sum, employee) =>
                            sum + employee.salary,

                        0

                    );


                    const totalLeaveBalance = records.reduce(

                        (sum, employee) =>
                            sum + employee.balance,

                        0

                    );


                    document.getElementById(
                        'totalEmployees'
                    ).textContent = records.length;


                    document.getElementById(
                        'activeEmployees'
                    ).textContent = records.filter(

                        employee => employee.active

                    ).length;


                    document.getElementById(
                        'inactiveEmployees'
                    ).textContent = records.filter(

                        employee => !employee.active

                    ).length;


                    document.getElementById(
                        'totalPayroll'
                    ).textContent = totalPayroll;


                    document.getElementById(
                        'totalLeaveBalance'
                    ).textContent = totalLeaveBalance;


                    document.getElementById(
                        'zeroLeaveBalance'
                    ).textContent = records.filter(

                        employee => employee.balance === 0

                    ).length;


                    document.getElementById(
                        'noRecords'
                    ).hidden = records.length !== 0;

                }


                document.getElementById(
                    'department'
                ).addEventListener(
                    'change',
                    renderEmployees
                );


                document.getElementById(
                    'sortAscending'
                ).addEventListener('click', () => {

                    sortOrder = 'ascending';

                    renderEmployees();

                });


                document.getElementById(
                    'sortDescending'
                ).addEventListener('click', () => {

                    sortOrder = 'descending';

                    renderEmployees();

                });


                document.getElementById(
                    'reset'
                ).addEventListener('click', () => {

                    sortOrder = 'original';

                    document.getElementById(
                        'department'
                    ).value = 'All';

                    renderEmployees();

                });


                renderEmployees();

            </script>

        </body>

        </html>

    `);


    console.log('==============================');
    console.log('EMPLOYEE MANAGEMENT PAGE LOADED');
    console.log('==============================');


    // INDEPENDENT EXPECTED TEST DATA

    const expectedHeaders = [

        'Employee ID',

        'Employee Name',

        'Department',

        'Salary',

        'Leave Balance',

        'Status'

    ];


    const expectedEmployees = [

        ['EMP001', 'Robert James', 'Development', '50000', '12', 'Active'],

        ['EMP002', 'Sarah Wilson', 'QA', '40000', '0', 'Active'],

        ['EMP003', 'David Smith', 'HR', '45000', '8', 'Inactive'],

        ['EMP004', 'James Martin', 'Development', '60000', '5', 'Active'],

        ['EMP005', 'Emily Brown', 'QA', '35000', '10', 'Inactive'],

        ['EMP006', 'Michael Johnson', 'Finance', '70000', '15', 'Active']

    ];


    const rows = page.locator('#employeeTable tbody tr');

    const headers = page.locator('#employeeTable thead th');


    let validatedScenarios = 0;

    let validatedHeaders = 0;

    let validatedRows = 0;

    let validatedCells = 0;


    // FOR_001 - Verify application heading

    await test.step('FOR_001 - Verify application heading', async () => {

        await expect(

            page.getByRole('heading', {
                name: 'Employee Management System'
            })

        ).toBeVisible();


        await expect(
            page.locator('#employeeTable')
        ).toBeVisible();


        validatedScenarios++;

        console.log('FOR_001 - PASS');

    });


    // FOR_002 - Verify table headers

    await test.step('FOR_002 - Verify table headers', async () => {

        await expect(headers).toHaveCount(
            expectedHeaders.length
        );


        for (
            let i = 0;
            i < expectedHeaders.length;
            i++
        ) {

            await expect(
                headers.nth(i)
            ).toHaveText(expectedHeaders[i]);


            console.log(
                'Header:', i + 1,
                '| Value:', await headers.nth(i).innerText(),
                '| Result: PASS'
            );


            validatedHeaders++;

        }


        expect(validatedHeaders).toBe(6);

        validatedScenarios++;

        console.log('FOR_002 - PASS');

    });


    // FOR_003 - Verify row count

    await test.step('FOR_003 - Verify employee row count', async () => {

        await expect(rows).toHaveCount(6);


        const actualRowCount = await rows.count();


        expect(actualRowCount).toBe(
            expectedEmployees.length
        );


        console.log('Expected Rows:', expectedEmployees.length);

        console.log('Actual Rows:', actualRowCount);


        validatedScenarios++;

        console.log('FOR_003 - PASS');

    });


    // FOR_004 - Verify every table cell

    await test.step('FOR_004 - Verify employee table cells', async () => {

        for (
            let rowIndex = 0;
            rowIndex < expectedEmployees.length;
            rowIndex++
        ) {

            const row = rows.nth(rowIndex);

            const cells = row.locator('td');


            await expect(cells).toHaveCount(6);


            console.log('==============================');

            console.log('Validating Row:', rowIndex + 1);


            for (
                let columnIndex = 0;
                columnIndex < expectedHeaders.length;
                columnIndex++
            ) {

                const expected =
                    expectedEmployees[rowIndex][columnIndex];


                const cell = cells.nth(columnIndex);


                await expect(cell).toHaveText(expected);


                const actual = await cell.innerText();


                expect(actual).toBe(expected);


                console.log(
                    'Column:', expectedHeaders[columnIndex],
                    '| Expected:', expected,
                    '| Actual:', actual,
                    '| PASS'
                );


                validatedCells++;

            }


            validatedRows++;

        }


        expect(validatedRows).toBe(6);

        expect(validatedCells).toBe(36);


        validatedScenarios++;

        console.log('FOR_004 - PASS');

    });


    // FOR_005 - Verify unique employee IDs

    await test.step('FOR_005 - Verify unique employee IDs', async () => {

        const employeeIds = [];

        const rowCount = await rows.count();


        for (let i = 0; i < rowCount; i++) {

            const employeeId = await rows.nth(i)

                .locator('td')

                .nth(0)

                .innerText();


            employeeIds.push(employeeId);

            console.log('Employee ID:', employeeId);

        }


        const uniqueIds = new Set(employeeIds);


        expect(employeeIds.length).toBe(6);

        expect(uniqueIds.size).toBe(6);


        expect(employeeIds).toEqual([

            'EMP001',

            'EMP002',

            'EMP003',

            'EMP004',

            'EMP005',

            'EMP006'

        ]);


        console.log('Total IDs:', employeeIds.length);

        console.log('Unique IDs:', uniqueIds.size);

        console.log(
            'Duplicate IDs:',
            employeeIds.length - uniqueIds.size
        );


        validatedScenarios++;

        console.log('FOR_005 - PASS');

    });


    // FOR_006 - Verify employee statuses

    await test.step('FOR_006 - Verify employee status counts', async () => {

        let activeCount = 0;

        let inactiveCount = 0;


        const rowCount = await rows.count();


        for (let i = 0; i < rowCount; i++) {

            const statusCell = rows.nth(i)

                .locator('td')

                .nth(5);


            const status = await statusCell.innerText();


            if (status === 'Active') {

                activeCount++;

                await expect(statusCell).toHaveClass('active');

            } else if (status === 'Inactive') {

                inactiveCount++;

                await expect(statusCell).toHaveClass('inactive');

            } else {

                throw new Error(
                    'Unexpected employee status: ' + status
                );

            }


            console.log(
                'Row:', i + 1,
                '| Status:', status
            );

        }


        expect(activeCount).toBe(4);

        expect(inactiveCount).toBe(2);


        expect(
            activeCount + inactiveCount
        ).toBe(6);


        await expect(
            page.locator('#activeEmployees')
        ).toHaveText('4');


        await expect(
            page.locator('#inactiveEmployees')
        ).toHaveText('2');


        console.log('Active Employees:', activeCount);

        console.log('Inactive Employees:', inactiveCount);


        validatedScenarios++;

        console.log('FOR_006 - PASS');

    });


    // FOR_007 - Verify employee payroll

    await test.step('FOR_007 - Verify employee payroll', async () => {

        let totalPayroll = 0;

        let activePayroll = 0;

        let inactivePayroll = 0;


        const rowCount = await rows.count();


        for (let i = 0; i < rowCount; i++) {

            const cells = rows.nth(i).locator('td');


            const salaryText =
                await cells.nth(3).innerText();


            const status =
                await cells.nth(5).innerText();


            expect(salaryText.trim()).not.toBe('');


            const salary = Number(salaryText);


            expect(Number.isFinite(salary)).toBe(true);

            expect(salary).toBeGreaterThan(0);


            totalPayroll += salary;


            if (status === 'Active') {

                activePayroll += salary;

            } else if (status === 'Inactive') {

                inactivePayroll += salary;

            } else {

                throw new Error('Unexpected status: ' + status);

            }


            console.log(
                'Row:', i + 1,
                '| Salary:', salary,
                '| Running Total:', totalPayroll
            );

        }


        expect(totalPayroll).toBe(300000);

        expect(activePayroll).toBe(220000);

        expect(inactivePayroll).toBe(80000);


        const averageSalary = totalPayroll / rowCount;


        expect(averageSalary).toBe(50000);


        await expect(
            page.locator('#totalPayroll')
        ).toHaveText('300000');


        console.log('Total Payroll:', totalPayroll);

        console.log('Active Payroll:', activePayroll);

        console.log('Inactive Payroll:', inactivePayroll);

        console.log('Average Salary:', averageSalary);


        validatedScenarios++;

        console.log('FOR_007 - PASS');

    });


    // FOR_008 - Verify leave balances

    await test.step('FOR_008 - Verify leave balances', async () => {

        let totalLeaveBalance = 0;

        let zeroBalanceEmployees = 0;


        const rowCount = await rows.count();


        for (let i = 0; i < rowCount; i++) {

            const balanceText = await rows.nth(i)

                .locator('td')

                .nth(4)

                .innerText();


            expect(balanceText.trim()).not.toBe('');


            const balance = Number(balanceText);


            expect(Number.isInteger(balance)).toBe(true);

            expect(balance).toBeGreaterThanOrEqual(0);


            totalLeaveBalance += balance;


            if (balance === 0) {

                zeroBalanceEmployees++;

            }


            console.log(
                'Employee Row:', i + 1,
                '| Leave Balance:', balance
            );

        }


        expect(totalLeaveBalance).toBe(50);

        expect(zeroBalanceEmployees).toBe(1);


        await expect(
            page.locator('#totalLeaveBalance')
        ).toHaveText('50');


        await expect(
            page.locator('#zeroLeaveBalance')
        ).toHaveText('1');


        console.log('Total Leave Balance:', totalLeaveBalance);

        console.log('Zero Balance Employees:', zeroBalanceEmployees);


        validatedScenarios++;

        console.log('FOR_008 - PASS');

    });


    // FOR_009 - Verify department options

    await test.step('FOR_009 - Verify dropdown options', async () => {

        const expectedOptions = [

            'All',

            'HR',

            'QA',

            'Development',

            'Finance',

            'IT'

        ];


        const options = page.locator('#department option');


        await expect(options).toHaveCount(
            expectedOptions.length
        );


        for (
            let i = 0;
            i < expectedOptions.length;
            i++
        ) {

            await expect(
                options.nth(i)
            ).toHaveText(expectedOptions[i]);


            await expect(
                options.nth(i)
            ).toHaveAttribute(
                'value',
                expectedOptions[i]
            );


            console.log(
                'Option:', i + 1,
                '| Value:', expectedOptions[i],
                '| PASS'
            );

        }


        validatedScenarios++;

        console.log('FOR_009 - PASS');

    });


    // Reusable table-reading helper

    async function getTableData() {

        const tableData = [];

        const rowCount = await rows.count();


        for (let i = 0; i < rowCount; i++) {

            const cells = rows.nth(i).locator('td');

            const cellCount = await cells.count();

            const rowData = [];


            expect(cellCount).toBe(6);


            for (let j = 0; j < cellCount; j++) {

                const value = await cells.nth(j).innerText();

                rowData.push(value);

            }


            tableData.push(rowData);

        }


        return tableData;

    }


    // FOR_010 - Verify ascending salary sorting

    await test.step('FOR_010 - Verify ascending salary sorting', async () => {

        await page.getByRole('button', {

            name: 'Sort Salary Ascending',

            exact: true

        }).click();


        await expect(rows).toHaveCount(6);


        const actualTable = await getTableData();


        const expectedIndexes = [4, 1, 2, 0, 3, 5];


        const expectedSortedTable = [];


        for (let i = 0; i < expectedIndexes.length; i++) {

            expectedSortedTable.push(
                expectedEmployees[expectedIndexes[i]]
            );

        }


        expect(actualTable).toEqual(expectedSortedTable);


        const actualSalaries = [];


        for (let i = 0; i < actualTable.length; i++) {

            actualSalaries.push(
                Number(actualTable[i][3])
            );

        }


        for (let i = 1; i < actualSalaries.length; i++) {

            expect(actualSalaries[i])
                .toBeGreaterThanOrEqual(
                    actualSalaries[i - 1]
                );

        }


        expect(actualSalaries).toEqual([

            35000,

            40000,

            45000,

            50000,

            60000,

            70000

        ]);


        console.log('Ascending Salaries:', actualSalaries);

        console.log('Employee Data Integrity: PASS');


        validatedScenarios++;

        console.log('FOR_010 - PASS');

    });


    // FOR_011 - Verify descending salary sorting

    await test.step('FOR_011 - Verify descending salary sorting', async () => {

        await page.getByRole('button', {

            name: 'Sort Salary Descending',

            exact: true

        }).click();


        await expect(rows).toHaveCount(6);


        const actualTable = await getTableData();


        const expectedIndexes = [5, 3, 0, 2, 1, 4];


        const expectedSortedTable = [];


        for (let i = 0; i < expectedIndexes.length; i++) {

            expectedSortedTable.push(
                expectedEmployees[expectedIndexes[i]]
            );

        }


        expect(actualTable).toEqual(expectedSortedTable);


        const actualSalaries = [];


        for (let i = 0; i < actualTable.length; i++) {

            actualSalaries.push(
                Number(actualTable[i][3])
            );

        }


        for (let i = 1; i < actualSalaries.length; i++) {

            expect(actualSalaries[i])
                .toBeLessThanOrEqual(
                    actualSalaries[i - 1]
                );

        }


        expect(actualSalaries).toEqual([

            70000,

            60000,

            50000,

            45000,

            40000,

            35000

        ]);


        console.log('Descending Salaries:', actualSalaries);

        console.log('Employee Data Integrity: PASS');


        validatedScenarios++;

        console.log('FOR_011 - PASS');

    });


    // FOR_012 - Verify department-wise filtering

    let validatedFilters = 0;

    let filteredRecordsVerified = 0;


    await test.step('FOR_012 - Verify department filtering', async () => {

        await page.getByRole('button', {

            name: 'Reset Application',

            exact: true

        }).click();


        const filterScenarios = [

            {
                department: 'HR',
                count: 1,
                ids: ['EMP003'],
                payroll: 45000,
                active: 0,
                inactive: 1,
                balance: 8,
                zeroBalance: 0
            },

            {
                department: 'QA',
                count: 2,
                ids: ['EMP002', 'EMP005'],
                payroll: 75000,
                active: 1,
                inactive: 1,
                balance: 10,
                zeroBalance: 1
            },

            {
                department: 'Development',
                count: 2,
                ids: ['EMP001', 'EMP004'],
                payroll: 110000,
                active: 2,
                inactive: 0,
                balance: 17,
                zeroBalance: 0
            },

            {
                department: 'Finance',
                count: 1,
                ids: ['EMP006'],
                payroll: 70000,
                active: 1,
                inactive: 0,
                balance: 15,
                zeroBalance: 0
            },

            {
                department: 'All',
                count: 6,
                ids: [
                    'EMP001',
                    'EMP002',
                    'EMP003',
                    'EMP004',
                    'EMP005',
                    'EMP006'
                ],
                payroll: 300000,
                active: 4,
                inactive: 2,
                balance: 50,
                zeroBalance: 1
            }

        ];


        for (
            let i = 0;
            i < filterScenarios.length;
            i++
        ) {

            const scenario = filterScenarios[i];


            await page.locator('#department')
                .selectOption(scenario.department);


            await expect(rows).toHaveCount(scenario.count);


            await expect(
                page.locator('#noRecords')
            ).toBeHidden();


            const actualTable = await getTableData();


            const expectedFilteredTable = [];


            for (
                let j = 0;
                j < expectedEmployees.length;
                j++
            ) {

                const employee = expectedEmployees[j];


                if (
                    scenario.department === 'All' ||
                    employee[2] === scenario.department
                ) {

                    expectedFilteredTable.push(employee);

                }

            }


            expect(actualTable).toEqual(expectedFilteredTable);


            const actualIds = [];


            for (let j = 0; j < actualTable.length; j++) {

                actualIds.push(actualTable[j][0]);


                if (scenario.department !== 'All') {

                    expect(actualTable[j][2])
                        .toBe(scenario.department);

                }


                filteredRecordsVerified++;

            }


            expect(actualIds).toEqual(scenario.ids);


            await expect(
                page.locator('#totalEmployees')
            ).toHaveText(String(scenario.count));


            await expect(
                page.locator('#totalPayroll')
            ).toHaveText(String(scenario.payroll));


            await expect(
                page.locator('#activeEmployees')
            ).toHaveText(String(scenario.active));


            await expect(
                page.locator('#inactiveEmployees')
            ).toHaveText(String(scenario.inactive));


            await expect(
                page.locator('#totalLeaveBalance')
            ).toHaveText(String(scenario.balance));


            await expect(
                page.locator('#zeroLeaveBalance')
            ).toHaveText(String(scenario.zeroBalance));


            validatedFilters++;


            console.log('==============================');

            console.log('Department:', scenario.department);

            console.log('Expected Records:', scenario.count);

            console.log('Actual Records:', actualTable.length);

            console.log('Employee IDs:', actualIds);

            console.log('Expected Payroll:', scenario.payroll);

            console.log('Filter Validation: PASS');

        }


        expect(validatedFilters).toBe(5);

        expect(filteredRecordsVerified).toBe(12);


        validatedScenarios++;

        console.log('FOR_012 - PASS');

    });


    // FOR_013 - Verify empty results

    await test.step('FOR_013 - Verify empty results', async () => {

        await page.locator('#department').selectOption('IT');


        await expect(rows).toHaveCount(0);


        await expect(
            page.locator('#noRecords')
        ).toBeVisible();


        await expect(
            page.locator('#noRecords')
        ).toHaveText('No Employees Found');


        const summaryIds = [

            'totalEmployees',

            'activeEmployees',

            'inactiveEmployees',

            'totalPayroll',

            'totalLeaveBalance',

            'zeroLeaveBalance'

        ];


        for (
            let i = 0;
            i < summaryIds.length;
            i++
        ) {

            await expect(

                page.locator('#' + summaryIds[i])

            ).toHaveText('0');


            console.log(
                'Empty Summary:',
                summaryIds[i],
                '| Expected: 0 | PASS'
            );

        }


        console.log('Empty Record Count:', await rows.count());

        console.log('Empty State Message: PASS');


        validatedScenarios++;

        console.log('FOR_013 - PASS');

    });


    // FOR_014 - Verify application reset

    await test.step('FOR_014 - Verify application reset', async () => {

        await page.getByRole('button', {

            name: 'Reset Application',

            exact: true

        }).click();


        await expect(
            page.locator('#department')
        ).toHaveValue('All');


        await expect(rows).toHaveCount(6);


        await expect(
            page.locator('#noRecords')
        ).toBeHidden();


        const actualTable = await getTableData();


        expect(actualTable).toEqual(expectedEmployees);


        const expectedSummary = {

            totalEmployees: 6,

            activeEmployees: 4,

            inactiveEmployees: 2,

            totalPayroll: 300000,

            totalLeaveBalance: 50,

            zeroLeaveBalance: 1

        };


        const summaryKeys = Object.keys(expectedSummary);


        for (
            let i = 0;
            i < summaryKeys.length;
            i++
        ) {

            const key = summaryKeys[i];


            await expect(

                page.locator('#' + key)

            ).toHaveText(

                String(expectedSummary[key])

            );


            console.log(
                'Restored Summary:', key,
                '| Value:', expectedSummary[key],
                '| PASS'
            );

        }


        validatedScenarios++;

        console.log('FOR_014 - PASS');

    });


    // FINAL VALIDATION

    expect(validatedScenarios).toBe(14);

    expect(validatedHeaders).toBe(6);

    expect(validatedRows).toBe(6);

    expect(validatedCells).toBe(36);

    expect(validatedFilters).toBe(5);

    expect(filteredRecordsVerified).toBe(12);


    // FINAL EXECUTION SUMMARY

    console.log('==============================');

    console.log('FOR LOOP PLAYWRIGHT VALIDATION SUMMARY');

    console.log('==============================');


    console.log('Total Scenarios: 14');

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Failed Scenarios:', 14 - validatedScenarios);

    console.log('Table Headers Verified:', validatedHeaders);

    console.log('Initial Employee Rows Verified:', validatedRows);

    console.log('Initial Table Cells Verified:', validatedCells);

    console.log('Unique Employee IDs: 6');

    console.log('Duplicate Employee IDs: 0');

    console.log('Active Employees: 4');

    console.log('Inactive Employees: 2');

    console.log('Total Payroll: 300000');

    console.log('Active Payroll: 220000');

    console.log('Inactive Payroll: 80000');

    console.log('Average Salary: 50000');

    console.log('Total Leave Balance: 50');

    console.log('Zero Balance Employees: 1');

    console.log('Dropdown Options Verified: 6');

    console.log('Ascending Sorting: PASS');

    console.log('Descending Sorting: PASS');

    console.log('Department Filters Verified:', validatedFilters);

    console.log('Filtered Records Verified:', filteredRecordsVerified);

    console.log('Empty Results Validation: PASS');

    console.log('Employee Data Integrity: PASS');

    console.log('Application Reset Validation: PASS');


    console.log(
        'Scenario Pass Percentage:',
        validatedScenarios / 14 * 100 + '%'
    );


    console.log('==============================');

    console.log('LOOP_001 - PASSED');

    console.log('==============================');

});



// LESSON 25.10.2 - Dynamic Pagination Using while Loop

test('LOOP_002 - Verify dynamic pagination using while loops', async ({ page }) => {

    test.setTimeout(300000);


    // APPLICATION SETUP

    await page.setContent(`

        <!DOCTYPE html>

        <html>

        <head>

            <title>Employee Records Management</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f4f6f9;
                    padding: 30px;
                    color: #243247;
                }

                .container {
                    max-width: 1050px;
                    margin: auto;
                    background: white;
                    padding: 25px;
                    border-radius: 10px;
                }

                h1 {
                    color: #17365d;
                }

                .summary {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 12px;
                    margin: 20px 0;
                }

                .summary-card {
                    background: #eef3f9;
                    padding: 15px;
                    border-radius: 6px;
                }

                .summary-card strong {
                    display: block;
                    font-size: 24px;
                    margin-top: 8px;
                }

                .controls, .pagination {
                    display: flex;
                    gap: 12px;
                    align-items: center;
                    flex-wrap: wrap;
                    margin: 20px 0;
                }

                button, select {
                    padding: 10px 15px;
                    border: 1px solid #b9c5d3;
                    border-radius: 5px;
                }

                button {
                    background: #245a91;
                    color: white;
                    cursor: pointer;
                }

                button:disabled {
                    background: #dce2e9;
                    color: #777;
                    cursor: not-allowed;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th {
                    background: #17365d;
                    color: white;
                    padding: 12px;
                    text-align: left;
                }

                td {
                    padding: 10px;
                    border-bottom: 1px solid #ddd;
                }

                #recordRange {
                    color: #526175;
                    margin: 15px 0;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Records Management</h1>

                <div class="summary">

                    <div class="summary-card">

                        Total Records

                        <strong id="totalRecords">0</strong>

                    </div>

                    <div class="summary-card">

                        Total Pages

                        <strong id="totalPages">0</strong>

                    </div>

                    <div class="summary-card">

                        Current Page

                        <strong id="currentPage">0</strong>

                    </div>

                    <div class="summary-card">

                        Page Payroll

                        <strong id="pagePayroll">0</strong>

                    </div>

                </div>


                <div class="controls">

                    <label for="pageSize">
                        Records Per Page
                    </label>

                    <select id="pageSize">

                        <option value="5">5</option>

                        <option value="10" selected>10</option>

                        <option value="20">20</option>

                        <option value="50">50</option>

                    </select>

                    <button id="reset">
                        Reset Application
                    </button>

                </div>


                <table id="employeeTable">

                    <thead>

                        <tr>

                            <th>Employee ID</th>

                            <th>Employee Name</th>

                            <th>Department</th>

                            <th>Salary</th>

                        </tr>

                    </thead>

                    <tbody id="employeeRows"></tbody>

                </table>


                <div id="recordRange"></div>


                <div class="pagination">

                    <button id="first">First</button>

                    <button id="previous">Previous</button>

                    <span id="pageIndicator"></span>

                    <button id="next">Next</button>

                    <button id="last">Last</button>

                </div>

            </div>


            <script>

                const departments = [

                    'HR',

                    'QA',

                    'Development',

                    'Finance',

                    'IT'

                ];


                const employees = [];


                // Generate 47 simulated employee records

                for (let i = 0; i < 47; i++) {

                    employees.push({

                        id:
                            'EMP' +
                            String(i + 1).padStart(3, '0'),

                        name:
                            'Employee ' +
                            String(i + 1).padStart(3, '0'),

                        department:
                            departments[i % departments.length],

                        salary:
                            30000 + i * 1000

                    });

                }


                let currentPage = 1;

                let pageSize = 10;


                function getTotalPages() {

                    return Math.ceil(
                        employees.length / pageSize
                    );

                }


                function renderPage() {

                    const totalPages = getTotalPages();

                    const startIndex =
                        (currentPage - 1) * pageSize;

                    const endIndex = Math.min(

                        startIndex + pageSize,

                        employees.length

                    );


                    const pageRecords = employees.slice(

                        startIndex,

                        endIndex

                    );


                    const tbody =
                        document.getElementById('employeeRows');

                    tbody.replaceChildren();


                    let pagePayroll = 0;


                    for (const employee of pageRecords) {

                        const row =
                            document.createElement('tr');


                        const values = [

                            employee.id,

                            employee.name,

                            employee.department,

                            employee.salary

                        ];


                        for (const value of values) {

                            const cell =
                                document.createElement('td');

                            cell.textContent = value;

                            row.appendChild(cell);

                        }


                        tbody.appendChild(row);

                        pagePayroll += employee.salary;

                    }


                    document.getElementById(
                        'totalRecords'
                    ).textContent = employees.length;


                    document.getElementById(
                        'totalPages'
                    ).textContent = totalPages;


                    document.getElementById(
                        'currentPage'
                    ).textContent = currentPage;


                    document.getElementById(
                        'pagePayroll'
                    ).textContent = pagePayroll;


                    document.getElementById(
                        'pageIndicator'
                    ).textContent =

                        'Page ' +
                        currentPage +
                        ' of ' +
                        totalPages;


                    document.getElementById(
                        'recordRange'
                    ).textContent =

                        'Showing ' +
                        (startIndex + 1) +
                        ' to ' +
                        endIndex +
                        ' of ' +
                        employees.length +
                        ' records';


                    document.getElementById(
                        'first'
                    ).disabled = currentPage === 1;


                    document.getElementById(
                        'previous'
                    ).disabled = currentPage === 1;


                    document.getElementById(
                        'next'
                    ).disabled = currentPage === totalPages;


                    document.getElementById(
                        'last'
                    ).disabled = currentPage === totalPages;

                }


                document.getElementById(
                    'next'
                ).addEventListener('click', () => {

                    if (currentPage < getTotalPages()) {

                        currentPage++;

                        renderPage();

                    }

                });


                document.getElementById(
                    'previous'
                ).addEventListener('click', () => {

                    if (currentPage > 1) {

                        currentPage--;

                        renderPage();

                    }

                });


                document.getElementById(
                    'first'
                ).addEventListener('click', () => {

                    currentPage = 1;

                    renderPage();

                });


                document.getElementById(
                    'last'
                ).addEventListener('click', () => {

                    currentPage = getTotalPages();

                    renderPage();

                });


                document.getElementById(
                    'pageSize'
                ).addEventListener('change', event => {

                    pageSize = Number(event.target.value);

                    currentPage = 1;

                    renderPage();

                });


                document.getElementById(
                    'reset'
                ).addEventListener('click', () => {

                    pageSize = 10;

                    currentPage = 1;

                    document.getElementById(
                        'pageSize'
                    ).value = '10';

                    renderPage();

                });


                renderPage();

            </script>

        </body>

        </html>

    `);


    console.log('==============================');
    console.log('EMPLOYEE PAGINATION PAGE LOADED');
    console.log('==============================');


    // INDEPENDENT EXPECTED TEST DATA

    const expectedDepartments = [

        'HR',

        'QA',

        'Development',

        'Finance',

        'IT'

    ];


    const expectedEmployees = [

        ['EMP001', 'Employee 001', 'HR', '30000'],
        ['EMP002', 'Employee 002', 'QA', '31000'],
        ['EMP003', 'Employee 003', 'Development', '32000'],
        ['EMP004', 'Employee 004', 'Finance', '33000'],
        ['EMP005', 'Employee 005', 'IT', '34000'],

        ['EMP006', 'Employee 006', 'HR', '35000'],
        ['EMP007', 'Employee 007', 'QA', '36000'],
        ['EMP008', 'Employee 008', 'Development', '37000'],
        ['EMP009', 'Employee 009', 'Finance', '38000'],
        ['EMP010', 'Employee 010', 'IT', '39000'],

        ['EMP011', 'Employee 011', 'HR', '40000'],
        ['EMP012', 'Employee 012', 'QA', '41000'],
        ['EMP013', 'Employee 013', 'Development', '42000'],
        ['EMP014', 'Employee 014', 'Finance', '43000'],
        ['EMP015', 'Employee 015', 'IT', '44000'],

        ['EMP016', 'Employee 016', 'HR', '45000'],
        ['EMP017', 'Employee 017', 'QA', '46000'],
        ['EMP018', 'Employee 018', 'Development', '47000'],
        ['EMP019', 'Employee 019', 'Finance', '48000'],
        ['EMP020', 'Employee 020', 'IT', '49000'],

        ['EMP021', 'Employee 021', 'HR', '50000'],
        ['EMP022', 'Employee 022', 'QA', '51000'],
        ['EMP023', 'Employee 023', 'Development', '52000'],
        ['EMP024', 'Employee 024', 'Finance', '53000'],
        ['EMP025', 'Employee 025', 'IT', '54000'],

        ['EMP026', 'Employee 026', 'HR', '55000'],
        ['EMP027', 'Employee 027', 'QA', '56000'],
        ['EMP028', 'Employee 028', 'Development', '57000'],
        ['EMP029', 'Employee 029', 'Finance', '58000'],
        ['EMP030', 'Employee 030', 'IT', '59000'],

        ['EMP031', 'Employee 031', 'HR', '60000'],
        ['EMP032', 'Employee 032', 'QA', '61000'],
        ['EMP033', 'Employee 033', 'Development', '62000'],
        ['EMP034', 'Employee 034', 'Finance', '63000'],
        ['EMP035', 'Employee 035', 'IT', '64000'],

        ['EMP036', 'Employee 036', 'HR', '65000'],
        ['EMP037', 'Employee 037', 'QA', '66000'],
        ['EMP038', 'Employee 038', 'Development', '67000'],
        ['EMP039', 'Employee 039', 'Finance', '68000'],
        ['EMP040', 'Employee 040', 'IT', '69000'],

        ['EMP041', 'Employee 041', 'HR', '70000'],
        ['EMP042', 'Employee 042', 'QA', '71000'],
        ['EMP043', 'Employee 043', 'Development', '72000'],
        ['EMP044', 'Employee 044', 'Finance', '73000'],
        ['EMP045', 'Employee 045', 'IT', '74000'],

        ['EMP046', 'Employee 046', 'HR', '75000'],
        ['EMP047', 'Employee 047', 'QA', '76000']

    ];


    // LOCATORS

    const rows = page.locator('#employeeTable tbody tr');

    const nextButton = page.getByRole('button', {
        name: 'Next',
        exact: true
    });

    const previousButton = page.getByRole('button', {
        name: 'Previous',
        exact: true
    });

    const firstButton = page.getByRole('button', {
        name: 'First',
        exact: true
    });

    const lastButton = page.getByRole('button', {
        name: 'Last',
        exact: true
    });

    const pageSizeDropdown = page.locator('#pageSize');

    const currentPageLocator = page.locator('#currentPage');

    const totalPagesLocator = page.locator('#totalPages');

    const recordRange = page.locator('#recordRange');

    const pageIndicator = page.locator('#pageIndicator');

    const resetButton = page.getByRole('button', {
        name: 'Reset Application',
        exact: true
    });


    // EXECUTION COUNTERS

    let validatedScenarios = 0;

    let forwardPages = 0;

    let backwardPages = 0;

    let totalPayroll = 0;

    let validatedCells = 0;

    let validatedPageSizes = 0;

    let additionalPagesVerified = 0;

    let additionalRecordsVerified = 0;

    const collectedRecords = [];

    const pageRecordCounts = [];

    const pagePayrolls = [];

    const visitedPages = [];


    // REUSABLE TABLE READING HELPER

    async function readCurrentPage() {

        const records = [];

        const rowCount = await rows.count();

        let rowIndex = 0;

        while (rowIndex < rowCount) {

            const cells =
                rows.nth(rowIndex).locator('td');

            await expect(cells).toHaveCount(4);

            const rowData = [];

            let columnIndex = 0;

            while (columnIndex < 4) {

                const value = await cells
                    .nth(columnIndex)
                    .innerText();

                rowData.push(value);

                columnIndex++;

            }

            records.push(rowData);

            rowIndex++;

        }

        return records;

    }


    // WHL_001 - Verify initial application state

    await test.step('WHL_001 - Verify initial application state', async () => {

        await expect(

            page.getByRole('heading', {
                name: 'Employee Records Management'
            })

        ).toBeVisible();


        await expect(
            page.locator('#totalRecords')
        ).toHaveText('47');


        await expect(
            totalPagesLocator
        ).toHaveText('5');


        await expect(
            currentPageLocator
        ).toHaveText('1');


        await expect(
            pageSizeDropdown
        ).toHaveValue('10');


        await expect(rows).toHaveCount(10);


        await expect(recordRange).toHaveText(
            'Showing 1 to 10 of 47 records'
        );


        await expect(pageIndicator).toHaveText(
            'Page 1 of 5'
        );


        await expect(
            page.locator('#pagePayroll')
        ).toHaveText('345000');


        const expectedHeaders = [

            'Employee ID',

            'Employee Name',

            'Department',

            'Salary'

        ];


        const headers =
            page.locator('#employeeTable thead th');


        await expect(headers).toHaveCount(4);


        let index = 0;


        while (index < expectedHeaders.length) {

            await expect(
                headers.nth(index)
            ).toHaveText(expectedHeaders[index]);

            index++;

        }


        validatedScenarios++;

        console.log('Total Employee Records: 47');
        console.log('Records Per Page: 10');
        console.log('Total Pages: 5');
        console.log('WHL_001 - PASS');

    });


    // WHL_002 - Verify pagination controls

    await test.step('WHL_002 - Verify pagination controls', async () => {

        await expect(firstButton).toBeDisabled();

        await expect(previousButton).toBeDisabled();

        await expect(nextButton).toBeEnabled();

        await expect(lastButton).toBeEnabled();


        validatedScenarios++;

        console.log('First Button: Disabled');
        console.log('Previous Button: Disabled');
        console.log('Next Button: Enabled');
        console.log('Last Button: Enabled');
        console.log('WHL_002 - PASS');

    });


    // WHL_003 - Forward dynamic pagination

    await test.step('WHL_003 - Navigate through all pages', async () => {

        const maximumPages = 100;

        let expectedPageNumber = 1;

        let hasMorePages = true;


        while (
            hasMorePages &&
            forwardPages < maximumPages
        ) {

            console.log('==============================');
            console.log('Processing Page:', expectedPageNumber);


            await expect(
                currentPageLocator
            ).toHaveText(
                String(expectedPageNumber)
            );


            await expect(pageIndicator).toHaveText(

                'Page ' + expectedPageNumber + ' of 5'

            );


            const expectedStart =
                (expectedPageNumber - 1) * 10;


            const expectedEnd =
                Math.min(expectedStart + 10, 47);


            const expectedPageRecords =
                expectedEmployees.slice(
                    expectedStart,
                    expectedEnd
                );


            await expect(rows).toHaveCount(
                expectedPageRecords.length
            );


            await expect(recordRange).toHaveText(

                'Showing ' +
                (expectedStart + 1) +
                ' to ' +
                expectedEnd +
                ' of 47 records'

            );


            const actualRecords =
                await readCurrentPage();


            expect(actualRecords).toEqual(
                expectedPageRecords
            );


            let pagePayroll = 0;

            let recordIndex = 0;


            while (
                recordIndex < actualRecords.length
            ) {

                const record = actualRecords[recordIndex];

                expect(record[3].trim()).not.toBe('');


                const salary = Number(record[3]);

                expect(Number.isFinite(salary)).toBe(true);

                expect(salary).toBeGreaterThan(0);


                pagePayroll += salary;

                totalPayroll += salary;


                collectedRecords.push(record);

                validatedCells += record.length;


                console.log(

                    'Employee:', record[0],

                    '| Department:', record[2],

                    '| Salary:', salary,

                    '| PASS'

                );


                recordIndex++;

            }


            await expect(

                page.locator('#pagePayroll')

            ).toHaveText(String(pagePayroll));


            pageRecordCounts.push(actualRecords.length);

            pagePayrolls.push(pagePayroll);

            visitedPages.push(expectedPageNumber);

            forwardPages++;


            console.log(
                'Records On Page:',
                actualRecords.length
            );

            console.log('Page Payroll:', pagePayroll);


            // Read the actual Next button state

            hasMorePages = await nextButton.isEnabled();


            console.log(
                'Next Page Available:',
                hasMorePages
            );


            if (
                hasMorePages &&
                forwardPages < maximumPages
            ) {

                const firstIdBefore = await rows
                    .first()
                    .locator('td')
                    .first()
                    .innerText();


                await nextButton.click();

                expectedPageNumber++;


                // Verify page transition

                await expect(
                    currentPageLocator
                ).toHaveText(
                    String(expectedPageNumber)
                );


                const nextPageFirstId =
                    expectedEmployees[
                        (expectedPageNumber - 1) * 10
                    ][0];


                await expect(

                    rows.first().locator('td').first()

                ).toHaveText(nextPageFirstId);


                const firstIdAfter = await rows
                    .first()
                    .locator('td')
                    .first()
                    .innerText();


                expect(firstIdAfter).not.toBe(
                    firstIdBefore
                );

            }

        }


        // Ensure the loop reached the actual final page

        expect(forwardPages).toBe(5);

        expect(hasMorePages).toBe(false);

        expect(forwardPages).toBeLessThan(maximumPages);


        expect(visitedPages).toEqual(
            [1, 2, 3, 4, 5]
        );


        expect(pageRecordCounts).toEqual(
            [10, 10, 10, 10, 7]
        );


        await expect(nextButton).toBeDisabled();


        validatedScenarios++;

        console.log('Forward Pages Verified:', forwardPages);
        console.log('Visited Pages:', visitedPages);
        console.log('Page Record Counts:', pageRecordCounts);
        console.log('WHL_003 - PASS');

    });


    // WHL_004 - Validate all employee records

    await test.step('WHL_004 - Verify all employee records', async () => {

        expect(collectedRecords.length).toBe(47);

        expect(collectedRecords).toEqual(expectedEmployees);

        expect(validatedCells).toBe(188);


        let index = 0;


        while (index < collectedRecords.length) {

            const actual = collectedRecords[index];

            const expected = expectedEmployees[index];

            expect(actual).toEqual(expected);


            console.log(
                'Record:', index + 1,
                '| Employee ID:', actual[0],
                '| Data Validation: PASS'
            );


            index++;

        }


        validatedScenarios++;

        console.log('Collected Records:', collectedRecords.length);
        console.log('Validated Cells:', validatedCells);
        console.log('WHL_004 - PASS');

    });


    // WHL_005 - Verify duplicate and missing records

    await test.step('WHL_005 - Verify unique employee IDs', async () => {

        const employeeIds = [];

        const seenIds = new Set();

        const duplicateIds = [];

        let index = 0;


        while (index < collectedRecords.length) {

            const id = collectedRecords[index][0];

            employeeIds.push(id);


            if (seenIds.has(id)) {

                duplicateIds.push(id);

            } else {

                seenIds.add(id);

            }


            index++;

        }


        const missingIds = [];

        let expectedIndex = 0;


        while (
            expectedIndex < expectedEmployees.length
        ) {

            const expectedId =
                expectedEmployees[expectedIndex][0];


            if (!seenIds.has(expectedId)) {

                missingIds.push(expectedId);

            }


            expectedIndex++;

        }


        expect(employeeIds.length).toBe(47);

        expect(seenIds.size).toBe(47);

        expect(duplicateIds).toEqual([]);

        expect(missingIds).toEqual([]);


        validatedScenarios++;

        console.log('Total Employee IDs:', employeeIds.length);
        console.log('Unique Employee IDs:', seenIds.size);
        console.log('Duplicate IDs:', duplicateIds.length);
        console.log('Missing IDs:', missingIds.length);
        console.log('WHL_005 - PASS');

    });


    // WHL_006 - Validate payroll aggregation

    await test.step('WHL_006 - Verify total payroll', async () => {

        expect(pagePayrolls).toEqual([

            345000,

            445000,

            545000,

            645000,

            511000

        ]);


        expect(totalPayroll).toBe(2491000);


        let combinedPayroll = 0;

        let index = 0;


        while (index < pagePayrolls.length) {

            combinedPayroll += pagePayrolls[index];

            index++;

        }


        expect(combinedPayroll).toBe(2491000);


        const averageSalary =
            totalPayroll / collectedRecords.length;


        expect(averageSalary).toBe(53000);


        const departmentCounts = {};

        const departmentPayrolls = {};

        let recordIndex = 0;


        while (recordIndex < collectedRecords.length) {

            const department =
                collectedRecords[recordIndex][2];

            const salary =
                Number(collectedRecords[recordIndex][3]);


            departmentCounts[department] =

                (departmentCounts[department] ?? 0) + 1;


            departmentPayrolls[department] =

                (departmentPayrolls[department] ?? 0) + salary;


            recordIndex++;

        }


        expect(departmentCounts).toEqual({

            HR: 10,

            QA: 10,

            Development: 9,

            Finance: 9,

            IT: 9

        });


        expect(departmentPayrolls).toEqual({

            HR: 525000,

            QA: 535000,

            Development: 468000,

            Finance: 477000,

            IT: 486000

        });


        validatedScenarios++;

        console.log('Page Payrolls:', pagePayrolls);
        console.log('Total Payroll:', totalPayroll);
        console.log('Average Salary:', averageSalary);
        console.log('Department Counts:', departmentCounts);
        console.log('Department Payrolls:', departmentPayrolls);
        console.log('WHL_006 - PASS');

    });


    // WHL_007 - Verify last-page boundary

    await test.step('WHL_007 - Verify last-page boundary', async () => {

        await expect(
            currentPageLocator
        ).toHaveText('5');


        await expect(rows).toHaveCount(7);


        await expect(recordRange).toHaveText(
            'Showing 41 to 47 of 47 records'
        );


        await expect(nextButton).toBeDisabled();

        await expect(lastButton).toBeDisabled();

        await expect(firstButton).toBeEnabled();

        await expect(previousButton).toBeEnabled();


        await expect(

            rows.last().locator('td').first()

        ).toHaveText('EMP047');


        const lastPageRecords =
            await readCurrentPage();


        expect(lastPageRecords).toEqual(
            expectedEmployees.slice(40)
        );


        validatedScenarios++;

        console.log('Last Page Number: 5');
        console.log('Last Page Records: 7');
        console.log('Last Employee ID: EMP047');
        console.log('Next Button Disabled: true');
        console.log('WHL_007 - PASS');

    });


    // WHL_008 - Backward pagination

    await test.step('WHL_008 - Verify backward pagination', async () => {

        const backwardSequence = [5];

        const maximumBackwardPages = 100;

        let expectedPageNumber = 5;

        let previousClicks = 0;


        while (
            await previousButton.isEnabled() &&
            previousClicks < maximumBackwardPages
        ) {

            await previousButton.click();

            previousClicks++;

            expectedPageNumber--;


            await expect(
                currentPageLocator
            ).toHaveText(
                String(expectedPageNumber)
            );


            const startIndex =
                (expectedPageNumber - 1) * 10;


            const expectedPageRecords =
                expectedEmployees.slice(
                    startIndex,
                    startIndex + 10
                );


            await expect(rows).toHaveCount(
                expectedPageRecords.length
            );


            const actualRecords =
                await readCurrentPage();


            expect(actualRecords).toEqual(
                expectedPageRecords
            );


            backwardSequence.push(expectedPageNumber);

            backwardPages++;


            console.log(
                'Backward Page:',
                expectedPageNumber
            );

            console.log(
                'Records Verified:',
                actualRecords.length
            );

        }


        expect(previousClicks).toBe(4);

        expect(backwardPages).toBe(4);

        expect(backwardSequence).toEqual(
            [5, 4, 3, 2, 1]
        );


        await expect(previousButton).toBeDisabled();

        await expect(firstButton).toBeDisabled();

        await expect(nextButton).toBeEnabled();

        await expect(lastButton).toBeEnabled();


        validatedScenarios++;

        console.log('Backward Navigation Sequence:', backwardSequence);
        console.log('Previous Button Clicks:', previousClicks);
        console.log('First Page Restored: true');
        console.log('WHL_008 - PASS');

    });


    // WHL_009 - First and Last button validation

    await test.step('WHL_009 - Verify First and Last buttons', async () => {

        await lastButton.click();


        await expect(
            currentPageLocator
        ).toHaveText('5');


        await expect(rows).toHaveCount(7);


        expect(
            await readCurrentPage()
        ).toEqual(
            expectedEmployees.slice(40)
        );


        await expect(lastButton).toBeDisabled();

        await expect(nextButton).toBeDisabled();


        await firstButton.click();


        await expect(
            currentPageLocator
        ).toHaveText('1');


        await expect(rows).toHaveCount(10);


        expect(
            await readCurrentPage()
        ).toEqual(
            expectedEmployees.slice(0, 10)
        );


        await expect(firstButton).toBeDisabled();

        await expect(previousButton).toBeDisabled();


        validatedScenarios++;

        console.log('Last Button Navigation: PASS');
        console.log('First Button Navigation: PASS');
        console.log('WHL_009 - PASS');

    });


    // WHL_010 - Verify page-size dropdown options

    await test.step('WHL_010 - Verify page-size options', async () => {

        const expectedOptions = [

            '5',

            '10',

            '20',

            '50'

        ];


        const options =
            page.locator('#pageSize option');


        await expect(options).toHaveCount(4);


        let index = 0;


        while (index < expectedOptions.length) {

            await expect(

                options.nth(index)

            ).toHaveText(expectedOptions[index]);


            await expect(

                options.nth(index)

            ).toHaveAttribute(

                'value',

                expectedOptions[index]

            );


            console.log(
                'Page Size Option:',
                expectedOptions[index],
                '| PASS'
            );


            index++;

        }


        expect(index).toBe(4);


        validatedScenarios++;

        console.log('Page Size Options Verified: 4');
        console.log('WHL_010 - PASS');

    });


    // WHL_011 - Different page-size scenarios

    await test.step('WHL_011 - Verify different page sizes', async () => {

        const pageSizeScenarios = [

            {
                size: 5,
                expectedPages: 10,
                expectedCounts: [
                    5, 5, 5, 5, 5,
                    5, 5, 5, 5, 2
                ]
            },

            {
                size: 10,
                expectedPages: 5,
                expectedCounts: [
                    10, 10, 10, 10, 7
                ]
            },

            {
                size: 20,
                expectedPages: 3,
                expectedCounts: [
                    20, 20, 7
                ]
            },

            {
                size: 50,
                expectedPages: 1,
                expectedCounts: [47]
            }

        ];


        let scenarioIndex = 0;


        while (
            scenarioIndex < pageSizeScenarios.length
        ) {

            const scenario =
                pageSizeScenarios[scenarioIndex];


            await pageSizeDropdown.selectOption(
                String(scenario.size)
            );


            await expect(
                currentPageLocator
            ).toHaveText('1');


            await expect(
                totalPagesLocator
            ).toHaveText(
                String(scenario.expectedPages)
            );


            await expect(firstButton).toBeDisabled();

            await expect(previousButton).toBeDisabled();


            const actualPageCounts = [];

            const allRecords = [];

            let processedPages = 0;

            let expectedPageNumber = 1;

            let hasNext = true;

            const safetyLimit = 100;


            while (
                hasNext &&
                processedPages < safetyLimit
            ) {

                await expect(
                    currentPageLocator
                ).toHaveText(
                    String(expectedPageNumber)
                );


                const expectedStart =
                    (expectedPageNumber - 1) *
                    scenario.size;


                const expectedEnd = Math.min(

                    expectedStart + scenario.size,

                    47

                );


                const expectedPageRecords =
                    expectedEmployees.slice(
                        expectedStart,
                        expectedEnd
                    );


                await expect(rows).toHaveCount(
                    expectedPageRecords.length
                );


                const actualRecords =
                    await readCurrentPage();


                expect(actualRecords).toEqual(
                    expectedPageRecords
                );


                await expect(recordRange).toHaveText(

                    'Showing ' +
                    (expectedStart + 1) +
                    ' to ' +
                    expectedEnd +
                    ' of 47 records'

                );


                let pagePayroll = 0;

                let recordIndex = 0;


                while (
                    recordIndex < actualRecords.length
                ) {

                    const record =
                        actualRecords[recordIndex];


                    allRecords.push(record);

                    pagePayroll += Number(record[3]);

                    recordIndex++;

                }


                await expect(

                    page.locator('#pagePayroll')

                ).toHaveText(String(pagePayroll));


                actualPageCounts.push(
                    actualRecords.length
                );


                processedPages++;


                console.log(

                    'Page Size:', scenario.size,

                    '| Page:', expectedPageNumber,

                    '| Records:', actualRecords.length

                );


                hasNext = await nextButton.isEnabled();


                if (
                    hasNext &&
                    processedPages < safetyLimit
                ) {

                    await nextButton.click();

                    expectedPageNumber++;


                    await expect(

                        currentPageLocator

                    ).toHaveText(

                        String(expectedPageNumber)

                    );

                }

            }


            expect(processedPages).toBe(
                scenario.expectedPages
            );


            expect(actualPageCounts).toEqual(
                scenario.expectedCounts
            );


            expect(allRecords.length).toBe(47);

            expect(allRecords).toEqual(expectedEmployees);


            const collectedIds =
                allRecords.map(record => record[0]);


            expect(
                new Set(collectedIds).size
            ).toBe(47);


            expect(hasNext).toBe(false);

            expect(processedPages).toBeLessThan(
                safetyLimit
            );


            await expect(nextButton).toBeDisabled();

            await expect(lastButton).toBeDisabled();


            validatedPageSizes++;

            additionalPagesVerified += processedPages;

            additionalRecordsVerified += allRecords.length;


            console.log('==============================');
            console.log('Page Size:', scenario.size);
            console.log('Total Pages:', processedPages);
            console.log('Records Per Page:', actualPageCounts);
            console.log('Total Records Verified:', allRecords.length);
            console.log('Data Integrity: PASS');
            console.log('Page Size Validation: PASS');


            scenarioIndex++;

        }


        expect(validatedPageSizes).toBe(4);

        expect(additionalPagesVerified).toBe(19);

        expect(additionalRecordsVerified).toBe(188);


        validatedScenarios++;

        console.log('WHL_011 - PASS');

    });


    // WHL_012 - Single-page behaviour

    await test.step('WHL_012 - Verify single-page behaviour', async () => {

        await pageSizeDropdown.selectOption('50');


        await expect(
            totalPagesLocator
        ).toHaveText('1');


        await expect(
            currentPageLocator
        ).toHaveText('1');


        await expect(rows).toHaveCount(47);


        await expect(recordRange).toHaveText(
            'Showing 1 to 47 of 47 records'
        );


        await expect(pageIndicator).toHaveText(
            'Page 1 of 1'
        );


        await expect(firstButton).toBeDisabled();

        await expect(previousButton).toBeDisabled();

        await expect(nextButton).toBeDisabled();

        await expect(lastButton).toBeDisabled();


        await expect(

            page.locator('#pagePayroll')

        ).toHaveText('2491000');


        const singlePageRecords =
            await readCurrentPage();


        expect(singlePageRecords).toEqual(
            expectedEmployees
        );


        let navigationAttempts = 0;

        const safetyLimit = 100;


        // The initial condition is false.
        // No navigation is required.

        while (
            await nextButton.isEnabled() &&
            navigationAttempts < safetyLimit
        ) {

            navigationAttempts++;

            await nextButton.click();

        }


        expect(navigationAttempts).toBe(0);


        validatedScenarios++;

        console.log('Single Page Records: 47');
        console.log('Single Page Navigation Attempts:', navigationAttempts);
        console.log('All Navigation Buttons Disabled: true');
        console.log('WHL_012 - PASS');

    });


    // WHL_013 - Verify application reset

    await test.step('WHL_013 - Verify application reset', async () => {

        await resetButton.click();


        await expect(
            pageSizeDropdown
        ).toHaveValue('10');


        await expect(
            currentPageLocator
        ).toHaveText('1');


        await expect(
            totalPagesLocator
        ).toHaveText('5');


        await expect(
            page.locator('#totalRecords')
        ).toHaveText('47');


        await expect(rows).toHaveCount(10);


        await expect(recordRange).toHaveText(
            'Showing 1 to 10 of 47 records'
        );


        await expect(

            page.locator('#pagePayroll')

        ).toHaveText('345000');


        expect(
            await readCurrentPage()
        ).toEqual(
            expectedEmployees.slice(0, 10)
        );


        await expect(firstButton).toBeDisabled();

        await expect(previousButton).toBeDisabled();

        await expect(nextButton).toBeEnabled();

        await expect(lastButton).toBeEnabled();


        validatedScenarios++;

        console.log('Default Page Size Restored: 10');
        console.log('Default Page Restored: 1');
        console.log('Default Total Pages Restored: 5');
        console.log('Original Records Preserved: true');
        console.log('WHL_013 - PASS');

    });


    // WHL_014 - Verify safety limit

    await test.step('WHL_014 - Verify safe loop termination', async () => {

        await expect(
            currentPageLocator
        ).toHaveText('1');


        const maximumNavigationAttempts = 2;

        let navigationAttempts = 0;


        // Intentionally stop before the last page.

        while (

            await nextButton.isEnabled() &&

            navigationAttempts < maximumNavigationAttempts

        ) {

            await nextButton.click();

            navigationAttempts++;


            await expect(

                currentPageLocator

            ).toHaveText(

                String(navigationAttempts + 1)

            );

        }


        expect(navigationAttempts).toBe(2);


        await expect(
            currentPageLocator
        ).toHaveText('3');


        await expect(nextButton).toBeEnabled();


        expect(
            await readCurrentPage()
        ).toEqual(
            expectedEmployees.slice(20, 30)
        );


        console.log(
            'Maximum Navigation Attempts:',
            maximumNavigationAttempts
        );


        console.log(
            'Actual Navigation Attempts:',
            navigationAttempts
        );


        console.log('Stopped At Page: 3');
        console.log('Additional Pages Available: true');
        console.log('Safety Limit Respected: true');


        // Restore the original state after safety testing.

        await resetButton.click();


        await expect(
            currentPageLocator
        ).toHaveText('1');


        await expect(
            pageSizeDropdown
        ).toHaveValue('10');


        expect(
            await readCurrentPage()
        ).toEqual(
            expectedEmployees.slice(0, 10)
        );


        validatedScenarios++;

        console.log('WHL_014 - PASS');

    });


    // FINAL ASSERTIONS

    expect(validatedScenarios).toBe(14);

    expect(forwardPages).toBe(5);

    expect(backwardPages).toBe(4);

    expect(collectedRecords.length).toBe(47);

    expect(validatedCells).toBe(188);

    expect(totalPayroll).toBe(2491000);

    expect(validatedPageSizes).toBe(4);

    expect(additionalPagesVerified).toBe(19);

    expect(additionalRecordsVerified).toBe(188);


    // FINAL EXECUTION SUMMARY

    console.log('==============================');

    console.log('WHILE LOOP PLAYWRIGHT VALIDATION SUMMARY');

    console.log('==============================');


    console.log('Total Scenarios: 14');

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Failed Scenarios:', 14 - validatedScenarios);

    console.log('Forward Pages Verified:', forwardPages);

    console.log('Backward Pages Verified:', backwardPages);

    console.log('Total Employee Records:', collectedRecords.length);

    console.log('Initial Table Cells Verified:', validatedCells);

    console.log('Unique Employee IDs: 47');

    console.log('Duplicate Employee IDs: 0');

    console.log('Missing Employee IDs: 0');

    console.log('Total Payroll:', totalPayroll);

    console.log('Average Salary: 53000');

    console.log('Last Page Records: 7');

    console.log('Page Size Options Verified: 4');

    console.log('Page Size Scenarios Verified:', validatedPageSizes);

    console.log('Additional Pages Verified:', additionalPagesVerified);

    console.log('Additional Records Verified:', additionalRecordsVerified);

    console.log('First Button Validation: PASS');

    console.log('Last Button Validation: PASS');

    console.log('Single Page Validation: PASS');

    console.log('Safety Limit Validation: PASS');

    console.log('Employee Data Integrity: PASS');

    console.log('Application Reset Validation: PASS');


    console.log(

        'Scenario Pass Percentage:',

        validatedScenarios / 14 * 100 + '%'

    );


    console.log('==============================');

    console.log('LOOP_002 - PASSED');

    console.log('==============================');

});



// LESSON 25.10.3 - Pagination Using do-while Loop

test('LOOP_003 - Verify pagination using do-while loops', async ({ page }) => {

    test.setTimeout(300000);


    // APPLICATION SETUP

    await page.setContent(`

        <!DOCTYPE html>

        <html>

        <head>

            <title>Employee Search Directory</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f4f6f9;
                    padding: 30px;
                    color: #243247;
                }

                .container {
                    max-width: 1000px;
                    margin: auto;
                    background: white;
                    padding: 25px;
                    border-radius: 10px;
                }

                h1 {
                    color: #17365d;
                }

                .controls, .pagination {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    flex-wrap: wrap;
                    margin: 20px 0;
                }

                input, select, button {
                    padding: 10px;
                    border: 1px solid #b9c5d3;
                    border-radius: 5px;
                }

                input {
                    min-width: 220px;
                }

                button {
                    background: #245a91;
                    color: white;
                    cursor: pointer;
                }

                button:disabled {
                    background: #dce2e9;
                    color: #777;
                    cursor: not-allowed;
                }

                .summary {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 12px;
                    margin: 20px 0;
                }

                .summary-card {
                    background: #eef3f9;
                    border-radius: 6px;
                    padding: 15px;
                }

                .summary-card strong {
                    display: block;
                    font-size: 24px;
                    margin-top: 8px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th {
                    background: #17365d;
                    color: white;
                    padding: 12px;
                    text-align: left;
                }

                td {
                    padding: 10px;
                    border-bottom: 1px solid #ddd;
                }

                .active {
                    color: green;
                    font-weight: bold;
                }

                .inactive {
                    color: #b42318;
                    font-weight: bold;
                }

                #noRecords {
                    padding: 20px;
                    text-align: center;
                }

                #recordRange {
                    color: #526175;
                    margin: 15px 0;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Search Directory</h1>

                <div class="controls">

                    <label for="search">
                        Search Employees
                    </label>

                    <input
                        id="search"
                        placeholder="ID, name or department"
                    >

                    <label for="pageSize">
                        Records Per Page
                    </label>

                    <select id="pageSize">

                        <option value="5" selected>5</option>

                        <option value="10">10</option>

                        <option value="25">25</option>

                    </select>

                    <button id="reset">
                        Reset Application
                    </button>

                </div>


                <div class="summary">

                    <div class="summary-card">

                        Matching Records

                        <strong id="totalRecords">0</strong>

                    </div>

                    <div class="summary-card">

                        Total Pages

                        <strong id="totalPages">0</strong>

                    </div>

                    <div class="summary-card">

                        Current Page

                        <strong id="currentPage">0</strong>

                    </div>

                </div>


                <table id="employeeTable">

                    <thead>

                        <tr>

                            <th>Employee ID</th>

                            <th>Employee Name</th>

                            <th>Department</th>

                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody id="employeeRows"></tbody>

                </table>


                <div id="noRecords" hidden>

                    No Employees Found

                </div>


                <div id="recordRange"></div>


                <div class="pagination">

                    <button id="previous">Previous</button>

                    <span id="pageIndicator"></span>

                    <button id="next">Next</button>

                </div>

            </div>


            <script>

                const departments = [

                    'HR',

                    'QA',

                    'Development',

                    'Finance',

                    'IT'

                ];


                const employees = [];


                for (let i = 0; i < 23; i++) {

                    employees.push({

                        id:
                            'EMP' +
                            String(i + 1).padStart(3, '0'),

                        name:
                            'Employee ' +
                            String(i + 1).padStart(3, '0'),

                        department:
                            departments[i % departments.length],

                        status:
                            i % 4 === 3
                                ? 'Inactive'
                                : 'Active'

                    });

                }


                let currentPage = 1;

                let pageSize = 5;


                function getFilteredEmployees() {

                    const searchText = document
                        .getElementById('search')
                        .value
                        .trim()
                        .toLowerCase();


                    return employees.filter(employee =>

                        Object.values(employee).some(value =>

                            value.toLowerCase()
                                .includes(searchText)

                        )

                    );

                }


                function renderPage() {

                    const filtered =
                        getFilteredEmployees();


                    const totalPages =
                        Math.ceil(filtered.length / pageSize);


                    if (totalPages === 0) {

                        currentPage = 0;

                    } else {

                        currentPage = Math.max(

                            1,

                            Math.min(currentPage, totalPages)

                        );

                    }


                    const startIndex =
                        currentPage === 0
                            ? 0
                            : (currentPage - 1) * pageSize;


                    const endIndex = Math.min(

                        startIndex + pageSize,

                        filtered.length

                    );


                    const records = filtered.slice(

                        startIndex,

                        endIndex

                    );


                    const tbody =
                        document.getElementById('employeeRows');


                    tbody.replaceChildren();


                    for (const employee of records) {

                        const row =
                            document.createElement('tr');


                        const values = [

                            employee.id,

                            employee.name,

                            employee.department,

                            employee.status

                        ];


                        for (
                            let i = 0;
                            i < values.length;
                            i++
                        ) {

                            const cell =
                                document.createElement('td');


                            cell.textContent = values[i];


                            if (i === 3) {

                                cell.className =
                                    employee.status.toLowerCase();

                            }


                            row.appendChild(cell);

                        }


                        tbody.appendChild(row);

                    }


                    document.getElementById(
                        'totalRecords'
                    ).textContent = filtered.length;


                    document.getElementById(
                        'totalPages'
                    ).textContent = totalPages;


                    document.getElementById(
                        'currentPage'
                    ).textContent = currentPage;


                    document.getElementById(
                        'pageIndicator'
                    ).textContent =

                        'Page ' +
                        currentPage +
                        ' of ' +
                        totalPages;


                    document.getElementById(
                        'recordRange'
                    ).textContent =

                        filtered.length === 0

                            ? 'Showing 0 of 0 records'

                            : 'Showing ' +
                              (startIndex + 1) +
                              ' to ' +
                              endIndex +
                              ' of ' +
                              filtered.length +
                              ' records';


                    document.getElementById(
                        'noRecords'
                    ).hidden = filtered.length !== 0;


                    document.getElementById(
                        'previous'
                    ).disabled = currentPage <= 1;


                    document.getElementById(
                        'next'
                    ).disabled = currentPage >= totalPages;

                }


                document.getElementById(
                    'search'
                ).addEventListener('input', () => {

                    currentPage = 1;

                    renderPage();

                });


                document.getElementById(
                    'pageSize'
                ).addEventListener('change', event => {

                    pageSize = Number(event.target.value);

                    currentPage = 1;

                    renderPage();

                });


                document.getElementById(
                    'next'
                ).addEventListener('click', () => {

                    const totalPages = Math.ceil(

                        getFilteredEmployees().length / pageSize

                    );


                    if (currentPage < totalPages) {

                        currentPage++;

                        renderPage();

                    }

                });


                document.getElementById(
                    'previous'
                ).addEventListener('click', () => {

                    if (currentPage > 1) {

                        currentPage--;

                        renderPage();

                    }

                });


                document.getElementById(
                    'reset'
                ).addEventListener('click', () => {

                    document.getElementById(
                        'search'
                    ).value = '';


                    document.getElementById(
                        'pageSize'
                    ).value = '5';


                    currentPage = 1;

                    pageSize = 5;

                    renderPage();

                });


                renderPage();

            </script>

        </body>

        </html>

    `);


    console.log('==============================');
    console.log('EMPLOYEE SEARCH DIRECTORY LOADED');
    console.log('==============================');


    // INDEPENDENT EXPECTED TEST DATA

    const expectedEmployees = [

        ['EMP001', 'Employee 001', 'HR', 'Active'],
        ['EMP002', 'Employee 002', 'QA', 'Active'],
        ['EMP003', 'Employee 003', 'Development', 'Active'],
        ['EMP004', 'Employee 004', 'Finance', 'Inactive'],
        ['EMP005', 'Employee 005', 'IT', 'Active'],

        ['EMP006', 'Employee 006', 'HR', 'Active'],
        ['EMP007', 'Employee 007', 'QA', 'Active'],
        ['EMP008', 'Employee 008', 'Development', 'Inactive'],
        ['EMP009', 'Employee 009', 'Finance', 'Active'],
        ['EMP010', 'Employee 010', 'IT', 'Active'],

        ['EMP011', 'Employee 011', 'HR', 'Active'],
        ['EMP012', 'Employee 012', 'QA', 'Inactive'],
        ['EMP013', 'Employee 013', 'Development', 'Active'],
        ['EMP014', 'Employee 014', 'Finance', 'Active'],
        ['EMP015', 'Employee 015', 'IT', 'Active'],

        ['EMP016', 'Employee 016', 'HR', 'Inactive'],
        ['EMP017', 'Employee 017', 'QA', 'Active'],
        ['EMP018', 'Employee 018', 'Development', 'Active'],
        ['EMP019', 'Employee 019', 'Finance', 'Active'],
        ['EMP020', 'Employee 020', 'IT', 'Inactive'],

        ['EMP021', 'Employee 021', 'HR', 'Active'],
        ['EMP022', 'Employee 022', 'QA', 'Active'],
        ['EMP023', 'Employee 023', 'Development', 'Active']

    ];


    // LOCATORS

    const rows =
        page.locator('#employeeTable tbody tr');

    const searchInput =
        page.getByLabel('Search Employees');

    const pageSizeDropdown =
        page.getByLabel('Records Per Page');

    const nextButton = page.getByRole('button', {

        name: 'Next',

        exact: true

    });

    const previousButton = page.getByRole('button', {

        name: 'Previous',

        exact: true

    });

    const resetButton = page.getByRole('button', {

        name: 'Reset Application',

        exact: true

    });

    const totalRecords =
        page.locator('#totalRecords');

    const totalPages =
        page.locator('#totalPages');

    const currentPage =
        page.locator('#currentPage');

    const pageIndicator =
        page.locator('#pageIndicator');

    const recordRange =
        page.locator('#recordRange');

    const noRecords =
        page.locator('#noRecords');


    // EXECUTION COUNTERS

    let validatedScenarios = 0;

    let fullDatasetTraversals = 0;

    let totalPagesProcessed = 0;

    let totalRecordsVerified = 0;

    let totalNextClicks = 0;

    let searchScenariosValidated = 0;

    let pageSizeScenariosValidated = 0;

    let backwardClicks = 0;


    // REUSABLE TABLE READING HELPER

    async function readCurrentPage() {

        const tableData = [];

        const rowCount = await rows.count();


        for (let i = 0; i < rowCount; i++) {

            const cells = rows.nth(i).locator('td');

            await expect(cells).toHaveCount(4);


            const rowData = [];


            for (let j = 0; j < 4; j++) {

                rowData.push(

                    await cells.nth(j).innerText()

                );

            }


            expect(
                ['Active', 'Inactive']
            ).toContain(rowData[3]);


            await expect(

                cells.nth(3)

            ).toHaveClass(

                rowData[3].toLowerCase()

            );


            tableData.push(rowData);

        }


        return tableData;

    }


    // REUSABLE SEARCH HELPER

    async function applySearch(value, expectedCount) {

        await searchInput.fill(value);


        await expect(totalRecords).toHaveText(

            String(expectedCount)

        );


        await expect(currentPage).toHaveText(

            expectedCount === 0 ? '0' : '1'

        );

    }


    // CORE DO-WHILE PAGINATION HELPER

    async function traversePages(
        expectedData,
        size,
        expectedPageCounts
    ) {

        const collected = [];

        const pageCounts = [];

        const pageSequence = [];

        let processedPages = 0;

        let nextClicks = 0;

        let hasNext = false;

        const safetyLimit = 100;


        const expectedTotalPages =
            Math.ceil(expectedData.length / size);


        await expect(totalRecords).toHaveText(

            String(expectedData.length)

        );


        await expect(totalPages).toHaveText(

            String(expectedTotalPages)

        );


        // Guard condition for empty datasets.

        if (expectedData.length === 0) {

            await expect(rows).toHaveCount(0);

            await expect(currentPage).toHaveText('0');

            await expect(noRecords).toBeVisible();

            await expect(nextButton).toBeDisabled();

            await expect(previousButton).toBeDisabled();

            await expect(pageIndicator)
                .toHaveText('Page 0 of 0');

            await expect(recordRange)
                .toHaveText('Showing 0 of 0 records');


            console.log('Empty Dataset Detected');
            console.log('Executed Page Iterations: 0');


            return {

                collected,

                pageCounts,

                pageSequence,

                processedPages,

                nextClicks

            };

        }


        await expect(currentPage).toHaveText('1');

        await expect(noRecords).toBeHidden();


        // Process the first page before checking Next.

        do {

            const expectedPageNumber =
                processedPages + 1;


            await expect(currentPage).toHaveText(

                String(expectedPageNumber)

            );


            await expect(pageIndicator).toHaveText(

                'Page ' +
                expectedPageNumber +
                ' of ' +
                expectedTotalPages

            );


            const startIndex =
                processedPages * size;


            const endIndex = Math.min(

                startIndex + size,

                expectedData.length

            );


            const expectedPageData =
                expectedData.slice(startIndex, endIndex);


            await expect(rows).toHaveCount(

                expectedPageData.length

            );


            await expect(recordRange).toHaveText(

                'Showing ' +
                (startIndex + 1) +
                ' to ' +
                endIndex +
                ' of ' +
                expectedData.length +
                ' records'

            );


            const actualPageData =
                await readCurrentPage();


            expect(actualPageData).toEqual(

                expectedPageData

            );


            for (const record of actualPageData) {

                collected.push(record);

            }


            processedPages++;

            pageCounts.push(actualPageData.length);

            pageSequence.push(expectedPageNumber);


            // Validate boundary controls on every page.

            if (expectedPageNumber === 1) {

                await expect(previousButton)
                    .toBeDisabled();

            } else {

                await expect(previousButton)
                    .toBeEnabled();

            }


            if (
                expectedPageNumber === expectedTotalPages
            ) {

                await expect(nextButton)
                    .toBeDisabled();

            } else {

                await expect(nextButton)
                    .toBeEnabled();

            }


            hasNext = await nextButton.isEnabled();


            console.log(

                'Processed Page:', expectedPageNumber,

                '| Records:', actualPageData.length,

                '| Next Available:', hasNext,

                '| PASS'

            );


            if (
                hasNext &&
                processedPages < safetyLimit
            ) {

                const previousFirstId =
                    actualPageData[0][0];


                await nextButton.click();

                nextClicks++;


                await expect(currentPage).toHaveText(

                    String(expectedPageNumber + 1)

                );


                const nextExpectedId =
                    expectedData[endIndex][0];


                await expect(

                    rows.first().locator('td').first()

                ).toHaveText(nextExpectedId);


                expect(nextExpectedId)
                    .not.toBe(previousFirstId);

            }

        } while (

            hasNext &&

            processedPages < safetyLimit

        );


        // Ensure normal traversal did not stop early.

        expect(hasNext).toBe(false);

        expect(processedPages)
            .toBeLessThan(safetyLimit);

        expect(processedPages)
            .toBe(expectedTotalPages);

        expect(pageCounts)
            .toEqual(expectedPageCounts);

        expect(collected)
            .toEqual(expectedData);

        expect(nextClicks)
            .toBe(expectedTotalPages - 1);


        const ids = collected.map(record => record[0]);

        expect(new Set(ids).size).toBe(ids.length);


        await expect(nextButton).toBeDisabled();


        totalPagesProcessed += processedPages;

        totalRecordsVerified += collected.length;

        totalNextClicks += nextClicks;


        if (
            expectedData.length ===
            expectedEmployees.length
        ) {

            fullDatasetTraversals++;

        }


        return {

            collected,

            pageCounts,

            pageSequence,

            processedPages,

            nextClicks

        };

    }


    // DWH_001 - Verify initial application state

    await test.step('DWH_001 - Verify initial state', async () => {

        await expect(

            page.getByRole('heading', {

                name: 'Employee Search Directory'

            })

        ).toBeVisible();


        await expect(searchInput).toHaveValue('');

        await expect(pageSizeDropdown).toHaveValue('5');

        await expect(totalRecords).toHaveText('23');

        await expect(totalPages).toHaveText('5');

        await expect(currentPage).toHaveText('1');

        await expect(rows).toHaveCount(5);


        await expect(recordRange).toHaveText(

            'Showing 1 to 5 of 23 records'

        );


        await expect(previousButton).toBeDisabled();

        await expect(nextButton).toBeEnabled();

        await expect(noRecords).toBeHidden();


        const headers =
            page.locator('#employeeTable thead th');


        await expect(headers).toHaveText([

            'Employee ID',

            'Employee Name',

            'Department',

            'Status'

        ]);


        expect(await readCurrentPage()).toEqual(

            expectedEmployees.slice(0, 5)

        );


        validatedScenarios++;

        console.log('Total Records: 23');
        console.log('Default Page Size: 5');
        console.log('Total Pages: 5');
        console.log('DWH_001 - PASS');

    });


    // DWH_002 - Complete do-while traversal

    let initialTraversal;


    await test.step('DWH_002 - Verify complete pagination', async () => {

        initialTraversal = await traversePages(

            expectedEmployees,

            5,

            [5, 5, 5, 5, 3]

        );


        expect(initialTraversal.pageSequence).toEqual(

            [1, 2, 3, 4, 5]

        );


        expect(initialTraversal.processedPages).toBe(5);

        expect(initialTraversal.nextClicks).toBe(4);


        await expect(currentPage).toHaveText('5');

        await expect(rows).toHaveCount(3);


        validatedScenarios++;

        console.log(
            'Initial Pages:',
            initialTraversal.processedPages
        );

        console.log(
            'Initial Page Counts:',
            initialTraversal.pageCounts
        );

        console.log('DWH_002 - PASS');

    });


    // DWH_003 - Unique IDs and employee integrity

    await test.step('DWH_003 - Verify employee integrity', async () => {

        const collected =
            initialTraversal.collected;


        expect(collected.length).toBe(23);

        expect(collected).toEqual(expectedEmployees);


        const ids = [];

        let activeCount = 0;

        let inactiveCount = 0;


        for (const record of collected) {

            ids.push(record[0]);


            if (record[3] === 'Active') {

                activeCount++;

            } else {

                inactiveCount++;

            }

        }


        expect(new Set(ids).size).toBe(23);

        expect(activeCount).toBe(18);

        expect(inactiveCount).toBe(5);


        const expectedIds =
            expectedEmployees.map(employee => employee[0]);


        expect(ids).toEqual(expectedIds);


        validatedScenarios++;

        console.log('Total Employee Records: 23');
        console.log('Unique Employee IDs: 23');
        console.log('Duplicate IDs: 0');
        console.log('Missing IDs: 0');
        console.log('Active Employees:', activeCount);
        console.log('Inactive Employees:', inactiveCount);
        console.log('DWH_003 - PASS');

    });


    // DWH_004 - Single-page processing

    let singlePageTraversal;


    await test.step('DWH_004 - Verify single-page processing', async () => {

        await pageSizeDropdown.selectOption('25');


        await expect(totalPages).toHaveText('1');

        await expect(currentPage).toHaveText('1');

        await expect(nextButton).toBeDisabled();


        singlePageTraversal = await traversePages(

            expectedEmployees,

            25,

            [23]

        );


        expect(
            singlePageTraversal.processedPages
        ).toBe(1);


        expect(
            singlePageTraversal.collected.length
        ).toBe(23);


        expect(
            singlePageTraversal.nextClicks
        ).toBe(0);


        validatedScenarios++;

        console.log('Single Page Iterations: 1');
        console.log('Single Page Records: 23');
        console.log('Next Button Clicks: 0');
        console.log('DWH_004 - PASS');

    });


    // DWH_005 - Initially disabled Next button

    await test.step('DWH_005 - Compare while and do-while', async () => {

        await expect(nextButton).toBeDisabled();


        let whileIterations = 0;

        const maximumIterations = 5;


        // An ordinary Next-controlled while loop
        // skips the current page.

        while (

            await nextButton.isEnabled() &&

            whileIterations < maximumIterations

        ) {

            whileIterations++;

            await nextButton.click();

        }


        expect(whileIterations).toBe(0);


        expect(
            singlePageTraversal.processedPages
        ).toBe(1);


        await expect(previousButton).toBeDisabled();

        await expect(rows).toHaveCount(23);


        validatedScenarios++;

        console.log('While Loop Iterations:', whileIterations);

        console.log(
            'Do-While Loop Iterations:',
            singlePageTraversal.processedPages
        );

        console.log('Guaranteed First Page Processing: PASS');
        console.log('DWH_005 - PASS');

    });


    // DWH_006 - Empty search results

    await test.step('DWH_006 - Verify empty dataset', async () => {

        await pageSizeDropdown.selectOption('5');

        await applySearch('EMP999', 0);


        const result = await traversePages(

            [],

            5,

            []

        );


        expect(result.processedPages).toBe(0);

        expect(result.collected).toEqual([]);

        expect(result.nextClicks).toBe(0);


        await expect(noRecords).toHaveText(

            'No Employees Found'

        );


        searchScenariosValidated++;

        validatedScenarios++;

        console.log('Search: EMP999');
        console.log('Matching Records: 0');
        console.log('Executed Page Iterations: 0');
        console.log('Empty Dataset Protection: PASS');
        console.log('DWH_006 - PASS');

    });


    // DWH_007 - Search by employee ID

    await test.step('DWH_007 - Verify employee ID search', async () => {

        await applySearch('EMP001', 1);


        const result = await traversePages(

            [expectedEmployees[0]],

            5,

            [1]

        );


        expect(result.processedPages).toBe(1);

        expect(result.nextClicks).toBe(0);

        expect(result.collected[0][0]).toBe('EMP001');


        searchScenariosValidated++;

        validatedScenarios++;

        console.log('Search: EMP001');
        console.log('Matching Records: 1');
        console.log('Processed Pages: 1');
        console.log('DWH_007 - PASS');

    });


    // DWH_008 - Department search

    await test.step('DWH_008 - Verify department search', async () => {

        await applySearch('QA', 5);


        const expectedQA = [

            expectedEmployees[1],

            expectedEmployees[6],

            expectedEmployees[11],

            expectedEmployees[16],

            expectedEmployees[21]

        ];


        const result = await traversePages(

            expectedQA,

            5,

            [5]

        );


        expect(
            result.collected.map(record => record[0])
        ).toEqual([

            'EMP002',

            'EMP007',

            'EMP012',

            'EMP017',

            'EMP022'

        ]);


        expect(result.nextClicks).toBe(0);


        searchScenariosValidated++;

        validatedScenarios++;

        console.log('Search: QA');
        console.log('Matching Records: 5');
        console.log('Exact Page Capacity: PASS');
        console.log('DWH_008 - PASS');

    });


    // DWH_009 - Case-insensitive search

    await test.step('DWH_009 - Verify case-insensitive search', async () => {

        await applySearch('dEvElOpMeNt', 5);


        const expectedDevelopment = [

            expectedEmployees[2],

            expectedEmployees[7],

            expectedEmployees[12],

            expectedEmployees[17],

            expectedEmployees[22]

        ];


        const result = await traversePages(

            expectedDevelopment,

            5,

            [5]

        );


        expect(result.collected.length).toBe(5);


        for (const record of result.collected) {

            expect(record[2]).toBe('Development');

        }


        searchScenariosValidated++;

        validatedScenarios++;

        console.log('Case Insensitive Search: PASS');
        console.log('Matching Development Employees: 5');
        console.log('DWH_009 - PASS');

    });


    // DWH_010 - Whitespace handling

    await test.step('DWH_010 - Verify search whitespace', async () => {

        await applySearch('   Finance   ', 4);


        const expectedFinance = [

            expectedEmployees[3],

            expectedEmployees[8],

            expectedEmployees[13],

            expectedEmployees[18]

        ];


        const result = await traversePages(

            expectedFinance,

            5,

            [4]

        );


        expect(result.collected.length).toBe(4);


        for (const record of result.collected) {

            expect(record[2]).toBe('Finance');

        }


        searchScenariosValidated++;

        validatedScenarios++;

        console.log('Leading and Trailing Spaces: PASS');
        console.log('Matching Finance Employees: 4');
        console.log('DWH_010 - PASS');

    });


    // DWH_011 - Multi-page search results

    await test.step('DWH_011 - Verify multi-page search', async () => {

        await applySearch('Employee 01', 10);


        const expectedSearchResults =
            expectedEmployees.slice(9, 19);


        const result = await traversePages(

            expectedSearchResults,

            5,

            [5, 5]

        );


        expect(result.processedPages).toBe(2);

        expect(result.nextClicks).toBe(1);

        expect(result.collected.length).toBe(10);


        expect(result.collected[0][0]).toBe('EMP010');

        expect(result.collected[9][0]).toBe('EMP019');


        searchScenariosValidated++;

        validatedScenarios++;

        console.log('Search: Employee 01');
        console.log('Matching Records: 10');
        console.log('Processed Pages: 2');
        console.log('Next Button Clicks: 1');
        console.log('DWH_011 - PASS');

    });


    // DWH_012 - Dynamic page-size changes

    await test.step('DWH_012 - Verify different page sizes', async () => {

        // Changing the search while on page 2
        // must restore page 1.

        await applySearch('', 23);


        const scenarios = [

            {

                size: 10,

                counts: [10, 10, 3]

            },

            {

                size: 25,

                counts: [23]

            },

            {

                size: 5,

                counts: [5, 5, 5, 5, 3]

            }

        ];


        for (const scenario of scenarios) {

            await pageSizeDropdown.selectOption(

                String(scenario.size)

            );


            await expect(currentPage).toHaveText('1');


            const result = await traversePages(

                expectedEmployees,

                scenario.size,

                scenario.counts

            );


            expect(result.collected.length).toBe(23);

            expect(result.pageCounts).toEqual(

                scenario.counts

            );


            pageSizeScenariosValidated++;


            console.log(

                'Page Size:', scenario.size,

                '| Pages:', result.processedPages,

                '| Records:', result.collected.length,

                '| PASS'

            );

        }


        expect(pageSizeScenariosValidated).toBe(3);


        validatedScenarios++;

        console.log('DWH_012 - PASS');

    });


    // DWH_013 - Backward navigation

    await test.step('DWH_013 - Verify backward navigation', async () => {

        await expect(currentPage).toHaveText('5');


        const backwardSequence = [5];

        let expectedPage = 5;


        while (

            await previousButton.isEnabled() &&

            backwardClicks < 100

        ) {

            await previousButton.click();

            backwardClicks++;

            expectedPage--;


            await expect(currentPage).toHaveText(

                String(expectedPage)

            );


            const startIndex =
                (expectedPage - 1) * 5;


            expect(await readCurrentPage()).toEqual(

                expectedEmployees.slice(

                    startIndex,

                    startIndex + 5

                )

            );


            backwardSequence.push(expectedPage);


            console.log(

                'Backward Page:', expectedPage,

                '| PASS'

            );

        }


        expect(backwardClicks).toBe(4);

        expect(backwardSequence).toEqual(

            [5, 4, 3, 2, 1]

        );


        await expect(previousButton).toBeDisabled();

        await expect(nextButton).toBeEnabled();


        validatedScenarios++;

        console.log(
            'Backward Sequence:',
            backwardSequence
        );

        console.log('Previous Button Clicks:', backwardClicks);
        console.log('DWH_013 - PASS');

    });


    // DWH_014 - Bounded do-while termination

    await test.step('DWH_014 - Verify safety limit', async () => {

        await resetButton.click();


        const maximumProcessedPages = 2;

        let processedPages = 0;

        let hasNext = false;

        const partialRecords = [];


        // Intentionally process only two pages.

        do {

            const records = await readCurrentPage();


            expect(records).toEqual(

                expectedEmployees.slice(

                    processedPages * 5,

                    processedPages * 5 + 5

                )

            );


            partialRecords.push(...records);

            processedPages++;


            hasNext = await nextButton.isEnabled();


            if (
                hasNext &&
                processedPages < maximumProcessedPages
            ) {

                await nextButton.click();


                await expect(currentPage).toHaveText(

                    String(processedPages + 1)

                );

            }

        } while (

            hasNext &&

            processedPages < maximumProcessedPages

        );


        expect(processedPages).toBe(2);

        expect(partialRecords.length).toBe(10);

        expect(partialRecords).toEqual(

            expectedEmployees.slice(0, 10)

        );


        expect(hasNext).toBe(true);


        await expect(currentPage).toHaveText('2');

        await expect(nextButton).toBeEnabled();


        validatedScenarios++;

        console.log('Maximum Allowed Pages: 2');
        console.log('Actual Processed Pages: 2');
        console.log('Partial Records Verified: 10');
        console.log('Stopped At Page: 2');
        console.log('Additional Pages Available: true');
        console.log('Safety Limit Respected: true');
        console.log('DWH_014 - PASS');

    });


    // DWH_015 - Verify application reset

    await test.step('DWH_015 - Verify application reset', async () => {

        // Modify application state before resetting.

        await pageSizeDropdown.selectOption('10');

        await applySearch('QA', 5);


        await expect(searchInput).toHaveValue('QA');

        await expect(totalRecords).toHaveText('5');


        await resetButton.click();


        await expect(searchInput).toHaveValue('');

        await expect(pageSizeDropdown).toHaveValue('5');

        await expect(totalRecords).toHaveText('23');

        await expect(totalPages).toHaveText('5');

        await expect(currentPage).toHaveText('1');

        await expect(rows).toHaveCount(5);


        await expect(noRecords).toBeHidden();

        await expect(previousButton).toBeDisabled();

        await expect(nextButton).toBeEnabled();


        await expect(recordRange).toHaveText(

            'Showing 1 to 5 of 23 records'

        );


        expect(await readCurrentPage()).toEqual(

            expectedEmployees.slice(0, 5)

        );


        validatedScenarios++;

        console.log('Search Restored: Empty');
        console.log('Default Page Size Restored: 5');
        console.log('Total Records Restored: 23');
        console.log('Current Page Restored: 1');
        console.log('Application Reset: PASS');
        console.log('DWH_015 - PASS');

    });


    // FINAL ASSERTIONS

    expect(validatedScenarios).toBe(15);

    expect(fullDatasetTraversals).toBe(5);

    expect(searchScenariosValidated).toBe(6);

    expect(pageSizeScenariosValidated).toBe(3);

    expect(backwardClicks).toBe(4);

    expect(totalPagesProcessed).toBe(21);

    expect(totalRecordsVerified).toBe(140);

    expect(totalNextClicks).toBe(11);


    // FINAL EXECUTION SUMMARY

    console.log('==============================');

    console.log('DO-WHILE LOOP PLAYWRIGHT VALIDATION SUMMARY');

    console.log('==============================');


    console.log('Total Scenarios: 15');

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Failed Scenarios:', 15 - validatedScenarios);

    console.log('Unique Employee Records: 23');

    console.log('Active Employees: 18');

    console.log('Inactive Employees: 5');

    console.log('Initial Pages Verified: 5');

    console.log('Initial Page Record Counts: [5, 5, 5, 5, 3]');

    console.log('Complete Dataset Traversals:', fullDatasetTraversals);

    console.log('Search Scenarios Verified:', searchScenariosValidated);

    console.log('Page Size Scenarios Verified:', pageSizeScenariosValidated);

    console.log('Total Traversal Pages Verified:', totalPagesProcessed);

    console.log('Total Traversal Records Verified:', totalRecordsVerified);

    console.log('Total Traversal Next Clicks:', totalNextClicks);

    console.log('Backward Navigation Clicks:', backwardClicks);

    console.log('Single Page Validation: PASS');

    console.log('Guaranteed First Execution: PASS');

    console.log('Empty Dataset Protection: PASS');

    console.log('Employee ID Search: PASS');

    console.log('Department Search: PASS');

    console.log('Case Insensitive Search: PASS');

    console.log('Whitespace Handling: PASS');

    console.log('Multi-Page Search: PASS');

    console.log('Employee Data Integrity: PASS');

    console.log('Duplicate ID Validation: PASS');

    console.log('Safety Limit Validation: PASS');

    console.log('Application Reset Validation: PASS');


    console.log(

        'Scenario Pass Percentage:',

        validatedScenarios / 15 * 100 + '%'

    );


    console.log('==============================');

    console.log('LOOP_003 - PASSED');

    console.log('==============================');

});



// LESSON 25.10.4 - Data-Driven Login Using for...of

test('LOOP_004 - Verify data-driven login using for of loops', async ({ page }) => {

    test.setTimeout(300000);

    // APPLICATION SETUP

    await page.setContent(`

        <!DOCTYPE html>
        <html>

        <head>

            <title>Employee Access Portal</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f4f6f9;
                    padding: 40px;
                    color: #243247;
                }

                .container {
                    max-width: 650px;
                    margin: auto;
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 4px 15px #00000015;
                }

                h1, h2 {
                    color: #17365d;
                }

                label {
                    display: block;
                    margin: 12px 0 6px;
                }

                input[type="text"],
                input[type="password"] {
                    width: 100%;
                    padding: 12px;
                    box-sizing: border-box;
                    border: 1px solid #b9c5d3;
                    border-radius: 5px;
                }

                button {
                    padding: 10px 18px;
                    background: #245a91;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    margin: 8px 0;
                }

                #loginButton {
                    width: 100%;
                }

                .error {
                    color: #b42318;
                    background: #fff1f0;
                    padding: 12px;
                    border-radius: 5px;
                }

                .success {
                    color: #16803b;
                    background: #eef9f0;
                    padding: 12px;
                    border-radius: 5px;
                }

                .permission {
                    padding: 12px;
                    border-bottom: 1px solid #ddd;
                    display: flex;
                    justify-content: space-between;
                }

                .granted {
                    color: green;
                    font-weight: bold;
                }

                .restricted {
                    color: #b42318;
                    font-weight: bold;
                }

                [hidden] {
                    display: none !important;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Access Portal</h1>

                <section id="loginPanel">

                    <h2>Login</h2>

                    <label for="username">Username</label>

                    <input id="username" type="text">

                    <label for="password">Password</label>

                    <input id="password" type="password">

                    <button
                        id="togglePassword"
                        type="button"
                    >
                        Show Password
                    </button>

                    <label>

                        <input
                            type="checkbox"
                            id="remember"
                        >

                        Remember me

                    </label>

                    <button id="loginButton">
                        Login
                    </button>

                </section>

                <p id="message" hidden></p>

                <section id="dashboardPanel" hidden>

                    <h2>Employee Dashboard</h2>

                    <p>
                        Welcome,
                        <strong id="loggedInUser"></strong>
                    </p>

                    <p>
                        Role:
                        <strong id="userRole"></strong>
                    </p>

                    <p>
                        Account Status:
                        <strong id="accountStatus"></strong>
                    </p>

                    <h3>Module Permissions</h3>

                    <div id="permissions"></div>

                    <button id="logoutButton">
                        Logout
                    </button>

                </section>

                <button id="resetButton">
                    Reset Application
                </button>

                <p>
                    Login Attempts:
                    <span id="loginAttempts">0</span>
                </p>

            </div>

            <script>

                const accounts = [

                    {
                        username: 'Admin',
                        password: 'Admin@123',
                        role: 'Administrator',
                        status: 'Active',
                        permissions: [
                            'Dashboard',
                            'Employee Records',
                            'Payroll',
                            'Leave Management',
                            'Settings'
                        ]
                    },

                    {
                        username: 'HRManager',
                        password: 'HR@123',
                        role: 'HR Manager',
                        status: 'Active',
                        permissions: [
                            'Dashboard',
                            'Employee Records',
                            'Payroll',
                            'Leave Management'
                        ]
                    },

                    {
                        username: 'Employee',
                        password: 'Emp@123',
                        role: 'Employee',
                        status: 'Active',
                        permissions: [
                            'Dashboard',
                            'Leave Management'
                        ]
                    },

                    {
                        username: 'LockedUser',
                        password: 'Lock@123',
                        role: 'Employee',
                        status: 'Locked',
                        permissions: []
                    },

                    {
                        username: 'InactiveUser',
                        password: 'Inactive@123',
                        role: 'Employee',
                        status: 'Inactive',
                        permissions: []
                    }

                ];

                const modules = [
                    'Dashboard',
                    'Employee Records',
                    'Payroll',
                    'Leave Management',
                    'Settings'
                ];

                const usernameInput =
                    document.getElementById('username');

                const passwordInput =
                    document.getElementById('password');

                const rememberCheckbox =
                    document.getElementById('remember');

                const loginPanel =
                    document.getElementById('loginPanel');

                const dashboardPanel =
                    document.getElementById('dashboardPanel');

                const message =
                    document.getElementById('message');

                const togglePassword =
                    document.getElementById('togglePassword');

                let loginAttempts = 0;

                let currentUser = null;


                function showMessage(text, type) {

                    message.textContent = text;

                    message.className = type;

                    message.hidden = false;

                }


                function clearMessage() {

                    message.textContent = '';

                    message.className = '';

                    message.hidden = true;

                }


                function resetPasswordVisibility() {

                    passwordInput.type = 'password';

                    togglePassword.textContent =
                        'Show Password';

                }


                function renderDashboard(account) {

                    currentUser = account;

                    loginPanel.hidden = true;

                    dashboardPanel.hidden = false;

                    document.getElementById(
                        'loggedInUser'
                    ).textContent = account.username;

                    document.getElementById(
                        'userRole'
                    ).textContent = account.role;

                    document.getElementById(
                        'accountStatus'
                    ).textContent = account.status;

                    const permissionContainer =
                        document.getElementById('permissions');

                    permissionContainer.replaceChildren();

                    for (const module of modules) {

                        const row =
                            document.createElement('div');

                        row.className = 'permission';

                        const moduleName =
                            document.createElement('span');

                        moduleName.className = 'module-name';

                        moduleName.textContent = module;

                        const access =
                            document.createElement('span');

                        const allowed =
                            account.permissions.includes(module);

                        access.className =
                            allowed ? 'granted' : 'restricted';

                        access.textContent =
                            allowed ? 'Granted' : 'Restricted';

                        row.appendChild(moduleName);

                        row.appendChild(access);

                        permissionContainer.appendChild(row);

                    }

                }


                document.getElementById(
                    'loginButton'
                ).addEventListener('click', () => {

                    loginAttempts++;

                    document.getElementById(
                        'loginAttempts'
                    ).textContent = loginAttempts;

                    const username =
                        usernameInput.value.trim();

                    const password =
                        passwordInput.value;

                    if (username === '') {

                        showMessage(
                            'Username is required',
                            'error'
                        );

                        return;

                    }

                    if (password.trim() === '') {

                        showMessage(
                            'Password is required',
                            'error'
                        );

                        return;

                    }

                    const account = accounts.find(user =>

                        user.username === username &&
                        user.password === password

                    );

                    if (!account) {

                        showMessage(
                            'Invalid credentials',
                            'error'
                        );

                        return;

                    }

                    if (account.status === 'Locked') {

                        showMessage(
                            'Account is locked',
                            'error'
                        );

                        return;

                    }

                    if (account.status === 'Inactive') {

                        showMessage(
                            'Account is inactive',
                            'error'
                        );

                        return;

                    }

                    renderDashboard(account);

                    showMessage(
                        'Login successful',
                        'success'
                    );

                });


                togglePassword.addEventListener(
                    'click',
                    () => {

                        const visible =
                            passwordInput.type === 'text';

                        passwordInput.type =
                            visible ? 'password' : 'text';

                        togglePassword.textContent =
                            visible
                                ? 'Show Password'
                                : 'Hide Password';

                    }
                );


                document.getElementById(
                    'logoutButton'
                ).addEventListener('click', () => {

                    currentUser = null;

                    dashboardPanel.hidden = true;

                    loginPanel.hidden = false;

                    if (!rememberCheckbox.checked) {

                        usernameInput.value = '';

                    } else {

                        usernameInput.value =
                            usernameInput.value.trim();

                    }

                    passwordInput.value = '';

                    resetPasswordVisibility();

                    document.getElementById(
                        'permissions'
                    ).replaceChildren();

                    document.getElementById(
                        'loggedInUser'
                    ).textContent = '';

                    document.getElementById(
                        'userRole'
                    ).textContent = '';

                    document.getElementById(
                        'accountStatus'
                    ).textContent = '';

                    clearMessage();

                });


                document.getElementById(
                    'resetButton'
                ).addEventListener('click', () => {

                    currentUser = null;

                    loginAttempts = 0;

                    usernameInput.value = '';

                    passwordInput.value = '';

                    rememberCheckbox.checked = false;

                    loginPanel.hidden = false;

                    dashboardPanel.hidden = true;

                    resetPasswordVisibility();

                    clearMessage();

                    document.getElementById(
                        'loginAttempts'
                    ).textContent = '0';

                    document.getElementById(
                        'permissions'
                    ).replaceChildren();

                    document.getElementById(
                        'loggedInUser'
                    ).textContent = '';

                    document.getElementById(
                        'userRole'
                    ).textContent = '';

                    document.getElementById(
                        'accountStatus'
                    ).textContent = '';

                });

            </script>

        </body>

        </html>

    `);


    console.log('==============================');
    console.log('EMPLOYEE ACCESS PORTAL LOADED');
    console.log('==============================');


    // LOCATORS

    const usernameInput =
        page.getByLabel('Username', { exact: true });

    const passwordInput =
        page.getByLabel('Password', { exact: true });

    const rememberCheckbox =
        page.getByLabel('Remember me');

    const loginButton =
        page.getByRole('button', {
            name: 'Login',
            exact: true
        });

    const logoutButton =
        page.getByRole('button', {
            name: 'Logout',
            exact: true
        });

    const resetButton =
        page.getByRole('button', {
            name: 'Reset Application',
            exact: true
        });

    const loginPanel =
        page.locator('#loginPanel');

    const dashboardPanel =
        page.locator('#dashboardPanel');

    const message =
        page.locator('#message');

    const attemptsLocator =
        page.locator('#loginAttempts');


    // INITIAL APPLICATION VALIDATION

    await expect(
        page.getByRole('heading', {
            name: 'Employee Access Portal'
        })
    ).toBeVisible();

    await expect(loginPanel).toBeVisible();

    await expect(dashboardPanel).toBeHidden();

    await expect(usernameInput).toHaveValue('');

    await expect(passwordInput).toHaveValue('');

    await expect(passwordInput)
        .toHaveAttribute('type', 'password');

    await expect(rememberCheckbox).not.toBeChecked();

    await expect(attemptsLocator).toHaveText('0');


    // PASSWORD VISIBILITY VALIDATION

    await passwordInput.fill('DemoPassword');

    await page.getByRole('button', {
        name: 'Show Password',
        exact: true
    }).click();

    await expect(passwordInput)
        .toHaveAttribute('type', 'text');

    await page.getByRole('button', {
        name: 'Hide Password',
        exact: true
    }).click();

    await expect(passwordInput)
        .toHaveAttribute('type', 'password');

    await passwordInput.clear();

    console.log('Password Visibility Validation: PASS');


    // INDEPENDENT EXPECTED PERMISSIONS

    const expectedPermissions = {

        Administrator: [
            'Granted',
            'Granted',
            'Granted',
            'Granted',
            'Granted'
        ],

        'HR Manager': [
            'Granted',
            'Granted',
            'Granted',
            'Granted',
            'Restricted'
        ],

        Employee: [
            'Granted',
            'Restricted',
            'Restricted',
            'Granted',
            'Restricted'
        ]

    };


    const expectedModules = [
        'Dashboard',
        'Employee Records',
        'Payroll',
        'Leave Management',
        'Settings'
    ];


    // DATA-DRIVEN LOGIN SCENARIOS

    const scenarios = [

        {
            id: 'FOL_001',
            description: 'Valid administrator login',
            username: 'Admin',
            password: 'Admin@123',
            expected: 'Login successful',
            role: 'Administrator'
        },

        {
            id: 'FOL_002',
            description: 'Valid HR Manager login',
            username: 'HRManager',
            password: 'HR@123',
            expected: 'Login successful',
            role: 'HR Manager'
        },

        {
            id: 'FOL_003',
            description: 'Valid employee login',
            username: 'Employee',
            password: 'Emp@123',
            expected: 'Login successful',
            role: 'Employee'
        },

        {
            id: 'FOL_004',
            description: 'Invalid username',
            username: 'WrongUser',
            password: 'Admin@123',
            expected: 'Invalid credentials'
        },

        {
            id: 'FOL_005',
            description: 'Invalid password',
            username: 'Admin',
            password: 'WrongPassword',
            expected: 'Invalid credentials'
        },

        {
            id: 'FOL_006',
            description: 'Both credentials invalid',
            username: 'WrongUser',
            password: 'WrongPassword',
            expected: 'Invalid credentials'
        },

        {
            id: 'FOL_007',
            description: 'Empty username',
            username: '',
            password: 'Admin@123',
            expected: 'Username is required'
        },

        {
            id: 'FOL_008',
            description: 'Empty password',
            username: 'Admin',
            password: '',
            expected: 'Password is required'
        },

        {
            id: 'FOL_009',
            description: 'Both fields empty',
            username: '',
            password: '',
            expected: 'Username is required'
        },

        {
            id: 'FOL_010',
            description: 'Whitespace username',
            username: '   ',
            password: 'Admin@123',
            expected: 'Username is required'
        },

        {
            id: 'FOL_011',
            description: 'Whitespace password',
            username: 'Admin',
            password: '   ',
            expected: 'Password is required'
        },

        {
            id: 'FOL_012',
            description: 'Incorrect username case',
            username: 'admin',
            password: 'Admin@123',
            expected: 'Invalid credentials'
        },

        {
            id: 'FOL_013',
            description: 'Incorrect password case',
            username: 'Admin',
            password: 'admin@123',
            expected: 'Invalid credentials'
        },

        {
            id: 'FOL_014',
            description: 'Locked account',
            username: 'LockedUser',
            password: 'Lock@123',
            expected: 'Account is locked'
        },

        {
            id: 'FOL_015',
            description: 'Inactive account',
            username: 'InactiveUser',
            password: 'Inactive@123',
            expected: 'Account is inactive'
        },

        {
            id: 'FOL_016',
            description: 'Username with spaces',
            username: '  Admin  ',
            password: 'Admin@123',
            expected: 'Login successful',
            role: 'Administrator'
        },

        {
            id: 'FOL_017',
            description: 'Password with spaces',
            username: 'Admin',
            password: ' Admin@123 ',
            expected: 'Invalid credentials'
        },

        {
            id: 'FOL_018',
            description: 'Remember me enabled',
            username: 'HRManager',
            password: 'HR@123',
            remember: true,
            expected: 'Login successful',
            role: 'HR Manager'
        },

        {
            id: 'FOL_019',
            description: 'Remember me disabled',
            username: 'Employee',
            password: 'Emp@123',
            remember: false,
            expected: 'Login successful',
            role: 'Employee'
        },

        {
            id: 'FOL_020',
            description: 'Recovery after failed login',
            username: 'Admin',
            password: 'Admin@123',
            expected: 'Login successful',
            role: 'Administrator',
            preconditionFailure: true
        }

    ];


    // EXECUTION COUNTERS

    let passedScenarios = 0;

    let successfulLogins = 0;

    let rejectedLogins = 0;

    let validationErrors = 0;

    let invalidCredentials = 0;

    let lockedAccounts = 0;

    let inactiveAccounts = 0;

    let completedLogouts = 0;

    let permissionChecks = 0;

    let grantedPermissions = 0;

    let restrictedPermissions = 0;

    let rememberedUsernames = 0;

    let clearedUsernames = 0;

    let recoveryFailures = 0;

    let expectedAttempts = 0;

    const validatedScenarioIds = [];


    // REUSABLE PERMISSION VALIDATION

    async function verifyPermissions(role) {

        const permissionRows =
            page.locator('#permissions .permission');

        const expectedAccess =
            expectedPermissions[role];

        await expect(permissionRows).toHaveCount(5);

        for (
            const [index, module]
            of expectedModules.entries()
        ) {

            const row =
                permissionRows.nth(index);

            const expected =
                expectedAccess[index];

            await expect(
                row.locator('.module-name')
            ).toHaveText(module);

            await expect(
                row.locator('span').nth(1)
            ).toHaveText(expected);

            const actual =
                await row.locator('span')
                    .nth(1)
                    .innerText();

            expect(actual).toBe(expected);

            if (actual === 'Granted') {

                grantedPermissions++;

                await expect(
                    row.locator('span').nth(1)
                ).toHaveClass('granted');

            } else {

                restrictedPermissions++;

                await expect(
                    row.locator('span').nth(1)
                ).toHaveClass('restricted');

            }

            permissionChecks++;

            console.log(
                'Module:', module,
                '| Access:', actual,
                '| PASS'
            );

        }

    }


    // MAIN DATA-DRIVEN FOR OF LOOP

    for (const scenario of scenarios) {

        await test.step(

            scenario.id + ' - ' + scenario.description,

            async () => {

                console.log('==============================');

                console.log('Scenario:', scenario.id);

                console.log(
                    'Description:',
                    scenario.description
                );

                await expect(loginPanel).toBeVisible();

                await expect(dashboardPanel).toBeHidden();


                // Explicitly establish a failed login
                // before testing recovery.

                if (scenario.preconditionFailure) {

                    await usernameInput.fill('Admin');

                    await passwordInput.fill('Incorrect');

                    await rememberCheckbox.uncheck();

                    await loginButton.click();

                    expectedAttempts++;

                    await expect(message).toHaveText(
                        'Invalid credentials'
                    );

                    await expect(dashboardPanel)
                        .toBeHidden();

                    await expect(attemptsLocator)
                        .toHaveText(String(expectedAttempts));

                    recoveryFailures++;

                    console.log(
                        'Recovery Precondition: PASS'
                    );

                }


                // Enter scenario-specific test data

                await usernameInput.fill(
                    scenario.username
                );

                await passwordInput.fill(
                    scenario.password
                );


                const remember =
                    scenario.remember ?? false;


                await rememberCheckbox.setChecked(
                    remember
                );


                await expect(usernameInput)
                    .toHaveValue(scenario.username);

                await expect(passwordInput)
                    .toHaveValue(scenario.password);

                if (remember) {

                    await expect(rememberCheckbox)
                        .toBeChecked();

                } else {

                    await expect(rememberCheckbox)
                        .not.toBeChecked();

                }


                // Submit login request

                await loginButton.click();

                expectedAttempts++;


                // Verify expected result

                await expect(message).toBeVisible();

                await expect(message)
                    .toHaveText(scenario.expected);


                const actualMessage =
                    await message.innerText();

                expect(actualMessage)
                    .toBe(scenario.expected);


                await expect(attemptsLocator)
                    .toHaveText(String(expectedAttempts));


                // POSITIVE LOGIN VALIDATION

                if (
                    scenario.expected ===
                    'Login successful'
                ) {

                    successfulLogins++;

                    await expect(loginPanel)
                        .toBeHidden();

                    await expect(dashboardPanel)
                        .toBeVisible();

                    await expect(message)
                        .toHaveClass('success');

                    await expect(
                        page.getByRole('heading', {
                            name: 'Employee Dashboard'
                        })
                    ).toBeVisible();

                    await expect(
                        page.locator('#loggedInUser')
                    ).toHaveText(
                        scenario.username.trim()
                    );

                    await expect(
                        page.locator('#userRole')
                    ).toHaveText(scenario.role);

                    await expect(
                        page.locator('#accountStatus')
                    ).toHaveText('Active');


                    console.log(
                        'Authenticated User:',
                        scenario.username.trim()
                    );

                    console.log(
                        'Expected Role:',
                        scenario.role
                    );


                    // Verify role-based permissions

                    await verifyPermissions(
                        scenario.role
                    );


                    // LOGOUT AND STATE RESTORATION

                    await logoutButton.click();

                    await expect(loginPanel)
                        .toBeVisible();

                    await expect(dashboardPanel)
                        .toBeHidden();

                    await expect(message)
                        .toBeHidden();

                    await expect(passwordInput)
                        .toHaveValue('');

                    await expect(passwordInput)
                        .toHaveAttribute(
                            'type',
                            'password'
                        );

                    await expect(
                        page.locator(
                            '#permissions .permission'
                        )
                    ).toHaveCount(0);

                    await expect(
                        page.locator('#loggedInUser')
                    ).toHaveText('');


                    if (remember) {

                        await expect(usernameInput)
                            .toHaveValue(
                                scenario.username.trim()
                            );

                        rememberedUsernames++;

                        console.log(
                            'Remember Username: PASS'
                        );

                    } else {

                        await expect(usernameInput)
                            .toHaveValue('');

                        clearedUsernames++;

                        console.log(
                            'Clear Username: PASS'
                        );

                    }

                    completedLogouts++;

                    console.log('Logout Validation: PASS');

                } else {

                    // NEGATIVE LOGIN VALIDATION

                    rejectedLogins++;

                    await expect(loginPanel)
                        .toBeVisible();

                    await expect(dashboardPanel)
                        .toBeHidden();

                    await expect(logoutButton)
                        .toBeHidden();

                    await expect(message)
                        .toHaveClass('error');

                    await expect(
                        page.locator(
                            '#permissions .permission'
                        )
                    ).toHaveCount(0);

                    await expect(
                        page.locator('#loggedInUser')
                    ).toHaveText('');


                    switch (actualMessage) {

                        case 'Username is required':

                        case 'Password is required':

                            validationErrors++;

                            break;

                        case 'Invalid credentials':

                            invalidCredentials++;

                            break;

                        case 'Account is locked':

                            lockedAccounts++;

                            break;

                        case 'Account is inactive':

                            inactiveAccounts++;

                            break;

                        default:

                            throw new Error(
                                'Unexpected login result: ' +
                                actualMessage
                            );

                    }

                    console.log(
                        'Dashboard Access Denied: PASS'
                    );

                }


                // Record successful scenario validation

                passedScenarios++;

                validatedScenarioIds.push(
                    scenario.id
                );

                console.log(
                    'Expected Result:',
                    scenario.expected
                );

                console.log(
                    'Actual Result:',
                    actualMessage
                );

                console.log(scenario.id + ' - PASS');

            }

        );

    }


    // FINAL DATA VALIDATION

    expect(scenarios.length).toBe(20);

    expect(passedScenarios).toBe(20);

    expect(successfulLogins).toBe(7);

    expect(rejectedLogins).toBe(13);

    expect(validationErrors).toBe(5);

    expect(invalidCredentials).toBe(6);

    expect(lockedAccounts).toBe(1);

    expect(inactiveAccounts).toBe(1);

    expect(completedLogouts).toBe(7);

    expect(permissionChecks).toBe(35);

    expect(grantedPermissions).toBe(27);

    expect(restrictedPermissions).toBe(8);

    expect(rememberedUsernames).toBe(1);

    expect(clearedUsernames).toBe(6);

    expect(recoveryFailures).toBe(1);

    expect(expectedAttempts).toBe(21);


    expect(
        new Set(validatedScenarioIds).size
    ).toBe(20);


    expect(validatedScenarioIds).toEqual(

        scenarios.map(scenario => scenario.id)

    );


    expect(
        successfulLogins + rejectedLogins
    ).toBe(20);


    expect(
        validationErrors +
        invalidCredentials +
        lockedAccounts +
        inactiveAccounts
    ).toBe(13);


    expect(
        grantedPermissions +
        restrictedPermissions
    ).toBe(35);


    await expect(attemptsLocator)
        .toHaveText('21');


    // APPLICATION RESET VALIDATION

    await test.step(

        'Verify final application reset',

        async () => {

            await resetButton.click();

            await expect(loginPanel).toBeVisible();

            await expect(dashboardPanel).toBeHidden();

            await expect(usernameInput).toHaveValue('');

            await expect(passwordInput).toHaveValue('');

            await expect(rememberCheckbox)
                .not.toBeChecked();

            await expect(message).toBeHidden();

            await expect(attemptsLocator).toHaveText('0');

            await expect(
                page.locator('#permissions .permission')
            ).toHaveCount(0);

            await expect(passwordInput)
                .toHaveAttribute('type', 'password');

            console.log('Application Reset: PASS');

        }

    );


    // FINAL EXECUTION SUMMARY

    console.log('==============================');

    console.log('FOR OF LOOP PLAYWRIGHT VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Passed Scenarios:', passedScenarios);

    console.log(
        'Failed Scenarios:',
        scenarios.length - passedScenarios
    );

    console.log('Successful Logins:', successfulLogins);

    console.log('Rejected Logins:', rejectedLogins);

    console.log('Mandatory Field Errors:', validationErrors);

    console.log('Invalid Credentials:', invalidCredentials);

    console.log('Locked Accounts:', lockedAccounts);

    console.log('Inactive Accounts:', inactiveAccounts);

    console.log('Completed Logouts:', completedLogouts);

    console.log('Permission Checks:', permissionChecks);

    console.log('Granted Permissions:', grantedPermissions);

    console.log(
        'Restricted Permissions:',
        restrictedPermissions
    );

    console.log(
        'Remembered Usernames:',
        rememberedUsernames
    );

    console.log(
        'Cleared Usernames:',
        clearedUsernames
    );

    console.log('Recovery Precondition Failures:', recoveryFailures);

    console.log('Total Login Attempts:', expectedAttempts);

    console.log('Password Visibility: PASS');

    console.log('Role-Based Access Validation: PASS');

    console.log('Negative Login Validation: PASS');

    console.log('Logout Validation: PASS');

    console.log('Remember Me Validation: PASS');

    console.log('Failed Login Recovery: PASS');

    console.log('Application Reset: PASS');

    console.log(

        'Scenario Pass Percentage:',

        passedScenarios / scenarios.length * 100 + '%'

    );

    console.log('==============================');

    console.log('LOOP_004 - PASSED');

    console.log('==============================');

});



// LESSON 25.10.5 - Dynamic Form Validation Using for...in

test('LOOP_005 - Verify dynamic registration using for in loops', async ({ page }) => {

    test.setTimeout(600000);

    // APPLICATION SETUP

    await page.setContent(`

        <!DOCTYPE html>
        <html>
        <head>

            <title>Employee Registration System</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f4f6f9;
                    padding: 30px;
                    color: #243247;
                }

                .container {
                    max-width: 1000px;
                    margin: auto;
                    background: white;
                    padding: 25px;
                    border-radius: 10px;
                }

                h1, h2 {
                    color: #17365d;
                }

                .form-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                }

                .field {
                    margin-bottom: 10px;
                }

                .field > label {
                    display: block;
                    margin-bottom: 6px;
                }

                input[type="text"],
                input[type="email"],
                input[type="number"],
                select {
                    width: 100%;
                    padding: 10px;
                    box-sizing: border-box;
                    border: 1px solid #b9c5d3;
                    border-radius: 5px;
                }

                fieldset {
                    border: 1px solid #b9c5d3;
                    margin: 15px 0;
                    padding: 15px;
                }

                button {
                    background: #245a91;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    padding: 12px 18px;
                    margin: 10px 5px 10px 0;
                    cursor: pointer;
                }

                .error {
                    color: #b42318;
                    font-size: 13px;
                    margin-top: 5px;
                }

                .success {
                    color: green;
                    font-weight: bold;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 15px;
                }

                th {
                    background: #17365d;
                    color: white;
                    text-align: left;
                }

                td, th {
                    padding: 10px;
                    border-bottom: 1px solid #ddd;
                }

                .summary {
                    display: flex;
                    gap: 20px;
                    background: #eef3f9;
                    padding: 15px;
                    margin-top: 20px;
                }

                [hidden] {
                    display: none !important;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Registration System</h1>

                <form id="registrationForm" novalidate>

                    <div class="form-grid">

                        <div class="field">
                            <label for="employeeId">
                                Employee ID
                            </label>
                            <input id="employeeId" type="text">
                            <div id="error-employeeId"
                                 class="error"></div>
                        </div>

                        <div class="field">
                            <label for="employeeName">
                                Employee Name
                            </label>
                            <input id="employeeName" type="text">
                            <div id="error-employeeName"
                                 class="error"></div>
                        </div>

                        <div class="field">
                            <label for="email">Email</label>
                            <input id="email" type="email">
                            <div id="error-email"
                                 class="error"></div>
                        </div>

                        <div class="field">
                            <label for="age">Age</label>
                            <input id="age" type="number" step="any">
                            <div id="error-age"
                                 class="error"></div>
                        </div>

                        <div class="field">
                            <label for="salary">Salary</label>
                            <input id="salary" type="number">
                            <div id="error-salary"
                                 class="error"></div>
                        </div>

                        <div class="field">
                            <label for="department">
                                Department
                            </label>

                            <select id="department">
                                <option value="">
                                    Select Department
                                </option>
                                <option value="HR">HR</option>
                                <option value="QA">QA</option>
                                <option value="Development">
                                    Development
                                </option>
                                <option value="Finance">
                                    Finance
                                </option>
                                <option value="IT">IT</option>
                            </select>

                            <div id="error-department"
                                 class="error"></div>
                        </div>

                    </div>

                    <fieldset>

                        <legend>Employment Type</legend>

                        <label>
                            <input type="radio"
                                   name="employmentType"
                                   value="Full Time">
                            Full Time
                        </label>

                        <label>
                            <input type="radio"
                                   name="employmentType"
                                   value="Part Time">
                            Part Time
                        </label>

                        <label>
                            <input type="radio"
                                   name="employmentType"
                                   value="Contract">
                            Contract
                        </label>

                        <div id="error-employmentType"
                             class="error"></div>

                    </fieldset>

                    <p>
                        <label>
                            <input type="checkbox"
                                   id="active"
                                   checked>
                            Active Employee
                        </label>
                    </p>

                    <p>
                        <label>
                            <input type="checkbox" id="terms">
                            Accept Terms and Conditions
                        </label>
                    </p>

                    <div id="error-terms" class="error"></div>

                    <button type="submit" id="registerButton">
                        Register Employee
                    </button>

                    <button type="button" id="clearButton">
                        Clear Form
                    </button>

                    <button type="button" id="resetButton">
                        Reset Application
                    </button>

                </form>

                <p id="message" hidden></p>

                <div class="summary">

                    <span>
                        Registered:
                        <strong id="totalEmployees">0</strong>
                    </span>

                    <span>
                        Active:
                        <strong id="activeEmployees">0</strong>
                    </span>

                    <span>
                        Inactive:
                        <strong id="inactiveEmployees">0</strong>
                    </span>

                    <span>
                        Payroll:
                        <strong id="totalPayroll">0</strong>
                    </span>

                </div>

                <h2>Registered Employees</h2>

                <table id="employeeTable">

                    <thead>
                        <tr>
                            <th>Employee ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Salary</th>
                            <th>Department</th>
                            <th>Employment Type</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody id="employeeRows"></tbody>

                </table>

                <p id="emptyState">No Employees Registered</p>

            </div>


            <script>

                const employees = [];

                const form =
                    document.getElementById('registrationForm');

                const message =
                    document.getElementById('message');

                const errorFields = [
                    'employeeId',
                    'employeeName',
                    'email',
                    'age',
                    'salary',
                    'department',
                    'employmentType',
                    'terms'
                ];


                function clearErrors() {

                    for (const field of errorFields) {

                        document.getElementById(
                            'error-' + field
                        ).textContent = '';

                    }

                }


                function showMessage(text, type) {

                    message.textContent = text;

                    message.className = type;

                    message.hidden = false;

                }


                function clearForm() {

                    form.reset();

                    clearErrors();

                    message.textContent = '';

                    message.className = '';

                    message.hidden = true;

                }


                function getFormData() {

                    return {

                        employeeId:
                            document.getElementById(
                                'employeeId'
                            ).value,

                        employeeName:
                            document.getElementById(
                                'employeeName'
                            ).value.trim(),

                        email:
                            document.getElementById(
                                'email'
                            ).value,

                        age:
                            document.getElementById(
                                'age'
                            ).value,

                        salary:
                            document.getElementById(
                                'salary'
                            ).value,

                        department:
                            document.getElementById(
                                'department'
                            ).value,

                        employmentType:
                            document.querySelector(
                                'input[name="employmentType"]:checked'
                            )?.value ?? '',

                        active:
                            document.getElementById(
                                'active'
                            ).checked,

                        terms:
                            document.getElementById(
                                'terms'
                            ).checked

                    };

                }


                function validateEmployee(data) {

                    const errors = {};


                    // Employee ID validation

                    if (data.employeeId.trim() === '') {

                        errors.employeeId =
                            'Employee ID is required';

                    } else if (
                        !/^EMP[0-9]{3}$/.test(data.employeeId)
                    ) {

                        errors.employeeId =
                            'Invalid employee ID';

                    } else if (

                        employees.some(employee =>
                            employee.employeeId === data.employeeId
                        )

                    ) {

                        errors.employeeId =
                            'Duplicate employee ID';

                    }


                    // Employee name validation

                    if (data.employeeName === '') {

                        errors.employeeName =
                            'Employee name is required';

                    }


                    // Email validation

                    const validEmail =
                        /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

                    if (!validEmail.test(data.email)) {

                        errors.email =
                            'Valid email is required';

                    }


                    // Age validation

                    const age = Number(data.age);

                    if (
                        data.age === '' ||
                        !Number.isInteger(age) ||
                        age < 18 ||
                        age > 60
                    ) {

                        errors.age =
                            'Age must be an integer between 18 and 60';

                    }


                    // Salary validation

                    const salary = Number(data.salary);

                    if (
                        data.salary === '' ||
                        !Number.isFinite(salary) ||
                        salary <= 0
                    ) {

                        errors.salary =
                            'Salary must be greater than zero';

                    }


                    // Dropdown validation

                    if (data.department === '') {

                        errors.department =
                            'Department is required';

                    }


                    // Radio button validation

                    if (data.employmentType === '') {

                        errors.employmentType =
                            'Employment type is required';

                    }


                    // Checkbox validation

                    if (!data.terms) {

                        errors.terms =
                            'Accept terms and conditions';

                    }

                    return errors;

                }


                function renderEmployees() {

                    const tbody =
                        document.getElementById('employeeRows');

                    tbody.replaceChildren();

                    let activeEmployees = 0;
                    let inactiveEmployees = 0;
                    let totalPayroll = 0;


                    for (const employee of employees) {

                        const row =
                            document.createElement('tr');

                        const values = [

                            employee.employeeId,
                            employee.employeeName,
                            employee.email,
                            employee.age,
                            employee.salary,
                            employee.department,
                            employee.employmentType,
                            employee.active ? 'Active' : 'Inactive'

                        ];

                        for (const value of values) {

                            const cell =
                                document.createElement('td');

                            cell.textContent = value;

                            row.appendChild(cell);

                        }

                        tbody.appendChild(row);

                        totalPayroll += Number(employee.salary);

                        if (employee.active) {

                            activeEmployees++;

                        } else {

                            inactiveEmployees++;

                        }

                    }


                    document.getElementById(
                        'totalEmployees'
                    ).textContent = employees.length;

                    document.getElementById(
                        'activeEmployees'
                    ).textContent = activeEmployees;

                    document.getElementById(
                        'inactiveEmployees'
                    ).textContent = inactiveEmployees;

                    document.getElementById(
                        'totalPayroll'
                    ).textContent = totalPayroll;

                    document.getElementById(
                        'emptyState'
                    ).hidden = employees.length !== 0;

                }


                form.addEventListener('submit', event => {

                    event.preventDefault();

                    clearErrors();

                    const data = getFormData();

                    const errors = validateEmployee(data);


                    if (Object.keys(errors).length > 0) {

                        for (const field in errors) {

                            if (Object.hasOwn(errors, field)) {

                                document.getElementById(
                                    'error-' + field
                                ).textContent = errors[field];

                            }

                        }

                        showMessage(
                            'Registration failed',
                            'error'
                        );

                        return;

                    }


                    employees.push({

                        ...data,

                        age: Number(data.age),

                        salary: Number(data.salary)

                    });


                    renderEmployees();

                    showMessage(
                        'Employee registered successfully',
                        'success'
                    );

                });


                document.getElementById(
                    'clearButton'
                ).addEventListener('click', clearForm);


                document.getElementById(
                    'resetButton'
                ).addEventListener('click', () => {

                    employees.length = 0;

                    clearForm();

                    renderEmployees();

                });


                renderEmployees();

            </script>

        </body>
        </html>

    `);


    console.log('==============================');
    console.log('EMPLOYEE REGISTRATION PAGE LOADED');
    console.log('==============================');


    // LOCATORS

    const rows = page.locator('#employeeRows tr');

    const message = page.locator('#message');

    const registerButton = page.getByRole('button', {
        name: 'Register Employee',
        exact: true
    });

    const clearButton = page.getByRole('button', {
        name: 'Clear Form',
        exact: true
    });

    const resetButton = page.getByRole('button', {
        name: 'Reset Application',
        exact: true
    });


    // FIELD CONFIGURATION

    const fieldTypes = {

        employeeId: 'text',

        employeeName: 'text',

        email: 'text',

        age: 'number',

        salary: 'number',

        department: 'select',

        employmentType: 'radio',

        active: 'checkbox',

        terms: 'checkbox'

    };


    const errorFields = [

        'employeeId',

        'employeeName',

        'email',

        'age',

        'salary',

        'department',

        'employmentType',

        'terms'

    ];


    // EXECUTION COUNTERS

    let passedScenarios = 0;

    let successfulRegistrations = 0;

    let rejectedRegistrations = 0;

    let fieldValidations = 0;

    let errorMessagesVerified = 0;

    let radioValidations = 0;

    let checkboxValidations = 0;

    let dropdownValidations = 0;

    const actualErrors = {};


    // INITIAL APPLICATION VALIDATION

    await expect(

        page.getByRole('heading', {
            name: 'Employee Registration System'
        })

    ).toBeVisible();

    await expect(rows).toHaveCount(0);

    await expect(
        page.locator('#totalEmployees')
    ).toHaveText('0');

    await expect(
        page.locator('#active')
    ).toBeChecked();

    await expect(
        page.locator('#terms')
    ).not.toBeChecked();

    await expect(
        page.locator('#emptyState')
    ).toBeVisible();


    // Validate all configured form controls

    for (const field in fieldTypes) {

        if (!Object.hasOwn(fieldTypes, field)) {

            continue;

        }

        const type = fieldTypes[field];

        if (type === 'radio') {

            await expect(

                page.locator(
                    'input[name="employmentType"]'
                )

            ).toHaveCount(3);

        } else {

            await expect(
                page.locator('#' + field)
            ).toBeVisible();

        }

        console.log(
            'Available Field:',
            field,
            '| Type:',
            type
        );

    }


    // DROPDOWN OPTIONS VALIDATION

    const expectedOptions = [

        'Select Department',

        'HR',

        'QA',

        'Development',

        'Finance',

        'IT'

    ];

    await expect(

        page.locator('#department option')

    ).toHaveText(expectedOptions);

    console.log('Department Dropdown Options: PASS');


    // DEFAULT TEST DATA

    const baseData = {

        employeeId: 'EMP100',

        employeeName: 'Robert James',

        email: 'robert@example.com',

        age: '32',

        salary: '50000',

        department: 'Development',

        employmentType: 'Full Time',

        active: true,

        terms: true

    };


    // DATA-DRIVEN REGISTRATION SCENARIOS

    const scenarios = [

        {
            id: 'FIN_001',
            description: 'Valid full-time employee',
            changes: {
                employeeId: 'EMP001'
            },
            errors: {}
        },

        {
            id: 'FIN_002',
            description: 'Valid part-time employee',
            changes: {
                employeeId: 'EMP002',
                employeeName: 'Sarah Wilson',
                email: 'sarah@example.com',
                salary: '30000',
                department: 'QA',
                employmentType: 'Part Time'
            },
            errors: {}
        },

        {
            id: 'FIN_003',
            description: 'Valid contract employee',
            changes: {
                employeeId: 'EMP003',
                employeeName: 'David Smith',
                email: 'david@example.com',
                salary: '40000',
                department: 'HR',
                employmentType: 'Contract'
            },
            errors: {}
        },

        {
            id: 'FIN_004',
            description: 'Valid inactive employee',
            changes: {
                employeeId: 'EMP004',
                employeeName: 'Emily Brown',
                email: 'emily@example.com',
                salary: '35000',
                department: 'Finance',
                active: false
            },
            errors: {}
        },

        {
            id: 'FIN_005',
            description: 'Empty employee ID',
            changes: {
                employeeId: ''
            },
            errors: {
                employeeId: 'Employee ID is required'
            }
        },

        {
            id: 'FIN_006',
            description: 'Invalid employee ID',
            changes: {
                employeeId: 'INVALID'
            },
            errors: {
                employeeId: 'Invalid employee ID'
            }
        },

        {
            id: 'FIN_007',
            description: 'Empty employee name',
            changes: {
                employeeName: ''
            },
            errors: {
                employeeName: 'Employee name is required'
            }
        },

        {
            id: 'FIN_008',
            description: 'Whitespace employee name',
            changes: {
                employeeName: '   '
            },
            errors: {
                employeeName: 'Employee name is required'
            }
        },

        {
            id: 'FIN_009',
            description: 'Empty email address',
            changes: {
                email: ''
            },
            errors: {
                email: 'Valid email is required'
            }
        },

        {
            id: 'FIN_010',
            description: 'Invalid email address',
            changes: {
                email: 'invalid-email'
            },
            errors: {
                email: 'Valid email is required'
            }
        },

        {
            id: 'FIN_011',
            description: 'Age below minimum',
            changes: {
                age: '17'
            },
            errors: {
                age: 'Age must be an integer between 18 and 60'
            }
        },

        {
            id: 'FIN_012',
            description: 'Minimum valid age',
            changes: {
                employeeId: 'EMP005',
                employeeName: 'James Martin',
                email: 'james@example.com',
                age: '18',
                salary: '25000',
                department: 'IT'
            },
            errors: {}
        },

        {
            id: 'FIN_013',
            description: 'Maximum valid age',
            changes: {
                employeeId: 'EMP006',
                employeeName: 'Sophia Miller',
                email: 'sophia@example.com',
                age: '60',
                salary: '60000',
                department: 'Finance'
            },
            errors: {}
        },

        {
            id: 'FIN_014',
            description: 'Age above maximum',
            changes: {
                age: '61'
            },
            errors: {
                age: 'Age must be an integer between 18 and 60'
            }
        },

        {
            id: 'FIN_015',
            description: 'Decimal age',
            changes: {
                age: '25.5'
            },
            errors: {
                age: 'Age must be an integer between 18 and 60'
            }
        },

        {
            id: 'FIN_016',
            description: 'Empty salary',
            changes: {
                salary: ''
            },
            errors: {
                salary: 'Salary must be greater than zero'
            }
        },

        {
            id: 'FIN_017',
            description: 'Zero salary',
            changes: {
                salary: '0'
            },
            errors: {
                salary: 'Salary must be greater than zero'
            }
        },

        {
            id: 'FIN_018',
            description: 'Negative salary',
            changes: {
                salary: '-5000'
            },
            errors: {
                salary: 'Salary must be greater than zero'
            }
        },

        {
            id: 'FIN_019',
            description: 'Missing department',
            changes: {
                department: ''
            },
            errors: {
                department: 'Department is required'
            }
        },

        {
            id: 'FIN_020',
            description: 'Missing employment type',
            changes: {
                employmentType: ''
            },
            errors: {
                employmentType: 'Employment type is required'
            }
        },

        {
            id: 'FIN_021',
            description: 'Terms not accepted',
            changes: {
                terms: false
            },
            errors: {
                terms: 'Accept terms and conditions'
            }
        },

        {
            id: 'FIN_022',
            description: 'Duplicate employee ID',
            changes: {
                employeeId: 'EMP001'
            },
            errors: {
                employeeId: 'Duplicate employee ID'
            }
        },

        {
            id: 'FIN_023',
            description: 'Multiple invalid fields',
            changes: {
                employeeId: '',
                employeeName: '',
                email: '',
                age: '',
                salary: '',
                department: '',
                employmentType: '',
                terms: false
            },
            errors: {
                employeeId: 'Employee ID is required',
                employeeName: 'Employee name is required',
                email: 'Valid email is required',
                age: 'Age must be an integer between 18 and 60',
                salary: 'Salary must be greater than zero',
                department: 'Department is required',
                employmentType: 'Employment type is required',
                terms: 'Accept terms and conditions'
            }
        },

        {
            id: 'FIN_024',
            description: 'Valid registration after failures',
            changes: {
                employeeId: 'EMP007',
                employeeName: 'Michael Johnson',
                email: 'michael@example.com',
                salary: '70000',
                department: 'Development'
            },
            errors: {}
        }

    ];


    // REUSABLE DYNAMIC FORM FILLING FUNCTION

    async function fillForm(formData) {

        for (const field in formData) {

            if (!Object.hasOwn(formData, field)) {

                continue;

            }

            const value = formData[field];

            const type = fieldTypes[field];

            const locator = page.locator('#' + field);


            switch (type) {

                case 'text':

                case 'number':

                    await locator.fill(String(value));

                    await expect(locator)
                        .toHaveValue(String(value));

                    break;


                case 'select':

                    await locator.selectOption(value);

                    await expect(locator)
                        .toHaveValue(value);

                    dropdownValidations++;

                    break;


                case 'checkbox':

                    await locator.setChecked(value);

                    if (value) {

                        await expect(locator)
                            .toBeChecked();

                    } else {

                        await expect(locator)
                            .not.toBeChecked();

                    }

                    checkboxValidations++;

                    break;


                case 'radio':

                    const radioGroup = page.locator(
                        'input[name="employmentType"]'
                    );

                    if (value === '') {

                        await expect(

                            page.locator(
                                'input[name="employmentType"]:checked'
                            )

                        ).toHaveCount(0);

                    } else {

                        const radio = page.getByRole(
                            'radio',
                            {
                                name: value,
                                exact: true
                            }
                        );

                        await radio.check();

                        await expect(radio)
                            .toBeChecked();

                        await expect(

                            page.locator(
                                'input[name="employmentType"]:checked'
                            )

                        ).toHaveCount(1);

                    }

                    expect(await radioGroup.count())
                        .toBe(3);

                    radioValidations++;

                    break;


                default:

                    throw new Error(
                        'Unsupported field: ' + field
                    );

            }


            fieldValidations++;

            console.log(
                'Field:', field,
                '| Type:', type,
                '| Value:', value,
                '| PASS'
            );

        }

    }


    // REUSABLE ERROR VALIDATION FUNCTION

    async function verifyErrors(expectedErrors) {

        const observedErrors = {};


        for (const field of errorFields) {

            const errorLocator =
                page.locator('#error-' + field);

            const expected =
                expectedErrors[field] ?? '';


            await expect(errorLocator)
                .toHaveText(expected);


            const actual =
                await errorLocator.innerText();


            if (actual !== '') {

                observedErrors[field] = actual;

                errorMessagesVerified++;

                actualErrors[field] =
                    (actualErrors[field] ?? 0) + 1;

                console.log(
                    'Error Field:', field,
                    '| Message:', actual,
                    '| PASS'
                );

            }

        }


        expect(observedErrors)
            .toEqual(expectedErrors);

    }


    // REUSABLE TABLE READING FUNCTION

    async function readEmployeeTable() {

        const tableData = [];

        const rowCount = await rows.count();


        for (let i = 0; i < rowCount; i++) {

            const cells = rows.nth(i).locator('td');

            await expect(cells).toHaveCount(8);

            const record = [];


            for (let j = 0; j < 8; j++) {

                record.push(

                    await cells.nth(j).innerText()

                );

            }

            tableData.push(record);

        }

        return tableData;

    }


    // MAIN DATA-DRIVEN REGISTRATION LOOP

    const expectedRegisteredEmployees = [];


    for (const scenario of scenarios) {

        await test.step(

            scenario.id + ' - ' + scenario.description,

            async () => {

                console.log('==============================');

                console.log('Scenario:', scenario.id);

                console.log(
                    'Description:',
                    scenario.description
                );


                // Clear the form before each scenario.

                await clearButton.click();

                await expect(message).toBeHidden();

                await expect(

                    page.locator(
                        'input[name="employmentType"]:checked'
                    )

                ).toHaveCount(0);


                const formData = {

                    ...baseData,

                    ...scenario.changes

                };


                const previousRowCount =
                    await rows.count();


                // Confirm existing records are intact.

                expect(await readEmployeeTable())
                    .toEqual(expectedRegisteredEmployees);


                // Fill all fields dynamically.

                await fillForm(formData);


                // Submit the registration.

                await registerButton.click();


                const expectedSuccess =

                    Object.keys(scenario.errors).length === 0;


                await expect(message).toBeVisible();


                // POSITIVE REGISTRATION VALIDATION

                if (expectedSuccess) {

                    await expect(message).toHaveText(

                        'Employee registered successfully'

                    );

                    await expect(message)
                        .toHaveClass('success');


                    await expect(rows).toHaveCount(

                        previousRowCount + 1

                    );


                    await verifyErrors({});


                    const expectedRecord = [

                        formData.employeeId,

                        formData.employeeName.trim(),

                        formData.email,

                        String(Number(formData.age)),

                        String(Number(formData.salary)),

                        formData.department,

                        formData.employmentType,

                        formData.active
                            ? 'Active'
                            : 'Inactive'

                    ];


                    expectedRegisteredEmployees.push(
                        expectedRecord
                    );


                    const newRow = rows.last();

                    const cells = newRow.locator('td');


                    for (
                        const index in expectedRecord
                    ) {

                        if (
                            Object.hasOwn(expectedRecord, index)
                        ) {

                            await expect(

                                cells.nth(Number(index))

                            ).toHaveText(

                                expectedRecord[index]

                            );

                        }

                    }


                    successfulRegistrations++;

                    console.log('Employee Registered: PASS');

                } else {

                    // NEGATIVE REGISTRATION VALIDATION

                    await expect(message)
                        .toHaveText('Registration failed');

                    await expect(message)
                        .toHaveClass('error');


                    await verifyErrors(
                        scenario.errors
                    );


                    await expect(rows)
                        .toHaveCount(previousRowCount);


                    rejectedRegistrations++;

                    console.log(
                        'Invalid Registration Rejected: PASS'
                    );

                }


                // Validate stored data after every scenario.

                expect(await readEmployeeTable())
                    .toEqual(expectedRegisteredEmployees);


                await expect(

                    page.locator('#totalEmployees')

                ).toHaveText(

                    String(expectedRegisteredEmployees.length)

                );


                passedScenarios++;

                console.log(scenario.id + ' - PASS');

            }

        );

    }


    // FINAL REGISTERED EMPLOYEE VALIDATION

    await expect(rows).toHaveCount(7);

    await expect(
        page.locator('#emptyState')
    ).toBeHidden();


    const registeredEmployees =
        await readEmployeeTable();


    const expectedFinalEmployees = [

        [
            'EMP001',
            'Robert James',
            'robert@example.com',
            '32',
            '50000',
            'Development',
            'Full Time',
            'Active'
        ],

        [
            'EMP002',
            'Sarah Wilson',
            'sarah@example.com',
            '32',
            '30000',
            'QA',
            'Part Time',
            'Active'
        ],

        [
            'EMP003',
            'David Smith',
            'david@example.com',
            '32',
            '40000',
            'HR',
            'Contract',
            'Active'
        ],

        [
            'EMP004',
            'Emily Brown',
            'emily@example.com',
            '32',
            '35000',
            'Finance',
            'Full Time',
            'Inactive'
        ],

        [
            'EMP005',
            'James Martin',
            'james@example.com',
            '18',
            '25000',
            'IT',
            'Full Time',
            'Active'
        ],

        [
            'EMP006',
            'Sophia Miller',
            'sophia@example.com',
            '60',
            '60000',
            'Finance',
            'Full Time',
            'Active'
        ],

        [
            'EMP007',
            'Michael Johnson',
            'michael@example.com',
            '32',
            '70000',
            'Development',
            'Full Time',
            'Active'
        ]

    ];


    expect(registeredEmployees)
        .toEqual(expectedFinalEmployees);


    // DATA AGGREGATION

    const employeeIds = new Set();

    const departmentCounts = {};

    const employmentTypeCounts = {};

    let totalPayroll = 0;

    let activePayroll = 0;

    let inactivePayroll = 0;

    let activeEmployees = 0;

    let inactiveEmployees = 0;


    for (const employee of registeredEmployees) {

        const id = employee[0];

        const salary = Number(employee[4]);

        const department = employee[5];

        const employmentType = employee[6];

        const status = employee[7];


        expect(employeeIds.has(id)).toBe(false);

        employeeIds.add(id);

        totalPayroll += salary;


        departmentCounts[department] =

            (departmentCounts[department] ?? 0) + 1;


        employmentTypeCounts[employmentType] =

            (employmentTypeCounts[employmentType] ?? 0) + 1;


        if (status === 'Active') {

            activeEmployees++;

            activePayroll += salary;

        } else if (status === 'Inactive') {

            inactiveEmployees++;

            inactivePayroll += salary;

        } else {

            throw new Error(
                'Unexpected employee status'
            );

        }

    }


    expect(employeeIds.size).toBe(7);

    expect(activeEmployees).toBe(6);

    expect(inactiveEmployees).toBe(1);

    expect(totalPayroll).toBe(310000);

    expect(activePayroll).toBe(275000);

    expect(inactivePayroll).toBe(35000);


    expect(departmentCounts).toEqual({

        Development: 2,

        QA: 1,

        HR: 1,

        Finance: 2,

        IT: 1

    });


    expect(employmentTypeCounts).toEqual({

        'Full Time': 5,

        'Part Time': 1,

        Contract: 1

    });


    // DYNAMIC SUMMARY VALIDATION

    const expectedSummary = {

        totalEmployees: 7,

        activeEmployees: 6,

        inactiveEmployees: 1,

        totalPayroll: 310000

    };


    for (const field in expectedSummary) {

        if (Object.hasOwn(expectedSummary, field)) {

            await expect(

                page.locator('#' + field)

            ).toHaveText(

                String(expectedSummary[field])

            );

            console.log(
                'Summary:', field,
                '| Value:', expectedSummary[field],
                '| PASS'
            );

        }

    }


    // CLEAR FORM VALIDATION

    await clearButton.click();

    await expect(message).toBeHidden();


    const clearedForm = {

        employeeId: '',

        employeeName: '',

        email: '',

        age: '',

        salary: '',

        department: '',

        active: true,

        terms: false

    };


    for (const field in clearedForm) {

        if (!Object.hasOwn(clearedForm, field)) {

            continue;

        }

        const locator =
            page.locator('#' + field);


        if (typeof clearedForm[field] === 'boolean') {

            if (clearedForm[field]) {

                await expect(locator).toBeChecked();

            } else {

                await expect(locator).not.toBeChecked();

            }

        } else {

            await expect(locator)
                .toHaveValue(clearedForm[field]);

        }

    }


    await expect(

        page.locator(
            'input[name="employmentType"]:checked'
        )

    ).toHaveCount(0);


    // Clearing the form must not remove employees.

    await expect(rows).toHaveCount(7);

    expect(await readEmployeeTable())
        .toEqual(expectedFinalEmployees);

    console.log('Clear Form Validation: PASS');


    // FINAL EXECUTION ASSERTIONS

    expect(passedScenarios).toBe(24);

    expect(successfulRegistrations).toBe(7);

    expect(rejectedRegistrations).toBe(17);

    expect(fieldValidations).toBe(216);

    expect(dropdownValidations).toBe(24);

    expect(radioValidations).toBe(24);

    expect(checkboxValidations).toBe(48);

    expect(errorMessagesVerified).toBe(24);


    expect(actualErrors).toEqual({

        employeeId: 4,

        employeeName: 3,

        email: 3,

        age: 4,

        salary: 4,

        department: 2,

        employmentType: 2,

        terms: 2

    });


    // APPLICATION RESET VALIDATION

    await resetButton.click();

    await expect(rows).toHaveCount(0);

    await expect(message).toBeHidden();

    await expect(
        page.locator('#emptyState')
    ).toBeVisible();


    for (const field in expectedSummary) {

        if (Object.hasOwn(expectedSummary, field)) {

            await expect(

                page.locator('#' + field)

            ).toHaveText('0');

        }

    }


    await expect(
        page.locator('#employeeId')
    ).toHaveValue('');

    await expect(
        page.locator('#active')
    ).toBeChecked();

    await expect(
        page.locator('#terms')
    ).not.toBeChecked();

    await expect(

        page.locator(
            'input[name="employmentType"]:checked'
        )

    ).toHaveCount(0);

    console.log('Application Reset: PASS');


    // FINAL EXECUTION SUMMARY

    console.log('==============================');

    console.log('FOR IN LOOP PLAYWRIGHT VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Passed Scenarios:', passedScenarios);

    console.log(
        'Failed Scenarios:',
        scenarios.length - passedScenarios
    );

    console.log(
        'Successful Registrations:',
        successfulRegistrations
    );

    console.log(
        'Rejected Registrations:',
        rejectedRegistrations
    );

    console.log('Form Fields Validated:', fieldValidations);

    console.log('Dropdown Validations:', dropdownValidations);

    console.log('Radio Button Validations:', radioValidations);

    console.log('Checkbox Validations:', checkboxValidations);

    console.log(
        'Error Messages Verified:',
        errorMessagesVerified
    );

    console.log('Unique Employee IDs:', employeeIds.size);

    console.log('Active Employees:', activeEmployees);

    console.log('Inactive Employees:', inactiveEmployees);

    console.log('Total Payroll:', totalPayroll);

    console.log('Active Payroll:', activePayroll);

    console.log('Inactive Payroll:', inactivePayroll);

    console.log('Department Counts:', departmentCounts);

    console.log(
        'Employment Type Counts:',
        employmentTypeCounts
    );

    console.log('Dynamic Locator Validation: PASS');

    console.log('Mandatory Field Validation: PASS');

    console.log('Boundary Value Validation: PASS');

    console.log('Duplicate Employee Validation: PASS');

    console.log('Multiple Error Validation: PASS');

    console.log('Registered Employee Integrity: PASS');

    console.log('Clear Form Validation: PASS');

    console.log('Application Reset Validation: PASS');

    console.log(

        'Scenario Pass Percentage:',

        passedScenarios / scenarios.length * 100 + '%'

    );

    console.log('==============================');

    console.log('LOOP_005 - PASSED');

    console.log('==============================');

});



// LESSON 25.10.6 - Nested Loops in Playwright

test('LOOP_006 - Verify employee tables and permission matrices using nested loops', async ({ page }) => {

    test.setTimeout(600000);


    // APPLICATION SETUP

    await page.setContent(`

        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Administration System</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f4f6f9;
                    color: #243247;
                    padding: 30px;
                }

                .container {
                    max-width: 1100px;
                    margin: auto;
                    background: white;
                    padding: 25px;
                    border-radius: 10px;
                }

                h1, h2 {
                    color: #17365d;
                }

                select, button {
                    padding: 10px;
                    margin: 10px;
                    border: 1px solid #b9c5d3;
                    border-radius: 5px;
                }

                button {
                    background: #245a91;
                    color: white;
                    cursor: pointer;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 15px 0;
                }

                th {
                    background: #17365d;
                    color: white;
                    text-align: left;
                }

                th, td {
                    padding: 10px;
                    border-bottom: 1px solid #ddd;
                }

                .summary {
                    display: flex;
                    gap: 20px;
                    padding: 15px;
                    background: #eef3f9;
                    margin: 15px 0;
                    flex-wrap: wrap;
                }

                .granted, .active {
                    color: green;
                    font-weight: bold;
                }

                .restricted, .inactive {
                    color: #b42318;
                    font-weight: bold;
                }

                [hidden] {
                    display: none !important;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Administration System</h1>

                <h2>Employee Records</h2>

                <label for="departmentFilter">
                    Department
                </label>

                <select id="departmentFilter">
                    <option value="All">All</option>
                    <option value="HR">HR</option>
                    <option value="QA">QA</option>
                    <option value="Development">
                        Development
                    </option>
                    <option value="Finance">Finance</option>
                    <option value="IT">IT</option>
                </select>

                <div class="summary">

                    <span>
                        Total Employees:
                        <strong id="totalEmployees">0</strong>
                    </span>

                    <span>
                        Active:
                        <strong id="activeEmployees">0</strong>
                    </span>

                    <span>
                        Inactive:
                        <strong id="inactiveEmployees">0</strong>
                    </span>

                    <span>
                        Payroll:
                        <strong id="totalPayroll">0</strong>
                    </span>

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

                <p id="noRecords" hidden>
                    No Employees Found
                </p>

                <hr>

                <h2>Role Permission Management</h2>

                <label for="role">User Role</label>

                <select id="role">
                    <option value="Administrator">
                        Administrator
                    </option>
                    <option value="HR Manager">
                        HR Manager
                    </option>
                    <option value="Finance Manager">
                        Finance Manager
                    </option>
                    <option value="Employee">Employee</option>
                    <option value="Guest">Guest</option>
                </select>

                <label for="accountState">
                    Account Status
                </label>

                <select id="accountState">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Locked">Locked</option>
                </select>

                <div class="summary">

                    <span>
                        Granted:
                        <strong id="grantedCount">0</strong>
                    </span>

                    <span>
                        Restricted:
                        <strong id="restrictedCount">0</strong>
                    </span>

                </div>

                <table id="permissionTable">

                    <thead>
                        <tr>
                            <th>Application Module</th>
                            <th>Permission</th>
                        </tr>
                    </thead>

                    <tbody id="permissionRows"></tbody>

                </table>

                <button id="reset">
                    Reset Application
                </button>

            </div>


            <script>

                const employees = [

                    ['EMP001', 'Robert James', 'HR', 50000, 'Active'],

                    ['EMP002', 'Sarah Wilson', 'HR', 40000, 'Active'],

                    ['EMP003', 'David Smith', 'QA', 45000, 'Inactive'],

                    ['EMP004', 'James Martin', 'QA', 60000, 'Active'],

                    ['EMP005', 'Emily Brown', 'QA', 35000, 'Active'],

                    ['EMP006', 'Michael Johnson', 'Development', 70000, 'Active'],

                    ['EMP007', 'Sophia Miller', 'Development', 65000, 'Inactive'],

                    ['EMP008', 'Daniel Thomas', 'Finance', 55000, 'Active']

                ];


                const modules = [

                    'Dashboard',

                    'Employee Records',

                    'Payroll',

                    'Leave Management',

                    'Reports',

                    'Settings'

                ];


                const permissions = {

                    Administrator: [...modules],

                    'HR Manager': [
                        'Dashboard',
                        'Employee Records',
                        'Payroll',
                        'Leave Management',
                        'Reports'
                    ],

                    'Finance Manager': [
                        'Dashboard',
                        'Payroll',
                        'Reports'
                    ],

                    Employee: [
                        'Dashboard',
                        'Leave Management'
                    ],

                    Guest: []

                };


                // Render employee records

                function renderEmployees() {

                    const department =
                        document.getElementById(
                            'departmentFilter'
                        ).value;

                    const records = employees.filter(
                        employee =>
                            department === 'All' ||
                            employee[2] === department
                    );

                    const tbody =
                        document.getElementById('employeeRows');

                    tbody.replaceChildren();

                    let payroll = 0;
                    let active = 0;
                    let inactive = 0;


                    for (const employee of records) {

                        const row =
                            document.createElement('tr');

                        for (let i = 0; i < employee.length; i++) {

                            const cell =
                                document.createElement('td');

                            cell.textContent = employee[i];

                            if (i === 4) {

                                cell.className =
                                    employee[i].toLowerCase();

                            }

                            row.appendChild(cell);

                        }

                        tbody.appendChild(row);

                        payroll += employee[3];

                        if (employee[4] === 'Active') {

                            active++;

                        } else {

                            inactive++;

                        }

                    }


                    document.getElementById(
                        'totalEmployees'
                    ).textContent = records.length;

                    document.getElementById(
                        'activeEmployees'
                    ).textContent = active;

                    document.getElementById(
                        'inactiveEmployees'
                    ).textContent = inactive;

                    document.getElementById(
                        'totalPayroll'
                    ).textContent = payroll;

                    document.getElementById(
                        'noRecords'
                    ).hidden = records.length !== 0;

                }


                // Render role permissions

                function renderPermissions() {

                    const role =
                        document.getElementById('role').value;

                    const state =
                        document.getElementById(
                            'accountState'
                        ).value;

                    const tbody =
                        document.getElementById(
                            'permissionRows'
                        );

                    tbody.replaceChildren();

                    let granted = 0;
                    let restricted = 0;


                    for (const module of modules) {

                        const allowed =

                            state === 'Active' &&

                            permissions[role].includes(module);

                        const row =
                            document.createElement('tr');

                        const moduleCell =
                            document.createElement('td');

                        moduleCell.textContent = module;

                        const accessCell =
                            document.createElement('td');

                        accessCell.textContent =
                            allowed ? 'Granted' : 'Restricted';

                        accessCell.className =
                            allowed ? 'granted' : 'restricted';

                        row.appendChild(moduleCell);
                        row.appendChild(accessCell);

                        tbody.appendChild(row);

                        if (allowed) {

                            granted++;

                        } else {

                            restricted++;

                        }

                    }


                    document.getElementById(
                        'grantedCount'
                    ).textContent = granted;

                    document.getElementById(
                        'restrictedCount'
                    ).textContent = restricted;

                }


                document.getElementById(
                    'departmentFilter'
                ).addEventListener(
                    'change',
                    renderEmployees
                );

                document.getElementById(
                    'role'
                ).addEventListener(
                    'change',
                    renderPermissions
                );

                document.getElementById(
                    'accountState'
                ).addEventListener(
                    'change',
                    renderPermissions
                );


                document.getElementById(
                    'reset'
                ).addEventListener('click', () => {

                    document.getElementById(
                        'departmentFilter'
                    ).value = 'All';

                    document.getElementById(
                        'role'
                    ).value = 'Administrator';

                    document.getElementById(
                        'accountState'
                    ).value = 'Active';

                    renderEmployees();

                    renderPermissions();

                });


                renderEmployees();

                renderPermissions();

            </script>

        </body>
        </html>

    `);


    console.log('==============================');
    console.log('EMPLOYEE ADMINISTRATION SYSTEM LOADED');
    console.log('==============================');


    // INDEPENDENT EXPECTED EMPLOYEE DATA

    const expectedEmployees = [

        ['EMP001', 'Robert James', 'HR', '50000', 'Active'],

        ['EMP002', 'Sarah Wilson', 'HR', '40000', 'Active'],

        ['EMP003', 'David Smith', 'QA', '45000', 'Inactive'],

        ['EMP004', 'James Martin', 'QA', '60000', 'Active'],

        ['EMP005', 'Emily Brown', 'QA', '35000', 'Active'],

        ['EMP006', 'Michael Johnson', 'Development', '70000', 'Active'],

        ['EMP007', 'Sophia Miller', 'Development', '65000', 'Inactive'],

        ['EMP008', 'Daniel Thomas', 'Finance', '55000', 'Active']

    ];


    const expectedHeaders = [

        'Employee ID',

        'Employee Name',

        'Department',

        'Salary',

        'Status'

    ];


    const expectedModules = [

        'Dashboard',

        'Employee Records',

        'Payroll',

        'Leave Management',

        'Reports',

        'Settings'

    ];


    const roles = [

        'Administrator',

        'HR Manager',

        'Finance Manager',

        'Employee',

        'Guest'

    ];


    const accountStates = [

        'Active',

        'Inactive',

        'Locked'

    ];


    // Independent expected permission matrix

    const expectedPermissions = {

        Administrator: [
            true, true, true, true, true, true
        ],

        'HR Manager': [
            true, true, true, true, true, false
        ],

        'Finance Manager': [
            true, false, true, false, true, false
        ],

        Employee: [
            true, false, false, true, false, false
        ],

        Guest: [
            false, false, false, false, false, false
        ]

    };


    // LOCATORS

    const employeeRows =
        page.locator('#employeeTable tbody tr');

    const permissionRows =
        page.locator('#permissionTable tbody tr');

    const departmentDropdown =
        page.getByLabel('Department', { exact: true });

    const roleDropdown =
        page.getByLabel('User Role');

    const stateDropdown =
        page.getByLabel('Account Status');

    const resetButton =
        page.getByRole('button', {
            name: 'Reset Application',
            exact: true
        });


    // EXECUTION COUNTERS

    let passedScenarios = 0;

    let validatedHeaders = 0;

    let validatedEmployeeRows = 0;

    let validatedEmployeeCells = 0;

    let departmentChecks = 0;

    let departmentRecordsVerified = 0;

    let roleStateCombinations = 0;

    let permissionChecks = 0;

    let grantedPermissions = 0;

    let restrictedPermissions = 0;

    const combinationIds = [];

    const initialRecords = [];


    // REUSABLE TABLE VALIDATION FUNCTION

    async function verifyEmployeeTable(expectedRecords) {

        await expect(employeeRows).toHaveCount(
            expectedRecords.length
        );

        const actualRecords = [];


        for (
            let rowIndex = 0;
            rowIndex < expectedRecords.length;
            rowIndex++
        ) {

            const cells =
                employeeRows.nth(rowIndex).locator('td');

            await expect(cells).toHaveCount(5);

            const actualRow = [];


            for (
                let columnIndex = 0;
                columnIndex < 5;
                columnIndex++
            ) {

                const expected =
                    expectedRecords[rowIndex][columnIndex];

                const cell = cells.nth(columnIndex);

                await expect(cell).toHaveText(expected);

                actualRow.push(await cell.innerText());

            }

            actualRecords.push(actualRow);

        }


        expect(actualRecords).toEqual(expectedRecords);

        return actualRecords;

    }


    // REUSABLE SUMMARY VALIDATION

    async function verifySummary(expectedSummary) {

        for (const field in expectedSummary) {

            if (Object.hasOwn(expectedSummary, field)) {

                await expect(
                    page.locator('#' + field)
                ).toHaveText(
                    String(expectedSummary[field])
                );

            }

        }

    }


    // NST_001 - Initial application state

    await test.step('NST_001 - Verify initial application state', async () => {

        await expect(

            page.getByRole('heading', {
                name: 'Employee Administration System'
            })

        ).toBeVisible();

        await expect(departmentDropdown).toHaveValue('All');

        await expect(roleDropdown)
            .toHaveValue('Administrator');

        await expect(stateDropdown).toHaveValue('Active');

        await expect(employeeRows).toHaveCount(8);

        await expect(permissionRows).toHaveCount(6);

        await expect(page.locator('#noRecords')).toBeHidden();

        await verifySummary({
            totalEmployees: 8,
            activeEmployees: 6,
            inactiveEmployees: 2,
            totalPayroll: 420000,
            grantedCount: 6,
            restrictedCount: 0
        });

        passedScenarios++;

        console.log('NST_001 - PASS');

    });


    // NST_002 - Table headers

    await test.step('NST_002 - Verify table headers', async () => {

        const headers =
            page.locator('#employeeTable thead th');

        await expect(headers).toHaveCount(5);


        for (let i = 0; i < expectedHeaders.length; i++) {

            await expect(
                headers.nth(i)
            ).toHaveText(expectedHeaders[i]);

            validatedHeaders++;

            console.log(
                'Header:', expectedHeaders[i],
                '| PASS'
            );

        }

        expect(validatedHeaders).toBe(5);

        await expect(
            page.locator('#permissionTable thead th')
        ).toHaveText([
            'Application Module',
            'Permission'
        ]);

        passedScenarios++;

        console.log('NST_002 - PASS');

    });


    // NST_003 - Nested loop table cell validation

    await test.step('NST_003 - Verify all employee table cells', async () => {

        for (
            let row = 0;
            row < expectedEmployees.length;
            row++
        ) {

            const cells =
                employeeRows.nth(row).locator('td');

            const actualRow = [];

            await expect(cells).toHaveCount(5);


            for (
                let column = 0;
                column < expectedHeaders.length;
                column++
            ) {

                const expected =
                    expectedEmployees[row][column];

                const actual =
                    await cells.nth(column).innerText();

                expect(actual).toBe(expected);

                actualRow.push(actual);

                validatedEmployeeCells++;


                console.log(
                    'Row:', row + 1,
                    '| Column:', expectedHeaders[column],
                    '| Expected:', expected,
                    '| Actual:', actual,
                    '| PASS'
                );

            }

            initialRecords.push(actualRow);

            validatedEmployeeRows++;

        }

        expect(initialRecords).toEqual(expectedEmployees);

        expect(validatedEmployeeRows).toBe(8);

        expect(validatedEmployeeCells).toBe(40);

        passedScenarios++;

        console.log(
            'Validated Rows:',
            validatedEmployeeRows
        );

        console.log(
            'Validated Cells:',
            validatedEmployeeCells
        );

        console.log('NST_003 - PASS');

    });


    // NST_004 - Unique employee IDs

    await test.step('NST_004 - Verify unique employee IDs', async () => {

        const seenIds = new Set();

        for (const record of initialRecords) {

            const id = record[0];

            expect(seenIds.has(id)).toBe(false);

            seenIds.add(id);

        }

        expect(seenIds.size).toBe(8);

        expect([...seenIds]).toEqual([
            'EMP001', 'EMP002', 'EMP003', 'EMP004',
            'EMP005', 'EMP006', 'EMP007', 'EMP008'
        ]);

        passedScenarios++;

        console.log('Unique Employee IDs:', seenIds.size);
        console.log('Duplicate Employee IDs: 0');
        console.log('NST_004 - PASS');

    });


    // NST_005 - Employee statuses

    await test.step('NST_005 - Verify employee status counts', async () => {

        let active = 0;
        let inactive = 0;


        for (let i = 0; i < initialRecords.length; i++) {

            const status = initialRecords[i][4];

            if (status === 'Active') {

                active++;

            } else if (status === 'Inactive') {

                inactive++;

            } else {

                throw new Error(
                    'Unexpected status: ' + status
                );

            }

            await expect(
                employeeRows.nth(i).locator('td').nth(4)
            ).toHaveClass(status.toLowerCase());

        }

        expect(active).toBe(6);

        expect(inactive).toBe(2);

        await verifySummary({
            activeEmployees: 6,
            inactiveEmployees: 2
        });

        passedScenarios++;

        console.log('Active Employees:', active);
        console.log('Inactive Employees:', inactive);
        console.log('NST_005 - PASS');

    });


    // NST_006 - Payroll aggregation

    await test.step('NST_006 - Verify payroll calculations', async () => {

        let payroll = 0;
        let activePayroll = 0;
        let inactivePayroll = 0;


        for (const record of initialRecords) {

            const salary = Number(record[3]);

            expect(Number.isFinite(salary)).toBe(true);

            expect(salary).toBeGreaterThan(0);

            payroll += salary;

            if (record[4] === 'Active') {

                activePayroll += salary;

            } else {

                inactivePayroll += salary;

            }

        }

        expect(payroll).toBe(420000);

        expect(activePayroll).toBe(310000);

        expect(inactivePayroll).toBe(110000);

        expect(payroll / initialRecords.length)
            .toBe(52500);

        await expect(
            page.locator('#totalPayroll')
        ).toHaveText('420000');

        passedScenarios++;

        console.log('Total Payroll:', payroll);
        console.log('Active Payroll:', activePayroll);
        console.log('Inactive Payroll:', inactivePayroll);
        console.log('Average Salary:', payroll / 8);
        console.log('NST_006 - PASS');

    });


    // DEPARTMENT TEST DATA

    const departments = [

        {
            name: 'HR',
            indexes: [0, 1],
            count: 2,
            active: 2,
            inactive: 0,
            payroll: 90000
        },

        {
            name: 'QA',
            indexes: [2, 3, 4],
            count: 3,
            active: 2,
            inactive: 1,
            payroll: 140000
        },

        {
            name: 'Development',
            indexes: [5, 6],
            count: 2,
            active: 1,
            inactive: 1,
            payroll: 135000
        },

        {
            name: 'Finance',
            indexes: [7],
            count: 1,
            active: 1,
            inactive: 0,
            payroll: 55000
        }

    ];


    const observedDepartmentPayrolls = {};


    // NST_007 - Department-wise nested loop validation

    await test.step('NST_007 - Verify department employee records', async () => {

        for (const department of departments) {

            await departmentDropdown.selectOption(
                department.name
            );

            const expectedRecords = [];


            for (const index of department.indexes) {

                expectedRecords.push(
                    expectedEmployees[index]
                );

            }


            const actualRecords =
                await verifyEmployeeTable(expectedRecords);

            expect(actualRecords.length)
                .toBe(department.count);

            let payroll = 0;


            for (const record of actualRecords) {

                expect(record[2])
                    .toBe(department.name);

                payroll += Number(record[3]);

                departmentRecordsVerified++;

            }


            expect(payroll).toBe(department.payroll);

            observedDepartmentPayrolls[department.name] =
                payroll;

            await verifySummary({
                totalEmployees: department.count,
                activeEmployees: department.active,
                inactiveEmployees: department.inactive,
                totalPayroll: department.payroll
            });

            await expect(
                page.locator('#noRecords')
            ).toBeHidden();

            departmentChecks++;

            console.log(
                'Department:', department.name,
                '| Employees:', actualRecords.length,
                '| Payroll:', payroll,
                '| PASS'
            );

        }

        expect(departmentChecks).toBe(4);

        expect(departmentRecordsVerified).toBe(8);

        passedScenarios++;

        console.log('NST_007 - PASS');

    });


    // NST_008 - Department payroll reconciliation

    await test.step('NST_008 - Verify department payroll totals', async () => {

        expect(observedDepartmentPayrolls).toEqual({

            HR: 90000,

            QA: 140000,

            Development: 135000,

            Finance: 55000

        });

        let combinedPayroll = 0;

        for (const department in observedDepartmentPayrolls) {

            if (
                Object.hasOwn(
                    observedDepartmentPayrolls,
                    department
                )
            ) {

                combinedPayroll +=
                    observedDepartmentPayrolls[department];

            }

        }

        expect(combinedPayroll).toBe(420000);

        passedScenarios++;

        console.log('Department Payrolls:', observedDepartmentPayrolls);
        console.log('Combined Payroll:', combinedPayroll);
        console.log('NST_008 - PASS');

    });


    // NST_009 - Empty department

    await test.step('NST_009 - Verify empty department', async () => {

        await departmentDropdown.selectOption('IT');

        await expect(employeeRows).toHaveCount(0);

        await expect(
            page.locator('#noRecords')
        ).toBeVisible();

        await expect(
            page.locator('#noRecords')
        ).toHaveText('No Employees Found');

        await verifySummary({
            totalEmployees: 0,
            activeEmployees: 0,
            inactiveEmployees: 0,
            totalPayroll: 0
        });

        await departmentDropdown.selectOption('All');

        await verifyEmployeeTable(expectedEmployees);

        await expect(
            page.locator('#noRecords')
        ).toBeHidden();

        passedScenarios++;

        console.log('IT Department Records: 0');
        console.log('Empty Department Validation: PASS');
        console.log('NST_009 - PASS');

    });


    // NST_010 - Role dropdown

    await test.step('NST_010 - Verify role dropdown', async () => {

        const options =
            roleDropdown.locator('option');

        await expect(options).toHaveCount(5);

        await expect(options).toHaveText(roles);


        for (let i = 0; i < roles.length; i++) {

            await expect(
                options.nth(i)
            ).toHaveAttribute('value', roles[i]);

        }

        passedScenarios++;

        console.log('Role Options Verified: 5');
        console.log('NST_010 - PASS');

    });


    // NST_011 - Account status dropdown

    await test.step('NST_011 - Verify account status dropdown', async () => {

        const options =
            stateDropdown.locator('option');

        await expect(options).toHaveCount(3);

        await expect(options).toHaveText(accountStates);


        for (let i = 0; i < accountStates.length; i++) {

            await expect(
                options.nth(i)
            ).toHaveAttribute(
                'value',
                accountStates[i]
            );

        }

        passedScenarios++;

        console.log('Account Status Options Verified: 3');
        console.log('NST_011 - PASS');

    });


    // REUSABLE NESTED PERMISSION VALIDATION

    async function verifyPermissionsForState(state) {

        await stateDropdown.selectOption(state);

        await expect(stateDropdown).toHaveValue(state);


        // Outer loop: Process each role

        for (const role of roles) {

            await roleDropdown.selectOption(role);

            await expect(roleDropdown).toHaveValue(role);

            await expect(permissionRows).toHaveCount(6);

            let localGranted = 0;
            let localRestricted = 0;

            const actualMatrix = [];


            const expectedMatrix =

                state === 'Active'

                    ? expectedPermissions[role]

                    : [false, false, false, false, false, false];


            // Inner loop: Process each application module

            for (
                let moduleIndex = 0;
                moduleIndex < expectedModules.length;
                moduleIndex++
            ) {

                const row =
                    permissionRows.nth(moduleIndex);

                const cells = row.locator('td');

                await expect(cells).toHaveCount(2);

                const expectedAccess =
                    expectedMatrix[moduleIndex]
                        ? 'Granted'
                        : 'Restricted';


                await expect(
                    cells.nth(0)
                ).toHaveText(
                    expectedModules[moduleIndex]
                );


                await expect(
                    cells.nth(1)
                ).toHaveText(expectedAccess);


                const actualAccess =
                    await cells.nth(1).innerText();

                expect(actualAccess).toBe(expectedAccess);


                if (actualAccess === 'Granted') {

                    localGranted++;
                    grantedPermissions++;

                    actualMatrix.push(true);

                    await expect(
                        cells.nth(1)
                    ).toHaveClass('granted');

                } else if (actualAccess === 'Restricted') {

                    localRestricted++;
                    restrictedPermissions++;

                    actualMatrix.push(false);

                    await expect(
                        cells.nth(1)
                    ).toHaveClass('restricted');

                } else {

                    throw new Error(
                        'Unexpected permission: ' + actualAccess
                    );

                }


                permissionChecks++;


                console.log(
                    'State:', state,
                    '| Role:', role,
                    '| Module:', expectedModules[moduleIndex],
                    '| Access:', actualAccess,
                    '| PASS'
                );

            }


            expect(actualMatrix)
                .toEqual(expectedMatrix);

            expect(localGranted + localRestricted)
                .toBe(6);


            await verifySummary({
                grantedCount: localGranted,
                restrictedCount: localRestricted
            });


            if (state !== 'Active') {

                expect(localGranted).toBe(0);

                expect(localRestricted).toBe(6);

            }


            roleStateCombinations++;

            combinationIds.push(state + '|' + role);


            console.log(
                'Combination:', state, role,
                '| Granted:', localGranted,
                '| Restricted:', localRestricted
            );

        }

    }


    // NST_012 - Active account permissions

    await test.step('NST_012 - Verify active account permissions', async () => {

        await verifyPermissionsForState('Active');

        expect(roleStateCombinations).toBe(5);

        expect(permissionChecks).toBe(30);

        expect(grantedPermissions).toBe(16);

        expect(restrictedPermissions).toBe(14);

        passedScenarios++;

        console.log('Active Account Role Combinations: 5');
        console.log('Active Account Permission Checks: 30');
        console.log('Granted Permissions: 16');
        console.log('Restricted Permissions: 14');
        console.log('NST_012 - PASS');

    });


    // NST_013 - Inactive account permissions

    await test.step('NST_013 - Verify inactive account permissions', async () => {

        const grantedBefore = grantedPermissions;

        const restrictedBefore = restrictedPermissions;

        await verifyPermissionsForState('Inactive');

        expect(roleStateCombinations).toBe(10);

        expect(permissionChecks).toBe(60);

        expect(
            grantedPermissions - grantedBefore
        ).toBe(0);

        expect(
            restrictedPermissions - restrictedBefore
        ).toBe(30);

        passedScenarios++;

        console.log('Inactive Account Permission Checks: 30');
        console.log('Granted Permissions: 0');
        console.log('Restricted Permissions: 30');
        console.log('NST_013 - PASS');

    });


    // NST_014 - Locked account permissions

    await test.step('NST_014 - Verify locked account permissions', async () => {

        const grantedBefore = grantedPermissions;

        const restrictedBefore = restrictedPermissions;

        await verifyPermissionsForState('Locked');

        expect(roleStateCombinations).toBe(15);

        expect(permissionChecks).toBe(90);

        expect(
            grantedPermissions - grantedBefore
        ).toBe(0);

        expect(
            restrictedPermissions - restrictedBefore
        ).toBe(30);

        passedScenarios++;

        console.log('Locked Account Permission Checks: 30');
        console.log('Granted Permissions: 0');
        console.log('Restricted Permissions: 30');
        console.log('NST_014 - PASS');

    });


    // NST_015 - Complete combination validation

    await test.step('NST_015 - Verify complete permission coverage', async () => {

        const expectedCombinations = [];


        // Nested loops generate expected combinations

        for (const state of accountStates) {

            for (const role of roles) {

                expectedCombinations.push(
                    state + '|' + role
                );

            }

        }


        expect(combinationIds)
            .toEqual(expectedCombinations);

        expect(new Set(combinationIds).size)
            .toBe(15);

        expect(roleStateCombinations).toBe(15);

        expect(permissionChecks).toBe(90);

        expect(grantedPermissions).toBe(16);

        expect(restrictedPermissions).toBe(74);

        expect(
            grantedPermissions + restrictedPermissions
        ).toBe(permissionChecks);


        const expectedTotalChecks =

            accountStates.length *

            roles.length *

            expectedModules.length;


        expect(permissionChecks)
            .toBe(expectedTotalChecks);

        passedScenarios++;

        console.log('Role-State Combinations:', roleStateCombinations);
        console.log('Unique Combinations: 15');
        console.log('Total Permission Checks:', permissionChecks);
        console.log('Granted Permissions:', grantedPermissions);
        console.log('Restricted Permissions:', restrictedPermissions);
        console.log('NST_015 - PASS');

    });


    // NST_016 - Application reset

    await test.step('NST_016 - Verify application reset', async () => {

        // Establish non-default application state

        await departmentDropdown.selectOption('QA');

        await roleDropdown.selectOption('Employee');

        await stateDropdown.selectOption('Locked');

        await expect(employeeRows).toHaveCount(3);

        await verifySummary({
            grantedCount: 0,
            restrictedCount: 6
        });


        // Reset the application

        await resetButton.click();

        await expect(departmentDropdown)
            .toHaveValue('All');

        await expect(roleDropdown)
            .toHaveValue('Administrator');

        await expect(stateDropdown)
            .toHaveValue('Active');

        await verifyEmployeeTable(expectedEmployees);

        await verifySummary({
            totalEmployees: 8,
            activeEmployees: 6,
            inactiveEmployees: 2,
            totalPayroll: 420000,
            grantedCount: 6,
            restrictedCount: 0
        });


        for (let i = 0; i < expectedModules.length; i++) {

            const cells =
                permissionRows.nth(i).locator('td');

            await expect(
                cells.nth(0)
            ).toHaveText(expectedModules[i]);

            await expect(
                cells.nth(1)
            ).toHaveText('Granted');

        }

        await expect(
            page.locator('#noRecords')
        ).toBeHidden();

        passedScenarios++;

        console.log('Application Reset Validation: PASS');
        console.log('NST_016 - PASS');

    });


    // FINAL ASSERTIONS

    expect(passedScenarios).toBe(16);

    expect(validatedHeaders).toBe(5);

    expect(validatedEmployeeRows).toBe(8);

    expect(validatedEmployeeCells).toBe(40);

    expect(departmentChecks).toBe(4);

    expect(departmentRecordsVerified).toBe(8);

    expect(roleStateCombinations).toBe(15);

    expect(permissionChecks).toBe(90);

    expect(grantedPermissions).toBe(16);

    expect(restrictedPermissions).toBe(74);


    // FINAL EXECUTION SUMMARY

    console.log('==============================');

    console.log('NESTED LOOP PLAYWRIGHT VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Total Scenarios: 16');

    console.log('Passed Scenarios:', passedScenarios);

    console.log('Failed Scenarios:', 16 - passedScenarios);

    console.log('Employee Headers Verified:', validatedHeaders);

    console.log('Initial Employee Rows Verified:', validatedEmployeeRows);

    console.log('Initial Employee Cells Verified:', validatedEmployeeCells);

    console.log('Unique Employee IDs: 8');

    console.log('Duplicate Employee IDs: 0');

    console.log('Active Employees: 6');

    console.log('Inactive Employees: 2');

    console.log('Total Payroll: 420000');

    console.log('Active Payroll: 310000');

    console.log('Inactive Payroll: 110000');

    console.log('Average Salary: 52500');

    console.log('Departments Verified:', departmentChecks);

    console.log('Department Records Verified:', departmentRecordsVerified);

    console.log('Role Options Verified: 5');

    console.log('Account States Verified: 3');

    console.log('Application Modules Verified: 6');

    console.log('Role-State Combinations:', roleStateCombinations);

    console.log('Permission Checks:', permissionChecks);

    console.log('Granted Permissions:', grantedPermissions);

    console.log('Restricted Permissions:', restrictedPermissions);

    console.log('Active Account Validation: PASS');

    console.log('Inactive Account Validation: PASS');

    console.log('Locked Account Validation: PASS');

    console.log('Department Payroll Validation: PASS');

    console.log('Empty Department Validation: PASS');

    console.log('Employee Data Integrity: PASS');

    console.log('Application Reset Validation: PASS');

    console.log(
        'Scenario Pass Percentage:',
        passedScenarios / 16 * 100 + '%'
    );

    console.log('==============================');

    console.log('LOOP_006 - PASSED');

    console.log('==============================');

});



// LESSON 25.10.7 - Break and Continue in Playwright

test('LOOP_007 - Verify employee searching and filtering using break and continue', async ({ page }) => {

    test.setTimeout(300000);


    // APPLICATION SETUP

    await page.setContent(`

        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Search and Processing System</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f4f6f9;
                    padding: 30px;
                    color: #243247;
                }

                .container {
                    max-width: 1000px;
                    margin: auto;
                    background: white;
                    padding: 25px;
                    border-radius: 10px;
                }

                h1 {
                    color: #17365d;
                }

                .summary {
                    display: flex;
                    gap: 25px;
                    padding: 20px;
                    background: #eef3f9;
                    margin: 20px 0;
                    flex-wrap: wrap;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                }

                th {
                    background: #17365d;
                    color: white;
                    text-align: left;
                }

                th, td {
                    padding: 12px;
                    border-bottom: 1px solid #ddd;
                }

                button {
                    padding: 10px 20px;
                    background: #245a91;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                }

                button:disabled {
                    background: #ddd;
                    color: #777;
                    cursor: not-allowed;
                }

                .pagination {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    margin: 20px 0;
                }

                .active {
                    color: green;
                    font-weight: bold;
                }

                .inactive {
                    color: #b42318;
                    font-weight: bold;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Search and Processing System</h1>

                <div class="summary">

                    <span>
                        Total Employees:
                        <strong id="totalEmployees">20</strong>
                    </span>

                    <span>
                        Active:
                        <strong id="activeEmployees">15</strong>
                    </span>

                    <span>
                        Inactive:
                        <strong id="inactiveEmployees">5</strong>
                    </span>

                    <span>
                        Total Payroll:
                        <strong id="totalPayroll">0</strong>
                    </span>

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

                <p id="recordRange"></p>

                <div class="pagination">

                    <button id="previous">Previous</button>

                    <strong id="pageIndicator"></strong>

                    <button id="next">Next</button>

                </div>

                <button id="reset">
                    Reset Application
                </button>

            </div>

            <script>

                const departments = [
                    'HR',
                    'QA',
                    'Development',
                    'Finance'
                ];

                const employees = [];

                for (let i = 0; i < 20; i++) {

                    employees.push({

                        id: 'EMP' +
                            String(i + 1).padStart(3, '0'),

                        name: 'Employee ' +
                            String(i + 1).padStart(3, '0'),

                        department:
                            departments[i % 4],

                        salary:
                            30000 + i * 2000,

                        status:
                            (i + 1) % 4 === 0
                                ? 'Inactive'
                                : 'Active'

                    });

                }

                let currentPage = 1;

                const pageSize = 5;

                const totalPages = 4;


                function renderPage() {

                    const start =
                        (currentPage - 1) * pageSize;

                    const end = start + pageSize;

                    const records =
                        employees.slice(start, end);

                    const tbody =
                        document.getElementById('employeeRows');

                    tbody.replaceChildren();


                    for (const employee of records) {

                        const row =
                            document.createElement('tr');

                        const values = [

                            employee.id,

                            employee.name,

                            employee.department,

                            employee.salary,

                            employee.status

                        ];

                        for (let i = 0; i < values.length; i++) {

                            const cell =
                                document.createElement('td');

                            cell.textContent = values[i];

                            if (i === 4) {

                                cell.className =
                                    employee.status.toLowerCase();

                            }

                            row.appendChild(cell);

                        }

                        tbody.appendChild(row);

                    }


                    document.getElementById(
                        'pageIndicator'
                    ).textContent =
                        'Page ' + currentPage +
                        ' of ' + totalPages;


                    document.getElementById(
                        'recordRange'
                    ).textContent =
                        'Showing ' + (start + 1) +
                        ' to ' + end +
                        ' of 20 records';


                    document.getElementById(
                        'previous'
                    ).disabled = currentPage === 1;


                    document.getElementById(
                        'next'
                    ).disabled = currentPage === totalPages;


                    document.getElementById(
                        'totalPayroll'
                    ).textContent = employees.reduce(

                        (sum, employee) =>
                            sum + employee.salary,

                        0

                    );

                }


                document.getElementById(
                    'next'
                ).addEventListener('click', () => {

                    if (currentPage < totalPages) {

                        currentPage++;

                        renderPage();

                    }

                });


                document.getElementById(
                    'previous'
                ).addEventListener('click', () => {

                    if (currentPage > 1) {

                        currentPage--;

                        renderPage();

                    }

                });


                document.getElementById(
                    'reset'
                ).addEventListener('click', () => {

                    currentPage = 1;

                    renderPage();

                });


                renderPage();

            </script>

        </body>
        </html>

    `);


    console.log('==============================');
    console.log('EMPLOYEE SEARCH SYSTEM LOADED');
    console.log('==============================');


    // INDEPENDENT EXPECTED DATA

    const expectedEmployees = [

        ['EMP001', 'Employee 001', 'HR', '30000', 'Active'],
        ['EMP002', 'Employee 002', 'QA', '32000', 'Active'],
        ['EMP003', 'Employee 003', 'Development', '34000', 'Active'],
        ['EMP004', 'Employee 004', 'Finance', '36000', 'Inactive'],
        ['EMP005', 'Employee 005', 'HR', '38000', 'Active'],

        ['EMP006', 'Employee 006', 'QA', '40000', 'Active'],
        ['EMP007', 'Employee 007', 'Development', '42000', 'Active'],
        ['EMP008', 'Employee 008', 'Finance', '44000', 'Inactive'],
        ['EMP009', 'Employee 009', 'HR', '46000', 'Active'],
        ['EMP010', 'Employee 010', 'QA', '48000', 'Active'],

        ['EMP011', 'Employee 011', 'Development', '50000', 'Active'],
        ['EMP012', 'Employee 012', 'Finance', '52000', 'Inactive'],
        ['EMP013', 'Employee 013', 'HR', '54000', 'Active'],
        ['EMP014', 'Employee 014', 'QA', '56000', 'Active'],
        ['EMP015', 'Employee 015', 'Development', '58000', 'Active'],

        ['EMP016', 'Employee 016', 'Finance', '60000', 'Inactive'],
        ['EMP017', 'Employee 017', 'HR', '62000', 'Active'],
        ['EMP018', 'Employee 018', 'QA', '64000', 'Active'],
        ['EMP019', 'Employee 019', 'Development', '66000', 'Active'],
        ['EMP020', 'Employee 020', 'Finance', '68000', 'Inactive']

    ];


    // LOCATORS

    const rows =
        page.locator('#employeeTable tbody tr');

    const nextButton =
        page.getByRole('button', {
            name: 'Next',
            exact: true
        });

    const previousButton =
        page.getByRole('button', {
            name: 'Previous',
            exact: true
        });

    const resetButton =
        page.getByRole('button', {
            name: 'Reset Application',
            exact: true
        });

    const pageIndicator =
        page.locator('#pageIndicator');


    // EXECUTION COUNTERS

    let passedScenarios = 0;

    let successfulSearches = 0;

    let unsuccessfulSearches = 0;

    let searchRecordsInspected = 0;

    let searchPagesInspected = 0;

    let avoidedRecordChecks = 0;

    let filterScenariosPassed = 0;


    // REUSABLE RESET FUNCTION

    async function resetToFirstPage() {

        await resetButton.click();

        await expect(pageIndicator)
            .toHaveText('Page 1 of 4');

        await expect(previousButton)
            .toBeDisabled();

        await expect(nextButton)
            .toBeEnabled();

        await expect(rows).toHaveCount(5);

        await expect(
            rows.first().locator('td').first()
        ).toHaveText('EMP001');

    }


    // REUSABLE RECORD READING FUNCTION

    async function readRecord(row) {

        const cells = row.locator('td');

        await expect(cells).toHaveCount(5);

        const record = [];

        for (let i = 0; i < 5; i++) {

            record.push(
                await cells.nth(i).innerText()
            );

        }

        return record;

    }


    // SEARCH FUNCTION USING BREAK

    async function searchEmployee(
        targetId,
        maximumPages = 10
    ) {

        await resetToFirstPage();

        let foundEmployee = null;

        let pagesInspected = 0;

        let recordsInspected = 0;

        let navigationClicks = 0;

        let stopReason = '';


        while (pagesInspected < maximumPages) {

            pagesInspected++;

            await expect(pageIndicator).toHaveText(

                'Page ' + pagesInspected + ' of 4'

            );

            await expect(rows).toHaveCount(5);


            const rowCount = await rows.count();


            for (let i = 0; i < rowCount; i++) {

                const row = rows.nth(i);

                const employeeId =
                    await row.locator('td')
                        .first()
                        .innerText();

                recordsInspected++;

                console.log(
                    'Searching:',
                    employeeId,
                    '| Page:',
                    pagesInspected
                );


                if (employeeId === targetId) {

                    foundEmployee =
                        await readRecord(row);

                    stopReason = 'FOUND';

                    // Stop the inner loop.

                    break;

                }

            }


            // Stop the outer loop as well.

            if (foundEmployee !== null) {

                break;

            }


            if (!(await nextButton.isEnabled())) {

                stopReason = 'NOT_FOUND';

                break;

            }


            if (pagesInspected >= maximumPages) {

                stopReason = 'SAFETY_LIMIT';

                break;

            }


            await nextButton.click();

            navigationClicks++;

            await expect(pageIndicator).toHaveText(

                'Page ' +
                (pagesInspected + 1) +
                ' of 4'

            );

        }


        return {

            foundEmployee,

            pagesInspected,

            recordsInspected,

            navigationClicks,

            stopReason

        };

    }


    // FILTERING FUNCTION USING CONTINUE

    async function filterEmployees(options = {}) {

        await resetToFirstPage();

        const accepted = [];

        const skippedIds = [];

        let inspected = 0;

        let pagesProcessed = 0;

        let payroll = 0;

        let skippedInactive = 0;

        let skippedSalary = 0;

        let skippedDepartment = 0;

        let limitReached = false;

        const safetyLimit = 10;


        while (pagesProcessed < safetyLimit) {

            pagesProcessed++;

            await expect(pageIndicator).toHaveText(

                'Page ' + pagesProcessed + ' of 4'

            );

            await expect(rows).toHaveCount(5);

            const rowCount = await rows.count();


            for (let i = 0; i < rowCount; i++) {

                const row = rows.nth(i);

                const record = await readRecord(row);

                inspected++;


                const id = record[0];

                const department = record[2];

                const salary = Number(record[3]);

                const status = record[4];


                expect(Number.isFinite(salary)).toBe(true);

                expect(salary).toBeGreaterThan(0);

                expect(
                    ['Active', 'Inactive']
                ).toContain(status);


                // Skip inactive employees.

                if (
                    options.activeOnly &&
                    status !== 'Active'
                ) {

                    skippedInactive++;

                    skippedIds.push(id);

                    console.log(
                        'Skipped:', id,
                        '| Reason: Inactive'
                    );

                    continue;

                }


                // Skip employees below salary threshold.

                if (
                    options.minimumSalary !== undefined &&
                    salary < options.minimumSalary
                ) {

                    skippedSalary++;

                    skippedIds.push(id);

                    console.log(
                        'Skipped:', id,
                        '| Reason: Salary below minimum'
                    );

                    continue;

                }


                // Skip employees from other departments.

                if (
                    options.department !== undefined &&
                    department !== options.department
                ) {

                    skippedDepartment++;

                    skippedIds.push(id);

                    console.log(
                        'Skipped:', id,
                        '| Reason: Department mismatch'
                    );

                    continue;

                }


                // Process eligible employees.

                accepted.push(record);

                payroll += salary;

                console.log(
                    'Accepted:', id,
                    '| Salary:', salary
                );


                // Stop after collecting the requested limit.

                if (
                    options.limit !== undefined &&
                    accepted.length >= options.limit
                ) {

                    limitReached = true;

                    break;

                }

            }


            if (limitReached) {

                break;

            }


            if (!(await nextButton.isEnabled())) {

                break;

            }


            if (pagesProcessed >= safetyLimit) {

                throw new Error(
                    'Pagination safety limit exceeded'
                );

            }


            await nextButton.click();

            await expect(pageIndicator).toHaveText(

                'Page ' +
                (pagesProcessed + 1) +
                ' of 4'

            );

        }


        expect(inspected).toBe(

            accepted.length + skippedIds.length

        );


        expect(skippedIds.length).toBe(

            skippedInactive +
            skippedSalary +
            skippedDepartment

        );


        expect(

            new Set(
                accepted.map(record => record[0])
            ).size

        ).toBe(accepted.length);


        return {

            accepted,

            skippedIds,

            inspected,

            pagesProcessed,

            payroll,

            skippedInactive,

            skippedSalary,

            skippedDepartment,

            limitReached

        };

    }


    // BRC_001 - Verify initial application state

    await test.step('BRC_001 - Verify initial application state', async () => {

        await expect(

            page.getByRole('heading', {

                name: 'Employee Search and Processing System'

            })

        ).toBeVisible();


        await expect(pageIndicator)
            .toHaveText('Page 1 of 4');


        await expect(rows).toHaveCount(5);

        await expect(previousButton).toBeDisabled();

        await expect(nextButton).toBeEnabled();


        await expect(
            page.locator('#totalEmployees')
        ).toHaveText('20');


        await expect(
            page.locator('#activeEmployees')
        ).toHaveText('15');


        await expect(
            page.locator('#inactiveEmployees')
        ).toHaveText('5');


        await expect(
            page.locator('#totalPayroll')
        ).toHaveText('980000');


        const headers =
            page.locator('#employeeTable thead th');


        await expect(headers).toHaveText([

            'Employee ID',

            'Employee Name',

            'Department',

            'Salary',

            'Status'

        ]);


        passedScenarios++;

        console.log('BRC_001 - PASS');

    });


    // BRC_002 to BRC_008 - Data-driven search scenarios

    const searchScenarios = [

        {
            id: 'BRC_002',
            target: 'EMP001',
            expectedRecord: expectedEmployees[0],
            pages: 1,
            records: 1,
            clicks: 0
        },

        {
            id: 'BRC_003',
            target: 'EMP005',
            expectedRecord: expectedEmployees[4],
            pages: 1,
            records: 5,
            clicks: 0
        },

        {
            id: 'BRC_004',
            target: 'EMP006',
            expectedRecord: expectedEmployees[5],
            pages: 2,
            records: 6,
            clicks: 1
        },

        {
            id: 'BRC_005',
            target: 'EMP013',
            expectedRecord: expectedEmployees[12],
            pages: 3,
            records: 13,
            clicks: 2
        },

        {
            id: 'BRC_006',
            target: 'EMP020',
            expectedRecord: expectedEmployees[19],
            pages: 4,
            records: 20,
            clicks: 3
        },

        {
            id: 'BRC_007',
            target: 'EMP999',
            expectedRecord: null,
            pages: 4,
            records: 20,
            clicks: 3
        },

        {
            id: 'BRC_008',
            target: 'EMP008',
            expectedRecord: expectedEmployees[7],
            pages: 2,
            records: 8,
            clicks: 1
        }

    ];


    for (const scenario of searchScenarios) {

        await test.step(

            scenario.id + ' - Search ' + scenario.target,

            async () => {

                const result =
                    await searchEmployee(scenario.target);


                expect(result.foundEmployee)
                    .toEqual(scenario.expectedRecord);

                expect(result.pagesInspected)
                    .toBe(scenario.pages);

                expect(result.recordsInspected)
                    .toBe(scenario.records);

                expect(result.navigationClicks)
                    .toBe(scenario.clicks);


                if (scenario.expectedRecord !== null) {

                    expect(result.stopReason)
                        .toBe('FOUND');

                    successfulSearches++;

                } else {

                    expect(result.stopReason)
                        .toBe('NOT_FOUND');

                    await expect(nextButton)
                        .toBeDisabled();

                    unsuccessfulSearches++;

                }


                searchRecordsInspected +=
                    result.recordsInspected;

                searchPagesInspected +=
                    result.pagesInspected;

                avoidedRecordChecks +=
                    20 - result.recordsInspected;


                console.log('Target:', scenario.target);

                console.log(
                    'Found:',
                    result.foundEmployee !== null
                );

                console.log(
                    'Pages Inspected:',
                    result.pagesInspected
                );

                console.log(
                    'Records Inspected:',
                    result.recordsInspected
                );

                console.log(
                    'Navigation Clicks:',
                    result.navigationClicks
                );

                console.log(
                    'Stop Reason:',
                    result.stopReason
                );


                passedScenarios++;

                console.log(scenario.id + ' - PASS');

            }

        );

    }


    // BRC_009 - Skip inactive employees

    await test.step('BRC_009 - Skip inactive employees', async () => {

        const result = await filterEmployees({

            activeOnly: true

        });


        expect(result.inspected).toBe(20);

        expect(result.pagesProcessed).toBe(4);

        expect(result.accepted.length).toBe(15);

        expect(result.skippedInactive).toBe(5);

        expect(result.skippedSalary).toBe(0);

        expect(result.skippedDepartment).toBe(0);

        expect(result.payroll).toBe(720000);


        expect(result.skippedIds).toEqual([

            'EMP004',

            'EMP008',

            'EMP012',

            'EMP016',

            'EMP020'

        ]);


        const expectedActive =
            expectedEmployees.filter(
                employee => employee[4] === 'Active'
            );


        expect(result.accepted).toEqual(expectedActive);


        console.log('Processed Employees: 15');

        console.log('Skipped Inactive Employees: 5');

        console.log('Active Payroll:', result.payroll);


        filterScenariosPassed++;

        passedScenarios++;

        console.log('BRC_009 - PASS');

    });


    // BRC_010 - Skip employees below salary threshold

    await test.step('BRC_010 - Filter employees by salary', async () => {

        const result = await filterEmployees({

            minimumSalary: 50000

        });


        expect(result.inspected).toBe(20);

        expect(result.accepted.length).toBe(10);

        expect(result.skippedSalary).toBe(10);

        expect(result.payroll).toBe(590000);


        expect(result.accepted).toEqual(

            expectedEmployees.slice(10)

        );


        for (const record of result.accepted) {

            expect(Number(record[3]))
                .toBeGreaterThanOrEqual(50000);

        }


        console.log('Minimum Salary: 50000');

        console.log('Eligible Employees: 10');

        console.log('Skipped Employees: 10');

        console.log('Eligible Payroll:', result.payroll);


        filterScenariosPassed++;

        passedScenarios++;

        console.log('BRC_010 - PASS');

    });


    // BRC_011 - Filter active QA employees

    await test.step('BRC_011 - Filter active QA employees', async () => {

        const result = await filterEmployees({

            activeOnly: true,

            department: 'QA'

        });


        expect(result.inspected).toBe(20);

        expect(result.accepted.length).toBe(5);

        expect(result.skippedInactive).toBe(5);

        expect(result.skippedDepartment).toBe(10);

        expect(result.payroll).toBe(240000);


        expect(

            result.accepted.map(record => record[0])

        ).toEqual([

            'EMP002',

            'EMP006',

            'EMP010',

            'EMP014',

            'EMP018'

        ]);


        for (const record of result.accepted) {

            expect(record[2]).toBe('QA');

            expect(record[4]).toBe('Active');

        }


        console.log('Department: QA');

        console.log('Eligible Employees: 5');

        console.log('Eligible Payroll:', result.payroll);


        filterScenariosPassed++;

        passedScenarios++;

        console.log('BRC_011 - PASS');

    });


    // BRC_012 - Multiple filtering conditions

    await test.step('BRC_012 - Verify multiple filtering conditions', async () => {

        const result = await filterEmployees({

            activeOnly: true,

            minimumSalary: 50000,

            department: 'Development'

        });


        expect(result.inspected).toBe(20);

        expect(result.accepted.length).toBe(3);

        expect(result.skippedInactive).toBe(5);

        expect(result.skippedSalary).toBe(8);

        expect(result.skippedDepartment).toBe(4);

        expect(result.payroll).toBe(174000);


        expect(result.accepted).toEqual([

            expectedEmployees[10],

            expectedEmployees[14],

            expectedEmployees[18]

        ]);


        for (const record of result.accepted) {

            expect(record[4]).toBe('Active');

            expect(record[2]).toBe('Development');

            expect(Number(record[3]))
                .toBeGreaterThanOrEqual(50000);

        }


        console.log('Eligible Employees: 3');

        console.log('Skipped Inactive:', result.skippedInactive);

        console.log('Skipped Salary:', result.skippedSalary);

        console.log('Skipped Department:', result.skippedDepartment);

        console.log('Eligible Payroll:', result.payroll);


        filterScenariosPassed++;

        passedScenarios++;

        console.log('BRC_012 - PASS');

    });


    // BRC_013 - Combine break and continue

    await test.step('BRC_013 - Stop after three eligible employees', async () => {

        const result = await filterEmployees({

            activeOnly: true,

            minimumSalary: 40000,

            limit: 3

        });


        expect(result.accepted.length).toBe(3);

        expect(result.inspected).toBe(9);

        expect(result.pagesProcessed).toBe(2);

        expect(result.skippedInactive).toBe(2);

        expect(result.skippedSalary).toBe(4);

        expect(result.limitReached).toBe(true);

        expect(result.payroll).toBe(128000);


        expect(

            result.accepted.map(record => record[0])

        ).toEqual([

            'EMP006',

            'EMP007',

            'EMP009'

        ]);


        await expect(pageIndicator)
            .toHaveText('Page 2 of 4');

        await expect(nextButton).toBeEnabled();


        console.log('Required Employees: 3');

        console.log('Collected Employees: 3');

        console.log('Records Inspected:', result.inspected);

        console.log('Skipped Records:', result.skippedIds.length);

        console.log('Uninspected Records:', 20 - result.inspected);

        console.log('Eligible Payroll:', result.payroll);

        console.log('Early Termination: PASS');


        filterScenariosPassed++;

        passedScenarios++;

        console.log('BRC_013 - PASS');

    });


    // BRC_014 - Search safety limit

    await test.step('BRC_014 - Verify search safety limit', async () => {

        // EMP019 exists on page 4.
        // Intentionally restrict the search to two pages.

        const result =
            await searchEmployee('EMP019', 2);


        expect(result.foundEmployee).toBeNull();

        expect(result.pagesInspected).toBe(2);

        expect(result.recordsInspected).toBe(10);

        expect(result.navigationClicks).toBe(1);

        expect(result.stopReason).toBe('SAFETY_LIMIT');


        await expect(pageIndicator)
            .toHaveText('Page 2 of 4');

        await expect(nextButton).toBeEnabled();


        console.log('Maximum Allowed Pages: 2');

        console.log('Actual Inspected Pages: 2');

        console.log('Records Inspected: 10');

        console.log('Stop Reason: SAFETY_LIMIT');

        console.log('Additional Pages Available: true');


        passedScenarios++;

        console.log('BRC_014 - PASS');

    });


    // BRC_015 - Application reset and data integrity

    await test.step('BRC_015 - Verify complete data integrity', async () => {

        await resetToFirstPage();


        const allRecords = [];

        let processedPages = 0;


        do {

            processedPages++;

            await expect(pageIndicator).toHaveText(

                'Page ' + processedPages + ' of 4'

            );

            await expect(rows).toHaveCount(5);


            for (let i = 0; i < await rows.count(); i++) {

                const record =
                    await readRecord(rows.nth(i));

                allRecords.push(record);

            }


            if (!(await nextButton.isEnabled())) {

                break;

            }


            expect(processedPages).toBeLessThan(4);

            await nextButton.click();

        } while (processedPages < 4);


        expect(processedPages).toBe(4);

        expect(allRecords.length).toBe(20);

        expect(allRecords).toEqual(expectedEmployees);


        const ids =
            allRecords.map(record => record[0]);


        expect(new Set(ids).size).toBe(20);


        let totalPayroll = 0;

        let activePayroll = 0;

        let inactivePayroll = 0;


        for (const record of allRecords) {

            const salary = Number(record[3]);

            totalPayroll += salary;


            if (record[4] === 'Inactive') {

                inactivePayroll += salary;

                continue;

            }

            activePayroll += salary;

        }


        expect(totalPayroll).toBe(980000);

        expect(activePayroll).toBe(720000);

        expect(inactivePayroll).toBe(260000);


        await resetToFirstPage();


        for (let i = 0; i < 5; i++) {

            expect(

                await readRecord(rows.nth(i))

            ).toEqual(expectedEmployees[i]);

        }


        await expect(
            page.locator('#recordRange')
        ).toHaveText(
            'Showing 1 to 5 of 20 records'
        );


        console.log('Total Records Preserved: 20');

        console.log('Duplicate Employee IDs: 0');

        console.log('Total Payroll:', totalPayroll);

        console.log('Active Payroll:', activePayroll);

        console.log('Inactive Payroll:', inactivePayroll);

        console.log('Application Reset: PASS');


        passedScenarios++;

        console.log('BRC_015 - PASS');

    });


    // FINAL ASSERTIONS

    expect(passedScenarios).toBe(15);

    expect(successfulSearches).toBe(6);

    expect(unsuccessfulSearches).toBe(1);

    expect(searchRecordsInspected).toBe(73);

    expect(searchPagesInspected).toBe(17);

    expect(avoidedRecordChecks).toBe(67);

    expect(filterScenariosPassed).toBe(5);


    expect(

        searchRecordsInspected + avoidedRecordChecks

    ).toBe(140);


    // FINAL EXECUTION SUMMARY

    console.log('==============================');

    console.log('BREAK AND CONTINUE PLAYWRIGHT VALIDATION SUMMARY');

    console.log('==============================');


    console.log('Total Scenarios: 15');

    console.log('Passed Scenarios:', passedScenarios);

    console.log('Failed Scenarios:', 15 - passedScenarios);

    console.log('Search Scenarios: 7');

    console.log('Successful Searches:', successfulSearches);

    console.log('Expected Unsuccessful Searches:', unsuccessfulSearches);

    console.log('Search Pages Inspected:', searchPagesInspected);

    console.log('Search Records Inspected:', searchRecordsInspected);

    console.log('Full Scan Record Checks: 140');

    console.log('Unnecessary Record Checks Avoided:', avoidedRecordChecks);

    console.log('Filtering Scenarios Passed:', filterScenariosPassed);


    console.log(

        'Record Checks Reduction:',

        (avoidedRecordChecks / 140 * 100).toFixed(2) + '%'

    );


    console.log('Early Search Termination: PASS');

    console.log('Missing Employee Detection: PASS');

    console.log('Inactive Employee Filtering: PASS');

    console.log('Salary Threshold Filtering: PASS');

    console.log('Department Filtering: PASS');

    console.log('Multiple Condition Filtering: PASS');

    console.log('Limited Record Collection: PASS');

    console.log('Pagination Safety Limit: PASS');

    console.log('Employee Data Integrity: PASS');

    console.log('Application Reset: PASS');

    console.log('Scenario Pass Percentage: 100%');

    console.log('==============================');

    console.log('LOOP_007 - PASSED');

    console.log('==============================');

});



// LESSON 25.10.8 - Arrays and Objects in Playwright

test('LOOP_008 - Verify array and object data validation', async ({ page }) => {

    test.setTimeout(300000);

    // APPLICATION SETUP

    await page.setContent(`

        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Analytics Dashboard</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f4f6f9;
                    color: #243247;
                    padding: 25px;
                }

                .container {
                    max-width: 1200px;
                    margin: auto;
                    background: white;
                    padding: 25px;
                    border-radius: 10px;
                }

                h1, h2 {
                    color: #17365d;
                }

                .controls {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 12px;
                    align-items: center;
                    margin: 20px 0;
                }

                input, select, button {
                    padding: 10px;
                    border: 1px solid #b9c5d3;
                    border-radius: 5px;
                }

                button {
                    background: #245a91;
                    color: white;
                    cursor: pointer;
                }

                .summary {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 12px;
                    margin: 20px 0;
                }

                .summary-card {
                    background: #eef3f9;
                    padding: 15px;
                    border-radius: 6px;
                }

                .summary-card strong {
                    display: block;
                    font-size: 23px;
                    margin-top: 8px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                }

                th {
                    background: #17365d;
                    color: white;
                    text-align: left;
                }

                th, td {
                    padding: 12px;
                    border-bottom: 1px solid #ddd;
                }

                .active {
                    color: green;
                    font-weight: bold;
                }

                .inactive {
                    color: #b42318;
                    font-weight: bold;
                }

                #noRecords {
                    text-align: center;
                    padding: 20px;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Analytics Dashboard</h1>

                <div class="controls">

                    <label for="search">Search Employee</label>

                    <input id="search"
                           placeholder="Employee ID or name">

                    <label for="department">Department</label>

                    <select id="department">
                        <option value="All">All</option>
                        <option value="HR">HR</option>
                        <option value="QA">QA</option>
                        <option value="Development">
                            Development
                        </option>
                        <option value="Finance">Finance</option>
                        <option value="IT">IT</option>
                    </select>

                    <label for="status">Employee Status</label>

                    <select id="status">
                        <option value="All">All</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                    <label for="sort">Salary Sorting</label>

                    <select id="sort">
                        <option value="original">
                            Original Order
                        </option>
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                    </select>

                    <button id="reset">Reset Dashboard</button>

                </div>

                <div class="summary">

                    <div class="summary-card">
                        Total Employees
                        <strong id="totalEmployees">0</strong>
                    </div>

                    <div class="summary-card">
                        Active Employees
                        <strong id="activeEmployees">0</strong>
                    </div>

                    <div class="summary-card">
                        Inactive Employees
                        <strong id="inactiveEmployees">0</strong>
                    </div>

                    <div class="summary-card">
                        Total Payroll
                        <strong id="totalPayroll">0</strong>
                    </div>

                    <div class="summary-card">
                        Average Salary
                        <strong id="averageSalary">0.00</strong>
                    </div>

                    <div class="summary-card">
                        Total Leave Balance
                        <strong id="totalLeave">0</strong>
                    </div>

                    <div class="summary-card">
                        Zero Leave Balance
                        <strong id="zeroLeave">0</strong>
                    </div>

                    <div class="summary-card">
                        Highest Salary
                        <strong id="highestSalary">0</strong>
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

                    <tbody id="employeeRows"></tbody>

                </table>

                <p id="noRecords" hidden>No Employees Found</p>

                <h2>Department Summary</h2>

                <table id="departmentTable">

                    <thead>
                        <tr>
                            <th>Department</th>
                            <th>Employees</th>
                            <th>Payroll</th>
                        </tr>
                    </thead>

                    <tbody id="departmentRows"></tbody>

                </table>

            </div>

            <script>

                const employees = [

                    { id: 'EMP001', name: 'Robert James',
                      department: 'Development', salary: 50000,
                      leave: 12, active: true },

                    { id: 'EMP002', name: 'Sarah Wilson',
                      department: 'QA', salary: 40000,
                      leave: 0, active: true },

                    { id: 'EMP003', name: 'David Smith',
                      department: 'HR', salary: 45000,
                      leave: 8, active: false },

                    { id: 'EMP004', name: 'James Martin',
                      department: 'Development', salary: 60000,
                      leave: 5, active: true },

                    { id: 'EMP005', name: 'Emily Brown',
                      department: 'QA', salary: 35000,
                      leave: 10, active: false },

                    { id: 'EMP006', name: 'Michael Johnson',
                      department: 'Finance', salary: 70000,
                      leave: 15, active: true },

                    { id: 'EMP007', name: 'Sophia Miller',
                      department: 'HR', salary: 55000,
                      leave: 6, active: true },

                    { id: 'EMP008', name: 'Daniel Thomas',
                      department: 'Finance', salary: 65000,
                      leave: 0, active: true },

                    { id: 'EMP009', name: 'Olivia Davis',
                      department: 'IT', salary: 48000,
                      leave: 4, active: false },

                    { id: 'EMP010', name: 'William Brown',
                      department: 'IT', salary: 52000,
                      leave: 10, active: true }

                ];

                function setText(id, value) {

                    document.getElementById(id).textContent =
                        value;

                }

                function renderDashboard() {

                    const department =
                        document.getElementById('department').value;

                    const status =
                        document.getElementById('status').value;

                    const sort =
                        document.getElementById('sort').value;

                    const query =
                        document.getElementById('search')
                            .value.trim().toLowerCase();

                    let records = [];

                    // Application-side filtering

                    for (const employee of employees) {

                        const employeeStatus =
                            employee.active
                                ? 'Active'
                                : 'Inactive';

                        if (
                            department !== 'All' &&
                            employee.department !== department
                        ) {
                            continue;
                        }

                        if (
                            status !== 'All' &&
                            employeeStatus !== status
                        ) {
                            continue;
                        }

                        if (
                            !employee.id.toLowerCase()
                                .includes(query) &&
                            !employee.name.toLowerCase()
                                .includes(query)
                        ) {
                            continue;
                        }

                        records.push(employee);

                    }

                    if (sort === 'asc') {

                        records.sort(
                            (a, b) => a.salary - b.salary
                        );

                    } else if (sort === 'desc') {

                        records.sort(
                            (a, b) => b.salary - a.salary
                        );

                    }

                    const tbody =
                        document.getElementById('employeeRows');

                    tbody.replaceChildren();

                    let payroll = 0;
                    let activeCount = 0;
                    let inactiveCount = 0;
                    let totalLeave = 0;
                    let zeroLeave = 0;
                    let highestSalary = 0;

                    const groups = {};

                    for (const employee of records) {

                        const row =
                            document.createElement('tr');

                        const values = [
                            employee.id,
                            employee.name,
                            employee.department,
                            employee.salary,
                            employee.leave,
                            employee.active ? 'Active' : 'Inactive'
                        ];

                        for (const value of values) {

                            const cell =
                                document.createElement('td');

                            cell.textContent = value;

                            row.appendChild(cell);

                        }

                        row.lastElementChild.className =
                            employee.active ? 'active' : 'inactive';

                        tbody.appendChild(row);

                        payroll += employee.salary;

                        totalLeave += employee.leave;

                        if (employee.active) {
                            activeCount++;
                        } else {
                            inactiveCount++;
                        }

                        if (employee.leave === 0) {
                            zeroLeave++;
                        }

                        if (employee.salary > highestSalary) {
                            highestSalary = employee.salary;
                        }

                        if (!Object.hasOwn(
                            groups, employee.department
                        )) {

                            groups[employee.department] = {
                                count: 0,
                                payroll: 0
                            };

                        }

                        groups[employee.department].count++;

                        groups[employee.department].payroll +=
                            employee.salary;

                    }

                    setText('totalEmployees', records.length);
                    setText('activeEmployees', activeCount);
                    setText('inactiveEmployees', inactiveCount);
                    setText('totalPayroll', payroll);
                    setText('totalLeave', totalLeave);
                    setText('zeroLeave', zeroLeave);
                    setText('highestSalary', highestSalary);

                    setText(
                        'averageSalary',
                        records.length
                            ? (payroll / records.length).toFixed(2)
                            : '0.00'
                    );

                    document.getElementById('noRecords').hidden =
                        records.length !== 0;

                    // Render department summary

                    const departmentRows =
                        document.getElementById('departmentRows');

                    departmentRows.replaceChildren();

                    for (const department of Object.keys(groups)) {

                        const row =
                            document.createElement('tr');

                        const values = [

                            department,

                            groups[department].count,

                            groups[department].payroll

                        ];

                        for (const value of values) {

                            const cell =
                                document.createElement('td');

                            cell.textContent = value;

                            row.appendChild(cell);

                        }

                        departmentRows.appendChild(row);

                    }

                }

                for (const id of ['department', 'status', 'sort']) {

                    document.getElementById(id)
                        .addEventListener('change', renderDashboard);

                }

                document.getElementById('search')
                    .addEventListener('input', renderDashboard);

                document.getElementById('reset')
                    .addEventListener('click', () => {

                        document.getElementById('department')
                            .value = 'All';

                        document.getElementById('status')
                            .value = 'All';

                        document.getElementById('sort')
                            .value = 'original';

                        document.getElementById('search')
                            .value = '';

                        renderDashboard();

                    });

                renderDashboard();

            </script>

        </body>
        </html>

    `);

    console.log('==============================');
    console.log('EMPLOYEE ANALYTICS DASHBOARD LOADED');
    console.log('==============================');


    // INDEPENDENT EXPECTED TEST DATA

    const expectedEmployees = [

        { id: 'EMP001', name: 'Robert James',
          department: 'Development', salary: 50000,
          leave: 12, active: true },

        { id: 'EMP002', name: 'Sarah Wilson',
          department: 'QA', salary: 40000,
          leave: 0, active: true },

        { id: 'EMP003', name: 'David Smith',
          department: 'HR', salary: 45000,
          leave: 8, active: false },

        { id: 'EMP004', name: 'James Martin',
          department: 'Development', salary: 60000,
          leave: 5, active: true },

        { id: 'EMP005', name: 'Emily Brown',
          department: 'QA', salary: 35000,
          leave: 10, active: false },

        { id: 'EMP006', name: 'Michael Johnson',
          department: 'Finance', salary: 70000,
          leave: 15, active: true },

        { id: 'EMP007', name: 'Sophia Miller',
          department: 'HR', salary: 55000,
          leave: 6, active: true },

        { id: 'EMP008', name: 'Daniel Thomas',
          department: 'Finance', salary: 65000,
          leave: 0, active: true },

        { id: 'EMP009', name: 'Olivia Davis',
          department: 'IT', salary: 48000,
          leave: 4, active: false },

        { id: 'EMP010', name: 'William Brown',
          department: 'IT', salary: 52000,
          leave: 10, active: true }

    ];

    // LOCATORS

    const rows = page.locator('#employeeRows tr');

    const departmentDropdown =
        page.getByLabel('Department', { exact: true });

    const statusDropdown =
        page.getByLabel('Employee Status');

    const sortDropdown =
        page.getByLabel('Salary Sorting');

    const searchInput =
        page.getByLabel('Search Employee');

    const resetButton =
        page.getByRole('button', {
            name: 'Reset Dashboard',
            exact: true
        });

    // COUNTERS

    let passedScenarios = 0;
    let extractedRecords = 0;
    let objectFieldValidations = 0;
    let departmentFilters = 0;
    let statusFilters = 0;
    let combinedFilters = 0;
    let searchValidations = 0;
    let dashboardValidations = 0;
    let duplicateDetections = 0;
    let mismatchDetections = 0;

    let initialEmployees = [];


    // REUSABLE TABLE EXTRACTION FUNCTION

    async function readEmployees() {

        const records = [];

        const rowCount = await rows.count();

        for (let i = 0; i < rowCount; i++) {

            const cells = rows.nth(i).locator('td');

            await expect(cells).toHaveCount(6);

            const values = await cells.allTextContents();

            const [
                id,
                name,
                department,
                salary,
                leave,
                status
            ] = values.map(value => value.trim());

            expect(salary).not.toBe('');
            expect(leave).not.toBe('');

            expect(Number.isFinite(Number(salary)))
                .toBe(true);

            expect(Number.isInteger(Number(leave)))
                .toBe(true);

            expect(['Active', 'Inactive'])
                .toContain(status);

            const employee = {

                id,

                name,

                department,

                salary: Number(salary),

                leave: Number(leave),

                active: status === 'Active'

            };

            records.push(employee);

        }

        return records;

    }


    // CALCULATE EXPECTED DASHBOARD VALUES

    function calculateSummary(records) {

        const payroll = records.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        return {

            totalEmployees: records.length,

            activeEmployees: records.filter(
                employee => employee.active
            ).length,

            inactiveEmployees: records.filter(
                employee => !employee.active
            ).length,

            totalPayroll: payroll,

            averageSalary: records.length
                ? (payroll / records.length).toFixed(2)
                : '0.00',

            totalLeave: records.reduce(
                (sum, employee) => sum + employee.leave,
                0
            ),

            zeroLeave: records.filter(
                employee => employee.leave === 0
            ).length,

            highestSalary: records.length
                ? Math.max(...records.map(
                    employee => employee.salary
                ))
                : 0

        };

    }


    // GROUP EMPLOYEES BY DEPARTMENT

    function groupDepartments(records) {

        const groups = {};

        for (const employee of records) {

            if (!Object.hasOwn(
                groups, employee.department
            )) {

                groups[employee.department] = {
                    count: 0,
                    payroll: 0
                };

            }

            groups[employee.department].count++;

            groups[employee.department].payroll +=
                employee.salary;

        }

        return groups;

    }


    // VERIFY DEPARTMENT SUMMARY TABLE

    async function verifyDepartmentTable(expectedRecords) {

        const expectedGroups =
            groupDepartments(expectedRecords);

        const summaryRows =
            page.locator('#departmentRows tr');

        await expect(summaryRows).toHaveCount(
            Object.keys(expectedGroups).length
        );

        const actualGroups = {};

        for (const row of await summaryRows.all()) {

            const cells = row.locator('td');

            await expect(cells).toHaveCount(3);

            const [department, count, payroll] =
                await cells.allTextContents();

            expect(Object.hasOwn(
                actualGroups, department
            )).toBe(false);

            actualGroups[department] = {

                count: Number(count),

                payroll: Number(payroll)

            };

        }

        expect(actualGroups).toEqual(expectedGroups);

        return actualGroups;

    }


    // VERIFY COMPLETE DASHBOARD

    async function verifyDashboard(expectedRecords) {

        await expect(rows).toHaveCount(
            expectedRecords.length
        );

        const actualRecords = await readEmployees();

        expect(actualRecords)
            .toStrictEqual(expectedRecords);

        const expectedSummary =
            calculateSummary(expectedRecords);

        for (
            const [key, expectedValue]
            of Object.entries(expectedSummary)
        ) {

            await expect(
                page.locator('#' + key)
            ).toHaveText(String(expectedValue));

        }

        await verifyDepartmentTable(expectedRecords);

        if (expectedRecords.length === 0) {

            await expect(
                page.locator('#noRecords')
            ).toBeVisible();

        } else {

            await expect(
                page.locator('#noRecords')
            ).toBeHidden();

        }

        dashboardValidations++;

        return actualRecords;

    }


    // REUSABLE RESET FUNCTION

    async function resetDashboard() {

        await resetButton.click();

        await expect(departmentDropdown)
            .toHaveValue('All');

        await expect(statusDropdown)
            .toHaveValue('All');

        await expect(sortDropdown)
            .toHaveValue('original');

        await expect(searchInput)
            .toHaveValue('');

    }


    // AOD_001 - Initial dashboard validation

    await test.step('AOD_001 - Verify initial dashboard', async () => {

        await expect(
            page.getByRole('heading', {
                name: 'Employee Analytics Dashboard'
            })
        ).toBeVisible();

        await expect(rows).toHaveCount(10);

        await expect(departmentDropdown)
            .toHaveValue('All');

        await expect(statusDropdown)
            .toHaveValue('All');

        await expect(sortDropdown)
            .toHaveValue('original');

        await expect(searchInput).toHaveValue('');

        await expect(
            page.locator('#employeeTable thead th')
        ).toHaveText([

            'Employee ID',

            'Employee Name',

            'Department',

            'Salary',

            'Leave Balance',

            'Status'

        ]);

        await verifyDashboard(expectedEmployees);

        passedScenarios++;

        console.log('AOD_001 - PASS');

    });


    // AOD_002 - Extract table data into objects

    await test.step('AOD_002 - Extract employee objects', async () => {

        initialEmployees = await readEmployees();

        expect(initialEmployees)
            .toStrictEqual(expectedEmployees);

        extractedRecords = initialEmployees.length;

        expect(extractedRecords).toBe(10);

        for (const employee of initialEmployees) {

            console.log('Extracted Employee:', employee);

        }

        console.log('Extracted Records:', extractedRecords);

        passedScenarios++;

        console.log('AOD_002 - PASS');

    });


    // AOD_003 - Validate object structure

    await test.step('AOD_003 - Verify object data types', async () => {

        const expectedTypes = {

            id: 'string',

            name: 'string',

            department: 'string',

            salary: 'number',

            leave: 'number',

            active: 'boolean'

        };

        for (const employee of initialEmployees) {

            expect(Object.keys(employee).sort())
                .toEqual(Object.keys(expectedTypes).sort());

            for (
                const [key, type]
                of Object.entries(expectedTypes)
            ) {

                expect(Object.hasOwn(employee, key))
                    .toBe(true);

                expect(typeof employee[key])
                    .toBe(type);

                objectFieldValidations++;

            }

            expect(employee.id)
                .toMatch(/^EMP[0-9]{3}$/);

            expect(employee.name.trim())
                .not.toBe('');

            expect(employee.salary)
                .toBeGreaterThan(0);

            expect(Number.isInteger(employee.leave))
                .toBe(true);

            expect(employee.leave)
                .toBeGreaterThanOrEqual(0);

        }

        expect(objectFieldValidations).toBe(60);

        passedScenarios++;

        console.log(
            'Object Field Validations:',
            objectFieldValidations
        );

        console.log('AOD_003 - PASS');

    });


    // AOD_004 - Unique employee IDs

    await test.step('AOD_004 - Verify unique IDs', async () => {

        const actualIds = initialEmployees.map(
            employee => employee.id
        );

        const uniqueIds = new Set(actualIds);

        expect(actualIds.length).toBe(10);

        expect(uniqueIds.size).toBe(10);

        expect(actualIds).toEqual([

            'EMP001', 'EMP002', 'EMP003', 'EMP004',
            'EMP005', 'EMP006', 'EMP007', 'EMP008',
            'EMP009', 'EMP010'

        ]);

        console.log('Unique Employee IDs:', uniqueIds.size);
        console.log('Duplicate IDs: 0');

        passedScenarios++;

        console.log('AOD_004 - PASS');

    });


    // AOD_005 - Data transformation using map()

    await test.step('AOD_005 - Verify data transformation', async () => {

        const transformed = initialEmployees.map(
            employee => ({

                employeeId: employee.id,

                employeeName: employee.name,

                annualSalary: employee.salary * 12,

                status: employee.active
                    ? 'Active'
                    : 'Inactive',

                leaveBalance: employee.leave

            })
        );

        expect(transformed.length).toBe(10);

        expect(transformed.map(
            employee => employee.annualSalary
        )).toEqual([

            600000, 480000, 540000, 720000,
            420000, 840000, 660000, 780000,
            576000, 624000

        ]);

        expect(transformed[1].leaveBalance).toBe(0);

        expect(transformed[2].status).toBe('Inactive');

        expect(transformed[5].employeeName)
            .toBe('Michael Johnson');

        expect(initialEmployees)
            .toStrictEqual(expectedEmployees);

        console.log('Transformed Records:', transformed);

        passedScenarios++;

        console.log('AOD_005 - PASS');

    });


    // AOD_006 - find() and findIndex()

    await test.step('AOD_006 - Verify array search methods', async () => {

        const found = initialEmployees.find(
            employee => employee.id === 'EMP006'
        );

        expect(found).toStrictEqual(
            expectedEmployees[5]
        );

        expect(found.name).toBe('Michael Johnson');

        expect(found.salary).toBe(70000);

        expect(initialEmployees.findIndex(
            employee => employee.id === 'EMP006'
        )).toBe(5);

        expect(initialEmployees.find(
            employee => employee.id === 'EMP999'
        )).toBeUndefined();

        expect(initialEmployees.findIndex(
            employee => employee.id === 'EMP999'
        )).toBe(-1);

        passedScenarios++;

        console.log('Find Result:', found);
        console.log('Missing Employee Index: -1');
        console.log('AOD_006 - PASS');

    });


    // AOD_007 - some() and every()

    await test.step('AOD_007 - Verify boolean array methods', async () => {

        expect(initialEmployees.some(
            employee => !employee.active
        )).toBe(true);

        expect(initialEmployees.some(
            employee => employee.leave === 0
        )).toBe(true);

        expect(initialEmployees.some(
            employee => employee.salary > 100000
        )).toBe(false);

        expect(initialEmployees.every(
            employee => employee.salary > 0
        )).toBe(true);

        expect(initialEmployees.every(
            employee => employee.active
        )).toBe(false);

        expect(initialEmployees.every(
            employee => employee.leave >= 0
        )).toBe(true);

        expect(initialEmployees.length)
            .toBeGreaterThan(0);

        passedScenarios++;

        console.log('Some Validation: PASS');
        console.log('Every Validation: PASS');
        console.log('AOD_007 - PASS');

    });


    // AOD_008 - Payroll aggregation using reduce()

    await test.step('AOD_008 - Verify payroll aggregation', async () => {

        const totalPayroll = initialEmployees.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        const activePayroll = initialEmployees
            .filter(employee => employee.active)
            .reduce(
                (sum, employee) => sum + employee.salary,
                0
            );

        const inactivePayroll = initialEmployees
            .filter(employee => !employee.active)
            .reduce(
                (sum, employee) => sum + employee.salary,
                0
            );

        const totalLeave = initialEmployees.reduce(
            (sum, employee) => sum + employee.leave,
            0
        );

        expect(totalPayroll).toBe(520000);

        expect(activePayroll).toBe(392000);

        expect(inactivePayroll).toBe(128000);

        expect(totalPayroll / initialEmployees.length)
            .toBe(52000);

        expect(totalLeave).toBe(70);

        expect(initialEmployees.filter(
            employee => employee.leave === 0
        ).length).toBe(2);

        expect(Math.max(
            ...initialEmployees.map(e => e.salary)
        )).toBe(70000);

        expect(Math.min(
            ...initialEmployees.map(e => e.salary)
        )).toBe(35000);

        await expect(
            page.locator('#totalPayroll')
        ).toHaveText('520000');

        await expect(
            page.locator('#averageSalary')
        ).toHaveText('52000.00');

        console.log('Total Payroll:', totalPayroll);
        console.log('Active Payroll:', activePayroll);
        console.log('Inactive Payroll:', inactivePayroll);
        console.log('Total Leave:', totalLeave);

        passedScenarios++;

        console.log('AOD_008 - PASS');

    });


    // AOD_009 - Department grouping

    await test.step('AOD_009 - Verify department grouping', async () => {

        const expectedGroups = {

            Development: {
                count: 2,
                payroll: 110000
            },

            QA: {
                count: 2,
                payroll: 75000
            },

            HR: {
                count: 2,
                payroll: 100000
            },

            Finance: {
                count: 2,
                payroll: 135000
            },

            IT: {
                count: 2,
                payroll: 100000
            }

        };

        const actualGroups =
            groupDepartments(initialEmployees);

        expect(actualGroups)
            .toStrictEqual(expectedGroups);

        expect(await verifyDepartmentTable(
            initialEmployees
        )).toEqual(expectedGroups);

        const combinedPayroll =
            Object.values(actualGroups).reduce(
                (sum, group) => sum + group.payroll,
                0
            );

        const combinedEmployees =
            Object.values(actualGroups).reduce(
                (sum, group) => sum + group.count,
                0
            );

        expect(combinedPayroll).toBe(520000);

        expect(combinedEmployees).toBe(10);

        console.log('Department Groups:', actualGroups);
        console.log('Combined Department Payroll:', combinedPayroll);

        passedScenarios++;

        console.log('AOD_009 - PASS');

    });


    // AOD_010 - Ascending salary sorting

    await test.step('AOD_010 - Verify ascending sorting', async () => {

        await sortDropdown.selectOption('asc');

        const expectedSorted = [...expectedEmployees]
            .sort((a, b) => a.salary - b.salary);

        const actual =
            await verifyDashboard(expectedSorted);

        expect(actual.map(
            employee => employee.salary
        )).toEqual([

            35000, 40000, 45000, 48000, 50000,
            52000, 55000, 60000, 65000, 70000

        ]);

        expect(initialEmployees)
            .toStrictEqual(expectedEmployees);

        passedScenarios++;

        console.log('Ascending Salaries:',
            actual.map(employee => employee.salary)
        );

        console.log('AOD_010 - PASS');

    });


    // AOD_011 - Descending salary sorting

    await test.step('AOD_011 - Verify descending sorting', async () => {

        await sortDropdown.selectOption('desc');

        const expectedSorted = [...expectedEmployees]
            .sort((a, b) => b.salary - a.salary);

        const actual =
            await verifyDashboard(expectedSorted);

        expect(actual.map(
            employee => employee.salary
        )).toEqual([

            70000, 65000, 60000, 55000, 52000,
            50000, 48000, 45000, 40000, 35000

        ]);

        expect(initialEmployees)
            .toStrictEqual(expectedEmployees);

        passedScenarios++;

        console.log('Descending Salaries:',
            actual.map(employee => employee.salary)
        );

        console.log('AOD_011 - PASS');

    });


    // AOD_012 - Department filtering

    await test.step('AOD_012 - Verify department filtering', async () => {

        await resetDashboard();

        const departments = [

            'HR',

            'QA',

            'Development',

            'Finance',

            'IT',

            'All'

        ];

        for (const department of departments) {

            await departmentDropdown.selectOption(
                department
            );

            const expected = expectedEmployees.filter(
                employee =>
                    department === 'All' ||
                    employee.department === department
            );

            const actual =
                await verifyDashboard(expected);

            expect(actual.length).toBe(
                department === 'All' ? 10 : 2
            );

            departmentFilters++;

            console.log(
                'Department:', department,
                '| Records:', actual.length,
                '| PASS'
            );

        }

        expect(departmentFilters).toBe(6);

        passedScenarios++;

        console.log('AOD_012 - PASS');

    });


    // AOD_013 - Status filtering

    await test.step('AOD_013 - Verify employee status filtering', async () => {

        await resetDashboard();

        const scenarios = [

            { status: 'Active', count: 7 },

            { status: 'Inactive', count: 3 },

            { status: 'All', count: 10 }

        ];

        for (const scenario of scenarios) {

            await statusDropdown.selectOption(
                scenario.status
            );

            const expected = expectedEmployees.filter(
                employee =>
                    scenario.status === 'All' ||
                    employee.active ===
                        (scenario.status === 'Active')
            );

            const actual =
                await verifyDashboard(expected);

            expect(actual.length)
                .toBe(scenario.count);

            statusFilters++;

            console.log(
                'Status:', scenario.status,
                '| Records:', actual.length,
                '| PASS'
            );

        }

        expect(statusFilters).toBe(3);

        passedScenarios++;

        console.log('AOD_013 - PASS');

    });


    // AOD_014 - Combined filtering and sorting

    await test.step('AOD_014 - Verify combined filters', async () => {

        await resetDashboard();

        const scenarios = [

            {
                department: 'Development',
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
                department: 'Finance',
                status: 'Inactive',
                sort: 'original',
                ids: []
            },

            {
                department: 'IT',
                status: 'All',
                sort: 'asc',
                ids: ['EMP009', 'EMP010']
            }

        ];

        for (const scenario of scenarios) {

            await departmentDropdown.selectOption(
                scenario.department
            );

            await statusDropdown.selectOption(
                scenario.status
            );

            await sortDropdown.selectOption(
                scenario.sort
            );

            const expected = scenario.ids.map(
                id => expectedEmployees.find(
                    employee => employee.id === id
                )
            );

            const actual =
                await verifyDashboard(expected);

            expect(actual.map(employee => employee.id))
                .toEqual(scenario.ids);

            combinedFilters++;

            console.log(
                'Department:', scenario.department,
                '| Status:', scenario.status,
                '| Sorting:', scenario.sort,
                '| Records:', actual.length,
                '| PASS'
            );

        }

        expect(combinedFilters).toBe(5);

        passedScenarios++;

        console.log('AOD_014 - PASS');

    });


    // AOD_015 - Search functionality

    await test.step('AOD_015 - Verify employee search', async () => {

        await resetDashboard();

        const scenarios = [

            {
                query: 'EMP001',
                ids: ['EMP001']
            },

            {
                query: 'Brown',
                ids: ['EMP005', 'EMP010']
            },

            {
                query: '  sArAh  ',
                ids: ['EMP002']
            },

            {
                query: 'James',
                ids: ['EMP001', 'EMP004']
            },

            {
                query: 'EMP999',
                ids: []
            },

            {
                query: '',
                ids: expectedEmployees.map(
                    employee => employee.id
                )
            }

        ];

        for (const scenario of scenarios) {

            await searchInput.fill(scenario.query);

            const expected = scenario.ids.map(
                id => expectedEmployees.find(
                    employee => employee.id === id
                )
            );

            const actual =
                await verifyDashboard(expected);

            expect(actual.map(employee => employee.id))
                .toEqual(scenario.ids);

            searchValidations++;

            console.log(
                'Search:', JSON.stringify(scenario.query),
                '| Records:', actual.length,
                '| PASS'
            );

        }

        expect(searchValidations).toBe(6);

        passedScenarios++;

        console.log('AOD_015 - PASS');

    });


    // AOD_016 - Empty result validation

    await test.step('AOD_016 - Verify empty dashboard', async () => {

        await resetDashboard();

        await searchInput.fill('UNKNOWN_EMPLOYEE');

        await verifyDashboard([]);

        await expect(
            page.locator('#noRecords')
        ).toHaveText('No Employees Found');

        await expect(
            page.locator('#departmentRows tr')
        ).toHaveCount(0);

        await expect(
            page.locator('#averageSalary')
        ).toHaveText('0.00');

        await expect(
            page.locator('#highestSalary')
        ).toHaveText('0');

        passedScenarios++;

        console.log('Empty Employee Records: 0');
        console.log('Empty Payroll: 0');
        console.log('Division By Zero Protection: PASS');
        console.log('AOD_016 - PASS');

    });


    // AOD_017 - Duplicate and mismatch detection

    await test.step('AOD_017 - Detect data integrity issues', async () => {

        // Intentionally inject a duplicate into
        // a local copy of the extracted data.

        const duplicateData = [

            ...initialEmployees,

            { ...initialEmployees[1] }

        ];

        const seen = new Set();

        const duplicates = [];

        for (const employee of duplicateData) {

            if (seen.has(employee.id)) {

                duplicates.push(employee.id);

            } else {

                seen.add(employee.id);

            }

        }

        expect(duplicates).toEqual(['EMP002']);

        duplicateDetections = duplicates.length;

        // Intentionally alter a separate local copy.

        const modifiedData = initialEmployees.map(
            employee => ({ ...employee })
        );

        modifiedData[0].salary = 99999;

        modifiedData[1].leave = 7;

        const mismatches = [];

        for (let i = 0; i < expectedEmployees.length; i++) {

            const expected = expectedEmployees[i];

            const actual = modifiedData[i];

            for (const key of Object.keys(expected)) {

                if (actual[key] !== expected[key]) {

                    mismatches.push({

                        id: expected.id,

                        field: key,

                        expected: expected[key],

                        actual: actual[key]

                    });

                }

            }

        }

        expect(mismatches).toEqual([

            {
                id: 'EMP001',
                field: 'salary',
                expected: 50000,
                actual: 99999
            },

            {
                id: 'EMP002',
                field: 'leave',
                expected: 0,
                actual: 7
            }

        ]);

        mismatchDetections = mismatches.length;

        expect(initialEmployees)
            .toStrictEqual(expectedEmployees);

        console.log('Detected Duplicates:', duplicates);

        console.log('Detected Mismatches:', mismatches);

        console.log('Original Dataset Preserved: PASS');

        passedScenarios++;

        console.log('AOD_017 - PASS');

    });


    // AOD_018 - Complete dashboard reset

    await test.step('AOD_018 - Verify dashboard reset', async () => {

        await departmentDropdown.selectOption('QA');

        await statusDropdown.selectOption('Inactive');

        await sortDropdown.selectOption('desc');

        await searchInput.fill('Emily');

        await verifyDashboard([
            expectedEmployees[4]
        ]);

        await resetDashboard();

        const restoredEmployees =
            await verifyDashboard(expectedEmployees);

        expect(restoredEmployees)
            .toStrictEqual(initialEmployees);

        expect(new Set(
            restoredEmployees.map(e => e.id)
        ).size).toBe(10);

        await expect(
            page.locator('#totalEmployees')
        ).toHaveText('10');

        await expect(
            page.locator('#totalPayroll')
        ).toHaveText('520000');

        passedScenarios++;

        console.log('Application Reset: PASS');
        console.log('Original Employee Records Restored: 10');
        console.log('AOD_018 - PASS');

    });


    // FINAL ASSERTIONS

    expect(passedScenarios).toBe(18);

    expect(extractedRecords).toBe(10);

    expect(objectFieldValidations).toBe(60);

    expect(departmentFilters).toBe(6);

    expect(statusFilters).toBe(3);

    expect(combinedFilters).toBe(5);

    expect(searchValidations).toBe(6);

    expect(dashboardValidations).toBe(26);

    expect(duplicateDetections).toBe(1);

    expect(mismatchDetections).toBe(2);


    // FINAL EXECUTION SUMMARY

    console.log('==============================');

    console.log('ARRAY AND OBJECT PLAYWRIGHT VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Total Scenarios: 18');

    console.log('Passed Scenarios:', passedScenarios);

    console.log('Failed Scenarios:', 18 - passedScenarios);

    console.log('Extracted Employee Records:', extractedRecords);

    console.log('Object Field Validations:', objectFieldValidations);

    console.log('Unique Employee IDs: 10');

    console.log('Active Employees: 7');

    console.log('Inactive Employees: 3');

    console.log('Total Payroll: 520000');

    console.log('Active Payroll: 392000');

    console.log('Inactive Payroll: 128000');

    console.log('Average Salary: 52000');

    console.log('Highest Salary: 70000');

    console.log('Lowest Salary: 35000');

    console.log('Total Leave Balance: 70');

    console.log('Zero Leave Balance Employees: 2');

    console.log('Department Groups: 5');

    console.log('Department Filters Verified:', departmentFilters);

    console.log('Status Filters Verified:', statusFilters);

    console.log('Combined Filters Verified:', combinedFilters);

    console.log('Search Scenarios Verified:', searchValidations);

    console.log('Dashboard Validations:', dashboardValidations);

    console.log('Injected Duplicates Detected:', duplicateDetections);

    console.log('Injected Mismatches Detected:', mismatchDetections);

    console.log('Data Transformation: PASS');

    console.log('Object Structure Validation: PASS');

    console.log('Ascending Sorting: PASS');

    console.log('Descending Sorting: PASS');

    console.log('Empty Result Validation: PASS');

    console.log('Department Reconciliation: PASS');

    console.log('Original Dataset Preservation: PASS');

    console.log('Application Reset: PASS');

    console.log('Scenario Pass Percentage: 100%');

    console.log('==============================');

    console.log('LOOP_008 - PASSED');

    console.log('==============================');

});



// LESSON 25.10.9 - Asynchronous Loops in Playwright

test('LOOP_009 - Verify sequential and concurrent asynchronous execution', async ({ page, context }) => {

    test.setTimeout(300000);

    // APPLICATION SETUP

    await page.setContent(`

        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Data Processing Portal</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f4f6f9;
                    padding: 30px;
                    color: #243247;
                }

                .container {
                    max-width: 900px;
                    margin: auto;
                    background: white;
                    padding: 25px;
                    border-radius: 10px;
                }

                h1, h2 {
                    color: #17365d;
                }

                select, button {
                    padding: 10px;
                    margin: 10px 5px;
                    border-radius: 5px;
                }

                button {
                    background: #245a91;
                    color: white;
                    border: none;
                    cursor: pointer;
                }

                button:disabled {
                    background: #ddd;
                    color: #777;
                }

                #details {
                    background: #eef3f9;
                    padding: 20px;
                    margin-top: 20px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 20px;
                }

                th {
                    background: #17365d;
                    color: white;
                }

                th, td {
                    padding: 12px;
                    text-align: left;
                    border-bottom: 1px solid #ddd;
                }

                [hidden] {
                    display: none !important;
                }

            </style>

        </head>

        <body>

            <div class="container">

                <h1>Employee Data Processing Portal</h1>

                <label for="employee">
                    Select Employee
                </label>

                <select id="employee">

                    <option value="">
                        Select Employee
                    </option>

                </select>

                <button id="process">
                    Process Employee
                </button>

                <button id="reset">
                    Reset Application
                </button>

                <p id="message" role="status">Ready</p>

                <p>
                    Processed Employees:
                    <strong id="processedCount">0</strong>
                </p>

                <section id="details" hidden>

                    <h2>Employee Details</h2>

                    <p>
                        Employee ID:
                        <strong id="employeeId"></strong>
                    </p>

                    <p>
                        Employee Name:
                        <strong id="employeeName"></strong>
                    </p>

                    <p>
                        Department:
                        <strong id="department"></strong>
                    </p>

                    <p>
                        Monthly Salary:
                        <strong id="monthlySalary"></strong>
                    </p>

                    <p>
                        Annual Salary:
                        <strong id="annualSalary"></strong>
                    </p>

                    <p>
                        Status:
                        <strong id="employeeStatus"></strong>
                    </p>

                </section>

                <h2>Processing History</h2>

                <table>

                    <thead>

                        <tr>
                            <th>Employee ID</th>
                            <th>Name</th>
                            <th>Annual Salary</th>
                            <th>Status</th>
                        </tr>

                    </thead>

                    <tbody id="historyRows"></tbody>

                </table>

            </div>

            <script>

                const employees = [

                    {
                        id: 'EMP001',
                        name: 'Robert James',
                        department: 'Development',
                        salary: 50000,
                        active: true
                    },

                    {
                        id: 'EMP002',
                        name: 'Sarah Wilson',
                        department: 'QA',
                        salary: 40000,
                        active: true
                    },

                    {
                        id: 'EMP003',
                        name: 'David Smith',
                        department: 'HR',
                        salary: 45000,
                        active: false
                    },

                    {
                        id: 'EMP004',
                        name: 'James Martin',
                        department: 'Development',
                        salary: 60000,
                        active: true
                    },

                    {
                        id: 'EMP005',
                        name: 'Emily Brown',
                        department: 'QA',
                        salary: 35000,
                        active: false
                    },

                    {
                        id: 'EMP006',
                        name: 'Michael Johnson',
                        department: 'Finance',
                        salary: 70000,
                        active: true
                    }

                ];

                const dropdown =
                    document.getElementById('employee');

                const processButton =
                    document.getElementById('process');

                const resetButton =
                    document.getElementById('reset');

                const message =
                    document.getElementById('message');

                let processedCount = 0;

                function delay(ms) {

                    return new Promise(resolve => {

                        setTimeout(resolve, ms);

                    });

                }

                function setText(id, value) {

                    document.getElementById(id)
                        .textContent = value;

                }

                // Generate dropdown options.

                for (const employee of employees) {

                    const option =
                        document.createElement('option');

                    option.value = employee.id;

                    option.textContent =
                        employee.id + ' - ' + employee.name;

                    dropdown.appendChild(option);

                }

                // Simulated asynchronous processing.

                processButton.addEventListener(
                    'click',
                    async () => {

                        const employee = employees.find(
                            item => item.id === dropdown.value
                        );

                        if (!employee) {

                            message.textContent =
                                'Select an employee';

                            return;

                        }

                        processButton.disabled = true;
                        resetButton.disabled = true;
                        dropdown.disabled = true;

                        message.textContent = 'Processing...';

                        await delay(300);

                        const annualSalary =
                            employee.salary * 12;

                        const status =
                            employee.active
                                ? 'Active'
                                : 'Inactive';

                        setText('employeeId', employee.id);

                        setText('employeeName', employee.name);

                        setText('department', employee.department);

                        setText('monthlySalary', employee.salary);

                        setText('annualSalary', annualSalary);

                        setText('employeeStatus', status);

                        document.getElementById('details')
                            .hidden = false;

                        const row =
                            document.createElement('tr');

                        const values = [

                            employee.id,

                            employee.name,

                            annualSalary,

                            status

                        ];

                        for (const value of values) {

                            const cell =
                                document.createElement('td');

                            cell.textContent = value;

                            row.appendChild(cell);

                        }

                        document.getElementById('historyRows')
                            .appendChild(row);

                        processedCount++;

                        setText(
                            'processedCount',
                            processedCount
                        );

                        message.textContent =
                            'Employee processed successfully';

                        processButton.disabled = false;
                        resetButton.disabled = false;
                        dropdown.disabled = false;

                    }
                );

                resetButton.addEventListener('click', () => {

                    dropdown.value = '';

                    processedCount = 0;

                    setText('processedCount', 0);

                    document.getElementById('historyRows')
                        .replaceChildren();

                    document.getElementById('details')
                        .hidden = true;

                    for (const id of [

                        'employeeId',
                        'employeeName',
                        'department',
                        'monthlySalary',
                        'annualSalary',
                        'employeeStatus'

                    ]) {

                        setText(id, '');

                    }

                    message.textContent = 'Ready';

                });

            </script>

        </body>
        </html>

    `);


    // INDEPENDENT EXPECTED EMPLOYEE DATA

    const employees = [

        {
            id: 'EMP001',
            name: 'Robert James',
            department: 'Development',
            salary: 50000,
            active: true
        },

        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            department: 'QA',
            salary: 40000,
            active: true
        },

        {
            id: 'EMP003',
            name: 'David Smith',
            department: 'HR',
            salary: 45000,
            active: false
        },

        {
            id: 'EMP004',
            name: 'James Martin',
            department: 'Development',
            salary: 60000,
            active: true
        },

        {
            id: 'EMP005',
            name: 'Emily Brown',
            department: 'QA',
            salary: 35000,
            active: false
        },

        {
            id: 'EMP006',
            name: 'Michael Johnson',
            department: 'Finance',
            salary: 70000,
            active: true
        }

    ];

    const expectedIds = [

        'EMP001',
        'EMP002',
        'EMP003',
        'EMP004',
        'EMP005',
        'EMP006'

    ];


    // LOCATORS

    const dropdown =
        page.getByLabel('Select Employee');

    const processButton =
        page.getByRole('button', {
            name: 'Process Employee',
            exact: true
        });

    const resetButton =
        page.getByRole('button', {
            name: 'Reset Application',
            exact: true
        });

    const message = page.locator('#message');

    const historyRows =
        page.locator('#historyRows tr');


    // EXECUTION COUNTERS

    let passedScenarios = 0;
    let sequentialProcessed = 0;
    let concurrentFieldChecks = 0;
    let isolatedPagesVerified = 0;
    let sequentialApiRequests = 0;
    let concurrentApiRequests = 0;
    let fulfilledRequests = 0;
    let rejectedRequests = 0;
    let handledErrors = 0;
    let retryAttempts = 0;

    let sequentialApiResults = [];
    let concurrentApiResults = [];

    let sequentialDuration = 0;
    let concurrentDuration = 0;

    const processingOrder = [];


    // REUSABLE DELAY FUNCTION

    function delay(ms) {

        return new Promise(resolve => {

            setTimeout(resolve, ms);

        });

    }


    // ASY_001 - Initial application validation

    await test.step('ASY_001 - Verify initial state', async () => {

        await expect(

            page.getByRole('heading', {
                name: 'Employee Data Processing Portal'
            })

        ).toBeVisible();

        await expect(dropdown).toHaveValue('');

        await expect(processButton).toBeEnabled();

        await expect(message).toHaveText('Ready');

        await expect(historyRows).toHaveCount(0);

        await expect(page.locator('#details'))
            .toBeHidden();

        const options = dropdown.locator('option');

        await expect(options).toHaveCount(7);

        for (let i = 0; i < employees.length; i++) {

            await expect(options.nth(i + 1))
                .toHaveAttribute(
                    'value',
                    employees[i].id
                );

        }

        // Validate submission without selection.

        await processButton.click();

        await expect(message)
            .toHaveText('Select an employee');

        await expect(historyRows).toHaveCount(0);

        await resetButton.click();

        passedScenarios++;

        console.log('ASY_001 - PASS');

    });


    // REUSABLE EMPLOYEE PROCESSING FUNCTION

    async function processEmployee(employee) {

        const previousCount =
            await historyRows.count();

        await dropdown.selectOption(employee.id);

        await expect(dropdown)
            .toHaveValue(employee.id);

        await processButton.click();

        // Use assertions instead of fixed browser waits.

        await expect(historyRows)
            .toHaveCount(previousCount + 1);

        await expect(message)
            .toHaveText('Employee processed successfully');

        await expect(processButton).toBeEnabled();

        await expect(page.locator('#details'))
            .toBeVisible();

        const expectedDetails = {

            employeeId: employee.id,

            employeeName: employee.name,

            department: employee.department,

            monthlySalary: employee.salary,

            annualSalary: employee.salary * 12,

            employeeStatus: employee.active
                ? 'Active'
                : 'Inactive'

        };

        for (const [key, value] of
            Object.entries(expectedDetails)) {

            await expect(page.locator('#' + key))
                .toHaveText(String(value));

        }

        const actualRecord =
            await historyRows.last()
                .locator('td')
                .allTextContents();

        expect(actualRecord).toEqual([

            employee.id,

            employee.name,

            String(employee.salary * 12),

            employee.active
                ? 'Active'
                : 'Inactive'

        ]);

        processingOrder.push(employee.id);

        sequentialProcessed++;

        await expect(
            page.locator('#processedCount')
        ).toHaveText(String(sequentialProcessed));

        console.log(
            'Processed:', employee.id,
            '| Annual Salary:', employee.salary * 12,
            '| PASS'
        );

    }


    // ASY_002 - Sequential browser execution

    await test.step('ASY_002 - Process employees sequentially', async () => {

        for (const employee of employees) {

            console.log('Starting:', employee.id);

            await processEmployee(employee);

            console.log('Completed:', employee.id);

        }

        expect(sequentialProcessed).toBe(6);

        await expect(historyRows).toHaveCount(6);

        passedScenarios++;

        console.log(
            'Sequential Employees Processed:',
            sequentialProcessed
        );

        console.log('ASY_002 - PASS');

    });


    // ASY_003 - Verify execution order

    await test.step('ASY_003 - Verify processing order', async () => {

        expect(processingOrder).toEqual(expectedIds);

        const actualIds = [];

        for (const row of await historyRows.all()) {

            const id = await row.locator('td')
                .first()
                .innerText();

            actualIds.push(id);

        }

        expect(actualIds).toEqual(expectedIds);

        expect(new Set(actualIds).size).toBe(6);

        let annualPayroll = 0;

        for (const row of await historyRows.all()) {

            const salary = Number(

                await row.locator('td')
                    .nth(2)
                    .innerText()

            );

            expect(Number.isFinite(salary))
                .toBe(true);

            annualPayroll += salary;

        }

        expect(annualPayroll).toBe(3600000);

        console.log('Processing Order:', actualIds);

        console.log('Annual Payroll:', annualPayroll);

        passedScenarios++;

        console.log('ASY_003 - PASS');

    });


    // ASY_004 - Concurrent independent browser reads

    await test.step('ASY_004 - Concurrent browser reads', async () => {

        // These are read-only operations on stable data.

        const fields = [

            'employeeId',

            'employeeName',

            'department',

            'monthlySalary',

            'annualSalary',

            'employeeStatus'

        ];

        const actual = await Promise.all(

            fields.map(async field => {

                const value = await page
                    .locator('#' + field)
                    .innerText();

                return [field, value];

            })

        );

        const actualDetails =
            Object.fromEntries(actual);

        expect(actualDetails).toEqual({

            employeeId: 'EMP006',

            employeeName: 'Michael Johnson',

            department: 'Finance',

            monthlySalary: '70000',

            annualSalary: '840000',

            employeeStatus: 'Active'

        });

        concurrentFieldChecks = actual.length;

        expect(concurrentFieldChecks).toBe(6);

        console.log(
            'Concurrent Field Reads:',
            concurrentFieldChecks
        );

        console.log('Employee Details:', actualDetails);

        passedScenarios++;

        console.log('ASY_004 - PASS');

    });


    // ASY_005 - Concurrent operations on separate pages

    await test.step('ASY_005 - Verify isolated browser pages', async () => {

        const isolatedPages = [];

        try {

            for (let i = 0; i < 3; i++) {

                isolatedPages.push(
                    await context.newPage()
                );

            }

            const results = await Promise.all(

                isolatedPages.map(async (
                    isolatedPage,
                    index
                ) => {

                    const employee = employees[index];

                    await isolatedPage.setContent(

                        '<h1>Employee Details</h1>' +

                        '<p id="id">' +
                        employee.id +
                        '</p>' +

                        '<p id="salary">' +
                        employee.salary +
                        '</p>'

                    );

                    await expect(
                        isolatedPage.locator('#id')
                    ).toHaveText(employee.id);

                    const salary = Number(

                        await isolatedPage
                            .locator('#salary')
                            .innerText()

                    );

                    expect(salary)
                        .toBe(employee.salary);

                    return {

                        id: employee.id,

                        salary

                    };

                })

            );

            expect(results).toEqual([

                { id: 'EMP001', salary: 50000 },

                { id: 'EMP002', salary: 40000 },

                { id: 'EMP003', salary: 45000 }

            ]);

            isolatedPagesVerified = results.length;

            expect(isolatedPagesVerified).toBe(3);

            console.log(
                'Isolated Pages Verified:',
                isolatedPagesVerified
            );

        } finally {

            // Always close temporary browser pages.

            await Promise.all(

                isolatedPages.map(
                    isolatedPage => isolatedPage.close()
                )

            );

        }

        // Verify the original page remains unchanged.

        await expect(historyRows).toHaveCount(6);

        await expect(page.locator('#employeeId'))
            .toHaveText('EMP006');

        passedScenarios++;

        console.log('ASY_005 - PASS');

    });


    // SIMULATED API SETUP

    // No external API server is contacted.

    const mockApiData = {

        EMP001: {

            id: 'EMP001',
            name: 'Robert James',
            salary: 50000

        },

        EMP002: {

            id: 'EMP002',
            name: 'Sarah Wilson',
            salary: 40000

        },

        EMP003: {

            id: 'EMP003',
            name: 'David Smith',
            salary: 45000

        },

        EMP004: {

            id: 'EMP004',
            name: 'James Martin',
            salary: 60000

        }

    };

    let temporaryFailureCount = 0;

    await page.route(
        'https://employee-api.test/**',
        async route => {

            const url = new URL(
                route.request().url()
            );

            const id = url.pathname.split('/').pop();

            // Simulate asynchronous response delay.

            await delay(250);

            // Simulate temporary server unavailability.

            if (id === 'RETRY001') {

                temporaryFailureCount++;

                if (temporaryFailureCount < 3) {

                    await route.fulfill({

                        status: 503,

                        contentType: 'application/json',

                        headers: {
                            'access-control-allow-origin': '*'
                        },

                        body: JSON.stringify({

                            message: 'Service unavailable'

                        })

                    });

                    return;

                }

                await route.fulfill({

                    status: 200,

                    contentType: 'application/json',

                    headers: {
                        'access-control-allow-origin': '*'
                    },

                    body: JSON.stringify({

                        id: 'RETRY001',

                        message: 'Operation completed'

                    })

                });

                return;

            }

            const employee = mockApiData[id];

            await route.fulfill({

                status: employee ? 200 : 404,

                contentType: 'application/json',

                headers: {
                    'access-control-allow-origin': '*'
                },

                body: JSON.stringify(

                    employee ?? {

                        message: 'Employee not found'

                    }

                )

            });

        }
    );


    // REUSABLE SIMULATED API REQUEST FUNCTION

    async function fetchEmployee(id) {

        return await page.evaluate(async employeeId => {

            const response = await fetch(

                'https://employee-api.test/employees/' +
                employeeId

            );

            const data = await response.json();

            return {

                status: response.status,

                ok: response.ok,

                data

            };

        }, id);

    }


    // Reject the Promise for unsuccessful responses.

    async function fetchRequiredEmployee(id) {

        const result = await fetchEmployee(id);

        if (!result.ok) {

            throw new Error(

                id + ': HTTP ' + result.status

            );

        }

        return result.data;

    }

    const apiIds = [

        'EMP001',

        'EMP002',

        'EMP003',

        'EMP004'

    ];

    const expectedApiData = [

        {
            id: 'EMP001',
            name: 'Robert James',
            salary: 50000
        },

        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            salary: 40000
        },

        {
            id: 'EMP003',
            name: 'David Smith',
            salary: 45000
        },

        {
            id: 'EMP004',
            name: 'James Martin',
            salary: 60000
        }

    ];


    // ASY_006 - Sequential API execution

    await test.step('ASY_006 - Sequential API requests', async () => {

        const startTime = Date.now();

        for (const id of apiIds) {

            const response =
                await fetchEmployee(id);

            expect(response.status).toBe(200);

            expect(response.ok).toBe(true);

            expect(response.data.id).toBe(id);

            sequentialApiResults.push(
                response.data
            );

            sequentialApiRequests++;

            console.log(
                'Sequential API:',
                id,
                '| HTTP:',
                response.status
            );

        }

        sequentialDuration =
            Date.now() - startTime;

        expect(sequentialApiResults)
            .toEqual(expectedApiData);

        expect(sequentialApiRequests).toBe(4);

        passedScenarios++;

        console.log(
            'Sequential API Duration:',
            sequentialDuration + ' ms'
        );

        console.log('ASY_006 - PASS');

    });


    // ASY_007 - Concurrent API execution

    await test.step('ASY_007 - Concurrent API requests', async () => {

        const startTime = Date.now();

        const responses = await Promise.all(

            apiIds.map(id => fetchEmployee(id))

        );

        concurrentDuration =
            Date.now() - startTime;

        for (const response of responses) {

            expect(response.status).toBe(200);

            expect(response.ok).toBe(true);

            concurrentApiResults.push(
                response.data
            );

            concurrentApiRequests++;

            console.log(
                'Concurrent API:',
                response.data.id,
                '| HTTP:',
                response.status
            );

        }

        expect(concurrentApiResults)
            .toEqual(expectedApiData);

        expect(concurrentApiRequests).toBe(4);

        passedScenarios++;

        console.log(
            'Concurrent API Duration:',
            concurrentDuration + ' ms'
        );

        console.log('ASY_007 - PASS');

    });


    // ASY_008 - Compare execution results

    await test.step('ASY_008 - Compare asynchronous results', async () => {

        expect(sequentialApiResults)
            .toStrictEqual(concurrentApiResults);

        const actualIds = concurrentApiResults.map(

            employee => employee.id

        );

        expect(actualIds).toEqual(apiIds);

        const totalSalary = concurrentApiResults.reduce(

            (sum, employee) =>
                sum + employee.salary,

            0

        );

        expect(totalSalary).toBe(195000);

        console.log('Sequential Result Count: 4');

        console.log('Concurrent Result Count: 4');

        console.log('Result Equality: PASS');

        console.log('Result Order Preservation: PASS');

        passedScenarios++;

        console.log('ASY_008 - PASS');

    });


    // ASY_009 - Promise.all rejection

    await test.step('ASY_009 - Verify Promise.all rejection', async () => {

        const operations = [

            fetchRequiredEmployee('EMP001'),

            fetchRequiredEmployee('EMP999'),

            fetchRequiredEmployee('EMP002')

        ];

        await expect(

            Promise.all(operations)

        ).rejects.toThrow('EMP999: HTTP 404');

        // Promise.all does not cancel other requests.
        // Ensure they have all settled before proceeding.

        const settled =
            await Promise.allSettled(operations);

        expect(settled.map(
            result => result.status
        )).toEqual([

            'fulfilled',

            'rejected',

            'fulfilled'

        ]);

        passedScenarios++;

        console.log('Expected Promise.all Rejection: PASS');

        console.log('Remaining Operations Settled: PASS');

        console.log('ASY_009 - PASS');

    });


    // ASY_010 - Promise.allSettled mixed outcomes

    await test.step('ASY_010 - Verify mixed request outcomes', async () => {

        const requestIds = [

            'EMP001',

            'EMP999',

            'EMP002',

            'EMP888',

            'EMP004'

        ];

        const results = await Promise.allSettled(

            requestIds.map(

                id => fetchRequiredEmployee(id)

            )

        );

        expect(results.length).toBe(5);

        for (const [index, result] of results.entries()) {

            const id = requestIds[index];

            if (result.status === 'fulfilled') {

                fulfilledRequests++;

                expect(result.value.id).toBe(id);

                console.log(
                    id,
                    '| Fulfilled'
                );

            } else {

                rejectedRequests++;

                expect(result.reason.message)
                    .toBe(id + ': HTTP 404');

                console.log(
                    id,
                    '| Rejected:',
                    result.reason.message
                );

            }

        }

        expect(results.map(
            result => result.status
        )).toEqual([

            'fulfilled',

            'rejected',

            'fulfilled',

            'rejected',

            'fulfilled'

        ]);

        expect(fulfilledRequests).toBe(3);

        expect(rejectedRequests).toBe(2);

        passedScenarios++;

        console.log('Fulfilled Requests:', fulfilledRequests);

        console.log('Rejected Requests:', rejectedRequests);

        console.log('ASY_010 - PASS');

    });


    // ASY_011 - Expected asynchronous error handling

    await test.step('ASY_011 - Verify asynchronous error handling', async () => {

        const scenarios = [

            {
                id: 'EMP001',
                expectedError: null
            },

            {
                id: 'EMP999',
                expectedError: 'EMP999: HTTP 404'
            },

            {
                id: 'EMP002',
                expectedError: null
            },

            {
                id: 'EMP888',
                expectedError: 'EMP888: HTTP 404'
            }

        ];

        let successfulRequests = 0;

        for (const scenario of scenarios) {

            let response = null;
            let observedError = null;

            try {

                response =
                    await fetchRequiredEmployee(
                        scenario.id
                    );

            } catch (error) {

                observedError = error.message;

            }

            // Assertions are outside try...catch.
            // Unexpected assertion failures must not be hidden.

            expect(observedError)
                .toBe(scenario.expectedError);

            if (scenario.expectedError) {

                expect(response).toBeNull();

                handledErrors++;

            } else {

                expect(response.id)
                    .toBe(scenario.id);

                successfulRequests++;

            }

            console.log(
                'Employee:', scenario.id,
                '| Result: PASS'
            );

        }

        expect(successfulRequests).toBe(2);

        expect(handledErrors).toBe(2);

        passedScenarios++;

        console.log('Handled Expected Errors:', handledErrors);

        console.log('ASY_011 - PASS');

    });


    // ASY_012 - Bounded asynchronous retry

    await test.step('ASY_012 - Verify retry mechanism', async () => {

        const maximumAttempts = 5;

        const responseStatuses = [];

        let completed = false;

        while (retryAttempts < maximumAttempts) {

            retryAttempts++;

            const response =
                await fetchEmployee('RETRY001');

            responseStatuses.push(response.status);

            console.log(

                'Retry Attempt:', retryAttempts,

                '| HTTP Status:', response.status

            );

            if (response.ok) {

                expect(response.data.message)
                    .toBe('Operation completed');

                completed = true;

                break;

            }

            // Retry only the expected temporary error.

            expect(response.status).toBe(503);

            if (retryAttempts < maximumAttempts) {

                await delay(100);

            }

        }

        expect(completed).toBe(true);

        expect(retryAttempts).toBe(3);

        expect(responseStatuses).toEqual([

            503,

            503,

            200

        ]);

        expect(temporaryFailureCount).toBe(3);

        passedScenarios++;

        console.log('Operation Completed:', completed);

        console.log('Total Retry Attempts:', retryAttempts);

        console.log('ASY_012 - PASS');

    });


    // ASY_013 - Execution timing comparison

    await test.step('ASY_013 - Compare execution timing', async () => {

        const theoreticalSequential =

            apiIds.length * 250;

        const theoreticalConcurrent = 250;

        expect(theoreticalSequential).toBe(1000);

        expect(theoreticalConcurrent).toBe(250);

        expect(sequentialDuration)
            .toBeGreaterThanOrEqual(0);

        expect(concurrentDuration)
            .toBeGreaterThanOrEqual(0);

        console.log(

            'Theoretical Sequential Duration:',

            theoreticalSequential + ' ms'

        );

        console.log(

            'Theoretical Concurrent Duration:',

            theoreticalConcurrent + ' ms'

        );

        console.log(

            'Actual Sequential Duration:',

            sequentialDuration + ' ms'

        );

        console.log(

            'Actual Concurrent Duration:',

            concurrentDuration + ' ms'

        );

        console.log(

            'Measured Time Difference:',

            sequentialDuration -
            concurrentDuration + ' ms'

        );

        // Do not assert exact execution times.
        // Browser and system performance can vary.

        passedScenarios++;

        console.log('ASY_013 - PASS');

    });


    // ASY_014 - Empty asynchronous datasets

    await test.step('ASY_014 - Verify empty asynchronous inputs', async () => {

        const emptyIds = [];

        let sequentialIterations = 0;

        for (const id of emptyIds) {

            await fetchEmployee(id);

            sequentialIterations++;

        }

        const allResults = await Promise.all(

            emptyIds.map(id => fetchEmployee(id))

        );

        const settledResults =
            await Promise.allSettled(

                emptyIds.map(id => fetchEmployee(id))

            );

        expect(sequentialIterations).toBe(0);

        expect(allResults).toEqual([]);

        expect(settledResults).toEqual([]);

        passedScenarios++;

        console.log('Empty Sequential Iterations: 0');

        console.log('Empty Promise.all Results: []');

        console.log('Empty Promise.allSettled Results: []');

        console.log('ASY_014 - PASS');

    });


    // ASY_015 - Application reset

    await test.step('ASY_015 - Verify application reset', async () => {

        await resetButton.click();

        await expect(dropdown).toHaveValue('');

        await expect(processButton).toBeEnabled();

        await expect(message).toHaveText('Ready');

        await expect(historyRows).toHaveCount(0);

        await expect(page.locator('#processedCount'))
            .toHaveText('0');

        await expect(page.locator('#details'))
            .toBeHidden();

        const detailFields = [

            'employeeId',

            'employeeName',

            'department',

            'monthlySalary',

            'annualSalary',

            'employeeStatus'

        ];

        for (const field of detailFields) {

            await expect(page.locator('#' + field))
                .toHaveText('');

        }

        await expect(
            dropdown.locator('option')
        ).toHaveCount(7);

        passedScenarios++;

        console.log('Application Reset: PASS');

        console.log('ASY_015 - PASS');

    });


    // FINAL ASSERTIONS

    expect(passedScenarios).toBe(15);

    expect(sequentialProcessed).toBe(6);

    expect(concurrentFieldChecks).toBe(6);

    expect(isolatedPagesVerified).toBe(3);

    expect(sequentialApiRequests).toBe(4);

    expect(concurrentApiRequests).toBe(4);

    expect(fulfilledRequests).toBe(3);

    expect(rejectedRequests).toBe(2);

    expect(handledErrors).toBe(2);

    expect(retryAttempts).toBe(3);

    expect(processingOrder).toEqual(expectedIds);

    expect(sequentialApiResults)
        .toEqual(concurrentApiResults);


    // FINAL EXECUTION SUMMARY

    console.log('==============================');

    console.log('ASYNC LOOP PLAYWRIGHT VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Total Scenarios: 15');

    console.log('Passed Scenarios:', passedScenarios);

    console.log('Failed Scenarios:', 15 - passedScenarios);

    console.log(
        'Sequential Employees Processed:',
        sequentialProcessed
    );

    console.log(
        'Concurrent Field Checks:',
        concurrentFieldChecks
    );

    console.log(
        'Isolated Browser Pages Verified:',
        isolatedPagesVerified
    );

    console.log(
        'Sequential API Requests:',
        sequentialApiRequests
    );

    console.log(
        'Concurrent API Requests:',
        concurrentApiRequests
    );

    console.log(
        'AllSettled Fulfilled Requests:',
        fulfilledRequests
    );

    console.log(
        'AllSettled Rejected Requests:',
        rejectedRequests
    );

    console.log(
        'Handled Expected Errors:',
        handledErrors
    );

    console.log(
        'Retry Attempts:',
        retryAttempts
    );

    console.log(
        'Sequential API Duration:',
        sequentialDuration + ' ms'
    );

    console.log(
        'Concurrent API Duration:',
        concurrentDuration + ' ms'
    );

    console.log('Sequential Execution: PASS');

    console.log('Concurrent Execution: PASS');

    console.log('Execution Order Validation: PASS');

    console.log('Browser Page Isolation: PASS');

    console.log('API Result Equality: PASS');

    console.log('Promise.all Rejection: PASS');

    console.log('Promise.allSettled Validation: PASS');

    console.log('Asynchronous Error Handling: PASS');

    console.log('Bounded Retry Mechanism: PASS');

    console.log('Empty Dataset Validation: PASS');

    console.log('Application Reset: PASS');

    console.log(
        'Scenario Pass Percentage:',
        passedScenarios / 15 * 100 + '%'
    );

    console.log('==============================');

    console.log('LOOP_009 - PASSED');

    console.log('==============================');

});



// LESSON 25.10.10 - Combined Loop-Based Business Workflows

test('LOOP_010 - Verify combined loop-based employee business workflows', async ({ page }) => {

    test.setTimeout(600000);

    // APPLICATION SETUP

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Integrated Employee Management System</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f4f6f9;
                    color: #243247;
                    padding: 25px;
                }

                .container {
                    max-width: 1100px;
                    margin: auto;
                    background: white;
                    padding: 25px;
                    border-radius: 10px;
                }

                h1, h2 {
                    color: #17365d;
                }

                section {
                    border: 1px solid #dce2e9;
                    padding: 15px;
                    margin: 15px 0;
                    border-radius: 6px;
                }

                input, select, button {
                    padding: 10px;
                    margin: 5px;
                    border: 1px solid #b9c5d3;
                    border-radius: 5px;
                }

                button {
                    background: #245a91;
                    color: white;
                    cursor: pointer;
                }

                button:disabled {
                    background: #ddd;
                    color: #777;
                    cursor: not-allowed;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 15px 0;
                }

                th {
                    background: #17365d;
                    color: white;
                    text-align: left;
                }

                th, td {
                    padding: 10px;
                    border-bottom: 1px solid #ddd;
                }

                .summary {
                    background: #eef3f9;
                    padding: 15px;
                    display: flex;
                    gap: 20px;
                    flex-wrap: wrap;
                }

                .success {
                    color: green;
                    font-weight: bold;
                }

                .error {
                    color: #b42318;
                    font-weight: bold;
                }
            </style>
        </head>

        <body>
            <div class="container">

                <h1>Integrated Employee Management System</h1>

                <div class="summary">
                    <span>Total:
                        <strong id="totalEmployees">0</strong>
                    </span>

                    <span>Active:
                        <strong id="activeEmployees">0</strong>
                    </span>

                    <span>Inactive:
                        <strong id="inactiveEmployees">0</strong>
                    </span>

                    <span>Payroll:
                        <strong id="totalPayroll">0</strong>
                    </span>

                    <span>Leave Balance:
                        <strong id="totalLeave">0</strong>
                    </span>
                </div>

                <section>
                    <h2>Employee Registration</h2>

                    <label for="employeeId">Employee ID</label>
                    <input id="employeeId">

                    <label for="employeeName">Employee Name</label>
                    <input id="employeeName">

                    <label for="department">Department</label>
                    <select id="department">
                        <option value="HR">HR</option>
                        <option value="QA">QA</option>
                        <option value="Development">Development</option>
                        <option value="Finance">Finance</option>
                    </select>

                    <label for="salary">Salary</label>
                    <input id="salary" type="number">

                    <label for="leaveBalance">Leave Balance</label>
                    <input id="leaveBalance" type="number">

                    <label>
                        <input id="active" type="checkbox" checked>
                        Active Employee
                    </label>

                    <button id="register">Register Employee</button>
                </section>

                <section>
                    <h2>Employee Operations</h2>

                    <label for="selectedEmployee">Select Employee</label>
                    <select id="selectedEmployee"></select>

                    <label for="operation">Operation</label>
                    <select id="operation">
                        <option value="increment">Salary Increment</option>
                        <option value="leave">Approve Leave</option>
                        <option value="activate">Activate</option>
                        <option value="deactivate">Deactivate</option>
                    </select>

                    <label for="amount">Amount</label>
                    <input id="amount" type="number">

                    <button id="execute">Execute Operation</button>
                </section>

                <p id="message" role="status">Ready</p>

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
                        <tbody id="employeeRows"></tbody>
                    </table>

                    <button id="previous">Previous</button>

                    <strong id="pageIndicator"></strong>

                    <button id="next">Next</button>
                </section>

                <section>
                    <h2>Role Permissions</h2>

                    <label for="role">User Role</label>
                    <select id="role">
                        <option value="Admin">Admin</option>
                        <option value="HR">HR</option>
                        <option value="Employee">Employee</option>
                    </select>

                    <table id="permissionTable">
                        <thead>
                            <tr>
                                <th>Module</th>
                                <th>Access</th>
                            </tr>
                        </thead>
                        <tbody id="permissionRows"></tbody>
                    </table>
                </section>

                <section>
                    <h2>Transaction History</h2>

                    <table>
                        <thead>
                            <tr>
                                <th>Operation</th>
                                <th>Employee ID</th>
                                <th>Result</th>
                                <th>Message</th>
                            </tr>
                        </thead>
                        <tbody id="historyRows"></tbody>
                    </table>
                </section>

                <button id="reset">Reset Application</button>

            </div>

            <script>

                const initialEmployees = [
                    {
                        id: 'EMP001',
                        name: 'Robert James',
                        department: 'Development',
                        salary: 50000,
                        leave: 12,
                        active: true
                    },
                    {
                        id: 'EMP002',
                        name: 'Sarah Wilson',
                        department: 'QA',
                        salary: 40000,
                        leave: 10,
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
                        department: 'Finance',
                        salary: 60000,
                        leave: 15,
                        active: true
                    },
                    {
                        id: 'EMP005',
                        name: 'Emily Brown',
                        department: 'QA',
                        salary: 35000,
                        leave: 5,
                        active: true
                    },
                    {
                        id: 'EMP006',
                        name: 'Michael Johnson',
                        department: 'Development',
                        salary: 70000,
                        leave: 20,
                        active: true
                    }
                ];

                const modules = [
                    'Dashboard',
                    'Registration',
                    'Payroll',
                    'Leave Management'
                ];

                const permissions = {
                    Admin: modules,
                    HR: [
                        'Dashboard',
                        'Registration',
                        'Leave Management'
                    ],
                    Employee: [
                        'Dashboard',
                        'Leave Management'
                    ]
                };

                let employees = initialEmployees.map(
                    employee => ({ ...employee })
                );

                let currentPage = 1;

                const pageSize = 3;

                const get = id => document.getElementById(id);

                function setText(id, value) {
                    get(id).textContent = value;
                }

                function appendRow(container, values) {

                    const row = document.createElement('tr');

                    for (const value of values) {
                        const cell = document.createElement('td');
                        cell.textContent = value;
                        row.appendChild(cell);
                    }

                    get(container).appendChild(row);
                }

                function recordTransaction(
                    operation,
                    id,
                    success,
                    message
                ) {

                    setText('message', message);

                    get('message').className =
                        success ? 'success' : 'error';

                    appendRow('historyRows', [
                        operation,
                        id,
                        success ? 'Success' : 'Rejected',
                        message
                    ]);
                }

                function renderSummary() {

                    let payroll = 0;
                    let totalLeave = 0;
                    let activeCount = 0;

                    for (const employee of employees) {
                        payroll += employee.salary;
                        totalLeave += employee.leave;

                        if (employee.active) {
                            activeCount++;
                        }
                    }

                    setText('totalEmployees', employees.length);
                    setText('activeEmployees', activeCount);

                    setText(
                        'inactiveEmployees',
                        employees.length - activeCount
                    );

                    setText('totalPayroll', payroll);
                    setText('totalLeave', totalLeave);
                }

                function renderEmployees() {

                    const totalPages = Math.ceil(
                        employees.length / pageSize
                    );

                    currentPage = Math.max(
                        1,
                        Math.min(currentPage, totalPages)
                    );

                    const start =
                        (currentPage - 1) * pageSize;

                    const records = employees.slice(
                        start,
                        start + pageSize
                    );

                    get('employeeRows').replaceChildren();

                    for (const employee of records) {

                        appendRow('employeeRows', [
                            employee.id,
                            employee.name,
                            employee.department,
                            employee.salary,
                            employee.leave,
                            employee.active
                                ? 'Active'
                                : 'Inactive'
                        ]);
                    }

                    setText(
                        'pageIndicator',
                        'Page ' + currentPage +
                        ' of ' + totalPages
                    );

                    get('previous').disabled =
                        currentPage === 1;

                    get('next').disabled =
                        currentPage === totalPages;

                    renderSummary();
                }

                function renderEmployeeOptions() {

                    const dropdown = get('selectedEmployee');
                    const previousValue = dropdown.value;

                    dropdown.replaceChildren();

                    for (const employee of employees) {

                        const option =
                            document.createElement('option');

                        option.value = employee.id;
                        option.textContent =
                            employee.id + ' - ' + employee.name;

                        dropdown.appendChild(option);
                    }

                    if (
                        employees.some(
                            employee =>
                                employee.id === previousValue
                        )
                    ) {
                        dropdown.value = previousValue;
                    }
                }

                function renderPermissions() {

                    const role = get('role').value;

                    get('permissionRows').replaceChildren();

                    for (const module of modules) {

                        appendRow('permissionRows', [
                            module,
                            permissions[role].includes(module)
                                ? 'Granted'
                                : 'Restricted'
                        ]);
                    }
                }

                // Employee registration

                get('register').addEventListener('click', () => {

                    const id = get('employeeId').value.trim();

                    const name =
                        get('employeeName').value.trim();

                    const salaryText = get('salary').value;

                    const leaveText = get('leaveBalance').value;

                    const salary = Number(salaryText);

                    const leave = Number(leaveText);

                    let error = '';

                    if (!/^EMP[0-9]{3}$/.test(id)) {

                        error = 'Invalid employee ID';

                    } else if (
                        employees.some(e => e.id === id)
                    ) {

                        error = 'Duplicate employee ID';

                    } else if (!name) {

                        error = 'Employee name is required';

                    } else if (
                        salaryText === '' ||
                        !Number.isFinite(salary) ||
                        salary <= 0
                    ) {

                        error = 'Invalid salary';

                    } else if (
                        leaveText === '' ||
                        !Number.isInteger(leave) ||
                        leave < 0
                    ) {

                        error = 'Invalid leave balance';
                    }

                    if (error) {

                        recordTransaction(
                            'register',
                            id,
                            false,
                            error
                        );

                        return;
                    }

                    employees.push({
                        id,
                        name,
                        department: get('department').value,
                        salary,
                        leave,
                        active: get('active').checked
                    });

                    currentPage = Math.ceil(
                        employees.length / pageSize
                    );

                    renderEmployees();
                    renderEmployeeOptions();

                    recordTransaction(
                        'register',
                        id,
                        true,
                        'Employee registered'
                    );
                });

                // Employee business operations

                get('execute').addEventListener('click', () => {

                    const id = get('selectedEmployee').value;

                    const operation = get('operation').value;

                    const amount = Number(get('amount').value);

                    const employee = employees.find(
                        record => record.id === id
                    );

                    let error = '';
                    let message = '';

                    if (!employee) {

                        error = 'Employee not found';

                    } else if (operation === 'increment') {

                        if (!employee.active) {

                            error = 'Employee is inactive';

                        } else if (
                            !Number.isFinite(amount) ||
                            amount <= 0 ||
                            amount > 30
                        ) {

                            error = 'Invalid increment percentage';

                        } else {

                            employee.salary = Math.round(
                                employee.salary *
                                (1 + amount / 100)
                            );

                            message = 'Salary updated';
                        }

                    } else if (operation === 'leave') {

                        if (!employee.active) {

                            error = 'Employee is inactive';

                        } else if (
                            !Number.isInteger(amount) ||
                            amount <= 0
                        ) {

                            error = 'Invalid leave days';

                        } else if (amount > employee.leave) {

                            error = 'Insufficient leave balance';

                        } else {

                            employee.leave -= amount;

                            message = 'Leave approved';
                        }

                    } else if (operation === 'activate') {

                        if (employee.active) {

                            error = 'Employee already active';

                        } else {

                            employee.active = true;

                            message = 'Employee activated';
                        }

                    } else if (operation === 'deactivate') {

                        if (!employee.active) {

                            error = 'Employee already inactive';

                        } else {

                            employee.active = false;

                            message = 'Employee deactivated';
                        }
                    }

                    if (error) {

                        recordTransaction(
                            operation,
                            id,
                            false,
                            error
                        );

                        return;
                    }

                    renderEmployees();

                    recordTransaction(
                        operation,
                        id,
                        true,
                        message
                    );
                });

                // Pagination

                get('next').addEventListener('click', () => {
                    if (
                        currentPage <
                        Math.ceil(employees.length / pageSize)
                    ) {
                        currentPage++;
                        renderEmployees();
                    }
                });

                get('previous').addEventListener('click', () => {
                    if (currentPage > 1) {
                        currentPage--;
                        renderEmployees();
                    }
                });

                get('role').addEventListener(
                    'change',
                    renderPermissions
                );

                // Complete application reset

                get('reset').addEventListener('click', () => {

                    employees = initialEmployees.map(
                        employee => ({ ...employee })
                    );

                    currentPage = 1;

                    for (const id of [
                        'employeeId',
                        'employeeName',
                        'salary',
                        'leaveBalance',
                        'amount'
                    ]) {
                        get(id).value = '';
                    }

                    get('active').checked = true;
                    get('department').value = 'HR';
                    get('operation').value = 'increment';
                    get('role').value = 'Admin';

                    get('historyRows').replaceChildren();

                    setText('message', 'Ready');

                    get('message').className = '';

                    renderEmployees();
                    renderEmployeeOptions();

                    get('selectedEmployee').value = 'EMP001';

                    renderPermissions();
                });

                renderEmployees();
                renderEmployeeOptions();
                renderPermissions();

            </script>
        </body>
        </html>
    `);

    // INDEPENDENT EXPECTED DATA

    const initialRecords = [
        {
            id: 'EMP001',
            name: 'Robert James',
            department: 'Development',
            salary: 50000,
            leave: 12,
            active: true
        },
        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            department: 'QA',
            salary: 40000,
            leave: 10,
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
            department: 'Finance',
            salary: 60000,
            leave: 15,
            active: true
        },
        {
            id: 'EMP005',
            name: 'Emily Brown',
            department: 'QA',
            salary: 35000,
            leave: 5,
            active: true
        },
        {
            id: 'EMP006',
            name: 'Michael Johnson',
            department: 'Development',
            salary: 70000,
            leave: 20,
            active: true
        }
    ];

    const expectedRecords = initialRecords.map(
        employee => ({ ...employee })
    );

    // LOCATORS

    const rows = page.locator('#employeeRows tr');

    const next = page.locator('#next');

    const previous = page.locator('#previous');

    const indicator = page.locator('#pageIndicator');

    const message = page.locator('#message');

    const historyRows = page.locator('#historyRows tr');

    // EXECUTION COUNTERS

    let passedScenarios = 0;
    let tableCellChecks = 0;
    let dynamicFieldChecks = 0;
    let permissionChecks = 0;
    let grantedPermissions = 0;
    let restrictedPermissions = 0;
    let successfulTransactions = 0;
    let rejectedTransactions = 0;

    const expectedHistory = [];

    // REUSABLE HELPER: Read table row

    async function readEmployee(row) {

        const cells = row.locator('td');

        await expect(cells).toHaveCount(6);

        const values = await cells.allTextContents();

        expect(['Active', 'Inactive'])
            .toContain(values[5]);

        expect(Number.isFinite(Number(values[3])))
            .toBe(true);

        expect(Number.isInteger(Number(values[4])))
            .toBe(true);

        return {
            id: values[0],
            name: values[1],
            department: values[2],
            salary: Number(values[3]),
            leave: Number(values[4]),
            active: values[5] === 'Active'
        };
    }

    // REUSABLE HELPER: Return to page 1

    async function goToFirstPage() {

        let clicks = 0;

        while (
            await previous.isEnabled() &&
            clicks < 20
        ) {
            await previous.click();
            clicks++;
        }

        await expect(previous).toBeDisabled();

        expect(clicks).toBeLessThan(20);
    }

    // REUSABLE HELPER: Collect all employee records

    async function collectEmployees() {

        await goToFirstPage();

        const records = [];

        let pages = 0;

        let hasNext;

        do {

            pages++;

            for (const row of await rows.all()) {

                records.push(
                    await readEmployee(row)
                );
            }

            hasNext = await next.isEnabled();

            if (hasNext && pages < 20) {

                await next.click();
            }

        } while (hasNext && pages < 20);

        expect(hasNext).toBe(false);

        expect(pages).toBeLessThan(20);

        return { records, pages };
    }

    // REUSABLE HELPER: Verify summary

    async function verifySummary(records) {

        const summary = {

            totalEmployees: records.length,

            activeEmployees: records.filter(
                employee => employee.active
            ).length,

            inactiveEmployees: records.filter(
                employee => !employee.active
            ).length,

            totalPayroll: records.reduce(
                (sum, employee) => sum + employee.salary,
                0
            ),

            totalLeave: records.reduce(
                (sum, employee) => sum + employee.leave,
                0
            )
        };

        for (const field in summary) {

            if (Object.hasOwn(summary, field)) {

                await expect(
                    page.locator('#' + field)
                ).toHaveText(String(summary[field]));
            }
        }

        return summary;
    }

    // REUSABLE HELPER: Record expected transaction

    async function verifyTransaction(
        operation,
        id,
        success,
        expectedMessage
    ) {

        await expect(message).toHaveText(expectedMessage);

        await expect(message).toHaveClass(
            success ? 'success' : 'error'
        );

        const transaction = [
            operation,
            id,
            success ? 'Success' : 'Rejected',
            expectedMessage
        ];

        expectedHistory.push(transaction);

        await expect(historyRows)
            .toHaveCount(expectedHistory.length);

        expect(
            await historyRows.last()
                .locator('td')
                .allTextContents()
        ).toEqual(transaction);

        if (success) {
            successfulTransactions++;
        } else {
            rejectedTransactions++;
        }
    }

    // REUSABLE HELPER: Dynamic registration

    async function registerEmployee(
        data,
        success,
        expectedMessage
    ) {

        for (const field in data) {

            if (!Object.hasOwn(data, field)) {
                continue;
            }

            const locator = page.locator('#' + field);

            const value = data[field];

            if (typeof value === 'boolean') {

                await locator.setChecked(value);

                expect(await locator.isChecked())
                    .toBe(value);

            } else if (field === 'department') {

                await locator.selectOption(value);

                await expect(locator).toHaveValue(value);

            } else {

                await locator.fill(String(value));

                await expect(locator)
                    .toHaveValue(String(value));
            }

            dynamicFieldChecks++;
        }

        await page.locator('#register').click();

        await verifyTransaction(
            'register',
            data.employeeId,
            success,
            expectedMessage
        );
    }

    // REUSABLE HELPER: Execute employee operation

    async function executeOperation(scenario) {

        await page.locator('#selectedEmployee')
            .selectOption(scenario.id);

        await page.locator('#operation')
            .selectOption(scenario.operation);

        await page.locator('#amount')
            .fill(String(scenario.amount ?? ''));

        await page.locator('#execute').click();

        await verifyTransaction(
            scenario.operation,
            scenario.id,
            scenario.success,
            scenario.message
        );

        // Maintain independent expected application state.

        if (scenario.success) {

            const employee = expectedRecords.find(
                record => record.id === scenario.id
            );

            Object.assign(employee, scenario.changes);
        }

        // Check complete data integrity after each operation.

        const actual = await collectEmployees();

        expect(actual.records)
            .toStrictEqual(expectedRecords);

        await verifySummary(expectedRecords);
    }

    // CMB_001 - Initial state

    await test.step('CMB_001 - Initial application state', async () => {

        await expect(
            page.getByRole('heading', {
                name: 'Integrated Employee Management System'
            })
        ).toBeVisible();

        await expect(indicator).toHaveText('Page 1 of 2');

        await expect(rows).toHaveCount(3);

        await expect(previous).toBeDisabled();

        await expect(next).toBeEnabled();

        await expect(historyRows).toHaveCount(0);

        const summary = await verifySummary(initialRecords);

        expect(summary).toEqual({
            totalEmployees: 6,
            activeEmployees: 5,
            inactiveEmployees: 1,
            totalPayroll: 300000,
            totalLeave: 70
        });

        passedScenarios++;

        console.log('CMB_001 - PASS');
    });

    // CMB_002 - Nested for loops

    await test.step('CMB_002 - Validate table cells', async () => {

        const expectedHeaders = [
            'ID', 'Name', 'Department',
            'Salary', 'Leave', 'Status'
        ];

        const headers = page.locator(
            '#employeeTable thead th'
        );

        await expect(headers).toHaveText(expectedHeaders);

        for (let r = 0; r < 3; r++) {

            const employee = initialRecords[r];

            const expectedValues = [
                employee.id,
                employee.name,
                employee.department,
                String(employee.salary),
                String(employee.leave),
                employee.active ? 'Active' : 'Inactive'
            ];

            const cells = rows.nth(r).locator('td');

            for (let c = 0; c < 6; c++) {

                await expect(cells.nth(c))
                    .toHaveText(expectedValues[c]);

                tableCellChecks++;
            }
        }

        expect(tableCellChecks).toBe(18);

        passedScenarios++;

        console.log('CMB_002 - PASS');
    });

    // CMB_003 - While pagination

    await test.step('CMB_003 - Verify while pagination', async () => {

        await goToFirstPage();

        const collected = [];

        let pages = 0;

        let hasPage = true;

        while (hasPage && pages < 20) {

            pages++;

            for (const row of await rows.all()) {

                collected.push(await readEmployee(row));
            }

            hasPage = await next.isEnabled();

            if (hasPage && pages < 20) {

                await next.click();
            }
        }

        expect(hasPage).toBe(false);

        expect(pages).toBe(2);

        expect(collected).toStrictEqual(initialRecords);

        passedScenarios++;

        console.log('While Pages:', pages);

        console.log('CMB_003 - PASS');
    });

    // CMB_004 - Do-while pagination

    await test.step('CMB_004 - Verify do-while pagination', async () => {

        const result = await collectEmployees();

        expect(result.pages).toBe(2);

        expect(result.records).toStrictEqual(initialRecords);

        passedScenarios++;

        console.log('Do-While Pages:', result.pages);

        console.log('CMB_004 - PASS');
    });

    // CMB_005 to CMB_008 - Data-driven registration

    const validRegistration = {
        employeeId: 'EMP007',
        employeeName: 'Sophia Miller',
        department: 'HR',
        salary: '55000',
        leaveBalance: '10',
        active: true
    };

    const registrationScenarios = [
        {
            id: 'CMB_005',
            data: validRegistration,
            success: true,
            message: 'Employee registered'
        },
        {
            id: 'CMB_006',
            data: {
                ...validRegistration
            },
            success: false,
            message: 'Duplicate employee ID'
        },
        {
            id: 'CMB_007',
            data: {
                ...validRegistration,
                employeeId: 'EMP008',
                employeeName: ''
            },
            success: false,
            message: 'Employee name is required'
        },
        {
            id: 'CMB_008',
            data: {
                ...validRegistration,
                employeeId: 'EMP008',
                salary: '-5000'
            },
            success: false,
            message: 'Invalid salary'
        }
    ];

    for (const scenario of registrationScenarios) {

        await test.step(scenario.id, async () => {

            await registerEmployee(
                scenario.data,
                scenario.success,
                scenario.message
            );

            if (scenario.success) {

                expectedRecords.push({
                    id: 'EMP007',
                    name: 'Sophia Miller',
                    department: 'HR',
                    salary: 55000,
                    leave: 10,
                    active: true
                });
            }

            const actual = await collectEmployees();

            expect(actual.records)
                .toStrictEqual(expectedRecords);

            expect(actual.pages).toBe(3);

            await verifySummary(expectedRecords);

            passedScenarios++;

            console.log(scenario.id + ' - PASS');
        });
    }

    // REUSABLE HELPER: Search using break

    async function searchEmployee(targetId) {

        await goToFirstPage();

        let found = null;

        let inspected = 0;

        let pages = 0;

        while (pages < 20) {

            pages++;

            for (const row of await rows.all()) {

                inspected++;

                const id = await row.locator('td')
                    .first()
                    .innerText();

                if (id === targetId) {

                    found = await readEmployee(row);

                    break;
                }
            }

            if (found !== null) {
                break;
            }

            if (!(await next.isEnabled())) {
                break;
            }

            if (pages >= 20) {
                throw new Error('Search safety limit reached');
            }

            await next.click();
        }

        return { found, inspected, pages };
    }

    // CMB_009 - Successful search

    await test.step('CMB_009 - Find employee using break', async () => {

        const result = await searchEmployee('EMP004');

        expect(result.found).toStrictEqual(
            expectedRecords[3]
        );

        expect(result.inspected).toBe(4);

        expect(result.pages).toBe(2);

        console.log('Employee Found: EMP004');
        console.log('Records Inspected:', result.inspected);

        passedScenarios++;

        console.log('CMB_009 - PASS');
    });

    // CMB_010 - Missing employee

    await test.step('CMB_010 - Search missing employee', async () => {

        const result = await searchEmployee('EMP999');

        expect(result.found).toBeNull();

        expect(result.inspected).toBe(7);

        expect(result.pages).toBe(3);

        await expect(next).toBeDisabled();

        passedScenarios++;

        console.log('Missing Employee Detection: PASS');
        console.log('CMB_010 - PASS');
    });

    // CMB_011 - Continue and payroll aggregation

    await test.step('CMB_011 - Calculate active payroll', async () => {

        const { records } = await collectEmployees();

        let activePayroll = 0;

        const skippedIds = [];

        let activeCount = 0;

        for (const employee of records) {

            if (!employee.active) {

                skippedIds.push(employee.id);

                continue;
            }

            activePayroll += employee.salary;

            activeCount++;
        }

        expect(skippedIds).toEqual(['EMP003']);

        expect(activeCount).toBe(6);

        expect(activePayroll).toBe(310000);

        console.log('Active Payroll:', activePayroll);
        console.log('Skipped Employees:', skippedIds);

        passedScenarios++;

        console.log('CMB_011 - PASS');
    });

    // CMB_012 - Salary revision workflows

    await test.step('CMB_012 - Verify salary revisions', async () => {

        const scenarios = [
            {
                id: 'EMP001',
                operation: 'increment',
                amount: 10,
                success: true,
                message: 'Salary updated',
                changes: { salary: 55000 }
            },
            {
                id: 'EMP002',
                operation: 'increment',
                amount: 0,
                success: false,
                message: 'Invalid increment percentage'
            },
            {
                id: 'EMP004',
                operation: 'increment',
                amount: 31,
                success: false,
                message: 'Invalid increment percentage'
            },
            {
                id: 'EMP003',
                operation: 'increment',
                amount: 10,
                success: false,
                message: 'Employee is inactive'
            },
            {
                id: 'EMP007',
                operation: 'increment',
                amount: 20,
                success: true,
                message: 'Salary updated',
                changes: { salary: 66000 }
            }
        ];

        for (const scenario of scenarios) {

            await executeOperation(scenario);
        }

        await expect(page.locator('#totalPayroll'))
            .toHaveText('371000');

        passedScenarios++;

        console.log('Salary Revision Scenarios: 5');
        console.log('CMB_012 - PASS');
    });

    // CMB_013 - Leave management workflows

    await test.step('CMB_013 - Verify leave requests', async () => {

        const scenarios = [
            {
                id: 'EMP001',
                operation: 'leave',
                amount: 3,
                success: true,
                message: 'Leave approved',
                changes: { leave: 9 }
            },
            {
                id: 'EMP002',
                operation: 'leave',
                amount: 11,
                success: false,
                message: 'Insufficient leave balance'
            },
            {
                id: 'EMP003',
                operation: 'leave',
                amount: 2,
                success: false,
                message: 'Employee is inactive'
            },
            {
                id: 'EMP005',
                operation: 'leave',
                amount: 0,
                success: false,
                message: 'Invalid leave days'
            },
            {
                id: 'EMP006',
                operation: 'leave',
                amount: 2.5,
                success: false,
                message: 'Invalid leave days'
            },
            {
                id: 'EMP005',
                operation: 'leave',
                amount: 5,
                success: true,
                message: 'Leave approved',
                changes: { leave: 0 }
            }
        ];

        for (const scenario of scenarios) {

            await executeOperation(scenario);
        }

        await expect(page.locator('#totalLeave'))
            .toHaveText('72');

        passedScenarios++;

        console.log('Leave Request Scenarios: 6');
        console.log('CMB_013 - PASS');
    });

    // CMB_014 - Activation and deactivation

    await test.step('CMB_014 - Verify employee status workflows', async () => {

        const scenarios = [
            {
                id: 'EMP003',
                operation: 'activate',
                success: true,
                message: 'Employee activated',
                changes: { active: true }
            },
            {
                id: 'EMP003',
                operation: 'activate',
                success: false,
                message: 'Employee already active'
            },
            {
                id: 'EMP002',
                operation: 'deactivate',
                success: true,
                message: 'Employee deactivated',
                changes: { active: false }
            },
            {
                id: 'EMP002',
                operation: 'deactivate',
                success: false,
                message: 'Employee already inactive'
            },
            {
                id: 'EMP003',
                operation: 'leave',
                amount: 2,
                success: true,
                message: 'Leave approved',
                changes: { leave: 6 }
            },
            {
                id: 'EMP002',
                operation: 'increment',
                amount: 10,
                success: false,
                message: 'Employee is inactive'
            }
        ];

        for (const scenario of scenarios) {

            await executeOperation(scenario);
        }

        await expect(page.locator('#activeEmployees'))
            .toHaveText('6');

        await expect(page.locator('#inactiveEmployees'))
            .toHaveText('1');

        passedScenarios++;

        console.log('Status Workflow Scenarios: 6');
        console.log('CMB_014 - PASS');
    });

    // CMB_015 - Nested role permission loops

    await test.step('CMB_015 - Verify permission matrix', async () => {

        const modules = [
            'Dashboard',
            'Registration',
            'Payroll',
            'Leave Management'
        ];

        const expectedMatrix = {
            Admin: [true, true, true, true],
            HR: [true, true, false, true],
            Employee: [true, false, false, true]
        };

        for (const role in expectedMatrix) {

            if (!Object.hasOwn(expectedMatrix, role)) {
                continue;
            }

            await page.locator('#role').selectOption(role);

            const permissionRows =
                page.locator('#permissionRows tr');

            await expect(permissionRows).toHaveCount(4);

            for (let i = 0; i < modules.length; i++) {

                const cells = permissionRows.nth(i)
                    .locator('td');

                await expect(cells.nth(0))
                    .toHaveText(modules[i]);

                const allowed = expectedMatrix[role][i];

                await expect(cells.nth(1)).toHaveText(
                    allowed ? 'Granted' : 'Restricted'
                );

                if (allowed) {
                    grantedPermissions++;
                } else {
                    restrictedPermissions++;
                }

                permissionChecks++;
            }
        }

        expect(permissionChecks).toBe(12);

        expect(grantedPermissions).toBe(9);

        expect(restrictedPermissions).toBe(3);

        passedScenarios++;

        console.log('Permission Checks:', permissionChecks);
        console.log('CMB_015 - PASS');
    });

    // CMB_016 - Concurrent summary validation

    await test.step('CMB_016 - Reconcile final dashboard', async () => {

        const { records, pages } = await collectEmployees();

        expect(records).toStrictEqual(expectedRecords);

        expect(pages).toBe(3);

        const fields = [
            'totalEmployees',
            'activeEmployees',
            'inactiveEmployees',
            'totalPayroll',
            'totalLeave'
        ];

        const pairs = await Promise.all(

            fields.map(async field => {

                const value = await page
                    .locator('#' + field)
                    .innerText();

                return [field, Number(value)];
            })
        );

        const actualSummary = Object.fromEntries(pairs);

        expect(actualSummary).toEqual({
            totalEmployees: 7,
            activeEmployees: 6,
            inactiveEmployees: 1,
            totalPayroll: 371000,
            totalLeave: 70
        });

        const uniqueIds = new Set(
            records.map(employee => employee.id)
        );

        expect(uniqueIds.size).toBe(7);

        const activePayroll = records
            .filter(employee => employee.active)
            .reduce(
                (sum, employee) => sum + employee.salary,
                0
            );

        expect(activePayroll).toBe(331000);

        expect(records.filter(
            employee => employee.leave === 0
        ).map(employee => employee.id))
            .toEqual(['EMP005']);

        console.log('Final Dashboard:', actualSummary);

        console.log('Final Active Payroll:', activePayroll);

        passedScenarios++;

        console.log('CMB_016 - PASS');
    });

    // CMB_017 - Complete transaction history

    await test.step('CMB_017 - Verify transaction history', async () => {

        const actualHistory = [];

        for (const row of await historyRows.all()) {

            const cells = row.locator('td');

            await expect(cells).toHaveCount(4);

            actualHistory.push(
                await cells.allTextContents()
            );
        }

        expect(actualHistory).toEqual(expectedHistory);

        expect(actualHistory.length).toBe(21);

        expect(successfulTransactions).toBe(8);

        expect(rejectedTransactions).toBe(13);

        expect(
            successfulTransactions + rejectedTransactions
        ).toBe(21);

        console.log(
            'Successful Transactions:',
            successfulTransactions
        );

        console.log(
            'Rejected Transactions:',
            rejectedTransactions
        );

        passedScenarios++;

        console.log('CMB_017 - PASS');
    });

    // CMB_018 - Complete application reset

    await test.step('CMB_018 - Verify complete reset', async () => {

        await page.locator('#reset').click();

        await expect(message).toHaveText('Ready');

        await expect(historyRows).toHaveCount(0);

        await expect(indicator).toHaveText('Page 1 of 2');

        await expect(page.locator('#role'))
            .toHaveValue('Admin');

        await expect(page.locator('#selectedEmployee'))
            .toHaveValue('EMP001');

        await expect(page.locator('#operation'))
            .toHaveValue('increment');

        await expect(page.locator('#active'))
            .toBeChecked();

        for (const field of [
            'employeeId',
            'employeeName',
            'salary',
            'leaveBalance',
            'amount'
        ]) {

            await expect(page.locator('#' + field))
                .toHaveValue('');
        }

        const restored = await collectEmployees();

        expect(restored.records)
            .toStrictEqual(initialRecords);

        await verifySummary(initialRecords);

        await goToFirstPage();

        await expect(indicator)
            .toHaveText('Page 1 of 2');

        passedScenarios++;

        console.log('Application Reset: PASS');

        console.log('CMB_018 - PASS');
    });

    // FINAL ASSERTIONS

    expect(passedScenarios).toBe(18);

    expect(tableCellChecks).toBe(18);

    expect(dynamicFieldChecks).toBe(24);

    expect(permissionChecks).toBe(12);

    expect(grantedPermissions).toBe(9);

    expect(restrictedPermissions).toBe(3);

    expect(successfulTransactions).toBe(8);

    expect(rejectedTransactions).toBe(13);

    expect(expectedHistory.length).toBe(21);

    // FINAL EXECUTION SUMMARY

    console.log('==============================');
    console.log('COMBINED LOOP PLAYWRIGHT VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios: 18');
    console.log('Passed Scenarios:', passedScenarios);
    console.log('Failed Scenarios:', 18 - passedScenarios);

    console.log('Initial Employee Records: 6');
    console.log('Final Records Before Reset: 7');

    console.log('Initial Table Cells Verified:', tableCellChecks);

    console.log('Dynamic Form Fields Verified:', dynamicFieldChecks);

    console.log('Registration Transactions: 4');
    console.log('Salary Revision Transactions: 5');
    console.log('Leave Request Transactions: 6');
    console.log('Combined Status Workflow Transactions: 6');

    console.log('Total Transactions:', expectedHistory.length);

    console.log('Successful Transactions:', successfulTransactions);

    console.log('Rejected Transactions:', rejectedTransactions);

    console.log('Final Active Employees: 6');
    console.log('Final Inactive Employees: 1');
    console.log('Final Payroll: 371000');
    console.log('Final Active Payroll: 331000');
    console.log('Final Leave Balance: 70');

    console.log('Permission Checks:', permissionChecks);
    console.log('Granted Permissions:', grantedPermissions);
    console.log('Restricted Permissions:', restrictedPermissions);

    console.log('For Loop Validation: PASS');
    console.log('While Loop Validation: PASS');
    console.log('Do-While Loop Validation: PASS');
    console.log('For Of Validation: PASS');
    console.log('For In Validation: PASS');
    console.log('Nested Loop Validation: PASS');
    console.log('Break Validation: PASS');
    console.log('Continue Validation: PASS');
    console.log('Array and Object Validation: PASS');
    console.log('Asynchronous Execution: PASS');
    console.log('Transaction History: PASS');
    console.log('Application Reset: PASS');

    console.log('Scenario Pass Percentage: 100%');

    console.log('==============================');
    console.log('LOOP_010 - PASSED');
    console.log('==============================');

});
