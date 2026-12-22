
// ==========================================
// SIMULATED EMPLOYEE APPLICATION
// ==========================================

const {
    getInitialEmployees
} = require('../data/employeeData');


async function loadEmployeeApplication(page) {

    const initialEmployees = getInitialEmployees();

    await page.setContent(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Employee Automation Portal</title>

            <style>

                * {
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, sans-serif;
                    background: #eef3f8;
                    color: #24364b;
                    padding: 25px;
                }

                main {
                    max-width: 1150px;
                    margin: auto;
                }

                h1, h2 {
                    color: #244c80;
                }

                section {
                    background: white;
                    padding: 20px;
                    border-radius: 8px;
                    margin-bottom: 18px;
                }

                .grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 12px;
                }

                .summary {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 12px;
                }

                .metric {
                    background: #f1f5f9;
                    padding: 15px;
                    border-radius: 5px;
                }

                .metric strong {
                    display: block;
                    color: #244c80;
                    font-size: 24px;
                    margin-top: 8px;
                }

                label {
                    display: block;
                    font-weight: bold;
                    margin-bottom: 6px;
                }

                input:not([type="checkbox"]), select {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #cbd5e1;
                    border-radius: 5px;
                }

                button {
                    background: #244c80;
                    color: white;
                    border: none;
                    padding: 10px 16px;
                    border-radius: 5px;
                    margin-top: 12px;
                    cursor: pointer;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th, td {
                    text-align: left;
                    padding: 10px;
                    border-bottom: 1px solid #e2e8f0;
                }

                th {
                    background: #244c80;
                    color: white;
                }

                #message {
                    min-height: 25px;
                    font-weight: bold;
                }

                .success {
                    color: #16805b;
                }

                .error {
                    color: #c62828;
                }

            </style>
        </head>

        <body>

            <main>

                <h1>Employee Automation Portal</h1>

                <section class="summary">

                    <div class="metric">
                        Total Employees
                        <strong id="totalEmployees">0</strong>
                    </div>

                    <div class="metric">
                        Active Employees
                        <strong id="activeEmployees">0</strong>
                    </div>

                    <div class="metric">
                        Monthly Payroll
                        <strong id="monthlyPayroll">0</strong>
                    </div>

                    <div class="metric">
                        Total Leave
                        <strong id="totalLeave">0</strong>
                    </div>

                    <div class="metric">
                        Successful Transactions
                        <strong id="successCount">0</strong>
                    </div>

                    <div class="metric">
                        Rejected Transactions
                        <strong id="rejectedCount">0</strong>
                    </div>

                </section>

                <section>

                    <h2>Employee Registration</h2>

                    <div class="grid">

                        <div>
                            <label for="employeeId">
                                Employee ID
                            </label>
                            <input id="employeeId">
                        </div>

                        <div>
                            <label for="employeeName">
                                Employee Name
                            </label>
                            <input id="employeeName">
                        </div>

                        <div>
                            <label for="department">
                                Department
                            </label>

                            <select id="department">
                                <option value="">Select</option>
                                <option value="HR">HR</option>
                                <option value="QA">QA</option>
                                <option value="DEV">Development</option>
                                <option value="FIN">Finance</option>
                            </select>
                        </div>

                        <div>
                            <label for="salary">
                                Monthly Salary
                            </label>
                            <input id="salary" type="number">
                        </div>

                        <div>
                            <label for="leave">
                                Leave Balance
                            </label>
                            <input id="leave" type="number">
                        </div>

                        <div>
                            <label for="active">
                                <input id="active"
                                    type="checkbox" checked>
                                Active Employee
                            </label>
                        </div>

                    </div>

                    <button id="registerButton">
                        Register Employee
                    </button>

                </section>

                <section>

                    <h2>Employee Account Operations</h2>

                    <label for="selectedEmployee">
                        Select Employee
                    </label>

                    <select id="selectedEmployee"></select>

                    <p>
                        Name:
                        <strong id="currentName"></strong>
                    </p>

                    <p>
                        Salary:
                        <strong id="currentSalary"></strong>
                    </p>

                    <p>
                        Leave:
                        <strong id="currentLeave"></strong>
                    </p>

                    <p>
                        Status:
                        <strong id="currentStatus"></strong>
                    </p>

                    <div class="grid">

                        <div>
                            <label for="increment">
                                Increment Percentage
                            </label>
                            <input id="increment" type="number">
                        </div>

                        <div>
                            <label for="requestedLeave">
                                Requested Leave
                            </label>
                            <input id="requestedLeave" type="number">
                        </div>

                    </div>

                    <button id="reviseButton">
                        Revise Salary
                    </button>

                    <button id="leaveButton">
                        Approve Leave
                    </button>

                    <button id="activateButton">
                        Activate Employee
                    </button>

                    <button id="deactivateButton">
                        Deactivate Employee
                    </button>

                    <button id="resetButton">
                        Reset Application
                    </button>

                    <p id="message" role="status"></p>

                </section>

                <section>

                    <h2>Employee Records</h2>

                    <table id="employeeTable">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Department</th>
                                <th>Salary</th>
                                <th>Leave</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody></tbody>

                    </table>

                </section>

                <section>

                    <h2>Transaction History</h2>

                    <table id="transactionTable">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Employee</th>
                                <th>Operation</th>
                                <th>Result</th>
                                <th>Message</th>
                            </tr>
                        </thead>

                        <tbody></tbody>

                    </table>

                </section>

            </main>

            <script>

                const original = ${JSON.stringify(initialEmployees)};

                let employees = original.map(
                    employee => ({ ...employee })
                );

                const transactions = [];

                const el = id =>
                    document.getElementById(id);


                function getSelectedEmployee() {

                    return employees.find(
                        employee =>
                            employee.id ===
                            el('selectedEmployee').value
                    );
                }


                function showMessage(message, success) {

                    el('message').textContent = message;

                    el('message').className =
                        success ? 'success' : 'error';
                }


                function renderRows(selector, rows) {

                    const tbody =
                        document.querySelector(selector);

                    tbody.replaceChildren();

                    for (const values of rows) {

                        const row =
                            document.createElement('tr');

                        for (const value of values) {

                            const cell =
                                document.createElement('td');

                            cell.textContent = value;

                            row.appendChild(cell);
                        }

                        tbody.appendChild(row);
                    }
                }


                function renderProfile() {

                    const employee = getSelectedEmployee();

                    el('currentName').textContent =
                        employee.name;

                    el('currentSalary').textContent =
                        employee.salary;

                    el('currentLeave').textContent =
                        employee.leave;

                    el('currentStatus').textContent =
                        employee.active
                            ? 'Active'
                            : 'Inactive';
                }


                function renderApplication() {

                    const dropdown = el('selectedEmployee');

                    const previous = dropdown.value;

                    dropdown.replaceChildren();

                    employees.forEach(employee => {

                        const option =
                            document.createElement('option');

                        option.value = employee.id;

                        option.textContent = employee.name;

                        dropdown.appendChild(option);
                    });

                    dropdown.value = employees.some(
                        employee => employee.id === previous
                    )
                        ? previous
                        : employees[0].id;

                    renderRows(

                        '#employeeTable tbody',

                        employees.map(employee => [
                            employee.id,
                            employee.name,
                            employee.department,
                            employee.salary,
                            employee.leave,
                            employee.active
                                ? 'Active'
                                : 'Inactive'
                        ])
                    );

                    renderRows(

                        '#transactionTable tbody',

                        transactions.map(transaction => [
                            transaction.id,
                            transaction.employeeId,
                            transaction.operation,
                            transaction.result,
                            transaction.message
                        ])
                    );

                    el('totalEmployees').textContent =
                        employees.length;

                    el('activeEmployees').textContent =
                        employees.filter(
                            employee => employee.active
                        ).length;

                    el('monthlyPayroll').textContent =
                        employees.reduce(
                            (sum, employee) =>
                                sum + employee.salary,
                            0
                        );

                    el('totalLeave').textContent =
                        employees.reduce(
                            (sum, employee) =>
                                sum + employee.leave,
                            0
                        );

                    const successful = transactions.filter(
                        transaction =>
                            transaction.result === 'Success'
                    ).length;

                    el('successCount').textContent =
                        successful;

                    el('rejectedCount').textContent =
                        transactions.length - successful;

                    renderProfile();
                }


                function recordTransaction(
                    employeeId,
                    operation,
                    success,
                    message
                ) {

                    transactions.push({

                        id: 'TX' +
                            String(transactions.length + 1)
                                .padStart(3, '0'),

                        employeeId,

                        operation,

                        result: success
                            ? 'Success'
                            : 'Rejected',

                        message
                    });

                    renderApplication();

                    showMessage(message, success);
                }


                function clearForm() {

                    [
                        'employeeId',
                        'employeeName',
                        'department',
                        'salary',
                        'leave'
                    ].forEach(id => {
                        el(id).value = '';
                    });

                    el('active').checked = true;
                }


                function registerEmployee() {

                    const id =
                        el('employeeId').value.trim();

                    const name =
                        el('employeeName').value.trim();

                    const department =
                        el('department').value;

                    const salaryText =
                        el('salary').value;

                    const leaveText =
                        el('leave').value;

                    const salary = Number(salaryText);

                    const leave = Number(leaveText);

                    if (employees.some(
                        employee => employee.id === id
                    )) {

                        return recordTransaction(
                            id,
                            'Registration',
                            false,
                            'Employee ID already exists'
                        );
                    }

                    if (
                        !id ||
                        !name ||
                        !['HR', 'QA', 'DEV', 'FIN']
                            .includes(department) ||
                        salaryText === '' ||
                        !Number.isFinite(salary) ||
                        salary <= 0 ||
                        leaveText === '' ||
                        !Number.isInteger(leave) ||
                        leave < 0
                    ) {

                        return recordTransaction(
                            id,
                            'Registration',
                            false,
                            'Invalid employee data'
                        );
                    }

                    employees.push({
                        id,
                        name,
                        department,
                        salary,
                        leave,
                        active: el('active').checked
                    });

                    clearForm();

                    recordTransaction(
                        id,
                        'Registration',
                        true,
                        'Employee registered successfully'
                    );
                }


                function reviseSalary() {

                    const employee = getSelectedEmployee();

                    const percentage =
                        Number(el('increment').value);

                    if (!employee.active) {

                        return recordTransaction(
                            employee.id,
                            'Salary Revision',
                            false,
                            'Employee is inactive'
                        );
                    }

                    if (
                        !Number.isFinite(percentage) ||
                        percentage <= 0 ||
                        percentage > 30
                    ) {

                        return recordTransaction(
                            employee.id,
                            'Salary Revision',
                            false,
                            'Invalid increment percentage'
                        );
                    }

                    employee.salary = Math.round(
                        employee.salary *
                        (1 + percentage / 100)
                    );

                    recordTransaction(
                        employee.id,
                        'Salary Revision',
                        true,
                        'Salary revised successfully'
                    );
                }


                function approveLeave() {

                    const employee = getSelectedEmployee();

                    const days =
                        Number(el('requestedLeave').value);

                    if (!employee.active) {

                        return recordTransaction(
                            employee.id,
                            'Leave Approval',
                            false,
                            'Employee is inactive'
                        );
                    }

                    if (
                        !Number.isInteger(days) ||
                        days <= 0
                    ) {

                        return recordTransaction(
                            employee.id,
                            'Leave Approval',
                            false,
                            'Invalid leave days'
                        );
                    }

                    if (days > employee.leave) {

                        return recordTransaction(
                            employee.id,
                            'Leave Approval',
                            false,
                            'Insufficient leave balance'
                        );
                    }

                    employee.leave -= days;

                    recordTransaction(
                        employee.id,
                        'Leave Approval',
                        true,
                        'Leave approved successfully'
                    );
                }


                function updateStatus(active) {

                    const employee = getSelectedEmployee();

                    if (employee.active === active) {

                        return recordTransaction(
                            employee.id,
                            'Status Update',
                            false,
                            'Employee already has this status'
                        );
                    }

                    employee.active = active;

                    recordTransaction(
                        employee.id,
                        'Status Update',
                        true,
                        active
                            ? 'Employee activated successfully'
                            : 'Employee deactivated successfully'
                    );
                }


                function resetApplication() {

                    employees = original.map(
                        employee => ({ ...employee })
                    );

                    transactions.length = 0;

                    clearForm();

                    el('increment').value = '';

                    el('requestedLeave').value = '';

                    el('selectedEmployee').value = 'EMP001';

                    renderApplication();

                    showMessage(
                        'Application reset successfully',
                        true
                    );
                }


                el('registerButton')
                    .addEventListener(
                        'click',
                        registerEmployee
                    );

                el('selectedEmployee')
                    .addEventListener(
                        'change',
                        renderProfile
                    );

                el('reviseButton')
                    .addEventListener(
                        'click',
                        reviseSalary
                    );

                el('leaveButton')
                    .addEventListener(
                        'click',
                        approveLeave
                    );

                el('activateButton')
                    .addEventListener('click', () => {

                        updateStatus(true);
                    });

                el('deactivateButton')
                    .addEventListener('click', () => {

                        updateStatus(false);
                    });

                el('resetButton')
                    .addEventListener(
                        'click',
                        resetApplication
                    );

                renderApplication();

            </script>

        </body>
        </html>
    `);
}


module.exports = {

    loadEmployeeApplication

};
