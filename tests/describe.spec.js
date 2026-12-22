
const { test, expect } = require('@playwright/test');


// GROUP 1 - EMPLOYEE REGISTRATION

test.describe('Employee Registration Module', () => {

    test.beforeEach(async ({ page }) => {

        await page.setContent(`
            <h1>Employee Registration</h1>

            <label for="name">Employee Name</label>
            <input id="name">

            <label for="email">Employee Email</label>
            <input id="email">

            <button>Register</button>
        `);

        console.log('Employee module setup executed');

    });


    // TEST CASE 1

    test('DESC_001 - Verify employee name', async ({ page }) => {

        const name = page.getByLabel('Employee Name');

        await name.fill('Test Employee');

        await expect(name).toHaveValue('Test Employee');

        console.log('Employee name verified');

    });


    // TEST CASE 2

    test('DESC_002 - Verify employee email', async ({ page }) => {

        const email = page.getByLabel('Employee Email');

        await email.fill('test@example.com');

        await expect(email).toHaveValue('test@example.com');

        console.log('Employee email verified');

    });

});



// GROUP 2 - DEPARTMENT MANAGEMENT

test.describe('Department Management Module', () => {

    test.beforeEach(async ({ page }) => {

        await page.setContent(`
            <h1>Department Management</h1>

            <label for="department">Department Name</label>
            <input id="department">

            <label for="code">Department Code</label>
            <input id="code">

            <button>Save Department</button>
        `);

        console.log('Department module setup executed');

    });


    // TEST CASE 3

    test('DESC_003 - Verify department name', async ({ page }) => {

        const department = page.getByLabel('Department Name');

        await department.fill('Human Resources');

        await expect(department).toHaveValue('Human Resources');

        console.log('Department name verified');

    });


    // TEST CASE 4

    test('DESC_004 - Verify department code', async ({ page }) => {

        const code = page.getByLabel('Department Code');

        await code.fill('HR001');

        await expect(code).toHaveValue('HR001');

        console.log('Department code verified');

    });

});
