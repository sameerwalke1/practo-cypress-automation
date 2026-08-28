class HospitalPage {
  visit() {
    cy.visit('https://www.practo.com/bangalore/hospitals');
  }

  searchHospitals(query) {
    // Updated selector for the search bar
    cy.get("input[placeholder='Search doctors, clinics, hospitals, etc.']", { timeout: 10000 })
      .should('be.visible')
      .clear()
      .type(query + '{enter}');
      
      cy.wait(3000);
  }
  
  applyFilters(experience = '5+ Years of experience', availability = true) {
  // Apply Experience filter

  cy.contains('Experience', { timeout: 10000 })
    .scrollIntoView()
    .click({ force: true });

  cy.contains(experience, { timeout: 10000 })
    .scrollIntoView()
    .click({ force: true });

  // Apply Availability filter if requested
  if (availability) {
    cy.contains('Available Today', { timeout: 10000 })
      .scrollIntoView()
      .click({ force: true });
  }
}
}

export default HospitalPage;
