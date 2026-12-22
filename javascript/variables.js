
// LESSON 21 - JavaScript Variables

console.log('==============================');
console.log('Understanding VAR');
console.log('==============================');

var employeeName = 'John';

console.log('Original name:', employeeName);

employeeName = 'David';

console.log('Updated name:', employeeName);


console.log('==============================');
console.log('Understanding LET');
console.log('==============================');

let testStatus = 'Pending';

console.log('Initial status:', testStatus);

testStatus = 'Passed';

console.log('Updated status:', testStatus);


console.log('==============================');
console.log('Understanding CONST');
console.log('==============================');

const applicationName = 'Employee Portal';

const testCaseId = 'TC_001';

console.log('Application:', applicationName);

console.log('Test Case ID:', testCaseId);


console.log('==============================');
console.log('Test Execution Summary');
console.log('==============================');

const totalTests = 10;

let passedTests = 7;

let failedTests = 3;

console.log('Total Tests:', totalTests);
console.log('Passed Tests:', passedTests);
console.log('Failed Tests:', failedTests);


// Assume one failed test passes after retesting

passedTests = passedTests + 1;

failedTests = failedTests - 1;

console.log('After Retesting:');

console.log('Passed Tests:', passedTests);
console.log('Failed Tests:', failedTests);

console.log('==============================');
console.log('JavaScript Variables Completed');
console.log('==============================');
