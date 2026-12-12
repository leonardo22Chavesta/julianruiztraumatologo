// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://julianruiztraumatologo.com',
  // CSS en línea: evita una petición que bloquea el primer pintado
  build: { inlineStylesheets: 'always' },
});

