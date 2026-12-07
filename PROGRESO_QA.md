# Progreso de QA de GreenBite

## Punto de partida

Revisión inicial en modo lectura de la rama `pruebas`, commit `6817e8e`. Se utilizó el documento revisado 2.0. Este registro debe actualizarse a medida que se implementen y ejecuten los casos.

| Casos | Implementación Playwright en el commit revisado | Resultado en Vercel QA |
|---|---|---|
| CP-01 | Parcial. El script guarda 70 kg y 184 cm. Faltan la altura de 175 cm y las comprobaciones de IMC, persistencia, historial y gráfica. | Pendiente de ejecución verificable |
| CP-02 | Parcial. Introduce un correo fijo y guarda. Faltan el segundo paciente preparado, la comprobación del rechazo y la del correo original. | Pendiente de ejecución verificable |
| CP-03 | Sin script en la rama. El modal y la validación de contraseña existen en `src/`. | Pendiente |
| CP-04 a CP-06 | Sin scripts. El catálogo filtra una promesa y la solicitud de cotización navega antes de confirmar la inserción. | Pendiente |
| CP-07 a CP-09 | Sin scripts. La vista de plantillas intenta recorrer una promesa con `.map()`. | Pendiente |
| CP-10 a CP-12 | Sin scripts. El directorio intenta recorrer una promesa y el alta lee la clave temporal antes de recibirla. | Pendiente |
| CP-13 a CP-15 | Sin scripts. Asignación filtra los pacientes antes de que termine la consulta. | Pendiente |
| CP-16 a CP-18 | Sin scripts. Mis Dietas usa el plan y el avance antes de resolver las lecturas. | Pendiente |
| CP-19 a CP-21 | Sin scripts. Pagos filtra una promesa y registra el pago y el cambio de estado en operaciones separadas. | Pendiente |

**Balance inicial:** 2 de 21 casos tienen un script Playwright parcial. Ninguno de los 21 tiene un PASS integral documentado en Vercel QA.

## Evidencia histórica

El reporte `tests_automatizados/reportes/reporte.html`, del 18 de noviembre de 2026, registra tres pruebas locales aprobadas con Selenium/pytest: apertura, inicio de sesión y una versión parcial de CP-01. Esta última comprueba 70 kg, 175 cm, IMC 22.9, categoría Normal y aviso de guardado. Quedaron pendientes la persistencia al volver, la nueva medición y la gráfica.

`tests/example.spec.js` prueba el sitio de Playwright. Excluirlo del reporte académico de GreenBite.

## Registro de ejecuciones

Añadir una fila por caso y ejecución. Usar PASS para un caso completo, FAIL para una diferencia observada y BLOQUEADO cuando no se pueda completar por un impedimento identificado. Conservar los resultados anteriores para poder comparar commits.

| Fecha | CP | Commit | Preview y referencia QA | Navegador | Resultado | Evidencia o paso bloqueado |
|---|---|---|---|---|---|---|

## Próximo hito

Obtener un reporte conjunto de CP-01, CP-02 y CP-03 en Chromium contra el mismo Preview, con datos de QA preparados por caso y evidencia vinculada al commit.