
// LESSON 24.1 - JavaScript if Statement

{
    console.log('==============================');
    console.log('LESSON 24.1 - IF STATEMENT');
    console.log('==============================');


    // Exercise 1 - Basic if statement

    console.log('===== BASIC IF STATEMENT =====');

    let employeeAge = 25;

    console.log('Employee Age:', employeeAge);

    if (employeeAge >= 18) {
        console.log('Employee is eligible');
    }

    console.log('Age validation completed');


    // Exercise 2 - False condition

    console.log('==============================');
    console.log('FALSE CONDITION VALIDATION');
    console.log('==============================');

    employeeAge = 17;

    console.log('Employee Age:', employeeAge);

    if (employeeAge >= 18) {
        console.log('Employee is eligible');
    }

    console.log('Eligibility Condition:', employeeAge >= 18);

    console.log('Age validation completed');


    // Exercise 3 - Login validation

    console.log('==============================');
    console.log('LOGIN VALIDATION');
    console.log('==============================');

    const username = 'TestUser';
    const password = 'Test@123';

    const validUsername = 'TestUser';
    const validPassword = 'Test@123';

    if (username === validUsername) {
        console.log('Username is valid');
    }

    if (password === validPassword) {
        console.log('Password is valid');
    }

    if (
        username === validUsername &&
        password === validPassword
    ) {
        console.log('Login successful');
    }


    // Exercise 4 - Mandatory field validation

    console.log('==============================');
    console.log('MANDATORY FIELD VALIDATION');
    console.log('==============================');

    const employeeName = 'Robert James';
    const employeeEmail = '';
    const employeeDepartment = 'Development';

    let missingFieldCount = 0;

    if (employeeName.trim() === '') {
        console.log('Employee name is required');
        missingFieldCount++;
    }

    if (employeeEmail.trim() === '') {
        console.log('Employee email is required');
        missingFieldCount++;
    }

    if (employeeDepartment.trim() === '') {
        console.log('Employee department is required');
        missingFieldCount++;
    }

    console.log('Missing Mandatory Fields:', missingFieldCount);


    // Exercise 5 - Leave balance validation

    console.log('==============================');
    console.log('LEAVE BALANCE VALIDATION');
    console.log('==============================');

    let availableLeaves = 12;

    const requestedLeaves = 3;

    const employeeActive = true;

    console.log('Initial Leave Balance:', availableLeaves);

    console.log('Requested Leave Days:', requestedLeaves);

    if (
        employeeActive &&
        requestedLeaves > 0 &&
        requestedLeaves <= availableLeaves
    ) {
        availableLeaves -= requestedLeaves;

        console.log('Leave request approved');
    }

    console.log('Remaining Leave Balance:', availableLeaves);


    // Exercise 6 - Salary increment validation

    console.log('==============================');
    console.log('SALARY INCREMENT VALIDATION');
    console.log('==============================');

    let basicSalary = 50000;

    const performanceScore = 85;

    const incrementPercentage = 10;

    console.log('Initial Salary:', basicSalary);

    console.log('Performance Score:', performanceScore);

    if (performanceScore >= 80) {

        const incrementAmount =
            basicSalary * incrementPercentage / 100;

        basicSalary += incrementAmount;

        console.log('Increment Approved');

        console.log('Increment Amount:', incrementAmount);
    }

    console.log('Revised Salary:', basicSalary);


    // Exercise 7 - Test execution counters

    console.log('==============================');
    console.log('TEST EXECUTION VALIDATION');
    console.log('==============================');

    const expectedResult = 'Login successful';

    const actualResult = 'Login successful';

    let passedTests = 0;

    let failedTests = 0;

    if (actualResult === expectedResult) {

        passedTests++;

        console.log('Test Case Passed');
    }

    if (actualResult !== expectedResult) {

        failedTests++;

        console.log('Test Case Failed');
    }

    console.log('Expected Result:', expectedResult);

    console.log('Actual Result:', actualResult);

    console.log('Passed Tests:', passedTests);

    console.log('Failed Tests:', failedTests);


    // Exercise 8 - Role-based access validation

    console.log('==============================');
    console.log('ROLE-BASED ACCESS VALIDATION');
    console.log('==============================');

    const userRole = 'HR Manager';

    const accountLocked = false;

    let accessGranted = false;

    if (
        (userRole === 'Admin' ||
         userRole === 'HR Manager') &&
        !accountLocked
    ) {
        accessGranted = true;

        console.log('Employee Management access granted');
    }

    console.log('User Role:', userRole);

    console.log('Account Locked:', accountLocked);

    console.log('Access Granted:', accessGranted);


    // Exercise 9 - Multiple independent if statements

    console.log('==============================');
    console.log('MULTIPLE IF STATEMENTS');
    console.log('==============================');

    const score = 95;

    let conditionsMatched = 0;

    if (score >= 50) {
        console.log('Passing score achieved');
        conditionsMatched++;
    }

    if (score >= 75) {
        console.log('High performance achieved');
        conditionsMatched++;
    }

    if (score >= 90) {
        console.log('Outstanding performance achieved');
        conditionsMatched++;
    }

    console.log('Performance Score:', score);

    console.log('Conditions Matched:', conditionsMatched);


    // Exercise 10 - Software release validation

    console.log('==============================');
    console.log('SOFTWARE RELEASE VALIDATION');
    console.log('==============================');

    const totalTests = 100;

    const successfulTests = 98;

    const criticalBugs = 0;

    const regressionCompleted = true;

    const passRate =
        successfulTests / totalTests * 100;

    let releaseApproved = false;

    if (
        passRate >= 95 &&
        criticalBugs === 0 &&
        regressionCompleted
    ) {
        releaseApproved = true;

        console.log('Release criteria satisfied');
    }

    console.log('Total Tests:', totalTests);

    console.log('Passed Tests:', successfulTests);

    console.log('Pass Rate:', passRate + '%');

    console.log('Critical Bugs:', criticalBugs);

    console.log('Regression Completed:', regressionCompleted);

    console.log('Release Approved:', releaseApproved);


    console.log('==============================');
    console.log('IF Statement Exercise Completed');
    console.log('==============================');
}



// LESSON 24.2 - JavaScript if-else Statements

{
    console.log('==============================');
    console.log('LESSON 24.2 - IF-ELSE STATEMENTS');
    console.log('==============================');


    // Exercise 1 - Employee age eligibility

    console.log('===== EMPLOYEE AGE VALIDATION =====');

    let employeeAge = 25;

    console.log('Employee Age:', employeeAge);

    if (employeeAge >= 18) {
        console.log('Employee is eligible');
    } else {
        console.log('Employee is not eligible');
    }


    // Negative scenario

    employeeAge = 17;

    console.log('Employee Age:', employeeAge);

    if (employeeAge >= 18) {
        console.log('Employee is eligible');
    } else {
        console.log('Employee is not eligible');
    }


    // Exercise 2 - Performance evaluation

    console.log('==============================');
    console.log('PERFORMANCE EVALUATION');
    console.log('==============================');

    let score = 85;

    console.log('Performance Score:', score);

    if (score >= 50) {
        console.log('Performance Status: Pass');
    } else {
        console.log('Performance Status: Fail');
    }


    score = 45;

    console.log('Performance Score:', score);

    if (score >= 50) {
        console.log('Performance Status: Pass');
    } else {
        console.log('Performance Status: Fail');
    }


    // Exercise 3 - Login validation

    console.log('==============================');
    console.log('LOGIN VALIDATION');
    console.log('==============================');

    const validUsername = 'TestUser';

    const validPassword = 'Test@123';

    const username = 'TestUser';

    let password = 'Test@123';


    if (
        username === validUsername &&
        password === validPassword
    ) {
        console.log('Login successful');
    } else {
        console.log('Invalid login credentials');
    }


    // Incorrect password scenario

    password = 'WrongPassword';

    if (
        username === validUsername &&
        password === validPassword
    ) {
        console.log('Login successful');
    } else {
        console.log('Invalid login credentials');
    }


    // Exercise 4 - Mandatory fields

    console.log('==============================');
    console.log('MANDATORY FIELD VALIDATION');
    console.log('==============================');

    const employeeName = 'Robert James';

    let email = 'employee@example.com';

    const department = 'Development';


    if (
        employeeName.trim() !== '' &&
        email.trim() !== '' &&
        department.trim() !== ''
    ) {
        console.log('Registration successful');
    } else {
        console.log('Mandatory fields are required');
    }


    // Empty email scenario

    email = '';

    if (
        employeeName.trim() !== '' &&
        email.trim() !== '' &&
        department.trim() !== ''
    ) {
        console.log('Registration successful');
    } else {
        console.log('Mandatory fields are required');
    }


    // Exercise 5 - Leave balance validation

    console.log('==============================');
    console.log('LEAVE BALANCE VALIDATION');
    console.log('==============================');

    let availableLeaves = 12;

    let requestedLeaves = 3;

    const employeeActive = true;


    console.log('Initial Balance:', availableLeaves);

    console.log('Requested Leaves:', requestedLeaves);


    if (
        employeeActive &&
        Number.isInteger(requestedLeaves) &&
        requestedLeaves > 0 &&
        requestedLeaves <= availableLeaves
    ) {
        availableLeaves -= requestedLeaves;

        console.log('Leave request approved');

    } else {

        console.log('Leave request rejected');

    }

    console.log('Remaining Balance:', availableLeaves);


    // Insufficient leave balance

    requestedLeaves = 10;

    console.log('Requested Leaves:', requestedLeaves);

    if (
        employeeActive &&
        Number.isInteger(requestedLeaves) &&
        requestedLeaves > 0 &&
        requestedLeaves <= availableLeaves
    ) {
        availableLeaves -= requestedLeaves;

        console.log('Leave request approved');

    } else {

        console.log('Leave request rejected');

    }

    console.log('Remaining Balance:', availableLeaves);


    // Exercise 6 - Salary increment validation

    console.log('==============================');
    console.log('SALARY INCREMENT VALIDATION');
    console.log('==============================');

    let basicSalary = 50000;

    let performanceScore = 85;

    const incrementPercentage = 10;


    console.log('Initial Salary:', basicSalary);

    console.log('Performance Score:', performanceScore);


    if (performanceScore >= 80) {

        const incrementAmount =
            basicSalary * incrementPercentage / 100;

        basicSalary += incrementAmount;

        console.log('Increment approved');

        console.log('Increment Amount:', incrementAmount);

    } else {

        console.log('Increment not approved');

    }

    console.log('Revised Salary:', basicSalary);


    // Employee not eligible for increment

    basicSalary = 50000;

    performanceScore = 70;

    console.log('Initial Salary:', basicSalary);

    console.log('Performance Score:', performanceScore);


    if (performanceScore >= 80) {

        basicSalary +=
            basicSalary * incrementPercentage / 100;

        console.log('Increment approved');

    } else {

        console.log('Increment not approved');

    }

    console.log('Revised Salary:', basicSalary);


    // Exercise 7 - Shopping cart discount

    console.log('==============================');
    console.log('SHOPPING CART VALIDATION');
    console.log('==============================');

    let cartAmount = 1500;

    let discount = 0;


    if (cartAmount >= 1000) {

        discount = cartAmount * 10 / 100;

        console.log('Discount applied');

    } else {

        discount = 0;

        console.log('Discount not applicable');

    }


    console.log('Cart Amount:', cartAmount);

    console.log('Discount:', discount);

    console.log('Final Amount:', cartAmount - discount);


    // Below discount threshold

    cartAmount = 800;


    if (cartAmount >= 1000) {

        discount = cartAmount * 10 / 100;

        console.log('Discount applied');

    } else {

        discount = 0;

        console.log('Discount not applicable');

    }


    console.log('Cart Amount:', cartAmount);

    console.log('Discount:', discount);

    console.log('Final Amount:', cartAmount - discount);


    // Exercise 8 - Role-based access validation

    console.log('==============================');
    console.log('ROLE-BASED ACCESS VALIDATION');
    console.log('==============================');

    let userRole = 'HR Manager';

    let accountLocked = false;


    console.log('User Role:', userRole);

    console.log('Account Locked:', accountLocked);


    if (
        (userRole === 'Admin' ||
         userRole === 'HR Manager') &&
        !accountLocked
    ) {
        console.log('Access Granted');
    } else {
        console.log('Access Denied');
    }


    // Unauthorized role

    userRole = 'Employee';

    console.log('User Role:', userRole);

    console.log('Account Locked:', accountLocked);


    if (
        (userRole === 'Admin' ||
         userRole === 'HR Manager') &&
        !accountLocked
    ) {
        console.log('Access Granted');
    } else {
        console.log('Access Denied');
    }


    // Locked administrator

    userRole = 'Admin';

    accountLocked = true;

    console.log('User Role:', userRole);

    console.log('Account Locked:', accountLocked);


    if (
        (userRole === 'Admin' ||
         userRole === 'HR Manager') &&
        !accountLocked
    ) {
        console.log('Access Granted');
    } else {
        console.log('Access Denied');
    }


    // Exercise 9 - Simulated API response validation

    console.log('==============================');
    console.log('API RESPONSE VALIDATION');
    console.log('==============================');

    let responseStatus = 200;

    const expectedStatus = 200;

    let passedTests = 0;

    let failedTests = 0;


    console.log('Response Status:', responseStatus);


    if (responseStatus === expectedStatus) {

        passedTests++;

        console.log('API Validation: PASS');

    } else {

        failedTests++;

        console.log('API Validation: FAIL');

    }


    responseStatus = 404;

    console.log('Response Status:', responseStatus);


    if (responseStatus === expectedStatus) {

        passedTests++;

        console.log('API Validation: PASS');

    } else {

        failedTests++;

        console.log('API Validation: FAIL');

    }


    console.log('Total Tests:', passedTests + failedTests);

    console.log('Passed Tests:', passedTests);

    console.log('Failed Tests:', failedTests);


    // Exercise 10 - Software release validation

    console.log('==============================');
    console.log('SOFTWARE RELEASE VALIDATION');
    console.log('==============================');

    const totalTests = 100;

    let successfulTests = 98;

    let criticalBugs = 0;

    const regressionCompleted = true;

    let passRate =
        successfulTests / totalTests * 100;


    console.log('Pass Rate:', passRate + '%');

    console.log('Critical Bugs:', criticalBugs);

    console.log('Regression Completed:', regressionCompleted);


    if (
        passRate >= 95 &&
        criticalBugs === 0 &&
        regressionCompleted
    ) {
        console.log('Release Status: Approved');
    } else {
        console.log('Release Status: Rejected');
    }


    // Critical defect scenario

    criticalBugs = 1;

    console.log('Pass Rate:', passRate + '%');

    console.log('Critical Bugs:', criticalBugs);


    if (
        passRate >= 95 &&
        criticalBugs === 0 &&
        regressionCompleted
    ) {
        console.log('Release Status: Approved');
    } else {
        console.log('Release Status: Rejected');
    }


    // Below minimum pass rate

    successfulTests = 90;

    criticalBugs = 0;

    passRate =
        successfulTests / totalTests * 100;


    console.log('Pass Rate:', passRate + '%');

    console.log('Critical Bugs:', criticalBugs);


    if (
        passRate >= 95 &&
        criticalBugs === 0 &&
        regressionCompleted
    ) {
        console.log('Release Status: Approved');
    } else {
        console.log('Release Status: Rejected');
    }


    console.log('==============================');
    console.log('IF-ELSE Statement Exercise Completed');
    console.log('==============================');
}



// LESSON 24.3 - JavaScript else-if Ladder

{
    console.log('==============================');
    console.log('LESSON 24.3 - ELSE-IF LADDER');
    console.log('==============================');


    // Exercise 1 - Performance rating

    console.log('===== PERFORMANCE RATING =====');

    const performanceScores = [
        95, 85, 65, 55, 40, -1, 101
    ];

    for (const score of performanceScores) {

        let rating;

        if (
            !Number.isInteger(score) ||
            score < 0 ||
            score > 100
        ) {
            rating = 'Invalid Score';

        } else if (score >= 90) {
            rating = 'Outstanding';

        } else if (score >= 75) {
            rating = 'Exceeds Expectations';

        } else if (score >= 60) {
            rating = 'Meets Expectations';

        } else if (score >= 50) {
            rating = 'Needs Improvement';

        } else {
            rating = 'Unsatisfactory';
        }

        console.log('Score:', score);
        console.log('Performance Rating:', rating);
        console.log('------------------------------');
    }


    // Exercise 2 - Employee age validation

    console.log('==============================');
    console.log('EMPLOYEE AGE VALIDATION');
    console.log('==============================');

    const employeeAges = [
        -1, 17, 18, 35, 60, 61
    ];

    for (const age of employeeAges) {

        let status;

        if (!Number.isInteger(age) || age < 0) {
            status = 'Invalid Age';

        } else if (age < 18) {
            status = 'Below Minimum Age';

        } else if (age <= 60) {
            status = 'Eligible';

        } else {
            status = 'Above Maximum Age';
        }

        console.log('Employee Age:', age);
        console.log('Eligibility Status:', status);
    }


    // Exercise 3 - Salary increment slabs

    console.log('==============================');
    console.log('SALARY INCREMENT VALIDATION');
    console.log('==============================');

    const basicSalary = 50000;

    const incrementScores = [95, 85, 70, 45];

    for (const score of incrementScores) {

        let incrementPercentage;

        if (score >= 90) {
            incrementPercentage = 15;

        } else if (score >= 80) {
            incrementPercentage = 10;

        } else if (score >= 60) {
            incrementPercentage = 5;

        } else {
            incrementPercentage = 0;
        }

        const incrementAmount =
            basicSalary * incrementPercentage / 100;

        const revisedSalary =
            basicSalary + incrementAmount;

        console.log('Performance Score:', score);

        console.log(
            'Increment Percentage:',
            incrementPercentage + '%'
        );

        console.log('Increment Amount:', incrementAmount);

        console.log('Revised Salary:', revisedSalary);

        console.log('------------------------------');
    }


    // Exercise 4 - Login validation

    console.log('==============================');
    console.log('LOGIN VALIDATION');
    console.log('==============================');

    const loginScenarios = [

        {
            username: '',
            password: 'Test@123',
            locked: false
        },

        {
            username: 'TestUser',
            password: '',
            locked: false
        },

        {
            username: 'WrongUser',
            password: 'Test@123',
            locked: false
        },

        {
            username: 'TestUser',
            password: 'WrongPassword',
            locked: false
        },

        {
            username: 'TestUser',
            password: 'Test@123',
            locked: true
        },

        {
            username: 'TestUser',
            password: 'Test@123',
            locked: false
        }

    ];

    for (const scenario of loginScenarios) {

        let message;

        if (scenario.username.trim() === '') {
            message = 'Username is required';

        } else if (scenario.password.trim() === '') {
            message = 'Password is required';

        } else if (
            scenario.username !== 'TestUser' ||
            scenario.password !== 'Test@123'
        ) {
            message = 'Invalid login credentials';

        } else if (scenario.locked) {
            message = 'Account is locked';

        } else {
            message = 'Login successful';
        }

        console.log('Login Result:', message);
    }


    // Exercise 5 - Leave management

    console.log('==============================');
    console.log('LEAVE MANAGEMENT VALIDATION');
    console.log('==============================');

    const leaveScenarios = [

        {
            active: false,
            balance: 12,
            requested: 3
        },

        {
            active: true,
            balance: 12,
            requested: 0
        },

        {
            active: true,
            balance: 12,
            requested: 1.5
        },

        {
            active: true,
            balance: 5,
            requested: 8
        },

        {
            active: true,
            balance: 12,
            requested: 3
        }

    ];

    for (const scenario of leaveScenarios) {

        let remainingBalance = scenario.balance;

        let message;

        if (!scenario.active) {
            message = 'Employee is inactive';

        } else if (
            !Number.isInteger(scenario.requested) ||
            scenario.requested <= 0
        ) {
            message = 'Invalid requested leave days';

        } else if (
            scenario.requested > scenario.balance
        ) {
            message = 'Insufficient leave balance';

        } else {

            remainingBalance -= scenario.requested;

            message = 'Leave request approved';
        }

        console.log('Initial Balance:', scenario.balance);

        console.log('Requested Leaves:', scenario.requested);

        console.log('Remaining Balance:', remainingBalance);

        console.log('Leave Result:', message);

        console.log('------------------------------');
    }


    // Exercise 6 - Shopping cart discount slabs

    console.log('==============================');
    console.log('SHOPPING CART DISCOUNTS');
    console.log('==============================');

    const cartAmounts = [
        999, 1000, 2999, 3000, 4999, 5000
    ];

    for (const amount of cartAmounts) {

        let discountPercentage;

        if (amount >= 5000) {
            discountPercentage = 20;

        } else if (amount >= 3000) {
            discountPercentage = 15;

        } else if (amount >= 1000) {
            discountPercentage = 10;

        } else {
            discountPercentage = 0;
        }

        const discountAmount =
            amount * discountPercentage / 100;

        const finalAmount =
            amount - discountAmount;

        console.log('Cart Amount:', amount);

        console.log(
            'Discount Percentage:',
            discountPercentage + '%'
        );

        console.log(
            'Discount Amount:',
            discountAmount.toFixed(2)
        );

        console.log(
            'Final Amount:',
            finalAmount.toFixed(2)
        );

        console.log('------------------------------');
    }


    // Exercise 7 - Defect severity classification

    console.log('==============================');
    console.log('DEFECT SEVERITY CLASSIFICATION');
    console.log('==============================');

    const defectScenarios = [

        {
            applicationCrash: true,
            majorFunctionBlocked: true,
            minorFunctionAffected: false
        },

        {
            applicationCrash: false,
            majorFunctionBlocked: true,
            minorFunctionAffected: false
        },

        {
            applicationCrash: false,
            majorFunctionBlocked: false,
            minorFunctionAffected: true
        },

        {
            applicationCrash: false,
            majorFunctionBlocked: false,
            minorFunctionAffected: false
        }

    ];

    for (const defect of defectScenarios) {

        let severity;

        if (defect.applicationCrash) {
            severity = 'Critical';

        } else if (defect.majorFunctionBlocked) {
            severity = 'High';

        } else if (defect.minorFunctionAffected) {
            severity = 'Medium';

        } else {
            severity = 'Low';
        }

        console.log('Defect Severity:', severity);
    }


    // Exercise 8 - Simulated API response handling

    console.log('==============================');
    console.log('API RESPONSE VALIDATION');
    console.log('==============================');

    const responseStatuses = [
        200, 201, 400, 401, 403,
        404, 500, 503, 418
    ];

    for (const status of responseStatuses) {

        let message;

        if (status === 200) {
            message = 'OK';

        } else if (status === 201) {
            message = 'Created';

        } else if (status === 400) {
            message = 'Bad Request';

        } else if (status === 401) {
            message = 'Unauthorized';

        } else if (status === 403) {
            message = 'Forbidden';

        } else if (status === 404) {
            message = 'Not Found';

        } else if (status === 500) {
            message = 'Internal Server Error';

        } else if (status === 503) {
            message = 'Service Unavailable';

        } else {
            message = 'Unhandled Response Status';
        }

        console.log('Response Status:', status);

        console.log('Response Message:', message);
    }


    // Exercise 9 - Test execution classification

    console.log('==============================');
    console.log('TEST EXECUTION CLASSIFICATION');
    console.log('==============================');

    const totalTests = 100;

    const passedTestCounts = [100, 98, 85, 70, 40];

    for (const passedTests of passedTestCounts) {

        const passRate =
            passedTests / totalTests * 100;

        let executionStatus;

        if (passRate === 100) {
            executionStatus = 'All Tests Passed';

        } else if (passRate >= 95) {
            executionStatus = 'Excellent';

        } else if (passRate >= 80) {
            executionStatus = 'Needs Improvement';

        } else if (passRate >= 60) {
            executionStatus = 'Poor';

        } else {
            executionStatus = 'Critical';
        }

        console.log('Total Tests:', totalTests);

        console.log('Passed Tests:', passedTests);

        console.log('Pass Rate:', passRate + '%');

        console.log('Execution Status:', executionStatus);

        console.log('------------------------------');
    }


    // Exercise 10 - Software release decisions

    console.log('==============================');
    console.log('SOFTWARE RELEASE VALIDATION');
    console.log('==============================');

    const releaseScenarios = [

        {
            passRate: 98,
            criticalBugs: 1,
            regressionCompleted: true
        },

        {
            passRate: 90,
            criticalBugs: 0,
            regressionCompleted: true
        },

        {
            passRate: 98,
            criticalBugs: 0,
            regressionCompleted: false
        },

        {
            passRate: 98,
            criticalBugs: 0,
            regressionCompleted: true
        }

    ];

    let approvedCount = 0;

    let rejectedCount = 0;

    for (const scenario of releaseScenarios) {

        let status;

        if (scenario.criticalBugs > 0) {

            status = 'Rejected - Critical Bugs';

            rejectedCount++;

        } else if (scenario.passRate < 95) {

            status = 'Rejected - Low Pass Rate';

            rejectedCount++;

        } else if (!scenario.regressionCompleted) {

            status = 'Rejected - Regression Incomplete';

            rejectedCount++;

        } else {

            status = 'Approved';

            approvedCount++;
        }

        console.log('Pass Rate:', scenario.passRate + '%');

        console.log('Critical Bugs:', scenario.criticalBugs);

        console.log(
            'Regression Completed:',
            scenario.regressionCompleted
        );

        console.log('Release Status:', status);

        console.log('------------------------------');
    }


    // Final release validation summary

    console.log('==============================');
    console.log('RELEASE VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', releaseScenarios.length);

    console.log('Approved Releases:', approvedCount);

    console.log('Rejected Releases:', rejectedCount);

    console.log(
        'Count Validation:',
        approvedCount + rejectedCount ===
            releaseScenarios.length
    );

    console.log('==============================');
    console.log('ELSE-IF Ladder Exercise Completed');
    console.log('==============================');
}




// LESSON 24.4 - Nested Conditional Statements

{
    console.log('==============================');
    console.log('LESSON 24.4 - NESTED CONDITIONS');
    console.log('==============================');


    // Exercise 1 - Nested login validation

    console.log('===== LOGIN VALIDATION =====');

    const loginScenarios = [

        {
            username: 'TestUser',
            password: 'Test@123',
            locked: false
        },

        {
            username: 'WrongUser',
            password: 'Test@123',
            locked: false
        },

        {
            username: 'TestUser',
            password: 'WrongPassword',
            locked: false
        },

        {
            username: 'TestUser',
            password: 'Test@123',
            locked: true
        }

    ];


    for (const scenario of loginScenarios) {

        let message;

        if (scenario.username === 'TestUser') {

            if (scenario.password === 'Test@123') {

                if (!scenario.locked) {

                    message = 'Login successful';

                } else {

                    message = 'Account is locked';

                }

            } else {

                message = 'Invalid password';

            }

        } else {

            message = 'Invalid username';

        }

        console.log('Login Result:', message);
    }


    // Exercise 2 - Employee registration

    console.log('==============================');
    console.log('EMPLOYEE REGISTRATION');
    console.log('==============================');

    const registrationScenarios = [

        {
            name: '',
            email: 'employee@example.com',
            department: 'HR'
        },

        {
            name: 'Robert James',
            email: '',
            department: 'HR'
        },

        {
            name: 'Robert James',
            email: 'employee@example.com',
            department: ''
        },

        {
            name: 'Robert James',
            email: 'employee@example.com',
            department: 'HR'
        }

    ];


    for (const employee of registrationScenarios) {

        let message;

        if (employee.name.trim() !== '') {

            if (employee.email.trim() !== '') {

                if (employee.department.trim() !== '') {

                    message = 'Registration successful';

                } else {

                    message = 'Department is required';

                }

            } else {

                message = 'Email is required';

            }

        } else {

            message = 'Employee name is required';

        }

        console.log('Registration Result:', message);
    }


    // Exercise 3 - Leave management

    console.log('==============================');
    console.log('LEAVE MANAGEMENT VALIDATION');
    console.log('==============================');

    const leaveScenarios = [

        { active: false, balance: 12, requested: 3 },

        { active: true, balance: 12, requested: 0 },

        { active: true, balance: 5, requested: 8 },

        { active: true, balance: 12, requested: 3 },

        { active: true, balance: 5, requested: 5 }

    ];


    for (const employee of leaveScenarios) {

        let balance = employee.balance;

        let message;

        if (employee.active) {

            if (
                Number.isInteger(employee.requested) &&
                employee.requested > 0
            ) {

                if (employee.requested <= balance) {

                    balance -= employee.requested;

                    message = 'Leave approved';

                } else {

                    message = 'Insufficient leave balance';

                }

            } else {

                message = 'Invalid requested leave days';

            }

        } else {

            message = 'Employee is inactive';

        }


        console.log('Initial Balance:', employee.balance);

        console.log('Requested Days:', employee.requested);

        console.log('Remaining Balance:', balance);

        console.log('Leave Result:', message);

        console.log('------------------------------');
    }


    // Exercise 4 - Salary increment

    console.log('==============================');
    console.log('SALARY INCREMENT VALIDATION');
    console.log('==============================');

    const incrementScenarios = [

        { active: true, score: 90, experience: 3 },

        { active: true, score: 90, experience: 1 },

        { active: true, score: 65, experience: 3 },

        { active: false, score: 90, experience: 3 }

    ];


    for (const employee of incrementScenarios) {

        const basicSalary = 50000;

        let incrementPercentage = 0;

        let message;

        if (employee.active) {

            if (employee.score >= 80) {

                if (employee.experience >= 2) {

                    incrementPercentage = 15;

                } else {

                    incrementPercentage = 10;

                }

                message = 'Increment approved';

            } else {

                message = 'Performance criteria not met';

            }

        } else {

            message = 'Employee is inactive';

        }


        const incrementAmount =
            basicSalary * incrementPercentage / 100;

        const revisedSalary =
            basicSalary + incrementAmount;


        console.log('Performance Score:', employee.score);

        console.log('Experience:', employee.experience);

        console.log(
            'Increment Percentage:',
            incrementPercentage + '%'
        );

        console.log('Revised Salary:', revisedSalary);

        console.log('Increment Result:', message);

        console.log('------------------------------');
    }


    // Exercise 5 - Role-based access

    console.log('==============================');
    console.log('ROLE-BASED ACCESS VALIDATION');
    console.log('==============================');

    const accessScenarios = [

        {
            authenticated: false,
            role: 'Admin',
            locked: false
        },

        {
            authenticated: true,
            role: 'Employee',
            locked: false
        },

        {
            authenticated: true,
            role: 'Admin',
            locked: true
        },

        {
            authenticated: true,
            role: 'HR Manager',
            locked: false
        }

    ];


    for (const user of accessScenarios) {

        let message;

        if (user.authenticated) {

            if (
                user.role === 'Admin' ||
                user.role === 'HR Manager'
            ) {

                if (!user.locked) {

                    message = 'Access Granted';

                } else {

                    message = 'Access Denied - Account Locked';

                }

            } else {

                message = 'Access Denied - Unauthorized Role';

            }

        } else {

            message = 'Authentication Required';

        }

        console.log('Role:', user.role);

        console.log('Access Result:', message);
    }


    // Exercise 6 - E-commerce discount

    console.log('==============================');
    console.log('SHOPPING CART VALIDATION');
    console.log('==============================');

    const cartScenarios = [

        { amount: 800, premium: true },

        { amount: 1500, premium: false },

        { amount: 1500, premium: true },

        { amount: 1000, premium: true }

    ];


    for (const cart of cartScenarios) {

        let discountPercentage = 0;

        if (cart.amount >= 1000) {

            if (cart.premium) {

                discountPercentage = 15;

            } else {

                discountPercentage = 10;

            }

        }


        const discountAmount =
            cart.amount * discountPercentage / 100;

        const finalAmount =
            cart.amount - discountAmount;


        console.log('Cart Amount:', cart.amount);

        console.log('Premium Member:', cart.premium);

        console.log(
            'Discount Percentage:',
            discountPercentage + '%'
        );

        console.log('Final Amount:', finalAmount);

        console.log('------------------------------');
    }


    // Exercise 7 - Simulated API responses

    console.log('==============================');
    console.log('API RESPONSE VALIDATION');
    console.log('==============================');

    const apiResponses = [

        { status: 500, data: null },

        { status: 200, data: null },

        { status: 200, data: { name: 'Robert James' } },

        {
            status: 200,
            data: {
                id: 'EMP001',
                name: 'Robert James'
            }
        }

    ];


    for (const response of apiResponses) {

        let message;

        if (response.status === 200) {

            if (response.data != null) {

                if (
                    typeof response.data.id === 'string' &&
                    response.data.id.trim() !== ''
                ) {

                    message = 'API Validation Passed';

                } else {

                    message = 'Employee ID is missing';

                }

            } else {

                message = 'Response data is missing';

            }

        } else {

            message = 'Unexpected response status';

        }


        console.log('Response Status:', response.status);

        console.log('API Result:', message);
    }


    // Exercise 8 - Employee promotion

    console.log('==============================');
    console.log('EMPLOYEE PROMOTION VALIDATION');
    console.log('==============================');

    const promotionScenarios = [

        { experience: 1, score: 95, warnings: 0 },

        { experience: 3, score: 70, warnings: 0 },

        { experience: 3, score: 95, warnings: 1 },

        { experience: 3, score: 95, warnings: 0 }

    ];


    for (const employee of promotionScenarios) {

        let message;

        if (employee.experience >= 2) {

            if (employee.score >= 85) {

                if (employee.warnings === 0) {

                    message = 'Promotion Approved';

                } else {

                    message = 'Promotion Rejected - Active Warning';

                }

            } else {

                message = 'Promotion Rejected - Performance';

            }

        } else {

            message = 'Promotion Rejected - Experience';

        }

        console.log('Promotion Result:', message);
    }


    // Exercise 9 - Simulated test execution

    console.log('==============================');
    console.log('TEST EXECUTION VALIDATION');
    console.log('==============================');

    const testScenarios = [

        {
            pageLoaded: false,
            elementVisible: false,
            resultMatched: false
        },

        {
            pageLoaded: true,
            elementVisible: false,
            resultMatched: false
        },

        {
            pageLoaded: true,
            elementVisible: true,
            resultMatched: false
        },

        {
            pageLoaded: true,
            elementVisible: true,
            resultMatched: true
        }

    ];

    let passedTests = 0;

    let failedTests = 0;


    for (const scenario of testScenarios) {

        let message;

        if (scenario.pageLoaded) {

            if (scenario.elementVisible) {

                if (scenario.resultMatched) {

                    passedTests++;

                    message = 'PASS - Result Matched';

                } else {

                    failedTests++;

                    message = 'FAIL - Result Mismatch';

                }

            } else {

                failedTests++;

                message = 'FAIL - Element Not Visible';

            }

        } else {

            failedTests++;

            message = 'FAIL - Page Not Loaded';

        }

        console.log('Test Result:', message);
    }


    console.log('Total Tests:', testScenarios.length);

    console.log('Passed Tests:', passedTests);

    console.log('Failed Tests:', failedTests);


    // Exercise 10 - Software release validation

    console.log('==============================');
    console.log('SOFTWARE RELEASE VALIDATION');
    console.log('==============================');

    const releaseScenarios = [

        {
            regressionCompleted: false,
            passRate: 98,
            criticalBugs: 0
        },

        {
            regressionCompleted: true,
            passRate: 90,
            criticalBugs: 0
        },

        {
            regressionCompleted: true,
            passRate: 98,
            criticalBugs: 1
        },

        {
            regressionCompleted: true,
            passRate: 98,
            criticalBugs: 0
        }

    ];

    let approvedReleases = 0;

    let rejectedReleases = 0;


    for (const scenario of releaseScenarios) {

        let status;

        if (scenario.regressionCompleted) {

            if (scenario.passRate >= 95) {

                if (scenario.criticalBugs === 0) {

                    status = 'Release Approved';

                    approvedReleases++;

                } else {

                    status = 'Rejected - Critical Bugs';

                    rejectedReleases++;

                }

            } else {

                status = 'Rejected - Low Pass Rate';

                rejectedReleases++;

            }

        } else {

            status = 'Rejected - Regression Incomplete';

            rejectedReleases++;

        }


        console.log(
            'Regression Completed:',
            scenario.regressionCompleted
        );

        console.log('Pass Rate:', scenario.passRate + '%');

        console.log('Critical Bugs:', scenario.criticalBugs);

        console.log('Release Status:', status);

        console.log('------------------------------');
    }


    console.log('==============================');
    console.log('NESTED CONDITIONS SUMMARY');
    console.log('==============================');

    console.log('Total Release Scenarios:', releaseScenarios.length);

    console.log('Approved Releases:', approvedReleases);

    console.log('Rejected Releases:', rejectedReleases);

    console.log(
        'Count Validation:',
        approvedReleases + rejectedReleases ===
            releaseScenarios.length
    );


    console.log('==============================');
    console.log('Nested Conditional Statements Exercise Completed');
    console.log('==============================');
}



// LESSON 24.5 - JavaScript switch Statement

{
    console.log('==============================');
    console.log('LESSON 24.5 - SWITCH STATEMENT');
    console.log('==============================');


    // Exercise 1 - Employee role validation

    console.log('===== EMPLOYEE ROLE VALIDATION =====');

    const roles = [
        'Admin',
        'HR Manager',
        'Employee',
        'Guest'
    ];

    for (const role of roles) {

        let permission;

        switch (role) {

            case 'Admin':
                permission = 'Full Access';
                break;

            case 'HR Manager':
                permission = 'HR Access';
                break;

            case 'Employee':
                permission = 'Limited Access';
                break;

            default:
                permission = 'Access Denied';
        }

        console.log('Employee Role:', role);

        console.log('Permission:', permission);

        console.log('------------------------------');
    }


    // Exercise 2 - Simulated HTTP response codes

    console.log('==============================');
    console.log('HTTP RESPONSE VALIDATION');
    console.log('==============================');

    const responseCodes = [
        200, 201, 400, 401, 403,
        404, 500, 503, 418
    ];

    for (const status of responseCodes) {

        let message;

        switch (status) {

            case 200:
                message = 'OK';
                break;

            case 201:
                message = 'Created';
                break;

            case 400:
                message = 'Bad Request';
                break;

            case 401:
                message = 'Unauthorized';
                break;

            case 403:
                message = 'Forbidden';
                break;

            case 404:
                message = 'Not Found';
                break;

            case 500:
                message = 'Internal Server Error';
                break;

            case 503:
                message = 'Service Unavailable';
                break;

            default:
                message = 'Unhandled Response Status';
        }

        console.log('Response Code:', status);

        console.log('Response Message:', message);
    }


    // Exercise 3 - Test execution status

    console.log('==============================');
    console.log('TEST EXECUTION STATUS');
    console.log('==============================');

    const testStatuses = [
        'Passed',
        'Failed',
        'Skipped',
        'Timed Out',
        'Unknown'
    ];

    for (const status of testStatuses) {

        let action;

        switch (status) {

            case 'Passed':
                action = 'Mark Test Successful';
                break;

            case 'Failed':
                action = 'Investigate Failure';
                break;

            case 'Skipped':
                action = 'Review Skip Reason';
                break;

            case 'Timed Out':
                action = 'Investigate Timeout';
                break;

            default:
                action = 'Invalid Test Status';
        }

        console.log('Test Status:', status);

        console.log('Required Action:', action);
    }


    // Exercise 4 - Employee department mapping

    console.log('==============================');
    console.log('DEPARTMENT VALIDATION');
    console.log('==============================');

    const departments = [
        'HR', 'QA', 'DEV', 'FIN', 'IT', 'XYZ'
    ];

    for (const code of departments) {

        let departmentName;

        switch (code) {

            case 'HR':
                departmentName = 'Human Resources';
                break;

            case 'QA':
                departmentName = 'Quality Assurance';
                break;

            case 'DEV':
                departmentName = 'Development';
                break;

            case 'FIN':
                departmentName = 'Finance';
                break;

            case 'IT':
                departmentName = 'Information Technology';
                break;

            default:
                departmentName = 'Unknown Department';
        }

        console.log('Department Code:', code);

        console.log('Department Name:', departmentName);
    }


    // Exercise 5 - Grouped switch cases

    console.log('==============================');
    console.log('LEAVE TYPE VALIDATION');
    console.log('==============================');

    const leaveTypes = [
        'Casual Leave',
        'Sick Leave',
        'Earned Leave',
        'Unpaid Leave',
        'Invalid Leave'
    ];

    for (const leaveType of leaveTypes) {

        let category;

        switch (leaveType) {

            case 'Casual Leave':
            case 'Sick Leave':
            case 'Earned Leave':

                category = 'Paid Leave';
                break;

            case 'Unpaid Leave':

                category = 'Unpaid Leave';
                break;

            default:

                category = 'Invalid Leave Type';
        }

        console.log('Leave Type:', leaveType);

        console.log('Leave Category:', category);
    }


    // Exercise 6 - Payment status validation

    console.log('==============================');
    console.log('PAYMENT STATUS VALIDATION');
    console.log('==============================');

    const paymentStatuses = [
        'Success',
        'Pending',
        'Failed',
        'Refunded',
        'Cancelled',
        'Unknown'
    ];

    for (const status of paymentStatuses) {

        let message;

        switch (status) {

            case 'Success':
                message = 'Order Confirmed';
                break;

            case 'Pending':
                message = 'Awaiting Payment Confirmation';
                break;

            case 'Failed':
                message = 'Payment Failed';
                break;

            case 'Refunded':
                message = 'Refund Completed';
                break;

            case 'Cancelled':
                message = 'Order Cancelled';
                break;

            default:
                message = 'Unknown Payment Status';
        }

        console.log('Payment Status:', status);

        console.log('Transaction Result:', message);
    }


    // Exercise 7 - Working day validation

    console.log('==============================');
    console.log('WORKING DAY VALIDATION');
    console.log('==============================');

    const days = [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
        'Invalid Day'
    ];

    for (const day of days) {

        let dayType;

        switch (day) {

            case 'Monday':
            case 'Tuesday':
            case 'Wednesday':
            case 'Thursday':
            case 'Friday':

                dayType = 'Working Day';
                break;

            case 'Saturday':
            case 'Sunday':

                dayType = 'Weekend';
                break;

            default:

                dayType = 'Invalid Day';
        }

        console.log('Day:', day);

        console.log('Day Type:', dayType);
    }


    // Exercise 8 - Strict equality validation

    console.log('==============================');
    console.log('STRICT EQUALITY VALIDATION');
    console.log('==============================');

    let responseStatus = '200';

    console.log('Original Status:', responseStatus);

    console.log('Original Data Type:', typeof responseStatus);

    switch (responseStatus) {

        case 200:
            console.log('Numeric Status Matched');
            break;

        default:
            console.log('Numeric Status Not Matched');
    }


    // Convert string to number

    responseStatus = Number(responseStatus);

    console.log('Converted Status:', responseStatus);

    console.log(
        'Converted Data Type:',
        typeof responseStatus
    );

    switch (responseStatus) {

        case 200:
            console.log('Numeric Status Matched');
            break;

        default:
            console.log('Numeric Status Not Matched');
    }


    // Exercise 9 - Fall-through behaviour

    console.log('==============================');
    console.log('FALL-THROUGH VALIDATION');
    console.log('==============================');

    const selectedRole = 'Admin';

    let executedCases = 0;

    console.log('===== WITHOUT BREAK =====');

    switch (selectedRole) {

        case 'Admin':

            console.log('Admin Case Executed');

            executedCases++;

        case 'HR Manager':

            console.log('HR Manager Case Executed');

            executedCases++;

        case 'Employee':

            console.log('Employee Case Executed');

            executedCases++;

            break;

        default:

            console.log('Default Case Executed');

            executedCases++;
    }

    console.log('Total Executed Cases:', executedCases);


    // Correct implementation using break

    console.log('===== WITH BREAK =====');

    executedCases = 0;

    switch (selectedRole) {

        case 'Admin':

            console.log('Admin Case Executed');

            executedCases++;

            break;

        case 'HR Manager':

            console.log('HR Manager Case Executed');

            executedCases++;

            break;

        case 'Employee':

            console.log('Employee Case Executed');

            executedCases++;

            break;

        default:

            console.log('Default Case Executed');

            executedCases++;
    }

    console.log('Total Executed Cases:', executedCases);


    // Exercise 10 - Test execution summary

    console.log('==============================');
    console.log('TEST EXECUTION SUMMARY');
    console.log('==============================');

    const testResults = [

        { id: 'TC_001', status: 'Passed' },

        { id: 'TC_002', status: 'Passed' },

        { id: 'TC_003', status: 'Failed' },

        { id: 'TC_004', status: 'Passed' },

        { id: 'TC_005', status: 'Skipped' },

        { id: 'TC_006', status: 'Failed' },

        { id: 'TC_007', status: 'Passed' },

        { id: 'TC_008', status: 'Timed Out' },

        { id: 'TC_009', status: 'Passed' },

        { id: 'TC_010', status: 'Unknown' }

    ];


    let passedTests = 0;

    let failedTests = 0;

    let skippedTests = 0;

    let timedOutTests = 0;

    let invalidStatuses = 0;


    for (const result of testResults) {

        switch (result.status) {

            case 'Passed':
                passedTests++;
                break;

            case 'Failed':
                failedTests++;
                break;

            case 'Skipped':
                skippedTests++;
                break;

            case 'Timed Out':
                timedOutTests++;
                break;

            default:
                invalidStatuses++;
        }

        console.log(
            'Test Case:',
            result.id,
            '-',
            result.status
        );
    }


    const totalTests = testResults.length;

    const passRate =
        passedTests / totalTests * 100;


    const countedTests =
        passedTests +
        failedTests +
        skippedTests +
        timedOutTests +
        invalidStatuses;


    console.log('==============================');
    console.log('FINAL SWITCH VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Tests:', totalTests);

    console.log('Passed Tests:', passedTests);

    console.log('Failed Tests:', failedTests);

    console.log('Skipped Tests:', skippedTests);

    console.log('Timed Out Tests:', timedOutTests);

    console.log('Invalid Statuses:', invalidStatuses);

    console.log('Total Counted Tests:', countedTests);

    console.log('Overall Pass Rate:', passRate + '%');

    console.log(
        'Count Validation:',
        countedTests === totalTests
    );


    console.log('==============================');
    console.log('Switch Statement Exercise Completed');
    console.log('==============================');
}



// LESSON 24.6 - Truthy and Falsy Conditions

{
    console.log('==============================');
    console.log('LESSON 24.6 - TRUTHY AND FALSY');
    console.log('==============================');


    // Exercise 1 - Boolean conversion

    console.log('===== BOOLEAN CONVERSION =====');

    const values = [

        { name: 'Boolean true', value: true },

        { name: 'Boolean false', value: false },

        { name: 'Number zero', value: 0 },

        { name: 'Negative zero', value: -0 },

        { name: 'BigInt zero', value: 0n },

        { name: 'Positive number', value: 10 },

        { name: 'Negative number', value: -10 },

        { name: 'Empty string', value: '' },

        { name: 'Non-empty string', value: 'Hello' },

        { name: 'String false', value: 'false' },

        { name: 'String zero', value: '0' },

        { name: 'Whitespace string', value: ' ' },

        { name: 'Null', value: null },

        { name: 'Undefined', value: undefined },

        { name: 'NaN', value: NaN },

        { name: 'Empty array', value: [] },

        { name: 'Empty object', value: {} },

        { name: 'Infinity', value: Infinity }

    ];


    let truthyCount = 0;

    let falsyCount = 0;


    for (const item of values) {

        let result;

        if (item.value) {

            result = 'Truthy';

            truthyCount++;

        } else {

            result = 'Falsy';

            falsyCount++;

        }


        console.log('Value Name:', item.name);

        console.log('Original Value:', item.value);

        console.log('Data Type:', typeof item.value);

        console.log('Boolean Result:', Boolean(item.value));

        console.log('Classification:', result);

        console.log('------------------------------');
    }


    console.log('Total Values:', values.length);

    console.log('Truthy Values:', truthyCount);

    console.log('Falsy Values:', falsyCount);


    // Exercise 2 - Mandatory field validation

    console.log('==============================');
    console.log('MANDATORY FIELD VALIDATION');
    console.log('==============================');

    const employeeNames = [

        'Robert James',

        '',

        '   ',

        'Sarah Wilson'

    ];


    for (const name of employeeNames) {

        console.log('Employee Name:', JSON.stringify(name));


        if (name) {

            console.log('Basic Validation: Accepted');

        } else {

            console.log('Basic Validation: Rejected');

        }


        if (name.trim()) {

            console.log('Trimmed Validation: Accepted');

        } else {

            console.log('Trimmed Validation: Rejected');

        }

        console.log('------------------------------');
    }


    // Exercise 3 - Employee active status

    console.log('==============================');
    console.log('EMPLOYEE STATUS VALIDATION');
    console.log('==============================');

    const employeeStatuses = [

        true,

        false,

        'true',

        'false',

        1,

        0

    ];


    for (const status of employeeStatuses) {

        console.log('Original Status:', status);

        console.log('Data Type:', typeof status);


        if (status) {

            console.log('Basic Validation: Active');

        } else {

            console.log('Basic Validation: Inactive');

        }


        if (status === true) {

            console.log('Strict Validation: Active');

        } else if (status === false) {

            console.log('Strict Validation: Inactive');

        } else {

            console.log('Strict Validation: Invalid Data Type');

        }

        console.log('------------------------------');
    }


    // Exercise 4 - Leave balance validation

    console.log('==============================');
    console.log('LEAVE BALANCE VALIDATION');
    console.log('==============================');

    const leaveBalances = [

        12,

        5,

        0,

        null,

        undefined

    ];


    for (const balance of leaveBalances) {

        const usingOR = balance || 12;

        const usingNullish = balance ?? 12;


        console.log('Original Balance:', balance);

        console.log('Using Logical OR:', usingOR);

        console.log('Using Nullish Coalescing:', usingNullish);


        if (balance === null || balance === undefined) {

            console.log('Balance Status: Missing');

        } else if (balance === 0) {

            console.log('Balance Status: Exhausted');

        } else {

            console.log('Balance Status: Available');

        }

        console.log('------------------------------');
    }


    // Exercise 5 - Empty array validation

    console.log('==============================');
    console.log('SEARCH RESULT VALIDATION');
    console.log('==============================');

    const searchResults = [

        ['Employee 1', 'Employee 2'],

        [],

        null,

        undefined

    ];


    for (const results of searchResults) {

        console.log('Search Results:', results);

        console.log('Boolean Result:', Boolean(results));


        if (Array.isArray(results) && results.length > 0) {

            console.log('Search Status: Results Found');

            console.log('Result Count:', results.length);

        } else if (Array.isArray(results)) {

            console.log('Search Status: No Results Found');

            console.log('Result Count:', results.length);

        } else {

            console.log('Search Status: Results Unavailable');

        }

        console.log('------------------------------');
    }


    // Exercise 6 - Empty object validation

    console.log('==============================');
    console.log('API RESPONSE DATA VALIDATION');
    console.log('==============================');

    const responseData = [

        {
            id: 'EMP001',
            name: 'Robert James'
        },

        {},

        null,

        undefined

    ];


    for (const data of responseData) {

        console.log('Response Data:', data);

        console.log('Boolean Result:', Boolean(data));


        if (
            data !== null &&
            typeof data === 'object' &&
            !Array.isArray(data)
        ) {

            if (Object.keys(data).length > 0) {

                console.log('Data Status: Object Contains Data');

            } else {

                console.log('Data Status: Empty Object');

            }

        } else {

            console.log('Data Status: Data Unavailable');

        }


        console.log('------------------------------');
    }


    // Exercise 7 - Optional employee details

    console.log('==============================');
    console.log('OPTIONAL EMPLOYEE DETAILS');
    console.log('==============================');

    const employeeProfiles = [

        {
            name: 'Robert James',
            department: {
                name: 'Development'
            }
        },

        {
            name: 'Sarah Wilson',
            department: null
        },

        {
            name: 'David Smith'
        },

        null

    ];


    for (const employee of employeeProfiles) {

        const name =
            employee?.name ?? 'Employee Not Found';

        const department =
            employee?.department?.name ?? 'Unassigned';


        console.log('Employee Name:', name);

        console.log('Department:', department);


        if (employee) {

            console.log('Employee Record: Available');

        } else {

            console.log('Employee Record: Unavailable');

        }

        console.log('------------------------------');
    }


    // Exercise 8 - Numeric field validation

    console.log('==============================');
    console.log('NUMERIC INPUT VALIDATION');
    console.log('==============================');

    const numericInputs = [

        '50000',

        '0',

        'abc',

        '',

        '   ',

        '-100',

        'Infinity'

    ];


    for (const input of numericInputs) {

        const numericValue = Number(input);


        console.log('Original Input:', JSON.stringify(input));

        console.log('Converted Value:', numericValue);

        console.log('Boolean Result:', Boolean(numericValue));


        if (input.trim() === '') {

            console.log('Validation: Input Required');

        } else if (Number.isNaN(numericValue)) {

            console.log('Validation: Invalid Number');

        } else if (!Number.isFinite(numericValue)) {

            console.log('Validation: Number Must Be Finite');

        } else if (numericValue < 0) {

            console.log('Validation: Negative Number Not Allowed');

        } else {

            console.log('Validation: Valid Number');

        }

        console.log('------------------------------');
    }


    // Exercise 9 - Automation configuration

    console.log('==============================');
    console.log('AUTOMATION CONFIGURATION');
    console.log('==============================');

    const config = {

        retries: 0,

        headless: false,

        baseURL: '',

        timeout: null

    };


    console.log('Original Configuration:', config);


    const incorrectConfig = {

        retries: config.retries || 3,

        headless: config.headless || true,

        baseURL: config.baseURL || 'https://practice.test',

        timeout: config.timeout || 30000

    };


    const correctConfig = {

        retries: config.retries ?? 3,

        headless: config.headless ?? true,

        baseURL: config.baseURL ?? 'https://practice.test',

        timeout: config.timeout ?? 30000

    };


    console.log('Using Logical OR:', incorrectConfig);

    console.log('Using Nullish Coalescing:', correctConfig);


    console.log(
        'Zero Retries Preserved:',
        correctConfig.retries === 0
    );


    console.log(
        'Headless False Preserved:',
        correctConfig.headless === false
    );


    console.log(
        'Empty Base URL Preserved:',
        correctConfig.baseURL === ''
    );


    console.log(
        'Default Timeout Applied:',
        correctConfig.timeout === 30000
    );


    // Exercise 10 - Combined validation

    console.log('==============================');
    console.log('COMBINED BOOLEAN VALIDATION');
    console.log('==============================');

    const testScenarios = [

        { id: 'BOOL_001', value: false, expected: false },

        { id: 'BOOL_002', value: 0, expected: false },

        { id: 'BOOL_003', value: '', expected: false },

        { id: 'BOOL_004', value: null, expected: false },

        { id: 'BOOL_005', value: undefined, expected: false },

        { id: 'BOOL_006', value: NaN, expected: false },

        { id: 'BOOL_007', value: 'false', expected: true },

        { id: 'BOOL_008', value: '0', expected: true },

        { id: 'BOOL_009', value: [], expected: true },

        { id: 'BOOL_010', value: {}, expected: true },

        { id: 'BOOL_011', value: 1, expected: true },

        { id: 'BOOL_012', value: true, expected: true }

    ];


    let passedScenarios = 0;

    let failedScenarios = 0;


    for (const scenario of testScenarios) {

        const actual = Boolean(scenario.value);


        console.log('Scenario ID:', scenario.id);

        console.log('Input Value:', scenario.value);

        console.log('Expected Result:', scenario.expected);

        console.log('Actual Result:', actual);


        if (actual === scenario.expected) {

            passedScenarios++;

            console.log('Scenario Result: PASS');

        } else {

            failedScenarios++;

            console.log('Scenario Result: FAIL');

        }


        console.log('------------------------------');
    }


    // Final execution summary

    const totalScenarios = testScenarios.length;

    const passPercentage =
        passedScenarios / totalScenarios * 100;


    console.log('==============================');
    console.log('TRUTHY AND FALSY SUMMARY');
    console.log('==============================');

    console.log('Total Values Classified:', values.length);

    console.log('Truthy Values:', truthyCount);

    console.log('Falsy Values:', falsyCount);

    console.log('Total Validation Scenarios:', totalScenarios);

    console.log('Passed Scenarios:', passedScenarios);

    console.log('Failed Scenarios:', failedScenarios);

    console.log('Pass Percentage:', passPercentage + '%');

    console.log(
        'Count Validation:',
        passedScenarios + failedScenarios === totalScenarios
    );


    console.log('==============================');
    console.log('Truthy and Falsy Exercise Completed');
    console.log('==============================');
}
