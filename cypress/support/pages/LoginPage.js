// Page Object - Login Page
// Responsável por encapsular seletores e ações da página de login

class LoginPage {
  // Seletores
  get emailInput() {
    return cy.get('[data-qa="login-email"]');
  }

  get passwordInput() {
    return cy.get('[data-qa="login-password"]');
  }

  get loginButton() {
    return cy.get('[data-qa="login-button"]');
  }

  get errorMessage() {
    return cy.get('.login-form p[style*="color: red"]');
  }

  get loggedInUser() {
    return cy.get('a').contains('Logged in as');
  }

  get logoutButton() {
    return cy.get('a[href="/logout"]');
  }

  get signupNameInput() {
    return cy.get('[data-qa="signup-name"]');
  }

  get signupEmailInput() {
    return cy.get('[data-qa="signup-email"]');
  }

  // Ações
  visit() {
    cy.visit('/login');
    return this;
  }

  fillEmail(email) {
    this.emailInput.clear().type(email);
    return this;
  }

  fillPassword(password) {
    this.passwordInput.clear().type(password);
    return this;
  }

  clickLogin() {
    this.loginButton.click();
    return this;
  }

  login(email, password) {
    this.visit();
    this.fillEmail(email);
    this.fillPassword(password);
    this.clickLogin();
    return this;
  }

  logout() {
    this.logoutButton.click();
    return this;
  }

  // Validações
  assertLoggedIn() {
    this.loggedInUser.should('be.visible');
    return this;
  }

  assertErrorMessage(message) {
    this.errorMessage.should('be.visible').and('contain', message);
    return this;
  }

  assertOnLoginPage() {
    cy.url().should('include', '/login');
    return this;
  }

  assertFieldValidation() {
    // HTML5 validation - verifica se campo obrigatório está inválido
    this.emailInput.then(($el) => {
      expect($el[0].validationMessage).to.not.be.empty;
    });
    return this;
  }
}

export default new LoginPage();
