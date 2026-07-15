// Custom Commands
// Princípio: Interface Segregation (comandos específicos e coesos)
// Princípio: Single Responsibility (cada comando faz uma coisa)

/**
 * Realiza login na aplicação usando credenciais do ambiente.
 * Usa variáveis de Cypress.env() para evitar hardcoded secrets.
 */
Cypress.Commands.add('loginWithEnv', () => {
  const email = Cypress.env('USER_EMAIL');
  const password = Cypress.env('USER_PASSWORD');

  cy.visit('/login');
  cy.get('[data-qa="login-email"]').clear().type(email);
  cy.get('[data-qa="login-password"]').clear().type(password);
  cy.get('[data-qa="login-button"]').click();
});

/**
 * Realiza login com credenciais específicas (cenários negativos).
 * @param {string} email - Email do usuário
 * @param {string} password - Senha do usuário
 */
Cypress.Commands.add('login', (email, password) => {
  cy.visit('/login');
  cy.get('[data-qa="login-email"]').clear().type(email);
  cy.get('[data-qa="login-password"]').clear().type(password);
  cy.get('[data-qa="login-button"]').click();
});

/**
 * Adiciona produto ao carrinho por índice na lista.
 * @param {number} index - Índice do produto (0-based)
 */
Cypress.Commands.add('addProductToCartByIndex', (index = 0) => {
  cy.get('.features_items .product-image-wrapper')
    .eq(index)
    .trigger('mouseover');
  cy.get('.features_items .product-image-wrapper')
    .eq(index)
    .find('.add-to-cart')
    .click();
});

/**
 * Realiza requisição API com configuração padrão.
 * @param {string} method - Método HTTP (GET, POST, PUT, DELETE)
 * @param {string} url - URL completa da API
 * @param {object} options - Opções adicionais do cy.request
 * @returns {Cypress.Chainable}
 */
Cypress.Commands.add('apiRequest', (method, url, options = {}) => {
  return cy.request({
    method,
    url,
    failOnStatusCode: false,
    timeout: 15000,
    ...options,
  });
});
