# Hallazgos en el sitio, 2026-12-15

**Estado: los tres corregidos** en [Frandercc1234/portafolio#20](https://github.com/Frandercc1234/portafolio/pull/20). Lo que sigue es lo que se midió antes de la corrección.

Para el repo del portafolio (`Frandercc1234/portafolio`). Medido en producción con Cypress 16.3.0 (Electron), con la barra de scroll clásica de 15 px salvo que se indique otra cosa. Este repo no modifica el sitio.

## 1. El inicio se desplaza 8 px en horizontal

- **URL:** https://frandercenteno.vercel.app/en y /es
- **Anchos:** ventanas de 320, 375, 768, 1024 y 1440 px. A 360 px el inicio se desplaza 16 px, pero ese desborde viene entero de la cabecera (hallazgo 2).
- **Afecta:** navegadores con barra de scroll visible que ocupa espacio (Windows y Linux de escritorio). Con barra superpuesta, como en un celular, estos 8 px no aparecen.
- **Pasos:** 1. Abrir `/en` en Chrome o Edge en Windows. 2. Ver la barra de scroll horizontal, o desplazar con Shift y la rueda.
- **Esperado:** `document.documentElement.scrollWidth` igual a `clientWidth`. **Obtenido:** 8 px más (1017 contra 1009 a 1024).
- **Causa:** `.hero::before` en `src/app/globals.css` usa `inset: -40px calc(50% - 50vw) 0`. `vw` incluye el ancho de la barra vertical. Al ocultar ese pseudo-elemento el desborde pasa de 8 a 0.
- **Severidad:** media.

## 2. La cabecera se desborda alrededor de 360 px de ancho

- **URL:** las 18 páginas (inicio y 8 casos, en `/en` y `/es`).
- **Con 360 px útiles** (celulares de 360 px, también con barra superpuesta; ventanas de 375 px con barra clásica en los casos): se pasa 1 px.
- **Con 345 px útiles** (ventana de 360 px con barra clásica): se pasa 16 px.
- **Pasos:** 1. Abrir cualquier caso con el emulador de dispositivo a 360 px. 2. Comparar `scrollWidth` con `clientWidth` en la consola.
- **Esperado:** iguales. **Obtenido:** 361 contra 360 en el celular; 361 contra 345 en la ventana de escritorio.
- **Causa:** la fila de la cabecera (nombre, selector de idioma y botón Menu). Al ocultar la cabecera, los 16 px pasan a 0. La regla `max-[359px]` del nombre, que lo deja partirse, mira el ancho de la ventana y no el útil, y empieza justo debajo de 360.
- **Severidad:** baja.

## 3. A 1024 px el botón de CV de la cabecera se parte en dos líneas

- **URL:** https://frandercenteno.vercel.app/en y /es (la cabecera es común a todas las páginas).
- **Ancho:** 1024 (a 1100 ya cabe en una línea).
- **Pasos:** 1. Abrir `/es` con la ventana a 1024 px. 2. Mirar la cabecera.
- **Esperado:** "Descargar CV" en una línea, con aire entre el nombre y el menú. **Obtenido:** botón de 63 px de alto en lugar de 44, en dos líneas, y 16 px entre "Frander Centeno" y el menú.
- **Severidad:** baja. Ninguna prueba lo cubre.
