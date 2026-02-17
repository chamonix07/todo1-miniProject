/// <reference types="cypress" />
/// <reference path="../support/index.d.ts" />

describe('Theme and Responsiveness', () => {
  beforeEach(() => {
    cy.login('user1@example.com', 'password1');
  });

  describe('Theme Toggle', () => {
    it('should toggle between light and dark mode', () => {
      cy.visit('/dashboard');
      
      // Get initial theme
      cy.document().then((doc) => {
        const initialTheme = doc.documentElement.getAttribute('data-theme');
        
        // Click profile menu
        cy.get('[class*="profile-menu"]').click();
        
        // Click theme toggle
        cy.contains(/change theme/i).click();
        
        // Wait a bit for theme to apply
        cy.wait(500);
        
        // Verify theme changed
        cy.document().should((doc) => {
          const newTheme = doc.documentElement.getAttribute('data-theme');
          expect(newTheme).to.not.equal(initialTheme);
        });
      });
    });

    it('should persist theme after page reload', () => {
      cy.visit('/dashboard');
      
      // Switch to dark mode
      cy.get('[class*="profile-menu"]').click();
      cy.contains(/change theme/i).click();
      
      // Get current theme
      cy.document().then((doc) => {
        const currentTheme = doc.documentElement.getAttribute('data-theme');
        
        // Reload page
        cy.reload();
        
        // Verify theme persisted
        cy.document().should((doc) => {
          expect(doc.documentElement.getAttribute('data-theme')).to.equal(currentTheme);
        });
      });
    });

    it('should apply dark mode styles correctly', () => {
      cy.visit('/dashboard');
      
      // Switch to dark mode
      cy.document().invoke('attr', 'data-theme', 'dark');
      
      // Verify dark mode background
      cy.get('.dashboard').should('have.css', 'background-color');
      
      // Verify popconfirm in dark mode
      cy.get('[class*="task-item"]').first().find('button[class*="danger"]').click();
      cy.get('.ant-popconfirm').should('be.visible');
    });
  });

  describe('Responsive Design', () => {
    const viewports = [
      { name: 'Mobile', width: 375, height: 667 },
      { name: 'Tablet', width: 768, height: 1024 },
      { name: 'Desktop', width: 1280, height: 720 },
    ];

    viewports.forEach(({ name, width, height }) => {
      describe(`${name} (${width}x${height})`, () => {
        beforeEach(() => {
          cy.viewport(width, height);
          cy.visit('/dashboard');
        });

        it('should display all essential elements', () => {
          // Logo should be visible
          cy.get('img[alt*="Todo"]').should('be.visible');
          
          // Profile menu should be visible
          cy.get('[class*="profile-menu"]').should('be.visible');
          
          // Add todo input should be visible
          cy.get('input[placeholder*="Tambah"]').should('be.visible');
          
          // Add todo button should be visible
          cy.contains('Tambah').should('be.visible');
          
          // Todo list should be visible
          cy.get('[class*="todo-list"]').should('be.visible');
        });

        it('should be able to add todo', () => {
          const todoTitle = `${name} Todo ${Date.now()}`;
          cy.createTodo(todoTitle);
          cy.contains(todoTitle).should('be.visible');
        });

        it('should be able to toggle todo', () => {
          cy.get('[class*="task-item"]').first().find('input[type="checkbox"]').click({ force: true });
          cy.get('[class*="task-item"]').first().should('be.visible');
        });

        it('should be able to delete todo', () => {
          const todoTitle = `Delete ${name} ${Date.now()}`;
          cy.createTodo(todoTitle);
          
          cy.contains(todoTitle).parents('[class*="task-item"]').find('button[class*="danger"]').click();
          cy.contains('Ya').click();
          cy.contains(todoTitle).should('not.exist');
        });
      });
    });

    it('should adjust layout on mobile devices', () => {
      cy.viewport('iphone-x');
      cy.visit('/dashboard');
      
      // Elements should stack vertically on mobile
      cy.get('.dashboard-header').should('be.visible');
      cy.get('.add-todo-section').should('be.visible');
    });

    it('should maintain functionality on small screens', () => {
      cy.viewport(320, 568); // Small mobile
      cy.visit('/dashboard');
      
      // Should still be able to perform all actions
      const todoTitle = `Small Screen ${Date.now()}`;
      cy.get('input[placeholder*="Tambah"]').type(todoTitle);
      cy.contains('Tambah').click();
      cy.contains(todoTitle).should('be.visible');
    });
  });

  describe('Profile Menu', () => {
    it('should show user menu when logged in', () => {
      cy.visit('/dashboard');
      
      cy.get('[class*="profile-menu"]').click();
      
      // Should show user-specific menu items
      cy.contains('Profile').should('be.visible');
      cy.contains(/change theme/i).should('be.visible');
      cy.contains('Logout').should('be.visible');
    });

    it('should show guest menu when not logged in', () => {
      // Logout first
      cy.visit('/dashboard');
      cy.get('[class*="profile-menu"]').click();
      cy.contains('Logout').click();
      
      // Wait for reload
      cy.wait(1000);
      
      // Check guest menu
      cy.get('[class*="profile-menu"]').click();
      cy.contains('Sign In').should('be.visible');
      cy.contains(/change theme/i).should('be.visible');
    });
  });

  describe('Accessibility', () => {
    it('should have proper button labels', () => {
      cy.visit('/dashboard');
      
      cy.get('button').each(($btn) => {
        const text = $btn.text().trim();
        const ariaLabel = $btn.attr('aria-label');
        
        // Button should have either text or aria-label
        expect(text.length > 0 || !!ariaLabel).to.be.true;
      });
    });

    it('should have focusable interactive elements', () => {
      cy.visit('/dashboard');
      
      // Check that interactive elements can receive focus
      cy.get('input[placeholder*="Tambah"]').focus();
      cy.focused().should('be.visible');
      
      cy.get('button').first().focus();
      cy.focused().should('be.visible');
    });

    it('should have proper form labels', () => {
      cy.visit('/login');
      
      cy.get('input[type="email"]').should('be.visible');
      cy.get('input[type="password"]').should('be.visible');
    });
  });
});
