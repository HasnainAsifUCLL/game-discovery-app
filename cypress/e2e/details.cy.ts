const GAMES_URL = '**/rest/v1/games*';
const CARD = '[role="button"][aria-label^="Open details of"]';

describe('Game details', () => {
  beforeEach(() => {
    cy.registerUser('Cypress Tester');
    cy.get('[data-testid="skip-button"]', { timeout: 15000 }).should('be.visible');
  });

  it('TC-65: opens the details of a game from Discover', () => {
    cy.get(CARD).first().click();
    cy.url().should('include', '/details/');
    cy.contains('Genres').should('be.visible');
    cy.contains('Platforms').should('be.visible');
    cy.contains('About this game').should('be.visible');
    cy.contains('PEGI').should('be.visible');
    cy.contains('hours').should('be.visible');
  });

  it('TC-66: opens the details of a game from My Games', () => {
    cy.tid('like-button').click();
    cy.contains('Added to My Games:').should('be.visible');
    cy.tid('tab-my-games').click();
    // Discover stays in the page behind My Games, so the card of My Games is the last one.
    cy.get(CARD).last().click();
    cy.url().should('include', '/details/');
    cy.contains('About this game').should('be.visible');
  });

  it('TC-67: the back button returns to the previous screen', () => {
    cy.get(CARD).first().click();
    cy.contains('About this game').should('be.visible');
    cy.tid('back-button').click();
    cy.get('[data-testid="skip-button"]').should('be.visible');
    cy.tid('tab-my-games').click();
    cy.contains('No games yet').should('be.visible');
  });

  it('TC-68: shows a message when the game does not exist', () => {
    cy.visit('/details/999999');
    cy.contains('Game not found', { timeout: 15000 }).should('be.visible');
    cy.tid('back-button').click();
    cy.get('[data-testid="skip-button"]', { timeout: 15000 }).should('be.visible');
  });

  it('TC-69: shows a message when the game cannot be loaded and loads it after trying again', () => {
    cy.get(CARD).first().click();
    cy.contains('About this game').should('be.visible');
    cy.intercept('GET', GAMES_URL, { statusCode: 500, body: { message: 'server error' } });
    cy.reload();
    cy.contains('Could not load this game', { timeout: 20000 }).should('be.visible');
    cy.intercept('GET', GAMES_URL, (request) => {
      request.continue();
    });
    cy.tid('details-try-again-button').click();
    cy.contains('About this game', { timeout: 15000 }).should('be.visible');
  });
});

export {};
