// ==========================================
// LESSON 29 - CUSTOM PLAYWRIGHT FIXTURES
// ==========================================

const base = require('@playwright/test');
const { EmployeeDirectoryPage } = require('../pages/employeeDirectoryPage');
const { directoryEmployees } = require('../data/directoryData');

const test = base.test.extend({
    // Fixture 1: Fresh copy of the baseline dataset for each test
    sampleEmployees: async ({}, use) => {
        const freshData = structuredClone(directoryEmployees);
        await use(freshData);
    },

    // Fixture 2: Ready-to-use EmployeeDirectoryPage already loaded with data
    directoryPage: async ({ page, sampleEmployees }, use) => {
        const dirPage = new EmployeeDirectoryPage(page);
        await dirPage.load(sampleEmployees);

        // Hand control to the test
        await use(dirPage);

        // Teardown runs automatically after each test completes
        console.log('Fixture teardown: directoryPage cleaned up');
    }
});

module.exports = { test, expect: base.expect };