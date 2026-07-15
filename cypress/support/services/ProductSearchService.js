// Service Object - Product Search API (Advantage Online Shopping)
// Responsável por encapsular chamadas HTTP para a API de busca de produtos

class ProductSearchService {
  constructor() {
    this.baseUrl = 'https://www.advantageonlineshopping.com/catalog/api/v1/products';
  }

  /**
   * Busca produtos por termo
   * @param {string} searchTerm - Termo de busca
   * @returns {Cypress.Chainable} - Response da requisição
   */
  searchProducts(searchTerm) {
    return cy.request({
      method: 'GET',
      url: `${this.baseUrl}/search`,
      qs: { name: searchTerm },
      failOnStatusCode: false,
      timeout: 15000,
    });
  }

  /**
   * Busca com termo longo
   * @param {number} length - Quantidade de caracteres
   * @returns {Cypress.Chainable}
   */
  searchWithLongTerm(length) {
    const term = 'A'.repeat(length);
    return this.searchProducts(term);
  }

  /**
   * Valida que todos os produtos contêm o termo buscado
   * @param {Array} products - Lista de produtos
   * @param {string} term - Termo buscado
   * @returns {boolean}
   */
  allProductsMatchTerm(products, term) {
    if (!products || products.length === 0) return true;
    const lowerTerm = term.toLowerCase();
    return products.every((product) => {
      const name = (product.productName || product.name || '').toLowerCase();
      const description = (product.description || '').toLowerCase();
      return name.includes(lowerTerm) || description.includes(lowerTerm);
    });
  }

  /**
   * Valida estrutura do produto
   * @param {object} product - Objeto produto
   * @returns {boolean}
   */
  validateProductStructure(product) {
    const requiredFields = ['productId', 'productName', 'price', 'categoryId'];
    return requiredFields.every((field) => field in product);
  }

  /**
   * Valida tipos dos campos do produto
   * @param {object} product - Objeto produto
   * @returns {object} - Resultado da validação por campo
   */
  validateProductFieldTypes(product) {
    return {
      productId: typeof product.productId === 'number',
      productName: typeof product.productName === 'string',
      price: typeof product.price === 'number',
      categoryId: typeof product.categoryId === 'number' || typeof product.categoryId === 'string',
    };
  }
}

export default new ProductSearchService();
