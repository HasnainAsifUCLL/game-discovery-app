declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      tid(id: string): Chainable<JQuery<HTMLElement>>;
      login(email: string, password: string): Chainable<void>;
      registerUser(name: string): Chainable<string>;
      openSettings(): Chainable<void>;
    }
  }
}

Cypress.Commands.add('tid', (id: string) => cy.get(`[data-testid="${id}"]`));

Cypress.Commands.add('login', (email: string, password: string) => {
  cy.session([email, password], () => {
    cy.visit('/login');
    cy.tid('email-input').type(email);
    cy.tid('password-input').type(password, { log: false });
    cy.tid('login-button').click();
    cy.tid('tab-discover').should('exist');
  });
});

Cypress.Commands.add('registerUser', (name: string) => {
  const email = `cypress.${Date.now()}.${Math.floor(Math.random() * 10000)}@gamediscovery.com`;
  cy.visit('/register');
  cy.tid('name-input').type(name);
  cy.tid('email-input').type(email);
  cy.tid('password-input').type('cypress1234', { log: false });
  cy.tid('register-button').click();
  cy.tid('tab-discover').should('exist');
  return cy.wrap(email);
});

// Settings is no tab: it opens from the profile.
Cypress.Commands.add('openSettings', () => {
  cy.tid('tab-profile').click();
  cy.tid('open-settings-button').click();
});

export {};
