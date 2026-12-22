
// LESSON 25.1 - JavaScript for Loop

{
    console.log('==============================');
    console.log('LESSON 25.1 - FOR LOOP');
    console.log('==============================');


    // Exercise 1 - Basic for loop

    console.log('===== BASIC FOR LOOP =====');

    for (let i = 1; i <= 10; i++) {

        console.log('Current Number:', i);

    }


    // Exercise 2 - Reverse loop

    console.log('==============================');
    console.log('REVERSE COUNTDOWN');
    console.log('==============================');

    for (let i = 10; i >= 1; i--) {

        console.log('Countdown:', i);

    }

    console.log('Countdown Completed');


    // Exercise 3 - Even numbers

    console.log('==============================');
    console.log('EVEN NUMBERS');
    console.log('==============================');

    for (let i = 2; i <= 20; i += 2) {

        console.log('Even Number:', i);

    }


    // Exercise 4 - Odd numbers

    console.log('==============================');
    console.log('ODD NUMBERS');
    console.log('==============================');

    for (let i = 1; i <= 20; i += 2) {

        console.log('Odd Number:', i);

    }


    // Exercise 5 - Sum of numbers

    console.log('==============================');
    console.log('SUM OF NUMBERS');
    console.log('==============================');

    let total = 0;

    for (let i = 1; i <= 10; i++) {

        total += i;

        console.log(
            'Current Number:', i,
            '| Running Total:', total
        );

    }

    console.log('Final Total:', total);

    console.log('Expected Total:', 55);

    console.log('Validation:', total === 55);


    // Exercise 6 - Multiplication table

    console.log('==============================');
    console.log('MULTIPLICATION TABLE');
    console.log('==============================');

    const tableNumber = 5;

    for (let i = 1; i <= 10; i++) {

        const result = tableNumber * i;

        console.log(
            tableNumber + ' x ' + i + ' = ' + result
        );

    }


    // Exercise 7 - Employee departments

    console.log('==============================');
    console.log('EMPLOYEE DEPARTMENTS');
    console.log('==============================');

    const departments = [

        'Human Resources',

        'Quality Assurance',

        'Development',

        'Finance',

        'Information Technology'

    ];


    for (let i = 0; i < departments.length; i++) {

        console.log('Array Index:', i);

        console.log('Department Number:', i + 1);

        console.log('Department Name:', departments[i]);

        console.log('------------------------------');

    }

    console.log('Total Departments:', departments.length);


    // Exercise 8 - Test execution results

    console.log('==============================');
    console.log('TEST EXECUTION RESULTS');
    console.log('==============================');

    const testResults = [

        'Passed',

        'Failed',

        'Passed',

        'Passed',

        'Skipped',

        'Failed',

        'Passed',

        'Passed',

        'Passed',

        'Passed'

    ];


    let passedTests = 0;

    let failedTests = 0;

    let skippedTests = 0;


    for (let i = 0; i < testResults.length; i++) {

        const status = testResults[i];

        const testId =

            'TC_' + String(i + 1).padStart(3, '0');


        if (status === 'Passed') {

            passedTests++;

        } else if (status === 'Failed') {

            failedTests++;

        } else if (status === 'Skipped') {

            skippedTests++;

        } else {

            throw new Error('Unknown test status');

        }


        console.log('Test ID:', testId);

        console.log('Test Status:', status);

    }


    const totalTests = testResults.length;

    const passRate = passedTests / totalTests * 100;


    console.log('Total Tests:', totalTests);

    console.log('Passed Tests:', passedTests);

    console.log('Failed Tests:', failedTests);

    console.log('Skipped Tests:', skippedTests);

    console.log('Pass Rate:', passRate + '%');

    console.log(

        'Count Validation:',

        passedTests + failedTests + skippedTests === totalTests

    );


    // Exercise 9 - Employee salary calculations

    console.log('==============================');
    console.log('EMPLOYEE SALARY CALCULATIONS');
    console.log('==============================');

    const employees = [

        {
            id: 'EMP001',
            name: 'Robert James',
            salary: 50000,
            increment: 10,
            active: true
        },

        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            salary: 40000,
            increment: 5,
            active: true
        },

        {
            id: 'EMP003',
            name: 'David Smith',
            salary: 45000,
            increment: 15,
            active: false
        },

        {
            id: 'EMP004',
            name: 'James Martin',
            salary: 60000,
            increment: 10,
            active: true
        },

        {
            id: 'EMP005',
            name: 'Emily Brown',
            salary: 35000,
            increment: 0,
            active: true
        }

    ];


    let originalPayroll = 0;

    let revisedPayroll = 0;

    let totalIncrement = 0;

    let activeEmployees = 0;

    let inactiveEmployees = 0;


    for (let i = 0; i < employees.length; i++) {

        const employee = employees[i];

        let incrementAmount = 0;

        let revisedSalary = employee.salary;


        if (employee.active) {

            activeEmployees++;

            incrementAmount =

                employee.salary * employee.increment / 100;

            revisedSalary += incrementAmount;

        } else {

            inactiveEmployees++;

        }


        originalPayroll += employee.salary;

        revisedPayroll += revisedSalary;

        totalIncrement += incrementAmount;


        console.log('Employee ID:', employee.id);

        console.log('Employee Name:', employee.name);

        console.log('Active:', employee.active);

        console.log('Original Salary:', employee.salary);

        console.log('Increment Amount:', incrementAmount);

        console.log('Revised Salary:', revisedSalary);

        console.log('------------------------------');

    }


    console.log('Total Employees:', employees.length);

    console.log('Active Employees:', activeEmployees);

    console.log('Inactive Employees:', inactiveEmployees);

    console.log('Original Payroll:', originalPayroll);

    console.log('Total Increment:', totalIncrement);

    console.log('Revised Payroll:', revisedPayroll);

    console.log(

        'Payroll Validation:',

        originalPayroll + totalIncrement === revisedPayroll

    );


    // Exercise 10 - Pagination

    console.log('==============================');
    console.log('PAGINATION VALIDATION');
    console.log('==============================');

    const totalRecords = 47;

    const recordsPerPage = 10;

    const totalPages = Math.ceil(

        totalRecords / recordsPerPage

    );


    let processedRecords = 0;


    for (let page = 1; page <= totalPages; page++) {

        const startRecord =

            (page - 1) * recordsPerPage + 1;


        const endRecord = Math.min(

            page * recordsPerPage,

            totalRecords

        );


        const currentPageRecords =

            endRecord - startRecord + 1;


        processedRecords += currentPageRecords;


        console.log('Page Number:', page);

        console.log('Starting Record:', startRecord);

        console.log('Ending Record:', endRecord);

        console.log('Records On Page:', currentPageRecords);

        console.log('------------------------------');

    }


    console.log('Total Records:', totalRecords);

    console.log('Records Per Page:', recordsPerPage);

    console.log('Total Pages:', totalPages);

    console.log('Processed Records:', processedRecords);

    console.log(

        'Pagination Validation:',

        processedRecords === totalRecords

    );


    // Exercise 11 - Off-by-one error

    console.log('==============================');
    console.log('ARRAY BOUNDARY VALIDATION');
    console.log('==============================');

    const browserNames = [

        'Chromium',

        'Firefox',

        'WebKit'

    ];


    let incorrectIterations = 0;

    let correctIterations = 0;


    console.log('===== INCORRECT CONDITION =====');


    // Intentional off-by-one mistake

    for (let i = 0; i <= browserNames.length; i++) {

        console.log('Index:', i);

        console.log('Browser:', browserNames[i]);

        incorrectIterations++;

    }


    console.log('===== CORRECT CONDITION =====');


    for (let i = 0; i < browserNames.length; i++) {

        console.log('Index:', i);

        console.log('Browser:', browserNames[i]);

        correctIterations++;

    }


    console.log(

        'Incorrect Loop Iterations:',

        incorrectIterations

    );


    console.log(

        'Correct Loop Iterations:',

        correctIterations

    );


    console.log(

        'Array Boundary Validation:',

        correctIterations === browserNames.length

    );


    // Exercise 12 - Combined validation

    console.log('==============================');
    console.log('COMBINED LOOP VALIDATION');
    console.log('==============================');

    const validationScenarios = [

        {
            id: 'LOOP_001',
            start: 1,
            end: 5,
            step: 1,
            expected: [1, 2, 3, 4, 5]
        },

        {
            id: 'LOOP_002',
            start: 0,
            end: 4,
            step: 1,
            expected: [0, 1, 2, 3, 4]
        },

        {
            id: 'LOOP_003',
            start: 2,
            end: 10,
            step: 2,
            expected: [2, 4, 6, 8, 10]
        },

        {
            id: 'LOOP_004',
            start: 1,
            end: 9,
            step: 2,
            expected: [1, 3, 5, 7, 9]
        },

        {
            id: 'LOOP_005',
            start: 5,
            end: 5,
            step: 1,
            expected: [5]
        },

        {
            id: 'LOOP_006',
            start: 10,
            end: 5,
            step: 1,
            expected: []
        }

    ];


    let passedScenarios = 0;

    let failedScenarios = 0;

    let totalIterations = 0;


    for (let i = 0; i < validationScenarios.length; i++) {

        const scenario = validationScenarios[i];

        const actual = [];


        // Execute the scenario loop

        for (
            let counter = scenario.start;
            counter <= scenario.end;
            counter += scenario.step
        ) {

            actual.push(counter);

            totalIterations++;

        }


        const matched =

            JSON.stringify(actual) ===

            JSON.stringify(scenario.expected);


        if (matched) {

            passedScenarios++;

        } else {

            failedScenarios++;

        }


        console.log('Scenario ID:', scenario.id);

        console.log('Starting Value:', scenario.start);

        console.log('Ending Value:', scenario.end);

        console.log('Increment:', scenario.step);

        console.log('Expected Values:', scenario.expected);

        console.log('Actual Values:', actual);

        console.log('Iterations:', actual.length);

        console.log('Result:', matched ? 'PASS' : 'FAIL');

        console.log('------------------------------');

    }


    const scenarioPassRate =

        passedScenarios / validationScenarios.length * 100;


    // Final execution summary

    console.log('==============================');
    console.log('FOR LOOP VALIDATION SUMMARY');
    console.log('==============================');

    console.log(

        'Total Scenarios:',

        validationScenarios.length

    );

    console.log('Passed Scenarios:', passedScenarios);

    console.log('Failed Scenarios:', failedScenarios);

    console.log('Total Scenario Iterations:', totalIterations);

    console.log('Scenario Pass Rate:', scenarioPassRate + '%');

    console.log('Sum Validation:', total === 55);

    console.log('Payroll Validation:', revisedPayroll === 243000);

    console.log('Pagination Validation:', processedRecords === 47);

    console.log('Array Boundary Validation:', correctIterations === 3);


    console.log('==============================');
    console.log('For Loop Exercise Completed');
    console.log('==============================');
}



// LESSON 25.2 - JavaScript while Loop

{
    console.log('==============================');
    console.log('LESSON 25.2 - WHILE LOOP');
    console.log('==============================');


    // Exercise 1 - Basic while loop

    console.log('===== BASIC WHILE LOOP =====');

    let number = 1;

    while (number <= 10) {

        console.log('Current Number:', number);

        number++;

    }


    // Exercise 2 - Reverse countdown

    console.log('==============================');
    console.log('REVERSE COUNTDOWN');
    console.log('==============================');

    let countdown = 10;

    while (countdown >= 1) {

        console.log('Countdown:', countdown);

        countdown--;

    }

    console.log('Countdown Completed');


    // Exercise 3 - Even numbers

    console.log('==============================');
    console.log('EVEN NUMBERS');
    console.log('==============================');

    let evenNumber = 2;

    while (evenNumber <= 20) {

        console.log('Even Number:', evenNumber);

        evenNumber += 2;

    }


    // Exercise 4 - Sum of numbers

    console.log('==============================');
    console.log('SUM OF NUMBERS');
    console.log('==============================');

    let currentNumber = 1;

    let total = 0;

    while (currentNumber <= 10) {

        total += currentNumber;

        console.log(
            'Current Number:', currentNumber,
            '| Running Total:', total
        );

        currentNumber++;

    }

    console.log('Final Total:', total);

    console.log('Sum Validation:', total === 55);


    // Exercise 5 - Employee record traversal

    console.log('==============================');
    console.log('EMPLOYEE RECORD VALIDATION');
    console.log('==============================');

    const employees = [

        {
            id: 'EMP001',
            name: 'Robert James',
            active: true
        },

        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            active: true
        },

        {
            id: 'EMP003',
            name: 'David Smith',
            active: false
        },

        {
            id: 'EMP004',
            name: 'James Martin',
            active: true
        },

        {
            id: 'EMP005',
            name: 'Emily Brown',
            active: false
        }

    ];


    let employeeIndex = 0;

    let activeEmployees = 0;

    let inactiveEmployees = 0;


    while (employeeIndex < employees.length) {

        const employee = employees[employeeIndex];

        console.log('Employee ID:', employee.id);

        console.log('Employee Name:', employee.name);

        if (employee.active) {

            activeEmployees++;

            console.log('Employee Status: Active');

        } else {

            inactiveEmployees++;

            console.log('Employee Status: Inactive');

        }

        employeeIndex++;

        console.log('------------------------------');

    }


    console.log('Total Employees:', employees.length);

    console.log('Processed Employees:', employeeIndex);

    console.log('Active Employees:', activeEmployees);

    console.log('Inactive Employees:', inactiveEmployees);

    console.log(
        'Employee Count Validation:',
        activeEmployees + inactiveEmployees === employees.length
    );


    // Exercise 6 - Login retry simulation

    console.log('==============================');
    console.log('LOGIN RETRY SIMULATION');
    console.log('==============================');

    const loginResponses = [

        'Failed',

        'Failed',

        'Success'

    ];


    const maxRetries = 3;

    let loginAttempts = 0;

    let loginSuccessful = false;


    while (
        !loginSuccessful &&
        loginAttempts < maxRetries
    ) {

        const response = loginResponses[loginAttempts];

        loginAttempts++;

        console.log('Login Attempt:', loginAttempts);

        console.log('Login Response:', response);


        if (response === 'Success') {

            loginSuccessful = true;

        }

    }


    console.log('Total Login Attempts:', loginAttempts);

    console.log('Login Successful:', loginSuccessful);

    console.log(
        'Retry Limit Respected:',
        loginAttempts <= maxRetries
    );


    // Simulate retry exhaustion

    console.log('===== RETRY EXHAUSTION =====');

    let failedAttempts = 0;

    let retryLoginSuccess = false;


    while (
        !retryLoginSuccess &&
        failedAttempts < maxRetries
    ) {

        failedAttempts++;

        const response = 'Failed';

        console.log(
            'Attempt:', failedAttempts,
            '| Response:', response
        );

        if (response === 'Success') {

            retryLoginSuccess = true;

        }

    }


    console.log('Failed Attempts:', failedAttempts);

    console.log('Login Successful:', retryLoginSuccess);

    console.log(
        'Maximum Attempts Reached:',
        failedAttempts === maxRetries
    );


    // Exercise 7 - Dynamic pagination

    console.log('==============================');
    console.log('DYNAMIC PAGINATION');
    console.log('==============================');

    const pageResponses = [

        { records: 10, hasNextPage: true },

        { records: 10, hasNextPage: true },

        { records: 10, hasNextPage: true },

        { records: 10, hasNextPage: true },

        { records: 7, hasNextPage: false }

    ];


    let pageIndex = 0;

    let hasNextPage = true;

    let processedRecords = 0;


    while (
        hasNextPage &&
        pageIndex < pageResponses.length
    ) {

        const currentPage = pageResponses[pageIndex];

        processedRecords += currentPage.records;

        console.log('Page Number:', pageIndex + 1);

        console.log('Records:', currentPage.records);

        console.log(
            'Next Page Available:',
            currentPage.hasNextPage
        );

        hasNextPage = currentPage.hasNextPage;

        pageIndex++;

        console.log('------------------------------');

    }


    console.log('Total Pages Processed:', pageIndex);

    console.log('Total Records Processed:', processedRecords);

    console.log('Next Page Available:', hasNextPage);

    console.log(
        'Pagination Validation:',
        pageIndex === 5 &&
        processedRecords === 47 &&
        hasNextPage === false
    );


    // Exercise 8 - Application status monitoring

    console.log('==============================');
    console.log('APPLICATION STATUS MONITORING');
    console.log('==============================');

    const applicationResponses = [

        'Pending',

        'Processing',

        'Processing',

        'Completed'

    ];


    let applicationStatus = 'Pending';

    let statusChecks = 0;

    const maximumChecks = 5;


    while (
        applicationStatus !== 'Completed' &&
        statusChecks < maximumChecks &&
        statusChecks < applicationResponses.length
    ) {

        applicationStatus =
            applicationResponses[statusChecks];

        statusChecks++;

        console.log('Status Check:', statusChecks);

        console.log('Application Status:', applicationStatus);

    }


    console.log('Total Status Checks:', statusChecks);

    console.log('Final Application Status:', applicationStatus);

    console.log(
        'Status Monitoring Validation:',
        applicationStatus === 'Completed' &&
        statusChecks === 4
    );


    // Exercise 9 - Leave balance deduction

    console.log('==============================');
    console.log('LEAVE BALANCE DEDUCTION');
    console.log('==============================');

    const initialBalance = 12;

    let leaveBalance = initialBalance;

    const requestedDays = 3;

    let approvedRequests = 0;

    let totalDaysDeducted = 0;


    while (leaveBalance >= requestedDays) {

        console.log('Previous Balance:', leaveBalance);

        leaveBalance -= requestedDays;

        totalDaysDeducted += requestedDays;

        approvedRequests++;

        console.log('Request Status: Approved');

        console.log('Requested Days:', requestedDays);

        console.log('Remaining Balance:', leaveBalance);

        console.log('------------------------------');

    }


    console.log('Initial Balance:', initialBalance);

    console.log('Approved Requests:', approvedRequests);

    console.log('Total Days Deducted:', totalDaysDeducted);

    console.log('Final Leave Balance:', leaveBalance);

    console.log(
        'Leave Balance Validation:',
        initialBalance - totalDaysDeducted === leaveBalance
    );

    console.log(
        'Additional Leave Available:',
        leaveBalance >= requestedDays
    );


    // Exercise 10 - Initially false condition

    console.log('==============================');
    console.log('ZERO ITERATION VALIDATION');
    console.log('==============================');

    let zeroCounter = 10;

    let zeroIterations = 0;


    while (zeroCounter < 5) {

        zeroIterations++;

        zeroCounter++;

    }


    console.log('Starting Counter:', zeroCounter);

    console.log('Condition Result:', zeroCounter < 5);

    console.log('Executed Iterations:', zeroIterations);

    console.log(
        'Zero Iteration Validation:',
        zeroIterations === 0
    );


    // Exercise 11 - Infinite loop prevention

    console.log('==============================');
    console.log('INFINITE LOOP PREVENTION');
    console.log('==============================');

    let taskCompleted = false;

    let safetyCounter = 0;

    const maximumIterations = 5;


    // The simulated task never completes.
    // The safety counter prevents endless execution.

    while (
        !taskCompleted &&
        safetyCounter < maximumIterations
    ) {

        safetyCounter++;

        console.log('Checking Task:', safetyCounter);

        console.log('Task Completed:', taskCompleted);

    }


    console.log('Final Task Status:', taskCompleted);

    console.log('Total Iterations:', safetyCounter);

    console.log(
        'Safety Limit Reached:',
        safetyCounter === maximumIterations
    );

    console.log('Infinite Loop Prevention: Successful');


    // Exercise 12 - Combined validation

    console.log('==============================');
    console.log('COMBINED WHILE LOOP VALIDATION');
    console.log('==============================');

    const scenarios = [

        {
            id: 'WHL_001',
            start: 1,
            end: 5,
            step: 1,
            expected: [1, 2, 3, 4, 5]
        },

        {
            id: 'WHL_002',
            start: 0,
            end: 4,
            step: 1,
            expected: [0, 1, 2, 3, 4]
        },

        {
            id: 'WHL_003',
            start: 2,
            end: 10,
            step: 2,
            expected: [2, 4, 6, 8, 10]
        },

        {
            id: 'WHL_004',
            start: 1,
            end: 9,
            step: 2,
            expected: [1, 3, 5, 7, 9]
        },

        {
            id: 'WHL_005',
            start: 5,
            end: 5,
            step: 1,
            expected: [5]
        },

        {
            id: 'WHL_006',
            start: 10,
            end: 5,
            step: 1,
            expected: []
        }

    ];


    let scenarioIndex = 0;

    let passedScenarios = 0;

    let failedScenarios = 0;

    let totalIterations = 0;


    while (scenarioIndex < scenarios.length) {

        const scenario = scenarios[scenarioIndex];

        const actual = [];

        let counter = scenario.start;


        while (counter <= scenario.end) {

            actual.push(counter);

            totalIterations++;

            counter += scenario.step;

        }


        const matched =

            JSON.stringify(actual) ===

            JSON.stringify(scenario.expected);


        if (matched) {

            passedScenarios++;

        } else {

            failedScenarios++;

        }


        console.log('Scenario ID:', scenario.id);

        console.log('Expected Values:', scenario.expected);

        console.log('Actual Values:', actual);

        console.log('Iterations:', actual.length);

        console.log('Result:', matched ? 'PASS' : 'FAIL');

        console.log('------------------------------');

        scenarioIndex++;

    }


    const passRate =

        passedScenarios / scenarios.length * 100;


    // Final execution summary

    console.log('==============================');
    console.log('WHILE LOOP VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Passed Scenarios:', passedScenarios);

    console.log('Failed Scenarios:', failedScenarios);

    console.log('Total Scenario Iterations:', totalIterations);

    console.log('Scenario Pass Rate:', passRate + '%');

    console.log('Sum Validation:', total === 55);

    console.log(
        'Employee Validation:',
        activeEmployees === 3 &&
        inactiveEmployees === 2
    );

    console.log(
        'Login Retry Validation:',
        loginSuccessful === true &&
        loginAttempts === 3
    );

    console.log(
        'Retry Exhaustion Validation:',
        failedAttempts === 3 &&
        retryLoginSuccess === false
    );

    console.log(
        'Pagination Validation:',
        processedRecords === 47 &&
        pageIndex === 5 &&
        hasNextPage === false
    );

    console.log(
        'Status Monitoring Validation:',
        applicationStatus === 'Completed' &&
        statusChecks === 4
    );

    console.log(
        'Leave Balance Validation:',
        leaveBalance === 0 &&
        approvedRequests === 4 &&
        totalDaysDeducted === 12
    );

    console.log(
        'Zero Iteration Validation:',
        zeroIterations === 0
    );

    console.log(
        'Safety Counter Validation:',
        safetyCounter === 5
    );


    console.log('==============================');
    console.log('While Loop Exercise Completed');
    console.log('==============================');
}



// LESSON 25.3 - JavaScript do-while Loop

{
    console.log('==============================');
    console.log('LESSON 25.3 - DO-WHILE LOOP');
    console.log('==============================');


    // Exercise 1 - Basic do-while loop

    console.log('===== BASIC DO-WHILE LOOP =====');

    let number = 1;

    do {

        console.log('Current Number:', number);

        number++;

    } while (number <= 10);


    // Exercise 2 - Reverse countdown

    console.log('==============================');
    console.log('REVERSE COUNTDOWN');
    console.log('==============================');

    let countdown = 10;

    do {

        console.log('Countdown:', countdown);

        countdown--;

    } while (countdown >= 1);

    console.log('Countdown Completed');


    // Exercise 3 - Initially false condition

    console.log('==============================');
    console.log('GUARANTEED FIRST EXECUTION');
    console.log('==============================');

    let counter = 10;

    let guaranteedIterations = 0;

    console.log('Starting Counter:', counter);

    console.log('Initial Condition:', counter < 5);

    do {

        console.log('Executed Counter:', counter);

        guaranteedIterations++;

        counter++;

    } while (counter < 5);

    console.log('Executed Iterations:', guaranteedIterations);

    console.log('Final Counter:', counter);

    console.log(
        'Guaranteed Execution Validation:',
        guaranteedIterations === 1
    );


    // Exercise 4 - While versus do-while

    console.log('==============================');
    console.log('WHILE VS DO-WHILE');
    console.log('==============================');

    let whileCounter = 10;

    let whileIterations = 0;

    while (whileCounter < 5) {

        whileIterations++;

        whileCounter++;

    }


    let doWhileCounter = 10;

    let doWhileIterations = 0;

    do {

        doWhileIterations++;

        doWhileCounter++;

    } while (doWhileCounter < 5);


    console.log('While Loop Iterations:', whileIterations);

    console.log('Do-While Loop Iterations:', doWhileIterations);

    console.log(
        'Loop Comparison Validation:',
        whileIterations === 0 &&
        doWhileIterations === 1
    );


    // Exercise 5 - Sum of numbers

    console.log('==============================');
    console.log('SUM OF NUMBERS');
    console.log('==============================');

    let currentNumber = 1;

    let total = 0;

    do {

        total += currentNumber;

        console.log(
            'Current Number:', currentNumber,
            '| Running Total:', total
        );

        currentNumber++;

    } while (currentNumber <= 10);

    console.log('Final Total:', total);

    console.log('Sum Validation:', total === 55);


    // Exercise 6 - Login retry simulation

    console.log('==============================');
    console.log('LOGIN RETRY SIMULATION');
    console.log('==============================');

    const loginResponses = [
        'Failed',
        'Failed',
        'Success'
    ];

    const maximumAttempts = 3;

    let loginAttempts = 0;

    let loginSuccessful = false;

    do {

        const response = loginResponses[loginAttempts];

        loginAttempts++;

        console.log('Login Attempt:', loginAttempts);

        console.log('Login Response:', response);

        loginSuccessful = response === 'Success';

    } while (
        !loginSuccessful &&
        loginAttempts < maximumAttempts
    );

    console.log('Total Login Attempts:', loginAttempts);

    console.log('Login Successful:', loginSuccessful);

    console.log(
        'Retry Validation:',
        loginAttempts === 3 &&
        loginSuccessful === true
    );


    // Exercise 7 - Retry exhaustion

    console.log('==============================');
    console.log('RETRY EXHAUSTION');
    console.log('==============================');

    let failedAttempts = 0;

    let retrySuccess = false;

    do {

        failedAttempts++;

        const response = 'Failed';

        retrySuccess = response === 'Success';

        console.log(
            'Attempt:', failedAttempts,
            '| Response:', response
        );

    } while (
        !retrySuccess &&
        failedAttempts < maximumAttempts
    );

    console.log('Total Failed Attempts:', failedAttempts);

    console.log('Login Successful:', retrySuccess);

    console.log(
        'Maximum Attempts Reached:',
        failedAttempts === maximumAttempts
    );


    // Exercise 8 - Dynamic pagination

    console.log('==============================');
    console.log('DYNAMIC PAGINATION');
    console.log('==============================');

    const pages = [
        { records: 10, hasNext: true },
        { records: 10, hasNext: true },
        { records: 10, hasNext: true },
        { records: 10, hasNext: true },
        { records: 7, hasNext: false }
    ];

    let pageIndex = 0;

    let totalRecords = 0;

    let hasNextPage = false;

    // Guard against an empty pages array

    if (pages.length > 0) {

        do {

            const page = pages[pageIndex];

            totalRecords += page.records;

            hasNextPage = page.hasNext;

            console.log('Page Number:', pageIndex + 1);

            console.log('Records:', page.records);

            console.log('Next Page Available:', hasNextPage);

            pageIndex++;

            console.log('------------------------------');

        } while (
            hasNextPage &&
            pageIndex < pages.length
        );

    }

    console.log('Total Pages Processed:', pageIndex);

    console.log('Total Records Processed:', totalRecords);

    console.log(
        'Pagination Validation:',
        pageIndex === 5 &&
        totalRecords === 47 &&
        hasNextPage === false
    );


    // Additional single-page validation

    console.log('===== SINGLE PAGE VALIDATION =====');

    const singlePage = [
        { records: 5, hasNext: false }
    ];

    let singlePageIndex = 0;

    let singlePageRecords = 0;

    let singlePageHasNext = false;

    do {

        const page = singlePage[singlePageIndex];

        singlePageRecords += page.records;

        singlePageHasNext = page.hasNext;

        singlePageIndex++;

    } while (
        singlePageHasNext &&
        singlePageIndex < singlePage.length
    );

    console.log('Processed Pages:', singlePageIndex);

    console.log('Processed Records:', singlePageRecords);

    console.log(
        'Single Page Validation:',
        singlePageIndex === 1 &&
        singlePageRecords === 5
    );


    // Exercise 9 - Application status monitoring

    console.log('==============================');
    console.log('APPLICATION STATUS MONITORING');
    console.log('==============================');

    const statusResponses = [
        'Pending',
        'Processing',
        'Processing',
        'Completed'
    ];

    let applicationStatus = 'Unknown';

    let statusChecks = 0;

    const maximumChecks = 5;

    do {

        applicationStatus = statusResponses[statusChecks];

        statusChecks++;

        console.log('Status Check:', statusChecks);

        console.log('Application Status:', applicationStatus);

    } while (
        applicationStatus !== 'Completed' &&
        statusChecks < maximumChecks &&
        statusChecks < statusResponses.length
    );

    console.log('Total Status Checks:', statusChecks);

    console.log('Final Application Status:', applicationStatus);

    console.log(
        'Status Monitoring Validation:',
        applicationStatus === 'Completed' &&
        statusChecks === 4
    );


    // Exercise 10 - Employee record processing

    console.log('==============================');
    console.log('EMPLOYEE RECORD PROCESSING');
    console.log('==============================');

    const employees = [
        { id: 'EMP001', active: true },
        { id: 'EMP002', active: true },
        { id: 'EMP003', active: false },
        { id: 'EMP004', active: true },
        { id: 'EMP005', active: false }
    ];

    let employeeIndex = 0;

    let activeEmployees = 0;

    let inactiveEmployees = 0;

    if (employees.length > 0) {

        do {

            const employee = employees[employeeIndex];

            if (employee.active) {

                activeEmployees++;

            } else {

                inactiveEmployees++;

            }

            console.log('Employee ID:', employee.id);

            console.log('Active:', employee.active);

            employeeIndex++;

        } while (employeeIndex < employees.length);

    }

    console.log('Processed Employees:', employeeIndex);

    console.log('Active Employees:', activeEmployees);

    console.log('Inactive Employees:', inactiveEmployees);


    // Empty array protection

    console.log('===== EMPTY ARRAY PROTECTION =====');

    const emptyEmployees = [];

    let emptyIndex = 0;

    let emptyIterations = 0;

    if (emptyEmployees.length > 0) {

        do {

            console.log(emptyEmployees[emptyIndex]);

            emptyIndex++;

            emptyIterations++;

        } while (emptyIndex < emptyEmployees.length);

    } else {

        console.log('No Employees Found');

    }

    console.log('Executed Iterations:', emptyIterations);

    console.log(
        'Empty Array Protection:',
        emptyIterations === 0
    );


    // Exercise 11 - Leave balance validation

    console.log('==============================');
    console.log('LEAVE BALANCE VALIDATION');
    console.log('==============================');

    const initialBalance = 12;

    let leaveBalance = initialBalance;

    const requestedDays = 3;

    let approvedRequests = 0;

    let totalDaysDeducted = 0;

    // Validate balance before the first execution

    if (
        Number.isInteger(requestedDays) &&
        requestedDays > 0 &&
        leaveBalance >= requestedDays
    ) {

        do {

            console.log('Previous Balance:', leaveBalance);

            leaveBalance -= requestedDays;

            totalDaysDeducted += requestedDays;

            approvedRequests++;

            console.log('Request Status: Approved');

            console.log('Remaining Balance:', leaveBalance);

            console.log('------------------------------');

        } while (leaveBalance >= requestedDays);

    }

    console.log('Initial Balance:', initialBalance);

    console.log('Approved Requests:', approvedRequests);

    console.log('Total Days Deducted:', totalDaysDeducted);

    console.log('Final Leave Balance:', leaveBalance);


    // Protect exhausted leave balance

    console.log('===== ZERO BALANCE PROTECTION =====');

    let zeroBalance = 0;

    let zeroBalanceApprovals = 0;

    if (zeroBalance >= requestedDays) {

        do {

            zeroBalance -= requestedDays;

            zeroBalanceApprovals++;

        } while (zeroBalance >= requestedDays);

    } else {

        console.log('Request Rejected: Insufficient balance');

    }

    console.log('Remaining Balance:', zeroBalance);

    console.log('Approved Requests:', zeroBalanceApprovals);

    console.log(
        'Zero Balance Protection:',
        zeroBalance === 0 &&
        zeroBalanceApprovals === 0
    );


    // Exercise 12 - Combined do-while validation

    console.log('==============================');
    console.log('COMBINED DO-WHILE VALIDATION');
    console.log('==============================');

    const scenarios = [
        {
            id: 'DWH_001',
            start: 1,
            end: 5,
            step: 1,
            expected: [1, 2, 3, 4, 5]
        },
        {
            id: 'DWH_002',
            start: 0,
            end: 4,
            step: 1,
            expected: [0, 1, 2, 3, 4]
        },
        {
            id: 'DWH_003',
            start: 2,
            end: 10,
            step: 2,
            expected: [2, 4, 6, 8, 10]
        },
        {
            id: 'DWH_004',
            start: 1,
            end: 9,
            step: 2,
            expected: [1, 3, 5, 7, 9]
        },
        {
            id: 'DWH_005',
            start: 5,
            end: 5,
            step: 1,
            expected: [5]
        },
        {
            id: 'DWH_006',
            start: 10,
            end: 5,
            step: 1,
            expected: [10]
        },
        {
            id: 'DWH_007',
            start: 0,
            end: -1,
            step: 1,
            expected: [0]
        },
        {
            id: 'DWH_008',
            start: 10,
            end: 1,
            step: -2,
            expected: [10, 8, 6, 4, 2]
        }
    ];

    let passedScenarios = 0;

    let failedScenarios = 0;

    let totalIterations = 0;

    for (let i = 0; i < scenarios.length; i++) {

        const scenario = scenarios[i];

        const actual = [];

        let current = scenario.start;

        do {

            actual.push(current);

            totalIterations++;

            current += scenario.step;

        } while (
            scenario.step > 0
                ? current <= scenario.end
                : current >= scenario.end
        );

        const matched =
            JSON.stringify(actual) ===
            JSON.stringify(scenario.expected);

        if (matched) {

            passedScenarios++;

        } else {

            failedScenarios++;

        }

        console.log('Scenario ID:', scenario.id);

        console.log('Expected Values:', scenario.expected);

        console.log('Actual Values:', actual);

        console.log('Iterations:', actual.length);

        console.log('Result:', matched ? 'PASS' : 'FAIL');

        console.log('------------------------------');

    }


    // Final execution summary

    const passRate =
        passedScenarios / scenarios.length * 100;

    console.log('==============================');
    console.log('DO-WHILE LOOP VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Passed Scenarios:', passedScenarios);

    console.log('Failed Scenarios:', failedScenarios);

    console.log('Total Scenario Iterations:', totalIterations);

    console.log('Scenario Pass Rate:', passRate + '%');

    console.log(
        'Guaranteed Execution Validation:',
        guaranteedIterations === 1
    );

    console.log(
        'Loop Comparison Validation:',
        whileIterations === 0 &&
        doWhileIterations === 1
    );

    console.log('Sum Validation:', total === 55);

    console.log(
        'Login Retry Validation:',
        loginAttempts === 3 &&
        loginSuccessful === true
    );

    console.log(
        'Retry Exhaustion Validation:',
        failedAttempts === 3 &&
        retrySuccess === false
    );

    console.log(
        'Pagination Validation:',
        totalRecords === 47 &&
        pageIndex === 5 &&
        hasNextPage === false
    );

    console.log(
        'Single Page Validation:',
        singlePageIndex === 1 &&
        singlePageRecords === 5
    );

    console.log(
        'Status Monitoring Validation:',
        applicationStatus === 'Completed' &&
        statusChecks === 4
    );

    console.log(
        'Employee Validation:',
        employeeIndex === 5 &&
        activeEmployees === 3 &&
        inactiveEmployees === 2
    );

    console.log(
        'Empty Array Protection:',
        emptyIterations === 0
    );

    console.log(
        'Leave Balance Validation:',
        leaveBalance === 0 &&
        approvedRequests === 4 &&
        totalDaysDeducted === 12
    );

    console.log(
        'Zero Balance Protection:',
        zeroBalance === 0 &&
        zeroBalanceApprovals === 0
    );

    console.log('==============================');
    console.log('Do-While Loop Exercise Completed');
    console.log('==============================');
}



// LESSON 25.4 - JavaScript for...of Loop

{
    console.log('==============================');
    console.log('LESSON 25.4 - FOR OF LOOP');
    console.log('==============================');


    // Exercise 1 - Employee departments

    console.log('===== EMPLOYEE DEPARTMENTS =====');

    const departments = [

        'Human Resources',

        'Quality Assurance',

        'Development',

        'Finance',

        'Information Technology'

    ];

    let departmentCount = 0;

    for (const department of departments) {

        departmentCount++;

        console.log('Department Number:', departmentCount);

        console.log('Department Name:', department);

    }

    console.log('Total Departments:', departmentCount);


    // Exercise 2 - Numeric values

    console.log('==============================');
    console.log('NUMERIC ARRAY ITERATION');
    console.log('==============================');

    const numbers = [10, 20, 30, 40, 50];

    for (const number of numbers) {

        console.log('Current Number:', number);

        console.log('Double Value:', number * 2);

        console.log('Square Value:', number ** 2);

    }


    // Exercise 3 - Sum of numbers

    console.log('==============================');
    console.log('SUM OF NUMBERS');
    console.log('==============================');

    const values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    let total = 0;

    for (const value of values) {

        total += value;

        console.log(
            'Current Value:', value,
            '| Running Total:', total
        );

    }

    console.log('Final Total:', total);

    console.log('Sum Validation:', total === 55);


    // Exercise 4 - String iteration

    console.log('==============================');
    console.log('STRING ITERATION');
    console.log('==============================');

    const employeeCode = 'EMP001';

    let characterCount = 0;

    let letterCount = 0;

    let digitCount = 0;

    for (const character of employeeCode) {

        characterCount++;

        if (character >= '0' && character <= '9') {

            digitCount++;

            console.log(character, '- Digit');

        } else {

            letterCount++;

            console.log(character, '- Letter');

        }

    }

    console.log('Employee Code:', employeeCode);

    console.log('Total Characters:', characterCount);

    console.log('Letters:', letterCount);

    console.log('Digits:', digitCount);

    console.log(
        'Character Validation:',
        characterCount === 6 &&
        letterCount === 3 &&
        digitCount === 3
    );


    // Exercise 5 - Employee record iteration

    console.log('==============================');
    console.log('EMPLOYEE RECORD VALIDATION');
    console.log('==============================');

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
            department: 'Finance',
            salary: 60000,
            active: true
        },

        {
            id: 'EMP005',
            name: 'Emily Brown',
            department: null,
            salary: 35000,
            active: false
        }

    ];

    let activeEmployees = 0;

    let inactiveEmployees = 0;

    let unassignedDepartments = 0;

    for (const employee of employees) {

        const department =
            employee.department ?? 'Unassigned';

        console.log('Employee ID:', employee.id);

        console.log('Employee Name:', employee.name);

        console.log('Department:', department);

        console.log('Salary:', employee.salary);

        if (employee.active === true) {

            activeEmployees++;

            console.log('Employee Status: Active');

        } else {

            inactiveEmployees++;

            console.log('Employee Status: Inactive');

        }

        if (department === 'Unassigned') {

            unassignedDepartments++;

        }

        console.log('------------------------------');

    }

    console.log('Total Employees:', employees.length);

    console.log('Active Employees:', activeEmployees);

    console.log('Inactive Employees:', inactiveEmployees);

    console.log('Unassigned Departments:', unassignedDepartments);


    // Exercise 6 - Test execution results

    console.log('==============================');
    console.log('TEST EXECUTION RESULTS');
    console.log('==============================');

    const testResults = [

        { id: 'TC001', status: 'Passed' },

        { id: 'TC002', status: 'Failed' },

        { id: 'TC003', status: 'Passed' },

        { id: 'TC004', status: 'Skipped' },

        { id: 'TC005', status: 'Passed' },

        { id: 'TC006', status: 'Passed' },

        { id: 'TC007', status: 'Failed' },

        { id: 'TC008', status: 'Timed Out' },

        { id: 'TC009', status: 'Passed' },

        { id: 'TC010', status: 'Passed' }

    ];

    let passedTests = 0;

    let failedTests = 0;

    let skippedTests = 0;

    let timedOutTests = 0;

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

                throw new Error('Unknown test status');

        }

        console.log(
            'Test ID:', result.id,
            '| Status:', result.status
        );

    }

    const passRate =
        passedTests / testResults.length * 100;

    console.log('Total Tests:', testResults.length);

    console.log('Passed Tests:', passedTests);

    console.log('Failed Tests:', failedTests);

    console.log('Skipped Tests:', skippedTests);

    console.log('Timed Out Tests:', timedOutTests);

    console.log('Pass Rate:', passRate + '%');


    // Exercise 7 - Payroll calculations

    console.log('==============================');
    console.log('EMPLOYEE PAYROLL CALCULATION');
    console.log('==============================');

    let originalPayroll = 0;

    let revisedPayroll = 0;

    let totalIncrement = 0;

    for (const employee of employees) {

        let incrementPercentage = 0;

        if (employee.active) {

            incrementPercentage = 10;

        }

        const incrementAmount =
            employee.salary * incrementPercentage / 100;

        const revisedSalary =
            employee.salary + incrementAmount;

        originalPayroll += employee.salary;

        revisedPayroll += revisedSalary;

        totalIncrement += incrementAmount;

        console.log('Employee:', employee.name);

        console.log('Original Salary:', employee.salary);

        console.log('Increment:', incrementAmount);

        console.log('Revised Salary:', revisedSalary);

        console.log('------------------------------');

    }

    console.log('Original Payroll:', originalPayroll);

    console.log('Total Increment:', totalIncrement);

    console.log('Revised Payroll:', revisedPayroll);

    console.log(
        'Payroll Validation:',
        originalPayroll + totalIncrement === revisedPayroll
    );


    // Exercise 8 - Dropdown option validation

    console.log('==============================');
    console.log('DROPDOWN OPTION VALIDATION');
    console.log('==============================');

    const expectedOptions = [

        'HR',

        'QA',

        'Development',

        'Finance'

    ];

    const actualOptions = [

        'HR',

        'QA',

        'Development',

        'Finance'

    ];

    let matchedOptions = 0;

    let missingOptions = 0;

    for (const option of expectedOptions) {

        const available = actualOptions.includes(option);

        if (available) {

            matchedOptions++;

        } else {

            missingOptions++;

        }

        console.log('Expected Option:', option);

        console.log('Option Available:', available);

    }

    const dropdownMatched =

        JSON.stringify(expectedOptions) ===
        JSON.stringify(actualOptions);

    console.log('Expected Options:', expectedOptions.length);

    console.log('Actual Options:', actualOptions.length);

    console.log('Matched Options:', matchedOptions);

    console.log('Missing Options:', missingOptions);

    console.log('Exact Dropdown Validation:', dropdownMatched);


    // Exercise 9 - Data-driven login validation

    console.log('==============================');
    console.log('DATA DRIVEN LOGIN VALIDATION');
    console.log('==============================');

    const loginScenarios = [

        {
            id: 'FOL_001',
            username: 'TestUser',
            password: 'Test@123',
            expected: 'Success'
        },

        {
            id: 'FOL_002',
            username: 'WrongUser',
            password: 'Test@123',
            expected: 'Rejected'
        },

        {
            id: 'FOL_003',
            username: 'TestUser',
            password: 'WrongPassword',
            expected: 'Rejected'
        },

        {
            id: 'FOL_004',
            username: '',
            password: 'Test@123',
            expected: 'Rejected'
        },

        {
            id: 'FOL_005',
            username: 'TestUser',
            password: '',
            expected: 'Rejected'
        },

        {
            id: 'FOL_006',
            username: '   ',
            password: 'Test@123',
            expected: 'Rejected'
        },

        {
            id: 'FOL_007',
            username: 'testuser',
            password: 'Test@123',
            expected: 'Rejected'
        },

        {
            id: 'FOL_008',
            username: 'TestUser',
            password: 'Test@123',
            expected: 'Success'
        }

    ];

    let validatedLogins = 0;

    let successfulLogins = 0;

    let rejectedLogins = 0;

    let failedValidations = 0;

    for (const scenario of loginScenarios) {

        let actualResult;

        if (
            scenario.username.trim() !== '' &&
            scenario.password.trim() !== '' &&
            scenario.username === 'TestUser' &&
            scenario.password === 'Test@123'
        ) {

            actualResult = 'Success';

            successfulLogins++;

        } else {

            actualResult = 'Rejected';

            rejectedLogins++;

        }

        const matched =
            actualResult === scenario.expected;

        if (matched) {

            validatedLogins++;

        } else {

            failedValidations++;

        }

        console.log('Scenario ID:', scenario.id);

        console.log('Expected Result:', scenario.expected);

        console.log('Actual Result:', actualResult);

        console.log('Validation:', matched ? 'PASS' : 'FAIL');

        console.log('------------------------------');

    }

    console.log('Total Login Scenarios:', loginScenarios.length);

    console.log('Successful Logins:', successfulLogins);

    console.log('Rejected Logins:', rejectedLogins);

    console.log('Passed Validations:', validatedLogins);

    console.log('Failed Validations:', failedValidations);


    // Exercise 10 - Access index and value

    console.log('==============================');
    console.log('ARRAY ENTRIES VALIDATION');
    console.log('==============================');

    const browsers = [

        'Chromium',

        'Firefox',

        'WebKit'

    ];

    let entriesCount = 0;

    const actualEntries = [];

    for (const [index, browser] of browsers.entries()) {

        console.log('Array Index:', index);

        console.log('Browser Number:', index + 1);

        console.log('Browser Name:', browser);

        actualEntries.push([index, browser]);

        entriesCount++;

    }

    const expectedEntries = [

        [0, 'Chromium'],

        [1, 'Firefox'],

        [2, 'WebKit']

    ];

    const entriesMatched =

        JSON.stringify(actualEntries) ===
        JSON.stringify(expectedEntries);

    console.log('Total Browser Entries:', entriesCount);

    console.log('Entries Validation:', entriesMatched);


    // Exercise 11 - Empty array protection

    console.log('==============================');
    console.log('EMPTY ARRAY VALIDATION');
    console.log('==============================');

    const emptyEmployees = [];

    let emptyIterations = 0;

    for (const employee of emptyEmployees) {

        console.log(employee);

        emptyIterations++;

    }

    console.log('Available Employees:', emptyEmployees.length);

    console.log('Executed Iterations:', emptyIterations);

    console.log(
        'Empty Array Validation:',
        emptyIterations === 0
    );


    // Exercise 12 - Combined loop scenarios

    console.log('==============================');
    console.log('COMBINED FOR OF VALIDATION');
    console.log('==============================');

    const scenarios = [

        {
            id: 'ITER_001',
            input: [1, 2, 3, 4, 5],
            expected: [1, 2, 3, 4, 5]
        },

        {
            id: 'ITER_002',
            input: ['HR', 'QA', 'DEV'],
            expected: ['HR', 'QA', 'DEV']
        },

        {
            id: 'ITER_003',
            input: [true, false, true],
            expected: [true, false, true]
        },

        {
            id: 'ITER_004',
            input: [0, null, undefined, false, ''],
            expected: [0, null, undefined, false, '']
        },

        {
            id: 'ITER_005',
            input: 'QA',
            expected: ['Q', 'A']
        },

        {
            id: 'ITER_006',
            input: [],
            expected: []
        },

        {
            id: 'ITER_007',
            input: [
                { id: 'EMP001' },
                { id: 'EMP002' }
            ],
            expected: [
                { id: 'EMP001' },
                { id: 'EMP002' }
            ]
        },

        {
            id: 'ITER_008',
            input: [100],
            expected: [100]
        }

    ];

    // Node.js built-in assertion module

    const assert = require('node:assert/strict');

    let passedScenarios = 0;

    let totalIterations = 0;

    for (const scenario of scenarios) {

        const actual = [];

        for (const value of scenario.input) {

            actual.push(value);

            totalIterations++;

        }

        // Stop execution if the values do not match

        assert.deepStrictEqual(
            actual,
            scenario.expected,
            scenario.id + ' failed'
        );

        passedScenarios++;

        console.log('Scenario ID:', scenario.id);

        console.log('Expected Values:', scenario.expected);

        console.log('Actual Values:', actual);

        console.log('Iterations:', actual.length);

        console.log('Result: PASS');

        console.log('------------------------------');

    }


    // Final validation assertions

    assert.equal(departmentCount, 5);

    assert.equal(total, 55);

    assert.equal(characterCount, 6);

    assert.equal(letterCount, 3);

    assert.equal(digitCount, 3);

    assert.equal(activeEmployees, 3);

    assert.equal(inactiveEmployees, 2);

    assert.equal(unassignedDepartments, 1);

    assert.equal(passedTests, 6);

    assert.equal(failedTests, 2);

    assert.equal(skippedTests, 1);

    assert.equal(timedOutTests, 1);

    assert.equal(originalPayroll, 230000);

    assert.equal(totalIncrement, 15000);

    assert.equal(revisedPayroll, 245000);

    assert.equal(dropdownMatched, true);

    assert.equal(validatedLogins, 8);

    assert.equal(successfulLogins, 2);

    assert.equal(rejectedLogins, 6);

    assert.equal(failedValidations, 0);

    assert.equal(entriesMatched, true);

    assert.equal(emptyIterations, 0);

    assert.equal(passedScenarios, 8);

    assert.equal(totalIterations, 21);


    // Final execution summary

    console.log('==============================');
    console.log('FOR OF LOOP VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Passed Scenarios:', passedScenarios);

    console.log(
        'Failed Scenarios:',
        scenarios.length - passedScenarios
    );

    console.log('Total Scenario Iterations:', totalIterations);

    console.log(
        'Scenario Pass Rate:',
        passedScenarios / scenarios.length * 100 + '%'
    );

    console.log('Department Validation: true');

    console.log('Sum Validation: true');

    console.log('String Validation: true');

    console.log('Employee Validation: true');

    console.log('Test Results Validation: true');

    console.log('Payroll Validation: true');

    console.log('Dropdown Validation: true');

    console.log('Login Data Validation: true');

    console.log('Array Entries Validation: true');

    console.log('Empty Array Validation: true');

    console.log('All Final Assertions: PASSED');

    console.log('==============================');
    console.log('For Of Loop Exercise Completed');
    console.log('==============================');
}



// LESSON 25.5 - JavaScript for...in Loop

{
    const assert = require('node:assert/strict');

    console.log('==============================');
    console.log('LESSON 25.5 - FOR IN LOOP');
    console.log('==============================');


    // Exercise 1 - Basic object iteration

    console.log('===== EMPLOYEE OBJECT =====');

    const employee = {
        id: 'EMP001',
        name: 'Robert James',
        department: 'Development',
        salary: 50000,
        active: true,
        leaveBalance: 0
    };

    let propertyCount = 0;

    for (const key in employee) {

        console.log('Property:', key);

        console.log('Value:', employee[key]);

        propertyCount++;

        console.log('------------------------------');

    }

    console.log('Total Properties:', propertyCount);

    assert.equal(propertyCount, 6);


    // Exercise 2 - Property data types

    console.log('==============================');
    console.log('EMPLOYEE DATA TYPE VALIDATION');
    console.log('==============================');

    const actualTypes = {};

    for (const key in employee) {

        const value = employee[key];

        actualTypes[key] = typeof value;

        console.log('Property:', key);

        console.log('Value:', value);

        console.log('Data Type:', typeof value);

    }

    const expectedTypes = {
        id: 'string',
        name: 'string',
        department: 'string',
        salary: 'number',
        active: 'boolean',
        leaveBalance: 'number'
    };

    assert.deepStrictEqual(actualTypes, expectedTypes);

    console.log('Data Type Validation: PASS');


    // Exercise 3 - Mandatory field validation

    console.log('==============================');
    console.log('MANDATORY FIELD VALIDATION');
    console.log('==============================');

    const registrationData = {
        employeeId: 'EMP002',
        name: 'Sarah Wilson',
        email: '',
        department: '   ',
        phone: null
    };

    let validFields = 0;

    let invalidFields = 0;

    const invalidFieldNames = [];

    for (const key in registrationData) {

        const value = registrationData[key];

        const valid =
            typeof value === 'string' &&
            value.trim() !== '';

        if (valid) {

            validFields++;

        } else {

            invalidFields++;

            invalidFieldNames.push(key);

        }

        console.log('Field:', key);

        console.log('Value:', JSON.stringify(value));

        console.log('Validation:', valid ? 'PASS' : 'FAIL');

        console.log('------------------------------');

    }

    console.log('Total Fields:', validFields + invalidFields);

    console.log('Valid Fields:', validFields);

    console.log('Invalid Fields:', invalidFields);

    console.log('Invalid Field Names:', invalidFieldNames);

    assert.equal(validFields, 2);

    assert.equal(invalidFields, 3);

    assert.deepStrictEqual(
        invalidFieldNames,
        ['email', 'department', 'phone']
    );


    // Exercise 4 - Expected versus actual data

    console.log('==============================');
    console.log('EXPECTED VS ACTUAL DATA');
    console.log('==============================');

    const expectedEmployee = {
        id: 'EMP001',
        name: 'Robert James',
        department: 'Development',
        salary: 50000,
        active: true
    };

    const actualEmployee = {
        id: 'EMP001',
        name: 'Robert James',
        department: 'QA',
        salary: 55000,
        active: true
    };

    let matchedFields = 0;

    let mismatchedFields = 0;

    const mismatchedProperties = [];

    for (const key in expectedEmployee) {

        const expected = expectedEmployee[key];

        const actual = actualEmployee[key];

        const matched =
            Object.hasOwn(actualEmployee, key) &&
            actual === expected;

        if (matched) {

            matchedFields++;

        } else {

            mismatchedFields++;

            mismatchedProperties.push(key);

        }

        console.log('Property:', key);

        console.log('Expected:', expected);

        console.log('Actual:', actual);

        console.log('Result:', matched ? 'PASS' : 'FAIL');

        console.log('------------------------------');

    }

    console.log('Matched Fields:', matchedFields);

    console.log('Mismatched Fields:', mismatchedFields);

    console.log('Mismatched Properties:', mismatchedProperties);

    assert.equal(matchedFields, 3);

    assert.equal(mismatchedFields, 2);

    assert.deepStrictEqual(
        mismatchedProperties,
        ['department', 'salary']
    );


    // Exercise 5 - Configuration validation

    console.log('==============================');
    console.log('CONFIGURATION VALIDATION');
    console.log('==============================');

    const configuration = {
        browser: 'chromium',
        retries: 0,
        headless: false,
        timeout: null,
        baseURL: '',
        workers: 1
    };

    const defaults = {
        browser: 'chromium',
        retries: 3,
        headless: true,
        timeout: 30000,
        baseURL: 'https://practice.test',
        workers: 2
    };

    const resolvedConfiguration = {};

    for (const key in defaults) {

        resolvedConfiguration[key] =
            configuration[key] ?? defaults[key];

        console.log('Setting:', key);

        console.log('Original Value:', configuration[key]);

        console.log(
            'Resolved Value:',
            resolvedConfiguration[key]
        );

        console.log('------------------------------');

    }

    assert.deepStrictEqual(
        resolvedConfiguration,
        {
            browser: 'chromium',
            retries: 0,
            headless: false,
            timeout: 30000,
            baseURL: '',
            workers: 1
        }
    );

    console.log(
        'Zero Retries Preserved:',
        resolvedConfiguration.retries === 0
    );

    console.log(
        'False Headless Value Preserved:',
        resolvedConfiguration.headless === false
    );

    console.log(
        'Default Timeout Applied:',
        resolvedConfiguration.timeout === 30000
    );

    console.log('Configuration Validation: PASS');


    // Exercise 6 - Simulated API response validation

    console.log('==============================');
    console.log('API RESPONSE VALIDATION');
    console.log('==============================');

    const apiResponse = {
        id: 'EMP001',
        name: 'Robert James',
        salary: 50000,
        active: false,
        leaveBalance: 0
    };

    const requiredProperties = {
        id: 'string',
        name: 'string',
        email: 'string',
        salary: 'number',
        active: 'boolean',
        leaveBalance: 'number'
    };

    let validProperties = 0;

    let missingProperties = 0;

    let incorrectTypes = 0;

    const missingPropertyNames = [];

    for (const key in requiredProperties) {

        console.log('Required Property:', key);

        if (!Object.hasOwn(apiResponse, key)) {

            missingProperties++;

            missingPropertyNames.push(key);

            console.log('Result: MISSING');

        } else if (
            typeof apiResponse[key] !==
            requiredProperties[key]
        ) {

            incorrectTypes++;

            console.log('Result: INCORRECT DATA TYPE');

        } else {

            validProperties++;

            console.log('Actual Value:', apiResponse[key]);

            console.log('Result: PASS');

        }

        console.log('------------------------------');

    }

    console.log('Valid Properties:', validProperties);

    console.log('Missing Properties:', missingProperties);

    console.log('Incorrect Data Types:', incorrectTypes);

    console.log('Missing Property Names:', missingPropertyNames);

    assert.equal(validProperties, 5);

    assert.equal(missingProperties, 1);

    assert.equal(incorrectTypes, 0);

    assert.deepStrictEqual(
        missingPropertyNames,
        ['email']
    );


    // Exercise 7 - Department payroll

    console.log('==============================');
    console.log('DEPARTMENT PAYROLL');
    console.log('==============================');

    const departmentPayroll = {
        HR: 250000,
        QA: 350000,
        Development: 750000,
        Finance: 200000,
        IT: 150000
    };

    let totalPayroll = 0;

    let departmentCount = 0;

    let highestPayroll = 0;

    let highestDepartment = '';

    for (const department in departmentPayroll) {

        const payroll = departmentPayroll[department];

        totalPayroll += payroll;

        departmentCount++;

        if (payroll > highestPayroll) {

            highestPayroll = payroll;

            highestDepartment = department;

        }

        console.log('Department:', department);

        console.log('Payroll:', payroll);

        console.log('Running Total:', totalPayroll);

    }

    console.log('Total Departments:', departmentCount);

    console.log('Total Payroll:', totalPayroll);

    console.log('Highest Payroll Department:', highestDepartment);

    console.log('Highest Department Payroll:', highestPayroll);

    assert.equal(departmentCount, 5);

    assert.equal(totalPayroll, 1700000);

    assert.equal(highestDepartment, 'Development');

    assert.equal(highestPayroll, 750000);


    // Exercise 8 - Test execution summary

    console.log('==============================');
    console.log('TEST EXECUTION SUMMARY');
    console.log('==============================');

    const moduleResults = {
        Login: {
            passed: 10,
            failed: 2,
            skipped: 0
        },
        EmployeeRegistration: {
            passed: 15,
            failed: 1,
            skipped: 1
        },
        LeaveManagement: {
            passed: 20,
            failed: 3,
            skipped: 2
        },
        Payroll: {
            passed: 12,
            failed: 0,
            skipped: 0
        }
    };

    let passedTests = 0;

    let failedTests = 0;

    let skippedTests = 0;

    let moduleCount = 0;

    for (const moduleName in moduleResults) {

        const result = moduleResults[moduleName];

        const moduleTotal =
            result.passed +
            result.failed +
            result.skipped;

        passedTests += result.passed;

        failedTests += result.failed;

        skippedTests += result.skipped;

        moduleCount++;

        console.log('Module:', moduleName);

        console.log('Total Tests:', moduleTotal);

        console.log('Passed:', result.passed);

        console.log('Failed:', result.failed);

        console.log('Skipped:', result.skipped);

        console.log('------------------------------');

    }

    const totalTests =
        passedTests + failedTests + skippedTests;

    const passRate =
        passedTests / totalTests * 100;

    console.log('Total Modules:', moduleCount);

    console.log('Total Tests:', totalTests);

    console.log('Passed Tests:', passedTests);

    console.log('Failed Tests:', failedTests);

    console.log('Skipped Tests:', skippedTests);

    console.log('Pass Rate:', passRate.toFixed(2) + '%');

    assert.equal(moduleCount, 4);

    assert.equal(totalTests, 66);

    assert.equal(passedTests, 57);

    assert.equal(failedTests, 6);

    assert.equal(skippedTests, 3);

    assert.equal(passRate.toFixed(2), '86.36');


    // Exercise 9 - Array keys versus values

    console.log('==============================');
    console.log('FOR IN VS FOR OF');
    console.log('==============================');

    const browsers = [
        'Chromium',
        'Firefox',
        'WebKit'
    ];

    const arrayKeys = [];

    const arrayValues = [];

    console.log('===== FOR IN =====');

    for (const key in browsers) {

        arrayKeys.push(key);

        console.log('Key:', key);

        console.log('Key Type:', typeof key);

        console.log('Value:', browsers[key]);

    }

    console.log('===== FOR OF =====');

    for (const browser of browsers) {

        arrayValues.push(browser);

        console.log('Value:', browser);

    }

    assert.deepStrictEqual(
        arrayKeys,
        ['0', '1', '2']
    );

    assert.deepStrictEqual(
        arrayValues,
        ['Chromium', 'Firefox', 'WebKit']
    );

    console.log('Array Keys:', arrayKeys);

    console.log('Array Values:', arrayValues);

    console.log('Loop Comparison Validation: PASS');


    // Exercise 10 - Inherited property validation

    console.log('==============================');
    console.log('INHERITED PROPERTY VALIDATION');
    console.log('==============================');

    const parentEmployee = {
        company: 'Practice Technologies'
    };

    const childEmployee = Object.create(parentEmployee);

    childEmployee.id = 'EMP001';

    childEmployee.name = 'Robert James';

    childEmployee.salary = 50000;

    const allProperties = [];

    const ownProperties = [];

    const inheritedProperties = [];

    for (const key in childEmployee) {

        allProperties.push(key);

        if (Object.hasOwn(childEmployee, key)) {

            ownProperties.push(key);

            console.log('Own Property:', key);

        } else {

            inheritedProperties.push(key);

            console.log('Inherited Property:', key);

        }

    }

    console.log('All Properties:', allProperties);

    console.log('Own Properties:', ownProperties);

    console.log('Inherited Properties:', inheritedProperties);

    assert.equal(allProperties.length, 4);

    assert.deepStrictEqual(
        ownProperties,
        ['id', 'name', 'salary']
    );

    assert.deepStrictEqual(
        inheritedProperties,
        ['company']
    );


    // Safe object traversal

    console.log('===== OWN PROPERTY TRAVERSAL =====');

    let safePropertyCount = 0;

    for (const key in childEmployee) {

        if (Object.hasOwn(childEmployee, key)) {

            console.log(key, childEmployee[key]);

            safePropertyCount++;

        }

    }

    assert.equal(safePropertyCount, 3);

    console.log('Safe Property Count:', safePropertyCount);

    console.log('Inherited Property Protection: PASS');


    // Exercise 11 - Empty object validation

    console.log('==============================');
    console.log('EMPTY OBJECT VALIDATION');
    console.log('==============================');

    const emptyEmployee = {};

    let emptyIterations = 0;

    for (const key in emptyEmployee) {

        console.log(key);

        emptyIterations++;

    }

    console.log(
        'Empty Object Boolean Value:',
        Boolean(emptyEmployee)
    );

    console.log(
        'Object Property Count:',
        Object.keys(emptyEmployee).length
    );

    console.log('Executed Iterations:', emptyIterations);

    assert.equal(Boolean(emptyEmployee), true);

    assert.equal(Object.keys(emptyEmployee).length, 0);

    assert.equal(emptyIterations, 0);

    console.log('Empty Object Validation: PASS');


    // Exercise 12 - Combined validation

    console.log('==============================');
    console.log('COMBINED FOR IN VALIDATION');
    console.log('==============================');

    const scenarios = [
        {
            id: 'FIN_001',
            input: {
                name: 'Robert',
                salary: 50000
            },
            expected: ['name', 'salary']
        },
        {
            id: 'FIN_002',
            input: {
                active: false,
                balance: 0
            },
            expected: ['active', 'balance']
        },
        {
            id: 'FIN_003',
            input: {
                email: null,
                phone: undefined
            },
            expected: ['email', 'phone']
        },
        {
            id: 'FIN_004',
            input: {},
            expected: []
        },
        {
            id: 'FIN_005',
            input: ['HR', 'QA', 'Development'],
            expected: ['0', '1', '2']
        },
        {
            id: 'FIN_006',
            input: {
                employeeId: 'EMP001'
            },
            expected: ['employeeId']
        },
        {
            id: 'FIN_007',
            input: {
                department: {
                    name: 'HR',
                    manager: 'Sarah'
                }
            },
            expected: ['department']
        },
        {
            id: 'FIN_008',
            input: childEmployee,
            expected: ['id', 'name', 'salary']
        }
    ];

    let passedScenarios = 0;

    let totalIterations = 0;

    for (const scenario of scenarios) {

        const actual = [];

        for (const key in scenario.input) {

            if (Object.hasOwn(scenario.input, key)) {

                actual.push(key);

                totalIterations++;

            }

        }

        assert.deepStrictEqual(
            actual,
            scenario.expected,
            scenario.id + ' failed'
        );

        passedScenarios++;

        console.log('Scenario ID:', scenario.id);

        console.log('Expected Keys:', scenario.expected);

        console.log('Actual Keys:', actual);

        console.log('Iterations:', actual.length);

        console.log('Result: PASS');

        console.log('------------------------------');

    }

    assert.equal(passedScenarios, 8);

    assert.equal(totalIterations, 14);


    // Final execution summary

    console.log('==============================');
    console.log('FOR IN LOOP VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);

    console.log('Passed Scenarios:', passedScenarios);

    console.log(
        'Failed Scenarios:',
        scenarios.length - passedScenarios
    );

    console.log('Total Scenario Iterations:', totalIterations);

    console.log(
        'Scenario Pass Rate:',
        passedScenarios / scenarios.length * 100 + '%'
    );

    console.log('Object Property Validation: true');

    console.log('Data Type Validation: true');

    console.log('Mandatory Field Validation: true');

    console.log('Expected vs Actual Validation: true');

    console.log('Configuration Validation: true');

    console.log('API Property Validation: true');

    console.log('Department Payroll Validation: true');

    console.log('Test Results Validation: true');

    console.log('Loop Comparison Validation: true');

    console.log('Inherited Property Protection: true');

    console.log('Empty Object Validation: true');

    console.log('All Final Assertions: PASSED');

    console.log('==============================');
    console.log('For In Loop Exercise Completed');
    console.log('==============================');
}



// LESSON 25.6 - JavaScript Nested Loops

{
    const assert = require('node:assert/strict');

    console.log('==============================');
    console.log('LESSON 25.6 - NESTED LOOPS');
    console.log('==============================');


    // Exercise 1 - Basic nested loop

    console.log('===== BASIC NESTED LOOP =====');

    let outerIterations = 0;
    let innerIterations = 0;

    for (let i = 1; i <= 3; i++) {

        outerIterations++;

        console.log('Outer Loop:', i);

        for (let j = 1; j <= 2; j++) {

            innerIterations++;

            console.log(
                'Outer:', i,
                '| Inner:', j
            );

        }

    }

    console.log('Outer Iterations:', outerIterations);
    console.log('Inner Iterations:', innerIterations);

    assert.equal(outerIterations, 3);
    assert.equal(innerIterations, 6);


    // Exercise 2 - Multiplication tables

    console.log('==============================');
    console.log('MULTIPLICATION TABLES');
    console.log('==============================');

    let multiplicationCount = 0;

    for (let table = 2; table <= 4; table++) {

        console.log('Multiplication Table:', table);

        for (let number = 1; number <= 10; number++) {

            console.log(
                table + ' x ' + number +
                ' = ' + table * number
            );

            multiplicationCount++;

        }

        console.log('------------------------------');

    }

    console.log(
        'Total Multiplication Operations:',
        multiplicationCount
    );

    assert.equal(multiplicationCount, 30);


    // Exercise 3 - Two-dimensional arrays

    console.log('==============================');
    console.log('TWO DIMENSIONAL ARRAY');
    console.log('==============================');

    const matrix = [

        [10, 20, 30],

        [40, 50, 60],

        [70, 80, 90]

    ];

    let cellCount = 0;
    let matrixTotal = 0;

    const rowTotals = [];

    for (let row = 0; row < matrix.length; row++) {

        let rowTotal = 0;

        for (
            let column = 0;
            column < matrix[row].length;
            column++
        ) {

            const value = matrix[row][column];

            console.log(
                'Row:', row,
                '| Column:', column,
                '| Value:', value
            );

            cellCount++;
            rowTotal += value;
            matrixTotal += value;

        }

        rowTotals.push(rowTotal);

        console.log('Row Total:', rowTotal);

    }

    console.log('Total Rows:', matrix.length);
    console.log('Total Cells:', cellCount);
    console.log('Row Totals:', rowTotals);
    console.log('Matrix Total:', matrixTotal);

    assert.equal(cellCount, 9);
    assert.equal(matrixTotal, 450);

    assert.deepStrictEqual(
        rowTotals,
        [60, 150, 240]
    );


    // Exercise 4 - Department-wise employees

    console.log('==============================');
    console.log('DEPARTMENT EMPLOYEE VALIDATION');
    console.log('==============================');

    const departments = [

        {
            name: 'HR',
            employees: [
                {
                    id: 'EMP001',
                    name: 'Robert',
                    salary: 50000,
                    active: true
                },
                {
                    id: 'EMP002',
                    name: 'Sarah',
                    salary: 40000,
                    active: true
                }
            ]
        },

        {
            name: 'QA',
            employees: [
                {
                    id: 'EMP003',
                    name: 'David',
                    salary: 45000,
                    active: false
                },
                {
                    id: 'EMP004',
                    name: 'James',
                    salary: 60000,
                    active: true
                },
                {
                    id: 'EMP005',
                    name: 'Emily',
                    salary: 35000,
                    active: true
                }
            ]
        },

        {
            name: 'Development',
            employees: [
                {
                    id: 'EMP006',
                    name: 'Michael',
                    salary: 70000,
                    active: true
                },
                {
                    id: 'EMP007',
                    name: 'Sophia',
                    salary: 65000,
                    active: false
                }
            ]
        }

    ];

    let employeeCount = 0;
    let activeEmployees = 0;
    let inactiveEmployees = 0;

    for (const department of departments) {

        console.log('Department:', department.name);

        for (const employee of department.employees) {

            employeeCount++;

            if (employee.active) {

                activeEmployees++;

            } else {

                inactiveEmployees++;

            }

            console.log('Employee ID:', employee.id);
            console.log('Employee Name:', employee.name);
            console.log('Active:', employee.active);

        }

        console.log('------------------------------');

    }

    console.log('Total Departments:', departments.length);
    console.log('Total Employees:', employeeCount);
    console.log('Active Employees:', activeEmployees);
    console.log('Inactive Employees:', inactiveEmployees);

    assert.equal(employeeCount, 7);
    assert.equal(activeEmployees, 5);
    assert.equal(inactiveEmployees, 2);


    // Exercise 5 - Department payroll calculations

    console.log('==============================');
    console.log('DEPARTMENT PAYROLL');
    console.log('==============================');

    let companyPayroll = 0;

    const departmentPayrolls = {};

    for (const department of departments) {

        let departmentTotal = 0;

        for (const employee of department.employees) {

            departmentTotal += employee.salary;

        }

        departmentPayrolls[department.name] =
            departmentTotal;

        companyPayroll += departmentTotal;

        console.log('Department:', department.name);
        console.log('Department Payroll:', departmentTotal);

    }

    console.log('Company Payroll:', companyPayroll);

    assert.deepStrictEqual(
        departmentPayrolls,
        {
            HR: 90000,
            QA: 140000,
            Development: 135000
        }
    );

    assert.equal(companyPayroll, 365000);


    // Exercise 6 - Data-driven login combinations

    console.log('==============================');
    console.log('LOGIN COMBINATION VALIDATION');
    console.log('==============================');

    const usernames = [

        'TestUser',
        'WrongUser',
        ''

    ];

    const passwords = [

        'Test@123',
        'WrongPassword',
        ''

    ];

    // Independent expected results

    const expectedLoginResults = [

        ['Success', 'Rejected', 'Rejected'],

        ['Rejected', 'Rejected', 'Rejected'],

        ['Rejected', 'Rejected', 'Rejected']

    ];

    let loginCombinations = 0;
    let successfulLogins = 0;
    let rejectedLogins = 0;

    const actualLoginResults = [];

    for (const username of usernames) {

        const rowResults = [];

        for (const password of passwords) {

            loginCombinations++;

            let result;

            if (
                username === 'TestUser' &&
                password === 'Test@123'
            ) {

                result = 'Success';

                successfulLogins++;

            } else {

                result = 'Rejected';

                rejectedLogins++;

            }

            rowResults.push(result);

            console.log(
                'Scenario:', loginCombinations,
                '| Username:', username || 'Empty',
                '| Password Provided:', password !== '',
                '| Result:', result
            );

        }

        actualLoginResults.push(rowResults);

    }

    assert.deepStrictEqual(
        actualLoginResults,
        expectedLoginResults
    );

    assert.equal(loginCombinations, 9);
    assert.equal(successfulLogins, 1);
    assert.equal(rejectedLogins, 8);

    console.log('Total Combinations:', loginCombinations);
    console.log('Successful Logins:', successfulLogins);
    console.log('Rejected Logins:', rejectedLogins);
    console.log('Login Matrix Validation: PASS');


    // Exercise 7 - Browser compatibility matrix

    console.log('==============================');
    console.log('BROWSER COMPATIBILITY MATRIX');
    console.log('==============================');

    const browsers = [

        'Chromium',
        'Firefox',
        'WebKit'

    ];

    const testCases = [

        'Login',
        'Registration',
        'Leave Management',
        'Payroll'

    ];

    let browserCombinations = 0;

    const browserExecutions = [];

    for (const browser of browsers) {

        for (const testCase of testCases) {

            browserCombinations++;

            const execution =
                browser + ' - ' + testCase;

            browserExecutions.push(execution);

            console.log('Planned Execution:', execution);

        }

    }

    console.log(
        'Total Planned Browser Executions:',
        browserCombinations
    );

    assert.equal(browserCombinations, 12);

    assert.deepStrictEqual(
        browserExecutions,
        [
            'Chromium - Login',
            'Chromium - Registration',
            'Chromium - Leave Management',
            'Chromium - Payroll',
            'Firefox - Login',
            'Firefox - Registration',
            'Firefox - Leave Management',
            'Firefox - Payroll',
            'WebKit - Login',
            'WebKit - Registration',
            'WebKit - Leave Management',
            'WebKit - Payroll'
        ]
    );


    // Exercise 8 - Role-based permissions

    console.log('==============================');
    console.log('ROLE PERMISSION MATRIX');
    console.log('==============================');

    const roles = [

        'Admin',
        'HR Manager',
        'Employee',
        'Guest'

    ];

    const modules = [

        'Dashboard',
        'Employee Records',
        'Payroll',
        'Settings'

    ];

    const permissions = {

        Admin: [
            'Dashboard',
            'Employee Records',
            'Payroll',
            'Settings'
        ],

        'HR Manager': [
            'Dashboard',
            'Employee Records',
            'Payroll'
        ],

        Employee: [
            'Dashboard'
        ],

        Guest: []

    };

    let permissionChecks = 0;
    let grantedPermissions = 0;
    let deniedPermissions = 0;

    const actualPermissionMatrix = [];

    for (const role of roles) {

        const roleResults = [];

        for (const module of modules) {

            const allowed =
                permissions[role].includes(module);

            permissionChecks++;

            roleResults.push(allowed);

            if (allowed) {

                grantedPermissions++;

            } else {

                deniedPermissions++;

            }

            console.log(
                'Role:', role,
                '| Module:', module,
                '| Access:', allowed ? 'Granted' : 'Denied'
            );

        }

        actualPermissionMatrix.push(roleResults);

    }

    assert.deepStrictEqual(
        actualPermissionMatrix,
        [
            [true, true, true, true],
            [true, true, true, false],
            [true, false, false, false],
            [false, false, false, false]
        ]
    );

    assert.equal(permissionChecks, 16);
    assert.equal(grantedPermissions, 8);
    assert.equal(deniedPermissions, 8);

    console.log('Total Permission Checks:', permissionChecks);
    console.log('Granted Permissions:', grantedPermissions);
    console.log('Denied Permissions:', deniedPermissions);


    // Exercise 9 - Pagination and records

    console.log('==============================');
    console.log('PAGINATION RECORD VALIDATION');
    console.log('==============================');

    const pages = [

        ['EMP001', 'EMP002', 'EMP003'],

        ['EMP004', 'EMP005', 'EMP006'],

        ['EMP007', 'EMP008']

    ];

    let processedPages = 0;
    let processedRecords = 0;

    const collectedRecords = [];

    for (const [pageIndex, records] of pages.entries()) {

        processedPages++;

        for (const record of records) {

            processedRecords++;

            collectedRecords.push(record);

            console.log(
                'Page:', pageIndex + 1,
                '| Employee:', record
            );

        }

    }

    console.log('Processed Pages:', processedPages);
    console.log('Processed Records:', processedRecords);

    assert.equal(processedPages, 3);
    assert.equal(processedRecords, 8);

    assert.deepStrictEqual(
        collectedRecords,
        [
            'EMP001', 'EMP002', 'EMP003',
            'EMP004', 'EMP005', 'EMP006',
            'EMP007', 'EMP008'
        ]
    );


    // Exercise 10 - Table cell validation

    console.log('==============================');
    console.log('EXPECTED VS ACTUAL TABLE');
    console.log('==============================');

    const expectedTable = [

        ['EMP001', 'Robert', 'HR'],

        ['EMP002', 'Sarah', 'QA'],

        ['EMP003', 'David', 'Development']

    ];

    const actualTable = [

        ['EMP001', 'Robert', 'HR'],

        ['EMP002', 'Sarah', 'Finance'],

        ['EMP003', 'Daniel', 'Development']

    ];

    let matchedCells = 0;
    let mismatchedCells = 0;

    const mismatches = [];

    assert.equal(
        actualTable.length,
        expectedTable.length
    );

    for (let row = 0; row < expectedTable.length; row++) {

        assert.equal(
            actualTable[row].length,
            expectedTable[row].length
        );

        for (
            let column = 0;
            column < expectedTable[row].length;
            column++
        ) {

            const expected = expectedTable[row][column];

            const actual = actualTable[row][column];

            const matched = expected === actual;

            if (matched) {

                matchedCells++;

            } else {

                mismatchedCells++;

                mismatches.push({
                    row,
                    column,
                    expected,
                    actual
                });

            }

            console.log(
                'Row:', row,
                '| Column:', column,
                '| Expected:', expected,
                '| Actual:', actual,
                '| Result:', matched ? 'PASS' : 'FAIL'
            );

        }

    }

    console.log('Matched Cells:', matchedCells);
    console.log('Mismatched Cells:', mismatchedCells);
    console.log('Mismatch Details:', mismatches);

    assert.equal(matchedCells, 7);
    assert.equal(mismatchedCells, 2);

    assert.deepStrictEqual(
        mismatches,
        [
            {
                row: 1,
                column: 2,
                expected: 'QA',
                actual: 'Finance'
            },
            {
                row: 2,
                column: 1,
                expected: 'David',
                actual: 'Daniel'
            }
        ]
    );

    console.log('Mismatch Detection Validation: PASS');


    // Exercise 11 - Empty inner arrays

    console.log('==============================');
    console.log('EMPTY INNER ARRAY VALIDATION');
    console.log('==============================');

    const groups = [

        ['HR', 'QA'],

        [],

        ['Development'],

        []

    ];

    let groupCount = 0;
    let emptyGroups = 0;
    let itemCount = 0;

    for (const group of groups) {

        groupCount++;

        if (group.length === 0) {

            emptyGroups++;

            console.log('Empty Group:', groupCount);

        }

        for (const item of group) {

            itemCount++;

            console.log('Item:', item);

        }

    }

    console.log('Total Groups:', groupCount);
    console.log('Empty Groups:', emptyGroups);
    console.log('Processed Items:', itemCount);

    assert.equal(groupCount, 4);
    assert.equal(emptyGroups, 2);
    assert.equal(itemCount, 3);


    // Exercise 12 - Combined scenario validation

    console.log('==============================');
    console.log('COMBINED NESTED LOOP VALIDATION');
    console.log('==============================');

    const scenarios = [

        {
            id: 'NST_001',
            outer: [1, 2, 3],
            inner: ['A', 'B'],
            expected: 6
        },

        {
            id: 'NST_002',
            outer: [1, 2],
            inner: ['A', 'B', 'C'],
            expected: 6
        },

        {
            id: 'NST_003',
            outer: [1],
            inner: ['A'],
            expected: 1
        },

        {
            id: 'NST_004',
            outer: [],
            inner: ['A', 'B'],
            expected: 0
        },

        {
            id: 'NST_005',
            outer: [1, 2, 3],
            inner: [],
            expected: 0
        },

        {
            id: 'NST_006',
            outer: [],
            inner: [],
            expected: 0
        },

        {
            id: 'NST_007',
            outer: [1, 2, 3, 4],
            inner: ['A', 'B', 'C'],
            expected: 12
        },

        {
            id: 'NST_008',
            outer: [0, false],
            inner: [null, undefined, ''],
            expected: 6
        }

    ];

    let passedScenarios = 0;
    let totalScenarioIterations = 0;

    for (const scenario of scenarios) {

        let actualCount = 0;

        for (const outerValue of scenario.outer) {

            for (const innerValue of scenario.inner) {

                actualCount++;

                console.log(
                    'Combination:',
                    outerValue,
                    innerValue
                );

            }

        }

        assert.equal(
            actualCount,
            scenario.expected,
            scenario.id + ' failed'
        );

        totalScenarioIterations += actualCount;

        passedScenarios++;

        console.log('Scenario ID:', scenario.id);
        console.log('Expected Iterations:', scenario.expected);
        console.log('Actual Iterations:', actualCount);
        console.log('Result: PASS');
        console.log('------------------------------');

    }

    assert.equal(passedScenarios, 8);
    assert.equal(totalScenarioIterations, 31);


    // Final execution summary

    console.log('==============================');
    console.log('NESTED LOOP VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);
    console.log('Passed Scenarios:', passedScenarios);

    console.log(
        'Failed Scenarios:',
        scenarios.length - passedScenarios
    );

    console.log(
        'Total Scenario Iterations:',
        totalScenarioIterations
    );

    console.log(
        'Scenario Pass Rate:',
        passedScenarios / scenarios.length * 100 + '%'
    );

    console.log('Basic Nested Loop Validation: true');
    console.log('Multiplication Validation: true');
    console.log('Matrix Validation: true');
    console.log('Employee Validation: true');
    console.log('Payroll Validation: true');
    console.log('Login Combination Validation: true');
    console.log('Browser Combination Validation: true');
    console.log('Permission Matrix Validation: true');
    console.log('Pagination Validation: true');
    console.log('Table Mismatch Detection: true');
    console.log('Empty Array Validation: true');

    console.log('All Final Assertions: PASSED');

    console.log('==============================');
    console.log('Nested Loop Exercise Completed');
    console.log('==============================');
}



// LESSON 25.7 - JavaScript break and continue

{
    const assert = require('node:assert/strict');

    console.log('==============================');
    console.log('LESSON 25.7 - BREAK AND CONTINUE');
    console.log('==============================');


    // Exercise 1 - Basic break statement

    console.log('===== BASIC BREAK =====');

    const breakResults = [];

    for (let i = 1; i <= 10; i++) {

        if (i === 5) {

            console.log('Stopping Loop At:', i);

            break;

        }

        breakResults.push(i);

        console.log('Number:', i);

    }

    assert.deepStrictEqual(
        breakResults,
        [1, 2, 3, 4]
    );

    console.log('Break Validation: PASS');


    // Exercise 2 - Basic continue statement

    console.log('==============================');
    console.log('BASIC CONTINUE');
    console.log('==============================');

    const continueResults = [];

    for (let i = 1; i <= 5; i++) {

        if (i === 3) {

            console.log('Skipping Number:', i);

            continue;

        }

        continueResults.push(i);

        console.log('Number:', i);

    }

    assert.deepStrictEqual(
        continueResults,
        [1, 2, 4, 5]
    );

    console.log('Continue Validation: PASS');


    // Exercise 3 - Skip even numbers

    console.log('==============================');
    console.log('SKIP EVEN NUMBERS');
    console.log('==============================');

    const oddNumbers = [];

    let skippedEvenNumbers = 0;

    for (let i = 1; i <= 10; i++) {

        if (i % 2 === 0) {

            skippedEvenNumbers++;

            continue;

        }

        oddNumbers.push(i);

        console.log('Odd Number:', i);

    }

    console.log('Processed Odd Numbers:', oddNumbers);
    console.log('Skipped Even Numbers:', skippedEvenNumbers);

    assert.deepStrictEqual(
        oddNumbers,
        [1, 3, 5, 7, 9]
    );

    assert.equal(skippedEvenNumbers, 5);


    // Exercise 4 - Search employee records

    console.log('==============================');
    console.log('EMPLOYEE SEARCH');
    console.log('==============================');

    const employees = [
        {
            id: 'EMP001',
            name: 'Robert James',
            salary: 50000,
            active: true
        },
        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            salary: 40000,
            active: true
        },
        {
            id: 'EMP003',
            name: 'David Smith',
            salary: 45000,
            active: false
        },
        {
            id: 'EMP004',
            name: 'James Martin',
            salary: 60000,
            active: true
        },
        {
            id: 'EMP005',
            name: 'Emily Brown',
            salary: 35000,
            active: false
        }
    ];

    const targetId = 'EMP003';

    let searchedEmployees = 0;

    let foundEmployee = null;

    for (const employee of employees) {

        searchedEmployees++;

        console.log('Checking Employee:', employee.id);

        if (employee.id === targetId) {

            foundEmployee = employee;

            console.log('Employee Found:', employee.name);

            break;

        }

    }

    console.log('Records Searched:', searchedEmployees);
    console.log('Employee Found:', foundEmployee !== null);

    assert.equal(foundEmployee?.id, 'EMP003');
    assert.equal(foundEmployee?.name, 'David Smith');
    assert.equal(searchedEmployees, 3);

    console.log('Employee Search Validation: PASS');


    // Exercise 5 - Skip inactive employees

    console.log('==============================');
    console.log('ACTIVE EMPLOYEE PROCESSING');
    console.log('==============================');

    let processedEmployees = 0;

    let skippedEmployees = 0;

    let activePayroll = 0;

    const processedEmployeeIds = [];

    for (const employee of employees) {

        if (!employee.active) {

            skippedEmployees++;

            console.log(
                'Skipping Inactive Employee:',
                employee.id
            );

            continue;

        }

        processedEmployees++;

        processedEmployeeIds.push(employee.id);

        activePayroll += employee.salary;

        console.log(
            'Processing Employee:',
            employee.name
        );

    }

    console.log('Total Employees:', employees.length);
    console.log('Processed Employees:', processedEmployees);
    console.log('Skipped Employees:', skippedEmployees);
    console.log('Active Employee Payroll:', activePayroll);

    assert.equal(processedEmployees, 3);
    assert.equal(skippedEmployees, 2);
    assert.equal(activePayroll, 150000);

    assert.deepStrictEqual(
        processedEmployeeIds,
        ['EMP001', 'EMP002', 'EMP004']
    );


    // Exercise 6 - Skip invalid salary values

    console.log('==============================');
    console.log('SALARY DATA VALIDATION');
    console.log('==============================');

    const salaries = [
        50000,
        null,
        40000,
        -5000,
        undefined,
        60000,
        0,
        '45000',
        NaN,
        Infinity,
        35000
    ];

    let validSalaries = 0;

    let invalidSalaries = 0;

    let validSalaryTotal = 0;

    for (const salary of salaries) {

        if (
            typeof salary !== 'number' ||
            !Number.isFinite(salary) ||
            salary <= 0
        ) {

            invalidSalaries++;

            console.log('Skipping Invalid Salary:', salary);

            continue;

        }

        validSalaries++;

        validSalaryTotal += salary;

        console.log('Accepted Salary:', salary);

    }

    console.log('Total Salary Records:', salaries.length);
    console.log('Valid Salaries:', validSalaries);
    console.log('Invalid Salaries:', invalidSalaries);
    console.log('Valid Salary Total:', validSalaryTotal);

    assert.equal(validSalaries, 4);
    assert.equal(invalidSalaries, 7);
    assert.equal(validSalaryTotal, 185000);


    // Exercise 7 - Login retry simulation

    console.log('==============================');
    console.log('LOGIN RETRY TERMINATION');
    console.log('==============================');

    const loginResponses = [
        'Failed',
        'Failed',
        'Success',
        'Failed',
        'Success'
    ];

    let attempts = 0;

    let loginSuccessful = false;

    const maximumAttempts = 5;

    for (
        let i = 0;
        i < maximumAttempts && i < loginResponses.length;
        i++
    ) {

        attempts++;

        const response = loginResponses[i];

        console.log('Attempt:', attempts);
        console.log('Response:', response);

        if (response === 'Success') {

            loginSuccessful = true;

            console.log('Login Successful. Stopping Retries.');

            break;

        }

    }

    console.log('Total Attempts:', attempts);
    console.log('Login Successful:', loginSuccessful);

    console.log(
        'Unnecessary Attempts Avoided:',
        maximumAttempts - attempts
    );

    assert.equal(attempts, 3);
    assert.equal(loginSuccessful, true);


    // Exercise 8 - Search across multiple pages

    console.log('==============================');
    console.log('PAGINATION SEARCH');
    console.log('==============================');

    const pages = [
        ['EMP001', 'EMP002', 'EMP003'],
        ['EMP004', 'EMP005', 'EMP006'],
        ['EMP007', 'EMP008', 'EMP009']
    ];

    let pagesSearched = 0;

    let recordsSearched = 0;

    let targetFound = false;

    const searchTarget = 'EMP005';

    for (const records of pages) {

        pagesSearched++;

        console.log('Searching Page:', pagesSearched);

        for (const record of records) {

            recordsSearched++;

            console.log('Checking Record:', record);

            if (record === searchTarget) {

                targetFound = true;

                console.log('Target Found:', record);

                break;

            }

        }

        // Stop the outer loop as well

        if (targetFound) {

            break;

        }

    }

    console.log('Pages Searched:', pagesSearched);
    console.log('Records Searched:', recordsSearched);
    console.log('Target Found:', targetFound);

    assert.equal(pagesSearched, 2);
    assert.equal(recordsSearched, 5);
    assert.equal(targetFound, true);


    // Exercise 9 - Stop after a critical defect

    console.log('==============================');
    console.log('CRITICAL DEFECT TERMINATION');
    console.log('==============================');

    const testCases = [
        { id: 'TC001', result: 'Passed', critical: false },
        { id: 'TC002', result: 'Failed', critical: false },
        { id: 'TC003', result: 'Passed', critical: false },
        { id: 'TC004', result: 'Failed', critical: true },
        { id: 'TC005', result: 'Passed', critical: false },
        { id: 'TC006', result: 'Passed', critical: false }
    ];

    let executedTests = 0;

    let passedTests = 0;

    let failedTests = 0;

    let criticalDefectFound = false;

    for (const testCase of testCases) {

        executedTests++;

        console.log('Executing:', testCase.id);
        console.log('Result:', testCase.result);

        if (testCase.result === 'Passed') {

            passedTests++;

        } else {

            failedTests++;

            if (testCase.critical) {

                criticalDefectFound = true;

                console.log('Critical Defect:', testCase.id);

                console.log('Stopping Dependent Execution');

                break;

            }

        }

    }

    const unexecutedTests =
        testCases.length - executedTests;

    console.log('Planned Tests:', testCases.length);
    console.log('Executed Tests:', executedTests);
    console.log('Passed Tests:', passedTests);
    console.log('Failed Tests:', failedTests);
    console.log('Unexecuted Tests:', unexecutedTests);
    console.log('Critical Defect Found:', criticalDefectFound);

    assert.equal(executedTests, 4);
    assert.equal(passedTests, 2);
    assert.equal(failedTests, 2);
    assert.equal(unexecutedTests, 2);
    assert.equal(criticalDefectFound, true);


    // Exercise 10 - Break inside nested loops

    console.log('==============================');
    console.log('NESTED LOOP BREAK');
    console.log('==============================');

    const nestedResults = [];

    for (let i = 1; i <= 3; i++) {

        for (let j = 1; j <= 4; j++) {

            if (j === 3) {

                break;

            }

            nestedResults.push([i, j]);

            console.log('Outer:', i, '| Inner:', j);

        }

    }

    assert.deepStrictEqual(
        nestedResults,
        [
            [1, 1], [1, 2],
            [2, 1], [2, 2],
            [3, 1], [3, 2]
        ]
    );

    console.log(
        'Nested Loop Executions:',
        nestedResults.length
    );

    console.log('Inner Loop Break Validation: PASS');


    // Exercise 11 - Labelled break and continue

    console.log('==============================');
    console.log('LABELLED BREAK');
    console.log('==============================');

    const labelledBreakResults = [];

    outerLoop:
    for (let i = 1; i <= 3; i++) {

        for (let j = 1; j <= 3; j++) {

            if (i === 2 && j === 2) {

                console.log('Terminating Both Loops');

                break outerLoop;

            }

            labelledBreakResults.push([i, j]);

            console.log('Outer:', i, '| Inner:', j);

        }

    }

    assert.deepStrictEqual(
        labelledBreakResults,
        [
            [1, 1],
            [1, 2],
            [1, 3],
            [2, 1]
        ]
    );

    console.log(
        'Labelled Break Executions:',
        labelledBreakResults.length
    );


    console.log('===== LABELLED CONTINUE =====');

    const labelledContinueResults = [];

    nextGroup:
    for (let i = 1; i <= 3; i++) {

        for (let j = 1; j <= 3; j++) {

            if (j === 2) {

                continue nextGroup;

            }

            labelledContinueResults.push([i, j]);

            console.log('Outer:', i, '| Inner:', j);

        }

    }

    assert.deepStrictEqual(
        labelledContinueResults,
        [
            [1, 1],
            [2, 1],
            [3, 1]
        ]
    );

    console.log(
        'Labelled Continue Executions:',
        labelledContinueResults.length
    );


    // Exercise 12 - Continue with while loop

    console.log('==============================');
    console.log('WHILE LOOP CONTINUE');
    console.log('==============================');

    let counter = 0;

    const whileResults = [];

    while (counter < 10) {

        // Update before a possible continue

        counter++;

        if (counter % 2 === 0) {

            continue;

        }

        whileResults.push(counter);

        console.log('Processed Number:', counter);

    }

    assert.equal(counter, 10);

    assert.deepStrictEqual(
        whileResults,
        [1, 3, 5, 7, 9]
    );

    console.log('Final Counter:', counter);
    console.log('While Continue Validation: PASS');


    // Exercise 13 - Combined scenario validation

    console.log('==============================');
    console.log('COMBINED LOOP CONTROL VALIDATION');
    console.log('==============================');

    const scenarios = [
        {
            id: 'BRC_001',
            input: [1, 2, 3, 4, 5],
            action: 'break',
            target: 3,
            expected: [1, 2]
        },
        {
            id: 'BRC_002',
            input: [1, 2, 3, 4, 5],
            action: 'continue',
            target: 3,
            expected: [1, 2, 4, 5]
        },
        {
            id: 'BRC_003',
            input: [1, 2, 3],
            action: 'break',
            target: 1,
            expected: []
        },
        {
            id: 'BRC_004',
            input: [1, 2, 3],
            action: 'break',
            target: 3,
            expected: [1, 2]
        },
        {
            id: 'BRC_005',
            input: [1, 2, 3],
            action: 'break',
            target: 99,
            expected: [1, 2, 3]
        },
        {
            id: 'BRC_006',
            input: [1, 2, 2, 3],
            action: 'continue',
            target: 2,
            expected: [1, 3]
        },
        {
            id: 'BRC_007',
            input: [],
            action: 'break',
            target: 1,
            expected: []
        },
        {
            id: 'BRC_008',
            input: [0, false, null, 1],
            action: 'continue',
            target: false,
            expected: [0, null, 1]
        },
        {
            id: 'BRC_009',
            input: ['HR', 'QA', 'DEV'],
            action: 'break',
            target: 'QA',
            expected: ['HR']
        },
        {
            id: 'BRC_010',
            input: ['HR', 'QA', 'DEV'],
            action: 'continue',
            target: 'QA',
            expected: ['HR', 'DEV']
        }
    ];

    let passedScenarios = 0;

    let totalProcessedValues = 0;

    for (const scenario of scenarios) {

        const actual = [];

        for (const value of scenario.input) {

            if (
                scenario.action === 'break' &&
                value === scenario.target
            ) {

                break;

            }

            if (
                scenario.action === 'continue' &&
                value === scenario.target
            ) {

                continue;

            }

            actual.push(value);

        }

        assert.deepStrictEqual(
            actual,
            scenario.expected,
            scenario.id + ' failed'
        );

        totalProcessedValues += actual.length;

        passedScenarios++;

        console.log('Scenario ID:', scenario.id);
        console.log('Action:', scenario.action);
        console.log('Expected Values:', scenario.expected);
        console.log('Actual Values:', actual);
        console.log('Result: PASS');
        console.log('------------------------------');

    }

    assert.equal(passedScenarios, 10);
    assert.equal(totalProcessedValues, 19);


    // Final execution summary

    console.log('==============================');
    console.log('BREAK AND CONTINUE VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);
    console.log('Passed Scenarios:', passedScenarios);

    console.log(
        'Failed Scenarios:',
        scenarios.length - passedScenarios
    );

    console.log(
        'Total Processed Values:',
        totalProcessedValues
    );

    console.log(
        'Scenario Pass Rate:',
        passedScenarios / scenarios.length * 100 + '%'
    );

    console.log('Basic Break Validation: true');
    console.log('Basic Continue Validation: true');
    console.log('Odd Number Validation: true');
    console.log('Employee Search Validation: true');
    console.log('Active Employee Validation: true');
    console.log('Salary Data Validation: true');
    console.log('Login Retry Validation: true');
    console.log('Pagination Search Validation: true');
    console.log('Critical Defect Validation: true');
    console.log('Nested Break Validation: true');
    console.log('Labelled Break Validation: true');
    console.log('Labelled Continue Validation: true');
    console.log('While Continue Validation: true');

    console.log('All Final Assertions: PASSED');

    console.log('==============================');
    console.log('Break and Continue Exercise Completed');
    console.log('==============================');
}



// LESSON 25.8 - Loops with Arrays and Objects

{
    const assert = require('node:assert/strict');

    console.log('==============================');
    console.log('LESSON 25.8 - ARRAYS AND OBJECTS');
    console.log('==============================');


    // Common employee test data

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
            department: null,
            salary: 70000,
            balance: 15,
            active: true
        }
    ];


    // Exercise 1 - Filter active employees

    console.log('===== ACTIVE EMPLOYEE FILTERING =====');

    const activeEmployees = [];

    for (const employee of employees) {

        if (employee.active === true) {

            activeEmployees.push(employee);

            console.log(
                'Active Employee:',
                employee.name
            );

        }

    }

    const activeEmployeeIds = [];

    for (const employee of activeEmployees) {

        activeEmployeeIds.push(employee.id);

    }

    assert.deepStrictEqual(
        activeEmployeeIds,
        ['EMP001', 'EMP002', 'EMP004', 'EMP006']
    );

    console.log('Total Employees:', employees.length);
    console.log('Active Employees:', activeEmployees.length);
    console.log('Inactive Employees:', employees.length - activeEmployees.length);

    console.log('Employee Filtering: PASS');


    // Exercise 2 - Multiple filtering conditions

    console.log('==============================');
    console.log('MULTIPLE CONDITION FILTERING');
    console.log('==============================');

    const eligibleEmployees = [];

    for (const employee of employees) {

        if (
            employee.active &&
            employee.salary >= 50000 &&
            employee.balance > 0
        ) {

            eligibleEmployees.push(employee.id);

            console.log(
                'Eligible Employee:',
                employee.name
            );

        }

    }

    assert.deepStrictEqual(
        eligibleEmployees,
        ['EMP001', 'EMP004', 'EMP006']
    );

    console.log('Eligible Employees:', eligibleEmployees.length);
    console.log('Multiple Condition Filtering: PASS');


    // Exercise 3 - Transform employee records

    console.log('==============================');
    console.log('EMPLOYEE DATA TRANSFORMATION');
    console.log('==============================');

    const transformedEmployees = [];

    for (const employee of employees) {

        const transformed = {

            employeeId: employee.id,

            employeeName: employee.name,

            department:
                employee.department ?? 'Unassigned',

            status:
                employee.active ? 'Active' : 'Inactive',

            annualSalary:
                employee.salary * 12,

            leaveBalance:
                employee.balance

        };

        transformedEmployees.push(transformed);

        console.log(transformed);

    }

    assert.equal(transformedEmployees.length, 6);

    assert.equal(
        transformedEmployees[0].annualSalary,
        600000
    );

    assert.equal(
        transformedEmployees[1].leaveBalance,
        0
    );

    assert.equal(
        transformedEmployees[2].status,
        'Inactive'
    );

    assert.equal(
        transformedEmployees[5].department,
        'Unassigned'
    );

    assert.equal(
        transformedEmployees[5].annualSalary,
        840000
    );

    // Confirm original data remains unchanged

    assert.equal(employees[5].department, null);

    console.log('Original Data Preserved: true');
    console.log('Data Transformation: PASS');


    // Exercise 4 - Search employee records

    console.log('==============================');
    console.log('EMPLOYEE SEARCH VALIDATION');
    console.log('==============================');

    const searchScenarios = [
        {
            id: 'EMP001',
            expected: 'Robert James'
        },
        {
            id: 'EMP003',
            expected: 'David Smith'
        },
        {
            id: 'EMP006',
            expected: 'Michael Johnson'
        },
        {
            id: 'EMP999',
            expected: 'Employee Not Found'
        }
    ];

    let searchValidations = 0;

    for (const scenario of searchScenarios) {

        let foundEmployee = null;

        for (const employee of employees) {

            if (employee.id === scenario.id) {

                foundEmployee = employee;

                break;

            }

        }

        const actual =
            foundEmployee?.name ?? 'Employee Not Found';

        assert.equal(actual, scenario.expected);

        searchValidations++;

        console.log('Search ID:', scenario.id);
        console.log('Expected:', scenario.expected);
        console.log('Actual:', actual);
        console.log('Result: PASS');

    }

    assert.equal(searchValidations, 4);


    // Exercise 5 - Salary sorting

    console.log('==============================');
    console.log('SALARY SORTING VALIDATION');
    console.log('==============================');

    // Create copies to preserve original array order

    const ascendingEmployees =
        [...employees].sort(
            (a, b) => a.salary - b.salary
        );

    const descendingEmployees =
        [...employees].sort(
            (a, b) => b.salary - a.salary
        );

    const ascendingSalaries = [];
    const descendingSalaries = [];

    for (const employee of ascendingEmployees) {

        ascendingSalaries.push(employee.salary);

    }

    for (const employee of descendingEmployees) {

        descendingSalaries.push(employee.salary);

    }

    assert.deepStrictEqual(
        ascendingSalaries,
        [35000, 40000, 45000, 50000, 60000, 70000]
    );

    assert.deepStrictEqual(
        descendingSalaries,
        [70000, 60000, 50000, 45000, 40000, 35000]
    );

    let ascendingValid = true;
    let descendingValid = true;

    for (let i = 1; i < ascendingSalaries.length; i++) {

        if (
            ascendingSalaries[i] <
            ascendingSalaries[i - 1]
        ) {

            ascendingValid = false;

        }

    }

    for (let i = 1; i < descendingSalaries.length; i++) {

        if (
            descendingSalaries[i] >
            descendingSalaries[i - 1]
        ) {

            descendingValid = false;

        }

    }

    assert.equal(ascendingValid, true);
    assert.equal(descendingValid, true);

    assert.equal(employees[0].id, 'EMP001');

    console.log('Ascending Salaries:', ascendingSalaries);
    console.log('Descending Salaries:', descendingSalaries);
    console.log('Ascending Order Validation:', ascendingValid);
    console.log('Descending Order Validation:', descendingValid);
    console.log('Original Array Order Preserved: true');


    // Exercise 6 - Duplicate detection

    console.log('==============================');
    console.log('DUPLICATE EMPLOYEE DETECTION');
    console.log('==============================');

    const employeeIds = [
        'EMP001',
        'EMP002',
        'EMP003',
        'EMP002',
        'EMP004',
        'EMP001',
        'EMP005',
        'EMP002'
    ];

    const seenIds = new Set();
    const duplicateIds = new Set();

    let duplicateOccurrences = 0;

    for (const id of employeeIds) {

        if (seenIds.has(id)) {

            duplicateOccurrences++;

            duplicateIds.add(id);

            console.log('Duplicate Detected:', id);

        } else {

            seenIds.add(id);

        }

    }

    assert.equal(employeeIds.length, 8);
    assert.equal(seenIds.size, 5);
    assert.equal(duplicateIds.size, 2);
    assert.equal(duplicateOccurrences, 3);

    assert.deepStrictEqual(
        [...duplicateIds],
        ['EMP002', 'EMP001']
    );

    console.log('Total Records:', employeeIds.length);
    console.log('Unique Employee IDs:', seenIds.size);
    console.log('Distinct Duplicate IDs:', duplicateIds.size);
    console.log('Duplicate Occurrences:', duplicateOccurrences);
    console.log('Duplicate IDs:', [...duplicateIds]);

    console.log('Duplicate Detection: PASS');


    // Exercise 7 - Group employees by department

    console.log('==============================');
    console.log('DEPARTMENT GROUPING');
    console.log('==============================');

    const departmentGroups = {};

    for (const employee of employees) {

        const department =
            employee.department ?? 'Unassigned';

        if (!Object.hasOwn(departmentGroups, department)) {

            departmentGroups[department] = [];

        }

        departmentGroups[department].push(employee.id);

    }

    for (const department in departmentGroups) {

        if (Object.hasOwn(departmentGroups, department)) {

            console.log('Department:', department);

            console.log(
                'Employees:',
                departmentGroups[department]
            );

        }

    }

    assert.deepStrictEqual(
        departmentGroups,
        {
            Development: ['EMP001', 'EMP004'],
            QA: ['EMP002', 'EMP005'],
            HR: ['EMP003'],
            Unassigned: ['EMP006']
        }
    );

    console.log('Total Groups:', Object.keys(departmentGroups).length);
    console.log('Department Grouping: PASS');


    // Exercise 8 - Payroll and leave aggregation

    console.log('==============================');
    console.log('EMPLOYEE DATA AGGREGATION');
    console.log('==============================');

    let totalPayroll = 0;
    let activePayroll = 0;
    let inactivePayroll = 0;
    let totalLeaveBalance = 0;
    let zeroBalanceEmployees = 0;

    for (const employee of employees) {

        totalPayroll += employee.salary;

        totalLeaveBalance += employee.balance;

        if (employee.active) {

            activePayroll += employee.salary;

        } else {

            inactivePayroll += employee.salary;

        }

        if (employee.balance === 0) {

            zeroBalanceEmployees++;

        }

    }

    const averageSalary =
        totalPayroll / employees.length;

    assert.equal(totalPayroll, 300000);
    assert.equal(activePayroll, 220000);
    assert.equal(inactivePayroll, 80000);
    assert.equal(totalLeaveBalance, 50);
    assert.equal(zeroBalanceEmployees, 1);
    assert.equal(averageSalary, 50000);

    assert.equal(
        activePayroll + inactivePayroll,
        totalPayroll
    );

    console.log('Total Payroll:', totalPayroll);
    console.log('Active Payroll:', activePayroll);
    console.log('Inactive Payroll:', inactivePayroll);
    console.log('Average Salary:', averageSalary);
    console.log('Total Leave Balance:', totalLeaveBalance);
    console.log('Zero Balance Employees:', zeroBalanceEmployees);
    console.log('Aggregation Validation: PASS');


    // Exercise 9 - Required field validation

    console.log('==============================');
    console.log('EMPLOYEE REQUIRED FIELD VALIDATION');
    console.log('==============================');

    const registrationRecords = [
        {
            id: 'REG001',
            name: 'Robert',
            email: 'robert@example.com'
        },
        {
            id: 'REG002',
            name: '',
            email: 'sarah@example.com'
        },
        {
            id: 'REG003',
            name: 'David',
            email: null
        },
        {
            id: 'REG004',
            name: '   ',
            email: ''
        },
        {
            id: 'REG005',
            name: 'Emily',
            email: 'emily@example.com'
        },
        {
            id: 'REG006',
            name: 'Michael'
        }
    ];

    const requiredFields = ['id', 'name', 'email'];

    let validRecords = 0;
    let invalidRecords = 0;

    const validationErrors = [];

    for (const record of registrationRecords) {

        const errors = [];

        for (const field of requiredFields) {

            if (
                !Object.hasOwn(record, field) ||
                typeof record[field] !== 'string' ||
                record[field].trim() === ''
            ) {

                errors.push(field);

            }

        }

        if (errors.length > 0) {

            invalidRecords++;

            validationErrors.push({
                id: record.id,
                fields: errors
            });

        } else {

            validRecords++;

        }

        console.log('Record:', record.id);
        console.log('Invalid Fields:', errors);
        console.log(
            'Status:',
            errors.length === 0 ? 'Valid' : 'Invalid'
        );

    }

    assert.equal(validRecords, 2);
    assert.equal(invalidRecords, 4);

    assert.deepStrictEqual(
        validationErrors,
        [
            { id: 'REG002', fields: ['name'] },
            { id: 'REG003', fields: ['email'] },
            { id: 'REG004', fields: ['name', 'email'] },
            { id: 'REG006', fields: ['email'] }
        ]
    );

    console.log('Valid Records:', validRecords);
    console.log('Invalid Records:', invalidRecords);
    console.log('Required Field Validation: PASS');


    // Exercise 10 - Expected vs actual object comparison

    console.log('==============================');
    console.log('OBJECT COMPARISON VALIDATION');
    console.log('==============================');

    const expectedEmployee = {
        id: 'EMP001',
        name: 'Robert James',
        salary: 50000,
        balance: 12,
        active: true
    };

    const actualEmployee = {
        id: 'EMP001',
        name: 'Robert James',
        salary: 55000,
        balance: 10,
        active: true
    };

    const mismatches = [];

    let matchedFields = 0;

    for (const key of Object.keys(expectedEmployee)) {

        const expected = expectedEmployee[key];
        const actual = actualEmployee[key];

        if (
            Object.hasOwn(actualEmployee, key) &&
            expected === actual
        ) {

            matchedFields++;

        } else {

            mismatches.push({
                field: key,
                expected,
                actual
            });

        }

    }

    assert.equal(matchedFields, 3);
    assert.equal(mismatches.length, 2);

    assert.deepStrictEqual(
        mismatches,
        [
            {
                field: 'salary',
                expected: 50000,
                actual: 55000
            },
            {
                field: 'balance',
                expected: 12,
                actual: 10
            }
        ]
    );

    console.log('Matched Fields:', matchedFields);
    console.log('Mismatched Fields:', mismatches.length);
    console.log('Mismatch Details:', mismatches);
    console.log('Mismatch Detection: PASS');


    // Exercise 11 - Array methods comparison

    console.log('==============================');
    console.log('ARRAY METHOD VALIDATION');
    console.log('==============================');

    const filtered = employees.filter(
        employee => employee.active
    );

    const mapped = employees.map(
        employee => employee.id
    );

    const found = employees.find(
        employee => employee.id === 'EMP003'
    );

    const foundIndex = employees.findIndex(
        employee => employee.id === 'EMP003'
    );

    const missingIndex = employees.findIndex(
        employee => employee.id === 'EMP999'
    );

    const hasInactiveEmployee = employees.some(
        employee => employee.active === false
    );

    const allSalariesValid = employees.every(
        employee =>
            Number.isFinite(employee.salary) &&
            employee.salary > 0
    );

    const reducedPayroll = employees.reduce(
        (sum, employee) => sum + employee.salary,
        0
    );

    let forEachCount = 0;

    employees.forEach(employee => {

        forEachCount++;

        console.log('Processing:', employee.id);

    });

    assert.deepStrictEqual(filtered, activeEmployees);

    assert.deepStrictEqual(
        mapped,
        [
            'EMP001',
            'EMP002',
            'EMP003',
            'EMP004',
            'EMP005',
            'EMP006'
        ]
    );

    assert.equal(found?.name, 'David Smith');
    assert.equal(foundIndex, 2);
    assert.equal(missingIndex, -1);
    assert.equal(hasInactiveEmployee, true);
    assert.equal(allSalariesValid, true);
    assert.equal(reducedPayroll, totalPayroll);
    assert.equal(forEachCount, 6);

    console.log('Filter Result Count:', filtered.length);
    console.log('Mapped Employee IDs:', mapped);
    console.log('Find Result:', found?.name);
    console.log('Found Index:', foundIndex);
    console.log('Missing Index:', missingIndex);
    console.log('Some Validation:', hasInactiveEmployee);
    console.log('Every Validation:', allSalariesValid);
    console.log('Reduce Payroll:', reducedPayroll);
    console.log('ForEach Iterations:', forEachCount);
    console.log('Array Methods Validation: PASS');


    // Exercise 12 - Generate data-driven test scenarios

    console.log('==============================');
    console.log('DYNAMIC TEST DATA GENERATION');
    console.log('==============================');

    const testScenarios = [];

    for (const employee of employees) {

        const scenario = {

            testId:
                'DATA_' +
                String(testScenarios.length + 1)
                    .padStart(3, '0'),

            employeeId: employee.id,

            expectedName: employee.name,

            expectedAccess:
                employee.active ? 'Granted' : 'Denied',

            expectedLeaveBalance:
                employee.balance,

            expectedDepartment:
                employee.department ?? 'Unassigned'

        };

        testScenarios.push(scenario);

        console.log(scenario);

    }

    assert.equal(testScenarios.length, 6);

    assert.equal(
        testScenarios[0].testId,
        'DATA_001'
    );

    assert.equal(
        testScenarios[5].testId,
        'DATA_006'
    );

    assert.equal(
        testScenarios[1].expectedLeaveBalance,
        0
    );

    assert.equal(
        testScenarios[2].expectedAccess,
        'Denied'
    );

    assert.equal(
        testScenarios[5].expectedDepartment,
        'Unassigned'
    );

    console.log('Generated Test Scenarios:', testScenarios.length);
    console.log('Test Data Generation: PASS');


    // Exercise 13 - Combined array validation

    console.log('==============================');
    console.log('COMBINED ARRAY VALIDATION');
    console.log('==============================');

    const scenarios = [
        {
            id: 'ARR_001',
            input: [10, 20, 30, 40, 50],
            minimum: 30,
            expected: [30, 40, 50]
        },
        {
            id: 'ARR_002',
            input: [0, 10, 20],
            minimum: 0,
            expected: [0, 10, 20]
        },
        {
            id: 'ARR_003',
            input: [-10, -5, 0, 5],
            minimum: 0,
            expected: [0, 5]
        },
        {
            id: 'ARR_004',
            input: [],
            minimum: 10,
            expected: []
        },
        {
            id: 'ARR_005',
            input: [10, 20, 30],
            minimum: 100,
            expected: []
        },
        {
            id: 'ARR_006',
            input: [50, 50, 60],
            minimum: 50,
            expected: [50, 50, 60]
        },
        {
            id: 'ARR_007',
            input: [100],
            minimum: 100,
            expected: [100]
        },
        {
            id: 'ARR_008',
            input: [0, false, null, 10, '20'],
            minimum: 0,
            expected: [0, 10]
        }
    ];

    let passedScenarios = 0;
    let totalInputRecords = 0;
    let totalMatchingRecords = 0;

    for (const scenario of scenarios) {

        const actual = [];

        for (const value of scenario.input) {

            totalInputRecords++;

            if (
                typeof value === 'number' &&
                Number.isFinite(value) &&
                value >= scenario.minimum
            ) {

                actual.push(value);

            }

        }

        assert.deepStrictEqual(
            actual,
            scenario.expected,
            scenario.id + ' failed'
        );

        totalMatchingRecords += actual.length;
        passedScenarios++;

        console.log('Scenario ID:', scenario.id);
        console.log('Expected:', scenario.expected);
        console.log('Actual:', actual);
        console.log('Result: PASS');
        console.log('------------------------------');

    }

    assert.equal(passedScenarios, 8);
    assert.equal(totalInputRecords, 24);
    assert.equal(totalMatchingRecords, 14);


    // Final execution summary

    console.log('==============================');
    console.log('ARRAY AND OBJECT LOOP VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', scenarios.length);
    console.log('Passed Scenarios:', passedScenarios);

    console.log(
        'Failed Scenarios:',
        scenarios.length - passedScenarios
    );

    console.log('Total Input Records:', totalInputRecords);
    console.log('Total Matching Records:', totalMatchingRecords);

    console.log(
        'Scenario Pass Rate:',
        passedScenarios / scenarios.length * 100 + '%'
    );

    console.log('Employee Filtering: PASS');
    console.log('Multiple Condition Filtering: PASS');
    console.log('Data Transformation: PASS');
    console.log('Employee Search: PASS');
    console.log('Sorting Validation: PASS');
    console.log('Duplicate Detection: PASS');
    console.log('Department Grouping: PASS');
    console.log('Data Aggregation: PASS');
    console.log('Required Field Validation: PASS');
    console.log('Object Comparison: PASS');
    console.log('Array Methods Validation: PASS');
    console.log('Test Data Generation: PASS');

    console.log('All Final Assertions: PASSED');

    console.log('==============================');
    console.log('Array and Object Loop Exercise Completed');
    console.log('==============================');
}



// LESSON 25.9 - Loops and Asynchronous Execution

{
    const assert = require('node:assert/strict');

    async function runAsyncExercises() {

        console.log('==============================');
        console.log('LESSON 25.9 - ASYNC LOOPS');
        console.log('==============================');


        // Reusable delay function

        function delay(milliseconds) {

            return new Promise(resolve => {

                setTimeout(resolve, milliseconds);

            });

        }


        // Exercise 1 - Basic asynchronous execution

        console.log('===== BASIC ASYNC EXECUTION =====');

        const basicOrder = [];

        basicOrder.push('Started');

        console.log('Operation Started');

        await delay(100);

        basicOrder.push('Completed');

        console.log('Operation Completed');

        assert.deepStrictEqual(
            basicOrder,
            ['Started', 'Completed']
        );


        // Exercise 2 - Promise resolution

        console.log('==============================');
        console.log('PROMISE RESOLUTION');
        console.log('==============================');

        async function getEmployeeName() {

            await delay(100);

            return 'Robert James';

        }

        const employeePromise = getEmployeeName();

        assert.equal(
            employeePromise instanceof Promise,
            true
        );

        const employeeName = await employeePromise;

        assert.equal(employeeName, 'Robert James');

        console.log('Employee Name:', employeeName);
        console.log('Promise Resolution: PASS');


        // Exercise 3 - Sequential for...of loop

        console.log('==============================');
        console.log('SEQUENTIAL FOR OF LOOP');
        console.log('==============================');

        const tasks = [
            { id: 'TASK001', duration: 300 },
            { id: 'TASK002', duration: 100 },
            { id: 'TASK003', duration: 200 }
        ];

        const sequentialResults = [];

        const sequentialStart = Date.now();

        for (const task of tasks) {

            console.log('Starting:', task.id);

            await delay(task.duration);

            sequentialResults.push(task.id);

            console.log('Completed:', task.id);

        }

        const sequentialDuration =
            Date.now() - sequentialStart;

        assert.deepStrictEqual(
            sequentialResults,
            ['TASK001', 'TASK002', 'TASK003']
        );

        console.log(
            'Sequential Results:',
            sequentialResults
        );

        console.log(
            'Sequential Duration:',
            sequentialDuration + ' ms'
        );


        // Exercise 4 - Traditional asynchronous for loop

        console.log('==============================');
        console.log('ASYNC FOR LOOP');
        console.log('==============================');

        const processedNumbers = [];

        for (let i = 1; i <= 5; i++) {

            await delay(50);

            processedNumbers.push(i);

            console.log('Processed Number:', i);

        }

        assert.deepStrictEqual(
            processedNumbers,
            [1, 2, 3, 4, 5]
        );

        console.log('Async For Loop: PASS');


        // Exercise 5 - Parallel execution

        console.log('==============================');
        console.log('PARALLEL EXECUTION');
        console.log('==============================');

        const completionOrder = [];

        const parallelStart = Date.now();

        const promises = tasks.map(async task => {

            console.log('Starting:', task.id);

            await delay(task.duration);

            completionOrder.push(task.id);

            console.log('Completed:', task.id);

            return task.id;

        });

        const parallelResults =
            await Promise.all(promises);

        const parallelDuration =
            Date.now() - parallelStart;

        assert.deepStrictEqual(
            parallelResults,
            ['TASK001', 'TASK002', 'TASK003']
        );

        assert.deepStrictEqual(
            [...completionOrder].sort(),
            ['TASK001', 'TASK002', 'TASK003']
        );

        console.log(
            'Actual Completion Order:',
            completionOrder
        );

        console.log(
            'Promise.all Result Order:',
            parallelResults
        );

        console.log(
            'Parallel Duration:',
            parallelDuration + ' ms'
        );

        console.log('Parallel Execution: PASS');


        // Exercise 6 - Timing comparison

        console.log('==============================');
        console.log('EXECUTION TIME COMPARISON');
        console.log('==============================');

        const theoreticalSequential =
            tasks.reduce(
                (sum, task) => sum + task.duration,
                0
            );

        const theoreticalParallel =
            Math.max(
                ...tasks.map(task => task.duration)
            );

        assert.equal(theoreticalSequential, 600);
        assert.equal(theoreticalParallel, 300);

        console.log(
            'Theoretical Sequential Duration:',
            theoreticalSequential + ' ms'
        );

        console.log(
            'Theoretical Parallel Duration:',
            theoreticalParallel + ' ms'
        );

        console.log(
            'Actual Sequential Duration:',
            sequentialDuration + ' ms'
        );

        console.log(
            'Actual Parallel Duration:',
            parallelDuration + ' ms'
        );

        console.log(
            'Actual Time Difference:',
            sequentialDuration - parallelDuration + ' ms'
        );

        // Actual timings can vary by system.
        // Do not assert exact measured durations.


        // Exercise 7 - Employee data processing

        console.log('==============================');
        console.log('ASYNC EMPLOYEE DATA PROCESSING');
        console.log('==============================');

        const employees = [
            {
                id: 'EMP001',
                name: 'Robert James',
                salary: 50000,
                active: true,
                balance: 12
            },
            {
                id: 'EMP002',
                name: 'Sarah Wilson',
                salary: 40000,
                active: true,
                balance: 0
            },
            {
                id: 'EMP003',
                name: 'David Smith',
                salary: 45000,
                active: false,
                balance: 8
            },
            {
                id: 'EMP004',
                name: 'James Martin',
                salary: 60000,
                active: true,
                balance: 5
            }
        ];

        async function processEmployee(employee) {

            await delay(50);

            return {
                id: employee.id,
                name: employee.name,
                annualSalary: employee.salary * 12,
                active: employee.active,
                leaveBalance: employee.balance
            };

        }

        const processedEmployees = [];

        for (const employee of employees) {

            const result =
                await processEmployee(employee);

            processedEmployees.push(result);

            console.log(result);

        }

        assert.equal(processedEmployees.length, 4);

        assert.equal(
            processedEmployees[0].annualSalary,
            600000
        );

        assert.equal(
            processedEmployees[1].leaveBalance,
            0
        );

        assert.equal(
            processedEmployees[2].active,
            false
        );

        console.log(
            'Processed Employees:',
            processedEmployees.length
        );

        console.log('Employee Processing: PASS');


        // Exercise 8 - Data-driven login validation

        console.log('==============================');
        console.log('ASYNC LOGIN VALIDATION');
        console.log('==============================');

        const loginScenarios = [
            {
                id: 'ASY_001',
                username: 'TestUser',
                password: 'Test@123',
                expected: 'Success'
            },
            {
                id: 'ASY_002',
                username: 'WrongUser',
                password: 'Test@123',
                expected: 'Rejected'
            },
            {
                id: 'ASY_003',
                username: 'TestUser',
                password: 'WrongPassword',
                expected: 'Rejected'
            },
            {
                id: 'ASY_004',
                username: '',
                password: 'Test@123',
                expected: 'Rejected'
            },
            {
                id: 'ASY_005',
                username: 'TestUser',
                password: '',
                expected: 'Rejected'
            },
            {
                id: 'ASY_006',
                username: 'TestUser',
                password: 'Test@123',
                expected: 'Success'
            }
        ];

        async function simulateLogin(scenario) {

            await delay(50);

            if (
                scenario.username === 'TestUser' &&
                scenario.password === 'Test@123'
            ) {

                return 'Success';

            }

            return 'Rejected';

        }

        let validatedLogins = 0;
        let successfulLogins = 0;
        let rejectedLogins = 0;

        for (const scenario of loginScenarios) {

            const actual =
                await simulateLogin(scenario);

            assert.equal(
                actual,
                scenario.expected,
                scenario.id + ' failed'
            );

            if (actual === 'Success') {

                successfulLogins++;

            } else {

                rejectedLogins++;

            }

            validatedLogins++;

            console.log('Scenario:', scenario.id);
            console.log('Expected:', scenario.expected);
            console.log('Actual:', actual);
            console.log('Result: PASS');

        }

        assert.equal(validatedLogins, 6);
        assert.equal(successfulLogins, 2);
        assert.equal(rejectedLogins, 4);

        console.log('Validated Logins:', validatedLogins);
        console.log('Successful Logins:', successfulLogins);
        console.log('Rejected Logins:', rejectedLogins);


        // Exercise 9 - Asynchronous retry mechanism

        console.log('==============================');
        console.log('ASYNC RETRY MECHANISM');
        console.log('==============================');

        const retryResponses = [
            'Pending',
            'Pending',
            'Completed'
        ];

        const maximumAttempts = 5;

        let attempts = 0;
        let operationCompleted = false;

        while (
            !operationCompleted &&
            attempts < maximumAttempts &&
            attempts < retryResponses.length
        ) {

            await delay(50);

            const response =
                retryResponses[attempts];

            attempts++;

            console.log('Attempt:', attempts);
            console.log('Response:', response);

            if (response === 'Completed') {

                operationCompleted = true;

            }

        }

        assert.equal(attempts, 3);
        assert.equal(operationCompleted, true);

        console.log('Total Attempts:', attempts);
        console.log('Operation Completed:', operationCompleted);
        console.log('Retry Validation: PASS');


        // Exercise 10 - Asynchronous error handling

        console.log('==============================');
        console.log('ASYNC ERROR HANDLING');
        console.log('==============================');

        async function fetchEmployee(id) {

            await delay(50);

            const employee = employees.find(
                item => item.id === id
            );

            if (!employee) {

                throw new Error('Employee Not Found');

            }

            return employee;

        }

        const searchIds = [
            'EMP001',
            'EMP999',
            'EMP002',
            'EMP888',
            'EMP004'
        ];

        let successfulRequests = 0;
        let failedRequests = 0;

        const errors = [];

        for (const id of searchIds) {

            try {

                const employee =
                    await fetchEmployee(id);

                successfulRequests++;

                console.log(
                    'Employee Found:',
                    employee.name
                );

            } catch (error) {

                failedRequests++;

                errors.push({
                    id,
                    message: error.message
                });

                console.log(
                    'Handled Error:',
                    id,
                    error.message
                );

            }

        }

        assert.equal(successfulRequests, 3);
        assert.equal(failedRequests, 2);

        assert.deepStrictEqual(
            errors,
            [
                {
                    id: 'EMP999',
                    message: 'Employee Not Found'
                },
                {
                    id: 'EMP888',
                    message: 'Employee Not Found'
                }
            ]
        );

        console.log('Successful Requests:', successfulRequests);
        console.log('Failed Requests:', failedRequests);
        console.log('Error Handling: PASS');


        // Exercise 11 - Promise.allSettled()

        console.log('==============================');
        console.log('PROMISE ALL SETTLED');
        console.log('==============================');

        const requestIds = [
            'EMP001',
            'EMP999',
            'EMP003',
            'EMP004'
        ];

        const requestPromises = requestIds.map(
            id => fetchEmployee(id)
        );

        const settledResults =
            await Promise.allSettled(requestPromises);

        let fulfilledCount = 0;
        let rejectedCount = 0;

        for (
            const [index, result]
            of settledResults.entries()
        ) {

            console.log(
                'Employee ID:',
                requestIds[index]
            );

            console.log('Status:', result.status);

            if (result.status === 'fulfilled') {

                fulfilledCount++;

                console.log(
                    'Employee Name:',
                    result.value.name
                );

            } else {

                rejectedCount++;

                console.log(
                    'Error:',
                    result.reason.message
                );

            }

        }

        assert.equal(fulfilledCount, 3);
        assert.equal(rejectedCount, 1);

        console.log('Fulfilled Promises:', fulfilledCount);
        console.log('Rejected Promises:', rejectedCount);
        console.log('All Settled Validation: PASS');


        // Exercise 12 - Incorrect async forEach pattern

        console.log('==============================');
        console.log('ASYNC FOREACH BEHAVIOUR');
        console.log('==============================');

        const numbers = [1, 2, 3];

        const incorrectResults = [];
        const pendingOperations = [];

        numbers.forEach(number => {

            const operation = (async () => {

                await delay(100);

                incorrectResults.push(number);

            })();

            pendingOperations.push(operation);

        });

        // forEach itself does not wait for async work.

        const immediateCount =
            incorrectResults.length;

        console.log(
            'Immediately Completed:',
            immediateCount
        );

        assert.equal(immediateCount, 0);

        // Wait for pending operations to finish
        // so they do not affect subsequent exercises.

        await Promise.all(pendingOperations);

        assert.equal(incorrectResults.length, 3);

        console.log(
            'Eventually Completed:',
            incorrectResults.length
        );

        console.log('ForEach Behaviour Verified: PASS');


        // Exercise 13 - Correct async loop execution

        console.log('==============================');
        console.log('CORRECT ASYNC LOOP');
        console.log('==============================');

        const correctResults = [];

        for (const number of numbers) {

            await delay(50);

            correctResults.push(number);

            console.log('Completed Number:', number);

        }

        assert.deepStrictEqual(
            correctResults,
            [1, 2, 3]
        );

        console.log(
            'Completed Before Next Step:',
            correctResults.length
        );

        // Correct parallel alternative

        const parallelNumbers = await Promise.all(

            numbers.map(async number => {

                await delay(50);

                return number * 2;

            })

        );

        assert.deepStrictEqual(
            parallelNumbers,
            [2, 4, 6]
        );

        console.log(
            'Parallel Transformation:',
            parallelNumbers
        );

        console.log('Correct Async Loop: PASS');


        // Exercise 14 - Combined scenario validation

        console.log('==============================');
        console.log('COMBINED ASYNC VALIDATION');
        console.log('==============================');

        const scenarios = [
            {
                id: 'ASL_001',
                input: [1, 2, 3],
                mode: 'sequential',
                expected: [2, 4, 6]
            },
            {
                id: 'ASL_002',
                input: [10, 20, 30],
                mode: 'parallel',
                expected: [20, 40, 60]
            },
            {
                id: 'ASL_003',
                input: [],
                mode: 'sequential',
                expected: []
            },
            {
                id: 'ASL_004',
                input: [],
                mode: 'parallel',
                expected: []
            },
            {
                id: 'ASL_005',
                input: [0],
                mode: 'sequential',
                expected: [0]
            },
            {
                id: 'ASL_006',
                input: [-5, 0, 5],
                mode: 'parallel',
                expected: [-10, 0, 10]
            },
            {
                id: 'ASL_007',
                input: [100],
                mode: 'parallel',
                expected: [200]
            },
            {
                id: 'ASL_008',
                input: [5, 5, 10],
                mode: 'sequential',
                expected: [10, 10, 20]
            }
        ];

        async function doubleNumber(number) {

            await delay(25);

            return number * 2;

        }

        let passedScenarios = 0;
        let sequentialScenarios = 0;
        let parallelScenarios = 0;
        let totalProcessedValues = 0;

        for (const scenario of scenarios) {

            let actual = [];

            if (scenario.mode === 'sequential') {

                sequentialScenarios++;

                for (const value of scenario.input) {

                    const result =
                        await doubleNumber(value);

                    actual.push(result);

                }

            } else if (scenario.mode === 'parallel') {

                parallelScenarios++;

                actual = await Promise.all(

                    scenario.input.map(
                        value => doubleNumber(value)
                    )

                );

            } else {

                throw new Error('Invalid execution mode');

            }

            assert.deepStrictEqual(
                actual,
                scenario.expected,
                scenario.id + ' failed'
            );

            passedScenarios++;

            totalProcessedValues += actual.length;

            console.log('Scenario ID:', scenario.id);
            console.log('Execution Mode:', scenario.mode);
            console.log('Expected:', scenario.expected);
            console.log('Actual:', actual);
            console.log('Result: PASS');

            console.log('------------------------------');

        }

        assert.equal(passedScenarios, 8);
        assert.equal(sequentialScenarios, 4);
        assert.equal(parallelScenarios, 4);
        assert.equal(totalProcessedValues, 14);


        // Final execution summary

        console.log('==============================');
        console.log('ASYNC LOOP VALIDATION SUMMARY');
        console.log('==============================');

        console.log(
            'Total Scenarios:',
            scenarios.length
        );

        console.log(
            'Passed Scenarios:',
            passedScenarios
        );

        console.log(
            'Failed Scenarios:',
            scenarios.length - passedScenarios
        );

        console.log(
            'Sequential Scenarios:',
            sequentialScenarios
        );

        console.log(
            'Parallel Scenarios:',
            parallelScenarios
        );

        console.log(
            'Total Processed Values:',
            totalProcessedValues
        );

        console.log(
            'Scenario Pass Rate:',
            passedScenarios / scenarios.length * 100 + '%'
        );

        console.log('Basic Async Execution: PASS');
        console.log('Promise Resolution: PASS');
        console.log('Sequential Execution: PASS');
        console.log('Async For Loop: PASS');
        console.log('Parallel Execution: PASS');
        console.log('Employee Processing: PASS');
        console.log('Login Validation: PASS');
        console.log('Retry Validation: PASS');
        console.log('Error Handling: PASS');
        console.log('Promise All Settled: PASS');
        console.log('ForEach Behaviour: PASS');
        console.log('Correct Async Loop: PASS');

        console.log('All Final Assertions: PASSED');

        console.log('==============================');
        console.log('Async Loop Exercise Completed');
        console.log('==============================');

    }

    // Execute asynchronous exercises and report failures.

    runAsyncExercises().catch(error => {

        console.error('ASYNC EXERCISE FAILED:', error);

        process.exitCode = 1;

    });
}
