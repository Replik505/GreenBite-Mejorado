# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-15.spec.js >> CP-15 - Rechazar la asignación sin paciente seleccionado
- Location: tests\CP-15.spec.js:3:1

# Error details

```
TimeoutError: locator.fill: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('.form-group').filter({ hasText: 'Nombre del Plan' }).locator('input')

```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | 
  3  | test('CP-15 - Rechazar la asignación sin paciente seleccionado', async ({ page, qa }) => {
  4  |   await qa.createPatient();
  5  |   const initialPlans = await qa.db.from('planes').select('id');
  6  |   const initialNotifications = await qa.db.from('notificaciones').select('id');
  7  |   if (initialPlans.error) throw initialPlans.error;
  8  |   if (initialNotifications.error) throw initialNotifications.error;
  9  |   await qa.loginAdmin(page);
  10 |   await page.goto('/admin/asignar');
> 11 |   await page.locator('.form-group').filter({ hasText: 'Nombre del Plan' }).locator('input').fill('Plan de prueba');
     |                                                                                             ^ TimeoutError: locator.fill: Timeout 15000ms exceeded.
  12 |   await page.locator('textarea').nth(0).fill('Avena con frutas');
  13 |   await page.getByRole('button', { name: 'Guardar y Asignar Plan' }).click();
  14 |   await expect(page.getByText('Debes seleccionar un paciente.')).toBeVisible();
  15 |   await expect(page).toHaveURL(/\/admin\/asignar$/);
  16 |   const plans = await qa.db.from('planes').select('id');
  17 |   if (plans.error) throw plans.error;
  18 |   expect(plans.data).toHaveLength(initialPlans.data.length);
  19 |   const notifications = await qa.db.from('notificaciones').select('id');
  20 |   if (notifications.error) throw notifications.error;
  21 |   expect(notifications.data).toHaveLength(initialNotifications.data.length);
  22 | });
  23 | 
```