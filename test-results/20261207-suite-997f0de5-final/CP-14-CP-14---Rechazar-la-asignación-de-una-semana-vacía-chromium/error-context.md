# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-14.spec.js >> CP-14 - Rechazar la asignación de una semana vacía
- Location: tests\CP-14.spec.js:3:1

# Error details

```
TimeoutError: locator.selectOption: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('.form-group').filter({ hasText: 'Paciente Destino' }).locator('select')

```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | 
  3  | test('CP-14 - Rechazar la asignación de una semana vacía', async ({ page, qa }) => {
  4  |   const patient = await qa.createPatient();
  5  |   const previous = await qa.db.from('planes').insert({ pacienteId: patient.id, nombre: 'Plan anterior', estado: 'Activo', semana: {} }).select().single();
  6  |   if (previous.error) throw previous.error;
  7  |   await qa.loginAdmin(page);
  8  |   await page.goto('/admin/asignar');
> 9  |   await page.locator('.form-group').filter({ hasText: 'Paciente Destino' }).locator('select').selectOption(patient.id);
     |                                                                                               ^ TimeoutError: locator.selectOption: Timeout 15000ms exceeded.
  10 |   await page.locator('.form-group').filter({ hasText: 'Nombre del Plan' }).locator('input').fill('Plan Vacío');
  11 |   await page.getByRole('button', { name: 'Guardar y Asignar Plan' }).click();
  12 |   await expect(page.getByText('El plan está completamente vacío. Agrega al menos una comida.')).toBeVisible();
  13 |   await expect(page).toHaveURL(/\/admin\/asignar$/);
  14 |   const plans = await qa.db.from('planes').select('id,estado').eq('pacienteId', patient.id);
  15 |   if (plans.error) throw plans.error;
  16 |   expect(plans.data).toEqual([{ id: previous.data.id, estado: 'Activo' }]);
  17 |   const notifications = await qa.db.from('notificaciones').select('id').eq('pacienteId', patient.id);
  18 |   if (notifications.error) throw notifications.error;
  19 |   expect(notifications.data).toHaveLength(0);
  20 | });
  21 | 
```