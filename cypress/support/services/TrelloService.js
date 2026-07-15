import BaseService from './BaseService';

// Service Object - Trello API
// Princípio: Single Responsibility (apenas ações do Trello)
// Princípio: Liskov Substitution (pode ser usado onde BaseService é esperado)

class TrelloService extends BaseService {
  constructor() {
    super('https://api.trello.com');
  }

  /**
   * Consulta uma ação específica do Trello.
   * @param {string} actionId - ID da ação
   * @returns {Cypress.Chainable}
   */
  getAction(actionId) {
    return this.get(`/1/actions/${actionId}`);
  }

  /**
   * Envia requisição POST para uma ação (cenário negativo).
   * @param {string} actionId - ID da ação
   * @returns {Cypress.Chainable}
   */
  postAction(actionId) {
    return this.post(`/1/actions/${actionId}`);
  }

  /**
   * Envia requisição DELETE para uma ação (cenário negativo).
   * @param {string} actionId - ID da ação
   * @returns {Cypress.Chainable}
   */
  deleteAction(actionId) {
    return this.delete(`/1/actions/${actionId}`);
  }

  /**
   * Valida a estrutura esperada da resposta.
   * @param {object} body - Body da resposta
   * @returns {boolean}
   */
  validateResponseStructure(body) {
    const requiredFields = ['id', 'idMemberCreator', 'data', 'type', 'date', 'memberCreator'];
    return requiredFields.every((field) => this.hasField(body, field));
  }

  /**
   * Valida a estrutura do campo data.
   * @param {object} data - Objeto data da resposta
   * @returns {boolean}
   */
  validateDataStructure(data) {
    return Boolean(
      data &&
      data.list && data.list.name && data.list.id &&
      data.board && data.board.name &&
      data.card && data.card.name
    );
  }
}

export default new TrelloService();
