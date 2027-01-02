describe('Profile', () => {
  beforeEach(() => {
    cy.registerUser('Cypress Tester');
    cy.contains('Database: online', { timeout: 15000 }).should('be.visible');
    cy.get('[data-testid="skip-button"]', { timeout: 15000 }).should('be.visible');
  });

  it('TC-82: shows the statistics of the liked games', () => {
    cy.tid('tab-profile').click();
    cy.tid('stat-liked').should('contain', '0');
    cy.tid('stat-genre').should('contain', '–');
    cy.tid('stat-pegi').should('contain', '–');
    cy.tid('tab-discover').click();
    cy.tid('like-button').click();
    cy.contains('Added to My Games:').should('be.visible');
    cy.tid('tab-profile').click();
    cy.tid('stat-liked').should('contain', '1');
    cy.tid('stat-genre').should('not.contain', '–');
    cy.tid('stat-pegi').should('contain', 'PEGI');
  });

  it('TC-89: shows the name and the last liked game and opens its details', () => {
    cy.tid('like-button').click();
    cy.contains('Added to My Games:').should('be.visible');
    cy.tid('tab-profile').click();
    cy.contains('Cypress Tester').should('be.visible');
    cy.contains('CT').should('be.visible');
    cy.contains('Recently liked').should('be.visible');
    cy.get('[data-testid^="recent-"]').should('have.length', 1).first().click();
    cy.get('[data-testid="details-content"]', { timeout: 15000 }).should('exist');
  });

  it('TC-92: shows the options for the profile picture', () => {
    cy.tid('tab-profile').click();
    cy.tid('profile-photo').should('not.exist');
    cy.tid('photo-camera-button').should('not.exist');
    cy.tid('change-photo-button').click();
    cy.tid('photo-camera-button').should('be.visible');
    cy.tid('photo-gallery-button').should('be.visible');
    cy.tid('photo-remove-button').should('not.exist');
  });

  it('TC-91: opens Settings from the profile and Settings is no tab', () => {
    cy.tid('tab-settings').should('not.exist');
    cy.tid('tab-profile').click();
    cy.tid('open-settings-button').click();
    cy.tid('settings-name-input').should('be.visible');
    cy.tid('tab-settings').should('not.exist');
    cy.tid('back-button').click();
    cy.tid('stat-liked').should('be.visible');
  });
});
