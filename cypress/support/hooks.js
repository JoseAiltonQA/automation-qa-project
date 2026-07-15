// ***********************************************************
// Global Hooks - Before / After / BeforeEach / AfterEach
// ***********************************************************

beforeEach(() => {
  // Log do cenário em execução
  cy.log(`**Iniciando teste:** ${Cypress.currentTest.title}`);

  // Limpar cookies e localStorage antes de cada teste
  cy.clearCookies();
  cy.clearLocalStorage();
});

afterEach(function () {
  // Captura screenshot em caso de falha
  if (this.currentTest && this.currentTest.state === 'failed') {
    const testName = this.currentTest.title.replace(/\s+/g, '_');
    cy.screenshot(`FALHA_${testName}`, { capture: 'fullPage' });
    cy.log(`**FALHA:** ${this.currentTest.title}`);
  }
});

// Hook global para limpar estado entre suites
after(() => {
  cy.log('**Suite finalizada** - Limpando estado');
  cy.clearCookies();
  cy.clearLocalStorage();
});
