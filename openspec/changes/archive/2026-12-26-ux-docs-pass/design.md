## Context

Starlight 0.43 renders the frame, `starlight-page-actions` 0.7.1 the page buttons. Both are changed
only through Starlight's component overrides, route middleware, translations and `customCss`.
Nothing here needs an internal detail: every file is site code or public text.

## Decisions

### D1. Own page actions, plugin kept for the Markdown copies

The plugin renders its buttons inside the area Pagefind indexes, and its menu never closes from the
keyboard. Its button components are not exported, so they cannot be wrapped. `components.PageTitle`
set by the site wins over the plugin's, so `PageActions.astro` replaces them: a copy button and a
native `<details>` with three links. `<details>` opens, closes and announces its state without
script; a few lines add Escape and a click outside. A `popover` was rejected: placing it under its
button needs anchor positioning, which not every browser has.

The buttons are rendered twice, under the title and before the footer, and CSS shows one of them
(the 50rem breakpoint Starlight uses for its phone layout). The hidden copy is `display: none`, so
keyboard and screen reader users meet one.

### D2. The sidebar script

`collapsed: true` on every group; Starlight opens the current one. An inline script in the
`Sidebar` override runs after Starlight restores its stored scroll position. It opens the current
page's group (a reader may have closed it earlier) and scrolls only if the item is out of view, so
a normal click in the menu does not move it. On phones it runs on the menu's `toggle` event. It is
site chrome, like search and the theme switch: the changelog page's own content still ships no
script.

### D3. The table of contents of the changelog comes from route data

Headings rendered by a component never reach Starlight's table of contents. A route middleware
(`src/route-data.mjs`) adds the dates at build time from the same entries. Entry titles are left
out: with tens of entries the list would be as long as the page.

### D4. The 404 page is a route, not a content page

A `404.md` in the docs collection would be published in `llms-full.txt`, as a Markdown copy and in
the route list. `src/pages/404.astro` uses `<StarlightPage>` instead, so it has the header, the
sidebar and search and is in none of those. Links are absolute paths, since it answers at any URL.

### D5. Fallback fonts

`@font-face` rules over fonts already on the device (`local()`), with `size-adjust` and ascent,
descent and line gap overrides, make the first paint take the same room as the final one. Two
families per brand font: Arial (Windows, Apple; Liberation Sans has the same widths) and Roboto
(Android). The numbers come from the font files' own metrics and the average width of this site's text.

Preloading the two Latin files was tried and dropped. On simulated slow 4G it moved the first paint
from about 0.47 s to 0.73 s, because the fonts take bandwidth from the stylesheet, and it left the
layout shift exactly the same.

### D6. Badges

New is solid iris, Improved the iris tint, Fixed the inline-code surface: three existing brand
pairs, told apart by their text and not only their colour. `CONTRAST_PAIRS` covers them.

### D7. Script budget

The new scripts replace the plugin's and stay within `scripts/budget.json`, which is unchanged. Pages
with code blocks end a few bytes under it, so the next script on the site has to raise it on purpose.

## Risks / Trade-offs

- [A section added later has no home card] → `check-site` fails until it has one.
- [Collapsed groups hide pages from someone browsing] → the home page has a card per section, and
  Starlight remembers the groups a reader opens.
- [A line can still wrap differently in the fallback] → no page shifts by more than 0.1, the limit
  for a good score, with the fonts held back on purpose; 11 pages did before.
