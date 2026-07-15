import BaseService from './BaseService';

// Service Object - Product Search API (Advantage Online Shopping)
// Princípio: Single Responsibility (apenas busca de produtos)
// Princípio: Liskov Substitution (pode ser usado onde BaseService é esperado)

class ProductSearchService extends BaseService {
  constructor() {
    super('https://www.advantageonlineshopping.com/catalog/api/v1/products');
  }

  /**
   * Busca produtos por termo.
   * @param {string} searchTerm - Termo de busca
   * @returns {Cypress.Chainable}
   */
  searchProducts(searchTerm) {
    return this.get('/search', { name: searchTerm });
  }

  /**
   * Busca com termo de tamanho específico.
   * @param {number} length - Quantidade de caracteres
   * @returns {Cypress.Chainable}
   */
  searchWithLongTerm(length) {
    const term = 'A'.repeat(length);
    return this.searchProducts(term);
  }

  /**
   * Extrai lista de produtos do response body.
   * Lida com diferentes formatos de resposta da API:
   * - Array de categorias com products dentro: [{categoryId, products:[...]}]
   * - Array direto de produtos: [{productId, ...}]
   * - Objeto com campo products: {products: [...]}
   * @param {object|Array} body - Response body
   * @returns {Array}
   */
  extractProducts(body) {
    if (!body) return [];

    // Formato: array de categorias [{categoryId, products:[...]}]
    if (Array.isArray(body) && body.length > 0 && body[0].products) {
      return body.reduce((all, category) => all.concat(category.products || []), []);
    }

    // Formato: array direto de produtos
    if (Array.isArray(body)) return body;

    // Formato: objeto com campo products
    if (body.products) return body.products;

    return [];
  }

  /**
   * Valida que todos os produtos contêm o termo buscado.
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
   * Valida estrutura mínima do produto.
   * @param {object} product - Objeto produto
   * @returns {boolean}
   */
  validateProductStructure(product) {
    const requiredFields = ['productId', 'productName', 'price', 'categoryId'];
    return requiredFields.every((field) => this.hasField(product, field));
  }

  /**
   * Valida tipos dos campos do produto.
   * @param {object} product - Objeto produto
   * @returns {object} - Mapa campo → resultado booleano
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
