it('covers c.js only', () => {
  cy.visit('/c.html');
  cy.contains('hello from c').should('be.visible');
});
