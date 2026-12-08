# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-06.spec.js >> CP-06 - Gestionar el rechazo de una cotización
- Location: tests\CP-06.spec.js:3:1

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('.card').filter({ hasText: 'Plan Balance 2000' }).getByRole('button', { name: 'Ver Detalles' })

```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | 
  3  | test('CP-06 - Gestionar el rechazo de una cotización', async ({ page, qa }) => {
  4  |   const patient = await qa.createPatient();
  5  |   const template = await qa.createTemplate();
  6  |   await qa.login(page, patient);
  7  |   await page.route('**/rest/v1/cotizaciones*', async route => {
  8  |     if (route.request().method() === 'POST') {
  9  |       await route.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ message: 'Inserción QA rechazada' }) });
  10 |     } else {
  11 |       await route.fallback();
  12 |     }
  13 |   });
  14 |   await page.goto('/paciente/catalogo');
> 15 |   await page.locator('.card').filter({ hasText: template.nombre }).getByRole('button', { name: 'Ver Detalles' }).click();
     |                                                                                                                  ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  16 |   await page.getByRole('button', { name: 'Generar Cotización' }).click();
  17 |   await expect(page.getByText('Inserción QA rechazada')).toBeVisible();
  18 |   await expect(page.getByText('Cotización solicitada para', { exact: false })).toHaveCount(0);
  19 |   for (const table of ['cotizaciones', 'notificaciones']) {
  20 |     const { data, error } = await qa.db.from(table).select('id').eq('pacienteId', patient.id);
  21 |     if (error) throw error;
  22 |     expect(data).toHaveLength(0);
  23 |   }
  24 | });
  25 | 
```