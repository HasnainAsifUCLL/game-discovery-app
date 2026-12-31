import './commands';

const SETTINGS_KEY = 'game-discovery-settings';

// The question "Who are you finding games for?" is already answered in every test, except in the tests that look at the question itself.
beforeEach(() => {
  Cypress.env('showSetup', false);
  cy.on('window:before:load', (win) => {
    if (Cypress.env('showSetup') === true) {
      return;
    }
    if (win.localStorage.getItem(SETTINGS_KEY) === null) {
      win.localStorage.setItem(SETTINGS_KEY, JSON.stringify({ state: { setupDone: true }, version: 0 }));
    }
  });
});
