it('covers d.js only', () => {
  cy.visit('/d.html');
  cy.contains('hello from d').should('be.visible');
});
