const GAMES_URL = '**/rest/v1/games*';
const CARD = '[role="button"][aria-label^="Open details of"]';

function likeFirstGameAndOpenItsDetails(): void {
  cy.tid('like-button').click();
  cy.contains('Added to My Games:').should('be.visible');
  cy.tid('tab-my-games').click();
  cy.get(CARD).first().click();
  cy.url().should('include', '/details/');
  // Discover stays in the page behind the detail screen, so look only inside the detail screen.
  cy.tid('details-content').should('be.visible').and('contain', 'About this game');
}

describe('Game details', () => {
  beforeEach(() => {
    cy.registerUser('Cypress Tester');
    cy.get('[data-testid="skip-button"]', { timeout: 15000 }).should('be.visible');
  });

  it('TC-55: shows the details under the card on Discover', () => {
    cy.contains('About this game').scrollIntoView().should('be.visible');
    cy.contains('Playtime').should('be.visible');
    cy.contains('Platforms').should('be.visible');
    cy.contains('Age rating').should('be.visible');
  });

  it('TC-56: opens the details of a game from My Games', () => {
    likeFirstGameAndOpenItsDetails();
    cy.tid('details-content').should('contain', 'Playtime').and('contain', 'Platforms').and('contain', 'Age rating');
  });

  it('TC-57: the back button returns to My Games', () => {
    likeFirstGameAndOpenItsDetails();
    cy.tid('back-button').click();
    cy.get(CARD).first().should('be.visible');
    cy.contains('No games yet').should('not.exist');
  });

  it('TC-58: shows a message when the game does not exist', () => {
    cy.visit('/details/999999');
    cy.contains('Game not found', { timeout: 15000 }).should('be.visible');
    cy.tid('back-button').click();
    cy.get('[data-testid="skip-button"]', { timeout: 15000 }).should('be.visible');
  });

  it('TC-59: shows a message when the game cannot be loaded and loads it after trying again', () => {
    likeFirstGameAndOpenItsDetails();
    cy.intercept('GET', GAMES_URL, { statusCode: 500, body: { message: 'server error' } });
    cy.reload();
    cy.contains('Could not load this game', { timeout: 20000 }).should('be.visible');
    cy.intercept('GET', GAMES_URL, (request) => {
      request.continue();
    });
    cy.tid('details-try-again-button').click();
    cy.get('[data-testid="details-content"]', { timeout: 15000 }).should('contain', 'About this game');
  });
});

export {};
