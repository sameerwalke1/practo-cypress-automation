class CorporateWellnessPage {
  visit() {
    cy.visit('https://www.practo.com');
  }

  openCorporateWellness() {
    // Hover or click on "For Corporates" dropdown
    cy.contains('For Corporates', { timeout: 10000 })
      .scrollIntoView()
      .click({ force: true });

    // Select "Health & Wellness Plans" from dropdown
    cy.contains('Health & Wellness Plans', { timeout: 10000 })
      .scrollIntoView()
      .click({ force: true });
  }

  fillForm(name, email, phone, organization) {
  cy.get('#name').type(name, { force: true });
  cy.get('#organizationName').type(organization, { force: true });
  cy.get('#contactNumber').type(phone, { force: true });
  cy.get('#officialEmailId').type(email, { force: true });

  // Proper dropdown handling
  cy.get('#organizationSize').select('501-1000',{force : true});
  cy.get('#interestedIn').select('Taking a demo',{force : true});
}

  submitForm() {
    cy.get('.c-header-mobile > .form-container > .corporate-form > form > .u-text--bold').click();
  }

  openSurgeries(){
  cy.contains('Surgeries',{ timeout: 10000 })
  .click({ force: true });
}


surgFillForm(name, phone){
  // Using CSS attribute selector
 cy.get('[data-qa-id="ailment-selector-container"]')
  .scrollIntoView()
  .should('be.visible')
  .click({force:true})
 cy.get('.px-20px > :nth-child(2) > .pr-20px > :nth-child(1)')
  .click({force:true})
 cy.get('#Name-Gen-Lead-Form').type(name, { force: true })
 cy.get('#Phone-Gen-Lead-Form').type(phone, {force : true})
 cy.get('.generalLeadForm-module_submit-cta__7eVQe')
 .click({force:true})
 cy.get('.pt-40px').should('contain.text','FREE')
 
}

}
export default CorporateWellnessPage;
