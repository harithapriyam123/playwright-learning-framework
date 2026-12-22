// ==========================================
// LESSON 38 - FILE UPLOADS & DOWNLOADS
// ==========================================

const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

test.describe('Lesson 38 - File Uploads & Downloads', () => {

    test('UP_001 - Upload a CSV file using setInputFiles()', async ({ page }) => {
        await page.setContent(`
            <h1>Employee Bulk Upload</h1>
            <input id="fileInput" type="file" />
            <p id="status">No file selected</p>
            <script>
                document.getElementById('fileInput').addEventListener('change', (e) => {
                    const file = e.target.files[0];
                    if (file) {
                        document.getElementById('status').textContent = 'Selected: ' + file.name;
                    }
                });
            </script>
        `);

        // Pass an in-memory file buffer directly (no need to create a temp file manually)
        await page.locator('#fileInput').setInputFiles({
            name: 'employees.csv',
            mimeType: 'text/csv',
            buffer: Buffer.from('id,name,department\nEMP001,Robert,DEV\nEMP002,Sarah,QA')
        });

        await expect(page.locator('#status')).toHaveText('Selected: employees.csv');
        console.log('UP_001 - PASSED');
    });

    test('DL_001 - Capture and verify a downloaded file', async ({ page }) => {
        await page.setContent(`
            <h1>Export Employee Report</h1>
            <a id="downloadLink" download="employee-report.txt" href="data:text/plain;charset=utf-8,EMP001%20-%20Robert%0AEMP002%20-%20Sarah">
                Download Report
            </a>
        `);

        // Start listening for the download event BEFORE clicking
        const [download] = await Promise.all([
            page.waitForEvent('download'),
            page.locator('#downloadLink').click()
        ]);

        // Verify suggested filename
        expect(download.suggestedFilename()).toBe('employee-report.txt');

        // Save to test-results/ and verify file content
        const savePath = path.join('test-results', download.suggestedFilename());
        await download.saveAs(savePath);

        const content = fs.readFileSync(savePath, 'utf-8');
        expect(content).toContain('EMP001 - Robert');
        expect(content).toContain('EMP002 - Sarah');
        console.log('DL_001 - PASSED (Saved to:', savePath + ')');
    });

});