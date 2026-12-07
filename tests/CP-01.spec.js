
import { test, expect } from '@playwright/test';

test('CP-01 - Actualizar peso, altura y comprobar el IMC', async ({ page }) => {

  // 1. Iniciar sesión
  await page.goto('http://localhost:5173/');

  await page.getByRole('link', { name: 'Ingresar' }).click();

  await page.getByRole('textbox', {
    name: 'correo@ejemplo.com'
  }).fill('paciente2@gmail.com');

  await page.getByPlaceholder('••••••••')
    .fill(process.env.QA_PASSWORD || '');

  await page.getByRole('button', { name: 'Ingresar' }).click();

  // 2. Acceder al perfil
  await page.getByRole('link', {
    name: 'Mi Perfil de Salud',
    exact: true
  }).click();

  // 3. Introducir los datos de prueba
  await page.locator('input[name="peso"]').fill('70');
  await page.locator('input[name="altura"]').fill('175');

  // 4. Comprobar el IMC
  await expect(page.getByText('22.9', {
    exact: true
  })).toBeVisible();

  // 5. Comprobar la categoría del IMC
  await expect(page.getByText('Normal', {
    exact: true
  })).toBeVisible();

  // 6. Guardar los cambios
  await page.getByRole('button', {
    name: 'Guardar Cambios'
  }).click();

  // 7. Comprobar el mensaje de éxito
  await expect(page.getByText(
    'Perfil actualizado correctamente'
  )).toBeVisible();

  // 8. Recargar para verificar la persistencia
  await page.reload();

  await expect(page.locator('input[name="peso"]'))
    .toHaveValue('70');

  await expect(page.locator('input[name="altura"]'))
    .toHaveValue('175');

  // 9. Consultar el panel principal
  await page.getByRole('link', {
    name: 'Inicio',
    exact: true
  }).click();

  // 10. Comprobar la sección de historial
  await expect(page.getByText('Evolución de Peso', {
    exact: true
  })).toBeVisible();

});
