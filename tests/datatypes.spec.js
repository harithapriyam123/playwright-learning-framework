
const { test, expect } = require('@playwright/test');


// COMMON PAGE SETUP

test.beforeEach(async ({ page }) => {

    await page.setContent(`

        <h1>Employee Registration</h1>

        <label for="employeeId">Employee ID</label>
        <input id="employeeId" type="text">
        <br><br>

        <label for="name">Employee Name</label>
        <input id="name" type="text"
               placeholder="Enter employee name">
        <br><br>

        <label for="email">Employee Email</label>
        <input id="email" type="email"
               placeholder="Enter employee email">
        <br><br>

        <label for="age">Employee Age</label>
        <input id="age" type="number">
        <br><br>

        <label for="salary">Employee Salary</label>
        <input id="salary" type="number">
        <br><br>

        <label for="department">Department</label>

        <select id="department">
            <option value="">Select Department</option>
            <option value="HR">Human Resources</option>
            <option value="QA">Quality Assurance</option>
            <option value="DEV">Development</option>
            <option value="FIN">Finance</option>
        </select>

        <br><br>

        <input id="active" type="checkbox">
        <label for="active">Active Employee</label>

        <br><br>

        <button type="button">Register</button>

    `);

    console.log('Employee Registration page loaded');

});


// TEST CASE 1

test('DT_001 - Verify string input values and data types', async ({ page }) => {

    // Step 1: Declare string test data

    const expectedName = 'John David';
    const expectedEmail = 'john@example.com';


    // Step 2: Verify expected data types

    expect(typeof expectedName).toBe('string');
    expect(typeof expectedEmail).toBe('string');


    // Step 3: Declare element locators

    const nameInput = page.getByLabel('Employee Name', {
        exact: true
    });

    const emailInput = page.getByLabel('Employee Email', {
        exact: true
    });


    // Step 4: Verify field visibility

    await expect(nameInput).toBeVisible();
    await expect(emailInput).toBeVisible();


    // Step 5: Enter employee details

    await nameInput.fill(expectedName);
    await emailInput.fill(expectedEmail);


    // Step 6: Verify browser input values

    await expect(nameInput).toHaveValue(expectedName);
    await expect(emailInput).toHaveValue(expectedEmail);


    // Step 7: Retrieve actual values

    const actualName = await nameInput.inputValue();
    const actualEmail = await emailInput.inputValue();


    // Step 8: Compare expected and actual values

    expect(actualName).toBe(expectedName);
    expect(actualEmail).toBe(expectedEmail);


    // Step 9: Verify actual data types

    expect(typeof actualName).toBe('string');
    expect(typeof actualEmail).toBe('string');


    // Step 10: Print execution details

    console.log('===== EMPLOYEE NAME =====');

    console.log('Expected Name:', expectedName);
    console.log('Expected Type:', typeof expectedName);

    console.log('Actual Name:', actualName);
    console.log('Actual Type:', typeof actualName);


    console.log('===== EMPLOYEE EMAIL =====');

    console.log('Expected Email:', expectedEmail);
    console.log('Expected Type:', typeof expectedEmail);

    console.log('Actual Email:', actualEmail);
    console.log('Actual Type:', typeof actualEmail);


    console.log('String values and data types verified successfully');

});


// TEST CASE 2

test('DT_002 - Verify numeric employee salary', async ({ page }) => {

    // Step 1: Declare numeric test data

    const expectedSalary = 50000;


    // Step 2: Verify expected data type

    expect(typeof expectedSalary).toBe('number');


    // Step 3: Declare salary locator

    const salaryInput = page.getByLabel('Employee Salary', {
        exact: true
    });


    // Step 4: Verify field visibility and editability

    await expect(salaryInput).toBeVisible();
    await expect(salaryInput).toBeEditable();


    // Step 5: Convert Number into String

    const salaryText = String(expectedSalary);

    expect(typeof salaryText).toBe('string');


    // Step 6: Enter employee salary

    await salaryInput.fill(salaryText);


    // Step 7: Verify browser input value

    await expect(salaryInput).toHaveValue(salaryText);


    // Step 8: Retrieve actual salary

    const actualSalaryText = await salaryInput.inputValue();

    expect(typeof actualSalaryText).toBe('string');


    // Step 9: Convert actual String into Number

    const actualSalary = Number(actualSalaryText);


    // Step 10: Verify numeric data type and validity

    expect(typeof actualSalary).toBe('number');

    expect(Number.isNaN(actualSalary)).toBe(false);


    // Step 11: Compare expected and actual salary

    expect(actualSalary).toBe(expectedSalary);


    // Step 12: Print execution details

    console.log('===== EXPECTED SALARY =====');

    console.log('Expected Salary:', expectedSalary);
    console.log('Expected Type:', typeof expectedSalary);


    console.log('===== STRING CONVERSION =====');

    console.log('Converted Salary:', salaryText);
    console.log('Converted Type:', typeof salaryText);


    console.log('===== RETRIEVED BROWSER VALUE =====');

    console.log('Retrieved Salary:', actualSalaryText);
    console.log('Retrieved Type:', typeof actualSalaryText);


    console.log('===== NUMBER CONVERSION =====');

    console.log('Actual Salary:', actualSalary);
    console.log('Actual Type:', typeof actualSalary);

    console.log('Is NaN:', Number.isNaN(actualSalary));


    console.log('Numeric employee salary verified successfully');

});


// TEST CASE 3

test('DT_003 - Verify employee active status using Boolean values', async ({ page }) => {

    // Step 1: Declare Boolean test data

    const expectedDefaultStatus = false;
    const expectedActiveStatus = true;


    // Step 2: Verify expected data types

    expect(typeof expectedDefaultStatus).toBe('boolean');
    expect(typeof expectedActiveStatus).toBe('boolean');


    // Step 3: Declare checkbox locator

    const activeCheckbox = page.getByRole('checkbox', {
        name: 'Active Employee',
        exact: true
    });


    // Step 4: Verify checkbox visibility and enabled status

    await expect(activeCheckbox).toBeVisible();
    await expect(activeCheckbox).toBeEnabled();


    // Step 5: Verify default checkbox status

    await expect(activeCheckbox).not.toBeChecked();

    const defaultStatus = await activeCheckbox.isChecked();

    expect(defaultStatus).toBe(expectedDefaultStatus);
    expect(typeof defaultStatus).toBe('boolean');

    console.log('===== DEFAULT CHECKBOX STATUS =====');

    console.log('Expected Status:', expectedDefaultStatus);
    console.log('Actual Status:', defaultStatus);
    console.log('Data Type:', typeof defaultStatus);


    // Step 6: Select the checkbox

    await activeCheckbox.check();

    await expect(activeCheckbox).toBeChecked();

    const checkedStatus = await activeCheckbox.isChecked();

    expect(checkedStatus).toBe(expectedActiveStatus);
    expect(typeof checkedStatus).toBe('boolean');

    console.log('===== CHECKED STATUS =====');

    console.log('Expected Status:', expectedActiveStatus);
    console.log('Actual Status:', checkedStatus);
    console.log('Data Type:', typeof checkedStatus);


    // Step 7: Deselect the checkbox

    await activeCheckbox.uncheck();

    await expect(activeCheckbox).not.toBeChecked();

    const uncheckedStatus = await activeCheckbox.isChecked();

    expect(uncheckedStatus).toBe(expectedDefaultStatus);
    expect(typeof uncheckedStatus).toBe('boolean');

    console.log('===== UNCHECKED STATUS =====');

    console.log('Expected Status:', expectedDefaultStatus);
    console.log('Actual Status:', uncheckedStatus);
    console.log('Data Type:', typeof uncheckedStatus);


    // Step 8: Control checkbox using a Boolean variable

    let expectedStatus = true;

    await activeCheckbox.setChecked(expectedStatus);

    await expect(activeCheckbox).toBeChecked();

    const updatedStatus = await activeCheckbox.isChecked();

    expect(updatedStatus).toBe(expectedStatus);

    console.log('===== BOOLEAN VARIABLE - TRUE =====');

    console.log('Expected Status:', expectedStatus);
    console.log('Actual Status:', updatedStatus);


    // Step 9: Reassign Boolean variable

    expectedStatus = false;

    await activeCheckbox.setChecked(expectedStatus);

    await expect(activeCheckbox).not.toBeChecked();

    const finalStatus = await activeCheckbox.isChecked();

    expect(finalStatus).toBe(expectedStatus);
    expect(typeof finalStatus).toBe('boolean');

    console.log('===== BOOLEAN VARIABLE - FALSE =====');

    console.log('Expected Status:', expectedStatus);
    console.log('Actual Status:', finalStatus);
    console.log('Data Type:', typeof finalStatus);


    console.log('Employee active status verified successfully');

});


// TEST CASE 4

test('DT_004 - Verify empty fields and missing attributes', async ({ page }) => {

    // Step 1: Declare element locators

    const nameInput = page.getByLabel('Employee Name', {
        exact: true
    });

    const employeeIdInput = page.getByLabel('Employee ID', {
        exact: true
    });


    // Step 2: Verify field visibility

    await expect(nameInput).toBeVisible();
    await expect(employeeIdInput).toBeVisible();


    // Step 3: Verify default empty input value

    await expect(nameInput).toBeEmpty();

    const initialName = await nameInput.inputValue();

    expect(initialName).toBe('');
    expect(typeof initialName).toBe('string');
    expect(initialName.length).toBe(0);

    console.log('===== DEFAULT EMPTY VALUE =====');

    console.log('Initial Name:', JSON.stringify(initialName));
    console.log('Data Type:', typeof initialName);
    console.log('String Length:', initialName.length);


    // Step 4: Retrieve an existing HTML attribute

    const namePlaceholder = await nameInput.getAttribute('placeholder');

    expect(namePlaceholder).toBe('Enter employee name');
    expect(typeof namePlaceholder).toBe('string');

    console.log('===== EXISTING HTML ATTRIBUTE =====');

    console.log('Name Placeholder:', namePlaceholder);
    console.log('Data Type:', typeof namePlaceholder);


    // Step 5: Retrieve a missing HTML attribute

    const idPlaceholder = await employeeIdInput.getAttribute('placeholder');

    expect(idPlaceholder).toBeNull();

    console.log('===== MISSING HTML ATTRIBUTE =====');

    console.log('ID Placeholder:', idPlaceholder);
    console.log('Data Type:', typeof idPlaceholder);
    console.log('Is Null:', idPlaceholder === null);


    // Step 6: Enter employee name

    const expectedName = 'John David';

    await nameInput.fill(expectedName);

    await expect(nameInput).toHaveValue(expectedName);

    const enteredName = await nameInput.inputValue();

    expect(enteredName).toBe(expectedName);

    console.log('===== ENTERED VALUE =====');

    console.log('Expected Name:', expectedName);
    console.log('Actual Name:', enteredName);


    // Step 7: Clear employee name

    await nameInput.clear();

    await expect(nameInput).toBeEmpty();

    const clearedName = await nameInput.inputValue();

    expect(clearedName).toBe('');
    expect(typeof clearedName).toBe('string');
    expect(clearedName.length).toBe(0);

    console.log('===== CLEARED INPUT VALUE =====');

    console.log('Cleared Name:', JSON.stringify(clearedName));
    console.log('Data Type:', typeof clearedName);
    console.log('String Length:', clearedName.length);


    // Step 8: Verify missing test data property

    const employeeData = {
        name: 'John David',
        department: 'Quality Assurance'
    };

    const employeeEmail = employeeData.email;

    expect(employeeEmail).toBeUndefined();
    expect(typeof employeeEmail).toBe('undefined');

    console.log('===== UNDEFINED TEST DATA =====');

    console.log('Employee Email:', employeeEmail);
    console.log('Data Type:', typeof employeeEmail);


    // Step 9: Compare all three values

    console.log('===== FINAL COMPARISON =====');

    console.log('Empty String:', JSON.stringify(clearedName));
    console.log('Null Value:', idPlaceholder);
    console.log('Undefined Value:', employeeEmail);

    expect(clearedName).not.toBeNull();
    expect(clearedName).not.toBeUndefined();

    console.log('Empty fields and missing attributes verified successfully');

});


// TEST CASE 5

test('DT_005 - Verify employee details using an object', async ({ page }) => {

    // Step 1: Declare employee test data object

    const employeeData = {
        name: 'John David',
        email: 'john@example.com',
        age: 30,
        salary: 50000,
        isActive: true
    };


    // Step 2: Verify object and property data types

    expect(typeof employeeData).toBe('object');

    expect(Array.isArray(employeeData)).toBe(false);

    expect(typeof employeeData.name).toBe('string');
    expect(typeof employeeData.email).toBe('string');
    expect(typeof employeeData.age).toBe('number');
    expect(typeof employeeData.salary).toBe('number');
    expect(typeof employeeData.isActive).toBe('boolean');

    console.log('===== EXPECTED EMPLOYEE OBJECT =====');

    console.log(employeeData);


    // Step 3: Declare element locators

    const nameInput = page.getByLabel('Employee Name', {
        exact: true
    });

    const emailInput = page.getByLabel('Employee Email', {
        exact: true
    });

    const ageInput = page.getByLabel('Employee Age', {
        exact: true
    });

    const salaryInput = page.getByLabel('Employee Salary', {
        exact: true
    });

    const activeCheckbox = page.getByRole('checkbox', {
        name: 'Active Employee',
        exact: true
    });


    // Step 4: Verify element visibility

    await expect(nameInput).toBeVisible();
    await expect(emailInput).toBeVisible();
    await expect(ageInput).toBeVisible();
    await expect(salaryInput).toBeVisible();
    await expect(activeCheckbox).toBeVisible();


    // Step 5: Enter employee details using object properties

    await nameInput.fill(employeeData.name);

    await emailInput.fill(employeeData.email);

    await ageInput.fill(String(employeeData.age));

    await salaryInput.fill(String(employeeData.salary));

    await activeCheckbox.setChecked(employeeData.isActive);


    // Step 6: Verify browser field values

    await expect(nameInput).toHaveValue(employeeData.name);

    await expect(emailInput).toHaveValue(employeeData.email);

    await expect(ageInput).toHaveValue(String(employeeData.age));

    await expect(salaryInput).toHaveValue(String(employeeData.salary));

    await expect(activeCheckbox).toBeChecked();


    // Step 7: Retrieve actual values into a new object

    const actualEmployee = {
        name: await nameInput.inputValue(),
        email: await emailInput.inputValue(),
        age: Number(await ageInput.inputValue()),
        salary: Number(await salaryInput.inputValue()),
        isActive: await activeCheckbox.isChecked()
    };

    console.log('===== ACTUAL EMPLOYEE OBJECT =====');

    console.log(actualEmployee);


    // Step 8: Verify individual property values

    expect(actualEmployee.name).toBe(employeeData.name);

    expect(actualEmployee.email).toBe(employeeData.email);

    expect(actualEmployee.age).toBe(employeeData.age);

    expect(actualEmployee.salary).toBe(employeeData.salary);

    expect(actualEmployee.isActive).toBe(employeeData.isActive);


    // Step 9: Verify actual property data types

    expect(typeof actualEmployee.name).toBe('string');

    expect(typeof actualEmployee.email).toBe('string');

    expect(typeof actualEmployee.age).toBe('number');

    expect(typeof actualEmployee.salary).toBe('number');

    expect(typeof actualEmployee.isActive).toBe('boolean');


    // Step 10: Compare complete employee objects

    expect(actualEmployee).toEqual(employeeData);


    // Step 11: Print individual results

    console.log('===== PROPERTY VALIDATION =====');

    console.log('Employee Name:', actualEmployee.name);
    console.log('Name Type:', typeof actualEmployee.name);

    console.log('Employee Email:', actualEmployee.email);
    console.log('Email Type:', typeof actualEmployee.email);

    console.log('Employee Age:', actualEmployee.age);
    console.log('Age Type:', typeof actualEmployee.age);

    console.log('Employee Salary:', actualEmployee.salary);
    console.log('Salary Type:', typeof actualEmployee.salary);

    console.log('Employee Active:', actualEmployee.isActive);
    console.log('Active Type:', typeof actualEmployee.isActive);


    console.log('===== OBJECT COMPARISON =====');

    console.log('Expected and actual objects matched');

    console.log('Employee details using an object verified successfully');

});


// TEST CASE 6

test('DT_006 - Verify department options using an array', async ({ page }) => {

    // Step 1: Declare expected department array

    const expectedDepartments = [
        'Select Department',
        'Human Resources',
        'Quality Assurance',
        'Development',
        'Finance'
    ];

    expect(Array.isArray(expectedDepartments)).toBe(true);

    console.log('===== EXPECTED DEPARTMENT ARRAY =====');

    console.log(expectedDepartments);
    console.log('Expected Count:', expectedDepartments.length);


    // Step 2: Declare dropdown and option locators

    const departmentDropdown = page.getByRole('combobox', {
        name: 'Department',
        exact: true
    });

    const departmentOptions = departmentDropdown.locator('option');


    // Step 3: Verify dropdown visibility and enabled status

    await expect(departmentDropdown).toBeVisible();
    await expect(departmentDropdown).toBeEnabled();


    // Step 4: Verify default selection

    await expect(departmentDropdown).toHaveValue('');

    const defaultValue = await departmentDropdown.inputValue();

    expect(defaultValue).toBe('');

    console.log('===== DEFAULT SELECTION =====');

    console.log('Default Value:', JSON.stringify(defaultValue));


    // Step 5: Verify number of dropdown options

    await expect(departmentOptions).toHaveCount(
        expectedDepartments.length
    );

    const actualCount = await departmentOptions.count();

    expect(actualCount).toBe(expectedDepartments.length);

    console.log('===== OPTION COUNT =====');

    console.log('Expected Count:', expectedDepartments.length);
    console.log('Actual Count:', actualCount);
    console.log('Count Data Type:', typeof actualCount);


    // Step 6: Verify option texts using a locator assertion

    await expect(departmentOptions).toHaveText(
        expectedDepartments
    );


    // Step 7: Retrieve all option texts into an array

    const actualDepartments = await departmentOptions.allTextContents();

    expect(Array.isArray(actualDepartments)).toBe(true);

    console.log('===== ACTUAL DEPARTMENT ARRAY =====');

    console.log(actualDepartments);

    console.log('Data Type:', typeof actualDepartments);
    console.log('Is Array:', Array.isArray(actualDepartments));


    // Step 8: Compare expected and actual arrays

    expect(actualDepartments).toEqual(expectedDepartments);

    expect(actualDepartments).toHaveLength(5);

    expect(actualDepartments).toContain('Finance');

    console.log('===== ARRAY VALIDATION =====');

    console.log('Expected and actual arrays matched');
    console.log('Array Length:', actualDepartments.length);
    console.log('Contains Finance:', actualDepartments.includes('Finance'));


    // Step 9: Access individual array elements

    expect(actualDepartments[0]).toBe('Select Department');

    expect(actualDepartments[1]).toBe('Human Resources');

    expect(actualDepartments[actualDepartments.length - 1])
        .toBe('Finance');

    console.log('===== ARRAY INDEX VALIDATION =====');

    console.log('First Option:', actualDepartments[0]);
    console.log('Second Option:', actualDepartments[1]);

    console.log(
        'Last Option:',
        actualDepartments[actualDepartments.length - 1]
    );


    // Step 10: Select department by value

    await departmentDropdown.selectOption('QA');

    await expect(departmentDropdown).toHaveValue('QA');

    const selectedByValue = await departmentDropdown.inputValue();

    console.log('===== SELECTION BY VALUE =====');

    console.log('Expected Value: QA');
    console.log('Actual Value:', selectedByValue);


    // Step 11: Select department by label

    await departmentDropdown.selectOption({
        label: 'Development'
    });

    await expect(departmentDropdown).toHaveValue('DEV');

    const selectedByLabel = await departmentDropdown.inputValue();

    console.log('===== SELECTION BY LABEL =====');

    console.log('Selected Label: Development');
    console.log('Actual Value:', selectedByLabel);


    // Step 12: Select department by index

    await departmentDropdown.selectOption({
        index: 4
    });

    await expect(departmentDropdown).toHaveValue('FIN');

    const selectedByIndex = await departmentDropdown.inputValue();

    console.log('===== SELECTION BY INDEX =====');

    console.log('Selected Index: 4');
    console.log('Actual Value:', selectedByIndex);


    // Step 13: Retrieve selected option text

    const selectedDepartmentText = await departmentDropdown
        .locator('option:checked')
        .textContent();

    expect(selectedDepartmentText).toBe('Finance');

    console.log('===== SELECTED OPTION TEXT =====');

    console.log('Selected Department:', selectedDepartmentText);


    // Step 14: Reset dropdown to default selection

    await departmentDropdown.selectOption('');

    await expect(departmentDropdown).toHaveValue('');

    const finalValue = await departmentDropdown.inputValue();

    console.log('===== RESET DROPDOWN =====');

    console.log('Final Value:', JSON.stringify(finalValue));


    console.log('Department options using an array verified successfully');

});


// TEST CASE 7

test('DT_007 - Verify employee IDs with leading zeros', async ({ page }) => {

    // Step 1: Declare employee ID test data

    const expectedEmployeeId = '00125';
    const expectedLength = 5;


    // Step 2: Verify expected data type and length

    expect(typeof expectedEmployeeId).toBe('string');

    expect(expectedEmployeeId.length).toBe(expectedLength);

    console.log('===== EXPECTED EMPLOYEE ID =====');

    console.log('Expected ID:', expectedEmployeeId);
    console.log('Data Type:', typeof expectedEmployeeId);
    console.log('Expected Length:', expectedLength);


    // Step 3: Declare Employee ID locator

    const employeeIdInput = page.getByLabel('Employee ID', {
        exact: true
    });


    // Step 4: Verify field visibility and editability

    await expect(employeeIdInput).toBeVisible();
    await expect(employeeIdInput).toBeEditable();


    // Step 5: Enter employee ID

    await employeeIdInput.fill(expectedEmployeeId);

    await expect(employeeIdInput).toHaveValue(expectedEmployeeId);


    // Step 6: Retrieve actual employee ID

    const actualEmployeeId = await employeeIdInput.inputValue();

    expect(actualEmployeeId).toBe(expectedEmployeeId);

    expect(typeof actualEmployeeId).toBe('string');

    console.log('===== ACTUAL EMPLOYEE ID =====');

    console.log('Actual ID:', actualEmployeeId);
    console.log('Data Type:', typeof actualEmployeeId);


    // Step 7: Verify ID length

    expect(actualEmployeeId).toHaveLength(expectedLength);

    console.log('===== LENGTH VALIDATION =====');

    console.log('Expected Length:', expectedLength);
    console.log('Actual Length:', actualEmployeeId.length);


    // Step 8: Verify leading zeros

    const hasLeadingZeros = actualEmployeeId.startsWith('00');

    expect(hasLeadingZeros).toBe(true);

    expect(actualEmployeeId[0]).toBe('0');

    expect(actualEmployeeId[1]).toBe('0');

    console.log('===== LEADING ZERO VALIDATION =====');

    console.log('First Character:', actualEmployeeId[0]);
    console.log('Second Character:', actualEmployeeId[1]);
    console.log('Has Leading Zeros:', hasLeadingZeros);


    // Step 9: Demonstrate numeric conversion

    const numericEmployeeId = Number(actualEmployeeId);

    expect(numericEmployeeId).toBe(125);

    expect(typeof numericEmployeeId).toBe('number');

    console.log('===== NUMBER CONVERSION =====');

    console.log('Original ID:', actualEmployeeId);
    console.log('Converted Number:', numericEmployeeId);
    console.log('Data Type:', typeof numericEmployeeId);


    // Step 10: Convert the number back into a string

    const convertedEmployeeId = String(numericEmployeeId);

    expect(convertedEmployeeId).toBe('125');

    expect(convertedEmployeeId).not.toBe(expectedEmployeeId);

    console.log('===== STRING RECONVERSION =====');

    console.log('Converted ID:', convertedEmployeeId);
    console.log('Data Type:', typeof convertedEmployeeId);
    console.log('Converted Length:', convertedEmployeeId.length);

    console.log(
        'Matches Original ID:',
        convertedEmployeeId === expectedEmployeeId
    );


    // Step 11: Restore fixed-length formatting

    const formattedEmployeeId =
        convertedEmployeeId.padStart(expectedLength, '0');

    expect(formattedEmployeeId).toBe(expectedEmployeeId);

    console.log('===== ID FORMATTING =====');

    console.log('Formatted ID:', formattedEmployeeId);
    console.log('Formatted Length:', formattedEmployeeId.length);


    // Step 12: Verify original browser input remains unchanged

    await expect(employeeIdInput).toHaveValue(expectedEmployeeId);

    const finalEmployeeId = await employeeIdInput.inputValue();

    expect(finalEmployeeId).toBe(expectedEmployeeId);

    console.log('===== FINAL BROWSER VALIDATION =====');

    console.log('Original ID:', expectedEmployeeId);
    console.log('Final Browser ID:', finalEmployeeId);

    console.log('Leading zeros preserved successfully');

    console.log('Employee ID validation completed successfully');

});


// TEST CASE 8

test('DT_008 - Verify complete employee details using combined data types', async ({ page }) => {

    // Step 1: Declare complete employee test data

    const employeeData = {
        id: '00027',
        name: 'Robert James',
        email: 'robert@example.com',
        age: 32,
        salary: 75000,
        isActive: true,

        department: {
            label: 'Development',
            value: 'DEV'
        },

        departmentOptions: [
            'Select Department',
            'Human Resources',
            'Quality Assurance',
            'Development',
            'Finance'
        ]
    };

    console.log('===== EXPECTED EMPLOYEE DATA =====');
    console.log(employeeData);


    // Step 2: Verify expected data types

    expect(typeof employeeData.id).toBe('string');
    expect(typeof employeeData.name).toBe('string');
    expect(typeof employeeData.email).toBe('string');
    expect(typeof employeeData.age).toBe('number');
    expect(typeof employeeData.salary).toBe('number');
    expect(typeof employeeData.isActive).toBe('boolean');

    expect(typeof employeeData.department).toBe('object');

    expect(
        Array.isArray(employeeData.departmentOptions)
    ).toBe(true);

    console.log('===== EXPECTED DATA TYPE VALIDATION =====');
    console.log('All expected data types verified');


    // Step 3: Declare element locators

    const employeeIdInput = page.getByLabel('Employee ID', {
        exact: true
    });

    const nameInput = page.getByLabel('Employee Name', {
        exact: true
    });

    const emailInput = page.getByLabel('Employee Email', {
        exact: true
    });

    const ageInput = page.getByLabel('Employee Age', {
        exact: true
    });

    const salaryInput = page.getByLabel('Employee Salary', {
        exact: true
    });

    const departmentDropdown = page.getByRole('combobox', {
        name: 'Department',
        exact: true
    });

    const activeCheckbox = page.getByRole('checkbox', {
        name: 'Active Employee',
        exact: true
    });

    const departmentOptions =
        departmentDropdown.locator('option');


    // Step 4: Verify element visibility

    await expect(employeeIdInput).toBeVisible();
    await expect(nameInput).toBeVisible();
    await expect(emailInput).toBeVisible();
    await expect(ageInput).toBeVisible();
    await expect(salaryInput).toBeVisible();
    await expect(departmentDropdown).toBeVisible();
    await expect(activeCheckbox).toBeVisible();


    // Step 5: Verify default field values

    await expect(employeeIdInput).toBeEmpty();
    await expect(nameInput).toBeEmpty();
    await expect(emailInput).toBeEmpty();
    await expect(ageInput).toBeEmpty();
    await expect(salaryInput).toBeEmpty();

    await expect(departmentDropdown).toHaveValue('');

    await expect(activeCheckbox).not.toBeChecked();

    console.log('===== DEFAULT FIELD VALIDATION =====');
    console.log('All default field values verified');


    // Step 6: Verify missing attribute and property

    const idPlaceholder =
        await employeeIdInput.getAttribute('placeholder');

    expect(idPlaceholder).toBeNull();

    const optionalPhoneNumber = employeeData.phoneNumber;

    expect(optionalPhoneNumber).toBeUndefined();

    console.log('===== NULL AND UNDEFINED VALIDATION =====');
    console.log('Employee ID Placeholder:', idPlaceholder);
    console.log('Optional Phone Number:', optionalPhoneNumber);


    // Step 7: Verify department dropdown options

    await expect(departmentOptions).toHaveCount(
        employeeData.departmentOptions.length
    );

    await expect(departmentOptions).toHaveText(
        employeeData.departmentOptions
    );

    console.log('===== DEPARTMENT OPTIONS VALIDATION =====');
    console.log('Expected Count:', employeeData.departmentOptions.length);
    console.log('Actual Count:', await departmentOptions.count());


    // Step 8: Enter complete employee details

    await employeeIdInput.fill(employeeData.id);

    await nameInput.fill(employeeData.name);

    await emailInput.fill(employeeData.email);

    await ageInput.fill(String(employeeData.age));

    await salaryInput.fill(String(employeeData.salary));

    await departmentDropdown.selectOption(
        employeeData.department.value
    );

    await activeCheckbox.setChecked(employeeData.isActive);

    console.log('===== EMPLOYEE DATA ENTRY =====');
    console.log('All employee details entered successfully');


    // Step 9: Verify browser field values

    await expect(employeeIdInput).toHaveValue(employeeData.id);

    await expect(nameInput).toHaveValue(employeeData.name);

    await expect(emailInput).toHaveValue(employeeData.email);

    await expect(ageInput).toHaveValue(
        String(employeeData.age)
    );

    await expect(salaryInput).toHaveValue(
        String(employeeData.salary)
    );

    await expect(departmentDropdown).toHaveValue(
        employeeData.department.value
    );

    await expect(activeCheckbox).toBeChecked();


    // Step 10: Retrieve complete actual employee object

    const actualEmployee = {
        id: await employeeIdInput.inputValue(),

        name: await nameInput.inputValue(),

        email: await emailInput.inputValue(),

        age: Number(await ageInput.inputValue()),

        salary: Number(await salaryInput.inputValue()),

        isActive: await activeCheckbox.isChecked(),

        department: {
            label: await departmentDropdown
                .locator('option:checked')
                .textContent(),

            value: await departmentDropdown.inputValue()
        },

        departmentOptions:
            await departmentOptions.allTextContents()
    };

    console.log('===== ACTUAL EMPLOYEE DATA =====');
    console.log(actualEmployee);


    // Step 11: Verify actual property data types

    expect(typeof actualEmployee.id).toBe('string');
    expect(typeof actualEmployee.name).toBe('string');
    expect(typeof actualEmployee.email).toBe('string');
    expect(typeof actualEmployee.age).toBe('number');
    expect(typeof actualEmployee.salary).toBe('number');
    expect(typeof actualEmployee.isActive).toBe('boolean');

    expect(typeof actualEmployee.department.label)
        .toBe('string');

    expect(typeof actualEmployee.department.value)
        .toBe('string');

    expect(
        Array.isArray(actualEmployee.departmentOptions)
    ).toBe(true);

    expect(Number.isFinite(actualEmployee.age)).toBe(true);
    expect(Number.isFinite(actualEmployee.salary)).toBe(true);

    console.log('===== ACTUAL DATA TYPE VALIDATION =====');
    console.log('All actual data types verified');


    // Step 12: Verify employee ID leading zeros

    expect(actualEmployee.id).toHaveLength(5);

    expect(actualEmployee.id.startsWith('00')).toBe(true);

    console.log('===== EMPLOYEE ID VALIDATION =====');
    console.log('Employee ID:', actualEmployee.id);
    console.log('ID Length:', actualEmployee.id.length);
    console.log('Leading Zeros Preserved:', actualEmployee.id.startsWith('00'));


    // Step 13: Compare nested object and array

    expect(actualEmployee.department)
        .toEqual(employeeData.department);

    expect(actualEmployee.departmentOptions)
        .toEqual(employeeData.departmentOptions);

    console.log('===== NESTED DATA VALIDATION =====');
    console.log('Department Label:', actualEmployee.department.label);
    console.log('Department Value:', actualEmployee.department.value);
    console.log('Department Array Length:', actualEmployee.departmentOptions.length);


    // Step 14: Compare complete employee objects

    expect(actualEmployee).toEqual(employeeData);

    expect(actualEmployee).toStrictEqual(employeeData);

    console.log('===== COMPLETE OBJECT COMPARISON =====');
    console.log('toEqual() comparison: Passed');
    console.log('toStrictEqual() comparison: Passed');


    // Step 15: Print final validation summary

    console.log('===== FINAL VALIDATION SUMMARY =====');

    console.log('Employee ID:', actualEmployee.id);
    console.log('Employee Name:', actualEmployee.name);
    console.log('Employee Email:', actualEmployee.email);
    console.log('Employee Age:', actualEmployee.age);
    console.log('Employee Salary:', actualEmployee.salary);
    console.log('Employee Active:', actualEmployee.isActive);
    console.log('Department:', actualEmployee.department.label);
    console.log('Department Code:', actualEmployee.department.value);

    console.log('Complete employee details verified successfully');

});
