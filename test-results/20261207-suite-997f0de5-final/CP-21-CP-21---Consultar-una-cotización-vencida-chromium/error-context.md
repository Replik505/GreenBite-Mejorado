# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-21.spec.js >> CP-21 - Consultar una cotización vencida
- Location: tests\CP-21.spec.js:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'Cotizaciones Pendientes (0)' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: 'Cotizaciones Pendientes (0)' }) with timeout 5000ms
  - waiting for getByRole('button', { name: 'Cotizaciones Pendientes (0)' })

```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | 
  3  | test('CP-21 - Consultar una cotización vencida', async ({ page, qa }) => {
  4  |   const patient = await qa.createPatient();
  5  |   const template = await qa.createTemplate();
  6  |   const result = await qa.db.from('cotizaciones').insert({
  7  |     pacienteId: patient.id, plantillaId: template.id, planNombre: template.nombre,
  8  |     precio: 49.99, estado: 'Pendiente',
  9  |     fecha: '2026-12-01T09:00:00-05:00',
  10 |     fechaExpiracion: '2026-12-08T09:00:00-05:00',
  11 |   }).select().single();
  12 |   if (result.error) throw result.error;
  13 |   await page.clock.setFixedTime(new Date('2026-12-08T09:01:00-05:00'));
  14 |   let downloads = 0;
  15 |   page.on('download', () => { downloads += 1; });
  16 |   await qa.login(page, patient);
  17 |   await page.goto('/paciente/pagos');
> 18 |   await expect(page.getByRole('button', { name: 'Cotizaciones Pendientes (0)' })).toBeVisible();
     |                                                                                   ^ Error: expect(locator).toBeVisible() failed
  19 |   await expect(page.getByRole('button', { name: 'Pagar Ahora' })).toHaveCount(0);
  20 |   await expect(page.getByText('Completar Pago Seguro')).toHaveCount(0);
  21 |   await expect(page.getByText('Comprobante de Transacción')).toHaveCount(0);
  22 |   expect(downloads).toBe(0);
  23 |   await expect.poll(async () => {
  24 |     const { data, error } = await qa.db.from('cotizaciones').select('estado').eq('id', result.data.id).single();
  25 |     if (error) throw error;
  26 |     return data.estado;
  27 |   }).toBe('Expirada');
  28 |   const payments = await qa.db.from('pagos').select('id').eq('cotizacionId', result.data.id);
  29 |   if (payments.error) throw payments.error;
  30 |   expect(payments.data).toHaveLength(0);
  31 | });
  32 | 
```