// tests/pom-directory.spec.js

const { test, expect } = require('@playwright/test');
const { EmployeeDirectoryPage } = require('../framework/pages/employeeDirectoryPage');
const { directoryEmployees } = require('../framework/data/directoryData');

test.describe('POM - Employee Directory Suite', () => {
    let directoryPage;

    test.beforeEach(async ({ page }) => {
        directoryPage = new EmployeeDirectoryPage(page);
        await directoryPage.load(directoryEmployees);
    });

    test('POM_001 - Verify initial employee table load', async () => {
        const actual = await directoryPage.getDisplayedEmployees();

        expect(actual).toEqual(directoryEmployees);
        await expect(directoryPage.displayedCount).toHaveText('6');
        await expect(directoryPage.filteredPayroll).toHaveText('300000');
    });

    test('POM_002 - Filter active DEV employees', async () => {
        await directoryPage.filterBy({ status: 'Active', department: 'DEV' });

        const expected = directoryEmployees.filter(
            emp => emp.active && emp.department === 'DEV'
        );
        const expectedPayroll = expected.reduce((sum, emp) => sum + emp.salary, 0);

        const actual = await directoryPage.getDisplayedEmployees();
        expect(actual).toEqual(expected);
        await expect(directoryPage.displayedCount).toHaveText('2');
        await expect(directoryPage.filteredPayroll).toHaveText(String(expectedPayroll));
    });

    test('POM_003 - Search by partial name (case-insensitive)', async () => {
        await directoryPage.search('  sar ');

        const actual = await directoryPage.getDisplayedEmployees();
        expect(actual.map(emp => emp.id)).toEqual(['EMP002']);
        await expect(directoryPage.displayedCount).toHaveText('1');
        await expect(directoryPage.filteredPayroll).toHaveText('40000');
    });

    test('POM_004 - Reset restores full dataset after empty search', async () => {
        await directoryPage.search('ZZZ999');
        await expect(directoryPage.rows).toHaveCount(0);
        await expect(directoryPage.noResults).toBeVisible();

        await directoryPage.resetFilters();

        const actual = await directoryPage.getDisplayedEmployees();
        expect(actual).toEqual(directoryEmployees);
        await expect(directoryPage.noResults).toBeHidden();
        await expect(directoryPage.displayedCount).toHaveText('6');
    });
});