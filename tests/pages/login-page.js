const BasePage = require('./base-page');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    
    // SELECTORES REALES de tu aplicación (del grabador)
    this.emailInput = this.page.locator('input[name="email"]');
    this.passwordInput = this.page.locator('input[name="password"]');
    this.submitButton = this.page.getByRole('button', { name: 'Iniciar Sesión' });
    this.registerLink = this.page.getByText('Regístrate');
  }

  async navigateToLogin() {
    await this.navigateTo('http://localhost:3000/login');
  }

  async login(email, password) {
    await this.emailInput.click();
    await this.emailInput.fill(email);
    await this.passwordInput.click();
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async goToRegister() {
    await this.registerLink.click();
  }
}

module.exports = LoginPage;