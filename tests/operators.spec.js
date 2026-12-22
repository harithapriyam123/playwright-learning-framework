
const { test, expect } = require('@playwright/test');


// Load the Employee Payroll application

test.beforeEach(async ({ page }) => {

    await page.setContent(`

        <h1>Employee Payroll Calculator</h1>

        <label for="basicSalary">Basic Salary</label>
        <input id="basicSalary" type="number">

        <br><br>

        <label for="allowances">Allowances</label>
        <input id="allowances" type="number">

        <br><br>

        <label for="deductions">Deductions</label>
        <input id="deductions" type="number">

        <br><br>

        <button id="calculate" type="button">
            Calculate Salary
        </button>

        <hr>

        <p>
            Gross Salary:
            <span id="grossSalary">0</span>
        </p>

        <p>
            Net Monthly Salary:
            <span id="netSalary">0</span>
        </p>

        <p>
            Annual Salary:
            <span id="annualSalary">0</span>
        </p>

        <script>

            document.getElementById('calculate')
                .addEventListener('click', function() {

                    const basic = Number(
                        document.getElementById('basicSalary').value
                    );

                    const allowance = Number(
                        document.getElementById('allowances').value
                    );

                    const deduction = Number(
                        document.getElementById('deductions').value
                    );

                    const gross = basic + allowance;

                    const net = gross - deduction;

                    const annual = net * 12;

                    document.getElementById('grossSalary')
                        .textContent = gross;

                    document.getElementById('netSalary')
                        .textContent = net;

                    document.getElementById('annualSalary')
                        .textContent = annual;

                });

        </script>

    `);

    console.log('Employee Payroll Calculator loaded');

});


// TEST CASE 1 - Arithmetic Operators

test('OPR_001 - Verify employee salary calculations', async ({ page }) => {

    console.log('==============================');
    console.log('OPR_001 - ARITHMETIC OPERATORS');
    console.log('==============================');


    // Step 1 - Verify page heading

    await expect(
        page.getByRole('heading', {
            name: 'Employee Payroll Calculator'
        })
    ).toBeVisible();


    // Step 2 - Define test data

    const basicSalary = 40000;
    const allowances = 15000;
    const deductions = 5000;


    // Step 3 - Enter test data

    await page.getByLabel('Basic Salary')
        .fill(String(basicSalary));

    await page.getByLabel('Allowances')
        .fill(String(allowances));

    await page.getByLabel('Deductions')
        .fill(String(deductions));


    // Step 4 - Retrieve actual input values

    const actualBasicSalary = Number(
        await page.locator('#basicSalary').inputValue()
    );

    const actualAllowances = Number(
        await page.locator('#allowances').inputValue()
    );

    const actualDeductions = Number(
        await page.locator('#deductions').inputValue()
    );


    console.log('Basic Salary:', actualBasicSalary);
    console.log('Allowances:', actualAllowances);
    console.log('Deductions:', actualDeductions);


    // Step 5 - Validate entered values

    expect(actualBasicSalary).toBe(basicSalary);

    expect(actualAllowances).toBe(allowances);

    expect(actualDeductions).toBe(deductions);


    // Step 6 - Calculate expected results

    const expectedGrossSalary =
        basicSalary + allowances;

    const expectedNetSalary =
        expectedGrossSalary - deductions;

    const expectedAnnualSalary =
        expectedNetSalary * 12;


    console.log('===== EXPECTED RESULTS =====');

    console.log(
        'Expected Gross Salary:',
        expectedGrossSalary
    );

    console.log(
        'Expected Net Salary:',
        expectedNetSalary
    );

    console.log(
        'Expected Annual Salary:',
        expectedAnnualSalary
    );


    // Step 7 - Click Calculate Salary

    await page.getByRole('button', {
        name: 'Calculate Salary'
    }).click();


    // Step 8 - Verify displayed results

    await expect(
        page.locator('#grossSalary')
    ).toHaveText(String(expectedGrossSalary));

    await expect(
        page.locator('#netSalary')
    ).toHaveText(String(expectedNetSalary));

    await expect(
        page.locator('#annualSalary')
    ).toHaveText(String(expectedAnnualSalary));


    // Step 9 - Retrieve actual calculated results

    const actualGrossSalary = Number(
        await page.locator('#grossSalary').innerText()
    );

    const actualNetSalary = Number(
        await page.locator('#netSalary').innerText()
    );

    const actualAnnualSalary = Number(
        await page.locator('#annualSalary').innerText()
    );


    console.log('===== ACTUAL RESULTS =====');

    console.log('Actual Gross Salary:', actualGrossSalary);

    console.log('Actual Net Salary:', actualNetSalary);

    console.log('Actual Annual Salary:', actualAnnualSalary);


    // Step 10 - Validate numeric results

    expect(actualGrossSalary).toBe(expectedGrossSalary);

    expect(actualNetSalary).toBe(expectedNetSalary);

    expect(actualAnnualSalary).toBe(expectedAnnualSalary);


    // Step 11 - Validate fixed business expectations

    expect(actualGrossSalary).toBe(55000);

    expect(actualNetSalary).toBe(50000);

    expect(actualAnnualSalary).toBe(600000);


    // Step 12 - Final validation summary

    console.log('===== VALIDATION SUMMARY =====');

    console.log(
        'Gross Salary Matched:',
        actualGrossSalary === expectedGrossSalary
    );

    console.log(
        'Net Salary Matched:',
        actualNetSalary === expectedNetSalary
    );

    console.log(
        'Annual Salary Matched:',
        actualAnnualSalary === expectedAnnualSalary
    );


    console.log('==============================');
    console.log('OPR_001 - PASSED');
    console.log('==============================');

});



// TEST CASE 2 - Assignment Operators

test('OPR_002 - Verify revised employee salary calculations', async ({ page }) => {

    console.log('==============================');
    console.log('OPR_002 - ASSIGNMENT OPERATORS');
    console.log('==============================');


    // Step 1 - Verify application heading

    await expect(
        page.getByRole('heading', {
            name: 'Employee Payroll Calculator'
        })
    ).toBeVisible();


    // Step 2 - Define initial salary values

    let basicSalary = 40000;
    let allowances = 15000;
    let deductions = 5000;

    const incrementPercentage = 10;
    const additionalAllowance = 2000;
    const deductionReduction = 1000;


    console.log('===== INITIAL SALARY DETAILS =====');

    console.log('Initial Basic Salary:', basicSalary);
    console.log('Initial Allowances:', allowances);
    console.log('Initial Deductions:', deductions);


    // Step 3 - Enter initial salary details

    await page.getByLabel('Basic Salary')
        .fill(String(basicSalary));

    await page.getByLabel('Allowances')
        .fill(String(allowances));

    await page.getByLabel('Deductions')
        .fill(String(deductions));


    // Step 4 - Calculate initial salary

    await page.getByRole('button', {
        name: 'Calculate Salary'
    }).click();


    // Step 5 - Validate initial salary

    await expect(
        page.locator('#grossSalary')
    ).toHaveText('55000');

    await expect(
        page.locator('#netSalary')
    ).toHaveText('50000');

    await expect(
        page.locator('#annualSalary')
    ).toHaveText('600000');


    // Step 6 - Store initial salary results

    const initialGrossSalary = Number(
        await page.locator('#grossSalary').innerText()
    );

    const initialNetSalary = Number(
        await page.locator('#netSalary').innerText()
    );

    const initialAnnualSalary = Number(
        await page.locator('#annualSalary').innerText()
    );


    console.log('===== INITIAL CALCULATION =====');

    console.log('Initial Gross Salary:', initialGrossSalary);

    console.log('Initial Net Salary:', initialNetSalary);

    console.log('Initial Annual Salary:', initialAnnualSalary);


    // Step 7 - Calculate increment amount

    const incrementAmount =
        basicSalary * incrementPercentage / 100;


    // Step 8 - Apply assignment operators

    basicSalary += incrementAmount;

    allowances += additionalAllowance;

    deductions -= deductionReduction;


    console.log('===== SALARY REVISION DETAILS =====');

    console.log(
        'Increment Percentage:',
        incrementPercentage + '%'
    );

    console.log('Increment Amount:', incrementAmount);

    console.log('Additional Allowance:', additionalAllowance);

    console.log('Deduction Reduction:', deductionReduction);


    console.log('===== REVISED INPUT VALUES =====');

    console.log('Revised Basic Salary:', basicSalary);

    console.log('Revised Allowances:', allowances);

    console.log('Revised Deductions:', deductions);


    // Step 9 - Validate revised test data

    expect(basicSalary).toBe(44000);

    expect(allowances).toBe(17000);

    expect(deductions).toBe(4000);


    // Step 10 - Update browser input fields

    await page.getByLabel('Basic Salary')
        .fill(String(basicSalary));

    await page.getByLabel('Allowances')
        .fill(String(allowances));

    await page.getByLabel('Deductions')
        .fill(String(deductions));


    // Step 11 - Validate revised browser input values

    await expect(
        page.getByLabel('Basic Salary')
    ).toHaveValue('44000');

    await expect(
        page.getByLabel('Allowances')
    ).toHaveValue('17000');

    await expect(
        page.getByLabel('Deductions')
    ).toHaveValue('4000');


    // Step 12 - Calculate expected revised salary

    let expectedGrossSalary = basicSalary;

    expectedGrossSalary += allowances;


    let expectedNetSalary = expectedGrossSalary;

    expectedNetSalary -= deductions;


    let expectedAnnualSalary = expectedNetSalary;

    expectedAnnualSalary *= 12;


    console.log('===== EXPECTED REVISED RESULTS =====');

    console.log(
        'Expected Gross Salary:',
        expectedGrossSalary
    );

    console.log(
        'Expected Net Salary:',
        expectedNetSalary
    );

    console.log(
        'Expected Annual Salary:',
        expectedAnnualSalary
    );


    // Step 13 - Recalculate salary in the browser

    await page.getByRole('button', {
        name: 'Calculate Salary'
    }).click();


    // Step 14 - Verify displayed revised results

    await expect(
        page.locator('#grossSalary')
    ).toHaveText(String(expectedGrossSalary));

    await expect(
        page.locator('#netSalary')
    ).toHaveText(String(expectedNetSalary));

    await expect(
        page.locator('#annualSalary')
    ).toHaveText(String(expectedAnnualSalary));


    // Step 15 - Retrieve actual revised results

    const actualGrossSalary = Number(
        await page.locator('#grossSalary').innerText()
    );

    const actualNetSalary = Number(
        await page.locator('#netSalary').innerText()
    );

    const actualAnnualSalary = Number(
        await page.locator('#annualSalary').innerText()
    );


    console.log('===== ACTUAL REVISED RESULTS =====');

    console.log('Actual Gross Salary:', actualGrossSalary);

    console.log('Actual Net Salary:', actualNetSalary);

    console.log('Actual Annual Salary:', actualAnnualSalary);


    // Step 16 - Compare expected and actual results

    expect(actualGrossSalary).toBe(expectedGrossSalary);

    expect(actualNetSalary).toBe(expectedNetSalary);

    expect(actualAnnualSalary).toBe(expectedAnnualSalary);


    // Step 17 - Validate fixed business expectations

    expect(actualGrossSalary).toBe(61000);

    expect(actualNetSalary).toBe(57000);

    expect(actualAnnualSalary).toBe(684000);


    // Step 18 - Validate monthly salary using /=

    let calculatedMonthlySalary = actualAnnualSalary;

    calculatedMonthlySalary /= 12;

    expect(calculatedMonthlySalary).toBe(actualNetSalary);

    console.log('===== REVERSE SALARY VALIDATION =====');

    console.log(
        'Annual Salary Converted to Monthly:',
        calculatedMonthlySalary
    );


    // Step 19 - Calculate salary improvement

    let monthlySalaryIncrease = actualNetSalary;

    monthlySalaryIncrease -= initialNetSalary;

    let annualSalaryIncrease = actualAnnualSalary;

    annualSalaryIncrease -= initialAnnualSalary;


    let salaryIncreasePercentage = monthlySalaryIncrease;

    salaryIncreasePercentage /= initialNetSalary;

    salaryIncreasePercentage *= 100;


    console.log('===== SALARY IMPROVEMENT =====');

    console.log(
        'Monthly Salary Increase:',
        monthlySalaryIncrease
    );

    console.log(
        'Annual Salary Increase:',
        annualSalaryIncrease
    );

    console.log(
        'Net Salary Increase Percentage:',
        salaryIncreasePercentage.toFixed(2) + '%'
    );


    // Step 20 - Validate salary improvement

    expect(monthlySalaryIncrease).toBe(7000);

    expect(annualSalaryIncrease).toBe(84000);

    expect(salaryIncreasePercentage).toBeCloseTo(14, 2);


    console.log('===== VALIDATION SUMMARY =====');

    console.log(
        'Gross Salary Matched:',
        actualGrossSalary === expectedGrossSalary
    );

    console.log(
        'Net Salary Matched:',
        actualNetSalary === expectedNetSalary
    );

    console.log(
        'Annual Salary Matched:',
        actualAnnualSalary === expectedAnnualSalary
    );

    console.log(
        'Salary Increased:',
        actualNetSalary > initialNetSalary
    );


    console.log('==============================');
    console.log('OPR_002 - PASSED');
    console.log('==============================');

});


// TEST CASE 3 - Comparison Operators and BVA

test('OPR_003 - Verify employee age boundary validation', async ({ page }) => {

    // Load the Employee Age Validation application

    await page.setContent(`

        <h1>Employee Age Validation</h1>

        <label for="employeeAge">Employee Age</label>

        <input id="employeeAge" type="number">

        <br><br>

        <button id="validateAge" type="button">
            Validate Age
        </button>

        <hr>

        <p>
            Minimum Age Validation:
            <span id="minimumResult">Pending</span>
        </p>

        <p>
            Maximum Age Validation:
            <span id="maximumResult">Pending</span>
        </p>

        <p>
            Eligibility Status:
            <span id="eligibilityStatus">Pending</span>
        </p>

        <p id="validationMessage"></p>

        <script>

            document.getElementById('validateAge')
                .addEventListener('click', function() {

                    const rawAge =
                        document.getElementById('employeeAge').value;

                    const age = Number(rawAge);

                    const minimumValid =
                        rawAge !== '' && age >= 18;

                    const maximumValid =
                        rawAge !== '' && age <= 60;

                    const eligible =
                        minimumValid &&
                        maximumValid &&
                        Number.isInteger(age);

                    document.getElementById('minimumResult')
                        .textContent = minimumValid;

                    document.getElementById('maximumResult')
                        .textContent = maximumValid;

                    document.getElementById('eligibilityStatus')
                        .textContent = eligible
                            ? 'Eligible'
                            : 'Not Eligible';

                    document.getElementById('validationMessage')
                        .textContent = eligible
                            ? 'Age validation successful'
                            : 'Age must be a whole number between 18 and 60';

                });

        </script>

    `);


    console.log('==============================');
    console.log('OPR_003 - COMPARISON OPERATORS');
    console.log('==============================');

    console.log('Employee Age Validation page loaded');


    // Step 1 - Verify application heading

    await expect(
        page.getByRole('heading', {
            name: 'Employee Age Validation'
        })
    ).toBeVisible();


    // Step 2 - Define business requirements

    const minimumAge = 18;
    const maximumAge = 60;

    console.log('Minimum Permitted Age:', minimumAge);

    console.log('Maximum Permitted Age:', maximumAge);


    // Step 3 - Define boundary test data

    const boundaryScenarios = [

        {
            id: 'BVA_001',
            age: minimumAge - 1,
            expectedEligible: false
        },

        {
            id: 'BVA_002',
            age: minimumAge,
            expectedEligible: true
        },

        {
            id: 'BVA_003',
            age: minimumAge + 1,
            expectedEligible: true
        },

        {
            id: 'BVA_004',
            age: maximumAge - 1,
            expectedEligible: true
        },

        {
            id: 'BVA_005',
            age: maximumAge,
            expectedEligible: true
        },

        {
            id: 'BVA_006',
            age: maximumAge + 1,
            expectedEligible: false
        }

    ];


    // Step 4 - Initialize execution counters

    let validatedScenarios = 0;

    let eligibleEmployees = 0;

    let ineligibleEmployees = 0;


    // Step 5 - Execute all boundary scenarios

    for (const scenario of boundaryScenarios) {

        console.log('==============================');

        console.log('Scenario ID:', scenario.id);

        console.log('Test Age:', scenario.age);


        // Enter employee age

        await page.getByLabel('Employee Age')
            .fill(String(scenario.age));


        // Retrieve actual browser input value

        const actualAge = Number(
            await page.getByLabel('Employee Age')
                .inputValue()
        );


        // Validate numeric value and data type

        expect(actualAge).toBe(scenario.age);

        expect(typeof actualAge).toBe('number');


        // Calculate expected comparison results

        const expectedMinimumValidation =
            actualAge >= minimumAge;

        const expectedMaximumValidation =
            actualAge <= maximumAge;

        const expectedEligibility =
            expectedMinimumValidation &&
            expectedMaximumValidation;


        // Compare with predefined business expectation

        expect(expectedEligibility)
            .toBe(scenario.expectedEligible);


        // Calculate expected status and message

        const expectedStatus =
            scenario.expectedEligible
                ? 'Eligible'
                : 'Not Eligible';

        const expectedMessage =
            scenario.expectedEligible
                ? 'Age validation successful'
                : 'Age must be a whole number between 18 and 60';


        // Click Validate Age

        await page.getByRole('button', {
            name: 'Validate Age'
        }).click();


        // Validate actual application results

        await expect(
            page.locator('#minimumResult')
        ).toHaveText(String(expectedMinimumValidation));

        await expect(
            page.locator('#maximumResult')
        ).toHaveText(String(expectedMaximumValidation));

        await expect(
            page.locator('#eligibilityStatus')
        ).toHaveText(expectedStatus);

        await expect(
            page.locator('#validationMessage')
        ).toHaveText(expectedMessage);


        // Retrieve actual eligibility status

        const actualStatus =
            await page.locator('#eligibilityStatus')
                .innerText();

        const actualEligible =
            actualStatus === 'Eligible';


        // Perform strict Boolean comparison

        expect(actualEligible)
            .toBe(scenario.expectedEligible);


        // Display comparison results

        console.log(
            'Minimum Age Validation:',
            expectedMinimumValidation
        );

        console.log(
            'Maximum Age Validation:',
            expectedMaximumValidation
        );

        console.log(
            'Expected Eligibility:',
            scenario.expectedEligible
        );

        console.log(
            'Actual Eligibility:',
            actualEligible
        );

        console.log(
            'Application Status:',
            actualStatus
        );

        console.log(
            'Result Matched:',
            actualEligible === scenario.expectedEligible
        );


        // Update counters

        validatedScenarios++;

        if (actualEligible) {

            eligibleEmployees++;

        } else {

            ineligibleEmployees++;

        }

        console.log('Scenario Result: PASS');

    }


    // Step 6 - Additional comparison validations

    console.log('==============================');
    console.log('STRICT COMPARISON VALIDATION');
    console.log('==============================');

    const numericAge = 18;
    const stringAge = '18';

    console.log('Numeric Age:', numericAge);

    console.log('String Age:', stringAge);

    console.log(
        'Loose Equality:',
        numericAge == stringAge
    );

    console.log(
        'Strict Equality:',
        numericAge === stringAge
    );

    console.log(
        'Strict Inequality:',
        numericAge !== stringAge
    );

    console.log(
        'Equality After Conversion:',
        numericAge === Number(stringAge)
    );


    expect(numericAge == stringAge).toBe(true);

    expect(numericAge === stringAge).toBe(false);

    expect(numericAge !== stringAge).toBe(true);

    expect(numericAge === Number(stringAge)).toBe(true);


    // Step 7 - Validate exclusive boundaries

    console.log('==============================');
    console.log('INCLUSIVE VS EXCLUSIVE BOUNDARIES');
    console.log('==============================');

    console.log('18 > 18:', 18 > minimumAge);

    console.log('18 >= 18:', 18 >= minimumAge);

    console.log('60 < 60:', 60 < maximumAge);

    console.log('60 <= 60:', 60 <= maximumAge);


    expect(18 > minimumAge).toBe(false);

    expect(18 >= minimumAge).toBe(true);

    expect(60 < maximumAge).toBe(false);

    expect(60 <= maximumAge).toBe(true);


    // Step 8 - Verify execution summary

    expect(validatedScenarios)
        .toBe(boundaryScenarios.length);

    expect(eligibleEmployees).toBe(4);

    expect(ineligibleEmployees).toBe(2);

    expect(eligibleEmployees + ineligibleEmployees)
        .toBe(validatedScenarios);


    console.log('==============================');
    console.log('BOUNDARY VALIDATION SUMMARY');
    console.log('==============================');

    console.log(
        'Total Boundary Scenarios:',
        boundaryScenarios.length
    );

    console.log(
        'Successfully Validated:',
        validatedScenarios
    );

    console.log(
        'Eligible Employees:',
        eligibleEmployees
    );

    console.log(
        'Ineligible Employees:',
        ineligibleEmployees
    );

    console.log(
        'Scenario Pass Percentage:',
        (validatedScenarios / boundaryScenarios.length) * 100 + '%'
    );


    console.log('==============================');
    console.log('OPR_003 - PASSED');
    console.log('==============================');

});



// TEST CASE 4 - Logical Operators

test('OPR_004 - Verify logical conditions and access validation', async ({ page }) => {

    test.setTimeout(180000);

    // Load Employee Portal Login application

    await page.setContent(`

        <h1>Employee Portal Login</h1>

        <label for="username">Username</label>
        <input id="username" type="text">

        <br><br>

        <label for="password">Password</label>
        <input id="password" type="password">

        <br><br>

        <p>CAPTCHA Code: DEMO01</p>

        <label for="captcha">CAPTCHA</label>
        <input id="captcha" type="text">

        <br><br>

        <label for="role">User Role</label>

        <select id="role">

            <option value="Admin">Admin</option>

            <option value="HR Manager">HR Manager</option>

            <option value="Employee">Employee</option>

        </select>

        <br><br>

        <input id="locked" type="checkbox">

        <label for="locked">Account Locked</label>

        <br><br>

        <button id="login" type="button">
            Login
        </button>

        <hr>

        <p>
            Mandatory Fields:
            <span id="mandatoryResult">Pending</span>
        </p>

        <p>
            Authentication:
            <span id="authenticationResult">Pending</span>
        </p>

        <p>
            Role Permission:
            <span id="roleResult">Pending</span>
        </p>

        <p>
            Account Unlocked:
            <span id="accountResult">Pending</span>
        </p>

        <p>
            Access Status:
            <span id="accessStatus">Pending</span>
        </p>

        <p id="validationMessage"></p>

        <script>

            document.getElementById('login')
                .addEventListener('click', function() {

                    const username =
                        document.getElementById('username').value;

                    const password =
                        document.getElementById('password').value;

                    const captcha =
                        document.getElementById('captcha').value;

                    const role =
                        document.getElementById('role').value;

                    const accountLocked =
                        document.getElementById('locked').checked;


                    // Logical AND - Mandatory fields

                    const mandatoryValid =
                        username.trim() !== '' &&
                        password !== '' &&
                        captcha.trim() !== '';


                    // Logical AND - Authentication

                    const authenticated =
                        mandatoryValid &&
                        username === 'TestUser' &&
                        password === 'Test@123' &&
                        captcha === 'DEMO01';


                    // Logical OR - Role permission

                    const authorizedRole =
                        role === 'Admin' ||
                        role === 'HR Manager';


                    // Logical NOT - Account status

                    const accountUnlocked =
                        !accountLocked;


                    // Combined logical operators

                    const accessGranted =
                        mandatoryValid &&
                        authenticated &&
                        authorizedRole &&
                        accountUnlocked;


                    document.getElementById('mandatoryResult')
                        .textContent = mandatoryValid;

                    document.getElementById('authenticationResult')
                        .textContent = authenticated;

                    document.getElementById('roleResult')
                        .textContent = authorizedRole;

                    document.getElementById('accountResult')
                        .textContent = accountUnlocked;

                    document.getElementById('accessStatus')
                        .textContent = accessGranted
                            ? 'Access Granted'
                            : 'Access Denied';


                    let message;

                    if (!mandatoryValid) {

                        message = 'Mandatory fields are required';

                    } else if (!authenticated) {

                        message = 'Invalid login credentials';

                    } else if (accountLocked) {

                        message = 'Account is locked';

                    } else if (!authorizedRole) {

                        message = 'Unauthorized role';

                    } else {

                        message = 'Login successful';

                    }

                    document.getElementById('validationMessage')
                        .textContent = message;

                });

        </script>

    `);


    console.log('==============================');
    console.log('OPR_004 - LOGICAL OPERATORS');
    console.log('==============================');

    console.log('Employee Portal Login page loaded');


    // Step 1 - Verify application heading

    await expect(
        page.getByRole('heading', {
            name: 'Employee Portal Login'
        })
    ).toBeVisible();


    // Step 2 - Define valid credentials

    const validUsername = 'TestUser';
    const validPassword = 'Test@123';
    const validCaptcha = 'DEMO01';


    // Step 3 - Define default test data

    const defaultData = {
        username: validUsername,
        password: validPassword,
        captcha: validCaptcha,
        role: 'Admin',
        locked: false,
        expectedAccess: true,
        expectedMessage: 'Login successful'
    };


    // Step 4 - Define logical test scenarios

    const scenarios = [

        {
            ...defaultData,
            id: 'LOG_001',
            description: 'Valid Admin login'
        },

        {
            ...defaultData,
            id: 'LOG_002',
            description: 'Valid HR Manager login',
            role: 'HR Manager'
        },

        {
            ...defaultData,
            id: 'LOG_003',
            description: 'Empty username',
            username: '',
            expectedAccess: false,
            expectedMessage: 'Mandatory fields are required'
        },

        {
            ...defaultData,
            id: 'LOG_004',
            description: 'Empty password',
            password: '',
            expectedAccess: false,
            expectedMessage: 'Mandatory fields are required'
        },

        {
            ...defaultData,
            id: 'LOG_005',
            description: 'Empty CAPTCHA',
            captcha: '',
            expectedAccess: false,
            expectedMessage: 'Mandatory fields are required'
        },

        {
            ...defaultData,
            id: 'LOG_006',
            description: 'Incorrect username',
            username: 'WrongUser',
            expectedAccess: false,
            expectedMessage: 'Invalid login credentials'
        },

        {
            ...defaultData,
            id: 'LOG_007',
            description: 'Incorrect password',
            password: 'WrongPassword',
            expectedAccess: false,
            expectedMessage: 'Invalid login credentials'
        },

        {
            ...defaultData,
            id: 'LOG_008',
            description: 'Incorrect CAPTCHA',
            captcha: 'WRONG1',
            expectedAccess: false,
            expectedMessage: 'Invalid login credentials'
        },

        {
            ...defaultData,
            id: 'LOG_009',
            description: 'Unauthorized Employee role',
            role: 'Employee',
            expectedAccess: false,
            expectedMessage: 'Unauthorized role'
        },

        {
            ...defaultData,
            id: 'LOG_010',
            description: 'Locked Admin account',
            locked: true,
            expectedAccess: false,
            expectedMessage: 'Account is locked'
        }

    ];


    // Step 5 - Initialize execution counters

    let validatedScenarios = 0;

    let accessGrantedCount = 0;

    let accessDeniedCount = 0;


    // Step 6 - Execute all logical scenarios

    for (const scenario of scenarios) {

        console.log('==============================');

        console.log('Scenario ID:', scenario.id);

        console.log('Description:', scenario.description);


        // Enter test data

        await page.locator('#username')
            .fill(scenario.username);

        await page.locator('#password')
            .fill(scenario.password);

        await page.locator('#captcha')
            .fill(scenario.captcha);

        await page.locator('#role')
            .selectOption(scenario.role);

        await page.locator('#locked')
            .setChecked(scenario.locked);


        // Retrieve browser input values

        const actualUsername =
            await page.locator('#username').inputValue();

        const actualPassword =
            await page.locator('#password').inputValue();

        const actualCaptcha =
            await page.locator('#captcha').inputValue();

        const actualRole =
            await page.locator('#role').inputValue();

        const actualLocked =
            await page.locator('#locked').isChecked();


        // Validate browser input values

        expect(actualUsername).toBe(scenario.username);

        expect(actualPassword).toBe(scenario.password);

        expect(actualCaptcha).toBe(scenario.captcha);

        expect(actualRole).toBe(scenario.role);

        expect(actualLocked).toBe(scenario.locked);


        // Logical AND - Mandatory fields

        const expectedMandatory =
            actualUsername.trim() !== '' &&
            actualPassword !== '' &&
            actualCaptcha.trim() !== '';


        // Logical AND - Authentication

        const expectedAuthentication =
            expectedMandatory &&
            actualUsername === validUsername &&
            actualPassword === validPassword &&
            actualCaptcha === validCaptcha;


        // Logical OR - Role permission

        const expectedRolePermission =
            actualRole === 'Admin' ||
            actualRole === 'HR Manager';


        // Logical NOT - Account status

        const expectedAccountUnlocked =
            !actualLocked;


        // Combined logical conditions

        const expectedAccess =
            expectedMandatory &&
            expectedAuthentication &&
            expectedRolePermission &&
            expectedAccountUnlocked;


        // Validate against predefined business expectation

        expect(expectedAccess)
            .toBe(scenario.expectedAccess);


        // Click Login

        await page.getByRole('button', {
            name: 'Login',
            exact: true
        }).click();


        // Verify application validation results

        await expect(
            page.locator('#mandatoryResult')
        ).toHaveText(String(expectedMandatory));

        await expect(
            page.locator('#authenticationResult')
        ).toHaveText(String(expectedAuthentication));

        await expect(
            page.locator('#roleResult')
        ).toHaveText(String(expectedRolePermission));

        await expect(
            page.locator('#accountResult')
        ).toHaveText(String(expectedAccountUnlocked));


        // Validate final access status

        const expectedStatus =
            scenario.expectedAccess
                ? 'Access Granted'
                : 'Access Denied';

        await expect(
            page.locator('#accessStatus')
        ).toHaveText(expectedStatus);


        // Validate application message

        await expect(
            page.locator('#validationMessage')
        ).toHaveText(scenario.expectedMessage);


        // Retrieve actual application results

        const actualStatus =
            await page.locator('#accessStatus').innerText();

        const actualAccess =
            actualStatus === 'Access Granted';

        const actualMessage =
            await page.locator('#validationMessage').innerText();


        // Compare expected and actual results

        expect(actualAccess)
            .toBe(scenario.expectedAccess);

        expect(actualMessage)
            .toBe(scenario.expectedMessage);


        // Display execution details

        console.log('Mandatory Fields Valid:', expectedMandatory);

        console.log('Authentication Valid:', expectedAuthentication);

        console.log('Role Permission:', expectedRolePermission);

        console.log('Account Unlocked:', expectedAccountUnlocked);

        console.log('Expected Access:', scenario.expectedAccess);

        console.log('Actual Access:', actualAccess);

        console.log('Application Status:', actualStatus);

        console.log('Validation Message:', actualMessage);

        console.log(
            'Result Matched:',
            actualAccess === scenario.expectedAccess
        );


        // Update execution counters

        validatedScenarios++;

        if (actualAccess) {

            accessGrantedCount++;

        } else {

            accessDeniedCount++;

        }

        console.log('Scenario Result: PASS');

    }


    // Step 7 - Validate execution counters

    expect(validatedScenarios).toBe(10);

    expect(accessGrantedCount).toBe(2);

    expect(accessDeniedCount).toBe(8);

    expect(
        accessGrantedCount + accessDeniedCount
    ).toBe(validatedScenarios);


    // Step 8 - Calculate pass percentage

    const scenarioPassPercentage =
        validatedScenarios / scenarios.length * 100;

    expect(scenarioPassPercentage).toBe(100);


    console.log('==============================');
    console.log('LOGICAL VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Access Granted Scenarios:', accessGrantedCount);

    console.log('Access Denied Scenarios:', accessDeniedCount);

    console.log(
        'Scenario Pass Percentage:',
        scenarioPassPercentage + '%'
    );


    console.log('==============================');
    console.log('OPR_004 - PASSED');
    console.log('==============================');

});



// TEST CASE 5 - Increment and Decrement Operators

test('OPR_005 - Verify shopping cart quantity and price calculations', async ({ page }) => {

    test.setTimeout(120000);


    // Load Shopping Cart application

    await page.setContent(`

        <h1>Shopping Cart</h1>

        <h2>USB Keyboard</h2>

        <p>
            Unit Price:
            <span id="unitPrice">500</span>
        </p>

        <p>Minimum Quantity: 1</p>

        <p>Maximum Quantity: 5</p>

        <button id="decrease" type="button">-</button>

        <span id="quantity">1</span>

        <button id="increase" type="button">+</button>

        <hr>

        <p>
            Total Price:
            <span id="totalPrice">500</span>
        </p>

        <p id="quantityMessage"></p>

        <button id="reset" type="button">
            Reset Cart
        </button>

        <script>

            const unitPrice = 500;

            const minimumQuantity = 1;

            const maximumQuantity = 5;

            let quantity = 1;


            function updateCart() {

                document.getElementById('quantity')
                    .textContent = quantity;

                document.getElementById('totalPrice')
                    .textContent = unitPrice * quantity;

                document.getElementById('decrease')
                    .disabled = quantity <= minimumQuantity;

                document.getElementById('increase')
                    .disabled = quantity >= maximumQuantity;


                let message;

                if (quantity <= minimumQuantity) {

                    message = 'Minimum quantity reached';

                } else if (quantity >= maximumQuantity) {

                    message = 'Maximum quantity reached';

                } else {

                    message = 'Quantity updated successfully';

                }

                document.getElementById('quantityMessage')
                    .textContent = message;

            }


            // Increment functionality

            document.getElementById('increase')
                .addEventListener('click', function() {

                    if (quantity < maximumQuantity) {

                        quantity++;

                        updateCart();

                    }

                });


            // Decrement functionality

            document.getElementById('decrease')
                .addEventListener('click', function() {

                    if (quantity > minimumQuantity) {

                        quantity--;

                        updateCart();

                    }

                });


            // Reset functionality

            document.getElementById('reset')
                .addEventListener('click', function() {

                    quantity = minimumQuantity;

                    updateCart();

                });


            updateCart();

        </script>

    `);


    console.log('==============================');
    console.log('OPR_005 - INCREMENT AND DECREMENT');
    console.log('==============================');

    console.log('Shopping Cart application loaded');


    // Step 1 - Verify page heading

    await expect(
        page.getByRole('heading', {
            name: 'Shopping Cart',
            exact: true
        })
    ).toBeVisible();


    // Step 2 - Define business expectations

    const unitPrice = 500;

    const minimumQuantity = 1;

    const maximumQuantity = 5;

    let expectedQuantity = minimumQuantity;

    let incrementOperations = 0;

    let decrementOperations = 0;

    let resetOperations = 0;


    // Step 3 - Define browser locators

    const increaseButton =
        page.locator('#increase');

    const decreaseButton =
        page.locator('#decrease');

    const quantityElement =
        page.locator('#quantity');

    const totalPriceElement =
        page.locator('#totalPrice');

    const quantityMessage =
        page.locator('#quantityMessage');


    // Step 4 - Validate initial cart state

    console.log('===== INITIAL CART STATE =====');

    await expect(
        page.locator('#unitPrice')
    ).toHaveText(String(unitPrice));

    await expect(quantityElement)
        .toHaveText('1');

    await expect(totalPriceElement)
        .toHaveText('500');

    await expect(decreaseButton)
        .toBeDisabled();

    await expect(increaseButton)
        .toBeEnabled();

    await expect(quantityMessage)
        .toHaveText('Minimum quantity reached');


    console.log('Unit Price:', unitPrice);

    console.log(
        'Initial Quantity:',
        await quantityElement.innerText()
    );

    console.log(
        'Initial Total Price:',
        await totalPriceElement.innerText()
    );

    console.log(
        'Decrease Button Disabled:',
        await decreaseButton.isDisabled()
    );

    console.log(
        'Increase Button Enabled:',
        await increaseButton.isEnabled()
    );


    // Step 5 - Increase quantity to maximum

    console.log('==============================');
    console.log('INCREMENT OPERATIONS');
    console.log('==============================');


    for (
        let index = minimumQuantity;
        index < maximumQuantity;
        index++
    ) {

        await expect(increaseButton)
            .toBeEnabled();


        // Click increment button

        await increaseButton.click();


        // Increment expected quantity

        expectedQuantity++;

        incrementOperations++;


        // Calculate expected total price

        const expectedTotalPrice =
            expectedQuantity * unitPrice;


        // Validate browser results

        await expect(quantityElement)
            .toHaveText(String(expectedQuantity));

        await expect(totalPriceElement)
            .toHaveText(String(expectedTotalPrice));


        // Retrieve actual results

        const actualQuantity = Number(
            await quantityElement.innerText()
        );

        const actualTotalPrice = Number(
            await totalPriceElement.innerText()
        );


        expect(actualQuantity)
            .toBe(expectedQuantity);

        expect(actualTotalPrice)
            .toBe(expectedTotalPrice);


        console.log(
            'Increment Operation:',
            incrementOperations
        );

        console.log('Expected Quantity:', expectedQuantity);

        console.log('Actual Quantity:', actualQuantity);

        console.log('Expected Total Price:', expectedTotalPrice);

        console.log('Actual Total Price:', actualTotalPrice);

        console.log('Validation Result: PASS');

        console.log('------------------------------');

    }


    // Step 6 - Verify maximum quantity restriction

    console.log('==============================');
    console.log('MAXIMUM QUANTITY VALIDATION');
    console.log('==============================');

    await expect(quantityElement)
        .toHaveText('5');

    await expect(totalPriceElement)
        .toHaveText('2500');

    await expect(increaseButton)
        .toBeDisabled();

    await expect(decreaseButton)
        .toBeEnabled();

    await expect(quantityMessage)
        .toHaveText('Maximum quantity reached');


    console.log('Maximum Quantity:', maximumQuantity);

    console.log(
        'Increase Button Disabled:',
        await increaseButton.isDisabled()
    );

    console.log(
        'Decrease Button Enabled:',
        await decreaseButton.isEnabled()
    );

    console.log(
        'Validation Message:',
        await quantityMessage.innerText()
    );


    // Step 7 - Decrease quantity to minimum

    console.log('==============================');
    console.log('DECREMENT OPERATIONS');
    console.log('==============================');


    for (
        let index = maximumQuantity;
        index > minimumQuantity;
        index--
    ) {

        await expect(decreaseButton)
            .toBeEnabled();


        // Click decrement button

        await decreaseButton.click();


        // Decrement expected quantity

        expectedQuantity--;

        decrementOperations++;


        // Calculate expected total price

        const expectedTotalPrice =
            expectedQuantity * unitPrice;


        // Validate browser results

        await expect(quantityElement)
            .toHaveText(String(expectedQuantity));

        await expect(totalPriceElement)
            .toHaveText(String(expectedTotalPrice));


        // Retrieve actual results

        const actualQuantity = Number(
            await quantityElement.innerText()
        );

        const actualTotalPrice = Number(
            await totalPriceElement.innerText()
        );


        expect(actualQuantity)
            .toBe(expectedQuantity);

        expect(actualTotalPrice)
            .toBe(expectedTotalPrice);


        console.log(
            'Decrement Operation:',
            decrementOperations
        );

        console.log('Expected Quantity:', expectedQuantity);

        console.log('Actual Quantity:', actualQuantity);

        console.log('Expected Total Price:', expectedTotalPrice);

        console.log('Actual Total Price:', actualTotalPrice);

        console.log('Validation Result: PASS');

        console.log('------------------------------');

    }


    // Step 8 - Verify minimum quantity restriction

    console.log('==============================');
    console.log('MINIMUM QUANTITY VALIDATION');
    console.log('==============================');

    await expect(quantityElement)
        .toHaveText('1');

    await expect(totalPriceElement)
        .toHaveText('500');

    await expect(decreaseButton)
        .toBeDisabled();

    await expect(increaseButton)
        .toBeEnabled();

    await expect(quantityMessage)
        .toHaveText('Minimum quantity reached');


    console.log('Minimum Quantity:', minimumQuantity);

    console.log(
        'Decrease Button Disabled:',
        await decreaseButton.isDisabled()
    );

    console.log(
        'Increase Button Enabled:',
        await increaseButton.isEnabled()
    );

    console.log(
        'Validation Message:',
        await quantityMessage.innerText()
    );


    // Step 9 - Prepare reset scenario

    console.log('==============================');
    console.log('RESET CART VALIDATION');
    console.log('==============================');


    await increaseButton.click();

    expectedQuantity++;

    incrementOperations++;


    await increaseButton.click();

    expectedQuantity++;

    incrementOperations++;


    await expect(quantityElement)
        .toHaveText('3');

    await expect(totalPriceElement)
        .toHaveText('1500');


    console.log('Quantity Before Reset:', expectedQuantity);

    console.log(
        'Total Price Before Reset:',
        await totalPriceElement.innerText()
    );


    // Step 10 - Reset the shopping cart

    await page.getByRole('button', {
        name: 'Reset Cart'
    }).click();


    expectedQuantity = minimumQuantity;

    resetOperations++;


    await expect(quantityElement)
        .toHaveText(String(expectedQuantity));

    await expect(totalPriceElement)
        .toHaveText('500');

    await expect(decreaseButton)
        .toBeDisabled();

    await expect(increaseButton)
        .toBeEnabled();

    await expect(quantityMessage)
        .toHaveText('Minimum quantity reached');


    console.log(
        'Quantity After Reset:',
        await quantityElement.innerText()
    );

    console.log(
        'Total Price After Reset:',
        await totalPriceElement.innerText()
    );


    // Step 11 - Prefix and postfix validation

    console.log('==============================');
    console.log('PREFIX AND POSTFIX VALIDATION');
    console.log('==============================');

    let counter = 5;

    const postfixResult = counter++;

    console.log('Postfix Returned Value:', postfixResult);

    console.log('Postfix Updated Counter:', counter);

    expect(postfixResult).toBe(5);

    expect(counter).toBe(6);


    counter = 5;

    const prefixResult = ++counter;

    console.log('Prefix Returned Value:', prefixResult);

    console.log('Prefix Updated Counter:', counter);

    expect(prefixResult).toBe(6);

    expect(counter).toBe(6);


    // Step 12 - Validate execution counters

    console.log('==============================');
    console.log('EXECUTION SUMMARY');
    console.log('==============================');

    const totalQuantityOperations =
        incrementOperations + decrementOperations;

    const totalCartOperations =
        totalQuantityOperations + resetOperations;


    expect(incrementOperations).toBe(6);

    expect(decrementOperations).toBe(4);

    expect(resetOperations).toBe(1);

    expect(totalQuantityOperations).toBe(10);

    expect(totalCartOperations).toBe(11);

    expect(expectedQuantity).toBe(1);


    console.log('Increment Operations:', incrementOperations);

    console.log('Decrement Operations:', decrementOperations);

    console.log('Reset Operations:', resetOperations);

    console.log('Total Quantity Operations:', totalQuantityOperations);

    console.log('Total Cart Operations:', totalCartOperations);

    console.log('Final Quantity:', expectedQuantity);

    console.log(
        'Final Total Price:',
        await totalPriceElement.innerText()
    );


    console.log('==============================');
    console.log('OPR_005 - PASSED');
    console.log('==============================');

});



// TEST CASE 6 - Ternary Operators

test('OPR_006 - Verify employee performance ratings', async ({ page }) => {

    test.setTimeout(120000);


    // Load Employee Performance Evaluation application

    await page.setContent(`

        <h1>Employee Performance Evaluation</h1>

        <p>Employee Name: Robert James</p>

        <label for="score">Performance Score</label>

        <input id="score" type="number">

        <br><br>

        <button id="evaluate" type="button">
            Evaluate Performance
        </button>

        <hr>

        <p>
            Score Valid:
            <span id="scoreValid">Pending</span>
        </p>

        <p>
            Performance Rating:
            <span id="rating">Pending</span>
        </p>

        <p>
            Evaluation Status:
            <span id="status">Pending</span>
        </p>

        <p>
            Bonus Eligibility:
            <span id="bonus">Pending</span>
        </p>

        <p id="validationMessage"></p>

        <script>

            document.getElementById('evaluate')
                .addEventListener('click', function() {

                    const rawScore =
                        document.getElementById('score').value;

                    const score = Number(rawScore);


                    // Validate score

                    const validScore =
                        rawScore.trim() !== '' &&
                        Number.isInteger(score) &&
                        score >= 0 &&
                        score <= 100;


                    // Nested ternary operator

                    const rating =
                        !validScore ? 'Invalid Score' :
                        score >= 90 ? 'Outstanding' :
                        score >= 75 ? 'Exceeds Expectations' :
                        score >= 60 ? 'Meets Expectations' :
                        score >= 50 ? 'Needs Improvement' :
                        'Unsatisfactory';


                    // Evaluation status

                    const status =
                        !validScore ? 'Invalid' :
                        score >= 50 ? 'Pass' : 'Fail';


                    // Bonus eligibility

                    const bonus =
                        validScore && score >= 90
                            ? 'Eligible'
                            : 'Not Eligible';


                    // Validation message

                    const message =
                        validScore
                            ? 'Performance evaluated successfully'
                            : 'Score must be a whole number between 0 and 100';


                    // Update browser results

                    document.getElementById('scoreValid')
                        .textContent = validScore;

                    document.getElementById('rating')
                        .textContent = rating;

                    document.getElementById('status')
                        .textContent = status;

                    document.getElementById('bonus')
                        .textContent = bonus;

                    document.getElementById('validationMessage')
                        .textContent = message;

                });

        </script>

    `);


    console.log('==============================');
    console.log('OPR_006 - TERNARY OPERATORS');
    console.log('==============================');

    console.log('Employee Performance Evaluation page loaded');


    // Step 1 - Verify application heading

    await expect(
        page.getByRole('heading', {
            name: 'Employee Performance Evaluation'
        })
    ).toBeVisible();


    // Step 2 - Define test scenarios

    const scenarios = [

        {
            id: 'TER_001',
            score: '0',
            rating: 'Unsatisfactory',
            status: 'Fail',
            bonus: 'Not Eligible'
        },

        {
            id: 'TER_002',
            score: '49',
            rating: 'Unsatisfactory',
            status: 'Fail',
            bonus: 'Not Eligible'
        },

        {
            id: 'TER_003',
            score: '50',
            rating: 'Needs Improvement',
            status: 'Pass',
            bonus: 'Not Eligible'
        },

        {
            id: 'TER_004',
            score: '59',
            rating: 'Needs Improvement',
            status: 'Pass',
            bonus: 'Not Eligible'
        },

        {
            id: 'TER_005',
            score: '60',
            rating: 'Meets Expectations',
            status: 'Pass',
            bonus: 'Not Eligible'
        },

        {
            id: 'TER_006',
            score: '74',
            rating: 'Meets Expectations',
            status: 'Pass',
            bonus: 'Not Eligible'
        },

        {
            id: 'TER_007',
            score: '75',
            rating: 'Exceeds Expectations',
            status: 'Pass',
            bonus: 'Not Eligible'
        },

        {
            id: 'TER_008',
            score: '89',
            rating: 'Exceeds Expectations',
            status: 'Pass',
            bonus: 'Not Eligible'
        },

        {
            id: 'TER_009',
            score: '90',
            rating: 'Outstanding',
            status: 'Pass',
            bonus: 'Eligible'
        },

        {
            id: 'TER_010',
            score: '100',
            rating: 'Outstanding',
            status: 'Pass',
            bonus: 'Eligible'
        },

        {
            id: 'TER_011',
            score: '-1',
            rating: 'Invalid Score',
            status: 'Invalid',
            bonus: 'Not Eligible'
        },

        {
            id: 'TER_012',
            score: '101',
            rating: 'Invalid Score',
            status: 'Invalid',
            bonus: 'Not Eligible'
        },

        {
            id: 'TER_013',
            score: '75.5',
            rating: 'Invalid Score',
            status: 'Invalid',
            bonus: 'Not Eligible'
        },

        {
            id: 'TER_014',
            score: '',
            rating: 'Invalid Score',
            status: 'Invalid',
            bonus: 'Not Eligible'
        }

    ];


    // Step 3 - Initialize execution counters

    let validatedScenarios = 0;

    let passedPerformanceCount = 0;

    let failedPerformanceCount = 0;

    let invalidScoreCount = 0;

    let bonusEligibleCount = 0;


    // Step 4 - Execute all scenarios

    for (const scenario of scenarios) {

        console.log('==============================');

        console.log('Scenario ID:', scenario.id);

        console.log(
            'Input Score:',
            scenario.score === '' ? 'Empty' : scenario.score
        );


        // Enter performance score

        await page.getByLabel('Performance Score')
            .fill(scenario.score);


        // Validate browser input

        await expect(
            page.getByLabel('Performance Score')
        ).toHaveValue(scenario.score);


        // Retrieve browser input

        const rawScore =
            await page.getByLabel('Performance Score')
                .inputValue();

        const actualScore = Number(rawScore);


        // Validate numeric input

        const validScore =
            rawScore.trim() !== '' &&
            Number.isInteger(actualScore) &&
            actualScore >= 0 &&
            actualScore <= 100;


        // Calculate expected rating using nested ternary

        const expectedRating =
            !validScore ? 'Invalid Score' :
            actualScore >= 90 ? 'Outstanding' :
            actualScore >= 75 ? 'Exceeds Expectations' :
            actualScore >= 60 ? 'Meets Expectations' :
            actualScore >= 50 ? 'Needs Improvement' :
            'Unsatisfactory';


        // Calculate expected status

        const expectedStatus =
            !validScore ? 'Invalid' :
            actualScore >= 50 ? 'Pass' : 'Fail';


        // Calculate expected bonus eligibility

        const expectedBonus =
            validScore && actualScore >= 90
                ? 'Eligible'
                : 'Not Eligible';


        // Calculate expected validation message

        const expectedMessage =
            validScore
                ? 'Performance evaluated successfully'
                : 'Score must be a whole number between 0 and 100';


        // Validate against predefined business expectations

        expect(expectedRating).toBe(scenario.rating);

        expect(expectedStatus).toBe(scenario.status);

        expect(expectedBonus).toBe(scenario.bonus);

        expect(validScore).toBe(
            scenario.status !== 'Invalid'
        );


        // Click Evaluate Performance

        await page.getByRole('button', {
            name: 'Evaluate Performance'
        }).click();


        // Validate browser results

        await expect(
            page.locator('#scoreValid')
        ).toHaveText(String(validScore));

        await expect(
            page.locator('#rating')
        ).toHaveText(scenario.rating);

        await expect(
            page.locator('#status')
        ).toHaveText(scenario.status);

        await expect(
            page.locator('#bonus')
        ).toHaveText(scenario.bonus);

        await expect(
            page.locator('#validationMessage')
        ).toHaveText(expectedMessage);


        // Retrieve actual application results

        const actualRating =
            await page.locator('#rating').innerText();

        const actualStatus =
            await page.locator('#status').innerText();

        const actualBonus =
            await page.locator('#bonus').innerText();


        // Compare expected and actual results

        expect(actualRating).toBe(expectedRating);

        expect(actualStatus).toBe(expectedStatus);

        expect(actualBonus).toBe(expectedBonus);


        // Display scenario results

        console.log('Score Valid:', validScore);

        console.log('Expected Rating:', expectedRating);

        console.log('Actual Rating:', actualRating);

        console.log('Evaluation Status:', actualStatus);

        console.log('Bonus Eligibility:', actualBonus);


        const resultMatched =
            actualRating === expectedRating &&
            actualStatus === expectedStatus &&
            actualBonus === expectedBonus;


        console.log('Result Matched:', resultMatched);

        expect(resultMatched).toBe(true);


        // Update execution counters

        validatedScenarios++;

        if (actualStatus === 'Pass') {

            passedPerformanceCount++;

        } else if (actualStatus === 'Fail') {

            failedPerformanceCount++;

        } else {

            invalidScoreCount++;

        }


        if (actualBonus === 'Eligible') {

            bonusEligibleCount++;

        }


        console.log('Scenario Result: PASS');

    }


    // Step 5 - Validate ternary branch execution

    console.log('==============================');
    console.log('TERNARY BRANCH VALIDATION');
    console.log('==============================');

    let trueBranchCount = 0;

    let falseBranchCount = 0;


    const trueResult =
        true ? ++trueBranchCount : ++falseBranchCount;

    expect(trueResult).toBe(1);

    expect(trueBranchCount).toBe(1);

    expect(falseBranchCount).toBe(0);


    console.log('True Condition Result:', trueResult);

    console.log('True Branch Count:', trueBranchCount);

    console.log('False Branch Count:', falseBranchCount);


    const falseResult =
        false ? ++trueBranchCount : ++falseBranchCount;

    expect(falseResult).toBe(1);

    expect(trueBranchCount).toBe(1);

    expect(falseBranchCount).toBe(1);


    console.log('False Condition Result:', falseResult);

    console.log('Final True Branch Count:', trueBranchCount);

    console.log('Final False Branch Count:', falseBranchCount);


    // Step 6 - Verify execution counters

    expect(validatedScenarios).toBe(14);

    expect(passedPerformanceCount).toBe(8);

    expect(failedPerformanceCount).toBe(2);

    expect(invalidScoreCount).toBe(4);

    expect(bonusEligibleCount).toBe(2);


    expect(
        passedPerformanceCount +
        failedPerformanceCount +
        invalidScoreCount
    ).toBe(validatedScenarios);


    // Step 7 - Calculate scenario pass percentage

    const scenarioPassPercentage =
        validatedScenarios / scenarios.length * 100;

    expect(scenarioPassPercentage).toBe(100);


    console.log('==============================');
    console.log('PERFORMANCE VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Performance Pass Count:', passedPerformanceCount);

    console.log('Performance Fail Count:', failedPerformanceCount);

    console.log('Invalid Score Count:', invalidScoreCount);

    console.log('Bonus Eligible Count:', bonusEligibleCount);

    console.log(
        'Scenario Pass Percentage:',
        scenarioPassPercentage + '%'
    );


    console.log('==============================');
    console.log('OPR_006 - PASSED');
    console.log('==============================');

});



// TEST CASE 7 - Nullish Coalescing Operators

test('OPR_007 - Verify employee profile default values', async ({ page }) => {

    test.setTimeout(120000);


    // Load Employee Profile application

    await page.setContent(`

        <h1>Employee Profile</h1>

        <label for="employee">Select Employee</label>

        <select id="employee">

            <option value="EMP001">John David</option>

            <option value="EMP002">Robert James</option>

            <option value="EMP003">David Smith</option>

            <option value="EMP004">Sarah Wilson</option>

            <option value="EMP005">James Martin</option>

        </select>

        <button id="loadEmployee" type="button">
            Load Employee
        </button>

        <hr>

        <p>
            Employee ID:
            <span id="employeeId">Pending</span>
        </p>

        <p>
            Employee Name:
            <span id="employeeName">Pending</span>
        </p>

        <p>
            Phone Number:
            <span id="phone">Pending</span>
        </p>

        <p>
            Department:
            <span id="department">Pending</span>
        </p>

        <p>
            Remaining Leaves:
            <span id="leaves">Pending</span>
        </p>

        <p>
            Active Status:
            <span id="active">Pending</span>
        </p>

        <p>
            Employee Status:
            <span id="status">Pending</span>
        </p>

        <p>
            Comments:
            <span id="comments">Pending</span>
        </p>

        <p id="validationMessage"></p>

        <script>

            const employees = {

                EMP001: {
                    name: 'John David',
                    phone: '9876543210',
                    department: 'HR',
                    leaves: 10,
                    active: true,
                    comments: 'Good performance'
                },

                EMP002: {
                    name: 'Robert James',
                    phone: null,
                    department: null,
                    leaves: null,
                    active: null,
                    comments: null
                },

                EMP003: {
                    name: 'David Smith'
                },

                EMP004: {
                    name: 'Sarah Wilson',
                    phone: '9876543211',
                    department: 'QA',
                    leaves: 0,
                    active: false,
                    comments: ''
                },

                EMP005: {
                    name: 'James Martin',
                    phone: null,
                    department: 'Development',
                    leaves: 0,
                    active: false
                }

            };


            document.getElementById('loadEmployee')
                .addEventListener('click', function() {

                    const employeeId =
                        document.getElementById('employee').value;

                    const employee = employees[employeeId];


                    // Apply nullish coalescing

                    const phone =
                        employee.phone ?? 'Not Provided';

                    const department =
                        employee.department ?? 'Unassigned';

                    const leaves =
                        employee.leaves ?? 12;

                    const active =
                        employee.active ?? true;

                    const comments =
                        employee.comments ?? 'No Comments';


                    const status =
                        active ? 'Active' : 'Inactive';


                    // Display employee details

                    document.getElementById('employeeId')
                        .textContent = employeeId;

                    document.getElementById('employeeName')
                        .textContent = employee.name;

                    document.getElementById('phone')
                        .textContent = phone;

                    document.getElementById('department')
                        .textContent = department;

                    document.getElementById('leaves')
                        .textContent = leaves;

                    document.getElementById('active')
                        .textContent = active;

                    document.getElementById('status')
                        .textContent = status;

                    document.getElementById('comments')
                        .textContent = comments;

                    document.getElementById('validationMessage')
                        .textContent = 'Employee profile loaded successfully';

                });

        </script>

    `);


    console.log('==============================');
    console.log('OPR_007 - NULLISH COALESCING');
    console.log('==============================');

    console.log('Employee Profile application loaded');


    // Step 1 - Verify application heading

    await expect(
        page.getByRole('heading', {
            name: 'Employee Profile'
        })
    ).toBeVisible();


    // Step 2 - Define expected employee data

    const scenarios = [

        {
            id: 'NUL_001',
            description: 'Complete employee details',
            employeeId: 'EMP001',
            name: 'John David',
            phone: '9876543210',
            department: 'HR',
            leaves: 10,
            active: true,
            comments: 'Good performance'
        },

        {
            id: 'NUL_002',
            description: 'Null employee details',
            employeeId: 'EMP002',
            name: 'Robert James',
            phone: 'Not Provided',
            department: 'Unassigned',
            leaves: 12,
            active: true,
            comments: 'No Comments'
        },

        {
            id: 'NUL_003',
            description: 'Undefined employee details',
            employeeId: 'EMP003',
            name: 'David Smith',
            phone: 'Not Provided',
            department: 'Unassigned',
            leaves: 12,
            active: true,
            comments: 'No Comments'
        },

        {
            id: 'NUL_004',
            description: 'Preserve falsy employee values',
            employeeId: 'EMP004',
            name: 'Sarah Wilson',
            phone: '9876543211',
            department: 'QA',
            leaves: 0,
            active: false,
            comments: ''
        },

        {
            id: 'NUL_005',
            description: 'Mixed nullish and falsy values',
            employeeId: 'EMP005',
            name: 'James Martin',
            phone: 'Not Provided',
            department: 'Development',
            leaves: 0,
            active: false,
            comments: 'No Comments'
        }

    ];


    // Step 3 - Initialize execution counters

    let validatedScenarios = 0;

    let zeroLeaveCount = 0;

    let inactiveEmployeeCount = 0;

    let defaultPhoneCount = 0;

    let defaultLeaveCount = 0;

    let emptyCommentCount = 0;


    // Step 4 - Execute employee profile scenarios

    for (const scenario of scenarios) {

        console.log('==============================');

        console.log('Scenario ID:', scenario.id);

        console.log('Description:', scenario.description);


        // Select employee

        await page.getByLabel('Select Employee')
            .selectOption(scenario.employeeId);


        await expect(
            page.getByLabel('Select Employee')
        ).toHaveValue(scenario.employeeId);


        // Load employee profile

        await page.getByRole('button', {
            name: 'Load Employee'
        }).click();


        // Validate browser results

        await expect(
            page.locator('#employeeId')
        ).toHaveText(scenario.employeeId);

        await expect(
            page.locator('#employeeName')
        ).toHaveText(scenario.name);

        await expect(
            page.locator('#phone')
        ).toHaveText(scenario.phone);

        await expect(
            page.locator('#department')
        ).toHaveText(scenario.department);

        await expect(
            page.locator('#leaves')
        ).toHaveText(String(scenario.leaves));

        await expect(
            page.locator('#active')
        ).toHaveText(String(scenario.active));

        await expect(
            page.locator('#comments')
        ).toHaveText(scenario.comments);


        const expectedStatus =
            scenario.active ? 'Active' : 'Inactive';


        await expect(
            page.locator('#status')
        ).toHaveText(expectedStatus);

        await expect(
            page.locator('#validationMessage')
        ).toHaveText('Employee profile loaded successfully');


        // Retrieve actual browser values

        const actualPhone =
            await page.locator('#phone').innerText();

        const actualDepartment =
            await page.locator('#department').innerText();

        const actualLeaves = Number(
            await page.locator('#leaves').innerText()
        );

        const actualActive =
            (await page.locator('#active').innerText())
                === 'true';

        const actualComments =
            await page.locator('#comments').innerText();

        const actualStatus =
            await page.locator('#status').innerText();


        // Validate actual data

        expect(actualPhone).toBe(scenario.phone);

        expect(actualDepartment).toBe(scenario.department);

        expect(actualLeaves).toBe(scenario.leaves);

        expect(actualActive).toBe(scenario.active);

        expect(actualComments).toBe(scenario.comments);

        expect(actualStatus).toBe(expectedStatus);


        // Validate data types

        expect(typeof actualLeaves).toBe('number');

        expect(typeof actualActive).toBe('boolean');

        expect(typeof actualComments).toBe('string');


        // Display employee details

        console.log('Employee ID:', scenario.employeeId);

        console.log('Employee Name:', scenario.name);

        console.log('Phone Number:', actualPhone);

        console.log('Department:', actualDepartment);

        console.log('Remaining Leaves:', actualLeaves);

        console.log('Active Status:', actualActive);

        console.log('Employee Status:', actualStatus);

        console.log(
            'Comments:',
            JSON.stringify(actualComments)
        );


        // Update execution counters

        validatedScenarios++;


        if (actualLeaves === 0) {

            zeroLeaveCount++;

        }


        if (actualActive === false) {

            inactiveEmployeeCount++;

        }


        if (actualPhone === 'Not Provided') {

            defaultPhoneCount++;

        }


        if (actualLeaves === 12) {

            defaultLeaveCount++;

        }


        if (actualComments === '') {

            emptyCommentCount++;

        }


        console.log('Scenario Result: PASS');

    }


    // Step 5 - Compare OR and nullish operators
    // inside the browser

    console.log('==============================');
    console.log('LOGICAL OR VS NULLISH COALESCING');
    console.log('==============================');


    const comparisonResults = await page.evaluate(() => {

        return {

            zeroUsingOR: 0 || 12,

            zeroUsingNullish: 0 ?? 12,

            falseUsingOR: false || true,

            falseUsingNullish: false ?? true,

            emptyUsingOR: '' || 'No Comments',

            emptyUsingNullish: '' ?? 'No Comments',

            nullUsingNullish: null ?? 'Default',

            undefinedUsingNullish: undefined ?? 'Default'

        };

    });


    console.log(
        'Zero Using OR:',
        comparisonResults.zeroUsingOR
    );

    console.log(
        'Zero Using Nullish:',
        comparisonResults.zeroUsingNullish
    );

    console.log(
        'False Using OR:',
        comparisonResults.falseUsingOR
    );

    console.log(
        'False Using Nullish:',
        comparisonResults.falseUsingNullish
    );

    console.log(
        'Empty String Using OR:',
        comparisonResults.emptyUsingOR
    );

    console.log(
        'Empty String Using Nullish:',
        JSON.stringify(comparisonResults.emptyUsingNullish)
    );

    console.log(
        'Null Using Nullish:',
        comparisonResults.nullUsingNullish
    );

    console.log(
        'Undefined Using Nullish:',
        comparisonResults.undefinedUsingNullish
    );


    expect(comparisonResults).toEqual({

        zeroUsingOR: 12,

        zeroUsingNullish: 0,

        falseUsingOR: true,

        falseUsingNullish: false,

        emptyUsingOR: 'No Comments',

        emptyUsingNullish: '',

        nullUsingNullish: 'Default',

        undefinedUsingNullish: 'Default'

    });


    // Step 6 - Nullish coalescing assignment

    console.log('==============================');
    console.log('NULLISH ASSIGNMENT VALIDATION');
    console.log('==============================');


    const assignmentResults = await page.evaluate(() => {

        let department = null;

        let timeout;

        let remainingLeaves = 0;

        let active = false;

        let comments = '';


        department ??= 'Human Resources';

        timeout ??= 30000;

        remainingLeaves ??= 12;

        active ??= true;

        comments ??= 'No Comments';


        return {

            department,

            timeout,

            remainingLeaves,

            active,

            comments

        };

    });


    expect(assignmentResults).toEqual({

        department: 'Human Resources',

        timeout: 30000,

        remainingLeaves: 0,

        active: false,

        comments: ''

    });


    console.log(
        'Assigned Department:',
        assignmentResults.department
    );

    console.log(
        'Assigned Timeout:',
        assignmentResults.timeout
    );

    console.log(
        'Remaining Leaves:',
        assignmentResults.remainingLeaves
    );

    console.log(
        'Active Status:',
        assignmentResults.active
    );

    console.log(
        'Comments:',
        JSON.stringify(assignmentResults.comments)
    );


    // Step 7 - Chained nullish coalescing

    console.log('==============================');
    console.log('CHAINED NULLISH VALIDATION');
    console.log('==============================');


    const primaryEmail = null;

    const secondaryEmail = undefined;

    const backupEmail = 'backup@example.com';


    const selectedEmail =
        primaryEmail ??
        secondaryEmail ??
        backupEmail ??
        'No Email Available';


    expect(selectedEmail).toBe('backup@example.com');


    console.log('Primary Email:', primaryEmail);

    console.log('Secondary Email:', secondaryEmail);

    console.log('Backup Email:', backupEmail);

    console.log('Selected Email:', selectedEmail);


    // Step 8 - Verify execution counters

    expect(validatedScenarios).toBe(5);

    expect(zeroLeaveCount).toBe(2);

    expect(inactiveEmployeeCount).toBe(2);

    expect(defaultPhoneCount).toBe(3);

    expect(defaultLeaveCount).toBe(2);

    expect(emptyCommentCount).toBe(1);


    // Step 9 - Display final execution summary

    console.log('==============================');
    console.log('NULLISH VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Zero Leave Balances Preserved:', zeroLeaveCount);

    console.log('Inactive Statuses Preserved:', inactiveEmployeeCount);

    console.log('Default Phone Values:', defaultPhoneCount);

    console.log('Default Leave Balances:', defaultLeaveCount);

    console.log('Empty Comments Preserved:', emptyCommentCount);


    const scenarioPassPercentage =
        validatedScenarios / scenarios.length * 100;

    expect(scenarioPassPercentage).toBe(100);


    console.log(
        'Scenario Pass Percentage:',
        scenarioPassPercentage + '%'
    );


    console.log('==============================');
    console.log('OPR_007 - PASSED');
    console.log('==============================');

});



// TEST CASE 8 - Optional Chaining Operators

test('OPR_008 - Verify nested employee details and optional data', async ({ page }) => {

    test.setTimeout(120000);


    // Load Employee Details application

    await page.setContent(`

        <h1>Employee Details</h1>

        <label for="scenario">Select Response Scenario</label>

        <select id="scenario">

            <option value="OPT_001">Complete Employee</option>

            <option value="OPT_002">Missing Manager</option>

            <option value="OPT_003">Null Department</option>

            <option value="OPT_004">Empty Projects</option>

            <option value="OPT_005">Missing Employee</option>

            <option value="OPT_006">Failed Response</option>

        </select>

        <button id="loadDetails" type="button">
            Load Details
        </button>

        <hr>

        <p>
            Response Status:
            <span id="responseStatus">Pending</span>
        </p>

        <p>
            Employee ID:
            <span id="employeeId">Pending</span>
        </p>

        <p>
            Employee Name:
            <span id="employeeName">Pending</span>
        </p>

        <p>
            Department:
            <span id="department">Pending</span>
        </p>

        <p>
            Manager:
            <span id="manager">Pending</span>
        </p>

        <p>
            City:
            <span id="city">Pending</span>
        </p>

        <p>
            Phone:
            <span id="phone">Pending</span>
        </p>

        <p>
            Primary Project:
            <span id="project">Pending</span>
        </p>

        <p>
            Remaining Leaves:
            <span id="leaves">Pending</span>
        </p>

        <p>
            Active Status:
            <span id="active">Pending</span>
        </p>

        <p id="validationMessage"></p>

        <script>

            // Simulated API responses

            const responses = {

                OPT_001: {

                    status: 200,

                    data: {

                        employee: {

                            id: 'EMP001',

                            name: 'Robert James',

                            department: {

                                name: 'Development',

                                manager: {
                                    name: 'John David'
                                }

                            },

                            address: {
                                city: 'Bengaluru'
                            },

                            contact: {
                                phone: '9000000001'
                            },

                            projects: [
                                {
                                    name: 'Employee Portal'
                                }
                            ],

                            leaves: 10,

                            active: true

                        }

                    }

                },


                OPT_002: {

                    status: 200,

                    data: {

                        employee: {

                            id: 'EMP002',

                            name: 'Sarah Wilson',

                            department: {
                                name: 'Quality Assurance'
                            },

                            address: {
                                city: 'Hyderabad'
                            },

                            contact: {
                                phone: '9000000002'
                            },

                            projects: [
                                {
                                    name: 'Automation Framework'
                                }
                            ],

                            leaves: 8,

                            active: true

                        }

                    }

                },


                OPT_003: {

                    status: 200,

                    data: {

                        employee: {

                            id: 'EMP003',

                            name: 'David Smith',

                            department: null,

                            address: null,

                            contact: null,

                            projects: null,

                            leaves: null,

                            active: null

                        }

                    }

                },


                OPT_004: {

                    status: 200,

                    data: {

                        employee: {

                            id: 'EMP004',

                            name: 'James Martin',

                            department: {
                                name: 'HR'
                            },

                            projects: [],

                            leaves: 0,

                            active: false

                        }

                    }

                },


                OPT_005: {

                    status: 404,

                    data: {
                        employee: null
                    },

                    error: {
                        message: 'Employee Not Found'
                    }

                },


                OPT_006: {

                    status: 503,

                    data: null,

                    error: {
                        message: 'Service Unavailable'
                    }

                }

            };


            document.getElementById('loadDetails')
                .addEventListener('click', function() {

                    const selectedScenario =
                        document.getElementById('scenario').value;


                    const response =
                        responses[selectedScenario];


                    // Access nested employee object

                    const employee =
                        response?.data?.employee;


                    // Optional chaining with defaults

                    const employeeId =
                        employee?.id ?? 'Not Available';

                    const employeeName =
                        employee?.name ?? 'Not Available';

                    const department =
                        employee?.department?.name ?? 'Unassigned';

                    const manager =
                        employee?.department?.manager?.name
                            ?? 'Not Assigned';

                    const city =
                        employee?.address?.city ?? 'Not Available';

                    const phone =
                        employee?.contact?.phone ?? 'Not Provided';


                    // Optional chaining with arrays

                    const project =
                        employee?.projects?.[0]?.name
                            ?? 'No Project';


                    // Preserve zero and false

                    const leaves =
                        employee?.leaves ?? 12;

                    const active =
                        employee?.active ?? true;


                    const message =
                        employee
                            ? 'Employee details loaded successfully'
                            : response?.error?.message
                                ?? 'Unknown Error';


                    // Display browser results

                    document.getElementById('responseStatus')
                        .textContent = response?.status ?? 'Unknown';

                    document.getElementById('employeeId')
                        .textContent = employeeId;

                    document.getElementById('employeeName')
                        .textContent = employeeName;

                    document.getElementById('department')
                        .textContent = department;

                    document.getElementById('manager')
                        .textContent = manager;

                    document.getElementById('city')
                        .textContent = city;

                    document.getElementById('phone')
                        .textContent = phone;

                    document.getElementById('project')
                        .textContent = project;

                    document.getElementById('leaves')
                        .textContent = employee
                            ? leaves
                            : 'Not Available';

                    document.getElementById('active')
                        .textContent = employee
                            ? active
                            : 'Not Available';

                    document.getElementById('validationMessage')
                        .textContent = message;

                });

        </script>

    `);


    console.log('==============================');
    console.log('OPR_008 - OPTIONAL CHAINING');
    console.log('==============================');

    console.log('Employee Details application loaded');


    // Step 1 - Verify application heading

    await expect(
        page.getByRole('heading', {
            name: 'Employee Details'
        })
    ).toBeVisible();


    // Step 2 - Define expected test data

    const scenarios = [

        {
            id: 'OPT_001',
            description: 'Complete nested employee details',
            status: 200,
            employeeId: 'EMP001',
            name: 'Robert James',
            department: 'Development',
            manager: 'John David',
            city: 'Bengaluru',
            phone: '9000000001',
            project: 'Employee Portal',
            leaves: 10,
            active: true,
            message: 'Employee details loaded successfully'
        },

        {
            id: 'OPT_002',
            description: 'Missing manager object',
            status: 200,
            employeeId: 'EMP002',
            name: 'Sarah Wilson',
            department: 'Quality Assurance',
            manager: 'Not Assigned',
            city: 'Hyderabad',
            phone: '9000000002',
            project: 'Automation Framework',
            leaves: 8,
            active: true,
            message: 'Employee details loaded successfully'
        },

        {
            id: 'OPT_003',
            description: 'Null department and address',
            status: 200,
            employeeId: 'EMP003',
            name: 'David Smith',
            department: 'Unassigned',
            manager: 'Not Assigned',
            city: 'Not Available',
            phone: 'Not Provided',
            project: 'No Project',
            leaves: 12,
            active: true,
            message: 'Employee details loaded successfully'
        },

        {
            id: 'OPT_004',
            description: 'Empty project array and falsy values',
            status: 200,
            employeeId: 'EMP004',
            name: 'James Martin',
            department: 'HR',
            manager: 'Not Assigned',
            city: 'Not Available',
            phone: 'Not Provided',
            project: 'No Project',
            leaves: 0,
            active: false,
            message: 'Employee details loaded successfully'
        },

        {
            id: 'OPT_005',
            description: 'Missing employee object',
            status: 404,
            employeeId: 'Not Available',
            name: 'Not Available',
            department: 'Unassigned',
            manager: 'Not Assigned',
            city: 'Not Available',
            phone: 'Not Provided',
            project: 'No Project',
            leaves: 'Not Available',
            active: 'Not Available',
            message: 'Employee Not Found'
        },

        {
            id: 'OPT_006',
            description: 'Failed API response',
            status: 503,
            employeeId: 'Not Available',
            name: 'Not Available',
            department: 'Unassigned',
            manager: 'Not Assigned',
            city: 'Not Available',
            phone: 'Not Provided',
            project: 'No Project',
            leaves: 'Not Available',
            active: 'Not Available',
            message: 'Service Unavailable'
        }

    ];


    // Step 3 - Initialize counters

    let validatedScenarios = 0;

    let successfulResponses = 0;

    let failedResponses = 0;

    let defaultManagerCount = 0;

    let missingProjectCount = 0;

    let zeroLeavesPreserved = 0;

    let inactiveStatusPreserved = 0;


    // Step 4 - Execute response scenarios

    for (const scenario of scenarios) {

        console.log('==============================');

        console.log('Scenario ID:', scenario.id);

        console.log('Description:', scenario.description);


        // Select simulated response

        await page.getByLabel('Select Response Scenario')
            .selectOption(scenario.id);


        await expect(
            page.getByLabel('Select Response Scenario')
        ).toHaveValue(scenario.id);


        // Load employee details

        await page.getByRole('button', {
            name: 'Load Details'
        }).click();


        // Validate browser results

        await expect(
            page.locator('#responseStatus')
        ).toHaveText(String(scenario.status));

        await expect(
            page.locator('#employeeId')
        ).toHaveText(scenario.employeeId);

        await expect(
            page.locator('#employeeName')
        ).toHaveText(scenario.name);

        await expect(
            page.locator('#department')
        ).toHaveText(scenario.department);

        await expect(
            page.locator('#manager')
        ).toHaveText(scenario.manager);

        await expect(
            page.locator('#city')
        ).toHaveText(scenario.city);

        await expect(
            page.locator('#phone')
        ).toHaveText(scenario.phone);

        await expect(
            page.locator('#project')
        ).toHaveText(scenario.project);

        await expect(
            page.locator('#leaves')
        ).toHaveText(String(scenario.leaves));

        await expect(
            page.locator('#active')
        ).toHaveText(String(scenario.active));

        await expect(
            page.locator('#validationMessage')
        ).toHaveText(scenario.message);


        // Retrieve actual application data

        const actualStatus = Number(
            await page.locator('#responseStatus').innerText()
        );

        const actualEmployeeId =
            await page.locator('#employeeId').innerText();

        const actualName =
            await page.locator('#employeeName').innerText();

        const actualDepartment =
            await page.locator('#department').innerText();

        const actualManager =
            await page.locator('#manager').innerText();

        const actualCity =
            await page.locator('#city').innerText();

        const actualPhone =
            await page.locator('#phone').innerText();

        const actualProject =
            await page.locator('#project').innerText();

        const rawLeaves =
            await page.locator('#leaves').innerText();

        const rawActive =
            await page.locator('#active').innerText();

        const actualMessage =
            await page.locator('#validationMessage').innerText();


        // Convert values only for available employee

        const actualLeaves =
            actualStatus === 200
                ? Number(rawLeaves)
                : rawLeaves;

        const actualActive =
            actualStatus === 200
                ? rawActive === 'true'
                : rawActive;


        // Create actual result object

        const actualResult = {

            status: actualStatus,

            employeeId: actualEmployeeId,

            name: actualName,

            department: actualDepartment,

            manager: actualManager,

            city: actualCity,

            phone: actualPhone,

            project: actualProject,

            leaves: actualLeaves,

            active: actualActive,

            message: actualMessage

        };


        // Compare complete object

        expect(actualResult).toStrictEqual({

            status: scenario.status,

            employeeId: scenario.employeeId,

            name: scenario.name,

            department: scenario.department,

            manager: scenario.manager,

            city: scenario.city,

            phone: scenario.phone,

            project: scenario.project,

            leaves: scenario.leaves,

            active: scenario.active,

            message: scenario.message

        });


        // Display actual results

        console.log('Response Status:', actualStatus);

        console.log('Employee ID:', actualEmployeeId);

        console.log('Employee Name:', actualName);

        console.log('Department:', actualDepartment);

        console.log('Manager:', actualManager);

        console.log('City:', actualCity);

        console.log('Phone:', actualPhone);

        console.log('Primary Project:', actualProject);

        console.log('Remaining Leaves:', actualLeaves);

        console.log('Active Status:', actualActive);

        console.log('Validation Message:', actualMessage);


        // Update execution counters

        validatedScenarios++;


        if (actualStatus === 200) {

            successfulResponses++;

        } else {

            failedResponses++;

        }


        if (actualManager === 'Not Assigned') {

            defaultManagerCount++;

        }


        if (actualProject === 'No Project') {

            missingProjectCount++;

        }


        if (actualLeaves === 0) {

            zeroLeavesPreserved++;

        }


        if (actualActive === false) {

            inactiveStatusPreserved++;

        }


        console.log('Scenario Result: PASS');

    }


    // Step 5 - Optional array access

    console.log('==============================');
    console.log('OPTIONAL ARRAY VALIDATION');
    console.log('==============================');


    const arrayResults = await page.evaluate(() => {

        const projects = [

            { name: 'Employee Portal' },

            { name: 'Automation Framework' }

        ];


        const emptyProjects = [];

        const missingProjects = null;


        return {

            firstProject:
                projects?.[0]?.name,

            secondProject:
                projects?.[1]?.name,

            missingIndex:
                projects?.[5]?.name ?? 'No Project',

            emptyArray:
                emptyProjects?.[0]?.name ?? 'No Project',

            nullArray:
                missingProjects?.[0]?.name ?? 'No Project'

        };

    });


    expect(arrayResults).toStrictEqual({

        firstProject: 'Employee Portal',

        secondProject: 'Automation Framework',

        missingIndex: 'No Project',

        emptyArray: 'No Project',

        nullArray: 'No Project'

    });


    console.log(
        'First Project:',
        arrayResults.firstProject
    );

    console.log(
        'Second Project:',
        arrayResults.secondProject
    );

    console.log(
        'Missing Index:',
        arrayResults.missingIndex
    );

    console.log(
        'Empty Array:',
        arrayResults.emptyArray
    );

    console.log(
        'Null Array:',
        arrayResults.nullArray
    );


    // Step 6 - Optional function calls

    console.log('==============================');
    console.log('OPTIONAL FUNCTION VALIDATION');
    console.log('==============================');


    const functionResults = await page.evaluate(() => {

        const logger = {

            info: function(message) {

                return 'INFO: ' + message;

            }

        };


        const nullLogger = null;


        return {

            existingMethod:
                logger?.info?.('Employee details loaded'),

            missingMethod:
                logger?.debug?.('Debug information')
                    ?? 'Method Not Available',

            nullObjectMethod:
                nullLogger?.info?.('Test message')
                    ?? 'Logger Not Available'

        };

    });


    expect(functionResults).toStrictEqual({

        existingMethod: 'INFO: Employee details loaded',

        missingMethod: 'Method Not Available',

        nullObjectMethod: 'Logger Not Available'

    });


    console.log(
        'Existing Method:',
        functionResults.existingMethod
    );

    console.log(
        'Missing Method:',
        functionResults.missingMethod
    );

    console.log(
        'Null Object Method:',
        functionResults.nullObjectMethod
    );


    // Step 7 - Optional chaining short circuit

    console.log('==============================');
    console.log('SHORT CIRCUIT VALIDATION');
    console.log('==============================');


    const shortCircuitResults = await page.evaluate(() => {

        let accessCount = 0;

        const missingData = null;


        const skippedValue =
            missingData?.[accessCount++];


        const countAfterNull = accessCount;


        const existingData = ['First Employee'];


        const actualValue =
            existingData?.[accessCount++];


        return {

            skippedValue,

            countAfterNull,

            actualValue,

            finalAccessCount: accessCount

        };

    });


    expect(shortCircuitResults.skippedValue)
        .toBeUndefined();

    expect(shortCircuitResults.countAfterNull)
        .toBe(0);

    expect(shortCircuitResults.actualValue)
        .toBe('First Employee');

    expect(shortCircuitResults.finalAccessCount)
        .toBe(1);


    console.log(
        'Skipped Value:',
        shortCircuitResults.skippedValue
    );

    console.log(
        'Access Count After Null:',
        shortCircuitResults.countAfterNull
    );

    console.log(
        'Actual Value:',
        shortCircuitResults.actualValue
    );

    console.log(
        'Final Access Count:',
        shortCircuitResults.finalAccessCount
    );


    // Step 8 - Verify execution counters

    expect(validatedScenarios).toBe(6);

    expect(successfulResponses).toBe(4);

    expect(failedResponses).toBe(2);

    expect(defaultManagerCount).toBe(5);

    expect(missingProjectCount).toBe(4);

    expect(zeroLeavesPreserved).toBe(1);

    expect(inactiveStatusPreserved).toBe(1);


    expect(successfulResponses + failedResponses)
        .toBe(validatedScenarios);


    const scenarioPassPercentage =
        validatedScenarios / scenarios.length * 100;

    expect(scenarioPassPercentage).toBe(100);


    // Step 9 - Display final summary

    console.log('==============================');
    console.log('OPTIONAL CHAINING SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Successful API Responses:', successfulResponses);

    console.log('Failed API Responses:', failedResponses);

    console.log('Default Manager Values:', defaultManagerCount);

    console.log('Missing Projects Handled:', missingProjectCount);

    console.log('Zero Leave Balances Preserved:', zeroLeavesPreserved);

    console.log('Inactive Statuses Preserved:', inactiveStatusPreserved);

    console.log(
        'Scenario Pass Percentage:',
        scenarioPassPercentage + '%'
    );


    console.log('==============================');
    console.log('OPR_008 - PASSED');
    console.log('==============================');

});



// TEST CASE 9 - Operator Precedence

test('OPR_009 - Verify checkout calculations and operator precedence', async ({ page }) => {

    test.setTimeout(180000);


    // Load E-commerce Checkout application

    await page.setContent(`

        <h1>E-commerce Checkout Calculator</h1>

        <label for="unitPrice">Unit Price</label>
        <input id="unitPrice" type="number">

        <br><br>

        <label for="quantity">Quantity</label>
        <input id="quantity" type="number">

        <br><br>

        <input id="premium" type="checkbox">
        <label for="premium">Premium Member</label>

        <br><br>

        <input id="coupon" type="checkbox">
        <label for="coupon">Valid Coupon</label>

        <br><br>

        <input id="blocked" type="checkbox">
        <label for="blocked">Blocked Customer</label>

        <br><br>

        <button id="calculate" type="button">
            Calculate Checkout
        </button>

        <hr>

        <p>
            Subtotal:
            <span id="subtotal">0.00</span>
        </p>

        <p>
            Standard Discount:
            <span id="standardDiscount">0.00</span>
        </p>

        <p>
            Additional Discount Eligible:
            <span id="additionalEligible">false</span>
        </p>

        <p>
            Additional Discount:
            <span id="additionalDiscount">0.00</span>
        </p>

        <p>
            Discounted Subtotal:
            <span id="discountedSubtotal">0.00</span>
        </p>

        <p>
            Tax:
            <span id="tax">0.00</span>
        </p>

        <p>
            Delivery Charges:
            <span id="delivery">0.00</span>
        </p>

        <p>
            Final Payable Amount:
            <span id="finalAmount">0.00</span>
        </p>

        <p id="validationMessage"></p>

        <script>

            function calculateDelivery(amount) {

                return amount >= 2000 ? 0 : 100;

            }


            document.getElementById('calculate')
                .addEventListener('click', function() {

                    const rawPrice =
                        document.getElementById('unitPrice').value;

                    const rawQuantity =
                        document.getElementById('quantity').value;

                    const unitPrice = Number(rawPrice);

                    const quantity = Number(rawQuantity);

                    const isPremium =
                        document.getElementById('premium').checked;

                    const hasCoupon =
                        document.getElementById('coupon').checked;

                    const isBlocked =
                        document.getElementById('blocked').checked;


                    // Validate inputs

                    const validInput =
                        rawPrice !== '' &&
                        rawQuantity !== '' &&
                        Number.isFinite(unitPrice) &&
                        unitPrice >= 0 &&
                        Number.isInteger(quantity) &&
                        quantity >= 1;


                    if (!validInput) {

                        document.getElementById('validationMessage')
                            .textContent = 'Invalid checkout input';

                        return;

                    }


                    // Arithmetic operator precedence

                    const subtotal = unitPrice * quantity;


                    // Standard discount

                    const standardDiscount =
                        subtotal >= 1000
                            ? subtotal * 10 / 100
                            : 0;


                    // Correct logical grouping

                    const additionalEligible =
                        (isPremium || hasCoupon) &&
                        !isBlocked;


                    // Additional discount after standard discount

                    const additionalDiscount =
                        additionalEligible
                            ? (subtotal - standardDiscount) * 5 / 100
                            : 0;


                    // Final discounted subtotal

                    const discountedSubtotal =
                        subtotal -
                        standardDiscount -
                        additionalDiscount;


                    // Tax and delivery

                    const tax =
                        discountedSubtotal * 18 / 100;

                    const delivery =
                        calculateDelivery(discountedSubtotal);


                    // Final payable amount

                    const finalAmount =
                        discountedSubtotal + tax + delivery;


                    // Update application results

                    document.getElementById('subtotal')
                        .textContent = subtotal.toFixed(2);

                    document.getElementById('standardDiscount')
                        .textContent = standardDiscount.toFixed(2);

                    document.getElementById('additionalEligible')
                        .textContent = additionalEligible;

                    document.getElementById('additionalDiscount')
                        .textContent = additionalDiscount.toFixed(2);

                    document.getElementById('discountedSubtotal')
                        .textContent = discountedSubtotal.toFixed(2);

                    document.getElementById('tax')
                        .textContent = tax.toFixed(2);

                    document.getElementById('delivery')
                        .textContent = delivery.toFixed(2);

                    document.getElementById('finalAmount')
                        .textContent = finalAmount.toFixed(2);

                    document.getElementById('validationMessage')
                        .textContent = 'Checkout calculated successfully';

                });

        </script>

    `);


    console.log('==============================');
    console.log('OPR_009 - OPERATOR PRECEDENCE');
    console.log('==============================');

    console.log('E-commerce Checkout Calculator loaded');


    // Step 1 - Verify application heading

    await expect(
        page.getByRole('heading', {
            name: 'E-commerce Checkout Calculator'
        })
    ).toBeVisible();


    // Step 2 - Define default test data

    const defaultData = {
        unitPrice: 1000,
        quantity: 3,
        premium: false,
        coupon: false,
        blocked: false,
        expectedAdditional: false
    };


    // Step 3 - Define business test scenarios

    const scenarios = [

        {
            ...defaultData,
            id: 'PRE_001',
            description: 'No discount',
            unitPrice: 500,
            quantity: 1,
            expectedFinal: 690
        },

        {
            ...defaultData,
            id: 'PRE_002',
            description: 'Below standard discount boundary',
            unitPrice: 999,
            quantity: 1,
            expectedFinal: 1278.82
        },

        {
            ...defaultData,
            id: 'PRE_003',
            description: 'Standard discount boundary',
            unitPrice: 1000,
            quantity: 1,
            expectedFinal: 1162
        },

        {
            ...defaultData,
            id: 'PRE_004',
            description: 'Standard discount and free delivery',
            expectedFinal: 3186
        },

        {
            ...defaultData,
            id: 'PRE_005',
            description: 'Premium member discount',
            premium: true,
            expectedAdditional: true,
            expectedFinal: 3026.70
        },

        {
            ...defaultData,
            id: 'PRE_006',
            description: 'Valid coupon discount',
            coupon: true,
            expectedAdditional: true,
            expectedFinal: 3026.70
        },

        {
            ...defaultData,
            id: 'PRE_007',
            description: 'Premium member with valid coupon',
            premium: true,
            coupon: true,
            expectedAdditional: true,
            expectedFinal: 3026.70
        },

        {
            ...defaultData,
            id: 'PRE_008',
            description: 'Blocked premium member',
            premium: true,
            blocked: true,
            expectedFinal: 3186
        },

        {
            ...defaultData,
            id: 'PRE_009',
            description: 'Blocked coupon customer',
            coupon: true,
            blocked: true,
            expectedFinal: 3186
        },

        {
            ...defaultData,
            id: 'PRE_010',
            description: 'Below free delivery boundary after discount',
            unitPrice: 1100,
            quantity: 2,
            expectedFinal: 2436.40
        }

    ];


    // Step 4 - Initialize execution counters

    let validatedScenarios = 0;

    let standardDiscountCount = 0;

    let additionalDiscountCount = 0;

    let freeDeliveryCount = 0;

    let paidDeliveryCount = 0;

    let blockedDiscountDenied = 0;


    // Step 5 - Execute all checkout scenarios

    for (const scenario of scenarios) {

        console.log('==============================');

        console.log('Scenario ID:', scenario.id);

        console.log('Description:', scenario.description);


        // Enter browser test data

        await page.getByLabel('Unit Price')
            .fill(String(scenario.unitPrice));

        await page.getByLabel('Quantity')
            .fill(String(scenario.quantity));

        await page.getByLabel('Premium Member')
            .setChecked(scenario.premium);

        await page.getByLabel('Valid Coupon')
            .setChecked(scenario.coupon);

        await page.getByLabel('Blocked Customer')
            .setChecked(scenario.blocked);


        // Retrieve actual input values

        const actualUnitPrice = Number(
            await page.locator('#unitPrice').inputValue()
        );

        const actualQuantity = Number(
            await page.locator('#quantity').inputValue()
        );

        const isPremium =
            await page.locator('#premium').isChecked();

        const hasCoupon =
            await page.locator('#coupon').isChecked();

        const isBlocked =
            await page.locator('#blocked').isChecked();


        // Validate entered values

        expect(actualUnitPrice).toBe(scenario.unitPrice);

        expect(actualQuantity).toBe(scenario.quantity);

        expect(isPremium).toBe(scenario.premium);

        expect(hasCoupon).toBe(scenario.coupon);

        expect(isBlocked).toBe(scenario.blocked);


        // Calculate expected subtotal

        const expectedSubtotal =
            actualUnitPrice * actualQuantity;


        // Calculate expected standard discount

        const expectedStandardDiscount =
            expectedSubtotal >= 1000
                ? expectedSubtotal * 10 / 100
                : 0;


        // Calculate expected eligibility

        const expectedAdditionalEligible =
            (isPremium || hasCoupon) &&
            !isBlocked;


        expect(expectedAdditionalEligible)
            .toBe(scenario.expectedAdditional);


        // Calculate expected additional discount

        const expectedAdditionalDiscount =
            expectedAdditionalEligible
                ? (expectedSubtotal -
                   expectedStandardDiscount) * 5 / 100
                : 0;


        // Calculate discounted subtotal

        const expectedDiscountedSubtotal =
            expectedSubtotal -
            expectedStandardDiscount -
            expectedAdditionalDiscount;


        // Calculate tax and delivery

        const expectedTax =
            expectedDiscountedSubtotal * 18 / 100;

        const expectedDelivery =
            expectedDiscountedSubtotal >= 2000
                ? 0
                : 100;


        // Calculate final amount

        const expectedFinalAmount =
            expectedDiscountedSubtotal +
            expectedTax +
            expectedDelivery;


        // Compare with fixed business expectation

        expect(expectedFinalAmount)
            .toBeCloseTo(scenario.expectedFinal, 2);


        // Click Calculate Checkout

        await page.getByRole('button', {
            name: 'Calculate Checkout'
        }).click();


        // Validate displayed browser results

        await expect(
            page.locator('#subtotal')
        ).toHaveText(expectedSubtotal.toFixed(2));

        await expect(
            page.locator('#standardDiscount')
        ).toHaveText(expectedStandardDiscount.toFixed(2));

        await expect(
            page.locator('#additionalEligible')
        ).toHaveText(String(expectedAdditionalEligible));

        await expect(
            page.locator('#additionalDiscount')
        ).toHaveText(expectedAdditionalDiscount.toFixed(2));

        await expect(
            page.locator('#discountedSubtotal')
        ).toHaveText(expectedDiscountedSubtotal.toFixed(2));

        await expect(
            page.locator('#tax')
        ).toHaveText(expectedTax.toFixed(2));

        await expect(
            page.locator('#delivery')
        ).toHaveText(expectedDelivery.toFixed(2));

        await expect(
            page.locator('#finalAmount')
        ).toHaveText(scenario.expectedFinal.toFixed(2));

        await expect(
            page.locator('#validationMessage')
        ).toHaveText('Checkout calculated successfully');


        // Retrieve actual browser results

        const actualSubtotal = Number(
            await page.locator('#subtotal').innerText()
        );

        const actualStandardDiscount = Number(
            await page.locator('#standardDiscount').innerText()
        );

        const actualAdditionalEligible =
            (await page.locator('#additionalEligible').innerText())
                === 'true';

        const actualAdditionalDiscount = Number(
            await page.locator('#additionalDiscount').innerText()
        );

        const actualDiscountedSubtotal = Number(
            await page.locator('#discountedSubtotal').innerText()
        );

        const actualTax = Number(
            await page.locator('#tax').innerText()
        );

        const actualDelivery = Number(
            await page.locator('#delivery').innerText()
        );

        const actualFinalAmount = Number(
            await page.locator('#finalAmount').innerText()
        );


        // Compare actual and expected values

        expect(actualSubtotal)
            .toBeCloseTo(expectedSubtotal, 2);

        expect(actualStandardDiscount)
            .toBeCloseTo(expectedStandardDiscount, 2);

        expect(actualAdditionalEligible)
            .toBe(expectedAdditionalEligible);

        expect(actualAdditionalDiscount)
            .toBeCloseTo(expectedAdditionalDiscount, 2);

        expect(actualDiscountedSubtotal)
            .toBeCloseTo(expectedDiscountedSubtotal, 2);

        expect(actualTax)
            .toBeCloseTo(expectedTax, 2);

        expect(actualDelivery)
            .toBe(expectedDelivery);

        expect(actualFinalAmount)
            .toBeCloseTo(scenario.expectedFinal, 2);


        // Display execution details

        console.log('Unit Price:', actualUnitPrice);

        console.log('Quantity:', actualQuantity);

        console.log('Premium Member:', isPremium);

        console.log('Valid Coupon:', hasCoupon);

        console.log('Blocked Customer:', isBlocked);

        console.log('Subtotal:', actualSubtotal.toFixed(2));

        console.log(
            'Standard Discount:',
            actualStandardDiscount.toFixed(2)
        );

        console.log(
            'Additional Discount Eligible:',
            actualAdditionalEligible
        );

        console.log(
            'Additional Discount:',
            actualAdditionalDiscount.toFixed(2)
        );

        console.log(
            'Discounted Subtotal:',
            actualDiscountedSubtotal.toFixed(2)
        );

        console.log('Tax:', actualTax.toFixed(2));

        console.log(
            'Delivery Charges:',
            actualDelivery.toFixed(2)
        );

        console.log(
            'Expected Final Amount:',
            scenario.expectedFinal.toFixed(2)
        );

        console.log(
            'Actual Final Amount:',
            actualFinalAmount.toFixed(2)
        );


        // Update execution counters

        validatedScenarios++;


        if (actualStandardDiscount > 0) {

            standardDiscountCount++;

        }


        if (actualAdditionalDiscount > 0) {

            additionalDiscountCount++;

        }


        if (actualDelivery === 0) {

            freeDeliveryCount++;

        } else {

            paidDeliveryCount++;

        }


        if (isBlocked && !actualAdditionalEligible) {

            blockedDiscountDenied++;

        }


        console.log('Scenario Result: PASS');

    }


    // Step 6 - Arithmetic precedence validation

    console.log('==============================');
    console.log('ARITHMETIC PRECEDENCE VALIDATION');
    console.log('==============================');


    const incorrectCalculation =
        3000 - 300 * 0.05;

    const correctCalculation =
        (3000 - 300) * 0.05;


    expect(incorrectCalculation).toBe(2985);

    expect(correctCalculation).toBe(135);

    expect(incorrectCalculation)
        .not.toBe(correctCalculation);


    console.log(
        'Incorrect Calculation:',
        incorrectCalculation
    );

    console.log(
        'Correct Additional Discount:',
        correctCalculation
    );

    console.log(
        'Arithmetic Precedence Issue Detected:',
        incorrectCalculation !== correctCalculation
    );


    // Step 7 - Logical precedence defect validation

    console.log('==============================');
    console.log('LOGICAL PRECEDENCE VALIDATION');
    console.log('==============================');


    const logicalResults = await page.evaluate(() => {

        const isPremium = true;

        const hasCoupon = false;

        const isBlocked = true;


        const incorrectEligibility =
            isPremium || hasCoupon && !isBlocked;


        const correctEligibility =
            (isPremium || hasCoupon) && !isBlocked;


        return {

            incorrectEligibility,

            correctEligibility,

            defectDetected:
                incorrectEligibility !== correctEligibility

        };

    });


    expect(logicalResults).toStrictEqual({

        incorrectEligibility: true,

        correctEligibility: false,

        defectDetected: true

    });


    console.log(
        'Incorrect Eligibility:',
        logicalResults.incorrectEligibility
    );

    console.log(
        'Correct Eligibility:',
        logicalResults.correctEligibility
    );

    console.log(
        'Logical Precedence Issue Detected:',
        logicalResults.defectDetected
    );


    // Step 8 - Delivery boundary validation

    console.log('==============================');
    console.log('DELIVERY BOUNDARY VALIDATION');
    console.log('==============================');


    const deliveryBoundaryResults = await page.evaluate(() => {

        return {

            belowBoundary: calculateDelivery(1999.99),

            exactBoundary: calculateDelivery(2000),

            aboveBoundary: calculateDelivery(2000.01)

        };

    });


    expect(deliveryBoundaryResults).toStrictEqual({

        belowBoundary: 100,

        exactBoundary: 0,

        aboveBoundary: 0

    });


    console.log(
        'Delivery at 1999.99:',
        deliveryBoundaryResults.belowBoundary
    );

    console.log(
        'Delivery at 2000:',
        deliveryBoundaryResults.exactBoundary
    );

    console.log(
        'Delivery at 2000.01:',
        deliveryBoundaryResults.aboveBoundary
    );


    // Step 9 - Operator associativity validation

    console.log('==============================');
    console.log('ASSOCIATIVITY VALIDATION');
    console.log('==============================');


    expect(20 - 5 - 3).toBe(12);

    expect(20 - (5 - 3)).toBe(18);

    expect(100 / 10 / 2).toBe(5);

    expect(100 / (10 / 2)).toBe(20);

    expect(2 ** 3 ** 2).toBe(512);

    expect((2 ** 3) ** 2).toBe(64);


    console.log('20 - 5 - 3:', 20 - 5 - 3);

    console.log('20 - (5 - 3):', 20 - (5 - 3));

    console.log('100 / 10 / 2:', 100 / 10 / 2);

    console.log('100 / (10 / 2):', 100 / (10 / 2));

    console.log('2 ** 3 ** 2:', 2 ** 3 ** 2);

    console.log('(2 ** 3) ** 2:', (2 ** 3) ** 2);


    // Step 10 - Verify execution counters

    expect(validatedScenarios).toBe(10);

    expect(standardDiscountCount).toBe(8);

    expect(additionalDiscountCount).toBe(3);

    expect(freeDeliveryCount).toBe(6);

    expect(paidDeliveryCount).toBe(4);

    expect(blockedDiscountDenied).toBe(2);


    expect(freeDeliveryCount + paidDeliveryCount)
        .toBe(validatedScenarios);


    const scenarioPassPercentage =
        validatedScenarios / scenarios.length * 100;


    expect(scenarioPassPercentage).toBe(100);


    // Step 11 - Display final summary

    console.log('==============================');
    console.log('OPERATOR PRECEDENCE SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Standard Discounts Applied:', standardDiscountCount);

    console.log('Additional Discounts Applied:', additionalDiscountCount);

    console.log('Free Delivery Orders:', freeDeliveryCount);

    console.log('Paid Delivery Orders:', paidDeliveryCount);

    console.log('Blocked Discounts Denied:', blockedDiscountDenied);

    console.log(
        'Scenario Pass Percentage:',
        scenarioPassPercentage + '%'
    );


    console.log('==============================');
    console.log('OPR_009 - PASSED');
    console.log('==============================');

});



// TEST CASE 10 - Combined Operator Functionality

test('OPR_010 - Verify combined operators in leave management', async ({ page }) => {

    test.setTimeout(240000);


    // Load Employee Leave Management application

    await page.setContent(`

        <h1>Employee Leave Management</h1>

        <label for="employee">Select Employee</label>

        <select id="employee">
            <option value="EMP001">Robert James</option>
            <option value="EMP002">Sarah Wilson</option>
            <option value="EMP003">David Smith</option>
            <option value="EMP004">James Martin</option>
            <option value="EMP999">Missing Employee</option>
        </select>

        <br><br>

        <label for="requestedDays">Requested Leave Days</label>

        <input id="requestedDays" type="number">

        <br><br>

        <label for="role">Approver Role</label>

        <select id="role">
            <option value="Admin">Admin</option>
            <option value="HR Manager">HR Manager</option>
            <option value="Employee">Employee</option>
        </select>

        <br><br>

        <input id="locked" type="checkbox">

        <label for="locked">Approver Account Locked</label>

        <br><br>

        <button id="process" type="button">
            Process Leave Request
        </button>

        <button id="reset" type="button">
            Reset Application
        </button>

        <hr>

        <p>
            Employee Name:
            <span id="employeeName">Pending</span>
        </p>

        <p>
            Department:
            <span id="department">Pending</span>
        </p>

        <p>
            Initial Leave Balance:
            <span id="initialBalance">Pending</span>
        </p>

        <p>
            Remaining Leave Balance:
            <span id="remainingBalance">Pending</span>
        </p>

        <p>
            Request Status:
            <span id="requestStatus">Pending</span>
        </p>

        <p>
            Approved Requests:
            <span id="approvedCount">0</span>
        </p>

        <p>
            Rejected Requests:
            <span id="rejectedCount">0</span>
        </p>

        <p>
            Total Requests:
            <span id="totalCount">0</span>
        </p>

        <p>
            Total Approved Leave Days:
            <span id="approvedDays">0</span>
        </p>

        <p id="validationMessage"></p>


        <script>

            const originalEmployees = {

                EMP001: {
                    name: 'Robert James',
                    department: {
                        name: 'Development'
                    },
                    leaves: 12,
                    active: true
                },

                EMP002: {
                    name: 'Sarah Wilson',
                    department: {
                        name: 'Quality Assurance'
                    },
                    leaves: 0,
                    active: true
                },

                EMP003: {
                    name: 'David Smith',
                    department: {
                        name: 'HR'
                    },
                    leaves: 8,
                    active: false
                },

                EMP004: {
                    name: 'James Martin',
                    department: null,
                    leaves: null,
                    active: true
                }

            };


            let employees =
                JSON.parse(JSON.stringify(originalEmployees));

            let approvedCount = 0;

            let rejectedCount = 0;

            let totalApprovedDays = 0;


            function updateCounters() {

                document.getElementById('approvedCount')
                    .textContent = approvedCount;

                document.getElementById('rejectedCount')
                    .textContent = rejectedCount;

                document.getElementById('totalCount')
                    .textContent =
                        approvedCount + rejectedCount;

                document.getElementById('approvedDays')
                    .textContent = totalApprovedDays;

            }


            document.getElementById('process')
                .addEventListener('click', function() {

                    const employeeId =
                        document.getElementById('employee').value;

                    const rawDays =
                        document.getElementById('requestedDays').value;

                    const requestedDays = Number(rawDays);

                    const role =
                        document.getElementById('role').value;

                    const locked =
                        document.getElementById('locked').checked;


                    // Optional chaining

                    const employee = employees[employeeId];

                    const employeeName =
                        employee?.name ?? 'Not Available';

                    const department =
                        employee?.department?.name ?? 'Unassigned';


                    // Nullish coalescing

                    const initialBalance =
                        employee?.leaves ?? 12;

                    let remainingBalance = initialBalance;


                    // Comparison and logical operators

                    const validDays =
                        rawDays.trim() !== '' &&
                        Number.isInteger(requestedDays) &&
                        requestedDays > 0;


                    const sufficientBalance =
                        requestedDays <= initialBalance;


                    // Logical operator precedence

                    const authorizedApprover =
                        (role === 'Admin' ||
                         role === 'HR Manager') &&
                        !locked;


                    const employeeActive =
                        employee?.active ?? false;


                    const eligible =
                        Boolean(employee) &&
                        employeeActive &&
                        validDays &&
                        sufficientBalance &&
                        authorizedApprover;


                    // Ternary operator

                    const status =
                        eligible ? 'Approved' : 'Rejected';


                    let message;


                    if (eligible) {

                        // Assignment operators

                        remainingBalance -= requestedDays;

                        employee.leaves = remainingBalance;

                        totalApprovedDays += requestedDays;


                        // Increment operator

                        approvedCount++;

                        message = 'Leave approved successfully';

                    } else {

                        rejectedCount++;


                        if (!employee) {

                            message = 'Employee Not Found';

                        } else if (!employeeActive) {

                            message = 'Employee is inactive';

                        } else if (!validDays) {

                            message = 'Invalid requested leave days';

                        } else if (!sufficientBalance) {

                            message = 'Insufficient leave balance';

                        } else {

                            message = 'Approver access denied';

                        }

                    }


                    // Update browser results

                    document.getElementById('employeeName')
                        .textContent = employeeName;

                    document.getElementById('department')
                        .textContent = department;

                    document.getElementById('initialBalance')
                        .textContent = employee
                            ? initialBalance
                            : 'Not Available';

                    document.getElementById('remainingBalance')
                        .textContent = employee
                            ? remainingBalance
                            : 'Not Available';

                    document.getElementById('requestStatus')
                        .textContent = status;

                    document.getElementById('validationMessage')
                        .textContent = message;


                    updateCounters();

                });


            // Reset functionality

            document.getElementById('reset')
                .addEventListener('click', function() {

                    employees =
                        JSON.parse(JSON.stringify(originalEmployees));

                    approvedCount = 0;

                    rejectedCount = 0;

                    totalApprovedDays = 0;


                    document.getElementById('employee')
                        .value = 'EMP001';

                    document.getElementById('requestedDays')
                        .value = '';

                    document.getElementById('role')
                        .value = 'Admin';

                    document.getElementById('locked')
                        .checked = false;


                    document.getElementById('employeeName')
                        .textContent = 'Pending';

                    document.getElementById('department')
                        .textContent = 'Pending';

                    document.getElementById('initialBalance')
                        .textContent = 'Pending';

                    document.getElementById('remainingBalance')
                        .textContent = 'Pending';

                    document.getElementById('requestStatus')
                        .textContent = 'Pending';

                    document.getElementById('validationMessage')
                        .textContent = 'Application reset successfully';


                    updateCounters();

                });

        </script>

    `);


    console.log('==============================');
    console.log('OPR_010 - COMBINED OPERATORS');
    console.log('==============================');

    console.log('Employee Leave Management application loaded');


    // Step 1 - Verify application heading

    await expect(
        page.getByRole('heading', {
            name: 'Employee Leave Management'
        })
    ).toBeVisible();


    // Step 2 - Define default test data

    const defaultData = {

        employeeId: 'EMP001',

        name: 'Robert James',

        department: 'Development',

        role: 'HR Manager',

        locked: false,

        expectedStatus: 'Approved',

        expectedMessage: 'Leave approved successfully'

    };


    // Step 3 - Define all test scenarios

    const scenarios = [

        {
            ...defaultData,
            id: 'COM_001',
            description: 'Approve three leave days',
            days: '3',
            initial: 12,
            remaining: 9
        },

        {
            ...defaultData,
            id: 'COM_002',
            description: 'Approve another two leave days',
            days: '2',
            initial: 9,
            remaining: 7
        },

        {
            ...defaultData,
            id: 'COM_003',
            description: 'Request exceeds available balance',
            days: '8',
            initial: 7,
            remaining: 7,
            expectedStatus: 'Rejected',
            expectedMessage: 'Insufficient leave balance'
        },

        {
            ...defaultData,
            id: 'COM_004',
            description: 'Request exact available balance',
            days: '7',
            initial: 7,
            remaining: 0
        },

        {
            ...defaultData,
            id: 'COM_005',
            description: 'Request after exhausting leave balance',
            days: '1',
            initial: 0,
            remaining: 0,
            expectedStatus: 'Rejected',
            expectedMessage: 'Insufficient leave balance'
        },

        {
            ...defaultData,
            id: 'COM_006',
            description: 'Employee with zero leave balance',
            employeeId: 'EMP002',
            name: 'Sarah Wilson',
            department: 'Quality Assurance',
            days: '1',
            initial: 0,
            remaining: 0,
            expectedStatus: 'Rejected',
            expectedMessage: 'Insufficient leave balance'
        },

        {
            ...defaultData,
            id: 'COM_007',
            description: 'Inactive employee',
            employeeId: 'EMP003',
            name: 'David Smith',
            department: 'HR',
            days: '2',
            initial: 8,
            remaining: 8,
            expectedStatus: 'Rejected',
            expectedMessage: 'Employee is inactive'
        },

        {
            ...defaultData,
            id: 'COM_008',
            description: 'Missing employee leave balance',
            employeeId: 'EMP004',
            name: 'James Martin',
            department: 'Unassigned',
            days: '2',
            initial: 12,
            remaining: 10
        },

        {
            ...defaultData,
            id: 'COM_009',
            description: 'Unauthorized approver role',
            employeeId: 'EMP004',
            name: 'James Martin',
            department: 'Unassigned',
            days: '2',
            initial: 10,
            remaining: 10,
            role: 'Employee',
            expectedStatus: 'Rejected',
            expectedMessage: 'Approver access denied'
        },

        {
            ...defaultData,
            id: 'COM_010',
            description: 'Locked Admin approver',
            employeeId: 'EMP004',
            name: 'James Martin',
            department: 'Unassigned',
            days: '2',
            initial: 10,
            remaining: 10,
            role: 'Admin',
            locked: true,
            expectedStatus: 'Rejected',
            expectedMessage: 'Approver access denied'
        },

        {
            ...defaultData,
            id: 'COM_011',
            description: 'Zero requested leave days',
            employeeId: 'EMP004',
            name: 'James Martin',
            department: 'Unassigned',
            days: '0',
            initial: 10,
            remaining: 10,
            expectedStatus: 'Rejected',
            expectedMessage: 'Invalid requested leave days'
        },

        {
            ...defaultData,
            id: 'COM_012',
            description: 'Negative requested leave days',
            employeeId: 'EMP004',
            name: 'James Martin',
            department: 'Unassigned',
            days: '-1',
            initial: 10,
            remaining: 10,
            expectedStatus: 'Rejected',
            expectedMessage: 'Invalid requested leave days'
        },

        {
            ...defaultData,
            id: 'COM_013',
            description: 'Decimal requested leave days',
            employeeId: 'EMP004',
            name: 'James Martin',
            department: 'Unassigned',
            days: '1.5',
            initial: 10,
            remaining: 10,
            expectedStatus: 'Rejected',
            expectedMessage: 'Invalid requested leave days'
        },

        {
            ...defaultData,
            id: 'COM_014',
            description: 'Empty requested leave days',
            employeeId: 'EMP004',
            name: 'James Martin',
            department: 'Unassigned',
            days: '',
            initial: 10,
            remaining: 10,
            expectedStatus: 'Rejected',
            expectedMessage: 'Invalid requested leave days'
        },

        {
            ...defaultData,
            id: 'COM_015',
            description: 'Missing employee object',
            employeeId: 'EMP999',
            name: 'Not Available',
            department: 'Unassigned',
            days: '2',
            initial: 'Not Available',
            remaining: 'Not Available',
            expectedStatus: 'Rejected',
            expectedMessage: 'Employee Not Found'
        }

    ];


    // Step 4 - Initialize expected execution counters

    let validatedScenarios = 0;

    let expectedApprovedCount = 0;

    let expectedRejectedCount = 0;

    let expectedApprovedDays = 0;


    // Step 5 - Execute all combined scenarios

    for (const scenario of scenarios) {

        console.log('==============================');

        console.log('Scenario ID:', scenario.id);

        console.log('Description:', scenario.description);


        // Enter browser test data

        await page.getByLabel('Select Employee')
            .selectOption(scenario.employeeId);

        await page.getByLabel('Requested Leave Days')
            .fill(scenario.days);

        await page.getByLabel('Approver Role')
            .selectOption(scenario.role);

        await page.getByLabel('Approver Account Locked')
            .setChecked(scenario.locked);


        // Validate entered data

        await expect(
            page.getByLabel('Select Employee')
        ).toHaveValue(scenario.employeeId);

        await expect(
            page.getByLabel('Requested Leave Days')
        ).toHaveValue(scenario.days);

        await expect(
            page.getByLabel('Approver Role')
        ).toHaveValue(scenario.role);


        expect(
            await page.locator('#locked').isChecked()
        ).toBe(scenario.locked);


        // Calculate expected balance

        let calculatedBalance = scenario.initial;


        if (scenario.expectedStatus === 'Approved') {

            calculatedBalance -= Number(scenario.days);

            expectedApprovedCount++;

            expectedApprovedDays += Number(scenario.days);

        } else {

            expectedRejectedCount++;

        }


        // Validate fixed business expectation

        expect(calculatedBalance)
            .toBe(scenario.remaining);


        // Process leave request

        await page.getByRole('button', {
            name: 'Process Leave Request'
        }).click();


        // Validate employee details

        await expect(
            page.locator('#employeeName')
        ).toHaveText(scenario.name);

        await expect(
            page.locator('#department')
        ).toHaveText(scenario.department);


        // Validate balance and status

        await expect(
            page.locator('#initialBalance')
        ).toHaveText(String(scenario.initial));

        await expect(
            page.locator('#remainingBalance')
        ).toHaveText(String(scenario.remaining));

        await expect(
            page.locator('#requestStatus')
        ).toHaveText(scenario.expectedStatus);

        await expect(
            page.locator('#validationMessage')
        ).toHaveText(scenario.expectedMessage);


        // Validate dynamic execution counters

        await expect(
            page.locator('#approvedCount')
        ).toHaveText(String(expectedApprovedCount));

        await expect(
            page.locator('#rejectedCount')
        ).toHaveText(String(expectedRejectedCount));

        await expect(
            page.locator('#totalCount')
        ).toHaveText(
            String(
                expectedApprovedCount +
                expectedRejectedCount
            )
        );

        await expect(
            page.locator('#approvedDays')
        ).toHaveText(String(expectedApprovedDays));


        // Retrieve actual browser results

        const actualStatus =
            await page.locator('#requestStatus').innerText();

        const rawBalance =
            await page.locator('#remainingBalance').innerText();

        const actualRemainingBalance =
            rawBalance === 'Not Available'
                ? rawBalance
                : Number(rawBalance);

        const actualMessage =
            await page.locator('#validationMessage').innerText();


        // Compare expected and actual results

        expect(actualRemainingBalance)
            .toBe(scenario.remaining);

        expect(actualStatus)
            .toBe(scenario.expectedStatus);

        expect(actualMessage)
            .toBe(scenario.expectedMessage);


        // Display execution details

        console.log('Employee ID:', scenario.employeeId);

        console.log('Employee Name:', scenario.name);

        console.log('Department:', scenario.department);

        console.log(
            'Requested Days:',
            scenario.days === '' ? 'Empty' : scenario.days
        );

        console.log('Approver Role:', scenario.role);

        console.log('Account Locked:', scenario.locked);

        console.log('Initial Balance:', scenario.initial);

        console.log('Expected Remaining Balance:', scenario.remaining);

        console.log('Actual Remaining Balance:', actualRemainingBalance);

        console.log('Expected Status:', scenario.expectedStatus);

        console.log('Actual Status:', actualStatus);

        console.log('Validation Message:', actualMessage);

        console.log('Approved Requests:', expectedApprovedCount);

        console.log('Rejected Requests:', expectedRejectedCount);

        console.log('Total Approved Days:', expectedApprovedDays);


        validatedScenarios++;

        console.log('Scenario Result: PASS');

    }


    // Step 6 - Verify final transaction summary

    console.log('==============================');
    console.log('LEAVE TRANSACTION SUMMARY');
    console.log('==============================');


    expect(validatedScenarios).toBe(15);

    expect(expectedApprovedCount).toBe(4);

    expect(expectedRejectedCount).toBe(11);

    expect(expectedApprovedDays).toBe(14);


    expect(
        expectedApprovedCount + expectedRejectedCount
    ).toBe(validatedScenarios);


    console.log('Total Scenarios:', scenarios.length);

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Approved Requests:', expectedApprovedCount);

    console.log('Rejected Requests:', expectedRejectedCount);

    console.log('Total Approved Leave Days:', expectedApprovedDays);

    console.log(
        'Scenario Pass Percentage:',
        validatedScenarios / scenarios.length * 100 + '%'
    );


    // Step 7 - Combined operator validation
    // inside the browser

    console.log('==============================');
    console.log('COMBINED JAVASCRIPT VALIDATION');
    console.log('==============================');


    const combinedResults = await page.evaluate(() => {

        const employee = {
            department: {
                name: 'Development'
            },
            leaves: 0,
            active: false
        };


        const department =
            employee?.department?.name ?? 'Unassigned';

        const preservedLeaves =
            employee?.leaves ?? 12;

        const preservedActive =
            employee?.active ?? true;


        let balance = 12;

        let approvalCounter = 0;


        balance -= 3;

        approvalCounter++;


        const isAdmin = true;

        const isHRManager = false;

        const isLocked = true;


        const incorrectPermission =
            isAdmin || isHRManager && !isLocked;

        const correctPermission =
            (isAdmin || isHRManager) && !isLocked;


        let remainingDays = 3;

        remainingDays--;


        const status =
            balance >= 0 ? 'Valid' : 'Invalid';


        return {

            department,

            preservedLeaves,

            preservedActive,

            balance,

            approvalCounter,

            incorrectPermission,

            correctPermission,

            remainingDays,

            status,

            arithmeticPrecedence: 10 + 5 * 2,

            groupedArithmetic: (10 + 5) * 2

        };

    });


    expect(combinedResults).toStrictEqual({

        department: 'Development',

        preservedLeaves: 0,

        preservedActive: false,

        balance: 9,

        approvalCounter: 1,

        incorrectPermission: true,

        correctPermission: false,

        remainingDays: 2,

        status: 'Valid',

        arithmeticPrecedence: 20,

        groupedArithmetic: 30

    });


    console.log(
        'Department:',
        combinedResults.department
    );

    console.log(
        'Zero Leave Balance Preserved:',
        combinedResults.preservedLeaves
    );

    console.log(
        'Inactive Status Preserved:',
        combinedResults.preservedActive
    );

    console.log(
        'Balance After Assignment:',
        combinedResults.balance
    );

    console.log(
        'Approval Counter:',
        combinedResults.approvalCounter
    );

    console.log(
        'Incorrect Permission:',
        combinedResults.incorrectPermission
    );

    console.log(
        'Correct Permission:',
        combinedResults.correctPermission
    );

    console.log(
        'Remaining Days After Decrement:',
        combinedResults.remainingDays
    );

    console.log(
        'Ternary Status:',
        combinedResults.status
    );

    console.log(
        'Arithmetic Precedence:',
        combinedResults.arithmeticPrecedence
    );

    console.log(
        'Grouped Arithmetic:',
        combinedResults.groupedArithmetic
    );


    // Step 8 - Verify application reset

    console.log('==============================');
    console.log('APPLICATION RESET VALIDATION');
    console.log('==============================');


    await page.getByRole('button', {
        name: 'Reset Application'
    }).click();


    await expect(
        page.locator('#approvedCount')
    ).toHaveText('0');

    await expect(
        page.locator('#rejectedCount')
    ).toHaveText('0');

    await expect(
        page.locator('#totalCount')
    ).toHaveText('0');

    await expect(
        page.locator('#approvedDays')
    ).toHaveText('0');

    await expect(
        page.locator('#requestStatus')
    ).toHaveText('Pending');

    await expect(
        page.locator('#validationMessage')
    ).toHaveText('Application reset successfully');


    console.log('Approved Requests After Reset: 0');

    console.log('Rejected Requests After Reset: 0');

    console.log('Total Requests After Reset: 0');

    console.log('Approved Days After Reset: 0');


    // Step 9 - Verify original leave balance restored

    await page.getByLabel('Select Employee')
        .selectOption('EMP001');

    await page.getByLabel('Requested Leave Days')
        .fill('1');


    await page.getByRole('button', {
        name: 'Process Leave Request'
    }).click();


    await expect(
        page.locator('#initialBalance')
    ).toHaveText('12');

    await expect(
        page.locator('#remainingBalance')
    ).toHaveText('11');

    await expect(
        page.locator('#requestStatus')
    ).toHaveText('Approved');

    await expect(
        page.locator('#approvedCount')
    ).toHaveText('1');

    await expect(
        page.locator('#rejectedCount')
    ).toHaveText('0');

    await expect(
        page.locator('#totalCount')
    ).toHaveText('1');

    await expect(
        page.locator('#approvedDays')
    ).toHaveText('1');


    console.log('Restored Initial Balance: 12');

    console.log('Balance After New Request: 11');

    console.log('New Request Status: Approved');

    console.log('New Approved Count: 1');

    console.log('Reset Functionality: PASS');


    console.log('==============================');
    console.log('OPR_010 - PASSED');
    console.log('==============================');

});



// TEST CASE 10 - Combined Operator Functionality

