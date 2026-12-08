# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-18.spec.js >> CP-18 - Consultar una comida sin contenido
- Location: tests\CP-18.spec.js:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Avena con frutas')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Avena con frutas') with timeout 5000ms
  - waiting for getByText('Avena con frutas')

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
  3  | test('CP-18 - Consultar una comida sin contenido', async ({ page, qa }) => {
  4  |   const patient = await qa.createPatient();
  5  |   const plan = await qa.db.from('planes').insert({
  6  |     pacienteId: patient.id, nombre: 'Plan semanal QA', estado: 'Activo',
  7  |     semana: { Lunes: { desayuno: 'Avena con frutas', cena: '' } },
  8  |   });
  9  |   if (plan.error) throw plan.error;
  10 |   await qa.login(page, patient);
  11 |   await page.goto('/paciente/dietas');
  12 |   await page.getByRole('button', { name: 'Lunes' }).click();
> 13 |   await expect(page.getByText('Avena con frutas')).toBeVisible();
     |                                                    ^ Error: expect(locator).toBeVisible() failed
  14 |   await expect(page.locator('.card').filter({ hasText: 'Avena con frutas' }).locator('button')).toHaveCount(1);
  15 |   await expect(page.getByText('Avena con frutas')).toHaveCSS('text-decoration-line', 'none');
  16 |   await expect(page.getByRole('heading', { name: 'Cena', exact: true })).toHaveCount(0);
  17 |   await expect(page.getByText('0 de 5 comidas (0%)')).toBeVisible();
  18 |   const marks = await qa.db.from('cumplimiento').select('id').eq('pacienteId', patient.id).eq('dia', 'Lunes').eq('comidaId', 'cena');
  19 |   if (marks.error) throw marks.error;
  20 |   expect(marks.data).toHaveLength(0);
  21 | });
  22 | 
```