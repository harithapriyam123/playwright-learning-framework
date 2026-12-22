// ==========================================
// LESSON 30 - TYPESCRIPT BASICS FOR PLAYWRIGHT
// ==========================================

import { test, expect, type Page, type Locator } from '@playwright/test';
import {
    typedEmployees,
    type Employee,
    type FilterOptions
} from '../framework/data/employee.types';

class TypedDirectoryPage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly statusFilter: Locator;
    readonly departmentFilter: Locator;
    readonly rows: Locator;
    readonly displayedCount: Locator;
    readonly filteredPayroll: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.locator('#searchInput');
        this.statusFilter = page.locator('#statusFilter');
        this.departmentFilter = page.locator('#departmentFilter');
        this.rows = page.locator('#employeeTable tbody tr');
        this.displayedCount = page.locator('#displayedCount');
        this.filteredPayroll = page.locator('#filteredPayroll');
    }

    async load(employees: Employee[]): Promise<void> {
        await this.page.setContent(`
            <!DOCTYPE html>
            <html>
            <head><title>Typed Directory</title></head>
            <body>
                <input id="searchInput" placeholder="Search" />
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
                <span id="displayedCount">0</span>
                <span id="filteredPayroll">0</span>
                <table id="employeeTable">
                    <tbody id="employeeRows"></tbody>
                </table>
                <script>
                    const employees = ${JSON.stringify(employees)};
                    const searchInput = document.getElementById('searchInput');
                    const statusFilter = document.getElementById('statusFilter');
                    const departmentFilter = document.getElementById('departmentFilter');

                    function render() {
                        const q = searchInput.value.trim().toLowerCase();
                        const filtered = employees.filter(e => {
                            const statusOk =
                                statusFilter.value === 'All' ||
                                (statusFilter.value === 'Active' && e.active) ||
                                (statusFilter.value === 'Inactive' && !e.active);
                            const deptOk =
                                departmentFilter.value === 'All' ||
                                e.department === departmentFilter.value;
                            const searchOk =
                                !q ||
                                e.id.toLowerCase().includes(q) ||
                                e.name.toLowerCase().includes(q);
                            return statusOk && deptOk && searchOk;
                        });

                        const tbody = document.getElementById('employeeRows');
                        tbody.replaceChildren();
                        let payroll = 0;

                        for (const emp of filtered) {
                            const tr = document.createElement('tr');
                            [emp.id, emp.name, emp.department, emp.salary, emp.active ? 'Active' : 'Inactive']
                                .forEach(v => {
                                    const td = document.createElement('td');
                                    td.textContent = String(v);
                                    tr.appendChild(td);
                                });
                            tbody.appendChild(tr);
                            payroll += emp.salary;
                        }

                        document.getElementById('displayedCount').textContent = String(filtered.length);
                        document.getElementById('filteredPayroll').textContent = String(payroll);
                    }

                    searchInput.addEventListener('input', render);
                    statusFilter.addEventListener('change', render);
                    departmentFilter.addEventListener('change', render);
                    render();
                </script>
            </body>
            </html>
        `);
    }

    async filterBy({ status = 'All', department = 'All' }: FilterOptions = {}): Promise<void> {
        await this.statusFilter.selectOption(status);
        await this.departmentFilter.selectOption(department);
    }

    async getDisplayedEmployees(): Promise<Employee[]> {
        const rawRows = await this.rows.evaluateAll(elements =>
            elements.map(row => Array.from(row.querySelectorAll('td'), td => td.textContent?.trim() ?? ''))
        );

        return rawRows.map(([id, name, department, salary, status]): Employee => ({
            id,
            name,
            department: department as Employee['department'],
            salary: Number(salary),
            active: status === 'Active'
        }));
    }
}

test.describe('Lesson 30 - TypeScript Playwright Suite', () => {
    test('TS_001 - Load and verify typed employee list', async ({ page }) => {
        const dirPage = new TypedDirectoryPage(page);
        await dirPage.load(typedEmployees);

        const actual: Employee[] = await dirPage.getDisplayedEmployees();
        expect(actual).toEqual(typedEmployees);
        await expect(dirPage.displayedCount).toHaveText('6');
        await expect(dirPage.filteredPayroll).toHaveText('300000');
    });

    test('TS_002 - Filter using typed FilterOptions', async ({ page }) => {
        const dirPage = new TypedDirectoryPage(page);
        await dirPage.load(typedEmployees);

        await dirPage.filterBy({ status: 'Active', department: 'DEV' });

        const actual = await dirPage.getDisplayedEmployees();
        expect(actual.map(emp => emp.id)).toEqual(['EMP001', 'EMP004']);
        await expect(dirPage.filteredPayroll).toHaveText('110000');
    });

    test('TS_003 - Case-insensitive typed search', async ({ page }) => {
        const dirPage = new TypedDirectoryPage(page);
        await dirPage.load(typedEmployees);

        await dirPage.searchInput.fill('sarah');
        const actual = await dirPage.getDisplayedEmployees();
        expect(actual).toHaveLength(1);
        expect(actual[0].department).toBe('QA');
    });
});