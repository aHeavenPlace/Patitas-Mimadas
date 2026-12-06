# Design System Master — Patitas Mimadas

> **LÓGICA:** Al construir una página, revisá `design-system/pages/[nombre].md`.
> Si existe, sus reglas **anulan** al Master. Si no, seguir reglas abajo.

---

**Proyecto:** Patitas Mimadas — Refugio de animales (Bucaramanga, Santander)
**Estilo vigente:** Corazón Lima (v2 en prueba, derivado del logo real)
**Archivos de tokens:** `tokens.json` (W3C DTCG) y `tokens.css` (`:root`).
**Fuente de verdad de color:** el logo real `assets/banner.jpg`, sampled el 2026-12-06.
Si `tokens.json` y `tokens.css` difieren, gana `tokens.css` (es el que carga la página) y hay que resincronizar el JSON.

---

## Paleta "Corazón Lima"

| Uso | Hex | Variable CSS | Origen en el logo |
|-----|-----|--------------|-------------------|
| Noche (hero/header/footer) | `#04150D` | `--color-night` | fondo negro verdoso de la obra |
| Tinta (texto, bordes, sombras) | `#073B22` | `--color-ink` | wordmark "PATITAS MIMADAS" |
| Tinta suave (texto secundario) | `#2E5B3F` | `--color-ink-soft` | derivado de la tinta |
| Lima corazón (acción) | `#94D839` | `--color-lime` | centro del corazón |
| Lima alta | `#A6E33F` / `#B6EB4C` | `--color-lime`→ bright | parte alta y brillo del corazón |
| Lima suave (fondos alternos) | `#EFF7D9` | `--color-lime-soft` | tinte del lima |
| Lima profundo (links en claro) | `#3F6B0A` | `--color-lime-deep` | lima oscurecido legible |
| Crema (fondo claro) | `#FBFFF3` | `--color-cream` | blanco cálido de la gata |
| Porcelana (tarjetas) | `#FFFFFF` | `--color-porcelain` | — |

**The Lime Rule:** sobre lima siempre texto tinta `#073B22` (contraste ≈7.6:1). Nunca texto blanco sobre lima, nunca lima como texto de lectura sobre crema/blanco.

## Tipografía

- **Titulares:** Fredoka 600 — redonda y chunky, eco del lettering del logo.
- **Cuerpo:** Nunito Sans 600/700/800/900.
- **Google Fonts:** `https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito+Sans:wght@400;600;700;800;900&display=swap`

## Espaciado y radios

Espaciado: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 88 (`--space-1`…`--space-9`).
Radios: inputs `12px`, tarjetas `20px`, bloques grandes `28px`, botones/chips/badges `999px`.

## Elevación

Sistema **sticker**: borde `2px solid #073B22` + sombra dura desplazada
(`--shadow-sticker: 6px 6px 0 #073B22`, `--shadow-sticker-sm: 4px 4px 0 #073B22`).
Hover: la pieza se mueve (−2px,−2px) y la sombra crece. Active: se aplasta contra la sombra.
Los modales suman una sombra suave grande al fondo. Divisores decorativos: `3px dashed` tinta al 35%.

## Componentes

### Botones (píldora, borde tinta, sombra sticker-sm, alto ≥ 48px)

```css
.btn-primary { background: var(--color-lime); color: var(--color-ink); border-radius: var(--radius-pill); min-height: 52px; }
.btn-whatsapp { background: var(--color-ink); color: var(--color-lime); } /* variante display */
```

### Tarjetas

- `.product-card` / `.adoption-card`: fondo blanco, borde tinta 2px, radio 20–28px, hover con sombra sticker.
- La imagen del producto es un botón real (`.product-media-button`) con `aria-label`; nada de handlers solo-clic en el `<article>`.
- Filtros de categoría: `role="group"` + `aria-pressed` (no `tablist`).

### Header y hero

Header oscuro continuo con el hero (fondo night, borde inferior lima). Marca: huella SVG tinta dentro de círculo lima.
El hero funde `banner.jpg` con máscara radial: su fondo negro desaparece en el fondo night. Sin animación infinita.

### Modales

Cerrados: `visibility: hidden` (fuera del tab order). Al abrir: foco al botón cerrar.
Al cerrar: foco vuelve al disparador. Tab atrapado dentro mientras está abierto. Escape y overlay cierran.

### Anclas con header fijo

`html { scroll-padding-top: calc(var(--nav-height) + 20px) }` — ningún título queda tapado al navegar por anclas.

## Activos en prueba

Las fotos de productos/animales son **placeholders** hasta que el refugio entregue fotos reales.
`assets/banner.jpg` es el logo real y la fuente de toda la paleta: no reemplazarlo por stock.

## Anti-patrones

- ❌ Emojis como iconos (usar SVG)
- ❌ Botones < 44px de alto (targets táctiles)
- ❌ Texto blanco o gris sobre lima
- ❌ Clics sin equivalente de teclado
- ❌ Modales que dejan elementos tabbables estando cerrados
- ❌ Contenido oculto bajo el header fijo al anclar
- ❌ Tokens viejos de mundos anteriores (terracota/papel, celadón pastel): este Master y `tokens.css` mandan

## Checklist previo a entregar

- [x] Sin emojis como iconos
- [x] Targets ≥ 44px, foco visible 3px, `prefers-reduced-motion` respetado
- [x] Contraste ≥ 4.5:1 (tinta sobre lima ≈ 7.6:1)
- [x] `scroll-padding-top` para anclas con header fijo
- [x] Responsive verificado: 375 / 768 / 1024 / 1440, sin scroll horizontal
- [x] Teclado: productos abribles, filtros con aria-pressed, modales con foco atrapado y devuelto
