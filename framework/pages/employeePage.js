
// ==========================================
// EMPLOYEE PAGE UTILITIES
// ==========================================

const { expect } = require('@playwright/test');

const {

    verifyText,

    verifyVisible,

    verifyValues

} = require('../utils/assertions');


// ==========================================
// PAGE FACTORY
// ==========================================

function createEmployeePage(page) {

    const selectors = {

        id: '#employeeId',

        name: '#employeeName',

        department: '#department',

        salary: '#salary',

        leave: '#leave',

        active: '#active',

        selectedEmployee: '#selectedEmployee',

        increment: '#increment',

        requestedLeave: '#requestedLeave',

        registerButton: '#registerButton',

        reviseButton: '#reviseButton',

        leaveButton: '#leaveButton',

        activateButton: '#activateButton',

        deactivateButton: '#deactivateButton',

        resetButton: '#resetButton',

        message: '#message',

        employeeRows: '#employeeTable tbody tr',

        transactionRows: '#transactionTable tbody tr'
    };


    // ======================================
    // PRIVATE FIELD UTILITY
    // ======================================

    async function fillFields(...fields) {

        for (const [selector, value] of fields) {

            await page.locator(selector)
                .fill(String(value ?? ''));
        }
    }


    // ======================================
    // PRIVATE TABLE EXTRACTION
    // ======================================

    async function getRows(selector) {

        return await page.locator(selector)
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


    // ======================================
    // READ EMPLOYEE RECORDS
    // ======================================

    async function getEmployees() {

        const rows = await getRows(
            selectors.employeeRows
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


    // ======================================
    // READ TRANSACTIONS
    // ======================================

    async function getTransactions() {

        const rows = await getRows(
            selectors.transactionRows
        );

        return rows.map(cells => ({

            id: cells[0],

            employeeId: cells[1],

            operation: cells[2],

            result: cells[3],

            message: cells[4]
        }));
    }


    // ======================================
    // SELECT EMPLOYEE
    // ======================================

    async function selectEmployee(id) {

        await page.locator(
            selectors.selectedEmployee
        ).selectOption(id);
    }


    // ======================================
    // EXECUTE BUSINESS TRANSACTION
    // ======================================

    async function executeTransaction(
        operation,
        expectedMessage
    ) {

        const previousCount =
            await page.locator(
                selectors.transactionRows
            ).count();

        await operation();

        await verifyText(

            page,

            selectors.message,

            expectedMessage
        );

        await expect(

            page.locator(
                selectors.transactionRows
            )

        ).toHaveCount(previousCount + 1);

        const transactions =
            await getTransactions();

        return transactions[transactions.length - 1];
    }


    // ======================================
    // PUBLIC PAGE METHODS
    // ======================================

    return {

        async verifyPageLoaded() {

            await expect(

                page.getByRole('heading', {
                    name: 'Employee Automation Portal',
                    exact: true
                })

            ).toBeVisible();

            await verifyVisible(

                page,

                selectors.id,

                selectors.name,

                selectors.department,

                selectors.salary,

                selectors.leave,

                selectors.registerButton,

                selectors.selectedEmployee
            );
        },


        async register(
            employee,
            expectedMessage =
                'Employee registered successfully'
        ) {

            return await executeTransaction(

                async () => {

                    await fillFields(

                        [selectors.id, employee.id],

                        [selectors.name, employee.name],

                        [selectors.salary, employee.salary],

                        [selectors.leave, employee.leave]
                    );

                    await page.locator(
                        selectors.department
                    ).selectOption(
                        employee.department
                    );

                    await page.locator(
                        selectors.active
                    ).setChecked(
                        employee.active
                    );

                    await page.locator(
                        selectors.registerButton
                    ).click();
                },

                expectedMessage
            );
        },


        async reviseSalary(
            id,
            percentage,
            expectedMessage =
                'Salary revised successfully'
        ) {

            return await executeTransaction(

                async () => {

                    await selectEmployee(id);

                    await fillFields(

                        [selectors.increment, percentage]
                    );

                    await page.locator(
                        selectors.reviseButton
                    ).click();
                },

                expectedMessage
            );
        },


        async approveLeave(
            id,
            days,
            expectedMessage =
                'Leave approved successfully'
        ) {

            return await executeTransaction(

                async () => {

                    await selectEmployee(id);

                    await fillFields(

                        [selectors.requestedLeave, days]
                    );

                    await page.locator(
                        selectors.leaveButton
                    ).click();
                },

                expectedMessage
            );
        },


        async updateStatus(
            id,
            active,
            expectedMessage = active
                ? 'Employee activated successfully'
                : 'Employee deactivated successfully'
        ) {

            return await executeTransaction(

                async () => {

                    await selectEmployee(id);

                    const button = active

                        ? selectors.activateButton

                        : selectors.deactivateButton;

                    await page.locator(button).click();
                },

                expectedMessage
            );
        },


        getEmployees,


        getTransactions,


        async getEmployee(id) {

            const employees = await getEmployees();

            return employees.find(
                employee => employee.id === id
            ) ?? null;
        },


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

                    page.locator(selector)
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

            await page.locator(
                selectors.resetButton
            ).click();

            await verifyText(

                page,

                selectors.message,

                'Application reset successfully'
            );

            await verifyValues(

                page,

                [selectors.id, ''],

                [selectors.name, ''],

                [selectors.department, ''],

                [selectors.salary, ''],

                [selectors.leave, ''],

                [selectors.increment, ''],

                [selectors.requestedLeave, ''],

                [selectors.selectedEmployee, 'EMP001']
            );

            await expect(

                page.locator(selectors.active)

            ).toBeChecked();
        }

    };
}


module.exports = {

    createEmployeePage

};
