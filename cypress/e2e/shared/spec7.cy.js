// Every test empties the same list first, so specs disturb each other in parallel.
describe('shared data 7', () => {
  beforeEach(() => cy.request('DELETE', '/api/items'));
  for (let t = 1; t <= 6; t++) {
    it('list holds one item ' + t, () => {
      cy.visit('/');
      cy.get('#n').type('item');
      cy.contains('button', 'Add item').click();
      cy.get('li', {timeout: 2000}).should('have.length', 1);
    });
  }
});
