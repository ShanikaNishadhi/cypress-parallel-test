// Every test uses its own item name, so specs can run at the same time.
describe('independent 6', () => {
  for (let t = 1; t <= 20; t++) {
    it('adds item ' + t, () => {
      const name = 's6-t' + t + '-' + Date.now();
      cy.visit('/');
      cy.get('#n').type(name);
      cy.contains('button', 'Add item').click();
      cy.contains('li', name).should('be.visible');
    });
  }
});
