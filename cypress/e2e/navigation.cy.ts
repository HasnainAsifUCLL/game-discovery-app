import { TEST_EMAIL, TEST_PASSWORD } from '../support/constants';

describe('Navigation', () => {
  it('TC-26: every tab loads its content', () => {
    cy.login(TEST_EMAIL, TEST_PASSWORD);
    cy.visit('/');
    cy.contains('Find something fun.').should('be.visible');
    cy.tid('tab-my-games').click();
    cy.contains('Games for every mood.').should('be.visible');
    cy.tid('tab-profile').click();
    cy.tid('stat-liked').should('be.visible');
    cy.openSettings();
    cy.contains('Appearance').scrollIntoView().should('be.visible');
    cy.tid('tab-discover').click();
    cy.contains('Find something fun.').should('be.visible');
  });
});
