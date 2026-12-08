# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CP-03.spec.js >> CP-03 - Rechazar una contraseña actual incorrecta
- Location: tests\CP-03.spec.js:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('form').filter({ has: getByRole('button', { name: 'Guardar Contraseña' }) }).getByText('La contraseña actual es incorrecta.')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('form').filter({ has: getByRole('button', { name: 'Guardar Contraseña' }) }).getByText('La contraseña actual es incorrecta.') with timeout 5000ms
  - waiting for locator('form').filter({ has: getByRole('button', { name: 'Guardar Contraseña' }) }).getByText('La contraseña actual es incorrecta.')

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
  - text: Mi Perfil de Salud 🔔 Paciente QA Paciente Registrado PQ
  - heading "Datos Personales" [level=2]
  - text: Nombre Completo
  - textbox: Paciente QA
  - text: Correo Electrónico
  - textbox: qa-8796d8a4-3b24-4e72-b9ce-012a557edb59@example.test
  - text: Edad
  - spinbutton: "30"
  - text: Peso (kg)
  - spinbutton: "80"
  - text: Altura (cm)
  - spinbutton: "180"
  - text: Objetivo Principal
  - combobox:
    - option "Alimentación Saludable" [selected]
    - option "Pérdida de Peso"
    - option "Aumento de Masa Muscular"
    - option "Dieta Keto"
    - option "Dieta Basada en Plantas (Vegana/Vegetariana)"
  - text: Nivel de Actividad Física
  - combobox:
    - option "Sedentario (Poco o ningún ejercicio)"
    - option "Ligero (Ejercicio 1-3 días/semana)"
    - option "Moderado (Ejercicio 3-5 días/semana)" [selected]
    - option "Activo (Ejercicio 6-7 días/semana)"
    - option "Muy Activo (Ejercicio intenso diario)"
  - button "Guardar Cambios"
  - heading "Tu Índice de Masa Corporal (IMC)" [level=3]
  - text: "24.7 Categoría: Normal"
  - strong: "Nota:"
  - text: El IMC es un indicador general y no distingue entre masa muscular y grasa. No constituye un diagnóstico médico.
  - heading "Seguridad de la Cuenta" [level=3]
  - paragraph: Actualiza tu contraseña periódicamente para mantener tu cuenta segura.
  - button "Cambiar Contraseña"
- heading "Cambiar Contraseña" [level=2]
- paragraph: Ingresa tu contraseña actual y la nueva contraseña.
- text: La contraseña actual es incorrecta. Contraseña Actual
- textbox: bKee0514dNmk_3QMduuuOWiB-incorrecta
- text: Nueva Contraseña
- textbox "Mínimo 8 caracteres": bKee0514dNmk_3QMduuuOWiB-nueva
- text: Confirmar Contraseña
- textbox: bKee0514dNmk_3QMduuuOWiB-nueva
- button "Cancelar"
- button "Guardar Contraseña"
```

# Test source

```ts
  1  | import { test, expect } from './qa-fixtures.js';
  2  | 
  3  | test('CP-03 - Rechazar una contraseña actual incorrecta', async ({ page, qa }) => {
  4  |   const patient = await qa.createPatient();
  5  |   await qa.login(page, patient);
  6  |   await page.goto('/paciente/perfil');
  7  |   await page.getByRole('button', { name: 'Cambiar Contraseña' }).click();
  8  |   const form = page.locator('form').filter({ has: page.getByRole('button', { name: 'Guardar Contraseña' }) });
  9  |   const fields = form.locator('input[type="password"]');
  10 |   await fields.nth(0).fill(`${qa.password}-incorrecta`);
  11 |   await fields.nth(1).fill(`${qa.password}-nueva`);
  12 |   await fields.nth(2).fill(`${qa.password}-nueva`);
  13 |   await form.getByRole('button', { name: 'Guardar Contraseña' }).click();
  14 |   await expect(form).toBeVisible();
> 15 |   await expect(form.getByText('La contraseña actual es incorrecta.')).toBeVisible();
     |                                                                       ^ Error: expect(locator).toBeVisible() failed
  16 | 
  17 |   const { data, error } = await qa.db.from('pacientes').select('password,mustChangePassword').eq('id', patient.id).single();
  18 |   if (error) throw error;
  19 |   expect(data.password).toBe(qa.password);
  20 |   expect(data.mustChangePassword).toBe(false);
  21 |   await form.getByRole('button', { name: 'Cancelar' }).click();
  22 |   await page.getByRole('link', { name: 'Cerrar Sesión' }).click();
  23 |   await qa.login(page, patient);
  24 | });
  25 | 
```