## Why

A review of the whole site found it sound (no dead link, no sideways scroll, no failing contrast)
but unfinished in places. The home page leads nowhere, the changelog cannot be scanned, the menu
does not show where you are, search indexes its own buttons, the text moves on phones when the
fonts arrive, and one FAQ answer is wrong. The owner approved this plan on 2026-12-25, including
the choices noted below.

## What Changes

- **A wrong answer.** `faq/index.md` said Looma never replies on its own. It does when an admin
  switches on AI answers. The FAQ (front matter and body), `privacy/how-looma-handles-data.md` and
  `ai/turn-ai-on-or-off.md` now agree with `ai/ai-answers-in-chat.md`.
- **Home page** (`index.mdx`): a "Start here" row and a card for every section.
- **404 page** (`src/pages/404.astro`): links to the home page and the most used guides.
- **Sidebar.** Groups are collapsed except the current one, and the current page is scrolled into
  view, also when the phone menu opens (`src/components/Sidebar.astro`). Pages of `inbox/`, `ai/`,
  `self-service/`, `quality/` and `integrations/` get a `sidebar.order`: basics and setup first,
  reference last.
- **Page actions.** The site's own `src/components/PageTitle.astro` and `PageActions.astro` replace
  the buttons of `starlight-page-actions`, which keeps writing the Markdown copies. They stay out
  of search, sit at the end of the page on phones, and the "Open" menu closes with a second click
  or Escape and tells assistive technology whether it is open.
- **Changelog page**: the dates in the table of contents, link icons on headings, a divider per
  date, smaller entry titles.
- **Fonts** (`src/styles/brand.css`): fallback faces with the brand fonts' metrics, so the text does
  not move when Inter and Sora arrive.
- **Brand details** (`src/styles/brand.css`): the iris focus ring the spec already asks for, badge
  colours from the brand palette, no code ligatures, larger tap areas for the phone header buttons,
  a shadow at the edge of a table that scrolls.
- **Small fixes**: the licence line's spaces and link colour (`src/components/Footer.astro`), help in
  a search with no result (`src/content/i18n/en.json`), the macro variables table in two columns.
- **Checks**: `scripts/check-site.mjs`, `scripts/lib/brand.mjs` and tests in `scripts/test/`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `docs-site`: the home page, the 404 page and how the sidebar shows the current page.
- `docs-brand`: fallback font metrics, badge colours, code without ligatures.
- `docs-changelog`: the changelog page's dates are in its table of contents.
- `docs-discoverability`: page actions stay out of search and work as a menu.

## Non-goals

- No screenshots and no new guide.
- No page moves, and no route is added to `published-routes.txt`.
- No change to how search engines may index the site, to `robots.txt` or to the server.
- No new dependency, colour or typeface, and no edit to a plugin's own files.

## Impact

`astro.config.mjs`, `src/components/`, `src/pages/404.astro`, `src/route-data.mjs`, `src/lib/`,
`src/styles/brand.css`, `src/content.config.ts`, `src/content/i18n/en.json`, the pages named above,
`scripts/check-site.mjs`, `scripts/lib/brand.mjs`, `scripts/test/`, `STYLE_GUIDE.md`, `CLAUDE.md`.
