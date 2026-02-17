// ***********************************************************
// This support file runs before every single spec file
// ***********************************************************

// Import commands
import './commands';

// Hide fetch/XHR requests from command log
const app = window.top;
if (app && !app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style');
  style.innerHTML = '.command-name-request, .command-name-xhr { display: none }';
  style.setAttribute('data-hide-command-log-request', '');
  app.document.head.appendChild(style);
}

// Preserve localStorage between tests
beforeEach(() => {
  cy.window().then((win) => {
    win.sessionStorage.clear();
  });
});
