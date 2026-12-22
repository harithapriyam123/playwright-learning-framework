
// LESSON 23.1 - Arithmetic Operators

console.log('==============================');
console.log('Understanding ARITHMETIC OPERATORS');
console.log('==============================');

const number1 = 10;
const number2 = 3;

console.log('First Number:', number1);
console.log('Second Number:', number2);


// Addition

const addition = number1 + number2;

console.log('Addition:', addition);


// Subtraction

const subtraction = number1 - number2;

console.log('Subtraction:', subtraction);


// Multiplication

const multiplication = number1 * number2;

console.log('Multiplication:', multiplication);


// Division

const division = number1 / number2;

console.log('Division:', division);


// Remainder

const remainder = number1 % number2;

console.log('Remainder:', remainder);


// Exponentiation

const exponentiation = number1 ** number2;

console.log('Exponentiation:', exponentiation);


console.log('==============================');
console.log('TEST EXECUTION CALCULATIONS');
console.log('==============================');

const totalTests = 100;
const passedTests = 85;

const failedTests = totalTests - passedTests;

const passPercentage =
    (passedTests / totalTests) * 100;

const failPercentage =
    (failedTests / totalTests) * 100;

console.log('Total Tests:', totalTests);
console.log('Passed Tests:', passedTests);
console.log('Failed Tests:', failedTests);

console.log('Pass Percentage:', passPercentage + '%');
console.log('Fail Percentage:', failPercentage + '%');

console.log('Pass Percentage Type:', typeof passPercentage);


console.log('==============================');
console.log('EMPLOYEE SALARY CALCULATIONS');
console.log('==============================');

const basicSalary = 40000;
const allowances = 15000;
const deductions = 5000;

const grossSalary = basicSalary + allowances;

const netSalary = grossSalary - deductions;

const annualSalary = netSalary * 12;

console.log('Basic Salary:', basicSalary);
console.log('Allowances:', allowances);
console.log('Gross Salary:', grossSalary);
console.log('Deductions:', deductions);
console.log('Net Monthly Salary:', netSalary);
console.log('Annual Net Salary:', annualSalary);


console.log('==============================');
console.log('PAGINATION CALCULATIONS');
console.log('==============================');

const totalEmployees = 47;
const recordsPerPage = 10;

const completePages = Math.floor(
    totalEmployees / recordsPerPage
);

const remainingRecords =
    totalEmployees % recordsPerPage;

const totalPages = Math.ceil(
    totalEmployees / recordsPerPage
);

console.log('Total Employees:', totalEmployees);
console.log('Records Per Page:', recordsPerPage);
console.log('Complete Pages:', completePages);
console.log('Remaining Records:', remainingRecords);
console.log('Total Pages:', totalPages);


console.log('==============================');
console.log('ECOMMERCE CART CALCULATIONS');
console.log('==============================');

const productPrice = 500;
const quantity = 3;
const deliveryCharge = 50;
const discountPercentage = 10;

const subtotal = productPrice * quantity;

const discountAmount =
    (subtotal * discountPercentage) / 100;

const totalAmount =
    subtotal - discountAmount + deliveryCharge;

console.log('Product Price:', productPrice);
console.log('Quantity:', quantity);
console.log('Subtotal:', subtotal);
console.log('Discount Percentage:', discountPercentage + '%');
console.log('Discount Amount:', discountAmount);
console.log('Delivery Charge:', deliveryCharge);
console.log('Final Amount:', totalAmount);


console.log('==============================');
console.log('ARITHMETIC SPECIAL CASES');
console.log('==============================');

console.log('10 / 0:', 10 / 0);

console.log('0 / 0:', 0 / 0);

console.log('10 % 0:', 10 % 0);

console.log('Is 10 / 0 Finite:', Number.isFinite(10 / 0));

console.log('Is 0 / 0 NaN:', Number.isNaN(0 / 0));


console.log('==============================');
console.log('Arithmetic Operators Exercise Completed');
console.log('==============================');



// LESSON 23.2 - Assignment Operators

console.log('==============================');
console.log('Understanding ASSIGNMENT OPERATORS');
console.log('==============================');

let assignmentValue = 100;

console.log('Initial Value:', assignmentValue);


// Addition assignment

assignmentValue += 20;

console.log('After += 20:', assignmentValue);


// Subtraction assignment

assignmentValue -= 30;

console.log('After -= 30:', assignmentValue);


// Multiplication assignment

assignmentValue *= 2;

console.log('After *= 2:', assignmentValue);


// Division assignment

assignmentValue /= 3;

console.log('After /= 3:', assignmentValue);


// Remainder assignment

assignmentValue %= 7;

console.log('After %= 7:', assignmentValue);


// Exponentiation assignment

assignmentValue **= 2;

console.log('After **= 2:', assignmentValue);

console.log('Final Data Type:', typeof assignmentValue);


// Simple assignment

assignmentValue = 50;

console.log('After Reassignment:', assignmentValue);


console.log('==============================');
console.log('TEST EXECUTION COUNTER UPDATES');
console.log('==============================');

let updatedTotalTests = 100;
let updatedPassedTests = 85;
let updatedFailedTests = 15;

console.log('Initial Total Tests:', updatedTotalTests);
console.log('Initial Passed Tests:', updatedPassedTests);
console.log('Initial Failed Tests:', updatedFailedTests);


// Retesting

const successfulRetests = 8;

updatedPassedTests += successfulRetests;

updatedFailedTests -= successfulRetests;

console.log('===== AFTER RETESTING =====');

console.log('Total Tests:', updatedTotalTests);
console.log('Passed Tests:', updatedPassedTests);
console.log('Failed Tests:', updatedFailedTests);


// Add newly executed test cases

updatedTotalTests += 10;
updatedPassedTests += 7;
updatedFailedTests += 3;

console.log('===== AFTER ADDITIONAL TESTING =====');

console.log('Total Tests:', updatedTotalTests);
console.log('Passed Tests:', updatedPassedTests);
console.log('Failed Tests:', updatedFailedTests);

const updatedPassRate =
    (updatedPassedTests / updatedTotalTests) * 100;

console.log(
    'Updated Pass Percentage:',
    updatedPassRate.toFixed(2) + '%'
);

console.log(
    'Test Count Validation:',
    updatedPassedTests + updatedFailedTests === updatedTotalTests
);


console.log('==============================');
console.log('EMPLOYEE SALARY UPDATES');
console.log('==============================');

let revisedSalary = 50000;

console.log('Initial Salary:', revisedSalary);


// Salary increment

revisedSalary += revisedSalary * 0.10;

console.log('After 10% Increment:', revisedSalary);


// Additional allowance

revisedSalary += 2000;

console.log('After Allowance:', revisedSalary);


// Salary deduction

revisedSalary -= 1500;

console.log('After Deduction:', revisedSalary);


// Calculate annual salary

let revisedAnnualSalary = revisedSalary;

revisedAnnualSalary *= 12;

console.log('Final Monthly Salary:', revisedSalary);

console.log('Annual Salary:', revisedAnnualSalary);


console.log('==============================');
console.log('SHOPPING CART UPDATES');
console.log('==============================');

let updatedCartTotal = 0;

console.log('Initial Cart Total:', updatedCartTotal);

updatedCartTotal += 500;

console.log('After Adding Product A:', updatedCartTotal);

updatedCartTotal += 750;

console.log('After Adding Product B:', updatedCartTotal);

updatedCartTotal += 250;

console.log('After Adding Product C:', updatedCartTotal);

updatedCartTotal -= 750;

console.log('After Removing Product B:', updatedCartTotal);

updatedCartTotal += 50;

console.log('After Delivery Charge:', updatedCartTotal);

console.log('Final Cart Total:', updatedCartTotal);


console.log('==============================');
console.log('STRING ASSIGNMENT');
console.log('==============================');

let testExecutionMessage = 'Test execution';

console.log('Initial Message:', testExecutionMessage);

testExecutionMessage += ' completed';

console.log('Updated Message:', testExecutionMessage);

testExecutionMessage += ' successfully';

console.log('Final Message:', testExecutionMessage);

console.log('Data Type:', typeof testExecutionMessage);


console.log('==============================');
console.log('MIXED DATA TYPE ASSIGNMENT');
console.log('==============================');

let mixedTestCount = '10';

console.log('Initial Count:', mixedTestCount);
console.log('Initial Type:', typeof mixedTestCount);

mixedTestCount += 5;

console.log('Incorrect Numeric Addition:', mixedTestCount);
console.log('Data Type:', typeof mixedTestCount);


// Reset and convert correctly

mixedTestCount = '10';

mixedTestCount = Number(mixedTestCount);

mixedTestCount += 5;

console.log('Correct Numeric Addition:', mixedTestCount);

console.log('Final Data Type:', typeof mixedTestCount);


console.log('==============================');
console.log('Assignment Operators Exercise Completed');
console.log('==============================');


// LESSON 23.3 - Comparison Operators

console.log('==============================');
console.log('Understanding COMPARISON OPERATORS');
console.log('==============================');

const comparisonValue1 = 20;
const comparisonValue2 = 10;

console.log('First Value:', comparisonValue1);
console.log('Second Value:', comparisonValue2);

console.log('Equal:', comparisonValue1 == comparisonValue2);

console.log('Strict Equal:', comparisonValue1 === comparisonValue2);

console.log('Not Equal:', comparisonValue1 != comparisonValue2);

console.log('Strict Not Equal:', comparisonValue1 !== comparisonValue2);

console.log('Greater Than:', comparisonValue1 > comparisonValue2);

console.log('Less Than:', comparisonValue1 < comparisonValue2);

console.log('Greater Than or Equal:', comparisonValue1 >= comparisonValue2);

console.log('Less Than or Equal:', comparisonValue1 <= comparisonValue2);


console.log('==============================');
console.log('LOOSE VS STRICT EQUALITY');
console.log('==============================');

const comparisonNumber = 30;
const comparisonString = '30';

console.log('First Value:', comparisonNumber);
console.log('First Type:', typeof comparisonNumber);

console.log('Second Value:', comparisonString);
console.log('Second Type:', typeof comparisonString);

console.log('Loose Equality:', comparisonNumber == comparisonString);

console.log('Strict Equality:', comparisonNumber === comparisonString);

console.log('Loose Inequality:', comparisonNumber != comparisonString);

console.log('Strict Inequality:', comparisonNumber !== comparisonString);


// Explicit type conversion

const convertedComparisonValue = Number(comparisonString);

console.log(
    'Strict Equality After Conversion:',
    comparisonNumber === convertedComparisonValue
);


console.log('==============================');
console.log('EXPECTED VS ACTUAL VALIDATION');
console.log('==============================');

const comparisonExpectedName = 'John David';
const comparisonActualName = 'John David';

const comparisonExpectedSalary = 50000;
const comparisonActualSalary = 55000;

console.log('Expected Name:', comparisonExpectedName);
console.log('Actual Name:', comparisonActualName);

console.log(
    'Name Matched:',
    comparisonExpectedName === comparisonActualName
);

console.log('Expected Salary:', comparisonExpectedSalary);
console.log('Actual Salary:', comparisonActualSalary);

console.log(
    'Salary Matched:',
    comparisonExpectedSalary === comparisonActualSalary
);

console.log(
    'Salary Mismatch:',
    comparisonExpectedSalary !== comparisonActualSalary
);

console.log(
    'Actual Salary Greater:',
    comparisonActualSalary > comparisonExpectedSalary
);


console.log('==============================');
console.log('EMPLOYEE AGE VALIDATION');
console.log('==============================');

const minimumEmployeeAge = 18;
const maximumEmployeeAge = 60;
const comparisonEmployeeAge = 32;

console.log('Employee Age:', comparisonEmployeeAge);

console.log('Minimum Age:', minimumEmployeeAge);

console.log('Maximum Age:', maximumEmployeeAge);

console.log(
    'Minimum Age Validation:',
    comparisonEmployeeAge >= minimumEmployeeAge
);

console.log(
    'Maximum Age Validation:',
    comparisonEmployeeAge <= maximumEmployeeAge
);


console.log('==============================');
console.log('BOUNDARY VALUE VALIDATION');
console.log('==============================');

console.log('Age 17 - Minimum Validation:', 17 >= minimumEmployeeAge);

console.log('Age 18 - Minimum Validation:', 18 >= minimumEmployeeAge);

console.log('Age 19 - Minimum Validation:', 19 >= minimumEmployeeAge);

console.log('Age 59 - Maximum Validation:', 59 <= maximumEmployeeAge);

console.log('Age 60 - Maximum Validation:', 60 <= maximumEmployeeAge);

console.log('Age 61 - Maximum Validation:', 61 <= maximumEmployeeAge);


console.log('==============================');
console.log('TEST PASS RATE VALIDATION');
console.log('==============================');

const requiredPassRate = 95;
const currentPassRate = 97;

console.log('Required Pass Rate:', requiredPassRate + '%');

console.log('Actual Pass Rate:', currentPassRate + '%');

console.log(
    'Pass Rate Requirement Met:',
    currentPassRate >= requiredPassRate
);


console.log('==============================');
console.log('RESPONSE TIME VALIDATION');
console.log('==============================');

const allowedResponseTime = 3000;
const measuredResponseTime = 2500;

console.log('Maximum Response Time:', allowedResponseTime + ' ms');

console.log('Actual Response Time:', measuredResponseTime + ' ms');

console.log(
    'Response Time Validation:',
    measuredResponseTime <= allowedResponseTime
);


console.log('==============================');
console.log('COMPARISON SPECIAL CASES');
console.log('==============================');

console.log('0 == false:', 0 == false);

console.log('0 === false:', 0 === false);

console.log("'' == 0:", '' == 0);

console.log("'' === 0:", '' === 0);

console.log('null == undefined:', null == undefined);

console.log('null === undefined:', null === undefined);

console.log('NaN === NaN:', NaN === NaN);

console.log('Number.isNaN(NaN):', Number.isNaN(NaN));


console.log('==============================');
console.log('STRING COMPARISONS');
console.log('==============================');

console.log(
    'Matching Strings:',
    'Playwright' === 'Playwright'
);

console.log(
    'Case Sensitive Comparison:',
    'Playwright' === 'playwright'
);

console.log(
    'Whitespace Comparison:',
    'John David' === 'John David '
);

console.log(
    'After Case Conversion:',
    'Playwright'.toLowerCase() === 'playwright'
);

console.log(
    'After Removing Extra Whitespace:',
    'John David' === 'John David '.trim()
);


console.log('==============================');
console.log('OBJECT AND ARRAY COMPARISONS');
console.log('==============================');

const comparisonObject1 = {
    name: 'John David'
};

const comparisonObject2 = {
    name: 'John David'
};

const comparisonObject3 = comparisonObject1;

console.log(
    'Separate Objects Equal:',
    comparisonObject1 === comparisonObject2
);

console.log(
    'Same Object Reference:',
    comparisonObject1 === comparisonObject3
);

console.log(
    'Object Properties Equal:',
    comparisonObject1.name === comparisonObject2.name
);

const comparisonArray1 = [10, 20, 30];
const comparisonArray2 = [10, 20, 30];

console.log(
    'Separate Arrays Equal:',
    comparisonArray1 === comparisonArray2
);

console.log(
    'First Array Elements Equal:',
    comparisonArray1[0] === comparisonArray2[0]
);


console.log('==============================');
console.log('Comparison Operators Exercise Completed');
console.log('==============================');




// LESSON 23.4 - Logical Operators

console.log('==============================');
console.log('Understanding LOGICAL OPERATORS');
console.log('==============================');


// Logical AND

console.log('===== LOGICAL AND (&&) =====');

console.log('true && true:', true && true);

console.log('true && false:', true && false);

console.log('false && true:', false && true);

console.log('false && false:', false && false);


// Logical OR

console.log('===== LOGICAL OR (||) =====');

console.log('true || true:', true || true);

console.log('true || false:', true || false);

console.log('false || true:', false || true);

console.log('false || false:', false || false);


// Logical NOT

console.log('===== LOGICAL NOT (!) =====');

console.log('!true:', !true);

console.log('!false:', !false);

console.log('!0:', !0);

console.log('!1:', !1);

console.log("!'':", !'');

console.log('!null:', !null);

console.log('!undefined:', !undefined);


console.log('==============================');
console.log('LOGIN VALIDATION');
console.log('==============================');

let logicalValidUsername = true;
let logicalValidPassword = true;
let logicalValidCaptcha = true;

let logicalLoginResult =
    logicalValidUsername &&
    logicalValidPassword &&
    logicalValidCaptcha;

console.log('===== VALID LOGIN =====');

console.log('Valid Username:', logicalValidUsername);
console.log('Valid Password:', logicalValidPassword);
console.log('Valid CAPTCHA:', logicalValidCaptcha);
console.log('Login Successful:', logicalLoginResult);


// Invalid password

logicalValidPassword = false;

logicalLoginResult =
    logicalValidUsername &&
    logicalValidPassword &&
    logicalValidCaptcha;

console.log('===== INVALID PASSWORD =====');

console.log('Valid Username:', logicalValidUsername);
console.log('Valid Password:', logicalValidPassword);
console.log('Valid CAPTCHA:', logicalValidCaptcha);
console.log('Login Successful:', logicalLoginResult);


// Invalid CAPTCHA

logicalValidPassword = true;
logicalValidCaptcha = false;

logicalLoginResult =
    logicalValidUsername &&
    logicalValidPassword &&
    logicalValidCaptcha;

console.log('===== INVALID CAPTCHA =====');

console.log('Valid Username:', logicalValidUsername);
console.log('Valid Password:', logicalValidPassword);
console.log('Valid CAPTCHA:', logicalValidCaptcha);
console.log('Login Successful:', logicalLoginResult);


console.log('==============================');
console.log('ROLE BASED ACCESS VALIDATION');
console.log('==============================');

let logicalIsAdmin = false;
let logicalIsHRManager = true;

let logicalAccessAllowed =
    logicalIsAdmin || logicalIsHRManager;

console.log('Is Admin:', logicalIsAdmin);
console.log('Is HR Manager:', logicalIsHRManager);
console.log('Access Allowed:', logicalAccessAllowed);


// Remove HR Manager permission

logicalIsHRManager = false;

logicalAccessAllowed =
    logicalIsAdmin || logicalIsHRManager;

console.log('===== NO REQUIRED ROLE =====');

console.log('Is Admin:', logicalIsAdmin);
console.log('Is HR Manager:', logicalIsHRManager);
console.log('Access Allowed:', logicalAccessAllowed);


console.log('==============================');
console.log('EMPLOYEE ELIGIBILITY VALIDATION');
console.log('==============================');

let logicalEmployeeAge = 32;
let logicalEmployeeActive = true;

const logicalMinimumAge = 18;
const logicalMaximumAge = 60;

let logicalEmployeeEligible =
    logicalEmployeeAge >= logicalMinimumAge &&
    logicalEmployeeAge <= logicalMaximumAge &&
    logicalEmployeeActive;

console.log('===== ELIGIBLE EMPLOYEE =====');

console.log('Employee Age:', logicalEmployeeAge);
console.log('Employee Active:', logicalEmployeeActive);
console.log('Employee Eligible:', logicalEmployeeEligible);


// Employee below minimum age

logicalEmployeeAge = 17;

logicalEmployeeEligible =
    logicalEmployeeAge >= logicalMinimumAge &&
    logicalEmployeeAge <= logicalMaximumAge &&
    logicalEmployeeActive;

console.log('===== BELOW MINIMUM AGE =====');

console.log('Employee Age:', logicalEmployeeAge);
console.log('Employee Eligible:', logicalEmployeeEligible);


// Employee above maximum age

logicalEmployeeAge = 61;

logicalEmployeeEligible =
    logicalEmployeeAge >= logicalMinimumAge &&
    logicalEmployeeAge <= logicalMaximumAge &&
    logicalEmployeeActive;

console.log('===== ABOVE MAXIMUM AGE =====');

console.log('Employee Age:', logicalEmployeeAge);
console.log('Employee Eligible:', logicalEmployeeEligible);


// Inactive employee

logicalEmployeeAge = 32;
logicalEmployeeActive = false;

logicalEmployeeEligible =
    logicalEmployeeAge >= logicalMinimumAge &&
    logicalEmployeeAge <= logicalMaximumAge &&
    logicalEmployeeActive;

console.log('===== INACTIVE EMPLOYEE =====');

console.log('Employee Age:', logicalEmployeeAge);
console.log('Employee Active:', logicalEmployeeActive);
console.log('Employee Eligible:', logicalEmployeeEligible);


console.log('==============================');
console.log('MANDATORY FIELD VALIDATION');
console.log('==============================');

let logicalEmployeeName = 'John David';
let logicalEmployeeEmail = 'john@example.com';

let logicalNamePresent =
    logicalEmployeeName.trim() !== '';

let logicalEmailPresent =
    logicalEmployeeEmail.trim() !== '';

let logicalMandatoryFieldsValid =
    logicalNamePresent && logicalEmailPresent;

console.log('Name Present:', logicalNamePresent);
console.log('Email Present:', logicalEmailPresent);
console.log('Mandatory Fields Valid:', logicalMandatoryFieldsValid);


// Clear employee email

logicalEmployeeEmail = '';

logicalEmailPresent =
    logicalEmployeeEmail.trim() !== '';

logicalMandatoryFieldsValid =
    logicalNamePresent && logicalEmailPresent;

console.log('===== MISSING EMAIL =====');

console.log('Name Present:', logicalNamePresent);
console.log('Email Present:', logicalEmailPresent);
console.log('Mandatory Fields Valid:', logicalMandatoryFieldsValid);


// NOT operator

const logicalEmailMissing = !logicalEmailPresent;

console.log('Email Missing:', logicalEmailMissing);


console.log('==============================');
console.log('TEST RELEASE CRITERIA VALIDATION');
console.log('==============================');

const logicalPassRate = 98;
const logicalRequiredPassRate = 95;

const logicalCriticalBugs = 0;
const logicalRegressionCompleted = true;

const logicalReleaseReady =
    logicalPassRate >= logicalRequiredPassRate &&
    logicalCriticalBugs === 0 &&
    logicalRegressionCompleted;

console.log('Actual Pass Rate:', logicalPassRate + '%');

console.log(
    'Required Pass Rate:',
    logicalRequiredPassRate + '%'
);

console.log('Critical Bugs:', logicalCriticalBugs);

console.log(
    'Regression Completed:',
    logicalRegressionCompleted
);

console.log('Release Ready:', logicalReleaseReady);


console.log('==============================');
console.log('COMBINING AND, OR AND NOT');
console.log('==============================');

const logicalUserAdmin = false;
const logicalUserHR = true;
let logicalAccountLocked = false;

let logicalFinalAccess =
    (logicalUserAdmin || logicalUserHR) &&
    !logicalAccountLocked;

console.log('Is Admin:', logicalUserAdmin);
console.log('Is HR Manager:', logicalUserHR);
console.log('Account Locked:', logicalAccountLocked);
console.log('Final Access:', logicalFinalAccess);


// Lock the account

logicalAccountLocked = true;

logicalFinalAccess =
    (logicalUserAdmin || logicalUserHR) &&
    !logicalAccountLocked;

console.log('===== LOCKED ACCOUNT =====');

console.log('Account Locked:', logicalAccountLocked);
console.log('Final Access:', logicalFinalAccess);


console.log('==============================');
console.log('TRUTHY AND FALSY OPERANDS');
console.log('==============================');

console.log(
    "true && 'Passed':",
    true && 'Passed'
);

console.log(
    "false && 'Passed':",
    false && 'Passed'
);

console.log(
    "'' || 'Default':",
    '' || 'Default'
);

console.log(
    "'John' || 'Default':",
    'John' || 'Default'
);

console.log('0 || 100:', 0 || 100);

console.log(
    "null || 'Unknown':",
    null || 'Unknown'
);


console.log('==============================');
console.log('SHORT CIRCUIT EVALUATION');
console.log('==============================');

let logicalEvaluationCount = 0;


// AND: second expression is skipped

const logicalAndSkipped =
    false && (logicalEvaluationCount += 1);

console.log('AND Result:', logicalAndSkipped);

console.log(
    'Evaluation Count After AND:',
    logicalEvaluationCount
);


// OR: second expression is skipped

const logicalOrSkipped =
    true || (logicalEvaluationCount += 1);

console.log('OR Result:', logicalOrSkipped);

console.log(
    'Evaluation Count After OR:',
    logicalEvaluationCount
);


// AND: second expression is evaluated

const logicalAndEvaluated =
    true && (logicalEvaluationCount += 1);

console.log('Evaluated AND Result:', logicalAndEvaluated);

console.log('Final Evaluation Count:', logicalEvaluationCount);


console.log('==============================');
console.log('Logical Operators Exercise Completed');
console.log('==============================');



// LESSON 23.4 - Logical Operators

console.log('==============================');
console.log('Understanding LOGICAL OPERATORS');
console.log('==============================');


// Logical AND

console.log('===== LOGICAL AND (&&) =====');

console.log('true && true:', true && true);

console.log('true && false:', true && false);

console.log('false && true:', false && true);

console.log('false && false:', false && false);


// Logical OR

console.log('===== LOGICAL OR (||) =====');

console.log('true || true:', true || true);

console.log('true || false:', true || false);

console.log('false || true:', false || true);

console.log('false || false:', false || false);


// Logical NOT

console.log('===== LOGICAL NOT (!) =====');

console.log('!true:', !true);

console.log('!false:', !false);

console.log('!0:', !0);

console.log('!1:', !1);

console.log("!'':", !'');

console.log('!null:', !null);

console.log('!undefined:', !undefined);


console.log('==============================');
console.log('LOGIN VALIDATION');
console.log('==============================');


// LESSON 23.5 - Increment and Decrement Operators

{

    console.log('==============================');
    console.log('INCREMENT AND DECREMENT OPERATORS');
    console.log('==============================');


    // Basic increment

    let incrementValue = 10;

    console.log('Initial Value:', incrementValue);

    incrementValue++;

    console.log('After First Increment:', incrementValue);

    incrementValue++;

    console.log('After Second Increment:', incrementValue);


    // Basic decrement

    let decrementValue = 10;

    console.log('Initial Decrement Value:', decrementValue);

    decrementValue--;

    console.log('After First Decrement:', decrementValue);

    decrementValue--;

    console.log('After Second Decrement:', decrementValue);


    console.log('==============================');
    console.log('POSTFIX INCREMENT');
    console.log('==============================');

    let postfixIncrement = 10;

    const postfixIncrementResult = postfixIncrement++;

    console.log('Returned Value:', postfixIncrementResult);

    console.log('Updated Value:', postfixIncrement);


    console.log('==============================');
    console.log('PREFIX INCREMENT');
    console.log('==============================');

    let prefixIncrement = 10;

    const prefixIncrementResult = ++prefixIncrement;

    console.log('Returned Value:', prefixIncrementResult);

    console.log('Updated Value:', prefixIncrement);


    console.log('==============================');
    console.log('POSTFIX DECREMENT');
    console.log('==============================');

    let postfixDecrement = 10;

    const postfixDecrementResult = postfixDecrement--;

    console.log('Returned Value:', postfixDecrementResult);

    console.log('Updated Value:', postfixDecrement);


    console.log('==============================');
    console.log('PREFIX DECREMENT');
    console.log('==============================');

    let prefixDecrement = 10;

    const prefixDecrementResult = --prefixDecrement;

    console.log('Returned Value:', prefixDecrementResult);

    console.log('Updated Value:', prefixDecrement);


    console.log('==============================');
    console.log('TEST EXECUTION COUNTERS');
    console.log('==============================');

    const totalTests = 8;

    let passedTests = 6;
    let failedTests = 2;

    console.log('Total Tests:', totalTests);
    console.log('Initial Passed Tests:', passedTests);
    console.log('Initial Failed Tests:', failedTests);

    console.log(
        'Initial Pass Percentage:',
        (passedTests / totalTests) * 100 + '%'
    );


    // First successful retest

    passedTests++;
    failedTests--;

    console.log('===== AFTER FIRST RETEST =====');

    console.log('Passed Tests:', passedTests);
    console.log('Failed Tests:', failedTests);

    console.log(
        'Updated Pass Percentage:',
        (passedTests / totalTests) * 100 + '%'
    );


    // Second successful retest

    passedTests++;
    failedTests--;

    console.log('===== AFTER SECOND RETEST =====');

    console.log('Passed Tests:', passedTests);
    console.log('Failed Tests:', failedTests);

    console.log(
        'Final Pass Percentage:',
        (passedTests / totalTests) * 100 + '%'
    );

    console.log(
        'Test Count Validation:',
        passedTests + failedTests === totalTests
    );


    console.log('==============================');
    console.log('LOGIN RETRY COUNTER');
    console.log('==============================');

    let loginAttempts = 0;

    const maximumAttempts = 3;

    console.log('Initial Attempts:', loginAttempts);

    loginAttempts++;

    console.log('First Attempt:', loginAttempts);

    console.log(
        'Remaining Attempts:',
        maximumAttempts - loginAttempts
    );

    loginAttempts++;

    console.log('Second Attempt:', loginAttempts);

    console.log(
        'Remaining Attempts:',
        maximumAttempts - loginAttempts
    );

    loginAttempts++;

    console.log('Third Attempt:', loginAttempts);

    console.log(
        'Remaining Attempts:',
        maximumAttempts - loginAttempts
    );

    const retryAllowed = loginAttempts < maximumAttempts;

    console.log('Further Retry Allowed:', retryAllowed);


    console.log('==============================');
    console.log('PAGINATION COUNTER');
    console.log('==============================');

    let currentPage = 1;

    console.log('Initial Page:', currentPage);

    currentPage++;

    console.log('After Next Page:', currentPage);

    currentPage++;

    console.log('After Next Page:', currentPage);

    currentPage--;

    console.log('After Previous Page:', currentPage);


    console.log('==============================');
    console.log('ARRAY INDEX NAVIGATION');
    console.log('==============================');

    const departments = [
        'Human Resources',
        'Quality Assurance',
        'Development',
        'Finance'
    ];

    let departmentIndex = 0;

    console.log('Initial Index:', departmentIndex);

    console.log('Initial Department:', departments[departmentIndex]);

    departmentIndex++;

    console.log('Updated Index:', departmentIndex);

    console.log('Selected Department:', departments[departmentIndex]);

    departmentIndex++;

    console.log('Updated Index:', departmentIndex);

    console.log('Selected Department:', departments[departmentIndex]);

    departmentIndex--;

    console.log('Previous Index:', departmentIndex);

    console.log('Selected Department:', departments[departmentIndex]);


    console.log('==============================');
    console.log('INCREMENT AND TYPE CONVERSION');
    console.log('==============================');

    let numericString = '10';

    console.log('Original Value:', numericString);

    console.log('Original Type:', typeof numericString);

    numericString++;

    console.log('Updated Value:', numericString);

    console.log('Updated Type:', typeof numericString);


    console.log('==============================');
    console.log('ZERO AND NEGATIVE VALUES');
    console.log('==============================');

    let zeroCounter = 0;

    zeroCounter--;

    console.log('After Decrement:', zeroCounter);

    zeroCounter++;

    console.log('After Increment:', zeroCounter);


    console.log('==============================');
    console.log('Increment and Decrement Exercise Completed');
    console.log('==============================');

}


const validUsername = true;
const validPassword = true;
const validCaptcha = false;

const loginStatus =
    validUsername && validPassword && validCaptcha
        ? 'Login Successful'
        : 'Login Failed';

console.log(loginStatus);


// LESSON 23.6 - Ternary Operator

{

    console.log('==============================');
    console.log('UNDERSTANDING TERNARY OPERATOR');
    console.log('==============================');

    const score = 75;
    const minimumScore = 50;

    const result =
        score >= minimumScore ? 'Passed' : 'Failed';

    console.log('Actual Score:', score);
    console.log('Minimum Score:', minimumScore);
    console.log('Test Result:', result);
    console.log('Result Data Type:', typeof result);


    console.log('==============================');
    console.log('EXPECTED VS ACTUAL VALIDATION');
    console.log('==============================');

    const expectedSalary = 50000;
    let actualSalary = 50000;

    let salaryStatus =
        actualSalary === expectedSalary ? 'PASS' : 'FAIL';

    console.log('Expected Salary:', expectedSalary);
    console.log('Actual Salary:', actualSalary);
    console.log('Validation Status:', salaryStatus);


    // Change actual salary

    actualSalary = 55000;

    salaryStatus =
        actualSalary === expectedSalary ? 'PASS' : 'FAIL';

    console.log('===== SALARY MISMATCH =====');

    console.log('Expected Salary:', expectedSalary);
    console.log('Actual Salary:', actualSalary);
    console.log('Validation Status:', salaryStatus);


    console.log('==============================');
    console.log('LOGIN STATUS VALIDATION');
    console.log('==============================');

    let validUsername = true;
    let validPassword = true;
    let validCaptcha = true;

    let loginStatus =
        validUsername && validPassword && validCaptcha
            ? 'Login Successful'
            : 'Login Failed';

    console.log('===== VALID CREDENTIALS =====');

    console.log('Valid Username:', validUsername);
    console.log('Valid Password:', validPassword);
    console.log('Valid CAPTCHA:', validCaptcha);
    console.log('Login Status:', loginStatus);


    // Invalid CAPTCHA

    validCaptcha = false;

    loginStatus =
        validUsername && validPassword && validCaptcha
            ? 'Login Successful'
            : 'Login Failed';

    console.log('===== INVALID CAPTCHA =====');

    console.log('Valid CAPTCHA:', validCaptcha);
    console.log('Login Status:', loginStatus);


    console.log('==============================');
    console.log('EMPLOYEE ELIGIBILITY VALIDATION');
    console.log('==============================');

    let employeeAge = 32;
    let employeeActive = true;

    let eligibilityStatus =
        employeeAge >= 18 &&
        employeeAge <= 60 &&
        employeeActive
            ? 'Eligible'
            : 'Not Eligible';

    console.log('Employee Age:', employeeAge);
    console.log('Employee Active:', employeeActive);
    console.log('Eligibility Status:', eligibilityStatus);


    // Employee below minimum age

    employeeAge = 17;

    eligibilityStatus =
        employeeAge >= 18 &&
        employeeAge <= 60 &&
        employeeActive
            ? 'Eligible'
            : 'Not Eligible';

    console.log('===== UNDERAGE EMPLOYEE =====');

    console.log('Employee Age:', employeeAge);
    console.log('Eligibility Status:', eligibilityStatus);


    console.log('==============================');
    console.log('MANDATORY FIELD VALIDATION');
    console.log('==============================');

    let employeeEmail = 'john@example.com';

    let emailStatus =
        employeeEmail.trim() !== ''
            ? 'Valid'
            : 'Email is required';

    console.log('Employee Email:', employeeEmail);
    console.log('Email Status:', emailStatus);


    // Empty email

    employeeEmail = '';

    emailStatus =
        employeeEmail.trim() !== ''
            ? 'Valid'
            : 'Email is required';

    console.log('===== EMPTY EMAIL =====');

    console.log('Employee Email:', JSON.stringify(employeeEmail));
    console.log('Email Status:', emailStatus);


    console.log('==============================');
    console.log('RESPONSE TIME VALIDATION');
    console.log('==============================');

    const maximumResponseTime = 3000;
    let actualResponseTime = 2500;

    let performanceStatus =
        actualResponseTime <= maximumResponseTime
            ? 'PASS'
            : 'FAIL';

    console.log('Maximum Response Time:', maximumResponseTime);
    console.log('Actual Response Time:', actualResponseTime);
    console.log('Performance Status:', performanceStatus);


    actualResponseTime = 3500;

    performanceStatus =
        actualResponseTime <= maximumResponseTime
            ? 'PASS'
            : 'FAIL';

    console.log('===== RESPONSE TIME EXCEEDED =====');

    console.log('Actual Response Time:', actualResponseTime);
    console.log('Performance Status:', performanceStatus);


    console.log('==============================');
    console.log('LOGIN RETRY STATUS');
    console.log('==============================');

    let loginAttempts = 2;

    const maximumAttempts = 3;

    let retryStatus =
        loginAttempts < maximumAttempts
            ? 'Retry Allowed'
            : 'Retry Limit Reached';

    console.log('Login Attempts:', loginAttempts);
    console.log('Maximum Attempts:', maximumAttempts);
    console.log('Retry Status:', retryStatus);


    // Increment login attempts

    loginAttempts++;

    retryStatus =
        loginAttempts < maximumAttempts
            ? 'Retry Allowed'
            : 'Retry Limit Reached';

    console.log('===== MAXIMUM ATTEMPTS REACHED =====');

    console.log('Login Attempts:', loginAttempts);
    console.log('Retry Status:', retryStatus);


    console.log('==============================');
    console.log('TERNARY WITH NUMERIC VALUES');
    console.log('==============================');

    const cartTotal = 1500;

    const discountPercentage =
        cartTotal >= 1000 ? 10 : 0;

    const discountAmount =
        cartTotal * discountPercentage / 100;

    const finalAmount = cartTotal - discountAmount;

    console.log('Cart Total:', cartTotal);
    console.log('Discount Percentage:', discountPercentage + '%');
    console.log('Discount Amount:', discountAmount);
    console.log('Final Amount:', finalAmount);
    console.log('Discount Data Type:', typeof discountPercentage);


    console.log('==============================');
    console.log('NESTED TERNARY OPERATOR');
    console.log('==============================');

    let passPercentage = 98;

    let releaseStatus =
        passPercentage >= 95
            ? 'Ready'
            : passPercentage >= 80
                ? 'Needs Improvement'
                : 'Not Ready';

    console.log('Pass Percentage:', passPercentage + '%');
    console.log('Release Status:', releaseStatus);


    passPercentage = 85;

    releaseStatus =
        passPercentage >= 95
            ? 'Ready'
            : passPercentage >= 80
                ? 'Needs Improvement'
                : 'Not Ready';

    console.log('Pass Percentage:', passPercentage + '%');
    console.log('Release Status:', releaseStatus);


    passPercentage = 65;

    releaseStatus =
        passPercentage >= 95
            ? 'Ready'
            : passPercentage >= 80
                ? 'Needs Improvement'
                : 'Not Ready';

    console.log('Pass Percentage:', passPercentage + '%');
    console.log('Release Status:', releaseStatus);


    console.log('==============================');
    console.log('TERNARY WITH TRUTHY AND FALSY VALUES');
    console.log('==============================');

    console.log('Empty String:', '' ? 'Present' : 'Missing');

    console.log('Non-empty String:', 'John' ? 'Present' : 'Missing');

    console.log('Zero:', 0 ? 'Truthy' : 'Falsy');

    console.log('Null:', null ? 'Truthy' : 'Falsy');

    console.log('Undefined:', undefined ? 'Truthy' : 'Falsy');

    console.log('String False:', 'false' ? 'Truthy' : 'Falsy');


    console.log('==============================');
    console.log('TERNARY BRANCH EVALUATION');
    console.log('==============================');

    let trueBranchCount = 0;
    let falseBranchCount = 0;

    const selectedResult =
        true ? ++trueBranchCount : ++falseBranchCount;

    console.log('Selected Result:', selectedResult);
    console.log('True Branch Count:', trueBranchCount);
    console.log('False Branch Count:', falseBranchCount);


    console.log('==============================');
    console.log('Ternary Operator Exercise Completed');
    console.log('==============================');

}



// LESSON 23.7 - Nullish Coalescing Operator

{

    console.log('==============================');
    console.log('NULLISH COALESCING OPERATOR');
    console.log('==============================');

    const nullValue = null;
    const undefinedValue = undefined;
    const existingValue = 'Playwright';

    console.log(
        'Null Value:',
        nullValue ?? 'Default'
    );

    console.log(
        'Undefined Value:',
        undefinedValue ?? 'Default'
    );

    console.log(
        'Existing Value:',
        existingValue ?? 'Default'
    );


    console.log('==============================');
    console.log('LOGICAL OR VS NULLISH COALESCING');
    console.log('==============================');

    console.log('Null Using OR:', null || 'Default');

    console.log('Null Using Nullish:', null ?? 'Default');

    console.log('Undefined Using OR:', undefined || 'Default');

    console.log(
        'Undefined Using Nullish:',
        undefined ?? 'Default'
    );

    console.log('Zero Using OR:', 0 || 100);

    console.log('Zero Using Nullish:', 0 ?? 100);

    console.log('False Using OR:', false || true);

    console.log('False Using Nullish:', false ?? true);

    console.log('Empty String Using OR:', '' || 'Default');

    console.log(
        'Empty String Using Nullish:',
        JSON.stringify('' ?? 'Default')
    );

    console.log('NaN Using OR:', NaN || 100);

    console.log('NaN Using Nullish:', NaN ?? 100);


    console.log('==============================');
    console.log('EMPLOYEE OPTIONAL DETAILS');
    console.log('==============================');

    const employee = {
        id: '00027',
        name: 'Robert James',
        email: 'robert@example.com',
        phoneNumber: null,
        department: undefined,
        isActive: false,
        remainingLeaves: 0
    };

    const employeePhone =
        employee.phoneNumber ?? 'Not Provided';

    const employeeDepartment =
        employee.department ?? 'Unassigned';

    const employeeActive =
        employee.isActive ?? true;

    const employeeLeaves =
        employee.remainingLeaves ?? 12;

    const employeeAddress =
        employee.address ?? 'Not Available';

    console.log('Employee ID:', employee.id);
    console.log('Employee Name:', employee.name);
    console.log('Employee Email:', employee.email);
    console.log('Phone Number:', employeePhone);
    console.log('Department:', employeeDepartment);
    console.log('Active Employee:', employeeActive);
    console.log('Remaining Leaves:', employeeLeaves);
    console.log('Address:', employeeAddress);


    console.log('==============================');
    console.log('LEAVE BALANCE VALIDATION');
    console.log('==============================');

    const actualLeaveBalance = 0;
    const defaultLeaveBalance = 12;

    const incorrectLeaveBalance =
        actualLeaveBalance || defaultLeaveBalance;

    const correctLeaveBalance =
        actualLeaveBalance ?? defaultLeaveBalance;

    console.log('Actual Leave Balance:', actualLeaveBalance);

    console.log('Using OR:', incorrectLeaveBalance);

    console.log('Using Nullish:', correctLeaveBalance);

    console.log(
        'Original Value Preserved:',
        correctLeaveBalance === actualLeaveBalance
    );


    console.log('==============================');
    console.log('AUTOMATION CONFIGURATION');
    console.log('==============================');

    const automationConfig = {
        retries: 0,
        timeout: undefined,
        headless: false,
        browser: null,
        workers: 1,
        baseURL: ''
    };

    const finalConfig = {
        retries: automationConfig.retries ?? 2,
        timeout: automationConfig.timeout ?? 30000,
        headless: automationConfig.headless ?? true,
        browser: automationConfig.browser ?? 'chromium',
        workers: automationConfig.workers ?? 2,
        baseURL: automationConfig.baseURL ?? 'https://example.com'
    };

    console.log('Retries:', finalConfig.retries);
    console.log('Timeout:', finalConfig.timeout);
    console.log('Headless:', finalConfig.headless);
    console.log('Browser:', finalConfig.browser);
    console.log('Workers:', finalConfig.workers);

    console.log(
        'Base URL:',
        JSON.stringify(finalConfig.baseURL)
    );

    console.log(
        'Retries Preserved:',
        finalConfig.retries === 0
    );

    console.log(
        'Headless Preserved:',
        finalConfig.headless === false
    );


    console.log('==============================');
    console.log('TEST EXECUTION DEFAULT VALUES');
    console.log('==============================');

    const testExecution = {
        totalTests: 10,
        passedTests: 10,
        failedTests: 0,
        skippedTests: undefined,
        blockedTests: null
    };

    const failedTests =
        testExecution.failedTests ?? 0;

    const skippedTests =
        testExecution.skippedTests ?? 0;

    const blockedTests =
        testExecution.blockedTests ?? 0;

    console.log('Total Tests:', testExecution.totalTests);

    console.log('Passed Tests:', testExecution.passedTests);

    console.log('Failed Tests:', failedTests);

    console.log('Skipped Tests:', skippedTests);

    console.log('Blocked Tests:', blockedTests);

    const testCountValid =
        testExecution.passedTests +
        failedTests +
        skippedTests +
        blockedTests === testExecution.totalTests;

    console.log('Test Count Validation:', testCountValid);


    console.log('==============================');
    console.log('CHAINED NULLISH COALESCING');
    console.log('==============================');

    const primaryEmail = null;
    const secondaryEmail = undefined;
    const backupEmail = 'backup@example.com';

    const selectedEmail =
        primaryEmail ??
        secondaryEmail ??
        backupEmail ??
        'No Email Available';

    console.log('Primary Email:', primaryEmail);
    console.log('Secondary Email:', secondaryEmail);
    console.log('Backup Email:', backupEmail);
    console.log('Selected Email:', selectedEmail);


    console.log('==============================');
    console.log('NULLISH COALESCING ASSIGNMENT');
    console.log('==============================');

    let assignedDepartment = null;

    assignedDepartment ??= 'Human Resources';

    console.log('Assigned Department:', assignedDepartment);


    let assignedTimeout;

    assignedTimeout ??= 30000;

    console.log('Assigned Timeout:', assignedTimeout);


    let assignedRetries = 0;

    assignedRetries ??= 2;

    console.log('Assigned Retries:', assignedRetries);


    let assignedActiveStatus = false;

    assignedActiveStatus ??= true;

    console.log('Assigned Active Status:', assignedActiveStatus);


    let assignedComment = '';

    assignedComment ??= 'No Comments';

    console.log(
        'Assigned Comment:',
        JSON.stringify(assignedComment)
    );


    console.log('==============================');
    console.log('NULLISH SHORT CIRCUIT EVALUATION');
    console.log('==============================');

    let fallbackEvaluationCount = 0;

    const preservedValue =
        0 ?? (++fallbackEvaluationCount);

    console.log('Preserved Value:', preservedValue);

    console.log(
        'Fallback Count After Zero:',
        fallbackEvaluationCount
    );


    const defaultedValue =
        null ?? (++fallbackEvaluationCount);

    console.log('Defaulted Value:', defaultedValue);

    console.log(
        'Fallback Count After Null:',
        fallbackEvaluationCount
    );


    console.log('==============================');
    console.log('FINAL DATA TYPE VALIDATION');
    console.log('==============================');

    console.log('Employee Phone Type:', typeof employeePhone);

    console.log('Employee Active Type:', typeof employeeActive);

    console.log('Leave Balance Type:', typeof employeeLeaves);

    console.log('Timeout Type:', typeof finalConfig.timeout);

    console.log('Headless Type:', typeof finalConfig.headless);


    console.log('==============================');
    console.log('Nullish Coalescing Exercise Completed');
    console.log('==============================');

}




// LESSON 23.8 - Optional Chaining Operator

{

    console.log('==============================');
    console.log('UNDERSTANDING OPTIONAL CHAINING');
    console.log('==============================');

    const employee = {
        id: '00027',
        name: 'Robert James',
        department: {
            name: 'Development',
            code: 'DEV'
        }
    };

    console.log('Employee ID:', employee?.id);

    console.log('Employee Name:', employee?.name);

    console.log('Department Name:', employee?.department?.name);

    console.log('Department Code:', employee?.department?.code);

    console.log('Missing Property:', employee?.phoneNumber);


    console.log('==============================');
    console.log('MISSING NESTED PROPERTIES');
    console.log('==============================');

    const incompleteEmployee = {
        id: '00028',
        name: 'John David'
    };

    console.log(
        'Employee Name:',
        incompleteEmployee?.name
    );

    console.log(
        'Department Name:',
        incompleteEmployee?.department?.name
    );

    console.log(
        'Manager Name:',
        incompleteEmployee?.department?.manager?.name
    );

    console.log(
        'Employee City:',
        incompleteEmployee?.address?.city
    );


    console.log('==============================');
    console.log('NULL AND UNDEFINED OBJECTS');
    console.log('==============================');

    const nullEmployee = null;

    let undefinedEmployee;

    console.log(
        'Null Employee Name:',
        nullEmployee?.name
    );

    console.log(
        'Undefined Employee Name:',
        undefinedEmployee?.name
    );

    console.log(
        'Null Employee Department:',
        nullEmployee?.department?.name
    );


    console.log('==============================');
    console.log('OPTIONAL CHAINING WITH DEFAULT VALUES');
    console.log('==============================');

    const employeeDetails = {
        name: 'John David',
        department: null,
        isActive: false,
        remainingLeaves: 0,
        comments: ''
    };

    const departmentName =
        employeeDetails?.department?.name ?? 'Unassigned';

    const managerName =
        employeeDetails?.department?.manager?.name ?? 'Not Assigned';

    const phoneNumber =
        employeeDetails?.contact?.phone ?? 'Not Provided';

    const activeStatus =
        employeeDetails?.isActive ?? true;

    const leaveBalance =
        employeeDetails?.remainingLeaves ?? 12;

    const employeeComments =
        employeeDetails?.comments ?? 'No Comments';

    console.log('Department:', departmentName);
    console.log('Manager:', managerName);
    console.log('Phone Number:', phoneNumber);
    console.log('Active Status:', activeStatus);
    console.log('Leave Balance:', leaveBalance);

    console.log(
        'Comments:',
        JSON.stringify(employeeComments)
    );


    console.log('==============================');
    console.log('OPTIONAL CHAINING WITH ARRAYS');
    console.log('==============================');

    const departments = [
        {
            name: 'Human Resources',
            code: 'HR'
        },
        {
            name: 'Quality Assurance',
            code: 'QA'
        },
        {
            name: 'Development',
            code: 'DEV'
        }
    ];

    console.log(
        'First Department:',
        departments?.[0]?.name
    );

    console.log(
        'Second Department:',
        departments?.[1]?.name
    );

    console.log(
        'Third Department Code:',
        departments?.[2]?.code
    );

    console.log(
        'Missing Array Element:',
        departments?.[5]?.name
    );

    console.log(
        'Missing Element Default:',
        departments?.[5]?.name ?? 'Department Not Found'
    );

    const emptyDepartments = [];

    console.log(
        'Empty Array First Element:',
        emptyDepartments?.[0]?.name
    );

    const missingDepartments = null;

    console.log(
        'Null Array First Element:',
        missingDepartments?.[0]?.name
    );


    console.log('==============================');
    console.log('OPTIONAL CHAINING WITH BRACKET NOTATION');
    console.log('==============================');

    const employeeProperty = 'name';

    console.log(
        'Dynamic Property Value:',
        employee?.[employeeProperty]
    );

    console.log(
        'Department Code:',
        employee?.['department']?.['code']
    );

    const missingProperty = 'salary';

    console.log(
        'Missing Dynamic Property:',
        employee?.[missingProperty]
    );


    console.log('==============================');
    console.log('SIMULATED SUCCESSFUL API RESPONSE');
    console.log('==============================');

    const successResponse = {
        status: 200,
        success: true,
        data: {
            employee: {
                id: '00027',
                name: 'Robert James',
                department: {
                    name: 'Development'
                },
                salary: 75000
            }
        }
    };

    console.log(
        'Response Status:',
        successResponse?.status
    );

    console.log(
        'Response Success:',
        successResponse?.success
    );

    console.log(
        'Employee ID:',
        successResponse?.data?.employee?.id
    );

    console.log(
        'Employee Name:',
        successResponse?.data?.employee?.name
    );

    console.log(
        'Department:',
        successResponse?.data?.employee?.department?.name
    );

    console.log(
        'Employee Salary:',
        successResponse?.data?.employee?.salary
    );


    console.log('==============================');
    console.log('SIMULATED FAILED API RESPONSE');
    console.log('==============================');

    const failedResponse = {
        status: 404,
        success: false,
        data: null,
        error: {
            message: 'Employee Not Found'
        }
    };

    console.log(
        'Response Status:',
        failedResponse?.status
    );

    console.log(
        'Response Success:',
        failedResponse?.success
    );

    console.log(
        'Employee Name:',
        failedResponse?.data?.employee?.name ?? 'Not Available'
    );

    console.log(
        'Error Message:',
        failedResponse?.error?.message ?? 'Unknown Error'
    );


    console.log('==============================');
    console.log('AUTOMATION CONFIGURATION');
    console.log('==============================');

    const automationConfig = {
        browser: {
            name: 'chromium',
            headless: false
        },
        execution: {
            retries: 0
        }
    };

    const browserName =
        automationConfig?.browser?.name ?? 'chromium';

    const browserHeadless =
        automationConfig?.browser?.headless ?? true;

    const executionRetries =
        automationConfig?.execution?.retries ?? 2;

    const executionTimeout =
        automationConfig?.execution?.timeout ?? 30000;

    const screenshotMode =
        automationConfig?.reporting?.screenshot ?? 'only-on-failure';

    console.log('Browser Name:', browserName);
    console.log('Headless:', browserHeadless);
    console.log('Retries:', executionRetries);
    console.log('Timeout:', executionTimeout);
    console.log('Screenshot Mode:', screenshotMode);


    console.log('==============================');
    console.log('OPTIONAL FUNCTION CALLS');
    console.log('==============================');

    const testLogger = {

        info: function(message) {
            return 'INFO: ' + message;
        }

    };

    const infoMessage =
        testLogger?.info?.('Test execution started');

    const debugMessage =
        testLogger?.debug?.('Debug information');

    console.log('Info Message:', infoMessage);

    console.log('Missing Debug Method:', debugMessage);

    console.log(
        'Default Debug Message:',
        debugMessage ?? 'Debug Method Not Available'
    );


    console.log('==============================');
    console.log('OPTIONAL CHAINING SHORT CIRCUIT');
    console.log('==============================');

    let accessCount = 0;

    const missingData = null;

    const skippedAccess =
        missingData?.[accessCount++];

    console.log('Skipped Access Result:', skippedAccess);

    console.log(
        'Access Count After Null:',
        accessCount
    );

    const existingData = ['First Item', 'Second Item'];

    const successfulAccess =
        existingData?.[accessCount++];

    console.log('Successful Access:', successfulAccess);

    console.log(
        'Access Count After Existing Array:',
        accessCount
    );


    console.log('==============================');
    console.log('FINAL DATA TYPE VALIDATION');
    console.log('==============================');

    console.log('Department Type:', typeof departmentName);

    console.log('Active Status Type:', typeof activeStatus);

    console.log('Leave Balance Type:', typeof leaveBalance);

    console.log('Timeout Type:', typeof executionTimeout);

    console.log(
        'Missing Property Type:',
        typeof incompleteEmployee?.department?.name
    );


    console.log('==============================');
    console.log('Optional Chaining Exercise Completed');
    console.log('==============================');

}



// LESSON 23.9 - Operator Precedence

{

    console.log('==============================');
    console.log('ARITHMETIC OPERATOR PRECEDENCE');
    console.log('==============================');

    console.log('10 + 5 * 2:', 10 + 5 * 2);

    console.log('(10 + 5) * 2:', (10 + 5) * 2);

    console.log('20 - 4 * 3:', 20 - 4 * 3);

    console.log('(20 - 4) * 3:', (20 - 4) * 3);

    console.log('100 / 10 + 5:', 100 / 10 + 5);

    console.log('100 / (10 + 5):', 100 / (10 + 5));

    console.log('2 + 3 ** 2:', 2 + 3 ** 2);

    console.log('(2 + 3) ** 2:', (2 + 3) ** 2);


    console.log('==============================');
    console.log('OPERATOR ASSOCIATIVITY');
    console.log('==============================');

    console.log('20 - 5 - 3:', 20 - 5 - 3);

    console.log('20 - (5 - 3):', 20 - (5 - 3));

    console.log('100 / 10 / 2:', 100 / 10 / 2);

    console.log('100 / (10 / 2):', 100 / (10 / 2));

    console.log('2 ** 3 ** 2:', 2 ** 3 ** 2);

    console.log('(2 ** 3) ** 2:', (2 ** 3) ** 2);


    console.log('==============================');
    console.log('ARITHMETIC AND COMPARISON');
    console.log('==============================');

    const expectedSalary = 50000;

    const basicSalary = 40000;
    const allowances = 15000;
    const deductions = 5000;

    const salaryMatched =
        basicSalary + allowances - deductions === expectedSalary;

    console.log('Expected Salary:', expectedSalary);

    console.log(
        'Calculated Salary:',
        basicSalary + allowances - deductions
    );

    console.log('Salary Matched:', salaryMatched);

    console.log('10 + 5 > 12:', 10 + 5 > 12);

    console.log('10 * 2 === 20:', 10 * 2 === 20);


    console.log('==============================');
    console.log('LOGICAL OPERATOR PRECEDENCE');
    console.log('==============================');

    console.log(
        'true || false && false:',
        true || false && false
    );

    console.log(
        '(true || false) && false:',
        (true || false) && false
    );

    console.log(
        '!true || true:',
        !true || true
    );

    console.log(
        '!(true || true):',
        !(true || true)
    );

    console.log(
        'false && true || true:',
        false && true || true
    );

    console.log(
        'false && (true || true):',
        false && (true || true)
    );


    console.log('==============================');
    console.log('ROLE BASED ACCESS VALIDATION');
    console.log('==============================');

    const isAdmin = true;
    const isHRManager = false;
    let isLocked = true;

    const incorrectAccess =
        isAdmin || isHRManager && !isLocked;

    let correctAccess =
        (isAdmin || isHRManager) && !isLocked;

    console.log('Is Admin:', isAdmin);
    console.log('Is HR Manager:', isHRManager);
    console.log('Account Locked:', isLocked);

    console.log('Without Grouping:', incorrectAccess);

    console.log('With Correct Grouping:', correctAccess);

    console.log(
        'Precedence Issue Detected:',
        incorrectAccess !== correctAccess
    );


    // Unlock account

    isLocked = false;

    correctAccess =
        (isAdmin || isHRManager) && !isLocked;

    console.log('===== ACCOUNT UNLOCKED =====');

    console.log('Account Locked:', isLocked);

    console.log('Access Allowed:', correctAccess);


    console.log('==============================');
    console.log('EMPLOYEE ELIGIBILITY VALIDATION');
    console.log('==============================');

    const employeeAge = 32;
    const isActive = true;

    const employeeEligible =
        employeeAge >= 18 &&
        employeeAge <= 60 &&
        isActive === true;

    console.log('Employee Age:', employeeAge);

    console.log('Employee Active:', isActive);

    console.log('Employee Eligible:', employeeEligible);


    console.log('==============================');
    console.log('PAYROLL CALCULATION');
    console.log('==============================');

    const monthlySalary = 50000;
    const bonusPercentage = 10;
    const salaryDeduction = 2000;

    const bonusAmount =
        monthlySalary * bonusPercentage / 100;

    const finalSalary =
        monthlySalary + bonusAmount - salaryDeduction;

    console.log('Monthly Salary:', monthlySalary);

    console.log('Bonus Percentage:', bonusPercentage + '%');

    console.log('Bonus Amount:', bonusAmount);

    console.log('Salary Deduction:', salaryDeduction);

    console.log('Final Salary:', finalSalary);


    console.log('==============================');
    console.log('ECOMMERCE PRICE VALIDATION');
    console.log('==============================');

    const productPrice = 500;
    const quantity = 3;
    const discountRate = 10;
    const deliveryCharge = 50;

    const subtotal = productPrice * quantity;

    const finalPrice =
        subtotal -
        (subtotal * discountRate / 100) +
        deliveryCharge;

    console.log('Product Price:', productPrice);
    console.log('Quantity:', quantity);
    console.log('Subtotal:', subtotal);
    console.log('Discount Rate:', discountRate + '%');
    console.log('Delivery Charge:', deliveryCharge);
    console.log('Final Price:', finalPrice);

    console.log(
        'Price Validation:',
        finalPrice === 1400
    );


    console.log('==============================');
    console.log('TERNARY AND ARITHMETIC PRECEDENCE');
    console.log('==============================');

    const cartTotal = 1500;

    const discount =
        cartTotal >= 1000 ? 10 : 0;

    const correctAmount =
        cartTotal * (100 - discount) / 100;

    console.log('Cart Total:', cartTotal);

    console.log('Discount:', discount + '%');

    console.log('Final Amount:', correctAmount);

    console.log(
        'Without Parentheses:',
        true ? 10 : 20 + 5
    );

    console.log(
        'With Parentheses:',
        (true ? 10 : 20) + 5
    );


    console.log('==============================');
    console.log('OPTIONAL CHAINING AND NULLISH');
    console.log('==============================');

    const automationConfig = {
        execution: {
            retries: 0
        },
        browser: {
            headless: false
        }
    };

    const retries =
        automationConfig?.execution?.retries ?? 2;

    const headless =
        automationConfig?.browser?.headless ?? true;

    const timeout =
        automationConfig?.execution?.timeout ?? 30000;

    console.log('Retries:', retries);
    console.log('Headless:', headless);
    console.log('Timeout:', timeout);


    console.log('==============================');
    console.log('NULLISH AND LOGICAL GROUPING');
    console.log('==============================');

    console.log(
        '(0 ?? 100) || 200:',
        (0 ?? 100) || 200
    );

    console.log(
        '0 ?? (100 || 200):',
        0 ?? (100 || 200)
    );

    console.log(
        '(null ?? false) || true:',
        (null ?? false) || true
    );


    console.log('==============================');
    console.log('ASSIGNMENT AND INCREMENT');
    console.log('==============================');

    let counter = 5;

    const postfixResult = counter++ * 2;

    console.log('Postfix Calculation:', postfixResult);

    console.log('Counter After Postfix:', counter);

    counter = 5;

    const prefixResult = ++counter * 2;

    console.log('Prefix Calculation:', prefixResult);

    console.log('Counter After Prefix:', counter);


    console.log('==============================');
    console.log('SOFTWARE RELEASE VALIDATION');
    console.log('==============================');

    const totalTests = 100;
    const passedTests = 98;
    const criticalBugs = 0;
    const regressionCompleted = true;

    const passRate =
        (passedTests / totalTests) * 100;

    const releaseReady =
        passRate >= 95 &&
        criticalBugs === 0 &&
        regressionCompleted;

    const releaseStatus =
        releaseReady ? 'Ready' : 'Not Ready';

    console.log('Total Tests:', totalTests);

    console.log('Passed Tests:', passedTests);

    console.log('Pass Rate:', passRate + '%');

    console.log('Critical Bugs:', criticalBugs);

    console.log('Regression Completed:', regressionCompleted);

    console.log('Release Ready:', releaseReady);

    console.log('Release Status:', releaseStatus);


    console.log('==============================');
    console.log('Operator Precedence Exercise Completed');
    console.log('==============================');

}
