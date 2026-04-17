import { test, expect } from '@playwright/test';

test('Validar estado y datos del profesional', async ({ page }) => {

  await page.goto('file://' + process.cwd() + '/mock.html');

  // Login
  await page.fill('#usuario', 'test');
  await page.fill('#clave', '123');
  await page.click('#btnLogin');

  // Validar estado visible
  const estadoLocator = page.locator('#estado');
  await expect(estadoLocator).toBeVisible();

  const estadoInicial = await estadoLocator.textContent();
  console.log("Estado inicial:", estadoInicial);

  expect(estadoInicial).toContain("En camino");

  // Validar datos profesional
  const nombre = await page.locator('#nombre').textContent();
  const placa = await page.locator('#placa').textContent();

  console.log("Nombre:", nombre);
  console.log("Placa:", placa);

  expect(nombre).toBe('Juan Pérez');
  expect(placa).toBe('XYZ789');

  // Esperar cambio de estado
  await page.waitForTimeout(4000);

  const estadoFinal = await estadoLocator.textContent();
  console.log("Estado final:", estadoFinal);

  expect(estadoFinal).toContain("Finalizado");
});