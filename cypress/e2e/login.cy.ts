import { TEST_EMAIL, TEST_PASSWORD } from '../support/constants';

describe('Login and account', () => {
  it('TC-01: shows the login screen when logged out', () => {
    cy.visit('/');
    cy.url().should('include', '/login');
    cy.tid('login-button').should('be.visible');
    cy.tid('tab-discover').should('not.exist');
  });

  it('TC-02: rejects a wrong password', () => {
    cy.visit('/login');
    cy.tid('email-input').type(TEST_EMAIL);
    cy.tid('password-input').type('this-is-wrong');
    cy.tid('login-button').click();
    cy.contains('Wrong email or password.').should('be.visible');
    cy.url().should('include', '/login');
  });

  it('TC-03: shows messages for an empty login form', () => {
    cy.visit('/login');
    cy.tid('login-button').click();
    cy.contains('Enter a valid email address.').should('be.visible');
    cy.contains('Enter your password.').should('be.visible');
  });

  it('TC-04: logs in with the test account and shows the three tabs', () => {
    cy.visit('/login');
    cy.tid('email-input').type(TEST_EMAIL);
    cy.tid('password-input').type(TEST_PASSWORD, { log: false });
    cy.tid('login-button').click();
    cy.tid('tab-discover').should('be.visible');
    cy.tid('tab-my-games').should('be.visible');
    cy.tid('tab-settings').should('be.visible');
  });

  it('TC-05: registers a new account', () => {
    cy.registerUser('Cypress Tester');
    cy.contains('Find something fun.').should('be.visible');
  });

  it('TC-06: rejects a password that is too short', () => {
    cy.visit('/register');
    cy.tid('name-input').type('Cypress Tester');
    cy.tid('email-input').type('short.password@gamediscovery.com');
    cy.tid('password-input').type('12345');
    cy.tid('register-button').click();
    cy.contains('Use at least 6 characters.').should('be.visible');
    cy.tid('tab-discover').should('not.exist');
  });

  it('TC-36: rejects an invalid email address on the login screen', () => {
    cy.visit('/login');
    cy.tid('password-input').type('whatever1');
    ['a@b', 'name@@c.be', '@c.be', 'name@domain'].forEach((email) => {
      cy.tid('email-input').clear().type(email);
      cy.tid('login-button').click();
      cy.contains('Enter a valid email address.').should('be.visible');
    });
  });

  it('TC-37: accepts a valid email address and rejects an invalid one on the register screen', () => {
    cy.visit('/register');
    cy.tid('name-input').type('Cypress Tester');
    cy.tid('password-input').type('cypress1234', { log: false });
    cy.tid('email-input').type('a@b');
    cy.tid('register-button').click();
    cy.contains('Enter a valid email address.').should('be.visible');
    cy.tid('tab-discover').should('not.exist');
  });

  it('TC-07: logs out', () => {
    cy.login(TEST_EMAIL, TEST_PASSWORD);
    cy.visit('/');
    cy.tid('tab-settings').click();
    cy.tid('logout-button').click();
    cy.url().should('include', '/login');
    cy.tid('login-button').should('be.visible');
  });

  it('TC-39: tells the user when the session expired', () => {
    cy.visit('/', {
      onBeforeLoad: (win) => {
        win.localStorage.setItem('game-discovery-session-marker', JSON.stringify({ state: { wasLoggedIn: true }, version: 0 }));
      },
    });
    cy.url().should('include', '/login');
    cy.contains('Your session has expired. Please log in again.').should('be.visible');
  });

  it('TC-40: shows no expiry message when nobody was logged in', () => {
    cy.visit('/');
    cy.url().should('include', '/login');
    cy.contains('Your session has expired').should('not.exist');
  });

  it('TC-50: rejects a name of more than 50 characters on the register screen', () => {
    cy.visit('/register');
    cy.tid('name-input').type('a'.repeat(51));
    cy.tid('email-input').type('long.name@gamediscovery.com');
    cy.tid('password-input').type('cypress1234', { log: false });
    cy.tid('register-button').click();
    cy.contains('Use at most 50 characters.').should('be.visible');
    cy.tid('tab-discover').should('not.exist');
  });

  it('TC-38: tells the user when logging out fails', () => {
    cy.intercept('POST', '**/auth/v1/logout*', { statusCode: 500, body: { message: 'server error' } });
    cy.login(TEST_EMAIL, TEST_PASSWORD);
    cy.visit('/');
    cy.tid('tab-settings').click();
    cy.tid('logout-button').click();
    cy.contains('Logging out failed. Try again.').should('be.visible');
    cy.tid('tab-settings').should('be.visible');
  });

  it('TC-41: rejects an empty name on the register screen', () => {
    cy.visit('/register');
    cy.tid('email-input').type('no.name@gamediscovery.com');
    cy.tid('password-input').type('cypress1234', { log: false });
    cy.tid('register-button').click();
    cy.contains('Enter your name.').should('be.visible');
    cy.tid('tab-discover').should('not.exist');
  });

  it('TC-42: tells the user an email address already has an account', () => {
    cy.visit('/register');
    cy.tid('name-input').type('Cypress Tester');
    cy.tid('email-input').type(TEST_EMAIL);
    cy.tid('password-input').type('cypress1234', { log: false });
    cy.tid('register-button').click();
    cy.contains('This email already has an account. Try logging in.').should('be.visible');
    cy.tid('tab-discover').should('not.exist');
  });

  it('TC-43: tells the user when there is no connection', () => {
    cy.intercept('POST', '**/auth/v1/token*', { forceNetworkError: true });
    cy.visit('/login');
    cy.tid('email-input').type(TEST_EMAIL);
    cy.tid('password-input').type(TEST_PASSWORD, { log: false });
    cy.tid('login-button').click();
    cy.contains('No connection. Check your internet and try again.').should('be.visible');
    cy.url().should('include', '/login');
  });

  it('TC-44: closes My Games and Settings for a visitor', () => {
    cy.visit('/my-games');
    cy.url().should('include', '/login');
    cy.visit('/settings');
    cy.url().should('include', '/login');
    cy.tid('tab-my-games').should('not.exist');
  });

  it('TC-45: clears the liked games after logging out', () => {
    cy.visit('/login');
    cy.tid('email-input').type(TEST_EMAIL);
    cy.tid('password-input').type(TEST_PASSWORD, { log: false });
    cy.tid('login-button').click();
    cy.contains('Database: online', { timeout: 15000 }).should('be.visible');
    cy.tid('like-button').click();
    cy.contains('Added to My Games:').should('be.visible');
    cy.tid('tab-settings').click();
    cy.tid('logout-button').click();
    cy.url().should('include', '/login');
    cy.tid('email-input').type(TEST_EMAIL);
    cy.tid('password-input').type(TEST_PASSWORD, { log: false });
    cy.tid('login-button').click();
    cy.tid('tab-my-games').click();
    cy.contains('No games yet').should('be.visible');
  });
});
