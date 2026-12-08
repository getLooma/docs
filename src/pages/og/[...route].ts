import { getCollection } from 'astro:content';
import { OGImageRoute } from 'astro-og-canvas';

// One 1200x630 Open Graph image per page (docs-discoverability spec), at /og/<entry id>.png.
const entries = await getCollection('docs');
const pages = Object.fromEntries(entries.map(({ id, data }) => [id, data]));

export const { getStaticPaths, GET } = await OGImageRoute({
  pages,
  // The brand (openspec change docs-brand, design.md D6): the paper wordmark on ink.
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.description,
    bgGradient: [[30, 27, 58]],
    border: { color: [167, 158, 240], width: 24, side: 'inline-start' },
    padding: 80,
    logo: { path: './src/brand/looma-logo-paper-240-v1.png', size: [240] },
    font: {
      title: { size: 72, weight: 'SemiBold', families: ['Sora'], color: [246, 241, 231] },
      description: { size: 36, families: ['Inter'], color: [201, 196, 222] },
    },
    // Vendored (SIL OFL 1.1, src/fonts/OFL.txt) so the build needs no network.
    fonts: ['./src/fonts/sora-600.ttf', './src/fonts/inter-400.ttf'],
  }),
});
