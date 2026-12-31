import { INK_DARK, INK_LIGHT, TEST_EMAIL, TEST_PASSWORD } from '../support/constants';

function systemInk(): Cypress.Chainable<string> {
  return cy.window().then((win): string => (win.matchMedia('(prefers-color-scheme: dark)').matches ? INK_DARK : INK_LIGHT));
}

describe('Settings and profile', () => {
  it('TC-16: shows the email and the name of the user', () => {
    cy.login(TEST_EMAIL, TEST_PASSWORD);
    cy.visit('/');
    cy.tid('tab-settings').click();
    cy.contains(TEST_EMAIL).should('be.visible');
    cy.tid('settings-name-input').should('be.visible');
  });

  it('TC-84: shows the statistics of the liked games', () => {
    cy.registerUser('Cypress Tester');
    cy.tid('tab-settings').click();
    cy.contains('Like some games on Discover to see your statistics.').scrollIntoView().should('be.visible');
    cy.tid('tab-discover').click();
    cy.tid('like-button').click();
    cy.contains('Added to My Games:').should('be.visible');
    cy.tid('tab-settings').click();
    cy.contains('Games you liked: 1').scrollIntoView().should('be.visible');
    cy.contains('Favourite genre:').should('be.visible');
    cy.contains('Highest age rating you liked: PEGI').should('be.visible');
  });

  it('TC-17: changes the name and keeps it after a refresh', () => {
    cy.registerUser('Cypress Tester');
    cy.tid('tab-settings').click();
    cy.tid('settings-name-input').should('have.value', 'Cypress Tester');
    cy.tid('settings-name-input').clear().type('Renamed Tester');
    cy.tid('save-name-button').click();
    cy.contains('Saved.').scrollIntoView().should('be.visible');
    cy.reload();
    cy.tid('settings-name-input').should('have.value', 'Renamed Tester');
  });

  it('TC-18: rejects an empty name', () => {
    cy.login(TEST_EMAIL, TEST_PASSWORD);
    cy.visit('/');
    cy.tid('tab-settings').click();
    cy.tid('settings-name-input').clear();
    cy.tid('save-name-button').click();
    cy.contains('Enter your name.').scrollIntoView().should('be.visible');
  });

  it('TC-44: accepts a name of 50 characters and rejects one of 51', () => {
    cy.registerUser('Cypress Tester');
    cy.tid('tab-settings').click();
    cy.tid('settings-name-input').clear().type('a'.repeat(51));
    cy.tid('save-name-button').click();
    cy.contains('Use at most 50 characters.').scrollIntoView().should('be.visible');
    cy.tid('settings-name-input').clear().type('a'.repeat(50));
    cy.tid('save-name-button').click();
    cy.contains('Saved.').scrollIntoView().should('be.visible');
  });

  it('TC-46: tells the user when saving the name fails and keeps the old name', () => {
    cy.registerUser('Cypress Tester');
    cy.tid('tab-settings').click();
    cy.intercept('PUT', '**/auth/v1/user*', { statusCode: 500, body: { message: 'server error' } });
    cy.tid('settings-name-input').clear().type('Other Name');
    cy.tid('save-name-button').click();
    cy.contains('No connection. Check your internet and try again.').scrollIntoView().should('be.visible');
    cy.contains('Saved.').should('not.exist');
    cy.reload();
    cy.tid('settings-name-input').should('have.value', 'Cypress Tester');
  });
});

describe('Settings takeover: dark mode and language', () => {
  beforeEach(() => {
    cy.login(TEST_EMAIL, TEST_PASSWORD);
    cy.visit('/');
    cy.tid('tab-settings').click();
  });

  it('TC-19: switches to dark mode', () => {
    cy.tid('theme-light').click();
    cy.contains('Appearance').should('have.css', 'color', INK_LIGHT);
    cy.tid('theme-dark').click();
    cy.contains('Appearance').should('have.css', 'color', INK_DARK);
  });

  it('TC-20: remembers dark mode after a refresh', () => {
    cy.tid('theme-dark').click();
    cy.reload();
    cy.contains('Appearance').should('have.css', 'color', INK_DARK);
  });

  it('TC-22: switches to Dutch', () => {
    cy.tid('language-nl').click();
    cy.contains('Weergave').scrollIntoView().should('be.visible');
    cy.tid('tab-settings').should('contain.text', 'Instellingen');
    cy.tid('tab-my-games').should('contain.text', 'Mijn games');
  });

  it('TC-47: shows every tab in Dutch', () => {
    cy.tid('language-nl').click();
    cy.tid('tab-discover').should('contain.text', 'Ontdekken').click();
    cy.tid('tab-my-games').should('contain.text', 'Mijn games').click();
    cy.tid('tab-settings').should('contain.text', 'Instellingen').click();
    cy.contains('Weergave').scrollIntoView().should('be.visible');
  });

  it('TC-23: remembers Dutch after a refresh', () => {
    cy.tid('language-nl').click();
    cy.reload();
    cy.contains('Weergave').scrollIntoView().should('be.visible');
  });

  it('TC-25: resets the settings', () => {
    cy.tid('theme-dark').click();
    cy.tid('language-nl').click();
    cy.contains('Weergave').should('exist');
    cy.tid('reset-settings-button').click();
    cy.contains('Appearance').should('exist');
    systemInk().then((ink) => {
      cy.contains('Appearance').should('have.css', 'color', ink);
    });
  });
});
