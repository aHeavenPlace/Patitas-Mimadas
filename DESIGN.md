---
name: Patitas Mimadas
description: Refugio solidario de animales en Bucaramanga — estilo "Corazón Lima" derivado del logo real (assets/banner.jpg).
colors:
  night: "#04150D"
  ink: "#073B22"
  ink-soft: "#2E5B3F"
  lime: "#94D839"
  lime-bright: "#B6EB4C"
  lime-soft: "#EFF7D9"
  lime-deep: "#3F6B0A"
  cream: "#FBFFF3"
  porcelain-white: "#FFFFFF"
typography:
  display:
    fontFamily: "Fredoka, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.3rem, 4.4vw, 3.7rem)"
    fontWeight: 600
    lineHeight: 1.08
  headline:
    fontFamily: "Fredoka, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.7rem, 3vw, 2.45rem)"
    fontWeight: 600
    lineHeight: 1.12
  title:
    fontFamily: "Fredoka, system-ui, -apple-system, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "Nunito Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.65
  label:
    fontFamily: "Nunito Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 900
    letterSpacing: "0.05em"
rounded:
  sm: "12px"
  md: "20px"
  lg: "28px"
  pill: "999px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "24px"
  space-6: "32px"
  space-7: "48px"
  space-8: "64px"
  space-9: "88px"
components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    minHeight: "52px"
  button-display-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lime}"
    rounded: "{rounded.pill}"
  card-sticker:
    backgroundColor: "{colors.porcelain-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    border: "2px solid {colors.ink}"
    padding: "16px"
  input-field:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
    minHeight: "50px"
---

# Design System: Patitas Mimadas

## Overview

**Creative North Star: "El Corazón Lima"** (estilo v2 en prueba)

La identidad sale del logo real del refugio (`assets/banner.jpg`): un gran corazón **verde lima vivo** con el nombre en letras redondas verde tinta sobre fondo negro verdoso. El sitio traduce eso a un sistema "sticker" juguetón pero disciplinado: secciones oscuras (hero y header continuo) que se funden con la obra por máscara radial, superficies crema/lima suave, tarjetas blancas con borde tinta de 2px y sombra dura desplazada, botones píldora y tipografía redonda y chunky.

El sitio prioriza la tienda solidaria, seguida de las adopciones y las donaciones en COP vía WhatsApp (ver `PRODUCT.md`).

**Key Characteristics:**
- Lima del corazón (`#94D839`–`#B6EB4C`) como color de acción siempre con texto tinta encima (nunca texto lima sobre fondo claro para lectura).
- Tinta `#073B22` (el color del wordmark del logo) para bordes, texto y sombras duras tipo sticker.
- Fredoka para titulares (eco del lettering burbuja del logo) + Nunito Sans para cuerpo.
- Números tabulares (`tabular-nums`) en precios COP, montos de donación y totales del carrito.
- `scroll-padding-top` = altura del header + 20px: ningún título de sección queda oculto bajo el header fijo.
- Targets táctiles ≥ 44px en navegación, filtros, botones de acción, cantidades y cierres de modal.

## Colors

Colores primarios **sampled del logo** (`#94D839` centro, `#A6E33F` parte alta, `#B6EB4C` brillo, `#073B22` texto).

### Primary
- **Lime Heart** (`#94D839`): acción principal (botones, chips activos, banda de donaciones, badge de adopción) siempre con texto `#073B22`.
- **Ink Wordmark** (`#073B22`): texto principal, bordes sticker y estado seleccionado.

### Surface
- **Night** (`#04150D`): fondo del hero, header y footer; el negro verdoso de la obra del logo.
- **Cream** (`#FBFFF3`): fondo base de secciones claras.
- **Porcelain** (`#FFFFFF`): tarjetas, formulario y drawer.
- **Lime Soft** (`#EFF7D9`): fondos alternos (Adopciones, Contacto) y badges.

### Text
- **Ink Soft** (`#2E5B3F`): texto secundario sobre claro (≈7:1 sobre crema).
- **Lime Deep** (`#3F6B0A`): enlaces y etiquetas pequeñas de acción sobre claro (≈6:1).

### Named Rules
**The Lime Rule.** El lima `#94D839` nunca lleva texto blanco ni funciona como color de texto sobre fondos claros. Sobre lima siempre va tinta `#073B22`.

## Typography

**Display/Headings:** Fredoka (600). **Body:** Nunito Sans (600–900).

### Hierarchy
- **Display** (`600`, `clamp(2.3rem, 4.4vw, 3.7rem)`, `1.08`): titular del hero; la segunda línea va como marcador lima con tinta encima.
- **Headline** (`600`, `clamp(1.7rem, 3vw, 2.45rem)`, `1.12`): títulos de sección.
- **Title** (`600`, `1.05–1.5rem`, `1.25`): nombres de producto y de animales.
- **Body** (`600`, `1rem`, `1.65`): párrafos con ancho máximo `48–52ch`.
- **Label** (`900`, `0.72rem`, uppercase): badges de categoría y estado.

## Layout

Contenedor centrado `max-width: 1180px`, padding lateral `24px`, secciones con `88px` vertical.

- **Tienda:** 4 columnas en escritorio, 3 (`≤1024px`), 2 (`≤768px`), 1 (`≤480px`).
- **Adopciones:** spotlight + roster (1.15fr/1fr) en escritorio, 1 columna (`≤1024px`).
- **Historia/Contacto/Donaciones:** dos columnas, apiladas (`≤768px`; hero apila en `≤900px`).
- **Footer:** 4 columnas → 2 (`≤1024px`) → 1 (`≤768px`).

## Elevation & Shapes

Elevación = **sombra dura offset** (`6px 6px 0 #073B22`) + borde tinta 2px, estilo sticker. En hover la tarjeta se desplaza (−2px) y la sombra crece; en `:active` el botón "se aplasta" contra su sombra. Radios: `12px` (inputs), `20px` (tarjetas de producto), `28px` (adopción, formulario, modal de producto), `999px` (botones, chips, badges).

Divisores entre cabeceras de sección y listas: líneas punteadas tinta al 35% (`3px dashed`), otro guiño artesanal del sistema.

## Components

- **Header (`.site-header`):** oscuro `rgba(4,21,13,.94)` + blur, borde inferior lima 2px. Marca = huella tinta en círculo lima (SVG). Enlace activo = píldora lima con texto tinta. Altura 76px (68px en móvil).
- **Hero:** fondo night con resplandor radial lima y patrón de puntos; la obra `banner.jpg` (logo real) se integra con máscara radial que funde su fondo negro en el hero. Sin flotación infinita.
- **Botones:** píldora, mínimo 48–56px de alto, borde tinta 2px y sombra sticker-sm.
- **Tarjetas de producto:** la imagen es un `<button class="product-media-button">` real (operable por teclado, `aria-label="Ver detalle de …"`); el botón Agregar es independiente. Nada de clics solo en el `<article>`.
- **Filtros de categoría:** grupo con `aria-pressed` (no son tabs).
- **Modales (carrito y vista rápida):** `visibility: hidden` al cerrar (fuera del orden de tab), foco inicial al botón cerrar, devolución del foco al abrir, trampa de Tab básica, cierre con Escape/overlay.
- **Donaciones:** banda lima con montos en tarjetas blancas; el seleccionado es tinta con texto lima.

## Assets en prueba

Las fotos de productos y animales son **placeholders temporales** para probar composición: serán reemplazadas por fotos reales del refugio. La única pieza definitiva es el logo (`assets/banner.jpg`) del que deriva toda la paleta.

## Do's and Don'ts

- **Do** mantener texto tinta sobre cualquier superficie lima y verificar contraste ≥ 4.5:1 en texto.
- **Do** usar `tabular-nums` en precios y totales COP.
- **Do** conservar targets ≥ 44px y foco visible de 3px.
- **Don't** usar el lima como texto sobre crema/blanco.
- **Don't** usar emojis como iconos; SVG de trazo consistente.
- **Don't** ocultar contenido tras observers sin fallback visible en carga.
