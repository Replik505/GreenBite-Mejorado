# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-07.spec.js >> CP-07 - Crear una plantilla válida
- Location: tests\CP-07.spec.js:3:1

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
  3  | test('CP-07 - Crear una plantilla válida', async ({ page, qa }) => {
  4  |   await qa.reserveTemplate('Plantilla QA 100');
  5  |   await qa.loginAdmin(page);
  6  |   await page.goto('/admin/plantillas');
> 7  |   await page.getByRole('button', { name: '+ Nueva Plantilla' }).click();
     |                                                                 ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  8  |   const form = page.locator('form');
  9  |   for (const [name, value] of Object.entries({
  10 |     nombre: 'Plantilla QA 100', desc: 'Menú equilibrado de prueba',
  11 |     prot: '30', carb: '40', gras: '30', calorias: '2000', duracion: '30', precio: '49.99',
  12 |   })) {
  13 |     await form.locator(`[name="${name}"]`).fill(value);
  14 |   }
  15 |   await form.locator('[name="objetivo"]').selectOption('sana');
  16 |   await form.getByRole('button', { name: 'Crear Plantilla' }).click();
  17 |   await expect(page.getByText('Plantilla creada exitosamente.')).toBeVisible();
  18 |   await expect(form).toHaveCount(0);
  19 |   const card = page.locator('.card').filter({ hasText: 'Plantilla QA 100' });
  20 |   await expect(card).toContainText('activo');
  21 |   await expect(card).toContainText('2000 kcal');
  22 |   await expect(card).toContainText('30 días');
  23 |   await expect(card).toContainText('$49.99');
  24 |   await expect(card).toContainText('P: 30%');
  25 |   await expect(card).toContainText('C: 40%');
  26 |   await expect(card).toContainText('G: 30%');
  27 |   const { data, error } = await qa.db.from('plantillas').select('*').eq('nombre', 'Plantilla QA 100').single();
  28 |   if (error) throw error;
  29 |   expect(data).toMatchObject({ objetivo: 'sana', desc: 'Menú equilibrado de prueba', estado: 'activo' });
  30 |   for (const [key, value] of Object.entries({ prot: 30, carb: 40, gras: 30, calorias: 2000, duracion: 30, precio: 49.99 })) {
  31 |     expect(Number(data[key])).toBe(value);
  32 |   }
  33 | });
  34 | 
```