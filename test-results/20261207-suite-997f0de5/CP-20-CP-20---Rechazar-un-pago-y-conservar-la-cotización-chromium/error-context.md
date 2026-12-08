# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-20.spec.js >> CP-20 - Rechazar un pago y conservar la cotización
- Location: tests\CP-20.spec.js:3:1

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Pagar Ahora' })

```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | 
  3  | test('CP-20 - Rechazar un pago y conservar la cotización', async ({ page, qa }) => {
  4  |   const patient = await qa.createPatient();
  5  |   const template = await qa.createTemplate();
  6  |   const result = await qa.db.from('cotizaciones').insert({
  7  |     pacienteId: patient.id, plantillaId: template.id, planNombre: template.nombre,
  8  |     precio: 49.99, estado: 'Pendiente', fechaExpiracion: new Date(Date.now() + 86400000).toISOString(),
  9  |   }).select().single();
  10 |   if (result.error) throw result.error;
  11 |   let downloads = 0;
  12 |   page.on('download', () => { downloads += 1; });
  13 |   await qa.login(page, patient);
  14 |   await page.goto('/paciente/pagos');
> 15 |   await page.getByRole('button', { name: 'Pagar Ahora' }).click();
     |                                                           ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  16 |   await page.getByRole('button', { name: 'Mostrar Tarjetas de Prueba (Simulador)' }).click();
  17 |   await page.getByText('Visa — Siempre rechazada').click();
  18 |   await page.getByRole('button', { name: 'Pagar $49.99' }).click();
  19 |   await expect(page.getByText('Tarjeta rechazada por el banco emisor.')).toBeVisible();
  20 |   await expect(page.getByText('Completar Pago Seguro')).toBeVisible();
  21 |   await expect(page.getByText('Comprobante de Transacción')).toHaveCount(0);
  22 |   expect(downloads).toBe(0);
  23 |   const quote = await qa.db.from('cotizaciones').select('estado').eq('id', result.data.id).single();
  24 |   if (quote.error) throw quote.error;
  25 |   expect(quote.data.estado).toBe('Pendiente');
  26 |   const payments = await qa.db.from('pagos').select('id').eq('cotizacionId', result.data.id);
  27 |   if (payments.error) throw payments.error;
  28 |   expect(payments.data).toHaveLength(0);
  29 | });
  30 | 
```