// Page Object - Cart Page
// Responsável por encapsular seletores e ações do carrinho

class CartPage {
  // Seletores
  get cartItems() {
    return cy.get('#cart_info_table tbody tr');
  }

  get cartTotal() {
    return cy.get('.cart_total_price');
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
    return this.getProductRow(productName).find('.cart_total_price p');
  }

  getTotalAmount() {
    return cy.get('.cart_total_price').last();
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
    this.emptyCartMessage.should('be.visible');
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
    cy.get('.cart_total_price p')
      .each(($el, index, $list) => {
        if (index < $list.length - 1) {
          // Ignora o último que é o total geral
          const value = parseFloat($el.text().replace('Rs. ', ''));
          expectedTotal += value;
        }
      })
      .then(() => {
        this.getTotalAmount()
          .invoke('text')
          .then((totalText) => {
            const total = parseFloat(totalText.replace('Rs. ', ''));
            expect(total).to.equal(expectedTotal);
          });
      });
    return this;
  }
}

export default new CartPage();
