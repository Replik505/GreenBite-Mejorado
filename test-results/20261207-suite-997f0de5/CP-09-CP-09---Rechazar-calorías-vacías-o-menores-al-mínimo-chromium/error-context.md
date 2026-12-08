# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-09.spec.js >> CP-09 - Rechazar calorías vacías o menores al mínimo
- Location: tests\CP-09.spec.js:3:1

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
  3  | test('CP-09 - Rechazar calorías vacías o menores al mínimo', async ({ page, qa }) => {
  4  |   const name = 'Plantilla QA calorías';
  5  |   await qa.reserveTemplate(name);
  6  |   await qa.loginAdmin(page);
  7  |   await page.goto('/admin/plantillas');
> 8  |   await page.getByRole('button', { name: '+ Nueva Plantilla' }).click();
     |                                                                 ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  9  |   const form = page.locator('form');
  10 |   await form.locator('[name="nombre"]').fill(name);
  11 |   await form.locator('[name="desc"]').fill('Menú equilibrado de prueba');
  12 |   await form.locator('[name="prot"]').fill('30');
  13 |   await form.locator('[name="carb"]').fill('40');
  14 |   await form.locator('[name="gras"]').fill('30');
  15 |   const calories = form.locator('[name="calorias"]');
  16 |   await calories.fill('');
  17 |   await form.getByRole('button', { name: 'Crear Plantilla' }).click();
  18 |   expect(await calories.evaluate(input => input.validity.valueMissing)).toBe(true);
  19 |   await expect(form).toBeVisible();
  20 |   await calories.fill('-500');
  21 |   await form.getByRole('button', { name: 'Crear Plantilla' }).click();
  22 |   expect(await calories.evaluate(input => input.validity.rangeUnderflow)).toBe(true);
  23 |   await expect(form).toBeVisible();
  24 |   const { data, error } = await qa.db.from('plantillas').select('id').eq('nombre', name);
  25 |   if (error) throw error;
  26 |   expect(data).toHaveLength(0);
  27 | });
  28 | 
```