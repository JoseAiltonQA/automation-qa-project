import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import TrelloService from '../../../support/services/TrelloService';

// Variável para armazenar a resposta
let response;
let responseTime;

// Ações
When('envio uma requisição GET para {string}', (endpoint) => {
  const startTime = Date.now();
  TrelloService.getAction(endpoint.replace('/1/actions/', '')).then((res) => {
    response = res;
    responseTime = Date.now() - startTime;
  });
});

When('envio uma requisição POST para {string}', (endpoint) => {
  TrelloService.postAction(endpoint.replace('/1/actions/', '')).then((res) => {
    response = res;
  });
});

When('envio uma requisição DELETE para {string}', (endpoint) => {
  TrelloService.deleteAction(endpoint.replace('/1/actions/', '')).then((res) => {
    response = res;
  });
});

// Validações de Status Code
Then('o status code da resposta é {int}', (statusCode) => {
  expect(response.status).to.equal(statusCode);
});

Then('o status code da resposta não é {int}', (statusCode) => {
  expect(response.status).to.not.equal(statusCode);
});

// Validações de campos
Then('o campo {string} da resposta é {string}', (field, expectedValue) => {
  const value = TrelloService.getNestedField(response.body, field);
  expect(value).to.equal(expectedValue);
});

Then('o campo {string} existe', (field) => {
  const value = TrelloService.getNestedField(response.body, field);
  expect(value).to.not.be.undefined;
  expect(value).to.not.be.null;
});

Then('o campo {string} é {string}', (field, expectedValue) => {
  const value = TrelloService.getNestedField(response.body, field);
  expect(value).to.equal(expectedValue);
});

Then('o campo {string} é do tipo {string}', (field, expectedType) => {
  const value = TrelloService.getNestedField(response.body, field);
  expect(typeof value).to.equal(expectedType);
});

Then('o campo {string} não é vazio', (field) => {
  const value = TrelloService.getNestedField(response.body, field);
  expect(value).to.not.be.empty;
});

// Validações de estrutura
Then('a resposta contém a estrutura {string}', (structure) => {
  const value = TrelloService.getNestedField(response.body, structure);
  expect(value).to.not.be.undefined;
  expect(value).to.not.be.null;
});

Then('a resposta contém o campo {string}', (field) => {
  expect(response.body).to.have.property(field);
});

// Validações de headers
Then('o header {string} contém {string}', (header, value) => {
  expect(response.headers[header.toLowerCase()]).to.include(value);
});

Then('o header {string} existe', (header) => {
  expect(response.headers[header.toLowerCase()]).to.not.be.undefined;
});

// Validação de tempo
Then('o tempo de resposta é inferior a {int} milissegundos', (maxTime) => {
  expect(responseTime).to.be.lessThan(maxTime);
});

// Validação de erro
Then('a resposta contém mensagem de erro', () => {
  // Trello retorna texto de erro no body
  expect(response.body).to.not.be.empty;
});
