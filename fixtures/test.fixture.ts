import { test as base } from '@playwright/test';
import { AsistenciaPage } from '../pages/asistencia.page';

type Fixtures = {
  asistenciaPage: AsistenciaPage;
};

export const test = base.extend<Fixtures>({

  asistenciaPage: async ({ page }, use) => {
    const asistencia = new AsistenciaPage(page);
    await asistencia.navegar();
    await use(asistencia);
  }

});

export { expect } from '@playwright/test';