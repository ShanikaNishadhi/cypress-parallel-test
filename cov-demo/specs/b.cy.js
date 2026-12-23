it('covers b.js only', () => {
  cy.visit('/b.html');
  cy.contains('hello from b').should('be.visible');
});
