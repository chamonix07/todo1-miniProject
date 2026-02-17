/// <reference types="cypress" />
/// <reference path="../support/index.d.ts" />

describe('Todo Management', () => {
  beforeEach(() => {
    // Login before each test
    cy.login('user1@example.com', 'password1');
  });

  describe('Fetching Todos', () => {
    it('should fetch and display todos from API', () => {
      cy.visit('/dashboard');
      
      // Wait for todos to load
      cy.get('[class*="task-item"]', { timeout: 10000 }).should('have.length.at.least', 1);
      
      // Should show todo statistics
      cy.contains(/belum selesai/i).should('be.visible');
      cy.contains(/selesai/i).should('be.visible');
    });

    it('should show loading state while fetching', () => {
      cy.intercept('GET', '**/todos*', (req) => {
        req.reply((res) => {
          res.delay = 1000; // Delay response
          res.send();
        });
      });
      
      cy.visit('/dashboard');
      cy.contains('Loading...').should('be.visible');
    });
  });

  describe('Adding Todos', () => {
    it('should add a new todo', () => {
      cy.visit('/dashboard');
      
      const todoTitle = `New Todo ${Date.now()}`;
      
      // Type todo title and press Enter
      cy.get('input[placeholder*="Tambah"]').type(`${todoTitle}{enter}`);
      
      // Should show success message
      cy.contains(/berhasil ditambahkan/i).should('be.visible');
      
      // Should display the new todo
      cy.contains(todoTitle).should('be.visible');
    });

    it('should add todo by clicking button', () => {
      cy.visit('/dashboard');
      
      const todoTitle = `Button Todo ${Date.now()}`;
      
      cy.get('input[placeholder*="Tambah"]').type(todoTitle);
      cy.contains('Tambah').click();
      
      cy.contains(todoTitle).should('be.visible');
    });

    it('should clear input after adding todo', () => {
      cy.visit('/dashboard');
      
      cy.get('input[placeholder*="Tambah"]').type('Test Todo{enter}');
      
      cy.get('input[placeholder*="Tambah"]').should('have.value', '');
    });

    it('should not add empty todo', () => {
      cy.visit('/dashboard');
      
      cy.get('input[placeholder*="Tambah"]').type('{enter}');
      
      cy.contains(/tidak boleh kosong/i).should('be.visible');
    });

    it('should validate minimum character length', () => {
      cy.visit('/dashboard');
      
      cy.get('input[placeholder*="Tambah"]').type('ab{enter}');
      
      cy.contains(/minimal 3 karakter/i).should('be.visible');
    });
  });

  describe('Toggling Todos', () => {
    it('should toggle todo completion status', () => {
      cy.visit('/dashboard');
      
      // Wait for todos to load
      cy.get('[class*="task-item"]').first().as('firstTodo');
      
      // Get initial checkbox state
      cy.get('@firstTodo').find('input[type="checkbox"]').then(($checkbox) => {
        const wasChecked = $checkbox.prop('checked');
        
        // Click checkbox
        cy.get('@firstTodo').find('input[type="checkbox"]').click({ force: true });
        
        // Verify state changed
        cy.get('@firstTodo').find('input[type="checkbox"]').should(
          wasChecked ? 'not.be.checked' : 'be.checked'
        );
        
        // Verify badge changed
        if (wasChecked) {
          cy.get('@firstTodo').contains('Created').should('be.visible');
        } else {
          cy.get('@firstTodo').contains('Done').should('be.visible');
        }
      });
    });

    it('should apply completed styling to done todos', () => {
      cy.visit('/dashboard');
      
      // Find an uncompleted todo
      cy.get('[class*="task-item"]').each(($todo) => {
        cy.wrap($todo).find('input[type="checkbox"]').then(($checkbox) => {
          if (!$checkbox.prop('checked')) {
            // Click to complete
            cy.wrap($todo).find('input[type="checkbox"]').click({ force: true });
            
            // Verify completed class
            cy.wrap($todo).find('[class*="task-title"]').should('have.class', 'completed');
            
            return false; // Break loop
          }
        });
      });
    });
  });

  describe('Deleting Todos', () => {
    beforeEach(() => {
      cy.visit('/dashboard');
      // Add a test todo to delete
      cy.createTodo(`Delete Test ${Date.now()}`);
    });

    it('should delete todo after confirmation', () => {
      // Find the last todo (the one we just created)
      cy.get('[class*="task-item"]').last().as('lastTodo');
      
      cy.get('@lastTodo').invoke('text').then((todoText) => {
        // Click delete button
        cy.get('@lastTodo').find('button[class*="danger"]').click();
        
        // Confirm deletion
        cy.contains('Ya').click();
        
        // Should show success message
        cy.contains(/berhasil dihapus/i).should('be.visible');
        
        // Todo should be removed
        cy.contains(todoText).should('not.exist');
      });
    });

    it('should cancel deletion', () => {
      cy.get('[class*="task-item"]').last().as('lastTodo');
      
      cy.get('@lastTodo').invoke('text').then((todoText) => {
        // Click delete button
        cy.get('@lastTodo').find('button[class*="danger"]').click();
        
        // Cancel deletion
        cy.contains('Tidak').click();
        
        // Todo should still exist
        cy.contains(todoText).should('be.visible');
      });
    });

    it('should show confirmation dialog before deleting', () => {
      cy.get('[class*="task-item"]').first().find('button[class*="danger"]').click();
      
      cy.contains(/hapus tugas ini/i).should('be.visible');
      cy.contains('Ya').should('be.visible');
      cy.contains('Tidak').should('be.visible');
    });
  });

  describe('Todo Statistics', () => {
    it('should display correct todo counts', () => {
      cy.visit('/dashboard');
      
      cy.get('[class*="task-item"]').then(($todos) => {
        const totalCount = $todos.length;
        let completedCount = 0;
        
        $todos.each((_, todo) => {
          if (Cypress.$(todo).find('input[type="checkbox"]').prop('checked')) {
            completedCount++;
          }
        });
        
        const incompleteCount = totalCount - completedCount;
        
        // Verify statistics
        cy.contains('Belum Selesai').parent().should('contain', incompleteCount);
        cy.contains('Selesai').parent().should('contain', `${completedCount} dari ${totalCount}`);
      });
    });
  });

  describe('Empty State', () => {
    it('should show empty state for new user', () => {
      // Register new user
      const timestamp = Date.now();
      cy.register(`User ${timestamp}`, `user${timestamp}@example.com`, 'password123');
      
      // Should show empty state
      cy.contains(/belum ada tugas/i).should('be.visible');
      cy.get('[class*="empty-icon"]').should('be.visible');
    });
  });
});
