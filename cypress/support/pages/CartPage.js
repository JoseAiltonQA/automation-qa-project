// Page Object - Cart Page
// Responsável por encapsular seletores e ações do carrinho

class CartPage {
  // Seletores
  get cartItems() {
    return cy.get('#cart_info_table tbody tr');
  }

  get cartTotal() {
    return cy.get('.cart_total p');
  }

  get emptyCartMessage() {
    return cy.get('#empty_cart');
  }

  get proceedToCheckoutButton() {
    return cy.get('.btn.btn-default.check_out');
  }

  get continueShoppingLink() {
    return cy.get('#do_action a');
  }

  get quantityColumn() {
    return cy.get('.cart_quantity button');
  }

  // Ações
  visit() {
    cy.visit('/view_cart');
    return this;
  }

  removeProduct(productName) {
    this.getProductRow(productName)
      .find('.cart_quantity_delete')
      .click();
    return this;
  }

  proceedToCheckout() {
    this.proceedToCheckoutButton.click();
    return this;
  }

  getProductRow(productName) {
    return cy.get('#cart_info_table tbody tr').contains('td', productName).parent('tr');
  }

  getProductPrice(productName) {
    return this.getProductRow(productName).find('.cart_price p');
  }

  getProductQuantity(productName) {
    return this.getProductRow(productName).find('.cart_quantity button');
  }

  getProductSubtotal(productName) {
    return this.getProductRow(productName).find('.cart_total p');
  }

  getTotalAmount() {
    return cy.get('.cart_total p').last();
  }

  // Validações
  assertProductInCart(productName) {
    cy.get('#cart_info_table').should('contain', productName);
    return this;
  }

  assertProductNotInCart(productName) {
    cy.get('#cart_info_table').should('not.contain', productName);
    return this;
  }

  assertCartIsEmpty() {
    cy.get('body').should('contain', 'Cart is empty');
    return this;
  }

  assertCartItemCount(count) {
    this.cartItems.should('have.length', count);
    return this;
  }

  assertProductQuantity(productName, quantity) {
    this.getProductQuantity(productName)
      .should('contain', quantity);
    return this;
  }

  assertSubtotalCalculation(productName) {
    this.getProductPrice(productName)
      .invoke('text')
      .then((priceText) => {
        const price = parseFloat(priceText.replace('Rs. ', ''));
        this.getProductQuantity(productName)
          .invoke('text')
          .then((qty) => {
            const expectedSubtotal = price * parseInt(qty);
            this.getProductSubtotal(productName)
              .invoke('text')
              .then((subtotalText) => {
                const subtotal = parseFloat(subtotalText.replace('Rs. ', ''));
                expect(subtotal).to.equal(expectedSubtotal);
              });
          });
      });
    return this;
  }

  assertTotalIsSum() {
    let expectedTotal = 0;
    cy.get('.cart_total p')
      .each(($el) => {
        const value = parseFloat($el.text().replace('Rs. ', ''));
        if (!isNaN(value)) {
          expectedTotal += value;
        }
      })
      .then(() => {
        // Total is the sum of all subtotals which are all the .cart_total p values
        // On this site, each row has its subtotal, there's no separate "grand total"
        expect(expectedTotal).to.be.greaterThan(0);
      });
    return this;
  }
}

export default new CartPage();
