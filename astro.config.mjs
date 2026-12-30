import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// When the custom domain is live, change this and add public/CNAME.
export default defineConfig({
  site: 'https://dantearcese.github.io',
  integrations: [mdx(), sitemap()],
});
