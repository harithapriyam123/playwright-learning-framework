
// ==========================================
// COMMON ASSERTION UTILITIES
// ==========================================

const { expect } = require('@playwright/test');


// ==========================================
// VERIFY ELEMENT VISIBILITY
// ==========================================

async function verifyVisible(page, ...selectors) {

    for (const selector of selectors) {

        await expect(
            page.locator(selector)
        ).toBeVisible();
    }

    return selectors.length;
}


// ==========================================
// VERIFY INPUT VALUES
// ==========================================

async function verifyValues(page, ...fields) {

    for (const [selector, expected] of fields) {

        await expect(
            page.locator(selector)
        ).toHaveValue(String(expected));
    }

    return fields.length;
}


// ==========================================
// VERIFY TEXT
// ==========================================

async function verifyText(
    page,
    selector,
    expected,
    timeout = 5000
) {

    await expect(
        page.locator(selector)
    ).toHaveText(
        String(expected),
        { timeout }
    );
}


// ==========================================
// VERIFY MULTIPLE TEXT VALUES
// ==========================================

async function verifyTexts(page, ...fields) {

    for (const [selector, expected] of fields) {

        await verifyText(
            page,
            selector,
            expected
        );
    }

    return fields.length;
}


// ==========================================
// VERIFY OBJECT PROPERTIES
// ==========================================

function verifyProperties(actual, ...properties) {

    for (const [property, expected] of properties) {

        expect(
            Object.hasOwn(actual, property)
        ).toBe(true);

        expect(actual[property])
            .toEqual(expected);
    }

    return properties.length;
}


// ==========================================
// CALCULATE NUMERIC TOTAL
// ==========================================

function calculateTotal(...numbers) {

    if (!numbers.every(Number.isFinite)) {

        throw new TypeError(
            'All values must be finite numbers'
        );
    }

    return numbers.reduce(
        (sum, number) => sum + number,
        0
    );
}


// ==========================================
// SUMMARIZE BUSINESS STATE
// ==========================================

function summarizeEmployees(
    employees,
    transactions = []
) {

    const successful = transactions.filter(
        transaction =>
            transaction.result === 'Success'
    ).length;

    return {

        total: employees.length,

        active: employees.filter(
            employee => employee.active
        ).length,

        payroll: calculateTotal(
            ...employees.map(
                employee => employee.salary
            )
        ),

        leave: calculateTotal(
            ...employees.map(
                employee => employee.leave
            )
        ),

        successful,

        rejected:
            transactions.length - successful
    };
}


module.exports = {

    verifyVisible,

    verifyValues,

    verifyText,

    verifyTexts,

    verifyProperties,

    calculateTotal,

    summarizeEmployees

};
