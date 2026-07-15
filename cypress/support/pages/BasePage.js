// Base Page Object
// Princípio: Open/Closed (extensível sem modificar)
// Princípio: DRY (comportamentos comuns centralizados)

class BasePage {
  /**
   * Navega para a URL da página.
   * Subclasses devem definir this.url no construtor.
   * @returns {this}
   */
  visit() {
    if (!this.url) {
      throw new Error(`${this.constructor.name} deve definir this.url`);
    }
    cy.visit(this.url);
    return this;
  }

  /**
   * Verifica se a página carregou corretamente.
   * @param {string} selector - Seletor que indica carregamento completo
   * @returns {this}
   */
  assertPageLoaded(selector) {
    cy.get(selector).should('be.visible');
    return this;
  }

  /**
   * Aguarda elemento estar visível antes de interagir.
   * @param {string} selector - Seletor CSS
   * @param {number} timeout - Timeout em ms
   * @returns {Cypress.Chainable}
   */
  waitForElement(selector, timeout = 10000) {
    return cy.get(selector, { timeout }).should('be.visible');
  }

  /**
   * Valida que a URL contém o path esperado.
   * @param {string} path - Path esperado na URL
   * @returns {this}
   */
  assertUrl(path) {
    cy.url().should('include', path);
    return this;
  }

  /**
   * Verifica se o texto existe na página.
   * @param {string} text - Texto esperado
   * @returns {this}
   */
  assertTextVisible(text) {
    cy.get('body').should('contain', text);
    return this;
  }
}

export default BasePage;
