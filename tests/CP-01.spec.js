import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByRole('link', { name: 'Ingresar' }).click();
  await page.getByRole('textbox', { name: 'correo@ejemplo.com' }).click();
  await page.getByRole('textbox', { name: 'correo@ejemplo.com' }).click();
  await page.getByRole('textbox', { name: 'correo@ejemplo.com' }).fill('paciente2@gmail.com');
  await page.getByRole('textbox', { name: '••••••••' }).click();
  await page.getByRole('textbox', { name: '••••••••' }).press('CapsLock');
  await page.getByRole('textbox', { name: '••••••••' }).fill('MARVELMAI505_.');
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await page.getByRole('link', { name: 'Mis Dietas' }).click();
  await page.getByRole('link', { name: 'Mi Perfil de Salud' }).click();
  await page.locator('input[name="peso"]').click();
  await page.locator('input[name="peso"]').fill('70');
  await page.locator('input[name="altura"]').click();
  await page.locator('input[name="altura"]').fill('184');
  await page.getByRole('button', { name: 'Guardar Cambios' }).click();
  await page.getByRole('link', { name: 'Inicio' }).click();
});