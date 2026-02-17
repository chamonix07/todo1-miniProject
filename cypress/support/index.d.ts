/// <reference types="cypress" />

declare namespace Cypress {
  interface Chainable {
    /**
     * Custom command to login with predefined user
     * @example cy.login('user1@example.com', 'password1')
     */
    login(email: string, password: string): Chainable<void>;
    
    /**
     * Custom command to register new user
     * @example cy.register('John Doe', 'john@example.com', 'password123')
     */
    register(name: string, email: string, password: string): Chainable<void>;

    /**
     * Custom command to create a new todo
     * @example cy.createTodo('Buy groceries')
     */
    createTodo(title: string): Chainable<void>;

    /**
     * Custom command to delete all todos
     * @example cy.clearTodos()
     */
    clearTodos(): Chainable<void>;
  }
}
