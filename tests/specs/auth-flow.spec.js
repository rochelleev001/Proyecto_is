const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login-page');
const RegisterPage = require('../pages/register-page'); // ← NUEVO

test('Login con credenciales válidas', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  
  await loginPage.login('rochelleev@gmail.com', 'roch1234');
  console.log('✅ Login ejecutado');
});

test('Navegar a registro desde login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.goToRegister();
  await expect(page).toHaveURL('http://localhost:3000/register');
});

//test de registro
test('Registro de nuevo usuario', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  
  await registerPage.navigateToRegister();
  
  // Datos de prueba para registro (email único)
  const testUser = {
    name: 'Rochelle Vargas',
    email: `test${Date.now()}@example.com`, // Email único cada vez
    password: 'roch1234'
  };
  
  await registerPage.register(testUser);
  
  // Verificar que el registro fue exitoso
  // Si redirige a login después del registro:
  // await expect(page).toHaveURL(/login/);
  // Si muestra mensaje de éxito:
  // await expect(page.locator('.success-message')).toBeVisible();
  
  console.log('✅ Registro ejecutado - verifica manualmente el resultado');
});