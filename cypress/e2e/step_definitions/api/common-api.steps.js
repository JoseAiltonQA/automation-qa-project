import { Then } from '@badeball/cypress-cucumber-preprocessor';
import state from './shared-state';

// Steps compartilhados entre features de API (definidos UMA VEZ)
// Resolve: "Multiple matching step definitions"

// Status Code
Then('o status code da resposta é {int}', (statusCode) => {
  expect(state.response.status).to.equal(statusCode);
});

Then('o status code da resposta não é {int}', (statusCode) => {
  expect(state.response.status).to.not.equal(statusCode);
});

// Headers
Then('o header {string} contém {string}', (header, value) => {
  expect(state.response.headers[header.toLowerCase()]).to.include(value);
});

Then('o header {string} existe', (header) => {
  expect(state.response.headers[header.toLowerCase()]).to.not.be.undefined;
});

// Performance
Then('o tempo de resposta é inferior a {int} milissegundos', (maxTime) => {
  expect(state.responseTime).to.be.lessThan(maxTime);
});
