import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import TrelloService from '../../../support/services/TrelloService';
import state from './shared-state';

// ---------------------------------------------------------------------------
// AÇÕES
// ---------------------------------------------------------------------------

When('envio uma requisição GET para {string}', (endpoint) => {
  const startTime = Date.now();
  TrelloService.getAction(endpoint.replace('/1/actions/', '')).then((res) => {
    state.response = res;
    state.responseTime = Date.now() - startTime;
  });
});

When('envio uma requisição POST para {string}', (endpoint) => {
  TrelloService.postAction(endpoint.replace('/1/actions/', '')).then((res) => {
    state.response = res;
  });
});

When('envio uma requisição DELETE para {string}', (endpoint) => {
  TrelloService.deleteAction(endpoint.replace('/1/actions/', '')).then((res) => {
    state.response = res;
  });
});

// ---------------------------------------------------------------------------
// VALIDAÇÕES - CAMPOS (específicas do Trello)
// ---------------------------------------------------------------------------

Then('o campo {string} da resposta é {string}', (field, expectedValue) => {
  const value = TrelloService.getNestedField(state.response.body, field);
  expect(value).to.equal(expectedValue);
});

Then('o campo {string} existe', (field) => {
  const value = TrelloService.getNestedField(state.response.body, field);
  expect(value).to.not.be.undefined;
  expect(value).to.not.be.null;
});

Then('o campo {string} é {string}', (field, expectedValue) => {
  const value = TrelloService.getNestedField(state.response.body, field);
  expect(value).to.equal(expectedValue);
});

Then('o campo {string} é do tipo {string}', (field, expectedType) => {
  const value = TrelloService.getNestedField(state.response.body, field);
  expect(typeof value).to.equal(expectedType);
});

Then('o campo {string} não é vazio', (field) => {
  const value = TrelloService.getNestedField(state.response.body, field);
  expect(value).to.not.be.empty;
});

// ---------------------------------------------------------------------------
// VALIDAÇÕES - ESTRUTURA
// ---------------------------------------------------------------------------

Then('a resposta contém a estrutura {string}', (structure) => {
  const value = TrelloService.getNestedField(state.response.body, structure);
  expect(value).to.not.be.undefined;
  expect(value).to.not.be.null;
});

Then('a resposta contém o campo {string}', (field) => {
  expect(state.response.body).to.have.property(field);
});

// ---------------------------------------------------------------------------
// VALIDAÇÕES - ERRO
// ---------------------------------------------------------------------------

Then('a resposta contém mensagem de erro', () => {
  expect(state.response.body).to.not.be.empty;
});
