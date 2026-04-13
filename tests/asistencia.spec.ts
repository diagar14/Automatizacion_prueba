import { test, expect } from '../fixtures/test.fixture';

test.describe('Mi Asistencia - Flujo QA', () => {

  test('Validar ingreso, estado y profesional', async ({ asistenciaPage, page }) => {


    await asistenciaPage.ingresarModulo();


    await expect(asistenciaPage.estado).toBeVisible();

    const estado = await asistenciaPage.obtenerEstado();
    console.log("Estado:", estado);

    expect(estado).not.toBeNull();


    const profesional = await asistenciaPage.obtenerDatosProfesional();

    console.log("Nombre:", profesional.nombre);
    console.log("Placa:", profesional.placa);

    expect(profesional.nombre).toBe('Juan Pérez');
    expect(profesional.placa).toBe('XYZ789');

    const estadoInicial = await asistenciaPage.obtenerEstado();
    expect(estadoInicial).toContain("En camino");


    await page.waitForTimeout(4000);

    const estadoFinal = await asistenciaPage.obtenerEstado();
    expect(estadoFinal).toContain("Finalizado");
  });

});