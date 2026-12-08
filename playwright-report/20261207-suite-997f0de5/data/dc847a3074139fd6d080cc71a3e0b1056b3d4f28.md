# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-10.spec.js >> CP-10 - Crear un paciente con contraseña temporal
- Location: tests\CP-10.spec.js:4:1

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: '+ Nuevo Paciente' })

```

# Test source

```ts
  1  | import { randomUUID } from 'node:crypto';
  2  | import { test, expect } from './qa-fixtures.js';
  3  | 
  4  | test('CP-10 - Crear un paciente con contraseña temporal', async ({ page, qa }) => {
  5  |   const email = `qa-${randomUUID()}@example.test`;
  6  |   await qa.reserveEmail(email);
  7  |   await qa.loginAdmin(page);
  8  |   await page.goto('/admin/pacientes');
> 9  |   await page.getByRole('button', { name: '+ Nuevo Paciente' }).click();
     |                                                                ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  10 |   const form = page.locator('form');
  11 |   for (const [field, value] of Object.entries({ nombre: 'Carlos Méndez', email, edad: '35', peso: '80', altura: '180' })) {
  12 |     await form.locator(`[name="${field}"]`).fill(value);
  13 |   }
  14 |   await form.locator('[name="sexo"]').selectOption('M');
  15 |   await form.getByRole('button', { name: 'Registrar Paciente' }).click();
  16 |   await expect(page.getByText('Paciente creado exitosamente.')).toBeVisible();
  17 |   await expect(page.getByText('Paciente Registrado')).toBeVisible();
  18 |   const temporary = await page.locator('h3:has-text("Paciente Registrado") + p + div').textContent();
  19 |   expect(temporary.trim()).toHaveLength(10);
  20 |   const { data, error } = await qa.db.from('pacientes').select('estado,mustChangePassword,password').eq('email', email).single();
  21 |   if (error) throw error;
  22 |   expect(data.estado).toBe('Activo');
  23 |   expect(data.mustChangePassword).toBe(true);
  24 |   expect(data.password).toBe(temporary.trim());
  25 |   await page.getByRole('button', { name: 'Cerrar', exact: true }).click();
  26 |   await page.getByRole('link', { name: 'Cerrar Sesión' }).click();
  27 |   await page.goto('/login');
  28 |   await page.locator('[name="email"]').fill(email);
  29 |   await page.locator('[name="password"]').fill(temporary.trim());
  30 |   await page.getByRole('button', { name: 'Ingresar', exact: true }).click();
  31 |   await expect(page.getByRole('heading', { name: 'Actualización Requerida' })).toBeVisible();
  32 | });
  33 | 
```