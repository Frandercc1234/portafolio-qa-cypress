# portafolio-qa-cypress

[![CI](https://github.com/Frandercc1234/portafolio-qa-cypress/actions/workflows/ci.yml/badge.svg)](https://github.com/Frandercc1234/portafolio-qa-cypress/actions/workflows/ci.yml)

Proyecto de QA con **Cypress + TypeScript** que prueba mi portafolio en producción: <https://frandercenteno.vercel.app>.

> **English summary:** Automated QA suite (Cypress, TypeScript, ESLint) that tests my live portfolio at the URL above: E2E tests on mobile (375×812) and desktop (1440×900), API tests with `cy.request` (sitemap, robots, OG images, CV PDFs, security headers, language redirect). It runs on every push and daily on a schedule (production smoke test) via GitHub Actions, uploading screenshots and videos on failure. Test plan: [`docs/plan-de-pruebas.md`](docs/plan-de-pruebas.md). Earlier runs found two horizontal-overflow bugs (issues [#1](https://github.com/Frandercc1234/portafolio-qa-cypress/issues/1) and [#2](https://github.com/Frandercc1234/portafolio-qa-cypress/issues/2)), fixed since. The 2026-12-15 run found three more, fixed in [Frandercc1234/portafolio#20](https://github.com/Frandercc1234/portafolio/pull/20): see [`docs/hallazgos-2026-12-15.md`](docs/hallazgos-2026-12-15.md).

## Qué se prueba

- **E2E** (`cypress/e2e/`), en móvil 375×812 y escritorio 1440×900: secciones del inicio, hero, destacados y "Other projects", stack, intro, los 8 casos en ambos idiomas, "Next project", las cifras y límites de `comprobante-cr`, selector de idioma, 404, menú y scroll-spy, validación del formulario de contacto y ausencia de scroll horizontal.
- **API** (`cypress/e2e/api/`, con `cy.request`): `sitemap.xml`, `robots.txt`, imágenes OG, PDF del CV, encabezados de seguridad y redirección de `/` a `/en`.

Detalles, alcance, criterios de entrada/salida y pasos de cada caso: [`docs/plan-de-pruebas.md`](docs/plan-de-pruebas.md).

### Decisiones importantes

- **El formulario nunca se envía con datos válidos** (llegaría a mi correo). Solo se envía vacío, que el servidor rechaza antes de Turnstile. No se intenta saltar Turnstile.
- Las peticiones a `/_vercel/insights/*` se bloquean para que las corridas no cuenten como visitas en Vercel Analytics.
- Selectores por rol o texto visible; `href`/`id` solo cuando no hay alternativa. Sin `cy.wait` con tiempos fijos. Cada prueba lleva su ID `CP-xx` en el nombre.

## Cómo correrlo

Requiere Node 20+ (probado con Node 24).

```bash
npm ci
npm run test:api       # pruebas de API (una vez)
npm run test:mobile    # E2E en 375×812
npm run test:desktop   # E2E en 1440×900
npm test               # todo lo anterior
npm run cy:open        # modo interactivo
npm run lint && npm run typecheck
```

## CI

`.github/workflows/ci.yml` corre lint, API y E2E (matriz móvil/escritorio) en cada push, y una vez al día (06:00 UTC) como smoke test contra producción. Si algo falla, sube capturas y videos como artefactos. *Nota:* GitHub desactiva los workflows programados tras 60 días sin actividad en el repositorio.

## Casos de prueba y estado

| ID | Caso | Tipo | Estado |
|---|---|---|---|
| CP-01 | Inicio `/en`: nombre y CV en cabecera y al final | E2E | Pasa |
| CP-02 | Inicio `/es`: nombre y CV en cabecera y al final | E2E | Pasa |
| CP-03 | 6 tarjetas destacadas navegan a su caso | E2E | Pasa |
| CP-04 | Casos en inglés: `h1` y sus secciones | E2E | Pasa |
| CP-05 | Casos en español: `h1` y sus secciones | E2E | Pasa |
| CP-06 | Selector de idioma conserva la ruta | Regresión | Pasa |
| CP-07 | Slug inexistente devuelve 404 | E2E | Pasa |
| CP-08 | Menú móvil y menú de escritorio | Accesibilidad | Pasa |
| CP-09 | Formulario vacío muestra errores por campo | Accesibilidad | Pasa |
| CP-10 | Sin scroll horizontal (320 a 1440 px) | Regresión | Pasa (tras corregir los hallazgos 1 y 2) |
| CP-11 | `sitemap.xml`: 200 y 20 URLs | API | Pasa |
| CP-12 | `robots.txt` apunta al sitemap | API | Pasa |
| CP-13 | OG del inicio es `image/png` | API | Pasa |
| CP-14 | OG de un caso es `image/png` | API | Pasa |
| CP-15 | PDF del CV: 200 y `application/pdf` | API | Pasa |
| CP-16 | Encabezados de seguridad presentes | API | Pasa |
| CP-17 | `/` abre en inglés aunque llegue `Accept-Language: es` | API | Pasa |
| CP-18 | Hero: WhatsApp, LinkedIn y GitHub | E2E | Pasa |
| CP-19 | Secciones del inicio en orden | E2E | Pasa |
| CP-20 | Scroll-spy del menú (solo escritorio) | E2E | Pasa |
| CP-21 | Destacados en orden, `comprobante-cr` y `purareserva-mobile` primero y en grande | E2E | Pasa |
| CP-22 | "Other projects" lista los que corresponden | E2E | Pasa |
| CP-23 | Los 2 casos de "Other projects" navegan a su caso | E2E | Pasa |
| CP-24 | Stack: 5 grupos con icono por tecnología | E2E | Pasa |
| CP-25 | Intro "FC": una vez por sesión | E2E | Pasa |
| CP-26 | "Next project" recorre los 8 casos | E2E | Pasa |
| CP-27 | `comprobante-cr`: cifras del caso | E2E | Pasa |
| CP-28 | `comprobante-cr`: bloque de límites visible | E2E | Pasa |
| CP-29 | `comprobante-cr`: aviso del demo sin "30 s" | E2E | Pasa |

**Última corrida (2026-12-16, en CI): 121 pruebas, todas pasan.**

| Corrida | Pruebas | Pasan | Fallan |
|---|---|---|---|
| API | 8 | 8 | 0 |
| E2E móvil (375×812) | 57 | 57 | 0 |
| E2E escritorio (1440×900) | 60 | 60 | 0 |

En la primera corrida del 2026-12-15 fallaban 16 (las 8 pruebas de CP-10, en móvil y en escritorio) por dos desbordes reales del sitio. Se corrigieron, junto con un tercer defecto del botón de CV que ninguna prueba cubre, en [Frandercc1234/portafolio#20](https://github.com/Frandercc1234/portafolio/pull/20). Detalle en [`docs/hallazgos-2026-12-15.md`](docs/hallazgos-2026-12-15.md).

### Bugs anteriores, ya corregidos

Ambos se corrigieron en [Frandercc1234/portafolio#5](https://github.com/Frandercc1234/portafolio/pull/5):

- [#1](https://github.com/Frandercc1234/portafolio-qa-cypress/issues/1): el header se desbordaba del viewport a 320 px y a 768 px.
- [#2](https://github.com/Frandercc1234/portafolio-qa-cypress/issues/2): scroll horizontal en la sección de contacto del inicio a 1024 px.

## Reportar un bug

Usá la plantilla [`.github/ISSUE_TEMPLATE/bug.md`](.github/ISSUE_TEMPLATE/bug.md). Este repo no modifica el sitio: los hallazgos se reportan como issues.
