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

  it('TC-07: logs out', () => {
    cy.login(TEST_EMAIL, TEST_PASSWORD);
    cy.visit('/');
    cy.tid('tab-settings').click();
    cy.tid('logout-button').click();
    cy.url().should('include', '/login');
    cy.tid('login-button').should('be.visible');
  });
});
