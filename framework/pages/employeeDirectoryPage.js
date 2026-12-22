// framework/pages/employeeDirectoryPage.js

class EmployeeDirectoryPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.searchInput = page.locator('#searchInput');
        this.statusFilter = page.locator('#statusFilter');
        this.departmentFilter = page.locator('#departmentFilter');
        this.resetButton = page.locator('#resetFilters');
        this.rows = page.locator('#employeeTable tbody tr');
        this.displayedCount = page.locator('#displayedCount');
        this.filteredPayroll = page.locator('#filteredPayroll');
        this.noResults = page.locator('#noResults');
    }

    async load(employees) {
        await this.page.setContent(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Employee Directory POM</title>
                <style>
                    body { font-family: Arial, sans-serif; background: #f1f5f9; padding: 30px; }
                    .container { max-width: 1000px; margin: auto; background: white; padding: 28px; border-radius: 10px; box-shadow: 0 4px 12px #ddd; }
                    .controls { display: flex; gap: 12px; margin: 20px 0; flex-wrap: wrap; }
                    input, select, button { padding: 10px; border: 1px solid #cbd5e1; border-radius: 5px; }
                    button { background: #2563eb; color: white; border: none; cursor: pointer; }
                    .dashboard { display: flex; gap: 16px; margin-bottom: 18px; }
                    .metric { flex: 1; background: #eff6ff; padding: 14px; border-radius: 8px; }
                    .metric strong { display: block; font-size: 22px; color: #1e40af; }
                    table { width: 100%; border-collapse: collapse; }
                    th { background: #2563eb; color: white; text-align: left; padding: 12px; }
                    td { padding: 12px; border-bottom: 1px solid #ddd; }
                    #noResults { text-align: center; color: #b91c1c; font-weight: bold; padding: 18px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>Employee Directory</h1>
                    <div class="controls">
                        <input id="searchInput" placeholder="Search by ID or name" />
                        <select id="statusFilter">
                            <option value="All">All</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                        <select id="departmentFilter">
                            <option value="All">All</option>
                            <option value="DEV">DEV</option>
                            <option value="QA">QA</option>
                            <option value="HR">HR</option>
                            <option value="FIN">FIN</option>
                        </select>
                        <button id="resetFilters" type="button">Reset</button>
                    </div>

                    <div class="dashboard">
                        <div class="metric">Displayed Employees <strong id="displayedCount">0</strong></div>
                        <div class="metric">Filtered Payroll <strong id="filteredPayroll">0</strong></div>
                    </div>

                    <table id="employeeTable">
                        <thead>
                            <tr><th>ID</th><th>Name</th><th>Department</th><th>Salary</th><th>Status</th></tr>
                        </thead>
                        <tbody id="employeeRows"></tbody>
                    </table>
                    <p id="noResults" hidden>No employees found</p>
                </div>

                <script>
                    const employees = ${JSON.stringify(employees)};
                    const searchInput = document.getElementById('searchInput');
                    const statusFilter = document.getElementById('statusFilter');
                    const departmentFilter = document.getElementById('departmentFilter');

                    function render() {
                        const query = searchInput.value.trim().toLowerCase();
                        const filtered = employees.filter(emp => {
                            const statusOk =
                                statusFilter.value === 'All' ||
                                (statusFilter.value === 'Active' && emp.active) ||
                                (statusFilter.value === 'Inactive' && !emp.active);

                            const deptOk =
                                departmentFilter.value === 'All' ||
                                emp.department === departmentFilter.value;

                            const searchOk =
                                !query ||
                                emp.id.toLowerCase().includes(query) ||
                                emp.name.toLowerCase().includes(query);

                            return statusOk && deptOk && searchOk;
                        });

                        const tbody = document.getElementById('employeeRows');
                        tbody.replaceChildren();

                        let payroll = 0;
                        for (const emp of filtered) {
                            const row = document.createElement('tr');
                            [emp.id, emp.name, emp.department, emp.salary, emp.active ? 'Active' : 'Inactive']
                                .forEach(val => {
                                    const td = document.createElement('td');
                                    td.textContent = String(val);
                                    row.appendChild(td);
                                });
                            tbody.appendChild(row);
                            payroll += emp.salary;
                        }

                        document.getElementById('displayedCount').textContent = filtered.length;
                        document.getElementById('filteredPayroll').textContent = payroll;
                        document.getElementById('noResults').hidden = filtered.length !== 0;
                    }

                    searchInput.addEventListener('input', render);
                    statusFilter.addEventListener('change', render);
                    departmentFilter.addEventListener('change', render);
                    document.getElementById('resetFilters').addEventListener('click', () => {
                        searchInput.value = '';
                        statusFilter.value = 'All';
                        departmentFilter.value = 'All';
                        render();
                    });

                    render();
                </script>
            </body>
            </html>
        `);
    }

    // Actions
    async search(query) {
        await this.searchInput.fill(query);
    }

    async filterBy({ status = 'All', department = 'All' } = {}) {
        await this.statusFilter.selectOption(status);
        await this.departmentFilter.selectOption(department);
    }

    async resetFilters() {
        await this.resetButton.click();
    }

    // Data extraction
    async getDisplayedEmployees() {
        const tableData = await this.rows.evaluateAll(elements =>
            elements.map(row => Array.from(row.querySelectorAll('td'), td => td.textContent.trim()))
        );

        return tableData.map(([id, name, department, salary, status]) => ({
            id,
            name,
            department,
            salary: Number(salary),
            active: status === 'Active'
        }));
    }
}

module.exports = { EmployeeDirectoryPage };