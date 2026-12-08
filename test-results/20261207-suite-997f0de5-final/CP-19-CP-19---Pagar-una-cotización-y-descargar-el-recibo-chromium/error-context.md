# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-19.spec.js >> CP-19 - Pagar una cotización y descargar el recibo
- Location: tests\CP-19.spec.js:3:1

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
  3  | test('CP-19 - Pagar una cotización y descargar el recibo', async ({ page, qa }, testInfo) => {
  4  |   const patient = await qa.createPatient();
  5  |   const template = await qa.createTemplate();
  6  |   const now = Date.now();
  7  |   const result = await qa.db.from('cotizaciones').insert({
  8  |     pacienteId: patient.id, plantillaId: template.id, planNombre: template.nombre,
  9  |     precio: 49.99, estado: 'Pendiente',
  10 |     fecha: new Date(now - 2 * 86400000).toISOString(),
  11 |     fechaExpiracion: new Date(now + 5 * 86400000).toISOString(),
  12 |   }).select().single();
  13 |   if (result.error) throw result.error;
  14 |   await qa.login(page, patient);
  15 |   await page.goto('/paciente/pagos');
> 16 |   await page.getByRole('button', { name: 'Pagar Ahora' }).click();
     |                                                           ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  17 |   await page.getByRole('button', { name: 'Mostrar Tarjetas de Prueba (Simulador)' }).click();
  18 |   await page.getByText('Visa — Siempre aprobada').click();
  19 |   await page.getByRole('button', { name: 'Pagar $49.99' }).click();
  20 |   await expect(page.getByText('¡Pago procesado exitosamente!')).toBeVisible();
  21 |   await expect(page.getByText('Comprobante de Transacción')).toBeVisible();
  22 |   await expect(page.getByText('¡Pago Exitoso!')).toBeVisible();
  23 |   await expect(page.getByText('La transacción ha sido aprobada.')).toBeVisible();
  24 |   const payments = await qa.db.from('pagos').select('*').eq('cotizacionId', result.data.id);
  25 |   if (payments.error) throw payments.error;
  26 |   expect(payments.data).toHaveLength(1);
  27 |   expect(payments.data[0].estado).toBe('Pagado');
  28 |   const quote = await qa.db.from('cotizaciones').select('estado').eq('id', result.data.id).single();
  29 |   if (quote.error) throw quote.error;
  30 |   expect(quote.data.estado).toBe('Pagada');
  31 |   await expect(page.locator('#receipt-content')).toContainText(payments.data[0].referencia);
  32 |   const downloadPromise = page.waitForEvent('download');
  33 |   await page.getByRole('button', { name: 'Descargar PDF' }).click();
  34 |   const download = await downloadPromise;
  35 |   expect(download.suggestedFilename()).toBe(`Recibo_GreenBite_${payments.data[0].referencia}.pdf`);
  36 |   await download.saveAs(testInfo.outputPath(download.suggestedFilename()));
  37 |   await testInfo.attach('Recibo de pago', { path: testInfo.outputPath(download.suggestedFilename()), contentType: 'application/pdf' });
  38 | });
  39 | 
```