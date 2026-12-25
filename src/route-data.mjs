// Starlight route middleware (openspec change ux-docs-pass, design.md D3). The changelog's
// headings come from a component, which Starlight's table of contents cannot see, so its dates are
// added here, at build time.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { changelogToc, readEntries, sortNewestFirst } from './lib/changelog.mjs';

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  if (route.id === 'changelog' && route.toc) {
    route.toc.items.push(...changelogToc(sortNewestFirst(readEntries())));
  }
});
