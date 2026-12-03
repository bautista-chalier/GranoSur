# Grano Sur 🛒

Tienda online de almacén y despensa, hecha como **Proyecto Final** de Talento Tech (Front-End JS).

**Sitio publicado:** https://bautista-chalier.github.io/GranoSur/

## ¿De qué trata?

Es un e-commerce simple: los productos se traen de una API REST, se pueden agregar a un carrito que se guarda en el navegador, y hay un formulario de contacto para enviar consultas.

## Qué incluye

- **HTML semántico:** `header`, `nav`, `main`, `section`, `aside` y `footer`.
- **CSS:** Bootstrap 5 + `styles.css` propio con Google Fonts, Flexbox (productos), Grid (reseñas) y Media Queries (contacto).
- **JavaScript (`script.js`):**
  - `fetch` a la API de [DummyJSON](https://dummyjson.com/) para mostrar productos en cards (imagen, título y precio).
  - Carrito con `localStorage`: agregar, cambiar cantidades, eliminar, vaciar, total y contador en tiempo real.
  - Simulación de compra.
  - Validación del formulario (campos requeridos y formato de correo).
- **Formulario de contacto** conectado a [Formspree](https://formspree.io/).
- **Accesibilidad y SEO:** `alt` en imágenes, enlace para saltar al contenido, navegación con teclado, etiquetas `aria`, metaetiquetas en el `head`.
- **Multimedia:** mapa de Google Maps con `iframe`.

## Estructura

```
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Cómo verlo en tu compu

Descargá el repositorio y abrí `index.html` en el navegador (necesita internet para cargar la API).
