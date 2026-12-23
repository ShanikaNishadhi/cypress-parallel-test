it('covers a.js only', () => {
  cy.visit('/a.html');
  cy.contains('hello from a').should('be.visible');
});
