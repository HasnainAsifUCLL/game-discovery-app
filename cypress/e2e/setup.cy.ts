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

  it('TC-85: "For myself" keeps every game and the limit PEGI 18', () => {
    cy.tid('setup-self').click();
    cy.tid('tab-discover').should('exist');
    cy.tid('tab-settings').click();
    cy.tid('max-pegi-18').scrollIntoView().should('have.attr', 'aria-checked', 'true');
  });

  it('TC-86: "For my child" sets the limit PEGI 7 and hides the games above it', () => {
    cy.tid('setup-child').click();
    cy.tid('tab-discover').should('exist');
    cy.contains('Database: online', { timeout: 15000 }).should('be.visible');
    cy.contains('Elden Ring').should('not.exist');
    cy.tid('tab-settings').click();
    cy.tid('max-pegi-7').scrollIntoView().should('have.attr', 'aria-checked', 'true');
  });

  it('TC-87: the question is asked once', () => {
    cy.tid('setup-self').click();
    cy.tid('tab-discover').should('exist');
    cy.reload();
    cy.tid('tab-discover').should('exist');
    cy.contains('Who are you finding games for?').should('not.exist');
  });
});
