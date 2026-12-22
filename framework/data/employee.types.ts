// framework/data/employee.types.ts

export type Department = 'DEV' | 'QA' | 'HR' | 'FIN';

export type EmployeeStatus = 'All' | 'Active' | 'Inactive';

export interface Employee {
    id: string;
    name: string;
    department: Department;
    salary: number;
    active: boolean;
}

export interface FilterOptions {
    status?: EmployeeStatus;
    department?: 'All' | Department;
}

export const typedEmployees: Employee[] = [
    { id: 'EMP001', name: 'Robert', department: 'DEV', salary: 50000, active: true },
    { id: 'EMP002', name: 'Sarah', department: 'QA', salary: 40000, active: true },
    { id: 'EMP003', name: 'David', department: 'HR', salary: 45000, active: false },
    { id: 'EMP004', name: 'James', department: 'DEV', salary: 60000, active: true },
    { id: 'EMP005', name: 'Emily', department: 'QA', salary: 35000, active: false },
    { id: 'EMP006', name: 'Michael', department: 'FIN', salary: 70000, active: true }
];