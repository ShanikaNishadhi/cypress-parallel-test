// Same tests as "shared", but each worker gets its own list.
const list = '?list=worker-' + Cypress.config('workerIndex');
describe('own list per worker 4', () => {
  beforeEach(() => cy.request('DELETE', '/api/items' + list));
  for (let t = 1; t <= 6; t++) {
    it('list holds one item ' + t, () => {
      cy.visit('/' + list);
      cy.get('#n').type('item');
      cy.contains('button', 'Add item').click();
      cy.get('li', {timeout: 2000}).should('have.length', 1);
    });
  }
});
