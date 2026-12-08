# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-04.spec.js >> CP-04 - Solicitar una cotización desde el catálogo
- Location: tests\CP-04.spec.js:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Cotización solicitada para Plan Balance 2000.')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Cotización solicitada para Plan Balance 2000.') with timeout 5000ms
  - waiting for getByText('Cotización solicitada para Plan Balance 2000.')

```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | 
  3  | test('CP-04 - Solicitar una cotización desde el catálogo', async ({ page, qa }) => {
  4  |   const patient = await qa.createPatient();
  5  |   const template = await qa.createTemplate();
  6  |   await qa.login(page, patient);
  7  |   await page.goto('/paciente/catalogo');
  8  |   const card = page.locator('.card').filter({ hasText: template.nombre });
  9  |   await card.getByRole('button', { name: 'Ver Detalles' }).click();
  10 |   await page.getByRole('button', { name: 'Generar Cotización' }).click();
> 11 |   await expect(page.getByText(`Cotización solicitada para ${template.nombre}.`, { exact: false })).toBeVisible();
     |                                                                                                    ^ Error: expect(locator).toBeVisible() failed
  12 |   await expect.poll(async () => {
  13 |     const { data, error } = await qa.db.from('cotizaciones').select('*').eq('pacienteId', patient.id);
  14 |     if (error) throw error;
  15 |     return data.length;
  16 |   }).toBe(1);
  17 |   const { data: quotes, error } = await qa.db.from('cotizaciones').select('*').eq('pacienteId', patient.id);
  18 |   if (error) throw error;
  19 |   expect(quotes[0]).toMatchObject({ plantillaId: template.id, planNombre: template.nombre, estado: 'Pendiente' });
  20 |   expect(Number(quotes[0].precio)).toBe(49.99);
  21 |   expect(Math.abs(new Date(quotes[0].fechaExpiracion) - new Date(quotes[0].fecha) - 168 * 3600000)).toBeLessThan(10000);
  22 |   const notifications = await qa.db.from('notificaciones').select('tipo,pacienteId').eq('pacienteId', patient.id).eq('tipo', 'cotizacion_creada');
  23 |   if (notifications.error) throw notifications.error;
  24 |   expect(notifications.data).toHaveLength(1);
  25 | });
  26 | 
```