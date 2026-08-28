import HospitalPage from '../../Page_Object_Model/HospitalPage';
import DiagnosticsPage from '../../Page_Object_Model/DiagnosticsPage';
import CorporateWellnessPage from '../../Page_Object_Model/CorporateWellnessPage';


describe('Practo Hackathon Suite',  { tags: ['regression'] },() => {

  const hospitalPage = new HospitalPage();
  const diagnosticsPage = new DiagnosticsPage();
  const wellnessPage = new CorporateWellnessPage();

  // Hooks
  before(() => {
    cy.log('Run once before all tests');
  });

  beforeEach(() => {
    cy.log('Run before each test');
    cy.clearCookies();
  });

  afterEach(() => {
    cy.log('Run after each test');
    
  });

  after(() => {
    cy.log('Run once after all tests');
  });


  it('Smoke Test', {tags : ['smoke']}, ()=>
  {

    cy.visit('https://www.practo.com')
    cy.get('.nav-login-mobile.btn-border.nav-interact')
     .should('have.text', 'Sign In')
     .then(($el) => {
      cy.log('Button text is: ' + $el.text());

    });
  })

  
 // Hospital Search
  it('Find hospitals in Bangalore with required criteria',{ tags: ['hospital', 'search', 'filters'] }, () => {
    hospitalPage.visit();
    hospitalPage.searchHospitals('Eye Hospitals');
    hospitalPage.applyFilters();
  });



 // Diagnostics Cities
  it('Extract top cities list from Diagnostics page', { tags: ['diagnostics', 'cities', 'list'] }, () => {
    diagnosticsPage.visit();
    diagnosticsPage.getTopCities().each(($el) => {
      expect($el.text()).to.not.be.empty;
      cy.log('City: ' + $el.text());
    });
  });

 

  // Corporate Wellness Form Validation and PopUp
it('Fill Valid details, Dropdowns ', { tags: ['wellness', 'form', 'popup'] }, () => {
  cy.fixture('corporateWellness').then((data) => {
    wellnessPage.visit();
    wellnessPage.openCorporateWellness();
    wellnessPage.fillForm(data.name, data.email, data.phone, data.organization);
    wellnessPage.submitForm();

    // wellnessPage.capturePopup();
  });
});


it("Fill details in surgery page and popup", ()=>{
    cy.fixture('surgery').then((data)=>{
    wellnessPage.visit();
    wellnessPage.openSurgeries();
    wellnessPage.surgFillForm(data.name, data.phone);
})
  })
 


  // Checkbox
  it('Handle checkbox', { tags: ['signup', 'checkbox', 'form'] }, () => {
    cy.visit('https://www.practo.com/signup');
    cy.get('.mousePointerSignup').click();
    cy.get('[name="name"]').type('Sameer');
    cy.get('[name="mobile"]').type('7667846284');
    cy.get('[name="password"]').type('samererge');
    cy.get('.mousePointerSignup').click();
  });



  // Navigation 
  it('Navigation Commands',{ tags: ['navigation', 'actions'] }, () => {
    cy.visit('https://www.practo.com');
    cy.contains('Find Doctors').click({force : true});
    cy.wait(2000);
    cy.go('back');
    cy.wait(2000);
    cy.go('forward');
  });



  //  Multiple Tabs/Windows
  it('Handle multiple tabs/windows',{ tags: ['tabs', 'windows', 'navigation'] }, () => {

    cy.visit('https://www.practo.com');

    cy.contains('About')
      .invoke('removeAttr', 'target')
      .click();

    // Assert URL contains practo.com
    cy.url().should('include', 'practo.com');

  });



  // Cookies
  it('Handle cookies', { tags: ['cookies', 'session'] }, () => {
    cy.setCookie('session_id', '123ABC');
    cy.getCookie('session_id').should('have.property', 'value', '123ABC');
    cy.clearCookie('session_id');
  });



  // Screenshots & Videos
  it('Take screenshot and video', { tags: ['screenshot', 'video', 'reporting'] }, () => {
    cy.visit('https://www.practo.com');
    cy.screenshot('homepage');
    // videos auto-recorded by Cypress when run via CLI
  });



});
