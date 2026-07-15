// Base Service Object
// Princípio: Single Responsibility (só lida com HTTP)
// Princípio: Open/Closed (extensível por herança)
// Princípio: DRY (padrões de request centralizados)

class BaseService {
  /**
   * @param {string} baseUrl - URL base da API
   */
  constructor(baseUrl) {
    if (!baseUrl) {
      throw new Error(`${this.constructor.name} deve receber baseUrl no construtor`);
    }
    this.baseUrl = baseUrl;
  }

  /**
   * Realiza requisição GET.
   * @param {string} path - Path relativo à baseUrl
   * @param {object} queryParams - Query string params
   * @param {object} options - Opções adicionais do cy.request
   * @returns {Cypress.Chainable}
   */
  get(path = '', queryParams = {}, options = {}) {
    return cy.request({
      method: 'GET',
      url: `${this.baseUrl}${path}`,
      qs: queryParams,
      failOnStatusCode: false,
      timeout: 15000,
      ...options,
    });
  }

  /**
   * Realiza requisição POST.
   * @param {string} path - Path relativo à baseUrl
   * @param {object} body - Body da requisição
   * @param {object} options - Opções adicionais
   * @returns {Cypress.Chainable}
   */
  post(path = '', body = {}, options = {}) {
    return cy.request({
      method: 'POST',
      url: `${this.baseUrl}${path}`,
      body,
      failOnStatusCode: false,
      timeout: 15000,
      ...options,
    });
  }

  /**
   * Realiza requisição DELETE.
   * @param {string} path - Path relativo à baseUrl
   * @param {object} options - Opções adicionais
   * @returns {Cypress.Chainable}
   */
  delete(path = '', options = {}) {
    return cy.request({
      method: 'DELETE',
      url: `${this.baseUrl}${path}`,
      failOnStatusCode: false,
      timeout: 15000,
      ...options,
    });
  }

  /**
   * Extrai valor de campo nested usando dot notation.
   * @param {object} obj - Objeto fonte
   * @param {string} path - Caminho (ex: "data.list.name")
   * @returns {*}
   */
  getNestedField(obj, path) {
    return path.split('.').reduce((acc, key) => acc && acc[key], obj);
  }

  /**
   * Valida que um campo existe no objeto.
   * @param {object} obj - Objeto a verificar
   * @param {string} field - Nome do campo
   * @returns {boolean}
   */
  hasField(obj, field) {
    return field in obj;
  }
}

export default BaseService;
