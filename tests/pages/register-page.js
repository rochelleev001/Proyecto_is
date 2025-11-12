// tests/pages/register-page.js
const BasePage = require('./base-page');

class RegisterPage extends BasePage {
  constructor(page) {
    super(page);
    
    // SELECTORES REALES del grabador
    this.nameInput = this.page.locator('input[name="name"]');
    this.emailInput = this.page.locator('input[name="email"]');
    this.passwordInput = this.page.locator('input[name="password"]');
    this.submitButton = this.page.getByRole('button', { name: 'Registrarse' });
  }

  async navigateToRegister() {
    await this.navigateTo('http://localhost:3000/register');
  }

  async register(userData) {
    // Versión SIMPLIFICADA sin los pasos extra de CapsLock
    await this.nameInput.fill(userData.name);
    await this.emailInput.fill(userData.email);
    await this.passwordInput.fill(userData.password);
    
    // Manejar el dialog si aparece
    this.page.once('dialog', dialog => {
      console.log(`Dialog message: ${dialog.message()}`);
      dialog.dismiss().catch(() => {});
    });
    
    await this.submitButton.click();
  }
}

module.exports = RegisterPage;