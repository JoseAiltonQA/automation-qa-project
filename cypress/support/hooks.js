// Global Hooks
// Princípio: Single Responsibility (setup e teardown separados)
// Princípio: DRY (limpeza centralizada)

const IGNORED_ERRORS = [
  'ResizeObserver loop',
  'Script error',
];

/**
 * Setup executado antes de cada cenário.
 * Garante estado limpo e isolamento entre testes.
 */
beforeEach(() => {
  cy.log(`**Cenário:** ${Cypress.currentTest.title}`);
  cy.clearCookies();
  cy.clearLocalStorage();
});

/**
 * Teardown executado após cada cenário.
 * Captura evidências em caso de falha.
 */
afterEach(function () {
  if (this.currentTest?.state === 'failed') {
    const sanitizedTitle = this.currentTest.title.replace(/[^a-zA-Z0-9]/g, '_');
    cy.screenshot(`FALHA_${sanitizedTitle}`, { capture: 'fullPage' });
  }
});

/**
 * Cleanup final da suite.
 */
after(() => {
  cy.clearCookies();
  cy.clearLocalStorage();
});

/**
 * Tratamento global de exceções não capturadas.
 * Ignora erros de terceiros que não afetam os testes.
 */
Cypress.on('uncaught:exception', (err) => {
  const isIgnoredError = IGNORED_ERRORS.some((msg) => err.message.includes(msg));
  return !isIgnoredError;
});
