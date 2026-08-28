class DiagnosticsPage {
  visit() {
    cy.visit('https://www.practo.com');
    cy.contains('Lab Tests').click({force: true});
  }

  getTopCities() {
    return cy.get('.u-br-rule.u-marginb--std-half.u-pointer.u-padb--dbl.o-flex.o-flex__justify--between');
  }
}

export default DiagnosticsPage;
