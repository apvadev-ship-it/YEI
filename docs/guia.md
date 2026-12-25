# Guía técnica

> [!NOTE]
> Este repositorio guarda la primera versión de la tienda. Las imágenes del README muestran la que está en línea hoy en [yeiapparel.co](https://yeiapparel.co), cuyo código está en otro repositorio.

Tienda hecha con React, TanStack Start, Tailwind CSS y Vite.

## Empezar

Necesitas [Bun](https://bun.sh) y [Node.js](https://nodejs.org).

```sh
bun install
bun run dev
```

| Comando | Qué hace |
|---|---|
| `bun run dev` | Abre la tienda en tu computador |
| `bun run build` | Construye la versión de producción |
| `bun run lint` | Revisa el código |

La sección de Instagram puede leer de Supabase con las variables `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.

## Estructura

```text
├── src/
│   ├── routes/              Inicio, tienda, producto e historia
│   ├── components/yei/      Componentes de la marca
│   ├── components/ui/       Componentes base
│   ├── lib/products.ts      Productos, precios y tallas
│   ├── lib/cart.tsx         Carrito
│   └── styles.css           Colores y tipografía
├── public/                  Archivos públicos
├── docs/                    Guía, brief e imágenes del README
├── herramientas/depuracion/ Scripts sueltos de pruebas
└── .output/                 Versión construida
```

## Publicar

Cada `push` a `main` publica el worker `yei` en Cloudflare.
