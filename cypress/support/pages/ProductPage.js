// Page Object - Product Details Page
// Responsável por encapsular seletores e ações da página de detalhes do produto

class ProductPage {
  // Seletores
  get productName() {
    return cy.get('.product-information h2');
  }

  get productPrice() {
    return cy.get('.product-information span span');
  }

  get productCategory() {
    return cy.get('.product-information p').first();
  }

  get quantityInput() {
    return cy.get('#quantity');
  }

  get addToCartButton() {
    return cy.get('.btn.btn-default.cart');
  }

  get continueShoppingButton() {
    return cy.get('.btn.btn-success.close-modal');
  }

  get viewCartLink() {
    return cy.get('a[href="/view_cart"] u');
  }

  get addToCartOverlay() {
    return cy.get('.product-overlay .overlay-content .add-to-cart');
  }

  // Ações
  visit(productId = 1) {
    cy.visit(`/product_details/${productId}`);
    return this;
  }

  setQuantity(quantity) {
    this.quantityInput.clear().type(String(quantity));
    return this;
  }

  addToCart() {
    this.addToCartButton.click();
    return this;
  }

  continueShopping() {
    this.continueShoppingButton.click();
    return this;
  }

  viewCart() {
    this.viewCartLink.click();
    return this;
  }

  addProductByNameFromList(productName) {
    cy.get('.features_items .productinfo p')
      .contains(productName)
      .parents('.product-image-wrapper')
      .find('.add-to-cart')
      .first()
      .click();
    return this;
  }

  addProductByHover(productName) {
    cy.get('.features_items .productinfo p')
      .contains(productName)
      .parents('.single-products')
      .trigger('mouseover');

    cy.get('.features_items .product-overlay')
      .filter(':visible')
      .find('.add-to-cart')
      .click();
    return this;
  }

  // Validações
  assertProductName(name) {
    this.productName.should('contain', name);
    return this;
  }

  assertProductHasPrice() {
    this.productPrice.invoke('text').should('not.be.empty');
    return this;
  }

  assertQuantity(expected) {
    this.quantityInput.should('have.value', String(expected));
    return this;
  }
}

export default new ProductPage();
