
// LESSON 21.2 - JavaScript Variable Scope

console.log('==============================');
console.log('Understanding Block Scope');
console.log('==============================');

const application = 'Employee Portal';

{
    var employeeName = 'John';

    let employeeId = 'EMP001';

    const department = 'HR';

    console.log('Inside the block:');

    console.log('Application:', application);
    console.log('Employee Name:', employeeName);
    console.log('Employee ID:', employeeId);
    console.log('Department:', department);
}

console.log('Outside the block:');

console.log('Application:', application);

console.log('Employee Name:', employeeName);


// VARIABLE REASSIGNMENT

console.log('==============================');
console.log('Understanding Reassignment');
console.log('==============================');

let testStatus = 'Pending';

console.log('Initial Status:', testStatus);

testStatus = 'Running';

console.log('Current Status:', testStatus);

testStatus = 'Passed';

console.log('Final Status:', testStatus);


// VARIABLE SHADOWING

console.log('==============================');
console.log('Understanding Variable Shadowing');
console.log('==============================');

let testResult = 'Pending';

{
    let testResult = 'Passed';

    console.log('Inside Block:', testResult);
}

console.log('Outside Block:', testResult);

console.log('==============================');
console.log('Variable Scope Exercise Completed');
console.log('==============================');
