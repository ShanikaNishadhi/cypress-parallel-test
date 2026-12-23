it('getByText finds own text',()=>{cy.visit('/');cy.getByText('Add item').should('be.visible')})
it('getByText Save draft (split text) - expected to fail',()=>{cy.visit('/');cy.getByText('Save draft',{timeout:1000}).should('exist')})
it('contains Save draft',()=>{cy.visit('/');cy.contains('button','Save draft').should('exist')})
