
/// <reference types = "cypress" />
/// <reference types = "cypress-xpath" />
/// <reference types="@cypress/grep" />


// Hospital commands
Cypress.Commands.add('searchHospitals', (query) => {
  cy.visit('https://www.practo.com/bangalore/hospitals');
  cy.get("input[placeholder='Search doctors, clinics, hospitals, etc.']").type(query + '{enter}');
  
  cy.contains('5+ Years of experience', { timeout: 10000 })
      .scrollIntoView()
      .click({ force: true });

    // Apply Availability filter → Available Today
  cy.contains('Available Today', { timeout: 10000 }).click();
});


// Diagnostics commands
Cypress.Commands.add('getDiagnosticsCities', () => {
  cy.visit('https://www.practo.com/diagnostics');
  return cy.get('.city-list li');
});

