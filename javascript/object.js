// ==========================================
// LESSON 28.1 - INTRODUCTION TO OBJECTS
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

    const employee = {
        id: 'EMP001',
        name: 'Robert',
        department: 'DEV',
        salary: 50000,
        active: true
    };

    // OBJ_001 - Dot and bracket notation
    runScenario('OBJ_001 - Access properties', () => {
        assert.equal(employee.id, 'EMP001');
        assert.equal(employee['department'], 'DEV');
        assert.equal(employee.salary, 50000);
        assert.equal(employee.active, true);
    });

    // OBJ_002 - Dynamic property access
    runScenario('OBJ_002 - Dynamic property lookup', () => {
        const field = 'name';
        assert.equal(employee[field], 'Robert');
        assert.equal(employee.field, undefined);
    });

    // OBJ_003 - Add, update, and delete properties
    runScenario('OBJ_003 - Modify object properties', () => {
        const record = { ...employee };
        record.location = 'Hyderabad';
        record.salary = 55000;
        assert.equal(record.location, 'Hyderabad');
        assert.equal(record.salary, 55000);

        delete record.location;
        assert.equal('location' in record, false);
        assert.equal(employee.salary, 50000); // Original unchanged
    });

    // OBJ_004 - Object.hasOwn()
    runScenario('OBJ_004 - Check property existence', () => {
        assert.equal(Object.hasOwn(employee, 'id'), true);
        assert.equal(Object.hasOwn(employee, 'email'), false);
    });

    // OBJ_005 - Object.keys(), values(), and entries()
    runScenario('OBJ_005 - Inspect keys, values, and entries', () => {
        const keys = Object.keys(employee);
        const values = Object.values(employee);
        const entries = Object.entries(employee);

        assert.deepEqual(keys, ['id', 'name', 'department', 'salary', 'active']);
        assert.deepEqual(values, ['EMP001', 'Robert', 'DEV', 50000, true]);
        assert.deepEqual(entries[0], ['id', 'EMP001']);
        assert.equal(entries.length, 5);
    });

    // OBJ_006 - Nested objects & optional chaining
    runScenario('OBJ_006 - Nested objects and optional chaining', () => {
        const profile = {
            id: 'EMP002',
            name: 'Sarah',
            contact: {
                email: 'sarah@example.com',
                address: { city: 'Hyderabad' }
            }
        };

        assert.equal(profile.contact.address.city, 'Hyderabad');
        assert.equal(profile.contact?.phone ?? 'Not provided', 'Not provided');
    });

    // OBJ_007 - Object destructuring with defaults & rename
    runScenario('OBJ_007 - Object destructuring', () => {
        const {
            id,
            name: employeeName,
            role = 'QA Engineer'
        } = employee;

        assert.equal(id, 'EMP001');
        assert.equal(employeeName, 'Robert');
        assert.equal(role, 'QA Engineer');
    });

    // OBJ_008 - JSON.stringify() and JSON.parse()
    runScenario('OBJ_008 - JSON conversion for API testing', () => {
        const jsonString = JSON.stringify(employee);
        assert.equal(typeof jsonString, 'string');

        const parsed = JSON.parse(jsonString);
        assert.deepEqual(parsed, employee);
        assert.notEqual(parsed, employee); // New independent object
    });

    assert.equal(completedScenarios, 8);

    console.log('\n==============================');
    console.log('LESSON 28.1 - VALIDATION SUMMARY');
    console.log('==============================');
    console.log('Total Scenarios:', completedScenarios);
    console.log('Introduction to Objects Exercise Completed');
    console.log('==============================');
}