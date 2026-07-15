// Page Object - Search Page
// Responsável por encapsular seletores e ações da busca de produtos

class SearchPage {
  // Seletores
  get searchInput() {
    return cy.get('#search_product');
  }

  get searchButton() {
    return cy.get('#submit_search');
  }

  get productsList() {
    return cy.get('.features_items .col-sm-4');
  }

  get productsContainer() {
    return cy.get('.features_items');
  }

  get productNames() {
    return cy.get('.features_items .productinfo p');
  }

  get productPrices() {
    return cy.get('.features_items .productinfo h2');
  }

  get productImages() {
    return cy.get('.features_items .productinfo img');
  }

  get searchedProductsTitle() {
    return cy.get('.features_items .title.text-center');
  }

  // Ações
  visit() {
    cy.visit('/products');
    return this;
  }

  search(term) {
    this.searchInput.clear();
    if (term && term.trim() !== '') {
      this.searchInput.type(term);
    }
    this.searchButton.click();
    return this;
  }

  searchLongTerm(length) {
    const term = 'A'.repeat(length);
    this.searchInput.clear().type(term, { delay: 0 });
    this.searchButton.click();
    return this;
  }

  // Validações
  assertResultsContain(term) {
    this.productNames.each(($el) => {
      cy.wrap($el)
        .invoke('text')
        .then((text) => {
          expect(text.toLowerCase()).to.include(term.toLowerCase());
        });
    });
    return this;
  }

  assertResultsCount(count) {
    this.productsList.should('have.length', count);
    return this;
  }

  assertHasResults() {
    this.productsList.should('have.length.greaterThan', 0);
    return this;
  }

  assertNoResults() {
    this.productsList.should('have.length', 0);
    return this;
  }

  assertProductsHaveNames() {
    this.productNames.each(($el) => {
      cy.wrap($el).invoke('text').should('not.be.empty');
    });
    return this;
  }

  assertProductsHavePrices() {
    this.productPrices.each(($el) => {
      cy.wrap($el).invoke('text').should('not.be.empty');
    });
    return this;
  }

  assertProductsHaveImages() {
    this.productImages.each(($el) => {
      cy.wrap($el).should('have.attr', 'src').and('not.be.empty');
    });
    return this;
  }

  assertNoScriptExecution() {
    cy.on('window:alert', () => {
      throw new Error('XSS detectado - alert executado');
    });
    return this;
  }
}

export default new SearchPage();
