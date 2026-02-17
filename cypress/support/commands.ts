/// <reference types="cypress" />

// Login command
Cypress.Commands.add('login', (email: string, password: string) => {
  cy.visit('/login');
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password);
  cy.get('button[type="submit"]').click();
  cy.url().should('include', '/dashboard');
});

// Register command
Cypress.Commands.add('register', (name: string, email: string, password: string) => {
  cy.visit('/register');
  cy.get('input[placeholder*="name"], input[placeholder*="Name"]').type(name);
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password);
  cy.get('button[type="submit"]').click();
  cy.url().should('include', '/dashboard');
});

// Create todo command
Cypress.Commands.add('createTodo', (title: string) => {
  cy.get('input[placeholder*="Tambah"]').type(`${title}{enter}`);
  cy.contains(title).should('be.visible');
});

// Clear todos command
Cypress.Commands.add('clearTodos', () => {
  cy.get('[class*="task-item"]').each(($el) => {
    cy.wrap($el).find('button[class*="danger"]').click();
    cy.contains('Ya').click();
  });
});

export {};
