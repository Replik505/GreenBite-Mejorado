import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByRole('link', { name: 'Ingresar' }).click();
  await page.getByRole('textbox', { name: 'correo@ejemplo.com' }).click();
  await page.getByRole('textbox', { name: 'correo@ejemplo.com' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'correo@ejemplo.com' }).fill('paciente2@gmail.com');
  await page.getByRole('textbox', { name: '••••••••' }).click();
  await page.getByRole('textbox', { name: '••••••••' }).press('CapsLock');
  await page.getByRole('textbox', { name: '••••••••' }).fill('MARVELMAI505_.');
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await page.getByRole('link', { name: 'Mi Perfil de Salud', exact: true }).click();
  await page.locator('input[name="email"]').click();
  await page.locator('input[name="email"]').fill('paciente3@gmail.com');
  await page.getByRole('button', { name: 'Guardar Cambios' }).click();
  await page.getByRole('link', { name: 'Inicio' }).click();
  await page.getByRole('link', { name: 'Mi Perfil de Salud', exact: true }).click();
});