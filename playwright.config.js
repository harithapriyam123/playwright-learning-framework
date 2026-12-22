
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

    // Location of test files
    testDir: './tests',

    // Disable fully parallel execution
    fullyParallel: false,

    // Execute tests using one worker
    workers: 1,

    // Do not retry failed tests
    retries: 0,

    // Maximum test execution time
    timeout: 60000,

    // Assertion timeout
    expect: {
        timeout: 5000
    },

    // Configure terminal and HTML reports
    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    // Common browser settings
    use: {

        // Display the browser
        headless: false,

        // Slow down browser operations
        launchOptions: {
            slowMo: 1500
        },

        // Capture screenshot on failure
        screenshot: 'only-on-failure',

        // Record videos for failed tests
        video: 'retain-on-failure',

        // Retain traces for failed tests
        trace: 'retain-on-failure',

    },

    // Browser configuration
    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            },
        },
    ],

});
