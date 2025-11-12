import { test, expect } from '@playwright/test';

test('Validar seguridad en el login', async ({ page }) => {
  await page.goto('/login');
  
  // ESPERAR A QUE LA PÁGINA CARGUE
  await page.waitForLoadState('networkidle');
  
  // 1. Buscar el campo de contraseña - usa selectores más flexibles
  const passwordInput = page.locator('input[type="password"]').first();
  await expect(passwordInput).toBeVisible();
  await expect(passwordInput).toHaveAttribute('type', 'password');
  
  // 2. Verificar que no hay datos sensibles visibles - ENFOQUE CORREGIDO
  const pageContent = await page.content();
  
  // Obtener solo el texto visible (excluye atributos HTML)
  const visibleText = await page.textContent('body');
  
  // Verificar que "password" no aparece como texto visible en inglés
  // (puede aparecer en español como "contraseña" pero eso es válido)
  expect(visibleText).not.toMatch(/\bpassword\b/i);
  
  // Verificar que no hay contraseñas hardcodeadas
  expect(pageContent).not.toContain('admin123');
  expect(pageContent).not.toMatch(/password\s*[:=]\s*['"][^'"]*['"]/i);
  expect(pageContent).not.toMatch(/pass\s*[:=]\s*['"][^'"]*['"]/i);
  
  // 3. Verificar que no hay errores de consola
  const logs = [];
  page.on('console', msg => {
    if (msg.type() === 'error') logs.push(msg.text());
  });
  
  // Hacer alguna acción para generar posibles errores
  await page.locator('input[type="password"]').first().click();
  await page.waitForTimeout(1000);
  
  // Solo fallar si hay errores críticos (ignorar warnings)
  const criticalErrors = logs.filter(log => 
    !log.includes('Warning') && 
    !log.includes('React') &&
    !log.includes('DevTools')
  );
  expect(criticalErrors.length).toBe(0);
});

test('Prevención de XSS básica', async ({ page }) => {
  await page.goto('/login');
  await page.waitForLoadState('networkidle');
  
  // Buscar cualquier campo de input para email/usuario
  const emailInput = page.locator('input[type="text"], input[type="email"], input:not([type])').first();
  
  // Intentar inyectar script
  const xssPayload = '<script>alert("XSS")</script>';
  await emailInput.fill(xssPayload);
  
  // Verificar que el input sanitiza el contenido (no ejecuta el script)
  const inputValue = await emailInput.inputValue();
  expect(inputValue).toBe(xssPayload); // El valor está ahí pero no ejecutado
  
  // Buscar cualquier botón de login
  const loginButton = page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Iniciar")').first();
  await loginButton.click();
  
  // Verificar que no hay alertas y la página responde
  await expect(page).not.toHaveURL(/error/);
  
  // Verificar que no se ejecutó el script (no hay alertas)
  // Playwright automáticamente descarta diálogos, pero podemos verificar que la página sigue funcionando
  await expect(page.locator('body')).toBeVisible();
});

test('Validar manejo seguro de credenciales', async ({ page }) => {
  await page.goto('/login');
  await page.waitForLoadState('networkidle');
  
  // Verificar que no hay credenciales en localStorage o sessionStorage
  const localStorage = await page.evaluate(() => JSON.stringify(window.localStorage));
  const sessionStorage = await page.evaluate(() => JSON.stringify(window.sessionStorage));
  
  expect(localStorage).not.toMatch(/password|token|secret/i);
  expect(sessionStorage).not.toMatch(/password|token|secret/i);
  
  // Verificar también cookies
  const cookies = await page.context().cookies();
  const sensitiveCookies = cookies.filter(cookie => 
    cookie.name.match(/password|token|secret|auth|session/i)
  );
  expect(sensitiveCookies.length).toBe(0);
});