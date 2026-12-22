
// LESSON 26.1 - JavaScript Function Declarations

{
    const assert = require('node:assert/strict');

    console.log('==============================');
    console.log('JAVASCRIPT FUNCTION DECLARATIONS');
    console.log('==============================');


    // EXERCISE 1 - BASIC FUNCTION DECLARATION

    console.log('\nEXERCISE 1 - BASIC FUNCTION');

    function greet() {

        console.log('Welcome to JavaScript Functions');

    }

    greet();


    // EXERCISE 2 - MULTIPLE FUNCTION CALLS

    console.log('\nEXERCISE 2 - MULTIPLE FUNCTION CALLS');

    let loginCalls = 0;

    function login() {

        loginCalls++;

        console.log('Login successful');

    }

    login();
    login();
    login();

    console.log('Total Login Calls:', loginCalls);

    assert.equal(loginCalls, 3);


    // EXERCISE 3 - MULTIPLE INDEPENDENT FUNCTIONS

    console.log('\nEXERCISE 3 - INDEPENDENT FUNCTIONS');

    function openApplication() {

        console.log('Application opened');

    }

    function enterUsername() {

        console.log('Username entered');

    }

    function enterPassword() {

        console.log('Password entered');

    }

    function clickLogin() {

        console.log('Login button clicked');

    }

    function logout() {

        console.log('Logout successful');

    }

    openApplication();

    enterUsername();

    enterPassword();

    clickLogin();

    logout();


    // EXERCISE 4 - CALLING FUNCTIONS
    // FROM ANOTHER FUNCTION

    console.log('\nEXERCISE 4 - COMBINED LOGIN FUNCTION');

    let workflowCalls = 0;

    function executeLoginWorkflow() {

        workflowCalls++;

        console.log(
            'Starting Login Workflow:',
            workflowCalls
        );

        openApplication();

        enterUsername();

        enterPassword();

        clickLogin();

        console.log('Login workflow completed');

    }

    executeLoginWorkflow();

    logout();

    executeLoginWorkflow();

    logout();

    assert.equal(workflowCalls, 2);


    // EXERCISE 5 - FUNCTION EXECUTION ORDER

    console.log('\nEXERCISE 5 - EXECUTION ORDER');

    const executionOrder = [];

    function stepOne() {

        executionOrder.push('Open Application');

    }

    function stepTwo() {

        executionOrder.push('Enter Credentials');

    }

    function stepThree() {

        executionOrder.push('Submit Login');

    }

    function stepFour() {

        executionOrder.push('Verify Dashboard');

    }

    function stepFive() {

        executionOrder.push('Logout');

    }

    function completeWorkflow() {

        stepOne();
        stepTwo();
        stepThree();
        stepFour();
        stepFive();

    }

    completeWorkflow();

    console.log('Actual Execution Order:');

    for (const step of executionOrder) {

        console.log(step);

    }

    assert.deepStrictEqual(executionOrder, [

        'Open Application',
        'Enter Credentials',
        'Submit Login',
        'Verify Dashboard',
        'Logout'

    ]);

    console.log('Execution Order Validation: PASS');


    // EXERCISE 6 - EMPLOYEE INFORMATION

    console.log('\nEXERCISE 6 - EMPLOYEE INFORMATION');

    const employee = {

        id: 'EMP001',

        name: 'Robert James',

        department: 'Development',

        salary: 50000,

        active: true

    };

    function displayEmployee() {

        console.log('Employee ID:', employee.id);

        console.log('Employee Name:', employee.name);

        console.log('Department:', employee.department);

        console.log('Monthly Salary:', employee.salary);

        console.log(
            'Status:',
            employee.active ? 'Active' : 'Inactive'
        );

    }

    displayEmployee();


    // EXERCISE 7 - SALARY CALCULATION

    console.log('\nEXERCISE 7 - SALARY CALCULATION');

    const basicSalary = 40000;

    const allowances = 15000;

    const deductions = 5000;

    let grossSalary = 0;

    let netSalary = 0;

    let annualSalary = 0;

    function calculateGrossSalary() {

        grossSalary = basicSalary + allowances;

        console.log('Gross Salary:', grossSalary);

    }

    function calculateNetSalary() {

        netSalary = grossSalary - deductions;

        console.log('Net Salary:', netSalary);

    }

    function calculateAnnualSalary() {

        annualSalary = netSalary * 12;

        console.log('Annual Salary:', annualSalary);

    }

    function processPayroll() {

        calculateGrossSalary();

        calculateNetSalary();

        calculateAnnualSalary();

    }

    processPayroll();

    assert.equal(grossSalary, 55000);

    assert.equal(netSalary, 50000);

    assert.equal(annualSalary, 600000);

    console.log('Payroll Validation: PASS');


    // EXERCISE 8 - LOGIN VALIDATION FUNCTION

    console.log('\nEXERCISE 8 - LOGIN VALIDATION');

    const expectedUsername = 'Admin';

    const expectedPassword = 'Admin@123';

    let actualUsername = 'Admin';

    let actualPassword = 'Admin@123';

    let loginResult = '';

    function validateLogin() {

        if (
            actualUsername === expectedUsername &&
            actualPassword === expectedPassword
        ) {

            loginResult = 'Login successful';

        } else {

            loginResult = 'Invalid credentials';

        }

        console.log('Login Result:', loginResult);

    }

    // Valid credentials

    validateLogin();

    assert.equal(loginResult, 'Login successful');

    // Invalid password

    actualPassword = 'WrongPassword';

    validateLogin();

    assert.equal(loginResult, 'Invalid credentials');

    // Invalid username

    actualUsername = 'WrongUser';

    actualPassword = 'Admin@123';

    validateLogin();

    assert.equal(loginResult, 'Invalid credentials');

    // Restore valid credentials

    actualUsername = 'Admin';

    validateLogin();

    assert.equal(loginResult, 'Login successful');


    // EXERCISE 9 - TEST EXECUTION COUNTERS

    console.log('\nEXERCISE 9 - TEST EXECUTION COUNTERS');

    let totalTests = 0;

    let passedTests = 0;

    let failedTests = 0;

    let skippedTests = 0;

    function recordPassedTest() {

        totalTests++;

        passedTests++;

    }

    function recordFailedTest() {

        totalTests++;

        failedTests++;

    }

    function recordSkippedTest() {

        totalTests++;

        skippedTests++;

    }

    function displayTestSummary() {

        const passPercentage = totalTests

            ? passedTests / totalTests * 100

            : 0;

        console.log('Total Tests:', totalTests);

        console.log('Passed Tests:', passedTests);

        console.log('Failed Tests:', failedTests);

        console.log('Skipped Tests:', skippedTests);

        console.log(
            'Pass Percentage:',
            passPercentage.toFixed(2) + '%'
        );

    }

    for (let i = 0; i < 7; i++) {

        recordPassedTest();

    }

    recordFailedTest();

    recordFailedTest();

    recordSkippedTest();

    displayTestSummary();

    assert.equal(totalTests, 10);

    assert.equal(passedTests, 7);

    assert.equal(failedTests, 2);

    assert.equal(skippedTests, 1);

    assert.equal(
        passedTests + failedTests + skippedTests,
        totalTests
    );


    // EXERCISE 10 - FUNCTIONS WITH LOOPS

    console.log('\nEXERCISE 10 - EMPLOYEE PROCESSING');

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

    let activeEmployeeCount = 0;

    let inactiveEmployeeCount = 0;

    let activePayroll = 0;

    function processEmployees() {

        // Reset counters before processing.

        activeEmployeeCount = 0;

        inactiveEmployeeCount = 0;

        activePayroll = 0;

        for (const employee of employees) {

            if (!employee.active) {

                inactiveEmployeeCount++;

                console.log(
                    'Skipped:',
                    employee.id,
                    '| Inactive'
                );

                continue;

            }

            activeEmployeeCount++;

            activePayroll += employee.salary;

            console.log(
                'Processed:',
                employee.id,
                '| Salary:',
                employee.salary
            );

        }

    }

    function displayEmployeeSummary() {

        console.log(
            'Total Employees:',
            employees.length
        );

        console.log(
            'Active Employees:',
            activeEmployeeCount
        );

        console.log(
            'Inactive Employees:',
            inactiveEmployeeCount
        );

        console.log('Active Payroll:', activePayroll);

    }

    processEmployees();

    displayEmployeeSummary();

    assert.equal(activeEmployeeCount, 3);

    assert.equal(inactiveEmployeeCount, 2);

    assert.equal(activePayroll, 150000);

    // Execute again to verify counter restoration.

    processEmployees();

    assert.equal(activeEmployeeCount, 3);

    assert.equal(inactiveEmployeeCount, 2);

    assert.equal(activePayroll, 150000);

    console.log('Repeated Execution Validation: PASS');


    // EXERCISE 11 - FUNCTION DECLARATION HOISTING

    console.log('\nEXERCISE 11 - FUNCTION HOISTING');

    let hoistingCalls = 0;

    // Calling before declaration.

    verifyHoisting();

    function verifyHoisting() {

        hoistingCalls++;

        console.log('Function executed successfully');

    }

    // Calling after declaration.

    verifyHoisting();

    assert.equal(hoistingCalls, 2);

    console.log('Hoisting Validation: PASS');


    // EXERCISE 12 - COMBINED AUTOMATION WORKFLOW

    console.log('\nEXERCISE 12 - COMBINED WORKFLOW');

    const workflowHistory = [];

    let applicationOpened = false;

    let authenticated = false;

    let dashboardValidated = false;

    let reportGenerated = false;

    function launchTestApplication() {

        applicationOpened = true;

        workflowHistory.push('Application Opened');

    }

    function authenticateUser() {

        assert.equal(applicationOpened, true);

        authenticated = true;

        workflowHistory.push('User Authenticated');

    }

    function validateDashboard() {

        assert.equal(authenticated, true);

        dashboardValidated = true;

        workflowHistory.push('Dashboard Validated');

    }

    function generateReport() {

        assert.equal(dashboardValidated, true);

        reportGenerated = true;

        workflowHistory.push('Report Generated');

    }

    function logoutUser() {

        assert.equal(authenticated, true);

        authenticated = false;

        workflowHistory.push('User Logged Out');

    }

    function closeTestApplication() {

        assert.equal(authenticated, false);

        applicationOpened = false;

        workflowHistory.push('Application Closed');

    }

    function executeCompleteTest() {

        launchTestApplication();

        authenticateUser();

        validateDashboard();

        generateReport();

        logoutUser();

        closeTestApplication();

    }

    executeCompleteTest();

    const expectedWorkflow = [

        'Application Opened',

        'User Authenticated',

        'Dashboard Validated',

        'Report Generated',

        'User Logged Out',

        'Application Closed'

    ];

    assert.deepStrictEqual(
        workflowHistory,
        expectedWorkflow
    );

    for (const action of workflowHistory) {

        console.log(action, '- PASS');

    }

    assert.equal(applicationOpened, false);

    assert.equal(authenticated, false);

    assert.equal(dashboardValidated, true);

    assert.equal(reportGenerated, true);


    // FINAL VALIDATION SUMMARY

    console.log('\n==============================');

    console.log('FUNCTION DECLARATION VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Basic Function Declaration: PASS');

    console.log('Multiple Function Calls:', loginCalls);

    console.log('Independent Functions: PASS');

    console.log('Combined Login Workflows:', workflowCalls);

    console.log('Execution Order Validation: PASS');

    console.log('Employee Information: PASS');

    console.log('Gross Salary:', grossSalary);

    console.log('Net Salary:', netSalary);

    console.log('Annual Salary:', annualSalary);

    console.log('Login Validation: PASS');

    console.log('Total Simulated Tests:', totalTests);

    console.log('Passed Simulated Tests:', passedTests);

    console.log('Failed Simulated Tests:', failedTests);

    console.log('Skipped Simulated Tests:', skippedTests);

    console.log('Active Employees:', activeEmployeeCount);

    console.log('Inactive Employees:', inactiveEmployeeCount);

    console.log('Active Payroll:', activePayroll);

    console.log('Repeated Function Execution: PASS');

    console.log('Function Hoisting: PASS');

    console.log('Combined Workflow Steps:', workflowHistory.length);

    console.log('Final Application State: Closed');

    console.log('Final Authentication State: Logged Out');

    console.log('Report Generation: PASS');

    console.log('==============================');

    console.log('Function Declaration Exercise Completed');

    console.log('==============================');

}



// LESSON 26.2 - JavaScript Function Expressions

{
    const assert = require('node:assert/strict');

    console.log('\n==============================');
    console.log('JAVASCRIPT FUNCTION EXPRESSIONS');
    console.log('==============================');


    // EXERCISE 1 - BASIC FUNCTION EXPRESSION

    console.log('\nEXERCISE 1 - BASIC FUNCTION EXPRESSION');

    let greetingCalls = 0;

    const greet = function() {

        greetingCalls++;

        console.log('Welcome to Function Expressions');

    };

    greet();

    greet();

    assert.equal(greetingCalls, 2);

    console.log('Greeting Calls:', greetingCalls);


    // EXERCISE 2 - ANONYMOUS FUNCTION

    console.log('\nEXERCISE 2 - ANONYMOUS FUNCTION');

    let loginCalls = 0;

    const login = function() {

        loginCalls++;

        console.log('Login successful');

    };

    login();
    login();
    login();

    assert.equal(loginCalls, 3);

    assert.equal(typeof login, 'function');

    console.log('Login Calls:', loginCalls);

    console.log('Data Type:', typeof login);

    console.log('Inferred Function Name:', login.name);


    // EXERCISE 3 - NAMED FUNCTION EXPRESSION

    console.log('\nEXERCISE 3 - NAMED FUNCTION EXPRESSION');

    const validateApplication = function verifyApplication() {

        console.log('Application validation successful');

        return 'Passed';

    };

    const validationResult = validateApplication();

    assert.equal(validationResult, 'Passed');

    assert.equal(
        validateApplication.name,
        'verifyApplication'
    );

    console.log(
        'Internal Function Name:',
        validateApplication.name
    );

    console.log('Validation Result:', validationResult);

    console.log(
        'Internal Name Outside Function:',
        typeof verifyApplication
    );

    assert.equal(typeof verifyApplication, 'undefined');


    // EXERCISE 4 - FUNCTION REFERENCE

    console.log('\nEXERCISE 4 - FUNCTION REFERENCE');

    let referenceCalls = 0;

    const executeTest = function() {

        referenceCalls++;

        console.log('Test executed');

    };

    // Assign the function without executing it.

    const anotherReference = executeTest;

    assert.equal(referenceCalls, 0);

    console.log(
        'Calls Before Execution:',
        referenceCalls
    );

    executeTest();

    anotherReference();

    assert.equal(referenceCalls, 2);

    assert.equal(executeTest, anotherReference);

    console.log('Calls After Execution:', referenceCalls);

    console.log(
        'Both Variables Reference Same Function:',
        executeTest === anotherReference
    );


    // EXERCISE 5 - MULTIPLE FUNCTION EXPRESSIONS

    console.log('\nEXERCISE 5 - MULTIPLE FUNCTIONS');

    const executionOrder = [];

    const openApplication = function() {

        executionOrder.push('Application Opened');

    };

    const enterCredentials = function() {

        executionOrder.push('Credentials Entered');

    };

    const submitLogin = function() {

        executionOrder.push('Login Submitted');

    };

    const verifyDashboard = function() {

        executionOrder.push('Dashboard Verified');

    };

    const logout = function() {

        executionOrder.push('User Logged Out');

    };

    const completeLoginWorkflow = function() {

        openApplication();

        enterCredentials();

        submitLogin();

        verifyDashboard();

        logout();

    };

    completeLoginWorkflow();

    assert.deepStrictEqual(executionOrder, [

        'Application Opened',

        'Credentials Entered',

        'Login Submitted',

        'Dashboard Verified',

        'User Logged Out'

    ]);

    for (const action of executionOrder) {

        console.log(action);

    }

    console.log('Execution Order Validation: PASS');


    // EXERCISE 6 - FUNCTION REASSIGNMENT

    console.log('\nEXERCISE 6 - FUNCTION REASSIGNMENT');

    let processRequest = function() {

        return 'Login Request Processed';

    };

    const originalFunction = processRequest;

    const firstResult = processRequest();

    console.log('Original Function:', firstResult);

    // Reassign a different function.

    processRequest = function() {

        return 'Registration Request Processed';

    };

    const secondResult = processRequest();

    console.log('Reassigned Function:', secondResult);

    assert.equal(
        firstResult,
        'Login Request Processed'
    );

    assert.equal(
        secondResult,
        'Registration Request Processed'
    );

    assert.notEqual(
        originalFunction,
        processRequest
    );

    // The original reference still works.

    assert.equal(
        originalFunction(),
        'Login Request Processed'
    );

    console.log('Original Function Preserved: PASS');

    console.log('Function Reassignment: PASS');


    // EXERCISE 7 - CONST FUNCTION EXPRESSIONS

    console.log('\nEXERCISE 7 - CONST FUNCTION EXPRESSIONS');

    const generateReport = function() {

        return 'Report Generated';

    };

    assert.equal(
        generateReport(),
        'Report Generated'
    );

    let reassignmentError = '';

    try {

        // Intentionally attempt an invalid reassignment.

        generateReport = function() {

            return 'New Report';

        };

    } catch (error) {

        reassignmentError = error.name;

        console.log(
            'Expected Error:',
            error.name
        );

        console.log(
            'Error Message:',
            error.message
        );

    }

    assert.equal(reassignmentError, 'TypeError');

    assert.equal(
        generateReport(),
        'Report Generated'
    );

    console.log('Const Reassignment Protection: PASS');


    // EXERCISE 8 - HOISTING DIFFERENCES

    console.log('\nEXERCISE 8 - HOISTING DIFFERENCES');

    // Function declaration can be called earlier.

    const declarationResult = declarationExample();

    function declarationExample() {

        return 'Declaration executed';

    }

    assert.equal(
        declarationResult,
        'Declaration executed'
    );

    console.log(
        'Function Declaration:',
        declarationResult
    );


    // Const function expression before initialization.

    let constHoistingError = '';

    try {

        constExpression();

    } catch (error) {

        constHoistingError = error.name;

        console.log(
            'Const Expression Error:',
            error.name
        );

    }

    const constExpression = function() {

        return 'Const expression executed';

    };

    assert.equal(
        constHoistingError,
        'ReferenceError'
    );

    assert.equal(
        constExpression(),
        'Const expression executed'
    );


    // Var function expression before assignment.

    let varHoistingError = '';

    console.log(
        'Var Before Assignment:',
        typeof varExpression
    );

    try {

        varExpression();

    } catch (error) {

        varHoistingError = error.name;

        console.log(
            'Var Expression Error:',
            error.name
        );

    }

    var varExpression = function() {

        return 'Var expression executed';

    };

    assert.equal(varHoistingError, 'TypeError');

    assert.equal(
        varExpression(),
        'Var expression executed'
    );

    console.log('Hoisting Differences: PASS');


    // EXERCISE 9 - EMPLOYEE PAYROLL

    console.log('\nEXERCISE 9 - PAYROLL CALCULATION');

    const employee = {

        basic: 40000,

        allowances: 15000,

        deductions: 5000

    };

    const calculateGross = function() {

        return employee.basic + employee.allowances;

    };

    const calculateNet = function() {

        return calculateGross() - employee.deductions;

    };

    const calculateAnnual = function() {

        return calculateNet() * 12;

    };

    const gross = calculateGross();

    const net = calculateNet();

    const annual = calculateAnnual();

    assert.equal(gross, 55000);

    assert.equal(net, 50000);

    assert.equal(annual, 600000);

    console.log('Gross Salary:', gross);

    console.log('Net Salary:', net);

    console.log('Annual Salary:', annual);

    console.log('Payroll Validation: PASS');


    // EXERCISE 10 - DATA-DRIVEN LOGIN

    console.log('\nEXERCISE 10 - LOGIN VALIDATION');

    let username = '';

    let password = '';

    const validateLogin = function() {

        if (username.trim() === '') {

            return 'Username is required';

        }

        if (password.trim() === '') {

            return 'Password is required';

        }

        if (
            username === 'Admin' &&
            password === 'Admin@123'
        ) {

            return 'Login successful';

        }

        return 'Invalid credentials';

    };

    const loginScenarios = [

        {
            id: 'FEX_001',
            username: 'Admin',
            password: 'Admin@123',
            expected: 'Login successful'
        },

        {
            id: 'FEX_002',
            username: 'Admin',
            password: 'WrongPassword',
            expected: 'Invalid credentials'
        },

        {
            id: 'FEX_003',
            username: 'WrongUser',
            password: 'Admin@123',
            expected: 'Invalid credentials'
        },

        {
            id: 'FEX_004',
            username: '',
            password: 'Admin@123',
            expected: 'Username is required'
        },

        {
            id: 'FEX_005',
            username: 'Admin',
            password: '',
            expected: 'Password is required'
        },

        {
            id: 'FEX_006',
            username: '',
            password: '',
            expected: 'Username is required'
        },

        {
            id: 'FEX_007',
            username: 'admin',
            password: 'Admin@123',
            expected: 'Invalid credentials'
        },

        {
            id: 'FEX_008',
            username: 'Admin',
            password: 'Admin@123',
            expected: 'Login successful'
        }

    ];

    let passedLoginScenarios = 0;

    let successfulLogins = 0;

    let rejectedLogins = 0;

    for (const scenario of loginScenarios) {

        username = scenario.username;

        password = scenario.password;

        const actual = validateLogin();

        assert.equal(
            actual,
            scenario.expected,
            scenario.id
        );

        if (actual === 'Login successful') {

            successfulLogins++;

        } else {

            rejectedLogins++;

        }

        passedLoginScenarios++;

        console.log(
            scenario.id,
            '| Result:', actual,
            '| PASS'
        );

    }

    assert.equal(passedLoginScenarios, 8);

    assert.equal(successfulLogins, 2);

    assert.equal(rejectedLogins, 6);

    console.log('Login Scenarios:', passedLoginScenarios);

    console.log('Successful Logins:', successfulLogins);

    console.log('Rejected Logins:', rejectedLogins);


    // EXERCISE 11 - FUNCTIONS INSIDE OBJECTS

    console.log('\nEXERCISE 11 - FUNCTIONS IN OBJECTS');

    const testResults = {

        total: 0,

        passed: 0,

        failed: 0,

        skipped: 0

    };

    const testManager = {

        pass: function() {

            testResults.total++;

            testResults.passed++;

        },

        fail: function() {

            testResults.total++;

            testResults.failed++;

        },

        skip: function() {

            testResults.total++;

            testResults.skipped++;

        },

        summary: function() {

            return { ...testResults };

        }

    };

    for (let i = 0; i < 8; i++) {

        testManager.pass();

    }

    testManager.fail();

    testManager.skip();

    const finalTestResults = testManager.summary();

    assert.deepStrictEqual(finalTestResults, {

        total: 10,

        passed: 8,

        failed: 1,

        skipped: 1

    });

    console.log('Test Results:', finalTestResults);

    console.log(
        'Pass Percentage:',
        finalTestResults.passed /
        finalTestResults.total * 100 + '%'
    );

    console.log('Object Function Validation: PASS');


    // EXERCISE 12 - FUNCTIONS INSIDE ARRAYS

    console.log('\nEXERCISE 12 - FUNCTIONS IN ARRAYS');

    const taskHistory = [];

    const tasks = [

        function() {

            taskHistory.push('Launch Browser');

        },

        function() {

            taskHistory.push('Navigate to Login');

        },

        function() {

            taskHistory.push('Authenticate User');

        },

        function() {

            taskHistory.push('Verify Dashboard');

        },

        function() {

            taskHistory.push('Close Browser');

        }

    ];

    let executedTasks = 0;

    for (const task of tasks) {

        assert.equal(typeof task, 'function');

        task();

        executedTasks++;

    }

    assert.equal(executedTasks, 5);

    assert.deepStrictEqual(taskHistory, [

        'Launch Browser',

        'Navigate to Login',

        'Authenticate User',

        'Verify Dashboard',

        'Close Browser'

    ]);

    for (const task of taskHistory) {

        console.log(task, '- PASS');

    }

    console.log('Executed Tasks:', executedTasks);


    // EXERCISE 13 - COMBINED AUTOMATION WORKFLOW

    console.log('\nEXERCISE 13 - COMBINED WORKFLOW');

    const state = {

        browserOpen: false,

        loggedIn: false,

        dashboardVerified: false,

        reportGenerated: false

    };

    const history = [];

    const automation = {

        launch: function() {

            state.browserOpen = true;

            history.push('Browser Launched');

        },

        authenticate: function() {

            assert.equal(state.browserOpen, true);

            state.loggedIn = true;

            history.push('User Authenticated');

        },

        validate: function() {

            assert.equal(state.loggedIn, true);

            state.dashboardVerified = true;

            history.push('Dashboard Verified');

        },

        report: function() {

            assert.equal(
                state.dashboardVerified,
                true
            );

            state.reportGenerated = true;

            history.push('Report Generated');

        },

        logout: function() {

            assert.equal(state.loggedIn, true);

            state.loggedIn = false;

            history.push('User Logged Out');

        },

        close: function() {

            assert.equal(state.loggedIn, false);

            state.browserOpen = false;

            history.push('Browser Closed');

        }

    };

    const workflowSteps = [

        'launch',

        'authenticate',

        'validate',

        'report',

        'logout',

        'close'

    ];

    for (const step of workflowSteps) {

        assert.equal(
            typeof automation[step],
            'function'
        );

        automation[step]();

        console.log(step, '- PASS');

    }

    assert.deepStrictEqual(history, [

        'Browser Launched',

        'User Authenticated',

        'Dashboard Verified',

        'Report Generated',

        'User Logged Out',

        'Browser Closed'

    ]);

    assert.deepStrictEqual(state, {

        browserOpen: false,

        loggedIn: false,

        dashboardVerified: true,

        reportGenerated: true

    });

    console.log('Workflow History:', history);

    console.log('Final Application State:', state);


    // FINAL VALIDATION SUMMARY

    console.log('\n==============================');

    console.log('FUNCTION EXPRESSION VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Basic Function Expression: PASS');

    console.log('Greeting Calls:', greetingCalls);

    console.log('Anonymous Function Calls:', loginCalls);

    console.log('Named Function Expression: PASS');

    console.log('Function Reference Calls:', referenceCalls);

    console.log('Execution Order Validation: PASS');

    console.log('Function Reassignment: PASS');

    console.log('Const Reassignment Protection: PASS');

    console.log('Declaration Hoisting: PASS');

    console.log('Const Hoisting Error:', constHoistingError);

    console.log('Var Hoisting Error:', varHoistingError);

    console.log('Gross Salary:', gross);

    console.log('Net Salary:', net);

    console.log('Annual Salary:', annual);

    console.log('Login Scenarios Passed:', passedLoginScenarios);

    console.log('Successful Logins:', successfulLogins);

    console.log('Rejected Logins:', rejectedLogins);

    console.log('Object Function Validation: PASS');

    console.log('Total Simulated Tests:', finalTestResults.total);

    console.log('Passed Simulated Tests:', finalTestResults.passed);

    console.log('Failed Simulated Tests:', finalTestResults.failed);

    console.log('Skipped Simulated Tests:', finalTestResults.skipped);

    console.log('Array Function Tasks Executed:', executedTasks);

    console.log('Combined Workflow Steps:', history.length);

    console.log('Final Browser State: Closed');

    console.log('Final Authentication State: Logged Out');

    console.log('Report Generation: PASS');

    console.log('==============================');

    console.log('Function Expression Exercise Completed');

    console.log('==============================');

}



// LESSON 26.3 - Function Parameters and Arguments

{
    const assert = require('node:assert/strict');

    console.log('\n==============================');
    console.log('FUNCTION PARAMETERS AND ARGUMENTS');
    console.log('==============================');


    // EXERCISE 1 - SINGLE PARAMETER

    console.log('\nEXERCISE 1 - SINGLE PARAMETER');

    function greetEmployee(name) {

        return 'Welcome, ' + name;

    }

    assert.equal(
        greetEmployee('Robert'),
        'Welcome, Robert'
    );

    assert.equal(
        greetEmployee('Sarah'),
        'Welcome, Sarah'
    );

    assert.equal(
        greetEmployee('Michael'),
        'Welcome, Michael'
    );

    console.log(greetEmployee('Robert'));
    console.log(greetEmployee('Sarah'));
    console.log(greetEmployee('Michael'));


    // EXERCISE 2 - MULTIPLE PARAMETERS

    console.log('\nEXERCISE 2 - MULTIPLE PARAMETERS');

    function addNumbers(a, b) {

        return a + b;

    }

    console.log('10 + 20:', addNumbers(10, 20));
    console.log('50 + 75:', addNumbers(50, 75));
    console.log('-10 + 10:', addNumbers(-10, 10));

    assert.equal(addNumbers(10, 20), 30);
    assert.equal(addNumbers(50, 75), 125);
    assert.equal(addNumbers(-10, 10), 0);


    // EXERCISE 3 - ARGUMENT ORDER

    console.log('\nEXERCISE 3 - ARGUMENT ORDER');

    function subtractNumbers(a, b) {

        return a - b;

    }

    const firstResult = subtractNumbers(50, 20);

    const secondResult = subtractNumbers(20, 50);

    console.log('50 - 20:', firstResult);

    console.log('20 - 50:', secondResult);

    assert.equal(firstResult, 30);

    assert.equal(secondResult, -30);


    function displayCredentials(username, password) {

        return {
            username,
            password
        };

    }

    assert.deepStrictEqual(

        displayCredentials('Admin', 'Admin@123'),

        {
            username: 'Admin',
            password: 'Admin@123'
        }

    );

    assert.deepStrictEqual(

        displayCredentials('Admin@123', 'Admin'),

        {
            username: 'Admin@123',
            password: 'Admin'
        }

    );

    console.log('Argument Order Validation: PASS');


    // EXERCISE 4 - MISSING ARGUMENTS

    console.log('\nEXERCISE 4 - MISSING ARGUMENTS');

    function inspectParameters(a, b, c) {

        return [a, b, c];

    }

    const completeArguments =
        inspectParameters(10, 20, 30);

    const partialArguments =
        inspectParameters(10);

    const noArguments =
        inspectParameters();

    console.log(
        'Complete Arguments:',
        completeArguments
    );

    console.log(
        'Partial Arguments:',
        partialArguments
    );

    console.log(
        'No Arguments:',
        noArguments
    );

    assert.deepStrictEqual(
        completeArguments,
        [10, 20, 30]
    );

    assert.deepStrictEqual(
        partialArguments,
        [10, undefined, undefined]
    );

    assert.deepStrictEqual(
        noArguments,
        [undefined, undefined, undefined]
    );

    assert.equal(
        Number.isNaN(addNumbers(10)),
        true
    );

    console.log('Missing Argument Validation: PASS');


    // EXERCISE 5 - EXTRA ARGUMENTS

    console.log('\nEXERCISE 5 - EXTRA ARGUMENTS');

    function inspectExtraArguments(a, b) {

        return {

            first: a,

            second: b,

            suppliedArguments: arguments.length,

            allArguments: Array.from(arguments)

        };

    }

    const extraResult =
        inspectExtraArguments(10, 20, 30, 40);

    console.log('Extra Argument Result:', extraResult);

    assert.deepStrictEqual(extraResult, {

        first: 10,

        second: 20,

        suppliedArguments: 4,

        allArguments: [10, 20, 30, 40]

    });

    assert.equal(
        addNumbers(10, 20, 30),
        30
    );

    console.log(
        'Declared Parameter Count:',
        inspectExtraArguments.length
    );

    assert.equal(
        inspectExtraArguments.length,
        2
    );


    // EXERCISE 6 - PARAMETER REASSIGNMENT

    console.log('\nEXERCISE 6 - PARAMETER REASSIGNMENT');

    let originalSalary = 50000;

    function reviseSalary(salary) {

        salary = salary + 5000;

        return salary;

    }

    const revisedSalary =
        reviseSalary(originalSalary);

    console.log('Original Salary:', originalSalary);

    console.log('Revised Salary:', revisedSalary);

    assert.equal(originalSalary, 50000);

    assert.equal(revisedSalary, 55000);


    // Object mutation demonstration

    const originalEmployee = {

        id: 'EMP001',

        salary: 50000

    };

    function updateEmployee(employee) {

        employee.salary += 5000;

    }

    updateEmployee(originalEmployee);

    assert.equal(originalEmployee.salary, 55000);

    console.log(
        'Object Salary After Mutation:',
        originalEmployee.salary
    );


    // Non-mutating object transformation

    function createRevisedEmployee(employee, increment) {

        return {

            ...employee,

            salary: employee.salary + increment

        };

    }

    const newEmployee = createRevisedEmployee(

        originalEmployee,

        10000

    );

    assert.equal(originalEmployee.salary, 55000);

    assert.equal(newEmployee.salary, 65000);

    console.log(
        'Original Object Salary:',
        originalEmployee.salary
    );

    console.log(
        'New Object Salary:',
        newEmployee.salary
    );

    console.log('Original Object Preserved: PASS');


    // EXERCISE 7 - OBJECT PARAMETERS

    console.log('\nEXERCISE 7 - OBJECT PARAMETERS');

    function formatEmployee(employee) {

        return {

            employeeId: employee.id,

            employeeName: employee.name,

            department: employee.department,

            annualSalary: employee.salary * 12,

            status: employee.active
                ? 'Active'
                : 'Inactive'

        };

    }

    const employeeDetails = {

        id: 'EMP002',

        name: 'Sarah Wilson',

        department: 'QA',

        salary: 40000,

        active: true

    };

    const formattedEmployee =
        formatEmployee(employeeDetails);

    console.log(
        'Formatted Employee:',
        formattedEmployee
    );

    assert.deepStrictEqual(formattedEmployee, {

        employeeId: 'EMP002',

        employeeName: 'Sarah Wilson',

        department: 'QA',

        annualSalary: 480000,

        status: 'Active'

    });


    // EXERCISE 8 - ARRAY PARAMETERS

    console.log('\nEXERCISE 8 - ARRAY PARAMETERS');

    function calculateTotal(values) {

        let total = 0;

        for (const value of values) {

            total += value;

        }

        return total;

    }

    const salaries = [

        50000,

        40000,

        45000,

        60000,

        35000

    ];

    assert.equal(calculateTotal(salaries), 230000);

    assert.equal(calculateTotal([10, 20, 30]), 60);

    assert.equal(calculateTotal([]), 0);

    console.log(
        'Total Payroll:',
        calculateTotal(salaries)
    );

    console.log(
        'Empty Array Total:',
        calculateTotal([])
    );


    // EXERCISE 9 - PARAMETER DESTRUCTURING

    console.log('\nEXERCISE 9 - PARAMETER DESTRUCTURING');

    function calculateAnnualSalary({

        id,

        salary,

        active

    }) {

        return {

            id,

            annualSalary: salary * 12,

            active

        };

    }

    const annualDetails = calculateAnnualSalary({

        id: 'EMP003',

        name: 'David Smith',

        salary: 45000,

        active: false

    });

    assert.deepStrictEqual(annualDetails, {

        id: 'EMP003',

        annualSalary: 540000,

        active: false

    });

    console.log(
        'Destructured Employee Details:',
        annualDetails
    );


    function calculateCoordinates([x, y]) {

        return x + y;

    }

    assert.equal(
        calculateCoordinates([10, 20]),
        30
    );

    console.log('Array Destructuring: PASS');


    // EXERCISE 10 - DYNAMIC PAYROLL CALCULATION

    console.log('\nEXERCISE 10 - DYNAMIC PAYROLL');

    function calculatePayroll(

        basic,

        allowances,

        deductions

    ) {

        const gross = basic + allowances;

        const net = gross - deductions;

        return {

            gross,

            net,

            annual: net * 12

        };

    }

    const payrollScenarios = [

        {
            id: 'PAY_001',
            inputs: [40000, 15000, 5000],
            expected: {
                gross: 55000,
                net: 50000,
                annual: 600000
            }
        },

        {
            id: 'PAY_002',
            inputs: [50000, 10000, 6000],
            expected: {
                gross: 60000,
                net: 54000,
                annual: 648000
            }
        },

        {
            id: 'PAY_003',
            inputs: [30000, 5000, 2000],
            expected: {
                gross: 35000,
                net: 33000,
                annual: 396000
            }
        },

        {
            id: 'PAY_004',
            inputs: [25000, 0, 0],
            expected: {
                gross: 25000,
                net: 25000,
                annual: 300000
            }
        },

        {
            id: 'PAY_005',
            inputs: [0, 0, 0],
            expected: {
                gross: 0,
                net: 0,
                annual: 0
            }
        }

    ];

    let passedPayrollScenarios = 0;

    for (const scenario of payrollScenarios) {

        const actual = calculatePayroll(

            ...scenario.inputs

        );

        assert.deepStrictEqual(

            actual,

            scenario.expected,

            scenario.id

        );

        passedPayrollScenarios++;

        console.log(

            scenario.id,

            '| Gross:', actual.gross,

            '| Net:', actual.net,

            '| Annual:', actual.annual,

            '| PASS'

        );

    }

    assert.equal(passedPayrollScenarios, 5);


    // EXERCISE 11 - DATA-DRIVEN LOGIN VALIDATION

    console.log('\nEXERCISE 11 - LOGIN VALIDATION');

    const accounts = {

        Admin: 'Admin@123',

        HRManager: 'HR@123',

        Employee: 'Emp@123'

    };

    function validateLogin(username, password) {

        if (
            typeof username !== 'string' ||
            username.trim() === ''
        ) {

            return 'Username is required';

        }

        if (
            typeof password !== 'string' ||
            password.trim() === ''
        ) {

            return 'Password is required';

        }

        if (
            Object.hasOwn(accounts, username) &&
            accounts[username] === password
        ) {

            return 'Login successful';

        }

        return 'Invalid credentials';

    }

    const loginScenarios = [

        ['LOG_001', 'Admin', 'Admin@123',
         'Login successful'],

        ['LOG_002', 'HRManager', 'HR@123',
         'Login successful'],

        ['LOG_003', 'Employee', 'Emp@123',
         'Login successful'],

        ['LOG_004', 'Admin', 'WrongPassword',
         'Invalid credentials'],

        ['LOG_005', 'Unknown', 'Admin@123',
         'Invalid credentials'],

        ['LOG_006', '', 'Admin@123',
         'Username is required'],

        ['LOG_007', 'Admin', '',
         'Password is required'],

        ['LOG_008', undefined, 'Admin@123',
         'Username is required'],

        ['LOG_009', 'Admin', undefined,
         'Password is required'],

        ['LOG_010', 'admin', 'Admin@123',
         'Invalid credentials'],

        ['LOG_011', '   ', 'Admin@123',
         'Username is required'],

        ['LOG_012', 'Employee', 'Emp@123',
         'Login successful']

    ];

    let passedLoginScenarios = 0;

    let successfulLogins = 0;

    let rejectedLogins = 0;

    for (const scenario of loginScenarios) {

        const [

            id,

            username,

            password,

            expected

        ] = scenario;

        const actual = validateLogin(

            username,

            password

        );

        assert.equal(actual, expected, id);

        if (actual === 'Login successful') {

            successfulLogins++;

        } else {

            rejectedLogins++;

        }

        passedLoginScenarios++;

        console.log(id, '|', actual, '| PASS');

    }

    assert.equal(passedLoginScenarios, 12);

    assert.equal(successfulLogins, 4);

    assert.equal(rejectedLogins, 8);


    // EXERCISE 12 - EMPLOYEE REGISTRATION

    console.log('\nEXERCISE 12 - REGISTRATION VALIDATION');

    function validateRegistration(data) {

        const errors = {};

        if (!/^EMP[0-9]{3}$/.test(data.id)) {

            errors.id = 'Invalid employee ID';

        }

        if (
            typeof data.name !== 'string' ||
            !data.name.trim()
        ) {

            errors.name = 'Name is required';

        }

        if (
            typeof data.email !== 'string' ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
                .test(data.email)
        ) {

            errors.email = 'Invalid email';

        }

        if (
            !Number.isInteger(data.age) ||
            data.age < 18 ||
            data.age > 60
        ) {

            errors.age = 'Invalid age';

        }

        if (
            !Number.isFinite(data.salary) ||
            data.salary <= 0
        ) {

            errors.salary = 'Invalid salary';

        }

        return errors;

    }

    const validEmployee = {

        id: 'EMP001',

        name: 'Robert James',

        email: 'robert@example.com',

        age: 32,

        salary: 50000

    };

    const registrationScenarios = [

        {
            id: 'REG_001',
            changes: {},
            expected: {}
        },

        {
            id: 'REG_002',
            changes: { id: 'INVALID' },
            expected: {
                id: 'Invalid employee ID'
            }
        },

        {
            id: 'REG_003',
            changes: { name: '' },
            expected: {
                name: 'Name is required'
            }
        },

        {
            id: 'REG_004',
            changes: { email: 'invalid' },
            expected: {
                email: 'Invalid email'
            }
        },

        {
            id: 'REG_005',
            changes: { age: 17 },
            expected: {
                age: 'Invalid age'
            }
        },

        {
            id: 'REG_006',
            changes: { age: 18 },
            expected: {}
        },

        {
            id: 'REG_007',
            changes: { age: 60 },
            expected: {}
        },

        {
            id: 'REG_008',
            changes: { age: 61 },
            expected: {
                age: 'Invalid age'
            }
        },

        {
            id: 'REG_009',
            changes: { salary: 0 },
            expected: {
                salary: 'Invalid salary'
            }
        },

        {
            id: 'REG_010',
            changes: {
                name: '',
                age: 15,
                salary: -5000
            },
            expected: {
                name: 'Name is required',
                age: 'Invalid age',
                salary: 'Invalid salary'
            }
        }

    ];

    let passedRegistrationScenarios = 0;

    let validRegistrations = 0;

    let rejectedRegistrations = 0;

    let registrationErrors = 0;

    for (const scenario of registrationScenarios) {

        const data = {

            ...validEmployee,

            ...scenario.changes

        };

        const actual = validateRegistration(data);

        assert.deepStrictEqual(

            actual,

            scenario.expected,

            scenario.id

        );

        const errorCount =
            Object.keys(actual).length;

        registrationErrors += errorCount;

        if (errorCount === 0) {

            validRegistrations++;

        } else {

            rejectedRegistrations++;

        }

        passedRegistrationScenarios++;

        console.log(

            scenario.id,

            '| Errors:', errorCount,

            '| PASS'

        );

    }

    assert.equal(passedRegistrationScenarios, 10);

    assert.equal(validRegistrations, 3);

    assert.equal(rejectedRegistrations, 7);

    assert.equal(registrationErrors, 9);


    // EXERCISE 13 - ROLE-BASED PERMISSIONS

    console.log('\nEXERCISE 13 - ROLE PERMISSIONS');

    const permissions = {

        Admin: [
            'Dashboard',
            'Employees',
            'Payroll',
            'Leave'
        ],

        HR: [
            'Dashboard',
            'Employees',
            'Leave'
        ],

        Employee: [
            'Dashboard',
            'Leave'
        ],

        Guest: []

    };

    function hasPermission(role, module, active) {

        if (!active) {

            return false;

        }

        return (

            Object.hasOwn(permissions, role) &&

            permissions[role].includes(module)

        );

    }

    const expectedMatrix = {

        Admin: [true, true, true, true],

        HR: [true, true, false, true],

        Employee: [true, false, false, true],

        Guest: [false, false, false, false]

    };

    const modules = [

        'Dashboard',

        'Employees',

        'Payroll',

        'Leave'

    ];

    let permissionChecks = 0;

    let grantedPermissions = 0;

    let restrictedPermissions = 0;

    for (const active of [true, false]) {

        for (const role of Object.keys(expectedMatrix)) {

            for (let i = 0; i < modules.length; i++) {

                const expected = active

                    ? expectedMatrix[role][i]

                    : false;

                const actual = hasPermission(

                    role,

                    modules[i],

                    active

                );

                assert.equal(actual, expected);

                if (actual) {

                    grantedPermissions++;

                } else {

                    restrictedPermissions++;

                }

                permissionChecks++;

                console.log(

                    role,

                    '| Active:', active,

                    '| Module:', modules[i],

                    '| Access:', actual,

                    '| PASS'

                );

            }

        }

    }

    assert.equal(permissionChecks, 32);

    assert.equal(grantedPermissions, 9);

    assert.equal(restrictedPermissions, 23);

    assert.equal(

        hasPermission('Unknown', 'Dashboard', true),

        false

    );


    // EXERCISE 14 - COMBINED EMPLOYEE WORKFLOW

    console.log('\nEXERCISE 14 - COMBINED WORKFLOW');

    const employees = [

        {
            id: 'EMP001',
            name: 'Robert James',
            salary: 50000,
            leave: 12,
            active: true
        },

        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            salary: 40000,
            leave: 0,
            active: true
        },

        {
            id: 'EMP003',
            name: 'David Smith',
            salary: 45000,
            leave: 8,
            active: false
        },

        {
            id: 'EMP004',
            name: 'James Martin',
            salary: 60000,
            leave: 5,
            active: true
        },

        {
            id: 'EMP005',
            name: 'Emily Brown',
            salary: 35000,
            leave: 10,
            active: false
        },

        {
            id: 'EMP006',
            name: 'Michael Johnson',
            salary: 70000,
            leave: 15,
            active: true
        }

    ];

    function filterEmployees(

        records,

        minimumSalary,

        activeOnly

    ) {

        return records.filter(employee =>

            employee.salary >= minimumSalary &&

            (!activeOnly || employee.active)

        );

    }

    function summarizeEmployees(records) {

        return {

            count: records.length,

            active: records.filter(
                employee => employee.active
            ).length,

            inactive: records.filter(
                employee => !employee.active
            ).length,

            payroll: records.reduce(

                (sum, employee) =>
                    sum + employee.salary,

                0

            ),

            leave: records.reduce(

                (sum, employee) =>
                    sum + employee.leave,

                0

            )

        };

    }

    function calculateIncrement(

        records,

        percentage,

        activeOnly

    ) {

        return records.map(employee => {

            const eligible =

                !activeOnly || employee.active;

            return {

                ...employee,

                salary: eligible

                    ? Math.round(
                        employee.salary *
                        (1 + percentage / 100)
                    )

                    : employee.salary

            };

        });

    }

    function approveLeave(employee, requestedDays) {

        if (!employee.active) {

            return {

                approved: false,

                message: 'Employee is inactive',

                remainingLeave: employee.leave

            };

        }

        if (
            !Number.isInteger(requestedDays) ||
            requestedDays <= 0
        ) {

            return {

                approved: false,

                message: 'Invalid leave days',

                remainingLeave: employee.leave

            };

        }

        if (requestedDays > employee.leave) {

            return {

                approved: false,

                message: 'Insufficient leave balance',

                remainingLeave: employee.leave

            };

        }

        return {

            approved: true,

            message: 'Leave approved',

            remainingLeave:
                employee.leave - requestedDays

        };

    }


    // Validate initial employee summary.

    const initialSummary =
        summarizeEmployees(employees);

    assert.deepStrictEqual(initialSummary, {

        count: 6,

        active: 4,

        inactive: 2,

        payroll: 300000,

        leave: 50

    });


    // Filter active employees earning 50,000 or more.

    const eligibleEmployees = filterEmployees(

        employees,

        50000,

        true

    );

    assert.deepStrictEqual(

        eligibleEmployees.map(employee => employee.id),

        ['EMP001', 'EMP004', 'EMP006']

    );


    const eligibleSummary =
        summarizeEmployees(eligibleEmployees);

    assert.equal(eligibleSummary.count, 3);

    assert.equal(eligibleSummary.payroll, 180000);


    // Apply a 10% increment to active employees.

    const revisedEmployees = calculateIncrement(

        employees,

        10,

        true

    );

    const revisedSummary =
        summarizeEmployees(revisedEmployees);

    assert.equal(revisedSummary.payroll, 322000);

    assert.equal(initialSummary.payroll, 300000);

    assert.deepStrictEqual(

        revisedEmployees.map(employee => employee.salary),

        [55000, 44000, 45000, 66000, 35000, 77000]

    );


    // Confirm original records were not modified.

    assert.deepStrictEqual(

        employees.map(employee => employee.salary),

        [50000, 40000, 45000, 60000, 35000, 70000]

    );


    // Data-driven leave validation.

    const leaveScenarios = [

        {
            employeeIndex: 0,
            days: 3,
            approved: true,
            message: 'Leave approved',
            remaining: 9
        },

        {
            employeeIndex: 1,
            days: 1,
            approved: false,
            message: 'Insufficient leave balance',
            remaining: 0
        },

        {
            employeeIndex: 2,
            days: 2,
            approved: false,
            message: 'Employee is inactive',
            remaining: 8
        },

        {
            employeeIndex: 3,
            days: 5,
            approved: true,
            message: 'Leave approved',
            remaining: 0
        },

        {
            employeeIndex: 5,
            days: 0,
            approved: false,
            message: 'Invalid leave days',
            remaining: 15
        },

        {
            employeeIndex: 5,
            days: 16,
            approved: false,
            message: 'Insufficient leave balance',
            remaining: 15
        }

    ];

    let approvedLeaves = 0;

    let rejectedLeaves = 0;

    for (const scenario of leaveScenarios) {

        const employee =
            employees[scenario.employeeIndex];

        const actual = approveLeave(

            employee,

            scenario.days

        );

        assert.deepStrictEqual(actual, {

            approved: scenario.approved,

            message: scenario.message,

            remainingLeave: scenario.remaining

        });

        if (actual.approved) {

            approvedLeaves++;

        } else {

            rejectedLeaves++;

        }

        console.log(

            employee.id,

            '| Requested:', scenario.days,

            '| Result:', actual.message,

            '| Remaining:', actual.remainingLeave,

            '| PASS'

        );

    }

    assert.equal(approvedLeaves, 2);

    assert.equal(rejectedLeaves, 4);

    assert.equal(

        summarizeEmployees(employees).leave,

        50

    );


    // FINAL VALIDATION SUMMARY

    console.log('\n==============================');

    console.log('FUNCTION PARAMETER VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Single Parameter Validation: PASS');

    console.log('Multiple Parameter Validation: PASS');

    console.log('Argument Order Validation: PASS');

    console.log('Missing Arguments Validation: PASS');

    console.log('Extra Arguments Validation: PASS');

    console.log('Parameter Reassignment: PASS');

    console.log('Object Mutation Demonstration: PASS');

    console.log('Original Object Preservation: PASS');

    console.log('Object Parameters: PASS');

    console.log('Array Parameters: PASS');

    console.log('Parameter Destructuring: PASS');

    console.log('Payroll Scenarios:', passedPayrollScenarios);

    console.log('Login Scenarios:', passedLoginScenarios);

    console.log('Successful Logins:', successfulLogins);

    console.log('Rejected Logins:', rejectedLogins);

    console.log(
        'Registration Scenarios:',
        passedRegistrationScenarios
    );

    console.log('Valid Registrations:', validRegistrations);

    console.log('Rejected Registrations:', rejectedRegistrations);

    console.log('Registration Errors:', registrationErrors);

    console.log('Permission Checks:', permissionChecks);

    console.log('Granted Permissions:', grantedPermissions);

    console.log('Restricted Permissions:', restrictedPermissions);

    console.log('Initial Employee Count:', initialSummary.count);

    console.log('Active Employees:', initialSummary.active);

    console.log('Inactive Employees:', initialSummary.inactive);

    console.log('Original Payroll:', initialSummary.payroll);

    console.log('Revised Payroll:', revisedSummary.payroll);

    console.log('Payroll Increase:',

        revisedSummary.payroll - initialSummary.payroll

    );

    console.log('Eligible Employees:', eligibleSummary.count);

    console.log('Eligible Payroll:', eligibleSummary.payroll);

    console.log('Approved Leave Scenarios:', approvedLeaves);

    console.log('Rejected Leave Scenarios:', rejectedLeaves);

    console.log('Original Leave Balance Preserved: 50');

    console.log('Combined Workflow Validation: PASS');

    console.log('==============================');

    console.log('Function Parameter Exercise Completed');

    console.log('==============================');

}



// LESSON 26.4 - JavaScript Function Return Values

{
    const assert = require('node:assert/strict');

    console.log('\n==============================');
    console.log('JAVASCRIPT FUNCTION RETURN VALUES');
    console.log('==============================');


    // EXERCISE 1 - RETURNING NUMERIC VALUES

    console.log('\nEXERCISE 1 - NUMERIC RETURN VALUES');

    function addNumbers(a, b) {
        return a + b;
    }

    function multiplyNumbers(a, b) {
        return a * b;
    }

    const sum = addNumbers(10, 20);

    const product = multiplyNumbers(10, 5);

    console.log('Addition Result:', sum);

    console.log('Multiplication Result:', product);

    console.log('Return Type:', typeof sum);

    assert.equal(sum, 30);

    assert.equal(product, 50);

    assert.equal(typeof sum, 'number');


    // EXERCISE 2 - RETURNING STRINGS

    console.log('\nEXERCISE 2 - STRING RETURN VALUES');

    function generateEmployeeId(number) {
        return 'EMP' + String(number).padStart(3, '0');
    }

    function generateWelcomeMessage(name) {
        return 'Welcome, ' + name;
    }

    const employeeId = generateEmployeeId(7);

    const welcomeMessage =
        generateWelcomeMessage('Robert James');

    console.log('Employee ID:', employeeId);

    console.log('Welcome Message:', welcomeMessage);

    assert.equal(employeeId, 'EMP007');

    assert.equal(welcomeMessage, 'Welcome, Robert James');

    assert.equal(typeof employeeId, 'string');


    // EXERCISE 3 - RETURNING BOOLEAN VALUES

    console.log('\nEXERCISE 3 - BOOLEAN RETURN VALUES');

    function isEligible(age, active) {

        return age >= 18 &&
               age <= 60 &&
               active === true;

    }

    const eligibilityScenarios = [

        [17, true, false],

        [18, true, true],

        [32, true, true],

        [60, true, true],

        [61, true, false],

        [32, false, false]

    ];

    let eligibilityChecks = 0;

    for (const [age, active, expected]
        of eligibilityScenarios) {

        const actual = isEligible(age, active);

        assert.equal(actual, expected);

        assert.equal(typeof actual, 'boolean');

        eligibilityChecks++;

        console.log(
            'Age:', age,
            '| Active:', active,
            '| Eligible:', actual,
            '| PASS'
        );

    }

    assert.equal(eligibilityChecks, 6);


    // EXERCISE 4 - RETURNING OBJECTS

    console.log('\nEXERCISE 4 - OBJECT RETURN VALUES');

    function createEmployee(id, name, salary, active) {

        return {
            id,
            name,
            salary,
            active
        };

    }

    const employee = createEmployee(

        'EMP001',
        'Robert James',
        50000,
        true

    );

    console.log('Returned Employee:', employee);

    assert.deepStrictEqual(employee, {

        id: 'EMP001',

        name: 'Robert James',

        salary: 50000,

        active: true

    });

    assert.equal(typeof employee, 'object');


    // EXERCISE 5 - RETURNING ARRAYS

    console.log('\nEXERCISE 5 - ARRAY RETURN VALUES');

    function getEvenNumbers(numbers) {

        return numbers.filter(
            number => number % 2 === 0
        );

    }

    const originalNumbers =
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    const evenNumbers = getEvenNumbers(originalNumbers);

    console.log('Original Numbers:', originalNumbers);

    console.log('Returned Numbers:', evenNumbers);

    assert.deepStrictEqual(
        evenNumbers,
        [2, 4, 6, 8, 10]
    );

    assert.deepStrictEqual(getEvenNumbers([]), []);

    assert.equal(Array.isArray(evenNumbers), true);

    assert.equal(originalNumbers.length, 10);


    // EXERCISE 6 - FUNCTIONS WITHOUT RETURN

    console.log('\nEXERCISE 6 - IMPLICIT UNDEFINED');

    function displayMessage() {

        console.log('Application loaded successfully');

    }

    const displayResult = displayMessage();

    console.log('Returned Value:', displayResult);

    console.log('Returned Type:', typeof displayResult);

    assert.equal(displayResult, undefined);


    // EXERCISE 7 - EMPTY RETURN STATEMENT

    console.log('\nEXERCISE 7 - EMPTY RETURN');

    let executionCount = 0;

    function stopExecution() {

        executionCount++;

        console.log('Function execution started');

        return;

        // This statement will never execute.
        executionCount++;

    }

    const stoppedResult = stopExecution();

    assert.equal(stoppedResult, undefined);

    assert.equal(executionCount, 1);

    console.log('Returned Value:', stoppedResult);

    console.log('Execution Count:', executionCount);

    console.log('Execution Stopped At Return: PASS');


    // EXERCISE 8 - EARLY RETURN AND GUARD CLAUSES

    console.log('\nEXERCISE 8 - EARLY RETURN');

    function validateEmployeeName(name) {

        if (typeof name !== 'string') {

            return 'Invalid name type';

        }

        if (name.trim() === '') {

            return 'Employee name is required';

        }

        return 'Valid employee name';

    }

    const nameScenarios = [

        ['Robert James', 'Valid employee name'],

        ['', 'Employee name is required'],

        ['   ', 'Employee name is required'],

        [undefined, 'Invalid name type'],

        [null, 'Invalid name type'],

        [12345, 'Invalid name type']

    ];

    let nameChecks = 0;

    for (const [input, expected] of nameScenarios) {

        const actual = validateEmployeeName(input);

        assert.equal(actual, expected);

        nameChecks++;

        console.log(
            'Input:', JSON.stringify(input),
            '| Result:', actual,
            '| PASS'
        );

    }

    assert.equal(nameChecks, 6);


    // EXERCISE 9 - CONDITIONAL RETURN VALUES

    console.log('\nEXERCISE 9 - CONDITIONAL RETURNS');

    function getPerformanceRating(score) {

        if (
            !Number.isFinite(score) ||
            score < 0 ||
            score > 100
        ) {
            return 'Invalid score';
        }

        if (score >= 90) {
            return 'Excellent';
        }

        if (score >= 75) {
            return 'Very Good';
        }

        if (score >= 60) {
            return 'Good';
        }

        if (score >= 40) {
            return 'Needs Improvement';
        }

        return 'Poor';

    }

    const ratingScenarios = [

        [100, 'Excellent'],

        [90, 'Excellent'],

        [89, 'Very Good'],

        [75, 'Very Good'],

        [74, 'Good'],

        [60, 'Good'],

        [59, 'Needs Improvement'],

        [40, 'Needs Improvement'],

        [39, 'Poor'],

        [0, 'Poor'],

        [-1, 'Invalid score'],

        [101, 'Invalid score'],

        [NaN, 'Invalid score'],

        ['90', 'Invalid score']

    ];

    let ratingChecks = 0;

    for (const [score, expected] of ratingScenarios) {

        const actual = getPerformanceRating(score);

        assert.equal(actual, expected);

        ratingChecks++;

        console.log(
            'Score:', score,
            '| Rating:', actual,
            '| PASS'
        );

    }

    assert.equal(ratingChecks, 14);


    // EXERCISE 10 - COMBINING FUNCTION RESULTS

    console.log('\nEXERCISE 10 - COMBINING RETURN VALUES');

    function calculateGross(basic, allowances) {

        return basic + allowances;

    }

    function calculateNet(gross, deductions) {

        return gross - deductions;

    }

    function calculateAnnual(monthly) {

        return monthly * 12;

    }

    function calculatePayroll(
        basic,
        allowances,
        deductions
    ) {

        const gross = calculateGross(
            basic,
            allowances
        );

        const net = calculateNet(
            gross,
            deductions
        );

        const annual = calculateAnnual(net);

        return {
            gross,
            net,
            annual
        };

    }

    const payrollScenarios = [

        {
            inputs: [40000, 15000, 5000],
            expected: {
                gross: 55000,
                net: 50000,
                annual: 600000
            }
        },

        {
            inputs: [50000, 10000, 6000],
            expected: {
                gross: 60000,
                net: 54000,
                annual: 648000
            }
        },

        {
            inputs: [30000, 5000, 2000],
            expected: {
                gross: 35000,
                net: 33000,
                annual: 396000
            }
        },

        {
            inputs: [25000, 0, 0],
            expected: {
                gross: 25000,
                net: 25000,
                annual: 300000
            }
        },

        {
            inputs: [0, 0, 0],
            expected: {
                gross: 0,
                net: 0,
                annual: 0
            }
        }

    ];

    let payrollChecks = 0;

    for (const scenario of payrollScenarios) {

        const actual = calculatePayroll(
            ...scenario.inputs
        );

        assert.deepStrictEqual(
            actual,
            scenario.expected
        );

        payrollChecks++;

        console.log('Payroll Result:', actual);

    }

    assert.equal(payrollChecks, 5);


    // EXERCISE 11 - STRUCTURED LOGIN RESULTS

    console.log('\nEXERCISE 11 - STRUCTURED LOGIN RESULTS');

    const accounts = {

        Admin: {
            password: 'Admin@123',
            role: 'Administrator',
            active: true
        },

        HRManager: {
            password: 'HR@123',
            role: 'HR Manager',
            active: true
        },

        Employee: {
            password: 'Emp@123',
            role: 'Employee',
            active: true
        },

        InactiveUser: {
            password: 'Inactive@123',
            role: 'Employee',
            active: false
        }

    };

    function validateLogin(username, password) {

        if (
            typeof username !== 'string' ||
            username.trim() === ''
        ) {

            return {
                success: false,
                message: 'Username is required',
                role: null
            };

        }

        if (
            typeof password !== 'string' ||
            password.trim() === ''
        ) {

            return {
                success: false,
                message: 'Password is required',
                role: null
            };

        }

        if (
            !Object.hasOwn(accounts, username) ||
            accounts[username].password !== password
        ) {

            return {
                success: false,
                message: 'Invalid credentials',
                role: null
            };

        }

        const account = accounts[username];

        if (!account.active) {

            return {
                success: false,
                message: 'Account is inactive',
                role: null
            };

        }

        return {
            success: true,
            message: 'Login successful',
            role: account.role
        };

    }

    const loginScenarios = [

        [
            'Admin', 'Admin@123',
            true, 'Login successful', 'Administrator'
        ],

        [
            'HRManager', 'HR@123',
            true, 'Login successful', 'HR Manager'
        ],

        [
            'Employee', 'Emp@123',
            true, 'Login successful', 'Employee'
        ],

        [
            'Admin', 'WrongPassword',
            false, 'Invalid credentials', null
        ],

        [
            'Unknown', 'Admin@123',
            false, 'Invalid credentials', null
        ],

        [
            '', 'Admin@123',
            false, 'Username is required', null
        ],

        [
            'Admin', '',
            false, 'Password is required', null
        ],

        [
            undefined, 'Admin@123',
            false, 'Username is required', null
        ],

        [
            'InactiveUser', 'Inactive@123',
            false, 'Account is inactive', null
        ],

        [
            'admin', 'Admin@123',
            false, 'Invalid credentials', null
        ]

    ];

    let successfulLogins = 0;

    let rejectedLogins = 0;

    let loginChecks = 0;

    for (const scenario of loginScenarios) {

        const [
            username,
            password,
            success,
            message,
            role
        ] = scenario;

        const actual = validateLogin(
            username,
            password
        );

        assert.deepStrictEqual(actual, {
            success,
            message,
            role
        });

        if (actual.success) {

            successfulLogins++;

        } else {

            rejectedLogins++;

        }

        loginChecks++;

        console.log(
            'Username:', username,
            '| Result:', actual,
            '| PASS'
        );

    }

    assert.equal(loginChecks, 10);

    assert.equal(successfulLogins, 3);

    assert.equal(rejectedLogins, 7);


    // EMPLOYEE DATA FOR REMAINING EXERCISES

    const employees = [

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
            leave: 0,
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
            department: 'Development',
            salary: 60000,
            leave: 5,
            active: true
        },

        {
            id: 'EMP005',
            name: 'Emily Brown',
            department: 'QA',
            salary: 35000,
            leave: 10,
            active: false
        },

        {
            id: 'EMP006',
            name: 'Michael Johnson',
            department: 'Finance',
            salary: 70000,
            leave: 15,
            active: true
        }

    ];


    // EXERCISE 12 - EMPLOYEE SEARCH RETURNS

    console.log('\nEXERCISE 12 - EMPLOYEE SEARCH');

    function findEmployee(records, targetId) {

        let inspected = 0;

        for (const record of records) {

            inspected++;

            if (record.id === targetId) {

                // Return also terminates the loop.

                return {
                    found: true,
                    employee: { ...record },
                    inspected
                };

            }

        }

        return {
            found: false,
            employee: null,
            inspected
        };

    }

    const searchScenarios = [

        ['EMP001', true, 1],

        ['EMP004', true, 4],

        ['EMP006', true, 6],

        ['EMP999', false, 6]

    ];

    let foundEmployees = 0;

    let missingEmployees = 0;

    let inspectedRecords = 0;

    for (const scenario of searchScenarios) {

        const [id, found, inspected] = scenario;

        const actual = findEmployee(employees, id);

        assert.equal(actual.found, found);

        assert.equal(actual.inspected, inspected);

        inspectedRecords += actual.inspected;

        if (found) {

            assert.equal(actual.employee.id, id);

            foundEmployees++;

        } else {

            assert.equal(actual.employee, null);

            missingEmployees++;

        }

        console.log(
            'Employee:', id,
            '| Found:', actual.found,
            '| Inspected:', actual.inspected,
            '| PASS'
        );

    }

    assert.equal(foundEmployees, 3);

    assert.equal(missingEmployees, 1);

    assert.equal(inspectedRecords, 17);

    assert.deepStrictEqual(
        findEmployee([], 'EMP001'),
        {
            found: false,
            employee: null,
            inspected: 0
        }
    );


    // EXERCISE 13 - TEST EXECUTION SUMMARIES

    console.log('\nEXERCISE 13 - TEST RESULT SUMMARIES');

    function summarizeTests(results) {

        const summary = {

            total: results.length,

            passed: 0,

            failed: 0,

            skipped: 0,

            timedOut: 0

        };

        for (const result of results) {

            switch (result) {

                case 'Passed':
                    summary.passed++;
                    break;

                case 'Failed':
                    summary.failed++;
                    break;

                case 'Skipped':
                    summary.skipped++;
                    break;

                case 'Timed Out':
                    summary.timedOut++;
                    break;

                default:
                    throw new Error(
                        'Invalid test status: ' + result
                    );

            }

        }

        return {

            ...summary,

            passPercentage: summary.total

                ? Number(
                    (
                        summary.passed /
                        summary.total * 100
                    ).toFixed(2)
                )

                : 0

        };

    }

    const simulatedResults = [

        'Passed',

        'Passed',

        'Failed',

        'Passed',

        'Skipped',

        'Passed',

        'Timed Out',

        'Passed',

        'Failed',

        'Passed'

    ];

    const testSummary =
        summarizeTests(simulatedResults);

    assert.deepStrictEqual(testSummary, {

        total: 10,

        passed: 6,

        failed: 2,

        skipped: 1,

        timedOut: 1,

        passPercentage: 60

    });

    assert.deepStrictEqual(summarizeTests([]), {

        total: 0,

        passed: 0,

        failed: 0,

        skipped: 0,

        timedOut: 0,

        passPercentage: 0

    });

    assert.throws(

        () => summarizeTests(['Unknown']),

        /Invalid test status/

    );

    console.log('Test Execution Summary:', testSummary);

    console.log('Empty Result Validation: PASS');

    console.log('Invalid Status Validation: PASS');


    // EXERCISE 14 - COMBINED BUSINESS WORKFLOW

    console.log('\nEXERCISE 14 - COMBINED WORKFLOW');

    function getActiveEmployees(records) {

        return records.filter(
            employee => employee.active
        );

    }

    function getEligibleEmployees(records, minimumSalary) {

        return records.filter(
            employee =>
                employee.active &&
                employee.salary >= minimumSalary
        );

    }

    function summarizeEmployees(records) {

        const payroll = records.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        return {

            count: records.length,

            active: records.filter(
                employee => employee.active
            ).length,

            inactive: records.filter(
                employee => !employee.active
            ).length,

            payroll,

            averageSalary: records.length
                ? payroll / records.length
                : 0,

            totalLeave: records.reduce(
                (sum, employee) => sum + employee.leave,
                0
            )

        };

    }

    function reviseEmployeeSalary(employee, percentage) {

        if (!employee.active) {

            return {
                success: false,
                message: 'Employee is inactive',
                employee: { ...employee }
            };

        }

        if (
            !Number.isFinite(percentage) ||
            percentage <= 0 ||
            percentage > 30
        ) {

            return {
                success: false,
                message: 'Invalid increment percentage',
                employee: { ...employee }
            };

        }

        return {

            success: true,

            message: 'Salary updated',

            employee: {

                ...employee,

                salary: Math.round(
                    employee.salary *
                    (1 + percentage / 100)
                )

            }

        };

    }

    function approveLeave(employee, days) {

        if (!employee.active) {

            return {
                success: false,
                message: 'Employee is inactive',
                employee: { ...employee }
            };

        }

        if (
            !Number.isInteger(days) ||
            days <= 0
        ) {

            return {
                success: false,
                message: 'Invalid leave days',
                employee: { ...employee }
            };

        }

        if (days > employee.leave) {

            return {
                success: false,
                message: 'Insufficient leave balance',
                employee: { ...employee }
            };

        }

        return {

            success: true,

            message: 'Leave approved',

            employee: {

                ...employee,

                leave: employee.leave - days

            }

        };

    }


    // Preserve the original dataset.

    const originalSnapshot = employees.map(
        employee => ({ ...employee })
    );

    let currentEmployees = employees.map(
        employee => ({ ...employee })
    );


    // Validate the initial employee summary.

    const initialSummary =
        summarizeEmployees(currentEmployees);

    assert.deepStrictEqual(initialSummary, {

        count: 6,

        active: 4,

        inactive: 2,

        payroll: 300000,

        averageSalary: 50000,

        totalLeave: 50

    });


    // Combine function return values.

    const activeSummary = summarizeEmployees(

        getActiveEmployees(currentEmployees)

    );

    assert.equal(activeSummary.count, 4);

    assert.equal(activeSummary.payroll, 220000);


    const eligibleSummary = summarizeEmployees(

        getEligibleEmployees(
            currentEmployees,
            50000
        )

    );

    assert.equal(eligibleSummary.count, 3);

    assert.equal(eligibleSummary.payroll, 180000);


    // Combined salary and leave scenarios.

    const businessScenarios = [

        {
            id: 'RET_001',
            employeeId: 'EMP001',
            operation: 'salary',
            amount: 10,
            success: true,
            message: 'Salary updated',
            salary: 55000,
            leave: 12
        },

        {
            id: 'RET_002',
            employeeId: 'EMP003',
            operation: 'salary',
            amount: 10,
            success: false,
            message: 'Employee is inactive',
            salary: 45000,
            leave: 8
        },

        {
            id: 'RET_003',
            employeeId: 'EMP004',
            operation: 'salary',
            amount: 20,
            success: true,
            message: 'Salary updated',
            salary: 72000,
            leave: 5
        },

        {
            id: 'RET_004',
            employeeId: 'EMP006',
            operation: 'salary',
            amount: 31,
            success: false,
            message: 'Invalid increment percentage',
            salary: 70000,
            leave: 15
        },

        {
            id: 'RET_005',
            employeeId: 'EMP002',
            operation: 'salary',
            amount: 0,
            success: false,
            message: 'Invalid increment percentage',
            salary: 40000,
            leave: 0
        },

        {
            id: 'RET_006',
            employeeId: 'EMP001',
            operation: 'leave',
            amount: 3,
            success: true,
            message: 'Leave approved',
            salary: 55000,
            leave: 9
        },

        {
            id: 'RET_007',
            employeeId: 'EMP002',
            operation: 'leave',
            amount: 1,
            success: false,
            message: 'Insufficient leave balance',
            salary: 40000,
            leave: 0
        },

        {
            id: 'RET_008',
            employeeId: 'EMP003',
            operation: 'leave',
            amount: 2,
            success: false,
            message: 'Employee is inactive',
            salary: 45000,
            leave: 8
        },

        {
            id: 'RET_009',
            employeeId: 'EMP004',
            operation: 'leave',
            amount: 5,
            success: true,
            message: 'Leave approved',
            salary: 72000,
            leave: 0
        },

        {
            id: 'RET_010',
            employeeId: 'EMP006',
            operation: 'leave',
            amount: 2.5,
            success: false,
            message: 'Invalid leave days',
            salary: 70000,
            leave: 15
        },

        {
            id: 'RET_011',
            employeeId: 'EMP006',
            operation: 'leave',
            amount: 4,
            success: true,
            message: 'Leave approved',
            salary: 70000,
            leave: 11
        },

        {
            id: 'RET_012',
            employeeId: 'EMP001',
            operation: 'salary',
            amount: 10,
            success: true,
            message: 'Salary updated',
            salary: 60500,
            leave: 9
        }

    ];

    let businessChecks = 0;

    let successfulOperations = 0;

    let rejectedOperations = 0;

    let salaryUpdates = 0;

    let approvedLeaves = 0;

    const transactionHistory = [];


    for (const scenario of businessScenarios) {

        const searchResult = findEmployee(

            currentEmployees,

            scenario.employeeId

        );

        assert.equal(searchResult.found, true);

        const employee = searchResult.employee;

        const result = scenario.operation === 'salary'

            ? reviseEmployeeSalary(
                employee,
                scenario.amount
            )

            : approveLeave(
                employee,
                scenario.amount
            );

        assert.equal(
            result.success,
            scenario.success,
            scenario.id
        );

        assert.equal(
            result.message,
            scenario.message,
            scenario.id
        );

        assert.equal(
            result.employee.salary,
            scenario.salary,
            scenario.id
        );

        assert.equal(
            result.employee.leave,
            scenario.leave,
            scenario.id
        );


        if (result.success) {

            currentEmployees = currentEmployees.map(

                record => record.id === scenario.employeeId

                    ? result.employee

                    : record

            );

            successfulOperations++;

            if (scenario.operation === 'salary') {

                salaryUpdates++;

            } else {

                approvedLeaves++;

            }

        } else {

            assert.deepStrictEqual(
                result.employee,
                employee
            );

            rejectedOperations++;

        }

        transactionHistory.push({

            id: scenario.id,

            employeeId: scenario.employeeId,

            operation: scenario.operation,

            success: result.success,

            message: result.message

        });

        businessChecks++;

        console.log(

            scenario.id,

            '| Employee:', scenario.employeeId,

            '| Operation:', scenario.operation,

            '| Result:', result.message,

            '| Salary:', result.employee.salary,

            '| Leave:', result.employee.leave,

            '| PASS'

        );

    }


    // FINAL BUSINESS VALIDATIONS

    const finalSummary =
        summarizeEmployees(currentEmployees);

    const finalActiveSummary =
        summarizeEmployees(
            getActiveEmployees(currentEmployees)
        );

    assert.equal(businessChecks, 12);

    assert.equal(successfulOperations, 6);

    assert.equal(rejectedOperations, 6);

    assert.equal(salaryUpdates, 3);

    assert.equal(approvedLeaves, 3);

    assert.equal(transactionHistory.length, 12);

    assert.equal(finalSummary.count, 6);

    assert.equal(finalSummary.active, 4);

    assert.equal(finalSummary.inactive, 2);

    assert.equal(finalSummary.payroll, 322500);

    assert.equal(finalSummary.averageSalary, 53750);

    assert.equal(finalSummary.totalLeave, 38);

    assert.equal(finalActiveSummary.payroll, 242500);

    assert.deepStrictEqual(

        currentEmployees.map(employee => employee.salary),

        [60500, 40000, 45000, 72000, 35000, 70000]

    );

    assert.deepStrictEqual(

        currentEmployees.map(employee => employee.leave),

        [9, 0, 8, 0, 10, 11]

    );

    assert.deepStrictEqual(
        employees,
        originalSnapshot
    );

    assert.equal(
        summarizeEmployees(employees).payroll,
        300000
    );

    assert.equal(
        summarizeEmployees(employees).totalLeave,
        50
    );

    console.log('Final Employee Summary:', finalSummary);

    console.log(
        'Original Dataset Preservation: PASS'
    );


    // FINAL VALIDATION SUMMARY

    console.log('\n==============================');
    console.log('FUNCTION RETURN VALUE VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Numeric Return Values: PASS');
    console.log('String Return Values: PASS');
    console.log('Boolean Return Values: PASS');
    console.log('Object Return Values: PASS');
    console.log('Array Return Values: PASS');
    console.log('Implicit Undefined: PASS');
    console.log('Empty Return Statement: PASS');

    console.log('Eligibility Checks:', eligibilityChecks);

    console.log('Name Validation Checks:', nameChecks);

    console.log('Performance Rating Checks:', ratingChecks);

    console.log('Payroll Checks:', payrollChecks);

    console.log('Login Checks:', loginChecks);

    console.log('Successful Logins:', successfulLogins);

    console.log('Rejected Logins:', rejectedLogins);

    console.log('Employees Found:', foundEmployees);

    console.log('Employees Not Found:', missingEmployees);

    console.log('Search Records Inspected:', inspectedRecords);

    console.log('Test Summary Validation: PASS');

    console.log('Business Scenarios:', businessChecks);

    console.log('Successful Operations:', successfulOperations);

    console.log('Rejected Operations:', rejectedOperations);

    console.log('Salary Updates:', salaryUpdates);

    console.log('Approved Leaves:', approvedLeaves);

    console.log('Original Payroll:', initialSummary.payroll);

    console.log('Final Payroll:', finalSummary.payroll);

    console.log('Final Active Payroll:', finalActiveSummary.payroll);

    console.log('Final Average Salary:', finalSummary.averageSalary);

    console.log('Original Leave Balance:', initialSummary.totalLeave);

    console.log('Final Leave Balance:', finalSummary.totalLeave);

    console.log('Transaction History:', transactionHistory.length);

    console.log('Original Dataset Preservation: PASS');

    console.log('Combined Workflow Validation: PASS');

    console.log('==============================');
    console.log('Function Return Value Exercise Completed');
    console.log('==============================');

}



// LESSON 26.5 - JavaScript Default Parameters

{
    const assert = require('node:assert/strict');

    console.log('\n==============================');
    console.log('JAVASCRIPT DEFAULT PARAMETERS');
    console.log('==============================');


    // EXERCISE 1 - BASIC DEFAULT PARAMETERS

    console.log('\nEXERCISE 1 - BASIC DEFAULT PARAMETERS');

    function greet(name = 'Employee') {

        return 'Welcome, ' + name;

    }

    console.log(greet());

    console.log(greet('Robert'));

    console.log(greet('Sarah'));

    assert.equal(greet(), 'Welcome, Employee');

    assert.equal(greet('Robert'), 'Welcome, Robert');

    assert.equal(greet('Sarah'), 'Welcome, Sarah');

    assert.equal(greet(undefined), 'Welcome, Employee');

    console.log('Basic Default Parameters: PASS');


    // EXERCISE 2 - MULTIPLE DEFAULT PARAMETERS

    console.log('\nEXERCISE 2 - MULTIPLE DEFAULT PARAMETERS');

    function createEmployee(

        name = 'New Employee',

        department = 'HR',

        salary = 30000,

        active = true

    ) {

        return {
            name,
            department,
            salary,
            active
        };

    }

    const defaultEmployee = createEmployee();

    const partialEmployee = createEmployee(

        'Robert James',

        'Development'

    );

    const customEmployee = createEmployee(

        'Sarah Wilson',

        'QA',

        40000,

        false

    );

    assert.deepStrictEqual(defaultEmployee, {

        name: 'New Employee',

        department: 'HR',

        salary: 30000,

        active: true

    });

    assert.deepStrictEqual(partialEmployee, {

        name: 'Robert James',

        department: 'Development',

        salary: 30000,

        active: true

    });

    assert.deepStrictEqual(customEmployee, {

        name: 'Sarah Wilson',

        department: 'QA',

        salary: 40000,

        active: false

    });

    console.log('Default Employee:', defaultEmployee);

    console.log('Partial Employee:', partialEmployee);

    console.log('Custom Employee:', customEmployee);

    console.log('Multiple Default Parameters: PASS');


    // EXERCISE 3 - UNDEFINED, NULL AND FALSY VALUES

    console.log('\nEXERCISE 3 - DEFAULT PARAMETER BEHAVIOUR');

    function getValue(value = 100) {

        return value;

    }

    const defaultScenarios = [

        {
            id: 'DEF_001',
            args: [],
            expected: 100
        },

        {
            id: 'DEF_002',
            args: [undefined],
            expected: 100
        },

        {
            id: 'DEF_003',
            args: [null],
            expected: null
        },

        {
            id: 'DEF_004',
            args: [0],
            expected: 0
        },

        {
            id: 'DEF_005',
            args: [false],
            expected: false
        },

        {
            id: 'DEF_006',
            args: [''],
            expected: ''
        },

        {
            id: 'DEF_007',
            args: [NaN],
            expected: NaN
        },

        {
            id: 'DEF_008',
            args: [250],
            expected: 250
        }

    ];

    let defaultChecks = 0;

    for (const scenario of defaultScenarios) {

        const actual = getValue(...scenario.args);

        assert.equal(

            actual,

            scenario.expected,

            scenario.id

        );

        defaultChecks++;

        console.log(

            scenario.id,

            '| Input:', scenario.args,

            '| Output:', actual,

            '| PASS'

        );

    }

    assert.equal(defaultChecks, 8);


    // EXERCISE 4 - SKIPPING OPTIONAL ARGUMENTS

    console.log('\nEXERCISE 4 - SKIPPING ARGUMENTS');

    function configureBrowser(

        browser = 'chromium',

        headless = true,

        timeout = 30000

    ) {

        return {
            browser,
            headless,
            timeout
        };

    }

    const defaultBrowser = configureBrowser();

    const customBrowser = configureBrowser(

        undefined,

        false,

        60000

    );

    const firefoxBrowser = configureBrowser(

        'firefox',

        undefined,

        45000

    );

    assert.deepStrictEqual(defaultBrowser, {

        browser: 'chromium',

        headless: true,

        timeout: 30000

    });

    assert.deepStrictEqual(customBrowser, {

        browser: 'chromium',

        headless: false,

        timeout: 60000

    });

    assert.deepStrictEqual(firefoxBrowser, {

        browser: 'firefox',

        headless: true,

        timeout: 45000

    });

    console.log('Default Browser:', defaultBrowser);

    console.log('Custom Browser:', customBrowser);

    console.log('Firefox Browser:', firefoxBrowser);

    console.log('Skipping Optional Arguments: PASS');


    // EXERCISE 5 - DEPENDENT DEFAULT PARAMETERS

    console.log('\nEXERCISE 5 - DEPENDENT DEFAULTS');

    function calculateAnnualSalary(

        monthlySalary = 50000,

        months = 12,

        annualSalary = monthlySalary * months

    ) {

        return annualSalary;

    }

    assert.equal(

        calculateAnnualSalary(),

        600000

    );

    assert.equal(

        calculateAnnualSalary(40000),

        480000

    );

    assert.equal(

        calculateAnnualSalary(50000, 6),

        300000

    );

    assert.equal(

        calculateAnnualSalary(50000, 12, 750000),

        750000

    );

    assert.equal(

        calculateAnnualSalary(0),

        0

    );

    console.log(

        'Default Annual Salary:',

        calculateAnnualSalary()

    );

    console.log(

        'Custom Monthly Salary:',

        calculateAnnualSalary(40000)

    );

    console.log(

        'Six Months Salary:',

        calculateAnnualSalary(50000, 6)

    );

    console.log(

        'Explicit Annual Salary:',

        calculateAnnualSalary(50000, 12, 750000)

    );

    console.log('Dependent Default Parameters: PASS');


    // EXERCISE 6 - FUNCTION CALL AS A DEFAULT VALUE

    console.log('\nEXERCISE 6 - DYNAMIC DEFAULT VALUES');

    let generatedIds = 0;

    function generateEmployeeId() {

        generatedIds++;

        return 'EMP' +

            String(generatedIds).padStart(3, '0');

    }

    function registerEmployee(

        name,

        id = generateEmployeeId()

    ) {

        return {
            id,
            name
        };

    }

    const employeeOne = registerEmployee('Robert');

    const employeeTwo = registerEmployee('Sarah');

    const employeeThree = registerEmployee(

        'David',

        'EMP100'

    );

    const employeeFour = registerEmployee('Michael');

    assert.deepStrictEqual(employeeOne, {

        id: 'EMP001',

        name: 'Robert'

    });

    assert.deepStrictEqual(employeeTwo, {

        id: 'EMP002',

        name: 'Sarah'

    });

    assert.deepStrictEqual(employeeThree, {

        id: 'EMP100',

        name: 'David'

    });

    assert.deepStrictEqual(employeeFour, {

        id: 'EMP003',

        name: 'Michael'

    });

    assert.equal(generatedIds, 3);

    console.log(employeeOne);

    console.log(employeeTwo);

    console.log(employeeThree);

    console.log(employeeFour);

    console.log('Automatically Generated IDs:', generatedIds);

    console.log('Dynamic Default Values: PASS');


    // EXERCISE 7 - DEFAULT ARRAY PARAMETERS

    console.log('\nEXERCISE 7 - DEFAULT ARRAYS');

    function addTestResult(result, results = []) {

        results.push(result);

        return results;

    }

    const firstResults = addTestResult('Passed');

    const secondResults = addTestResult('Failed');

    const existingResults = ['Skipped'];

    const updatedResults = addTestResult(

        'Passed',

        existingResults

    );

    assert.deepStrictEqual(

        firstResults,

        ['Passed']

    );

    assert.deepStrictEqual(

        secondResults,

        ['Failed']

    );

    assert.notEqual(

        firstResults,

        secondResults

    );

    assert.deepStrictEqual(

        updatedResults,

        ['Skipped', 'Passed']

    );

    assert.equal(

        updatedResults,

        existingResults

    );

    console.log('First Results:', firstResults);

    console.log('Second Results:', secondResults);

    console.log('Existing Results:', existingResults);

    console.log('Independent Default Arrays: PASS');


    // EXERCISE 8 - DEFAULT OBJECT PARAMETERS

    console.log('\nEXERCISE 8 - DEFAULT OBJECTS');

    function createTestOptions(options = {}) {

        return {

            browser: 'chromium',

            headless: true,

            timeout: 30000,

            retries: 0,

            ...options

        };

    }

    const defaultOptions = createTestOptions();

    const overriddenOptions = createTestOptions({

        headless: false,

        timeout: 60000,

        retries: 2

    });

    assert.deepStrictEqual(defaultOptions, {

        browser: 'chromium',

        headless: true,

        timeout: 30000,

        retries: 0

    });

    assert.deepStrictEqual(overriddenOptions, {

        browser: 'chromium',

        headless: false,

        timeout: 60000,

        retries: 2

    });

    assert.equal(

        defaultOptions.timeout,

        30000

    );

    console.log('Default Options:', defaultOptions);

    console.log('Overridden Options:', overriddenOptions);

    console.log('Default Object Validation: PASS');


    // EXERCISE 9 - DESTRUCTURED DEFAULT PARAMETERS

    console.log('\nEXERCISE 9 - DESTRUCTURED DEFAULTS');

    function createConfiguration({

        browser = 'chromium',

        headless = true,

        timeout = 30000,

        retries = 0,

        workers = 1

    } = {}) {

        return {

            browser,

            headless,

            timeout,

            retries,

            workers

        };

    }

    const configurationScenarios = [

        {
            id: 'CFG_001',
            args: [],
            expected: {
                browser: 'chromium',
                headless: true,
                timeout: 30000,
                retries: 0,
                workers: 1
            }
        },

        {
            id: 'CFG_002',
            args: [{}],
            expected: {
                browser: 'chromium',
                headless: true,
                timeout: 30000,
                retries: 0,
                workers: 1
            }
        },

        {
            id: 'CFG_003',
            args: [{
                browser: 'firefox',
                headless: false
            }],
            expected: {
                browser: 'firefox',
                headless: false,
                timeout: 30000,
                retries: 0,
                workers: 1
            }
        },

        {
            id: 'CFG_004',
            args: [{
                timeout: 0,
                retries: 0
            }],
            expected: {
                browser: 'chromium',
                headless: true,
                timeout: 0,
                retries: 0,
                workers: 1
            }
        },

        {
            id: 'CFG_005',
            args: [{
                browser: undefined,
                headless: false,
                timeout: undefined
            }],
            expected: {
                browser: 'chromium',
                headless: false,
                timeout: 30000,
                retries: 0,
                workers: 1
            }
        },

        {
            id: 'CFG_006',
            args: [{
                browser: 'webkit',
                headless: false,
                timeout: 60000,
                retries: 2,
                workers: 4
            }],
            expected: {
                browser: 'webkit',
                headless: false,
                timeout: 60000,
                retries: 2,
                workers: 4
            }
        }

    ];

    let configurationChecks = 0;

    for (const scenario of configurationScenarios) {

        const actual = createConfiguration(

            ...scenario.args

        );

        assert.deepStrictEqual(

            actual,

            scenario.expected,

            scenario.id

        );

        configurationChecks++;

        console.log(

            scenario.id,

            '| Configuration:', actual,

            '| PASS'

        );

    }

    assert.equal(configurationChecks, 6);


    // EXERCISE 10 - DEFAULTS VERSUS OR AND NULLISH

    console.log('\nEXERCISE 10 - DEFAULTS VS OR VS NULLISH');

    function defaultParameter(value = 100) {

        return value;

    }

    function logicalOr(value) {

        return value || 100;

    }

    function nullishDefault(value) {

        return value ?? 100;

    }

    const comparisonScenarios = [

        [undefined, 100, 100, 100],

        [null, null, 100, 100],

        [0, 0, 100, 0],

        [false, false, 100, false],

        ['', '', 100, ''],

        [NaN, NaN, 100, NaN],

        [250, 250, 250, 250]

    ];

    let comparisonChecks = 0;

    for (const [

        input,

        expectedDefault,

        expectedOr,

        expectedNullish

    ] of comparisonScenarios) {

        const actualDefault = defaultParameter(input);

        const actualOr = logicalOr(input);

        const actualNullish = nullishDefault(input);

        assert.equal(

            actualDefault,

            expectedDefault

        );

        assert.equal(

            actualOr,

            expectedOr

        );

        assert.equal(

            actualNullish,

            expectedNullish

        );

        comparisonChecks++;

        console.log(

            'Input:', input,

            '| Default:', actualDefault,

            '| OR:', actualOr,

            '| Nullish:', actualNullish,

            '| PASS'

        );

    }

    assert.equal(comparisonChecks, 7);


    // EXERCISE 11 - DYNAMIC PAYROLL WITH DEFAULTS

    console.log('\nEXERCISE 11 - PAYROLL DEFAULTS');

    function calculatePayroll(

        basic = 30000,

        allowances = 5000,

        deductions = 2000,

        months = 12

    ) {

        const inputs = [

            basic,

            allowances,

            deductions,

            months

        ];

        if (!inputs.every(Number.isFinite)) {

            return {

                success: false,

                message: 'Invalid payroll input'

            };

        }

        if (

            basic < 0 ||

            allowances < 0 ||

            deductions < 0 ||

            !Number.isInteger(months) ||

            months <= 0 ||

            deductions > basic + allowances

        ) {

            return {

                success: false,

                message: 'Invalid payroll input'

            };

        }

        const gross = basic + allowances;

        const net = gross - deductions;

        return {

            success: true,

            gross,

            net,

            annual: net * months

        };

    }

    const payrollScenarios = [

        {
            id: 'PAY_001',
            args: [],
            expected: {
                success: true,
                gross: 35000,
                net: 33000,
                annual: 396000
            }
        },

        {
            id: 'PAY_002',
            args: [50000],
            expected: {
                success: true,
                gross: 55000,
                net: 53000,
                annual: 636000
            }
        },

        {
            id: 'PAY_003',
            args: [40000, 15000, 5000],
            expected: {
                success: true,
                gross: 55000,
                net: 50000,
                annual: 600000
            }
        },

        {
            id: 'PAY_004',
            args: [25000, 0, 0],
            expected: {
                success: true,
                gross: 25000,
                net: 25000,
                annual: 300000
            }
        },

        {
            id: 'PAY_005',
            args: [40000, undefined, 0, 6],
            expected: {
                success: true,
                gross: 45000,
                net: 45000,
                annual: 270000
            }
        },

        {
            id: 'PAY_006',
            args: [0, 0, 0],
            expected: {
                success: true,
                gross: 0,
                net: 0,
                annual: 0
            }
        },

        {
            id: 'PAY_007',
            args: [null],
            expected: {
                success: false,
                message: 'Invalid payroll input'
            }
        },

        {
            id: 'PAY_008',
            args: [-5000],
            expected: {
                success: false,
                message: 'Invalid payroll input'
            }
        },

        {
            id: 'PAY_009',
            args: [40000, 0, 0, 0],
            expected: {
                success: false,
                message: 'Invalid payroll input'
            }
        },

        {
            id: 'PAY_010',
            args: [10000, 0, 15000],
            expected: {
                success: false,
                message: 'Invalid payroll input'
            }
        }

    ];

    let payrollChecks = 0;

    let validPayrolls = 0;

    let rejectedPayrolls = 0;

    for (const scenario of payrollScenarios) {

        const actual = calculatePayroll(

            ...scenario.args

        );

        assert.deepStrictEqual(

            actual,

            scenario.expected,

            scenario.id

        );

        if (actual.success) {

            validPayrolls++;

        } else {

            rejectedPayrolls++;

        }

        payrollChecks++;

        console.log(

            scenario.id,

            '| Result:', actual,

            '| PASS'

        );

    }

    assert.equal(payrollChecks, 10);

    assert.equal(validPayrolls, 6);

    assert.equal(rejectedPayrolls, 4);


    // EXERCISE 12 - COMBINED AUTOMATION CONFIGURATION

    console.log('\nEXERCISE 12 - COMBINED WORKFLOW');

    const supportedBrowsers = [

        'chromium',

        'firefox',

        'webkit'

    ];

    function prepareTestExecution({

        testName = 'Employee Smoke Test',

        browser = 'chromium',

        headless = true,

        timeout = 30000,

        retries = 0,

        workers = 1,

        screenshot = 'only-on-failure'

    } = {}) {

        const errors = {};

        if (

            typeof testName !== 'string' ||

            testName.trim() === ''

        ) {

            errors.testName = 'Test name is required';

        }

        if (!supportedBrowsers.includes(browser)) {

            errors.browser = 'Unsupported browser';

        }

        if (typeof headless !== 'boolean') {

            errors.headless = 'Invalid headless value';

        }

        if (

            !Number.isInteger(timeout) ||

            timeout < 0

        ) {

            errors.timeout = 'Invalid timeout';

        }

        if (

            !Number.isInteger(retries) ||

            retries < 0

        ) {

            errors.retries = 'Invalid retries';

        }

        if (

            !Number.isInteger(workers) ||

            workers < 1

        ) {

            errors.workers = 'Invalid workers';

        }

        if (

            !['off', 'on', 'only-on-failure']

                .includes(screenshot)

        ) {

            errors.screenshot = 'Invalid screenshot mode';

        }

        const valid =

            Object.keys(errors).length === 0;

        return {

            success: valid,

            errors,

            configuration: valid

                ? {

                    testName,

                    browser,

                    headless,

                    timeout,

                    retries,

                    workers,

                    screenshot

                }

                : null

        };

    }

    const executionScenarios = [

        {
            id: 'EXE_001',
            options: {},
            errors: {}
        },

        {
            id: 'EXE_002',
            options: {
                browser: 'firefox',
                headless: false
            },
            errors: {}
        },

        {
            id: 'EXE_003',
            options: {
                browser: 'webkit',
                retries: 2,
                workers: 4
            },
            errors: {}
        },

        {
            id: 'EXE_004',
            options: {
                timeout: 0,
                retries: 0
            },
            errors: {}
        },

        {
            id: 'EXE_005',
            options: {
                timeout: undefined,
                headless: false
            },
            errors: {}
        },

        {
            id: 'EXE_006',
            options: {
                browser: 'invalid'
            },
            errors: {
                browser: 'Unsupported browser'
            }
        },

        {
            id: 'EXE_007',
            options: {
                timeout: -1000
            },
            errors: {
                timeout: 'Invalid timeout'
            }
        },

        {
            id: 'EXE_008',
            options: {
                retries: -1
            },
            errors: {
                retries: 'Invalid retries'
            }
        },

        {
            id: 'EXE_009',
            options: {
                workers: 0
            },
            errors: {
                workers: 'Invalid workers'
            }
        },

        {
            id: 'EXE_010',
            options: {
                headless: null
            },
            errors: {
                headless: 'Invalid headless value'
            }
        },

        {
            id: 'EXE_011',
            options: {
                testName: '',
                browser: 'unknown',
                screenshot: 'invalid'
            },
            errors: {
                testName: 'Test name is required',
                browser: 'Unsupported browser',
                screenshot: 'Invalid screenshot mode'
            }
        },

        {
            id: 'EXE_012',
            options: {
                testName: 'Employee Registration',
                browser: 'chromium',
                headless: false,
                timeout: 60000,
                retries: 1,
                workers: 2,
                screenshot: 'on'
            },
            errors: {}
        }

    ];

    let executionChecks = 0;

    let acceptedConfigurations = 0;

    let rejectedConfigurations = 0;

    let configurationErrors = 0;

    const acceptedResults = [];

    for (const scenario of executionScenarios) {

        const actual = prepareTestExecution(

            scenario.options

        );

        const expectedSuccess =

            Object.keys(scenario.errors).length === 0;

        assert.equal(

            actual.success,

            expectedSuccess,

            scenario.id

        );

        assert.deepStrictEqual(

            actual.errors,

            scenario.errors,

            scenario.id

        );

        configurationErrors +=

            Object.keys(actual.errors).length;

        if (actual.success) {

            assert.notEqual(

                actual.configuration,

                null

            );

            acceptedConfigurations++;

            acceptedResults.push(

                actual.configuration

            );

        } else {

            assert.equal(

                actual.configuration,

                null

            );

            rejectedConfigurations++;

        }

        executionChecks++;

        console.log(

            scenario.id,

            '| Accepted:', actual.success,

            '| Errors:', actual.errors,

            '| PASS'

        );

    }


    // FINAL CONFIGURATION VALIDATIONS

    assert.equal(executionChecks, 12);

    assert.equal(acceptedConfigurations, 6);

    assert.equal(rejectedConfigurations, 6);

    assert.equal(configurationErrors, 8);


    // Verify the complete default configuration.

    assert.deepStrictEqual(acceptedResults[0], {

        testName: 'Employee Smoke Test',

        browser: 'chromium',

        headless: true,

        timeout: 30000,

        retries: 0,

        workers: 1,

        screenshot: 'only-on-failure'

    });


    // Explicit false must be preserved.

    assert.equal(

        acceptedResults[1].headless,

        false

    );


    // Explicit zero must be preserved.

    assert.equal(

        acceptedResults[3].timeout,

        0

    );

    assert.equal(

        acceptedResults[3].retries,

        0

    );


    // Explicit undefined must apply the default.

    assert.equal(

        acceptedResults[4].timeout,

        30000

    );


    // Verify the final custom configuration.

    assert.deepStrictEqual(acceptedResults[5], {

        testName: 'Employee Registration',

        browser: 'chromium',

        headless: false,

        timeout: 60000,

        retries: 1,

        workers: 2,

        screenshot: 'on'

    });


    // Verify configuration aggregation.

    const browserCounts = {};

    let totalWorkers = 0;

    let totalRetries = 0;

    let headedConfigurations = 0;

    let headlessConfigurations = 0;

    for (const config of acceptedResults) {

        browserCounts[config.browser] =

            (browserCounts[config.browser] ?? 0) + 1;

        totalWorkers += config.workers;

        totalRetries += config.retries;

        if (config.headless) {

            headlessConfigurations++;

        } else {

            headedConfigurations++;

        }

    }

    assert.deepStrictEqual(browserCounts, {

        chromium: 4,

        firefox: 1,

        webkit: 1

    });

    assert.equal(totalWorkers, 10);

    assert.equal(totalRetries, 3);

    assert.equal(headedConfigurations, 3);

    assert.equal(headlessConfigurations, 3);

    console.log('Browser Distribution:', browserCounts);

    console.log('Total Configured Workers:', totalWorkers);

    console.log('Total Configured Retries:', totalRetries);

    console.log('Headed Configurations:', headedConfigurations);

    console.log('Headless Configurations:', headlessConfigurations);


    // FINAL VALIDATION SUMMARY

    console.log('\n==============================');

    console.log('DEFAULT PARAMETER VALIDATION SUMMARY');

    console.log('==============================');

    console.log('Basic Default Parameters: PASS');

    console.log('Multiple Default Parameters: PASS');

    console.log('Default Behaviour Checks:', defaultChecks);

    console.log('Skipping Optional Arguments: PASS');

    console.log('Dependent Defaults: PASS');

    console.log('Automatically Generated IDs:', generatedIds);

    console.log('Dynamic Default Values: PASS');

    console.log('Independent Default Arrays: PASS');

    console.log('Default Object Parameters: PASS');

    console.log('Configuration Checks:', configurationChecks);

    console.log('Default Comparison Checks:', comparisonChecks);

    console.log('Payroll Scenarios:', payrollChecks);

    console.log('Valid Payroll Scenarios:', validPayrolls);

    console.log('Rejected Payroll Scenarios:', rejectedPayrolls);

    console.log('Execution Configuration Scenarios:', executionChecks);

    console.log('Accepted Configurations:', acceptedConfigurations);

    console.log('Rejected Configurations:', rejectedConfigurations);

    console.log('Configuration Errors:', configurationErrors);

    console.log('Browser Distribution:', browserCounts);

    console.log('Total Configured Workers:', totalWorkers);

    console.log('Total Configured Retries:', totalRetries);

    console.log('Headed Configurations:', headedConfigurations);

    console.log('Headless Configurations:', headlessConfigurations);

    console.log('Explicit Zero Preservation: PASS');

    console.log('Explicit False Preservation: PASS');

    console.log('Undefined Default Handling: PASS');

    console.log('Combined Configuration Workflow: PASS');

    console.log('==============================');

    console.log('Default Parameter Exercise Completed');

    console.log('==============================');

}



// LESSON 26.6 - JavaScript Arrow Functions

{
    const assert = require('node:assert/strict');

    console.log('\n==============================');
    console.log('JAVASCRIPT ARROW FUNCTIONS');
    console.log('==============================');


    // EXERCISE 1 - BASIC ARROW FUNCTIONS

    console.log('\nEXERCISE 1 - BASIC ARROW FUNCTIONS');

    const greet = () => 'Welcome to Arrow Functions';

    const login = () => 'Login successful';

    const logout = () => 'Logout successful';

    assert.equal(
        greet(),
        'Welcome to Arrow Functions'
    );

    assert.equal(login(), 'Login successful');

    assert.equal(logout(), 'Logout successful');

    console.log(greet());
    console.log(login());
    console.log(logout());

    console.log('Basic Arrow Functions: PASS');


    // EXERCISE 2 - SINGLE PARAMETER

    console.log('\nEXERCISE 2 - SINGLE PARAMETER');

    const double = number => number * 2;

    const square = number => number * number;

    const formatName = name => name.trim().toUpperCase();

    const generateEmployeeId = number =>
        'EMP' + String(number).padStart(3, '0');

    assert.equal(double(10), 20);
    assert.equal(double(0), 0);
    assert.equal(double(-5), -10);

    assert.equal(square(5), 25);

    assert.equal(formatName('  Robert  '), 'ROBERT');

    assert.equal(generateEmployeeId(7), 'EMP007');

    console.log('Double:', double(10));
    console.log('Square:', square(5));
    console.log('Formatted Name:', formatName('Robert'));
    console.log('Employee ID:', generateEmployeeId(7));

    console.log('Single Parameter Validation: PASS');


    // EXERCISE 3 - MULTIPLE PARAMETERS

    console.log('\nEXERCISE 3 - MULTIPLE PARAMETERS');

    const add = (a, b) => a + b;

    const subtract = (a, b) => a - b;

    const multiply = (a, b) => a * b;

    const divide = (a, b) => a / b;

    assert.equal(add(20, 10), 30);
    assert.equal(subtract(20, 10), 10);
    assert.equal(multiply(20, 10), 200);
    assert.equal(divide(20, 10), 2);

    console.log('Addition:', add(20, 10));
    console.log('Subtraction:', subtract(20, 10));
    console.log('Multiplication:', multiply(20, 10));
    console.log('Division:', divide(20, 10));

    console.log('Multiple Parameters: PASS');


    // EXERCISE 4 - IMPLICIT AND EXPLICIT RETURN

    console.log('\nEXERCISE 4 - RETURN BEHAVIOUR');

    const implicitReturn = number => number * 2;

    const explicitReturn = number => {
        return number * 2;
    };

    const missingReturn = number => {
        number * 2;
    };

    assert.equal(implicitReturn(10), 20);

    assert.equal(explicitReturn(10), 20);

    assert.equal(missingReturn(10), undefined);

    console.log(
        'Implicit Return:',
        implicitReturn(10)
    );

    console.log(
        'Explicit Return:',
        explicitReturn(10)
    );

    console.log(
        'Missing Return:',
        missingReturn(10)
    );

    console.log('Return Behaviour: PASS');


    // EXERCISE 5 - RETURNING OBJECTS

    console.log('\nEXERCISE 5 - RETURNING OBJECTS');

    const createEmployee = (
        id,
        name,
        salary,
        active = true
    ) => ({
        id,
        name,
        salary,
        active
    });

    const employeeOne = createEmployee(
        'EMP001',
        'Robert James',
        50000
    );

    const employeeTwo = createEmployee(
        'EMP002',
        'Sarah Wilson',
        40000,
        false
    );

    assert.deepStrictEqual(employeeOne, {
        id: 'EMP001',
        name: 'Robert James',
        salary: 50000,
        active: true
    });

    assert.deepStrictEqual(employeeTwo, {
        id: 'EMP002',
        name: 'Sarah Wilson',
        salary: 40000,
        active: false
    });

    console.log('First Employee:', employeeOne);

    console.log('Second Employee:', employeeTwo);

    console.log('Object Return Validation: PASS');


    // EXERCISE 6 - DEFAULT PARAMETERS

    console.log('\nEXERCISE 6 - DEFAULT PARAMETERS');

    const configureTest = (
        browser = 'chromium',
        headless = true,
        timeout = 30000,
        retries = 0
    ) => ({
        browser,
        headless,
        timeout,
        retries
    });

    assert.deepStrictEqual(configureTest(), {
        browser: 'chromium',
        headless: true,
        timeout: 30000,
        retries: 0
    });

    const customConfig = configureTest(
        'firefox',
        false,
        60000,
        2
    );

    assert.deepStrictEqual(customConfig, {
        browser: 'firefox',
        headless: false,
        timeout: 60000,
        retries: 2
    });

    const zeroConfig = configureTest(
        undefined,
        false,
        0,
        0
    );

    assert.equal(zeroConfig.browser, 'chromium');
    assert.equal(zeroConfig.headless, false);
    assert.equal(zeroConfig.timeout, 0);
    assert.equal(zeroConfig.retries, 0);

    console.log('Default Configuration:', configureTest());
    console.log('Custom Configuration:', customConfig);
    console.log('Zero Configuration:', zeroConfig);

    console.log('Default Parameter Validation: PASS');


    // EMPLOYEE DATA FOR REMAINING EXERCISES

    const employees = [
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
            leave: 0,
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
            department: 'Development',
            salary: 60000,
            leave: 5,
            active: true
        },
        {
            id: 'EMP005',
            name: 'Emily Brown',
            department: 'QA',
            salary: 35000,
            leave: 10,
            active: false
        },
        {
            id: 'EMP006',
            name: 'Michael Johnson',
            department: 'Finance',
            salary: 70000,
            leave: 15,
            active: true
        }
    ];

    const originalSnapshot = employees.map(
        employee => ({ ...employee })
    );


    // EXERCISE 7 - ARROW FUNCTIONS WITH ARRAY METHODS

    console.log('\nEXERCISE 7 - ARRAY METHODS');

    // MAP

    const employeeIds = employees.map(
        employee => employee.id
    );

    assert.deepStrictEqual(employeeIds, [
        'EMP001',
        'EMP002',
        'EMP003',
        'EMP004',
        'EMP005',
        'EMP006'
    ]);

    const annualSalaries = employees.map(
        employee => employee.salary * 12
    );

    assert.deepStrictEqual(annualSalaries, [
        600000,
        480000,
        540000,
        720000,
        420000,
        840000
    ]);


    // FILTER

    const activeEmployees = employees.filter(
        employee => employee.active
    );

    const inactiveEmployees = employees.filter(
        employee => !employee.active
    );

    assert.equal(activeEmployees.length, 4);
    assert.equal(inactiveEmployees.length, 2);


    // FIND AND FINDINDEX

    const foundEmployee = employees.find(
        employee => employee.id === 'EMP004'
    );

    assert.equal(foundEmployee.name, 'James Martin');

    assert.equal(
        employees.findIndex(
            employee => employee.id === 'EMP004'
        ),
        3
    );

    assert.equal(
        employees.find(
            employee => employee.id === 'EMP999'
        ),
        undefined
    );


    // SOME AND EVERY

    assert.equal(
        employees.some(
            employee => employee.leave === 0
        ),
        true
    );

    assert.equal(
        employees.every(
            employee => employee.salary > 0
        ),
        true
    );

    assert.equal(
        employees.every(
            employee => employee.active
        ),
        false
    );


    // REDUCE

    const totalPayroll = employees.reduce(
        (total, employee) => total + employee.salary,
        0
    );

    const activePayroll = activeEmployees.reduce(
        (total, employee) => total + employee.salary,
        0
    );

    assert.equal(totalPayroll, 300000);

    assert.equal(activePayroll, 220000);


    // SORT WITHOUT MODIFYING ORIGINAL ARRAY

    const sortedEmployees = [...employees].sort(
        (a, b) => a.salary - b.salary
    );

    assert.deepStrictEqual(
        sortedEmployees.map(employee => employee.salary),
        [35000, 40000, 45000, 50000, 60000, 70000]
    );


    // FOREACH

    const processedIds = [];

    employees.forEach(
        employee => processedIds.push(employee.id)
    );

    assert.deepStrictEqual(processedIds, employeeIds);

    assert.deepStrictEqual(employees, originalSnapshot);

    console.log('Employee IDs:', employeeIds);
    console.log('Annual Salaries:', annualSalaries);
    console.log('Active Employees:', activeEmployees.length);
    console.log('Inactive Employees:', inactiveEmployees.length);
    console.log('Found Employee:', foundEmployee.name);
    console.log('Total Payroll:', totalPayroll);
    console.log('Active Payroll:', activePayroll);

    console.log('Array Method Validation: PASS');


    // EXERCISE 8 - DATA-DRIVEN LOGIN VALIDATION

    console.log('\nEXERCISE 8 - LOGIN VALIDATION');

    const accounts = {
        Admin: 'Admin@123',
        HRManager: 'HR@123',
        Employee: 'Emp@123'
    };

    const validateLogin = (username, password) => {

        if (
            typeof username !== 'string' ||
            username.trim() === ''
        ) {
            return 'Username is required';
        }

        if (
            typeof password !== 'string' ||
            password.trim() === ''
        ) {
            return 'Password is required';
        }

        if (
            Object.hasOwn(accounts, username) &&
            accounts[username] === password
        ) {
            return 'Login successful';
        }

        return 'Invalid credentials';
    };

    const loginScenarios = [
        ['ARL_001', 'Admin', 'Admin@123',
         'Login successful'],

        ['ARL_002', 'HRManager', 'HR@123',
         'Login successful'],

        ['ARL_003', 'Employee', 'Emp@123',
         'Login successful'],

        ['ARL_004', 'Admin', 'WrongPassword',
         'Invalid credentials'],

        ['ARL_005', 'Unknown', 'Admin@123',
         'Invalid credentials'],

        ['ARL_006', '', 'Admin@123',
         'Username is required'],

        ['ARL_007', 'Admin', '',
         'Password is required'],

        ['ARL_008', undefined, 'Admin@123',
         'Username is required'],

        ['ARL_009', 'admin', 'Admin@123',
         'Invalid credentials'],

        ['ARL_010', 'Admin', 'Admin@123',
         'Login successful']
    ];

    let loginChecks = 0;
    let successfulLogins = 0;
    let rejectedLogins = 0;

    loginScenarios.forEach(
        ([id, username, password, expected]) => {

            const actual = validateLogin(
                username,
                password
            );

            assert.equal(actual, expected, id);

            if (actual === 'Login successful') {
                successfulLogins++;
            } else {
                rejectedLogins++;
            }

            loginChecks++;

            console.log(id, '|', actual, '| PASS');
        }
    );

    assert.equal(loginChecks, 10);
    assert.equal(successfulLogins, 4);
    assert.equal(rejectedLogins, 6);


    // EXERCISE 9 - ARROW FUNCTIONS AND THIS

    console.log('\nEXERCISE 9 - LEXICAL THIS');

    const manager = {

        name: 'HR Manager',

        traditionalMethod: function() {
            return this.name;
        },

        createArrowFunction: function() {

            // The arrow function inherits this
            // from createArrowFunction.

            return () => this.name;
        }
    };

    assert.equal(
        manager.traditionalMethod(),
        'HR Manager'
    );

    const getManagerName =
        manager.createArrowFunction();

    assert.equal(
        getManagerName(),
        'HR Manager'
    );

    // Calling with another this value does not
    // change the arrow function's lexical this.

    assert.equal(
        getManagerName.call({ name: 'Finance Manager' }),
        'HR Manager'
    );

    // Traditional functions can receive another this.

    assert.equal(
        manager.traditionalMethod.call({
            name: 'Finance Manager'
        }),
        'Finance Manager'
    );

    console.log(
        'Traditional Method:',
        manager.traditionalMethod()
    );

    console.log(
        'Arrow Function:',
        getManagerName()
    );

    console.log(
        'Arrow With Different This:',
        getManagerName.call({
            name: 'Finance Manager'
        })
    );

    console.log('Lexical This Validation: PASS');


    // EXERCISE 10 - ARROW FUNCTION LIMITATIONS

    console.log('\nEXERCISE 10 - ARROW FUNCTION LIMITATIONS');

    const normalFunction = function() {
        return Array.from(arguments);
    };

    assert.deepStrictEqual(
        normalFunction(10, 20, 30),
        [10, 20, 30]
    );

    // Arrow functions do not have their own
    // arguments object. Rest parameters can be used.

    const collectValues = (...values) => values;

    assert.deepStrictEqual(
        collectValues(10, 20, 30),
        [10, 20, 30]
    );

    // Arrow functions cannot be constructors.

    const ArrowEmployee = name => ({ name });

    assert.throws(
        () => new ArrowEmployee('Robert'),
        TypeError
    );

    // Ordinary function expressions can be constructors.

    const NormalEmployee = function(name) {
        this.name = name;
    };

    const constructedEmployee =
        new NormalEmployee('Robert');

    assert.equal(
        constructedEmployee.name,
        'Robert'
    );

    console.log('Traditional Arguments: PASS');
    console.log('Rest Parameter Alternative: PASS');
    console.log('Arrow Constructor Restriction: PASS');


    // EXERCISE 11 - COMBINED EMPLOYEE WORKFLOW

    console.log('\nEXERCISE 11 - COMBINED WORKFLOW');

    const summarizeEmployees = records => ({

        total: records.length,

        active: records.filter(
            employee => employee.active
        ).length,

        inactive: records.filter(
            employee => !employee.active
        ).length,

        payroll: records.reduce(
            (total, employee) => total + employee.salary,
            0
        ),

        leave: records.reduce(
            (total, employee) => total + employee.leave,
            0
        )
    });

    const reviseSalaries = (
        records,
        percentage = 10
    ) => records.map(employee => ({

        ...employee,

        salary: employee.active
            ? Math.round(
                employee.salary *
                (1 + percentage / 100)
            )
            : employee.salary
    }));

    const getEligibleEmployees = (
        records,
        minimumSalary = 50000
    ) => records.filter(
        employee =>
            employee.active &&
            employee.salary >= minimumSalary
    );

    const initialSummary =
        summarizeEmployees(employees);

    assert.deepStrictEqual(initialSummary, {
        total: 6,
        active: 4,
        inactive: 2,
        payroll: 300000,
        leave: 50
    });

    const revisedEmployees =
        reviseSalaries(employees);

    const revisedSummary =
        summarizeEmployees(revisedEmployees);

    assert.equal(revisedSummary.payroll, 322000);

    assert.equal(
        revisedSummary.payroll - initialSummary.payroll,
        22000
    );

    assert.deepStrictEqual(
        revisedEmployees.map(
            employee => employee.salary
        ),
        [55000, 44000, 45000, 66000, 35000, 77000]
    );

    const eligibleEmployees =
        getEligibleEmployees(revisedEmployees);

    assert.deepStrictEqual(
        eligibleEmployees.map(
            employee => employee.id
        ),
        ['EMP001', 'EMP004', 'EMP006']
    );

    const eligiblePayroll =
        eligibleEmployees.reduce(
            (total, employee) =>
                total + employee.salary,
            0
        );

    assert.equal(eligiblePayroll, 198000);

    assert.deepStrictEqual(
        employees,
        originalSnapshot
    );

    console.log('Initial Summary:', initialSummary);
    console.log('Revised Summary:', revisedSummary);
    console.log('Payroll Increase:', 22000);
    console.log('Eligible Employees:', eligibleEmployees.length);
    console.log('Eligible Payroll:', eligiblePayroll);

    console.log('Original Dataset Preservation: PASS');


    // EXERCISE 12 - ASYNCHRONOUS ARROW FUNCTIONS

    const runAsyncExercises = async () => {

        console.log('\nEXERCISE 12 - ASYNC ARROW FUNCTIONS');

        const delay = ms => new Promise(
            resolve => setTimeout(resolve, ms)
        );

        // Simulated asynchronous employee retrieval.

        const fetchEmployee = async id => {

            await delay(100);

            const employee = employees.find(
                record => record.id === id
            );

            if (!employee) {
                throw new Error(
                    'Employee not found: ' + id
                );
            }

            return { ...employee };
        };

        const employee =
            await fetchEmployee('EMP001');

        assert.deepStrictEqual(
            employee,
            employees[0]
        );

        console.log(
            'Async Employee:',
            employee.name
        );


        // SEQUENTIAL EXECUTION

        const requestedIds = [
            'EMP001',
            'EMP002',
            'EMP004'
        ];

        const sequentialResults = [];

        for (const id of requestedIds) {

            const result = await fetchEmployee(id);

            sequentialResults.push(result);
        }

        assert.equal(sequentialResults.length, 3);


        // CONCURRENT EXECUTION

        const concurrentResults = await Promise.all(

            requestedIds.map(
                id => fetchEmployee(id)
            )
        );

        assert.deepStrictEqual(
            concurrentResults,
            sequentialResults
        );


        // EXPECTED ASYNC ERROR

        await assert.rejects(
            () => fetchEmployee('EMP999'),
            /Employee not found: EMP999/
        );


        // MIXED ASYNC RESULTS

        const mixedResults = await Promise.allSettled(

            ['EMP001', 'EMP999', 'EMP006'].map(
                id => fetchEmployee(id)
            )
        );

        const fulfilled = mixedResults.filter(
            result => result.status === 'fulfilled'
        );

        const rejected = mixedResults.filter(
            result => result.status === 'rejected'
        );

        assert.equal(fulfilled.length, 2);

        assert.equal(rejected.length, 1);

        assert.equal(
            rejected[0].reason.message,
            'Employee not found: EMP999'
        );

        console.log(
            'Sequential Results:',
            sequentialResults.length
        );

        console.log(
            'Concurrent Results:',
            concurrentResults.length
        );

        console.log(
            'Fulfilled Requests:',
            fulfilled.length
        );

        console.log(
            'Rejected Requests:',
            rejected.length
        );

        console.log('Async Error Handling: PASS');

        console.log(
            'Sequential and Concurrent Equality: PASS'
        );


        // FINAL VALIDATION SUMMARY

        console.log('\n==============================');
        console.log('ARROW FUNCTION VALIDATION SUMMARY');
        console.log('==============================');

        console.log('Basic Arrow Functions: PASS');
        console.log('Single Parameter Validation: PASS');
        console.log('Multiple Parameter Validation: PASS');
        console.log('Implicit Return: PASS');
        console.log('Explicit Return: PASS');
        console.log('Missing Return: PASS');
        console.log('Object Return Validation: PASS');
        console.log('Default Parameters: PASS');

        console.log('Total Employee Records:', employees.length);

        console.log('Active Employees:', activeEmployees.length);

        console.log('Inactive Employees:', inactiveEmployees.length);

        console.log('Original Payroll:', totalPayroll);

        console.log('Active Payroll:', activePayroll);

        console.log('Map Validation: PASS');
        console.log('Filter Validation: PASS');
        console.log('Find Validation: PASS');
        console.log('FindIndex Validation: PASS');
        console.log('Some Validation: PASS');
        console.log('Every Validation: PASS');
        console.log('Reduce Validation: PASS');
        console.log('Sort Validation: PASS');
        console.log('ForEach Validation: PASS');

        console.log('Login Scenarios:', loginChecks);

        console.log('Successful Logins:', successfulLogins);

        console.log('Rejected Logins:', rejectedLogins);

        console.log('Lexical This Validation: PASS');
        console.log('Arrow Constructor Restriction: PASS');

        console.log('Revised Payroll:', revisedSummary.payroll);

        console.log(
            'Payroll Increase:',
            revisedSummary.payroll - initialSummary.payroll
        );

        console.log(
            'Eligible Employees:',
            eligibleEmployees.length
        );

        console.log('Eligible Payroll:', eligiblePayroll);

        console.log('Original Dataset Preservation: PASS');

        console.log(
            'Sequential Async Results:',
            sequentialResults.length
        );

        console.log(
            'Concurrent Async Results:',
            concurrentResults.length
        );

        console.log(
            'Fulfilled Async Requests:',
            fulfilled.length
        );

        console.log(
            'Rejected Async Requests:',
            rejected.length
        );

        console.log('Async Error Handling: PASS');
        console.log('Combined Workflow Validation: PASS');

        console.log('==============================');
        console.log('Arrow Function Exercise Completed');
        console.log('==============================');
    };

    runAsyncExercises().catch(error => {

        console.error('ASYNC EXERCISE FAILED:', error);

        process.exitCode = 1;
    });
}



// LESSON 26.7 - JavaScript Rest Parameters

{
    const assert = require('node:assert/strict');

    console.log('\n==============================');
    console.log('JAVASCRIPT REST PARAMETERS');
    console.log('==============================');


    // EXERCISE 1 - BASIC REST PARAMETERS

    console.log('\nEXERCISE 1 - BASIC REST PARAMETERS');

    function collectValues(...values) {

        return values;

    }

    assert.deepStrictEqual(
        collectValues(10, 20, 30),
        [10, 20, 30]
    );

    assert.deepStrictEqual(
        collectValues(100),
        [100]
    );

    assert.deepStrictEqual(
        collectValues(),
        []
    );

    assert.equal(
        Array.isArray(collectValues(10, 20)),
        true
    );

    console.log(
        'Multiple Arguments:',
        collectValues(10, 20, 30)
    );

    console.log(
        'Single Argument:',
        collectValues(100)
    );

    console.log(
        'No Arguments:',
        collectValues()
    );

    console.log('Basic Rest Parameters: PASS');


    // EXERCISE 2 - REST PARAMETERS WITH STRINGS

    console.log('\nEXERCISE 2 - STRING ARGUMENTS');

    function joinDepartments(...departments) {

        return departments.join(', ');

    }

    const departmentList = joinDepartments(
        'HR',
        'QA',
        'Development',
        'Finance'
    );

    assert.equal(
        departmentList,
        'HR, QA, Development, Finance'
    );

    assert.equal(
        joinDepartments('IT'),
        'IT'
    );

    assert.equal(
        joinDepartments(),
        ''
    );

    console.log('Departments:', departmentList);

    console.log('String Rest Parameters: PASS');


    // EXERCISE 3 - FIXED AND REST PARAMETERS

    console.log('\nEXERCISE 3 - FIXED AND REST PARAMETERS');

    function createTestSuite(suiteName, ...testCases) {

        return {
            suiteName,
            totalTests: testCases.length,
            testCases
        };

    }

    const loginSuite = createTestSuite(
        'Login Suite',
        'Valid Login',
        'Invalid Password',
        'Missing Username'
    );

    assert.deepStrictEqual(loginSuite, {
        suiteName: 'Login Suite',
        totalTests: 3,
        testCases: [
            'Valid Login',
            'Invalid Password',
            'Missing Username'
        ]
    });

    const emptySuite = createTestSuite(
        'Empty Suite'
    );

    assert.deepStrictEqual(emptySuite, {
        suiteName: 'Empty Suite',
        totalTests: 0,
        testCases: []
    });

    console.log('Login Suite:', loginSuite);
    console.log('Empty Suite:', emptySuite);

    console.log('Fixed and Rest Parameters: PASS');


    // EXERCISE 4 - REST WITH ARROW FUNCTIONS

    console.log('\nEXERCISE 4 - ARROW FUNCTIONS');

    const addNumbers = (...numbers) =>
        numbers.reduce(
            (total, number) => total + number,
            0
        );

    assert.equal(addNumbers(10, 20), 30);

    assert.equal(
        addNumbers(10, 20, 30, 40),
        100
    );

    assert.equal(addNumbers(100), 100);

    assert.equal(addNumbers(), 0);

    assert.equal(addNumbers(-10, 10), 0);

    console.log(
        'Two Numbers:',
        addNumbers(10, 20)
    );

    console.log(
        'Four Numbers:',
        addNumbers(10, 20, 30, 40)
    );

    console.log(
        'Empty Arguments:',
        addNumbers()
    );

    console.log('Arrow Rest Parameters: PASS');


    // EXERCISE 5 - REST VS ARGUMENTS OBJECT

    console.log('\nEXERCISE 5 - REST VS ARGUMENTS');

    function traditionalArguments(first) {

        return {
            first,
            values: Array.from(arguments),
            isArray: Array.isArray(arguments)
        };

    }

    function modernArguments(first, ...remaining) {

        return {
            first,
            values: remaining,
            isArray: Array.isArray(remaining)
        };

    }

    const traditional = traditionalArguments(
        10, 20, 30
    );

    const modern = modernArguments(
        10, 20, 30
    );

    assert.deepStrictEqual(traditional, {
        first: 10,
        values: [10, 20, 30],
        isArray: false
    });

    assert.deepStrictEqual(modern, {
        first: 10,
        values: [20, 30],
        isArray: true
    });

    console.log(
        'Traditional Arguments:',
        traditional
    );

    console.log(
        'Modern Rest Parameters:',
        modern
    );

    console.log('Arguments Comparison: PASS');


    // EXERCISE 6 - REST VS SPREAD

    console.log('\nEXERCISE 6 - REST VS SPREAD');

    const firstNumbers = [10, 20, 30];

    const secondNumbers = [40, 50];

    // Spread expands array elements.
    // Rest collects them inside addNumbers.

    const combinedTotal = addNumbers(
        ...firstNumbers,
        ...secondNumbers
    );

    assert.equal(combinedTotal, 150);

    const combinedArray = [
        ...firstNumbers,
        ...secondNumbers
    ];

    assert.deepStrictEqual(
        combinedArray,
        [10, 20, 30, 40, 50]
    );

    // Rest syntax in array destructuring.

    const [first, ...remaining] = combinedArray;

    assert.equal(first, 10);

    assert.deepStrictEqual(
        remaining,
        [20, 30, 40, 50]
    );

    // Rest syntax in object destructuring.

    const employeeDetails = {
        id: 'EMP001',
        name: 'Robert James',
        salary: 50000,
        active: true
    };

    const {
        id,
        ...otherDetails
    } = employeeDetails;

    assert.equal(id, 'EMP001');

    assert.deepStrictEqual(otherDetails, {
        name: 'Robert James',
        salary: 50000,
        active: true
    });

    console.log('Combined Array:', combinedArray);
    console.log('Combined Total:', combinedTotal);
    console.log('Remaining Values:', remaining);
    console.log('Remaining Properties:', otherDetails);

    console.log('Rest and Spread Validation: PASS');


    // EXERCISE 7 - DYNAMIC NUMERIC CALCULATIONS

    console.log('\nEXERCISE 7 - NUMERIC CALCULATIONS');

    function calculateStatistics(...numbers) {

        if (!numbers.every(Number.isFinite)) {

            return {
                success: false,
                message: 'Invalid numeric input'
            };

        }

        const total = numbers.reduce(
            (sum, number) => sum + number,
            0
        );

        return {
            success: true,
            count: numbers.length,
            total,
            average: numbers.length
                ? total / numbers.length
                : 0,
            minimum: numbers.length
                ? Math.min(...numbers)
                : null,
            maximum: numbers.length
                ? Math.max(...numbers)
                : null
        };

    }

    const statisticsScenarios = [

        {
            id: 'RST_001',
            values: [10, 20, 30],
            expected: {
                success: true,
                count: 3,
                total: 60,
                average: 20,
                minimum: 10,
                maximum: 30
            }
        },

        {
            id: 'RST_002',
            values: [100],
            expected: {
                success: true,
                count: 1,
                total: 100,
                average: 100,
                minimum: 100,
                maximum: 100
            }
        },

        {
            id: 'RST_003',
            values: [],
            expected: {
                success: true,
                count: 0,
                total: 0,
                average: 0,
                minimum: null,
                maximum: null
            }
        },

        {
            id: 'RST_004',
            values: [-10, 0, 10],
            expected: {
                success: true,
                count: 3,
                total: 0,
                average: 0,
                minimum: -10,
                maximum: 10
            }
        },

        {
            id: 'RST_005',
            values: [10, '20'],
            expected: {
                success: false,
                message: 'Invalid numeric input'
            }
        },

        {
            id: 'RST_006',
            values: [10, NaN],
            expected: {
                success: false,
                message: 'Invalid numeric input'
            }
        },

        {
            id: 'RST_007',
            values: [10, null],
            expected: {
                success: false,
                message: 'Invalid numeric input'
            }
        },

        {
            id: 'RST_008',
            values: [10, Infinity],
            expected: {
                success: false,
                message: 'Invalid numeric input'
            }
        }

    ];

    let statisticsChecks = 0;
    let validNumericInputs = 0;
    let invalidNumericInputs = 0;

    for (const scenario of statisticsScenarios) {

        const actual = calculateStatistics(
            ...scenario.values
        );

        assert.deepStrictEqual(
            actual,
            scenario.expected,
            scenario.id
        );

        if (actual.success) {
            validNumericInputs++;
        } else {
            invalidNumericInputs++;
        }

        statisticsChecks++;

        console.log(
            scenario.id,
            '| Result:', actual,
            '| PASS'
        );
    }

    assert.equal(statisticsChecks, 8);
    assert.equal(validNumericInputs, 4);
    assert.equal(invalidNumericInputs, 4);


    // EXERCISE 8 - MANDATORY FIELD VALIDATION

    console.log('\nEXERCISE 8 - MANDATORY FIELDS');

    function validateRequiredFields(
        data,
        ...requiredFields
    ) {

        const missing = [];

        for (const field of requiredFields) {

            const value = data[field];

            if (
                !Object.hasOwn(data, field) ||
                value === undefined ||
                value === null ||
                (
                    typeof value === 'string' &&
                    value.trim() === ''
                )
            ) {

                missing.push(field);

            }

        }

        return {
            valid: missing.length === 0,
            missing,
            checkedFields: requiredFields.length
        };

    }

    const registrationData = {
        employeeId: 'EMP001',
        name: 'Robert James',
        email: '',
        department: 'Development',
        salary: 50000,
        leaveBalance: 0,
        active: false,
        phone: null,
        address: '   '
    };

    const fieldScenarios = [

        {
            fields: ['employeeId', 'name'],
            missing: []
        },

        {
            fields: ['name', 'email'],
            missing: ['email']
        },

        {
            fields: [
                'email',
                'phone',
                'address'
            ],
            missing: [
                'email',
                'phone',
                'address'
            ]
        },

        {
            fields: [
                'salary',
                'leaveBalance',
                'active'
            ],
            missing: []
        },

        {
            fields: ['unknownField'],
            missing: ['unknownField']
        },

        {
            fields: [],
            missing: []
        }

    ];

    let fieldValidationChecks = 0;
    let totalRequiredFields = 0;
    let missingFieldCount = 0;

    for (const scenario of fieldScenarios) {

        const actual = validateRequiredFields(
            registrationData,
            ...scenario.fields
        );

        assert.deepStrictEqual(actual, {
            valid: scenario.missing.length === 0,
            missing: scenario.missing,
            checkedFields: scenario.fields.length
        });

        fieldValidationChecks++;

        totalRequiredFields +=
            actual.checkedFields;

        missingFieldCount +=
            actual.missing.length;

        console.log(
            'Fields:', scenario.fields,
            '| Missing:', actual.missing,
            '| PASS'
        );
    }

    assert.equal(fieldValidationChecks, 6);
    assert.equal(totalRequiredFields, 11);
    assert.equal(missingFieldCount, 5);

    console.log('Zero Leave Balance Preserved: PASS');
    console.log('False Status Preserved: PASS');


    // EMPLOYEE DATA FOR REMAINING EXERCISES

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


    // EXERCISE 9 - BULK EMPLOYEE PAYROLL

    console.log('\nEXERCISE 9 - BULK PAYROLL');

    function calculateBulkPayroll(...records) {

        const activeEmployees = records.filter(
            employee => employee.active
        );

        const totalPayroll = records.reduce(
            (sum, employee) =>
                sum + employee.salary,
            0
        );

        const activePayroll = activeEmployees.reduce(
            (sum, employee) =>
                sum + employee.salary,
            0
        );

        return {
            count: records.length,
            active: activeEmployees.length,
            inactive:
                records.length - activeEmployees.length,
            totalPayroll,
            activePayroll,
            inactivePayroll:
                totalPayroll - activePayroll,
            annualPayroll:
                totalPayroll * 12
        };

    }

    const completePayroll =
        calculateBulkPayroll(...employees);

    assert.deepStrictEqual(completePayroll, {
        count: 6,
        active: 4,
        inactive: 2,
        totalPayroll: 300000,
        activePayroll: 220000,
        inactivePayroll: 80000,
        annualPayroll: 3600000
    });

    const partialPayroll = calculateBulkPayroll(
        employees[0],
        employees[1]
    );

    assert.equal(partialPayroll.count, 2);
    assert.equal(partialPayroll.totalPayroll, 90000);

    const emptyPayroll = calculateBulkPayroll();

    assert.equal(emptyPayroll.count, 0);
    assert.equal(emptyPayroll.totalPayroll, 0);
    assert.equal(emptyPayroll.annualPayroll, 0);

    console.log(
        'Complete Payroll:',
        completePayroll
    );

    console.log(
        'Partial Payroll:',
        partialPayroll
    );

    console.log(
        'Empty Payroll:',
        emptyPayroll
    );

    console.log('Bulk Payroll Validation: PASS');


    // EXERCISE 10 - DYNAMIC EMPLOYEE FILTERING

    console.log('\nEXERCISE 10 - EMPLOYEE FILTERING');

    function filterEmployeesByDepartment(
        records,
        ...departments
    ) {

        if (departments.length === 0) {

            return [...records];

        }

        return records.filter(
            employee =>
                departments.includes(
                    employee.department
                )
        );

    }

    const filterScenarios = [

        {
            departments: ['QA'],
            expectedIds: ['EMP002', 'EMP005']
        },

        {
            departments: ['Development'],
            expectedIds: ['EMP001', 'EMP004']
        },

        {
            departments: ['HR', 'Finance'],
            expectedIds: ['EMP003', 'EMP006']
        },

        {
            departments: ['QA', 'Development'],
            expectedIds: [
                'EMP001',
                'EMP002',
                'EMP004',
                'EMP005'
            ]
        },

        {
            departments: ['IT'],
            expectedIds: []
        },

        {
            departments: ['QA', 'QA'],
            expectedIds: ['EMP002', 'EMP005']
        },

        {
            departments: [],
            expectedIds: [
                'EMP001',
                'EMP002',
                'EMP003',
                'EMP004',
                'EMP005',
                'EMP006'
            ]
        }

    ];

    let filterChecks = 0;
    let matchedRecords = 0;

    for (const scenario of filterScenarios) {

        const actual = filterEmployeesByDepartment(
            employees,
            ...scenario.departments
        );

        const actualIds = actual.map(
            employee => employee.id
        );

        assert.deepStrictEqual(
            actualIds,
            scenario.expectedIds
        );

        assert.equal(
            new Set(actualIds).size,
            actualIds.length
        );

        filterChecks++;

        matchedRecords += actual.length;

        console.log(
            'Departments:', scenario.departments,
            '| IDs:', actualIds,
            '| PASS'
        );
    }

    assert.equal(filterChecks, 7);
    assert.equal(matchedRecords, 18);


    // EXERCISE 11 - COMBINED TEST EXECUTION

    console.log('\nEXERCISE 11 - TEST EXECUTION WORKFLOW');

    function summarizeTests(suiteName, ...results) {

        const summary = {
            suiteName,
            total: results.length,
            passed: 0,
            failed: 0,
            skipped: 0,
            timedOut: 0
        };

        for (const result of results) {

            switch (result) {

                case 'Passed':
                    summary.passed++;
                    break;

                case 'Failed':
                    summary.failed++;
                    break;

                case 'Skipped':
                    summary.skipped++;
                    break;

                case 'Timed Out':
                    summary.timedOut++;
                    break;

                default:
                    throw new Error(
                        'Invalid test status: ' + result
                    );
            }
        }

        return {
            ...summary,
            passPercentage: summary.total
                ? Number(
                    (
                        summary.passed /
                        summary.total * 100
                    ).toFixed(2)
                )
                : 0
        };

    }

    const loginResults = [
        'Passed',
        'Passed',
        'Failed',
        'Passed',
        'Passed'
    ];

    const registrationResults = [
        'Passed',
        'Passed',
        'Passed',
        'Skipped'
    ];

    const payrollResults = [
        'Passed',
        'Passed',
        'Failed',
        'Timed Out',
        'Passed'
    ];

    const loginSummary = summarizeTests(
        'Login',
        ...loginResults
    );

    const registrationSummary = summarizeTests(
        'Registration',
        ...registrationResults
    );

    const payrollSummary = summarizeTests(
        'Payroll',
        ...payrollResults
    );

    assert.equal(loginSummary.passPercentage, 80);

    assert.equal(
        registrationSummary.passPercentage,
        75
    );

    assert.equal(payrollSummary.passPercentage, 60);

    const regressionSummary = summarizeTests(
        'Complete Regression',
        ...loginResults,
        ...registrationResults,
        ...payrollResults
    );

    assert.deepStrictEqual(regressionSummary, {
        suiteName: 'Complete Regression',
        total: 14,
        passed: 10,
        failed: 2,
        skipped: 1,
        timedOut: 1,
        passPercentage: 71.43
    });

    assert.equal(
        summarizeTests('Empty Suite').total,
        0
    );

    assert.throws(
        () => summarizeTests(
            'Invalid Suite',
            'Unknown'
        ),
        /Invalid test status/
    );

    console.log('Login Summary:', loginSummary);
    console.log('Registration Summary:', registrationSummary);
    console.log('Payroll Summary:', payrollSummary);
    console.log('Regression Summary:', regressionSummary);

    console.log('Combined Test Workflow: PASS');


    // EXERCISE 12 - ASYNCHRONOUS REST PARAMETERS

    console.log('\nEXERCISE 12 - ASYNC REST PARAMETERS');

    async function runRestAsyncExercises() {

        const delay = ms =>
            new Promise(
                resolve => setTimeout(resolve, ms)
            );

        async function fetchEmployee(id) {

            await delay(100);

            const employee = employees.find(
                record => record.id === id
            );

            if (!employee) {

                throw new Error(
                    'Employee not found: ' + id
                );

            }

            return { ...employee };

        }

        async function fetchSequentially(...ids) {

            const results = [];

            for (const id of ids) {

                results.push(
                    await fetchEmployee(id)
                );

            }

            return results;

        }

        async function fetchConcurrently(...ids) {

            return Promise.all(
                ids.map(id => fetchEmployee(id))
            );

        }

        async function fetchMixedResults(...ids) {

            return Promise.allSettled(
                ids.map(id => fetchEmployee(id))
            );

        }

        const requestedIds = [
            'EMP001',
            'EMP002',
            'EMP004'
        ];

        const sequentialResults =
            await fetchSequentially(...requestedIds);

        const concurrentResults =
            await fetchConcurrently(...requestedIds);

        assert.deepStrictEqual(
            sequentialResults,
            concurrentResults
        );

        assert.deepStrictEqual(

            concurrentResults.map(
                employee => employee.id
            ),

            requestedIds

        );

        const asyncPayroll = calculateBulkPayroll(
            ...concurrentResults
        );

        assert.equal(asyncPayroll.totalPayroll, 150000);

        const mixedResults = await fetchMixedResults(
            'EMP001',
            'EMP999',
            'EMP006',
            'EMP888'
        );

        assert.deepStrictEqual(

            mixedResults.map(
                result => result.status
            ),

            [
                'fulfilled',
                'rejected',
                'fulfilled',
                'rejected'
            ]

        );

        const fulfilled = mixedResults.filter(
            result => result.status === 'fulfilled'
        );

        const rejected = mixedResults.filter(
            result => result.status === 'rejected'
        );

        assert.equal(fulfilled.length, 2);

        assert.equal(rejected.length, 2);

        assert.deepStrictEqual(

            rejected.map(
                result => result.reason.message
            ),

            [
                'Employee not found: EMP999',
                'Employee not found: EMP888'
            ]

        );

        assert.deepStrictEqual(
            await fetchSequentially(),
            []
        );

        assert.deepStrictEqual(
            await fetchConcurrently(),
            []
        );

        assert.deepStrictEqual(
            await fetchMixedResults(),
            []
        );


        // FINAL VALIDATION SUMMARY

        console.log('\n==============================');
        console.log('REST PARAMETER VALIDATION SUMMARY');
        console.log('==============================');

        console.log('Basic Rest Parameters: PASS');
        console.log('String Rest Parameters: PASS');
        console.log('Fixed and Rest Parameters: PASS');
        console.log('Arrow Rest Parameters: PASS');
        console.log('Arguments Comparison: PASS');
        console.log('Rest and Spread Validation: PASS');

        console.log(
            'Numeric Statistics Scenarios:',
            statisticsChecks
        );

        console.log(
            'Valid Numeric Inputs:',
            validNumericInputs
        );

        console.log(
            'Rejected Numeric Inputs:',
            invalidNumericInputs
        );

        console.log(
            'Field Validation Scenarios:',
            fieldValidationChecks
        );

        console.log(
            'Required Fields Checked:',
            totalRequiredFields
        );

        console.log(
            'Missing Fields Detected:',
            missingFieldCount
        );

        console.log('Zero Preservation: PASS');
        console.log('False Preservation: PASS');

        console.log(
            'Total Employee Records:',
            completePayroll.count
        );

        console.log(
            'Total Payroll:',
            completePayroll.totalPayroll
        );

        console.log(
            'Active Payroll:',
            completePayroll.activePayroll
        );

        console.log(
            'Inactive Payroll:',
            completePayroll.inactivePayroll
        );

        console.log(
            'Annual Payroll:',
            completePayroll.annualPayroll
        );

        console.log('Department Filter Checks:', filterChecks);

        console.log('Total Matched Records:', matchedRecords);

        console.log(
            'Total Simulated Regression Tests:',
            regressionSummary.total
        );

        console.log(
            'Passed Simulated Tests:',
            regressionSummary.passed
        );

        console.log(
            'Failed Simulated Tests:',
            regressionSummary.failed
        );

        console.log(
            'Skipped Simulated Tests:',
            regressionSummary.skipped
        );

        console.log(
            'Timed Out Simulated Tests:',
            regressionSummary.timedOut
        );

        console.log(
            'Simulated Pass Percentage:',
            regressionSummary.passPercentage + '%'
        );

        console.log(
            'Sequential Async Results:',
            sequentialResults.length
        );

        console.log(
            'Concurrent Async Results:',
            concurrentResults.length
        );

        console.log(
            'Async Employee Payroll:',
            asyncPayroll.totalPayroll
        );

        console.log(
            'Fulfilled Async Requests:',
            fulfilled.length
        );

        console.log(
            'Rejected Async Requests:',
            rejected.length
        );

        console.log('Empty Async Input Validation: PASS');
        console.log('Combined Workflow Validation: PASS');

        console.log('==============================');
        console.log('Rest Parameter Exercise Completed');
        console.log('==============================');

    }

    runRestAsyncExercises().catch(error => {

        console.error('ASYNC EXERCISE FAILED:', error);

        process.exitCode = 1;

    });
}


// LESSON 26.8 - JavaScript Callback Functions

{
    const assert = require('node:assert/strict');

    console.log('\n==============================');
    console.log('JAVASCRIPT CALLBACK FUNCTIONS');
    console.log('==============================');


    // EXERCISE 1 - BASIC CALLBACK

    console.log('\nEXERCISE 1 - BASIC CALLBACK');

    function greet(name) {
        return 'Welcome, ' + name;
    }

    function processEmployee(name, callback) {
        return callback(name);
    }

    assert.equal(
        processEmployee('Robert', greet),
        'Welcome, Robert'
    );

    assert.equal(
        processEmployee('Sarah', greet),
        'Welcome, Sarah'
    );

    console.log(processEmployee('Robert', greet));
    console.log(processEmployee('Sarah', greet));

    console.log('Basic Callback: PASS');


    // EXERCISE 2 - MULTIPLE NAMED CALLBACKS

    console.log('\nEXERCISE 2 - NAMED CALLBACKS');

    function add(a, b) {
        return a + b;
    }

    function subtract(a, b) {
        return a - b;
    }

    function multiply(a, b) {
        return a * b;
    }

    function divide(a, b) {
        return a / b;
    }

    function calculate(a, b, callback) {
        return callback(a, b);
    }

    assert.equal(calculate(20, 10, add), 30);
    assert.equal(calculate(20, 10, subtract), 10);
    assert.equal(calculate(20, 10, multiply), 200);
    assert.equal(calculate(20, 10, divide), 2);

    console.log('Addition:', calculate(20, 10, add));

    console.log('Subtraction:', calculate(20, 10, subtract));

    console.log('Multiplication:', calculate(20, 10, multiply));

    console.log('Division:', calculate(20, 10, divide));

    console.log('Named Callbacks: PASS');


    // EXERCISE 3 - ANONYMOUS CALLBACKS

    console.log('\nEXERCISE 3 - ANONYMOUS CALLBACKS');

    const square = calculate(
        5,
        5,
        function(a, b) {
            return a * b;
        }
    );

    assert.equal(square, 25);

    const maximum = calculate(
        50,
        75,
        function(a, b) {
            return Math.max(a, b);
        }
    );

    assert.equal(maximum, 75);

    console.log('Square:', square);
    console.log('Maximum:', maximum);

    console.log('Anonymous Callbacks: PASS');


    // EXERCISE 4 - ARROW FUNCTION CALLBACKS

    console.log('\nEXERCISE 4 - ARROW CALLBACKS');

    const addition = calculate(
        100,
        200,
        (a, b) => a + b
    );

    const product = calculate(
        10,
        5,
        (a, b) => a * b
    );

    const formattedName = processEmployee(
        '  Robert James  ',
        name => name.trim().toUpperCase()
    );

    assert.equal(addition, 300);
    assert.equal(product, 50);
    assert.equal(formattedName, 'ROBERT JAMES');

    console.log('Addition:', addition);
    console.log('Product:', product);
    console.log('Formatted Name:', formattedName);

    console.log('Arrow Callbacks: PASS');


    // EXERCISE 5 - CALLBACK REFERENCE

    console.log('\nEXERCISE 5 - CALLBACK REFERENCE');

    let callbackCalls = 0;

    function recordExecution() {

        callbackCalls++;

        return 'Test executed';
    }

    function executeCallback(callback) {

        if (typeof callback !== 'function') {
            throw new TypeError(
                'Callback must be a function'
            );
        }

        return callback();
    }

    const reference = recordExecution;

    assert.equal(callbackCalls, 0);

    assert.equal(
        executeCallback(reference),
        'Test executed'
    );

    assert.equal(callbackCalls, 1);

    assert.equal(
        executeCallback(recordExecution),
        'Test executed'
    );

    assert.equal(callbackCalls, 2);

    // Verify invalid callback inputs.

    assert.throws(
        () => executeCallback('Invalid'),
        TypeError
    );

    assert.throws(
        () => executeCallback(undefined),
        TypeError
    );

    console.log('Callback Executions:', callbackCalls);

    console.log('Callback Reference Validation: PASS');

    console.log('Invalid Callback Validation: PASS');


    // EXERCISE 6 - SYNCHRONOUS EXECUTION ORDER

    console.log('\nEXERCISE 6 - SYNCHRONOUS CALLBACK');

    const synchronousOrder = [];

    function executeWorkflow(callback) {

        synchronousOrder.push('Workflow Started');

        callback();

        synchronousOrder.push('Workflow Completed');
    }

    executeWorkflow(() => {

        synchronousOrder.push('Callback Executed');

    });

    assert.deepStrictEqual(synchronousOrder, [
        'Workflow Started',
        'Callback Executed',
        'Workflow Completed'
    ]);

    for (const step of synchronousOrder) {
        console.log(step);
    }

    console.log('Synchronous Execution Order: PASS');


    // EMPLOYEE DATA FOR REMAINING EXERCISES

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

    const originalSnapshot = employees.map(
        employee => ({ ...employee })
    );


    // EXERCISE 7 - ARRAY CALLBACKS

    console.log('\nEXERCISE 7 - ARRAY CALLBACKS');

    const employeeNames = employees.map(
        employee => employee.name
    );

    assert.equal(employeeNames.length, 6);

    const activeEmployees = employees.filter(
        employee => employee.active
    );

    assert.equal(activeEmployees.length, 4);

    const inactiveEmployees = employees.filter(
        employee => !employee.active
    );

    assert.equal(inactiveEmployees.length, 2);

    const foundEmployee = employees.find(
        employee => employee.id === 'EMP004'
    );

    assert.equal(
        foundEmployee.name,
        'James Martin'
    );

    const totalPayroll = employees.reduce(
        (total, employee) =>
            total + employee.salary,
        0
    );

    assert.equal(totalPayroll, 300000);

    const processedIds = [];

    employees.forEach(employee => {

        processedIds.push(employee.id);

    });

    assert.deepStrictEqual(processedIds, [
        'EMP001',
        'EMP002',
        'EMP003',
        'EMP004',
        'EMP005',
        'EMP006'
    ]);

    console.log('Employee Names:', employeeNames);

    console.log('Active Employees:', activeEmployees.length);

    console.log('Inactive Employees:', inactiveEmployees.length);

    console.log('Found Employee:', foundEmployee.name);

    console.log('Total Payroll:', totalPayroll);

    console.log('Array Callback Validation: PASS');


    // EXERCISE 8 - CUSTOM FILTER CALLBACKS

    console.log('\nEXERCISE 8 - CUSTOM FILTER CALLBACKS');

    function filterEmployees(records, condition) {

        if (typeof condition !== 'function') {
            throw new TypeError(
                'Condition must be a function'
            );
        }

        const matching = [];

        for (const employee of records) {

            if (condition(employee)) {
                matching.push(employee);
            }

        }

        return matching;
    }

    const filterScenarios = [

        {
            id: 'CBF_001',
            condition: employee => employee.active,
            expected: [
                'EMP001',
                'EMP002',
                'EMP004',
                'EMP006'
            ]
        },

        {
            id: 'CBF_002',
            condition: employee => !employee.active,
            expected: ['EMP003', 'EMP005']
        },

        {
            id: 'CBF_003',
            condition: employee =>
                employee.salary >= 50000,
            expected: [
                'EMP001',
                'EMP004',
                'EMP006'
            ]
        },

        {
            id: 'CBF_004',
            condition: employee =>
                employee.department === 'QA',
            expected: ['EMP002', 'EMP005']
        },

        {
            id: 'CBF_005',
            condition: employee =>
                employee.active &&
                employee.department === 'QA',
            expected: ['EMP002']
        },

        {
            id: 'CBF_006',
            condition: employee =>
                employee.salary > 100000,
            expected: []
        }

    ];

    let filterChecks = 0;
    let totalMatchedRecords = 0;

    for (const scenario of filterScenarios) {

        const result = filterEmployees(
            employees,
            scenario.condition
        );

        const actualIds = result.map(
            employee => employee.id
        );

        assert.deepStrictEqual(
            actualIds,
            scenario.expected,
            scenario.id
        );

        filterChecks++;

        totalMatchedRecords += result.length;

        console.log(
            scenario.id,
            '| Matching IDs:', actualIds,
            '| PASS'
        );
    }

    assert.equal(filterChecks, 6);
    assert.equal(totalMatchedRecords, 12);

    console.log('Custom Filter Callbacks: PASS');


    // EXERCISE 9 - SUCCESS AND FAILURE CALLBACKS

    console.log('\nEXERCISE 9 - LOGIN CALLBACKS');

    function validateLogin(
        username,
        password,
        onSuccess,
        onFailure
    ) {

        if (
            typeof username !== 'string' ||
            username.trim() === ''
        ) {

            return onFailure('Username is required');
        }

        if (
            typeof password !== 'string' ||
            password.trim() === ''
        ) {

            return onFailure('Password is required');
        }

        if (
            username === 'Admin' &&
            password === 'Admin@123'
        ) {

            return onSuccess('Login successful');
        }

        return onFailure('Invalid credentials');
    }

    let successfulLogins = 0;
    let rejectedLogins = 0;

    function handleSuccess(message) {

        successfulLogins++;

        return {
            success: true,
            message
        };
    }

    function handleFailure(message) {

        rejectedLogins++;

        return {
            success: false,
            message
        };
    }

    const loginScenarios = [

        [
            'Admin', 'Admin@123',
            true, 'Login successful'
        ],

        [
            'Admin', 'WrongPassword',
            false, 'Invalid credentials'
        ],

        [
            'Unknown', 'Admin@123',
            false, 'Invalid credentials'
        ],

        [
            '', 'Admin@123',
            false, 'Username is required'
        ],

        [
            'Admin', '',
            false, 'Password is required'
        ],

        [
            undefined, 'Admin@123',
            false, 'Username is required'
        ],

        [
            'admin', 'Admin@123',
            false, 'Invalid credentials'
        ],

        [
            'Admin', 'Admin@123',
            true, 'Login successful'
        ]

    ];

    let loginChecks = 0;

    for (const scenario of loginScenarios) {

        const [
            username,
            password,
            success,
            message
        ] = scenario;

        const actual = validateLogin(
            username,
            password,
            handleSuccess,
            handleFailure
        );

        assert.deepStrictEqual(actual, {
            success,
            message
        });

        loginChecks++;

        console.log(
            'Username:', username,
            '| Result:', actual.message,
            '| PASS'
        );
    }

    assert.equal(loginChecks, 8);
    assert.equal(successfulLogins, 2);
    assert.equal(rejectedLogins, 6);

    console.log('Success Callback Calls:', successfulLogins);

    console.log('Failure Callback Calls:', rejectedLogins);


    // EXERCISE 10 - CUSTOM PAYROLL CALLBACKS

    console.log('\nEXERCISE 10 - PAYROLL CALLBACKS');

    function processPayroll(records, callback) {

        return records.map(
            employee => callback(employee)
        );
    }

    function applyActiveIncrement(employee) {

        return {
            ...employee,

            salary: employee.active
                ? Math.round(employee.salary * 1.10)
                : employee.salary
        };
    }

    function calculateAnnualSalary(employee) {

        return {
            id: employee.id,
            annualSalary: employee.salary * 12
        };
    }

    const revisedEmployees = processPayroll(
        employees,
        applyActiveIncrement
    );

    const annualSalaries = processPayroll(
        revisedEmployees,
        calculateAnnualSalary
    );

    assert.deepStrictEqual(

        revisedEmployees.map(
            employee => employee.salary
        ),

        [55000, 44000, 45000, 66000, 35000, 77000]
    );

    const revisedPayroll = revisedEmployees.reduce(
        (total, employee) =>
            total + employee.salary,
        0
    );

    assert.equal(revisedPayroll, 322000);

    const annualPayroll = annualSalaries.reduce(
        (total, employee) =>
            total + employee.annualSalary,
        0
    );

    assert.equal(annualPayroll, 3864000);

    assert.deepStrictEqual(
        employees,
        originalSnapshot
    );

    console.log('Original Payroll:', totalPayroll);
    console.log('Revised Payroll:', revisedPayroll);
    console.log('Payroll Increase:', revisedPayroll - totalPayroll);
    console.log('Annual Payroll:', annualPayroll);

    console.log('Original Dataset Preservation: PASS');


    // EXERCISE 11 - COMBINED TEST WORKFLOW

    console.log('\nEXERCISE 11 - COMBINED TEST WORKFLOW');

    const workflowHistory = [];

    const tasks = [

        {
            name: 'Open Application',
            callback: () => true
        },

        {
            name: 'Verify Login',
            callback: () => true
        },

        {
            name: 'Verify Registration',
            callback: () => true
        },

        {
            name: 'Verify Payroll',
            callback: () => false
        },

        {
            name: 'Verify Dashboard',
            callback: () => true
        },

        {
            name: 'Verify Logout',
            callback: () => true
        }

    ];

    let passedTests = 0;
    let failedTests = 0;

    function executeTask(
        task,
        onPass,
        onFail
    ) {

        const result = task.callback();

        if (result === true) {

            return onPass(task.name);

        }

        return onFail(task.name);
    }

    for (const task of tasks) {

        executeTask(

            task,

            name => {

                passedTests++;

                workflowHistory.push({
                    name,
                    status: 'Passed'
                });
            },

            name => {

                failedTests++;

                workflowHistory.push({
                    name,
                    status: 'Failed'
                });
            }

        );
    }

    assert.equal(workflowHistory.length, 6);
    assert.equal(passedTests, 5);
    assert.equal(failedTests, 1);

    assert.deepStrictEqual(

        workflowHistory.filter(
            task => task.status === 'Failed'
        ).map(task => task.name),

        ['Verify Payroll']
    );

    for (const task of workflowHistory) {

        console.log(
            task.name,
            '|', task.status
        );
    }

    console.log('Simulated Tests:', tasks.length);

    console.log('Simulated Passed:', passedTests);

    console.log('Simulated Failed:', failedTests);

    console.log('Combined Test Workflow: PASS');


    // EXERCISE 12 - ASYNCHRONOUS CALLBACKS

    async function runCallbackAsyncExercises() {

        console.log('\nEXERCISE 12 - ASYNC CALLBACKS');

        // ASYNCHRONOUS EXECUTION ORDER

        const asynchronousOrder = [];

        function delayedTask(callback) {

            setTimeout(() => {

                callback();

            }, 100);
        }

        asynchronousOrder.push('Task Started');

        const completion = new Promise(resolve => {

            delayedTask(() => {

                asynchronousOrder.push(
                    'Callback Executed'
                );

                resolve();
            });

        });

        asynchronousOrder.push('Task Scheduled');

        await completion;

        assert.deepStrictEqual(asynchronousOrder, [
            'Task Started',
            'Task Scheduled',
            'Callback Executed'
        ]);

        console.log(
            'Async Execution Order:',
            asynchronousOrder
        );


        // ERROR-FIRST CALLBACKS

        function fetchEmployee(id, callback) {

            setTimeout(() => {

                const employee = employees.find(
                    record => record.id === id
                );

                if (!employee) {

                    return callback(
                        new Error(
                            'Employee not found: ' + id
                        ),
                        null
                    );
                }

                callback(
                    null,
                    { ...employee }
                );

            }, 100);
        }


        // CONVERT CALLBACK API INTO A PROMISE

        function fetchEmployeeAsync(id) {

            return new Promise((resolve, reject) => {

                fetchEmployee(
                    id,
                    (error, employee) => {

                        if (error) {

                            return reject(error);

                        }

                        resolve(employee);
                    }
                );

            });
        }


        // VERIFY SUCCESSFUL ASYNC CALLBACK

        const employee = await fetchEmployeeAsync(
            'EMP001'
        );

        assert.equal(employee.name, 'Robert James');

        console.log(
            'Retrieved Employee:',
            employee.name
        );


        // VERIFY EXPECTED ASYNC ERROR

        await assert.rejects(

            () => fetchEmployeeAsync('EMP999'),

            /Employee not found: EMP999/
        );

        console.log('Async Error Callback: PASS');


        // DATA-DRIVEN ASYNC CALLBACKS

        const requestIds = [
            'EMP001',
            'EMP999',
            'EMP004',
            'EMP888',
            'EMP006'
        ];

        const results = await Promise.allSettled(

            requestIds.map(
                id => fetchEmployeeAsync(id)
            )
        );

        const fulfilled = results.filter(
            result => result.status === 'fulfilled'
        );

        const rejected = results.filter(
            result => result.status === 'rejected'
        );

        assert.equal(fulfilled.length, 3);
        assert.equal(rejected.length, 2);

        assert.deepStrictEqual(

            results.map(result => result.status),

            [
                'fulfilled',
                'rejected',
                'fulfilled',
                'rejected',
                'fulfilled'
            ]
        );

        assert.deepStrictEqual(

            fulfilled.map(
                result => result.value.id
            ),

            ['EMP001', 'EMP004', 'EMP006']
        );

        assert.deepStrictEqual(

            rejected.map(
                result => result.reason.message
            ),

            [
                'Employee not found: EMP999',
                'Employee not found: EMP888'
            ]
        );

        const retrievedPayroll = fulfilled.reduce(

            (total, result) =>
                total + result.value.salary,

            0
        );

        assert.equal(retrievedPayroll, 180000);

        console.log(
            'Fulfilled Async Requests:',
            fulfilled.length
        );

        console.log(
            'Rejected Async Requests:',
            rejected.length
        );

        console.log(
            'Retrieved Employee Payroll:',
            retrievedPayroll
        );


        // FINAL VALIDATION SUMMARY

        console.log('\n==============================');

        console.log('CALLBACK FUNCTION VALIDATION SUMMARY');

        console.log('==============================');

        console.log('Basic Callback: PASS');

        console.log('Named Callbacks: PASS');

        console.log('Anonymous Callbacks: PASS');

        console.log('Arrow Callbacks: PASS');

        console.log('Callback Executions:', callbackCalls);

        console.log('Invalid Callback Validation: PASS');

        console.log('Synchronous Execution Order: PASS');

        console.log('Array Callback Validation: PASS');

        console.log('Total Employee Records:', employees.length);

        console.log('Active Employees:', activeEmployees.length);

        console.log('Inactive Employees:', inactiveEmployees.length);

        console.log('Custom Filter Checks:', filterChecks);

        console.log('Total Matched Records:', totalMatchedRecords);

        console.log('Login Scenarios:', loginChecks);

        console.log('Successful Login Callbacks:', successfulLogins);

        console.log('Failure Login Callbacks:', rejectedLogins);

        console.log('Original Payroll:', totalPayroll);

        console.log('Revised Payroll:', revisedPayroll);

        console.log('Payroll Increase:', revisedPayroll - totalPayroll);

        console.log('Annual Payroll:', annualPayroll);

        console.log('Original Dataset Preservation: PASS');

        console.log('Total Simulated Tests:', tasks.length);

        console.log('Passed Simulated Tests:', passedTests);

        console.log('Failed Simulated Tests:', failedTests);

        console.log('Asynchronous Execution Order: PASS');

        console.log('Error-First Callback Validation: PASS');

        console.log('Callback to Promise Conversion: PASS');

        console.log('Fulfilled Async Requests:', fulfilled.length);

        console.log('Rejected Async Requests:', rejected.length);

        console.log('Retrieved Employee Payroll:', retrievedPayroll);

        console.log('Combined Workflow Validation: PASS');

        console.log('==============================');

        console.log('Callback Function Exercise Completed');

        console.log('==============================');
    }

    runCallbackAsyncExercises().catch(error => {

        console.error('CALLBACK EXERCISE FAILED:', error);

        process.exitCode = 1;

    });
}



// LESSON 26.9 - JavaScript Higher-Order Functions

{
    const assert = require('node:assert/strict');

    console.log('\n==============================');
    console.log('JAVASCRIPT HIGHER-ORDER FUNCTIONS');
    console.log('==============================');


    // EXERCISE 1 - ACCEPTING FUNCTIONS

    console.log('\nEXERCISE 1 - ACCEPTING FUNCTIONS');

    function calculate(a, b, operation) {

        return operation(a, b);

    }

    const add = (a, b) => a + b;

    const subtract = (a, b) => a - b;

    const multiply = (a, b) => a * b;

    const divide = (a, b) => a / b;

    assert.equal(calculate(20, 10, add), 30);

    assert.equal(calculate(20, 10, subtract), 10);

    assert.equal(calculate(20, 10, multiply), 200);

    assert.equal(calculate(20, 10, divide), 2);

    console.log('Addition:', calculate(20, 10, add));

    console.log('Subtraction:', calculate(20, 10, subtract));

    console.log('Multiplication:', calculate(20, 10, multiply));

    console.log('Division:', calculate(20, 10, divide));

    console.log('Accepting Functions: PASS');


    // EXERCISE 2 - RETURNING FUNCTIONS

    console.log('\nEXERCISE 2 - RETURNING FUNCTIONS');

    function createMultiplier(multiplier) {

        return function(number) {

            return number * multiplier;

        };

    }

    const double = createMultiplier(2);

    const triple = createMultiplier(3);

    const multiplyByTen = createMultiplier(10);

    assert.equal(double(10), 20);

    assert.equal(triple(10), 30);

    assert.equal(multiplyByTen(10), 100);

    assert.equal(double(0), 0);

    assert.equal(double(-5), -10);

    console.log('Double:', double(10));

    console.log('Triple:', triple(10));

    console.log('Multiply By Ten:', multiplyByTen(10));

    console.log('Returning Functions: PASS');


    // EXERCISE 3 - SALARY INCREMENT FACTORY

    console.log('\nEXERCISE 3 - FUNCTION FACTORY');

    function createSalaryIncrement(percentage) {

        return salary =>
            Math.round(
                salary * (1 + percentage / 100)
            );

    }

    const incrementFive = createSalaryIncrement(5);

    const incrementTen = createSalaryIncrement(10);

    const incrementTwenty = createSalaryIncrement(20);

    assert.equal(incrementFive(50000), 52500);

    assert.equal(incrementTen(50000), 55000);

    assert.equal(incrementTwenty(50000), 60000);

    console.log('5% Increment:', incrementFive(50000));

    console.log('10% Increment:', incrementTen(50000));

    console.log('20% Increment:', incrementTwenty(50000));

    console.log('Function Factory: PASS');


    // EXERCISE 4 - DYNAMIC VALIDATOR FACTORY

    console.log('\nEXERCISE 4 - VALIDATOR FACTORY');

    function createRangeValidator(minimum, maximum) {

        return value =>

            Number.isFinite(value) &&

            value >= minimum &&

            value <= maximum;

    }

    const validateAge = createRangeValidator(18, 60);

    const validateScore = createRangeValidator(0, 100);

    const ageScenarios = [
        [17, false],
        [18, true],
        [32, true],
        [60, true],
        [61, false],
        ['32', false]
    ];

    const scoreScenarios = [
        [-1, false],
        [0, true],
        [50, true],
        [100, true],
        [101, false],
        [NaN, false]
    ];

    let validatorChecks = 0;

    for (const [value, expected] of ageScenarios) {

        assert.equal(validateAge(value), expected);

        validatorChecks++;

        console.log(
            'Age:', value,
            '| Valid:', expected,
            '| PASS'
        );

    }

    for (const [value, expected] of scoreScenarios) {

        assert.equal(validateScore(value), expected);

        validatorChecks++;

        console.log(
            'Score:', value,
            '| Valid:', expected,
            '| PASS'
        );

    }

    assert.equal(validatorChecks, 12);

    console.log('Validator Factory: PASS');


    // EMPLOYEE DATA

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

    const originalSnapshot = employees.map(
        employee => ({ ...employee })
    );


    // EXERCISE 5 - CUSTOM MAP FUNCTION

    console.log('\nEXERCISE 5 - CUSTOM MAP');

    function customMap(records, transform) {

        const results = [];

        for (const record of records) {

            results.push(transform(record));

        }

        return results;

    }

    const employeeNames = customMap(
        employees,
        employee => employee.name
    );

    const annualSalaries = customMap(
        employees,
        employee => employee.salary * 12
    );

    assert.equal(employeeNames.length, 6);

    assert.deepStrictEqual(annualSalaries, [
        600000,
        480000,
        540000,
        720000,
        420000,
        840000
    ]);

    assert.deepStrictEqual(
        customMap([], value => value),
        []
    );

    assert.deepStrictEqual(
        employeeNames,
        employees.map(employee => employee.name)
    );

    console.log('Employee Names:', employeeNames);

    console.log('Annual Salaries:', annualSalaries);

    console.log('Custom Map Validation: PASS');


    // EXERCISE 6 - CUSTOM FILTER AND PREDICATES

    console.log('\nEXERCISE 6 - CUSTOM FILTER');

    function customFilter(records, condition) {

        const results = [];

        for (const record of records) {

            if (condition(record)) {

                results.push(record);

            }

        }

        return results;

    }

    function createDepartmentFilter(department) {

        return employee =>
            employee.department === department;

    }

    function createSalaryFilter(minimumSalary) {

        return employee =>
            employee.salary >= minimumSalary;

    }

    const isActive = employee => employee.active;

    const isQA = createDepartmentFilter('QA');

    const earnsAtLeast50000 = createSalaryFilter(50000);

    const activeEmployees = customFilter(
        employees,
        isActive
    );

    const qaEmployees = customFilter(
        employees,
        isQA
    );

    const eligibleEmployees = customFilter(
        employees,
        earnsAtLeast50000
    );

    assert.equal(activeEmployees.length, 4);

    assert.deepStrictEqual(

        qaEmployees.map(employee => employee.id),

        ['EMP002', 'EMP005']

    );

    assert.deepStrictEqual(

        eligibleEmployees.map(employee => employee.id),

        ['EMP001', 'EMP004', 'EMP006']

    );

    console.log('Active Employees:', activeEmployees.length);

    console.log('QA Employees:', qaEmployees.length);

    console.log('Eligible Employees:', eligibleEmployees.length);

    console.log('Custom Filter Validation: PASS');


    // EXERCISE 7 - COMBINING PREDICATE FUNCTIONS

    console.log('\nEXERCISE 7 - COMBINED PREDICATES');

    function allConditions(...conditions) {

        return value =>

            conditions.every(
                condition => condition(value)
            );

    }

    function anyCondition(...conditions) {

        return value =>

            conditions.some(
                condition => condition(value)
            );

    }

    const activeAndEligible = allConditions(
        isActive,
        earnsAtLeast50000
    );

    const activeAndQA = allConditions(
        isActive,
        isQA
    );

    const qaOrHR = anyCondition(
        isQA,
        createDepartmentFilter('HR')
    );

    const predicateScenarios = [

        {
            id: 'HOF_001',
            condition: activeAndEligible,
            expected: ['EMP001', 'EMP004', 'EMP006']
        },

        {
            id: 'HOF_002',
            condition: activeAndQA,
            expected: ['EMP002']
        },

        {
            id: 'HOF_003',
            condition: qaOrHR,
            expected: ['EMP002', 'EMP003', 'EMP005']
        },

        {
            id: 'HOF_004',
            condition: allConditions(
                isActive,
                createDepartmentFilter('HR')
            ),
            expected: []
        }

    ];

    let predicateChecks = 0;

    for (const scenario of predicateScenarios) {

        const actual = employees
            .filter(scenario.condition)
            .map(employee => employee.id);

        assert.deepStrictEqual(
            actual,
            scenario.expected,
            scenario.id
        );

        predicateChecks++;

        console.log(
            scenario.id,
            '| Matching IDs:', actual,
            '| PASS'
        );

    }

    assert.equal(predicateChecks, 4);

    assert.equal(allConditions()(employees[0]), true);

    assert.equal(anyCondition()(employees[0]), false);

    console.log('Combined Predicates: PASS');


    // EXERCISE 8 - FUNCTION COMPOSITION

    console.log('\nEXERCISE 8 - FUNCTION COMPOSITION');

    function pipe(...operations) {

        return initialValue =>

            operations.reduce(

                (value, operation) => operation(value),

                initialValue

            );

    }

    const trimText = value => value.trim();

    const uppercaseText = value => value.toUpperCase();

    const replaceSpaces = value =>
        value.replace(/\s+/g, '_');

    const formatEmployeeName = pipe(
        trimText,
        uppercaseText,
        replaceSpaces
    );

    const formattedName =
        formatEmployeeName('  Robert James  ');

    assert.equal(formattedName, 'ROBERT_JAMES');

    const addAllowance = salary => salary + 15000;

    const deductAmount = salary => salary - 5000;

    const annualize = salary => salary * 12;

    const calculateAnnualPayroll = pipe(
        addAllowance,
        deductAmount,
        annualize
    );

    assert.equal(
        calculateAnnualPayroll(40000),
        600000
    );

    assert.equal(pipe()(100), 100);

    console.log('Formatted Name:', formattedName);

    console.log(
        'Annual Payroll:',
        calculateAnnualPayroll(40000)
    );

    console.log('Function Composition: PASS');


    // EXERCISE 9 - FUNCTION WRAPPERS

    console.log('\nEXERCISE 9 - FUNCTION WRAPPERS');

    const executionLog = [];

    function withLogging(name, operation) {

        return (...args) => {

            executionLog.push(name + ': Started');

            try {

                const result = operation(...args);

                executionLog.push(name + ': Completed');

                return result;

            } catch (error) {

                executionLog.push(name + ': Failed');

                throw error;

            }

        };

    }

    const loggedAddition = withLogging(
        'Addition',
        add
    );

    assert.equal(loggedAddition(10, 20), 30);

    const loggedDivision = withLogging(

        'Division',

        (a, b) => {

            if (b === 0) {

                throw new Error(
                    'Division by zero'
                );

            }

            return a / b;

        }

    );

    assert.equal(loggedDivision(20, 10), 2);

    assert.throws(

        () => loggedDivision(10, 0),

        /Division by zero/

    );

    assert.deepStrictEqual(executionLog, [

        'Addition: Started',
        'Addition: Completed',
        'Division: Started',
        'Division: Completed',
        'Division: Started',
        'Division: Failed'

    ]);

    console.log('Execution Log:', executionLog);

    console.log('Function Wrapper Validation: PASS');


    // EXERCISE 10 - REUSABLE TEST EXECUTION

    console.log('\nEXERCISE 10 - TEST EXECUTION');

    function runScenario(name, operation, expected) {

        const actual = operation();

        return {
            name,
            expected,
            actual,
            passed: Object.is(actual, expected)
        };

    }

    const scenarios = [

        {
            name: 'Verify Addition',
            operation: () => add(10, 20),
            expected: 30
        },

        {
            name: 'Verify Valid Age',
            operation: () => validateAge(32),
            expected: true
        },

        {
            name: 'Verify Invalid Age',
            operation: () => validateAge(17),
            expected: false
        },

        {
            name: 'Verify Active Employee Count',
            operation: () => employees.filter(isActive).length,
            expected: 4
        },

        {
            name: 'Verify Salary Increment',
            operation: () => incrementTen(50000),
            expected: 55000
        },

        {
            name: 'Verify Intentional Mismatch',
            operation: () => add(10, 20),
            expected: 40
        }

    ];

    const results = scenarios.map(

        scenario => runScenario(

            scenario.name,

            scenario.operation,

            scenario.expected

        )

    );

    const passedTests = results.filter(
        result => result.passed
    );

    const failedTests = results.filter(
        result => !result.passed
    );

    assert.equal(results.length, 6);

    assert.equal(passedTests.length, 5);

    assert.equal(failedTests.length, 1);

    assert.equal(

        failedTests[0].name,

        'Verify Intentional Mismatch'

    );

    for (const result of results) {

        console.log(

            result.name,

            '| Expected:', result.expected,

            '| Actual:', result.actual,

            '| Status:',
            result.passed ? 'Passed' : 'Failed'

        );

    }

    console.log('Reusable Test Execution: PASS');


    // EXERCISE 11 - COMBINED PAYROLL PIPELINE

    console.log('\nEXERCISE 11 - PAYROLL PIPELINE');

    function createPayrollProcessor(incrementFunction) {

        return records => records.map(employee => ({

            ...employee,

            salary: employee.active

                ? incrementFunction(employee.salary)

                : employee.salary

        }));

    }

    function summarizePayroll(records) {

        return {

            totalEmployees: records.length,

            activeEmployees: records.filter(
                employee => employee.active
            ).length,

            totalPayroll: records.reduce(
                (sum, employee) => sum + employee.salary,
                0
            ),

            activePayroll: records
                .filter(employee => employee.active)
                .reduce(
                    (sum, employee) => sum + employee.salary,
                    0
                )

        };

    }

    const processTenPercent =
        createPayrollProcessor(incrementTen);

    const processTwentyPercent =
        createPayrollProcessor(incrementTwenty);

    const initialSummary = summarizePayroll(employees);

    const tenPercentPipeline = pipe(

        processTenPercent,

        summarizePayroll

    );

    const twentyPercentPipeline = pipe(

        processTwentyPercent,

        summarizePayroll

    );

    const tenPercentSummary =
        tenPercentPipeline(employees);

    const twentyPercentSummary =
        twentyPercentPipeline(employees);

    assert.deepStrictEqual(initialSummary, {

        totalEmployees: 6,

        activeEmployees: 4,

        totalPayroll: 300000,

        activePayroll: 220000

    });

    assert.deepStrictEqual(tenPercentSummary, {

        totalEmployees: 6,

        activeEmployees: 4,

        totalPayroll: 322000,

        activePayroll: 242000

    });

    assert.deepStrictEqual(twentyPercentSummary, {

        totalEmployees: 6,

        activeEmployees: 4,

        totalPayroll: 344000,

        activePayroll: 264000

    });

    assert.deepStrictEqual(employees, originalSnapshot);

    console.log('Original Summary:', initialSummary);

    console.log('10% Revision:', tenPercentSummary);

    console.log('20% Revision:', twentyPercentSummary);

    console.log('Original Dataset Preservation: PASS');

    console.log('Payroll Pipeline Validation: PASS');


    // EXERCISE 12 - ASYNCHRONOUS HIGHER-ORDER FUNCTIONS

    async function runHigherOrderAsyncExercises() {

        console.log('\nEXERCISE 12 - ASYNC HIGHER-ORDER FUNCTIONS');

        const delay = ms => new Promise(

            resolve => setTimeout(resolve, ms)

        );

        async function fetchEmployee(id) {

            await delay(100);

            const employee = employees.find(
                record => record.id === id
            );

            if (!employee) {

                throw new Error(
                    'Employee not found: ' + id
                );

            }

            return { ...employee };

        }


        // CREATE AN ASYNCHRONOUS FUNCTION WRAPPER

        const asyncLog = [];

        function withAsyncLogging(name, operation) {

            return async (...args) => {

                asyncLog.push(name + ': Started');

                try {

                    const result = await operation(...args);

                    asyncLog.push(name + ': Completed');

                    return result;

                } catch (error) {

                    asyncLog.push(name + ': Failed');

                    throw error;

                }

            };

        }

        const loggedFetch = withAsyncLogging(
            'Fetch Employee',
            fetchEmployee
        );

        const employee = await loggedFetch('EMP001');

        assert.equal(employee.id, 'EMP001');

        await assert.rejects(

            () => loggedFetch('EMP999'),

            /Employee not found: EMP999/

        );

        assert.deepStrictEqual(asyncLog, [

            'Fetch Employee: Started',

            'Fetch Employee: Completed',

            'Fetch Employee: Started',

            'Fetch Employee: Failed'

        ]);


        // ASYNCHRONOUS FUNCTION COMPOSITION

        function asyncPipe(...operations) {

            return async initialValue => {

                let value = initialValue;

                for (const operation of operations) {

                    value = await operation(value);

                }

                return value;

            };

        }

        const getAnnualSalary = employee => ({

            id: employee.id,

            annualSalary: employee.salary * 12

        });

        const employeeSalaryPipeline = asyncPipe(

            fetchEmployee,

            getAnnualSalary

        );

        const salaryResult =
            await employeeSalaryPipeline('EMP004');

        assert.deepStrictEqual(salaryResult, {

            id: 'EMP004',

            annualSalary: 720000

        });


        // DYNAMIC ASYNC BATCH EXECUTION

        function createBatchProcessor(operation) {

            return async (...inputs) =>

                Promise.allSettled(

                    inputs.map(

                        input => Promise.resolve().then(
                            () => operation(input)
                        )

                    )

                );

        }

        const batchFetch =
            createBatchProcessor(fetchEmployee);

        const batchResults = await batchFetch(

            'EMP001',

            'EMP999',

            'EMP004',

            'EMP888',

            'EMP006'

        );

        const fulfilled = batchResults.filter(
            result => result.status === 'fulfilled'
        );

        const rejected = batchResults.filter(
            result => result.status === 'rejected'
        );

        assert.equal(fulfilled.length, 3);

        assert.equal(rejected.length, 2);

        assert.deepStrictEqual(

            fulfilled.map(result => result.value.id),

            ['EMP001', 'EMP004', 'EMP006']

        );

        assert.deepStrictEqual(

            rejected.map(result => result.reason.message),

            [

                'Employee not found: EMP999',

                'Employee not found: EMP888'

            ]

        );

        assert.deepStrictEqual(await batchFetch(), []);

        const retrievedPayroll = fulfilled.reduce(

            (sum, result) => sum + result.value.salary,

            0

        );

        assert.equal(retrievedPayroll, 180000);

        console.log('Async Execution Log:', asyncLog);

        console.log('Salary Pipeline:', salaryResult);

        console.log('Fulfilled Requests:', fulfilled.length);

        console.log('Rejected Requests:', rejected.length);

        console.log('Retrieved Payroll:', retrievedPayroll);


        // FINAL VALIDATION SUMMARY

        console.log('\n==============================');
        console.log('HIGHER-ORDER FUNCTION VALIDATION SUMMARY');
        console.log('==============================');

        console.log('Accepting Functions: PASS');

        console.log('Returning Functions: PASS');

        console.log('Salary Increment Factory: PASS');

        console.log('Validator Factory Checks:', validatorChecks);

        console.log('Custom Map Validation: PASS');

        console.log('Custom Filter Validation: PASS');

        console.log('Combined Predicate Checks:', predicateChecks);

        console.log('Function Composition: PASS');

        console.log('Function Wrapper Validation: PASS');

        console.log('Execution Log Entries:', executionLog.length);

        console.log('Total Employee Records:', employees.length);

        console.log('Active Employees:', activeEmployees.length);

        console.log('QA Employees:', qaEmployees.length);

        console.log('Eligible Employees:', eligibleEmployees.length);

        console.log('Total Simulated Tests:', results.length);

        console.log('Passed Simulated Tests:', passedTests.length);

        console.log('Failed Simulated Tests:', failedTests.length);

        console.log('Original Payroll:', initialSummary.totalPayroll);

        console.log(
            '10% Revised Payroll:',
            tenPercentSummary.totalPayroll
        );

        console.log(
            '20% Revised Payroll:',
            twentyPercentSummary.totalPayroll
        );

        console.log(
            '10% Payroll Increase:',
            tenPercentSummary.totalPayroll -
            initialSummary.totalPayroll
        );

        console.log(
            '20% Payroll Increase:',
            twentyPercentSummary.totalPayroll -
            initialSummary.totalPayroll
        );

        console.log('Original Dataset Preservation: PASS');

        console.log('Async Function Wrapper: PASS');

        console.log('Async Function Composition: PASS');

        console.log('Async Batch Processing: PASS');

        console.log('Fulfilled Async Requests:', fulfilled.length);

        console.log('Rejected Async Requests:', rejected.length);

        console.log('Retrieved Employee Payroll:', retrievedPayroll);

        console.log('Empty Batch Validation: PASS');

        console.log('Combined Workflow Validation: PASS');

        console.log('==============================');
        console.log('Higher-Order Function Exercise Completed');
        console.log('==============================');

    }

    runHigherOrderAsyncExercises().catch(error => {

        console.error('HIGHER-ORDER EXERCISE FAILED:', error);

        process.exitCode = 1;

    });

}



// LESSON 26.10 - JavaScript Function Scope and Closures

{
    const assert = require('node:assert/strict');

    console.log('\n==============================');
    console.log('FUNCTION SCOPE AND CLOSURES');
    console.log('==============================');


    // EXERCISE 1 - OUTER AND FUNCTION SCOPE

    console.log('\nEXERCISE 1 - FUNCTION SCOPE');

    const application = 'Employee Portal';

    function getApplicationDetails() {

        const localUsername = 'Admin';

        return {
            application,
            username: localUsername
        };
    }

    const applicationDetails =
        getApplicationDetails();

    assert.deepStrictEqual(applicationDetails, {
        application: 'Employee Portal',
        username: 'Admin'
    });

    assert.equal(typeof localUsername, 'undefined');

    console.log('Application:', application);

    console.log(
        'Username:',
        applicationDetails.username
    );

    console.log(
        'Username Outside Function:',
        typeof localUsername
    );

    console.log('Function Scope: PASS');


    // EXERCISE 2 - BLOCK SCOPE

    console.log('\nEXERCISE 2 - BLOCK SCOPE');

    let blockExecuted = false;

    if (true) {

        let blockStatus = 'Passed';

        const blockDepartment = 'QA';

        assert.equal(blockStatus, 'Passed');

        assert.equal(blockDepartment, 'QA');

        console.log('Inside Block:', blockStatus);

        console.log('Department:', blockDepartment);

        blockExecuted = true;
    }

    assert.equal(blockExecuted, true);

    assert.equal(typeof blockStatus, 'undefined');

    assert.equal(typeof blockDepartment, 'undefined');

    console.log(
        'Outside Block:',
        typeof blockStatus
    );

    console.log('Block Scope: PASS');


    // EXERCISE 3 - VARIABLE SHADOWING

    console.log('\nEXERCISE 3 - VARIABLE SHADOWING');

    const status = 'Pending';

    function getTestStatus() {

        const status = 'Passed';

        return status;
    }

    assert.equal(getTestStatus(), 'Passed');

    assert.equal(status, 'Pending');

    console.log('Outer Status:', status);

    console.log('Inner Status:', getTestStatus());

    console.log('Variable Shadowing: PASS');


    // EXERCISE 4 - NESTED FUNCTIONS

    console.log('\nEXERCISE 4 - LEXICAL SCOPE');

    function employeeWorkflow(employeeName) {

        const department = 'Development';

        function calculateSalary(basic) {

            const allowance = 15000;

            function calculateNetSalary() {

                const deduction = 5000;

                return {
                    name: employeeName,
                    department,
                    gross: basic + allowance,
                    net: basic + allowance - deduction
                };
            }

            return calculateNetSalary();
        }

        return calculateSalary(40000);
    }

    const payrollDetails =
        employeeWorkflow('Robert James');

    assert.deepStrictEqual(payrollDetails, {
        name: 'Robert James',
        department: 'Development',
        gross: 55000,
        net: 50000
    });

    console.log('Payroll Details:', payrollDetails);

    console.log('Nested Function Validation: PASS');


    // EXERCISE 5 - BASIC CLOSURES

    console.log('\nEXERCISE 5 - BASIC CLOSURES');

    function createCounter() {

        let count = 0;

        return function() {

            count++;

            return count;
        };
    }

    const counter = createCounter();

    const counterResults = [
        counter(),
        counter(),
        counter()
    ];

    assert.deepStrictEqual(
        counterResults,
        [1, 2, 3]
    );

    console.log('Counter Results:', counterResults);

    console.log('Persistent Closure State: PASS');


    // EXERCISE 6 - INDEPENDENT CLOSURES

    console.log('\nEXERCISE 6 - INDEPENDENT CLOSURES');

    const counterA = createCounter();

    const counterB = createCounter();

    const independentResults = [

        counterA(),

        counterA(),

        counterB(),

        counterA(),

        counterB()
    ];

    assert.deepStrictEqual(
        independentResults,
        [1, 2, 1, 3, 2]
    );

    console.log(
        'Independent Counter Results:',
        independentResults
    );

    console.log('Independent Closures: PASS');


    // EXERCISE 7 - PRIVATE VARIABLES

    console.log('\nEXERCISE 7 - PRIVATE VARIABLES');

    function createLeaveAccount(initialBalance) {

        let balance = initialBalance;

        return {

            getBalance() {
                return balance;
            },

            approveLeave(days) {

                if (
                    !Number.isInteger(days) ||
                    days <= 0 ||
                    days > balance
                ) {
                    return false;
                }

                balance -= days;

                return true;
            },

            creditLeave(days) {

                if (
                    !Number.isInteger(days) ||
                    days <= 0
                ) {
                    return false;
                }

                balance += days;

                return true;
            }
        };
    }

    const leaveAccount = createLeaveAccount(12);

    assert.equal(leaveAccount.getBalance(), 12);

    assert.equal(leaveAccount.approveLeave(3), true);

    assert.equal(leaveAccount.getBalance(), 9);

    assert.equal(leaveAccount.approveLeave(10), false);

    assert.equal(leaveAccount.getBalance(), 9);

    assert.equal(leaveAccount.creditLeave(2), true);

    assert.equal(leaveAccount.getBalance(), 11);

    assert.equal(leaveAccount.approveLeave(0), false);

    assert.equal(leaveAccount.balance, undefined);

    console.log(
        'Final Leave Balance:',
        leaveAccount.getBalance()
    );

    console.log(
        'Direct Balance Access:',
        leaveAccount.balance
    );

    console.log('Private Variable Validation: PASS');


    // EXERCISE 8 - EMPLOYEE ID GENERATOR

    console.log('\nEXERCISE 8 - ID GENERATOR');

    function createIdGenerator(prefix, start = 1) {

        let nextId = start;

        return function() {

            const id =
                prefix +
                String(nextId).padStart(3, '0');

            nextId++;

            return id;
        };
    }

    const generateEmployeeId =
        createIdGenerator('EMP');

    const generateTestId =
        createIdGenerator('TEST', 101);

    const generatedIds = [

        generateEmployeeId(),

        generateEmployeeId(),

        generateTestId(),

        generateEmployeeId(),

        generateTestId()
    ];

    assert.deepStrictEqual(generatedIds, [

        'EMP001',

        'EMP002',

        'TEST101',

        'EMP003',

        'TEST102'

    ]);

    console.log('Generated IDs:', generatedIds);

    console.log('Independent ID Generators: PASS');


    // EXERCISE 9 - LOGIN RETRY MANAGEMENT

    console.log('\nEXERCISE 9 - LOGIN RETRY MANAGEMENT');

    function createLoginManager(maxAttempts = 3) {

        let failedAttempts = 0;

        let locked = false;

        return {

            login(username, password) {

                if (locked) {

                    return 'Account locked';
                }

                if (
                    username === 'Admin' &&
                    password === 'Admin@123'
                ) {

                    failedAttempts = 0;

                    return 'Login successful';
                }

                failedAttempts++;

                if (failedAttempts >= maxAttempts) {

                    locked = true;

                    return 'Account locked';
                }

                return 'Invalid credentials';
            },

            getState() {

                return {
                    failedAttempts,
                    locked,
                    remainingAttempts:
                        Math.max(
                            0,
                            maxAttempts - failedAttempts
                        )
                };
            },

            reset() {

                failedAttempts = 0;

                locked = false;
            }
        };
    }

    const loginManager = createLoginManager(3);

    const loginScenarios = [

        ['Admin', 'Wrong1', 'Invalid credentials'],

        ['Admin', 'Wrong2', 'Invalid credentials'],

        ['Admin', 'Wrong3', 'Account locked'],

        ['Admin', 'Admin@123', 'Account locked']

    ];

    let loginChecks = 0;

    for (const [
        username,
        password,
        expected
    ] of loginScenarios) {

        const actual =
            loginManager.login(username, password);

        assert.equal(actual, expected);

        loginChecks++;

        console.log(
            'Result:', actual,
            '| State:', loginManager.getState(),
            '| PASS'
        );
    }

    assert.deepStrictEqual(loginManager.getState(), {
        failedAttempts: 3,
        locked: true,
        remainingAttempts: 0
    });

    // Reset the manager and verify valid login.

    loginManager.reset();

    assert.equal(
        loginManager.login('Admin', 'Admin@123'),
        'Login successful'
    );

    assert.deepStrictEqual(loginManager.getState(), {
        failedAttempts: 0,
        locked: false,
        remainingAttempts: 3
    });

    // Verify that another instance is independent.

    const anotherLoginManager =
        createLoginManager(5);

    assert.equal(
        anotherLoginManager.getState().remainingAttempts,
        5
    );

    assert.equal(loginChecks, 4);

    console.log('Login Retry Validation: PASS');

    console.log('Account Reset Validation: PASS');

    console.log('Independent Login Managers: PASS');


    // EXERCISE 10 - TEST EXECUTION TRACKER

    console.log('\nEXERCISE 10 - TEST EXECUTION TRACKER');

    function createTestTracker(suiteName) {

        const results = [];

        return {

            record(testName, status) {

                const allowedStatuses = [
                    'Passed',
                    'Failed',
                    'Skipped',
                    'Timed Out'
                ];

                if (!allowedStatuses.includes(status)) {

                    throw new Error(
                        'Invalid test status'
                    );
                }

                results.push({
                    testName,
                    status
                });
            },

            getResults() {

                return results.map(
                    result => ({ ...result })
                );
            },

            summary() {

                const passed = results.filter(
                    result => result.status === 'Passed'
                ).length;

                return {

                    suiteName,

                    total: results.length,

                    passed,

                    failed: results.filter(
                        result => result.status === 'Failed'
                    ).length,

                    skipped: results.filter(
                        result => result.status === 'Skipped'
                    ).length,

                    timedOut: results.filter(
                        result =>
                            result.status === 'Timed Out'
                    ).length,

                    passPercentage: results.length
                        ? Number(
                            (
                                passed /
                                results.length * 100
                            ).toFixed(2)
                        )
                        : 0
                };
            },

            reset() {

                results.length = 0;
            }
        };
    }

    const loginTracker = createTestTracker('Login');

    const payrollTracker = createTestTracker('Payroll');

    loginTracker.record('Valid Login', 'Passed');

    loginTracker.record('Invalid Password', 'Passed');

    loginTracker.record('Missing Username', 'Passed');

    loginTracker.record('Dashboard Verification', 'Failed');

    payrollTracker.record('Gross Salary', 'Passed');

    payrollTracker.record('Net Salary', 'Passed');

    payrollTracker.record('Annual Salary', 'Passed');

    payrollTracker.record('Salary Export', 'Skipped');

    payrollTracker.record('Payroll Report', 'Timed Out');

    const loginSummary = loginTracker.summary();

    const payrollSummary = payrollTracker.summary();

    assert.deepStrictEqual(loginSummary, {

        suiteName: 'Login',
        total: 4,
        passed: 3,
        failed: 1,
        skipped: 0,
        timedOut: 0,
        passPercentage: 75
    });

    assert.deepStrictEqual(payrollSummary, {

        suiteName: 'Payroll',
        total: 5,
        passed: 3,
        failed: 0,
        skipped: 1,
        timedOut: 1,
        passPercentage: 60
    });

    // Verify internal results cannot be changed
    // through the returned copy.

    const copiedResults = loginTracker.getResults();

    copiedResults[0].status = 'Failed';

    assert.equal(loginTracker.summary().passed, 3);

    assert.throws(

        () => loginTracker.record('Invalid', 'Unknown'),

        /Invalid test status/
    );

    const totalSimulatedTests =
        loginSummary.total + payrollSummary.total;

    const totalPassedTests =
        loginSummary.passed + payrollSummary.passed;

    const totalFailedTests =
        loginSummary.failed + payrollSummary.failed;

    assert.equal(totalSimulatedTests, 9);

    assert.equal(totalPassedTests, 6);

    assert.equal(totalFailedTests, 1);

    console.log('Login Summary:', loginSummary);

    console.log('Payroll Summary:', payrollSummary);

    // Reset only the login tracker.

    loginTracker.reset();

    assert.equal(loginTracker.summary().total, 0);

    assert.equal(payrollTracker.summary().total, 5);

    console.log('Private Test Results: PASS');

    console.log('Independent Test Trackers: PASS');

    console.log('Tracker Reset Validation: PASS');


    // EXERCISE 11 - EMPLOYEE BUSINESS WORKFLOW

    console.log('\nEXERCISE 11 - EMPLOYEE WORKFLOW');

    function createEmployeeAccount(initialData) {

        let employee = { ...initialData };

        const transactions = [];

        return {

            getDetails() {

                return { ...employee };
            },

            increaseSalary(percentage) {

                if (
                    !employee.active ||
                    !Number.isFinite(percentage) ||
                    percentage <= 0 ||
                    percentage > 30
                ) {

                    return false;
                }

                employee.salary = Math.round(

                    employee.salary *
                    (1 + percentage / 100)
                );

                transactions.push({
                    type: 'Salary Increment',
                    value: percentage
                });

                return true;
            },

            approveLeave(days) {

                if (
                    !employee.active ||
                    !Number.isInteger(days) ||
                    days <= 0 ||
                    days > employee.leave
                ) {

                    return false;
                }

                employee.leave -= days;

                transactions.push({
                    type: 'Leave Approval',
                    value: days
                });

                return true;
            },

            setActive(active) {

                if (typeof active !== 'boolean') {

                    return false;
                }

                employee.active = active;

                transactions.push({
                    type: 'Status Update',
                    value: active
                });

                return true;
            },

            getTransactions() {

                return transactions.map(
                    transaction => ({ ...transaction })
                );
            }
        };
    }

    const initialEmployees = [

        {
            id: 'EMP001',
            name: 'Robert James',
            salary: 50000,
            leave: 12,
            active: true
        },

        {
            id: 'EMP002',
            name: 'Sarah Wilson',
            salary: 40000,
            leave: 5,
            active: true
        },

        {
            id: 'EMP003',
            name: 'David Smith',
            salary: 45000,
            leave: 8,
            active: false
        }
    ];

    const originalSnapshot =
        initialEmployees.map(
            employee => ({ ...employee })
        );

    const accounts = initialEmployees.map(

        employee => createEmployeeAccount(employee)
    );

    const businessScenarios = [

        [0, 'increaseSalary', 10, true],

        [0, 'approveLeave', 3, true],

        [1, 'increaseSalary', 20, true],

        [1, 'approveLeave', 6, false],

        [2, 'increaseSalary', 10, false],

        [2, 'approveLeave', 2, false],

        [2, 'setActive', true, true],

        [2, 'increaseSalary', 10, true],

        [2, 'approveLeave', 2, true],

        [0, 'increaseSalary', 40, false],

        [1, 'approveLeave', 2, true],

        [1, 'setActive', false, true]

    ];

    let successfulOperations = 0;

    let rejectedOperations = 0;

    for (const [
        index,
        operation,
        value,
        expected
    ] of businessScenarios) {

        const account = accounts[index];

        const actual = account[operation](value);

        assert.equal(actual, expected);

        if (actual) {

            successfulOperations++;

        } else {

            rejectedOperations++;
        }

        console.log(

            account.getDetails().id,

            '| Operation:', operation,

            '| Value:', value,

            '| Result:', actual,

            '| PASS'
        );
    }

    assert.equal(successfulOperations, 8);

    assert.equal(rejectedOperations, 4);

    const finalEmployees = accounts.map(
        account => account.getDetails()
    );

    assert.deepStrictEqual(

        finalEmployees.map(
            employee => employee.salary
        ),

        [55000, 48000, 49500]
    );

    assert.deepStrictEqual(

        finalEmployees.map(
            employee => employee.leave
        ),

        [9, 3, 6]
    );

    assert.deepStrictEqual(

        finalEmployees.map(
            employee => employee.active
        ),

        [true, false, true]
    );

    const originalPayroll = initialEmployees.reduce(

        (sum, employee) => sum + employee.salary,

        0
    );

    const finalPayroll = finalEmployees.reduce(

        (sum, employee) => sum + employee.salary,

        0
    );

    const finalActivePayroll = finalEmployees
        .filter(employee => employee.active)
        .reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

    const finalLeaveBalance = finalEmployees.reduce(

        (sum, employee) => sum + employee.leave,

        0
    );

    const totalTransactions = accounts.reduce(

        (sum, account) =>
            sum + account.getTransactions().length,

        0
    );

    assert.equal(originalPayroll, 135000);

    assert.equal(finalPayroll, 152500);

    assert.equal(finalActivePayroll, 104500);

    assert.equal(finalLeaveBalance, 18);

    assert.equal(totalTransactions, 8);

    assert.deepStrictEqual(

        initialEmployees,

        originalSnapshot
    );

    // Verify protection of private employee state.

    const externalDetails = accounts[0].getDetails();

    externalDetails.salary = 999999;

    assert.equal(

        accounts[0].getDetails().salary,

        55000
    );

    console.log('Final Employees:', finalEmployees);

    console.log('Original Payroll:', originalPayroll);

    console.log('Final Payroll:', finalPayroll);

    console.log('Active Payroll:', finalActivePayroll);

    console.log('Final Leave Balance:', finalLeaveBalance);

    console.log('Recorded Transactions:', totalTransactions);

    console.log('Private Employee State: PASS');

    console.log('Original Dataset Preservation: PASS');


    // EXERCISE 12 - ASYNCHRONOUS CLOSURES

    async function runClosureAsyncExercises() {

        console.log('\nEXERCISE 12 - ASYNC CLOSURES');

        function createAsyncTaskManager(name) {

            let started = 0;

            let completed = 0;

            let failed = 0;

            return {

                async execute(task) {

                    started++;

                    try {

                        const result = await task();

                        completed++;

                        return result;

                    } catch (error) {

                        failed++;

                        throw error;
                    }
                },

                getSummary() {

                    return {
                        name,
                        started,
                        completed,
                        failed,
                        pending:
                            started - completed - failed
                    };
                }
            };
        }

        const delay = ms => new Promise(

            resolve => setTimeout(resolve, ms)
        );

        const employeeManager =
            createAsyncTaskManager('Employee Tasks');

        const reportManager =
            createAsyncTaskManager('Report Tasks');

        const tasks = [

            employeeManager.execute(async () => {

                await delay(100);

                return 'Employee Retrieved';
            }),

            employeeManager.execute(async () => {

                await delay(50);

                throw new Error('Employee not found');
            }),

            employeeManager.execute(async () => {

                await delay(75);

                return 'Employee Validated';
            }),

            reportManager.execute(async () => {

                await delay(100);

                return 'Report Generated';
            })
        ];

        assert.equal(
            employeeManager.getSummary().pending,
            3
        );

        assert.equal(
            reportManager.getSummary().pending,
            1
        );

        const results = await Promise.allSettled(tasks);

        assert.deepStrictEqual(

            results.map(result => result.status),

            [
                'fulfilled',
                'rejected',
                'fulfilled',
                'fulfilled'
            ]
        );

        const employeeAsyncSummary =
            employeeManager.getSummary();

        const reportAsyncSummary =
            reportManager.getSummary();

        assert.deepStrictEqual(employeeAsyncSummary, {

            name: 'Employee Tasks',
            started: 3,
            completed: 2,
            failed: 1,
            pending: 0
        });

        assert.deepStrictEqual(reportAsyncSummary, {

            name: 'Report Tasks',
            started: 1,
            completed: 1,
            failed: 0,
            pending: 0
        });

        assert.equal(

            results[1].reason.message,

            'Employee not found'
        );

        console.log(

            'Employee Async Summary:',

            employeeAsyncSummary
        );

        console.log(

            'Report Async Summary:',

            reportAsyncSummary
        );

        console.log('Async Closure State: PASS');


        // FINAL VALIDATION SUMMARY

        console.log('\n==============================');

        console.log('SCOPE AND CLOSURE VALIDATION SUMMARY');

        console.log('==============================');

        console.log('Function Scope: PASS');

        console.log('Block Scope: PASS');

        console.log('Variable Shadowing: PASS');

        console.log('Lexical Scope: PASS');

        console.log('Persistent Closure State: PASS');

        console.log('Independent Closures: PASS');

        console.log('Private Variables: PASS');

        console.log(
            'Final Leave Account Balance:',
            leaveAccount.getBalance()
        );

        console.log('Generated IDs:', generatedIds.length);

        console.log('Login Retry Checks:', loginChecks);

        console.log('Account Lock Validation: PASS');

        console.log('Account Reset Validation: PASS');

        console.log('Independent Test Trackers: PASS');

        console.log('Total Simulated Tests:', totalSimulatedTests);

        console.log('Passed Simulated Tests:', totalPassedTests);

        console.log('Failed Simulated Tests:', totalFailedTests);

        console.log('Business Scenarios:', businessScenarios.length);

        console.log('Successful Operations:', successfulOperations);

        console.log('Rejected Operations:', rejectedOperations);

        console.log('Original Payroll:', originalPayroll);

        console.log('Final Payroll:', finalPayroll);

        console.log('Final Active Payroll:', finalActivePayroll);

        console.log('Final Leave Balance:', finalLeaveBalance);

        console.log('Recorded Transactions:', totalTransactions);

        console.log('Private Employee State: PASS');

        console.log('Original Dataset Preservation: PASS');

        console.log('Async Employee Tasks:', employeeAsyncSummary.started);

        console.log('Completed Employee Tasks:', employeeAsyncSummary.completed);

        console.log('Failed Employee Tasks:', employeeAsyncSummary.failed);

        console.log('Completed Report Tasks:', reportAsyncSummary.completed);

        console.log('Pending Async Tasks: 0');

        console.log('Async Closure Validation: PASS');

        console.log('Combined Workflow Validation: PASS');

        console.log('==============================');

        console.log('Scope and Closure Exercise Completed');

        console.log('==============================');
    }

    runClosureAsyncExercises().catch(error => {

        console.error('CLOSURE EXERCISE FAILED:', error);

        process.exitCode = 1;
    });
}



// LESSON 26.11 - JavaScript Asynchronous Functions

{
    const assert = require('node:assert/strict');

    async function runAsynchronousFunctionExercises() {

        console.log('\n==============================');
        console.log('JAVASCRIPT ASYNCHRONOUS FUNCTIONS');
        console.log('==============================');

        const delay = ms => new Promise(
            resolve => setTimeout(resolve, ms)
        );


        // EXERCISE 1 - SYNCHRONOUS EXECUTION

        console.log('\nEXERCISE 1 - SYNCHRONOUS EXECUTION');

        const synchronousOrder = [];

        function executeSynchronousTask(name) {

            synchronousOrder.push(name);

            return name + ' Completed';
        }

        executeSynchronousTask('Task A');
        executeSynchronousTask('Task B');
        executeSynchronousTask('Task C');

        assert.deepStrictEqual(
            synchronousOrder,
            ['Task A', 'Task B', 'Task C']
        );

        console.log('Execution Order:', synchronousOrder);
        console.log('Synchronous Execution: PASS');


        // EXERCISE 2 - PROMISE RESOLUTION

        console.log('\nEXERCISE 2 - PROMISE RESOLUTION');

        function successfulOperation() {

            return new Promise(resolve => {

                setTimeout(() => {

                    resolve('Operation successful');

                }, 100);
            });
        }

        const promise = successfulOperation();

        assert.equal(promise instanceof Promise, true);

        const successfulResult = await promise;

        assert.equal(
            successfulResult,
            'Operation successful'
        );

        console.log('Promise Result:', successfulResult);
        console.log('Promise Resolution: PASS');


        // EXERCISE 3 - PROMISE REJECTION

        console.log('\nEXERCISE 3 - PROMISE REJECTION');

        function failedOperation() {

            return new Promise((resolve, reject) => {

                setTimeout(() => {

                    reject(new Error('Operation failed'));

                }, 100);
            });
        }

        await assert.rejects(
            () => failedOperation(),
            /Operation failed/
        );

        console.log('Expected Promise Rejection: PASS');


        // EXERCISE 4 - ASYNC RETURN VALUES

        console.log('\nEXERCISE 4 - ASYNC RETURN VALUES');

        async function getApplicationName() {

            return 'Employee Portal';
        }

        async function calculateSalary(
            basic,
            allowances,
            deductions
        ) {

            return basic + allowances - deductions;
        }

        const applicationPromise = getApplicationName();

        assert.equal(
            applicationPromise instanceof Promise,
            true
        );

        const applicationName = await applicationPromise;

        const netSalary = await calculateSalary(
            40000,
            15000,
            5000
        );

        assert.equal(applicationName, 'Employee Portal');
        assert.equal(netSalary, 50000);

        console.log('Application:', applicationName);
        console.log('Net Salary:', netSalary);
        console.log('Async Return Values: PASS');


        // EXERCISE 5 - AWAIT EXECUTION ORDER

        console.log('\nEXERCISE 5 - AWAIT EXECUTION ORDER');

        const asynchronousOrder = [];

        async function executeDelayedTask() {

            asynchronousOrder.push('Task Started');

            await delay(100);

            asynchronousOrder.push('Task Completed');
        }

        const pendingTask = executeDelayedTask();

        asynchronousOrder.push('Other Operation');

        await pendingTask;

        asynchronousOrder.push('Final Operation');

        assert.deepStrictEqual(
            asynchronousOrder,
            [
                'Task Started',
                'Other Operation',
                'Task Completed',
                'Final Operation'
            ]
        );

        console.log('Async Order:', asynchronousOrder);
        console.log('Await Execution Order: PASS');


        // EXERCISE 6 - TRY, CATCH AND FINALLY

        console.log('\nEXERCISE 6 - ERROR HANDLING');

        const errorHistory = [];

        async function processRequest(success) {

            try {

                errorHistory.push('Request Started');

                await delay(50);

                if (!success) {

                    throw new Error('Request failed');
                }

                errorHistory.push('Request Successful');

                return {
                    success: true,
                    message: 'Request completed'
                };

            } catch (error) {

                errorHistory.push('Error Handled');

                return {
                    success: false,
                    message: error.message
                };

            } finally {

                errorHistory.push('Cleanup Executed');
            }
        }

        const acceptedRequest = await processRequest(true);

        const rejectedRequest = await processRequest(false);

        assert.deepStrictEqual(acceptedRequest, {
            success: true,
            message: 'Request completed'
        });

        assert.deepStrictEqual(rejectedRequest, {
            success: false,
            message: 'Request failed'
        });

        assert.deepStrictEqual(errorHistory, [
            'Request Started',
            'Request Successful',
            'Cleanup Executed',
            'Request Started',
            'Error Handled',
            'Cleanup Executed'
        ]);

        console.log('Successful Request:', acceptedRequest);
        console.log('Rejected Request:', rejectedRequest);
        console.log('Error History:', errorHistory);

        console.log('Try Catch Finally: PASS');


        // EMPLOYEE DATA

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


        // EXERCISE 7 - SIMULATED EMPLOYEE API

        console.log('\nEXERCISE 7 - SIMULATED EMPLOYEE API');

        async function fetchEmployee(id) {

            await delay(100);

            const employee = employees.find(
                record => record.id === id
            );

            if (!employee) {

                throw new Error(
                    'Employee not found: ' + id
                );
            }

            return {
                status: 200,
                data: { ...employee }
            };
        }

        const employeeResponse =
            await fetchEmployee('EMP001');

        assert.equal(employeeResponse.status, 200);
        assert.equal(employeeResponse.data.id, 'EMP001');

        assert.equal(
            employeeResponse.data.name,
            'Robert James'
        );

        await assert.rejects(
            () => fetchEmployee('EMP999'),
            /Employee not found: EMP999/
        );

        console.log('Employee Response:', employeeResponse);
        console.log('Simulated API Validation: PASS');


        // EXERCISE 8 - SEQUENTIAL EXECUTION

        console.log('\nEXERCISE 8 - SEQUENTIAL EXECUTION');

        const requestedIds = [
            'EMP001',
            'EMP002',
            'EMP004',
            'EMP006'
        ];

        const sequentialResults = [];

        const sequentialStart = Date.now();

        for (const id of requestedIds) {

            const response = await fetchEmployee(id);

            sequentialResults.push(response.data);

            console.log(
                'Sequential Request:',
                response.data.id
            );
        }

        const sequentialDuration =
            Date.now() - sequentialStart;

        assert.equal(sequentialResults.length, 4);

        assert.deepStrictEqual(
            sequentialResults.map(employee => employee.id),
            requestedIds
        );

        console.log(
            'Sequential Duration:',
            sequentialDuration + 'ms'
        );

        console.log('Sequential Execution: PASS');


        // EXERCISE 9 - CONCURRENT EXECUTION

        console.log('\nEXERCISE 9 - CONCURRENT EXECUTION');

        const concurrentStart = Date.now();

        const concurrentResponses = await Promise.all(

            requestedIds.map(
                id => fetchEmployee(id)
            )
        );

        const concurrentDuration =
            Date.now() - concurrentStart;

        const concurrentResults = concurrentResponses.map(
            response => response.data
        );

        assert.equal(concurrentResults.length, 4);

        assert.deepStrictEqual(
            sequentialResults,
            concurrentResults
        );

        const retrievedPayroll = concurrentResults.reduce(
            (total, employee) => total + employee.salary,
            0
        );

        assert.equal(retrievedPayroll, 220000);

        console.log('Concurrent Records:', concurrentResults.length);

        console.log(
            'Concurrent Duration:',
            concurrentDuration + 'ms'
        );

        console.log('Retrieved Payroll:', retrievedPayroll);

        console.log('Concurrent Execution: PASS');


        // EXERCISE 10 - PROMISE.ALL FAILURE

        console.log('\nEXERCISE 10 - PROMISE.ALL FAILURE');

        await assert.rejects(

            () => Promise.all([
                fetchEmployee('EMP001'),
                fetchEmployee('EMP999'),
                fetchEmployee('EMP004')
            ]),

            /Employee not found: EMP999/
        );

        assert.deepStrictEqual(
            await Promise.all([]),
            []
        );

        console.log('Promise.all Rejection Handling: PASS');


        // EXERCISE 11 - PROMISE.ALLSETTLED

        console.log('\nEXERCISE 11 - PROMISE.ALLSETTLED');

        const mixedIds = [
            'EMP001',
            'EMP999',
            'EMP004',
            'EMP888',
            'EMP006'
        ];

        const settledResults = await Promise.allSettled(

            mixedIds.map(
                id => fetchEmployee(id)
            )
        );

        const fulfilled = settledResults.filter(
            result => result.status === 'fulfilled'
        );

        const rejected = settledResults.filter(
            result => result.status === 'rejected'
        );

        assert.equal(fulfilled.length, 3);
        assert.equal(rejected.length, 2);

        assert.deepStrictEqual(

            fulfilled.map(
                result => result.value.data.id
            ),

            ['EMP001', 'EMP004', 'EMP006']
        );

        assert.deepStrictEqual(

            rejected.map(
                result => result.reason.message
            ),

            [
                'Employee not found: EMP999',
                'Employee not found: EMP888'
            ]
        );

        assert.deepStrictEqual(
            await Promise.allSettled([]),
            []
        );

        console.log('Fulfilled Requests:', fulfilled.length);
        console.log('Rejected Requests:', rejected.length);
        console.log('Promise.allSettled Validation: PASS');


        // EXERCISE 12 - RETRY MECHANISM

        console.log('\nEXERCISE 12 - RETRY MECHANISM');

        async function executeWithRetry(
            operation,
            maxAttempts = 3,
            interval = 50
        ) {

            if (
                !Number.isInteger(maxAttempts) ||
                maxAttempts < 1
            ) {
                throw new Error('Invalid maximum attempts');
            }

            let lastError;

            for (
                let attempt = 1;
                attempt <= maxAttempts;
                attempt++
            ) {

                try {

                    const result = await operation();

                    return {
                        result,
                        attempts: attempt
                    };

                } catch (error) {

                    lastError = error;

                    console.log(
                        'Attempt:', attempt,
                        '| Error:', error.message
                    );

                    if (attempt < maxAttempts) {

                        await delay(interval);
                    }
                }
            }

            throw lastError;
        }

        let temporaryAttempts = 0;

        async function temporaryFailure() {

            temporaryAttempts++;

            if (temporaryAttempts < 3) {

                throw new Error('Temporary failure');
            }

            return 'Request successful';
        }

        const retryResult = await executeWithRetry(
            temporaryFailure,
            3
        );

        assert.deepStrictEqual(retryResult, {
            result: 'Request successful',
            attempts: 3
        });

        let permanentAttempts = 0;

        await assert.rejects(

            () => executeWithRetry(async () => {

                permanentAttempts++;

                throw new Error('Permanent failure');

            }, 3),

            /Permanent failure/
        );

        assert.equal(permanentAttempts, 3);

        const immediateResult = await executeWithRetry(
            async () => 'Immediate success'
        );

        assert.equal(immediateResult.attempts, 1);

        await assert.rejects(

            () => executeWithRetry(
                async () => true,
                0
            ),

            /Invalid maximum attempts/
        );

        console.log('Successful Retry Attempts:', retryResult.attempts);

        console.log('Exhausted Retry Attempts:', permanentAttempts);

        console.log('Bounded Retry Validation: PASS');


        // EXERCISE 13 - EXECUTION TIMEOUT

        console.log('\nEXERCISE 13 - EXECUTION TIMEOUT');

        async function executeWithTimeout(
            operation,
            milliseconds = 1000
        ) {

            let timer;

            try {

                return await Promise.race([

                    Promise.resolve().then(operation),

                    new Promise((resolve, reject) => {

                        timer = setTimeout(() => {

                            reject(
                                new Error('Operation timed out')
                            );

                        }, milliseconds);
                    })
                ]);

            } finally {

                clearTimeout(timer);
            }
        }

        const fastResult = await executeWithTimeout(

            async () => {

                await delay(50);

                return 'Fast operation completed';
            },

            500
        );

        assert.equal(
            fastResult,
            'Fast operation completed'
        );

        let slowOperationFinished = false;

        await assert.rejects(

            () => executeWithTimeout(

                async () => {

                    await delay(200);

                    slowOperationFinished = true;

                    return 'Slow operation completed';
                },

                50
            ),

            /Operation timed out/
        );

        // Promise.race does not cancel the losing operation.

        await delay(250);

        assert.equal(slowOperationFinished, true);

        console.log('Fast Operation:', fastResult);
        console.log('Timeout Handling: PASS');
        console.log('Underlying Operation Continued: PASS');


        // EXERCISE 14 - COMBINED EMPLOYEE WORKFLOW

        console.log('\nEXERCISE 14 - COMBINED WORKFLOW');

        async function getEmployeePayroll(id) {

            const response = await fetchEmployee(id);

            const employee = response.data;

            return {

                id: employee.id,

                name: employee.name,

                monthlySalary: employee.salary,

                annualSalary: employee.salary * 12,

                active: employee.active
            };
        }

        const workflowIds = [
            'EMP001',
            'EMP002',
            'EMP003',
            'EMP004',
            'EMP005',
            'EMP006',
            'EMP999',
            'EMP888'
        ];

        const workflowResults = await Promise.allSettled(

            workflowIds.map(
                id => getEmployeePayroll(id)
            )
        );

        const successfulEmployees = workflowResults

            .filter(result => result.status === 'fulfilled')

            .map(result => result.value);

        const failedEmployees = workflowResults.filter(
            result => result.status === 'rejected'
        );

        const activeEmployees = successfulEmployees.filter(
            employee => employee.active
        );

        const inactiveEmployees = successfulEmployees.filter(
            employee => !employee.active
        );

        const totalPayroll = successfulEmployees.reduce(

            (total, employee) =>
                total + employee.monthlySalary,

            0
        );

        const annualPayroll = successfulEmployees.reduce(

            (total, employee) =>
                total + employee.annualSalary,

            0
        );

        const activePayroll = activeEmployees.reduce(

            (total, employee) =>
                total + employee.monthlySalary,

            0
        );

        assert.equal(workflowResults.length, 8);

        assert.equal(successfulEmployees.length, 6);

        assert.equal(failedEmployees.length, 2);

        assert.equal(activeEmployees.length, 4);

        assert.equal(inactiveEmployees.length, 2);

        assert.equal(totalPayroll, 300000);

        assert.equal(annualPayroll, 3600000);

        assert.equal(activePayroll, 220000);

        assert.deepStrictEqual(

            failedEmployees.map(
                result => result.reason.message
            ),

            [
                'Employee not found: EMP999',
                'Employee not found: EMP888'
            ]
        );

        for (const employee of successfulEmployees) {

            console.log(
                employee.id,
                '| Monthly:', employee.monthlySalary,
                '| Annual:', employee.annualSalary,
                '| PASS'
            );
        }


        // FINAL VALIDATION SUMMARY

        console.log('\n==============================');

        console.log('ASYNCHRONOUS FUNCTION VALIDATION SUMMARY');

        console.log('==============================');

        console.log('Synchronous Execution: PASS');

        console.log('Promise Resolution: PASS');

        console.log('Promise Rejection: PASS');

        console.log('Async Return Values: PASS');

        console.log('Await Execution Order: PASS');

        console.log('Try Catch Finally: PASS');

        console.log('Simulated API Validation: PASS');

        console.log(
            'Sequential Results:',
            sequentialResults.length
        );

        console.log(
            'Concurrent Results:',
            concurrentResults.length
        );

        console.log(
            'Sequential Duration:',
            sequentialDuration + 'ms'
        );

        console.log(
            'Concurrent Duration:',
            concurrentDuration + 'ms'
        );

        console.log('Sequential and Concurrent Equality: PASS');

        console.log('Promise.all Error Handling: PASS');

        console.log(
            'Fulfilled Mixed Requests:',
            fulfilled.length
        );

        console.log(
            'Rejected Mixed Requests:',
            rejected.length
        );

        console.log(
            'Successful Retry Attempts:',
            retryResult.attempts
        );

        console.log(
            'Exhausted Retry Attempts:',
            permanentAttempts
        );

        console.log('Immediate Success: PASS');

        console.log('Invalid Retry Input: PASS');

        console.log('Timeout Handling: PASS');

        console.log('Underlying Operation Continued: PASS');

        console.log(
            'Combined Workflow Requests:',
            workflowResults.length
        );

        console.log(
            'Successful Employee Requests:',
            successfulEmployees.length
        );

        console.log(
            'Rejected Employee Requests:',
            failedEmployees.length
        );

        console.log('Active Employees:', activeEmployees.length);

        console.log('Inactive Employees:', inactiveEmployees.length);

        console.log('Total Monthly Payroll:', totalPayroll);

        console.log('Active Payroll:', activePayroll);

        console.log('Total Annual Payroll:', annualPayroll);

        console.log('Combined Workflow Validation: PASS');

        console.log('==============================');

        console.log('Asynchronous Function Exercise Completed');

        console.log('==============================');

    }

    runAsynchronousFunctionExercises().catch(error => {

        console.error('ASYNC FUNCTION EXERCISE FAILED:', error);

        process.exitCode = 1;
    });
}
