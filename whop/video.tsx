// Copiar a src/routes/video.tsx. Sirve public/video.html en la dirección limpia /video (sin .html).
import { createFileRoute } from '@tanstack/react-router'
// @ts-ignore  (Vite: importa el archivo como texto)
import html from '../../public/video.html?raw'

export const Route = createFileRoute('/video')({
  server: {
    handlers: {
      GET: () =>
        new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } }),
    },
  },
})
