// Copiar a src/routes/links.tsx. Sirve public/links.html en la dirección limpia /links (sin .html).
import { createFileRoute } from '@tanstack/react-router'
// @ts-ignore  (Vite: importa el archivo como texto)
import html from '../../public/links.html?raw'

export const Route = createFileRoute('/links')({
  server: {
    handlers: {
      GET: () =>
        new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } }),
    },
  },
})
