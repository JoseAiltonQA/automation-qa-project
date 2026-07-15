// Service Object - Trello API
// Responsável por encapsular chamadas HTTP para a API do Trello

class TrelloService {
  constructor() {
    this.baseUrl = 'https://api.trello.com';
  }

  /**
   * Consulta uma ação específica do Trello
   * @param {string} actionId - ID da ação
   * @returns {Cypress.Chainable} - Response da requisição
   */
  getAction(actionId) {
    return cy.request({
      method: 'GET',
      url: `${this.baseUrl}/1/actions/${actionId}`,
      failOnStatusCode: false,
    });
  }

  /**
   * Envia requisição POST para uma ação (cenário negativo)
   * @param {string} actionId - ID da ação
   * @returns {Cypress.Chainable}
   */
  postAction(actionId) {
    return cy.request({
      method: 'POST',
      url: `${this.baseUrl}/1/actions/${actionId}`,
      failOnStatusCode: false,
    });
  }

  /**
   * Envia requisição DELETE para uma ação (cenário negativo)
   * @param {string} actionId - ID da ação
   * @returns {Cypress.Chainable}
   */
  deleteAction(actionId) {
    return cy.request({
      method: 'DELETE',
      url: `${this.baseUrl}/1/actions/${actionId}`,
      failOnStatusCode: false,
    });
  }

  /**
   * Extrai valor de campo nested usando dot notation
   * @param {object} body - Body da resposta
   * @param {string} path - Caminho do campo (ex: "data.list.name")
   * @returns {*} - Valor do campo
   */
  getNestedField(body, path) {
    return path.split('.').reduce((obj, key) => obj && obj[key], body);
  }

  /**
   * Valida a estrutura esperada da resposta
   * @param {object} body - Body da resposta
   * @returns {boolean}
   */
  validateResponseStructure(body) {
    const requiredFields = ['id', 'idMemberCreator', 'data', 'type', 'date', 'memberCreator'];
    return requiredFields.every((field) => field in body);
  }

  /**
   * Valida a estrutura do campo data
   * @param {object} data - Objeto data da resposta
   * @returns {boolean}
   */
  validateDataStructure(data) {
    return (
      data &&
      data.list &&
      data.list.name &&
      data.list.id &&
      data.board &&
      data.board.name &&
      data.card &&
      data.card.name
    );
  }
}

export default new TrelloService();
