import { test, expect } from '@playwright/test';

test('Solicitud de asistencia médica - flujo completo (FIX)', async ({ page }) => {


  await page.goto('file://' + process.cwd() + '/mock.html');


  await page.locator('#usuario').fill('usuario_test');
  await page.locator('#clave').fill('clave123');
  await page.locator('#btnLogin').click();


  await page.waitForSelector('#btnSolicitar');


  await page.locator('#btnSolicitar').click();
  await page.locator('#tipoAsistencia').click();


  await page.locator('#direccion').fill('Calle 123 #45-67');


  await page.locator('#btnConfirmar').click();


  const resultado = page.locator('#resultado');

  await expect(resultado).toBeVisible();
  await expect(resultado).toContainText('Solicitud creada');

});