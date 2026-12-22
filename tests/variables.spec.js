
const { test, expect } = require('@playwright/test');


// COMMON TEST DATA

const expectedHeading = 'Employee Registration';


// COMMON PAGE SETUP

test.beforeEach(async ({ page }) => {

    await page.setContent(`

        <h1>Employee Registration</h1>

        <label for="name">Employee Name</label>
        <input id="name">

        <label for="email">Employee Email</label>
        <input id="email">

        <label for="department">Department</label>
        <input id="department">

        <button>Register</button>

    `);

    console.log('Employee Registration page loaded');

});


// TEST CASE 1

test('VAR_001 - Verify page heading using variables', async ({ page }) => {

    const heading = page.getByRole('heading', {
        name: expectedHeading,
        exact: true
    });

    await expect(heading).toBeVisible();

    await expect(heading).toHaveText(expectedHeading);

    console.log('Expected Heading:', expectedHeading);

    console.log('Page heading verified successfully');

});


// TEST CASE 2

test('VAR_002 - Verify employee name using variables', async ({ page }) => {

    // Declare test data
    const expectedName = 'Test Employee';

    // Declare element locator
    const nameInput = page.getByLabel('Employee Name', {
        exact: true
    });

    // Verify field visibility
    await expect(nameInput).toBeVisible();

    // Verify field is editable
    await expect(nameInput).toBeEditable();

    // Enter employee name
    await nameInput.fill(expectedName);

    // Verify entered value
    await expect(nameInput).toHaveValue(expectedName);

    // Retrieve actual value
    const actualName = await nameInput.inputValue();

    // Print execution details
    console.log('Expected Name:', expectedName);

    console.log('Actual Name:', actualName);

    console.log('Employee name verified successfully');

});


// TEST CASE 3

test('VAR_003 - Verify employee email using variables', async ({ page }) => {

    // Declare test data
    let expectedEmail = 'employee@example.com';

    // Declare element locator
    const emailInput = page.getByLabel('Employee Email', {
        exact: true
    });

    // Verify field visibility
    await expect(emailInput).toBeVisible();

    // Verify field editability
    await expect(emailInput).toBeEditable();

    // Enter initial email
    await emailInput.fill(expectedEmail);

    // Verify initial email
    await expect(emailInput).toHaveValue(expectedEmail);

    // Retrieve initial actual value
    const initialEmail = await emailInput.inputValue();

    console.log('Initial Expected Email:', expectedEmail);

    console.log('Initial Actual Email:', initialEmail);


    // Update the variable
    expectedEmail = 'updated@example.com';

    // Enter updated email
    await emailInput.fill(expectedEmail);

    // Verify updated email
    await expect(emailInput).toHaveValue(expectedEmail);

    // Retrieve updated actual value
    const updatedEmail = await emailInput.inputValue();

    console.log('Updated Expected Email:', expectedEmail);

    console.log('Updated Actual Email:', updatedEmail);

    console.log('Employee email verified successfully');

});




// TEST CASE 4

test('VAR_004 - Verify department using variables', async ({ page }) => {

    // Step 1: Declare test data
    const expectedDepartment = 'Human Resources';

    // Step 2: Declare element locator
    const departmentInput = page.getByLabel('Department', {
        exact: true
    });

    // Step 3: Verify field visibility
    await expect(departmentInput).toBeVisible();

    // Step 4: Verify field editability
    await expect(departmentInput).toBeEditable();

    // Step 5: Enter department name
    await departmentInput.fill(expectedDepartment);

    // Step 6: Verify entered value
    await expect(departmentInput).toHaveValue(expectedDepartment);

    // Step 7: Retrieve actual department value
    const actualDepartment = await departmentInput.inputValue();

    // Step 8: Print execution details
    console.log('Expected Department:', expectedDepartment);

    console.log('Actual Department:', actualDepartment);

    console.log('Department verified successfully');

});


// TEST CASE 5

test('VAR_005 - Verify complete employee details', async ({ page }) => {

    // Step 1: Declare test data

    const expectedName = 'John David';
    const expectedEmail = 'john@example.com';
    const expectedDepartment = 'Quality Assurance';


    // Step 2: Declare element locators

    const nameInput = page.getByLabel('Employee Name', {
        exact: true
    });

    const emailInput = page.getByLabel('Employee Email', {
        exact: true
    });

    const departmentInput = page.getByLabel('Department', {
        exact: true
    });


    // Step 3: Verify field visibility


await expect(nameInput).toBeVisible();
await expect(emailInput).toBeVisible();
await expect(departmentInput).toBeVisible();


    // Step 4: Enter employee details

   await nameInput.fill(expectedName);
await emailInput.fill(expectedEmail);
await departmentInput.fill(expectedDepartment);


    // Step 5: Verify entered values

   await expect(nameInput).toHaveValue(expectedName);
await expect(emailInput).toHaveValue(expectedEmail);
await expect(departmentInput).toHaveValue(expectedDepartment);


    // Step 6: Retrieve actual values

const actualName = await nameInput.inputValue();
const actualEmail = await emailInput.inputValue();
const actualDepartment = await departmentInput.inputValue();


    // Step 7: Print execution details

    console.log('Expected Name:', expectedName);
    console.log('Actual Name:', actualName);

    console.log('Expected Email:', expectedEmail);
    console.log('Actual Email:', actualEmail);

    console.log('Expected Department:', expectedDepartment);
    console.log('Actual Department:', actualDepartment);

    console.log('Complete employee details verified successfully');

});


// TEST CASE 6

test('VAR_006 - Verify variable reassignment and input updates', async ({ page }) => {

    // Step 1: Declare initial test data

    let expectedName = 'John David';
    let expectedDepartment = 'Human Resources';


    // Step 2: Declare element locators

    const nameInput = page.getByLabel('Employee Name', {
        exact: true
    });

    const departmentInput = page.getByLabel('Department', {
        exact: true
    });


    // Step 3: Enter initial employee details

    await nameInput.fill(expectedName);
    await departmentInput.fill(expectedDepartment);


    // Step 4: Verify initial values

    await expect(nameInput).toHaveValue(expectedName);
    await expect(departmentInput).toHaveValue(expectedDepartment);


    // Step 5: Retrieve initial actual values

    const initialName = await nameInput.inputValue();
    const initialDepartment = await departmentInput.inputValue();

    console.log('===== INITIAL EMPLOYEE DETAILS =====');

    console.log('Initial Name:', initialName);
    console.log('Initial Department:', initialDepartment);


    // Step 6: Reassign test data variables

    expectedName = 'David Smith';
    expectedDepartment = 'Quality Assurance';


    // Step 7: Enter updated employee details

    await nameInput.fill(expectedName);
    await departmentInput.fill(expectedDepartment);


    // Step 8: Verify updated values

    await expect(nameInput).toHaveValue(expectedName);
    await expect(departmentInput).toHaveValue(expectedDepartment);


    // Step 9: Retrieve updated actual values

    const updatedName = await nameInput.inputValue();
    const updatedDepartment = await departmentInput.inputValue();

    console.log('===== UPDATED EMPLOYEE DETAILS =====');

    console.log('Updated Name:', updatedName);
    console.log('Updated Department:', updatedDepartment);


    // Step 10: Verify stored initial values

    expect(initialName).toBe('John David');
    expect(initialDepartment).toBe('Human Resources');

    console.log('===== STORED INITIAL VALUES =====');

    console.log('Stored Initial Name:', initialName);
    console.log('Stored Initial Department:', initialDepartment);

    console.log('Variable reassignment verified successfully');

});

