// ==========================================
// LESSON 37 - MULTIPLE TABS, POPUPS & IFRAMES
// ==========================================

const { test, expect } = require('@playwright/test');

test.describe('Lesson 37 - Tabs & Iframes', () => {

    test('TAB_001 - Capture and verify a newly opened browser tab', async ({ page, context }) => {
        await page.setContent(`
            <h1>Main Employee Portal</h1>
            <button id="openHelp" type="button">Open Help Tab</button>
            <script>
                document.getElementById('openHelp').addEventListener('click', () => {
                    const popup = window.open('', '_blank');
                    popup.document.write('<h1 id="helpHeading">Employee Help Center</h1><p id="helpStatus">Online</p>');
                    popup.document.close();
                });
            </script>
        `);

        // Start listening for the new tab BEFORE clicking the button
        const [newTab] = await Promise.all([
            context.waitForEvent('page'),
            page.locator('#openHelp').click()
        ]);

        await newTab.waitForLoadState();

        await expect(newTab.locator('#helpHeading')).toHaveText('Employee Help Center');
        await expect(newTab.locator('#helpStatus')).toHaveText('Online');

        // Close the popup tab and confirm we are still on the main page
        await newTab.close();
        await expect(page.locator('h1')).toHaveText('Main Employee Portal');
        console.log('TAB_001 - PASSED');
    });

    test('IFR_001 - Interact with elements inside an iframe using frameLocator()', async ({ page }) => {
        await page.setContent(`
            <h1>Outer Portal Page</h1>
            <iframe
                id="profileFrame"
                title="Employee Profile"
                srcdoc="
                    <h2 id='empName'>Sarah</h2>
                    <button id='promoteBtn' type='button'>Promote</button>
                    <p id='role'>QA Engineer</p>
                    <script>
                        document.getElementById('promoteBtn').addEventListener('click', () => {
                            document.getElementById('role').textContent = 'Senior QA Engineer';
                        });
                    </script>
                "
            ></iframe>
        `);

        // Use frameLocator() to target elements inside the iframe
        const frame = page.frameLocator('#profileFrame');

        await expect(frame.locator('#empName')).toHaveText('Sarah');
        await expect(frame.locator('#role')).toHaveText('QA Engineer');

        await frame.locator('#promoteBtn').click();
        await expect(frame.locator('#role')).toHaveText('Senior QA Engineer');

        // Outer page element remains directly accessible via page.locator()
        await expect(page.locator('h1')).toHaveText('Outer Portal Page');
        console.log('IFR_001 - PASSED');
    });

});