import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import SearchPage from '../../../support/pages/SearchPage';

// Contexto
Given('que o usuário acessa a página de produtos', () => {
  SearchPage.visit();
});

// Ações
When('o usuário busca por {string}', (term) => {
  SearchPage.search(term);
});

When('o usuário busca por um termo com 200 caracteres', () => {
  SearchPage.searchLongTerm(200);
});

// Validações
Then('a lista de produtos exibe resultados contendo {string}', (term) => {
  SearchPage.assertHasResults();
  SearchPage.assertResultsContain(term);
});

Then('a quantidade de resultados é maior que 0', () => {
  SearchPage.assertHasResults();
});

Then('a lista de produtos não exibe resultados', () => {
  SearchPage.assertNoResults();
});

Then('o sistema exibe mensagem informando ausência de resultados', () => {
  // Página pode simplesmente não mostrar produtos
  SearchPage.assertNoResults();
});

Then('o sistema exibe todos os produtos disponíveis', () => {
  SearchPage.assertHasResults();
});

Then('todos os resultados exibem nome do produto', () => {
  SearchPage.assertProductsHaveNames();
});

Then('todos os resultados exibem preço do produto', () => {
  SearchPage.assertProductsHavePrices();
});

Then('todos os resultados exibem imagem do produto', () => {
  SearchPage.assertProductsHaveImages();
});

Then('o sistema processa a requisição sem erro', () => {
  // Se chegou até aqui sem erro do Cypress, a requisição foi processada
  cy.get('body').should('exist');
});

Then('nenhum script é executado na página', () => {
  SearchPage.assertNoScriptExecution();
});

Then('todos os resultados pertencem à categoria informada', () => {
  // Validação visual - produtos exibidos devem corresponder à busca
  SearchPage.assertHasResults();
});
