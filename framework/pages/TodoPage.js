class TodoPage {
    constructor(page) {
        this.page = page;
        this.newTodoInput = page.getByPlaceholder('What needs to be done?');
        this.todoItems = page.getByTestId('todo-item');
        this.todoCount = page.getByTestId('todo-count');
        this.clearCompletedBtn = page.getByRole('button', { name: 'Clear completed' });
    }

    async goto() {
        await this.page.goto('https://demo.playwright.dev/todomvc/');
    }

    async addTodo(title) {
        await this.newTodoInput.fill(title);
        await this.newTodoInput.press('Enter');
    }

    async toggleTodo(title) {
        const item = this.todoItems.filter({ hasText: title });
        await item.getByRole('checkbox').check();
    }

    async filterBy(tabName) {
        await this.page.getByRole('link', { name: tabName }).click();
    }

    async clearCompleted() {
        await this.clearCompletedBtn.click();
    }
}

module.exports = { TodoPage };