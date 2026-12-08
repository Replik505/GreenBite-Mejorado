# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-17.spec.js >> CP-17 - Consultar Mis Dietas sin plan activo
- Location: tests\CP-17.spec.js:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Sin plan nutricional activo')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Sin plan nutricional activo') with timeout 5000ms
  - waiting for getByText('Sin plan nutricional activo')

```

```yaml
- complementary:
  - link "🍏 GreenBite":
    - /url: /paciente
  - text: Mi Espacio
  - link "Inicio":
    - /url: /paciente
  - link "Mi Perfil de Salud":
    - /url: /paciente/perfil
  - link "Mis Dietas":
    - /url: /paciente/dietas
  - link "Historial de Pagos":
    - /url: /paciente/pagos
  - text: Explorar
  - link "Catálogo de Planes":
    - /url: /paciente/catalogo
  - link "Cerrar Sesión":
    - /url: "#"
- main:
  - text: Mi Plan Nutricional 🔔 Paciente QA Paciente Registrado PQ
  - heading [level=1]
  - text: "Asignado el: Invalid Date Cumplimiento del Lunes de comidas (%)"
  - button "Lunes"
  - button "Martes"
  - button "Miércoles"
  - button "Jueves"
  - button "Viernes"
  - button "Sábado"
  - button "Domingo"
  - text: No hay comidas asignadas para este día.
```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | 
  3  | test('CP-17 - Consultar Mis Dietas sin plan activo', async ({ page, qa }) => {
  4  |   const patient = await qa.createPatient();
  5  |   await qa.login(page, patient);
  6  |   const response = page.waitForResponse(response =>
  7  |     response.url().includes('/rest/v1/planes') && response.request().method() === 'GET'
  8  |   );
  9  |   await page.goto('/paciente/dietas');
  10 |   expect([200, 406]).toContain((await response).status());
> 11 |   await expect(page.getByText('Sin plan nutricional activo')).toBeVisible();
     |                                                               ^ Error: expect(locator).toBeVisible() failed
  12 |   await expect(page.getByText('Actualmente no tienes ningún plan asignado o activo.', { exact: false })).toBeVisible();
  13 |   await expect(page.getByText('Cumplimiento del', { exact: false })).toHaveCount(0);
  14 |   await expect(page.getByRole('button', { name: 'Lunes' })).toHaveCount(0);
  15 |   await page.getByRole('link', { name: 'Explorar Catálogo' }).click();
  16 |   await expect(page).toHaveURL(/\/paciente\/catalogo$/);
  17 | });
  18 | 
```