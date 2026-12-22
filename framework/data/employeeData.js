
// ==========================================
// EMPLOYEE TEST DATA
// ==========================================

const initialEmployees = [

    {
        id: 'EMP001',
        name: 'Robert James',
        department: 'DEV',
        salary: 50000,
        leave: 12,
        active: true
    },

    {
        id: 'EMP002',
        name: 'Sarah Wilson',
        department: 'QA',
        salary: 40000,
        leave: 5,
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
        department: 'DEV',
        salary: 60000,
        leave: 10,
        active: true
    },

    {
        id: 'EMP005',
        name: 'Emily Brown',
        department: 'QA',
        salary: 35000,
        leave: 10,
        active: true
    },

    {
        id: 'EMP006',
        name: 'Michael Johnson',
        department: 'FIN',
        salary: 70000,
        leave: 15,
        active: true
    }

];


// ==========================================
// RETURN INDEPENDENT TEST DATA
// ==========================================

function getInitialEmployees() {

    return initialEmployees.map(
        employee => ({ ...employee })
    );
}


// ==========================================
// DEFAULT EMPLOYEE FACTORY
// ==========================================

function createEmployee({

    id = 'EMP007',

    name = 'Jessica Davis',

    department = 'HR',

    salary = 55000,

    leave = 6,

    active = true

} = {}) {

    return {

        id,
        name,
        department,
        salary,
        leave,
        active
    };
}


// ==========================================
// EXPORT REUSABLE FUNCTIONS
// ==========================================

module.exports = {

    getInitialEmployees,

    createEmployee

};
