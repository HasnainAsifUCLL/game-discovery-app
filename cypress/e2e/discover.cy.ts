import { TEST_EMAIL, TEST_PASSWORD } from '../support/constants';

function skipAllGames(attemptsLeft: number): void {
  cy.get('body').then(($body) => {
    if ($body.find('[data-testid="skip-button"]').length > 0 && attemptsLeft > 0) {
      cy.tid('skip-button').click();
      skipAllGames(attemptsLeft - 1);
    }
  });
}

describe('Discover and My Games', () => {
  beforeEach(() => {
    cy.login(TEST_EMAIL, TEST_PASSWORD);
    cy.visit('/');
    cy.contains('Database: online', { timeout: 15000 }).should('be.visible');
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

  it('TC-34: undo a like', () => {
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
    cy.contains('PEGI').should('be.visible');
  });

  it('TC-35: remove a game from My Games', () => {
    cy.tid('like-button').click();
    cy.tid('tab-my-games').click();
    cy.contains('button', 'Remove').click();
    cy.contains('No games yet').should('be.visible');
  });
});
