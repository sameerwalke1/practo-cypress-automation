describe('Practo Hackathon API Suite (Mock Server)', () => {

  it('Fetch hospitals list', () => {
    cy.request('GET', 'https://f2053cec-0d8b-4b60-9e7b-9cadb3827edd.mock.pstmn.io/hospitals')
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('hospitals');
        expect(response.body.hospitals).to.be.an('array');
        expect(response.body.hospitals[0]).to.have.property('name');
      });
  });
 

  it('Get diagnostics cities', () => {
    cy.request('GET', 'https://f2053cec-0d8b-4b60-9e7b-9cadb3827edd.mock.pstmn.io/diagnostics/cities')
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('cities');
        expect(response.body.cities).to.include('Bangalore');
      });
  });


  it('Submit corporate wellness form with fixture data', () => {
  cy.fixture('corporateWellness').then((data) => {
    cy.request('POST', 'https://f2053cec-0d8b-4b60-9e7b-9cadb3827edd.mock.pstmn.io/corporate-wellness', data)
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('status', 'success');
      });
  });
});


  it('Validate session', () => {
    cy.request('GET', 'https://f2053cec-0d8b-4b60-9e7b-9cadb3827edd.mock.pstmn.io/session')
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('session_id', '123ABC');
        expect(response.body).to.have.property('user', 'Sameer');
      });
  });

});
