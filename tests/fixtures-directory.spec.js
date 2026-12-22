// ==========================================
// LESSON 29 - FIXTURES & HOOKS IN ACTION
// ==========================================

const { test, expect } = require('../framework/fixtures/directoryFixture');

test.describe('Lesson 29 - Fixtures & Hooks Suite', () => {

    test.beforeAll(() => {
        console.log('HOOK [beforeAll]: Starting Lesson 29 suite');
    });

    test.beforeEach(({}, testInfo) => {
        console.log(`HOOK [beforeEach]: Starting "${testInfo.title}"`);
    });

    test.afterEach(({}, testInfo) => {
        console.log(`HOOK [afterEach]: Finished "${testInfo.title}" -> ${testInfo.status}`);
    });

    test.afterAll(() => {
        console.log('HOOK [afterAll]: Lesson 29 suite complete');
    });

    test('FIX_001 - Initial load via custom directoryPage fixture', async ({ directoryPage, sampleEmployees }) => {
        const actual = await directoryPage.getDisplayedEmployees();
        expect(actual).toEqual(sampleEmployees);
        await expect(directoryPage.displayedCount).toHaveText('6');
        await expect(directoryPage.filteredPayroll).toHaveText('300000');
    });

    test('FIX_002 - Mutating sampleEmployees does not leak to other tests', async ({ sampleEmployees }) => {
        sampleEmployees.push({
            id: 'EMP999',
            name: 'Temporary',
            department: 'QA',
            salary: 10000,
            active: true
        });
        expect(sampleEmployees.length).toBe(7);
    });

    test('FIX_003 - Next test still receives clean 6-record fixture', async ({ directoryPage, sampleEmployees }) => {
        expect(sampleEmployees.length).toBe(6);
        await directoryPage.filterBy({ status: 'Active', department: 'DEV' });

        const actual = await directoryPage.getDisplayedEmployees();
        expect(actual.map(e => e.id)).toEqual(['EMP001', 'EMP004']);
        await expect(directoryPage.filteredPayroll).toHaveText('110000');
    });

    test('FIX_004 - Search and reset using injected fixture', async ({ directoryPage }) => {
        await directoryPage.search('michael');
        await expect(directoryPage.displayedCount).toHaveText('1');

        await directoryPage.resetFilters();
        await expect(directoryPage.displayedCount).toHaveText('6');
    });
});