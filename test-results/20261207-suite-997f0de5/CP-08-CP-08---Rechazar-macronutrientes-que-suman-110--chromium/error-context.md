# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-08.spec.js >> CP-08 - Rechazar macronutrientes que suman 110 %
- Location: tests\CP-08.spec.js:3:1

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: '+ Nueva Plantilla' })

```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | 
  3  | test('CP-08 - Rechazar macronutrientes que suman 110 %', async ({ page, qa }) => {
  4  |   await qa.reserveTemplate('Plantilla QA 110');
  5  |   await qa.loginAdmin(page);
  6  |   await page.goto('/admin/plantillas');
> 7  |   await page.getByRole('button', { name: '+ Nueva Plantilla' }).click();
     |                                                                 ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  8  |   const form = page.locator('form');
  9  |   await form.locator('[name="nombre"]').fill('Plantilla QA 110');
  10 |   await form.locator('[name="desc"]').fill('Menú equilibrado de prueba');
  11 |   await form.locator('[name="prot"]').fill('40');
  12 |   await form.locator('[name="carb"]').fill('50');
  13 |   await form.locator('[name="gras"]').fill('20');
  14 |   await form.getByRole('button', { name: 'Crear Plantilla' }).click();
  15 |   await expect(page.getByText('Error: Los macronutrientes suman 110%. Deben sumar exactamente 100%.')).toBeVisible();
  16 |   await expect(form.locator('[name="nombre"]')).toHaveValue('Plantilla QA 110');
  17 |   await expect(form.locator('[name="prot"]')).toHaveValue('40');
  18 |   await expect(form.locator('[name="carb"]')).toHaveValue('50');
  19 |   await expect(form.locator('[name="gras"]')).toHaveValue('20');
  20 |   const { data, error } = await qa.db.from('plantillas').select('id').eq('nombre', 'Plantilla QA 110');
  21 |   if (error) throw error;
  22 |   expect(data).toHaveLength(0);
  23 | });
  24 | 
```