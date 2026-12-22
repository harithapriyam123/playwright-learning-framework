

// Import Playwright - Required only once
const { test, expect } = require('@playwright/test');


// TEST CASE 1 - Verify login page elements

test('LOGIN_001 - Verify login page elements', async ({ page }) => {

    await page.goto(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );

    await expect(
        page.getByText('Username', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText('Password', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText('Captcha', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText('Remember me', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText('Forgot password?', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Log In', exact: true })
    ).toBeVisible();

    console.log('Login page elements verified successfully');

});


// TEST CASE 2 - Verify username input

test('LOGIN_002 - Verify username input', async ({ page }) => {

    await page.goto(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );

    const username = page.getByLabel(
        'Username', { exact: true }
    );

    await expect(username).toBeVisible();

    await expect(username).toBeEditable();

    await username.fill('test@example.com');

    await expect(username).toHaveValue('test@example.com');

    await username.clear();

    await expect(username).toHaveValue('');

    console.log('Username input verified successfully');

});


// TEST CASE 3 - Verify password masking

test('LOGIN_003 - Verify password masking', async ({ page }) => {

    await page.goto(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );

    const password = page.getByLabel(
        'Password', { exact: true }
    );

    await expect(password).toBeVisible();

    await expect(password).toBeEditable();

    await password.fill('DummyTest123');

    await expect(password).toHaveValue('DummyTest123');

    await expect(password).toHaveAttribute('type', 'password');

    await password.clear();

    await expect(password).toHaveValue('');

    console.log('Password masking verified successfully');

});


// TEST CASE 4 - Verify password visibility

test('LOGIN_004 - Verify password visibility', async ({ page }) => {

    // Step 1: Open the application
    await page.goto(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );

    // Step 2: Identify password field
    const password = page.getByLabel(
        'Password', { exact: true }
    );

    // Step 3: Identify password eye icon
    const eyeIcon = page.locator('i').first();

    // Step 4: Enter password
    await password.fill('DummyTest123');

    // Step 5: Verify password is masked
    await expect(password).toHaveAttribute('type', 'password');

    // Step 6: Click the eye icon
    await eyeIcon.click();

    // Step 7: Verify password is visible
    await expect(password).toHaveAttribute('type', 'text');

    // Step 8: Click the eye icon again
    await eyeIcon.click();

    // Step 9: Verify password is masked again
    await expect(password).toHaveAttribute('type', 'password');

    // Step 10: Clear the password
    await password.clear();

    console.log('Password visibility verified successfully');

});


// TEST CASE 5 - Verify login with all fields empty

test('LOGIN_005 - Verify empty field validation', async ({ page }) => {

    // Step 1: Open the application
    await page.goto(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );

    // Step 2: Identify input fields
    const username = page.getByLabel('Username', { exact: true });

    const password = page.getByLabel('Password', { exact: true });

    const captcha = page.getByPlaceholder('Enter captcha');

    // Step 3: Clear all input fields
    await username.clear();

    await password.clear();

    await captcha.clear();

    // Step 4: Verify all fields are empty
    await expect(username).toHaveValue('');

    await expect(password).toHaveValue('');

    await expect(captcha).toHaveValue('');

    // Step 5: Click the Log In button
    await page.getByRole('button', {
        name: 'Log In',
        exact: true
    }).click();

    // Step 6: Verify validation message
    await expect(
        page.getByText('Password required', { exact: true })
    ).toBeVisible();

    // Step 7: Verify user remains on login page
    await expect(page).toHaveURL(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );

    console.log('Empty field validation verified successfully');

});


// TEST CASE 6 - Verify empty username validation

test('LOGIN_006 - Verify empty username validation', async ({ page }) => {

    // Allow time for manual CAPTCHA entry
    test.setTimeout(180000);

    // Step 1: Open the application
    await page.goto(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );

    // Step 2: Identify input fields
    const username = page.locator('#username');

    const password = page.getByLabel('Password', { exact: true });

    // Step 3: Leave username empty
    await username.clear();

    // Step 4: Enter dummy password
    await password.fill('DummyTest123');

    // Step 5: Pause for manual CAPTCHA entry
    await page.pause();

    // Step 6: Verify username is empty
    await expect(username).toHaveValue('');

    // Step 7: Click Log In
    await page.getByRole('button', {
        name: 'Log In',
        exact: true
    }).click();

    // Step 8: Identify validation message
    const usernameError = page.getByText(
        'Username is required', { exact: true }
    );

    // Step 9: Verify message exists in HTML
    await expect(usernameError).toBeAttached();

    // Step 10: Verify message is visible
    await expect(usernameError).toBeVisible();

    console.log('Username validation verified successfully');

});


// TEST CASE 7 - Verify empty password validation

test('LOGIN_007 - Verify empty password validation', async ({ page }) => {

    test.setTimeout(180000);

    // Step 1: Open the application
    await page.goto(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );

    // Step 2: Identify input fields
    const username = page.locator('#username');

    const password = page.getByLabel(
        'Password', { exact: true }
    );

    const captcha = page.getByPlaceholder('Enter captcha');

    // Step 3: Enter dummy username
    await username.fill('test@example.com');

    // Step 4: Clear password
    await password.clear();

    // Step 5: Pause for manual CAPTCHA entry
    await page.pause();

    // Step 6: Verify input conditions
    await expect(username).toHaveValue('test@example.com');

    await expect(password).toHaveValue('');

    await expect(captcha).not.toHaveValue('');

    // Step 7: Click Log In
    await page.getByRole('button', {
        name: 'Log In',
        exact: true
    }).click();

    // Step 8: Verify password validation message
    await expect(
        page.getByText('Password required', { exact: true })
    ).toBeVisible();

    // Step 9: Verify login page remains displayed
    await expect(page).toHaveURL(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );

    console.log('Empty password validation verified successfully');

});


// TEST CASE 8 - Verify empty CAPTCHA validation

test('LOGIN_008 - Verify empty CAPTCHA validation', async ({ page }) => {

    // Step 1: Open the application
    await page.goto(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );

    // Step 2: Identify input fields
    const username = page.locator('#username');

    const password = page.getByLabel(
        'Password', { exact: true }
    );

    const captcha = page.getByPlaceholder('Enter captcha');

    // Step 3: Enter dummy username and password
    await username.fill('test@example.com');

    await password.fill('DummyTest123');

    // Step 4: Keep CAPTCHA empty
    await captcha.clear();

    // Step 5: Verify input conditions
    await expect(username).toHaveValue('test@example.com');

    await expect(password).toHaveValue('DummyTest123');

    await expect(captcha).toHaveValue('');

    // Step 6: Click Log In
    await page.getByRole('button', {
        name: 'Log In',
        exact: true
    }).click();

    // Step 7: Identify the error banner
    const captchaError = page.getByText(
        'Please enter the captcha',
        { exact: true }
    );

    // Step 8: Verify error banner visibility
    await expect(captchaError).toBeVisible();

    // Step 9: Verify error message text
    await expect(captchaError).toHaveText(
        'Please enter the captcha'
    );

    // Step 10: Verify login page URL
    await expect(page).toHaveURL(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );

    console.log('Empty CAPTCHA validation verified successfully');

});


// TEST CASE 9 - Verify incorrect CAPTCHA validation
// Local training example

test('LOGIN_009 - Verify incorrect CAPTCHA validation', async ({ page }) => {

    // Step 1: Create a local practice login form
    await page.setContent(`
        <form id="loginForm">
            <label for="username">Username</label>
            <input id="username">

            <label for="password">Password</label>
            <input id="password" type="password">

            <label for="captcha">Captcha</label>
            <input id="captcha" placeholder="Enter captcha">

            <p>Practice challenge: DEMO12</p>

            <button type="submit">Log In</button>

            <p id="error" hidden>Invalid captcha</p>
        </form>

        <script>
            document.getElementById('loginForm')
                .addEventListener('submit', function(event) {

                    event.preventDefault();

                    const captcha = document.getElementById('captcha');

                    if (captcha.value !== 'DEMO12') {
                        document.getElementById('error').hidden = false;
                        captcha.value = '';
                    }
                });
        </script>
    `);

    // Step 2: Identify input fields
    const username = page.getByLabel('Username');
    const password = page.getByLabel('Password');
    const captcha = page.getByPlaceholder('Enter captcha');

    // Step 3: Enter dummy test data
    await username.fill('test@example.com');
    await password.fill('DummyTest123');
    await captcha.fill('AAAAAA');

    // Step 4: Submit the practice form
    await page.getByRole('button', {
        name: 'Log In'
    }).click();

    // Step 5: Verify the validation message
    await expect(
        page.getByText('Invalid captcha', { exact: true })
    ).toBeVisible();

    // Step 6: Verify CAPTCHA input is cleared
    await expect(captcha).toHaveValue('');

    // Step 7: Verify username is retained
    await expect(username).toHaveValue('test@example.com');

    // Step 8: Verify password is retained
    await expect(password).toHaveValue('DummyTest123');

    console.log('Incorrect CAPTCHA validation verified successfully');

});


// TEST CASE 10 - Verify dynamic refresh
// Local training example

test('LOGIN_010 - Verify refresh functionality', async ({ page }) => {

    // Step 1: Create a local practice page
    await page.setContent(`
        <div id="challenge">DEMO01</div>

        <button id="refresh">Refresh</button>

        <script>
            let counter = 1;

            document.getElementById('refresh')
                .addEventListener('click', function() {

                    counter++;

                    document.getElementById('challenge')
                        .textContent = 'DEMO0' + counter;
                });
        </script>
    `);

    // Step 2: Identify the dynamic element
    const challenge = page.locator('#challenge');

    // Step 3: Capture the initial value
    const beforeValue = await challenge.textContent();

    console.log('Before refresh:', beforeValue);

    // Step 4: Click the Refresh button
    await page.getByRole('button', {
        name: 'Refresh'
    }).click();

    // Step 5: Verify that the value changes
    await expect(challenge).not.toHaveText(beforeValue);

    // Step 6: Capture the updated value
    const afterValue = await challenge.textContent();

    console.log('After refresh:', afterValue);

    // Step 7: Compare both values
    expect(afterValue).not.toBe(beforeValue);

    // Step 10: Verify login page URL
    await expect(page).toHaveURL(
        'https://qaadminkeyloggers.pranathiss.com/kloggeradmin'
    );


    console.log('Refresh functionality verified successfully');

});


// TEST CASE 11 - Verify Remember me toggle
// Local training example

test('LOGIN_011 - Verify Remember me toggle', async ({ page }) => {

    // Step 1: Create a local practice form
    await page.setContent(`
        <label>
            <input type="checkbox" id="rememberMe">
            Remember me
        </label>
    `);

    // Step 2: Identify the checkbox
    const rememberMe = page.getByRole('checkbox', {
        name: 'Remember me'
    });

    // Step 3: Verify visibility
    await expect(rememberMe).toBeVisible();

    // Step 4: Verify default state
    await expect(rememberMe).not.toBeChecked();

    console.log('Default state:', await rememberMe.isChecked());

    // Step 5: Enable the checkbox
    await rememberMe.check();

    // Step 6: Verify enabled state
    await expect(rememberMe).toBeChecked();

    console.log('After enabling:', await rememberMe.isChecked());

    // Step 7: Disable the checkbox
    await rememberMe.uncheck();

    // Step 8: Verify disabled state
    await expect(rememberMe).not.toBeChecked();

    console.log('After disabling:', await rememberMe.isChecked());

    console.log('Remember me toggle verified successfully');

});


// TEST CASE 12 - Verify link navigation
// Local training example

test('LOGIN_012 - Verify link navigation', async ({ page }) => {

    // Step 1: Create a simulated home page
    await page.route('https://practice.test/home', async route => {

        await route.fulfill({
            contentType: 'text/html',
            body: `
                <h1>Home Page</h1>
                <a href="/help">Help & Support</a>
            `
        });

    });

    // Step 2: Create a simulated destination page
    await page.route('https://practice.test/help', async route => {

        await route.fulfill({
            contentType: 'text/html',
            body: `
                <h1>Help & Support</h1>
                <p>Welcome to the help page</p>
            `
        });

    });

    // Step 3: Open the home page
    await page.goto('https://practice.test/home');

    console.log('Initial URL:', page.url());

    // Step 4: Identify the link
    const helpLink = page.getByRole('link', {
        name: 'Help & Support',
        exact: true
    });

    // Step 5: Verify link visibility
    await expect(helpLink).toBeVisible();

    // Step 6: Verify link destination
    await expect(helpLink).toHaveAttribute('href', '/help');

    // Step 7: Click the link
    await helpLink.click();

    // Step 8: Verify destination URL
    await expect(page).toHaveURL(
        'https://practice.test/help'
    );

    console.log('Destination URL:', page.url());

    // Step 9: Verify destination heading
    await expect(
        page.getByRole('heading', {
            name: 'Help & Support',
            exact: true
        })
    ).toBeVisible();

    // Step 10: Navigate back
    await page.goBack();

    // Step 11: Verify original page URL
    await expect(page).toHaveURL(
        'https://practice.test/home'
    );

    console.log('Returned URL:', page.url());

    console.log('Link navigation verified successfully');

});
