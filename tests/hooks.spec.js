
const { test, expect } = require('@playwright/test');


// COMMON HOOK

test.beforeEach(async ({ page }) => {

    // Create a practice page before every test
    await page.setContent(`
        <h1>Employee Registration</h1>

        <label for="name">Name</label>
        <input id="name" placeholder="Enter name">

        <label for="email">Email</label>
        <input id="email" placeholder="Enter email">

        <button>Register</button>
    `);

    console.log('BeforeEach hook executed');

});



// AFTER EACH HOOK - Conditional screenshot capture

test.afterEach(async ({ page }, testInfo) => {

    // Print the test case name
    console.log('Test Case:', testInfo.title);

    // Print the execution status
    console.log('Execution Status:', testInfo.status);

    // Check whether the test failed
    if (testInfo.status === 'failed') {

        await page.screenshot({
            path: testInfo.outputPath('failure.png'),
            fullPage: true
        });

        console.log('Failure screenshot captured');

    } else {

        console.log('Failure screenshot not required');

    }

    console.log('AfterEach hook executed');

});


// BEFORE ALL HOOK

test.beforeAll(async () => {

    console.log('================================');

    console.log('BeforeAll hook executed');

    console.log('Test execution started');

    console.log('================================');

});

// AFTER ALL HOOK

test.afterAll(async () => {

    console.log('================================');

    console.log('AfterAll hook executed');

    console.log('Test execution completed');

    console.log('================================');

});

// TEST CASE 1 - Verify page heading

test('HOOK_001 - Verify page heading', async ({ page }) => {

    await expect(
        page.getByRole('heading', {
            name: 'Employee Registration'
        })
    ).toBeVisible();

    console.log('Page heading verified');

});


// TEST CASE 2 - Verify name input

test('HOOK_002 - Verify name input', async ({ page }) => {

    const name = page.getByLabel('Name', { exact: true });

    await name.fill('Test Employee');

    await expect(name).toHaveValue('Test Employee');

    console.log('Name input verified');

});


// TEST CASE 3 - Verify email input

test('HOOK_003 - Verify email input', async ({ page }) => {

    const email = page.getByLabel('Email', { exact: true });

    await email.fill('test@example.com');

    await expect(email).toHaveValue('test@example.com');

    console.log('Email input verified');

});


// TEST CASE 4 - Intentional failure for training

test('HOOK_004 - Verify failure screenshot', async ({ page }) => {

    await expect(
        page.getByRole('heading', {
            name: 'Employee Dashboard',
            exact: true
        })
    ).toBeVisible();

});

