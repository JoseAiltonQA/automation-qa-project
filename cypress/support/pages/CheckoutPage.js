// Page Object - Checkout Page
// Responsável por encapsular seletores e ações da tela de pagamento

class CheckoutPage {
  // Seletores - Endereço
  get deliveryAddress() {
    return cy.get('#address_delivery');
  }

  get billingAddress() {
    return cy.get('#address_invoice');
  }

  // Seletores - Produtos no checkout
  get checkoutProducts() {
    return cy.get('#cart_info .cart_description');
  }

  get orderComment() {
    return cy.get('.form-control');
  }

  get placeOrderButton() {
    return cy.get('a[href="/payment"]');
  }

  // Seletores - Pagamento
  get nameOnCardInput() {
    return cy.get('[data-qa="name-on-card"]');
  }

  get cardNumberInput() {
    return cy.get('[data-qa="card-number"]');
  }

  get cvcInput() {
    return cy.get('[data-qa="cvc"]');
  }

  get expiryMonthInput() {
    return cy.get('[data-qa="expiry-month"]');
  }

  get expiryYearInput() {
    return cy.get('[data-qa="expiry-year"]');
  }

  get payButton() {
    return cy.get('[data-qa="pay-button"]');
  }

  get orderConfirmation() {
    return cy.get('[data-qa="order-placed"]');
  }

  get orderSuccessMessage() {
    return cy.get('.col-sm-9.col-sm-offset-1 p');
  }

  // Seletores - Totais
  get cartTotalPrice() {
    return cy.get('.cart_total_price');
  }

  get totalAmount() {
    return cy.get('#order_total .cart_total_price p').last();
  }

  // Ações
  addComment(comment) {
    this.orderComment.clear().type(comment);
    return this;
  }

  clickPlaceOrder() {
    this.placeOrderButton.click();
    return this;
  }

  fillPaymentDetails({ name, cardNumber, cvc, expiryMonth, expiryYear }) {
    if (name) this.nameOnCardInput.clear().type(name);
    if (cardNumber) this.cardNumberInput.clear().type(cardNumber);
    if (cvc) this.cvcInput.clear().type(cvc);
    if (expiryMonth) this.expiryMonthInput.clear().type(expiryMonth);
    if (expiryYear) this.expiryYearInput.clear().type(expiryYear);
    return this;
  }

  confirmPayment() {
    this.payButton.click();
    return this;
  }

  leavePaymentFieldsEmpty() {
    // Não preenche nenhum campo
    return this;
  }

  // Validações
  assertProductInCheckout(productName) {
    cy.get('#cart_info').should('contain', productName);
    return this;
  }

  assertProductCount(count) {
    cy.get('#cart_info tbody tr').should('have.length', count);
    return this;
  }

  assertDeliveryAddressVisible() {
    this.deliveryAddress.should('be.visible');
    return this;
  }

  assertBillingAddressVisible() {
    this.billingAddress.should('be.visible');
    return this;
  }

  assertOrderPlaced() {
    this.orderConfirmation.should('be.visible');
    return this;
  }

  assertOrderSuccess() {
    cy.get('.title.text-center b')
      .should('contain', 'Order Placed');
    return this;
  }

  assertTotalMatchesCart(expectedTotal) {
    this.totalAmount
      .invoke('text')
      .then((text) => {
        const checkoutTotal = parseFloat(text.replace('Rs. ', ''));
        expect(checkoutTotal).to.equal(expectedTotal);
      });
    return this;
  }

  assertLoginRequired() {
    cy.get('.modal-body').should('be.visible');
    cy.get('.modal-body a[href="/login"]').should('exist');
    return this;
  }
}

export default new CheckoutPage();
