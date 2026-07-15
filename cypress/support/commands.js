// ***********************************************************
// Custom Commands
// ***********************************************************

/**
 * Comando para realizar login na aplicação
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
 * Comando para buscar produto
 * @param {string} searchTerm - Termo de busca
 */
Cypress.Commands.add('searchProduct', (searchTerm) => {
  cy.get('#search_product').clear().type(searchTerm);
  cy.get('#submit_search').click();
});

/**
 * Comando para adicionar produto ao carrinho pelo index
 * @param {number} index - Index do produto na lista (0-based)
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
 * Comando para realizar requisição API com validação básica
 * @param {string} method - Método HTTP
 * @param {string} url - URL da API
 * @param {object} options - Opções adicionais
 */
Cypress.Commands.add('apiRequest', (method, url, options = {}) => {
  return cy.request({
    method,
    url,
    failOnStatusCode: false,
    ...options,
  });
});
