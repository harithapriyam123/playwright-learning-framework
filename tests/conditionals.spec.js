
const { test, expect } = require('@playwright/test');


// TEST CASE 1 - Single-Condition Validation

test('CON_001 - Verify employee eligibility using if statements', async ({ page }) => {

    test.setTimeout(240000);


    // Load Employee Eligibility Assessment application

    await page.setContent(`

        <h1>Employee Eligibility Assessment</h1>

        <label for="employeeName">Employee Name</label>

        <input id="employeeName" type="text">

        <br><br>

        <label for="employeeAge">Employee Age</label>

        <input id="employeeAge" type="number">

        <br><br>

        <label for="performanceScore">Performance Score</label>

        <input id="performanceScore" type="number">

        <br><br>

        <input id="active" type="checkbox">

        <label for="active">Employee Active</label>

        <br><br>

        <button id="assess" type="button">
            Assess Eligibility
        </button>

        <hr>

        <p id="nameEligible" hidden>
            Employee Name Valid
        </p>

        <p id="ageEligible" hidden>
            Age Eligible
        </p>

        <p id="performanceEligible" hidden>
            Performance Eligible
        </p>

        <p id="incentiveEligible" hidden>
            Incentive Eligible
        </p>

        <p id="activeEligible" hidden>
            Active Employee
        </p>

        <ul id="validationMessages"></ul>

        <p>
            Conditions Matched:
            <span id="matchedCount">0</span>
        </p>

        <p>
            Validation Errors:
            <span id="errorCount">0</span>
        </p>

        <p>
            Overall Eligibility:
            <span id="overallStatus">Pending</span>
        </p>


        <script>

            document.getElementById('assess')
                .addEventListener('click', function() {

                    // Retrieve input values

                    const name =
                        document.getElementById('employeeName').value;

                    const rawAge =
                        document.getElementById('employeeAge').value;

                    const rawScore =
                        document.getElementById('performanceScore').value;

                    const active =
                        document.getElementById('active').checked;


                    const age = Number(rawAge);

                    const score = Number(rawScore);


                    // Initialize validation results

                    let matchedCount = 0;

                    let overallStatus = 'Not Eligible';

                    const errors = [];


                    // Reset previous condition messages

                    const conditionIds = [

                        'nameEligible',

                        'ageEligible',

                        'performanceEligible',

                        'incentiveEligible',

                        'activeEligible'

                    ];


                    for (const id of conditionIds) {

                        document.getElementById(id)
                            .hidden = true;

                    }


                    // Validate employee name

                    const validName =
                        name.trim() !== '';


                    if (validName) {

                        matchedCount++;

                        document.getElementById('nameEligible')
                            .hidden = false;

                    }


                    if (!validName) {

                        errors.push(
                            'Employee name is required'
                        );

                    }


                    // Validate employee age

                    const validAge =
                        rawAge.trim() !== '' &&
                        Number.isInteger(age) &&
                        age >= 0 &&
                        age <= 120;


                    const ageEligible =
                        validAge &&
                        age >= 18 &&
                        age <= 60;


                    if (!validAge) {

                        errors.push('Invalid employee age');

                    }


                    if (validAge && !ageEligible) {

                        errors.push(
                            'Employee age is not eligible'
                        );

                    }


                    if (ageEligible) {

                        matchedCount++;

                        document.getElementById('ageEligible')
                            .hidden = false;

                    }


                    // Validate performance score

                    const validScore =
                        rawScore.trim() !== '' &&
                        Number.isInteger(score) &&
                        score >= 0 &&
                        score <= 100;


                    const performanceEligible =
                        validScore &&
                        score >= 50;


                    if (!validScore) {

                        errors.push(
                            'Invalid performance score'
                        );

                    }


                    if (
                        validScore &&
                        !performanceEligible
                    ) {

                        errors.push(
                            'Performance criteria not met'
                        );

                    }


                    if (performanceEligible) {

                        matchedCount++;

                        document.getElementById('performanceEligible')
                            .hidden = false;

                    }


                    // Validate incentive eligibility

                    const incentiveEligible =
                        validScore &&
                        score >= 90;


                    if (incentiveEligible) {

                        matchedCount++;

                        document.getElementById('incentiveEligible')
                            .hidden = false;

                    }


                    // Validate active employee status

                    if (active) {

                        matchedCount++;

                        document.getElementById('activeEligible')
                            .hidden = false;

                    }


                    if (!active) {

                        errors.push('Employee is inactive');

                    }


                    // Overall eligibility

                    if (
                        validName &&
                        ageEligible &&
                        performanceEligible &&
                        active
                    ) {

                        overallStatus = 'Eligible';

                    }


                    // Clear previous validation messages

                    const errorList =
                        document.getElementById('validationMessages');

                    errorList.replaceChildren();


                    // Display current validation messages

                    for (const error of errors) {

                        const item =
                            document.createElement('li');

                        item.textContent = error;

                        errorList.appendChild(item);

                    }


                    // Display execution results

                    document.getElementById('matchedCount')
                        .textContent = matchedCount;

                    document.getElementById('errorCount')
                        .textContent = errors.length;

                    document.getElementById('overallStatus')
                        .textContent = overallStatus;

                });

        </script>

    `);


    console.log('==============================');
    console.log('CON_001 - SINGLE CONDITION VALIDATION');
    console.log('==============================');

    console.log(
        'Employee Eligibility Assessment loaded'
    );


    // Step 1 - Verify application heading

    await expect(
        page.getByRole('heading', {
            name: 'Employee Eligibility Assessment'
        })
    ).toBeVisible();


    // Step 2 - Verify initial application state

    await expect(
        page.locator('#overallStatus')
    ).toHaveText('Pending');

    await expect(
        page.locator('#matchedCount')
    ).toHaveText('0');

    await expect(
        page.locator('#errorCount')
    ).toHaveText('0');

    await expect(
        page.locator('#validationMessages li')
    ).toHaveCount(0);


    const conditionIds = [

        'nameEligible',

        'ageEligible',

        'performanceEligible',

        'incentiveEligible',

        'activeEligible'

    ];


    for (const id of conditionIds) {

        await expect(
            page.locator('#' + id)
        ).toBeHidden();

    }


    console.log('Initial Application State: PASS');


    // Step 3 - Define default test data

    const defaultData = {

        name: 'Robert James',

        age: '32',

        score: '95',

        active: true,

        expectedStatus: 'Eligible',

        expectedMatched: 5,

        expectedErrors: [],

        expectedIncentive: true

    };


    // Step 4 - Define independent expected results

    const scenarios = [

        {
            ...defaultData,
            id: 'IF_001',
            description: 'All conditions satisfied'
        },

        {
            ...defaultData,
            id: 'IF_002',
            description: 'Below minimum age',
            age: '17',
            expectedStatus: 'Not Eligible',
            expectedMatched: 4,
            expectedErrors: [
                'Employee age is not eligible'
            ]
        },

        {
            ...defaultData,
            id: 'IF_003',
            description: 'Minimum eligible age',
            age: '18'
        },

        {
            ...defaultData,
            id: 'IF_004',
            description: 'Maximum eligible age',
            age: '60'
        },

        {
            ...defaultData,
            id: 'IF_005',
            description: 'Above maximum age',
            age: '61',
            expectedStatus: 'Not Eligible',
            expectedMatched: 4,
            expectedErrors: [
                'Employee age is not eligible'
            ]
        },

        {
            ...defaultData,
            id: 'IF_006',
            description: 'Below passing score',
            score: '49',
            expectedStatus: 'Not Eligible',
            expectedMatched: 3,
            expectedIncentive: false,
            expectedErrors: [
                'Performance criteria not met'
            ]
        },

        {
            ...defaultData,
            id: 'IF_007',
            description: 'Minimum passing score',
            score: '50',
            expectedMatched: 4,
            expectedIncentive: false
        },

        {
            ...defaultData,
            id: 'IF_008',
            description: 'Below incentive threshold',
            score: '89',
            expectedMatched: 4,
            expectedIncentive: false
        },

        {
            ...defaultData,
            id: 'IF_009',
            description: 'Exact incentive threshold',
            score: '90'
        },

        {
            ...defaultData,
            id: 'IF_010',
            description: 'Inactive employee',
            active: false,
            expectedStatus: 'Not Eligible',
            expectedMatched: 4,
            expectedErrors: [
                'Employee is inactive'
            ]
        },

        {
            ...defaultData,
            id: 'IF_011',
            description: 'Empty employee name',
            name: '',
            expectedStatus: 'Not Eligible',
            expectedMatched: 4,
            expectedErrors: [
                'Employee name is required'
            ]
        },

        {
            ...defaultData,
            id: 'IF_012',
            description: 'Whitespace-only employee name',
            name: '   ',
            expectedStatus: 'Not Eligible',
            expectedMatched: 4,
            expectedErrors: [
                'Employee name is required'
            ]
        },

        {
            ...defaultData,
            id: 'IF_013',
            description: 'Invalid age and performance score',
            age: '-1',
            score: '101',
            expectedStatus: 'Not Eligible',
            expectedMatched: 2,
            expectedIncentive: false,
            expectedErrors: [
                'Invalid employee age',
                'Invalid performance score'
            ]
        },

        {
            ...defaultData,
            id: 'IF_014',
            description: 'Multiple independent validation errors',
            name: '',
            age: '17',
            score: '40',
            active: false,
            expectedStatus: 'Not Eligible',
            expectedMatched: 0,
            expectedIncentive: false,
            expectedErrors: [
                'Employee name is required',
                'Employee age is not eligible',
                'Performance criteria not met',
                'Employee is inactive'
            ]
        },

        {
            ...defaultData,
            id: 'IF_015',
            description: 'Clear previous errors using valid data'
        }

    ];


    // Step 5 - Initialize execution counters

    let validatedScenarios = 0;

    let eligibleCount = 0;

    let ineligibleCount = 0;

    let incentiveCount = 0;

    let totalValidationErrors = 0;

    let multipleErrorScenarios = 0;


    // Step 6 - Execute all scenarios

    for (const scenario of scenarios) {

        console.log('==============================');

        console.log('Scenario ID:', scenario.id);

        console.log('Description:', scenario.description);


        // Enter employee details

        await page.getByLabel('Employee Name')
            .fill(scenario.name);

        await page.getByLabel('Employee Age')
            .fill(scenario.age);

        await page.getByLabel('Performance Score')
            .fill(scenario.score);

        await page.getByLabel('Employee Active')
            .setChecked(scenario.active);


        // Validate input values

        await expect(
            page.getByLabel('Employee Name')
        ).toHaveValue(scenario.name);

        await expect(
            page.getByLabel('Employee Age')
        ).toHaveValue(scenario.age);

        await expect(
            page.getByLabel('Performance Score')
        ).toHaveValue(scenario.score);


        expect(
            await page.locator('#active').isChecked()
        ).toBe(scenario.active);


        // Assess employee eligibility

        await page.getByRole('button', {
            name: 'Assess Eligibility'
        }).click();


        // Validate overall result

        await expect(
            page.locator('#overallStatus')
        ).toHaveText(scenario.expectedStatus);


        // Validate matched condition count

        await expect(
            page.locator('#matchedCount')
        ).toHaveText(
            String(scenario.expectedMatched)
        );


        // Validate error count

        await expect(
            page.locator('#errorCount')
        ).toHaveText(
            String(scenario.expectedErrors.length)
        );


        // Validate all independent error messages

        const errorMessages =
            page.locator('#validationMessages li');


        await expect(errorMessages).toHaveCount(
            scenario.expectedErrors.length
        );


        for (let i = 0; i < scenario.expectedErrors.length; i++) {

            await expect(
                errorMessages.nth(i)
            ).toHaveText(
                scenario.expectedErrors[i]
            );

        }


        // Step 7 - Validate conditional visibility

        const incentiveMessage =
            page.locator('#incentiveEligible');


        if (scenario.expectedIncentive) {

            await expect(
                incentiveMessage
            ).toBeVisible();

            await expect(
                incentiveMessage
            ).toHaveText('Incentive Eligible');

        }


        if (!scenario.expectedIncentive) {

            await expect(
                incentiveMessage
            ).toBeHidden();

        }


        // Validate all independent condition messages

        const validName =
            scenario.name.trim() !== '';


        const age = Number(scenario.age);

        const score = Number(scenario.score);


        const expectedAgeEligible =
            scenario.age.trim() !== '' &&
            Number.isInteger(age) &&
            age >= 18 &&
            age <= 60;


        const expectedPerformanceEligible =
            scenario.score.trim() !== '' &&
            Number.isInteger(score) &&
            score >= 50 &&
            score <= 100;


        const visibilityScenarios = [

            {
                id: 'nameEligible',
                expected: validName
            },

            {
                id: 'ageEligible',
                expected: expectedAgeEligible
            },

            {
                id: 'performanceEligible',
                expected: expectedPerformanceEligible
            },

            {
                id: 'incentiveEligible',
                expected: scenario.expectedIncentive
            },

            {
                id: 'activeEligible',
                expected: scenario.active
            }

        ];


        let visibleConditionCount = 0;


        for (const condition of visibilityScenarios) {

            const element =
                page.locator('#' + condition.id);


            if (condition.expected) {

                await expect(element)
                    .toBeVisible();

            }


            if (!condition.expected) {

                await expect(element)
                    .toBeHidden();

            }


            // Retrieve actual visibility

            const actualVisibility =
                await element.isVisible();


            expect(actualVisibility)
                .toBe(condition.expected);


            if (actualVisibility) {

                visibleConditionCount++;

            }

        }


        expect(visibleConditionCount)
            .toBe(scenario.expectedMatched);


        // Step 8 - Retrieve actual application results

        const actualStatus =
            await page.locator('#overallStatus')
                .innerText();


        const actualMatchedCount = Number(

            await page.locator('#matchedCount')
                .innerText()

        );


        const actualErrors =
            await errorMessages.allTextContents();


        const actualIncentive =
            await incentiveMessage.isVisible();


        // Compare actual and expected results

        expect(actualStatus)
            .toBe(scenario.expectedStatus);

        expect(actualMatchedCount)
            .toBe(scenario.expectedMatched);

        expect(actualErrors)
            .toEqual(scenario.expectedErrors);

        expect(actualIncentive)
            .toBe(scenario.expectedIncentive);


        // Step 9 - Display scenario details

        console.log(
            'Employee Name:',
            JSON.stringify(scenario.name)
        );

        console.log('Employee Age:', scenario.age);

        console.log('Performance Score:', scenario.score);

        console.log('Employee Active:', scenario.active);

        console.log(
            'Expected Conditions Matched:',
            scenario.expectedMatched
        );

        console.log(
            'Actual Conditions Matched:',
            actualMatchedCount
        );

        console.log(
            'Visible Conditions:',
            visibleConditionCount
        );

        console.log(
            'Incentive Eligible:',
            actualIncentive
        );

        console.log(
            'Expected Status:',
            scenario.expectedStatus
        );

        console.log('Actual Status:', actualStatus);

        console.log(
            'Validation Error Count:',
            actualErrors.length
        );

        console.log('Validation Errors:', actualErrors);


        // Step 10 - Update execution counters

        if (actualStatus === 'Eligible') {

            eligibleCount++;

        }


        if (actualStatus === 'Not Eligible') {

            ineligibleCount++;

        }


        if (actualIncentive) {

            incentiveCount++;

        }


        if (actualErrors.length > 1) {

            multipleErrorScenarios++;

        }


        totalValidationErrors += actualErrors.length;

        validatedScenarios++;


        console.log('Scenario Result: PASS');

    }


    // Step 11 - Verify previous errors cleared

    console.log('==============================');
    console.log('REASSESSMENT VALIDATION');
    console.log('==============================');


    await expect(
        page.locator('#validationMessages li')
    ).toHaveCount(0);


    await expect(
        page.locator('#errorCount')
    ).toHaveText('0');


    await expect(
        page.locator('#overallStatus')
    ).toHaveText('Eligible');


    await expect(
        page.locator('#matchedCount')
    ).toHaveText('5');


    console.log('Previous Errors Cleared: true');

    console.log('Current Validation Errors: 0');

    console.log('Current Conditions Matched: 5');

    console.log('Current Eligibility: Eligible');


    // Step 12 - Validate execution counters

    expect(validatedScenarios).toBe(15);

    expect(eligibleCount).toBe(7);

    expect(ineligibleCount).toBe(8);

    expect(incentiveCount).toBe(10);

    expect(totalValidationErrors).toBe(12);

    expect(multipleErrorScenarios).toBe(2);


    expect(
        eligibleCount + ineligibleCount
    ).toBe(validatedScenarios);


    const passPercentage =
        validatedScenarios / scenarios.length * 100;


    expect(passPercentage).toBe(100);


    // Step 13 - Final execution summary

    console.log('==============================');
    console.log('SINGLE CONDITION VALIDATION SUMMARY');
    console.log('==============================');

    console.log(
        'Total Scenarios:',
        scenarios.length
    );

    console.log(
        'Successfully Validated:',
        validatedScenarios
    );

    console.log(
        'Eligible Employees:',
        eligibleCount
    );

    console.log(
        'Ineligible Employees:',
        ineligibleCount
    );

    console.log(
        'Incentive Eligible Outcomes:',
        incentiveCount
    );

    console.log(
        'Total Validation Errors Verified:',
        totalValidationErrors
    );

    console.log(
        'Multiple Error Scenarios:',
        multipleErrorScenarios
    );

    console.log(
        'Scenario Pass Percentage:',
        passPercentage + '%'
    );


    console.log('==============================');
    console.log('CON_001 - PASSED');
    console.log('==============================');

});



// TEST CASE 2 - JavaScript if-else Statements

test('CON_002 - Verify positive and negative login conditions', async ({ page }) => {

    test.setTimeout(300000);


    // Load Employee Login Portal

    await page.setContent(`

        <h1>Employee Login Portal</h1>

        <label for="username">Username</label>

        <input id="username" type="text">

        <br><br>

        <label for="password">Password</label>

        <input id="password" type="password">

        <br><br>

        <p>
            Displayed CAPTCHA:
            <strong id="captchaCode">DEMO01</strong>
        </p>

        <label for="captcha">CAPTCHA</label>

        <input id="captcha" type="text">

        <br><br>

        <input id="locked" type="checkbox">

        <label for="locked">Account Locked</label>

        <br><br>

        <button id="login" type="button">
            Login
        </button>

        <button id="logout" type="button" disabled>
            Logout
        </button>

        <hr>

        <p id="successMessage" hidden></p>

        <p id="errorMessage" hidden></p>

        <section id="dashboard" hidden>

            <h2>Employee Dashboard</h2>

            <p id="welcomeMessage"></p>

            <p>Leave Balance: 12</p>

        </section>

        <hr>

        <p>
            Login Status:
            <span id="loginStatus">Pending</span>
        </p>

        <p>
            Successful Attempts:
            <span id="successCount">0</span>
        </p>

        <p>
            Failed Attempts:
            <span id="failureCount">0</span>
        </p>

        <p>
            Total Attempts:
            <span id="totalCount">0</span>
        </p>

        <p>
            Logout Count:
            <span id="logoutCount">0</span>
        </p>


        <script>

            let successfulAttempts = 0;

            let failedAttempts = 0;

            let logoutCount = 0;


            // Update execution counters

            function updateCounters() {

                document.getElementById('successCount')
                    .textContent = successfulAttempts;

                document.getElementById('failureCount')
                    .textContent = failedAttempts;

                document.getElementById('totalCount')
                    .textContent =
                        successfulAttempts + failedAttempts;

                document.getElementById('logoutCount')
                    .textContent = logoutCount;

            }


            // Login functionality

            document.getElementById('login')
                .addEventListener('click', function() {

                    const username =
                        document.getElementById('username').value;

                    const password =
                        document.getElementById('password').value;

                    const captcha =
                        document.getElementById('captcha').value;

                    const displayedCaptcha =
                        document.getElementById('captchaCode')
                            .textContent;

                    const locked =
                        document.getElementById('locked').checked;


                    // Clear previous messages

                    document.getElementById('successMessage')
                        .textContent = '';

                    document.getElementById('successMessage')
                        .hidden = true;

                    document.getElementById('errorMessage')
                        .textContent = '';

                    document.getElementById('errorMessage')
                        .hidden = true;


                    // Validate mandatory fields

                    const mandatoryFields =
                        username.trim() !== '' &&
                        password.trim() !== '' &&
                        captcha.trim() !== '';


                    // Validate credentials

                    const validCredentials =
                        username === 'TestUser' &&
                        password === 'Test@123';


                    // Validate CAPTCHA

                    const validCaptcha =
                        captcha === displayedCaptcha;


                    // Combined login condition

                    const validLogin =
                        mandatoryFields &&
                        validCredentials &&
                        validCaptcha &&
                        !locked;


                    // Main if-else statement

                    if (validLogin) {

                        successfulAttempts++;

                        document.getElementById('loginStatus')
                            .textContent = 'Success';

                        document.getElementById('successMessage')
                            .textContent = 'Login successful';

                        document.getElementById('successMessage')
                            .hidden = false;

                        document.getElementById('dashboard')
                            .hidden = false;

                        document.getElementById('welcomeMessage')
                            .textContent = 'Welcome, ' + username;

                        document.getElementById('login')
                            .disabled = true;

                        document.getElementById('logout')
                            .disabled = false;

                    } else {

                        failedAttempts++;

                        let errorMessage;


                        if (!mandatoryFields) {

                            errorMessage =
                                'Mandatory fields are required';

                        } else if (!validCaptcha) {

                            errorMessage = 'Invalid CAPTCHA';

                        } else {

                            errorMessage =
                                'Invalid credentials or account unavailable';

                        }


                        document.getElementById('loginStatus')
                            .textContent = 'Failed';

                        document.getElementById('errorMessage')
                            .textContent = errorMessage;

                        document.getElementById('errorMessage')
                            .hidden = false;

                        document.getElementById('dashboard')
                            .hidden = true;

                        document.getElementById('welcomeMessage')
                            .textContent = '';

                        document.getElementById('login')
                            .disabled = false;

                        document.getElementById('logout')
                            .disabled = true;

                    }


                    updateCounters();

                });


            // Logout functionality

            document.getElementById('logout')
                .addEventListener('click', function() {

                    logoutCount++;


                    // Clear input fields

                    document.getElementById('username')
                        .value = '';

                    document.getElementById('password')
                        .value = '';

                    document.getElementById('captcha')
                        .value = '';

                    document.getElementById('locked')
                        .checked = false;


                    // Clear messages

                    document.getElementById('successMessage')
                        .textContent = '';

                    document.getElementById('successMessage')
                        .hidden = true;

                    document.getElementById('errorMessage')
                        .textContent = '';

                    document.getElementById('errorMessage')
                        .hidden = true;


                    // Restore login page

                    document.getElementById('dashboard')
                        .hidden = true;

                    document.getElementById('welcomeMessage')
                        .textContent = '';

                    document.getElementById('loginStatus')
                        .textContent = 'Logged Out';

                    document.getElementById('login')
                        .disabled = false;

                    document.getElementById('logout')
                        .disabled = true;


                    updateCounters();


                    // Restore keyboard focus

                    document.getElementById('username')
                        .focus();

                });

        </script>

    `);


    console.log('==============================');
    console.log('CON_002 - IF-ELSE LOGIN VALIDATION');
    console.log('==============================');

    console.log('Employee Login Portal loaded');


    // Step 1 - Verify initial application state

    await expect(
        page.getByRole('heading', {
            name: 'Employee Login Portal'
        })
    ).toBeVisible();


    await expect(
        page.getByLabel('Password')
    ).toHaveAttribute('type', 'password');


    await expect(
        page.locator('#captchaCode')
    ).toHaveText('DEMO01');


    await expect(
        page.locator('#dashboard')
    ).toBeHidden();


    await expect(
        page.locator('#successMessage')
    ).toBeHidden();


    await expect(
        page.locator('#errorMessage')
    ).toBeHidden();


    await expect(
        page.getByRole('button', { name: 'Login' })
    ).toBeEnabled();


    await expect(
        page.getByRole('button', { name: 'Logout' })
    ).toBeDisabled();


    await expect(
        page.locator('#loginStatus')
    ).toHaveText('Pending');


    await expect(
        page.locator('#totalCount')
    ).toHaveText('0');


    console.log('Initial Application State: PASS');


    // Step 2 - Define default test data

    const defaultData = {

        username: 'TestUser',

        password: 'Test@123',

        captcha: 'DEMO01',

        locked: false,

        expectedStatus: 'Success',

        expectedMessage: 'Login successful'

    };


    const invalidCredentials =
        'Invalid credentials or account unavailable';

    const mandatoryMessage =
        'Mandatory fields are required';


    // Step 3 - Define test scenarios

    const scenarios = [

        {
            ...defaultData,
            id: 'IEL_001',
            description: 'Valid login credentials'
        },

        {
            ...defaultData,
            id: 'IEL_002',
            description: 'Incorrect username',
            username: 'WrongUser',
            expectedStatus: 'Failed',
            expectedMessage: invalidCredentials
        },

        {
            ...defaultData,
            id: 'IEL_003',
            description: 'Incorrect password',
            password: 'WrongPassword',
            expectedStatus: 'Failed',
            expectedMessage: invalidCredentials
        },

        {
            ...defaultData,
            id: 'IEL_004',
            description: 'Incorrect username and password',
            username: 'WrongUser',
            password: 'WrongPassword',
            expectedStatus: 'Failed',
            expectedMessage: invalidCredentials
        },

        {
            ...defaultData,
            id: 'IEL_005',
            description: 'Empty username',
            username: '',
            expectedStatus: 'Failed',
            expectedMessage: mandatoryMessage
        },

        {
            ...defaultData,
            id: 'IEL_006',
            description: 'Empty password',
            password: '',
            expectedStatus: 'Failed',
            expectedMessage: mandatoryMessage
        },

        {
            ...defaultData,
            id: 'IEL_007',
            description: 'Empty CAPTCHA',
            captcha: '',
            expectedStatus: 'Failed',
            expectedMessage: mandatoryMessage
        },

        {
            ...defaultData,
            id: 'IEL_008',
            description: 'Incorrect CAPTCHA',
            captcha: 'WRONG1',
            expectedStatus: 'Failed',
            expectedMessage: 'Invalid CAPTCHA'
        },

        {
            ...defaultData,
            id: 'IEL_009',
            description: 'All mandatory fields empty',
            username: '',
            password: '',
            captcha: '',
            expectedStatus: 'Failed',
            expectedMessage: mandatoryMessage
        },

        {
            ...defaultData,
            id: 'IEL_010',
            description: 'Whitespace-only username',
            username: '   ',
            expectedStatus: 'Failed',
            expectedMessage: mandatoryMessage
        },

        {
            ...defaultData,
            id: 'IEL_011',
            description: 'Incorrect username case',
            username: 'testuser',
            expectedStatus: 'Failed',
            expectedMessage: invalidCredentials
        },

        {
            ...defaultData,
            id: 'IEL_012',
            description: 'Locked employee account',
            locked: true,
            expectedStatus: 'Failed',
            expectedMessage: invalidCredentials
        },

        {
            ...defaultData,
            id: 'IEL_013',
            description: 'Incorrect CAPTCHA case',
            captcha: 'demo01',
            expectedStatus: 'Failed',
            expectedMessage: 'Invalid CAPTCHA'
        },

        {
            ...defaultData,
            id: 'IEL_014',
            description: 'Valid login after previous failures'
        },

        {
            ...defaultData,
            id: 'IEL_015',
            description: 'Valid login after logout'
        }

    ];


    // Step 4 - Initialize execution counters

    let validatedScenarios = 0;

    let successfulLogins = 0;

    let failedLogins = 0;

    let validatedLogouts = 0;

    let mandatoryErrors = 0;

    let captchaErrors = 0;

    let credentialErrors = 0;


    // Step 5 - Execute all login scenarios

    for (const scenario of scenarios) {

        console.log('==============================');

        console.log('Scenario ID:', scenario.id);

        console.log('Description:', scenario.description);


        // Enter login data

        await page.getByLabel('Username')
            .fill(scenario.username);

        await page.getByLabel('Password')
            .fill(scenario.password);

        await page.getByLabel('CAPTCHA', {
            exact: true
        }).fill(scenario.captcha);

        await page.getByLabel('Account Locked')
            .setChecked(scenario.locked);


        // Validate entered input values

        await expect(
            page.getByLabel('Username')
        ).toHaveValue(scenario.username);


        await expect(
            page.getByLabel('Password')
        ).toHaveValue(scenario.password);


        await expect(
            page.getByLabel('CAPTCHA', {
                exact: true
            })
        ).toHaveValue(scenario.captcha);


        expect(
            await page.locator('#locked').isChecked()
        ).toBe(scenario.locked);


        // Execute login

        await page.getByRole('button', {
            name: 'Login'
        }).click();


        // Verify expected login status

        await expect(
            page.locator('#loginStatus')
        ).toHaveText(scenario.expectedStatus);


        // Step 6 - Conditional Playwright assertions

        if (scenario.expectedStatus === 'Success') {

            // Positive login validation

            await expect(
                page.locator('#successMessage')
            ).toBeVisible();


            await expect(
                page.locator('#successMessage')
            ).toHaveText(scenario.expectedMessage);


            await expect(
                page.locator('#errorMessage')
            ).toBeHidden();


            await expect(
                page.locator('#errorMessage')
            ).toHaveText('');


            await expect(
                page.locator('#dashboard')
            ).toBeVisible();


            await expect(
                page.getByRole('heading', {
                    name: 'Employee Dashboard'
                })
            ).toBeVisible();


            await expect(
                page.locator('#welcomeMessage')
            ).toHaveText('Welcome, TestUser');


            await expect(
                page.getByRole('button', {
                    name: 'Login'
                })
            ).toBeDisabled();


            await expect(
                page.getByRole('button', {
                    name: 'Logout'
                })
            ).toBeEnabled();


            successfulLogins++;

        } else {

            // Negative login validation

            await expect(
                page.locator('#errorMessage')
            ).toBeVisible();


            await expect(
                page.locator('#errorMessage')
            ).toHaveText(scenario.expectedMessage);


            await expect(
                page.locator('#successMessage')
            ).toBeHidden();


            await expect(
                page.locator('#successMessage')
            ).toHaveText('');


            await expect(
                page.locator('#dashboard')
            ).toBeHidden();


            await expect(
                page.locator('#welcomeMessage')
            ).toHaveText('');


            await expect(
                page.getByRole('button', {
                    name: 'Login'
                })
            ).toBeEnabled();


            await expect(
                page.getByRole('button', {
                    name: 'Logout'
                })
            ).toBeDisabled();


            failedLogins++;


            if (
                scenario.expectedMessage === mandatoryMessage
            ) {

                mandatoryErrors++;

            } else if (
                scenario.expectedMessage === 'Invalid CAPTCHA'
            ) {

                captchaErrors++;

            } else {

                credentialErrors++;

            }

        }


        // Step 7 - Retrieve actual application results

        const actualStatus =
            await page.locator('#loginStatus')
                .innerText();


        const dashboardVisible =
            await page.locator('#dashboard')
                .isVisible();


        const successVisible =
            await page.locator('#successMessage')
                .isVisible();


        const errorVisible =
            await page.locator('#errorMessage')
                .isVisible();


        let actualMessage;


        if (scenario.expectedStatus === 'Success') {

            actualMessage =
                await page.locator('#successMessage')
                    .innerText();

        } else {

            actualMessage =
                await page.locator('#errorMessage')
                    .innerText();

        }


        expect(actualStatus)
            .toBe(scenario.expectedStatus);


        expect(actualMessage)
            .toBe(scenario.expectedMessage);


        expect(dashboardVisible)
            .toBe(scenario.expectedStatus === 'Success');


        expect(successVisible)
            .toBe(scenario.expectedStatus === 'Success');


        expect(errorVisible)
            .toBe(scenario.expectedStatus === 'Failed');


        // Only one result message should be visible

        expect(successVisible)
            .not.toBe(errorVisible);


        // Step 8 - Validate dynamic counters

        await expect(
            page.locator('#successCount')
        ).toHaveText(String(successfulLogins));


        await expect(
            page.locator('#failureCount')
        ).toHaveText(String(failedLogins));


        await expect(
            page.locator('#totalCount')
        ).toHaveText(
            String(successfulLogins + failedLogins)
        );


        // Step 9 - Display scenario results

        console.log(
            'Username:',
            JSON.stringify(scenario.username)
        );

        console.log(
            'Password Provided:',
            scenario.password.trim() !== ''
        );

        console.log(
            'CAPTCHA:',
            JSON.stringify(scenario.captcha)
        );

        console.log('Account Locked:', scenario.locked);

        console.log('Expected Status:', scenario.expectedStatus);

        console.log('Actual Status:', actualStatus);

        console.log('Expected Message:', scenario.expectedMessage);

        console.log('Actual Message:', actualMessage);

        console.log('Dashboard Visible:', dashboardVisible);

        console.log('Success Message Visible:', successVisible);

        console.log('Error Message Visible:', errorVisible);

        console.log('Successful Logins:', successfulLogins);

        console.log('Failed Logins:', failedLogins);


        // Step 10 - Logout after successful login

        if (scenario.expectedStatus === 'Success') {

            console.log('----- LOGOUT VALIDATION -----');


            await page.getByRole('button', {
                name: 'Logout'
            }).click();


            validatedLogouts++;


            await expect(
                page.locator('#loginStatus')
            ).toHaveText('Logged Out');


            await expect(
                page.locator('#dashboard')
            ).toBeHidden();


            await expect(
                page.getByLabel('Username')
            ).toHaveValue('');


            await expect(
                page.getByLabel('Password')
            ).toHaveValue('');


            await expect(
                page.getByLabel('CAPTCHA', {
                    exact: true
                })
            ).toHaveValue('');


            await expect(
                page.getByLabel('Account Locked')
            ).not.toBeChecked();


            await expect(
                page.locator('#successMessage')
            ).toBeHidden();


            await expect(
                page.locator('#errorMessage')
            ).toBeHidden();


            await expect(
                page.locator('#successMessage')
            ).toHaveText('');


            await expect(
                page.locator('#errorMessage')
            ).toHaveText('');


            await expect(
                page.getByRole('button', {
                    name: 'Login'
                })
            ).toBeEnabled();


            await expect(
                page.getByRole('button', {
                    name: 'Logout'
                })
            ).toBeDisabled();


            // Verify keyboard focus

            await expect(
                page.getByLabel('Username')
            ).toBeFocused();


            await expect(
                page.locator('#logoutCount')
            ).toHaveText(String(validatedLogouts));


            // Login counters must remain unchanged

            await expect(
                page.locator('#successCount')
            ).toHaveText(String(successfulLogins));


            await expect(
                page.locator('#failureCount')
            ).toHaveText(String(failedLogins));


            console.log('Dashboard Hidden After Logout: true');

            console.log('Credential Fields Cleared: true');

            console.log('Previous Messages Cleared: true');

            console.log('Username Focus Restored: true');

            console.log('Login Counters Preserved: true');

            console.log('Logout Validation: PASS');

        }


        validatedScenarios++;

        console.log('Scenario Result: PASS');

    }


    // Step 11 - Verify final execution counters

    expect(validatedScenarios).toBe(15);

    expect(successfulLogins).toBe(3);

    expect(failedLogins).toBe(12);

    expect(validatedLogouts).toBe(3);

    expect(mandatoryErrors).toBe(5);

    expect(captchaErrors).toBe(2);

    expect(credentialErrors).toBe(5);


    expect(
        successfulLogins + failedLogins
    ).toBe(validatedScenarios);


    expect(
        mandatoryErrors +
        captchaErrors +
        credentialErrors
    ).toBe(failedLogins);


    // Step 12 - Verify final browser state

    await expect(
        page.locator('#successCount')
    ).toHaveText('3');


    await expect(
        page.locator('#failureCount')
    ).toHaveText('12');


    await expect(
        page.locator('#totalCount')
    ).toHaveText('15');


    await expect(
        page.locator('#logoutCount')
    ).toHaveText('3');


    await expect(
        page.locator('#loginStatus')
    ).toHaveText('Logged Out');


    await expect(
        page.locator('#dashboard')
    ).toBeHidden();


    const scenarioPassPercentage =
        validatedScenarios / scenarios.length * 100;


    expect(scenarioPassPercentage).toBe(100);


    // Step 13 - Final execution summary

    console.log('==============================');
    console.log('IF-ELSE LOGIN VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Successful Logins:', successfulLogins);

    console.log('Failed Logins:', failedLogins);

    console.log('Successful Logouts:', validatedLogouts);

    console.log('Mandatory Field Errors:', mandatoryErrors);

    console.log('CAPTCHA Errors:', captchaErrors);

    console.log('Credential or Account Errors:', credentialErrors);

    console.log(
        'Scenario Pass Percentage:',
        scenarioPassPercentage + '%'
    );

    console.log('Final Application Status: Logged Out');

    console.log('==============================');
    console.log('CON_002 - PASSED');
    console.log('==============================');

});



// TEST CASE 3 - JavaScript else-if Ladder

test('CON_003 - Verify performance ratings and salary increment slabs', async ({ page }) => {

    test.setTimeout(300000);


    // Load Employee Performance Management application

    await page.setContent(`

        <style>

            .outstanding { color: darkgreen; }

            .exceeds { color: green; }

            .meets { color: blue; }

            .improvement { color: darkorange; }

            .unsatisfactory { color: red; }

        </style>

        <h1>Employee Performance Management</h1>

        <p>Employee Name: Robert James</p>

        <label for="performanceScore">
            Performance Score
        </label>

        <input id="performanceScore" type="text">

        <br><br>

        <label for="basicSalary">
            Basic Salary
        </label>

        <input id="basicSalary" type="text">

        <br><br>

        <button id="evaluate" type="button">
            Evaluate Performance
        </button>

        <button id="reset" type="button">
            Reset
        </button>

        <hr>

        <p id="errorMessage" hidden></p>

        <section id="resultPanel" hidden>

            <p>
                Performance Rating:
                <span id="rating"></span>
            </p>

            <p>
                Performance Status:
                <span id="performanceStatus"></span>
            </p>

            <p>
                Increment Percentage:
                <span id="incrementPercentage"></span>
            </p>

            <p>
                Increment Amount:
                <span id="incrementAmount"></span>
            </p>

            <p>
                Revised Monthly Salary:
                <span id="revisedSalary"></span>
            </p>

            <p>
                Revised Annual Salary:
                <span id="annualSalary"></span>
            </p>

            <p>
                Executed Rating Branches:
                <span id="branchCount"></span>
            </p>

        </section>

        <hr>

        <p>
            Evaluation Status:
            <span id="evaluationStatus">Pending</span>
        </p>

        <p>
            Valid Evaluations:
            <span id="validCount">0</span>
        </p>

        <p>
            Invalid Evaluations:
            <span id="invalidCount">0</span>
        </p>

        <p>
            Total Evaluations:
            <span id="totalCount">0</span>
        </p>


        <script>

            let validEvaluations = 0;

            let invalidEvaluations = 0;


            // Update execution counters

            function updateCounters() {

                document.getElementById('validCount')
                    .textContent = validEvaluations;

                document.getElementById('invalidCount')
                    .textContent = invalidEvaluations;

                document.getElementById('totalCount')
                    .textContent =
                        validEvaluations + invalidEvaluations;

            }


            // Clear previous evaluation results

            function clearResults() {

                document.getElementById('errorMessage')
                    .textContent = '';

                document.getElementById('errorMessage')
                    .hidden = true;

                document.getElementById('resultPanel')
                    .hidden = true;


                const resultIds = [

                    'rating',

                    'performanceStatus',

                    'incrementPercentage',

                    'incrementAmount',

                    'revisedSalary',

                    'annualSalary',

                    'branchCount'

                ];


                for (const id of resultIds) {

                    document.getElementById(id)
                        .textContent = '';

                }


                document.getElementById('rating')
                    .className = '';

            }


            // Display invalid input result

            function showError(message) {

                invalidEvaluations++;

                document.getElementById('errorMessage')
                    .textContent = message;

                document.getElementById('errorMessage')
                    .hidden = false;

                document.getElementById('evaluationStatus')
                    .textContent = 'Invalid';

                updateCounters();

            }


            // Performance evaluation

            document.getElementById('evaluate')
                .addEventListener('click', function() {

                    clearResults();


                    // Retrieve input values

                    const rawScore =
                        document.getElementById('performanceScore')
                            .value;

                    const rawSalary =
                        document.getElementById('basicSalary')
                            .value;


                    const score = Number(rawScore);

                    const salary = Number(rawSalary);


                    // Validate input data

                    const validScore =
                        rawScore.trim() !== '' &&
                        Number.isInteger(score) &&
                        score >= 0 &&
                        score <= 100;


                    const validSalary =
                        rawSalary.trim() !== '' &&
                        Number.isFinite(salary) &&
                        salary > 0;


                    // Input validation

                    if (!validScore) {

                        showError('Invalid performance score');

                        return;

                    } else if (!validSalary) {

                        showError('Invalid basic salary');

                        return;

                    }


                    // Initialize performance values

                    let rating;

                    let ratingClass;

                    let incrementPercentage;

                    let branchCount = 0;


                    // Main else-if ladder

                    if (score >= 90) {

                        rating = 'Outstanding';

                        ratingClass = 'outstanding';

                        incrementPercentage = 15;

                        branchCount++;

                    } else if (score >= 75) {

                        rating = 'Exceeds Expectations';

                        ratingClass = 'exceeds';

                        incrementPercentage = 10;

                        branchCount++;

                    } else if (score >= 60) {

                        rating = 'Meets Expectations';

                        ratingClass = 'meets';

                        incrementPercentage = 5;

                        branchCount++;

                    } else if (score >= 50) {

                        rating = 'Needs Improvement';

                        ratingClass = 'improvement';

                        incrementPercentage = 0;

                        branchCount++;

                    } else {

                        rating = 'Unsatisfactory';

                        ratingClass = 'unsatisfactory';

                        incrementPercentage = 0;

                        branchCount++;

                    }


                    // Calculate performance status

                    const performanceStatus =
                        score >= 50 ? 'Pass' : 'Fail';


                    // Calculate salary increment

                    // Round monthly increment to two decimals

                    const incrementAmount =
                        Number(
                            (
                                salary * incrementPercentage / 100
                            ).toFixed(2)
                        );


                    const revisedSalary =
                        Number(
                            (salary + incrementAmount).toFixed(2)
                        );


                    const annualSalary =
                        Number(
                            (revisedSalary * 12).toFixed(2)
                        );


                    // Display performance results

                    document.getElementById('rating')
                        .textContent = rating;

                    document.getElementById('rating')
                        .className = ratingClass;

                    document.getElementById('performanceStatus')
                        .textContent = performanceStatus;

                    document.getElementById('incrementPercentage')
                        .textContent = incrementPercentage;

                    document.getElementById('incrementAmount')
                        .textContent = incrementAmount.toFixed(2);

                    document.getElementById('revisedSalary')
                        .textContent = revisedSalary.toFixed(2);

                    document.getElementById('annualSalary')
                        .textContent = annualSalary.toFixed(2);

                    document.getElementById('branchCount')
                        .textContent = branchCount;


                    document.getElementById('resultPanel')
                        .hidden = false;

                    document.getElementById('evaluationStatus')
                        .textContent = 'Evaluated';


                    validEvaluations++;

                    updateCounters();

                });


            // Reset application

            document.getElementById('reset')
                .addEventListener('click', function() {

                    clearResults();

                    document.getElementById('performanceScore')
                        .value = '';

                    document.getElementById('basicSalary')
                        .value = '';

                    document.getElementById('evaluationStatus')
                        .textContent = 'Pending';


                    validEvaluations = 0;

                    invalidEvaluations = 0;

                    updateCounters();


                    document.getElementById('performanceScore')
                        .focus();

                });

        </script>

    `);


    console.log('==============================');
    console.log('CON_003 - ELSE-IF PERFORMANCE VALIDATION');
    console.log('==============================');

    console.log('Employee Performance Management loaded');


    // Step 1 - Verify initial application state

    await test.step('Verify initial application state', async () => {

        await expect(
            page.getByRole('heading', {
                name: 'Employee Performance Management'
            })
        ).toBeVisible();


        await expect(
            page.locator('#resultPanel')
        ).toBeHidden();


        await expect(
            page.locator('#errorMessage')
        ).toBeHidden();


        await expect(
            page.locator('#evaluationStatus')
        ).toHaveText('Pending');


        await expect(
            page.locator('#totalCount')
        ).toHaveText('0');


        console.log('Initial Application State: PASS');

    });


    // Step 2 - Define independent expected results

    const defaultData = {

        salary: '50000',

        expectedStatus: 'Evaluated',

        expectedPerformance: 'Pass',

        expectedError: ''

    };


    const scenarios = [

        {
            ...defaultData,
            id: 'EIF_001',
            score: '0',
            expectedRating: 'Unsatisfactory',
            expectedClass: 'unsatisfactory',
            expectedPerformance: 'Fail',
            expectedIncrement: 0,
            expectedAmount: 0,
            expectedSalary: 50000
        },

        {
            ...defaultData,
            id: 'EIF_002',
            score: '49',
            expectedRating: 'Unsatisfactory',
            expectedClass: 'unsatisfactory',
            expectedPerformance: 'Fail',
            expectedIncrement: 0,
            expectedAmount: 0,
            expectedSalary: 50000
        },

        {
            ...defaultData,
            id: 'EIF_003',
            score: '50',
            expectedRating: 'Needs Improvement',
            expectedClass: 'improvement',
            expectedIncrement: 0,
            expectedAmount: 0,
            expectedSalary: 50000
        },

        {
            ...defaultData,
            id: 'EIF_004',
            score: '51',
            expectedRating: 'Needs Improvement',
            expectedClass: 'improvement',
            expectedIncrement: 0,
            expectedAmount: 0,
            expectedSalary: 50000
        },

        {
            ...defaultData,
            id: 'EIF_005',
            score: '59',
            expectedRating: 'Needs Improvement',
            expectedClass: 'improvement',
            expectedIncrement: 0,
            expectedAmount: 0,
            expectedSalary: 50000
        },

        {
            ...defaultData,
            id: 'EIF_006',
            score: '60',
            expectedRating: 'Meets Expectations',
            expectedClass: 'meets',
            expectedIncrement: 5,
            expectedAmount: 2500,
            expectedSalary: 52500
        },

        {
            ...defaultData,
            id: 'EIF_007',
            score: '61',
            expectedRating: 'Meets Expectations',
            expectedClass: 'meets',
            expectedIncrement: 5,
            expectedAmount: 2500,
            expectedSalary: 52500
        },

        {
            ...defaultData,
            id: 'EIF_008',
            score: '74',
            expectedRating: 'Meets Expectations',
            expectedClass: 'meets',
            expectedIncrement: 5,
            expectedAmount: 2500,
            expectedSalary: 52500
        },

        {
            ...defaultData,
            id: 'EIF_009',
            score: '75',
            expectedRating: 'Exceeds Expectations',
            expectedClass: 'exceeds',
            expectedIncrement: 10,
            expectedAmount: 5000,
            expectedSalary: 55000
        },

        {
            ...defaultData,
            id: 'EIF_010',
            score: '76',
            expectedRating: 'Exceeds Expectations',
            expectedClass: 'exceeds',
            expectedIncrement: 10,
            expectedAmount: 5000,
            expectedSalary: 55000
        },

        {
            ...defaultData,
            id: 'EIF_011',
            score: '89',
            expectedRating: 'Exceeds Expectations',
            expectedClass: 'exceeds',
            expectedIncrement: 10,
            expectedAmount: 5000,
            expectedSalary: 55000
        },

        {
            ...defaultData,
            id: 'EIF_012',
            score: '90',
            expectedRating: 'Outstanding',
            expectedClass: 'outstanding',
            expectedIncrement: 15,
            expectedAmount: 7500,
            expectedSalary: 57500
        },

        {
            ...defaultData,
            id: 'EIF_013',
            score: '91',
            expectedRating: 'Outstanding',
            expectedClass: 'outstanding',
            expectedIncrement: 15,
            expectedAmount: 7500,
            expectedSalary: 57500
        },

        {
            ...defaultData,
            id: 'EIF_014',
            score: '100',
            expectedRating: 'Outstanding',
            expectedClass: 'outstanding',
            expectedIncrement: 15,
            expectedAmount: 7500,
            expectedSalary: 57500
        },

        {
            ...defaultData,
            id: 'EIF_015',
            score: '-1',
            expectedStatus: 'Invalid',
            expectedError: 'Invalid performance score'
        },

        {
            ...defaultData,
            id: 'EIF_016',
            score: '101',
            expectedStatus: 'Invalid',
            expectedError: 'Invalid performance score'
        },

        {
            ...defaultData,
            id: 'EIF_017',
            score: '75.5',
            expectedStatus: 'Invalid',
            expectedError: 'Invalid performance score'
        },

        {
            ...defaultData,
            id: 'EIF_018',
            score: '',
            expectedStatus: 'Invalid',
            expectedError: 'Invalid performance score'
        },

        {
            ...defaultData,
            id: 'EIF_019',
            score: 'abc',
            expectedStatus: 'Invalid',
            expectedError: 'Invalid performance score'
        },

        {
            ...defaultData,
            id: 'EIF_020',
            score: '95',
            salary: '0',
            expectedStatus: 'Invalid',
            expectedError: 'Invalid basic salary'
        },

        {
            ...defaultData,
            id: 'EIF_021',
            score: '95',
            salary: '-5000',
            expectedStatus: 'Invalid',
            expectedError: 'Invalid basic salary'
        },

        {
            ...defaultData,
            id: 'EIF_022',
            score: '95',
            salary: '',
            expectedStatus: 'Invalid',
            expectedError: 'Invalid basic salary'
        },

        {
            ...defaultData,
            id: 'EIF_023',
            score: '95',
            salary: 'abc',
            expectedStatus: 'Invalid',
            expectedError: 'Invalid basic salary'
        },

        {
            ...defaultData,
            id: 'EIF_024',
            score: '85',
            salary: '42500.50',
            expectedRating: 'Exceeds Expectations',
            expectedClass: 'exceeds',
            expectedIncrement: 10,
            expectedAmount: 4250.05,
            expectedSalary: 46750.55
        },

        {
            ...defaultData,
            id: 'EIF_025',
            score: '95',
            expectedRating: 'Outstanding',
            expectedClass: 'outstanding',
            expectedIncrement: 15,
            expectedAmount: 7500,
            expectedSalary: 57500
        }

    ];


    // Step 3 - Initialize execution counters

    let validatedScenarios = 0;

    let validEvaluations = 0;

    let invalidEvaluations = 0;

    let invalidScoreCount = 0;

    let invalidSalaryCount = 0;

    let performancePassed = 0;

    let performanceFailed = 0;

    let incrementEligible = 0;

    let noIncrementCount = 0;


    const ratingCounts = {

        'Outstanding': 0,

        'Exceeds Expectations': 0,

        'Meets Expectations': 0,

        'Needs Improvement': 0,

        'Unsatisfactory': 0

    };


    // Step 4 - Execute all scenarios

    for (const scenario of scenarios) {

        await test.step(

            scenario.id +
            ' - Score: ' + JSON.stringify(scenario.score) +
            ' | Salary: ' + JSON.stringify(scenario.salary),

            async () => {


                console.log('==============================');

                console.log('Scenario ID:', scenario.id);


                // Enter employee performance data

                await page.getByLabel('Performance Score')
                    .fill(scenario.score);


                await page.getByLabel('Basic Salary')
                    .fill(scenario.salary);


                // Validate input values

                await expect(
                    page.getByLabel('Performance Score')
                ).toHaveValue(scenario.score);


                await expect(
                    page.getByLabel('Basic Salary')
                ).toHaveValue(scenario.salary);


                // Evaluate performance

                await page.getByRole('button', {
                    name: 'Evaluate Performance'
                }).click();


                // Validate evaluation status

                await expect(
                    page.locator('#evaluationStatus')
                ).toHaveText(scenario.expectedStatus);


                console.log(
                    'Performance Score:',
                    JSON.stringify(scenario.score)
                );

                console.log(
                    'Basic Salary:',
                    JSON.stringify(scenario.salary)
                );


                // Step 5 - Conditional validation

                if (scenario.expectedStatus === 'Invalid') {

                    // Validate invalid input

                    await expect(
                        page.locator('#errorMessage')
                    ).toBeVisible();


                    await expect(
                        page.locator('#errorMessage')
                    ).toHaveText(scenario.expectedError);


                    await expect(
                        page.locator('#resultPanel')
                    ).toBeHidden();


                    // Previous results must be cleared

                    const resultIds = [

                        'rating',

                        'performanceStatus',

                        'incrementPercentage',

                        'incrementAmount',

                        'revisedSalary',

                        'annualSalary',

                        'branchCount'

                    ];


                    for (const id of resultIds) {

                        await expect(
                            page.locator('#' + id)
                        ).toHaveText('');

                    }


                    invalidEvaluations++;


                    if (
                        scenario.expectedError ===
                        'Invalid performance score'
                    ) {

                        invalidScoreCount++;

                    } else {

                        invalidSalaryCount++;

                    }


                    console.log(
                        'Expected Error:',
                        scenario.expectedError
                    );


                    console.log(
                        'Actual Error:',
                        await page.locator('#errorMessage')
                            .innerText()
                    );


                    console.log(
                        'Salary Calculation Performed:',
                        false
                    );


                } else {


                    // Step 6 - Validate successful evaluation

                    await expect(
                        page.locator('#resultPanel')
                    ).toBeVisible();


                    await expect(
                        page.locator('#errorMessage')
                    ).toBeHidden();


                    await expect(
                        page.locator('#errorMessage')
                    ).toHaveText('');


                    // Verify performance rating

                    await expect(
                        page.locator('#rating')
                    ).toHaveText(scenario.expectedRating);


                    // Verify rating classification CSS

                    await expect(
                        page.locator('#rating')
                    ).toHaveClass(scenario.expectedClass);


                    // Verify performance status

                    await expect(
                        page.locator('#performanceStatus')
                    ).toHaveText(
                        scenario.expectedPerformance
                    );


                    // Verify increment percentage

                    await expect(
                        page.locator('#incrementPercentage')
                    ).toHaveText(
                        String(scenario.expectedIncrement)
                    );


                    // Verify exact displayed financial values

                    await expect(
                        page.locator('#incrementAmount')
                    ).toHaveText(
                        scenario.expectedAmount.toFixed(2)
                    );


                    await expect(
                        page.locator('#revisedSalary')
                    ).toHaveText(
                        scenario.expectedSalary.toFixed(2)
                    );


                    // Step 7 - Retrieve actual values

                    const actualRating =
                        await page.locator('#rating')
                            .innerText();


                    const actualPerformance =
                        await page.locator('#performanceStatus')
                            .innerText();


                    const actualIncrement = Number(

                        await page.locator('#incrementPercentage')
                            .innerText()

                    );


                    const actualAmount = Number(

                        await page.locator('#incrementAmount')
                            .innerText()

                    );


                    const actualSalary = Number(

                        await page.locator('#revisedSalary')
                            .innerText()

                    );


                    const actualAnnualSalary = Number(

                        await page.locator('#annualSalary')
                            .innerText()

                    );


                    const actualBranches = Number(

                        await page.locator('#branchCount')
                            .innerText()

                    );


                    // Step 8 - Compare expected and actual values

                    expect(actualRating)
                        .toBe(scenario.expectedRating);


                    expect(actualPerformance)
                        .toBe(scenario.expectedPerformance);


                    expect(actualIncrement)
                        .toBe(scenario.expectedIncrement);


                    expect(actualAmount)
                        .toBeCloseTo(
                            scenario.expectedAmount,
                            2
                        );


                    expect(actualSalary)
                        .toBeCloseTo(
                            scenario.expectedSalary,
                            2
                        );


                    const expectedAnnualSalary =
                        scenario.expectedSalary * 12;


                    expect(actualAnnualSalary)
                        .toBeCloseTo(
                            expectedAnnualSalary,
                            2
                        );


                    // Verify only one rating branch executed

                    expect(actualBranches).toBe(1);


                    await expect(
                        page.locator('#branchCount')
                    ).toHaveText('1');


                    // Step 9 - Update counters using else-if

                    if (actualRating === 'Outstanding') {

                        ratingCounts.Outstanding++;

                    } else if (
                        actualRating === 'Exceeds Expectations'
                    ) {

                        ratingCounts['Exceeds Expectations']++;

                    } else if (
                        actualRating === 'Meets Expectations'
                    ) {

                        ratingCounts['Meets Expectations']++;

                    } else if (
                        actualRating === 'Needs Improvement'
                    ) {

                        ratingCounts['Needs Improvement']++;

                    } else if (
                        actualRating === 'Unsatisfactory'
                    ) {

                        ratingCounts.Unsatisfactory++;

                    } else {

                        throw new Error(
                            'Unexpected performance rating: ' +
                            actualRating
                        );

                    }


                    if (actualPerformance === 'Pass') {

                        performancePassed++;

                    } else {

                        performanceFailed++;

                    }


                    if (actualIncrement > 0) {

                        incrementEligible++;

                    } else {

                        noIncrementCount++;

                    }


                    validEvaluations++;


                    // Step 10 - Display actual results

                    console.log(
                        'Expected Rating:',
                        scenario.expectedRating
                    );


                    console.log(
                        'Actual Rating:',
                        actualRating
                    );


                    console.log(
                        'Rating CSS Class:',
                        scenario.expectedClass
                    );


                    console.log(
                        'Performance Status:',
                        actualPerformance
                    );


                    console.log(
                        'Increment Percentage:',
                        actualIncrement + '%'
                    );


                    console.log(
                        'Increment Amount:',
                        actualAmount.toFixed(2)
                    );


                    console.log(
                        'Expected Revised Salary:',
                        scenario.expectedSalary.toFixed(2)
                    );


                    console.log(
                        'Actual Revised Salary:',
                        actualSalary.toFixed(2)
                    );


                    console.log(
                        'Annual Salary:',
                        actualAnnualSalary.toFixed(2)
                    );


                    console.log(
                        'Executed Rating Branches:',
                        actualBranches
                    );

                }


                // Step 11 - Validate application counters

                validatedScenarios++;


                await expect(
                    page.locator('#validCount')
                ).toHaveText(String(validEvaluations));


                await expect(
                    page.locator('#invalidCount')
                ).toHaveText(String(invalidEvaluations));


                await expect(
                    page.locator('#totalCount')
                ).toHaveText(String(validatedScenarios));


                console.log('Scenario Result: PASS');

            }

        );

    }


    // Step 12 - Verify final execution counters

    await test.step('Verify final evaluation summary', async () => {

        expect(validatedScenarios).toBe(25);

        expect(validEvaluations).toBe(16);

        expect(invalidEvaluations).toBe(9);

        expect(invalidScoreCount).toBe(5);

        expect(invalidSalaryCount).toBe(4);

        expect(performancePassed).toBe(14);

        expect(performanceFailed).toBe(2);

        expect(incrementEligible).toBe(11);

        expect(noIncrementCount).toBe(5);


        expect(ratingCounts).toEqual({

            'Outstanding': 4,

            'Exceeds Expectations': 4,

            'Meets Expectations': 3,

            'Needs Improvement': 3,

            'Unsatisfactory': 2

        });


        expect(
            validEvaluations + invalidEvaluations
        ).toBe(validatedScenarios);


        expect(
            performancePassed + performanceFailed
        ).toBe(validEvaluations);


        expect(
            incrementEligible + noIncrementCount
        ).toBe(validEvaluations);


        await expect(
            page.locator('#errorMessage')
        ).toBeHidden();


        await expect(
            page.locator('#rating')
        ).toHaveText('Outstanding');


        await expect(
            page.locator('#revisedSalary')
        ).toHaveText('57500.00');

    });


    // Step 13 - Validate condition ordering

    await test.step('Verify else-if condition ordering', async () => {

        const orderResults = await page.evaluate(() => {

            const score = 95;

            let incorrectRating;

            let correctRating;


            // Incorrect ordering

            if (score >= 50) {

                incorrectRating = 'Needs Improvement';

            } else if (score >= 90) {

                incorrectRating = 'Outstanding';

            }


            // Correct ordering

            if (score >= 90) {

                correctRating = 'Outstanding';

            } else if (score >= 50) {

                correctRating = 'Needs Improvement';

            }


            return {

                incorrectRating,

                correctRating

            };

        });


        expect(orderResults.incorrectRating)
            .toBe('Needs Improvement');


        expect(orderResults.correctRating)
            .toBe('Outstanding');


        console.log('==============================');
        console.log('CONDITION ORDER VALIDATION');
        console.log('==============================');

        console.log('Performance Score: 95');

        console.log(
            'Incorrect Condition Order:',
            orderResults.incorrectRating
        );

        console.log(
            'Correct Condition Order:',
            orderResults.correctRating
        );

        console.log('Condition Order Validation: PASS');

    });


    // Step 14 - Reset application

    await test.step('Verify application reset', async () => {

        await page.getByRole('button', {
            name: 'Reset'
        }).click();


        await expect(
            page.getByLabel('Performance Score')
        ).toHaveValue('');


        await expect(
            page.getByLabel('Basic Salary')
        ).toHaveValue('');


        await expect(
            page.locator('#evaluationStatus')
        ).toHaveText('Pending');


        await expect(
            page.locator('#resultPanel')
        ).toBeHidden();


        await expect(
            page.locator('#errorMessage')
        ).toBeHidden();


        await expect(
            page.locator('#rating')
        ).toHaveText('');


        await expect(
            page.locator('#revisedSalary')
        ).toHaveText('');


        await expect(
            page.locator('#validCount')
        ).toHaveText('0');


        await expect(
            page.locator('#invalidCount')
        ).toHaveText('0');


        await expect(
            page.locator('#totalCount')
        ).toHaveText('0');


        await expect(
            page.getByLabel('Performance Score')
        ).toBeFocused();


        console.log('==============================');
        console.log('APPLICATION RESET VALIDATION');
        console.log('==============================');

        console.log('Input Fields Cleared: true');

        console.log('Previous Results Cleared: true');

        console.log('Application Counters Reset: true');

        console.log('Keyboard Focus Restored: true');

        console.log('Reset Validation: PASS');

    });


    // Step 15 - Final execution summary

    const scenarioPassPercentage =
        validatedScenarios / scenarios.length * 100;


    expect(scenarioPassPercentage).toBe(100);


    console.log('==============================');
    console.log('ELSE-IF PERFORMANCE VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Valid Evaluations:', validEvaluations);

    console.log('Invalid Evaluations:', invalidEvaluations);

    console.log('Invalid Score Scenarios:', invalidScoreCount);

    console.log('Invalid Salary Scenarios:', invalidSalaryCount);

    console.log('Performance Passed:', performancePassed);

    console.log('Performance Failed:', performanceFailed);

    console.log('Increment Eligible:', incrementEligible);

    console.log('No Increment:', noIncrementCount);


    console.log('----- RATING DISTRIBUTION -----');

    console.log('Outstanding:', ratingCounts.Outstanding);

    console.log(
        'Exceeds Expectations:',
        ratingCounts['Exceeds Expectations']
    );

    console.log(
        'Meets Expectations:',
        ratingCounts['Meets Expectations']
    );

    console.log(
        'Needs Improvement:',
        ratingCounts['Needs Improvement']
    );

    console.log(
        'Unsatisfactory:',
        ratingCounts.Unsatisfactory
    );


    console.log(
        'Scenario Pass Percentage:',
        scenarioPassPercentage + '%'
    );


    console.log('==============================');
    console.log('CON_003 - PASSED');
    console.log('==============================');

});



// TEST CASE 4 - Nested Conditional Statements

test('CON_004 - Verify multi-level employee leave approval', async ({ page }) => {

    test.setTimeout(360000);


    // Load Employee Leave Approval application

    await page.setContent(`

        <h1>Employee Leave Approval Management</h1>

        <label for="employee">Select Employee</label>

        <select id="employee">

            <option value="">Select Employee</option>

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
            Employee Department:
            <span id="department">N/A</span>
        </p>

        <p>
            Employee Status:
            <span id="employeeStatus">N/A</span>
        </p>

        <p>
            Available Balance:
            <span id="availableBalance">N/A</span>
        </p>

        <label for="leaveType">Leave Type</label>

        <select id="leaveType">

            <option value="Paid Leave">
                Paid Leave
            </option>

            <option value="Unpaid Leave">
                Unpaid Leave
            </option>

            <option value="Invalid Leave">
                Invalid Leave
            </option>

        </select>

        <br><br>

        <label for="requestedDays">
            Requested Leave Days
        </label>

        <input id="requestedDays" type="number">

        <br><br>

        <label for="approver">Select Approver</label>

        <select id="approver">

            <option value="Development Manager">
                Development Manager
            </option>

            <option value="QA Manager">
                QA Manager
            </option>

            <option value="Finance Manager">
                Finance Manager
            </option>

            <option value="HR Manager">
                HR Manager
            </option>

            <option value="Admin">
                Admin
            </option>

            <option value="Employee">
                Employee
            </option>

        </select>

        <br><br>

        <input id="locked" type="checkbox">

        <label for="locked">
            Approver Account Locked
        </label>

        <br><br>

        <button id="process" type="button">
            Process Leave Request
        </button>

        <button id="reset" type="button">
            Reset Application
        </button>

        <hr>

        <section id="resultPanel" hidden>

            <p>
                Approval Status:
                <span id="approvalStatus"></span>
            </p>

            <p>
                Approval Message:
                <span id="approvalMessage"></span>
            </p>

            <p>
                Previous Balance:
                <span id="previousBalance"></span>
            </p>

            <p>
                Remaining Balance:
                <span id="remainingBalance"></span>
            </p>

            <p>
                Paid Days Deducted:
                <span id="deductedDays"></span>
            </p>

        </section>

        <hr>

        <h2>Employee Leave Balances</h2>

        <p>
            Robert James:
            <span id="balanceEMP001">12</span>
        </p>

        <p>
            Sarah Wilson:
            <span id="balanceEMP002">5</span>
        </p>

        <p>
            David Smith:
            <span id="balanceEMP003">8</span>
        </p>

        <p>
            James Martin:
            <span id="balanceEMP004">0</span>
        </p>

        <hr>

        <h2>Request Summary</h2>

        <p>
            Total Requests:
            <span id="totalRequests">0</span>
        </p>

        <p>
            Approved Requests:
            <span id="approvedRequests">0</span>
        </p>

        <p>
            Rejected Requests:
            <span id="rejectedRequests">0</span>
        </p>

        <p>
            Total Paid Days:
            <span id="totalPaidDays">0</span>
        </p>

        <p>
            Total Unpaid Days:
            <span id="totalUnpaidDays">0</span>
        </p>

        <hr>

        <h2>Transaction History</h2>

        <table border="1">

            <thead>

                <tr>

                    <th>Request ID</th>
                    <th>Employee</th>
                    <th>Leave Type</th>
                    <th>Requested Days</th>
                    <th>Approver</th>
                    <th>Status</th>
                    <th>Previous Balance</th>
                    <th>Remaining Balance</th>

                </tr>

            </thead>

            <tbody id="history"></tbody>

        </table>


        <script>

            // Initial employee master data

            const initialEmployees = {

                EMP001: {
                    name: 'Robert James',
                    department: 'Development',
                    balance: 12,
                    active: true
                },

                EMP002: {
                    name: 'Sarah Wilson',
                    department: 'QA',
                    balance: 5,
                    active: true
                },

                EMP003: {
                    name: 'David Smith',
                    department: 'HR',
                    balance: 8,
                    active: false
                },

                EMP004: {
                    name: 'James Martin',
                    department: 'Finance',
                    balance: 0,
                    active: true
                }

            };


            // Create independent working data

            let employees = JSON.parse(
                JSON.stringify(initialEmployees)
            );


            let totalRequests = 0;

            let approvedRequests = 0;

            let rejectedRequests = 0;

            let totalPaidDays = 0;

            let totalUnpaidDays = 0;


            // Update selected employee information

            function updateEmployeeDetails() {

                const employeeId =
                    document.getElementById('employee').value;

                const employee = employees[employeeId];


                if (employee) {

                    document.getElementById('department')
                        .textContent = employee.department;

                    document.getElementById('employeeStatus')
                        .textContent =
                            employee.active ? 'Active' : 'Inactive';

                    document.getElementById('availableBalance')
                        .textContent = employee.balance;

                } else {

                    document.getElementById('department')
                        .textContent = 'N/A';

                    document.getElementById('employeeStatus')
                        .textContent = 'N/A';

                    document.getElementById('availableBalance')
                        .textContent = 'N/A';

                }

            }


            // Update all employee leave balances

            function updateBalances() {

                for (const employeeId of Object.keys(employees)) {

                    document.getElementById(
                        'balance' + employeeId
                    ).textContent =
                        employees[employeeId].balance;

                }

                updateEmployeeDetails();

            }


            // Update application counters

            function updateCounters() {

                document.getElementById('totalRequests')
                    .textContent = totalRequests;

                document.getElementById('approvedRequests')
                    .textContent = approvedRequests;

                document.getElementById('rejectedRequests')
                    .textContent = rejectedRequests;

                document.getElementById('totalPaidDays')
                    .textContent = totalPaidDays;

                document.getElementById('totalUnpaidDays')
                    .textContent = totalUnpaidDays;

            }


            // Employee selection event

            document.getElementById('employee')
                .addEventListener(
                    'change',
                    updateEmployeeDetails
                );


            // Add transaction history

            function addTransaction(values) {

                const row = document.createElement('tr');

                for (const value of values) {

                    const cell =
                        document.createElement('td');

                    cell.textContent = value;

                    row.appendChild(cell);

                }

                document.getElementById('history')
                    .appendChild(row);

            }


            // Main leave processing functionality

            document.getElementById('process')
                .addEventListener('click', function() {

                    const employeeId =
                        document.getElementById('employee')
                            .value;

                    const leaveType =
                        document.getElementById('leaveType')
                            .value;

                    const rawDays =
                        document.getElementById('requestedDays')
                            .value;

                    const approver =
                        document.getElementById('approver')
                            .value;

                    const locked =
                        document.getElementById('locked')
                            .checked;


                    const employee = employees[employeeId];

                    const requestedDays = Number(rawDays);


                    let status = 'Rejected';

                    let message = '';

                    let deductedDays = 0;


                    const previousBalance =
                        employee ? employee.balance : 'N/A';

                    let remainingBalance = previousBalance;


                    // LEVEL 1 - Employee existence

                    if (employee) {


                        // LEVEL 2 - Employee active status

                        if (employee.active) {


                            // LEVEL 3 - Valid requested days

                            if (
                                rawDays.trim() !== '' &&
                                Number.isInteger(requestedDays) &&
                                requestedDays > 0
                            ) {


                                // LEVEL 4 - Valid leave type

                                if (
                                    leaveType === 'Paid Leave' ||
                                    leaveType === 'Unpaid Leave'
                                ) {


                                    // LEVEL 5 - Approver lock status

                                    if (!locked) {


                                        // LEVEL 6 - Approver authorization

                                        const authorized =

                                            approver === 'Admin' ||

                                            approver === 'HR Manager' ||

                                            approver ===
                                                employee.department +
                                                ' Manager';


                                        if (authorized) {


                                            // LEVEL 7 - Leave type processing

                                            if (
                                                leaveType === 'Paid Leave'
                                            ) {


                                                // LEVEL 8 - Balance validation

                                                if (
                                                    requestedDays <=
                                                    employee.balance
                                                ) {

                                                    employee.balance -=
                                                        requestedDays;

                                                    deductedDays =
                                                        requestedDays;

                                                    totalPaidDays +=
                                                        requestedDays;

                                                    status = 'Approved';

                                                    message =
                                                        'Paid leave approved';

                                                } else {

                                                    message =
                                                        'Insufficient leave balance';

                                                }


                                            } else {


                                                // Unpaid leave approval

                                                totalUnpaidDays +=
                                                    requestedDays;

                                                status = 'Approved';

                                                message =
                                                    'Unpaid leave approved';

                                            }


                                        } else {

                                            message =
                                                'Unauthorized approver';

                                        }


                                    } else {

                                        message =
                                            'Approver account is locked';

                                    }


                                } else {

                                    message = 'Invalid leave type';

                                }


                            } else {

                                message = 'Invalid leave days';

                            }


                        } else {

                            message = 'Employee is inactive';

                        }


                    } else {

                        message = 'Employee is required';

                    }


                    // Retrieve current employee balance

                    if (employee) {

                        remainingBalance =
                            employee.balance;

                    }


                    // Update request counters

                    totalRequests++;


                    if (status === 'Approved') {

                        approvedRequests++;

                    } else {

                        rejectedRequests++;

                    }


                    // Display request result

                    document.getElementById('approvalStatus')
                        .textContent = status;

                    document.getElementById('approvalMessage')
                        .textContent = message;

                    document.getElementById('previousBalance')
                        .textContent = previousBalance;

                    document.getElementById('remainingBalance')
                        .textContent = remainingBalance;

                    document.getElementById('deductedDays')
                        .textContent = deductedDays;

                    document.getElementById('resultPanel')
                        .hidden = false;


                    // Generate request ID

                    const requestId =

                        'REQ_' +

                        String(totalRequests).padStart(3, '0');


                    // Record every processed request

                    addTransaction([

                        requestId,

                        employeeId || 'None',

                        leaveType,

                        rawDays || 'Empty',

                        approver,

                        status,

                        previousBalance,

                        remainingBalance

                    ]);


                    updateBalances();

                    updateCounters();

                });


            // Reset application

            document.getElementById('reset')
                .addEventListener('click', function() {


                    employees = JSON.parse(
                        JSON.stringify(initialEmployees)
                    );


                    totalRequests = 0;

                    approvedRequests = 0;

                    rejectedRequests = 0;

                    totalPaidDays = 0;

                    totalUnpaidDays = 0;


                    document.getElementById('employee')
                        .value = '';

                    document.getElementById('leaveType')
                        .value = 'Paid Leave';

                    document.getElementById('requestedDays')
                        .value = '';

                    document.getElementById('approver')
                        .value = 'Development Manager';

                    document.getElementById('locked')
                        .checked = false;


                    document.getElementById('resultPanel')
                        .hidden = true;


                    const resultIds = [

                        'approvalStatus',

                        'approvalMessage',

                        'previousBalance',

                        'remainingBalance',

                        'deductedDays'

                    ];


                    for (const id of resultIds) {

                        document.getElementById(id)
                            .textContent = '';

                    }


                    document.getElementById('history')
                        .replaceChildren();


                    updateBalances();

                    updateCounters();


                    document.getElementById('employee')
                        .focus();

                });

        </script>

    `);


    console.log('==============================');
    console.log('CON_004 - NESTED LEAVE APPROVAL');
    console.log('==============================');

    console.log('Employee Leave Approval Management loaded');


    // Step 1 - Verify initial application state

    await test.step('Verify initial application state', async () => {

        await expect(
            page.getByRole('heading', {
                name: 'Employee Leave Approval Management'
            })
        ).toBeVisible();


        await expect(
            page.locator('#resultPanel')
        ).toBeHidden();


        await expect(
            page.locator('#balanceEMP001')
        ).toHaveText('12');


        await expect(
            page.locator('#balanceEMP002')
        ).toHaveText('5');


        await expect(
            page.locator('#balanceEMP003')
        ).toHaveText('8');


        await expect(
            page.locator('#balanceEMP004')
        ).toHaveText('0');


        await expect(
            page.locator('#totalRequests')
        ).toHaveText('0');


        await expect(
            page.locator('#history tr')
        ).toHaveCount(0);


        console.log('Initial Application State: PASS');

    });


    // Step 2 - Define employee metadata

    const employeeData = {

        EMP001: {
            department: 'Development',
            status: 'Active'
        },

        EMP002: {
            department: 'QA',
            status: 'Active'
        },

        EMP003: {
            department: 'HR',
            status: 'Inactive'
        },

        EMP004: {
            department: 'Finance',
            status: 'Active'
        }

    };


    // Step 3 - Define default test data

    const defaultData = {

        employee: 'EMP001',

        leaveType: 'Paid Leave',

        approver: 'Development Manager',

        locked: false,

        expectedStatus: 'Approved',

        expectedMessage: 'Paid leave approved'

    };


    // Step 4 - Define independent expected results

    const scenarios = [

        {
            ...defaultData,
            id: 'NST_001',
            days: '3',
            expectedBefore: 12,
            expectedAfter: 9,
            expectedDeduction: 3
        },

        {
            ...defaultData,
            id: 'NST_002',
            days: '2',
            expectedBefore: 9,
            expectedAfter: 7,
            expectedDeduction: 2
        },

        {
            ...defaultData,
            id: 'NST_003',
            days: '8',
            expectedStatus: 'Rejected',
            expectedMessage: 'Insufficient leave balance',
            expectedBefore: 7,
            expectedAfter: 7,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_004',
            days: '7',
            expectedBefore: 7,
            expectedAfter: 0,
            expectedDeduction: 7
        },

        {
            ...defaultData,
            id: 'NST_005',
            days: '1',
            expectedStatus: 'Rejected',
            expectedMessage: 'Insufficient leave balance',
            expectedBefore: 0,
            expectedAfter: 0,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_006',
            days: '2',
            leaveType: 'Unpaid Leave',
            expectedMessage: 'Unpaid leave approved',
            expectedBefore: 0,
            expectedAfter: 0,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_007',
            employee: 'EMP002',
            approver: 'QA Manager',
            days: '2',
            expectedBefore: 5,
            expectedAfter: 3,
            expectedDeduction: 2
        },

        {
            ...defaultData,
            id: 'NST_008',
            employee: 'EMP002',
            approver: 'Development Manager',
            days: '1',
            expectedStatus: 'Rejected',
            expectedMessage: 'Unauthorized approver',
            expectedBefore: 3,
            expectedAfter: 3,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_009',
            employee: 'EMP002',
            approver: 'HR Manager',
            days: '1',
            expectedBefore: 3,
            expectedAfter: 2,
            expectedDeduction: 1
        },

        {
            ...defaultData,
            id: 'NST_010',
            employee: 'EMP002',
            approver: 'Admin',
            days: '2',
            expectedBefore: 2,
            expectedAfter: 0,
            expectedDeduction: 2
        },

        {
            ...defaultData,
            id: 'NST_011',
            employee: 'EMP003',
            approver: 'HR Manager',
            days: '1',
            expectedStatus: 'Rejected',
            expectedMessage: 'Employee is inactive',
            expectedBefore: 8,
            expectedAfter: 8,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_012',
            employee: 'EMP004',
            approver: 'Finance Manager',
            days: '1',
            expectedStatus: 'Rejected',
            expectedMessage: 'Insufficient leave balance',
            expectedBefore: 0,
            expectedAfter: 0,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_013',
            employee: 'EMP004',
            approver: 'Finance Manager',
            leaveType: 'Unpaid Leave',
            days: '2',
            expectedMessage: 'Unpaid leave approved',
            expectedBefore: 0,
            expectedAfter: 0,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_014',
            employee: 'EMP004',
            approver: 'Employee',
            leaveType: 'Unpaid Leave',
            days: '1',
            expectedStatus: 'Rejected',
            expectedMessage: 'Unauthorized approver',
            expectedBefore: 0,
            expectedAfter: 0,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_015',
            employee: 'EMP004',
            approver: 'Admin',
            leaveType: 'Unpaid Leave',
            locked: true,
            days: '1',
            expectedStatus: 'Rejected',
            expectedMessage: 'Approver account is locked',
            expectedBefore: 0,
            expectedAfter: 0,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_016',
            days: '0',
            expectedStatus: 'Rejected',
            expectedMessage: 'Invalid leave days',
            expectedBefore: 0,
            expectedAfter: 0,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_017',
            days: '-2',
            expectedStatus: 'Rejected',
            expectedMessage: 'Invalid leave days',
            expectedBefore: 0,
            expectedAfter: 0,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_018',
            days: '1.5',
            expectedStatus: 'Rejected',
            expectedMessage: 'Invalid leave days',
            expectedBefore: 0,
            expectedAfter: 0,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_019',
            days: '',
            expectedStatus: 'Rejected',
            expectedMessage: 'Invalid leave days',
            expectedBefore: 0,
            expectedAfter: 0,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_020',
            days: '1',
            leaveType: 'Invalid Leave',
            expectedStatus: 'Rejected',
            expectedMessage: 'Invalid leave type',
            expectedBefore: 0,
            expectedAfter: 0,
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_021',
            employee: '',
            days: '1',
            expectedStatus: 'Rejected',
            expectedMessage: 'Employee is required',
            expectedBefore: 'N/A',
            expectedAfter: 'N/A',
            expectedDeduction: 0
        },

        {
            ...defaultData,
            id: 'NST_022',
            employee: 'EMP002',
            approver: 'QA Manager',
            leaveType: 'Unpaid Leave',
            days: '1',
            expectedMessage: 'Unpaid leave approved',
            expectedBefore: 0,
            expectedAfter: 0,
            expectedDeduction: 0
        }

    ];


    // Step 5 - Initialize expected employee balances

    const expectedBalances = {

        EMP001: 12,

        EMP002: 5,

        EMP003: 8,

        EMP004: 0

    };


    let validatedScenarios = 0;

    let approvedCount = 0;

    let rejectedCount = 0;

    let paidApprovals = 0;

    let unpaidApprovals = 0;

    let paidDays = 0;

    let unpaidDays = 0;

    let unchangedRejectedBalances = 0;


    const rejectionCounts = {

        'Insufficient leave balance': 0,

        'Unauthorized approver': 0,

        'Employee is inactive': 0,

        'Approver account is locked': 0,

        'Invalid leave days': 0,

        'Invalid leave type': 0,

        'Employee is required': 0

    };


    // Step 6 - Execute all sequential scenarios

    for (const scenario of scenarios) {

        await test.step(scenario.id, async () => {

            console.log('==============================');

            console.log('Scenario ID:', scenario.id);


            // Select employee

            await page.getByLabel('Select Employee')
                .selectOption(scenario.employee);


            await expect(
                page.getByLabel('Select Employee')
            ).toHaveValue(scenario.employee);


            // Verify employee details

            if (scenario.employee) {

                const details =
                    employeeData[scenario.employee];


                await expect(
                    page.locator('#department')
                ).toHaveText(details.department);


                await expect(
                    page.locator('#employeeStatus')
                ).toHaveText(details.status);


                await expect(
                    page.locator('#availableBalance')
                ).toHaveText(
                    String(scenario.expectedBefore)
                );


            } else {


                await expect(
                    page.locator('#department')
                ).toHaveText('N/A');


                await expect(
                    page.locator('#employeeStatus')
                ).toHaveText('N/A');


                await expect(
                    page.locator('#availableBalance')
                ).toHaveText('N/A');

            }


            // Enter leave request details

            await page.getByLabel('Leave Type')
                .selectOption(scenario.leaveType);


            await page.getByLabel('Requested Leave Days')
                .fill(scenario.days);


            await page.getByLabel('Select Approver')
                .selectOption(scenario.approver);


            await page.getByLabel('Approver Account Locked')
                .setChecked(scenario.locked);


            // Verify entered values

            await expect(
                page.getByLabel('Leave Type')
            ).toHaveValue(scenario.leaveType);


            await expect(
                page.getByLabel('Requested Leave Days')
            ).toHaveValue(scenario.days);


            await expect(
                page.getByLabel('Select Approver')
            ).toHaveValue(scenario.approver);


            expect(
                await page.locator('#locked').isChecked()
            ).toBe(scenario.locked);


            // Process leave request

            await page.getByRole('button', {
                name: 'Process Leave Request'
            }).click();


            // Verify result visibility

            await expect(
                page.locator('#resultPanel')
            ).toBeVisible();


            // Step 7 - Validate expected result

            await expect(
                page.locator('#approvalStatus')
            ).toHaveText(scenario.expectedStatus);


            await expect(
                page.locator('#approvalMessage')
            ).toHaveText(scenario.expectedMessage);


            await expect(
                page.locator('#previousBalance')
            ).toHaveText(
                String(scenario.expectedBefore)
            );


            await expect(
                page.locator('#remainingBalance')
            ).toHaveText(
                String(scenario.expectedAfter)
            );


            await expect(
                page.locator('#deductedDays')
            ).toHaveText(
                String(scenario.expectedDeduction)
            );


            // Retrieve actual result values

            const actualStatus =
                await page.locator('#approvalStatus')
                    .innerText();


            const actualMessage =
                await page.locator('#approvalMessage')
                    .innerText();


            const actualBefore =
                await page.locator('#previousBalance')
                    .innerText();


            const actualAfter =
                await page.locator('#remainingBalance')
                    .innerText();


            const actualDeduction = Number(

                await page.locator('#deductedDays')
                    .innerText()

            );


            // Step 8 - Nested conditional assertions

            if (scenario.expectedStatus === 'Approved') {


                expect(actualStatus).toBe('Approved');

                approvedCount++;


                if (scenario.leaveType === 'Paid Leave') {


                    paidApprovals++;


                    expect(actualDeduction)
                        .toBe(Number(scenario.days));


                    expect(Number(actualAfter))
                        .toBe(
                            Number(actualBefore) -
                            Number(scenario.days)
                        );


                    paidDays += Number(scenario.days);


                    console.log(
                        'Paid Leave Deduction Verified:',
                        true
                    );


                } else {


                    unpaidApprovals++;


                    expect(actualDeduction).toBe(0);


                    expect(actualAfter).toBe(actualBefore);


                    unpaidDays += Number(scenario.days);


                    console.log(
                        'Unpaid Leave Balance Preserved:',
                        true
                    );

                }


            } else {


                expect(actualStatus).toBe('Rejected');


                rejectedCount++;


                expect(actualDeduction).toBe(0);


                expect(actualAfter).toBe(actualBefore);


                unchangedRejectedBalances++;


                expect(
                    Object.keys(rejectionCounts)
                ).toContain(scenario.expectedMessage);


                rejectionCounts[
                    scenario.expectedMessage
                ]++;


                console.log(
                    'Rejected Request Balance Preserved:',
                    true
                );

            }


            // Step 9 - Validate employee data integrity

            if (scenario.employee) {

                expectedBalances[scenario.employee] =
                    scenario.expectedAfter;

            }


            for (
                const employeeId of Object.keys(expectedBalances)
            ) {

                await expect(

                    page.locator(
                        '#balance' + employeeId
                    )

                ).toHaveText(

                    String(expectedBalances[employeeId])

                );

            }


            await expect(
                page.locator('#availableBalance')
            ).toHaveText(
                String(scenario.expectedAfter)
            );


            console.log(
                'All Employee Balances Verified:',
                true
            );


            // Step 10 - Validate transaction history

            validatedScenarios++;


            const historyRows =
                page.locator('#history tr');


            await expect(historyRows)
                .toHaveCount(validatedScenarios);


            const latestRow =
                historyRows.last();


            const expectedRequestId =

                'REQ_' +

                String(validatedScenarios)
                    .padStart(3, '0');


            const expectedTransaction = [

                expectedRequestId,

                scenario.employee || 'None',

                scenario.leaveType,

                scenario.days || 'Empty',

                scenario.approver,

                scenario.expectedStatus,

                String(scenario.expectedBefore),

                String(scenario.expectedAfter)

            ];


            await expect(
                latestRow.locator('td')
            ).toHaveCount(8);


            await expect(latestRow)
                .toContainText(expectedRequestId);


            const actualTransaction =
                await latestRow.locator('td')
                    .allTextContents();


            expect(actualTransaction)
                .toEqual(expectedTransaction);


            // Step 11 - Verify cumulative counters

            await expect(
                page.locator('#totalRequests')
            ).toHaveText(
                String(validatedScenarios)
            );


            await expect(
                page.locator('#approvedRequests')
            ).toHaveText(String(approvedCount));


            await expect(
                page.locator('#rejectedRequests')
            ).toHaveText(String(rejectedCount));


            await expect(
                page.locator('#totalPaidDays')
            ).toHaveText(String(paidDays));


            await expect(
                page.locator('#totalUnpaidDays')
            ).toHaveText(String(unpaidDays));


            // Step 12 - Display scenario details

            console.log(
                'Employee:',
                scenario.employee || 'None'
            );

            console.log('Leave Type:', scenario.leaveType);

            console.log(
                'Requested Days:',
                scenario.days || 'Empty'
            );

            console.log('Approver:', scenario.approver);

            console.log('Approver Locked:', scenario.locked);

            console.log('Previous Balance:', actualBefore);

            console.log('Remaining Balance:', actualAfter);

            console.log('Paid Days Deducted:', actualDeduction);

            console.log('Expected Status:', scenario.expectedStatus);

            console.log('Actual Status:', actualStatus);

            console.log('Approval Message:', actualMessage);

            console.log('Transaction ID:', expectedRequestId);

            console.log('Transaction History Verified: true');

            console.log('Scenario Result: PASS');

        });

    }


    // Step 13 - Final cumulative validation

    await test.step('Verify final leave approval summary', async () => {

        expect(validatedScenarios).toBe(22);

        expect(approvedCount).toBe(9);

        expect(rejectedCount).toBe(13);

        expect(paidApprovals).toBe(6);

        expect(unpaidApprovals).toBe(3);

        expect(paidDays).toBe(17);

        expect(unpaidDays).toBe(5);

        expect(unchangedRejectedBalances).toBe(13);


        expect(rejectionCounts).toEqual({

            'Insufficient leave balance': 3,

            'Unauthorized approver': 2,

            'Employee is inactive': 1,

            'Approver account is locked': 1,

            'Invalid leave days': 4,

            'Invalid leave type': 1,

            'Employee is required': 1

        });


        expect(
            approvedCount + rejectedCount
        ).toBe(validatedScenarios);


        expect(
            paidApprovals + unpaidApprovals
        ).toBe(approvedCount);


        expect(expectedBalances).toEqual({

            EMP001: 0,

            EMP002: 0,

            EMP003: 8,

            EMP004: 0

        });


        await expect(
            page.locator('#history tr')
        ).toHaveCount(22);


        await expect(
            page.locator('#balanceEMP001')
        ).toHaveText('0');


        await expect(
            page.locator('#balanceEMP002')
        ).toHaveText('0');


        await expect(
            page.locator('#balanceEMP003')
        ).toHaveText('8');


        await expect(
            page.locator('#balanceEMP004')
        ).toHaveText('0');


        console.log('==============================');
        console.log('FINAL EMPLOYEE BALANCES');
        console.log('==============================');

        console.log('Robert James:', expectedBalances.EMP001);

        console.log('Sarah Wilson:', expectedBalances.EMP002);

        console.log('David Smith:', expectedBalances.EMP003);

        console.log('James Martin:', expectedBalances.EMP004);

        console.log('Employee Data Integrity: PASS');

    });


    // Step 14 - Validate application reset

    await test.step('Verify application reset', async () => {


        await page.getByRole('button', {
            name: 'Reset Application'
        }).click();


        await expect(
            page.locator('#resultPanel')
        ).toBeHidden();


        await expect(
            page.getByLabel('Select Employee')
        ).toHaveValue('');


        await expect(
            page.getByLabel('Requested Leave Days')
        ).toHaveValue('');


        await expect(
            page.getByLabel('Leave Type')
        ).toHaveValue('Paid Leave');


        await expect(
            page.getByLabel('Select Approver')
        ).toHaveValue('Development Manager');


        await expect(
            page.getByLabel('Approver Account Locked')
        ).not.toBeChecked();


        await expect(
            page.locator('#history tr')
        ).toHaveCount(0);


        await expect(
            page.locator('#balanceEMP001')
        ).toHaveText('12');


        await expect(
            page.locator('#balanceEMP002')
        ).toHaveText('5');


        await expect(
            page.locator('#balanceEMP003')
        ).toHaveText('8');


        await expect(
            page.locator('#balanceEMP004')
        ).toHaveText('0');


        const counterIds = [

            'totalRequests',

            'approvedRequests',

            'rejectedRequests',

            'totalPaidDays',

            'totalUnpaidDays'

        ];


        for (const id of counterIds) {

            await expect(
                page.locator('#' + id)
            ).toHaveText('0');

        }


        await expect(
            page.getByLabel('Select Employee')
        ).toBeFocused();


        console.log('==============================');
        console.log('APPLICATION RESET VALIDATION');
        console.log('==============================');

        console.log('Original Balances Restored: true');

        console.log('Transaction History Cleared: true');

        console.log('Application Counters Reset: true');

        console.log('Input Fields Reset: true');

        console.log('Keyboard Focus Restored: true');

        console.log('Reset Validation: PASS');

    });


    // Step 15 - Verify fresh transaction after reset

    await test.step('Verify new request after reset', async () => {


        await page.getByLabel('Select Employee')
            .selectOption('EMP001');


        await expect(
            page.locator('#availableBalance')
        ).toHaveText('12');


        await page.getByLabel('Requested Leave Days')
            .fill('1');


        await page.getByRole('button', {
            name: 'Process Leave Request'
        }).click();


        await expect(
            page.locator('#approvalStatus')
        ).toHaveText('Approved');


        await expect(
            page.locator('#remainingBalance')
        ).toHaveText('11');


        await expect(
            page.locator('#balanceEMP001')
        ).toHaveText('11');


        await expect(
            page.locator('#totalRequests')
        ).toHaveText('1');


        await expect(
            page.locator('#approvedRequests')
        ).toHaveText('1');


        await expect(
            page.locator('#rejectedRequests')
        ).toHaveText('0');


        await expect(
            page.locator('#totalPaidDays')
        ).toHaveText('1');


        await expect(
            page.locator('#history tr')
        ).toHaveCount(1);


        await expect(
            page.locator('#history tr').first()
        ).toContainText('REQ_001');


        console.log('==============================');
        console.log('POST-RESET TRANSACTION VALIDATION');
        console.log('==============================');

        console.log('Initial Balance: 12');

        console.log('Requested Days: 1');

        console.log('Remaining Balance: 11');

        console.log('New Transaction ID: REQ_001');

        console.log('Post-Reset Validation: PASS');

    });


    // Step 16 - Final execution summary

    const scenarioPassPercentage =

        validatedScenarios /

        scenarios.length * 100;


    expect(scenarioPassPercentage).toBe(100);


    console.log('==============================');
    console.log('NESTED LEAVE APPROVAL SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Approved Requests:', approvedCount);

    console.log('Rejected Requests:', rejectedCount);

    console.log('Paid Leave Approvals:', paidApprovals);

    console.log('Unpaid Leave Approvals:', unpaidApprovals);

    console.log('Total Paid Days Deducted:', paidDays);

    console.log('Total Unpaid Days Approved:', unpaidDays);

    console.log(
        'Rejected Requests With Unchanged Results:',
        unchangedRejectedBalances
    );


    console.log('----- REJECTION DISTRIBUTION -----');


    for (const reason of Object.keys(rejectionCounts)) {

        console.log(
            reason + ':',
            rejectionCounts[reason]
        );

    }


    console.log(
        'Scenario Pass Percentage:',
        scenarioPassPercentage + '%'
    );

    console.log('Application Reset Validation: PASS');

    console.log('Post-Reset Transaction Validation: PASS');


    console.log('==============================');
    console.log('CON_004 - PASSED');
    console.log('==============================');

});



// TEST CASE 5 - JavaScript switch Statements

test('CON_005 - Verify role-based permissions and account statuses', async ({ page }) => {

    test.setTimeout(300000);


    // Load Employee Access Management application

    await page.setContent(`

        <style>

            .granted {
                color: green;
            }

            .denied {
                color: red;
            }

            button:disabled {
                opacity: 0.5;
            }

        </style>

        <h1>Employee Access Management</h1>

        <label for="role">Employee Role</label>

        <select id="role">

            <option value="">Select Role</option>
            <option value="Admin">Admin</option>
            <option value="HR Manager">HR Manager</option>
            <option value="Manager">Manager</option>
            <option value="Employee">Employee</option>
            <option value="Guest">Guest</option>
            <option value="Unknown">Unknown</option>
            <option value="admin">admin</option>

        </select>

        <br><br>

        <label for="accountStatus">Account Status</label>

        <select id="accountStatus">

            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Probation">Probation</option>
            <option value="Inactive">Inactive</option>
            <option value="Suspended">Suspended</option>
            <option value="Locked">Locked</option>
            <option value="Unknown">Unknown</option>
            <option value="active">active</option>

        </select>

        <br><br>

        <button id="apply" type="button">
            Apply Permissions
        </button>

        <button id="reset" type="button">
            Reset Application
        </button>

        <hr>

        <h2>Application Modules</h2>

        <div id="modules">

            <button id="dashboard" disabled>
                Dashboard
            </button>

            <button id="employeeRecords" disabled>
                Employee Records
            </button>

            <button id="payroll" disabled>
                Payroll
            </button>

            <button id="leaveApproval" disabled>
                Leave Approval
            </button>

            <button id="reports" disabled>
                Reports
            </button>

            <button id="settings" disabled>
                System Settings
            </button>

        </div>

        <hr>

        <p>
            Selected Role:
            <span id="selectedRole">None</span>
        </p>

        <p>
            Selected Status:
            <span id="selectedStatus">None</span>
        </p>

        <p>
            Access Status:
            <span id="accessStatus">Pending</span>
        </p>

        <p>
            Access Message:
            <span id="accessMessage"></span>
        </p>

        <p>
            Role Classification:
            <span id="roleClassification">Pending</span>
        </p>

        <p>
            Account Classification:
            <span id="accountClassification">Pending</span>
        </p>

        <p>
            Granted Permissions:
            <span id="grantedCount">0</span>
        </p>

        <p>
            Restricted Permissions:
            <span id="restrictedCount">6</span>
        </p>

        <h2>Granted Modules</h2>

        <ul id="permissionList"></ul>

        <hr>

        <h2>Execution Summary</h2>

        <p>
            Total Evaluations:
            <span id="totalEvaluations">0</span>
        </p>

        <p>
            Granted Evaluations:
            <span id="grantedEvaluations">0</span>
        </p>

        <p>
            Denied Evaluations:
            <span id="deniedEvaluations">0</span>
        </p>

        <p>
            Opened Module:
            <span id="openedModule">None</span>
        </p>


        <script>

            const allModules = [

                'dashboard',

                'employeeRecords',

                'payroll',

                'leaveApproval',

                'reports',

                'settings'

            ];


            let totalEvaluations = 0;

            let grantedEvaluations = 0;

            let deniedEvaluations = 0;


            // Update application counters

            function updateCounters() {

                document.getElementById('totalEvaluations')
                    .textContent = totalEvaluations;

                document.getElementById('grantedEvaluations')
                    .textContent = grantedEvaluations;

                document.getElementById('deniedEvaluations')
                    .textContent = deniedEvaluations;

            }


            // Apply module permissions

            function renderPermissions(permissions) {

                const permissionList =
                    document.getElementById('permissionList');

                permissionList.replaceChildren();


                for (const moduleId of allModules) {

                    const button =
                        document.getElementById(moduleId);

                    const authorized =
                        permissions.includes(moduleId);

                    button.disabled = !authorized;


                    if (authorized) {

                        const item =
                            document.createElement('li');

                        item.textContent =
                            button.textContent.trim();

                        permissionList.appendChild(item);

                    }

                }


                document.getElementById('grantedCount')
                    .textContent = permissions.length;

                document.getElementById('restrictedCount')
                    .textContent =
                        allModules.length - permissions.length;

            }


            // Module navigation simulation

            for (const moduleId of allModules) {

                document.getElementById(moduleId)
                    .addEventListener('click', function() {

                        if (!this.disabled) {

                            document.getElementById('openedModule')
                                .textContent =
                                    this.textContent.trim();

                        }

                    });

            }


            // Main permission evaluation

            document.getElementById('apply')
                .addEventListener('click', function() {


                    const role =
                        document.getElementById('role').value;

                    const accountStatus =
                        document.getElementById('accountStatus')
                            .value;


                    let permissions = [];

                    let roleClassification;

                    let accountClassification;

                    let accessMessage;

                    let recognizedRole = true;


                    // SWITCH 1 - Role-based permissions

                    switch (role) {

                        case 'Admin':

                            permissions = [...allModules];

                            roleClassification =
                                'Administrator';

                            break;


                        case 'HR Manager':

                            permissions = [

                                'dashboard',

                                'employeeRecords',

                                'payroll',

                                'leaveApproval',

                                'reports'

                            ];

                            roleClassification =
                                'HR Management';

                            break;


                        case 'Manager':

                            permissions = [

                                'dashboard',

                                'employeeRecords',

                                'leaveApproval',

                                'reports'

                            ];

                            roleClassification =
                                'Department Management';

                            break;


                        case 'Employee':

                            permissions = ['dashboard'];

                            roleClassification =
                                'Employee Access';

                            break;


                        // Explicitly unauthorized role

                        case 'Guest':

                            permissions = [];

                            recognizedRole = false;

                            roleClassification =
                                'Guest Access';

                            break;


                        // Unknown or unsupported roles

                        default:

                            permissions = [];

                            recognizedRole = false;

                            roleClassification =
                                'Unknown Role';

                    }


                    // SWITCH 2 - Account status restrictions

                    switch (accountStatus) {

                        case 'Active':

                            accountClassification =
                                'Active Account';

                            break;


                        case 'Probation':

                            accountClassification =
                                'Probation Account';


                            if (recognizedRole) {

                                permissions = ['dashboard'];

                            } else {

                                permissions = [];

                            }

                            break;


                        // Grouped restricted account statuses

                        case 'Inactive':

                        case 'Suspended':

                        case 'Locked':

                            permissions = [];

                            accountClassification =
                                'Restricted Account';

                            break;


                        default:

                            permissions = [];

                            accountClassification =
                                'Unknown Account Status';

                    }


                    // Determine final access status

                    const accessGranted =
                        permissions.length > 0;


                    if (!recognizedRole) {

                        accessMessage =
                            'Unknown or unauthorized role';

                    } else if (
                        accountClassification ===
                        'Restricted Account'
                    ) {

                        accessMessage =
                            'Account restricted';

                    } else if (
                        accountClassification ===
                        'Unknown Account Status'
                    ) {

                        accessMessage =
                            'Unknown account status';

                    } else if (
                        accountStatus === 'Probation'
                    ) {

                        accessMessage =
                            'Probation restrictions applied';

                    } else {

                        accessMessage =
                            'Role-based permissions applied';

                    }


                    // Update evaluation counters

                    totalEvaluations++;


                    if (accessGranted) {

                        grantedEvaluations++;

                    } else {

                        deniedEvaluations++;

                    }


                    // Display evaluation results

                    document.getElementById('selectedRole')
                        .textContent = role || 'None';

                    document.getElementById('selectedStatus')
                        .textContent = accountStatus || 'None';

                    document.getElementById('roleClassification')
                        .textContent = roleClassification;

                    document.getElementById('accountClassification')
                        .textContent = accountClassification;


                    const accessElement =
                        document.getElementById('accessStatus');


                    accessElement.textContent =
                        accessGranted
                            ? 'Access Granted'
                            : 'Access Denied';


                    accessElement.className =
                        accessGranted
                            ? 'granted'
                            : 'denied';


                    document.getElementById('accessMessage')
                        .textContent = accessMessage;


                    document.getElementById('openedModule')
                        .textContent = 'None';


                    renderPermissions(permissions);

                    updateCounters();

                });


            // Reset application

            document.getElementById('reset')
                .addEventListener('click', function() {


                    document.getElementById('role')
                        .value = '';

                    document.getElementById('accountStatus')
                        .value = '';

                    document.getElementById('selectedRole')
                        .textContent = 'None';

                    document.getElementById('selectedStatus')
                        .textContent = 'None';

                    document.getElementById('accessStatus')
                        .textContent = 'Pending';

                    document.getElementById('accessStatus')
                        .className = '';

                    document.getElementById('accessMessage')
                        .textContent = '';

                    document.getElementById('roleClassification')
                        .textContent = 'Pending';

                    document.getElementById('accountClassification')
                        .textContent = 'Pending';

                    document.getElementById('openedModule')
                        .textContent = 'None';


                    totalEvaluations = 0;

                    grantedEvaluations = 0;

                    deniedEvaluations = 0;


                    renderPermissions([]);

                    updateCounters();


                    document.getElementById('role').focus();

                });

        </script>

    `);


    console.log('==============================');
    console.log('CON_005 - SWITCH PERMISSION VALIDATION');
    console.log('==============================');


    // Step 1 - Define module identifiers

    const moduleIds = [

        'dashboard',

        'employeeRecords',

        'payroll',

        'leaveApproval',

        'reports',

        'settings'

    ];


    const moduleNames = {

        dashboard: 'Dashboard',

        employeeRecords: 'Employee Records',

        payroll: 'Payroll',

        leaveApproval: 'Leave Approval',

        reports: 'Reports',

        settings: 'System Settings'

    };


    // Step 2 - Verify initial application state

    await test.step('Verify initial application state', async () => {


        await expect(
            page.getByRole('heading', {
                name: 'Employee Access Management'
            })
        ).toBeVisible();


        await expect(
            page.locator('#accessStatus')
        ).toHaveText('Pending');


        await expect(
            page.locator('#grantedCount')
        ).toHaveText('0');


        await expect(
            page.locator('#restrictedCount')
        ).toHaveText('6');


        await expect(
            page.locator('#permissionList li')
        ).toHaveCount(0);


        for (const id of moduleIds) {

            await expect(
                page.locator('#' + id)
            ).toBeDisabled();

        }


        console.log('Initial Application State: PASS');

    });


    // Step 3 - Define independent expected permission sets

    const adminPermissions = [

        'dashboard',

        'employeeRecords',

        'payroll',

        'leaveApproval',

        'reports',

        'settings'

    ];


    const hrPermissions = [

        'dashboard',

        'employeeRecords',

        'payroll',

        'leaveApproval',

        'reports'

    ];


    const managerPermissions = [

        'dashboard',

        'employeeRecords',

        'leaveApproval',

        'reports'

    ];


    const employeePermissions = ['dashboard'];


    // Step 4 - Define default test data

    const defaultData = {

        role: 'Admin',

        status: 'Active',

        expectedPermissions: adminPermissions,

        expectedRoleClass: 'Administrator',

        expectedAccountClass: 'Active Account',

        expectedMessage: 'Role-based permissions applied'

    };


    const unauthorizedRole =
        'Unknown or unauthorized role';


    const probationMessage =
        'Probation restrictions applied';


    // Step 5 - Define test scenarios

    const scenarios = [

        {
            ...defaultData,
            id: 'SWT_001'
        },

        {
            ...defaultData,
            id: 'SWT_002',
            role: 'HR Manager',
            expectedPermissions: hrPermissions,
            expectedRoleClass: 'HR Management'
        },

        {
            ...defaultData,
            id: 'SWT_003',
            role: 'Manager',
            expectedPermissions: managerPermissions,
            expectedRoleClass: 'Department Management'
        },

        {
            ...defaultData,
            id: 'SWT_004',
            role: 'Employee',
            expectedPermissions: employeePermissions,
            expectedRoleClass: 'Employee Access'
        },

        {
            ...defaultData,
            id: 'SWT_005',
            role: 'Guest',
            expectedPermissions: [],
            expectedRoleClass: 'Guest Access',
            expectedMessage: unauthorizedRole
        },

        {
            ...defaultData,
            id: 'SWT_006',
            role: 'Unknown',
            expectedPermissions: [],
            expectedRoleClass: 'Unknown Role',
            expectedMessage: unauthorizedRole
        },

        {
            ...defaultData,
            id: 'SWT_007',
            status: 'Probation',
            expectedPermissions: employeePermissions,
            expectedAccountClass: 'Probation Account',
            expectedMessage: probationMessage
        },

        {
            ...defaultData,
            id: 'SWT_008',
            role: 'HR Manager',
            status: 'Probation',
            expectedPermissions: employeePermissions,
            expectedRoleClass: 'HR Management',
            expectedAccountClass: 'Probation Account',
            expectedMessage: probationMessage
        },

        {
            ...defaultData,
            id: 'SWT_009',
            role: 'Manager',
            status: 'Probation',
            expectedPermissions: employeePermissions,
            expectedRoleClass: 'Department Management',
            expectedAccountClass: 'Probation Account',
            expectedMessage: probationMessage
        },

        {
            ...defaultData,
            id: 'SWT_010',
            role: 'Employee',
            status: 'Probation',
            expectedPermissions: employeePermissions,
            expectedRoleClass: 'Employee Access',
            expectedAccountClass: 'Probation Account',
            expectedMessage: probationMessage
        },

        {
            ...defaultData,
            id: 'SWT_011',
            role: 'Guest',
            status: 'Probation',
            expectedPermissions: [],
            expectedRoleClass: 'Guest Access',
            expectedAccountClass: 'Probation Account',
            expectedMessage: unauthorizedRole
        },

        {
            ...defaultData,
            id: 'SWT_012',
            status: 'Inactive',
            expectedPermissions: [],
            expectedAccountClass: 'Restricted Account',
            expectedMessage: 'Account restricted'
        },

        {
            ...defaultData,
            id: 'SWT_013',
            role: 'HR Manager',
            status: 'Suspended',
            expectedPermissions: [],
            expectedRoleClass: 'HR Management',
            expectedAccountClass: 'Restricted Account',
            expectedMessage: 'Account restricted'
        },

        {
            ...defaultData,
            id: 'SWT_014',
            role: 'Manager',
            status: 'Locked',
            expectedPermissions: [],
            expectedRoleClass: 'Department Management',
            expectedAccountClass: 'Restricted Account',
            expectedMessage: 'Account restricted'
        },

        {
            ...defaultData,
            id: 'SWT_015',
            status: 'Unknown',
            expectedPermissions: [],
            expectedAccountClass: 'Unknown Account Status',
            expectedMessage: 'Unknown account status'
        },

        {
            ...defaultData,
            id: 'SWT_016',
            role: 'admin',
            expectedPermissions: [],
            expectedRoleClass: 'Unknown Role',
            expectedMessage: unauthorizedRole
        },

        {
            ...defaultData,
            id: 'SWT_017',
            status: 'active',
            expectedPermissions: [],
            expectedAccountClass: 'Unknown Account Status',
            expectedMessage: 'Unknown account status'
        },

        {
            ...defaultData,
            id: 'SWT_018',
            role: '',
            expectedPermissions: [],
            expectedRoleClass: 'Unknown Role',
            expectedMessage: unauthorizedRole
        },

        {
            ...defaultData,
            id: 'SWT_019',
            status: '',
            expectedPermissions: [],
            expectedAccountClass: 'Unknown Account Status',
            expectedMessage: 'Unknown account status'
        },

        {
            ...defaultData,
            id: 'SWT_020'
        }

    ];


    // Step 6 - Initialize execution counters

    let validatedScenarios = 0;

    let grantedScenarios = 0;

    let deniedScenarios = 0;

    let totalGrantedPermissions = 0;

    let totalRestrictedPermissions = 0;

    let moduleValidations = 0;

    let defaultRoleCases = 0;

    let defaultStatusCases = 0;

    let groupedStatusCases = 0;

    let probationCases = 0;


    // Step 7 - Execute scenarios

    for (const scenario of scenarios) {

        await test.step(scenario.id, async () => {


            console.log('==============================');

            console.log('Scenario ID:', scenario.id);


            // Select employee role

            await page.getByLabel('Employee Role')
                .selectOption(scenario.role);


            await expect(
                page.getByLabel('Employee Role')
            ).toHaveValue(scenario.role);


            // Select account status

            await page.getByLabel('Account Status')
                .selectOption(scenario.status);


            await expect(
                page.getByLabel('Account Status')
            ).toHaveValue(scenario.status);


            // Apply permissions

            await page.getByRole('button', {
                name: 'Apply Permissions'
            }).click();


            // Define expected access status

            const expectedGranted =
                scenario.expectedPermissions.length;


            const expectedRestricted =
                moduleIds.length - expectedGranted;


            const expectedAccessStatus =

                expectedGranted > 0

                    ? 'Access Granted'

                    : 'Access Denied';


            // Step 8 - Validate application result

            await expect(
                page.locator('#accessStatus')
            ).toHaveText(expectedAccessStatus);


            await expect(
                page.locator('#accessMessage')
            ).toHaveText(scenario.expectedMessage);


            await expect(
                page.locator('#roleClassification')
            ).toHaveText(scenario.expectedRoleClass);


            await expect(
                page.locator('#accountClassification')
            ).toHaveText(scenario.expectedAccountClass);


            await expect(
                page.locator('#selectedRole')
            ).toHaveText(scenario.role || 'None');


            await expect(
                page.locator('#selectedStatus')
            ).toHaveText(scenario.status || 'None');


            await expect(
                page.locator('#openedModule')
            ).toHaveText('None');


            // Step 9 - Validate access status CSS class

            if (expectedGranted > 0) {

                await expect(
                    page.locator('#accessStatus')
                ).toHaveClass('granted');

                grantedScenarios++;

            } else {

                await expect(
                    page.locator('#accessStatus')
                ).toHaveClass('denied');

                deniedScenarios++;

            }


            // Step 10 - Validate all six module permissions

            const actualPermissions = [];


            for (const moduleId of moduleIds) {

                const button =
                    page.locator('#' + moduleId);


                const expectedEnabled =
                    scenario.expectedPermissions
                        .includes(moduleId);


                if (expectedEnabled) {

                    await expect(button).toBeEnabled();

                } else {

                    await expect(button).toBeDisabled();

                }


                const actualEnabled =
                    await button.isEnabled();


                expect(actualEnabled)
                    .toBe(expectedEnabled);


                if (actualEnabled) {

                    actualPermissions.push(moduleId);

                }


                moduleValidations++;


                console.log(

                    moduleNames[moduleId] + ':',

                    actualEnabled ? 'Enabled' : 'Disabled'

                );

            }


            expect(actualPermissions)
                .toEqual(scenario.expectedPermissions);


            // Step 11 - Validate permission counters

            await expect(
                page.locator('#grantedCount')
            ).toHaveText(String(expectedGranted));


            await expect(
                page.locator('#restrictedCount')
            ).toHaveText(String(expectedRestricted));


            await expect(
                page.locator('#modules button:enabled')
            ).toHaveCount(expectedGranted);


            await expect(
                page.locator('#modules button:disabled')
            ).toHaveCount(expectedRestricted);


            // Step 12 - Validate granted permission list

            const permissionList =
                page.locator('#permissionList li');


            await expect(permissionList)
                .toHaveCount(expectedGranted);


            const actualPermissionNames =
                await permissionList.allTextContents();


            const expectedPermissionNames =

                scenario.expectedPermissions.map(

                    id => moduleNames[id]

                );


            expect(actualPermissionNames)
                .toEqual(expectedPermissionNames);


            // Step 13 - Verify authorized navigation

            if (
                scenario.expectedPermissions
                    .includes('dashboard')
            ) {

                await page.locator('#dashboard').click();


                await expect(
                    page.locator('#openedModule')
                ).toHaveText('Dashboard');


                console.log(
                    'Dashboard Navigation: PASS'
                );

            } else {

                await expect(
                    page.locator('#openedModule')
                ).toHaveText('None');


                console.log(
                    'Dashboard Access Restricted: true'
                );

            }


            // Step 14 - Track switch branch classifications

            switch (scenario.expectedRoleClass) {

                case 'Unknown Role':

                    defaultRoleCases++;

                    break;

            }


            switch (scenario.expectedAccountClass) {

                case 'Unknown Account Status':

                    defaultStatusCases++;

                    break;


                case 'Restricted Account':

                    groupedStatusCases++;

                    break;


                case 'Probation Account':

                    probationCases++;

                    break;

            }


            // Step 15 - Update test counters

            totalGrantedPermissions += expectedGranted;

            totalRestrictedPermissions += expectedRestricted;

            validatedScenarios++;


            await expect(
                page.locator('#totalEvaluations')
            ).toHaveText(String(validatedScenarios));


            await expect(
                page.locator('#grantedEvaluations')
            ).toHaveText(String(grantedScenarios));


            await expect(
                page.locator('#deniedEvaluations')
            ).toHaveText(String(deniedScenarios));


            // Display scenario details

            console.log(
                'Employee Role:',
                scenario.role || 'None'
            );


            console.log(
                'Account Status:',
                scenario.status || 'None'
            );


            console.log(
                'Role Classification:',
                scenario.expectedRoleClass
            );


            console.log(
                'Account Classification:',
                scenario.expectedAccountClass
            );


            console.log(
                'Expected Permissions:',
                scenario.expectedPermissions
            );


            console.log(
                'Actual Permissions:',
                actualPermissions
            );


            console.log(
                'Granted Permission Count:',
                expectedGranted
            );


            console.log(
                'Restricted Permission Count:',
                expectedRestricted
            );


            console.log(
                'Expected Access Status:',
                expectedAccessStatus
            );


            console.log(
                'Actual Access Status:',
                await page.locator('#accessStatus')
                    .innerText()
            );


            console.log(
                'Access Message:',
                scenario.expectedMessage
            );


            console.log('Scenario Result: PASS');

        });

    }


    // Step 16 - Verify cumulative execution summary

    await test.step('Verify permission execution summary', async () => {

        expect(validatedScenarios).toBe(20);

        expect(grantedScenarios).toBe(9);

        expect(deniedScenarios).toBe(11);

        expect(moduleValidations).toBe(120);

        expect(totalGrantedPermissions).toBe(26);

        expect(totalRestrictedPermissions).toBe(94);

        expect(defaultRoleCases).toBe(3);

        expect(defaultStatusCases).toBe(3);

        expect(groupedStatusCases).toBe(3);

        expect(probationCases).toBe(5);


        expect(
            grantedScenarios + deniedScenarios
        ).toBe(validatedScenarios);


        expect(
            totalGrantedPermissions +
            totalRestrictedPermissions
        ).toBe(moduleValidations);


        // Final scenario must restore full permissions

        await expect(
            page.locator('#modules button:enabled')
        ).toHaveCount(6);


        await expect(
            page.locator('#accessStatus')
        ).toHaveText('Access Granted');


        console.log('Permission Recovery Validation: PASS');

    });


    // Step 17 - Strict equality validation

    await test.step('Verify switch strict equality behaviour', async () => {


        const strictResults = await page.evaluate(() => {


            const rawStatus = '200';

            let stringResult;

            let numericResult;


            switch (rawStatus) {

                case 200:

                    stringResult = 'Matched';

                    break;

                default:

                    stringResult = 'Not Matched';

            }


            const convertedStatus =
                Number(rawStatus);


            switch (convertedStatus) {

                case 200:

                    numericResult = 'Matched';

                    break;

                default:

                    numericResult = 'Not Matched';

            }


            return {

                rawStatus,

                rawType: typeof rawStatus,

                stringResult,

                convertedStatus,

                convertedType: typeof convertedStatus,

                numericResult

            };

        });


        expect(strictResults).toEqual({

            rawStatus: '200',

            rawType: 'string',

            stringResult: 'Not Matched',

            convertedStatus: 200,

            convertedType: 'number',

            numericResult: 'Matched'

        });


        console.log('==============================');
        console.log('STRICT EQUALITY VALIDATION');
        console.log('==============================');


        console.log('Original Status:', strictResults.rawStatus);

        console.log('Original Type:', strictResults.rawType);

        console.log('String Match Result:', strictResults.stringResult);

        console.log('Converted Status:', strictResults.convertedStatus);

        console.log('Converted Type:', strictResults.convertedType);

        console.log('Numeric Match Result:', strictResults.numericResult);

        console.log('Strict Equality Validation: PASS');

    });


    // Step 18 - Validate switch fall-through

    await test.step('Verify switch fall-through behaviour', async () => {


        const fallThroughResults = await page.evaluate(() => {


            const role = 'Admin';

            const withoutBreak = [];

            const withBreak = [];


            // Intentional missing break

            switch (role) {

                case 'Admin':

                    withoutBreak.push('Admin');

                case 'HR Manager':

                    withoutBreak.push('HR Manager');

                case 'Employee':

                    withoutBreak.push('Employee');

                    break;

            }


            // Correct implementation

            switch (role) {

                case 'Admin':

                    withBreak.push('Admin');

                    break;

                case 'HR Manager':

                    withBreak.push('HR Manager');

                    break;

                case 'Employee':

                    withBreak.push('Employee');

                    break;

            }


            return {

                withoutBreak,

                withBreak

            };

        });


        expect(fallThroughResults.withoutBreak)
            .toEqual([
                'Admin',
                'HR Manager',
                'Employee'
            ]);


        expect(fallThroughResults.withBreak)
            .toEqual(['Admin']);


        console.log('==============================');
        console.log('FALL-THROUGH VALIDATION');
        console.log('==============================');


        console.log(
            'Without Break:',
            fallThroughResults.withoutBreak
        );


        console.log(
            'Executed Cases Without Break:',
            fallThroughResults.withoutBreak.length
        );


        console.log(
            'With Break:',
            fallThroughResults.withBreak
        );


        console.log(
            'Executed Cases With Break:',
            fallThroughResults.withBreak.length
        );


        console.log('Fall-Through Validation: PASS');

    });


    // Step 19 - Reset application

    await test.step('Verify application reset', async () => {


        await page.getByRole('button', {
            name: 'Reset Application'
        }).click();


        await expect(
            page.getByLabel('Employee Role')
        ).toHaveValue('');


        await expect(
            page.getByLabel('Account Status')
        ).toHaveValue('');


        await expect(
            page.locator('#accessStatus')
        ).toHaveText('Pending');


        await expect(
            page.locator('#accessMessage')
        ).toHaveText('');


        await expect(
            page.locator('#roleClassification')
        ).toHaveText('Pending');


        await expect(
            page.locator('#accountClassification')
        ).toHaveText('Pending');


        await expect(
            page.locator('#openedModule')
        ).toHaveText('None');


        await expect(
            page.locator('#permissionList li')
        ).toHaveCount(0);


        await expect(
            page.locator('#grantedCount')
        ).toHaveText('0');


        await expect(
            page.locator('#restrictedCount')
        ).toHaveText('6');


        for (const id of moduleIds) {

            await expect(
                page.locator('#' + id)
            ).toBeDisabled();

        }


        const counterIds = [

            'totalEvaluations',

            'grantedEvaluations',

            'deniedEvaluations'

        ];


        for (const id of counterIds) {

            await expect(
                page.locator('#' + id)
            ).toHaveText('0');

        }


        await expect(
            page.getByLabel('Employee Role')
        ).toBeFocused();


        console.log('==============================');
        console.log('APPLICATION RESET VALIDATION');
        console.log('==============================');


        console.log('Role and Status Cleared: true');

        console.log('All Permissions Revoked: true');

        console.log('Permission List Cleared: true');

        console.log('Evaluation Counters Reset: true');

        console.log('Keyboard Focus Restored: true');

        console.log('Reset Validation: PASS');

    });


    // Step 20 - Final execution summary

    const passPercentage =

        validatedScenarios /

        scenarios.length * 100;


    expect(passPercentage).toBe(100);


    console.log('==============================');
    console.log('SWITCH PERMISSION VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Successfully Validated:', validatedScenarios);

    console.log('Access Granted Scenarios:', grantedScenarios);

    console.log('Access Denied Scenarios:', deniedScenarios);

    console.log('Total Module Validations:', moduleValidations);

    console.log('Granted Module Permissions:', totalGrantedPermissions);

    console.log('Restricted Module Permissions:', totalRestrictedPermissions);

    console.log('Default Role Cases:', defaultRoleCases);

    console.log('Default Status Cases:', defaultStatusCases);

    console.log('Grouped Restricted Status Cases:', groupedStatusCases);

    console.log('Probation Status Cases:', probationCases);

    console.log('Strict Equality Validation: PASS');

    console.log('Fall-Through Validation: PASS');

    console.log('Application Reset Validation: PASS');

    console.log('Scenario Pass Percentage:', passPercentage + '%');


    console.log('==============================');
    console.log('CON_005 - PASSED');
    console.log('==============================');

});



// TEST CASE 6 - Truthy and Falsy Conditions

test('CON_006 - Verify truthy and falsy employee data validation', async ({ page }) => {

    test.setTimeout(360000);


    // Load Employee Registration application

    await page.setContent(`

        <h1>Employee Registration and Search</h1>

        <label for="employeeName">Employee Name</label>
        <input id="employeeName" type="text">

        <br><br>

        <label for="employeeEmail">Employee Email</label>
        <input id="employeeEmail" type="text">

        <br><br>

        <label for="leaveBalance">Leave Balance</label>
        <input id="leaveBalance" type="text">

        <br><br>

        <label for="activeStatus">Active Status</label>

        <select id="activeStatus">
            <option value="true">Active</option>
            <option value="false">Inactive</option>
        </select>

        <br><br>

        <label for="department">Department</label>

        <select id="department">
            <option value="">Select Department</option>
            <option value="HR">HR</option>
            <option value="QA">QA</option>
            <option value="Development">Development</option>
            <option value="Finance">Finance</option>
        </select>

        <br><br>

        <button id="register" type="button">
            Register Employee
        </button>

        <button id="reset" type="button">
            Reset Application
        </button>

        <hr>

        <p>
            Registration Status:
            <span id="registrationStatus">Pending</span>
        </p>

        <p id="successMessage" hidden></p>

        <ul id="validationErrors"></ul>

        <section id="resultPanel" hidden>

            <p>
                Registered Name:
                <span id="registeredName"></span>
            </p>

            <p>
                Registered Email:
                <span id="registeredEmail"></span>
            </p>

            <p>
                Registered Leave Balance:
                <span id="registeredBalance"></span>
            </p>

            <p>
                Registered Active Status:
                <span id="registeredActive"></span>
            </p>

            <p>
                Registered Department:
                <span id="registeredDepartment"></span>
            </p>

        </section>

        <hr>

        <h2>Registration Summary</h2>

        <p>
            Total Attempts:
            <span id="totalAttempts">0</span>
        </p>

        <p>
            Successful Registrations:
            <span id="successfulCount">0</span>
        </p>

        <p>
            Rejected Registrations:
            <span id="rejectedCount">0</span>
        </p>

        <p>
            Employee Records:
            <span id="employeeCount">0</span>
        </p>

        <hr>

        <h2>Employee Search</h2>

        <label for="searchInput">Search Employee</label>
        <input id="searchInput" type="text">

        <button id="search" type="button">
            Search
        </button>

        <p id="searchStatus">Pending</p>

        <p>
            Search Result Count:
            <span id="searchCount">0</span>
        </p>

        <table border="1">

            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Leave Balance</th>
                    <th>Active</th>
                    <th>Department</th>
                </tr>
            </thead>

            <tbody id="searchResults"></tbody>

        </table>


        <script>

            const employees = [];

            let totalAttempts = 0;

            let successfulCount = 0;

            let rejectedCount = 0;


            // Update registration counters

            function updateCounters() {

                document.getElementById('totalAttempts')
                    .textContent = totalAttempts;

                document.getElementById('successfulCount')
                    .textContent = successfulCount;

                document.getElementById('rejectedCount')
                    .textContent = rejectedCount;

                document.getElementById('employeeCount')
                    .textContent = employees.length;

            }


            // Clear previous registration results

            function clearRegistrationResults() {

                document.getElementById('successMessage')
                    .hidden = true;

                document.getElementById('successMessage')
                    .textContent = '';

                document.getElementById('validationErrors')
                    .replaceChildren();

                document.getElementById('resultPanel')
                    .hidden = true;


                const resultIds = [

                    'registeredName',

                    'registeredEmail',

                    'registeredBalance',

                    'registeredActive',

                    'registeredDepartment'

                ];


                for (const id of resultIds) {

                    document.getElementById(id)
                        .textContent = '';

                }

            }


            // Employee registration functionality

            document.getElementById('register')
                .addEventListener('click', function() {

                    clearRegistrationResults();


                    const name =
                        document.getElementById('employeeName')
                            .value.trim();

                    const email =
                        document.getElementById('employeeEmail')
                            .value.trim();

                    const rawBalance =
                        document.getElementById('leaveBalance')
                            .value;

                    const rawActive =
                        document.getElementById('activeStatus')
                            .value;

                    const rawDepartment =
                        document.getElementById('department')
                            .value;


                    const balance = Number(rawBalance);

                    const errors = [];


                    // Truthy and falsy name validation

                    if (!name) {

                        errors.push(
                            'Employee name is required'
                        );

                    }


                    // Truthy and falsy email validation

                    if (!email) {

                        errors.push(
                            'Employee email is required'
                        );

                    }


                    // Numeric validation

                    if (!rawBalance.trim()) {

                        errors.push(
                            'Leave balance is required'
                        );

                    } else if (
                        Number.isNaN(balance) ||
                        !Number.isFinite(balance) ||
                        !Number.isInteger(balance) ||
                        balance < 0
                    ) {

                        errors.push(
                            'Invalid leave balance'
                        );

                    }


                    // Explicit Boolean conversion

                    const active =
                        rawActive === 'true';


                    // Optional department

                    const department =
                        rawDepartment.trim() || 'Unassigned';


                    totalAttempts++;


                    // Validate registration

                    if (errors.length > 0) {

                        rejectedCount++;


                        document.getElementById('registrationStatus')
                            .textContent = 'Rejected';


                        const errorList =
                            document.getElementById('validationErrors');


                        for (const error of errors) {

                            const item =
                                document.createElement('li');

                            item.textContent = error;

                            errorList.appendChild(item);

                        }


                    } else {


                        const employee = {

                            name,

                            email,

                            balance,

                            active,

                            department

                        };


                        employees.push(employee);

                        successfulCount++;


                        document.getElementById('registrationStatus')
                            .textContent = 'Registered';


                        document.getElementById('successMessage')
                            .textContent = 'Registration successful';


                        document.getElementById('successMessage')
                            .hidden = false;


                        document.getElementById('registeredName')
                            .textContent = employee.name;


                        document.getElementById('registeredEmail')
                            .textContent = employee.email;


                        document.getElementById('registeredBalance')
                            .textContent = employee.balance;


                        document.getElementById('registeredActive')
                            .textContent = employee.active;


                        document.getElementById('registeredDepartment')
                            .textContent = employee.department;


                        document.getElementById('resultPanel')
                            .hidden = false;

                    }


                    updateCounters();

                });


            // Employee search functionality

            document.getElementById('search')
                .addEventListener('click', function() {

                    const query =
                        document.getElementById('searchInput')
                            .value.trim().toLowerCase();


                    const results = employees.filter(

                        employee =>
                            employee.name.toLowerCase()
                                .includes(query)

                    );


                    const table =
                        document.getElementById('searchResults');


                    // Clear previous search records

                    table.replaceChildren();


                    // Validate array content correctly

                    if (
                        Array.isArray(results) &&
                        results.length > 0
                    ) {

                        document.getElementById('searchStatus')
                            .textContent = 'Employees Found';


                        for (const employee of results) {

                            const row =
                                document.createElement('tr');


                            const values = [

                                employee.name,

                                employee.email,

                                employee.balance,

                                employee.active,

                                employee.department

                            ];


                            for (const value of values) {

                                const cell =
                                    document.createElement('td');

                                cell.textContent = value;

                                row.appendChild(cell);

                            }


                            table.appendChild(row);

                        }


                    } else {


                        document.getElementById('searchStatus')
                            .textContent = 'No Employees Found';

                    }


                    document.getElementById('searchCount')
                        .textContent = results.length;

                });


            // Reset application

            document.getElementById('reset')
                .addEventListener('click', function() {

                    employees.length = 0;

                    totalAttempts = 0;

                    successfulCount = 0;

                    rejectedCount = 0;


                    clearRegistrationResults();


                    const inputIds = [

                        'employeeName',

                        'employeeEmail',

                        'leaveBalance',

                        'searchInput'

                    ];


                    for (const id of inputIds) {

                        document.getElementById(id)
                            .value = '';

                    }


                    document.getElementById('activeStatus')
                        .value = 'true';

                    document.getElementById('department')
                        .value = '';

                    document.getElementById('registrationStatus')
                        .textContent = 'Pending';

                    document.getElementById('searchStatus')
                        .textContent = 'Pending';

                    document.getElementById('searchCount')
                        .textContent = '0';

                    document.getElementById('searchResults')
                        .replaceChildren();


                    updateCounters();


                    document.getElementById('employeeName')
                        .focus();

                });

        </script>

    `);


    console.log('==============================');
    console.log('CON_006 - TRUTHY AND FALSY VALIDATION');
    console.log('==============================');


    // Step 1 - Verify initial application state

    await test.step('Verify initial application state', async () => {

        await expect(
            page.getByRole('heading', {
                name: 'Employee Registration and Search'
            })
        ).toBeVisible();

        await expect(
            page.locator('#registrationStatus')
        ).toHaveText('Pending');

        await expect(
            page.locator('#employeeCount')
        ).toHaveText('0');

        await expect(
            page.locator('#resultPanel')
        ).toBeHidden();

        await expect(
            page.locator('#validationErrors li')
        ).toHaveCount(0);

        console.log('Initial Application State: PASS');

    });


    // Step 2 - Define default test data

    const defaultData = {

        name: 'Robert James',

        email: 'employee@example.com',

        balance: '12',

        active: 'true',

        department: 'Development',

        expectedStatus: 'Registered',

        expectedErrors: []

    };


    // Step 3 - Define registration scenarios

    const registrationScenarios = [

        {
            ...defaultData,
            id: 'TF_001',
            expectedRecord: [
                'Robert James',
                'employee@example.com',
                '12',
                'true',
                'Development'
            ]
        },

        {
            ...defaultData,
            id: 'TF_002',
            name: '',
            expectedStatus: 'Rejected',
            expectedErrors: [
                'Employee name is required'
            ]
        },

        {
            ...defaultData,
            id: 'TF_003',
            name: '   ',
            expectedStatus: 'Rejected',
            expectedErrors: [
                'Employee name is required'
            ]
        },

        {
            ...defaultData,
            id: 'TF_004',
            email: '',
            expectedStatus: 'Rejected',
            expectedErrors: [
                'Employee email is required'
            ]
        },

        {
            ...defaultData,
            id: 'TF_005',
            email: '   ',
            expectedStatus: 'Rejected',
            expectedErrors: [
                'Employee email is required'
            ]
        },

        {
            ...defaultData,
            id: 'TF_006',
            name: 'Sarah Wilson',
            email: 'sarah@example.com',
            balance: '0',
            department: 'QA',
            expectedRecord: [
                'Sarah Wilson',
                'sarah@example.com',
                '0',
                'true',
                'QA'
            ]
        },

        {
            ...defaultData,
            id: 'TF_007',
            balance: '',
            expectedStatus: 'Rejected',
            expectedErrors: [
                'Leave balance is required'
            ]
        },

        {
            ...defaultData,
            id: 'TF_008',
            balance: '-1',
            expectedStatus: 'Rejected',
            expectedErrors: [
                'Invalid leave balance'
            ]
        },

        {
            ...defaultData,
            id: 'TF_009',
            balance: 'abc',
            expectedStatus: 'Rejected',
            expectedErrors: [
                'Invalid leave balance'
            ]
        },

        {
            ...defaultData,
            id: 'TF_010',
            balance: 'Infinity',
            expectedStatus: 'Rejected',
            expectedErrors: [
                'Invalid leave balance'
            ]
        },

        {
            ...defaultData,
            id: 'TF_011',
            balance: '2.5',
            expectedStatus: 'Rejected',
            expectedErrors: [
                'Invalid leave balance'
            ]
        },

        {
            ...defaultData,
            id: 'TF_012',
            name: 'David Smith',
            email: 'david@example.com',
            active: 'false',
            department: 'HR',
            expectedRecord: [
                'David Smith',
                'david@example.com',
                '12',
                'false',
                'HR'
            ]
        },

        {
            ...defaultData,
            id: 'TF_013',
            name: 'James Martin',
            email: 'james@example.com',
            active: 'true',
            department: 'Finance',
            expectedRecord: [
                'James Martin',
                'james@example.com',
                '12',
                'true',
                'Finance'
            ]
        },

        {
            ...defaultData,
            id: 'TF_014',
            name: 'Emily Brown',
            email: 'emily@example.com',
            department: '',
            expectedRecord: [
                'Emily Brown',
                'emily@example.com',
                '12',
                'true',
                'Unassigned'
            ]
        },

        {
            ...defaultData,
            id: 'TF_015',
            name: '',
            email: '',
            balance: '',
            expectedStatus: 'Rejected',
            expectedErrors: [
                'Employee name is required',
                'Employee email is required',
                'Leave balance is required'
            ]
        },

        {
            ...defaultData,
            id: 'TF_016',
            name: ' Michael Johnson ',
            email: ' michael@example.com ',
            balance: '0',
            active: 'false',
            department: '',
            expectedRecord: [
                'Michael Johnson',
                'michael@example.com',
                '0',
                'false',
                'Unassigned'
            ]
        }

    ];


    // Step 4 - Initialize execution counters

    let validatedRegistrations = 0;

    let successfulRegistrations = 0;

    let rejectedRegistrations = 0;

    let zeroBalanceRecords = 0;

    let inactiveRecords = 0;

    let unassignedDepartments = 0;

    let totalErrorsVerified = 0;

    let multipleErrorScenarios = 0;


    const expectedRecords = [];


    const resultIds = [

        'registeredName',

        'registeredEmail',

        'registeredBalance',

        'registeredActive',

        'registeredDepartment'

    ];


    // Step 5 - Execute registration scenarios

    for (const scenario of registrationScenarios) {

        await test.step(scenario.id, async () => {

            console.log('==============================');

            console.log('Scenario ID:', scenario.id);


            // Enter employee details

            await page.getByLabel('Employee Name')
                .fill(scenario.name);

            await page.getByLabel('Employee Email')
                .fill(scenario.email);

            await page.getByLabel('Leave Balance')
                .fill(scenario.balance);

            await page.getByLabel('Active Status')
                .selectOption(scenario.active);

            await page.getByLabel('Department', {
                exact: true
            }).selectOption(scenario.department);


            // Verify entered values

            await expect(
                page.getByLabel('Employee Name')
            ).toHaveValue(scenario.name);

            await expect(
                page.getByLabel('Employee Email')
            ).toHaveValue(scenario.email);

            await expect(
                page.getByLabel('Leave Balance')
            ).toHaveValue(scenario.balance);

            await expect(
                page.getByLabel('Active Status')
            ).toHaveValue(scenario.active);

            await expect(
                page.getByLabel('Department', {
                    exact: true
                })
            ).toHaveValue(scenario.department);


            // Register employee

            await page.getByRole('button', {
                name: 'Register Employee'
            }).click();


            await expect(
                page.locator('#registrationStatus')
            ).toHaveText(scenario.expectedStatus);


            const errorMessages =
                page.locator('#validationErrors li');


            await expect(errorMessages)
                .toHaveCount(scenario.expectedErrors.length);


            const actualErrors =
                await errorMessages.allTextContents();


            expect(actualErrors)
                .toEqual(scenario.expectedErrors);


            // Step 6 - Conditional result validation

            if (scenario.expectedStatus === 'Registered') {

                await expect(
                    page.locator('#resultPanel')
                ).toBeVisible();

                await expect(
                    page.locator('#successMessage')
                ).toBeVisible();

                await expect(
                    page.locator('#successMessage')
                ).toHaveText('Registration successful');


                const actualRecord = [];


                // Verify every registered field

                for (let i = 0; i < resultIds.length; i++) {

                    const field =
                        page.locator('#' + resultIds[i]);


                    await expect(field)
                        .toHaveText(scenario.expectedRecord[i]);


                    actualRecord.push(
                        await field.innerText()
                    );

                }


                expect(actualRecord)
                    .toEqual(scenario.expectedRecord);


                expectedRecords.push(
                    scenario.expectedRecord
                );


                successfulRegistrations++;


                // Verify numeric zero correctly

                const actualBalance =
                    Number(actualRecord[2]);


                expect(Number.isFinite(actualBalance))
                    .toBe(true);


                if (actualBalance === 0) {

                    zeroBalanceRecords++;

                    console.log(
                        'Zero Leave Balance Preserved:',
                        true
                    );

                }


                // Verify explicit Boolean conversion

                const actualActive =
                    actualRecord[3] === 'true';


                expect(actualActive)
                    .toBe(scenario.active === 'true');


                if (actualActive === false) {

                    inactiveRecords++;

                    console.log(
                        'Inactive Status Preserved:',
                        true
                    );

                }


                if (actualRecord[4] === 'Unassigned') {

                    unassignedDepartments++;

                    console.log(
                        'Default Department Applied:',
                        true
                    );

                }


                console.log(
                    'Registered Employee:',
                    actualRecord
                );


            } else {


                await expect(
                    page.locator('#resultPanel')
                ).toBeHidden();


                await expect(
                    page.locator('#successMessage')
                ).toBeHidden();


                await expect(
                    page.locator('#successMessage')
                ).toHaveText('');


                // Previous registration details must clear

                for (const id of resultIds) {

                    await expect(
                        page.locator('#' + id)
                    ).toHaveText('');

                }


                rejectedRegistrations++;


                totalErrorsVerified += actualErrors.length;


                if (actualErrors.length > 1) {

                    multipleErrorScenarios++;

                }


                console.log(
                    'Invalid Registration Rejected:',
                    true
                );


                console.log(
                    'Validation Errors:',
                    actualErrors
                );

            }


            validatedRegistrations++;


            // Step 7 - Verify application counters

            await expect(
                page.locator('#totalAttempts')
            ).toHaveText(
                String(validatedRegistrations)
            );


            await expect(
                page.locator('#successfulCount')
            ).toHaveText(
                String(successfulRegistrations)
            );


            await expect(
                page.locator('#rejectedCount')
            ).toHaveText(
                String(rejectedRegistrations)
            );


            // Rejected registrations must not add records

            await expect(
                page.locator('#employeeCount')
            ).toHaveText(
                String(expectedRecords.length)
            );


            console.log(
                'Expected Registration Status:',
                scenario.expectedStatus
            );


            console.log(
                'Actual Registration Status:',
                await page.locator('#registrationStatus')
                    .innerText()
            );


            console.log(
                'Employee Records:',
                expectedRecords.length
            );


            console.log('Scenario Result: PASS');

        });

    }


    // Step 8 - Verify registration summary

    expect(validatedRegistrations).toBe(16);

    expect(successfulRegistrations).toBe(6);

    expect(rejectedRegistrations).toBe(10);

    expect(zeroBalanceRecords).toBe(2);

    expect(inactiveRecords).toBe(2);

    expect(unassignedDepartments).toBe(2);

    expect(totalErrorsVerified).toBe(12);

    expect(multipleErrorScenarios).toBe(1);

    expect(expectedRecords).toHaveLength(6);


    // Step 9 - Define search scenarios

    const searchScenarios = [

        {
            id: 'TF_017',
            query: '',
            expectedNames: [
                'Robert James',
                'Sarah Wilson',
                'David Smith',
                'James Martin',
                'Emily Brown',
                'Michael Johnson'
            ]
        },

        {
            id: 'TF_018',
            query: 'Robert',
            expectedNames: ['Robert James']
        },

        {
            id: 'TF_019',
            query: 'Sarah',
            expectedNames: ['Sarah Wilson']
        },

        {
            id: 'TF_020',
            query: 'NonExistingEmployee',
            expectedNames: []
        },

        {
            id: 'TF_021',
            query: '   ',
            expectedNames: [
                'Robert James',
                'Sarah Wilson',
                'David Smith',
                'James Martin',
                'Emily Brown',
                'Michael Johnson'
            ]
        },

        {
            id: 'TF_022',
            query: 'michael',
            expectedNames: ['Michael Johnson']
        }

    ];


    let validatedSearches = 0;

    let searchesWithResults = 0;

    let searchesWithoutResults = 0;

    let searchRecordsVerified = 0;


    // Step 10 - Execute search scenarios

    for (const scenario of searchScenarios) {

        await test.step(scenario.id, async () => {

            console.log('==============================');

            console.log('Search Scenario:', scenario.id);


            await page.getByLabel('Search Employee')
                .fill(scenario.query);


            await page.getByRole('button', {
                name: 'Search',
                exact: true
            }).click();


            const rows =
                page.locator('#searchResults tr');


            const expectedCount =
                scenario.expectedNames.length;


            await expect(rows)
                .toHaveCount(expectedCount);


            await expect(
                page.locator('#searchCount')
            ).toHaveText(String(expectedCount));


            // Validate empty and non-empty results

            if (expectedCount > 0) {

                await expect(
                    page.locator('#searchStatus')
                ).toHaveText('Employees Found');


                searchesWithResults++;

            } else {

                await expect(
                    page.locator('#searchStatus')
                ).toHaveText('No Employees Found');


                searchesWithoutResults++;

            }


            const actualNames = [];


            // Validate complete employee search records

            for (let i = 0; i < expectedCount; i++) {

                const row = rows.nth(i);


                await expect(
                    row.locator('td')
                ).toHaveCount(5);


                const actualRecord =
                    await row.locator('td')
                        .allTextContents();


                const expectedRecord =
                    expectedRecords.find(

                        record =>
                            record[0] === scenario.expectedNames[i]

                    );


                expect(actualRecord)
                    .toEqual(expectedRecord);


                actualNames.push(actualRecord[0]);


                searchRecordsVerified++;

            }


            expect(actualNames)
                .toEqual(scenario.expectedNames);


            validatedSearches++;


            console.log(
                'Search Query:',
                JSON.stringify(scenario.query)
            );


            console.log(
                'Expected Record Count:',
                expectedCount
            );


            console.log(
                'Actual Record Count:',
                await rows.count()
            );


            console.log(
                'Matching Employees:',
                actualNames
            );


            console.log(
                'Search Scenario Result: PASS'
            );

        });

    }


    expect(validatedSearches).toBe(6);

    expect(searchesWithResults).toBe(5);

    expect(searchesWithoutResults).toBe(1);

    expect(searchRecordsVerified).toBe(15);


    let additionalValidations = 0;


    // Step 11 - Boolean conversion validation

    await test.step('TF_023 - Verify Boolean conversion', async () => {

        const booleanResults = await page.evaluate(() => {

            return {

                numberZero: Boolean(0),

                booleanFalse: Boolean(false),

                emptyString: Boolean(''),

                whitespaceString: Boolean('   '),

                stringFalse: Boolean('false'),

                stringZero: Boolean('0'),

                nullValue: Boolean(null),

                undefinedValue: Boolean(undefined),

                nanValue: Boolean(NaN),

                emptyArray: Boolean([]),

                emptyObject: Boolean({}),

                explicitFalse: 'false' === 'true'

            };

        });


        expect(booleanResults).toEqual({

            numberZero: false,

            booleanFalse: false,

            emptyString: false,

            whitespaceString: true,

            stringFalse: true,

            stringZero: true,

            nullValue: false,

            undefinedValue: false,

            nanValue: false,

            emptyArray: true,

            emptyObject: true,

            explicitFalse: false

        });


        additionalValidations++;


        console.log('==============================');
        console.log('BOOLEAN CONVERSION VALIDATION');
        console.log('==============================');

        console.log(booleanResults);

        console.log('Boolean Conversion Validation: PASS');

    });


    // Step 12 - Empty collection validation

    await test.step('TF_024 - Verify empty arrays and objects', async () => {

        const collectionResults = await page.evaluate(() => {

            const emptyEmployees = [];

            const availableEmployees = [

                { id: 'EMP001', name: 'Robert James' }

            ];


            const emptyResponse = {};

            const validResponse = {

                id: 'EMP001'

            };


            return {

                emptyArrayTruthy:
                    Boolean(emptyEmployees),

                emptyArrayHasRecords:
                    emptyEmployees.length > 0,

                populatedArrayHasRecords:
                    availableEmployees.length > 0,

                emptyObjectTruthy:
                    Boolean(emptyResponse),

                emptyObjectHasData:
                    Object.keys(emptyResponse).length > 0,

                populatedObjectHasData:
                    Object.keys(validResponse).length > 0

            };

        });


        expect(collectionResults).toEqual({

            emptyArrayTruthy: true,

            emptyArrayHasRecords: false,

            populatedArrayHasRecords: true,

            emptyObjectTruthy: true,

            emptyObjectHasData: false,

            populatedObjectHasData: true

        });


        additionalValidations++;


        console.log('==============================');
        console.log('EMPTY COLLECTION VALIDATION');
        console.log('==============================');

        console.log(collectionResults);

        console.log('Empty Collection Validation: PASS');

    });


    // Step 13 - Nullish default validation

    await test.step('TF_025 - Verify nullish default values', async () => {

        const defaultResults = await page.evaluate(() => {

            const employee = {

                balance: 0,

                active: false,

                comment: '',

                department: null

            };


            return {

                incorrectBalance:
                    employee.balance || 12,

                correctBalance:
                    employee.balance ?? 12,

                incorrectActive:
                    employee.active || true,

                correctActive:
                    employee.active ?? true,

                preservedComment:
                    employee.comment ?? 'No Comments',

                defaultDepartment:
                    employee.department ?? 'Unassigned',

                missingPhone:
                    employee.phone ?? 'Not Provided'

            };

        });


        expect(defaultResults).toEqual({

            incorrectBalance: 12,

            correctBalance: 0,

            incorrectActive: true,

            correctActive: false,

            preservedComment: '',

            defaultDepartment: 'Unassigned',

            missingPhone: 'Not Provided'

        });


        additionalValidations++;


        console.log('==============================');
        console.log('NULLISH DEFAULT VALIDATION');
        console.log('==============================');

        console.log(defaultResults);

        console.log('Nullish Default Validation: PASS');

    });


    // Step 14 - Optional employee details

    await test.step('TF_026 - Verify optional employee details', async () => {

        const optionalResults = await page.evaluate(() => {

            const employee = {

                name: 'Robert James',

                department: null,

                active: false,

                balance: 0

            };


            const missingEmployee = null;


            return {

                employeeName:
                    employee?.name ?? 'Not Found',

                departmentName:
                    employee?.department?.name ??
                        'Unassigned',

                managerName:
                    employee?.manager?.name ??
                        'Not Assigned',

                activeStatus:
                    employee?.active ?? true,

                leaveBalance:
                    employee?.balance ?? 12,

                missingEmployeeName:
                    missingEmployee?.name ??
                        'Employee Not Found'

            };

        });


        expect(optionalResults).toEqual({

            employeeName: 'Robert James',

            departmentName: 'Unassigned',

            managerName: 'Not Assigned',

            activeStatus: false,

            leaveBalance: 0,

            missingEmployeeName: 'Employee Not Found'

        });


        additionalValidations++;


        console.log('==============================');
        console.log('OPTIONAL EMPLOYEE DATA VALIDATION');
        console.log('==============================');

        console.log(optionalResults);

        console.log('Optional Employee Data Validation: PASS');

    });


    // Step 15 - Reset application

    await test.step('TF_027 - Verify application reset', async () => {

        await page.getByRole('button', {
            name: 'Reset Application'
        }).click();


        await expect(
            page.getByLabel('Employee Name')
        ).toHaveValue('');


        await expect(
            page.getByLabel('Employee Email')
        ).toHaveValue('');


        await expect(
            page.getByLabel('Leave Balance')
        ).toHaveValue('');


        await expect(
            page.getByLabel('Active Status')
        ).toHaveValue('true');


        await expect(
            page.getByLabel('Department', {
                exact: true
            })
        ).toHaveValue('');


        await expect(
            page.getByLabel('Search Employee')
        ).toHaveValue('');


        await expect(
            page.locator('#registrationStatus')
        ).toHaveText('Pending');


        await expect(
            page.locator('#searchStatus')
        ).toHaveText('Pending');


        await expect(
            page.locator('#resultPanel')
        ).toBeHidden();


        await expect(
            page.locator('#successMessage')
        ).toBeHidden();


        await expect(
            page.locator('#validationErrors li')
        ).toHaveCount(0);


        await expect(
            page.locator('#searchResults tr')
        ).toHaveCount(0);


        const counterIds = [

            'totalAttempts',

            'successfulCount',

            'rejectedCount',

            'employeeCount',

            'searchCount'

        ];


        for (const id of counterIds) {

            await expect(
                page.locator('#' + id)
            ).toHaveText('0');

        }


        await expect(
            page.getByLabel('Employee Name')
        ).toBeFocused();


        // Verify underlying records are cleared

        await page.getByRole('button', {
            name: 'Search',
            exact: true
        }).click();


        await expect(
            page.locator('#searchStatus')
        ).toHaveText('No Employees Found');


        await expect(
            page.locator('#searchResults tr')
        ).toHaveCount(0);


        additionalValidations++;


        console.log('==============================');
        console.log('APPLICATION RESET VALIDATION');
        console.log('==============================');

        console.log('Employee Records Cleared: true');

        console.log('Registration Counters Reset: true');

        console.log('Previous Results Cleared: true');

        console.log('Search Results Cleared: true');

        console.log('Keyboard Focus Restored: true');

        console.log('Reset Validation: PASS');

    });


    // Step 16 - Verify final execution summary

    expect(additionalValidations).toBe(5);


    const totalScenarios =

        registrationScenarios.length +

        searchScenarios.length +

        5;


    const validatedScenarios =

        validatedRegistrations +

        validatedSearches +

        additionalValidations;


    expect(totalScenarios).toBe(27);

    expect(validatedScenarios).toBe(27);


    const passPercentage =

        validatedScenarios / totalScenarios * 100;


    expect(passPercentage).toBe(100);


    console.log('==============================');
    console.log('TRUTHY AND FALSY VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', totalScenarios);

    console.log('Successfully Validated:', validatedScenarios);

    console.log(
        'Registration Scenarios:',
        validatedRegistrations
    );

    console.log(
        'Successful Registrations:',
        successfulRegistrations
    );

    console.log(
        'Rejected Registrations:',
        rejectedRegistrations
    );

    console.log(
        'Zero Leave Balance Records:',
        zeroBalanceRecords
    );

    console.log(
        'Inactive Employee Records:',
        inactiveRecords
    );

    console.log(
        'Unassigned Departments:',
        unassignedDepartments
    );

    console.log(
        'Total Validation Errors Verified:',
        totalErrorsVerified
    );

    console.log(
        'Multiple Error Scenarios:',
        multipleErrorScenarios
    );

    console.log(
        'Search Scenarios:',
        validatedSearches
    );

    console.log(
        'Searches With Results:',
        searchesWithResults
    );

    console.log(
        'Searches Without Results:',
        searchesWithoutResults
    );

    console.log(
        'Search Records Verified:',
        searchRecordsVerified
    );

    console.log(
        'Additional Validations:',
        additionalValidations
    );

    console.log(
        'Scenario Pass Percentage:',
        passPercentage + '%'
    );


    console.log('==============================');
    console.log('CON_006 - PASSED');
    console.log('==============================');

});



// TEST CASE 7 - Combined Conditional Business Workflows

test('CON_007 - Verify combined employee lifecycle workflows', async ({ page }) => {

    test.setTimeout(480000);


    // Load Employee Lifecycle Management application

    await page.setContent(`

        <h1>Employee Lifecycle Management</h1>

        <h2>Employee Registration</h2>

        <label for="employeeId">Employee ID</label>
        <input id="employeeId">

        <br><br>

        <label for="employeeName">Employee Name</label>
        <input id="employeeName">

        <br><br>

        <label for="employeeEmail">Employee Email</label>
        <input id="employeeEmail">

        <br><br>

        <label for="basicSalary">Basic Salary</label>
        <input id="basicSalary">

        <br><br>

        <label for="leaveBalance">Initial Leave Balance</label>
        <input id="leaveBalance">

        <br><br>

        <label for="department">Department</label>

        <select id="department">
            <option value="">Select Department</option>
            <option value="Development">Development</option>
            <option value="QA">QA</option>
            <option value="HR">HR</option>
        </select>

        <br><br>

        <label for="active">Active Status</label>

        <select id="active">
            <option value="true">Active</option>
            <option value="false">Inactive</option>
        </select>

        <br><br>

        <button id="register">Register Employee</button>

        <hr>

        <h2>Employee Management</h2>

        <label for="selectedEmployee">Select Employee</label>

        <select id="selectedEmployee">
            <option value="">Select Employee</option>
        </select>

        <br><br>

        <label for="score">Performance Score</label>
        <input id="score">

        <button id="evaluate">Evaluate Performance</button>

        <br><br>

        <label for="role">Employee Role</label>

        <select id="role">
            <option value="Employee">Employee</option>
            <option value="Admin">Admin</option>
            <option value="HR Manager">HR Manager</option>
            <option value="Manager">Manager</option>
            <option value="Guest">Guest</option>
            <option value="Unknown">Unknown</option>
        </select>

        <button id="assignRole">Assign Role</button>

        <br><br>

        <label for="days">Requested Leave Days</label>
        <input id="days">

        <br><br>

        <label for="leaveType">Leave Type</label>

        <select id="leaveType">
            <option value="Paid">Paid Leave</option>
            <option value="Unpaid">Unpaid Leave</option>
        </select>

        <br><br>

        <label for="approver">Approver</label>

        <select id="approver">
            <option value="HR Manager">HR Manager</option>
            <option value="Admin">Admin</option>
            <option value="Employee">Employee</option>
        </select>

        <button id="processLeave">Process Leave</button>

        <br><br>

        <button id="separate">Separate Employee</button>
        <button id="reactivate">Reactivate Employee</button>

        <hr>

        <h2>Operation Result</h2>

        <p>
            Operation Status:
            <span id="operationStatus">Pending</span>
        </p>

        <p id="operationMessage"></p>

        <ul id="validationErrors"></ul>

        <hr>

        <h2>Selected Employee Details</h2>

        <section id="employeeDetails" hidden>

            <p>Name: <span id="detailName"></span></p>

            <p>Department: <span id="detailDepartment"></span></p>

            <p>Active: <span id="detailActive"></span></p>

            <p>Basic Salary: <span id="detailBasic"></span></p>

            <p>Revised Salary: <span id="detailSalary"></span></p>

            <p>Rating: <span id="detailRating"></span></p>

            <p>Leave Balance: <span id="detailBalance"></span></p>

            <p>Role: <span id="detailRole"></span></p>

            <p>Access: <span id="detailAccess"></span></p>

        </section>

        <hr>

        <h2>Employee Records</h2>

        <table border="1">

            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Active</th>
                    <th>Basic Salary</th>
                    <th>Revised Salary</th>
                    <th>Rating</th>
                    <th>Leave Balance</th>
                    <th>Role</th>
                    <th>Access</th>
                </tr>
            </thead>

            <tbody id="employeeRecords"></tbody>

        </table>

        <hr>

        <h2>Execution Summary</h2>

        <p>Total Employees: <span id="employeeCount">0</span></p>

        <p>Active Employees: <span id="activeCount">0</span></p>

        <p>Inactive Employees: <span id="inactiveCount">0</span></p>

        <p>Total Operations: <span id="operationCount">0</span></p>

        <p>Successful Operations: <span id="successCount">0</span></p>

        <p>Rejected Operations: <span id="rejectedCount">0</span></p>

        <hr>

        <h2>Transaction History</h2>

        <table border="1">

            <thead>
                <tr>
                    <th>Transaction ID</th>
                    <th>Operation</th>
                    <th>Employee ID</th>
                    <th>Status</th>
                    <th>Message</th>
                </tr>
            </thead>

            <tbody id="transactionHistory"></tbody>

        </table>

        <br>

        <button id="reset">Reset Application</button>


        <script>

            // Application state

            const employees = Object.create(null);

            let operations = 0;

            let successes = 0;

            let rejections = 0;


            // Retrieve an HTML element

            function element(id) {

                return document.getElementById(id);

            }


            // Assign text to an HTML element

            function setText(id, value) {

                element(id).textContent = value;

            }


            // Retrieve selected employee

            function selectedEmployee() {

                return employees[
                    element('selectedEmployee').value
                ];

            }


            // SWITCH - Role-based access

            function getAccess(employee) {

                if (!employee?.active) {

                    return 'Access Denied';

                }


                switch (employee.role) {

                    case 'Admin':
                        return 'Full Access';

                    case 'HR Manager':
                        return 'HR Access';

                    case 'Manager':
                        return 'Department Access';

                    case 'Employee':
                        return 'Employee Access';

                    case 'Guest':
                    default:
                        return 'Access Denied';

                }

            }


            // Create table records safely

            function addRow(tableId, values) {

                const row = document.createElement('tr');

                for (const value of values) {

                    const cell = document.createElement('td');

                    cell.textContent = value;

                    row.appendChild(cell);

                }

                element(tableId).appendChild(row);

            }


            // Display selected employee information

            function renderDetails() {

                const employee = selectedEmployee();

                element('employeeDetails').hidden = !employee;


                if (!employee) {

                    return;

                }


                setText('detailName', employee.name);

                setText(
                    'detailDepartment',
                    employee.department
                );

                setText('detailActive', employee.active);

                setText(
                    'detailBasic',
                    employee.basicSalary.toFixed(2)
                );

                setText(
                    'detailSalary',
                    employee.revisedSalary.toFixed(2)
                );

                setText('detailRating', employee.rating);

                setText('detailBalance', employee.balance);

                setText('detailRole', employee.role);

                setText('detailAccess', getAccess(employee));

            }


            // Refresh employee records and counters

            function renderRecords() {

                element('employeeRecords').replaceChildren();


                const records = Object.values(employees);

                let activeCount = 0;

                let inactiveCount = 0;


                for (const employee of records) {

                    if (employee.active) {

                        activeCount++;

                    } else {

                        inactiveCount++;

                    }


                    addRow('employeeRecords', [

                        employee.id,

                        employee.name,

                        employee.department,

                        employee.active,

                        employee.basicSalary.toFixed(2),

                        employee.revisedSalary.toFixed(2),

                        employee.rating,

                        employee.balance,

                        employee.role,

                        getAccess(employee)

                    ]);

                }


                setText('employeeCount', records.length);

                setText('activeCount', activeCount);

                setText('inactiveCount', inactiveCount);

                setText('operationCount', operations);

                setText('successCount', successes);

                setText('rejectedCount', rejections);


                renderDetails();

            }


            // Record an operation and refresh application

            function finish(
                operation,
                employeeId,
                success,
                message,
                errors = []
            ) {

                operations++;


                if (success) {

                    successes++;

                } else {

                    rejections++;

                }


                const status =
                    success ? 'Success' : 'Rejected';


                setText('operationStatus', status);

                setText('operationMessage', message);


                element('validationErrors')
                    .replaceChildren();


                for (const error of errors) {

                    const item = document.createElement('li');

                    item.textContent = error;

                    element('validationErrors')
                        .appendChild(item);

                }


                const transactionId =

                    'TXN_' +

                    String(operations).padStart(3, '0');


                addRow('transactionHistory', [

                    transactionId,

                    operation,

                    employeeId || 'None',

                    status,

                    message

                ]);


                renderRecords();

            }


            // REGISTRATION - Independent if statements

            element('register')
                .addEventListener('click', function() {

                    const id =
                        element('employeeId').value.trim();

                    const name =
                        element('employeeName').value.trim();

                    const email =
                        element('employeeEmail').value.trim();

                    const rawSalary =
                        element('basicSalary').value;

                    const rawBalance =
                        element('leaveBalance').value;

                    const salary = Number(rawSalary);

                    const balance = Number(rawBalance);


                    const errors = [];


                    if (!id) {

                        errors.push('Employee ID is required');

                    }


                    if (!name) {

                        errors.push('Employee name is required');

                    }


                    if (!email) {

                        errors.push('Employee email is required');

                    }


                    if (id && employees[id]) {

                        errors.push('Duplicate employee ID');

                    }


                    if (
                        !rawSalary.trim() ||
                        !Number.isFinite(salary) ||
                        salary <= 0
                    ) {

                        errors.push('Invalid basic salary');

                    }


                    if (
                        !rawBalance.trim() ||
                        !Number.isInteger(balance) ||
                        balance < 0
                    ) {

                        errors.push('Invalid leave balance');

                    }


                    // IF-ELSE - Registration decision

                    if (errors.length > 0) {

                        finish(
                            'Registration',
                            id,
                            false,
                            'Registration rejected',
                            errors
                        );

                    } else {


                        employees[id] = {

                            id,

                            name,

                            email,

                            department:
                                element('department').value ||
                                'Unassigned',

                            active:
                                element('active').value === 'true',

                            basicSalary: salary,

                            revisedSalary: salary,

                            rating: 'Not Evaluated',

                            balance,

                            role: 'Employee'

                        };


                        const option =
                            document.createElement('option');

                        option.value = id;

                        option.textContent = name;


                        element('selectedEmployee')
                            .appendChild(option);

                        element('selectedEmployee').value = id;


                        finish(
                            'Registration',
                            id,
                            true,
                            'Employee registered'
                        );

                    }

                });


            // ELSE-IF - Performance evaluation

            element('evaluate')
                .addEventListener('click', function() {

                    const id =
                        element('selectedEmployee').value;

                    const employee = employees[id];

                    const rawScore = element('score').value;

                    const score = Number(rawScore);


                    if (!employee) {

                        finish(
                            'Performance', id, false,
                            'Employee not found'
                        );

                        return;

                    }


                    if (!employee.active) {

                        finish(
                            'Performance', id, false,
                            'Employee is inactive'
                        );

                        return;

                    }


                    if (
                        !rawScore.trim() ||
                        !Number.isInteger(score) ||
                        score < 0 ||
                        score > 100
                    ) {

                        finish(
                            'Performance', id, false,
                            'Invalid performance score'
                        );

                        return;

                    }


                    let rating;

                    let increment;


                    if (score >= 90) {

                        rating = 'Outstanding';

                        increment = 15;

                    } else if (score >= 75) {

                        rating = 'Exceeds Expectations';

                        increment = 10;

                    } else if (score >= 60) {

                        rating = 'Meets Expectations';

                        increment = 5;

                    } else if (score >= 50) {

                        rating = 'Needs Improvement';

                        increment = 0;

                    } else {

                        rating = 'Unsatisfactory';

                        increment = 0;

                    }


                    employee.rating = rating;


                    employee.revisedSalary = Number(

                        (
                            employee.basicSalary *
                            (1 + increment / 100)
                        ).toFixed(2)

                    );


                    finish(
                        'Performance', id, true,
                        'Performance evaluated'
                    );

                });


            // SWITCH - Role assignment

            element('assignRole')
                .addEventListener('click', function() {

                    const id =
                        element('selectedEmployee').value;

                    const employee = employees[id];


                    if (!employee) {

                        finish(
                            'Role Assignment', id, false,
                            'Employee not found'
                        );

                        return;

                    }


                    employee.role = element('role').value;


                    finish(
                        'Role Assignment', id, true,
                        'Role assigned'
                    );

                });


            // NESTED CONDITIONS - Leave management

            element('processLeave')
                .addEventListener('click', function() {

                    const id =
                        element('selectedEmployee').value;

                    const employee = employees[id];

                    const rawDays = element('days').value;

                    const days = Number(rawDays);

                    const type = element('leaveType').value;

                    const approver = element('approver').value;


                    let approved = false;

                    let message;


                    if (employee) {

                        if (employee.active) {

                            if (
                                rawDays.trim() &&
                                Number.isInteger(days) &&
                                days > 0
                            ) {

                                if (
                                    approver === 'Admin' ||
                                    approver === 'HR Manager'
                                ) {

                                    if (type === 'Paid') {

                                        if (days <= employee.balance) {

                                            employee.balance -= days;

                                            approved = true;

                                            message =
                                                'Paid leave approved';

                                        } else {

                                            message =
                                                'Insufficient leave balance';

                                        }

                                    } else if (type === 'Unpaid') {

                                        approved = true;

                                        message =
                                            'Unpaid leave approved';

                                    } else {

                                        message =
                                            'Invalid leave type';

                                    }

                                } else {

                                    message =
                                        'Unauthorized approver';

                                }

                            } else {

                                message = 'Invalid leave days';

                            }

                        } else {

                            message = 'Employee is inactive';

                        }

                    } else {

                        message = 'Employee not found';

                    }


                    finish(
                        'Leave', id, approved, message
                    );

                });


            // Employee separation

            element('separate')
                .addEventListener('click', function() {

                    const id =
                        element('selectedEmployee').value;

                    const employee = employees[id];


                    if (employee && employee.active) {

                        employee.active = false;


                        finish(
                            'Separation', id, true,
                            'Employee separated'
                        );

                    } else {

                        finish(
                            'Separation', id, false,
                            'Active employee required'
                        );

                    }

                });


            // Employee reactivation

            element('reactivate')
                .addEventListener('click', function() {

                    const id =
                        element('selectedEmployee').value;

                    const employee = employees[id];


                    if (employee && employee.active === false) {

                        employee.active = true;


                        finish(
                            'Reactivation', id, true,
                            'Employee reactivated'
                        );

                    } else {

                        finish(
                            'Reactivation', id, false,
                            'Inactive employee required'
                        );

                    }

                });


            element('selectedEmployee')
                .addEventListener('change', renderDetails);


            // Reset application

            element('reset')
                .addEventListener('click', function() {

                    for (const id of Object.keys(employees)) {

                        delete employees[id];

                    }


                    operations = 0;

                    successes = 0;

                    rejections = 0;


                    const inputs = [

                        'employeeId',

                        'employeeName',

                        'employeeEmail',

                        'basicSalary',

                        'leaveBalance',

                        'score',

                        'days'

                    ];


                    for (const id of inputs) {

                        element(id).value = '';

                    }


                    element('department').value = '';

                    element('active').value = 'true';

                    element('role').value = 'Employee';

                    element('leaveType').value = 'Paid';

                    element('approver').value = 'HR Manager';


                    element('selectedEmployee')
                        .replaceChildren();


                    const option =
                        document.createElement('option');

                    option.value = '';

                    option.textContent = 'Select Employee';

                    element('selectedEmployee')
                        .appendChild(option);


                    element('transactionHistory')
                        .replaceChildren();

                    element('validationErrors')
                        .replaceChildren();


                    setText('operationStatus', 'Pending');

                    setText('operationMessage', '');


                    const detailIds = [

                        'detailName', 'detailDepartment',

                        'detailActive', 'detailBasic',

                        'detailSalary', 'detailRating',

                        'detailBalance', 'detailRole',

                        'detailAccess'

                    ];


                    for (const id of detailIds) {

                        setText(id, '');

                    }


                    renderRecords();

                    element('employeeId').focus();

                });

        </script>

    `);


    console.log('==============================');
    console.log('CON_007 - COMBINED CONDITIONAL WORKFLOWS');
    console.log('==============================');


    // Step 1 - Verify initial application state

    await expect(

        page.getByRole('heading', {
            name: 'Employee Lifecycle Management'
        })

    ).toBeVisible();


    await expect(
        page.locator('#employeeRecords tr')
    ).toHaveCount(0);


    await expect(
        page.locator('#transactionHistory tr')
    ).toHaveCount(0);


    await expect(
        page.locator('#operationStatus')
    ).toHaveText('Pending');


    await expect(
        page.locator('#employeeDetails')
    ).toBeHidden();


    // Step 2 - Initialize test counters

    let validatedScenarios = 0;

    let successfulOperations = 0;

    let rejectedOperations = 0;


    const expectedEmployees = Object.create(null);


    // Step 3 - Define helper functions

    async function getEmployeeRows() {

        return await page.locator(
            '#employeeRecords tr'
        ).evaluateAll(rows =>

            rows.map(row =>

                Array.from(
                    row.querySelectorAll('td'),
                    cell => cell.textContent
                )

            )

        );

    }


    async function verifyEmployeeRecords() {

        const expectedRows =

            Object.values(expectedEmployees).map(
                employee => employee.row
            );


        expect(
            await getEmployeeRows()
        ).toEqual(expectedRows);


        await expect(
            page.locator('#employeeCount')
        ).toHaveText(String(expectedRows.length));


        const activeCount = expectedRows.filter(

            row => row[3] === 'true'

        ).length;


        await expect(
            page.locator('#activeCount')
        ).toHaveText(String(activeCount));


        await expect(
            page.locator('#inactiveCount')
        ).toHaveText(

            String(expectedRows.length - activeCount)

        );

    }


    async function verifyOperation(
        scenarioId,
        operation,
        employeeId,
        expectedStatus,
        expectedMessage,
        expectedErrors = []
    ) {

        await expect(
            page.locator('#operationStatus')
        ).toHaveText(expectedStatus);


        await expect(
            page.locator('#operationMessage')
        ).toHaveText(expectedMessage);


        expect(

            await page.locator(
                '#validationErrors li'
            ).allTextContents()

        ).toEqual(expectedErrors);


        validatedScenarios++;


        if (expectedStatus === 'Success') {

            successfulOperations++;

        } else {

            rejectedOperations++;

        }


        await expect(
            page.locator('#operationCount')
        ).toHaveText(String(validatedScenarios));


        await expect(
            page.locator('#successCount')
        ).toHaveText(String(successfulOperations));


        await expect(
            page.locator('#rejectedCount')
        ).toHaveText(String(rejectedOperations));


        const history =
            page.locator('#transactionHistory tr');


        await expect(history)
            .toHaveCount(validatedScenarios);


        const transactionId =

            'TXN_' +

            String(validatedScenarios).padStart(3, '0');


        expect(

            await history.last()
                .locator('td')
                .allTextContents()

        ).toEqual([

            transactionId,

            operation,

            employeeId || 'None',

            expectedStatus,

            expectedMessage

        ]);


        await verifyEmployeeRecords();


        console.log('==============================');

        console.log('Scenario ID:', scenarioId);

        console.log('Operation:', operation);

        console.log('Employee:', employeeId || 'None');

        console.log('Expected Status:', expectedStatus);

        console.log(
            'Actual Status:',
            await page.locator('#operationStatus').innerText()
        );

        console.log('Operation Message:', expectedMessage);

        console.log('Transaction ID:', transactionId);

        console.log('Employee Data Integrity: PASS');

        console.log('Scenario Result: PASS');

    }


    // Step 4 - Employee registration scenarios

    const defaultRegistration = {

        id: 'EMP001',

        name: 'Robert James',

        email: 'robert@example.com',

        salary: '50000',

        balance: '12',

        department: 'Development',

        active: 'true'

    };


    const registrationScenarios = [

        {
            ...defaultRegistration,
            scenario: 'CMB_001',
            status: 'Success',
            expectedRow: [
                'EMP001', 'Robert James', 'Development',
                'true', '50000.00', '50000.00',
                'Not Evaluated', '12',
                'Employee', 'Employee Access'
            ]
        },

        {
            ...defaultRegistration,
            scenario: 'CMB_002',
            id: 'EMP002',
            name: 'Sarah Wilson',
            email: 'sarah@example.com',
            salary: '40000',
            balance: '0',
            department: '',
            status: 'Success',
            expectedRow: [
                'EMP002', 'Sarah Wilson', 'Unassigned',
                'true', '40000.00', '40000.00',
                'Not Evaluated', '0',
                'Employee', 'Employee Access'
            ]
        },

        {
            ...defaultRegistration,
            scenario: 'CMB_003',
            id: 'EMP003',
            name: 'David Smith',
            email: 'david@example.com',
            salary: '45000',
            balance: '8',
            department: 'HR',
            active: 'false',
            status: 'Success',
            expectedRow: [
                'EMP003', 'David Smith', 'HR',
                'false', '45000.00', '45000.00',
                'Not Evaluated', '8',
                'Employee', 'Access Denied'
            ]
        },

        {
            ...defaultRegistration,
            scenario: 'CMB_004',
            status: 'Rejected',
            errors: ['Duplicate employee ID']
        },

        {
            ...defaultRegistration,
            scenario: 'CMB_005',
            id: '',
            name: '   ',
            email: '',
            status: 'Rejected',
            errors: [
                'Employee ID is required',
                'Employee name is required',
                'Employee email is required'
            ]
        },

        {
            ...defaultRegistration,
            scenario: 'CMB_006',
            id: 'EMP004',
            salary: '0',
            status: 'Rejected',
            errors: ['Invalid basic salary']
        },

        {
            ...defaultRegistration,
            scenario: 'CMB_007',
            id: 'EMP005',
            balance: '-1',
            status: 'Rejected',
            errors: ['Invalid leave balance']
        }

    ];


    for (const scenario of registrationScenarios) {

        await test.step(scenario.scenario, async () => {


            await page.getByLabel('Employee ID', {
                exact: true
            }).fill(scenario.id);


            await page.getByLabel('Employee Name')
                .fill(scenario.name);


            await page.getByLabel('Employee Email')
                .fill(scenario.email);


            await page.getByLabel('Basic Salary', {
                exact: true
            }).fill(scenario.salary);


            await page.getByLabel('Initial Leave Balance')
                .fill(scenario.balance);


            await page.getByLabel('Department', {
                exact: true
            }).selectOption(scenario.department);


            await page.getByLabel('Active Status')
                .selectOption(scenario.active);


            await page.getByRole('button', {
                name: 'Register Employee'
            }).click();


            if (scenario.status === 'Success') {

                expectedEmployees[scenario.id] = {

                    row: [...scenario.expectedRow]

                };

            }


            await verifyOperation(

                scenario.scenario,

                'Registration',

                scenario.id,

                scenario.status,

                scenario.status === 'Success'
                    ? 'Employee registered'
                    : 'Registration rejected',

                scenario.errors ?? []

            );

        });

    }


    // Step 5 - Performance evaluation scenarios

    const performanceScenarios = [

        {
            scenario: 'CMB_008',
            id: 'EMP001',
            score: '95',
            status: 'Success',
            message: 'Performance evaluated',
            rating: 'Outstanding',
            salary: '57500.00'
        },

        {
            scenario: 'CMB_009',
            id: 'EMP002',
            score: '75',
            status: 'Success',
            message: 'Performance evaluated',
            rating: 'Exceeds Expectations',
            salary: '44000.00'
        },

        {
            scenario: 'CMB_010',
            id: 'EMP003',
            score: '95',
            status: 'Rejected',
            message: 'Employee is inactive'
        },

        {
            scenario: 'CMB_011',
            id: 'EMP001',
            score: '101',
            status: 'Rejected',
            message: 'Invalid performance score'
        },

        {
            scenario: 'CMB_012',
            id: 'EMP001',
            score: '60',
            status: 'Success',
            message: 'Performance evaluated',
            rating: 'Meets Expectations',
            salary: '52500.00'
        }

    ];


    async function executePerformance(scenario) {

        await page.getByLabel('Select Employee')
            .selectOption(scenario.id);


        await page.getByLabel('Performance Score')
            .fill(scenario.score);


        await page.getByRole('button', {
            name: 'Evaluate Performance'
        }).click();


        if (scenario.status === 'Success') {

            expectedEmployees[scenario.id].row[5] =
                scenario.salary;

            expectedEmployees[scenario.id].row[6] =
                scenario.rating;


            await expect(
                page.locator('#detailSalary')
            ).toHaveText(scenario.salary);


            await expect(
                page.locator('#detailRating')
            ).toHaveText(scenario.rating);

        }


        await verifyOperation(

            scenario.scenario,

            'Performance',

            scenario.id,

            scenario.status,

            scenario.message

        );

    }


    for (const scenario of performanceScenarios) {

        await test.step(scenario.scenario, async () => {

            await executePerformance(scenario);

        });

    }


    // Step 6 - Role assignment scenarios

    const roleScenarios = [

        {
            scenario: 'CMB_013',
            id: 'EMP001',
            role: 'Admin',
            access: 'Full Access'
        },

        {
            scenario: 'CMB_014',
            id: 'EMP002',
            role: 'HR Manager',
            access: 'HR Access'
        },

        {
            scenario: 'CMB_015',
            id: 'EMP003',
            role: 'Manager',
            access: 'Access Denied'
        },

        {
            scenario: 'CMB_016',
            id: 'EMP001',
            role: 'Unknown',
            access: 'Access Denied'
        },

        {
            scenario: 'CMB_017',
            id: 'EMP001',
            role: 'Employee',
            access: 'Employee Access'
        }

    ];


    for (const scenario of roleScenarios) {

        await test.step(scenario.scenario, async () => {

            await page.getByLabel('Select Employee')
                .selectOption(scenario.id);


            await page.getByLabel('Employee Role')
                .selectOption(scenario.role);


            await page.getByRole('button', {
                name: 'Assign Role'
            }).click();


            expectedEmployees[scenario.id].row[8] =
                scenario.role;


            expectedEmployees[scenario.id].row[9] =
                scenario.access;


            await expect(
                page.locator('#detailRole')
            ).toHaveText(scenario.role);


            await expect(
                page.locator('#detailAccess')
            ).toHaveText(scenario.access);


            await verifyOperation(

                scenario.scenario,

                'Role Assignment',

                scenario.id,

                'Success',

                'Role assigned'

            );

        });

    }


    // Step 7 - Leave management scenarios

    const leaveScenarios = [

        {
            scenario: 'CMB_018',
            id: 'EMP001',
            days: '3',
            type: 'Paid',
            approver: 'HR Manager',
            status: 'Success',
            message: 'Paid leave approved',
            balance: '9'
        },

        {
            scenario: 'CMB_019',
            id: 'EMP001',
            days: '2',
            type: 'Paid',
            approver: 'Admin',
            status: 'Success',
            message: 'Paid leave approved',
            balance: '7'
        },

        {
            scenario: 'CMB_020',
            id: 'EMP001',
            days: '8',
            type: 'Paid',
            approver: 'HR Manager',
            status: 'Rejected',
            message: 'Insufficient leave balance',
            balance: '7'
        },

        {
            scenario: 'CMB_021',
            id: 'EMP002',
            days: '1',
            type: 'Paid',
            approver: 'HR Manager',
            status: 'Rejected',
            message: 'Insufficient leave balance',
            balance: '0'
        },

        {
            scenario: 'CMB_022',
            id: 'EMP002',
            days: '2',
            type: 'Unpaid',
            approver: 'Admin',
            status: 'Success',
            message: 'Unpaid leave approved',
            balance: '0'
        },

        {
            scenario: 'CMB_023',
            id: 'EMP003',
            days: '1',
            type: 'Paid',
            approver: 'HR Manager',
            status: 'Rejected',
            message: 'Employee is inactive',
            balance: '8'
        },

        {
            scenario: 'CMB_024',
            id: 'EMP001',
            days: '1',
            type: 'Paid',
            approver: 'Employee',
            status: 'Rejected',
            message: 'Unauthorized approver',
            balance: '7'
        }

    ];


    async function executeLeave(scenario) {

        await page.getByLabel('Select Employee')
            .selectOption(scenario.id);


        await page.getByLabel('Requested Leave Days')
            .fill(scenario.days);


        await page.getByLabel('Leave Type')
            .selectOption(scenario.type);


        await page.getByLabel('Approver')
            .selectOption(scenario.approver);


        await page.getByRole('button', {
            name: 'Process Leave'
        }).click();


        if (scenario.id) {

            if (scenario.status === 'Success') {

                expectedEmployees[scenario.id].row[7] =
                    scenario.balance;

            }


            await expect(
                page.locator('#detailBalance')
            ).toHaveText(scenario.balance);

        } else {

            await expect(
                page.locator('#employeeDetails')
            ).toBeHidden();

        }


        await verifyOperation(

            scenario.scenario,

            'Leave',

            scenario.id,

            scenario.status,

            scenario.message

        );

    }


    for (const scenario of leaveScenarios) {

        await test.step(scenario.scenario, async () => {

            await executeLeave(scenario);

        });

    }


    // Step 8 - Employee separation

    await test.step('CMB_025 - Separate employee', async () => {

        await page.getByLabel('Select Employee')
            .selectOption('EMP001');


        await page.getByRole('button', {
            name: 'Separate Employee'
        }).click();


        expectedEmployees.EMP001.row[3] = 'false';

        expectedEmployees.EMP001.row[9] = 'Access Denied';


        await expect(
            page.locator('#detailActive')
        ).toHaveText('false');


        await expect(
            page.locator('#detailAccess')
        ).toHaveText('Access Denied');


        await verifyOperation(

            'CMB_025',

            'Separation',

            'EMP001',

            'Success',

            'Employee separated'

        );

    });


    // Step 9 - Validate separated employee restrictions

    await test.step('CMB_026 - Reject performance evaluation', async () => {

        await executePerformance({

            scenario: 'CMB_026',

            id: 'EMP001',

            score: '95',

            status: 'Rejected',

            message: 'Employee is inactive'

        });

    });


    await test.step('CMB_027 - Reject leave after separation', async () => {

        await executeLeave({

            scenario: 'CMB_027',

            id: 'EMP001',

            days: '1',

            type: 'Paid',

            approver: 'Admin',

            status: 'Rejected',

            message: 'Employee is inactive',

            balance: '7'

        });

    });


    // Step 10 - Employee reactivation

    await test.step('CMB_028 - Reactivate employee', async () => {

        await page.getByLabel('Select Employee')
            .selectOption('EMP001');


        await page.getByRole('button', {
            name: 'Reactivate Employee'
        }).click();


        expectedEmployees.EMP001.row[3] = 'true';

        expectedEmployees.EMP001.row[9] = 'Employee Access';


        await expect(
            page.locator('#detailActive')
        ).toHaveText('true');


        await expect(
            page.locator('#detailAccess')
        ).toHaveText('Employee Access');


        await expect(
            page.locator('#detailBalance')
        ).toHaveText('7');


        await expect(
            page.locator('#detailSalary')
        ).toHaveText('52500.00');


        await expect(
            page.locator('#detailRating')
        ).toHaveText('Meets Expectations');


        await verifyOperation(

            'CMB_028',

            'Reactivation',

            'EMP001',

            'Success',

            'Employee reactivated'

        );

    });


    // Step 11 - Verify operation after reactivation

    await test.step('CMB_029 - Approve leave after reactivation', async () => {

        await executeLeave({

            scenario: 'CMB_029',

            id: 'EMP001',

            days: '2',

            type: 'Paid',

            approver: 'HR Manager',

            status: 'Success',

            message: 'Paid leave approved',

            balance: '5'

        });

    });


    // Step 12 - Missing employee validation

    await test.step('CMB_030 - Reject missing employee', async () => {

        await executeLeave({

            scenario: 'CMB_030',

            id: '',

            days: '1',

            type: 'Paid',

            approver: 'HR Manager',

            status: 'Rejected',

            message: 'Employee not found'

        });

    });


    // Step 13 - Verify complete final employee state

    await test.step('Verify final employee data integrity', async () => {

        const finalExpectedRecords = [

            [
                'EMP001',
                'Robert James',
                'Development',
                'true',
                '50000.00',
                '52500.00',
                'Meets Expectations',
                '5',
                'Employee',
                'Employee Access'
            ],

            [
                'EMP002',
                'Sarah Wilson',
                'Unassigned',
                'true',
                '40000.00',
                '44000.00',
                'Exceeds Expectations',
                '0',
                'HR Manager',
                'HR Access'
            ],

            [
                'EMP003',
                'David Smith',
                'HR',
                'false',
                '45000.00',
                '45000.00',
                'Not Evaluated',
                '8',
                'Manager',
                'Access Denied'
            ]

        ];


        expect(
            await getEmployeeRows()
        ).toEqual(finalExpectedRecords);


        expect(validatedScenarios).toBe(30);

        expect(successfulOperations).toBe(17);

        expect(rejectedOperations).toBe(13);


        await expect(
            page.locator('#employeeCount')
        ).toHaveText('3');


        await expect(
            page.locator('#activeCount')
        ).toHaveText('2');


        await expect(
            page.locator('#inactiveCount')
        ).toHaveText('1');


        await expect(
            page.locator('#transactionHistory tr')
        ).toHaveCount(30);


        console.log('==============================');
        console.log('FINAL EMPLOYEE DATA VALIDATION');
        console.log('==============================');


        for (const row of finalExpectedRecords) {

            console.log({

                employeeId: row[0],

                name: row[1],

                active: row[3],

                revisedSalary: row[5],

                rating: row[6],

                leaveBalance: row[7],

                access: row[9]

            });

        }


        console.log('Final Data Integrity: PASS');

    });


    // Step 14 - Combined JavaScript conditional validation

    await test.step('Verify combined conditional semantics', async () => {

        const results = await page.evaluate(() => {

            const employee = {

                active: false,

                balance: 0,

                department: null

            };


            let rating;

            let access;

            const score = 95;


            if (score >= 90) {

                rating = 'Outstanding';

            } else if (score >= 75) {

                rating = 'Exceeds Expectations';

            } else {

                rating = 'Other';

            }


            switch ('HR Manager') {

                case 'HR Manager':

                    access = 'HR Access';

                    break;

                default:

                    access = 'Access Denied';

            }


            return {

                rating,

                access,

                zeroBalance: employee.balance ?? 12,

                inactiveStatus: employee.active ?? true,

                department:
                    employee.department?.name ?? 'Unassigned',

                stringFalseTruthy: Boolean('false'),

                explicitFalse: 'false' === 'true',

                emptyArrayTruthy: Boolean([]),

                emptyArrayHasRecords: [].length > 0,

                emptyObjectHasData:
                    Object.keys({}).length > 0

            };

        });


        expect(results).toEqual({

            rating: 'Outstanding',

            access: 'HR Access',

            zeroBalance: 0,

            inactiveStatus: false,

            department: 'Unassigned',

            stringFalseTruthy: true,

            explicitFalse: false,

            emptyArrayTruthy: true,

            emptyArrayHasRecords: false,

            emptyObjectHasData: false

        });


        console.log('==============================');
        console.log('COMBINED CONDITIONAL VALIDATION');
        console.log('==============================');

        console.log(results);

        console.log('Combined Conditional Validation: PASS');

    });


    // Step 15 - Validate application reset

    await test.step('Verify complete application reset', async () => {

        await page.getByRole('button', {
            name: 'Reset Application'
        }).click();


        await expect(
            page.locator('#employeeRecords tr')
        ).toHaveCount(0);


        await expect(
            page.locator('#transactionHistory tr')
        ).toHaveCount(0);


        await expect(
            page.locator('#validationErrors li')
        ).toHaveCount(0);


        await expect(
            page.locator('#employeeDetails')
        ).toBeHidden();


        await expect(
            page.locator('#operationStatus')
        ).toHaveText('Pending');


        await expect(
            page.locator('#operationMessage')
        ).toHaveText('');


        const counterIds = [

            'employeeCount',

            'activeCount',

            'inactiveCount',

            'operationCount',

            'successCount',

            'rejectedCount'

        ];


        for (const id of counterIds) {

            await expect(
                page.locator('#' + id)
            ).toHaveText('0');

        }


        await expect(
            page.getByLabel('Employee ID', {
                exact: true
            })
        ).toHaveValue('');


        await expect(
            page.getByLabel('Select Employee')
        ).toHaveValue('');


        await expect(
            page.getByLabel('Employee ID', {
                exact: true
            })
        ).toBeFocused();


        console.log('==============================');
        console.log('APPLICATION RESET VALIDATION');
        console.log('==============================');

        console.log('Employee Records Cleared: true');

        console.log('Transaction History Cleared: true');

        console.log('Application Counters Reset: true');

        console.log('Keyboard Focus Restored: true');

        console.log('Reset Validation: PASS');

    });


    // Step 16 - Final execution summary

    const passPercentage =

        validatedScenarios / 30 * 100;


    expect(passPercentage).toBe(100);


    expect(

        successfulOperations + rejectedOperations

    ).toBe(validatedScenarios);


    console.log('==============================');
    console.log('COMBINED CONDITIONAL WORKFLOW SUMMARY');
    console.log('==============================');

    console.log('Total Business Scenarios: 30');

    console.log(
        'Successfully Validated:',
        validatedScenarios
    );

    console.log(
        'Successful Operations:',
        successfulOperations
    );

    console.log(
        'Rejected Operations:',
        rejectedOperations
    );

    console.log('Registered Employees: 3');

    console.log('Final Active Employees: 2');

    console.log('Final Inactive Employees: 1');

    console.log('Transaction Records Verified: 30');

    console.log('Employee Data Integrity: PASS');

    console.log('Combined Conditional Validation: PASS');

    console.log('Application Reset Validation: PASS');

    console.log(
        'Scenario Pass Percentage:',
        passPercentage + '%'
    );

    console.log('==============================');
    console.log('CON_007 - PASSED');
    console.log('==============================');

});
