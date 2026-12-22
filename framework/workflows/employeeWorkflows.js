
// ==========================================
// REUSABLE EMPLOYEE WORKFLOWS
// ==========================================

const { expect } = require('@playwright/test');

const {

    summarizeEmployees

} = require('../utils/assertions');


// ==========================================
// WORKFLOW FACTORY
// ==========================================

function createEmployeeWorkflows(
    employeePage,
    initialEmployees
) {

    let expectedEmployees =
        initialEmployees.map(
            employee => ({ ...employee })
        );

    const expectedTransactions = [];


    // ======================================
    // VERIFY COMPLETE APPLICATION STATE
    // ======================================

    async function verifyState() {

        const [

            actualEmployees,

            actualTransactions,

            dashboard

        ] = await Promise.all([

            employeePage.getEmployees(),

            employeePage.getTransactions(),

            employeePage.getDashboard()

        ]);

        expect(actualEmployees)
            .toEqual(expectedEmployees);

        expect(actualTransactions)
            .toEqual(expectedTransactions);

        expect(dashboard).toEqual(

            summarizeEmployees(

                expectedEmployees,

                expectedTransactions
            )
        );

        return dashboard;
    }


    // ======================================
    // PRIVATE EMPLOYEE LOOKUP
    // ======================================

    function findEmployee(id) {

        return expectedEmployees.find(
            employee => employee.id === id
        );
    }


    // ======================================
    // COMMON BUSINESS VALIDATION
    // ======================================

    async function verifyOperation({

        id,

        operation,

        success,

        message,

        execute,

        update = () => {}

    }) {

        const before =
            await employeePage.getEmployees();

        const actualTransaction =
            await execute();

        const expectedTransaction = {

            id: 'TX' +
                String(expectedTransactions.length + 1)
                    .padStart(3, '0'),

            employeeId: id,

            operation,

            result: success
                ? 'Success'
                : 'Rejected',

            message
        };

        expect(actualTransaction)
            .toEqual(expectedTransaction);

        if (success) {

            update();

        } else {

            expect(

                await employeePage.getEmployees()

            ).toEqual(before);
        }

        expectedTransactions.push(
            expectedTransaction
        );

        await verifyState();

        return actualTransaction;
    }


    // ======================================
    // PUBLIC BUSINESS WORKFLOWS
    // ======================================

    return {

        verifyState,


        async register(

            employee,

            success = true,

            message =
                'Employee registered successfully'

        ) {

            return await verifyOperation({

                id: employee.id,

                operation: 'Registration',

                success,

                message,

                execute: () =>
                    employeePage.register(
                        employee,
                        message
                    ),

                update: () => {

                    expectedEmployees.push({
                        ...employee
                    });
                }
            });
        },


        async reviseSalary(

            id,

            percentage,

            success = true,

            message =
                'Salary revised successfully'

        ) {

            return await verifyOperation({

                id,

                operation: 'Salary Revision',

                success,

                message,

                execute: () =>
                    employeePage.reviseSalary(
                        id,
                        percentage,
                        message
                    ),

                update: () => {

                    const employee =
                        findEmployee(id);

                    employee.salary += Math.round(
                        employee.salary * percentage / 100
                    );
                }
            });
        },


        async approveLeave(

            id,

            days,

            success = true,

            message =
                'Leave approved successfully'

        ) {

            return await verifyOperation({

                id,

                operation: 'Leave Approval',

                success,

                message,

                execute: () =>
                    employeePage.approveLeave(
                        id,
                        days,
                        message
                    ),

                update: () => {

                    const employee =
                        findEmployee(id);

                    employee.leave -= days;
                }
            });
        },


        async updateStatus(

            id,

            active,

            success = true,

            message = active

                ? 'Employee activated successfully'

                : 'Employee deactivated successfully'

        ) {

            return await verifyOperation({

                id,

                operation: 'Status Update',

                success,

                message,

                execute: () =>
                    employeePage.updateStatus(
                        id,
                        active,
                        message
                    ),

                update: () => {

                    const employee =
                        findEmployee(id);

                    employee.active = active;
                }
            });
        },


        getExpectedEmployees() {

            return expectedEmployees.map(
                employee => ({ ...employee })
            );
        },


        getExpectedTransactions() {

            return expectedTransactions.map(
                transaction => ({ ...transaction })
            );
        },


        async reset() {

            await employeePage.reset();

            expectedEmployees =
                initialEmployees.map(
                    employee => ({ ...employee })
                );

            expectedTransactions.length = 0;

            return await verifyState();
        }

    };
}


module.exports = {

    createEmployeeWorkflows

};
