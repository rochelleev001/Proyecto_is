import { test, expect } from '@playwright/test';

test('Medir performance del login', async ({ page }) => {
  // Navegar a la página de login
  const startTime = Date.now();
  await page.goto('/login');
  
  // Esperar a que la página cargue completamente
  await page.waitForLoadState('networkidle');
  
  const loadTime = Date.now() - startTime;
  
  // Verificar que el tiempo de carga sea aceptable (menos de 5 segundos)
  console.log(`Tiempo de carga: ${loadTime}ms`);
  expect(loadTime).toBeLessThan(5000);
  
  // Verificar que la página es interactiva (elementos visibles)
  const anyInput = page.locator('input').first();
  await expect(anyInput).toBeVisible({ timeout: 5000 });
  
  // Medir métricas de performance del navegador con manejo de errores
  const metrics = await page.evaluate(() => {
    const navigation = performance.getEntriesByType('navigation')[0];
    
    // Manejar casos donde las métricas pueden no estar disponibles
    const getFirstPaint = () => {
      const fp = performance.getEntriesByName('first-paint')[0];
      return fp ? fp.startTime : 0;
    };
    
    const getFirstContentfulPaint = () => {
      const fcp = performance.getEntriesByName('first-contentful-paint')[0];
      return fcp ? fcp.startTime : 0;
    };
    
    return {
      loadTime: navigation ? navigation.loadEventEnd - navigation.navigationStart : 0,
      domContentLoaded: navigation ? navigation.domContentLoadedEventEnd - navigation.navigationStart : 0,
      firstPaint: getFirstPaint(),
      firstContentfulPaint: getFirstContentfulPaint(),
    };
  });
  
  console.log('Métricas de performance:', metrics);
  
  // Asegurar que el DOM está listo en menos de 3 segundos
  // Solo verificar si la métrica es válida (no NaN)
  if (!isNaN(metrics.domContentLoaded) && metrics.domContentLoaded > 0) {
    expect(metrics.domContentLoaded).toBeLessThan(3000);
  } else {
    console.log('Métrica domContentLoaded no disponible, usando tiempo de carga total');
    expect(loadTime).toBeLessThan(3000);
  }
});