# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-13.spec.js >> CP-13 - Asignar un plan semanal a un paciente
- Location: tests\CP-13.spec.js:3:1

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
  3  | test('CP-13 - Asignar un plan semanal a un paciente', async ({ page, qa }) => {
  4  |   const patient = await qa.createPatient({ nombre: 'Carlos Méndez' });
  5  |   const previous = await qa.db.from('planes').insert({ pacienteId: patient.id, nombre: 'Plan anterior', estado: 'Activo', semana: {} }).select().single();
  6  |   if (previous.error) throw previous.error;
  7  |   await qa.loginAdmin(page);
  8  |   await page.goto('/admin/asignar');
> 9  |   await page.locator('.form-group').filter({ hasText: 'Paciente Destino' }).locator('select').selectOption(patient.id);
     |                                                                                               ^ TimeoutError: locator.selectOption: Timeout 15000ms exceeded.
  10 |   await page.locator('.form-group').filter({ hasText: 'Nombre del Plan' }).locator('input').fill('Plan Semanal Carlos');
  11 |   const meals = page.locator('textarea');
  12 |   await meals.nth(0).fill('Avena con frutas');
  13 |   await meals.nth(2).fill('Pollo con arroz');
  14 |   await meals.nth(4).fill('Sopa de verduras');
  15 |   await page.getByRole('button', { name: 'Guardar y Asignar Plan' }).click();
  16 |   await expect(page.getByText('Plan asignado exitosamente. El paciente ha sido notificado.')).toBeVisible();
  17 |   await expect(page).toHaveURL(/\/admin\/pacientes$/);
  18 |   const plans = await qa.db.from('planes').select('*').eq('pacienteId', patient.id);
  19 |   if (plans.error) throw plans.error;
  20 |   expect(plans.data).toHaveLength(2);
  21 |   expect(plans.data.find(plan => plan.id === previous.data.id).estado).toBe('Completado');
  22 |   const current = plans.data.find(plan => plan.nombre === 'Plan Semanal Carlos');
  23 |   expect(current.estado).toBe('Activo');
  24 |   expect(current.plantillaId).toBeNull();
  25 |   expect(current.semana.Lunes).toMatchObject({ desayuno: 'Avena con frutas', almuerzo: 'Pollo con arroz', cena: 'Sopa de verduras' });
  26 |   const notifications = await qa.db.from('notificaciones').select('tipo').eq('pacienteId', patient.id).eq('tipo', 'plan_asignado');
  27 |   if (notifications.error) throw notifications.error;
  28 |   expect(notifications.data).toHaveLength(1);
  29 | });
  30 | 
```