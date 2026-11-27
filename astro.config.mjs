// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// https://astro.build/config
export default defineConfig({
  markdown: {
    // Enable `## Heading {#custom-id}` syntax so Markdown pages can use
    // stable, short anchors for deep links (e.g. /versions#schema).
    processor: satteri({ features: { headingAttributes: true } }),
  },
});
