// Copiar a src/routes/comunidad.tsx. Sirve public/inicio.html en la dirección limpia /comunidad (sin .html).
import { createFileRoute } from '@tanstack/react-router'
// @ts-ignore  (Vite: importa el archivo como texto)
import html from '../../public/inicio.html?raw'

export const Route = createFileRoute('/comunidad')({
  server: {
    handlers: {
      GET: () =>
        new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } }),
    },
  },
})
