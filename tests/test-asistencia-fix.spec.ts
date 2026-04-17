import { test, expect } from '@playwright/test';

test('Solicitud de asistencia médica - flujo completo', async ({ page }) => {

  await page.goto('file://' + process.cwd() + '/mock.html');

  // Login
  await page.fill('#usuario', 'usuario_test');
  await page.fill('#clave', 'clave123');
  await page.click('#btnLogin');

  // Esperar módulo
  await page.waitForSelector('#btnSolicitar');

  // Flujo
  await page.click('#btnSolicitar');
  await page.click('#tipoAsistencia');

  await page.fill('#direccion', 'Calle 123 #45-67');
  await page.click('#btnConfirmar');

  // Validación final
  const resultado = page.locator('#resultado');

  await expect(resultado).toBeVisible();
  await expect(resultado).toContainText('Solicitud creada');
});