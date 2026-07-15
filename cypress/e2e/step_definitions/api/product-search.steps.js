import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import ProductSearchService from '../../../support/services/ProductSearchService';
import state from './shared-state';

// ---------------------------------------------------------------------------
// AÇÕES
// ---------------------------------------------------------------------------

When(
  'envio uma requisição GET para a API de busca com o termo {string}',
  (term) => {
    state.searchTerm = term;
    const startTime = Date.now();
    ProductSearchService.searchProducts(term).then((res) => {
      state.response = res;
      state.responseTime = Date.now() - startTime;
    });
  }
);

When(
  'envio uma requisição GET para a API de busca com um termo de {int} caracteres',
  (length) => {
    state.searchTerm = 'A'.repeat(length);
    const startTime = Date.now();
    ProductSearchService.searchWithLongTerm(length).then((res) => {
      state.response = res;
      state.responseTime = Date.now() - startTime;
    });
  }
);

// ---------------------------------------------------------------------------
// VALIDAÇÕES - CONTEÚDO
// ---------------------------------------------------------------------------

Then('a resposta contém uma lista de produtos', () => {
  const products = ProductSearchService.extractProducts(state.response.body);
  expect(products).to.be.an('array');
  expect(products.length).to.be.greaterThan(0);
});

Then('todos os produtos retornados contêm {string} no nome', (term) => {
  const products = ProductSearchService.extractProducts(state.response.body);
  expect(ProductSearchService.allProductsMatchTerm(products, term)).to.be.true;
});

Then(
  'todos os produtos retornados contêm {string} no nome ou descrição',
  (term) => {
    const products = ProductSearchService.extractProducts(state.response.body);
    expect(ProductSearchService.allProductsMatchTerm(products, term)).to.be.true;
  }
);

Then('nenhum produto fora do critério de busca é retornado', () => {
  const products = ProductSearchService.extractProducts(state.response.body);
  expect(ProductSearchService.allProductsMatchTerm(products, state.searchTerm)).to.be.true;
});

Then('a lista de produtos não está vazia', () => {
  const products = ProductSearchService.extractProducts(state.response.body);
  expect(products.length).to.be.greaterThan(0);
});

Then('a lista de produtos está vazia', () => {
  const products = ProductSearchService.extractProducts(state.response.body);
  expect(products.length).to.equal(0);
});

// ---------------------------------------------------------------------------
// VALIDAÇÕES - ESTRUTURA E TIPOS (específicas de product search)
// ---------------------------------------------------------------------------

Then('cada produto contém o campo {string}', (field) => {
  const products = ProductSearchService.extractProducts(state.response.body);
  products.forEach((product) => {
    expect(product).to.have.property(field);
  });
});

Then('o campo do produto {string} é do tipo {string}', (field, type) => {
  const products = ProductSearchService.extractProducts(state.response.body);
  if (products.length > 0) {
    expect(typeof products[0][field]).to.equal(type);
  }
});

// ---------------------------------------------------------------------------
// VALIDAÇÕES - SEGURANÇA
// ---------------------------------------------------------------------------

Then('a resposta não contém erro de servidor', () => {
  const serverErrors = [500, 502, 503];
  expect(serverErrors).to.not.include(state.response.status);
});

// ---------------------------------------------------------------------------
// VALIDAÇÕES - COMPARAÇÃO
// ---------------------------------------------------------------------------

Then(
  'a resposta contém os mesmos resultados que a busca por {string}',
  (term) => {
    const currentProducts = ProductSearchService.extractProducts(state.response.body);
    ProductSearchService.searchProducts(term).then((res2) => {
      const otherProducts = ProductSearchService.extractProducts(res2.body);
      expect(currentProducts.length).to.equal(otherProducts.length);
    });
  }
);
