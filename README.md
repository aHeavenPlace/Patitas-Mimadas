# Refugio de Animales

Página web de un refugio solidario de animales (perros y gatos).
Acogedor, responsable y visualmente vivo, pensado para conectar
comunidadarios, adoptantes y voluntarios.

---

## 📁 Estructura del proyecto

```
/refugio
├── index.html              # Página principal
├── css/
│   └── styles.css          # Estilos (variables, layout, componentes)
├── js/
│   └── main.js             # Funcionalidad (menú móvil, scroll, contacto)
├── assets/
│   └── (fotos, logotipo, sonidos)
├── design-system/
│   ├── tokens.css          # Variables CSS
│   ├── tokens.json         # Fuente de verdad de los tokens (W3C)
│   ├── MASTER.md           # Documentación del sistema de diseño
│   └── pages/              # Reglas por página (opcional)
├── README.md
└── .gitignore
```

## 🚀 Cómo probar localmente

```bash
# Opción 1 (recomendada): Python 3
python3 -m http.server 8000

# Opción 2: Node.js
npx http-server -p 8000

# Opción 3: PHP
php -S localhost:8000
```

Luego abrí `http://localhost:8000` en tu navegador.

## 🎨 Sistema de diseño

- **Paleta:** verde esperto (`#4A7C59`), terracota cálida (`#E07A5F`),
  crema tierra (`#FBF5EA`).
- **Tipografía:** Playfair Display (títulos) + Noto Sans JP (cuerpo) + Bebas Neue (sobre).
- **Tokens:** `design-system/tokens.json` es la fuente de verdad;
  `design-system/tokens.css` se regula a sí mismo desde ahí.
- **Paleta actionable:** público para usar en elementos CTAs y botones.

## 📱 Responsive

- 375px · 768px · 1024px · 1440px
- Menú hamburguesa en móvil, sin scroll horizontal.

## ♿ Accesibilidad

- `prefers-reduced-motion` respetado
- Foco visible (`:focus-visible`)
- Contraste ≥ 4.5:1 para texto
- ARIA en componentes interactivos

## 🌐 Despliegue

- Hostinger / GitHub Pages (rama `main`)
- .htaccess con cache strategy (HTML/CSS/JS sin cache; imágenes/fuentes con cache larga)

## 🤝 Contribuciones

1. Fork
2. `git checkout -b feature/Nombre`
3. Commit `feat(scope): ...`
4. Push
5. Pull Request

## 📝 Licencia

MIT


---
## Refugio - Unified Web

### Estructura
- `index.html`: Página principal unificada
- `css/styles.css`: Hoja de estilos organic-design
- `js/main.js`: Lógica (carrito, WhatsApp, donaciones, contacto)
- `design-system/tokens.css`: Tokens de diseño

### Testing local
```bash
cd /home/sora/Documentos/Refugio
python3 -m http.server 8888
# Ver en http://localhost:8888
```
