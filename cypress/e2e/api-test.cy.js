describe('Test Flow', () => {
    it('Test Api', () => {
      cy.request('POST' , 'http://localhost:3000/api/todos' , {
        title : 'test',
        done : true
      }).then((res) => {
        expect(res.status).to.eq(201)
        expect(res.body).to.have.property('message').and.to.be.a('string')

      })
    //   cy.get('input[name=email]').type('test@example.com');
    //   cy.get('input[name=password]').type('secret123');
    //   cy.get('button[type=submit]').click();
    //   cy.url().should('include', '/dashboard');
    //   cy.contains('Welcome').should('be.visible');
    });
  });
  