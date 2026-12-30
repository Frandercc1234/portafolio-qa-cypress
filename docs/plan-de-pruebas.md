# Plan de pruebas — Portafolio de Frander Centeno

**Sistema bajo prueba:** https://frandercenteno.vercel.app (producción)
**Herramienta:** Cypress + TypeScript
**Autor:** Frander Centeno · **Última revisión:** 2026-12-16

## 1. Alcance

Se prueba lo que un visitante (o un reclutador) usa del portafolio:

- Inicio en `/en` y `/es`: nombre, botones del hero, CV en cabecera y al final, orden de las secciones, stack e intro.
- Destacados, "Other projects" y la página de cada uno de los 8 casos en ambos idiomas, con "Next project".
- Contenido comprobable de `comprobante-cr`: cifras, límites y aviso del demo.
- Selector de idioma (conserva la ruta) y manejo de rutas inexistentes (404).
- Menú móvil (375 px) y menú de escritorio con scroll-spy.
- Formulario de contacto: validación de campos vacíos (nunca un envío válido).
- Ausencia de scroll horizontal en distintos anchos.
- Contratos HTTP: `sitemap.xml`, `robots.txt`, imágenes Open Graph, PDF del CV, encabezados de seguridad y redirección de `/` a `/en`.

## 2. Fuera de alcance

- **Envío real del formulario:** llegaría al correo del autor. No se envía ningún formulario válido.
- **Turnstile (Cloudflare):** no se resuelve ni se intenta saltar. Solo se observa lo que el sitio hace sin token.
- Rendimiento (Lighthouse/Core Web Vitals), pruebas de carga y pruebas de penetración.
- Pruebas visuales (comparación de capturas) y navegadores distintos de los que provee Cypress en CI.
- Contenido editorial (ortografía, veracidad de los casos).
- Cambios al sitio: el repo de pruebas no modifica el código del portafolio. Los hallazgos se reportan como issues.

## 3. Entornos

| Entorno | Detalle |
|---|---|
| URL base | `https://frandercenteno.vercel.app` (producción) |
| Móvil | viewport 375×812 |
| Escritorio | viewport 1440×900 |
| Navegador | Electron/Chrome headless (Cypress) |
| CI | GitHub Actions, `ubuntu-latest`, Node LTS |

Las pruebas E2E corren en los dos viewports; las de API corren una sola vez porque no dependen del viewport. Total actual: 121 pruebas (8 API + 55 móvil + 58 escritorio).

### Decisiones de entorno

- **Analítica bloqueada:** un `beforeEach` de soporte aplica `cy.intercept('**/_vercel/insights/**', { statusCode: 204 })` en todas las pruebas, para que las corridas de CI no cuenten como visitas en Vercel Analytics.
- **Formulario:** solo se envía el formulario **vacío**, que el servidor rechaza con `VALIDATION` antes de llegar a Turnstile o al correo. La prueba espía el `POST` y falla si la respuesta no es un rechazo (`"ok":true` nunca debe aparecer). No se completa ningún campo con datos válidos y no se intenta resolver ni saltar Turnstile.
- **Scroll horizontal:** se compara `scrollWidth` con `clientWidth`. Antes se comparaba con `window.innerWidth`, y eso escondía hasta 15 px de desborde cuando hay barra de scroll clásica.
- **Viewport:** se define en la raíz de `cypress.config.ts`. Dentro del bloque `e2e` pisaba a `--config`, y hasta el 2026-12-15 la corrida "móvil" se ejecutaba a 1440×900.
- **Intro:** se marca como vista antes de cada visita (`sessionStorage`), salvo en CP-25, para no depender de su duración.
- **Bugs conocidos:** un defecto real del sitio deja su prueba en rojo y queda descrito en `docs/hallazgos-<fecha>.md`. Hoy no hay ninguno abierto.
- **Producción como entorno:** los datos son estables pero el contenido puede cambiar; las aserciones usan rol y estructura; los textos exactos (títulos, menú, cifras) están en `cypress/support/constants.ts` y en `comprobante.cy.ts`, leídos de producción.

## 4. Criterios de entrada y salida

**Entrada**
- El sitio responde 200 en `/en` y `/es`.
- Dependencias instaladas (`npm ci`) y Cypress verificado.
- Sin cambios pendientes sin revisar en las especificaciones.

**Salida**
- 100 % de los casos CP-01…CP-29 ejecutados: los E2E en los dos viewports (CP-20 solo en escritorio) y los de API una vez.
- 0 pruebas fallidas, o cada fallo documentado con pasos para reproducirlo y enlazado en el README.
- Lint sin errores y CI en verde.

## 5. Casos de prueba

| ID | Descripción | Pasos | Resultado esperado | Tipo |
|---|---|---|---|---|
| CP-01 | Inicio en inglés | 1. Visitar `/en`. 2. Revisar el `h1` y los botones de CV. | El `h1` es "Frander Centeno"; el CV de la cabecera (en móvil, del menú) y el del final apuntan a `/cv/CV_Frander_Centeno_EN.pdf`. | E2E |
| CP-02 | Inicio en español | Igual que CP-01 en `/es`. | Igual, con `/cv/CV_Frander_Centeno_ES.pdf`. | E2E |
| CP-03 | Tarjetas destacadas | En `/en` y `/es`, hacer clic en cada una de las 4 tarjetas. | Cada una navega a su caso y muestra su `h1`. | E2E |
| CP-04 | Casos en inglés | 1. Visitar `/en/projects/<slug>` (×8). | Un solo `h1` con el título del caso y las 6 secciones (`h2`). | E2E |
| CP-05 | Casos en español | 1. Visitar `/es/projects/<slug>` (×8). | Igual que CP-04. | E2E |
| CP-06 | Selector de idioma conserva la ruta | 1. Visitar `/en/projects/purareserva`. 2. Cambiar idioma a español. | La URL es `/es/projects/purareserva` y el contenido está en español. | Regresión |
| CP-07 | Slug inexistente | 1. Pedir `/en/projects/no-existe`. | Respuesta 404 y se muestra la página de error. | E2E |
| CP-08 | Menú móvil | 1. En 375 px abrir el menú. 2. Seguir un enlace de ancla. 3. Reabrir y pulsar Escape. (En escritorio, en `/en` y `/es`: el botón de menú no se ve y se ven en línea las 5 entradas, el selector de idioma y el CV.) | El menú abre (`aria-expanded=true`), lleva a la sección y cierra con Escape. | Accesibilidad |
| CP-09 | Formulario vacío | 1. Ir a `#contact`. 2. Enviar sin completar. | El servidor rechaza el envío (`VALIDATION`) y cada campo muestra su error visible, con `aria-invalid="true"` y `aria-describedby` apuntando al mensaje. Turnstile no interviene. | Accesibilidad |
| CP-10 | Sin scroll horizontal | 1. Para 320, 360, 375, 768, 1024 y 1440 px, visitar los 2 inicios y los 16 casos. 2. Comparar `scrollWidth` con `clientWidth`. | Sin diferencia. Una prueba por ancho y por grupo (inicios, casos); el error nombra cada página desbordada. Antes falló por los issues #1 y #2 y por los hallazgos de `docs/hallazgos-2026-12-15.md`, ya corregidos. | Regresión |
| CP-11 | Sitemap | 1. `GET /sitemap.xml`. | 200 y exactamente 20 `<loc>` (2 inicios + 2 de `/qa` + 8 casos × 2 idiomas). | API |
| CP-12 | Robots | 1. `GET /robots.txt`. | 200 y contiene `Sitemap: https://frandercenteno.vercel.app/sitemap.xml`. | API |
| CP-13 | OG del inicio | 1. `GET /en/opengraph-image`. | 200 y `content-type: image/png`. | API |
| CP-14 | OG de un caso | 1. `GET /en/projects/purareserva/opengraph-image`. | 200 y `content-type: image/png`. | API |
| CP-15 | PDF del CV | 1. `GET` de los dos PDF. | 200 y `content-type: application/pdf` en ambos. | API |
| CP-16 | Encabezados de seguridad | 1. `GET /en`. | Presentes `content-security-policy`, `x-content-type-options: nosniff` y `referrer-policy`. | API |
| CP-17 | Idioma de entrada | 1. `GET /` con `Accept-Language: es` sin seguir redirecciones. | Redirección (307) con `Location: /en`. | API |
| CP-18 | Botones del hero | En `/en` y `/es`, revisar los enlaces del hero. | Exactamente tres: WhatsApp, LinkedIn y GitHub, con su destino y en pestaña nueva. | E2E |
| CP-19 | Orden de las secciones | Leer las secciones del inicio. | About, Selected work, Other projects, Stack, Experience, Contact. | E2E |
| CP-20 | Scroll-spy (escritorio) | Llevar cada sección al centro de la pantalla. | Solo su enlace del menú queda marcado (`aria-current`). | E2E |
| CP-21 | Destacados | Leer los destacados. | 4 en el orden del sitio; `comprobante-cr` y `purareserva-mobile` primero y, en escritorio, más anchos. | E2E |
| CP-22 | Other projects | Leer la lista. | `nicoya-zmt`, `asada-gamalotal`, `pipeline-bccr`, `turismo-cr` y la suite de QA, cuyo enlace va a `/qa`. | E2E |
| CP-23 | Casos de Other projects | En `/en` y `/es`, hacer clic en el enlace al caso de cada uno. | Navega a su caso. | E2E |
| CP-24 | Stack | Leer la sección. | 5 grupos y cada tecnología con icono. | E2E |
| CP-25 | Intro | Primera visita y recarga. | La intro corre una vez, termina sola y no se repite en la sesión. | E2E |
| CP-26 | Next project | Desde el primer caso, pulsar 8 veces. | Recorre los 8 en orden y vuelve al primero. | E2E |
| CP-27 | Cifras de comprobante-cr | Abrir el caso en `/en` y `/es`. | 42, 1 002 y 94,0 % (en inglés 1,002 y 94.0%). | E2E |
| CP-28 | Límites | Ir al bloque de límites. | Visible, con 4 puntos. | E2E |
| CP-29 | Aviso del demo | Leer el aviso del caso. | Dice un minuto y medio; la página no dice "30 s". | E2E |

## 6. Riesgos

- Pruebas contra producción: un cambio de contenido puede romper aserciones.
- GitHub desactiva los workflows programados tras 60 días sin actividad en el repo.
- Turnstile puede cambiar el comportamiento del formulario sin aviso.
