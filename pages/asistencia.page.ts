import { Page, Locator } from '@playwright/test';

export class AsistenciaPage {

  readonly page: Page;
  readonly btnMiAsistencia: Locator;
  readonly estado: Locator;
  readonly nombreProfesional: Locator;
  readonly placaProfesional: Locator;

  constructor(page: Page) {
    this.page = page;

    this.btnMiAsistencia = page.locator('#miAsistencia');
    this.estado = page.locator('#estado');
    this.nombreProfesional = page.locator('#nombreProfesional');
    this.placaProfesional = page.locator('#placaProfesional');
  }

  async navegar() {
    await this.page.goto('file://' + process.cwd() + '/mock.html');
  }

   async ingresarModulo() {
      await this.btnMiAsistencia.waitFor({ state: 'visible' });
      await this.btnMiAsistencia.click();
    }

  async obtenerEstado() {
    return await this.estado.textContent();
  }

  async obtenerDatosProfesional() {
    return {
      nombre: await this.nombreProfesional.textContent(),
      placa: await this.placaProfesional.textContent()
    };
  }
}