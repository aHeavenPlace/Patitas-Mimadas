# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personas en Bucaramanga, Santander (Colombia) y alrededores que buscan comprar productos para sus mascotas apoyando una causa solidaria, adoptar perros o gatos rescatados, o realizar donaciones y voluntariado.

## Product Purpose

Patitas Mimadas es un refugio de animales (perros y gatos) en Bucaramanga, Santander, Colombia. El sitio web conecta a la comunidad con el refugio a través de tres pilares en orden de prioridad:
1. **Tienda solidaria**: venta de productos para perros y gatos (alimentación, juguetes, accesorios, cuidado) con carrito y confirmación de pedido por WhatsApp.
2. **Adopciones**: presentación de animales rescatados disponibles para adopción y contacto directo por WhatsApp o formulario.
3. **Donaciones y ayuda**: aportes económicos por WhatsApp (montos sugeridos en COP o monto libre), voluntariado y difusión.

## Positioning

Un refugio solidario local donde cada compra en la tienda de mascotas financia directamente el cuidado, alimentación y atención veterinaria de los animales rescatados.

## Operating Context

- Navegación superior fija/accesible que permite saltar rápidamente entre Tienda, Adopciones, Nuestra historia, Donaciones y Contacto.
- Flujo de compra sin pasarela bancaria integrada: el carrito agrupa productos y redirige a WhatsApp con el detalle del pedido.
- Adopciones y donaciones también se gestionan vía WhatsApp y formulario de contacto.
- Ubicación provisional: Bucaramanga, Santander, Colombia (precios y donaciones en pesos colombianos COP; corregir placeholders heredados de Argentina o "Género").

## Capabilities and Constraints

- Sitio estático en HTML, CSS y JavaScript vanilla (`index.html`, `css/styles.css`, `js/main.js`) sin framework ni backend.
- Secciones y funciones requeridas: barra de navegación superior con carrito, hero principal, **Tienda** (con filtro por categorías y carrito modal), **Adopciones** (animales destacados), **Nuestra historia** (fundado en 2020), **Donaciones** (selector de montos y CTA WhatsApp), **Contacto** (lista de formas de ayudar + formulario) y **Footer**.
- El número real de WhatsApp y datos finales de contacto quedan pendientes de reemplazo por el usuario (mantener placeholder claramente editable).

## Brand Commitments

- Nombre: **Patitas Mimadas** ("Refugio de animales · Un hogar para cada vida").
- Se realiza un rediseño visual completo: la paleta y estilos anteriores no son vinculantes.

## Evidence on Hand

- Fotografía principal existente: `assets/banner.jpg` (gato).
- Fotografías de historia/refugio existentes: `assets/AboutUS/1.jpg`, `assets/AboutUS/2.jpg`, `assets/AboutUS/3.jpg`.
- Catálogo actual de 20 productos y 3 animales destacados (`Luna`, `Kai`, `Rocco`) en `js/main.js` (algunos textos y precios requieren limpieza/localización a Colombia).
- Ausencias que no deben inventarse: testimonios de adoptantes, métricas de rescates no confirmadas, certificaciones legales o pasarelas de pago reales.

## Product Principles

- **Tienda primero, causa siempre**: facilitar la compra solidaria en el primer recorrido sin perder el propósito del refugio.
- **Acción directa por WhatsApp**: cada producto, animal en adopción y donación tiene un camino claro y sin fricción hacia WhatsApp.
- **Claridad local**: copy natural en español colombiano, precios en COP y ubicación en Bucaramanga, Santander.
- **Accesibilidad y móvil primero**: navegación limpia sin solapamientos, contraste legible y operación cómoda desde el celular.
