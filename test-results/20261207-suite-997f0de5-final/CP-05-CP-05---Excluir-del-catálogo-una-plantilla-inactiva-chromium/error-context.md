# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-05.spec.js >> CP-05 - Excluir del catálogo una plantilla inactiva
- Location: tests\CP-05.spec.js:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Plan Balance 2000')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Plan Balance 2000') with timeout 5000ms
  - waiting for getByText('Plan Balance 2000')

```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | 
  3  | test('CP-05 - Excluir del catálogo una plantilla inactiva', async ({ page, qa }) => {
  4  |   const activeWeightLoss = await qa.db.from('plantillas').select('id').eq('objetivo', 'bajar').eq('estado', 'activo');
  5  |   if (activeWeightLoss.error) throw activeWeightLoss.error;
  6  |   expect(activeWeightLoss.data).toHaveLength(0);
  7  |   const patient = await qa.createPatient();
  8  |   await qa.createTemplate();
  9  |   await qa.createTemplate({ nombre: 'Plan Oculto', objetivo: 'bajar', estado: 'inactivo' });
  10 |   await qa.login(page, patient);
  11 |   await page.goto('/paciente/catalogo');
> 12 |   await expect(page.getByText('Plan Balance 2000')).toBeVisible();
     |                                                     ^ Error: expect(locator).toBeVisible() failed
  13 |   await expect(page.getByText('Plan Oculto')).toHaveCount(0);
  14 |   await page.getByRole('button', { name: 'Pérdida de Peso' }).click();
  15 |   await expect(page.getByText('No hay planes disponibles para esta categoría actualmente.')).toBeVisible();
  16 |   await expect(page.getByRole('button', { name: 'Ver Detalles' })).toHaveCount(0);
  17 |   await expect(page.getByRole('button', { name: 'Generar Cotización' })).toHaveCount(0);
  18 | });
  19 | 
```