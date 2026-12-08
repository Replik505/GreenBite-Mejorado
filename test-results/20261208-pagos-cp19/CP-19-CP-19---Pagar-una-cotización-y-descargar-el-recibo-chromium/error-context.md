# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-19.spec.js >> CP-19 - Pagar una cotización y descargar el recibo
- Location: tests\CP-19.spec.js:5:1

# Error details

```
TypeError: pdf.destroy is not a function
```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - generic [ref=f1e3]:
    - complementary [ref=f1e4]:
      - link "🍏 GreenBite" [ref=f1e5] [cursor=pointer]:
        - /url: /paciente
      - generic [ref=f1e6]:
        - generic [ref=f1e7]: Mi Espacio
        - link "Inicio" [ref=f1e8] [cursor=pointer]:
          - /url: /paciente
        - link "Mi Perfil de Salud" [ref=f1e9] [cursor=pointer]:
          - /url: /paciente/perfil
        - link "Mis Dietas" [ref=f1e10] [cursor=pointer]:
          - /url: /paciente/dietas
        - link "Historial de Pagos" [ref=f1e11] [cursor=pointer]:
          - /url: /paciente/pagos
        - generic [ref=f1e12]: Explorar
        - link "Catálogo de Planes" [ref=f1e13] [cursor=pointer]:
          - /url: /paciente/catalogo
      - link "Cerrar Sesión" [ref=f1e15] [cursor=pointer]:
        - /url: "#"
    - main [ref=f1e16]:
      - generic [ref=f1e17]:
        - generic [ref=f1e18]: Cotizaciones y Pagos
        - generic [ref=f1e19]:
          - generic [ref=f1e20]: 🔔
          - generic [ref=f1e22]:
            - generic [ref=f1e23]:
              - generic [ref=f1e24]: Paciente QA
              - generic [ref=f1e25]: Paciente Registrado
            - generic [ref=f1e26]: PQ
      - generic [ref=f1e27]:
        - generic [ref=f1e28]:
          - button "Cotizaciones Pendientes (0)" [ref=f1e29]
          - button "Historial de Pagos" [ref=f1e30]
        - table [ref=f1e33]:
          - rowgroup [ref=f1e34]:
            - row [ref=f1e35]:
              - columnheader "Referencia" [ref=f1e36]
              - columnheader "Fecha" [ref=f1e37]
              - columnheader "Plan Nutricional" [ref=f1e38]
              - columnheader "Método" [ref=f1e39]
              - columnheader "Monto" [ref=f1e40]
              - columnheader "Estado" [ref=f1e41]
              - columnheader "Acción" [ref=f1e42]
          - rowgroup [ref=f1e43]:
            - row [ref=f1e44]:
              - cell [ref=f1e45]:
                - strong [ref=f1e46]: GB-MXE4UWXR-DU85
              - cell "12/7/2026" [ref=f1e47]
              - cell "Plan Balance 2000" [ref=f1e48]
              - cell "Tarjeta •••• 4242" [ref=f1e49]
              - cell "$49.99" [ref=f1e50]
              - cell "Pagado" [ref=f1e51]
              - cell [ref=f1e53]:
                - button "Ver Recibo" [ref=f1e54] [cursor=pointer]
    - generic [ref=f1e56]:
      - generic [ref=f1e57]:
        - heading "Comprobante de Transacción" [level=2] [ref=f1e58]
        - button "×" [ref=f1e59] [cursor=pointer]
      - generic [ref=f1e60]:
        - generic [ref=f1e61]:
          - generic [ref=f1e62]:
            - generic [ref=f1e63]: ✅
            - heading "¡Pago Exitoso!" [level=2] [ref=f1e64]
            - paragraph [ref=f1e65]: La transacción ha sido aprobada.
          - generic [ref=f1e66]:
            - generic [ref=f1e67]:
              - generic [ref=f1e68]: Referencia
              - generic [ref=f1e69]: GB-MXE4UWXR-DU85
            - generic [ref=f1e70]:
              - generic [ref=f1e71]: Fecha
              - generic [ref=f1e72]: 12/7/2026 10:21:54 PM
            - generic [ref=f1e73]:
              - generic [ref=f1e74]: Plan Nutricional
              - generic [ref=f1e75]: Plan Balance 2000
            - generic [ref=f1e76]:
              - generic [ref=f1e77]: Método de Pago
              - generic [ref=f1e78]: Tarjeta •••• 4242
          - generic [ref=f1e79]:
            - generic [ref=f1e80]: Total
            - generic [ref=f1e81]: $49.99
        - generic [ref=f1e82]:
          - button "Cerrar" [ref=f1e83] [cursor=pointer]
          - button "📥 Descargar PDF" [active] [ref=f1e84] [cursor=pointer]
  - generic [ref=f1e86]:
    - generic [ref=f1e87]: ✅
    - generic [ref=f1e88]: ¡Pago procesado exitosamente!
    - button "×" [ref=f1e89] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | import { readFile } from 'node:fs/promises';
  3  | import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
  4  | 
  5  | test('CP-19 - Pagar una cotización y descargar el recibo', async ({ page, qa }, testInfo) => {
  6  |   const patient = await qa.createPatient();
  7  |   const template = await qa.createTemplate();
  8  |   const now = Date.now();
  9  |   const result = await qa.db.from('cotizaciones').insert({
  10 |     pacienteId: patient.id, plantillaId: template.id, planNombre: template.nombre,
  11 |     precio: 49.99, estado: 'Pendiente',
  12 |     fecha: new Date(now - 2 * 86400000).toISOString(),
  13 |     fechaExpiracion: new Date(now + 5 * 86400000).toISOString(),
  14 |   }).select().single();
  15 |   if (result.error) throw result.error;
  16 |   await qa.login(page, patient);
  17 |   await page.goto('/paciente/pagos');
  18 |   await page.getByRole('button', { name: 'Pagar Ahora' }).click();
  19 |   await expect(page.getByText('Resumen de Compra')).toBeVisible();
  20 |   await expect(page.getByText('Plan Nutricional: Plan Balance 2000')).toBeVisible();
  21 |   await page.getByRole('button', { name: 'Mostrar Tarjetas de Prueba (Simulador)' }).click();
  22 |   await page.getByText('Visa — Siempre aprobada').click();
  23 |   await expect(page.locator('[name="numero"]')).toHaveValue('4242 4242 4242 4242');
  24 |   await expect(page.locator('[name="expiracion"]')).toHaveValue('12/28');
  25 |   await expect(page.locator('[name="cvv"]')).toHaveValue('123');
  26 |   await page.getByRole('button', { name: 'Pagar $49.99' }).click();
  27 |   await expect(page.getByText('¡Pago procesado exitosamente!')).toBeVisible();
  28 |   await expect(page.getByText('Comprobante de Transacción')).toBeVisible();
  29 |   await expect(page.getByText('¡Pago Exitoso!')).toBeVisible();
  30 |   await expect(page.getByText('La transacción ha sido aprobada.')).toBeVisible();
  31 |   const payments = await qa.db.from('pagos').select('*').eq('cotizacionId', result.data.id);
  32 |   if (payments.error) throw payments.error;
  33 |   expect(payments.data).toHaveLength(1);
  34 |   expect(payments.data[0].estado).toBe('Pagado');
  35 |   const quote = await qa.db.from('cotizaciones').select('estado').eq('id', result.data.id).single();
  36 |   if (quote.error) throw quote.error;
  37 |   expect(quote.data.estado).toBe('Pagada');
  38 |   await expect(page.locator('#receipt-content')).toContainText(payments.data[0].referencia);
  39 |   const downloadPromise = page.waitForEvent('download');
  40 |   await page.getByRole('button', { name: 'Descargar PDF' }).click();
  41 |   const download = await downloadPromise;
  42 |   expect(download.suggestedFilename()).toBe(`Recibo_GreenBite_${payments.data[0].referencia}.pdf`);
  43 |   await download.saveAs(testInfo.outputPath(download.suggestedFilename()));
  44 |   await testInfo.attach('Recibo de pago', { path: testInfo.outputPath(download.suggestedFilename()), contentType: 'application/pdf' });
  45 |   const pdfBytes = new Uint8Array(await readFile(testInfo.outputPath(download.suggestedFilename())));
  46 |   const pdf = await getDocument({ data: pdfBytes, useSystemFonts: true }).promise;
  47 |   const pageText = [];
  48 |   for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
  49 |     const pdfPage = await pdf.getPage(pageNumber);
  50 |     const content = await pdfPage.getTextContent();
  51 |     pageText.push(content.items.map(item => item.str).join(' '));
  52 |   }
  53 |   const text = pageText.join(' ');
  54 |   expect(text).toContain(payments.data[0].referencia);
  55 |   expect(text).toContain(template.nombre);
  56 |   expect(text).toContain('49.99');
  57 |   expect(text).toContain('4242');
> 58 |   await pdf.destroy();
     |             ^ TypeError: pdf.destroy is not a function
  59 | 
  60 |   await page.getByRole('button', { name: 'Cerrar', exact: true }).click();
  61 |   const paymentRow = page.locator('tr').filter({ hasText: payments.data[0].referencia });
  62 |   await expect(paymentRow).toBeVisible();
  63 |   await paymentRow.getByRole('button', { name: 'Ver Recibo' }).click();
  64 |   await expect(page.locator('#receipt-content')).toContainText(payments.data[0].referencia);
  65 |   await expect(page.locator('#receipt-content')).toContainText(template.nombre);
  66 |   await expect(page.locator('#receipt-content')).toContainText('49.99');
  67 |   await expect(page.locator('#receipt-content')).toContainText('4242');
  68 |   await page.getByRole('button', { name: 'Cerrar', exact: true }).click();
  69 |   await page.getByRole('button', { name: /Cotizaciones Pendientes/ }).click();
  70 |   await expect(page.getByRole('button', { name: 'Pagar Ahora' })).toHaveCount(0);
  71 | });
  72 | 
```