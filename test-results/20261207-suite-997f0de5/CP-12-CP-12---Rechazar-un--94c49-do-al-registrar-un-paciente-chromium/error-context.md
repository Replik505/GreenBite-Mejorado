# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-12.spec.js >> CP-12 - Rechazar un correo inválido al registrar un paciente
- Location: tests\CP-12.spec.js:3:1

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: '+ Nuevo Paciente' })

```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | 
  3  | test('CP-12 - Rechazar un correo inválido al registrar un paciente', async ({ page, qa }) => {
  4  |   const email = 'carlos@';
  5  |   await qa.reserveEmail(email);
  6  |   await qa.loginAdmin(page);
  7  |   await page.goto('/admin/pacientes');
> 8  |   await page.getByRole('button', { name: '+ Nuevo Paciente' }).click();
     |                                                                ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  9  |   const form = page.locator('form');
  10 |   for (const [field, value] of Object.entries({ nombre: 'Carlos Méndez', email, edad: '35', peso: '80', altura: '180' })) {
  11 |     await form.locator(`[name="${field}"]`).fill(value);
  12 |   }
  13 |   await form.getByRole('button', { name: 'Registrar Paciente' }).click();
  14 |   expect(await form.locator('[name="email"]').evaluate(input => input.validity.typeMismatch)).toBe(true);
  15 |   await expect(form).toBeVisible();
  16 |   await expect(page.getByText('Paciente Registrado')).toHaveCount(0);
  17 |   const { data, error } = await qa.db.from('pacientes').select('id').eq('email', email);
  18 |   if (error) throw error;
  19 |   expect(data).toHaveLength(0);
  20 | });
  21 | 
```