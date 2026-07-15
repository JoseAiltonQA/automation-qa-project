import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import ProductSearchService from '../../../support/services/ProductSearchService';

// Variáveis para armazenar a resposta
let response;
let responseTime;
let searchTerm;

// Ações
When(
  'envio uma requisição GET para a API de busca com o termo {string}',
  (term) => {
    searchTerm = term;
    const startTime = Date.now();
    ProductSearchService.searchProducts(term).then((res) => {
      response = res;
      responseTime = Date.now() - startTime;
    });
  }
);

When(
  'envio uma requisição GET para a API de busca com um termo de {int} caracteres',
  (length) => {
    searchTerm = 'A'.repeat(length);
    const startTime = Date.now();
    ProductSearchService.searchWithLongTerm(length).then((res) => {
      response = res;
      responseTime = Date.now() - startTime;
    });
  }
);

// Validações de Status Code
Then('o status code da resposta é {int}', (statusCode) => {
  expect(response.status).to.equal(statusCode);
});

Then('o status code da resposta não é {int}', (statusCode) => {
  expect(response.status).to.not.equal(statusCode);
});

// Validações de conteúdo
Then('a resposta contém uma lista de produtos', () => {
  const products = Array.isArray(response.body) ? response.body : response.body.products || [];
  expect(products).to.be.an('array');
  expect(products.length).to.be.greaterThan(0);
});

Then('todos os produtos retornados contêm {string} no nome', (term) => {
  const products = Array.isArray(response.body) ? response.body : response.body.products || [];
  const valid = ProductSearchService.allProductsMatchTerm(products, term);
  expect(valid).to.be.true;
});

Then(
  'todos os produtos retornados contêm {string} no nome ou descrição',
  (term) => {
    const products = Array.isArray(response.body) ? response.body : response.body.products || [];
    const valid = ProductSearchService.allProductsMatchTerm(products, term);
    expect(valid).to.be.true;
  }
);

Then('nenhum produto fora do critério de busca é retornado', () => {
  const products = Array.isArray(response.body) ? response.body : response.body.products || [];
  const valid = ProductSearchService.allProductsMatchTerm(products, searchTerm);
  expect(valid).to.be.true;
});

Then('a lista de produtos não está vazia', () => {
  const products = Array.isArray(response.body) ? response.body : response.body.products || [];
  expect(products.length).to.be.greaterThan(0);
});

Then('a lista de produtos está vazia', () => {
  const products = Array.isArray(response.body) ? response.body : response.body.products || [];
  expect(products.length).to.equal(0);
});

// Validações de estrutura
Then('cada produto contém o campo {string}', (field) => {
  const products = Array.isArray(response.body) ? response.body : response.body.products || [];
  products.forEach((product) => {
    expect(product).to.have.property(field);
  });
});

// Validações de tipos
Then('o campo {string} é do tipo {string}', (field, type) => {
  const products = Array.isArray(response.body) ? response.body : response.body.products || [];
  if (products.length > 0) {
    expect(typeof products[0][field]).to.equal(type);
  }
});

// Validações de headers
Then('o header {string} contém {string}', (header, value) => {
  expect(response.headers[header.toLowerCase()]).to.include(value);
});

// Validação de tempo
Then('o tempo de resposta é inferior a {int} milissegundos', (maxTime) => {
  expect(responseTime).to.be.lessThan(maxTime);
});

// Validação de erro de servidor
Then('a resposta não contém erro de servidor', () => {
  expect(response.status).to.not.equal(500);
  expect(response.status).to.not.equal(502);
  expect(response.status).to.not.equal(503);
});

// Validação case insensitive
Then(
  'a resposta contém os mesmos resultados que a busca por {string}',
  (term) => {
    const currentProducts = Array.isArray(response.body)
      ? response.body
      : response.body.products || [];

    ProductSearchService.searchProducts(term).then((res2) => {
      const otherProducts = Array.isArray(res2.body)
        ? res2.body
        : res2.body.products || [];
      expect(currentProducts.length).to.equal(otherProducts.length);
    });
  }
);
