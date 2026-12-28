function skipAllGames(attemptsLeft: number): void {
  cy.get('body').then(($body) => {
    if ($body.find('[data-testid="skip-button"]').length > 0 && attemptsLeft > 0) {
      cy.tid('skip-button').click();
      skipAllGames(attemptsLeft - 1);
    }
  });
}

function likeAllGames(attemptsLeft: number): void {
  cy.get('body').then(($body) => {
    if ($body.find('[data-testid="like-button"]').length > 0 && attemptsLeft > 0) {
      // The message names the game, so a new text means this like is saved and the next game is shown.
      const before = $body.find('[data-testid="undo-toast"]').text();
      cy.tid('like-button').click();
      cy.tid('undo-toast').should(($toast) => {
        expect($toast.text()).to.contain('Added to My Games:');
        expect($toast.text()).to.not.equal(before);
      });
      likeAllGames(attemptsLeft - 1);
    }
  });
}

function openGenres(): void {
  cy.tid('genre-toggle').click();
}

function setAgeLimit(level: number): void {
  cy.tid('tab-settings').click();
  cy.tid(`max-pegi-${level}`).scrollIntoView().click();
  cy.tid('tab-discover').click();
}

describe('Preferences and genre filter', () => {
  beforeEach(() => {
    cy.registerUser('Cypress Tester');
    cy.contains('Database: online', { timeout: 15000 }).should('be.visible');
    cy.get('[data-testid="skip-button"]', { timeout: 15000 }).should('be.visible');
  });

  it('TC-70: keeps the age limit after a refresh', () => {
    cy.tid('tab-settings').click();
    cy.contains('Preferences').scrollIntoView().should('be.visible');
    cy.tid('max-pegi-18').scrollIntoView().should('have.attr', 'aria-checked', 'true');
    cy.tid('max-pegi-12').click().should('have.attr', 'aria-checked', 'true');
    cy.reload();
    cy.tid('max-pegi-12').scrollIntoView().should('have.attr', 'aria-checked', 'true');
    cy.tid('max-pegi-18').should('have.attr', 'aria-checked', 'false');
  });

  it('TC-71: hides the games above the age limit on Discover', () => {
    setAgeLimit(3);
    cy.get('[data-testid="skip-button"]', { timeout: 15000 }).should('be.visible');
    cy.contains('Elden Ring').should('not.exist');
    skipAllGames(20);
    cy.contains('No more games').should('be.visible');
    ['Elden Ring', 'Hades', 'Celeste', 'Hogwarts Legacy', 'The Witcher 3', 'Doom Eternal'].forEach((title) => {
      cy.contains(title).should('not.exist');
    });
  });

  it('TC-72: shows only the games of the chosen genre and goes back to all genres', () => {
    openGenres();
    cy.tid('genre-filter-Roguelike').click();
    cy.tid('genre-filter-Roguelike').should('not.exist');
    cy.tid('genre-toggle').should('contain', 'Roguelike');
    cy.contains('Hades').should('exist');
    cy.tid('like-button').click();
    cy.contains('No games left in this genre').should('be.visible');
    cy.tid('show-all-genres-button').click();
    cy.get('[data-testid="skip-button"]').should('be.visible');
  });

  it('TC-73: explains that games are hidden by the age limit when nothing else is left', () => {
    setAgeLimit(3);
    cy.get('[data-testid="skip-button"]', { timeout: 15000 }).should('be.visible');
    likeAllGames(10);
    cy.contains('higher age rating than PEGI 3').scrollIntoView().should('be.visible');
  });

  it('TC-74: shows only the genre buttons of the games within the age limit', () => {
    openGenres();
    cy.tid('genre-filter-Roguelike').should('exist');
    setAgeLimit(3);
    openGenres();
    cy.tid('genre-filter-Racing').should('exist');
    cy.tid('genre-filter-Roguelike').should('not.exist');
    cy.tid('genre-filter-all').should('exist');
  });

  it('TC-78: after a like the next games are chosen to fit and say why', () => {
    cy.contains('Because you liked').should('not.exist');
    cy.contains('Elden Ring').should('exist');
    cy.tid('like-button').click();
    cy.contains('Added to My Games: Elden Ring').should('be.visible');
    cy.contains('Because you liked Elden Ring').should('be.visible');
  });

  it('TC-80: shows the genre buttons in Dutch when the language is Dutch', () => {
    cy.tid('tab-settings').click();
    cy.tid('language-nl').scrollIntoView().click();
    cy.tid('tab-discover').click();
    openGenres();
    cy.tid('genre-filter-Action').should('contain', 'Actie');
    cy.tid('genre-filter-Open world').should('contain', 'Open wereld');
  });
});
