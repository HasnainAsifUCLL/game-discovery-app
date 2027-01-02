function registerWithoutAnswer(): void {
  const email = `cypress.${Date.now()}.${Math.floor(Math.random() * 10000)}@gamediscovery.com`;
  cy.visit('/register');
  cy.tid('name-input').type('Cypress Tester');
  cy.tid('email-input').type(email);
  cy.tid('password-input').type('cypress1234', { log: false });
  cy.tid('register-button').click();
}

describe('First question: who are the games for', () => {
  beforeEach(() => {
    Cypress.env('showSetup', true);
    registerWithoutAnswer();
    cy.contains('Who are you finding games for?', { timeout: 15000 }).should('be.visible');
  });

  it('TC-83: "For myself" keeps every game and the limit PEGI 18', () => {
    cy.tid('setup-self').click();
    cy.tid('setup-start').click();
    cy.tid('tab-discover').should('exist');
    cy.openSettings();
    cy.tid('max-pegi-18').scrollIntoView().should('have.attr', 'aria-checked', 'true');
  });

  it('TC-84: "For my child" of 10 years sets the limit PEGI 7 and hides the games above it', () => {
    cy.tid('setup-child').click();
    cy.tid('age-value').should('contain', '10');
    cy.tid('setup-start').click();
    cy.tid('tab-discover').should('exist');
    cy.contains('Database: online', { timeout: 15000 }).should('be.visible');
    cy.contains('Elden Ring').should('not.exist');
    cy.openSettings();
    cy.tid('max-pegi-7').scrollIntoView().should('have.attr', 'aria-checked', 'true');
  });

  it('TC-88: the age of the child sets the limit', () => {
    cy.tid('setup-child').click();
    cy.tid('age-plus').click().click();
    cy.tid('age-value').should('contain', '12');
    cy.contains('Games above PEGI 12 are hidden.').should('be.visible');
    cy.tid('age-minus').click().click().click().click().click().click();
    cy.tid('age-value').should('contain', '6');
    cy.contains('Games above PEGI 3 are hidden.').should('be.visible');
    cy.tid('age-plus').click().click().click().click().click().click();
    cy.tid('setup-start').click();
    cy.openSettings();
    cy.tid('max-pegi-12').scrollIntoView().should('have.attr', 'aria-checked', 'true');
  });

  it('TC-85: the question is asked once', () => {
    cy.tid('setup-self').click();
    cy.tid('setup-start').click();
    cy.tid('tab-discover').should('exist');
    cy.reload();
    cy.tid('tab-discover').should('exist');
    cy.contains('Who are you finding games for?').should('not.exist');
  });
});

describe('Change who the games are for', () => {
  beforeEach(() => {
    cy.registerUser('Cypress Tester');
    cy.contains('Database: online', { timeout: 15000 }).should('be.visible');
  });

  it('TC-90: the button on Discover opens the question and the choice is shown on the button', () => {
    cy.tid('audience-chip').should('contain', 'For myself').click();
    cy.contains('Who are you finding games for?').should('be.visible');
    cy.tid('setup-self').should('have.attr', 'aria-checked', 'true');
    cy.tid('setup-child').click();
    cy.tid('setup-start').click();
    cy.tid('audience-chip').should('contain', 'For my child');
    cy.contains('Elden Ring').should('not.exist');
  });

  it('TC-90: the profile shows who the games are for and opens the question', () => {
    cy.tid('tab-profile').click();
    cy.contains('Discovering for me').should('be.visible');
    cy.tid('open-setup-button').click();
    cy.tid('setup-child').click();
    cy.tid('setup-start').click();
    cy.tid('tab-profile').click();
    cy.contains('Discovering for my child (10 years)').should('be.visible');
  });
});
