# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-16.spec.js >> CP-16 - Marcar dos comidas y comprobar el avance
- Location: tests\CP-16.spec.js:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('0 de 5 comidas (0%)')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('0 de 5 comidas (0%)') with timeout 5000ms
  - waiting for getByText('0 de 5 comidas (0%)')

```

```yaml
- complementary:
  - link "🍏 GreenBite":
    - /url: /paciente
  - text: Mi Espacio
  - link "Inicio":
    - /url: /paciente
  - link "Mi Perfil de Salud":
    - /url: /paciente/perfil
  - link "Mis Dietas":
    - /url: /paciente/dietas
  - link "Historial de Pagos":
    - /url: /paciente/pagos
  - text: Explorar
  - link "Catálogo de Planes":
    - /url: /paciente/catalogo
  - link "Cerrar Sesión":
    - /url: "#"
- main:
  - text: Mi Plan Nutricional 🔔 Paciente QA Paciente Registrado PQ
  - heading [level=1]
  - text: "Asignado el: Invalid Date Cumplimiento del Lunes de comidas (%)"
  - button "Lunes"
  - button "Martes"
  - button "Miércoles"
  - button "Jueves"
  - button "Viernes"
  - button "Sábado"
  - button "Domingo"
  - text: No hay comidas asignadas para este día.
```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | 
  3  | test('CP-16 - Marcar dos comidas y comprobar el avance', async ({ page, qa }) => {
  4  |   const patient = await qa.createPatient();
  5  |   const plan = await qa.db.from('planes').insert({
  6  |     pacienteId: patient.id, nombre: 'Plan semanal QA', estado: 'Activo',
  7  |     semana: { Lunes: { desayuno: 'Avena con frutas', almuerzo: 'Pollo con arroz', cena: '' } },
  8  |   });
  9  |   if (plan.error) throw plan.error;
  10 |   await qa.login(page, patient);
  11 |   await page.goto('/paciente/dietas');
  12 |   await page.getByRole('button', { name: 'Lunes' }).click();
> 13 |   await expect(page.getByText('0 de 5 comidas (0%)')).toBeVisible();
     |                                                       ^ Error: expect(locator).toBeVisible() failed
  14 |   const breakfast = page.locator('.card').filter({ hasText: 'Avena con frutas' });
  15 |   const lunch = page.locator('.card').filter({ hasText: 'Pollo con arroz' });
  16 |   await breakfast.locator('button').click();
  17 |   await expect(page.getByText('1 de 5 comidas (20%)')).toBeVisible();
  18 |   await lunch.locator('button').click();
  19 |   await expect(page.getByText('2 de 5 comidas (40%)')).toBeVisible();
  20 |   await expect(breakfast.getByText('Avena con frutas')).toHaveCSS('text-decoration-line', 'line-through');
  21 |   await expect(lunch.getByText('Pollo con arroz')).toHaveCSS('text-decoration-line', 'line-through');
  22 |   await page.reload();
  23 |   await page.getByRole('button', { name: 'Lunes' }).click();
  24 |   await expect(page.getByText('2 de 5 comidas (40%)')).toBeVisible();
  25 |   await expect(breakfast.getByText('Avena con frutas')).toHaveCSS('text-decoration-line', 'line-through');
  26 |   await expect(lunch.getByText('Pollo con arroz')).toHaveCSS('text-decoration-line', 'line-through');
  27 |   const marks = await qa.db.from('cumplimiento').select('comidaId,completado').eq('pacienteId', patient.id).eq('dia', 'Lunes');
  28 |   if (marks.error) throw marks.error;
  29 |   expect(marks.data).toEqual(expect.arrayContaining([
  30 |     { comidaId: 'desayuno', completado: true },
  31 |     { comidaId: 'almuerzo', completado: true },
  32 |   ]));
  33 |   expect(marks.data).toHaveLength(2);
  34 |   await page.goto('/paciente');
  35 |   await expect(page.locator('.card').filter({ hasText: 'Cumplimiento Semanal' })).toContainText('6%');
  36 | });
  37 | 
```