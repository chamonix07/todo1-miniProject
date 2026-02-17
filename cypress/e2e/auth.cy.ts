/// <reference types="cypress" />
/// <reference path="../support/index.d.ts" />

describe('Authentication Flow', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    cy.clearLocalStorage();
  });

  describe('Login', () => {
    it('should login successfully with valid credentials', () => {
      cy.visit('/login');
      
      // Fill in login form
      cy.get('input[type="email"]').type('user1@example.com');
      cy.get('input[type="password"]').type('password1');
      
      // Submit form
      cy.get('button[type="submit"]').click();
      
      // Should redirect to dashboard
      cy.url().should('include', '/dashboard');
      
      // Should show user name in profile menu
      cy.contains('User One').should('be.visible');
    });

    it('should show error message with invalid credentials', () => {
      cy.visit('/login');
      
      cy.get('input[type="email"]').type('invalid@example.com');
      cy.get('input[type="password"]').type('wrongpassword');
      cy.get('button[type="submit"]').click();
      
      // Should show error message
      cy.contains(/email atau password salah/i).should('be.visible');
      
      // Should stay on login page
      cy.url().should('include', '/login');
    });

    it('should validate email format', () => {
      cy.visit('/login');
      
      cy.get('input[type="email"]').type('invalidemail');
      cy.get('input[type="password"]').type('password123');
      cy.get('button[type="submit"]').click();
      
      cy.contains(/format email tidak valid/i).should('be.visible');
    });

    it('should validate password length', () => {
      cy.visit('/login');
      
      cy.get('input[type="email"]').type('test@example.com');
      cy.get('input[type="password"]').type('123');
      cy.get('button[type="submit"]').click();
      
      cy.contains(/password minimal 8 karakter/i).should('be.visible');
    });
  });

  describe('Register', () => {
    it('should register new user successfully', () => {
      const timestamp = Date.now();
      const email = `testuser${timestamp}@example.com`;
      
      cy.visit('/register');
      
      cy.get('input[placeholder*="name"], input[placeholder*="Name"]').type('Test User');
      cy.get('input[type="email"]').type(email);
      cy.get('input[type="password"]').type('password123');
      cy.get('button[type="submit"]').click();
      
      // Should redirect to dashboard
      cy.url().should('include', '/dashboard');
      
      // Should show username
      cy.contains('Test User').should('be.visible');
    });

    it('should validate required fields', () => {
      cy.visit('/register');
      
      cy.get('button[type="submit"]').click();
      
      cy.contains(/harus diisi/i).should('be.visible');
    });
  });

  describe('Logout', () => {
    it('should logout successfully', () => {
      // Login first
      cy.login('user1@example.com', 'password1');
      
      // Click profile menu
      cy.get('[class*="profile-menu"]').click();
      
      // Click logout
      cy.contains('Logout').click();
      
      // Should show Sign In option (guest mode)
      cy.get('[class*="profile-menu"]').click();
      cy.contains('Sign In').should('be.visible');
    });
  });
});
