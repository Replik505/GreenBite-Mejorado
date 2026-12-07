# Contexto del proyecto GreenBite

GreenBite es una aplicación de gestión nutricional. Los pacientes gestionan su perfil, consultan planes, marcan comidas y realizan pagos simulados. El administrador gestiona pacientes, plantillas y asignaciones.

## Referencias

- Repositorio: https://github.com/Replik505/GreenBite-Mejorado
- Rama de trabajo: `pruebas`
- Commit de la revisión inicial: `6817e8e85d4da88ef87d9945a2174faf5cd3da80`
- Documento funcional: `GreenBite - Casos de uso y pruebas revisados 2.0.docx`
- Alcance académico: 7 casos de uso y 21 casos de prueba
- Objetivo de QA: ejecutar Playwright contra el Preview de Vercel, con Supabase QA aislado y un reporte HTML conjunto con videos.

## Dónde está cada parte

| Ubicación | Función |
|---|---|
| `src/App.jsx` | Define las rutas públicas, de paciente y de administrador. |
| `src/pages/paciente/` | Perfil, catálogo, dietas, pagos y panel del paciente. |
| `src/pages/admin/` | Gestión de pacientes, plantillas, asignaciones y cotizaciones. |
| `src/lib/supabase.js` | Crea el cliente Supabase que usa el navegador. |
| `src/lib/storage.js` | Lee y escribe pacientes, historial de peso, planes, cumplimiento, cotizaciones, pagos y notificaciones. |
| `src/lib/AuthContext.jsx` | Gestiona el acceso y la sesión de la aplicación. |
| `src/lib/payments.js` | Simula aprobaciones y rechazos de tarjetas de prueba. |
| `vercel.json` | Redirige las rutas de la aplicación a `index.html`. |
| `package.json` | Define los comandos de Vite y las dependencias, incluido `@playwright/test`. |
| `playwright.config.js` y `tests/` | Configuración y casos Playwright. |
| `tests_automatizados/` | Pruebas históricas de Selenium/pytest y su reporte local. |

## Estado técnico en el commit revisado

La aplicación usa React, Vite, React Router y Supabase. El cliente de Supabase tiene una URL y una clave pública fijas en `src/lib/supabase.js`. Una nueva URL de Vercel, por sí sola, no aísla los datos.

Playwright usa `localhost:5173` en la configuración y en los dos scripts CP. Arranca Vite con `npm.cmd`, abre el navegador en modo visible y configura Chromium, Firefox y WebKit. Ya genera reporte HTML y video. `package.json` aún no define `test:e2e`.

Hay lecturas asíncronas que algunas pantallas tratan como listas u objetos ya cargados. Esto afecta al catálogo, plantillas, pacientes, asignación, dietas y pagos. Algunas escrituras también muestran éxito antes de que Supabase confirme el resultado.

## Configuración propuesta para QA

| Ajuste | Uso |
|---|---|
| `QA_BASE_URL` | URL exacta del Preview que probará Playwright. |
| `VITE_SUPABASE_URL` | URL del proyecto Supabase QA que usará la aplicación. |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Clave pública correspondiente a ese mismo proyecto. |

Estos nombres son una propuesta pendiente de implementar. Las variables `VITE_*` deben estar configuradas al construir el Preview de la rama `pruebas`. Playwright debe comprobar el destino real de la aplicación antes de iniciar sesión o preparar datos.

## Orden de trabajo

1. Preparar el aislamiento Vercel Preview → Supabase QA.
2. Adaptar Playwright al destino remoto y conservar el modo local.
3. Completar CP-01, CP-02 y CP-03 con datos reproducibles.
4. Resolver los bloqueos de aplicación por módulo y ampliar hasta CP-21.
5. Reunir los casos ejecutados en un reporte HTML asociado al commit probado.