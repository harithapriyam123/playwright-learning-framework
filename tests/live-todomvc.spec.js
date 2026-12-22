// ==========================================
// LIVE DEMO E2E - PLAYWRIGHT TODOMVC
// ==========================================

const { test, expect } = require('@playwright/test');
const { TodoPage } = require('../framework/pages/TodoPage');

test.describe('Live Demo - TodoMVC (POM)', () => {

    test('LIVE_001 - Add, complete, filter, and clear todos', async ({ page }) => {
        const todoPage = new TodoPage(page);

        // 1. Open live public demo site
        await todoPage.goto();

        // 2. Add 3 tasks
        await todoPage.addTodo('Push Playwright framework to GitHub');
        await todoPage.addTodo('Verify GitHub Actions green run');
        await todoPage.addTodo('Practice live demo POM test');

        await expect(todoPage.todoItems).toHaveCount(3);
        await expect(todoPage.todoCount).toContainText('3 items left');

        // 3. Complete the first task
        await todoPage.toggleTodo('Push Playwright framework to GitHub');
        await expect(todoPage.todoCount).toContainText('2 items left');

        // 4. Filter by Completed and Active
        await todoPage.filterBy('Completed');
        await expect(todoPage.todoItems).toHaveCount(1);
        await expect(todoPage.todoItems.first()).toContainText('Push Playwright framework to GitHub');

        await todoPage.filterBy('Active');
        await expect(todoPage.todoItems).toHaveCount(2);

        // 5. Clear completed tasks and verify final list
        await todoPage.filterBy('All');
        await todoPage.clearCompleted();
        await expect(todoPage.todoItems).toHaveCount(2);

        console.log('LIVE_001 - PASSED');
    });

});