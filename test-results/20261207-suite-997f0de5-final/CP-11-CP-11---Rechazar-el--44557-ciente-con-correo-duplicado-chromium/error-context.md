# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-11.spec.js >> CP-11 - Rechazar el alta de un paciente con correo duplicado
- Location: tests\CP-11.spec.js:3:1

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
  3  | test('CP-11 - Rechazar el alta de un paciente con correo duplicado', async ({ page, qa }) => {
  4  |   const email = 'carlos.mendez@test.com';
  5  |   await qa.reserveEmail(email);
  6  |   await qa.createPatient({ email });
  7  |   await qa.loginAdmin(page);
  8  |   await page.goto('/admin/pacientes');
> 9  |   await page.getByRole('button', { name: '+ Nuevo Paciente' }).click();
     |                                                                ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  10 |   const form = page.locator('form');
  11 |   for (const [field, value] of Object.entries({ nombre: 'Carlos Duplicado', email, edad: '35', peso: '80', altura: '180' })) {
  12 |     await form.locator(`[name="${field}"]`).fill(value);
  13 |   }
  14 |   await form.getByRole('button', { name: 'Registrar Paciente' }).click();
  15 |   await expect(page.getByText('Este correo electrónico ya está registrado.')).toBeVisible();
  16 |   await expect(form).toBeVisible();
  17 |   await expect(page.getByText('Paciente Registrado')).toHaveCount(0);
  18 |   const { data, error } = await qa.db.from('pacientes').select('id').eq('email', email);
  19 |   if (error) throw error;
  20 |   expect(data).toHaveLength(1);
  21 | });
  22 | 
```