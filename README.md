# Tienda de Celulares

Sitio de la tienda hecho con **Astro + React (islas) + TypeScript estricto**.
Las páginas se generan como HTML estático (rápido y bueno para SEO) y solo las partes
interactivas (carrito, selectores, tema) usan React.

## Requisitos

- Node.js 22.23.4 o superior
- pnpm

## Comandos

| Comando                             | Qué hace                                  |
| ----------------------------------- | ----------------------------------------- |
| `pnpm install`                      | Instala dependencias                      |
| `pnpm dev`                          | Servidor local en `http://localhost:4321` |
| `pnpm build`                        | Genera el sitio en `dist/`                |
| `pnpm preview`                      | Sirve `dist/` para probar el build        |
| `pnpm check`                        | Revisa tipos de TypeScript y Astro        |
| `pnpm lint` / `pnpm lint:fix`       | ESLint (corrige lo automático con `:fix`) |
| `pnpm format` / `pnpm format:check` | Prettier                                  |

## Estructura

```
public/                  Archivos servidos tal cual (favicon, robots.txt)
src/
  components/
    layout/              Header, footer, menú lateral (.astro)
    ui/                  Piezas reutilizables: botones, tarjetas, etiquetas (.astro)
    islands/             Componentes React interactivos (.tsx), se usan con client:*
    product/             Piezas de la página de producto: galería (.astro)
  config/site.ts         Nombre de la tienda, WhatsApp, moneda: un solo lugar
  content/celulares/     Un archivo por producto (colección de contenido)
  layouts/               Plantillas de página (BaseLayout.astro)
  lib/                   Funciones puras: formato de precios, mensaje de WhatsApp
  pages/                 Rutas del sitio (cada archivo = una URL)
  styles/                CSS global y tokens de tema
```

## Convenciones

- **Importaciones:** usa el alias `@/` en lugar de rutas relativas largas (`@/lib/format`).
- **Archivos:** componentes en `PascalCase` (`ProductCard.astro`, `CartDrawer.tsx`);
  funciones y utilidades en `camelCase` (`format.ts`).
- **Astro vs React:** si no necesita estado ni eventos, es un componente `.astro`.
  Si es interactivo, es una isla React en `components/islands/`, cargada con
  `client:visible` (o `client:load` solo si debe funcionar al instante, como el header).
- **Ramas:** `feat/TIENDA-NN-descripcion`, `fix/TIENDA-NN-descripcion`, `chore/…`.
- **Commits:** en presente y con el ticket, p. ej. `feat(TIENDA-15): header con blur al hacer scroll`.
- Antes de subir: `pnpm check && pnpm lint && pnpm format:check`.

## Tema claro/oscuro y colores

El tema vive en `<html data-theme="dark|light">`. `BaseLayout.astro` lo aplica antes de pintar
(sin destello) y `src/lib/theme.ts` tiene `getTheme()` / `setTheme()` para cambiarlo.
Los valores de cada color están en `src/styles/global.css`; **usa siempre estas clases, nunca un hex suelto**,
así todo cambia solo al alternar el tema.

| Clase                                   | Uso                                              |
| --------------------------------------- | ------------------------------------------------ |
| `bg-bg`                                 | Fondo de la página                               |
| `bg-card`, `bg-card-alt`                | Tarjetas y paneles                               |
| `text-fg-strong`                        | Títulos                                          |
| `text-fg`                               | Texto normal                                     |
| `text-fg-soft`                          | Texto secundario                                 |
| `text-fg-muted`                         | Notas, etiquetas pequeñas                        |
| `text-link`                             | Enlaces                                          |
| `text-tag`                              | Etiquetas pequeñas en mayúsculas (Nuevo, Oferta) |
| `bg-accent text-accent-fg`              | Pastilla naranja "Nuevo" (igual en ambos temas)  |
| `bg-btn text-btn-fg hover:bg-btn-hover` | Botón principal                                  |
| `border-line`, `border-line-strong`     | Bordes y separadores                             |
| `bg-glass`                              | Header con blur al desplazarse                   |
| `bg-panel`                              | Menú lateral y avisos                            |
| `bg-cart-mobile`, `bg-cart-desktop`     | Carrito                                          |
| `hover:bg-hover`                        | Fondo al pasar el mouse en botones de ícono      |
| `bg-selected`                           | Opción elegida (almacenamiento)                  |
| `hero-bg animate-hero-drift`            | Fondo degradado del hero (colores en `--hero-*`) |

Contraste comprobado (WCAG AA, mínimo 4.5:1): el texto más tenue es `text-fg-muted` en modo claro, con 4.66:1.
Variante puntual por tema: `dark:...` (sigue al botón de tema, no al sistema).

## Cómo agregar un celular
Cada celular es un archivo JSON en `src/content/celulares/`. **El nombre del archivo es su URL**:
`iphone-16-pro-max.json` → `/celulares/iphone-16-pro-max` (minúsculas, números y guiones).
Las fotos van en la misma carpeta. Si algo está mal escrito o falta, `pnpm dev`/`pnpm build`
muestran un error en español con el archivo y el campo a corregir.

```json
{
  "name": "iPhone 16 Pro Max",
  "brand": "Apple",
  "tag": "Nuevo",
  "featured": true,
  "available": true,
  "description": "Texto propio de la tienda, de al menos 40 caracteres.",
  "highlights": ["Pantalla de 6,9 pulgadas", "Chip A18 Pro"],
  "prices": [
    { "storage": "256 GB", "price": 1199 },
    { "storage": "512 GB", "price": 1399, "compareAtPrice": 1499 }
  ],
  "colors": [{ "name": "Titanio negro", "hex": "#3c3c3d" }],
  "specs": { "display": "6,9 pulgadas", "chip": "A18 Pro", "battery": "…" },
  "images": ["./iphone-16-pro-max.avif"],
  "seoTitle": "(opcional, máx. 60 caracteres)",
  "seoDescription": "(opcional, máx. 160 caracteres)"
}
```

| Campo | Obligatorio | Notas |
|---|---|---|
| `name`, `brand`, `description` | Sí | `description` de 40+ caracteres, escrita por la tienda |
| `prices` | Sí | Al menos uno; sin almacenamientos repetidos. `compareAtPrice` = precio anterior (mayor que `price`) |
| `tag` | No | `Nuevo`, `Oferta` o `Popular` |
| `featured` | No | Aparece en el hero. **Solo uno** a la vez |
| `available` | No | `false` lo oculta sin borrarlo |
| `highlights` | No | Hasta 4, para el reverso de la tarjeta |
| `colors` | No | `hex` con formato `#RRGGBB` |
| `specs` | No | `display`, `chip`, `ram`, `mainCamera`, `frontCamera`, `battery`, `os`, `connectivity`, `weight`, `waterResistance` |
| `images` | No | Rutas relativas; sin fotos se dibuja un celular genérico |
| `seoTitle`, `seoDescription` | No | Si faltan se generan solos |
