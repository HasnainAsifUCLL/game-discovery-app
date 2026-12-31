const PASSWORD = 'cypress1234';
const LIKES_URL = '**/rest/v1/liked_games*';
const GAMES_URL = '**/rest/v1/games*';

function skipAllGames(attemptsLeft: number): void {
  cy.get('body').then(($body) => {
    if ($body.find('[data-testid="skip-button"]').length > 0 && attemptsLeft > 0) {
      cy.tid('skip-button').click();
      skipAllGames(attemptsLeft - 1);
    }
  });
}

describe('Discover and My Games', () => {
  let email = '';

  // Every test starts with a new account, because the likes are now kept per user and would pile up on one account.
  beforeEach(() => {
    cy.registerUser('Cypress Tester').then((value) => {
      email = value;
    });
    cy.contains('Database: online', { timeout: 15000 }).should('be.visible');
    // The games and the likes load first. Wait until the first game is shown, so the tests do not start on the spinner.
    cy.get('[data-testid="skip-button"]', { timeout: 15000 }).should('be.visible');
  });

  it('TC-09: shows a game with its details', () => {
    cy.tid('like-button').should('be.visible');
    cy.tid('skip-button').should('be.visible');
    cy.contains('PEGI').should('be.visible');
  });

  it('TC-10: skip shows the next game', () => {
    cy.get('body')
      .invoke('text')
      .then((before) => {
        cy.tid('skip-button').click();
        cy.get('body').invoke('text').should('not.eq', before);
      });
  });

  it('TC-11: like saves the game and shows a message', () => {
    cy.tid('like-button').click();
    cy.contains('Added to My Games:').should('be.visible');
  });

  it('TC-12: shows the empty state after the last game', () => {
    skipAllGames(20);
    cy.contains('No more games').should('be.visible');
    cy.tid('start-over-button').should('be.visible');
  });

  it('TC-81: undo a skip', () => {
    cy.tid('skip-button').click();
    cy.contains('Skipped:')
      .should('be.visible')
      .invoke('text')
      .then((text) => {
        const title = text.replace('Skipped: ', '');
        cy.tid('undo-button').click();
        cy.contains('Skipped:').should('not.exist');
        cy.contains(title).should('exist');
      });
  });

  it('TC-29: undo a like', () => {
    cy.tid('like-button').click();
    cy.contains('Added to My Games:').should('be.visible');
    cy.tid('undo-button').click();
    cy.contains('Added to My Games:').should('not.exist');
    cy.tid('like-button').should('be.visible');
    cy.tid('tab-my-games').click();
    cy.contains('No games yet').should('be.visible');
  });

  it('TC-14: My Games is empty at first', () => {
    cy.tid('tab-my-games').click();
    cy.contains('No games yet').should('be.visible');
  });

  it('TC-15: a liked game appears in My Games', () => {
    cy.tid('like-button').click();
    cy.tid('tab-my-games').click();
    cy.contains('No games yet').should('not.exist');
    cy.contains('PEGI').scrollIntoView().should('be.visible');
  });

  it('TC-30: remove a game from My Games', () => {
    cy.tid('like-button').click();
    cy.tid('tab-my-games').click();
    cy.contains('button', 'Remove').click();
    cy.contains('No games yet').should('be.visible');
  });

  it('TC-48: keeps the liked games after a refresh and after logging in again', () => {
    cy.tid('like-button').click();
    cy.contains('Added to My Games:').should('be.visible');
    cy.reload();
    cy.tid('tab-my-games').click();
    cy.contains('No games yet').should('not.exist');
    cy.contains('PEGI').should('be.visible');
    cy.tid('tab-settings').click();
    cy.tid('logout-button').click();
    cy.url().should('include', '/login');
    cy.tid('email-input').type(email);
    cy.tid('password-input').type(PASSWORD, { log: false });
    cy.tid('login-button').click();
    cy.tid('tab-my-games').click();
    cy.contains('No games yet').should('not.exist');
    cy.contains('PEGI').should('be.visible');
  });

  it('TC-49: shows a message and keeps the game when saving a like fails', () => {
    cy.intercept('POST', LIKES_URL, { statusCode: 500, body: { message: 'server error' } });
    cy.tid('like-button').click();
    cy.contains('Could not save your like. Try again.').scrollIntoView().should('be.visible');
    cy.contains('Added to My Games:').should('not.exist');
    cy.tid('like-button').scrollIntoView().should('be.visible');
    cy.tid('tab-my-games').click();
    cy.contains('No games yet').should('be.visible');
  });

  it('TC-50: shows a message and keeps the game when removing fails', () => {
    cy.tid('like-button').click();
    cy.contains('Added to My Games:').should('be.visible');
    cy.tid('tab-my-games').click();
    cy.intercept('DELETE', LIKES_URL, { statusCode: 500, body: { message: 'server error' } });
    cy.contains('button', 'Remove').click();
    cy.contains('Could not remove the game. Try again.').scrollIntoView().should('be.visible');
    cy.contains('PEGI').scrollIntoView().should('be.visible');
  });

  it('TC-51: tells the user when the likes cannot be loaded and can try again', () => {
    cy.intercept('GET', LIKES_URL, { statusCode: 500, body: { message: 'server error' } });
    cy.reload();
    cy.tid('like-button').should('be.visible');
    cy.tid('tab-my-games').click();
    cy.contains('Could not load your games').should('be.visible');
    cy.intercept('GET', LIKES_URL, (request) => {
      request.continue();
    });
    cy.tid('my-games-try-again-button').click();
    cy.contains('No games yet').should('be.visible');
  });

  it('TC-54: shows the database as offline when the games cannot be loaded and as online after trying again', () => {
    cy.intercept('GET', GAMES_URL, { statusCode: 500, body: { message: 'server error' } });
    cy.reload();
    cy.contains('Could not load games', { timeout: 15000 }).should('be.visible');
    cy.contains('Database: offline').should('be.visible');
    cy.intercept('GET', GAMES_URL, (request) => {
      request.continue();
    });
    cy.tid('try-again-button').click();
    cy.contains('Database: online', { timeout: 15000 }).should('be.visible');
    cy.get('[data-testid="skip-button"]', { timeout: 15000 }).should('be.visible');
  });

  it('TC-55: stops waiting and shows a message when the games take too long to load', () => {
    cy.intercept('GET', GAMES_URL, { delay: 15000, statusCode: 200, body: [] });
    cy.reload();
    cy.contains('Could not load games', { timeout: 20000 }).should('be.visible');
    cy.tid('try-again-button').should('be.visible');
  });
});
