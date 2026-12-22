
// LESSON 22.1 - JavaScript Data Types

console.log('==============================');
console.log('Understanding STRING');
console.log('==============================');

const employeeName = 'John David';
const employeeEmail = 'john@example.com';
const department = 'Quality Assurance';

console.log('Employee Name:', employeeName);
console.log('Data Type:', typeof employeeName);

console.log('Employee Email:', employeeEmail);
console.log('Data Type:', typeof employeeEmail);

console.log('Department:', department);
console.log('Data Type:', typeof department);


console.log('==============================');
console.log('Understanding NUMBER');
console.log('==============================');

const totalTests = 100;
const passedTests = 85;
const executionTime = 19.9;

console.log('Total Tests:', totalTests);
console.log('Data Type:', typeof totalTests);

console.log('Passed Tests:', passedTests);
console.log('Data Type:', typeof passedTests);

console.log('Execution Time:', executionTime);
console.log('Data Type:', typeof executionTime);


console.log('==============================');
console.log('Understanding BOOLEAN');
console.log('==============================');

const isEmployeeActive = true;
const isAccountLocked = false;

console.log('Employee Active:', isEmployeeActive);
console.log('Data Type:', typeof isEmployeeActive);

console.log('Account Locked:', isAccountLocked);
console.log('Data Type:', typeof isAccountLocked);


console.log('==============================');
console.log('Comparing Data Types');
console.log('==============================');

const numericValue = 100;
const stringValue = '100';

console.log('Numeric Value:', numericValue);
console.log('Data Type:', typeof numericValue);

console.log('String Value:', stringValue);
console.log('Data Type:', typeof stringValue);

const booleanValue = true;
const stringBoolean = 'true';

console.log('Boolean Value:', booleanValue);
console.log('Data Type:', typeof booleanValue);

console.log('String Boolean:', stringBoolean);
console.log('Data Type:', typeof stringBoolean);


console.log('==============================');
console.log('Data Types Exercise Completed');
console.log('==============================');


// LESSON 22.2 - Undefined and Null

console.log('==============================');
console.log('Understanding UNDEFINED');
console.log('==============================');

let employeeId;

console.log('Employee ID:', employeeId);
console.log('Data Type:', typeof employeeId);


// Assign a value to the undefined variable

employeeId = 'EMP001';

console.log('Updated Employee ID:', employeeId);
console.log('Updated Data Type:', typeof employeeId);


console.log('==============================');
console.log('Understanding NULL');
console.log('==============================');

let assignedDepartment = null;

console.log('Assigned Department:', assignedDepartment);
console.log('Data Type:', typeof assignedDepartment);


// Assign a department

assignedDepartment = 'Human Resources';

console.log('Updated Department:', assignedDepartment);
console.log('Updated Data Type:', typeof assignedDepartment);


console.log('==============================');
console.log('Understanding Empty String');
console.log('==============================');

const emptyUsername = '';

console.log('Username:', emptyUsername);
console.log('Data Type:', typeof emptyUsername);
console.log('String Length:', emptyUsername.length);


console.log('==============================');
console.log('Comparing Different Empty Values');
console.log('==============================');

let unassignedValue;
const nullValue = null;
const emptyValue = '';
const zeroValue = 0;
const falseValue = false;

console.log('Undefined:', unassignedValue, '| Type:', typeof unassignedValue);

console.log('Null:', nullValue, '| Type:', typeof nullValue);

console.log('Empty String:', emptyValue, '| Type:', typeof emptyValue);

console.log('Zero:', zeroValue, '| Type:', typeof zeroValue);

console.log('False:', falseValue, '| Type:', typeof falseValue);


console.log('==============================');
console.log('Undefined and Null Exercise Completed');
console.log('==============================');


// LESSON 22.3 - BigInt and Symbol

console.log('==============================');
console.log('Understanding BIGINT');
console.log('==============================');

const normalNumber = 9007199254740993;

const largeInteger = 9007199254740993n;

console.log('Maximum Safe Integer:', Number.MAX_SAFE_INTEGER);

console.log('Normal Number:', normalNumber);
console.log('Data Type:', typeof normalNumber);

console.log('BigInt Value:', largeInteger);
console.log('Data Type:', typeof largeInteger);


// BigInt arithmetic

const largeNumber1 = 10000000000000000000n;
const largeNumber2 = 20000000000000000000n;

const bigIntTotal = largeNumber1 + largeNumber2;

console.log('First BigInt:', largeNumber1);
console.log('Second BigInt:', largeNumber2);
console.log('BigInt Total:', bigIntTotal);
console.log('Total Data Type:', typeof bigIntTotal);


console.log('==============================');
console.log('Understanding SYMBOL');
console.log('==============================');

const uniqueTestId1 = Symbol('TEST_001');
const uniqueTestId2 = Symbol('TEST_001');

console.log('First Symbol:', uniqueTestId1);
console.log('Second Symbol:', uniqueTestId2);

console.log('Data Type:', typeof uniqueTestId1);

console.log('Are Symbols Equal:', uniqueTestId1 === uniqueTestId2);


console.log('==============================');
console.log('Comparing String and Symbol');
console.log('==============================');

const stringTestId1 = 'TEST_001';
const stringTestId2 = 'TEST_001';

console.log('Are Strings Equal:', stringTestId1 === stringTestId2);

console.log('Are Symbols Equal:', uniqueTestId1 === uniqueTestId2);


console.log('==============================');
console.log('BigInt and Symbol Exercise Completed');
console.log('==============================');


// LESSON 22.4 - Objects and Arrays

console.log('==============================');
console.log('Understanding OBJECTS');
console.log('==============================');

const employee = {
    name: 'John David',
    email: 'john@example.com',
    department: 'Human Resources',
    age: 30,
    isActive: true
};

console.log('Employee Object:', employee);
console.log('Data Type:', typeof employee);


// Access properties using dot notation

console.log('Employee Name:', employee.name);
console.log('Employee Email:', employee.email);
console.log('Department:', employee.department);
console.log('Age:', employee.age);
console.log('Active Status:', employee.isActive);


// Access properties using bracket notation

console.log('Name using brackets:', employee['name']);


// Update an object property

employee.department = 'Quality Assurance';

console.log('Updated Department:', employee.department);


// Add a new object property

employee.id = 'EMP001';

console.log('Employee ID:', employee.id);


console.log('==============================');
console.log('Understanding ARRAYS');
console.log('==============================');

const departments = [
    'Human Resources',
    'Quality Assurance',
    'Development',
    'Finance'
];

console.log('Departments:', departments);

console.log('Data Type:', typeof departments);

console.log('Is Array:', Array.isArray(departments));


// Access array elements

console.log('First Department:', departments[0]);
console.log('Second Department:', departments[1]);
console.log('Third Department:', departments[2]);
console.log('Fourth Department:', departments[3]);


// Find array length

console.log('Total Departments:', departments.length);


// Access the last element dynamically

console.log('Last Department:', departments[departments.length - 1]);


// Access a nonexistent index

console.log('Invalid Index:', departments[4]);


// Modify an existing array element

departments[3] = 'Marketing';

console.log('Updated Fourth Department:', departments[3]);


// Compare Object and Array

console.log('==============================');
console.log('Comparing OBJECT and ARRAY');
console.log('==============================');

console.log('Employee is Array:', Array.isArray(employee));

console.log('Departments is Array:', Array.isArray(departments));


console.log('==============================');
console.log('Objects and Arrays Exercise Completed');
console.log('==============================');



// LESSON 22.5 - Type Conversion and Coercion

console.log('==============================');
console.log('Understanding STRING CONVERSION');
console.log('==============================');

const numericEmployeeId = 100;

const convertedEmployeeId = String(numericEmployeeId);

console.log('Original Value:', numericEmployeeId);
console.log('Original Type:', typeof numericEmployeeId);

console.log('Converted Value:', convertedEmployeeId);
console.log('Converted Type:', typeof convertedEmployeeId);


console.log('==============================');
console.log('Understanding NUMBER CONVERSION');
console.log('==============================');

const salaryText = '50000';

const convertedSalary = Number(salaryText);

console.log('Original Salary:', salaryText);
console.log('Original Type:', typeof salaryText);

console.log('Converted Salary:', convertedSalary);
console.log('Converted Type:', typeof convertedSalary);


console.log('==============================');
console.log('Understanding parseInt and parseFloat');
console.log('==============================');

const decimalText = '100.75';

console.log('Number Result:', Number(decimalText));

console.log('parseInt Result:', parseInt(decimalText, 10));

console.log('parseFloat Result:', parseFloat(decimalText));

console.log('Number with Text:', Number('100abc'));

console.log('parseInt with Text:', parseInt('100abc', 10));

console.log('parseFloat with Text:', parseFloat('19.9 seconds'));


console.log('==============================');
console.log('Understanding NaN');
console.log('==============================');

const invalidNumber = Number('Hello');

console.log('Invalid Number:', invalidNumber);

console.log('Data Type:', typeof invalidNumber);

console.log('Is NaN:', Number.isNaN(invalidNumber));


console.log('==============================');
console.log('Understanding BOOLEAN CONVERSION');
console.log('==============================');

console.log('Boolean of 1:', Boolean(1));

console.log('Boolean of 0:', Boolean(0));

console.log('Boolean of Hello:', Boolean('Hello'));

console.log('Boolean of Empty String:', Boolean(''));

console.log('Boolean of String false:', Boolean('false'));

console.log('Boolean of null:', Boolean(null));

console.log('Boolean of undefined:', Boolean(undefined));


console.log('==============================');
console.log('Understanding TYPE COERCION');
console.log('==============================');

const additionResult = '100' + 20;

const subtractionResult = '100' - 20;

const multiplicationResult = '100' * 2;

const divisionResult = '100' / 2;

console.log('Addition Result:', additionResult);
console.log('Data Type:', typeof additionResult);

console.log('Subtraction Result:', subtractionResult);
console.log('Data Type:', typeof subtractionResult);

console.log('Multiplication Result:', multiplicationResult);
console.log('Data Type:', typeof multiplicationResult);

console.log('Division Result:', divisionResult);
console.log('Data Type:', typeof divisionResult);


console.log('==============================');
console.log('Type Conversion and Coercion Completed');
console.log('==============================');


