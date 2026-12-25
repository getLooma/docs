/** The Markdown copy of a route: `/inbox/assign/` → `/inbox/assign.md`, `/` → `/index.md`. */
export function markdownOf(route) {
  return route === '/' ? '/index.md' : `${route.replace(/\/$/, '')}.md`;
}
