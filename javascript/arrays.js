
// ==========================================
// LESSON 27.1 - INTRODUCTION TO ARRAYS
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {

        console.log('\n' + name);
        console.log('--------------------------------');

        callback();

        completedScenarios++;

        console.log('Result: PASS');
    }


    // ======================================
    // ARR_INT_001 - STRING ARRAY
    // ======================================

    const employees = [
        'Robert',
        'Sarah',
        'David',
        'James',
        'Emily'
    ];

    runScenario('ARR_INT_001 - String array', () => {

        console.log('Employees:', employees);

        assert.deepEqual(employees, [
            'Robert',
            'Sarah',
            'David',
            'James',
            'Emily'
        ]);
    });


    // ======================================
    // ARR_INT_002 - NUMBER ARRAY
    // ======================================

    const salaries = [
        50000,
        40000,
        45000,
        60000,
        35000
    ];

    runScenario('ARR_INT_002 - Number array', () => {

        console.log('Salaries:', salaries);

        assert.equal(salaries.length, 5);

        assert.equal(salaries[0], 50000);

        assert.equal(salaries[4], 35000);
    });


    // ======================================
    // ARR_INT_003 - BOOLEAN ARRAY
    // ======================================

    const employeeStatuses = [
        true,
        true,
        false,
        true,
        false
    ];

    runScenario('ARR_INT_003 - Boolean array', () => {

        console.log('Statuses:', employeeStatuses);

        assert.equal(employeeStatuses[0], true);

        assert.equal(employeeStatuses[2], false);

        assert.equal(employeeStatuses.length, 5);
    });


    // ======================================
    // ARR_INT_004 - MIXED ARRAY
    // ======================================

    const employeeDetails = [
        'EMP001',
        'Robert James',
        50000,
        true,
        null,
        undefined
    ];

    runScenario('ARR_INT_004 - Mixed array', () => {

        console.log('Employee details:', employeeDetails);

        assert.equal(typeof employeeDetails[0], 'string');

        assert.equal(typeof employeeDetails[2], 'number');

        assert.equal(typeof employeeDetails[3], 'boolean');

        assert.equal(employeeDetails[4], null);

        assert.equal(employeeDetails[5], undefined);

        assert.equal(employeeDetails.length, 6);
    });


    // ======================================
    // ARR_INT_005 - EMPTY ARRAY
    // ======================================

    const departments = [];

    runScenario('ARR_INT_005 - Empty array', () => {

        console.log('Departments:', departments);

        console.log('Length:', departments.length);

        assert.equal(departments.length, 0);

        assert.deepEqual(departments, []);
    });


    // ======================================
    // ARR_INT_006 - ARRAY INDEXING
    // ======================================

    runScenario('ARR_INT_006 - Array indexing', () => {

        console.log('Index 0:', employees[0]);

        console.log('Index 1:', employees[1]);

        console.log('Index 2:', employees[2]);

        console.log('Index 3:', employees[3]);

        console.log('Index 4:', employees[4]);

        assert.equal(employees[0], 'Robert');

        assert.equal(employees[1], 'Sarah');

        assert.equal(employees[2], 'David');

        assert.equal(employees[3], 'James');

        assert.equal(employees[4], 'Emily');
    });


    // ======================================
    // ARR_INT_007 - ARRAY LENGTH
    // ======================================

    runScenario('ARR_INT_007 - Array length', () => {

        console.log('Employee count:', employees.length);

        console.log('Salary count:', salaries.length);

        console.log('Status count:', employeeStatuses.length);

        assert.equal(employees.length, 5);

        assert.equal(salaries.length, 5);

        assert.equal(employeeStatuses.length, 5);
    });


    // ======================================
    // ARR_INT_008 - FIRST AND LAST ELEMENT
    // ======================================

    runScenario('ARR_INT_008 - First and last elements', () => {

        const firstEmployee = employees[0];

        const lastEmployee =
            employees[employees.length - 1];

        console.log('First employee:', firstEmployee);

        console.log('Last employee:', lastEmployee);

        assert.equal(firstEmployee, 'Robert');

        assert.equal(lastEmployee, 'Emily');

        // Alternative modern JavaScript syntax.

        assert.equal(employees.at(0), 'Robert');

        assert.equal(employees.at(-1), 'Emily');
    });


    // ======================================
    // ARR_INT_009 - NONEXISTENT ELEMENT
    // ======================================

    runScenario('ARR_INT_009 - Nonexistent element', () => {

        console.log('Index 5:', employees[5]);

        console.log('Index 100:', employees[100]);

        console.log('Empty array index 0:', departments[0]);

        assert.equal(employees[5], undefined);

        assert.equal(employees[100], undefined);

        assert.equal(departments[0], undefined);
    });


    // ======================================
    // ARR_INT_010 - ARRAY IDENTIFICATION
    // ======================================

    runScenario('ARR_INT_010 - Array identification', () => {

        console.log(
            'Employees is array:',
            Array.isArray(employees)
        );

        console.log(
            'String is array:',
            Array.isArray('Robert')
        );

        console.log(
            'Object is array:',
            Array.isArray({ name: 'Robert' })
        );

        assert.equal(Array.isArray(employees), true);

        assert.equal(Array.isArray(salaries), true);

        assert.equal(Array.isArray(departments), true);

        assert.equal(Array.isArray('Robert'), false);

        assert.equal(Array.isArray(50000), false);

        assert.equal(Array.isArray({}), false);

        assert.equal(Array.isArray(null), false);
    });


    // ======================================
    // ARR_INT_011 - TYPEOF ARRAY
    // ======================================

    runScenario('ARR_INT_011 - typeof array', () => {

        console.log('typeof employees:', typeof employees);

        console.log('typeof salaries:', typeof salaries);

        console.log('typeof Robert:', typeof 'Robert');

        assert.equal(typeof employees, 'object');

        assert.equal(typeof salaries, 'object');

        assert.equal(typeof 'Robert', 'string');

        assert.equal(Array.isArray(employees), true);
    });


    // ======================================
    // ARR_INT_012 - DUPLICATES AND ORDER
    // ======================================

    runScenario('ARR_INT_012 - Duplicates and order', () => {

        const employeeDepartments = [
            'HR',
            'QA',
            'DEV',
            'QA',
            'HR'
        ];

        console.log('Departments:', employeeDepartments);

        console.log('Length:', employeeDepartments.length);

        assert.equal(employeeDepartments.length, 5);

        assert.equal(employeeDepartments[0], 'HR');

        assert.equal(employeeDepartments[3], 'QA');

        assert.equal(employeeDepartments[4], 'HR');

        assert.deepEqual(employeeDepartments, [
            'HR',
            'QA',
            'DEV',
            'QA',
            'HR'
        ]);
    });


    // ======================================
    // ARR_INT_013 - CONST ARRAY MUTABILITY
    // ======================================

    runScenario('ARR_INT_013 - Const array mutability', () => {

        const employeeNames = [
            'Robert',
            'Sarah',
            'David'
        ];

        console.log('Original array:', employeeNames);

        employeeNames[1] = 'Emily';

        console.log('Modified array:', employeeNames);

        assert.deepEqual(employeeNames, [
            'Robert',
            'Emily',
            'David'
        ]);

        // A const array cannot be reassigned.

        assert.throws(() => {

            employeeNames = ['James'];

        }, TypeError);

        console.log('Array modification: Allowed');

        console.log('Array reassignment: Rejected');
    });


    // ======================================
    // ARR_INT_014 - ARRAY OF OBJECTS
    // ======================================

    const employeeRecords = [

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
        },

        {
            id: 'EMP003',
            name: 'David',
            salary: 45000,
            active: false
        }
    ];

    runScenario('ARR_INT_014 - Array of objects', () => {

        console.log('Employee records:', employeeRecords);

        console.log(
            'First employee name:',
            employeeRecords[0].name
        );

        console.log(
            'Second employee salary:',
            employeeRecords[1].salary
        );

        console.log(
            'Third employee status:',
            employeeRecords[2].active
        );

        assert.equal(employeeRecords.length, 3);

        assert.equal(employeeRecords[0].id, 'EMP001');

        assert.equal(employeeRecords[0].name, 'Robert');

        assert.equal(employeeRecords[1].salary, 40000);

        assert.equal(employeeRecords[2].active, false);
    });


    // ======================================
    // ARR_INT_015 - NESTED ARRAY
    // ======================================

    runScenario('ARR_INT_015 - Nested array', () => {

        const departmentEmployees = [

            ['HR', 'Robert', 'Sarah'],

            ['QA', 'David', 'Emily'],

            ['DEV', 'James', 'Michael']
        ];

        console.log('Nested array:', departmentEmployees);

        console.log('First department:', departmentEmployees[0]);

        console.log('First department name:', departmentEmployees[0][0]);

        console.log('QA employee:', departmentEmployees[1][2]);

        console.log('DEV employee:', departmentEmployees[2][1]);

        assert.equal(departmentEmployees.length, 3);

        assert.equal(departmentEmployees[0].length, 3);

        assert.equal(departmentEmployees[0][0], 'HR');

        assert.equal(departmentEmployees[1][2], 'Emily');

        assert.equal(departmentEmployees[2][1], 'James');
    });


    // ======================================
    // FINAL VALIDATION
    // ======================================

    assert.equal(completedScenarios, 15);


    // ======================================
    // VALIDATION SUMMARY
    // ======================================

    console.log('\n==============================');
    console.log('LESSON 27.1 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);

    console.log('String Array: PASS');
    console.log('Number Array: PASS');
    console.log('Boolean Array: PASS');
    console.log('Mixed Array: PASS');
    console.log('Empty Array: PASS');
    console.log('Array Indexing: PASS');
    console.log('Array Length: PASS');
    console.log('First and Last Elements: PASS');
    console.log('Nonexistent Element: PASS');
    console.log('Array Identification: PASS');
    console.log('typeof Array: PASS');
    console.log('Duplicate Values and Order: PASS');
    console.log('Const Array Mutability: PASS');
    console.log('Array of Objects: PASS');
    console.log('Nested Array: PASS');

    console.log('==============================');

    console.log('Introduction to Arrays Exercise Completed');

    console.log('==============================');
}



// ==========================================
// LESSON 27.2 - CREATING AND ACCESSING ARRAYS
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {

        console.log('\n' + name);

        callback();

        completedScenarios++;

        console.log('Result: PASS');
    }


    // ======================================
    // ARR_CREATE_001 - ARRAY LITERAL
    // ======================================

    runScenario('ARR_CREATE_001 - Array literal', () => {

        const employees = [
            'Robert',
            'Sarah',
            'David'
        ];

        console.log('Employees:', employees);

        assert.equal(employees.length, 3);

        assert.deepEqual(employees, [
            'Robert', 'Sarah', 'David'
        ]);
    });


    // ======================================
    // ARR_CREATE_002 - ARRAY CONSTRUCTOR
    // ======================================

    runScenario('ARR_CREATE_002 - Array constructor', () => {

        const departments = new Array(
            'HR', 'QA', 'DEV', 'FIN'
        );

        console.log('Departments:', departments);

        assert.equal(departments.length, 4);

        assert.equal(departments[0], 'HR');

        assert.equal(departments[3], 'FIN');

        assert.equal(Array.isArray(departments), true);
    });


    // ======================================
    // ARR_CREATE_003 - SINGLE NUMBER
    // ======================================

    runScenario('ARR_CREATE_003 - Single number constructor', () => {

        const numbers = new Array(5);

        console.log('Array:', numbers);

        console.log('Length:', numbers.length);

        console.log('First element:', numbers[0]);

        console.log('Index 0 exists:', 0 in numbers);

        assert.equal(numbers.length, 5);

        assert.equal(numbers[0], undefined);

        // Empty slot, not an assigned value.

        assert.equal(0 in numbers, false);

        assert.equal(Object.keys(numbers).length, 0);
    });


    // ======================================
    // ARR_CREATE_004 - ARRAY.OF()
    // ======================================

    runScenario('ARR_CREATE_004 - Array.of()', () => {

        const singleNumber = Array.of(5);

        const salaries = Array.of(
            50000, 40000, 45000
        );

        const empty = Array.of();

        console.log('Single number:', singleNumber);

        console.log('Salaries:', salaries);

        assert.deepEqual(singleNumber, [5]);

        assert.equal(singleNumber.length, 1);

        assert.deepEqual(salaries, [
            50000, 40000, 45000
        ]);

        assert.deepEqual(empty, []);
    });


    // ======================================
    // ARR_CREATE_005 - ARRAY.FROM() STRING
    // ======================================

    runScenario('ARR_CREATE_005 - Array.from() string', () => {

        const employeeId = 'EMP001';

        const characters = Array.from(employeeId);

        console.log('Characters:', characters);

        assert.deepEqual(characters, [
            'E', 'M', 'P', '0', '0', '1'
        ]);

        assert.equal(characters.length, 6);

        assert.equal(characters[0], 'E');
    });


    // ======================================
    // ARR_CREATE_006 - ARRAY-LIKE OBJECT
    // ======================================

    runScenario('ARR_CREATE_006 - Array-like object', () => {

        const arrayLike = {
            0: 'HR',
            1: 'QA',
            2: 'DEV',
            length: 3
        };

        const departments = Array.from(arrayLike);

        console.log('Original object:', arrayLike);

        console.log('Converted array:', departments);

        assert.equal(Array.isArray(arrayLike), false);

        assert.equal(Array.isArray(departments), true);

        assert.deepEqual(departments, [
            'HR', 'QA', 'DEV'
        ]);
    });


    // ======================================
    // ARR_CREATE_007 - GENERATE EMPLOYEE IDS
    // ======================================

    runScenario('ARR_CREATE_007 - Generate employee IDs', () => {

        const employeeIds = Array.from(

            { length: 5 },

            (_, index) =>

                'EMP' + String(index + 1)
                    .padStart(3, '0')
        );

        console.log('Generated IDs:', employeeIds);

        assert.deepEqual(employeeIds, [
            'EMP001',
            'EMP002',
            'EMP003',
            'EMP004',
            'EMP005'
        ]);

        assert.equal(employeeIds.length, 5);
    });


    // ======================================
    // ARR_CREATE_008 - INITIALIZE WITH FILL()
    // ======================================

    runScenario('ARR_CREATE_008 - Array initialization', () => {

        const leaveBalances = Array(5).fill(12);

        const salaryIncrements = Array(5).fill(0);

        const testStatuses = Array(3).fill('Pending');

        console.log('Leave balances:', leaveBalances);

        console.log('Salary increments:', salaryIncrements);

        console.log('Test statuses:', testStatuses);

        assert.deepEqual(leaveBalances, [
            12, 12, 12, 12, 12
        ]);

        assert.deepEqual(salaryIncrements, [
            0, 0, 0, 0, 0
        ]);

        assert.deepEqual(testStatuses, [
            'Pending', 'Pending', 'Pending'
        ]);
    });


    // ======================================
    // ARR_CREATE_009 - DYNAMIC INDEXING
    // ======================================

    runScenario('ARR_CREATE_009 - Dynamic indexing', () => {

        const employees = [
            'Robert', 'Sarah', 'David', 'James'
        ];

        let index = 1;

        console.log('Index 1:', employees[index]);

        assert.equal(employees[index], 'Sarah');

        index = 3;

        console.log('Index 3:', employees[index]);

        assert.equal(employees[index], 'James');

        assert.equal(employees[index - 1], 'David');

        assert.equal(
            employees[employees.length - 1],
            'James'
        );
    });


    // ======================================
    // ARR_CREATE_010 - NEGATIVE INDEXING
    // ======================================

    runScenario('ARR_CREATE_010 - Negative indexing', () => {

        const departments = [
            'HR', 'QA', 'DEV', 'FIN'
        ];

        console.log('Last:', departments.at(-1));

        console.log('Second last:', departments.at(-2));

        assert.equal(departments.at(-1), 'FIN');

        assert.equal(departments.at(-2), 'DEV');

        assert.equal(departments.at(-4), 'HR');

        assert.equal(departments.at(-5), undefined);

        // Bracket notation does not support
        // negative positional indexing.

        assert.equal(departments[-1], undefined);
    });


    // ======================================
    // ARR_CREATE_011 - SAFE ELEMENT ACCESS
    // ======================================

    runScenario('ARR_CREATE_011 - Safe element access', () => {

        const leaveBalances = [12, 0, 8];

        const existing = leaveBalances[0]
            ?? 'Not found';

        const zeroBalance = leaveBalances[1]
            ?? 'Not found';

        const missing = leaveBalances[10]
            ?? 'Not found';

        console.log('Existing balance:', existing);

        console.log('Zero balance:', zeroBalance);

        console.log('Missing balance:', missing);

        assert.equal(existing, 12);

        assert.equal(zeroBalance, 0);

        assert.equal(missing, 'Not found');

        const employeeRecords = [
            { name: 'Robert' }
        ];

        const missingName = employeeRecords[5]?.name
            ?? 'Employee not found';

        assert.equal(
            missingName,
            'Employee not found'
        );
    });


    // ======================================
    // ARR_CREATE_012 - UPDATE ARRAY ELEMENTS
    // ======================================

    runScenario('ARR_CREATE_012 - Update elements', () => {

        const salaries = [
            50000, 40000, 45000
        ];

        salaries[0] = 55000;

        salaries[1] += 2000;

        console.log('Revised salaries:', salaries);

        assert.deepEqual(salaries, [
            55000, 42000, 45000
        ]);

        assert.equal(salaries.length, 3);

        // Add a new element at the next index.

        salaries[salaries.length] = 60000;

        assert.deepEqual(salaries, [
            55000, 42000, 45000, 60000
        ]);
    });


    // ======================================
    // ARR_CREATE_013 - SHARED REFERENCES
    // ======================================

    runScenario('ARR_CREATE_013 - Shared references', () => {

        const original = ['HR', 'QA', 'DEV'];

        const reference = original;

        reference[0] = 'Finance';

        console.log('Original:', original);

        console.log('Reference:', reference);

        assert.equal(original[0], 'Finance');

        assert.equal(reference[0], 'Finance');

        assert.equal(original === reference, true);
    });


    // ======================================
    // ARR_CREATE_014 - SHALLOW COPY
    // ======================================

    runScenario('ARR_CREATE_014 - Independent shallow copy', () => {

        const original = [
            'HR', 'QA', 'DEV'
        ];

        const spreadCopy = [...original];

        const fromCopy = Array.from(original);

        spreadCopy[0] = 'Finance';

        fromCopy[1] = 'Sales';

        console.log('Original:', original);

        console.log('Spread copy:', spreadCopy);

        console.log('Array.from copy:', fromCopy);

        assert.deepEqual(original, [
            'HR', 'QA', 'DEV'
        ]);

        assert.deepEqual(spreadCopy, [
            'Finance', 'QA', 'DEV'
        ]);

        assert.deepEqual(fromCopy, [
            'HR', 'Sales', 'DEV'
        ]);

        assert.notEqual(original, spreadCopy);

        assert.notEqual(original, fromCopy);
    });


    // ======================================
    // ARR_CREATE_015 - NESTED REFERENCES
    // ======================================

    runScenario('ARR_CREATE_015 - Nested object references', () => {

        const original = [
            {
                id: 'EMP001',
                salary: 50000
            }
        ];

        const shallowCopy = [...original];

        shallowCopy[0].salary = 55000;

        console.log('Original:', original);

        console.log('Shallow copy:', shallowCopy);

        assert.notEqual(original, shallowCopy);

        // Nested objects still share references.

        assert.equal(original[0], shallowCopy[0]);

        assert.equal(original[0].salary, 55000);
    });


    // ======================================
    // ARR_CREATE_016 - DEEP COPY
    // ======================================

    runScenario('ARR_CREATE_016 - Independent deep copy', () => {

        const original = [
            {
                id: 'EMP001',
                salary: 50000,
                department: {
                    code: 'DEV'
                }
            }
        ];

        const deepCopy = structuredClone(original);

        deepCopy[0].salary = 60000;

        deepCopy[0].department.code = 'QA';

        console.log('Original:', original);

        console.log('Deep copy:', deepCopy);

        assert.equal(original[0].salary, 50000);

        assert.equal(original[0].department.code, 'DEV');

        assert.equal(deepCopy[0].salary, 60000);

        assert.equal(deepCopy[0].department.code, 'QA');

        assert.notEqual(original[0], deepCopy[0]);
    });


    // ======================================
    // ARR_CREATE_017 - ARRAY EQUALITY
    // ======================================

    runScenario('ARR_CREATE_017 - Array equality', () => {

        const arrayA = [10, 20, 30];

        const arrayB = [10, 20, 30];

        const arrayC = arrayA;

        console.log('A === B:', arrayA === arrayB);

        console.log('A === C:', arrayA === arrayC);

        assert.equal(arrayA === arrayB, false);

        assert.equal(arrayA === arrayC, true);

        // Compare array contents.

        assert.deepEqual(arrayA, arrayB);

        assert.notDeepEqual(arrayA, [30, 20, 10]);
    });


    // ======================================
    // ARR_CREATE_018 - TEST DATA GENERATION
    // ======================================

    runScenario('ARR_CREATE_018 - Test data preparation', () => {

        const testData = Array.from(

            { length: 5 },

            (_, index) => ({

                id: 'EMP' + String(index + 1)
                    .padStart(3, '0'),

                name: 'Employee ' + (index + 1),

                salary: 30000 + index * 5000,

                active: true
            })
        );

        console.table(testData);

        assert.equal(testData.length, 5);

        assert.equal(testData[0].id, 'EMP001');

        assert.equal(testData[4].id, 'EMP005');

        assert.equal(testData[0].salary, 30000);

        assert.equal(testData[4].salary, 50000);

        const totalPayroll = testData.reduce(

            (sum, employee) =>
                sum + employee.salary,

            0
        );

        assert.equal(totalPayroll, 200000);

        const ids = testData.map(
            employee => employee.id
        );

        assert.equal(new Set(ids).size, 5);

        console.log('Total payroll:', totalPayroll);
    });


    // ======================================
    // FINAL VALIDATION
    // ======================================

    assert.equal(completedScenarios, 18);

    console.log('\n==============================');
    console.log('LESSON 27.2 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);

    console.log('Array Literal: PASS');
    console.log('Array Constructor: PASS');
    console.log('Single Number Constructor: PASS');
    console.log('Array.of(): PASS');
    console.log('Array.from(): PASS');
    console.log('Sequential ID Generation: PASS');
    console.log('Array Initialization: PASS');
    console.log('Dynamic Indexing: PASS');
    console.log('Negative Indexing: PASS');
    console.log('Safe Element Access: PASS');
    console.log('Array Element Modification: PASS');
    console.log('Shared References: PASS');
    console.log('Shallow Copy: PASS');
    console.log('Nested Object References: PASS');
    console.log('Deep Copy: PASS');
    console.log('Array Equality: PASS');
    console.log('Test Data Generation: PASS');

    console.log('==============================');

    console.log('Creating and Accessing Arrays Exercise Completed');

    console.log('==============================');
}


// ==========================================
// LESSON 27.3 - ADDING AND REMOVING ELEMENTS
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {

        console.log('\n' + name);

        callback();

        completedScenarios++;

        console.log('Result: PASS');
    }


    // ======================================
    // ARR_MOD_001 - PUSH SINGLE ELEMENT
    // ======================================

    runScenario('ARR_MOD_001 - Push single element', () => {

        const employees = ['Robert', 'Sarah'];

        employees.push('David');

        console.log('Employees:', employees);

        assert.deepEqual(employees, [
            'Robert', 'Sarah', 'David'
        ]);

        assert.equal(employees.length, 3);
    });


    // ======================================
    // ARR_MOD_002 - PUSH MULTIPLE ELEMENTS
    // ======================================

    runScenario('ARR_MOD_002 - Push multiple elements', () => {

        const departments = ['HR', 'QA'];

        departments.push('DEV', 'FIN', 'Sales');

        console.log('Departments:', departments);

        assert.deepEqual(departments, [
            'HR', 'QA', 'DEV', 'FIN', 'Sales'
        ]);

        assert.equal(departments.length, 5);
    });


    // ======================================
    // ARR_MOD_003 - PUSH RETURN VALUE
    // ======================================

    runScenario('ARR_MOD_003 - Push return value', () => {

        const salaries = [50000, 40000];

        const result = salaries.push(45000, 60000);

        console.log('Salaries:', salaries);

        console.log('Returned length:', result);

        assert.equal(result, 4);

        assert.equal(result, salaries.length);

        assert.deepEqual(salaries, [
            50000, 40000, 45000, 60000
        ]);
    });


    // ======================================
    // ARR_MOD_004 - POP ELEMENT
    // ======================================

    runScenario('ARR_MOD_004 - Pop element', () => {

        const employees = [
            'Robert', 'Sarah', 'David'
        ];

        const removed = employees.pop();

        console.log('Removed employee:', removed);

        console.log('Remaining employees:', employees);

        assert.equal(removed, 'David');

        assert.deepEqual(employees, [
            'Robert', 'Sarah'
        ]);

        assert.equal(employees.length, 2);
    });


    // ======================================
    // ARR_MOD_005 - POP EMPTY ARRAY
    // ======================================

    runScenario('ARR_MOD_005 - Pop empty array', () => {

        const employees = [];

        const removed = employees.pop();

        console.log('Removed value:', removed);

        console.log('Array length:', employees.length);

        assert.equal(removed, undefined);

        assert.deepEqual(employees, []);

        assert.equal(employees.length, 0);
    });


    // ======================================
    // ARR_MOD_006 - UNSHIFT SINGLE ELEMENT
    // ======================================

    runScenario('ARR_MOD_006 - Unshift single element', () => {

        const departments = ['QA', 'DEV'];

        departments.unshift('HR');

        console.log('Departments:', departments);

        assert.deepEqual(departments, [
            'HR', 'QA', 'DEV'
        ]);

        assert.equal(departments[0], 'HR');
    });


    // ======================================
    // ARR_MOD_007 - UNSHIFT MULTIPLE ELEMENTS
    // ======================================

    runScenario('ARR_MOD_007 - Unshift multiple elements', () => {

        const departments = ['DEV', 'FIN'];

        departments.unshift('HR', 'QA');

        console.log('Departments:', departments);

        assert.deepEqual(departments, [
            'HR', 'QA', 'DEV', 'FIN'
        ]);

        assert.equal(departments.length, 4);
    });


    // ======================================
    // ARR_MOD_008 - UNSHIFT RETURN VALUE
    // ======================================

    runScenario('ARR_MOD_008 - Unshift return value', () => {

        const leaveBalances = [8, 10, 15];

        const result = leaveBalances.unshift(12, 5);

        console.log('Leave balances:', leaveBalances);

        console.log('Returned length:', result);

        assert.equal(result, 5);

        assert.deepEqual(leaveBalances, [
            12, 5, 8, 10, 15
        ]);
    });


    // ======================================
    // ARR_MOD_009 - SHIFT ELEMENT
    // ======================================

    runScenario('ARR_MOD_009 - Shift element', () => {

        const employees = [
            'Robert', 'Sarah', 'David'
        ];

        const removed = employees.shift();

        console.log('Removed employee:', removed);

        console.log('Remaining employees:', employees);

        assert.equal(removed, 'Robert');

        assert.deepEqual(employees, [
            'Sarah', 'David'
        ]);

        assert.equal(employees[0], 'Sarah');

        assert.equal(employees.length, 2);
    });


    // ======================================
    // ARR_MOD_010 - SHIFT EMPTY ARRAY
    // ======================================

    runScenario('ARR_MOD_010 - Shift empty array', () => {

        const employees = [];

        const removed = employees.shift();

        console.log('Removed value:', removed);

        assert.equal(removed, undefined);

        assert.equal(employees.length, 0);

        assert.deepEqual(employees, []);
    });


    // ======================================
    // ARR_MOD_011 - ARRAY OF OBJECTS
    // ======================================

    runScenario('ARR_MOD_011 - Add and remove objects', () => {

        const employees = [
            {
                id: 'EMP001',
                name: 'Robert',
                salary: 50000
            },
            {
                id: 'EMP002',
                name: 'Sarah',
                salary: 40000
            }
        ];

        employees.push({
            id: 'EMP003',
            name: 'David',
            salary: 45000
        });

        assert.equal(employees.length, 3);

        assert.equal(employees[2].id, 'EMP003');

        const removed = employees.pop();

        console.log('Removed employee:', removed);

        assert.deepEqual(removed, {
            id: 'EMP003',
            name: 'David',
            salary: 45000
        });

        assert.equal(employees.length, 2);

        console.table(employees);
    });


    // ======================================
    // ARR_MOD_012 - ARRAY MUTATION
    // ======================================

    runScenario('ARR_MOD_012 - Original array mutation', () => {

        const original = ['HR', 'QA'];

        const reference = original;

        reference.push('DEV');

        assert.deepEqual(original, [
            'HR', 'QA', 'DEV'
        ]);

        reference.shift();

        assert.deepEqual(original, [
            'QA', 'DEV'
        ]);

        assert.equal(original, reference);

        console.log('Original:', original);

        console.log('Reference:', reference);
    });


    // ======================================
    // ARR_MOD_013 - PRESERVE ORIGINAL DATA
    // ======================================

    runScenario('ARR_MOD_013 - Preserve original dataset', () => {

        const original = ['HR', 'QA', 'DEV'];

        const copy = [...original];

        copy.push('FIN');

        copy.shift();

        console.log('Original:', original);

        console.log('Modified copy:', copy);

        assert.deepEqual(original, [
            'HR', 'QA', 'DEV'
        ]);

        assert.deepEqual(copy, [
            'QA', 'DEV', 'FIN'
        ]);

        assert.notEqual(original, copy);
    });


    // ======================================
    // ARR_MOD_014 - SPREAD OPERATOR
    // ======================================

    runScenario('ARR_MOD_014 - Non-mutating addition', () => {

        const original = ['HR', 'QA'];

        const append = [...original, 'DEV'];

        const prepend = ['FIN', ...original];

        console.log('Original:', original);

        console.log('Appended:', append);

        console.log('Prepended:', prepend);

        assert.deepEqual(original, [
            'HR', 'QA'
        ]);

        assert.deepEqual(append, [
            'HR', 'QA', 'DEV'
        ]);

        assert.deepEqual(prepend, [
            'FIN', 'HR', 'QA'
        ]);
    });


    // ======================================
    // ARR_MOD_015 - STACK IMPLEMENTATION
    // ======================================

    runScenario('ARR_MOD_015 - Stack LIFO', () => {

        const navigationStack = [];

        navigationStack.push('Login');

        navigationStack.push('Dashboard');

        navigationStack.push('Employee Profile');

        console.log('Navigation history:', navigationStack);

        const firstRemoved = navigationStack.pop();

        const secondRemoved = navigationStack.pop();

        assert.equal(firstRemoved, 'Employee Profile');

        assert.equal(secondRemoved, 'Dashboard');

        assert.deepEqual(navigationStack, ['Login']);

        console.log('First removed:', firstRemoved);

        console.log('Second removed:', secondRemoved);

        console.log('Remaining:', navigationStack);
    });


    // ======================================
    // ARR_MOD_016 - QUEUE IMPLEMENTATION
    // ======================================

    runScenario('ARR_MOD_016 - Queue FIFO', () => {

        const leaveRequests = [];

        leaveRequests.push('REQ001');

        leaveRequests.push('REQ002');

        leaveRequests.push('REQ003');

        const firstProcessed = leaveRequests.shift();

        const secondProcessed = leaveRequests.shift();

        assert.equal(firstProcessed, 'REQ001');

        assert.equal(secondProcessed, 'REQ002');

        assert.deepEqual(leaveRequests, ['REQ003']);

        console.log('First processed:', firstProcessed);

        console.log('Second processed:', secondProcessed);

        console.log('Pending requests:', leaveRequests);
    });


    // ======================================
    // ARR_MOD_017 - AUTOMATION TEST QUEUE
    // ======================================

    runScenario('ARR_MOD_017 - Automation execution queue', () => {

        const pendingTests = [
            { id: 'TC001', name: 'Verify login' },
            { id: 'TC002', name: 'Verify registration' },
            { id: 'TC003', name: 'Verify payroll' }
        ];

        const completedTests = [];

        // Add a high-priority test at the beginning.

        pendingTests.unshift({
            id: 'TC000',
            name: 'Verify application availability'
        });

        // Add another test at the end.

        pendingTests.push({
            id: 'TC004',
            name: 'Verify logout'
        });

        assert.equal(pendingTests.length, 5);

        // Simulate processing the test queue.

        while (pendingTests.length > 0) {

            const currentTest = pendingTests.shift();

            completedTests.push({
                ...currentTest,
                status: 'Simulated'
            });
        }

        assert.equal(pendingTests.length, 0);

        assert.equal(completedTests.length, 5);

        assert.deepEqual(
            completedTests.map(test => test.id),
            ['TC000', 'TC001', 'TC002', 'TC003', 'TC004']
        );

        console.table(completedTests);

        console.log('Pending tests:', pendingTests.length);

        console.log('Processed tests:', completedTests.length);
    });


    // ======================================
    // ARR_MOD_018 - COMBINED EMPLOYEE WORKFLOW
    // ======================================

    runScenario('ARR_MOD_018 - Combined employee workflow', () => {

        const originalEmployees = [
            { id: 'EMP001', salary: 50000 },
            { id: 'EMP002', salary: 40000 },
            { id: 'EMP003', salary: 45000 }
        ];

        const employees = structuredClone(originalEmployees);

        const removedEmployees = [];

        // Register employees.

        employees.push({
            id: 'EMP004',
            salary: 60000
        });

        employees.push({
            id: 'EMP005',
            salary: 35000
        });

        assert.equal(employees.length, 5);

        // Add a priority employee.

        employees.unshift({
            id: 'EMP000',
            salary: 70000
        });

        assert.equal(employees.length, 6);

        assert.equal(employees[0].id, 'EMP000');

        // Remove the most recently appended employee.

        removedEmployees.push(employees.pop());

        // Remove the first employee.

        removedEmployees.push(employees.shift());

        assert.equal(employees.length, 4);

        assert.equal(removedEmployees.length, 2);

        assert.deepEqual(
            employees.map(employee => employee.id),
            ['EMP001', 'EMP002', 'EMP003', 'EMP004']
        );

        assert.deepEqual(
            removedEmployees.map(employee => employee.id),
            ['EMP005', 'EMP000']
        );

        const payroll = employees.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        const removedPayroll = removedEmployees.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        assert.equal(payroll, 195000);

        assert.equal(removedPayroll, 105000);

        // Verify original dataset is unchanged.

        assert.deepEqual(originalEmployees, [
            { id: 'EMP001', salary: 50000 },
            { id: 'EMP002', salary: 40000 },
            { id: 'EMP003', salary: 45000 }
        ]);

        console.log('Remaining employees:');

        console.table(employees);

        console.log('Removed employees:');

        console.table(removedEmployees);

        console.log('Remaining payroll:', payroll);

        console.log('Removed payroll:', removedPayroll);

        console.log('Original employees:', originalEmployees.length);
    });


    // ======================================
    // FINAL VALIDATION
    // ======================================

    assert.equal(completedScenarios, 18);

    console.log('\n==============================');
    console.log('LESSON 27.3 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Push Single Element: PASS');
    console.log('Push Multiple Elements: PASS');
    console.log('Push Return Value: PASS');
    console.log('Pop Element: PASS');
    console.log('Pop Empty Array: PASS');
    console.log('Unshift Single Element: PASS');
    console.log('Unshift Multiple Elements: PASS');
    console.log('Unshift Return Value: PASS');
    console.log('Shift Element: PASS');
    console.log('Shift Empty Array: PASS');
    console.log('Array of Objects: PASS');
    console.log('Original Array Mutation: PASS');
    console.log('Original Dataset Preservation: PASS');
    console.log('Spread Operator: PASS');
    console.log('Stack LIFO: PASS');
    console.log('Queue FIFO: PASS');
    console.log('Automation Execution Queue: PASS');
    console.log('Combined Employee Workflow: PASS');

    console.log('==============================');
    console.log('Adding and Removing Array Elements Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.4 - ARRAY SEARCHING METHODS
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    // ARR_SEARCH_001 - Existing value

    runScenario('ARR_SEARCH_001 - Existing value', () => {

        const departments = ['HR', 'QA', 'DEV'];

        assert.equal(departments.includes('QA'), true);
        assert.equal(departments.includes('HR'), true);

        console.log('QA exists:', departments.includes('QA'));
    });

    // ARR_SEARCH_002 - Nonexistent value

    runScenario('ARR_SEARCH_002 - Nonexistent value', () => {

        const departments = ['HR', 'QA', 'DEV'];

        assert.equal(departments.includes('Sales'), false);

        console.log('Sales exists:', departments.includes('Sales'));
    });

    // ARR_SEARCH_003 - Case-sensitive searching

    runScenario('ARR_SEARCH_003 - Case-sensitive searching', () => {

        const departments = ['HR', 'QA', 'DEV'];

        assert.equal(departments.includes('QA'), true);
        assert.equal(departments.includes('qa'), false);
        assert.equal(departments.indexOf('Qa'), -1);

        console.log('Uppercase QA: Found');
        console.log('Lowercase qa: Not found');
    });

    // ARR_SEARCH_004 - Case-insensitive searching

    runScenario('ARR_SEARCH_004 - Case-insensitive searching', () => {

        const departments = ['HR', 'QA', 'DEV'];

        const normalized = departments.map(
            value => value.toLowerCase()
        );

        const searchValue = 'Qa';

        assert.equal(
            normalized.includes(searchValue.toLowerCase()),
            true
        );

        assert.equal(normalized.indexOf('qa'), 1);

        // Original data remains unchanged.

        assert.deepEqual(departments, ['HR', 'QA', 'DEV']);

        console.log('Normalized departments:', normalized);
    });

    // ARR_SEARCH_005 - First occurrence

    runScenario('ARR_SEARCH_005 - First occurrence', () => {

        const departments = ['HR', 'QA', 'DEV', 'QA'];

        const index = departments.indexOf('QA');

        assert.equal(index, 1);
        assert.equal(departments[index], 'QA');

        console.log('First QA index:', index);
    });

    // ARR_SEARCH_006 - Missing index

    runScenario('ARR_SEARCH_006 - Missing index', () => {

        const employees = ['Robert', 'Sarah', 'David'];

        const index = employees.indexOf('Michael');

        assert.equal(index, -1);
        assert.equal(employees.includes('Michael'), false);

        console.log('Missing employee index:', index);
    });

    // ARR_SEARCH_007 - Last occurrence

    runScenario('ARR_SEARCH_007 - Last occurrence', () => {

        const departments = ['HR', 'QA', 'DEV', 'QA', 'HR'];

        assert.equal(departments.indexOf('QA'), 1);
        assert.equal(departments.lastIndexOf('QA'), 3);

        assert.equal(departments.indexOf('HR'), 0);
        assert.equal(departments.lastIndexOf('HR'), 4);

        console.log('First QA:', departments.indexOf('QA'));
        console.log('Last QA:', departments.lastIndexOf('QA'));
    });

    // ARR_SEARCH_008 - Starting index

    runScenario('ARR_SEARCH_008 - Starting index', () => {

        const departments = ['HR', 'QA', 'DEV', 'QA', 'FIN'];

        assert.equal(departments.indexOf('QA', 0), 1);
        assert.equal(departments.indexOf('QA', 2), 3);
        assert.equal(departments.indexOf('QA', 4), -1);

        assert.equal(departments.includes('QA', 2), true);
        assert.equal(departments.includes('QA', 4), false);

        console.log('QA search from index 2: Found at index 3');
        console.log('QA search from index 4: Not found');
    });

    // ARR_SEARCH_009 - Negative starting indexes

    runScenario('ARR_SEARCH_009 - Negative starting indexes', () => {

        const departments = ['HR', 'QA', 'DEV', 'QA', 'FIN'];

        assert.equal(departments.indexOf('QA', -2), 3);
        assert.equal(departments.indexOf('QA', -1), -1);

        assert.equal(departments.includes('FIN', -1), true);
        assert.equal(departments.includes('HR', -2), false);

        console.log('QA starting at -2:',
            departments.indexOf('QA', -2));
    });

    // ARR_SEARCH_010 - Backward searching

    runScenario('ARR_SEARCH_010 - Backward searching', () => {

        const departments = ['HR', 'QA', 'DEV', 'QA', 'HR'];

        assert.equal(departments.lastIndexOf('HR'), 4);
        assert.equal(departments.lastIndexOf('HR', 3), 0);

        assert.equal(departments.lastIndexOf('QA', 2), 1);
        assert.equal(departments.lastIndexOf('QA', -3), 1);

        assert.equal(departments.lastIndexOf('Sales'), -1);

        console.log('Backward search validation completed');
    });

    // ARR_SEARCH_011 - Empty arrays

    runScenario('ARR_SEARCH_011 - Empty arrays', () => {

        const employees = [];

        assert.equal(employees.includes('Robert'), false);
        assert.equal(employees.indexOf('Robert'), -1);
        assert.equal(employees.lastIndexOf('Robert'), -1);

        console.log('Empty array searches returned expected results');
    });

    // ARR_SEARCH_012 - Numeric and boolean values

    runScenario('ARR_SEARCH_012 - Numeric and boolean values', () => {

        const salaries = [50000, 40000, 45000, 50000];
        const statuses = [true, false, true];

        assert.equal(salaries.includes(50000), true);
        assert.equal(salaries.includes('50000'), false);

        assert.equal(salaries.indexOf(50000), 0);
        assert.equal(salaries.lastIndexOf(50000), 3);

        assert.equal(statuses.includes(false), true);
        assert.equal(statuses.indexOf(false), 1);
        assert.equal(statuses.includes(1), false);

        console.log('No automatic type conversion during search');
    });

    // ARR_SEARCH_013 - Null and undefined

    runScenario('ARR_SEARCH_013 - Null and undefined', () => {

        const values = ['EMP001', null, undefined, 0, false];

        assert.equal(values.includes(null), true);
        assert.equal(values.includes(undefined), true);

        assert.equal(values.indexOf(null), 1);
        assert.equal(values.indexOf(undefined), 2);

        assert.equal(values.indexOf(0), 3);
        assert.equal(values.indexOf(false), 4);

        console.log('Null index:', values.indexOf(null));
        console.log('Undefined index:', values.indexOf(undefined));
    });

    // ARR_SEARCH_014 - NaN search behavior

    runScenario('ARR_SEARCH_014 - NaN search behavior', () => {

        const values = [10, NaN, 20];

        assert.equal(values.includes(NaN), true);
        assert.equal(values.indexOf(NaN), -1);
        assert.equal(values.lastIndexOf(NaN), -1);

        console.log('includes(NaN):', values.includes(NaN));
        console.log('indexOf(NaN):', values.indexOf(NaN));
    });

    // ARR_SEARCH_015 - Duplicate detection

    runScenario('ARR_SEARCH_015 - Duplicate employee IDs', () => {

        const employeeIds = [
            'EMP001',
            'EMP002',
            'EMP003',
            'EMP002',
            'EMP004',
            'EMP001'
        ];

        const duplicates = [];

        for (const id of employeeIds) {

            const first = employeeIds.indexOf(id);
            const last = employeeIds.lastIndexOf(id);

            if (first !== last && !duplicates.includes(id)) {
                duplicates.push(id);
            }
        }

        assert.deepEqual(duplicates, ['EMP001', 'EMP002']);
        assert.equal(duplicates.length, 2);

        console.log('Duplicate employee IDs:', duplicates);
    });

    // ARR_SEARCH_016 - Object references

    runScenario('ARR_SEARCH_016 - Object reference searching', () => {

        const employee = {
            id: 'EMP001',
            name: 'Robert'
        };

        const employees = [employee];

        const sameDetails = {
            id: 'EMP001',
            name: 'Robert'
        };

        assert.equal(employees.includes(employee), true);
        assert.equal(employees.indexOf(employee), 0);

        assert.equal(employees.includes(sameDetails), false);
        assert.equal(employees.indexOf(sameDetails), -1);

        // Search using a primitive property instead.

        const ids = employees.map(record => record.id);

        assert.equal(ids.includes('EMP001'), true);

        console.log('Same reference: Found');
        console.log('Separate object with same details: Not found');
        console.log('Employee ID search: Found');
    });

    // ARR_SEARCH_017 - Dropdown validation

    runScenario('ARR_SEARCH_017 - Dropdown validation', () => {

        // Simulated browser dropdown values.

        const actualOptions = ['', 'HR', 'QA', 'DEV', 'FIN'];

        const mandatoryOptions = ['HR', 'QA', 'DEV', 'FIN'];

        for (const option of mandatoryOptions) {

            assert.equal(
                actualOptions.includes(option),
                true,
                'Missing dropdown option: ' + option
            );
        }

        assert.equal(actualOptions.includes('Admin'), false);
        assert.equal(actualOptions.indexOf('HR'), 1);
        assert.equal(actualOptions.indexOf('FIN'), 4);

        console.log('All mandatory dropdown options exist');
    });

    // ARR_SEARCH_018 - Employee record validation

    runScenario('ARR_SEARCH_018 - Employee record validation', () => {

        const employees = [
            { id: 'EMP001', name: 'Robert', salary: 50000 },
            { id: 'EMP002', name: 'Sarah', salary: 40000 },
            { id: 'EMP003', name: 'David', salary: 45000 }
        ];

        const employeeIds = employees.map(
            employee => employee.id
        );

        function getEmployee(id) {

            const index = employeeIds.indexOf(id);

            return index === -1
                ? null
                : employees[index];
        }

        assert.deepEqual(getEmployee('EMP002'), {
            id: 'EMP002',
            name: 'Sarah',
            salary: 40000
        });

        assert.equal(getEmployee('EMP999'), null);

        console.log('EMP002:', getEmployee('EMP002'));
        console.log('EMP999:', getEmployee('EMP999'));
    });

    // ARR_SEARCH_019 - Dataset comparison

    runScenario('ARR_SEARCH_019 - Dataset comparison', () => {

        const expectedIds = [
            'EMP001', 'EMP002', 'EMP003', 'EMP004'
        ];

        const actualIds = [
            'EMP001', 'EMP003', 'EMP004', 'EMP005'
        ];

        const missingIds = [];
        const unexpectedIds = [];

        for (const id of expectedIds) {
            if (!actualIds.includes(id)) {
                missingIds.push(id);
            }
        }

        for (const id of actualIds) {
            if (!expectedIds.includes(id)) {
                unexpectedIds.push(id);
            }
        }

        assert.deepEqual(missingIds, ['EMP002']);
        assert.deepEqual(unexpectedIds, ['EMP005']);

        console.log('Missing IDs:', missingIds);
        console.log('Unexpected IDs:', unexpectedIds);
    });

    // ARR_SEARCH_020 - Combined automation validation

    runScenario('ARR_SEARCH_020 - Combined validation', () => {

        const expectedIds = [
            'EMP001',
            'EMP002',
            'EMP003',
            'EMP004',
            'EMP005'
        ];

        const actualIds = [
            'EMP001',
            'EMP002',
            'EMP002',
            'EMP004',
            'EMP006'
        ];

        const originalSnapshot = [...actualIds];

        function validateEmployeeIds(expected, actual) {

            const missing = expected.filter(
                id => !actual.includes(id)
            );

            const unexpected = actual.filter(
                id => !expected.includes(id)
            );

            const duplicates = [];

            for (const id of actual) {

                if (
                    actual.indexOf(id) !== actual.lastIndexOf(id)
                    && !duplicates.includes(id)
                ) {
                    duplicates.push(id);
                }
            }

            return {
                expectedCount: expected.length,
                actualCount: actual.length,
                uniqueActualCount: new Set(actual).size,
                missing,
                unexpected,
                duplicates,
                valid:
                    missing.length === 0
                    && unexpected.length === 0
                    && duplicates.length === 0
                    && expected.length === actual.length
            };
        }

        const invalidResult = validateEmployeeIds(
            expectedIds,
            actualIds
        );

        assert.deepEqual(invalidResult, {
            expectedCount: 5,
            actualCount: 5,
            uniqueActualCount: 4,
            missing: ['EMP003', 'EMP005'],
            unexpected: ['EMP006'],
            duplicates: ['EMP002'],
            valid: false
        });

        console.log('Invalid dataset report:');
        console.log(invalidResult);

        // Validate a corrected dataset.

        const correctedIds = [...expectedIds];

        const validResult = validateEmployeeIds(
            expectedIds,
            correctedIds
        );

        assert.deepEqual(validResult, {
            expectedCount: 5,
            actualCount: 5,
            uniqueActualCount: 5,
            missing: [],
            unexpected: [],
            duplicates: [],
            valid: true
        });

        console.log('Corrected dataset report:');
        console.log(validResult);

        // Verify search operations preserve original data.

        assert.deepEqual(actualIds, originalSnapshot);
    });

    // FINAL VALIDATION

    assert.equal(completedScenarios, 20);

    console.log('\n==============================');
    console.log('LESSON 27.4 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('includes() Validation: PASS');
    console.log('indexOf() Validation: PASS');
    console.log('lastIndexOf() Validation: PASS');
    console.log('Case-Sensitive Searching: PASS');
    console.log('Case-Insensitive Searching: PASS');
    console.log('Starting Index Validation: PASS');
    console.log('Negative Index Validation: PASS');
    console.log('Backward Searching: PASS');
    console.log('Empty Array Searching: PASS');
    console.log('Data Type Validation: PASS');
    console.log('NaN Searching: PASS');
    console.log('Duplicate Detection: PASS');
    console.log('Object Reference Searching: PASS');
    console.log('Dropdown Validation: PASS');
    console.log('Employee Record Validation: PASS');
    console.log('Dataset Comparison: PASS');
    console.log('Combined Automation Validation: PASS');

    console.log('==============================');
    console.log('Array Searching Methods Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.5 - ARRAY ITERATION METHODS
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    // ARR_ITER_001 - Traditional for loop

    runScenario('ARR_ITER_001 - Traditional for loop', () => {

        const employees = ['Robert', 'Sarah', 'David'];
        const collected = [];

        for (let i = 0; i < employees.length; i++) {

            console.log(i, employees[i]);

            collected.push(employees[i]);
        }

        assert.deepEqual(collected, employees);
        assert.equal(collected.length, 3);
    });

    // ARR_ITER_002 - Reverse iteration

    runScenario('ARR_ITER_002 - Reverse iteration', () => {

        const departments = ['HR', 'QA', 'DEV', 'FIN'];
        const reversed = [];

        for (let i = departments.length - 1; i >= 0; i--) {

            reversed.push(departments[i]);
        }

        console.log('Reverse order:', reversed);

        assert.deepEqual(reversed, [
            'FIN', 'DEV', 'QA', 'HR'
        ]);

        assert.deepEqual(departments, [
            'HR', 'QA', 'DEV', 'FIN'
        ]);
    });

    // ARR_ITER_003 - for...of iteration

    runScenario('ARR_ITER_003 - for...of iteration', () => {

        const salaries = [50000, 40000, 45000];

        let total = 0;

        for (const salary of salaries) {
            total += salary;
        }

        console.log('Total payroll:', total);

        assert.equal(total, 135000);
    });

    // ARR_ITER_004 - forEach() iteration

    runScenario('ARR_ITER_004 - forEach iteration', () => {

        const employees = ['Robert', 'Sarah', 'David'];
        const collected = [];

        employees.forEach(employee => {

            console.log(employee);

            collected.push(employee);
        });

        assert.deepEqual(collected, employees);
    });

    // ARR_ITER_005 - Callback arguments

    runScenario('ARR_ITER_005 - Callback arguments', () => {

        const departments = ['HR', 'QA', 'DEV'];
        const results = [];

        departments.forEach((value, index, array) => {

            assert.equal(array, departments);

            results.push({
                index,
                value,
                length: array.length
            });
        });

        assert.deepEqual(results, [
            { index: 0, value: 'HR', length: 3 },
            { index: 1, value: 'QA', length: 3 },
            { index: 2, value: 'DEV', length: 3 }
        ]);

        console.table(results);
    });

    // ARR_ITER_006 - forEach return value

    runScenario('ARR_ITER_006 - forEach return value', () => {

        const salaries = [50000, 40000, 45000];
        const revised = [];

        const result = salaries.forEach(salary => {

            revised.push(salary + 5000);

            return salary + 5000;
        });

        console.log('Returned value:', result);
        console.log('Collected salaries:', revised);

        assert.equal(result, undefined);

        assert.deepEqual(revised, [
            55000, 45000, 50000
        ]);

        assert.deepEqual(salaries, [
            50000, 40000, 45000
        ]);
    });

    // ARR_ITER_007 - entries()

    runScenario('ARR_ITER_007 - entries iteration', () => {

        const employees = ['Robert', 'Sarah', 'David'];
        const collected = [];

        for (const [index, employee] of employees.entries()) {

            collected.push([index, employee]);
        }

        console.log('Entries:', collected);

        assert.deepEqual(collected, [
            [0, 'Robert'],
            [1, 'Sarah'],
            [2, 'David']
        ]);
    });

    // ARR_ITER_008 - keys()

    runScenario('ARR_ITER_008 - keys iteration', () => {

        const departments = ['HR', 'QA', 'DEV', 'FIN'];

        const indexes = [...departments.keys()];

        console.log('Indexes:', indexes);

        assert.deepEqual(indexes, [0, 1, 2, 3]);
    });

    // ARR_ITER_009 - values()

    runScenario('ARR_ITER_009 - values iteration', () => {

        const departments = ['HR', 'QA', 'DEV'];

        const values = Array.from(departments.values());

        console.log('Values:', values);

        assert.deepEqual(values, departments);
        assert.notEqual(values, departments);
    });

    // ARR_ITER_010 - Break statement

    runScenario('ARR_ITER_010 - Break statement', () => {

        const employeeIds = [
            'EMP001', 'EMP002', 'EMP003', 'EMP004'
        ];

        const visited = [];

        let found = false;

        for (const id of employeeIds) {

            visited.push(id);

            if (id === 'EMP003') {
                found = true;
                break;
            }
        }

        assert.equal(found, true);

        assert.deepEqual(visited, [
            'EMP001', 'EMP002', 'EMP003'
        ]);

        console.log('Visited records:', visited);
    });

    // ARR_ITER_011 - Continue statement

    runScenario('ARR_ITER_011 - Continue statement', () => {

        const salaries = [50000, 0, 40000, -1000, 45000];

        const validSalaries = [];

        for (const salary of salaries) {

            if (salary <= 0) {
                continue;
            }

            validSalaries.push(salary);
        }

        console.log('Valid salaries:', validSalaries);

        assert.deepEqual(validSalaries, [
            50000, 40000, 45000
        ]);
    });

    // ARR_ITER_012 - Empty array

    runScenario('ARR_ITER_012 - Empty array iteration', () => {

        const employees = [];

        let iterations = 0;

        for (const employee of employees) {
            iterations++;
        }

        employees.forEach(() => {
            iterations++;
        });

        assert.equal(iterations, 0);

        console.log('Total iterations:', iterations);
    });

    // ARR_ITER_013 - Employee objects

    runScenario('ARR_ITER_013 - Employee objects', () => {

        const employees = [
            { id: 'EMP001', name: 'Robert', active: true },
            { id: 'EMP002', name: 'Sarah', active: true },
            { id: 'EMP003', name: 'David', active: false }
        ];

        const activeEmployees = [];
        const inactiveEmployees = [];

        employees.forEach(employee => {

            if (employee.active) {

                activeEmployees.push(employee.id);

            } else {

                inactiveEmployees.push(employee.id);
            }
        });

        assert.deepEqual(activeEmployees, [
            'EMP001', 'EMP002'
        ]);

        assert.deepEqual(inactiveEmployees, [
            'EMP003'
        ]);

        console.log('Active:', activeEmployees);
        console.log('Inactive:', inactiveEmployees);
    });

    // ARR_ITER_014 - Nested arrays

    runScenario('ARR_ITER_014 - Nested arrays', () => {

        const departments = [
            ['Robert', 'Sarah'],
            ['David', 'Emily'],
            ['James', 'Michael']
        ];

        const employees = [];

        for (const department of departments) {

            for (const employee of department) {

                employees.push(employee);
            }
        }

        assert.deepEqual(employees, [
            'Robert', 'Sarah',
            'David', 'Emily',
            'James', 'Michael'
        ]);

        assert.equal(employees.length, 6);

        console.log('All employees:', employees);
    });

    // ARR_ITER_015 - Sparse arrays

    runScenario('ARR_ITER_015 - Sparse array iteration', () => {

        const values = [10, , 30];

        const forEachResults = [];
        const forOfResults = [];

        values.forEach(value => {

            forEachResults.push(value);
        });

        for (const value of values) {

            forOfResults.push(value);
        }

        assert.deepEqual(forEachResults, [
            10, 30
        ]);

        assert.deepEqual(forOfResults, [
            10, undefined, 30
        ]);

        assert.equal(values.length, 3);
        assert.equal(1 in values, false);

        console.log('forEach results:', forEachResults);
        console.log('for...of results:', forOfResults);
    });

    // ARR_ITER_016 - Validation errors

    runScenario('ARR_ITER_016 - Collect validation errors', () => {

        const employees = [
            { id: 'EMP001', name: 'Robert', salary: 50000 },
            { id: 'EMP002', name: '', salary: 40000 },
            { id: 'EMP003', name: 'David', salary: 0 },
            { id: 'EMP004', name: '', salary: -5000 }
        ];

        const errors = [];

        employees.forEach(employee => {

            if (!employee.name.trim()) {

                errors.push(
                    employee.id + ': Name is required'
                );
            }

            if (
                !Number.isFinite(employee.salary) ||
                employee.salary <= 0
            ) {

                errors.push(
                    employee.id + ': Invalid salary'
                );
            }
        });

        assert.deepEqual(errors, [
            'EMP002: Name is required',
            'EMP003: Invalid salary',
            'EMP004: Name is required',
            'EMP004: Invalid salary'
        ]);

        assert.equal(errors.length, 4);

        console.log('Validation errors:', errors);
    });

    // ARR_ITER_017 - Dataset comparison

    runScenario('ARR_ITER_017 - Dataset comparison', () => {

        const expected = [
            { id: 'EMP001', salary: 50000 },
            { id: 'EMP002', salary: 40000 },
            { id: 'EMP003', salary: 45000 }
        ];

        const actual = [
            { id: 'EMP001', salary: 50000 },
            { id: 'EMP002', salary: 42000 },
            { id: 'EMP003', salary: 45000 }
        ];

        const mismatches = [];

        assert.equal(actual.length, expected.length);

        for (const [index, record] of expected.entries()) {

            assert.equal(actual[index].id, record.id);

            if (actual[index].salary !== record.salary) {

                mismatches.push({
                    id: record.id,
                    expected: record.salary,
                    actual: actual[index].salary
                });
            }
        }

        assert.deepEqual(mismatches, [
            {
                id: 'EMP002',
                expected: 40000,
                actual: 42000
            }
        ]);

        console.table(mismatches);
    });

    // ARR_ITER_018 - Combined payroll validation

    runScenario('ARR_ITER_018 - Combined payroll validation', () => {

        const employees = [
            {
                id: 'EMP001',
                department: 'DEV',
                salary: 50000,
                leave: 12,
                active: true
            },
            {
                id: 'EMP002',
                department: 'QA',
                salary: 40000,
                leave: 5,
                active: true
            },
            {
                id: 'EMP003',
                department: 'HR',
                salary: 45000,
                leave: 8,
                active: false
            },
            {
                id: 'EMP004',
                department: 'DEV',
                salary: 60000,
                leave: 10,
                active: true
            },
            {
                id: 'EMP005',
                department: 'QA',
                salary: 35000,
                leave: 10,
                active: false
            },
            {
                id: 'EMP006',
                department: 'FIN',
                salary: 70000,
                leave: 15,
                active: true
            }
        ];

        const originalSnapshot = structuredClone(employees);

        let totalPayroll = 0;
        let activePayroll = 0;
        let inactivePayroll = 0;
        let totalLeave = 0;
        let activeCount = 0;

        const departmentPayroll = {};

        const employeeIds = [];

        for (const employee of employees) {

            employeeIds.push(employee.id);

            totalPayroll += employee.salary;

            totalLeave += employee.leave;

            departmentPayroll[employee.department] =
                (departmentPayroll[employee.department] ?? 0)
                + employee.salary;

            if (employee.active) {

                activeCount++;

                activePayroll += employee.salary;

            } else {

                inactivePayroll += employee.salary;
            }
        }

        const summary = {
            totalEmployees: employees.length,
            activeEmployees: activeCount,
            inactiveEmployees: employees.length - activeCount,
            totalPayroll,
            activePayroll,
            inactivePayroll,
            annualPayroll: totalPayroll * 12,
            totalLeave
        };

        assert.deepEqual(summary, {
            totalEmployees: 6,
            activeEmployees: 4,
            inactiveEmployees: 2,
            totalPayroll: 300000,
            activePayroll: 220000,
            inactivePayroll: 80000,
            annualPayroll: 3600000,
            totalLeave: 60
        });

        assert.deepEqual(departmentPayroll, {
            DEV: 110000,
            QA: 75000,
            HR: 45000,
            FIN: 70000
        });

        assert.equal(new Set(employeeIds).size, 6);

        assert.equal(
            activePayroll + inactivePayroll,
            totalPayroll
        );

        // Verify original employee data is unchanged.

        assert.deepEqual(employees, originalSnapshot);

        console.log('Employee summary:');
        console.table(summary);

        console.log('Department payroll:');
        console.table(departmentPayroll);
    });

    // ======================================
    // FINAL VALIDATION
    // ======================================

    assert.equal(completedScenarios, 18);

    console.log('\n==============================');
    console.log('LESSON 27.5 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Traditional For Loop: PASS');
    console.log('Reverse Iteration: PASS');
    console.log('For...of Iteration: PASS');
    console.log('ForEach Iteration: PASS');
    console.log('Callback Arguments: PASS');
    console.log('ForEach Return Value: PASS');
    console.log('Entries Iteration: PASS');
    console.log('Keys Iteration: PASS');
    console.log('Values Iteration: PASS');
    console.log('Break Statement: PASS');
    console.log('Continue Statement: PASS');
    console.log('Empty Array Iteration: PASS');
    console.log('Employee Objects: PASS');
    console.log('Nested Arrays: PASS');
    console.log('Sparse Arrays: PASS');
    console.log('Validation Error Collection: PASS');
    console.log('Dataset Comparison: PASS');
    console.log('Combined Payroll Validation: PASS');

    console.log('==============================');
    console.log('Array Iteration Methods Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.6 - ARRAY MAP METHOD
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    // Common employee test data

    const employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV',
          salary: 50000, leave: 12, active: true },

        { id: 'EMP002', name: 'Sarah', department: 'QA',
          salary: 40000, leave: 5, active: true },

        { id: 'EMP003', name: 'David', department: 'HR',
          salary: 45000, leave: 8, active: false },

        { id: 'EMP004', name: 'James', department: 'DEV',
          salary: 60000, leave: 10, active: true },

        { id: 'EMP005', name: 'Emily', department: 'QA',
          salary: 35000, leave: 10, active: false },

        { id: 'EMP006', name: 'Michael', department: 'FIN',
          salary: 70000, leave: 15, active: true }
    ];

    const originalSnapshot = structuredClone(employees);

    // ARR_MAP_001 - Double numeric values

    runScenario('ARR_MAP_001 - Double numeric values', () => {

        const numbers = [1, 2, 3, 4, 5];

        const doubled = numbers.map(number => number * 2);

        assert.deepEqual(doubled, [2, 4, 6, 8, 10]);

        assert.deepEqual(numbers, [1, 2, 3, 4, 5]);

        assert.equal(doubled.length, numbers.length);

        console.log('Original:', numbers);
        console.log('Doubled:', doubled);
    });

    // ARR_MAP_002 - Salary increments

    runScenario('ARR_MAP_002 - Salary increments', () => {

        const salaries = [50000, 40000, 45000];

        const revised = salaries.map(
            salary => Math.round(salary * 1.10)
        );

        assert.deepEqual(revised, [
            55000, 44000, 49500
        ]);

        assert.deepEqual(salaries, [
            50000, 40000, 45000
        ]);

        console.log('Revised salaries:', revised);
    });

    // ARR_MAP_003 - Uppercase conversion

    runScenario('ARR_MAP_003 - Uppercase conversion', () => {

        const departments = ['hr', 'qa', 'dev', 'fin'];

        const result = departments.map(
            department => department.toUpperCase()
        );

        assert.deepEqual(result, [
            'HR', 'QA', 'DEV', 'FIN'
        ]);

        console.log('Uppercase departments:', result);
    });

    // ARR_MAP_004 - Normalize strings

    runScenario('ARR_MAP_004 - Normalize strings', () => {

        const values = [' HR ', ' qa ', ' Dev ', ' FIN '];

        const normalized = values.map(
            value => value.trim().toUpperCase()
        );

        assert.deepEqual(normalized, [
            'HR', 'QA', 'DEV', 'FIN'
        ]);

        console.log('Normalized values:', normalized);
    });

    // ARR_MAP_005 - String to number conversion

    runScenario('ARR_MAP_005 - String to number', () => {

        const salaryStrings = [
            '50000', '40000', '45000', '0'
        ];

        const salaries = salaryStrings.map(
            salary => Number(salary)
        );

        assert.deepEqual(salaries, [
            50000, 40000, 45000, 0
        ]);

        assert.equal(
            salaries.every(Number.isFinite),
            true
        );

        console.log('Numeric salaries:', salaries);
    });

    // ARR_MAP_006 - Extract employee properties

    runScenario('ARR_MAP_006 - Extract names and IDs', () => {

        const names = employees.map(
            employee => employee.name
        );

        const ids = employees.map(
            employee => employee.id
        );

        assert.deepEqual(names, [
            'Robert', 'Sarah', 'David',
            'James', 'Emily', 'Michael'
        ]);

        assert.deepEqual(ids, [
            'EMP001', 'EMP002', 'EMP003',
            'EMP004', 'EMP005', 'EMP006'
        ]);

        console.log('Employee names:', names);
        console.log('Employee IDs:', ids);
    });

    // ARR_MAP_007 - Extract salaries

    runScenario('ARR_MAP_007 - Extract salaries', () => {

        const salaries = employees.map(
            employee => employee.salary
        );

        assert.deepEqual(salaries, [
            50000, 40000, 45000,
            60000, 35000, 70000
        ]);

        console.log('Extracted salaries:', salaries);
    });

    // ARR_MAP_008 - Transform objects

    runScenario('ARR_MAP_008 - Transform employee objects', () => {

        const revised = employees.map(employee => ({
            ...employee,
            salary: Math.round(employee.salary * 1.10)
        }));

        assert.equal(revised.length, 6);

        assert.equal(revised[0].salary, 55000);
        assert.equal(revised[5].salary, 77000);

        assert.equal(employees[0].salary, 50000);

        assert.notEqual(revised[0], employees[0]);

        console.table(revised);
    });

    // ARR_MAP_009 - Callback index

    runScenario('ARR_MAP_009 - Callback index', () => {

        const result = employees.map(
            (employee, index) => ({
                serialNumber: index + 1,
                name: employee.name
            })
        );

        assert.deepEqual(result[0], {
            serialNumber: 1,
            name: 'Robert'
        });

        assert.deepEqual(result[5], {
            serialNumber: 6,
            name: 'Michael'
        });

        console.table(result);
    });

    // ARR_MAP_010 - Callback array argument

    runScenario('ARR_MAP_010 - Callback array argument', () => {

        const departments = ['HR', 'QA', 'DEV'];

        const result = departments.map(
            (department, index, array) =>
                `${index + 1}/${array.length} - ${department}`
        );

        assert.deepEqual(result, [
            '1/3 - HR',
            '2/3 - QA',
            '3/3 - DEV'
        ]);

        console.log('Department positions:', result);
    });

    // ARR_MAP_011 - Generate test case IDs

    runScenario('ARR_MAP_011 - Generate test case IDs', () => {

        const scenarios = [
            'Verify login',
            'Verify registration',
            'Verify payroll',
            'Verify logout'
        ];

        const testCases = scenarios.map(
            (scenario, index) => ({
                id: 'TC_' + String(index + 1).padStart(3, '0'),
                name: scenario,
                status: 'Pending'
            })
        );

        assert.equal(testCases.length, 4);

        assert.equal(testCases[0].id, 'TC_001');
        assert.equal(testCases[3].id, 'TC_004');

        assert.equal(
            testCases.every(test => test.status === 'Pending'),
            true
        );

        console.table(testCases);
    });

    // ARR_MAP_012 - Convert boolean statuses

    runScenario('ARR_MAP_012 - Convert boolean statuses', () => {

        const statuses = employees.map(
            employee => employee.active ? 'Active' : 'Inactive'
        );

        assert.deepEqual(statuses, [
            'Active', 'Active', 'Inactive',
            'Active', 'Inactive', 'Active'
        ]);

        console.log('Display statuses:', statuses);
    });

    // ARR_MAP_013 - Conditional transformation

    runScenario('ARR_MAP_013 - Conditional transformation', () => {

        const revised = employees.map(employee => ({
            ...employee,

            salary: employee.active
                ? Math.round(employee.salary * 1.10)
                : employee.salary
        }));

        const salaries = revised.map(
            employee => employee.salary
        );

        assert.deepEqual(salaries, [
            55000, 44000, 45000,
            66000, 35000, 77000
        ]);

        assert.equal(revised.length, employees.length);

        console.log('Conditional salaries:', salaries);
    });

    // ARR_MAP_014 - Empty array

    runScenario('ARR_MAP_014 - Empty array', () => {

        const values = [];

        let callbackCount = 0;

        const result = values.map(value => {
            callbackCount++;
            return value * 2;
        });

        assert.deepEqual(result, []);
        assert.equal(callbackCount, 0);

        console.log('Mapped empty array:', result);
    });

    // ARR_MAP_015 - Missing return

    runScenario('ARR_MAP_015 - Missing return statement', () => {

        const numbers = [10, 20, 30];

        // Incorrect callback: no return value.

        const incorrect = numbers.map(number => {
            number * 2;
        });

        assert.deepEqual(incorrect, [
            undefined, undefined, undefined
        ]);

        // Correct callback.

        const correct = numbers.map(number => {
            return number * 2;
        });

        assert.deepEqual(correct, [20, 40, 60]);

        console.log('Without return:', incorrect);
        console.log('With return:', correct);
    });

    // ARR_MAP_016 - Preserve original data

    runScenario('ARR_MAP_016 - Preserve original dataset', () => {

        const transformed = employees.map(employee => ({
            ...employee,
            salary: employee.salary + 5000
        }));

        transformed[0].name = 'Modified Employee';

        transformed[0].salary = 999999;

        assert.equal(employees[0].name, 'Robert');
        assert.equal(employees[0].salary, 50000);

        assert.deepEqual(employees, originalSnapshot);

        console.log('Original dataset preserved');
    });

    // ARR_MAP_017 - Transform simulated API response

    runScenario('ARR_MAP_017 - API response transformation', () => {

        const apiResponse = {
            success: true,
            data: [
                {
                    employee_id: 'EMP001',
                    employee_name: ' Robert ',
                    monthly_salary: '50000',
                    is_active: 1
                },
                {
                    employee_id: 'EMP002',
                    employee_name: ' Sarah ',
                    monthly_salary: '40000',
                    is_active: 0
                }
            ]
        };

        const normalized = apiResponse.data.map(record => ({
            id: record.employee_id,
            name: record.employee_name.trim(),
            salary: Number(record.monthly_salary),
            active: record.is_active === 1
        }));

        assert.deepEqual(normalized, [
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
                active: false
            }
        ]);

        console.table(normalized);
    });

    // ARR_MAP_018 - Prepare automation test data

    runScenario('ARR_MAP_018 - Prepare test data', () => {

        const testData = employees.map(employee => ({
            employeeId: employee.id,
            employeeName: employee.name,
            email: employee.name.toLowerCase() + '@example.com',
            department: employee.department,
            monthlySalary: String(employee.salary),
            expectedStatus: employee.active
                ? 'Active'
                : 'Inactive'
        }));

        assert.equal(testData.length, 6);

        assert.deepEqual(testData[0], {
            employeeId: 'EMP001',
            employeeName: 'Robert',
            email: 'robert@example.com',
            department: 'DEV',
            monthlySalary: '50000',
            expectedStatus: 'Active'
        });

        assert.equal(testData[2].expectedStatus, 'Inactive');

        assert.equal(
            new Set(testData.map(record => record.email)).size,
            6
        );

        console.table(testData);
    });

    // ARR_MAP_019 - Nested array transformation

    runScenario('ARR_MAP_019 - Nested arrays', () => {

        const salaries = [
            [50000, 40000],
            [45000, 60000],
            [35000, 70000]
        ];

        const annualSalaries = salaries.map(
            department =>
                department.map(salary => salary * 12)
        );

        assert.deepEqual(annualSalaries, [
            [600000, 480000],
            [540000, 720000],
            [420000, 840000]
        ]);

        assert.deepEqual(salaries, [
            [50000, 40000],
            [45000, 60000],
            [35000, 70000]
        ]);

        console.log('Annual salaries:', annualSalaries);
    });

    // ARR_MAP_020 - Combined payroll transformation

    runScenario('ARR_MAP_020 - Combined payroll transformation', () => {

        // Active employees receive a 10% increment.
        // Inactive employee salaries remain unchanged.

        const revisedEmployees = employees.map(employee => {

            const increment = employee.active
                ? Math.round(employee.salary * 0.10)
                : 0;

            const revisedSalary = employee.salary + increment;

            return {
                id: employee.id,
                name: employee.name,
                department: employee.department,
                originalSalary: employee.salary,
                increment,
                revisedSalary,
                annualSalary: revisedSalary * 12,
                status: employee.active ? 'Active' : 'Inactive'
            };
        });

        const originalPayroll = revisedEmployees.reduce(
            (sum, employee) => sum + employee.originalSalary,
            0
        );

        const totalIncrement = revisedEmployees.reduce(
            (sum, employee) => sum + employee.increment,
            0
        );

        const revisedPayroll = revisedEmployees.reduce(
            (sum, employee) => sum + employee.revisedSalary,
            0
        );

        const annualPayroll = revisedEmployees.reduce(
            (sum, employee) => sum + employee.annualSalary,
            0
        );

        assert.equal(revisedEmployees.length, 6);

        assert.equal(originalPayroll, 300000);
        assert.equal(totalIncrement, 22000);
        assert.equal(revisedPayroll, 322000);
        assert.equal(annualPayroll, 3864000);

        assert.deepEqual(
            revisedEmployees.map(employee => employee.increment),
            [5000, 4000, 0, 6000, 0, 7000]
        );

        assert.deepEqual(
            revisedEmployees.map(employee => employee.revisedSalary),
            [55000, 44000, 45000, 66000, 35000, 77000]
        );

        assert.equal(
            originalPayroll + totalIncrement,
            revisedPayroll
        );

        assert.deepEqual(employees, originalSnapshot);

        console.table(revisedEmployees);

        console.log('Original payroll:', originalPayroll);
        console.log('Total increment:', totalIncrement);
        console.log('Revised payroll:', revisedPayroll);
        console.log('Annual payroll:', annualPayroll);
    });

    // FINAL VALIDATION

    assert.equal(completedScenarios, 20);

    assert.deepEqual(employees, originalSnapshot);

    console.log('\n==============================');
    console.log('LESSON 27.6 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Numeric Transformation: PASS');
    console.log('Salary Increment: PASS');
    console.log('String Transformation: PASS');
    console.log('String Normalization: PASS');
    console.log('Number Conversion: PASS');
    console.log('Object Property Extraction: PASS');
    console.log('Object Transformation: PASS');
    console.log('Callback Index: PASS');
    console.log('Callback Array Argument: PASS');
    console.log('Test Case Generation: PASS');
    console.log('Boolean Status Conversion: PASS');
    console.log('Conditional Transformation: PASS');
    console.log('Empty Array Validation: PASS');
    console.log('Return Value Validation: PASS');
    console.log('Original Dataset Preservation: PASS');
    console.log('API Response Transformation: PASS');
    console.log('Automation Test Data Preparation: PASS');
    console.log('Nested Array Transformation: PASS');
    console.log('Combined Payroll Transformation: PASS');

    console.log('==============================');
    console.log('Array Map Method Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.7 - ARRAY FILTER METHOD
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    // Common employee test data

    const employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV',
          salary: 50000, leave: 12, active: true },

        { id: 'EMP002', name: 'Sarah', department: 'QA',
          salary: 40000, leave: 5, active: true },

        { id: 'EMP003', name: 'David', department: 'HR',
          salary: 45000, leave: 8, active: false },

        { id: 'EMP004', name: 'James', department: 'DEV',
          salary: 60000, leave: 10, active: true },

        { id: 'EMP005', name: 'Emily', department: 'QA',
          salary: 35000, leave: 10, active: false },

        { id: 'EMP006', name: 'Michael', department: 'FIN',
          salary: 70000, leave: 15, active: true }
    ];

    const originalSnapshot = structuredClone(employees);

    const getIds = records =>
        records.map(employee => employee.id);

    // ARR_FILTER_001 - Even numbers

    runScenario('ARR_FILTER_001 - Even numbers', () => {

        const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

        const evenNumbers = numbers.filter(
            number => number % 2 === 0
        );

        assert.deepEqual(evenNumbers, [2, 4, 6, 8]);

        console.log('Even numbers:', evenNumbers);
    });

    // ARR_FILTER_002 - Odd numbers

    runScenario('ARR_FILTER_002 - Odd numbers', () => {

        const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

        const oddNumbers = numbers.filter(
            number => number % 2 !== 0
        );

        assert.deepEqual(oddNumbers, [1, 3, 5, 7]);

        console.log('Odd numbers:', oddNumbers);
    });

    // ARR_FILTER_003 - Salary threshold

    runScenario('ARR_FILTER_003 - Salary threshold', () => {

        const salaries = [
            50000, 40000, 45000, 60000, 35000, 70000
        ];

        const result = salaries.filter(
            salary => salary >= 50000
        );

        assert.deepEqual(result, [
            50000, 60000, 70000
        ]);

        assert.equal(salaries.length, 6);

        console.log('Matching salaries:', result);
    });

    // ARR_FILTER_004 - Salary range

    runScenario('ARR_FILTER_004 - Salary range', () => {

        const result = employees.filter(
            employee =>
                employee.salary >= 40000 &&
                employee.salary <= 60000
        );

        assert.deepEqual(getIds(result), [
            'EMP001', 'EMP002', 'EMP003', 'EMP004'
        ]);

        console.table(result);
    });

    // ARR_FILTER_005 - Filter strings

    runScenario('ARR_FILTER_005 - Filter strings', () => {

        const departments = [
            'HR', 'QA', 'DEV', 'FIN', 'Sales'
        ];

        const result = departments.filter(
            department => department.length > 2
        );

        assert.deepEqual(result, [
            'DEV', 'FIN', 'Sales'
        ]);

        console.log('Filtered departments:', result);
    });

    // ARR_FILTER_006 - Active employees

    runScenario('ARR_FILTER_006 - Active employees', () => {

        const activeEmployees = employees.filter(
            employee => employee.active
        );

        assert.deepEqual(getIds(activeEmployees), [
            'EMP001', 'EMP002', 'EMP004', 'EMP006'
        ]);

        assert.equal(activeEmployees.length, 4);

        console.table(activeEmployees);
    });

    // ARR_FILTER_007 - Inactive employees

    runScenario('ARR_FILTER_007 - Inactive employees', () => {

        const inactiveEmployees = employees.filter(
            employee => !employee.active
        );

        assert.deepEqual(getIds(inactiveEmployees), [
            'EMP003', 'EMP005'
        ]);

        assert.equal(inactiveEmployees.length, 2);

        console.table(inactiveEmployees);
    });

    // ARR_FILTER_008 - Department records

    runScenario('ARR_FILTER_008 - Department records', () => {

        const qaEmployees = employees.filter(
            employee => employee.department === 'QA'
        );

        assert.deepEqual(getIds(qaEmployees), [
            'EMP002', 'EMP005'
        ]);

        assert.equal(qaEmployees.length, 2);

        console.table(qaEmployees);
    });

    // ARR_FILTER_009 - AND conditions

    runScenario('ARR_FILTER_009 - AND conditions', () => {

        const eligible = employees.filter(
            employee =>
                employee.active &&
                employee.salary >= 50000 &&
                employee.leave >= 10
        );

        assert.deepEqual(getIds(eligible), [
            'EMP001', 'EMP004', 'EMP006'
        ]);

        console.log('Eligible employee IDs:', getIds(eligible));
    });

    // ARR_FILTER_010 - OR conditions

    runScenario('ARR_FILTER_010 - OR conditions', () => {

        const selected = employees.filter(
            employee =>
                employee.department === 'HR' ||
                employee.department === 'QA'
        );

        assert.deepEqual(getIds(selected), [
            'EMP002', 'EMP003', 'EMP005'
        ]);

        console.table(selected);
    });

    // ARR_FILTER_011 - Case-insensitive search

    runScenario('ARR_FILTER_011 - Case-insensitive search', () => {

        const searchText = 'aM';

        const result = employees.filter(
            employee =>
                employee.name.toLowerCase()
                    .includes(searchText.toLowerCase())
        );

        assert.deepEqual(getIds(result), ['EMP004']);

        assert.equal(result[0].name, 'James');

        console.log('Search result:', result);
    });

    // ARR_FILTER_012 - Filter using index

    runScenario('ARR_FILTER_012 - Callback index', () => {

        const departments = [
            'HR', 'QA', 'DEV', 'FIN', 'Sales'
        ];

        const result = departments.filter(
            (department, index) => index % 2 === 0
        );

        assert.deepEqual(result, [
            'HR', 'DEV', 'Sales'
        ]);

        console.log('Even-indexed elements:', result);
    });

    // ARR_FILTER_013 - Callback array argument

    runScenario('ARR_FILTER_013 - Callback array argument', () => {

        const numbers = [10, 20, 30, 40, 50];

        const result = numbers.filter(
            (number, index, array) =>
                index !== 0 &&
                index !== array.length - 1
        );

        assert.deepEqual(result, [20, 30, 40]);

        assert.deepEqual(numbers, [10, 20, 30, 40, 50]);

        console.log('Middle elements:', result);
    });

    // ARR_FILTER_014 - Empty and no matches

    runScenario('ARR_FILTER_014 - Empty and no matches', () => {

        let callbackCount = 0;

        const emptyResult = [].filter(value => {
            callbackCount++;
            return true;
        });

        const noMatches = employees.filter(
            employee => employee.salary > 100000
        );

        assert.deepEqual(emptyResult, []);
        assert.deepEqual(noMatches, []);
        assert.equal(callbackCount, 0);

        console.log('No matching employees:', noMatches);
    });

    // ARR_FILTER_015 - Remove unwanted values

    runScenario('ARR_FILTER_015 - Remove unwanted values', () => {

        const values = [
            'EMP001', null, undefined, '',
            'EMP002', 0, false
        ];

        // Remove only null and undefined.

        const cleaned = values.filter(
            value => value !== null && value !== undefined
        );

        assert.deepEqual(cleaned, [
            'EMP001', '', 'EMP002', 0, false
        ]);

        // Remove all falsy values.

        const truthyValues = values.filter(Boolean);

        assert.deepEqual(truthyValues, [
            'EMP001', 'EMP002'
        ]);

        console.log('Nullish values removed:', cleaned);
        console.log('All falsy values removed:', truthyValues);
    });

    // ARR_FILTER_016 - Remove duplicate values

    runScenario('ARR_FILTER_016 - Remove duplicates', () => {

        const employeeIds = [
            'EMP001', 'EMP002', 'EMP001',
            'EMP003', 'EMP002'
        ];

        const uniqueIds = employeeIds.filter(
            (id, index, array) =>
                array.indexOf(id) === index
        );

        assert.deepEqual(uniqueIds, [
            'EMP001', 'EMP002', 'EMP003'
        ]);

        assert.equal(employeeIds.length, 5);

        console.log('Unique employee IDs:', uniqueIds);
    });

    // ARR_FILTER_017 - Invalid employee records

    runScenario('ARR_FILTER_017 - Invalid employee records', () => {

        const records = [
            { id: 'EMP001', name: 'Robert', salary: 50000 },
            { id: 'EMP002', name: '', salary: 40000 },
            { id: 'EMP003', name: 'David', salary: 0 },
            { id: 'EMP004', name: 'James', salary: -1000 },
            { id: 'EMP005', name: 'Emily', salary: 35000 }
        ];

        const isValid = employee =>
            employee.name.trim().length > 0 &&
            Number.isFinite(employee.salary) &&
            employee.salary > 0;

        const valid = records.filter(isValid);

        const invalid = records.filter(
            employee => !isValid(employee)
        );

        assert.deepEqual(getIds(valid), [
            'EMP001', 'EMP005'
        ]);

        assert.deepEqual(getIds(invalid), [
            'EMP002', 'EMP003', 'EMP004'
        ]);

        assert.equal(valid.length + invalid.length, records.length);

        console.log('Valid records:', getIds(valid));
        console.log('Invalid records:', getIds(invalid));
    });

    // ARR_FILTER_018 - Data preservation

    runScenario('ARR_FILTER_018 - Data preservation', () => {

        const original = [
            { id: 'EMP001', salary: 50000, active: true },
            { id: 'EMP002', salary: 40000, active: false }
        ];

        const filtered = original.filter(
            employee => employee.active
        );

        // filter() returns a new array.

        assert.notEqual(filtered, original);

        // But employee objects retain their references.

        assert.equal(filtered[0], original[0]);

        filtered[0].salary = 55000;

        assert.equal(original[0].salary, 55000);

        // Deep clone to obtain independent objects.

        const independent = structuredClone(filtered);

        independent[0].salary = 60000;

        assert.equal(original[0].salary, 55000);
        assert.equal(independent[0].salary, 60000);

        console.log('Shared object salary:', original[0].salary);
        console.log('Independent object salary:', independent[0].salary);

        assert.deepEqual(employees, originalSnapshot);
    });

    // ARR_FILTER_019 - Automation result filtering

    runScenario('ARR_FILTER_019 - Automation result filtering', () => {

        // Simulated test execution results.

        const results = [
            { id: 'TC001', status: 'Passed', duration: 500 },
            { id: 'TC002', status: 'Failed', duration: 1200 },
            { id: 'TC003', status: 'Passed', duration: 800 },
            { id: 'TC004', status: 'Skipped', duration: 0 },
            { id: 'TC005', status: 'Failed', duration: 1500 },
            { id: 'TC006', status: 'Passed', duration: 600 }
        ];

        const passed = results.filter(
            test => test.status === 'Passed'
        );

        const failed = results.filter(
            test => test.status === 'Failed'
        );

        const skipped = results.filter(
            test => test.status === 'Skipped'
        );

        const slowTests = results.filter(
            test => test.duration > 1000
        );

        assert.equal(passed.length, 3);
        assert.equal(failed.length, 2);
        assert.equal(skipped.length, 1);

        assert.deepEqual(
            failed.map(test => test.id),
            ['TC002', 'TC005']
        );

        assert.deepEqual(
            slowTests.map(test => test.id),
            ['TC002', 'TC005']
        );

        assert.equal(
            passed.length + failed.length + skipped.length,
            results.length
        );

        console.table({
            total: results.length,
            passed: passed.length,
            failed: failed.length,
            skipped: skipped.length,
            slowTests: slowTests.length
        });
    });

    // ARR_FILTER_020 - Combined eligibility validation

    runScenario('ARR_FILTER_020 - Combined eligibility', () => {

        // Simulated increment eligibility criteria:
        // Active employee
        // Salary >= 50000
        // Leave balance >= 10

        const isEligible = employee =>
            employee.active &&
            employee.salary >= 50000 &&
            employee.leave >= 10;

        const eligible = employees.filter(isEligible);

        const ineligible = employees.filter(
            employee => !isEligible(employee)
        );

        const revisedEmployees = eligible.map(employee => ({
            ...employee,
            increment: Math.round(employee.salary * 0.10),
            revisedSalary: Math.round(employee.salary * 1.10)
        }));

        const eligiblePayroll = eligible.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        const totalIncrement = revisedEmployees.reduce(
            (sum, employee) => sum + employee.increment,
            0
        );

        const revisedPayroll = revisedEmployees.reduce(
            (sum, employee) => sum + employee.revisedSalary,
            0
        );

        assert.deepEqual(getIds(eligible), [
            'EMP001', 'EMP004', 'EMP006'
        ]);

        assert.deepEqual(getIds(ineligible), [
            'EMP002', 'EMP003', 'EMP005'
        ]);

        assert.equal(eligible.length, 3);
        assert.equal(ineligible.length, 3);

        assert.equal(eligiblePayroll, 180000);
        assert.equal(totalIncrement, 18000);
        assert.equal(revisedPayroll, 198000);

        assert.deepEqual(
            revisedEmployees.map(employee => employee.revisedSalary),
            [55000, 66000, 77000]
        );

        assert.deepEqual(employees, originalSnapshot);

        console.log('Eligible employees:');
        console.table(revisedEmployees);

        console.log('Ineligible employees:');
        console.table(ineligible);

        console.log('Eligible payroll:', eligiblePayroll);
        console.log('Total increment:', totalIncrement);
        console.log('Revised eligible payroll:', revisedPayroll);
    });

    // FINAL VALIDATION

    assert.equal(completedScenarios, 20);
    assert.deepEqual(employees, originalSnapshot);

    console.log('\n==============================');
    console.log('LESSON 27.7 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Numeric Filtering: PASS');
    console.log('Salary Threshold Filtering: PASS');
    console.log('Salary Range Filtering: PASS');
    console.log('String Filtering: PASS');
    console.log('Active Employee Filtering: PASS');
    console.log('Inactive Employee Filtering: PASS');
    console.log('Department Filtering: PASS');
    console.log('AND Condition Filtering: PASS');
    console.log('OR Condition Filtering: PASS');
    console.log('Case-Insensitive Search: PASS');
    console.log('Callback Index Validation: PASS');
    console.log('Callback Array Validation: PASS');
    console.log('Empty Array Validation: PASS');
    console.log('Unwanted Value Removal: PASS');
    console.log('Duplicate Removal: PASS');
    console.log('Invalid Record Filtering: PASS');
    console.log('Object Reference Validation: PASS');
    console.log('Original Dataset Preservation: PASS');
    console.log('Automation Result Filtering: PASS');
    console.log('Combined Eligibility Validation: PASS');

    console.log('==============================');
    console.log('Array Filter Method Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.8 - ARRAY REDUCE METHOD
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    // Common employee test data

    const employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV',
          salary: 50000, leave: 12, active: true },

        { id: 'EMP002', name: 'Sarah', department: 'QA',
          salary: 40000, leave: 5, active: true },

        { id: 'EMP003', name: 'David', department: 'HR',
          salary: 45000, leave: 8, active: false },

        { id: 'EMP004', name: 'James', department: 'DEV',
          salary: 60000, leave: 10, active: true },

        { id: 'EMP005', name: 'Emily', department: 'QA',
          salary: 35000, leave: 10, active: false },

        { id: 'EMP006', name: 'Michael', department: 'FIN',
          salary: 70000, leave: 15, active: true }
    ];

    const originalSnapshot = structuredClone(employees);

    // ARR_REDUCE_001 - Calculate sum

    runScenario('ARR_REDUCE_001 - Calculate sum', () => {

        const numbers = [10, 20, 30, 40, 50];

        const total = numbers.reduce(
            (sum, number) => sum + number,
            0
        );

        assert.equal(total, 150);

        assert.deepEqual(numbers, [10, 20, 30, 40, 50]);

        console.log('Total:', total);
    });

    // ARR_REDUCE_002 - Calculate product

    runScenario('ARR_REDUCE_002 - Calculate product', () => {

        const numbers = [2, 3, 4, 5];

        const product = numbers.reduce(
            (result, number) => result * number,
            1
        );

        assert.equal(product, 120);

        console.log('Product:', product);
    });

    // ARR_REDUCE_003 - Calculate average

    runScenario('ARR_REDUCE_003 - Calculate average', () => {

        const salaries = [50000, 40000, 45000];

        function calculateAverage(values) {

            if (values.length === 0) {
                return null;
            }

            const total = values.reduce(
                (sum, value) => sum + value,
                0
            );

            return total / values.length;
        }

        assert.equal(calculateAverage(salaries), 45000);

        assert.equal(calculateAverage([]), null);

        console.log('Average salary:', calculateAverage(salaries));
    });

    // ARR_REDUCE_004 - Maximum value

    runScenario('ARR_REDUCE_004 - Maximum value', () => {

        const salaries = [50000, 40000, 45000, 70000];

        const maximum = salaries.reduce(
            (max, salary) => Math.max(max, salary),
            -Infinity
        );

        assert.equal(maximum, 70000);

        console.log('Maximum salary:', maximum);
    });

    // ARR_REDUCE_005 - Minimum value

    runScenario('ARR_REDUCE_005 - Minimum value', () => {

        const salaries = [50000, 40000, 45000, 35000];

        const minimum = salaries.reduce(
            (min, salary) => Math.min(min, salary),
            Infinity
        );

        assert.equal(minimum, 35000);

        console.log('Minimum salary:', minimum);
    });

    // ARR_REDUCE_006 - Accumulator iterations

    runScenario('ARR_REDUCE_006 - Accumulator iterations', () => {

        const numbers = [10, 20, 30];

        const history = [];

        const total = numbers.reduce(
            (accumulator, currentValue, index, array) => {

                const result = accumulator + currentValue;

                assert.equal(array, numbers);

                history.push({
                    index,
                    accumulator,
                    currentValue,
                    result
                });

                return result;

            },
            0
        );

        assert.equal(total, 60);

        assert.deepEqual(history, [
            {
                index: 0,
                accumulator: 0,
                currentValue: 10,
                result: 10
            },
            {
                index: 1,
                accumulator: 10,
                currentValue: 20,
                result: 30
            },
            {
                index: 2,
                accumulator: 30,
                currentValue: 30,
                result: 60
            }
        ]);

        console.table(history);
    });

    // ARR_REDUCE_007 - Without initial value

    runScenario('ARR_REDUCE_007 - Without initial value', () => {

        const numbers = [10, 20, 30];

        const visitedIndexes = [];

        const total = numbers.reduce(
            (sum, number, index) => {

                visitedIndexes.push(index);

                return sum + number;
            }
        );

        assert.equal(total, 60);

        // The first element becomes the accumulator.

        assert.deepEqual(visitedIndexes, [1, 2]);

        console.log('Total:', total);
        console.log('Visited indexes:', visitedIndexes);
    });

    // ARR_REDUCE_008 - Empty array handling

    runScenario('ARR_REDUCE_008 - Empty array handling', () => {

        const numbers = [];

        let callbackCount = 0;

        const total = numbers.reduce((sum, number) => {

            callbackCount++;

            return sum + number;

        }, 0);

        assert.equal(total, 0);

        assert.equal(callbackCount, 0);

        assert.throws(() => {

            numbers.reduce(
                (sum, number) => sum + number
            );

        }, TypeError);

        console.log('Empty array with initial value:', total);

        console.log('Without initial value: TypeError detected');
    });

    // ARR_REDUCE_009 - Total payroll

    runScenario('ARR_REDUCE_009 - Total payroll', () => {

        const totalPayroll = employees.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        assert.equal(totalPayroll, 300000);

        console.log('Total payroll:', totalPayroll);
    });

    // ARR_REDUCE_010 - Active employee payroll

    runScenario('ARR_REDUCE_010 - Active employee payroll', () => {

        const activePayroll = employees.reduce(
            (sum, employee) =>
                employee.active
                    ? sum + employee.salary
                    : sum,
            0
        );

        assert.equal(activePayroll, 220000);

        console.log('Active payroll:', activePayroll);
    });

    // ARR_REDUCE_011 - Employee status counts

    runScenario('ARR_REDUCE_011 - Employee status counts', () => {

        const counts = employees.reduce(
            (result, employee) => {

                if (employee.active) {
                    result.active++;
                } else {
                    result.inactive++;
                }

                return result;
            },
            { active: 0, inactive: 0 }
        );

        assert.deepEqual(counts, {
            active: 4,
            inactive: 2
        });

        assert.equal(
            counts.active + counts.inactive,
            employees.length
        );

        console.table(counts);
    });

    // ARR_REDUCE_012 - Department counts

    runScenario('ARR_REDUCE_012 - Department counts', () => {

        const counts = employees.reduce(
            (result, employee) => {

                const department = employee.department;

                result[department] =
                    (result[department] ?? 0) + 1;

                return result;
            },
            {}
        );

        assert.deepEqual(counts, {
            DEV: 2,
            QA: 2,
            HR: 1,
            FIN: 1
        });

        console.table(counts);
    });

    // ARR_REDUCE_013 - Department payroll

    runScenario('ARR_REDUCE_013 - Department payroll', () => {

        const payroll = employees.reduce(
            (result, employee) => {

                const department = employee.department;

                result[department] =
                    (result[department] ?? 0)
                    + employee.salary;

                return result;
            },
            {}
        );

        assert.deepEqual(payroll, {
            DEV: 110000,
            QA: 75000,
            HR: 45000,
            FIN: 70000
        });

        const combinedPayroll = Object.values(payroll).reduce(
            (sum, value) => sum + value,
            0
        );

        assert.equal(combinedPayroll, 300000);

        console.table(payroll);
    });

    // ARR_REDUCE_014 - Group employee records

    runScenario('ARR_REDUCE_014 - Group employee records', () => {

        const grouped = employees.reduce(
            (result, employee) => {

                const department = employee.department;

                if (!result[department]) {
                    result[department] = [];
                }

                result[department].push(employee.name);

                return result;
            },
            {}
        );

        assert.deepEqual(grouped, {
            DEV: ['Robert', 'James'],
            QA: ['Sarah', 'Emily'],
            HR: ['David'],
            FIN: ['Michael']
        });

        console.log('Grouped employees:', grouped);
    });

    // ARR_REDUCE_015 - Employee lookup object

    runScenario('ARR_REDUCE_015 - Employee lookup object', () => {

        const lookup = employees.reduce(
            (result, employee) => {

                result[employee.id] = {
                    ...employee
                };

                return result;
            },
            {}
        );

        assert.equal(Object.keys(lookup).length, 6);

        assert.equal(lookup.EMP001.name, 'Robert');

        assert.equal(lookup.EMP006.salary, 70000);

        assert.equal(lookup.EMP999, undefined);

        // Verify independent employee objects.

        lookup.EMP001.salary = 99999;

        assert.equal(employees[0].salary, 50000);

        console.log('Employee lookup validation completed');
    });

    // ARR_REDUCE_016 - Remove duplicates

    runScenario('ARR_REDUCE_016 - Remove duplicates', () => {

        const ids = [
            'EMP001', 'EMP002', 'EMP001',
            'EMP003', 'EMP002'
        ];

        const uniqueIds = ids.reduce(
            (result, id) => {

                if (!result.includes(id)) {
                    result.push(id);
                }

                return result;
            },
            []
        );

        assert.deepEqual(uniqueIds, [
            'EMP001', 'EMP002', 'EMP003'
        ]);

        assert.equal(ids.length, 5);

        console.log('Unique IDs:', uniqueIds);
    });

    // ARR_REDUCE_017 - Flatten nested arrays

    runScenario('ARR_REDUCE_017 - Flatten nested arrays', () => {

        const departmentEmployees = [
            ['Robert', 'Sarah'],
            ['David', 'James'],
            ['Emily', 'Michael']
        ];

        const flattened = departmentEmployees.reduce(
            (result, department) => result.concat(department),
            []
        );

        assert.deepEqual(flattened, [
            'Robert', 'Sarah',
            'David', 'James',
            'Emily', 'Michael'
        ]);

        assert.equal(flattened.length, 6);

        assert.equal(departmentEmployees.length, 3);

        console.log('Flattened employee list:', flattened);
    });

    // ARR_REDUCE_018 - Method chaining

    runScenario('ARR_REDUCE_018 - Method chaining', () => {

        const revisedPayroll = employees

            .filter(employee => employee.active)

            .map(employee =>
                Math.round(employee.salary * 1.10)
            )

            .reduce(
                (sum, salary) => sum + salary,
                0
            );

        assert.equal(revisedPayroll, 242000);

        assert.deepEqual(employees, originalSnapshot);

        console.log('Revised active payroll:', revisedPayroll);
    });

    // ARR_REDUCE_019 - Automation execution summary

    runScenario('ARR_REDUCE_019 - Automation execution summary', () => {

        // Simulated automation results.
        // Duration is represented in milliseconds.

        const results = [
            { id: 'TC001', status: 'Passed', duration: 500 },
            { id: 'TC002', status: 'Failed', duration: 1200 },
            { id: 'TC003', status: 'Passed', duration: 800 },
            { id: 'TC004', status: 'Skipped', duration: 0 },
            { id: 'TC005', status: 'Failed', duration: 1500 },
            { id: 'TC006', status: 'Passed', duration: 600 }
        ];

        const summary = results.reduce(
            (result, test) => {

                result.total++;

                result.totalDuration += test.duration;

                if (test.status === 'Passed') {
                    result.passed++;
                }

                if (test.status === 'Failed') {

                    result.failed++;

                    result.failedIds.push(test.id);
                }

                if (test.status === 'Skipped') {
                    result.skipped++;
                }

                return result;
            },
            {
                total: 0,
                passed: 0,
                failed: 0,
                skipped: 0,
                totalDuration: 0,
                failedIds: []
            }
        );

        const executed = summary.passed + summary.failed;

        const passPercentage = executed === 0
            ? 0
            : (summary.passed / executed) * 100;

        assert.deepEqual(summary, {
            total: 6,
            passed: 3,
            failed: 2,
            skipped: 1,
            totalDuration: 4600,
            failedIds: ['TC002', 'TC005']
        });

        assert.equal(executed, 5);

        assert.equal(passPercentage, 60);

        console.log('Execution summary:', summary);

        console.log('Executed tests:', executed);

        console.log('Pass percentage:', passPercentage + '%');
    });

    // ARR_REDUCE_020 - Combined dashboard validation

    runScenario('ARR_REDUCE_020 - Combined dashboard validation', () => {

        const summary = employees.reduce(
            (result, employee) => {

                result.totalEmployees++;

                result.totalPayroll += employee.salary;

                result.totalLeave += employee.leave;

                result.maximumSalary = Math.max(
                    result.maximumSalary,
                    employee.salary
                );

                result.minimumSalary = Math.min(
                    result.minimumSalary,
                    employee.salary
                );

                if (employee.active) {

                    result.activeEmployees++;

                    result.activePayroll += employee.salary;

                } else {

                    result.inactiveEmployees++;

                    result.inactivePayroll += employee.salary;
                }

                const department = employee.department;

                if (!result.departments[department]) {

                    result.departments[department] = {
                        count: 0,
                        payroll: 0
                    };
                }

                result.departments[department].count++;

                result.departments[department].payroll +=
                    employee.salary;

                return result;

            },
            {
                totalEmployees: 0,
                activeEmployees: 0,
                inactiveEmployees: 0,
                totalPayroll: 0,
                activePayroll: 0,
                inactivePayroll: 0,
                totalLeave: 0,
                maximumSalary: -Infinity,
                minimumSalary: Infinity,
                departments: {}
            }
        );

        summary.averageSalary =
            summary.totalPayroll / summary.totalEmployees;

        summary.annualPayroll =
            summary.totalPayroll * 12;

        assert.deepEqual(summary, {
            totalEmployees: 6,
            activeEmployees: 4,
            inactiveEmployees: 2,
            totalPayroll: 300000,
            activePayroll: 220000,
            inactivePayroll: 80000,
            totalLeave: 60,
            maximumSalary: 70000,
            minimumSalary: 35000,
            averageSalary: 50000,
            annualPayroll: 3600000,

            departments: {
                DEV: { count: 2, payroll: 110000 },
                QA: { count: 2, payroll: 75000 },
                HR: { count: 1, payroll: 45000 },
                FIN: { count: 1, payroll: 70000 }
            }
        });

        assert.equal(
            summary.activeEmployees +
            summary.inactiveEmployees,
            summary.totalEmployees
        );

        assert.equal(
            summary.activePayroll +
            summary.inactivePayroll,
            summary.totalPayroll
        );

        assert.deepEqual(employees, originalSnapshot);

        console.log('Employee dashboard summary:');

        console.table({
            totalEmployees: summary.totalEmployees,
            activeEmployees: summary.activeEmployees,
            inactiveEmployees: summary.inactiveEmployees,
            totalPayroll: summary.totalPayroll,
            activePayroll: summary.activePayroll,
            inactivePayroll: summary.inactivePayroll,
            totalLeave: summary.totalLeave,
            maximumSalary: summary.maximumSalary,
            minimumSalary: summary.minimumSalary,
            averageSalary: summary.averageSalary,
            annualPayroll: summary.annualPayroll
        });

        console.log('Department dashboard:');

        console.table(summary.departments);
    });

    // FINAL VALIDATION

    assert.equal(completedScenarios, 20);

    assert.deepEqual(employees, originalSnapshot);

    console.log('\n==============================');
    console.log('LESSON 27.8 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Sum Calculation: PASS');
    console.log('Product Calculation: PASS');
    console.log('Average Calculation: PASS');
    console.log('Maximum Value: PASS');
    console.log('Minimum Value: PASS');
    console.log('Accumulator Iterations: PASS');
    console.log('Without Initial Value: PASS');
    console.log('Empty Array Handling: PASS');
    console.log('Total Payroll: PASS');
    console.log('Active Payroll: PASS');
    console.log('Employee Status Counts: PASS');
    console.log('Department Counts: PASS');
    console.log('Department Payroll: PASS');
    console.log('Employee Grouping: PASS');
    console.log('Employee Lookup: PASS');
    console.log('Duplicate Removal: PASS');
    console.log('Nested Array Flattening: PASS');
    console.log('Method Chaining: PASS');
    console.log('Automation Execution Summary: PASS');
    console.log('Combined Dashboard Validation: PASS');

    console.log('==============================');
    console.log('Array Reduce Method Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.9 - FIND AND FINDINDEX METHODS
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    // Common employee test data

    const employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV',
          salary: 50000, leave: 12, active: true },

        { id: 'EMP002', name: 'Sarah', department: 'QA',
          salary: 40000, leave: 5, active: true },

        { id: 'EMP003', name: 'David', department: 'HR',
          salary: 45000, leave: 8, active: false },

        { id: 'EMP004', name: 'James', department: 'DEV',
          salary: 60000, leave: 10, active: true },

        { id: 'EMP005', name: 'Emily', department: 'QA',
          salary: 35000, leave: 10, active: false },

        { id: 'EMP006', name: 'Michael', department: 'FIN',
          salary: 70000, leave: 15, active: true }
    ];

    const originalSnapshot = structuredClone(employees);

    // ARR_FIND_001 - Numeric value

    runScenario('ARR_FIND_001 - Find numeric value', () => {

        const numbers = [10, 25, 40, 55, 70];

        const result = numbers.find(
            number => number > 30
        );

        assert.equal(result, 40);

        console.log('First number above 30:', result);
    });

    // ARR_FIND_002 - String searching

    runScenario('ARR_FIND_002 - Find string', () => {

        const departments = ['HR', 'QA', 'DEV', 'FIN'];

        const result = departments.find(
            department => department.startsWith('D')
        );

        assert.equal(result, 'DEV');

        console.log('Matching department:', result);
    });

    // ARR_FIND_003 - Find employee by ID

    runScenario('ARR_FIND_003 - Find employee by ID', () => {

        const employee = employees.find(
            employee => employee.id === 'EMP003'
        );

        assert.deepEqual(employee, {
            id: 'EMP003',
            name: 'David',
            department: 'HR',
            salary: 45000,
            leave: 8,
            active: false
        });

        console.log('Employee:', employee);
    });

    // ARR_FIND_004 - Find employee index

    runScenario('ARR_FIND_004 - Find employee index', () => {

        const index = employees.findIndex(
            employee => employee.id === 'EMP004'
        );

        assert.equal(index, 3);

        assert.equal(employees[index].name, 'James');

        console.log('Employee index:', index);
    });

    // ARR_FIND_005 - Missing records

    runScenario('ARR_FIND_005 - Missing records', () => {

        const employee = employees.find(
            employee => employee.id === 'EMP999'
        );

        const index = employees.findIndex(
            employee => employee.id === 'EMP999'
        );

        assert.equal(employee, undefined);
        assert.equal(index, -1);

        const message = employee?.name
            ?? 'Employee not found';

        assert.equal(message, 'Employee not found');

        console.log('Find result:', employee);
        console.log('Index result:', index);
        console.log('Message:', message);
    });

    // ARR_FIND_006 - Empty arrays

    runScenario('ARR_FIND_006 - Empty arrays', () => {

        const records = [];

        let callbackCount = 0;

        const result = records.find(employee => {
            callbackCount++;
            return true;
        });

        const index = records.findIndex(employee => {
            callbackCount++;
            return true;
        });

        assert.equal(result, undefined);
        assert.equal(index, -1);
        assert.equal(callbackCount, 0);

        console.log('Empty array validation completed');
    });

    // ARR_FIND_007 - Multiple conditions

    runScenario('ARR_FIND_007 - Multiple conditions', () => {

        const employee = employees.find(
            employee =>
                employee.active &&
                employee.department === 'DEV' &&
                employee.salary >= 60000
        );

        assert.equal(employee.id, 'EMP004');
        assert.equal(employee.name, 'James');
        assert.equal(employee.salary, 60000);

        console.log('Eligible employee:', employee);
    });

    // ARR_FIND_008 - Case-insensitive searching

    runScenario('ARR_FIND_008 - Case-insensitive searching', () => {

        const searchText = 'sArAh';

        const employee = employees.find(
            employee =>
                employee.name.toLowerCase() ===
                searchText.toLowerCase()
        );

        assert.equal(employee.id, 'EMP002');

        assert.equal(employee.name, 'Sarah');

        console.log('Matching employee:', employee.name);
    });

    // ARR_FIND_009 - First matching record

    runScenario('ARR_FIND_009 - First matching record', () => {

        const firstQAEmployee = employees.find(
            employee => employee.department === 'QA'
        );

        assert.equal(firstQAEmployee.id, 'EMP002');

        const firstActiveEmployee = employees.find(
            employee => employee.active
        );

        assert.equal(firstActiveEmployee.id, 'EMP001');

        console.log('First QA employee:', firstQAEmployee.name);

        console.log(
            'First active employee:',
            firstActiveEmployee.name
        );
    });

    // ARR_FIND_010 - Early termination

    runScenario('ARR_FIND_010 - Early termination', () => {

        const visitedIds = [];

        const employee = employees.find(employee => {

            visitedIds.push(employee.id);

            return employee.id === 'EMP003';
        });

        assert.equal(employee.id, 'EMP003');

        assert.deepEqual(visitedIds, [
            'EMP001', 'EMP002', 'EMP003'
        ]);

        assert.equal(visitedIds.length, 3);

        console.log('Visited employees:', visitedIds);

        console.log('Search stopped after first match');
    });

    // ARR_FIND_011 - Callback index

    runScenario('ARR_FIND_011 - Callback index', () => {

        const employee = employees.find(
            (employee, index) =>
                index >= 2 && employee.active
        );

        assert.equal(employee.id, 'EMP004');

        const index = employees.findIndex(
            (employee, index) =>
                index >= 2 && employee.active
        );

        assert.equal(index, 3);

        console.log('Matching employee:', employee.name);
        console.log('Matching index:', index);
    });

    // ARR_FIND_012 - Callback array argument

    runScenario('ARR_FIND_012 - Callback array argument', () => {

        const numbers = [10, 20, 30, 40, 50];

        const result = numbers.find(
            (number, index, array) => {

                assert.equal(array, numbers);

                return number > array[0] * 3;
            }
        );

        assert.equal(result, 40);

        console.log('Matching number:', result);
    });

    // ARR_FIND_013 - Find last matching employee

    runScenario('ARR_FIND_013 - Find last record', () => {

        const employee = employees.findLast(
            employee => employee.department === 'QA'
        );

        assert.equal(employee.id, 'EMP005');
        assert.equal(employee.name, 'Emily');

        assert.equal(
            employees.findLast(
                employee => employee.department === 'Sales'
            ),
            undefined
        );

        console.log('Last QA employee:', employee.name);
    });

    // ARR_FIND_014 - Find last matching index

    runScenario('ARR_FIND_014 - Find last index', () => {

        const firstIndex = employees.findIndex(
            employee => employee.department === 'DEV'
        );

        const lastIndex = employees.findLastIndex(
            employee => employee.department === 'DEV'
        );

        assert.equal(firstIndex, 0);
        assert.equal(lastIndex, 3);

        assert.equal(
            employees.findLastIndex(
                employee => employee.department === 'Sales'
            ),
            -1
        );

        console.log('First DEV index:', firstIndex);
        console.log('Last DEV index:', lastIndex);
    });

    // ARR_FIND_015 - Find versus filter

    runScenario('ARR_FIND_015 - Find versus filter', () => {

        const first = employees.find(
            employee => employee.department === 'QA'
        );

        const all = employees.filter(
            employee => employee.department === 'QA'
        );

        assert.equal(first.id, 'EMP002');

        assert.deepEqual(
            all.map(employee => employee.id),
            ['EMP002', 'EMP005']
        );

        assert.equal(Array.isArray(first), false);
        assert.equal(Array.isArray(all), true);

        console.log('find result:', first);
        console.log('filter results:', all);
    });

    // ARR_FIND_016 - Object references

    runScenario('ARR_FIND_016 - Object references', () => {

        const records = structuredClone(employees);

        const employee = records.find(
            employee => employee.id === 'EMP001'
        );

        assert.equal(employee, records[0]);

        // The returned object shares its reference.

        employee.salary = 55000;

        assert.equal(records[0].salary, 55000);

        // An independent clone avoids shared mutations.

        const independent = structuredClone(employee);

        independent.salary = 60000;

        assert.equal(records[0].salary, 55000);

        assert.equal(independent.salary, 60000);

        assert.deepEqual(employees, originalSnapshot);

        console.log('Shared object salary:', employee.salary);

        console.log('Independent salary:', independent.salary);
    });

    // ARR_FIND_017 - Safely update a record

    runScenario('ARR_FIND_017 - Update employee record', () => {

        const records = structuredClone(employees);

        function updateSalary(id, salary) {

            const index = records.findIndex(
                employee => employee.id === id
            );

            if (index === -1) {
                return false;
            }

            if (!Number.isFinite(salary) || salary <= 0) {
                return false;
            }

            records[index].salary = salary;

            return true;
        }

        assert.equal(updateSalary('EMP002', 45000), true);

        assert.equal(records[1].salary, 45000);

        assert.equal(updateSalary('EMP999', 50000), false);

        assert.equal(updateSalary('EMP002', -1000), false);

        assert.equal(records[1].salary, 45000);

        assert.equal(records.length, 6);

        assert.deepEqual(employees, originalSnapshot);

        console.log('Salary updated successfully');
        console.log('Invalid operations rejected');
    });

    // ARR_FIND_018 - Reusable search utilities

    runScenario('ARR_FIND_018 - Reusable search utilities', () => {

        function getEmployeeById(records, id) {

            return records.find(
                employee => employee.id === id
            ) ?? null;
        }

        function getEmployeeIndex(records, id) {

            return records.findIndex(
                employee => employee.id === id
            );
        }

        function getFirstEligibleEmployee(
            records,
            minimumSalary = 50000
        ) {

            return records.find(
                employee =>
                    employee.active &&
                    employee.salary >= minimumSalary
            ) ?? null;
        }

        assert.equal(
            getEmployeeById(employees, 'EMP006').name,
            'Michael'
        );

        assert.equal(
            getEmployeeById(employees, 'EMP999'),
            null
        );

        assert.equal(
            getEmployeeIndex(employees, 'EMP004'),
            3
        );

        assert.equal(
            getEmployeeIndex(employees, 'EMP999'),
            -1
        );

        assert.equal(
            getFirstEligibleEmployee(employees).id,
            'EMP001'
        );

        assert.equal(
            getFirstEligibleEmployee(employees, 65000).id,
            'EMP006'
        );

        assert.equal(
            getFirstEligibleEmployee(employees, 100000),
            null
        );

        console.log('Reusable search utilities validated');
    });

    // ARR_FIND_019 - Automation result searching

    runScenario('ARR_FIND_019 - Automation result searching', () => {

        // Simulated automation results.

        const results = [
            { id: 'TC001', status: 'Passed', duration: 500 },
            { id: 'TC002', status: 'Failed', duration: 1200 },
            { id: 'TC003', status: 'Passed', duration: 800 },
            { id: 'TC004', status: 'Skipped', duration: 0 },
            { id: 'TC005', status: 'Failed', duration: 1500 },
            { id: 'TC006', status: 'Passed', duration: 600 }
        ];

        const firstFailure = results.find(
            test => test.status === 'Failed'
        );

        const lastFailure = results.findLast(
            test => test.status === 'Failed'
        );

        const firstFailureIndex = results.findIndex(
            test => test.status === 'Failed'
        );

        const lastFailureIndex = results.findLastIndex(
            test => test.status === 'Failed'
        );

        assert.equal(firstFailure.id, 'TC002');
        assert.equal(lastFailure.id, 'TC005');

        assert.equal(firstFailureIndex, 1);
        assert.equal(lastFailureIndex, 4);

        const firstSlowTest = results.find(
            test => test.duration > 1000
        );

        assert.equal(firstSlowTest.id, 'TC002');

        const skippedTest = results.find(
            test => test.status === 'Skipped'
        );

        assert.equal(skippedTest.id, 'TC004');

        console.log('First failure:', firstFailure);
        console.log('Last failure:', lastFailure);
        console.log('First slow test:', firstSlowTest);
        console.log('Skipped test:', skippedTest);
    });

    // ARR_FIND_020 - Combined employee workflow

    runScenario('ARR_FIND_020 - Combined employee workflow', () => {

        const records = structuredClone(employees);

        const transactions = [];

        function registerEmployee(employee) {

            const existing = records.find(
                record => record.id === employee.id
            );

            if (existing !== undefined) {

                transactions.push({
                    id: employee.id,
                    operation: 'Registration',
                    result: 'Rejected'
                });

                return false;
            }

            records.push(structuredClone(employee));

            transactions.push({
                id: employee.id,
                operation: 'Registration',
                result: 'Success'
            });

            return true;
        }

        function reviseSalary(id, percentage) {

            const index = records.findIndex(
                employee => employee.id === id
            );

            if (
                index === -1 ||
                !records[index].active ||
                !Number.isFinite(percentage) ||
                percentage <= 0 ||
                percentage > 30
            ) {

                transactions.push({
                    id,
                    operation: 'Salary Revision',
                    result: 'Rejected'
                });

                return false;
            }

            records[index].salary = Math.round(
                records[index].salary *
                (1 + percentage / 100)
            );

            transactions.push({
                id,
                operation: 'Salary Revision',
                result: 'Success'
            });

            return true;
        }

        function approveLeave(id, days) {

            const employee = records.find(
                record => record.id === id
            );

            if (
                !employee ||
                !employee.active ||
                !Number.isInteger(days) ||
                days <= 0 ||
                days > employee.leave
            ) {

                transactions.push({
                    id,
                    operation: 'Leave Approval',
                    result: 'Rejected'
                });

                return false;
            }

            employee.leave -= days;

            transactions.push({
                id,
                operation: 'Leave Approval',
                result: 'Success'
            });

            return true;
        }

        // Register new employee.

        const newEmployee = {
            id: 'EMP007',
            name: 'Jessica',
            department: 'HR',
            salary: 55000,
            leave: 6,
            active: true
        };

        assert.equal(registerEmployee(newEmployee), true);

        assert.equal(records.length, 7);

        assert.equal(
            records.find(
                employee => employee.id === 'EMP007'
            ).name,
            'Jessica'
        );

        // Reject duplicate registration.

        assert.equal(registerEmployee(newEmployee), false);

        // Revise Robert's salary by 10%.

        assert.equal(reviseSalary('EMP001', 10), true);

        assert.equal(
            records.find(
                employee => employee.id === 'EMP001'
            ).salary,
            55000
        );

        // Reject inactive employee salary revision.

        assert.equal(reviseSalary('EMP003', 10), false);

        // Reject missing employee.

        assert.equal(reviseSalary('EMP999', 10), false);

        // Approve Sarah's leave request.

        assert.equal(approveLeave('EMP002', 3), true);

        assert.equal(
            records.find(
                employee => employee.id === 'EMP002'
            ).leave,
            2
        );

        // Reject insufficient leave balance.

        assert.equal(approveLeave('EMP002', 5), false);

        // Approve Jessica's leave request.

        assert.equal(approveLeave('EMP007', 2), true);

        assert.equal(
            records.find(
                employee => employee.id === 'EMP007'
            ).leave,
            4
        );

        // Validate dashboard statistics.

        const totalPayroll = records.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        const activePayroll = records
            .filter(employee => employee.active)
            .reduce(
                (sum, employee) => sum + employee.salary,
                0
            );

        const totalLeave = records.reduce(
            (sum, employee) => sum + employee.leave,
            0
        );

        const successful = transactions.filter(
            transaction => transaction.result === 'Success'
        );

        const rejected = transactions.filter(
            transaction => transaction.result === 'Rejected'
        );

        assert.equal(records.length, 7);

        assert.equal(
            records.filter(employee => employee.active).length,
            5
        );

        assert.equal(totalPayroll, 360000);

        assert.equal(activePayroll, 280000);

        assert.equal(totalLeave, 61);

        assert.equal(transactions.length, 8);

        assert.equal(successful.length, 4);

        assert.equal(rejected.length, 4);

        // Search transaction history.

        const firstRejected = transactions.find(
            transaction => transaction.result === 'Rejected'
        );

        const lastRejected = transactions.findLast(
            transaction => transaction.result === 'Rejected'
        );

        assert.deepEqual(firstRejected, {
            id: 'EMP007',
            operation: 'Registration',
            result: 'Rejected'
        });

        assert.deepEqual(lastRejected, {
            id: 'EMP002',
            operation: 'Leave Approval',
            result: 'Rejected'
        });

        // Verify unique employee IDs.

        assert.equal(
            new Set(records.map(employee => employee.id)).size,
            7
        );

        // Preserve original employee dataset.

        assert.deepEqual(employees, originalSnapshot);

        console.log('Final employee records:');
        console.table(records);

        console.log('Transaction history:');
        console.table(transactions);

        console.log('Dashboard summary:');

        console.table({
            totalEmployees: records.length,
            activeEmployees: 5,
            totalPayroll,
            activePayroll,
            totalLeave,
            transactions: transactions.length,
            successful: successful.length,
            rejected: rejected.length
        });
    });

    // ======================================
    // FINAL VALIDATION
    // ======================================

    assert.equal(completedScenarios, 20);

    assert.deepEqual(employees, originalSnapshot);

    console.log('\n==============================');
    console.log('LESSON 27.9 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Numeric Searching: PASS');
    console.log('String Searching: PASS');
    console.log('Employee Record Searching: PASS');
    console.log('Employee Index Searching: PASS');
    console.log('Missing Record Handling: PASS');
    console.log('Empty Array Handling: PASS');
    console.log('Multiple Conditions: PASS');
    console.log('Case-Insensitive Searching: PASS');
    console.log('First Match Validation: PASS');
    console.log('Early Termination: PASS');
    console.log('Callback Index Validation: PASS');
    console.log('Callback Array Validation: PASS');
    console.log('Last Record Searching: PASS');
    console.log('Last Index Searching: PASS');
    console.log('Find and Filter Comparison: PASS');
    console.log('Object Reference Validation: PASS');
    console.log('Employee Record Modification: PASS');
    console.log('Reusable Search Utilities: PASS');
    console.log('Automation Result Searching: PASS');
    console.log('Combined Employee Workflow: PASS');

    console.log('==============================');
    console.log('Array Find and FindIndex Methods Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.10 - SOME AND EVERY METHODS
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    // Common employee test data

    const employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV',
          salary: 50000, leave: 12, active: true },

        { id: 'EMP002', name: 'Sarah', department: 'QA',
          salary: 40000, leave: 5, active: true },

        { id: 'EMP003', name: 'David', department: 'HR',
          salary: 45000, leave: 8, active: false },

        { id: 'EMP004', name: 'James', department: 'DEV',
          salary: 60000, leave: 10, active: true },

        { id: 'EMP005', name: 'Emily', department: 'QA',
          salary: 35000, leave: 10, active: false },

        { id: 'EMP006', name: 'Michael', department: 'FIN',
          salary: 70000, leave: 15, active: true }
    ];

    const originalSnapshot = structuredClone(employees);

    // ARR_CHECK_001 - some() with numeric values

    runScenario('ARR_CHECK_001 - Numeric some()', () => {

        const numbers = [10, 20, 30, 40];

        const result = numbers.some(
            number => number > 25
        );

        assert.equal(result, true);

        console.log('Any number above 25:', result);
    });

    // ARR_CHECK_002 - No matching values

    runScenario('ARR_CHECK_002 - No matching values', () => {

        const numbers = [10, 20, 30];

        const result = numbers.some(
            number => number > 100
        );

        assert.equal(result, false);

        console.log('Any number above 100:', result);
    });

    // ARR_CHECK_003 - every() valid values

    runScenario('ARR_CHECK_003 - All values valid', () => {

        const salaries = [50000, 40000, 45000];

        const result = salaries.every(
            salary => salary > 0
        );

        assert.equal(result, true);

        console.log('All salaries positive:', result);
    });

    // ARR_CHECK_004 - every() invalid values

    runScenario('ARR_CHECK_004 - Invalid values', () => {

        const salaries = [50000, 0, 45000];

        const result = salaries.every(
            salary => salary > 0
        );

        assert.equal(result, false);

        console.log('All salaries positive:', result);
    });

    // ARR_CHECK_005 - Empty arrays

    runScenario('ARR_CHECK_005 - Empty arrays', () => {

        const records = [];

        let callbackCount = 0;

        const someResult = records.some(() => {
            callbackCount++;
            return true;
        });

        const everyResult = records.every(() => {
            callbackCount++;
            return false;
        });

        assert.equal(someResult, false);
        assert.equal(everyResult, true);
        assert.equal(callbackCount, 0);

        console.log('Empty array some():', someResult);
        console.log('Empty array every():', everyResult);
    });

    // ARR_CHECK_006 - some() early termination

    runScenario('ARR_CHECK_006 - some early termination', () => {

        const numbers = [10, 20, 30, 40, 50];

        const visited = [];

        const result = numbers.some(number => {

            visited.push(number);

            return number >= 30;
        });

        assert.equal(result, true);

        assert.deepEqual(visited, [10, 20, 30]);

        console.log('Visited values:', visited);
    });

    // ARR_CHECK_007 - every() early termination

    runScenario('ARR_CHECK_007 - every early termination', () => {

        const salaries = [50000, 40000, 0, 60000];

        const visited = [];

        const result = salaries.every(salary => {

            visited.push(salary);

            return salary > 0;
        });

        assert.equal(result, false);

        assert.deepEqual(visited, [50000, 40000, 0]);

        console.log('Visited salaries:', visited);
    });

    // ARR_CHECK_008 - Callback arguments

    runScenario('ARR_CHECK_008 - Callback arguments', () => {

        const numbers = [10, 20, 30];

        const indexes = [];

        const result = numbers.every(
            (number, index, array) => {

                assert.equal(array, numbers);

                indexes.push(index);

                return number === (index + 1) * 10;
            }
        );

        assert.equal(result, true);

        assert.deepEqual(indexes, [0, 1, 2]);

        console.log('Visited indexes:', indexes);
    });

    // ARR_CHECK_009 - Employee status validation

    runScenario('ARR_CHECK_009 - Employee status', () => {

        const hasActive = employees.some(
            employee => employee.active
        );

        const hasInactive = employees.some(
            employee => !employee.active
        );

        const allActive = employees.every(
            employee => employee.active
        );

        assert.equal(hasActive, true);
        assert.equal(hasInactive, true);
        assert.equal(allActive, false);

        console.log({
            hasActive,
            hasInactive,
            allActive
        });
    });

    // ARR_CHECK_010 - Salary validation

    runScenario('ARR_CHECK_010 - Salary validation', () => {

        const allValid = employees.every(
            employee =>
                Number.isFinite(employee.salary) &&
                employee.salary > 0
        );

        const hasHighSalary = employees.some(
            employee => employee.salary >= 70000
        );

        const hasInvalidSalary = employees.some(
            employee =>
                !Number.isFinite(employee.salary) ||
                employee.salary <= 0
        );

        assert.equal(allValid, true);
        assert.equal(hasHighSalary, true);
        assert.equal(hasInvalidSalary, false);

        console.log('All salaries valid:', allValid);
    });

    // ARR_CHECK_011 - Multiple conditions

    runScenario('ARR_CHECK_011 - Eligibility validation', () => {

        const isEligible = employee =>
            employee.active &&
            employee.salary >= 50000 &&
            employee.leave >= 10;

        const anyEligible = employees.some(isEligible);

        const allEligible = employees.every(isEligible);

        const eligibleEmployees = employees.filter(isEligible);

        assert.equal(anyEligible, true);
        assert.equal(allEligible, false);

        assert.equal(eligibleEmployees.length, 3);

        assert.deepEqual(
            eligibleEmployees.map(employee => employee.id),
            ['EMP001', 'EMP004', 'EMP006']
        );

        console.log('Any eligible:', anyEligible);
        console.log('All eligible:', allEligible);
    });

    // ARR_CHECK_012 - Mandatory fields

    runScenario('ARR_CHECK_012 - Mandatory fields', () => {

        const employee = {
            id: 'EMP001',
            name: 'Robert',
            department: 'DEV',
            salary: 50000,
            active: false,
            leave: 0
        };

        const mandatoryFields = [
            'id', 'name', 'department',
            'salary', 'active', 'leave'
        ];

        function hasMandatoryFields(record) {

            return mandatoryFields.every(field =>

                Object.hasOwn(record, field) &&

                record[field] !== null &&

                record[field] !== undefined &&

                (
                    typeof record[field] !== 'string' ||
                    record[field].trim() !== ''
                )
            );
        }

        assert.equal(hasMandatoryFields(employee), true);

        const invalidEmployee = {
            ...employee,
            name: ''
        };

        assert.equal(
            hasMandatoryFields(invalidEmployee),
            false
        );

        const missingField = { ...employee };

        delete missingField.department;

        assert.equal(
            hasMandatoryFields(missingField),
            false
        );

        console.log('Mandatory field validation completed');

        console.log('Zero and false correctly preserved');
    });

    // ARR_CHECK_013 - Invalid record detection

    runScenario('ARR_CHECK_013 - Invalid records', () => {

        const records = [
            { id: 'EMP001', name: 'Robert', salary: 50000 },
            { id: 'EMP002', name: '', salary: 40000 },
            { id: 'EMP003', name: 'David', salary: -1000 }
        ];

        const isValid = record =>
            typeof record.name === 'string' &&
            record.name.trim().length > 0 &&
            Number.isFinite(record.salary) &&
            record.salary > 0;

        const hasInvalid = records.some(
            record => !isValid(record)
        );

        const allValid = records.every(isValid);

        assert.equal(hasInvalid, true);

        assert.equal(allValid, false);

        assert.deepEqual(
            records.filter(record => !isValid(record))
                .map(record => record.id),
            ['EMP002', 'EMP003']
        );

        console.log('Invalid records detected:', hasInvalid);
    });

    // ARR_CHECK_014 - Dropdown validation

    runScenario('ARR_CHECK_014 - Dropdown validation', () => {

        // Simulated browser dropdown values.

        const expected = ['HR', 'QA', 'DEV', 'FIN'];

        const actual = ['', 'HR', 'QA', 'DEV', 'FIN'];

        const allMandatoryPresent = expected.every(
            option => actual.includes(option)
        );

        const forbiddenOptions = ['Admin', 'Invalid'];

        const hasForbiddenOption = actual.some(
            option => forbiddenOptions.includes(option)
        );

        assert.equal(allMandatoryPresent, true);

        assert.equal(hasForbiddenOption, false);

        console.log(
            'All mandatory options available:',
            allMandatoryPresent
        );
    });

    // ARR_CHECK_015 - Permission validation

    runScenario('ARR_CHECK_015 - User permissions', () => {

        const permissions = [
            'employee.read',
            'employee.create',
            'leave.approve'
        ];

        const requiredPermissions = [
            'employee.read',
            'leave.approve'
        ];

        const restrictedPermissions = [
            'payroll.delete',
            'system.admin'
        ];

        const hasRequiredPermissions =
            requiredPermissions.every(
                permission => permissions.includes(permission)
            );

        const hasRestrictedPermissions =
            restrictedPermissions.some(
                permission => permissions.includes(permission)
            );

        assert.equal(hasRequiredPermissions, true);

        assert.equal(hasRestrictedPermissions, false);

        console.log({
            hasRequiredPermissions,
            hasRestrictedPermissions
        });
    });

    // ARR_CHECK_016 - Duplicate employee detection

    runScenario('ARR_CHECK_016 - Duplicate detection', () => {

        const employeeIds = [
            'EMP001', 'EMP002', 'EMP003', 'EMP002'
        ];

        const hasDuplicates = employeeIds.some(
            (id, index, array) =>
                array.indexOf(id) !== index
        );

        assert.equal(hasDuplicates, true);

        const uniqueIds = [...new Set(employeeIds)];

        const allUnique = uniqueIds.every(
            (id, index, array) =>
                array.indexOf(id) === index
        );

        assert.equal(allUnique, true);

        console.log('Duplicates exist:', hasDuplicates);

        console.log('Corrected IDs:', uniqueIds);
    });

    // ARR_CHECK_017 - Dataset comparison

    runScenario('ARR_CHECK_017 - Dataset comparison', () => {

        const expected = ['EMP001', 'EMP002', 'EMP003'];

        const actual = ['EMP001', 'EMP003', 'EMP004'];

        const allExpectedPresent = expected.every(
            id => actual.includes(id)
        );

        const hasUnexpected = actual.some(
            id => !expected.includes(id)
        );

        assert.equal(allExpectedPresent, false);

        assert.equal(hasUnexpected, true);

        const missing = expected.filter(
            id => !actual.includes(id)
        );

        assert.deepEqual(missing, ['EMP002']);

        console.log('All expected IDs present:', allExpectedPresent);

        console.log('Unexpected IDs exist:', hasUnexpected);

        console.log('Missing IDs:', missing);
    });

    // ARR_CHECK_018 - Automation execution validation

    runScenario('ARR_CHECK_018 - Automation results', () => {

        // Simulated test execution data.

        const results = [
            { id: 'TC001', status: 'Passed', duration: 500 },
            { id: 'TC002', status: 'Failed', duration: 1200 },
            { id: 'TC003', status: 'Passed', duration: 800 },
            { id: 'TC004', status: 'Skipped', duration: 0 },
            { id: 'TC005', status: 'Failed', duration: 1500 },
            { id: 'TC006', status: 'Passed', duration: 600 }
        ];

        const hasFailures = results.some(
            test => test.status === 'Failed'
        );

        const allPassed = results.every(
            test => test.status === 'Passed'
        );

        const hasSlowTests = results.some(
            test => test.duration > 1000
        );

        const allDurationsValid = results.every(
            test =>
                Number.isFinite(test.duration) &&
                test.duration >= 0
        );

        assert.equal(hasFailures, true);
        assert.equal(allPassed, false);
        assert.equal(hasSlowTests, true);
        assert.equal(allDurationsValid, true);

        console.table({
            hasFailures,
            allPassed,
            hasSlowTests,
            allDurationsValid
        });
    });

    // ARR_CHECK_019 - Reusable validation utilities

    runScenario('ARR_CHECK_019 - Validation utilities', () => {

        function validateAll(records, predicate) {

            return records.length > 0 &&
                records.every(predicate);
        }

        function validateAny(records, predicate) {

            return records.some(predicate);
        }

        const validSalary = employee =>
            Number.isFinite(employee.salary) &&
            employee.salary > 0;

        assert.equal(
            validateAll(employees, validSalary),
            true
        );

        assert.equal(
            validateAll([], validSalary),
            false
        );

        assert.equal(
            validateAny(
                employees,
                employee => employee.salary > 60000
            ),
            true
        );

        assert.equal(
            validateAny(
                employees,
                employee => employee.salary > 100000
            ),
            false
        );

        assert.equal(
            validateAny([], validSalary),
            false
        );

        console.log('Reusable validation utilities passed');
    });

    // ARR_CHECK_020 - Combined data integrity validation

    runScenario('ARR_CHECK_020 - Combined data integrity', () => {

        const allowedDepartments = [
            'HR', 'QA', 'DEV', 'FIN'
        ];

        function validateDataset(records) {

            const ids = records.map(record => record.id);

            const report = {

                hasRecords: records.length > 0,

                allIdsValid: records.every(
                    record =>
                        typeof record.id === 'string' &&
                        /^EMP\d{3}$/.test(record.id)
                ),

                allNamesValid: records.every(
                    record =>
                        typeof record.name === 'string' &&
                        record.name.trim().length > 0
                ),

                allDepartmentsValid: records.every(
                    record =>
                        allowedDepartments.includes(
                            record.department
                        )
                ),

                allSalariesValid: records.every(
                    record =>
                        Number.isFinite(record.salary) &&
                        record.salary > 0
                ),

                allLeaveBalancesValid: records.every(
                    record =>
                        Number.isInteger(record.leave) &&
                        record.leave >= 0
                ),

                allStatusesValid: records.every(
                    record =>
                        typeof record.active === 'boolean'
                ),

                noDuplicateIds: !ids.some(
                    (id, index, array) =>
                        array.indexOf(id) !== index
                ),

                hasActiveEmployees: records.some(
                    record => record.active === true
                )
            };

            return {
                ...report,

                valid: Object.values(report).every(
                    value => value === true
                )
            };
        }

        // Validate the original dataset.

        const validReport = validateDataset(employees);

        assert.deepEqual(validReport, {
            hasRecords: true,
            allIdsValid: true,
            allNamesValid: true,
            allDepartmentsValid: true,
            allSalariesValid: true,
            allLeaveBalancesValid: true,
            allStatusesValid: true,
            noDuplicateIds: true,
            hasActiveEmployees: true,
            valid: true
        });

        // Create intentionally invalid test data.

        const invalidRecords = structuredClone(employees);

        invalidRecords[1].name = '';

        invalidRecords[2].salary = -1000;

        invalidRecords[3].department = 'Invalid';

        invalidRecords[4].leave = -5;

        invalidRecords[5].id = 'EMP001';

        invalidRecords[5].active = 'true';

        const invalidReport = validateDataset(invalidRecords);

        assert.deepEqual(invalidReport, {
            hasRecords: true,
            allIdsValid: true,
            allNamesValid: false,
            allDepartmentsValid: false,
            allSalariesValid: false,
            allLeaveBalancesValid: false,
            allStatusesValid: false,
            noDuplicateIds: false,
            hasActiveEmployees: true,
            valid: false
        });

        // Identify failed validation rules.

        const failedRules = Object.entries(invalidReport)

            .filter(([rule, value]) =>
                rule !== 'valid' && value === false
            )

            .map(([rule]) => rule);

        assert.deepEqual(failedRules, [
            'allNamesValid',
            'allDepartmentsValid',
            'allSalariesValid',
            'allLeaveBalancesValid',
            'allStatusesValid',
            'noDuplicateIds'
        ]);

        assert.equal(failedRules.length, 6);

        // Verify empty dataset is rejected.

        const emptyReport = validateDataset([]);

        assert.equal(emptyReport.hasRecords, false);

        assert.equal(emptyReport.valid, false);

        // Verify the original data remains unchanged.

        assert.deepEqual(employees, originalSnapshot);

        console.log('Valid dataset report:');

        console.table(validReport);

        console.log('Invalid dataset report:');

        console.table(invalidReport);

        console.log('Failed validation rules:', failedRules);

        console.log('Total failed rules:', failedRules.length);
    });

    // ======================================
    // FINAL VALIDATION
    // ======================================

    assert.equal(completedScenarios, 20);

    assert.deepEqual(employees, originalSnapshot);

    console.log('\n==============================');
    console.log('LESSON 27.10 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Numeric some(): PASS');
    console.log('No Matching Values: PASS');
    console.log('Valid every(): PASS');
    console.log('Invalid every(): PASS');
    console.log('Empty Array Behavior: PASS');
    console.log('Some Early Termination: PASS');
    console.log('Every Early Termination: PASS');
    console.log('Callback Arguments: PASS');
    console.log('Employee Status Validation: PASS');
    console.log('Salary Validation: PASS');
    console.log('Multiple Conditions: PASS');
    console.log('Mandatory Field Validation: PASS');
    console.log('Invalid Record Detection: PASS');
    console.log('Dropdown Validation: PASS');
    console.log('Permission Validation: PASS');
    console.log('Duplicate Detection: PASS');
    console.log('Dataset Comparison: PASS');
    console.log('Automation Result Validation: PASS');
    console.log('Reusable Validation Utilities: PASS');
    console.log('Combined Data Integrity: PASS');

    console.log('==============================');
    console.log('Array Some and Every Methods Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.11 - SORTING AND REVERSING ARRAYS
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    const employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV',
          salary: 50000, leave: 12, active: true },

        { id: 'EMP002', name: 'Sarah', department: 'QA',
          salary: 40000, leave: 5, active: true },

        { id: 'EMP003', name: 'David', department: 'HR',
          salary: 45000, leave: 8, active: false },

        { id: 'EMP004', name: 'James', department: 'DEV',
          salary: 60000, leave: 10, active: true },

        { id: 'EMP005', name: 'Emily', department: 'QA',
          salary: 35000, leave: 10, active: false },

        { id: 'EMP006', name: 'Michael', department: 'FIN',
          salary: 70000, leave: 15, active: true }
    ];

    const originalSnapshot = structuredClone(employees);

    const getIds = records =>
        records.map(employee => employee.id);


    // ARR_SORT_001 - Alphabetical ascending

    runScenario('ARR_SORT_001 - Alphabetical ascending', () => {

        const departments = ['QA', 'HR', 'FIN', 'DEV'];

        departments.sort();

        assert.deepEqual(departments, [
            'DEV', 'FIN', 'HR', 'QA'
        ]);

        console.log('Ascending:', departments);
    });


    // ARR_SORT_002 - Alphabetical descending

    runScenario('ARR_SORT_002 - Alphabetical descending', () => {

        const departments = ['QA', 'HR', 'FIN', 'DEV'];

        departments.sort(
            (a, b) => b.localeCompare(a, 'en')
        );

        assert.deepEqual(departments, [
            'QA', 'HR', 'FIN', 'DEV'
        ]);

        console.log('Descending:', departments);
    });


    // ARR_SORT_003 - Default numeric sorting

    runScenario('ARR_SORT_003 - Default numeric sorting', () => {

        const numbers = [100, 20, 5, 40, 2];

        const result = numbers.sort();

        assert.deepEqual(result, [
            100, 2, 20, 40, 5
        ]);

        console.log('Default sorting:', result);
        console.log('Values are compared as strings');
    });


    // ARR_SORT_004 - Numeric ascending

    runScenario('ARR_SORT_004 - Numeric ascending', () => {

        const numbers = [100, 20, 5, 40, 2];

        numbers.sort((a, b) => a - b);

        assert.deepEqual(numbers, [
            2, 5, 20, 40, 100
        ]);

        console.log('Numeric ascending:', numbers);
    });


    // ARR_SORT_005 - Numeric descending

    runScenario('ARR_SORT_005 - Numeric descending', () => {

        const numbers = [100, 20, 5, 40, 2];

        numbers.sort((a, b) => b - a);

        assert.deepEqual(numbers, [
            100, 40, 20, 5, 2
        ]);

        console.log('Numeric descending:', numbers);
    });


    // ARR_SORT_006 - Negative numbers and decimals

    runScenario('ARR_SORT_006 - Negative numbers and decimals', () => {

        const values = [10, -5, 2.5, 0, -10, 3.5];

        const result = values.toSorted(
            (a, b) => a - b
        );

        assert.deepEqual(result, [
            -10, -5, 0, 2.5, 3.5, 10
        ]);

        console.log('Sorted values:', result);
    });


    // ARR_SORT_007 - Reverse an array

    runScenario('ARR_SORT_007 - Reverse array', () => {

        const departments = ['HR', 'QA', 'DEV', 'FIN'];

        departments.reverse();

        assert.deepEqual(departments, [
            'FIN', 'DEV', 'QA', 'HR'
        ]);

        const numbers = [30, 10, 20];

        assert.deepEqual(
            numbers.reverse(),
            [20, 10, 30]
        );

        console.log('Reverse changes order, not sorting');
    });


    // ARR_SORT_008 - Original array mutation

    runScenario('ARR_SORT_008 - Original array mutation', () => {

        const original = [30, 10, 20];

        const sorted = original.sort(
            (a, b) => a - b
        );

        assert.equal(sorted, original);

        assert.deepEqual(original, [
            10, 20, 30
        ]);

        const reversed = original.reverse();

        assert.equal(reversed, original);

        assert.deepEqual(original, [
            30, 20, 10
        ]);

        console.log('sort() and reverse() modify original arrays');
    });


    // ARR_SORT_009 - Preserve original array

    runScenario('ARR_SORT_009 - Preserve original data', () => {

        const original = [30, 10, 20];

        const sorted = [...original].sort(
            (a, b) => a - b
        );

        const reversed = [...original].reverse();

        assert.deepEqual(original, [30, 10, 20]);

        assert.deepEqual(sorted, [10, 20, 30]);

        assert.deepEqual(reversed, [20, 10, 30]);

        assert.notEqual(original, sorted);

        assert.notEqual(original, reversed);

        console.log('Original:', original);
        console.log('Sorted copy:', sorted);
        console.log('Reversed copy:', reversed);
    });


    // ARR_SORT_010 - toSorted()

    runScenario('ARR_SORT_010 - toSorted method', () => {

        const original = [50000, 35000, 70000, 40000];

        const ascending = original.toSorted(
            (a, b) => a - b
        );

        const descending = original.toSorted(
            (a, b) => b - a
        );

        assert.deepEqual(ascending, [
            35000, 40000, 50000, 70000
        ]);

        assert.deepEqual(descending, [
            70000, 50000, 40000, 35000
        ]);

        assert.deepEqual(original, [
            50000, 35000, 70000, 40000
        ]);

        assert.notEqual(original, ascending);

        console.log('Ascending copy:', ascending);
        console.log('Descending copy:', descending);
    });


    // ARR_SORT_011 - toReversed()

    runScenario('ARR_SORT_011 - toReversed method', () => {

        const original = ['HR', 'QA', 'DEV'];

        const reversed = original.toReversed();

        assert.deepEqual(reversed, [
            'DEV', 'QA', 'HR'
        ]);

        assert.deepEqual(original, [
            'HR', 'QA', 'DEV'
        ]);

        assert.notEqual(original, reversed);

        assert.deepEqual([].toReversed(), []);

        assert.deepEqual([10].toReversed(), [10]);

        console.log('Original:', original);
        console.log('Reversed copy:', reversed);
    });


    // ARR_SORT_012 - Sort employees by name

    runScenario('ARR_SORT_012 - Employee name sorting', () => {

        const sorted = employees.toSorted(
            (a, b) => a.name.localeCompare(b.name, 'en')
        );

        assert.deepEqual(
            sorted.map(employee => employee.name),
            [
                'David',
                'Emily',
                'James',
                'Michael',
                'Robert',
                'Sarah'
            ]
        );

        console.table(sorted);
    });


    // ARR_SORT_013 - Ascending salary sorting

    runScenario('ARR_SORT_013 - Ascending salary', () => {

        const sorted = employees.toSorted(
            (a, b) => a.salary - b.salary
        );

        assert.deepEqual(getIds(sorted), [
            'EMP005',
            'EMP002',
            'EMP003',
            'EMP001',
            'EMP004',
            'EMP006'
        ]);

        assert.deepEqual(
            sorted.map(employee => employee.salary),
            [35000, 40000, 45000, 50000, 60000, 70000]
        );

        console.table(sorted);
    });


    // ARR_SORT_014 - Descending salary sorting

    runScenario('ARR_SORT_014 - Descending salary', () => {

        const sorted = employees.toSorted(
            (a, b) => b.salary - a.salary
        );

        assert.deepEqual(getIds(sorted), [
            'EMP006',
            'EMP004',
            'EMP001',
            'EMP003',
            'EMP002',
            'EMP005'
        ]);

        assert.equal(sorted[0].salary, 70000);

        assert.equal(sorted.at(-1).salary, 35000);

        console.table(sorted);
    });


    // ARR_SORT_015 - Case-insensitive sorting

    runScenario('ARR_SORT_015 - Case-insensitive sorting', () => {

        const names = [
            'robert', 'Sarah', 'david', 'Emily', 'JAMES'
        ];

        const sorted = names.toSorted(
            (a, b) => a.localeCompare(
                b,
                'en',
                { sensitivity: 'base' }
            )
        );

        assert.deepEqual(sorted, [
            'david',
            'Emily',
            'JAMES',
            'robert',
            'Sarah'
        ]);

        console.log('Case-insensitive sorting:', sorted);
    });


    // ARR_SORT_016 - Multiple-property sorting

    runScenario('ARR_SORT_016 - Multiple-property sorting', () => {

        const sorted = employees.toSorted(
            (a, b) =>
                a.department.localeCompare(b.department, 'en') ||
                b.salary - a.salary
        );

        assert.deepEqual(getIds(sorted), [
            'EMP004',
            'EMP001',
            'EMP006',
            'EMP003',
            'EMP002',
            'EMP005'
        ]);

        console.table(sorted);

        console.log('Primary sorting: Department ascending');
        console.log('Secondary sorting: Salary descending');
    });


    // ARR_SORT_017 - Stable sorting and duplicates

    runScenario('ARR_SORT_017 - Stable sorting', () => {

        const records = [
            { id: 'EMP001', salary: 50000 },
            { id: 'EMP002', salary: 40000 },
            { id: 'EMP003', salary: 50000 },
            { id: 'EMP004', salary: 40000 }
        ];

        const sorted = records.toSorted(
            (a, b) => a.salary - b.salary
        );

        assert.deepEqual(getIds(sorted), [
            'EMP002',
            'EMP004',
            'EMP001',
            'EMP003'
        ]);

        // Equal salaries retain their original relative order.

        assert.deepEqual(
            [30, 10, 30, 20].toSorted((a, b) => a - b),
            [10, 20, 30, 30]
        );

        assert.deepEqual(
            [].toSorted((a, b) => a - b),
            []
        );

        console.table(sorted);
    });


    // ARR_SORT_018 - Date sorting

    runScenario('ARR_SORT_018 - Date sorting', () => {

        const joiningDates = [
            { id: 'EMP001', date: '2025-06-15' },
            { id: 'EMP002', date: '2024-03-10' },
            { id: 'EMP003', date: '2026-01-20' },
            { id: 'EMP004', date: '2025-01-05' }
        ];

        assert.equal(
            joiningDates.every(record =>
                Number.isFinite(Date.parse(record.date))
            ),
            true
        );

        const oldestFirst = joiningDates.toSorted(
            (a, b) =>
                Date.parse(a.date) - Date.parse(b.date)
        );

        const newestFirst = joiningDates.toSorted(
            (a, b) =>
                Date.parse(b.date) - Date.parse(a.date)
        );

        assert.deepEqual(getIds(oldestFirst), [
            'EMP002',
            'EMP004',
            'EMP001',
            'EMP003'
        ]);

        assert.deepEqual(getIds(newestFirst), [
            'EMP003',
            'EMP001',
            'EMP004',
            'EMP002'
        ]);

        console.log('Oldest joining dates first:');
        console.table(oldestFirst);

        console.log('Newest joining dates first:');
        console.table(newestFirst);
    });


    // ARR_SORT_019 - Sorting validation utilities

    runScenario('ARR_SORT_019 - Sorting validation utilities', () => {

        function isSorted(values, comparator) {

            return values.every(
                (value, index, array) =>
                    index === 0 ||
                    comparator(array[index - 1], value) <= 0
            );
        }

        const ascending = (a, b) => a - b;

        const descending = (a, b) => b - a;

        assert.equal(
            isSorted([10, 20, 30], ascending),
            true
        );

        assert.equal(
            isSorted([30, 20, 10], descending),
            true
        );

        assert.equal(
            isSorted([10, 30, 20], ascending),
            false
        );

        assert.equal(
            isSorted([30, 10, 20], descending),
            false
        );

        assert.equal(
            isSorted([10, 10, 20], ascending),
            true
        );

        assert.equal(
            isSorted([], ascending),
            true
        );

        assert.equal(
            isSorted([10], ascending),
            true
        );

        console.log('Ascending validation: PASS');
        console.log('Descending validation: PASS');
        console.log('Incorrect sorting detection: PASS');
    });


    // ARR_SORT_020 - Combined table validation

    runScenario('ARR_SORT_020 - Combined table validation', () => {

        function sortEmployees(
            records,
            field,
            direction = 'asc'
        ) {

            const allowedFields = [
                'id', 'name', 'department',
                'salary', 'leave'
            ];

            if (!allowedFields.includes(field)) {
                throw new Error('Invalid sorting field');
            }

            if (!['asc', 'desc'].includes(direction)) {
                throw new Error('Invalid sorting direction');
            }

            const multiplier =
                direction === 'asc' ? 1 : -1;

            return records.toSorted((a, b) => {

                const first = a[field];
                const second = b[field];

                const comparison =
                    typeof first === 'number'
                        ? first - second
                        : first.localeCompare(second, 'en');

                return comparison * multiplier;
            });
        }

        // Verify ascending salary order.

        const ascendingSalary = sortEmployees(
            employees,
            'salary',
            'asc'
        );

        assert.deepEqual(getIds(ascendingSalary), [
            'EMP005', 'EMP002', 'EMP003',
            'EMP001', 'EMP004', 'EMP006'
        ]);

        // Verify descending salary order.

        const descendingSalary = sortEmployees(
            employees,
            'salary',
            'desc'
        );

        assert.deepEqual(getIds(descendingSalary), [
            'EMP006', 'EMP004', 'EMP001',
            'EMP003', 'EMP002', 'EMP005'
        ]);

        // Verify name sorting.

        const sortedNames = sortEmployees(
            employees,
            'name'
        );

        assert.deepEqual(
            sortedNames.map(employee => employee.name),
            [
                'David', 'Emily', 'James',
                'Michael', 'Robert', 'Sarah'
            ]
        );

        // Verify department sorting.

        const sortedDepartments = sortEmployees(
            employees,
            'department'
        );

        assert.deepEqual(
            sortedDepartments.map(employee => employee.department),
            ['DEV', 'DEV', 'FIN', 'HR', 'QA', 'QA']
        );

        // Verify leave balance sorting.

        const sortedLeave = sortEmployees(
            employees,
            'leave',
            'desc'
        );

        assert.deepEqual(
            sortedLeave.map(employee => employee.leave),
            [15, 12, 10, 10, 8, 5]
        );

        // Simulated incorrect UI sorting result.

        const actualUIIds = [
            'EMP005', 'EMP003', 'EMP002',
            'EMP001', 'EMP004', 'EMP006'
        ];

        const expectedUIIds = getIds(ascendingSalary);

        assert.notDeepEqual(actualUIIds, expectedUIIds);

        const mismatches = expectedUIIds
            .map((id, index) => ({
                row: index + 1,
                expected: id,
                actual: actualUIIds[index]
            }))
            .filter(row => row.expected !== row.actual);

        assert.deepEqual(mismatches, [
            {
                row: 2,
                expected: 'EMP002',
                actual: 'EMP003'
            },
            {
                row: 3,
                expected: 'EMP003',
                actual: 'EMP002'
            }
        ]);

        // Verify invalid sorting requests.

        assert.throws(
            () => sortEmployees(employees, 'invalid'),
            /Invalid sorting field/
        );

        assert.throws(
            () => sortEmployees(employees, 'salary', 'invalid'),
            /Invalid sorting direction/
        );

        // Verify sorting preserves record count and data.

        assert.equal(
            ascendingSalary.length,
            employees.length
        );

        assert.deepEqual(
            getIds(ascendingSalary).toSorted(),
            getIds(employees).toSorted()
        );

        const originalPayroll = employees.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        const sortedPayroll = ascendingSalary.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        assert.equal(originalPayroll, 300000);

        assert.equal(sortedPayroll, originalPayroll);

        assert.deepEqual(employees, originalSnapshot);

        console.log('Ascending salary table:');
        console.table(ascendingSalary);

        console.log('Descending salary table:');
        console.table(descendingSalary);

        console.log('Detected UI sorting mismatches:');
        console.table(mismatches);

        console.log('Original payroll:', originalPayroll);
        console.log('Sorted payroll:', sortedPayroll);
        console.log('Original dataset preserved');
    });


    // ======================================
    // FINAL VALIDATION
    // ======================================

    assert.equal(completedScenarios, 20);

    assert.deepEqual(employees, originalSnapshot);

    console.log('\n==============================');
    console.log('LESSON 27.11 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Alphabetical Ascending: PASS');
    console.log('Alphabetical Descending: PASS');
    console.log('Default Numeric Sorting: PASS');
    console.log('Numeric Ascending: PASS');
    console.log('Numeric Descending: PASS');
    console.log('Negative Numbers and Decimals: PASS');
    console.log('Array Reversal: PASS');
    console.log('Original Array Mutation: PASS');
    console.log('Original Data Preservation: PASS');
    console.log('toSorted Method: PASS');
    console.log('toReversed Method: PASS');
    console.log('Employee Name Sorting: PASS');
    console.log('Ascending Salary Sorting: PASS');
    console.log('Descending Salary Sorting: PASS');
    console.log('Case-Insensitive Sorting: PASS');
    console.log('Multiple-Property Sorting: PASS');
    console.log('Stable Sorting: PASS');
    console.log('Date Sorting: PASS');
    console.log('Sorting Validation Utilities: PASS');
    console.log('Combined Table Validation: PASS');

    console.log('==============================');
    console.log('Array Sorting and Reversing Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.12 - SLICE AND SPLICE METHODS
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    const employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV',
          salary: 50000, leave: 12, active: true },

        { id: 'EMP002', name: 'Sarah', department: 'QA',
          salary: 40000, leave: 5, active: true },

        { id: 'EMP003', name: 'David', department: 'HR',
          salary: 45000, leave: 8, active: false },

        { id: 'EMP004', name: 'James', department: 'DEV',
          salary: 60000, leave: 10, active: true },

        { id: 'EMP005', name: 'Emily', department: 'QA',
          salary: 35000, leave: 10, active: false },

        { id: 'EMP006', name: 'Michael', department: 'FIN',
          salary: 70000, leave: 15, active: true }
    ];

    const originalSnapshot = structuredClone(employees);

    const getIds = records =>
        records.map(employee => employee.id);


    // ARR_SLICE_001 - Extract elements

    runScenario('ARR_SLICE_001 - Extract elements', () => {

        const numbers = [10, 20, 30, 40, 50];

        const result = numbers.slice(1, 4);

        assert.deepEqual(result, [20, 30, 40]);

        assert.deepEqual(numbers, [10, 20, 30, 40, 50]);

        console.log('Extracted values:', result);
    });


    // ARR_SLICE_002 - Starting index only

    runScenario('ARR_SLICE_002 - Starting index', () => {

        const departments = ['HR', 'QA', 'DEV', 'FIN'];

        const result = departments.slice(2);

        assert.deepEqual(result, ['DEV', 'FIN']);

        assert.equal(departments.length, 4);

        console.log('From index 2:', result);
    });


    // ARR_SLICE_003 - Negative indexes

    runScenario('ARR_SLICE_003 - Negative indexes', () => {

        const numbers = [10, 20, 30, 40, 50];

        assert.deepEqual(numbers.slice(-2), [40, 50]);

        assert.deepEqual(numbers.slice(-4, -1), [
            20, 30, 40
        ]);

        assert.deepEqual(numbers.slice(1, -1), [
            20, 30, 40
        ]);

        console.log('Last two:', numbers.slice(-2));

        console.log('Middle values:', numbers.slice(1, -1));
    });


    // ARR_SLICE_004 - First and last elements

    runScenario('ARR_SLICE_004 - First and last elements', () => {

        const firstTwo = employees.slice(0, 2);

        const lastTwo = employees.slice(-2);

        assert.deepEqual(getIds(firstTwo), [
            'EMP001', 'EMP002'
        ]);

        assert.deepEqual(getIds(lastTwo), [
            'EMP005', 'EMP006'
        ]);

        console.log('First two employees:', getIds(firstTwo));

        console.log('Last two employees:', getIds(lastTwo));
    });


    // ARR_SLICE_005 - Out-of-range indexes

    runScenario('ARR_SLICE_005 - Out-of-range indexes', () => {

        const numbers = [10, 20, 30];

        assert.deepEqual(numbers.slice(10), []);

        assert.deepEqual(numbers.slice(2, 1), []);

        assert.deepEqual(numbers.slice(1, 100), [20, 30]);

        assert.deepEqual(numbers.slice(-100), [10, 20, 30]);

        assert.deepEqual([].slice(0, 5), []);

        console.log('Out-of-range indexes handled correctly');
    });


    // ARR_SLICE_006 - Create array copy

    runScenario('ARR_SLICE_006 - Array copy', () => {

        const original = ['HR', 'QA', 'DEV'];

        const copy = original.slice();

        assert.deepEqual(copy, original);

        assert.notEqual(copy, original);

        copy[0] = 'FIN';

        assert.deepEqual(original, ['HR', 'QA', 'DEV']);

        assert.deepEqual(copy, ['FIN', 'QA', 'DEV']);

        console.log('Original:', original);
        console.log('Copy:', copy);
    });


    // ARR_SLICE_007 - Shallow copying

    runScenario('ARR_SLICE_007 - Shallow copy', () => {

        const records = [
            { id: 'EMP001', salary: 50000 },
            { id: 'EMP002', salary: 40000 }
        ];

        const copy = records.slice();

        assert.notEqual(copy, records);

        assert.equal(copy[0], records[0]);

        copy[0].salary = 55000;

        assert.equal(records[0].salary, 55000);

        const independent = structuredClone(copy);

        independent[0].salary = 60000;

        assert.equal(records[0].salary, 55000);

        assert.equal(independent[0].salary, 60000);

        console.log('Shared salary:', records[0].salary);

        console.log('Independent salary:', independent[0].salary);
    });


    // ARR_SLICE_008 - Remove single element

    runScenario('ARR_SLICE_008 - Remove single element', () => {

        const names = ['Robert', 'Sarah', 'David'];

        const removed = names.splice(1, 1);

        assert.deepEqual(removed, ['Sarah']);

        assert.deepEqual(names, ['Robert', 'David']);

        console.log('Removed:', removed);

        console.log('Remaining:', names);
    });


    // ARR_SLICE_009 - Remove multiple elements

    runScenario('ARR_SLICE_009 - Remove multiple elements', () => {

        const departments = ['HR', 'QA', 'DEV', 'FIN'];

        const removed = departments.splice(1, 2);

        assert.deepEqual(removed, ['QA', 'DEV']);

        assert.deepEqual(departments, ['HR', 'FIN']);

        console.log('Removed departments:', removed);

        console.log('Remaining departments:', departments);
    });


    // ARR_SLICE_010 - Insert elements

    runScenario('ARR_SLICE_010 - Insert elements', () => {

        const names = ['Robert', 'James'];

        const removed = names.splice(
            1, 0, 'Sarah', 'David'
        );

        assert.deepEqual(removed, []);

        assert.deepEqual(names, [
            'Robert', 'Sarah', 'David', 'James'
        ]);

        assert.equal(names.length, 4);

        console.log('After insertion:', names);
    });


    // ARR_SLICE_011 - Replace elements

    runScenario('ARR_SLICE_011 - Replace elements', () => {

        const departments = ['HR', 'QA', 'DEV'];

        const removed = departments.splice(
            1, 1, 'FIN'
        );

        assert.deepEqual(removed, ['QA']);

        assert.deepEqual(departments, [
            'HR', 'FIN', 'DEV'
        ]);

        console.log('Replaced value:', removed);

        console.log('Updated departments:', departments);
    });


    // ARR_SLICE_012 - Negative splice indexes

    runScenario('ARR_SLICE_012 - Negative splice indexes', () => {

        const names = [
            'Robert', 'Sarah', 'David', 'James'
        ];

        const removed = names.splice(-2, 1);

        assert.deepEqual(removed, ['David']);

        assert.deepEqual(names, [
            'Robert', 'Sarah', 'James'
        ]);

        console.log('Removed:', removed);

        console.log('Remaining:', names);
    });


    // ARR_SLICE_013 - Remove remaining elements

    runScenario('ARR_SLICE_013 - Remove remaining elements', () => {

        const numbers = [10, 20, 30, 40, 50];

        const removed = numbers.splice(2);

        assert.deepEqual(removed, [30, 40, 50]);

        assert.deepEqual(numbers, [10, 20]);

        console.log('Removed values:', removed);

        console.log('Remaining values:', numbers);
    });


    // ARR_SLICE_014 - Return values

    runScenario('ARR_SLICE_014 - Splice return values', () => {

        const numbers = [10, 20, 30];

        const removed = numbers.splice(1, 1, 25);

        assert.equal(Array.isArray(removed), true);

        assert.deepEqual(removed, [20]);

        assert.deepEqual(numbers, [10, 25, 30]);

        const noRemoval = numbers.splice(100, 2);

        assert.deepEqual(noRemoval, []);

        assert.deepEqual(numbers, [10, 25, 30]);

        const empty = [];

        assert.deepEqual(empty.splice(0, 1), []);

        console.log('Removed array:', removed);
    });


    // ARR_SLICE_015 - Non-mutating toSpliced()

    runScenario('ARR_SLICE_015 - toSpliced method', () => {

        const original = ['HR', 'QA', 'DEV'];

        const removed = original.toSpliced(1, 1);

        const inserted = original.toSpliced(
            1, 0, 'FIN'
        );

        const replaced = original.toSpliced(
            1, 1, 'Sales'
        );

        assert.deepEqual(removed, ['HR', 'DEV']);

        assert.deepEqual(inserted, [
            'HR', 'FIN', 'QA', 'DEV'
        ]);

        assert.deepEqual(replaced, [
            'HR', 'Sales', 'DEV'
        ]);

        assert.deepEqual(original, [
            'HR', 'QA', 'DEV'
        ]);

        assert.notEqual(original, replaced);

        console.log('Original:', original);
        console.log('Removed copy:', removed);
        console.log('Inserted copy:', inserted);
        console.log('Replaced copy:', replaced);
    });


    // ARR_SLICE_016 - Remove employee by ID

    runScenario('ARR_SLICE_016 - Remove employee by ID', () => {

        const records = structuredClone(employees);

        function removeEmployee(id) {

            const index = records.findIndex(
                employee => employee.id === id
            );

            if (index === -1) {
                return null;
            }

            const [removed] = records.splice(index, 1);

            return removed;
        }

        const removed = removeEmployee('EMP003');

        assert.equal(removed.name, 'David');

        assert.equal(records.length, 5);

        assert.equal(
            records.some(employee => employee.id === 'EMP003'),
            false
        );

        assert.equal(removeEmployee('EMP999'), null);

        assert.equal(records.length, 5);

        assert.deepEqual(employees, originalSnapshot);

        console.log('Removed employee:', removed);

        console.log('Remaining IDs:', getIds(records));
    });


    // ARR_SLICE_017 - Replace employee record

    runScenario('ARR_SLICE_017 - Replace employee record', () => {

        const records = structuredClone(employees);

        const index = records.findIndex(
            employee => employee.id === 'EMP002'
        );

        assert.notEqual(index, -1);

        const revised = {
            ...records[index],
            salary: 45000,
            department: 'DEV'
        };

        const [oldRecord] = records.splice(
            index, 1, revised
        );

        assert.equal(oldRecord.salary, 40000);

        assert.equal(oldRecord.department, 'QA');

        assert.equal(records[index].salary, 45000);

        assert.equal(records[index].department, 'DEV');

        assert.equal(records.length, 6);

        assert.deepEqual(
            getIds(records),
            getIds(employees)
        );

        assert.deepEqual(employees, originalSnapshot);

        console.log('Old employee record:', oldRecord);

        console.log('Revised employee record:', records[index]);
    });


    // ARR_SLICE_018 - Pagination validation

    runScenario('ARR_SLICE_018 - Pagination validation', () => {

        const pageSize = 2;

        const page1 = employees.slice(0, pageSize);

        const page2 = employees.slice(
            pageSize, pageSize * 2
        );

        const page3 = employees.slice(
            pageSize * 2, pageSize * 3
        );

        const page4 = employees.slice(
            pageSize * 3, pageSize * 4
        );

        assert.deepEqual(getIds(page1), [
            'EMP001', 'EMP002'
        ]);

        assert.deepEqual(getIds(page2), [
            'EMP003', 'EMP004'
        ]);

        assert.deepEqual(getIds(page3), [
            'EMP005', 'EMP006'
        ]);

        assert.deepEqual(page4, []);

        const combined = [
            ...page1, ...page2, ...page3
        ];

        assert.deepEqual(combined, employees);

        assert.equal(new Set(getIds(combined)).size, 6);

        console.log('Page 1:', getIds(page1));
        console.log('Page 2:', getIds(page2));
        console.log('Page 3:', getIds(page3));
        console.log('Page 4:', getIds(page4));
    });


    // ARR_SLICE_019 - Reusable pagination utility

    runScenario('ARR_SLICE_019 - Pagination utility', () => {

        function paginate(records, page = 1, pageSize = 2) {

            if (!Number.isInteger(page) || page < 1) {
                throw new Error('Invalid page number');
            }

            if (!Number.isInteger(pageSize) || pageSize < 1) {
                throw new Error('Invalid page size');
            }

            const start = (page - 1) * pageSize;

            const end = start + pageSize;

            return {
                page,
                pageSize,
                totalRecords: records.length,
                totalPages: Math.ceil(
                    records.length / pageSize
                ),
                records: records.slice(start, end)
            };
        }

        const data = Array.from(
            { length: 23 },

            (_, index) => ({
                id: 'EMP' + String(index + 1).padStart(3, '0')
            })
        );

        const first = paginate(data, 1, 10);

        const second = paginate(data, 2, 10);

        const last = paginate(data, 3, 10);

        const missing = paginate(data, 4, 10);

        assert.equal(first.totalPages, 3);

        assert.equal(first.totalRecords, 23);

        assert.equal(first.records.length, 10);

        assert.equal(second.records.length, 10);

        assert.equal(last.records.length, 3);

        assert.deepEqual(getIds(last.records), [
            'EMP021', 'EMP022', 'EMP023'
        ]);

        assert.deepEqual(missing.records, []);

        assert.throws(
            () => paginate(data, 0, 10),
            /Invalid page number/
        );

        assert.throws(
            () => paginate(data, 1, 0),
            /Invalid page size/
        );

        const empty = paginate([], 1, 10);

        assert.equal(empty.totalPages, 0);

        assert.deepEqual(empty.records, []);

        assert.equal(data.length, 23);

        console.table([
            { page: 1, records: first.records.length },
            { page: 2, records: second.records.length },
            { page: 3, records: last.records.length },
            { page: 4, records: missing.records.length }
        ]);
    });


    // ARR_SLICE_020 - Combined employee workflow

    runScenario('ARR_SLICE_020 - Combined employee workflow', () => {

        const records = structuredClone(employees);

        const transactions = [];

        // Insert a new employee at index 2.

        const newEmployee = {
            id: 'EMP007',
            name: 'Jessica',
            department: 'HR',
            salary: 55000,
            leave: 6,
            active: true
        };

        const inserted = records.splice(
            2, 0, newEmployee
        );

        assert.deepEqual(inserted, []);

        assert.equal(records.length, 7);

        assert.equal(records[2].id, 'EMP007');

        transactions.push({
            id: 'EMP007',
            operation: 'Insertion'
        });

        // Remove inactive employee David.

        const deleteIndex = records.findIndex(
            employee => employee.id === 'EMP003'
        );

        assert.notEqual(deleteIndex, -1);

        const [removed] = records.splice(deleteIndex, 1);

        assert.equal(removed.name, 'David');

        assert.equal(records.length, 6);

        transactions.push({
            id: 'EMP003',
            operation: 'Removal'
        });

        // Replace Sarah's record with revised salary.

        const updateIndex = records.findIndex(
            employee => employee.id === 'EMP002'
        );

        assert.notEqual(updateIndex, -1);

        const revised = {
            ...records[updateIndex],
            salary: 45000
        };

        const [previous] = records.splice(
            updateIndex, 1, revised
        );

        assert.equal(previous.salary, 40000);

        assert.equal(records[updateIndex].salary, 45000);

        transactions.push({
            id: 'EMP002',
            operation: 'Replacement'
        });

        // Validate final employee order.

        assert.deepEqual(getIds(records), [
            'EMP001',
            'EMP002',
            'EMP007',
            'EMP004',
            'EMP005',
            'EMP006'
        ]);

        // Validate pagination after modifications.

        const pages = [];

        for (let start = 0; start < records.length; start += 2) {

            pages.push(records.slice(start, start + 2));
        }

        assert.equal(pages.length, 3);

        assert.deepEqual(getIds(pages[0]), [
            'EMP001', 'EMP002'
        ]);

        assert.deepEqual(getIds(pages[1]), [
            'EMP007', 'EMP004'
        ]);

        assert.deepEqual(getIds(pages[2]), [
            'EMP005', 'EMP006'
        ]);

        // Validate business totals.

        const totalPayroll = records.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        const activePayroll = records

            .filter(employee => employee.active)

            .reduce(
                (sum, employee) => sum + employee.salary,
                0
            );

        const totalLeave = records.reduce(
            (sum, employee) => sum + employee.leave,
            0
        );

        assert.equal(records.length, 6);

        assert.equal(
            records.filter(employee => employee.active).length,
            5
        );

        assert.equal(totalPayroll, 315000);

        assert.equal(activePayroll, 280000);

        assert.equal(totalLeave, 58);

        assert.equal(transactions.length, 3);

        assert.equal(new Set(getIds(records)).size, 6);

        // Validate non-mutating alternative.

        const alternative = records.toSpliced(0, 1);

        assert.equal(alternative.length, 5);

        assert.equal(records.length, 6);

        // Preserve original employee dataset.

        assert.deepEqual(employees, originalSnapshot);

        console.log('Final employee records:');

        console.table(records);

        console.log('Transaction history:');

        console.table(transactions);

        console.log('Dashboard summary:');

        console.table({
            totalEmployees: records.length,
            activeEmployees: 5,
            inactiveEmployees: 1,
            totalPayroll,
            activePayroll,
            totalLeave,
            totalPages: pages.length,
            transactions: transactions.length
        });
    });


    // ======================================
    // FINAL VALIDATION
    // ======================================

    assert.equal(completedScenarios, 20);

    assert.deepEqual(employees, originalSnapshot);

    console.log('\n==============================');
    console.log('LESSON 27.12 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Array Extraction: PASS');
    console.log('Starting Index: PASS');
    console.log('Negative Slice Indexes: PASS');
    console.log('First and Last Elements: PASS');
    console.log('Out-of-Range Indexes: PASS');
    console.log('Array Copying: PASS');
    console.log('Shallow Copy Validation: PASS');
    console.log('Single Element Removal: PASS');
    console.log('Multiple Element Removal: PASS');
    console.log('Element Insertion: PASS');
    console.log('Element Replacement: PASS');
    console.log('Negative Splice Indexes: PASS');
    console.log('Remaining Element Removal: PASS');
    console.log('Splice Return Values: PASS');
    console.log('toSpliced Method: PASS');
    console.log('Employee Removal: PASS');
    console.log('Employee Replacement: PASS');
    console.log('Pagination Validation: PASS');
    console.log('Reusable Pagination Utility: PASS');
    console.log('Combined Employee Workflow: PASS');

    console.log('==============================');
    console.log('Array Slice and Splice Methods Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.13 - SPREAD AND DESTRUCTURING
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    const employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV',
          salary: 50000, leave: 12, active: true },

        { id: 'EMP002', name: 'Sarah', department: 'QA',
          salary: 40000, leave: 5, active: true },

        { id: 'EMP003', name: 'David', department: 'HR',
          salary: 45000, leave: 8, active: false },

        { id: 'EMP004', name: 'James', department: 'DEV',
          salary: 60000, leave: 10, active: true },

        { id: 'EMP005', name: 'Emily', department: 'QA',
          salary: 35000, leave: 10, active: false },

        { id: 'EMP006', name: 'Michael', department: 'FIN',
          salary: 70000, leave: 15, active: true }
    ];

    const originalSnapshot = structuredClone(employees);

    const getIds = records =>
        records.map(employee => employee.id);


    // ARR_SPREAD_001 - Copy an array

    runScenario('ARR_SPREAD_001 - Copy array', () => {

        const original = ['HR', 'QA', 'DEV'];

        const copy = [...original];

        assert.deepEqual(copy, original);

        assert.notEqual(copy, original);

        copy.push('FIN');

        assert.deepEqual(original, ['HR', 'QA', 'DEV']);

        assert.deepEqual(copy, ['HR', 'QA', 'DEV', 'FIN']);

        console.log('Original:', original);
        console.log('Copy:', copy);
    });


    // ARR_SPREAD_002 - Merge arrays

    runScenario('ARR_SPREAD_002 - Merge two arrays', () => {

        const technical = ['DEV', 'QA'];

        const nonTechnical = ['HR', 'FIN'];

        const merged = [
            ...technical,
            ...nonTechnical
        ];

        assert.deepEqual(merged, [
            'DEV', 'QA', 'HR', 'FIN'
        ]);

        assert.equal(technical.length, 2);

        assert.equal(nonTechnical.length, 2);

        console.log('Merged departments:', merged);
    });


    // ARR_SPREAD_003 - Merge multiple arrays

    runScenario('ARR_SPREAD_003 - Merge multiple arrays', () => {

        const loginTests = ['TC001', 'TC002'];

        const employeeTests = ['TC003', 'TC004'];

        const payrollTests = ['TC005', 'TC006'];

        const allTests = [
            ...loginTests,
            ...employeeTests,
            ...payrollTests
        ];

        assert.deepEqual(allTests, [
            'TC001', 'TC002', 'TC003',
            'TC004', 'TC005', 'TC006'
        ]);

        assert.equal(allTests.length, 6);

        console.log('Combined test suite:', allTests);
    });


    // ARR_SPREAD_004 - Non-mutating addition

    runScenario('ARR_SPREAD_004 - Add without mutation', () => {

        const departments = ['HR', 'QA'];

        const updated = [
            'Admin',
            ...departments,
            'DEV',
            'FIN'
        ];

        assert.deepEqual(updated, [
            'Admin', 'HR', 'QA', 'DEV', 'FIN'
        ]);

        assert.deepEqual(departments, ['HR', 'QA']);

        console.log('Updated departments:', updated);
    });


    // ARR_SPREAD_005 - Function arguments

    runScenario('ARR_SPREAD_005 - Function arguments', () => {

        const salaries = [
            50000, 40000, 45000,
            60000, 35000, 70000
        ];

        const maximum = Math.max(...salaries);

        const minimum = Math.min(...salaries);

        function calculateTotal(a, b, c) {

            return a + b + c;
        }

        const values = [10, 20, 30];

        assert.equal(maximum, 70000);

        assert.equal(minimum, 35000);

        assert.equal(calculateTotal(...values), 60);

        console.log('Maximum salary:', maximum);
        console.log('Minimum salary:', minimum);
    });


    // ARR_SPREAD_006 - Remove duplicate values

    runScenario('ARR_SPREAD_006 - Remove duplicates', () => {

        const departments = [
            'HR', 'QA', 'DEV', 'HR', 'QA', 'FIN'
        ];

        const unique = [...new Set(departments)];

        assert.deepEqual(unique, [
            'HR', 'QA', 'DEV', 'FIN'
        ]);

        assert.equal(unique.length, 4);

        assert.equal(departments.length, 6);

        console.log('Unique departments:', unique);
    });


    // ARR_SPREAD_007 - Shallow copy

    runScenario('ARR_SPREAD_007 - Shallow copy', () => {

        const original = [
            {
                id: 'EMP001',
                salary: 50000,
                address: { city: 'Hyderabad' }
            }
        ];

        const copy = [...original];

        assert.notEqual(copy, original);

        assert.equal(copy[0], original[0]);

        copy[0].salary = 55000;

        assert.equal(original[0].salary, 55000);

        // Object spread creates a shallow object copy.

        const objectCopy = { ...original[0] };

        objectCopy.salary = 60000;

        assert.equal(original[0].salary, 55000);

        assert.equal(
            objectCopy.address,
            original[0].address
        );

        // Deep copy creates independent nested objects.

        const deepCopy = structuredClone(original);

        deepCopy[0].address.city = 'Bengaluru';

        assert.equal(
            original[0].address.city,
            'Hyderabad'
        );

        assert.equal(
            deepCopy[0].address.city,
            'Bengaluru'
        );

        console.log('Shallow and deep copying validated');
    });


    // ARR_SPREAD_008 - Basic destructuring

    runScenario('ARR_SPREAD_008 - Basic destructuring', () => {

        const employee = [
            'EMP001', 'Robert', 'DEV', 50000
        ];

        const [id, name, department, salary] = employee;

        assert.equal(id, 'EMP001');

        assert.equal(name, 'Robert');

        assert.equal(department, 'DEV');

        assert.equal(salary, 50000);

        console.log({ id, name, department, salary });
    });


    // ARR_SPREAD_009 - Skip elements

    runScenario('ARR_SPREAD_009 - Skip elements', () => {

        const employee = [
            'EMP001', 'Robert', 'DEV', 50000
        ];

        const [id, , , salary] = employee;

        assert.equal(id, 'EMP001');

        assert.equal(salary, 50000);

        console.log('Employee ID:', id);
        console.log('Salary:', salary);
    });


    // ARR_SPREAD_010 - Default values

    runScenario('ARR_SPREAD_010 - Default values', () => {

        const employee = ['EMP001', 'Robert'];

        const [
            id,
            name,
            department = 'HR',
            salary = 30000
        ] = employee;

        assert.equal(id, 'EMP001');

        assert.equal(name, 'Robert');

        assert.equal(department, 'HR');

        assert.equal(salary, 30000);

        const [value = 10] = [];

        assert.equal(value, 10);

        console.log({ id, name, department, salary });
    });


    // ARR_SPREAD_011 - Null, zero and false

    runScenario('ARR_SPREAD_011 - Preserve valid falsy values', () => {

        const values = [
            undefined, null, 0, false, ''
        ];

        const [
            first = 100,
            second = 200,
            leave = 10,
            active = true,
            name = 'Unknown'
        ] = values;

        assert.equal(first, 100);

        assert.equal(second, null);

        assert.equal(leave, 0);

        assert.equal(active, false);

        assert.equal(name, '');

        console.log({
            first,
            second,
            leave,
            active,
            name
        });
    });


    // ARR_SPREAD_012 - Rest syntax

    runScenario('ARR_SPREAD_012 - Rest syntax', () => {

        const departments = [
            'HR', 'QA', 'DEV', 'FIN'
        ];

        const [first, ...remaining] = departments;

        assert.equal(first, 'HR');

        assert.deepEqual(remaining, [
            'QA', 'DEV', 'FIN'
        ]);

        const [only, ...empty] = ['Admin'];

        assert.equal(only, 'Admin');

        assert.deepEqual(empty, []);

        remaining.push('Sales');

        assert.equal(departments.length, 4);

        console.log('First:', first);
        console.log('Remaining:', remaining);
    });


    // ARR_SPREAD_013 - Swap variables

    runScenario('ARR_SPREAD_013 - Swap variables', () => {

        let first = 'HR';

        let second = 'QA';

        [first, second] = [second, first];

        assert.equal(first, 'QA');

        assert.equal(second, 'HR');

        const salaries = [50000, 40000];

        [salaries[0], salaries[1]] = [
            salaries[1],
            salaries[0]
        ];

        assert.deepEqual(salaries, [
            40000, 50000
        ]);

        console.log('Swapped departments:', first, second);

        console.log('Swapped salaries:', salaries);
    });


    // ARR_SPREAD_014 - Nested destructuring

    runScenario('ARR_SPREAD_014 - Nested destructuring', () => {

        const employee = [
            'EMP001',
            ['Robert', 'DEV'],
            [50000, 12]
        ];

        const [
            id,
            [name, department],
            [salary, leave]
        ] = employee;

        assert.equal(id, 'EMP001');

        assert.equal(name, 'Robert');

        assert.equal(department, 'DEV');

        assert.equal(salary, 50000);

        assert.equal(leave, 12);

        console.log({
            id,
            name,
            department,
            salary,
            leave
        });
    });


    // ARR_SPREAD_015 - Function parameters

    runScenario('ARR_SPREAD_015 - Destructure function parameters', () => {

        function createEmployee([
            id,
            name,
            salary = 30000
        ]) {

            return {
                id,
                name,
                salary,
                active: true
            };
        }

        const employee = createEmployee([
            'EMP007',
            'Jessica',
            55000
        ]);

        assert.deepEqual(employee, {
            id: 'EMP007',
            name: 'Jessica',
            salary: 55000,
            active: true
        });

        const defaultEmployee = createEmployee([
            'EMP008',
            'Thomas'
        ]);

        assert.equal(defaultEmployee.salary, 30000);

        console.log('Generated employee:', employee);

        console.log('Default employee:', defaultEmployee);
    });


    // ARR_SPREAD_016 - Function return values

    runScenario('ARR_SPREAD_016 - Destructure return values', () => {

        function calculateSalary(salary, percentage) {

            const increment = Math.round(
                salary * percentage / 100
            );

            const revised = salary + increment;

            return [
                salary,
                increment,
                revised
            ];
        }

        const [
            originalSalary,
            increment,
            revisedSalary
        ] = calculateSalary(50000, 10);

        assert.equal(originalSalary, 50000);

        assert.equal(increment, 5000);

        assert.equal(revisedSalary, 55000);

        console.log({
            originalSalary,
            increment,
            revisedSalary
        });
    });


    // ARR_SPREAD_017 - Merge employee datasets

    runScenario('ARR_SPREAD_017 - Merge employee datasets', () => {

        const active = employees.filter(
            employee => employee.active
        );

        const inactive = employees.filter(
            employee => !employee.active
        );

        const combined = [
            ...active,
            ...inactive
        ];

        assert.deepEqual(getIds(combined), [
            'EMP001',
            'EMP002',
            'EMP004',
            'EMP006',
            'EMP003',
            'EMP005'
        ]);

        assert.equal(combined.length, 6);

        assert.equal(
            new Set(getIds(combined)).size,
            6
        );

        assert.deepEqual(
            getIds(combined).toSorted(),
            getIds(employees).toSorted()
        );

        assert.deepEqual(employees, originalSnapshot);

        console.table(combined);
    });


    // ARR_SPREAD_018 - Prepare independent test data

    runScenario('ARR_SPREAD_018 - Prepare independent test data', () => {

        const revised = employees.map(employee => ({
            ...employee,

            salary: employee.active
                ? Math.round(employee.salary * 1.10)
                : employee.salary
        }));

        assert.deepEqual(
            revised.map(employee => employee.salary),
            [55000, 44000, 45000, 66000, 35000, 77000]
        );

        assert.equal(revised.length, 6);

        assert.notEqual(revised[0], employees[0]);

        const totalPayroll = revised.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        assert.equal(totalPayroll, 322000);

        revised[0].name = 'Modified Employee';

        assert.equal(employees[0].name, 'Robert');

        assert.deepEqual(employees, originalSnapshot);

        console.log('Revised payroll:', totalPayroll);

        console.log('Original test dataset preserved');
    });


    // ARR_SPREAD_019 - Automation result extraction

    runScenario('ARR_SPREAD_019 - Automation results', () => {

        // Simulated test execution results.

        const loginResults = [
            { id: 'TC001', status: 'Passed', duration: 500 },
            { id: 'TC002', status: 'Failed', duration: 1200 }
        ];

        const employeeResults = [
            { id: 'TC003', status: 'Passed', duration: 800 },
            { id: 'TC004', status: 'Skipped', duration: 0 }
        ];

        const payrollResults = [
            { id: 'TC005', status: 'Failed', duration: 1500 },
            { id: 'TC006', status: 'Passed', duration: 600 }
        ];

        const results = [
            ...loginResults,
            ...employeeResults,
            ...payrollResults
        ];

        const [firstTest, ...remainingTests] = results;

        const failures = results.filter(
            test => test.status === 'Failed'
        );

        const [firstFailure, lastFailure] = failures;

        const durations = results.map(
            test => test.duration
        );

        const maximumDuration = Math.max(...durations);

        assert.equal(results.length, 6);

        assert.equal(firstTest.id, 'TC001');

        assert.equal(remainingTests.length, 5);

        assert.equal(failures.length, 2);

        assert.equal(firstFailure.id, 'TC002');

        assert.equal(lastFailure.id, 'TC005');

        assert.equal(maximumDuration, 1500);

        assert.equal(
            durations.reduce((sum, duration) => sum + duration, 0),
            4600
        );

        console.table(results);

        console.log('First test:', firstTest.id);

        console.log('First failure:', firstFailure.id);

        console.log('Last failure:', lastFailure.id);

        console.log('Maximum duration:', maximumDuration);
    });


    // ARR_SPREAD_020 - Combined employee dataset

    runScenario('ARR_SPREAD_020 - Combined dataset validation', () => {

        const newEmployees = [
            {
                id: 'EMP007',
                name: 'Jessica',
                department: 'HR',
                salary: 55000,
                leave: 6,
                active: true
            },
            {
                id: 'EMP008',
                name: 'Thomas',
                department: 'DEV',
                salary: 65000,
                leave: 4,
                active: true
            }
        ];

        const newEmployeesSnapshot =
            structuredClone(newEmployees);

        // Merge datasets with independent employee objects.

        const combined = [
            ...structuredClone(employees),
            ...structuredClone(newEmployees)
        ];

        assert.equal(combined.length, 8);

        // Extract first employee and remaining employees.

        const [firstEmployee, ...remainingEmployees] =
            combined;

        assert.equal(firstEmployee.id, 'EMP001');

        assert.equal(remainingEmployees.length, 7);

        // Extract employee names and salaries.

        const salaries = combined.map(
            employee => employee.salary
        );

        const maximumSalary = Math.max(...salaries);

        const minimumSalary = Math.min(...salaries);

        assert.equal(maximumSalary, 70000);

        assert.equal(minimumSalary, 35000);

        // Increase active employee salaries by 10%.

        const revised = combined.map(employee => ({
            ...employee,

            salary: employee.active
                ? Math.round(employee.salary * 1.10)
                : employee.salary
        }));

        // Split the revised dataset.

        const [first, second, ...otherEmployees] = revised;

        assert.equal(first.salary, 55000);

        assert.equal(second.salary, 44000);

        assert.equal(otherEmployees.length, 6);

        // Reconstruct the full dataset.

        const reconstructed = [
            first,
            second,
            ...otherEmployees
        ];

        assert.deepEqual(reconstructed, revised);

        // Collect unique departments.

        const departments = [
            ...new Set(
                reconstructed.map(
                    employee => employee.department
                )
            )
        ].toSorted();

        assert.deepEqual(departments, [
            'DEV', 'FIN', 'HR', 'QA'
        ]);

        // Generate reusable summary.

        const summary = reconstructed.reduce(
            (result, employee) => {

                result.totalEmployees++;

                result.totalPayroll += employee.salary;

                result.totalLeave += employee.leave;

                if (employee.active) {

                    result.activeEmployees++;

                    result.activePayroll += employee.salary;

                } else {

                    result.inactiveEmployees++;
                }

                return result;

            },
            {
                totalEmployees: 0,
                activeEmployees: 0,
                inactiveEmployees: 0,
                totalPayroll: 0,
                activePayroll: 0,
                totalLeave: 0
            }
        );

        const originalCombinedPayroll = combined.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        const totalIncrement =
            summary.totalPayroll - originalCombinedPayroll;

        assert.equal(originalCombinedPayroll, 420000);

        assert.equal(totalIncrement, 34000);

        assert.deepEqual(summary, {
            totalEmployees: 8,
            activeEmployees: 6,
            inactiveEmployees: 2,
            totalPayroll: 454000,
            activePayroll: 374000,
            totalLeave: 70
        });

        assert.equal(
            new Set(getIds(reconstructed)).size,
            8
        );

        assert.deepEqual(
            reconstructed.map(employee => employee.salary),
            [
                55000,
                44000,
                45000,
                66000,
                35000,
                77000,
                60500,
                71500
            ]
        );

        // Verify both source datasets remain unchanged.

        assert.deepEqual(employees, originalSnapshot);

        assert.deepEqual(
            newEmployees,
            newEmployeesSnapshot
        );

        assert.equal(employees.length, 6);

        assert.equal(newEmployees.length, 2);

        console.log('Final employee records:');

        console.table(reconstructed);

        console.log('Dashboard summary:');

        console.table({
            ...summary,
            originalCombinedPayroll,
            totalIncrement,
            uniqueDepartments: departments.length
        });
    });


    // ======================================
    // FINAL VALIDATION
    // ======================================

    assert.equal(completedScenarios, 20);

    assert.deepEqual(employees, originalSnapshot);

    console.log('\n==============================');
    console.log('LESSON 27.13 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Array Copying: PASS');
    console.log('Two Array Merging: PASS');
    console.log('Multiple Array Merging: PASS');
    console.log('Non-Mutating Addition: PASS');
    console.log('Spread Function Arguments: PASS');
    console.log('Duplicate Removal: PASS');
    console.log('Shallow Copy Validation: PASS');
    console.log('Basic Destructuring: PASS');
    console.log('Skipping Elements: PASS');
    console.log('Default Values: PASS');
    console.log('Falsy Value Preservation: PASS');
    console.log('Rest Syntax: PASS');
    console.log('Variable Swapping: PASS');
    console.log('Nested Destructuring: PASS');
    console.log('Function Parameter Destructuring: PASS');
    console.log('Function Return Destructuring: PASS');
    console.log('Employee Dataset Merging: PASS');
    console.log('Independent Test Data: PASS');
    console.log('Automation Result Extraction: PASS');
    console.log('Combined Dataset Validation: PASS');

    console.log('==============================');
    console.log('Array Spread and Destructuring Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.14 - MULTIDIMENSIONAL ARRAYS
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    // Column positions:
    // 0 - Employee ID
    // 1 - Employee Name
    // 2 - Department
    // 3 - Salary
    // 4 - Leave Balance
    // 5 - Active Status

    const employees = [
        ['EMP001', 'Robert', 'DEV', 50000, 12, true],
        ['EMP002', 'Sarah', 'QA', 40000, 5, true],
        ['EMP003', 'David', 'HR', 45000, 8, false],
        ['EMP004', 'James', 'DEV', 60000, 10, true],
        ['EMP005', 'Emily', 'QA', 35000, 10, false],
        ['EMP006', 'Michael', 'FIN', 70000, 15, true]
    ];

    const originalSnapshot = structuredClone(employees);


    // ARR_MULTI_001 - Create two-dimensional array

    runScenario('ARR_MULTI_001 - Create 2D array', () => {

        const matrix = [
            [10, 20, 30],
            [40, 50, 60]
        ];

        assert.equal(Array.isArray(matrix), true);

        assert.equal(matrix.length, 2);

        assert.equal(Array.isArray(matrix[0]), true);

        assert.equal(matrix[0].length, 3);

        assert.deepEqual(matrix[1], [40, 50, 60]);

        console.table(matrix);
    });


    // ARR_MULTI_002 - Access row and column

    runScenario('ARR_MULTI_002 - Access row and column', () => {

        assert.equal(employees[0][0], 'EMP001');

        assert.equal(employees[1][1], 'Sarah');

        assert.equal(employees[2][2], 'HR');

        assert.equal(employees[3][3], 60000);

        assert.equal(employees[4][4], 10);

        assert.equal(employees[5][5], true);

        // Safely handle unavailable positions.

        assert.equal(employees[0][10], undefined);

        assert.equal(employees[99]?.[0], undefined);

        console.log('Employee name:', employees[1][1]);

        console.log('Employee salary:', employees[3][3]);
    });


    // ARR_MULTI_003 - Matrix dimensions

    runScenario('ARR_MULTI_003 - Matrix dimensions', () => {

        const rows = employees.length;

        const columns = employees[0].length;

        const rectangular = employees.every(
            row => row.length === columns
        );

        const totalCells = employees.reduce(
            (sum, row) => sum + row.length,
            0
        );

        assert.equal(rows, 6);

        assert.equal(columns, 6);

        assert.equal(rectangular, true);

        assert.equal(totalCells, 36);

        console.log({
            rows,
            columns,
            totalCells,
            rectangular
        });
    });


    // ARR_MULTI_004 - Update matrix elements

    runScenario('ARR_MULTI_004 - Update matrix elements', () => {

        const records = structuredClone(employees);

        records[0][3] = 55000;

        records[1][4] = 2;

        records[2][5] = true;

        assert.equal(records[0][3], 55000);

        assert.equal(records[1][4], 2);

        assert.equal(records[2][5], true);

        assert.equal(employees[0][3], 50000);

        assert.equal(employees[1][4], 5);

        assert.equal(employees[2][5], false);

        console.table(records);
    });


    // ARR_MULTI_005 - Nested for loops

    runScenario('ARR_MULTI_005 - Nested for loops', () => {

        const matrix = [
            [10, 20],
            [30, 40],
            [50, 60]
        ];

        const collected = [];

        for (let row = 0; row < matrix.length; row++) {

            for (
                let col = 0;
                col < matrix[row].length;
                col++
            ) {

                collected.push(matrix[row][col]);
            }
        }

        assert.deepEqual(collected, [
            10, 20, 30, 40, 50, 60
        ]);

        assert.equal(collected.length, 6);

        console.log('Collected values:', collected);
    });


    // ARR_MULTI_006 - Nested for...of

    runScenario('ARR_MULTI_006 - Nested for...of', () => {

        const departments = [
            ['Robert', 'James'],
            ['Sarah', 'Emily'],
            ['David'],
            ['Michael']
        ];

        const names = [];

        for (const department of departments) {

            for (const name of department) {

                names.push(name);
            }
        }

        assert.deepEqual(names, [
            'Robert', 'James',
            'Sarah', 'Emily',
            'David', 'Michael'
        ]);

        console.log('Collected employee names:', names);
    });


    // ARR_MULTI_007 - Extract specific columns

    runScenario('ARR_MULTI_007 - Extract matrix columns', () => {

        const ids = employees.map(row => row[0]);

        const names = employees.map(row => row[1]);

        const salaries = employees.map(row => row[3]);

        assert.deepEqual(ids, [
            'EMP001', 'EMP002', 'EMP003',
            'EMP004', 'EMP005', 'EMP006'
        ]);

        assert.deepEqual(names, [
            'Robert', 'Sarah', 'David',
            'James', 'Emily', 'Michael'
        ]);

        assert.deepEqual(salaries, [
            50000, 40000, 45000,
            60000, 35000, 70000
        ]);

        console.log('Names:', names);
        console.log('Salaries:', salaries);
    });


    // ARR_MULTI_008 - Calculate row totals

    runScenario('ARR_MULTI_008 - Calculate row totals', () => {

        // Weekly working hours for three employees.

        const timesheets = [
            [8, 8, 8, 8, 8],
            [8, 7, 8, 6, 8],
            [8, 8, 0, 8, 8]
        ];

        const totals = timesheets.map(
            row => row.reduce(
                (sum, hours) => sum + hours,
                0
            )
        );

        assert.deepEqual(totals, [40, 37, 32]);

        assert.equal(
            totals.reduce((sum, hours) => sum + hours, 0),
            109
        );

        console.log('Employee weekly hours:', totals);
    });


    // ARR_MULTI_009 - Calculate column totals

    runScenario('ARR_MULTI_009 - Calculate column totals', () => {

        const timesheets = [
            [8, 8, 8, 8, 8],
            [8, 7, 8, 6, 8],
            [8, 8, 0, 8, 8]
        ];

        const columnTotals = timesheets[0].map(
            (_, columnIndex) => {

                return timesheets.reduce(
                    (sum, row) => sum + row[columnIndex],
                    0
                );
            }
        );

        assert.deepEqual(columnTotals, [
            24, 23, 16, 22, 24
        ]);

        assert.equal(
            columnTotals.reduce((sum, hours) => sum + hours, 0),
            109
        );

        console.log('Daily total hours:', columnTotals);
    });


    // ARR_MULTI_010 - Jagged arrays

    runScenario('ARR_MULTI_010 - Jagged arrays', () => {

        const departments = [
            ['Robert', 'James'],
            ['Sarah', 'Emily', 'Jessica'],
            ['David'],
            []
        ];

        const departmentCounts = departments.map(
            row => row.length
        );

        const totalEmployees = departments.reduce(
            (sum, row) => sum + row.length,
            0
        );

        assert.deepEqual(departmentCounts, [
            2, 3, 1, 0
        ]);

        assert.equal(totalEmployees, 6);

        assert.equal(
            departments.every(
                row => row.length === departments[0].length
            ),
            false
        );

        console.log('Department counts:', departmentCounts);
    });


    // ARR_MULTI_011 - Three-dimensional arrays

    runScenario('ARR_MULTI_011 - Three-dimensional arrays', () => {

        const company = [
            [
                ['Robert', 'James'],
                ['Sarah', 'Emily']
            ],
            [
                ['David', 'Jessica'],
                ['Michael', 'Thomas']
            ]
        ];

        assert.equal(company.length, 2);

        assert.equal(company[0][0][0], 'Robert');

        assert.equal(company[1][0][1], 'Jessica');

        assert.equal(company[1][1][0], 'Michael');

        assert.equal(company.flat(2).length, 8);

        console.log('Selected employee:', company[1][0][1]);
    });


    // ARR_MULTI_012 - Flatten arrays

    runScenario('ARR_MULTI_012 - Flatten arrays', () => {

        const nested = [
            [10, 20],
            [30, 40],
            [50, 60]
        ];

        const flattened = nested.flat();

        assert.deepEqual(flattened, [
            10, 20, 30, 40, 50, 60
        ]);

        assert.equal(nested.length, 3);

        assert.equal(flattened.length, 6);

        assert.deepEqual([[], [10], []].flat(), [10]);

        console.log('Flattened array:', flattened);
    });


    // ARR_MULTI_013 - Flattening depths

    runScenario('ARR_MULTI_013 - Flattening depths', () => {

        const nested = [
            10, [20, [30, [40]]]
        ];

        assert.deepEqual(
            nested.flat(0),
            [10, [20, [30, [40]]]]
        );

        assert.deepEqual(
            nested.flat(1),
            [10, 20, [30, [40]]]
        );

        assert.deepEqual(
            nested.flat(2),
            [10, 20, 30, [40]]
        );

        assert.deepEqual(
            nested.flat(3),
            [10, 20, 30, 40]
        );

        assert.deepEqual(
            nested.flat(Infinity),
            [10, 20, 30, 40]
        );

        console.log('Depth 1:', nested.flat(1));

        console.log('Depth 2:', nested.flat(2));

        console.log('Full flatten:', nested.flat(Infinity));
    });


    // ARR_MULTI_014 - flatMap()

    runScenario('ARR_MULTI_014 - flatMap transformation', () => {

        const numbers = [1, 2, 3];

        const result = numbers.flatMap(
            number => [number, number * 10]
        );

        assert.deepEqual(result, [
            1, 10, 2, 20, 3, 30
        ]);

        assert.deepEqual(
            result,
            numbers.map(
                number => [number, number * 10]
            ).flat()
        );

        // Returning [] excludes an element.

        const selected = numbers.flatMap(
            number => number > 1
                ? [number * 100]
                : []
        );

        assert.deepEqual(selected, [200, 300]);

        console.log('Transformed values:', result);

        console.log('Selected values:', selected);
    });


    // ARR_MULTI_015 - Generate test combinations

    runScenario('ARR_MULTI_015 - Test combinations', () => {

        const browsers = [
            'chromium', 'firefox', 'webkit'
        ];

        const roles = [
            'Admin', 'Employee'
        ];

        const combinations = browsers.flatMap(
            browser => roles.map(
                role => ({ browser, role })
            )
        );

        assert.equal(combinations.length, 6);

        assert.deepEqual(combinations, [
            { browser: 'chromium', role: 'Admin' },
            { browser: 'chromium', role: 'Employee' },
            { browser: 'firefox', role: 'Admin' },
            { browser: 'firefox', role: 'Employee' },
            { browser: 'webkit', role: 'Admin' },
            { browser: 'webkit', role: 'Employee' }
        ]);

        console.table(combinations);
    });


    // ARR_MULTI_016 - Transpose matrix

    runScenario('ARR_MULTI_016 - Transpose matrix', () => {

        function transpose(matrix) {

            if (matrix.length === 0) {
                return [];
            }

            const width = matrix[0].length;

            if (!matrix.every(row => row.length === width)) {

                throw new Error('Invalid matrix dimensions');
            }

            return matrix[0].map(
                (_, columnIndex) =>
                    matrix.map(row => row[columnIndex])
            );
        }

        const original = [
            [10, 20, 30],
            [40, 50, 60]
        ];

        const transposed = transpose(original);

        assert.deepEqual(transposed, [
            [10, 40],
            [20, 50],
            [30, 60]
        ]);

        assert.deepEqual(
            transpose(transposed),
            original
        );

        assert.deepEqual(transpose([]), []);

        assert.throws(
            () => transpose([[10, 20], [30]]),
            /Invalid matrix dimensions/
        );

        console.log('Original matrix:');
        console.table(original);

        console.log('Transposed matrix:');
        console.table(transposed);
    });


    // ARR_MULTI_017 - Table header validation

    runScenario('ARR_MULTI_017 - Table header validation', () => {

        const table = [
            ['ID', 'Name', 'Department', 'Salary'],
            ['EMP001', 'Robert', 'DEV', 50000],
            ['EMP002', 'Sarah', 'QA', 40000]
        ];

        const [headers, ...records] = table;

        assert.deepEqual(headers, [
            'ID', 'Name', 'Department', 'Salary'
        ]);

        assert.equal(records.length, 2);

        assert.equal(
            records.every(
                row => row.length === headers.length
            ),
            true
        );

        assert.equal(records[0][1], 'Robert');

        console.log('Table headers:', headers);

        console.table(records);
    });


    // ARR_MULTI_018 - Detect table cell mismatches

    runScenario('ARR_MULTI_018 - Table cell mismatches', () => {

        const expected = [
            ['EMP001', 'Robert', 'DEV', 50000],
            ['EMP002', 'Sarah', 'QA', 40000],
            ['EMP003', 'David', 'HR', 45000]
        ];

        const actual = [
            ['EMP001', 'Robert', 'DEV', 50000],
            ['EMP002', 'Sarah', 'HR', 42000],
            ['EMP003', 'David', 'HR', 45000]
        ];

        const mismatches = [];

        assert.equal(actual.length, expected.length);

        for (let row = 0; row < expected.length; row++) {

            assert.equal(
                actual[row].length,
                expected[row].length
            );

            for (
                let col = 0;
                col < expected[row].length;
                col++
            ) {

                if (expected[row][col] !== actual[row][col]) {

                    mismatches.push({
                        row,
                        column: col,
                        expected: expected[row][col],
                        actual: actual[row][col]
                    });
                }
            }
        }

        assert.deepEqual(mismatches, [
            {
                row: 1,
                column: 2,
                expected: 'QA',
                actual: 'HR'
            },
            {
                row: 1,
                column: 3,
                expected: 40000,
                actual: 42000
            }
        ]);

        assert.equal(mismatches.length, 2);

        console.table(mismatches);
    });


    // ARR_MULTI_019 - Independent matrix rows

    runScenario('ARR_MULTI_019 - Independent matrix rows', () => {

        // Incorrect approach: shared row reference.

        const shared = Array(3).fill(
            Array(3).fill(0)
        );

        shared[0][0] = 99;

        assert.equal(shared[1][0], 99);

        assert.equal(shared[2][0], 99);

        // Correct approach: independent rows.

        const independent = Array.from(
            { length: 3 },
            () => Array(3).fill(0)
        );

        independent[0][0] = 99;

        assert.deepEqual(independent, [
            [99, 0, 0],
            [0, 0, 0],
            [0, 0, 0]
        ]);

        assert.notEqual(
            independent[0],
            independent[1]
        );

        console.log('Shared reference matrix:');
        console.table(shared);

        console.log('Independent matrix:');
        console.table(independent);
    });


    // ARR_MULTI_020 - Combined employee table

    runScenario('ARR_MULTI_020 - Combined employee table', () => {

        const headers = [
            'id',
            'name',
            'department',
            'salary',
            'leave',
            'active'
        ];

        // Simulate a browser table with string values.

        const browserTable = [
            headers,

            ...employees.map(row =>
                row.map(value => String(value))
            )
        ];

        const [actualHeaders, ...actualRows] = browserTable;

        assert.deepEqual(actualHeaders, headers);

        assert.equal(actualRows.length, 6);

        assert.equal(
            actualRows.every(
                row => row.length === headers.length
            ),
            true
        );

        // Convert browser strings into typed employee records.

        const normalized = actualRows.map(
            ([id, name, department, salary, leave, active]) => ({

                id,
                name,
                department,
                salary: Number(salary),
                leave: Number(leave),
                active: active === 'true'
            })
        );

        // Build expected objects from the original matrix.

        const expected = employees.map(row =>
            Object.fromEntries(
                headers.map(
                    (header, index) => [header, row[index]]
                )
            )
        );

        assert.deepEqual(normalized, expected);

        // Validate data integrity.

        assert.equal(
            normalized.every(
                employee =>
                    Number.isFinite(employee.salary) &&
                    employee.salary > 0 &&
                    Number.isInteger(employee.leave) &&
                    employee.leave >= 0
            ),
            true
        );

        assert.equal(
            new Set(
                normalized.map(employee => employee.id)
            ).size,
            6
        );

        // Group employee records by department.

        const departments = [
            ...new Set(
                normalized.map(
                    employee => employee.department
                )
            )
        ].toSorted();

        const departmentMatrix = departments.map(
            department =>
                normalized.filter(
                    employee =>
                        employee.department === department
                )
        );

        assert.deepEqual(
            departmentMatrix.map(row => row.length),
            [2, 1, 1, 2]
        );

        const flattenedEmployees = departmentMatrix.flat();

        assert.equal(flattenedEmployees.length, 6);

        assert.deepEqual(
            flattenedEmployees
                .map(employee => employee.id)
                .toSorted(),

            expected
                .map(employee => employee.id)
                .toSorted()
        );

        // Calculate department-level summaries.

        const departmentSummary = departments.map(
            (department, index) => {

                const records = departmentMatrix[index];

                return {
                    department,
                    count: records.length,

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
        );

        assert.deepEqual(departmentSummary, [
            {
                department: 'DEV',
                count: 2,
                payroll: 110000,
                leave: 22
            },
            {
                department: 'FIN',
                count: 1,
                payroll: 70000,
                leave: 15
            },
            {
                department: 'HR',
                count: 1,
                payroll: 45000,
                leave: 8
            },
            {
                department: 'QA',
                count: 2,
                payroll: 75000,
                leave: 15
            }
        ]);

        // Generate employee dashboard statistics.

        const totalPayroll = normalized.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        const totalLeave = normalized.reduce(
            (sum, employee) => sum + employee.leave,
            0
        );

        const activeEmployees = normalized.filter(
            employee => employee.active
        );

        const activePayroll = activeEmployees.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        assert.equal(totalPayroll, 300000);

        assert.equal(totalLeave, 60);

        assert.equal(activeEmployees.length, 4);

        assert.equal(activePayroll, 220000);

        // Detect intentionally corrupted table data.

        const corruptedRows = structuredClone(actualRows);

        corruptedRows[1][2] = 'HR';

        corruptedRows[1][3] = '42000';

        corruptedRows[4][4] = '-5';

        const errors = actualRows.flatMap(
            (row, rowIndex) =>

                row.flatMap(
                    (value, columnIndex) =>

                        value ===
                        corruptedRows[rowIndex][columnIndex]

                            ? []

                            : [{
                                employeeId: row[0],
                                field: headers[columnIndex],
                                expected: value,
                                actual:
                                    corruptedRows[rowIndex][columnIndex]
                            }]
                )
        );

        assert.deepEqual(errors, [
            {
                employeeId: 'EMP002',
                field: 'department',
                expected: 'QA',
                actual: 'HR'
            },
            {
                employeeId: 'EMP002',
                field: 'salary',
                expected: '40000',
                actual: '42000'
            },
            {
                employeeId: 'EMP005',
                field: 'leave',
                expected: '10',
                actual: '-5'
            }
        ]);

        assert.equal(errors.length, 3);

        // Verify original dataset preservation.

        assert.deepEqual(employees, originalSnapshot);

        console.log('Normalized browser table:');
        console.table(normalized);

        console.log('Department summary:');
        console.table(departmentSummary);

        console.log('Detected table defects:');
        console.table(errors);

        console.log('Dashboard summary:');

        console.table({
            totalEmployees: normalized.length,
            activeEmployees: activeEmployees.length,
            inactiveEmployees:
                normalized.length - activeEmployees.length,
            totalPayroll,
            activePayroll,
            totalLeave,
            departments: departments.length,
            detectedDefects: errors.length
        });
    });


    // ======================================
    // FINAL VALIDATION
    // ======================================

    assert.equal(completedScenarios, 20);

    assert.deepEqual(employees, originalSnapshot);

    console.log('\n==============================');
    console.log('LESSON 27.14 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Two-Dimensional Array: PASS');
    console.log('Row and Column Access: PASS');
    console.log('Matrix Dimensions: PASS');
    console.log('Matrix Updates: PASS');
    console.log('Nested For Loops: PASS');
    console.log('Nested For...of: PASS');
    console.log('Column Extraction: PASS');
    console.log('Row Totals: PASS');
    console.log('Column Totals: PASS');
    console.log('Jagged Arrays: PASS');
    console.log('Three-Dimensional Array: PASS');
    console.log('Array Flattening: PASS');
    console.log('Flattening Depths: PASS');
    console.log('FlatMap Transformation: PASS');
    console.log('Test Combinations: PASS');
    console.log('Matrix Transpose: PASS');
    console.log('Table Header Validation: PASS');
    console.log('Table Cell Comparison: PASS');
    console.log('Independent Matrix Rows: PASS');
    console.log('Combined Employee Table: PASS');

    console.log('==============================');
    console.log('Multidimensional Arrays Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.15 - ARRAYS OF OBJECTS
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    // Common employee test data

    const employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV',
          salary: 50000, leave: 12, active: true },

        { id: 'EMP002', name: 'Sarah', department: 'QA',
          salary: 40000, leave: 5, active: true },

        { id: 'EMP003', name: 'David', department: 'HR',
          salary: 45000, leave: 8, active: false },

        { id: 'EMP004', name: 'James', department: 'DEV',
          salary: 60000, leave: 10, active: true },

        { id: 'EMP005', name: 'Emily', department: 'QA',
          salary: 35000, leave: 10, active: false },

        { id: 'EMP006', name: 'Michael', department: 'FIN',
          salary: 70000, leave: 15, active: true }
    ];

    const originalSnapshot = structuredClone(employees);

    const getIds = records =>
        records.map(employee => employee.id);

    const allowedDepartments = [
        'HR', 'QA', 'DEV', 'FIN'
    ];

    // Reusable employee validation function

    function isValidEmployee(employee) {

        return (
            employee !== null &&
            typeof employee === 'object' &&
            !Array.isArray(employee) &&

            typeof employee.id === 'string' &&
            /^EMP\d{3}$/.test(employee.id) &&

            typeof employee.name === 'string' &&
            employee.name.trim().length > 0 &&

            allowedDepartments.includes(employee.department) &&

            Number.isFinite(employee.salary) &&
            employee.salary > 0 &&

            Number.isInteger(employee.leave) &&
            employee.leave >= 0 &&

            typeof employee.active === 'boolean'
        );
    }


    // ARR_OBJ_001 - Create arrays of objects

    runScenario('ARR_OBJ_001 - Create arrays of objects', () => {

        assert.equal(Array.isArray(employees), true);

        assert.equal(employees.length, 6);

        assert.equal(typeof employees[0], 'object');

        assert.equal(Array.isArray(employees[0]), false);

        assert.equal(
            employees.every(isValidEmployee),
            true
        );

        console.table(employees);
    });


    // ARR_OBJ_002 - Access properties

    runScenario('ARR_OBJ_002 - Access properties', () => {

        assert.equal(employees[0].id, 'EMP001');

        assert.equal(employees[1].name, 'Sarah');

        assert.equal(employees[2].department, 'HR');

        assert.equal(employees[3].salary, 60000);

        assert.equal(employees[4].active, false);

        assert.equal(employees[5].leave, 15);

        console.log('First employee:', employees[0]);
    });


    // ARR_OBJ_003 - Extract properties

    runScenario('ARR_OBJ_003 - Extract properties', () => {

        const names = employees.map(
            employee => employee.name
        );

        const ids = getIds(employees);

        const salaries = employees.map(
            employee => employee.salary
        );

        assert.deepEqual(names, [
            'Robert', 'Sarah', 'David',
            'James', 'Emily', 'Michael'
        ]);

        assert.deepEqual(ids, [
            'EMP001', 'EMP002', 'EMP003',
            'EMP004', 'EMP005', 'EMP006'
        ]);

        assert.deepEqual(salaries, [
            50000, 40000, 45000,
            60000, 35000, 70000
        ]);

        console.log('Employee names:', names);
        console.log('Employee IDs:', ids);
    });


    // ARR_OBJ_004 - Object destructuring

    runScenario('ARR_OBJ_004 - Object destructuring', () => {

        const {
            id,
            name,
            salary: monthlySalary,
            active
        } = employees[0];

        assert.equal(id, 'EMP001');

        assert.equal(name, 'Robert');

        assert.equal(monthlySalary, 50000);

        assert.equal(active, true);

        const {
            email = 'Not available',
            leave
        } = employees[0];

        assert.equal(email, 'Not available');

        assert.equal(leave, 12);

        console.log({
            id,
            name,
            monthlySalary,
            active,
            email,
            leave
        });
    });


    // ARR_OBJ_005 - Dynamic property access

    runScenario('ARR_OBJ_005 - Dynamic property access', () => {

        function getColumn(records, field) {

            return records.map(
                employee => employee[field]
            );
        }

        assert.deepEqual(
            getColumn(employees, 'department'),
            ['DEV', 'QA', 'HR', 'DEV', 'QA', 'FIN']
        );

        assert.deepEqual(
            getColumn(employees, 'leave'),
            [12, 5, 8, 10, 10, 15]
        );

        assert.equal(
            employees[0]['unknownField'],
            undefined
        );

        console.log(
            'Salary column:',
            getColumn(employees, 'salary')
        );
    });


    // ARR_OBJ_006 - Nested objects

    runScenario('ARR_OBJ_006 - Nested object access', () => {

        const records = [
            {
                id: 'EMP001',
                name: 'Robert',

                contact: {
                    email: 'robert@example.com',
                    address: {
                        city: 'Hyderabad',
                        country: 'India'
                    }
                },

                skills: ['JavaScript', 'Playwright']
            }
        ];

        assert.equal(
            records[0].contact.address.city,
            'Hyderabad'
        );

        assert.equal(
            records[0].contact.email,
            'robert@example.com'
        );

        assert.deepEqual(
            records[0].skills,
            ['JavaScript', 'Playwright']
        );

        assert.equal(
            records[0].skills.includes('Playwright'),
            true
        );

        console.log('Nested employee:', records[0]);
    });


    // ARR_OBJ_007 - Optional chaining

    runScenario('ARR_OBJ_007 - Optional chaining', () => {

        const records = [
            {
                id: 'EMP001',
                contact: {
                    email: 'robert@example.com'
                }
            },
            {
                id: 'EMP002',
                contact: null
            }
        ];

        const emails = records.map(
            employee =>
                employee.contact?.email
                ?? 'Not available'
        );

        assert.deepEqual(emails, [
            'robert@example.com',
            'Not available'
        ]);

        assert.equal(
            records[99]?.contact?.email,
            undefined
        );

        console.log('Employee emails:', emails);
    });


    // ARR_OBJ_008 - Create employee

    runScenario('ARR_OBJ_008 - Create employee', () => {

        const records = structuredClone(employees);

        const newEmployee = {
            id: 'EMP007',
            name: 'Jessica',
            department: 'HR',
            salary: 55000,
            leave: 6,
            active: true
        };

        assert.equal(isValidEmployee(newEmployee), true);

        records.push(structuredClone(newEmployee));

        assert.equal(records.length, 7);

        assert.deepEqual(records.at(-1), newEmployee);

        assert.equal(employees.length, 6);

        console.log('New employee registered:', newEmployee);
    });


    // ARR_OBJ_009 - Duplicate employee detection

    runScenario('ARR_OBJ_009 - Duplicate detection', () => {

        const records = structuredClone(employees);

        function registerEmployee(employee) {

            if (!isValidEmployee(employee)) {
                return false;
            }

            const exists = records.some(
                record => record.id === employee.id
            );

            if (exists) {
                return false;
            }

            records.push(structuredClone(employee));

            return true;
        }

        assert.equal(
            registerEmployee(employees[0]),
            false
        );

        assert.equal(records.length, 6);

        const newEmployee = {
            ...employees[0],
            id: 'EMP007',
            name: 'Jessica'
        };

        assert.equal(registerEmployee(newEmployee), true);

        assert.equal(registerEmployee(newEmployee), false);

        assert.equal(records.length, 7);

        assert.equal(new Set(getIds(records)).size, 7);

        console.log('Duplicate registrations rejected');
    });


    // ARR_OBJ_010 - Retrieve employee

    runScenario('ARR_OBJ_010 - Retrieve employee', () => {

        function getEmployee(records, id) {

            return records.find(
                employee => employee.id === id
            ) ?? null;
        }

        assert.equal(
            getEmployee(employees, 'EMP002').name,
            'Sarah'
        );

        assert.equal(
            getEmployee(employees, 'EMP006').salary,
            70000
        );

        assert.equal(
            getEmployee(employees, 'EMP999'),
            null
        );

        console.log(
            'Retrieved employee:',
            getEmployee(employees, 'EMP002')
        );
    });


    // ARR_OBJ_011 - Update employee

    runScenario('ARR_OBJ_011 - Update employee', () => {

        const records = structuredClone(employees);

        function updateEmployee(id, changes) {

            const index = records.findIndex(
                employee => employee.id === id
            );

            if (index === -1) {
                return false;
            }

            const updated = {
                ...records[index],
                ...changes,
                id
            };

            if (!isValidEmployee(updated)) {
                return false;
            }

            records[index] = updated;

            return true;
        }

        assert.equal(
            updateEmployee('EMP002', {
                salary: 45000,
                department: 'DEV'
            }),
            true
        );

        assert.equal(records[1].salary, 45000);

        assert.equal(records[1].department, 'DEV');

        assert.equal(
            updateEmployee('EMP002', { salary: -1000 }),
            false
        );

        assert.equal(
            updateEmployee('EMP999', { salary: 50000 }),
            false
        );

        assert.equal(records[1].salary, 45000);

        assert.equal(employees[1].salary, 40000);

        console.log('Updated employee:', records[1]);
    });


    // ARR_OBJ_012 - Delete employee

    runScenario('ARR_OBJ_012 - Delete employee', () => {

        const records = structuredClone(employees);

        function deleteEmployee(id) {

            const index = records.findIndex(
                employee => employee.id === id
            );

            if (index === -1) {
                return null;
            }

            const [removed] = records.splice(index, 1);

            return removed;
        }

        const removed = deleteEmployee('EMP003');

        assert.equal(removed.name, 'David');

        assert.equal(records.length, 5);

        assert.equal(
            records.some(
                employee => employee.id === 'EMP003'
            ),
            false
        );

        assert.equal(deleteEmployee('EMP999'), null);

        assert.equal(records.length, 5);

        assert.equal(employees.length, 6);

        console.log('Deleted employee:', removed);
    });


    // ARR_OBJ_013 - Mandatory properties

    runScenario('ARR_OBJ_013 - Mandatory properties', () => {

        const requiredFields = [
            'id', 'name', 'department',
            'salary', 'leave', 'active'
        ];

        function hasMandatoryFields(employee) {

            return requiredFields.every(field =>

                Object.hasOwn(employee, field) &&

                employee[field] !== null &&

                employee[field] !== undefined &&

                (
                    typeof employee[field] !== 'string' ||
                    employee[field].trim() !== ''
                )
            );
        }

        assert.equal(
            employees.every(hasMandatoryFields),
            true
        );

        const invalid = { ...employees[0] };

        delete invalid.department;

        assert.equal(hasMandatoryFields(invalid), false);

        const validFalsyValues = {
            ...employees[0],
            leave: 0,
            active: false
        };

        assert.equal(
            hasMandatoryFields(validFalsyValues),
            true
        );

        console.log('Mandatory properties validated');
    });


    // ARR_OBJ_014 - Data type validation

    runScenario('ARR_OBJ_014 - Data type validation', () => {

        assert.equal(
            employees.every(isValidEmployee),
            true
        );

        const invalidRecords = [
            { ...employees[0], salary: '50000' },

            { ...employees[1], active: 'true' },

            { ...employees[2], leave: -5 },

            { ...employees[3], department: 'INVALID' },

            { ...employees[4], name: '   ' },

            { ...employees[5], id: 'INVALID001' }
        ];

        assert.equal(
            invalidRecords.every(
                employee => !isValidEmployee(employee)
            ),
            true
        );

        assert.equal(isValidEmployee(null), false);

        assert.equal(isValidEmployee(undefined), false);

        assert.equal(isValidEmployee([]), false);

        console.log(
            'Invalid records detected:',
            invalidRecords.length
        );
    });


    // ARR_OBJ_015 - Nested API response

    runScenario('ARR_OBJ_015 - API response transformation', () => {

        // Simulated API response

        const apiResponse = {
            success: true,
            data: {
                total: 2,

                employees: [
                    {
                        employee_id: 'EMP001',
                        full_name: ' Robert ',
                        dept: 'DEV',
                        salary: '50000',
                        leave_balance: '12',
                        is_active: 1
                    },
                    {
                        employee_id: 'EMP002',
                        full_name: ' Sarah ',
                        dept: 'QA',
                        salary: '40000',
                        leave_balance: '5',
                        is_active: 1
                    }
                ]
            }
        };

        assert.equal(apiResponse.success, true);

        assert.equal(
            apiResponse.data.total,
            apiResponse.data.employees.length
        );

        assert.equal(
            apiResponse.data.employees.every(
                record => [0, 1].includes(record.is_active)
            ),
            true
        );

        const normalized = apiResponse.data.employees.map(
            record => ({
                id: record.employee_id,
                name: record.full_name.trim(),
                department: record.dept,
                salary: Number(record.salary),
                leave: Number(record.leave_balance),
                active: record.is_active === 1
            })
        );

        assert.deepEqual(
            normalized,
            employees.slice(0, 2)
        );

        assert.equal(
            normalized.every(isValidEmployee),
            true
        );

        console.table(normalized);
    });


    // ARR_OBJ_016 - Compare datasets

    runScenario('ARR_OBJ_016 - Dataset comparison', () => {

        const expected = structuredClone(employees);

        const actual = structuredClone(employees);

        actual[1].salary = 42000;

        actual[4].department = 'HR';

        const mismatches = [];

        const fields = [
            'name', 'department',
            'salary', 'leave', 'active'
        ];

        assert.equal(actual.length, expected.length);

        for (const record of expected) {

            const actualRecord = actual.find(
                employee => employee.id === record.id
            );

            assert.notEqual(actualRecord, undefined);

            for (const field of fields) {

                if (record[field] !== actualRecord[field]) {

                    mismatches.push({
                        id: record.id,
                        field,
                        expected: record[field],
                        actual: actualRecord[field]
                    });
                }
            }
        }

        assert.deepEqual(mismatches, [
            {
                id: 'EMP002',
                field: 'salary',
                expected: 40000,
                actual: 42000
            },
            {
                id: 'EMP005',
                field: 'department',
                expected: 'QA',
                actual: 'HR'
            }
        ]);

        console.table(mismatches);
    });


    // ARR_OBJ_017 - Group employee objects

    runScenario('ARR_OBJ_017 - Group employee objects', () => {

        const grouped = employees.reduce(
            (result, employee) => {

                const department = employee.department;

                if (!result[department]) {
                    result[department] = [];
                }

                result[department].push(employee);

                return result;
            },
            {}
        );

        assert.equal(grouped.DEV.length, 2);

        assert.equal(grouped.QA.length, 2);

        assert.equal(grouped.HR.length, 1);

        assert.equal(grouped.FIN.length, 1);

        const summary = Object.entries(grouped).map(
            ([department, records]) => ({
                department,
                count: records.length,
                payroll: records.reduce(
                    (sum, employee) =>
                        sum + employee.salary,
                    0
                )
            })
        );

        assert.equal(
            summary.reduce(
                (sum, record) => sum + record.payroll,
                0
            ),
            300000
        );

        console.table(summary);
    });


    // ARR_OBJ_018 - Generate test data

    runScenario('ARR_OBJ_018 - Generate test data', () => {

        const testData = Array.from(
            { length: 5 },

            (_, index) => ({
                id: 'EMP' + String(index + 1).padStart(3, '0'),

                name: 'Test Employee ' + (index + 1),

                department: 'QA',

                salary: 30000 + index * 5000,

                leave: 10,

                active: true
            })
        );

        assert.equal(testData.length, 5);

        assert.equal(testData[0].id, 'EMP001');

        assert.equal(testData[4].salary, 50000);

        assert.equal(
            testData.every(isValidEmployee),
            true
        );

        assert.equal(new Set(getIds(testData)).size, 5);

        assert.equal(
            testData.reduce(
                (sum, employee) => sum + employee.salary,
                0
            ),
            200000
        );

        console.table(testData);
    });


    // ARR_OBJ_019 - Copying objects

    runScenario('ARR_OBJ_019 - Shallow and deep copies', () => {

        const original = [
            {
                id: 'EMP001',
                salary: 50000,

                address: {
                    city: 'Hyderabad'
                }
            }
        ];

        const shallowCopy = original.map(
            employee => ({ ...employee })
        );

        shallowCopy[0].salary = 60000;

        assert.equal(original[0].salary, 50000);

        shallowCopy[0].address.city = 'Bengaluru';

        assert.equal(
            original[0].address.city,
            'Bengaluru'
        );

        const deepCopy = structuredClone(original);

        deepCopy[0].address.city = 'Chennai';

        assert.equal(
            original[0].address.city,
            'Bengaluru'
        );

        assert.equal(
            deepCopy[0].address.city,
            'Chennai'
        );

        console.log('Shallow copy shares nested objects');

        console.log('Deep copy preserves independent data');
    });


    // ARR_OBJ_020 - Integrated employee CRUD workflow

    runScenario('ARR_OBJ_020 - Integrated CRUD workflow', () => {

        const records = structuredClone(employees);

        const transactions = [];

        function logTransaction(operation, id, success) {

            transactions.push({
                operation,
                id,
                result: success ? 'Success' : 'Rejected'
            });

            return success;
        }

        function createEmployee(employee) {

            if (
                !isValidEmployee(employee) ||

                records.some(
                    record => record.id === employee.id
                )
            ) {

                return logTransaction(
                    'Create',
                    employee?.id ?? 'Unknown',
                    false
                );
            }

            records.push(structuredClone(employee));

            return logTransaction(
                'Create',
                employee.id,
                true
            );
        }

        function readEmployee(id) {

            const employee = records.find(
                record => record.id === id
            );

            logTransaction(
                'Read',
                id,
                employee !== undefined
            );

            return employee
                ? structuredClone(employee)
                : null;
        }

        function updateEmployee(id, changes) {

            const index = records.findIndex(
                employee => employee.id === id
            );

            if (index === -1) {

                return logTransaction(
                    'Update', id, false
                );
            }

            const updated = {
                ...records[index],
                ...changes,
                id
            };

            if (!isValidEmployee(updated)) {

                return logTransaction(
                    'Update', id, false
                );
            }

            records[index] = updated;

            return logTransaction(
                'Update', id, true
            );
        }

        function deleteEmployee(id) {

            const index = records.findIndex(
                employee => employee.id === id
            );

            if (index === -1) {

                return logTransaction(
                    'Delete', id, false
                );
            }

            records.splice(index, 1);

            return logTransaction(
                'Delete', id, true
            );
        }

        // Transaction 1: Register Jessica.

        const jessica = {
            id: 'EMP007',
            name: 'Jessica',
            department: 'HR',
            salary: 55000,
            leave: 6,
            active: true
        };

        assert.equal(createEmployee(jessica), true);

        // Transaction 2: Register Thomas.

        const thomas = {
            id: 'EMP008',
            name: 'Thomas',
            department: 'DEV',
            salary: 65000,
            leave: 4,
            active: true
        };

        assert.equal(createEmployee(thomas), true);

        assert.equal(records.length, 8);

        // Transaction 3: Duplicate registration.

        assert.equal(createEmployee(jessica), false);

        // Transaction 4: Invalid salary registration.

        assert.equal(
            createEmployee({
                ...jessica,
                id: 'EMP009',
                salary: -5000
            }),
            false
        );

        // Transaction 5: Retrieve Sarah.

        const sarah = readEmployee('EMP002');

        assert.equal(sarah.name, 'Sarah');

        assert.equal(sarah.salary, 40000);

        // Transaction 6: Retrieve missing employee.

        assert.equal(readEmployee('EMP999'), null);

        // Transaction 7: Revise Sarah's salary.

        assert.equal(
            updateEmployee('EMP002', {
                salary: 45000
            }),
            true
        );

        // Transaction 8: Approve 2 days of Robert's leave.

        assert.equal(
            updateEmployee('EMP001', {
                leave: 10
            }),
            true
        );

        // Transaction 9: Reject invalid leave balance.

        assert.equal(
            updateEmployee('EMP001', {
                leave: -5
            }),
            false
        );

        // Transaction 10: Reject missing employee update.

        assert.equal(
            updateEmployee('EMP999', {
                salary: 50000
            }),
            false
        );

        // Transaction 11: Remove inactive employee David.

        assert.equal(deleteEmployee('EMP003'), true);

        // Transaction 12: Reject nonexistent deletion.

        assert.equal(deleteEmployee('EMP999'), false);

        // Validate final employee records.

        assert.deepEqual(getIds(records), [
            'EMP001',
            'EMP002',
            'EMP004',
            'EMP005',
            'EMP006',
            'EMP007',
            'EMP008'
        ]);

        assert.equal(records.length, 7);

        assert.equal(
            records.every(isValidEmployee),
            true
        );

        assert.equal(new Set(getIds(records)).size, 7);

        // Generate final dashboard.

        const totalPayroll = records.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        const activeEmployees = records.filter(
            employee => employee.active
        );

        const activePayroll = activeEmployees.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        const totalLeave = records.reduce(
            (sum, employee) => sum + employee.leave,
            0
        );

        const successful = transactions.filter(
            transaction => transaction.result === 'Success'
        );

        const rejected = transactions.filter(
            transaction => transaction.result === 'Rejected'
        );

        assert.equal(totalPayroll, 380000);

        assert.equal(activePayroll, 345000);

        assert.equal(activeEmployees.length, 6);

        assert.equal(totalLeave, 60);

        assert.equal(transactions.length, 12);

        assert.equal(successful.length, 6);

        assert.equal(rejected.length, 6);

        // Validate department summary.

        const departmentPayroll = records.reduce(
            (result, employee) => {

                const department = employee.department;

                result[department] =
                    (result[department] ?? 0) + employee.salary;

                return result;
            },
            {}
        );

        assert.deepEqual(departmentPayroll, {
            DEV: 175000,
            QA: 80000,
            FIN: 70000,
            HR: 55000
        });

        // Verify reading returns an independent copy.

        sarah.salary = 999999;

        assert.equal(
            records.find(
                employee => employee.id === 'EMP002'
            ).salary,
            45000
        );

        // Verify original dataset remains unchanged.

        assert.deepEqual(employees, originalSnapshot);

        console.log('Final employee records:');
        console.table(records);

        console.log('Transaction history:');
        console.table(transactions);

        console.log('Department salary summary:');
        console.table(departmentPayroll);

        console.log('Dashboard summary:');

        console.table({
            totalEmployees: records.length,

            activeEmployees: activeEmployees.length,

            inactiveEmployees:
                records.length - activeEmployees.length,

            totalPayroll,
            activePayroll,
            totalLeave,

            totalTransactions: transactions.length,

            successful: successful.length,

            rejected: rejected.length
        });
    });


    // ======================================
    // FINAL VALIDATION
    // ======================================

    assert.equal(completedScenarios, 20);

    assert.deepEqual(employees, originalSnapshot);

    console.log('\n==============================');
    console.log('LESSON 27.15 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Array of Objects Creation: PASS');
    console.log('Property Access: PASS');
    console.log('Property Extraction: PASS');
    console.log('Object Destructuring: PASS');
    console.log('Dynamic Property Access: PASS');
    console.log('Nested Object Access: PASS');
    console.log('Optional Chaining: PASS');
    console.log('Employee Creation: PASS');
    console.log('Duplicate Detection: PASS');
    console.log('Employee Retrieval: PASS');
    console.log('Employee Update: PASS');
    console.log('Employee Deletion: PASS');
    console.log('Mandatory Property Validation: PASS');
    console.log('Data Type Validation: PASS');
    console.log('API Response Transformation: PASS');
    console.log('Dataset Comparison: PASS');
    console.log('Employee Grouping: PASS');
    console.log('Dynamic Test Data Generation: PASS');
    console.log('Shallow and Deep Copying: PASS');
    console.log('Integrated CRUD Workflow: PASS');

    console.log('==============================');
    console.log('Arrays of Objects Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.16 - ARRAY METHOD CHAINING
// ==========================================

{
    const assert = require('node:assert/strict');

    let completedScenarios = 0;

    function runScenario(name, callback) {
        console.log('\n' + name);
        callback();
        completedScenarios++;
        console.log('Result: PASS');
    }

    // Common employee test data

    const employees = [
        { id: 'EMP001', name: 'Robert', department: 'DEV',
          salary: 50000, leave: 12, active: true },

        { id: 'EMP002', name: 'Sarah', department: 'QA',
          salary: 40000, leave: 5, active: true },

        { id: 'EMP003', name: 'David', department: 'HR',
          salary: 45000, leave: 8, active: false },

        { id: 'EMP004', name: 'James', department: 'DEV',
          salary: 60000, leave: 10, active: true },

        { id: 'EMP005', name: 'Emily', department: 'QA',
          salary: 35000, leave: 10, active: false },

        { id: 'EMP006', name: 'Michael', department: 'FIN',
          salary: 70000, leave: 15, active: true }
    ];

    const originalSnapshot = structuredClone(employees);

    const getIds = records =>
        records.map(employee => employee.id);


    // ARR_CHAIN_001 - Filter and map

    runScenario('ARR_CHAIN_001 - Filter and map', () => {

        const numbers = [1, 2, 3, 4, 5, 6];

        const result = numbers

            .filter(number => number % 2 === 0)

            .map(number => number * 10);

        assert.deepEqual(result, [20, 40, 60]);

        assert.deepEqual(numbers, [1, 2, 3, 4, 5, 6]);

        console.log('Transformed even numbers:', result);
    });


    // ARR_CHAIN_002 - Map and filter

    runScenario('ARR_CHAIN_002 - Map and filter', () => {

        const numbers = [10, 20, 30, 40];

        const result = numbers

            .map(number => number * 2)

            .filter(number => number >= 60);

        assert.deepEqual(result, [60, 80]);

        console.log('Matching transformed numbers:', result);
    });


    // ARR_CHAIN_003 - Filter, map and reduce

    runScenario('ARR_CHAIN_003 - Filter map reduce', () => {

        const numbers = [1, 2, 3, 4, 5, 6];

        const total = numbers

            .filter(number => number % 2 === 0)

            .map(number => number * 10)

            .reduce((sum, number) => sum + number, 0);

        assert.equal(total, 120);

        console.log('Final total:', total);
    });


    // ARR_CHAIN_004 - Normalize and sort

    runScenario('ARR_CHAIN_004 - Normalize and sort', () => {

        const departments = [
            ' qa ', 'hr', ' Dev ', 'FIN '
        ];

        const result = departments

            .map(value => value.trim().toUpperCase())

            .toSorted();

        assert.deepEqual(result, [
            'DEV', 'FIN', 'HR', 'QA'
        ]);

        assert.deepEqual(departments, [
            ' qa ', 'hr', ' Dev ', 'FIN '
        ]);

        console.log('Normalized departments:', result);
    });


    // ARR_CHAIN_005 - Active employee names

    runScenario('ARR_CHAIN_005 - Active employee names', () => {

        const names = employees

            .filter(employee => employee.active)

            .map(employee => employee.name)

            .toSorted();

        assert.deepEqual(names, [
            'James', 'Michael', 'Robert', 'Sarah'
        ]);

        console.log('Sorted active employees:', names);
    });


    // ARR_CHAIN_006 - Revised active payroll

    runScenario('ARR_CHAIN_006 - Revised active payroll', () => {

        const revisedPayroll = employees

            .filter(employee => employee.active)

            .map(employee =>
                Math.round(employee.salary * 1.10)
            )

            .reduce((sum, salary) => sum + salary, 0);

        assert.equal(revisedPayroll, 242000);

        assert.deepEqual(employees, originalSnapshot);

        console.log('Revised active payroll:', revisedPayroll);
    });


    // ARR_CHAIN_007 - Top salary records

    runScenario('ARR_CHAIN_007 - Top salary records', () => {

        const topEmployees = employees

            .filter(employee => employee.active)

            .toSorted((a, b) => b.salary - a.salary)

            .slice(0, 3)

            .map(employee => ({
                id: employee.id,
                name: employee.name,
                salary: employee.salary
            }));

        assert.deepEqual(getIds(topEmployees), [
            'EMP006', 'EMP004', 'EMP001'
        ]);

        assert.deepEqual(
            topEmployees.map(employee => employee.salary),
            [70000, 60000, 50000]
        );

        console.table(topEmployees);
    });


    // ARR_CHAIN_008 - Lowest salary records

    runScenario('ARR_CHAIN_008 - Lowest salary records', () => {

        const lowestEmployees = employees

            .toSorted((a, b) => a.salary - b.salary)

            .slice(0, 2)

            .map(employee => ({
                name: employee.name,
                salary: employee.salary
            }));

        assert.deepEqual(lowestEmployees, [
            { name: 'Emily', salary: 35000 },
            { name: 'Sarah', salary: 40000 }
        ]);

        console.table(lowestEmployees);
    });


    // ARR_CHAIN_009 - Department aggregation

    runScenario('ARR_CHAIN_009 - Department aggregation', () => {

        const developmentPayroll = employees

            .filter(
                employee => employee.department === 'DEV'
            )

            .map(employee => employee.salary)

            .reduce((sum, salary) => sum + salary, 0);

        assert.equal(developmentPayroll, 110000);

        const qaLeaveBalance = employees

            .filter(
                employee => employee.department === 'QA'
            )

            .reduce(
                (sum, employee) => sum + employee.leave,
                0
            );

        assert.equal(qaLeaveBalance, 15);

        console.log('DEV payroll:', developmentPayroll);
        console.log('QA leave balance:', qaLeaveBalance);
    });


    // ARR_CHAIN_010 - Normalize and remove duplicates

    runScenario('ARR_CHAIN_010 - Remove duplicates', () => {

        const departments = [
            ' HR ', 'qa', 'DEV',
            'hr', ' QA ', '', 'fin'
        ];

        const uniqueDepartments = departments

            .map(value => value.trim().toUpperCase())

            .filter(value => value.length > 0)

            .filter(
                (value, index, array) =>
                    array.indexOf(value) === index
            )

            .toSorted();

        assert.deepEqual(uniqueDepartments, [
            'DEV', 'FIN', 'HR', 'QA'
        ]);

        console.log('Unique departments:', uniqueDepartments);
    });


    // ARR_CHAIN_011 - Find and optional chaining

    runScenario('ARR_CHAIN_011 - Find and optional chaining', () => {

        const employeeName = employees

            .filter(employee => employee.active)

            .find(employee => employee.id === 'EMP004')

            ?.name ?? 'Employee not found';

        assert.equal(employeeName, 'James');

        const missingName = employees

            .filter(employee => employee.active)

            .find(employee => employee.id === 'EMP003')

            ?.name ?? 'Employee not found';

        assert.equal(missingName, 'Employee not found');

        console.log('Employee:', employeeName);
        console.log('Missing employee:', missingName);
    });


    // ARR_CHAIN_012 - Filter and every

    runScenario('ARR_CHAIN_012 - Filter and every', () => {

        const activeEmployees = employees.filter(
            employee => employee.active
        );

        const allValid =
            activeEmployees.length > 0 &&

            activeEmployees

                .map(employee => employee.salary)

                .every(
                    salary =>
                        Number.isFinite(salary) &&
                        salary >= 40000
                );

        assert.equal(allValid, true);

        console.log('All active employee salaries valid:', allValid);
    });


    // ARR_CHAIN_013 - Filter and some

    runScenario('ARR_CHAIN_013 - Filter and some', () => {

        const hasEligibleEmployee = employees

            .filter(
                employee => employee.department === 'DEV'
            )

            .some(
                employee =>
                    employee.active &&
                    employee.salary >= 60000
            );

        assert.equal(hasEligibleEmployee, true);

        const hasInvalidLeave = employees

            .filter(employee => employee.active)

            .some(employee => employee.leave < 0);

        assert.equal(hasInvalidLeave, false);

        console.log('Eligible DEV employee:', hasEligibleEmployee);
        console.log('Invalid leave balance:', hasInvalidLeave);
    });


    // ARR_CHAIN_014 - Nested data transformation

    runScenario('ARR_CHAIN_014 - FlatMap pipeline', () => {

        const departments = [
            {
                name: 'DEV',
                employees: [
                    employees[0],
                    employees[3]
                ]
            },
            {
                name: 'QA',
                employees: [
                    employees[1],
                    employees[4]
                ]
            },
            {
                name: 'HR',
                employees: [
                    employees[2]
                ]
            },
            {
                name: 'FIN',
                employees: [
                    employees[5]
                ]
            }
        ];

        const result = departments

            .flatMap(department => department.employees)

            .filter(employee => employee.active)

            .toSorted((a, b) => b.salary - a.salary)

            .map(employee => employee.name);

        assert.deepEqual(result, [
            'Michael', 'James', 'Robert', 'Sarah'
        ]);

        console.log('Flattened active employees:', result);
    });


    // ARR_CHAIN_015 - Generate automation test data

    runScenario('ARR_CHAIN_015 - Generate test data', () => {

        const selectedEmployees = employees

            .filter(employee => employee.active)

            .slice(0, 2);

        const testData = selectedEmployees.flatMap(
            employee => [

                {
                    testId: employee.id + '_POS',
                    employeeId: employee.id,
                    salary: employee.salary,
                    expected: 'Accepted'
                },

                {
                    testId: employee.id + '_NEG',
                    employeeId: employee.id,
                    salary: -1000,
                    expected: 'Rejected'
                }
            ]
        );

        assert.equal(testData.length, 4);

        assert.deepEqual(
            testData.map(test => test.testId),
            [
                'EMP001_POS',
                'EMP001_NEG',
                'EMP002_POS',
                'EMP002_NEG'
            ]
        );

        assert.equal(
            testData.filter(
                test => test.expected === 'Accepted'
            ).length,
            2
        );

        assert.equal(
            testData.filter(
                test => test.expected === 'Rejected'
            ).length,
            2
        );

        console.table(testData);
    });


    // ARR_CHAIN_016 - Method execution order

    runScenario('ARR_CHAIN_016 - Execution order', () => {

        const numbers = [10, 20, 30];

        const filterFirst = numbers

            .filter(number => number > 20)

            .map(number => number * 2);

        const mapFirst = numbers

            .map(number => number * 2)

            .filter(number => number > 20);

        assert.deepEqual(filterFirst, [60]);

        assert.deepEqual(mapFirst, [40, 60]);

        assert.notDeepEqual(filterFirst, mapFirst);

        console.log('Filter first:', filterFirst);
        console.log('Map first:', mapFirst);
    });


    // ARR_CHAIN_017 - Empty results

    runScenario('ARR_CHAIN_017 - Empty pipeline results', () => {

        const result = employees

            .filter(employee => employee.salary > 100000)

            .map(employee => employee.salary)

            .reduce((sum, salary) => sum + salary, 0);

        assert.equal(result, 0);

        const records = employees

            .filter(employee => employee.salary > 100000)

            .toSorted((a, b) => a.salary - b.salary)

            .slice(0, 3);

        assert.deepEqual(records, []);

        const first = records.find(
            employee => employee.active
        );

        assert.equal(first, undefined);

        assert.equal(
            records.length > 0 &&
            records.every(employee => employee.active),
            false
        );

        console.log('Empty pipeline safely handled');
    });


    // ARR_CHAIN_018 - Reusable processing pipeline

    runScenario('ARR_CHAIN_018 - Reusable pipeline', () => {

        function processEmployees(
            records,
            {
                department = null,
                minimumSalary = 0,
                activeOnly = false,
                increment = 0,
                limit = records.length
            } = {}
        ) {

            if (
                !Number.isFinite(minimumSalary) ||
                minimumSalary < 0 ||
                !Number.isFinite(increment) ||
                increment < 0 ||
                increment > 30 ||
                !Number.isInteger(limit) ||
                limit < 0
            ) {
                throw new Error('Invalid pipeline parameters');
            }

            return records

                .filter(employee =>

                    (!department ||
                        employee.department === department) &&

                    (!activeOnly || employee.active) &&

                    employee.salary >= minimumSalary
                )

                .map(employee => ({
                    ...employee,

                    revisedSalary: Math.round(
                        employee.salary *
                        (1 + increment / 100)
                    )
                }))

                .toSorted(
                    (a, b) => b.revisedSalary - a.revisedSalary
                )

                .slice(0, limit);
        }

        const result = processEmployees(employees, {
            department: 'DEV',
            activeOnly: true,
            increment: 10,
            limit: 2
        });

        assert.deepEqual(getIds(result), [
            'EMP004', 'EMP001'
        ]);

        assert.deepEqual(
            result.map(employee => employee.revisedSalary),
            [66000, 55000]
        );

        const total = result.reduce(
            (sum, employee) => sum + employee.revisedSalary,
            0
        );

        assert.equal(total, 121000);

        assert.deepEqual(
            processEmployees(employees, {
                department: 'Sales'
            }),
            []
        );

        assert.deepEqual(
            processEmployees(employees, { limit: 0 }),
            []
        );

        assert.throws(
            () => processEmployees(employees, {
                limit: -1
            }),
            /Invalid pipeline parameters/
        );

        assert.deepEqual(employees, originalSnapshot);

        console.table(result);

        console.log('Revised DEV payroll:', total);
    });


    // ARR_CHAIN_019 - Regression report generation

    runScenario('ARR_CHAIN_019 - Regression reporting', () => {

        // Simulated automation execution results.
        // Duration is measured in milliseconds.

        const modules = [
            {
                name: 'Login',
                tests: [
                    { id: 'TC001', status: 'Passed', duration: 500 },
                    { id: 'TC002', status: 'Failed', duration: 1200 }
                ]
            },
            {
                name: 'Employee',
                tests: [
                    { id: 'TC003', status: 'Passed', duration: 800 },
                    { id: 'TC004', status: 'Skipped', duration: 0 }
                ]
            },
            {
                name: 'Payroll',
                tests: [
                    { id: 'TC005', status: 'Failed', duration: 1500 },
                    { id: 'TC006', status: 'Passed', duration: 600 }
                ]
            }
        ];

        const results = modules.flatMap(
            module => module.tests.map(test => ({
                ...test,
                module: module.name
            }))
        );

        const failedTests = results

            .filter(test => test.status === 'Failed')

            .toSorted((a, b) => b.duration - a.duration)

            .map(test => ({
                id: test.id,
                module: test.module,
                duration: test.duration
            }));

        assert.deepEqual(failedTests, [
            {
                id: 'TC005',
                module: 'Payroll',
                duration: 1500
            },
            {
                id: 'TC002',
                module: 'Login',
                duration: 1200
            }
        ]);

        const executedTests = results.filter(
            test => test.status !== 'Skipped'
        );

        const summary = executedTests.reduce(
            (result, test) => {

                result.executed++;

                result.totalDuration += test.duration;

                if (test.status === 'Passed') {
                    result.passed++;
                }

                if (test.status === 'Failed') {
                    result.failed++;
                }

                return result;
            },
            {
                executed: 0,
                passed: 0,
                failed: 0,
                totalDuration: 0
            }
        );

        const report = {
            total: results.length,
            ...summary,
            skipped: results.length - summary.executed,

            passPercentage: summary.executed === 0
                ? 0
                : summary.passed / summary.executed * 100
        };

        assert.deepEqual(report, {
            total: 6,
            executed: 5,
            passed: 3,
            failed: 2,
            totalDuration: 4600,
            skipped: 1,
            passPercentage: 60
        });

        assert.equal(
            results
                .filter(test => test.status === 'Failed')
                .reduce(
                    (sum, test) => sum + test.duration,
                    0
                ),
            2700
        );

        console.log('Failed tests by execution duration:');
        console.table(failedTests);

        console.log('Regression summary:');
        console.table(report);
    });


    // ARR_CHAIN_020 - Integrated analytics pipeline

    runScenario('ARR_CHAIN_020 - Integrated analytics pipeline', () => {

        // Step 1: Validate source records.

        assert.equal(employees.length, 6);

        assert.equal(
            new Set(getIds(employees)).size,
            6
        );

        assert.equal(
            employees.every(
                employee =>
                    Number.isFinite(employee.salary) &&
                    employee.salary > 0 &&
                    Number.isInteger(employee.leave) &&
                    employee.leave >= 0
            ),
            true
        );

        // Step 2: Select eligible employees.
        //
        // Simulated eligibility:
        // Active status
        // Salary >= 40000
        // Leave balance >= 10

        const eligible = employees

            .filter(employee =>
                employee.active &&
                employee.salary >= 40000 &&
                employee.leave >= 10
            )

            .map(employee => ({

                ...employee,

                originalSalary: employee.salary,

                increment: Math.round(
                    employee.salary * 0.10
                ),

                revisedSalary: Math.round(
                    employee.salary * 1.10
                )
            }))

            .toSorted(
                (a, b) => b.revisedSalary - a.revisedSalary
            );

        assert.deepEqual(getIds(eligible), [
            'EMP006',
            'EMP004',
            'EMP001'
        ]);

        assert.equal(eligible.length, 3);

        // Step 3: Aggregate eligible employee salaries.

        const eligibleSummary = eligible.reduce(
            (result, employee) => {

                result.count++;

                result.originalPayroll +=
                    employee.originalSalary;

                result.totalIncrement +=
                    employee.increment;

                result.revisedPayroll +=
                    employee.revisedSalary;

                return result;

            },
            {
                count: 0,
                originalPayroll: 0,
                totalIncrement: 0,
                revisedPayroll: 0
            }
        );

        assert.deepEqual(eligibleSummary, {
            count: 3,
            originalPayroll: 180000,
            totalIncrement: 18000,
            revisedPayroll: 198000
        });

        // Step 4: Update the complete employee dataset.

        const revisedEmployees = employees.map(employee => {

            const match = eligible.find(
                record => record.id === employee.id
            );

            return {
                ...employee,

                salary: match?.revisedSalary
                    ?? employee.salary
            };
        });

        assert.deepEqual(
            revisedEmployees.map(employee => employee.salary),
            [55000, 40000, 45000, 66000, 35000, 77000]
        );

        // Step 5: Generate department summaries.

        const departments = [
            ...new Set(
                revisedEmployees.map(
                    employee => employee.department
                )
            )
        ].toSorted();

        const departmentSummary = departments.map(
            department => {

                const records = revisedEmployees.filter(
                    employee =>
                        employee.department === department
                );

                return {
                    department,
                    count: records.length,

                    payroll: records.reduce(
                        (sum, employee) => sum + employee.salary,
                        0
                    ),

                    activeCount: records.filter(
                        employee => employee.active
                    ).length
                };
            }
        );

        assert.deepEqual(departmentSummary, [
            {
                department: 'DEV',
                count: 2,
                payroll: 121000,
                activeCount: 2
            },
            {
                department: 'FIN',
                count: 1,
                payroll: 77000,
                activeCount: 1
            },
            {
                department: 'HR',
                count: 1,
                payroll: 45000,
                activeCount: 0
            },
            {
                department: 'QA',
                count: 2,
                payroll: 75000,
                activeCount: 1
            }
        ]);

        // Step 6: Generate top two employee records.

        const topEmployees = revisedEmployees

            .filter(employee => employee.active)

            .toSorted((a, b) => b.salary - a.salary)

            .slice(0, 2)

            .map(employee => ({
                id: employee.id,
                name: employee.name,
                salary: employee.salary
            }));

        assert.deepEqual(topEmployees, [
            {
                id: 'EMP006',
                name: 'Michael',
                salary: 77000
            },
            {
                id: 'EMP004',
                name: 'James',
                salary: 66000
            }
        ]);

        // Step 7: Generate the final dashboard.

        const totalPayroll = revisedEmployees.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        const activePayroll = revisedEmployees

            .filter(employee => employee.active)

            .reduce(
                (sum, employee) => sum + employee.salary,
                0
            );

        const inactivePayroll = revisedEmployees

            .filter(employee => !employee.active)

            .reduce(
                (sum, employee) => sum + employee.salary,
                0
            );

        const totalLeave = revisedEmployees.reduce(
            (sum, employee) => sum + employee.leave,
            0
        );

        const originalPayroll = employees.reduce(
            (sum, employee) => sum + employee.salary,
            0
        );

        const dashboard = {

            totalEmployees: revisedEmployees.length,

            activeEmployees: revisedEmployees.filter(
                employee => employee.active
            ).length,

            inactiveEmployees: revisedEmployees.filter(
                employee => !employee.active
            ).length,

            eligibleEmployees: eligible.length,

            originalPayroll,

            revisedPayroll: totalPayroll,

            totalIncrement:
                totalPayroll - originalPayroll,

            activePayroll,

            inactivePayroll,

            totalLeave,

            annualPayroll: totalPayroll * 12,

            departments: departments.length
        };

        assert.deepEqual(dashboard, {
            totalEmployees: 6,
            activeEmployees: 4,
            inactiveEmployees: 2,
            eligibleEmployees: 3,
            originalPayroll: 300000,
            revisedPayroll: 318000,
            totalIncrement: 18000,
            activePayroll: 238000,
            inactivePayroll: 80000,
            totalLeave: 60,
            annualPayroll: 3816000,
            departments: 4
        });

        // Step 8: Validate data consistency.

        assert.equal(
            activePayroll + inactivePayroll,
            totalPayroll
        );

        assert.equal(
            departmentSummary.reduce(
                (sum, department) => sum + department.payroll,
                0
            ),
            totalPayroll
        );

        assert.equal(
            departmentSummary.reduce(
                (sum, department) => sum + department.count,
                0
            ),
            employees.length
        );

        assert.deepEqual(
            getIds(revisedEmployees),
            getIds(employees)
        );

        assert.deepEqual(employees, originalSnapshot);

        console.log('Eligible employees:');
        console.table(eligible);

        console.log('Revised employee dataset:');
        console.table(revisedEmployees);

        console.log('Department analytics:');
        console.table(departmentSummary);

        console.log('Top two employees:');
        console.table(topEmployees);

        console.log('Final dashboard:');
        console.table(dashboard);
    });


    // ======================================
    // FINAL VALIDATION
    // ======================================

    assert.equal(completedScenarios, 20);

    assert.deepEqual(employees, originalSnapshot);

    console.log('\n==============================');
    console.log('LESSON 27.16 - VALIDATION SUMMARY');
    console.log('==============================');

    console.log('Total Scenarios:', completedScenarios);
    console.log('Filter and Map: PASS');
    console.log('Map and Filter: PASS');
    console.log('Filter Map Reduce: PASS');
    console.log('String Normalization: PASS');
    console.log('Active Employee Extraction: PASS');
    console.log('Revised Active Payroll: PASS');
    console.log('Top Salary Records: PASS');
    console.log('Lowest Salary Records: PASS');
    console.log('Department Aggregation: PASS');
    console.log('Duplicate Removal: PASS');
    console.log('Find and Optional Chaining: PASS');
    console.log('Filter and Every: PASS');
    console.log('Filter and Some: PASS');
    console.log('FlatMap Pipeline: PASS');
    console.log('Automation Test Data: PASS');
    console.log('Method Execution Order: PASS');
    console.log('Empty Pipeline Handling: PASS');
    console.log('Reusable Processing Pipeline: PASS');
    console.log('Regression Report Generation: PASS');
    console.log('Integrated Analytics Pipeline: PASS');

    console.log('==============================');
    console.log('Array Method Chaining Exercise Completed');
    console.log('==============================');
}



// ==========================================
// LESSON 27.17 - ASYNCHRONOUS ARRAY OPERATIONS
// ==========================================

{
    const assert = require('node:assert/strict');

    async function runAsyncArrayExercises() {

        let completedScenarios = 0;

        async function runScenario(name, callback) {

            console.log('\n' + name);

            await callback();

            completedScenarios++;

            console.log('Result: PASS');
        }

        // Reusable asynchronous delay function.

        function delay(milliseconds) {

            return new Promise(resolve => {

                setTimeout(resolve, milliseconds);

            });
        }

        // Common employee test data.

        const employees = [
            { id: 'EMP001', name: 'Robert', department: 'DEV',
              salary: 50000, leave: 12, active: true },

            { id: 'EMP002', name: 'Sarah', department: 'QA',
              salary: 40000, leave: 5, active: true },

            { id: 'EMP003', name: 'David', department: 'HR',
              salary: 45000, leave: 8, active: false },

            { id: 'EMP004', name: 'James', department: 'DEV',
              salary: 60000, leave: 10, active: true },

            { id: 'EMP005', name: 'Emily', department: 'QA',
              salary: 35000, leave: 10, active: false },

            { id: 'EMP006', name: 'Michael', department: 'FIN',
              salary: 70000, leave: 15, active: true }
        ];

        const originalSnapshot = structuredClone(employees);


        // ARR_ASYNC_001 - Async function

        await runScenario(
            'ARR_ASYNC_001 - Async function execution',
            async () => {

                async function getEmployeeName() {

                    await delay(20);

                    return 'Robert';
                }

                const result = getEmployeeName();

                assert.equal(result instanceof Promise, true);

                const name = await result;

                assert.equal(name, 'Robert');

                console.log('Resolved employee:', name);
            }
        );


        // ARR_ASYNC_002 - Sequential execution

        await runScenario(
            'ARR_ASYNC_002 - Sequential execution',
            async () => {

                const ids = [
                    'EMP001', 'EMP002', 'EMP003'
                ];

                const history = [];

                for (const id of ids) {

                    history.push('Start ' + id);

                    await delay(20);

                    history.push('End ' + id);
                }

                assert.deepEqual(history, [
                    'Start EMP001',
                    'End EMP001',
                    'Start EMP002',
                    'End EMP002',
                    'Start EMP003',
                    'End EMP003'
                ]);

                console.log(history.join('\n'));
            }
        );


        // ARR_ASYNC_003 - Async map

        await runScenario(
            'ARR_ASYNC_003 - Async map returns Promises',
            async () => {

                const numbers = [10, 20, 30];

                const promises = numbers.map(async number => {

                    await delay(10);

                    return number * 2;
                });

                assert.equal(promises.length, 3);

                assert.equal(
                    promises.every(
                        value => value instanceof Promise
                    ),
                    true
                );

                const results = await Promise.all(promises);

                assert.deepEqual(results, [20, 40, 60]);

                console.log('Promise count:', promises.length);

                console.log('Resolved values:', results);
            }
        );


        // ARR_ASYNC_004 - Promise.all()

        await runScenario(
            'ARR_ASYNC_004 - Resolve mapped Promises',
            async () => {

                const names = await Promise.all(

                    employees.map(async employee => {

                        await delay(10);

                        return employee.name;
                    })
                );

                assert.deepEqual(names, [
                    'Robert', 'Sarah', 'David',
                    'James', 'Emily', 'Michael'
                ]);

                console.log('Resolved employee names:', names);
            }
        );


        // ARR_ASYNC_005 - Preserve result ordering

        await runScenario(
            'ARR_ASYNC_005 - Preserve result ordering',
            async () => {

                let releaseFirst;

                const firstGate = new Promise(resolve => {

                    releaseFirst = resolve;
                });

                const completionOrder = [];

                const firstTask = async () => {

                    await firstGate;

                    completionOrder.push('First');

                    return 'First';
                };

                const secondTask = async () => {

                    completionOrder.push('Second');

                    releaseFirst();

                    return 'Second';
                };

                const results = await Promise.all([
                    firstTask(),
                    secondTask()
                ]);

                assert.deepEqual(completionOrder, [
                    'Second', 'First'
                ]);

                assert.deepEqual(results, [
                    'First', 'Second'
                ]);

                console.log('Completion order:', completionOrder);

                console.log('Returned order:', results);
            }
        );


        // ARR_ASYNC_006 - Concurrent execution

        await runScenario(
            'ARR_ASYNC_006 - Concurrent execution',
            async () => {

                const history = [];

                const tasks = [1, 2, 3].map(async task => {

                    history.push('Start ' + task);

                    await delay(20);

                    history.push('End ' + task);

                    return task * 10;
                });

                const results = await Promise.all(tasks);

                assert.deepEqual(history.slice(0, 3), [
                    'Start 1',
                    'Start 2',
                    'Start 3'
                ]);

                assert.equal(history.length, 6);

                assert.deepEqual(results, [10, 20, 30]);

                console.log('Execution history:', history);

                console.log('All tasks started before completion');
            }
        );


        // ARR_ASYNC_007 - Promise.all rejection

        await runScenario(
            'ARR_ASYNC_007 - Promise.all rejection',
            async () => {

                async function validateSalary(salary) {

                    await delay(10);

                    if (salary <= 0) {

                        throw new Error('Invalid salary');
                    }

                    return salary;
                }

                await assert.rejects(

                    Promise.all(
                        [50000, -1000, 40000].map(
                            validateSalary
                        )
                    ),

                    /Invalid salary/
                );

                const valid = await Promise.all(
                    [50000, 40000].map(validateSalary)
                );

                assert.deepEqual(valid, [50000, 40000]);

                console.log('Expected rejection handled');
            }
        );


        // ARR_ASYNC_008 - Promise.allSettled()

        await runScenario(
            'ARR_ASYNC_008 - All settled outcomes',
            async () => {

                const results = await Promise.allSettled([
                    Promise.resolve('EMP001'),

                    Promise.reject(
                        new Error('Employee not found')
                    ),

                    Promise.resolve('EMP003')
                ]);

                assert.deepEqual(
                    results.map(result => result.status),
                    ['fulfilled', 'rejected', 'fulfilled']
                );

                assert.equal(results[0].value, 'EMP001');

                assert.equal(
                    results[1].reason.message,
                    'Employee not found'
                );

                assert.equal(results[2].value, 'EMP003');

                const successful = results.filter(
                    result => result.status === 'fulfilled'
                );

                const rejected = results.filter(
                    result => result.status === 'rejected'
                );

                assert.equal(successful.length, 2);

                assert.equal(rejected.length, 1);

                console.log('Successful:', successful.length);

                console.log('Rejected:', rejected.length);
            }
        );


        // ARR_ASYNC_009 - Promise.race()

        await runScenario(
            'ARR_ASYNC_009 - Promise.race',
            async () => {

                let releaseSlowTask;

                const slowTask = new Promise(resolve => {

                    releaseSlowTask = resolve;
                });

                const fastTask = Promise.resolve('Fast task');

                const winner = await Promise.race([
                    slowTask,
                    fastTask
                ]);

                assert.equal(winner, 'Fast task');

                // Complete the remaining task.

                releaseSlowTask('Slow task');

                await slowTask;

                console.log('First settled task:', winner);
            }
        );


        // ARR_ASYNC_010 - Promise.any()

        await runScenario(
            'ARR_ASYNC_010 - Promise.any',
            async () => {

                const result = await Promise.any([

                    Promise.reject(
                        new Error('Primary API unavailable')
                    ),

                    Promise.resolve('Backup API response')
                ]);

                assert.equal(
                    result,
                    'Backup API response'
                );

                console.log('First successful response:', result);
            }
        );


        // ARR_ASYNC_011 - All rejected Promises

        await runScenario(
            'ARR_ASYNC_011 - All Promises rejected',
            async () => {

                await assert.rejects(

                    Promise.any([

                        Promise.reject(
                            new Error('API 1 failed')
                        ),

                        Promise.reject(
                            new Error('API 2 failed')
                        )
                    ]),

                    error => {

                        assert.equal(
                            error instanceof AggregateError,
                            true
                        );

                        assert.equal(error.errors.length, 2);

                        assert.deepEqual(
                            error.errors.map(e => e.message),
                            ['API 1 failed', 'API 2 failed']
                        );

                        return true;
                    }
                );

                console.log('AggregateError handled correctly');
            }
        );


        // ARR_ASYNC_012 - Async forEach mistake

        await runScenario(
            'ARR_ASYNC_012 - Async forEach behavior',
            async () => {

                const numbers = [10, 20, 30];

                const completed = [];

                const pending = [];

                const returned = numbers.forEach(number => {

                    const task = async () => {

                        await delay(20);

                        completed.push(number);
                    };

                    pending.push(task());
                });

                assert.equal(returned, undefined);

                assert.deepEqual(completed, []);

                // Explicitly wait for the started tasks.

                await Promise.all(pending);

                assert.equal(completed.length, 3);

                assert.deepEqual(
                    completed.toSorted((a, b) => a - b),
                    [10, 20, 30]
                );

                console.log('forEach returns undefined');

                console.log('Explicitly awaited results:', completed);
            }
        );


        // ARR_ASYNC_013 - Async filtering

        await runScenario(
            'ARR_ASYNC_013 - Asynchronous filtering',
            async () => {

                async function isEligible(employee) {

                    await delay(10);

                    return employee.active &&
                        employee.salary >= 50000;
                }

                const eligibility = await Promise.all(

                    employees.map(isEligible)
                );

                assert.deepEqual(eligibility, [
                    true, false, false,
                    true, false, true
                ]);

                const eligible = employees.filter(
                    (_, index) => eligibility[index]
                );

                assert.deepEqual(
                    eligible.map(employee => employee.id),
                    ['EMP001', 'EMP004', 'EMP006']
                );

                console.table(eligible);
            }
        );


        // ARR_ASYNC_014 - Async every

        await runScenario(
            'ARR_ASYNC_014 - Asynchronous every',
            async () => {

                async function validateEmployee(employee) {

                    await delay(10);

                    return employee.salary > 0 &&
                        employee.leave >= 0;
                }

                const validations = await Promise.all(

                    employees.map(validateEmployee)
                );

                const allValid =
                    validations.length > 0 &&
                    validations.every(Boolean);

                assert.equal(allValid, true);

                const invalidRecords = [
                    ...employees,
                    { salary: -5000, leave: 0 }
                ];

                const invalidResults = await Promise.all(

                    invalidRecords.map(validateEmployee)
                );

                assert.equal(
                    invalidResults.every(Boolean),
                    false
                );

                console.log('Original dataset valid:', allValid);

                console.log('Invalid record correctly detected');
            }
        );


        // ARR_ASYNC_015 - Async some

        await runScenario(
            'ARR_ASYNC_015 - Asynchronous some',
            async () => {

                async function checkInactive(employee) {

                    await delay(10);

                    return !employee.active;
                }

                const results = await Promise.all(

                    employees.map(checkInactive)
                );

                assert.equal(results.some(Boolean), true);

                const activeEmployees = employees.filter(
                    employee => employee.active
                );

                const activeResults = await Promise.all(

                    activeEmployees.map(checkInactive)
                );

                assert.equal(
                    activeResults.some(Boolean),
                    false
                );

                console.log('Inactive employees detected');
            }
        );


        // ARR_ASYNC_016 - Async reduce

        await runScenario(
            'ARR_ASYNC_016 - Asynchronous reduce',
            async () => {

                const salaries = [50000, 40000, 45000];

                const history = [];

                const total = await salaries.reduce(

                    async (previousPromise, salary) => {

                        const sum = await previousPromise;

                        await delay(10);

                        const updated = sum + salary;

                        history.push(updated);

                        return updated;
                    },

                    Promise.resolve(0)
                );

                assert.equal(total, 135000);

                assert.deepEqual(history, [
                    50000,
                    90000,
                    135000
                ]);

                console.log('Accumulator history:', history);

                console.log('Total salary:', total);
            }
        );


        // ARR_ASYNC_017 - Batch processing

        await runScenario(
            'ARR_ASYNC_017 - Concurrent batch processing',
            async () => {

                let running = 0;

                let maximumConcurrent = 0;

                async function processEmployee(employee) {

                    running++;

                    maximumConcurrent = Math.max(
                        maximumConcurrent,
                        running
                    );

                    try {

                        await delay(20);

                        return {
                            id: employee.id,
                            status: 'Processed'
                        };

                    } finally {

                        running--;
                    }
                }

                const batchSize = 2;

                const results = [];

                for (
                    let start = 0;
                    start < employees.length;
                    start += batchSize
                ) {

                    const batch = employees.slice(
                        start,
                        start + batchSize
                    );

                    const batchResults = await Promise.all(

                        batch.map(processEmployee)
                    );

                    results.push(...batchResults);
                }

                assert.equal(results.length, 6);

                assert.equal(maximumConcurrent, 2);

                assert.equal(running, 0);

                assert.equal(
                    results.every(
                        result => result.status === 'Processed'
                    ),
                    true
                );

                console.table(results);

                console.log(
                    'Maximum concurrent operations:',
                    maximumConcurrent
                );
            }
        );


        // ARR_ASYNC_018 - Simulated API validation

        await runScenario(
            'ARR_ASYNC_018 - API response validation',
            async () => {

                async function fetchEmployee(id) {

                    await delay(10);

                    const employee = employees.find(
                        record => record.id === id
                    );

                    if (!employee) {

                        throw new Error('Employee not found');
                    }

                    return {
                        status: 200,
                        data: structuredClone(employee)
                    };
                }

                const ids = [
                    'EMP001', 'EMP002', 'EMP003'
                ];

                const responses = await Promise.all(

                    ids.map(fetchEmployee)
                );

                assert.equal(
                    responses.every(
                        response => response.status === 200
                    ),
                    true
                );

                const records = responses.map(
                    response => response.data
                );

                assert.deepEqual(
                    records,
                    employees.slice(0, 3)
                );

                await assert.rejects(

                    fetchEmployee('EMP999'),

                    /Employee not found/
                );

                console.table(records);

                console.log('Expected missing employee rejection handled');
            }
        );


        // ARR_ASYNC_019 - Automation reporting

        await runScenario(
            'ARR_ASYNC_019 - Automation execution reporting',
            async () => {

                const testCases = [
                    { id: 'TC001', shouldPass: true },
                    { id: 'TC002', shouldPass: false },
                    { id: 'TC003', shouldPass: true },
                    { id: 'TC004', shouldPass: true },
                    { id: 'TC005', shouldPass: false },
                    { id: 'TC006', shouldPass: true }
                ];

                async function executeTest(testCase) {

                    await delay(15);

                    if (!testCase.shouldPass) {

                        throw new Error(
                            testCase.id + ' validation failed'
                        );
                    }

                    return testCase.id;
                }

                const settled = await Promise.allSettled(

                    testCases.map(executeTest)
                );

                const report = settled.map(
                    (result, index) => ({

                        id: testCases[index].id,

                        status: result.status === 'fulfilled'
                            ? 'Passed'
                            : 'Failed',

                        message: result.status === 'fulfilled'
                            ? 'Validation successful'
                            : result.reason.message
                    })
                );

                const passed = report.filter(
                    test => test.status === 'Passed'
                );

                const failed = report.filter(
                    test => test.status === 'Failed'
                );

                assert.equal(report.length, 6);

                assert.equal(passed.length, 4);

                assert.equal(failed.length, 2);

                assert.deepEqual(
                    failed.map(test => test.id),
                    ['TC002', 'TC005']
                );

                const passPercentage = Number(

                    (passed.length / report.length * 100)
                        .toFixed(2)
                );

                assert.equal(passPercentage, 66.67);

                console.table(report);

                console.table({
                    total: report.length,
                    passed: passed.length,
                    failed: failed.length,
                    passPercentage
                });
            }
        );


        // ARR_ASYNC_020 - Integrated workflow

        await runScenario(
            'ARR_ASYNC_020 - Integrated async employee workflow',
            async () => {

                // Simulate independent employee API requests.

                async function fetchEmployee(id) {

                    await delay(10);

                    const employee = employees.find(
                        record => record.id === id
                    );

                    if (!employee) {

                        throw new Error(
                            id + ' not found'
                        );
                    }

                    return structuredClone(employee);
                }

                const requestedIds = [
                    'EMP001',
                    'EMP002',
                    'EMP003',
                    'EMP004',
                    'EMP005',
                    'EMP006',
                    'EMP999'
                ];

                const responses = await Promise.allSettled(

                    requestedIds.map(fetchEmployee)
                );

                const successful = responses.filter(
                    result => result.status === 'fulfilled'
                );

                const failures = responses.filter(
                    result => result.status === 'rejected'
                );

                assert.equal(responses.length, 7);

                assert.equal(successful.length, 6);

                assert.equal(failures.length, 1);

                assert.equal(
                    failures[0].reason.message,
                    'EMP999 not found'
                );

                const records = successful.map(
                    result => result.value
                );

                assert.deepEqual(records, employees);

                // Asynchronously validate each employee.

                async function validateEmployee(employee) {

                    await delay(10);

                    return (
                        /^EMP\d{3}$/.test(employee.id) &&

                        employee.name.trim().length > 0 &&

                        Number.isFinite(employee.salary) &&

                        employee.salary > 0 &&

                        Number.isInteger(employee.leave) &&

                        employee.leave >= 0 &&

                        typeof employee.active === 'boolean'
                    );
                }

                const validations = await Promise.all(

                    records.map(validateEmployee)
                );

                assert.equal(
                    validations.length > 0 &&
                    validations.every(Boolean),
                    true
                );

                // Calculate salary increments asynchronously.

                async function calculateRevision(employee) {

                    await delay(10);

                    const eligible =
                        employee.active &&
                        employee.salary >= 50000 &&
                        employee.leave >= 10;

                    const increment = eligible
                        ? Math.round(employee.salary * 0.10)
                        : 0;

                    return {
                        ...employee,
                        originalSalary: employee.salary,
                        increment,
                        salary: employee.salary + increment
                    };
                }

                const revised = await Promise.all(

                    records.map(calculateRevision)
                );

                assert.deepEqual(
                    revised.map(employee => employee.salary),
                    [
                        55000,
                        40000,
                        45000,
                        66000,
                        35000,
                        77000
                    ]
                );

                // Retrieve eligible employees.

                const eligible = revised.filter(
                    employee => employee.increment > 0
                );

                assert.deepEqual(
                    eligible.map(employee => employee.id),
                    ['EMP001', 'EMP004', 'EMP006']
                );

                // Simulate sequential salary update requests.

                const updateHistory = [];

                async function saveEmployee(employee) {

                    await delay(10);

                    updateHistory.push(employee.id);

                    return {
                        id: employee.id,
                        status: 200,
                        salary: employee.salary
                    };
                }

                const updates = [];

                for (const employee of eligible) {

                    const response = await saveEmployee(
                        employee
                    );

                    updates.push(response);
                }

                assert.deepEqual(updateHistory, [
                    'EMP001',
                    'EMP004',
                    'EMP006'
                ]);

                assert.equal(updates.length, 3);

                assert.equal(
                    updates.every(
                        update => update.status === 200
                    ),
                    true
                );

                // Generate final dashboard.

                const summary = revised.reduce(

                    (result, employee) => {

                        result.totalEmployees++;

                        result.originalPayroll +=
                            employee.originalSalary;

                        result.revisedPayroll +=
                            employee.salary;

                        result.totalIncrement +=
                            employee.increment;

                        result.totalLeave += employee.leave;

                        if (employee.active) {

                            result.activeEmployees++;

                            result.activePayroll +=
                                employee.salary;

                        } else {

                            result.inactiveEmployees++;
                        }

                        return result;
                    },

                    {
                        totalEmployees: 0,
                        activeEmployees: 0,
                        inactiveEmployees: 0,
                        originalPayroll: 0,
                        revisedPayroll: 0,
                        totalIncrement: 0,
                        activePayroll: 0,
                        totalLeave: 0
                    }
                );

                assert.deepEqual(summary, {
                    totalEmployees: 6,
                    activeEmployees: 4,
                    inactiveEmployees: 2,
                    originalPayroll: 300000,
                    revisedPayroll: 318000,
                    totalIncrement: 18000,
                    activePayroll: 238000,
                    totalLeave: 60
                });

                assert.equal(
                    summary.originalPayroll +
                    summary.totalIncrement,
                    summary.revisedPayroll
                );

                assert.equal(
                    new Set(
                        revised.map(employee => employee.id)
                    ).size,
                    6
                );

                assert.deepEqual(
                    employees,
                    originalSnapshot
                );

                console.log('Revised employee records:');

                console.table(revised);

                console.log('Simulated salary update responses:');

                console.table(updates);

                console.log('Final asynchronous workflow summary:');

                console.table({
                    ...summary,
                    requestedRecords: requestedIds.length,
                    successfulRequests: successful.length,
                    rejectedRequests: failures.length,
                    successfulUpdates: updates.length
                });
            }
        );


        // ======================================
        // FINAL VALIDATION
        // ======================================

        assert.equal(completedScenarios, 20);

        assert.deepEqual(employees, originalSnapshot);

        console.log('\n==============================');
        console.log('LESSON 27.17 - VALIDATION SUMMARY');
        console.log('==============================');

        console.log('Total Scenarios:', completedScenarios);
        console.log('Async Function Execution: PASS');
        console.log('Sequential Execution: PASS');
        console.log('Async Map: PASS');
        console.log('Promise.all: PASS');
        console.log('Result Ordering: PASS');
        console.log('Concurrent Execution: PASS');
        console.log('Promise Rejection Handling: PASS');
        console.log('Promise.allSettled: PASS');
        console.log('Promise.race: PASS');
        console.log('Promise.any: PASS');
        console.log('AggregateError Handling: PASS');
        console.log('Async ForEach Behavior: PASS');
        console.log('Asynchronous Filtering: PASS');
        console.log('Asynchronous Every: PASS');
        console.log('Asynchronous Some: PASS');
        console.log('Asynchronous Reduce: PASS');
        console.log('Batch Processing: PASS');
        console.log('API Response Validation: PASS');
        console.log('Automation Reporting: PASS');
        console.log('Integrated Async Workflow: PASS');

        console.log('==============================');
        console.log('Asynchronous Array Operations Exercise Completed');
        console.log('==============================');
    }

    // Start asynchronous exercise execution.

    runAsyncArrayExercises().catch(error => {

        console.error('\nAsynchronous exercise failed:');

        console.error(error);

        process.exitCode = 1;
    });
}
