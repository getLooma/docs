## Context

The site is Astro Starlight 0.43.1. Its header logo is `src/assets/logo.svg` (`logo` in
`astro.config.mjs`), its favicon `public/favicon.svg`, and its colors and fonts are Starlight's
defaults. Open Graph images come from `astro-og-canvas` 0.13.3 with Inter TTFs vendored in
`src/fonts/`. The `Organization` JSON-LD in `src/components/Head.astro` uses `/favicon.svg` as its
logo. The Content-Security-Policy (`src/lib/support-chat.mjs`) allows fonts and images from
`'self'` (and `data:` images) only.

Looma's brand kit is published at `https://getlooma.io/brand/`. Every name there carries a version
(`-v1`), and a published file never changes: a new logo gets new names. The files this change uses:

| Public file                   | What                                         |
| ----------------------------- | -------------------------------------------- |
| `looma-logo-ink-v1.svg`       | wordmark, header geometry, for light grounds |
| `looma-logo-paper-v1.svg`     | wordmark, header geometry, for dark grounds  |
| `looma-favicon-v1.svg`        | small ring icon, ink tile                    |
| `looma-favicon-paper-v1.svg`  | small ring icon, paper tile                  |
| `looma-icon-192-v1.png`       | square ring icon, 192px                      |
| `looma-icon-512-v1.png`       | square ring icon, 512px                      |
| `looma-logo-paper-240-v1.png` | paper wordmark, 240px wide                   |

The kit's palette: paper `#F6F1E7`, ink `#1E1B3A`, saffron `#F2A33A` (the logo's bridge only),
iris `#5B4FB8` (`#A79EF0` on dark). Typefaces: Sora 600 (headings), Inter (text), JetBrains Mono
(code). Usage rules: the wordmark is one image named "Looma", never below 20px tall, never set
next to the word "Looma" in plain text, never re-colored.

## Goals / Non-Goals

**Goals:**

- The docs look like the same product as getlooma.io, in light and dark mode.
- The build stays offline and reproducible: brand files and fonts are in the repository or in
  pinned npm packages, never fetched at build or page-view time.
- Copies cannot drift from the published kit unnoticed.

**Non-Goals:**

- Restyling Starlight components beyond its theme variables and heading font.
- Using saffron as a UI color. It stays in the logo's bridge, where the kit puts it.

## Decisions

### D1. Vendor byte copies, pinned by sha256

`scripts/brand.mjs` (Node, no dependencies; `just brand`; logic in `scripts/lib/brand.mjs`) reads `src/brand/sources.json`, fetches each
URL, and writes the file only if its sha256 matches the recorded one, so a fetch can never bring in
an unreviewed file. Adding or changing a file means editing `sources.json` in a pull request.
`just check` recomputes the hashes offline (`scripts/check-site.mjs`). Since `-v1` URLs never
change, a hash checked once against the public URL stays valid.

Placement: SVGs the build imports (the two wordmarks) and the OG wordmark PNG go in `src/brand/`.
Files served as is go in `public/brand/` (`looma-icon-512-v1.png` for JSON-LD), plus
`public/apple-touch-icon.png` (a byte copy of `looma-icon-192-v1.png`, listed in `sources.json`
under that path). `src/brand/` is outside `src/assets/`, so the CC BY grant on `src/assets/` never
covers a logo.

Alternative: referencing `https://getlooma.io/brand/` from pages. Rejected: every page view would
depend on another origin, the CSP would need widening, and Starlight's `logo` needs local files.

### D2. The adaptive favicon is generated, not copied

The kit publishes the ink and paper favicons as two files. A single `public/favicon.svg` that
follows the color scheme is the ink favicon with a `<style>` block: inside
`@media (prefers-color-scheme: dark)`, the tile takes the paper icon's tile color and the rings
the paper icon's ring color, both read from the vendored paper favicon. `scripts/brand.mjs` generates
it deterministically. `just check` regenerates it in memory and fails on any difference.
Two `<link rel="icon" media=…>` tags were rejected: Firefox and Safari ignore `media` on icons.

### D3. Logo through Starlight's `logo` option

`logo: { light: './src/brand/looma-logo-ink-v1.svg', dark: './src/brand/looma-logo-paper-v1.svg',
alt: 'Looma', replacesTitle: true }`. `replacesTitle` removes the "Looma Docs" text from the
header, which the kit's usage rules require. The page `<title>` keeps "Looma Docs". `brand.css`
sets `.site-title img { height: 1.5rem; width: auto; }` (24px, the kit's sidebar size, above its
20px minimum).

### D4. Palette through Starlight's theme variables

`src/styles/brand.css`, added to Starlight's `customCss`, sets these values. In
Starlight's light theme, `--sl-color-white` is the text end of the scale and `--sl-color-black`
the page background.

| Variable                    | Light     | Dark      |
| --------------------------- | --------- | --------- |
| `--sl-color-white`          | `#1E1B3A` | `#F6F1E7` |
| `--sl-color-gray-1`         | `#1E1B3A` | `#EFEAE0` |
| `--sl-color-gray-2`         | `#322D57` | `#C9C4DE` |
| `--sl-color-gray-3`         | `#4A4766` | `#A39DC2` |
| `--sl-color-gray-4`         | `#6B6788` | `#8E88BA` |
| `--sl-color-gray-5`         | `#8C8473` | `#7A74A8` |
| `--sl-color-gray-6`         | `#DDD6C8` | `#1E1B3A` |
| `--sl-color-gray-7`         | `#EFEAE0` | (unused)  |
| `--sl-color-black`          | `#F6F1E7` | `#141228` |
| `--sl-color-accent-low`     | `#EEECFA` | `#2E2A5A` |
| `--sl-color-accent`         | `#5B4FB8` | `#8B80E6` |
| `--sl-color-accent-high`    | `#2E2A5A` | `#A79EF0` |
| `--sl-color-bg-inline-code` | `#EFEAE0` | `#28244A` |
| `--sl-color-hairline-light` | `#DDD6C8` | `#3D3866` |

The values come from the kit's tokens. Two came out of implementation. Starlight draws the search
box border with `gray-5` on the header, so dark `gray-5` is the kit's input border `#7A74A8`
(3:1). Starlight also derives the inline-code surface and the faint hairline from `gray-5`, so
those two are set on their own. In dark, Starlight's links use `accent-high`, so that is iris
`#A79EF0`. `brand.css` is unlayered, so a variable set only in the dark `:root` block would also
apply in light. The light block therefore sets every variable the dark block sets, and the test
fails on any that would leak.

The check (`contrastErrors` in `scripts/lib/brand.mjs`, run by `scripts/check-site.mjs` and
tested in `scripts/test/brand.test.mjs`) parses `brand.css` and resolves Starlight 0.43's derived
variables per theme. It checks each pair Starlight renders as text at 4.5:1: headings, body and
muted text on the page, header and sidebar, inline code, links, the current sidebar item, and text
on `accent-low`. It checks the focus ring and the search box border at 3:1. It uses the same WCAG
formula and truncation as the kit.

### D5. Fonts from pinned `@fontsource-variable` packages

The packages are `@fontsource-variable/inter@5.3.0`, `@fontsource-variable/sora@5.3.0` and
`@fontsource-variable/jetbrains-mono@5.3.0`, pinned exactly in `package.json` and the lockfile.
5.3.0 was published on 2026-07-19. 5.3.1, published on 2026-12-06, is skipped: it is inside the 14-day cooldown
that `.github/dependabot.yml` applies to every update. They are imported from `brand.css`, so Astro
bundles the woff2 files under the site's origin. Each subset carries a `unicode-range`, so a
browser downloads only the subsets a page uses, Latin for today's pages. `--sl-font` is Inter and
`--sl-font-mono` JetBrains Mono. Headings (`.sl-markdown-content :is(h1, h2, h3, h4, h5, h6)` and
the page title `h1#_top`) use Sora at weight 600.

### D6. Open Graph images

`astro-og-canvas` needs TTF or OTF files, not woff2. `src/fonts/sora-600.ttf` is instanced from
`@fontsource-variable/sora@5.3.0`'s Latin woff2 at `wght=600` with fontTools in an ephemeral Nix
shell (`nixpkgs` pinned by this repository's `flake.lock`), the same method the brand kit uses for
its outlines. The command and the resulting sha256 are recorded in `src/fonts/README.md`, and Sora's
copyright line is added to `src/fonts/OFL.txt`. The image options are:

- background: ink `[30, 27, 58]`;
- left border: iris on dark `[167, 158, 240]`, 24px;
- logo: `src/brand/looma-logo-paper-240-v1.png` at 240px wide;
- title: Sora 600, 72px, paper;
- description: Inter 400, 36px, `[201, 196, 222]`.

The title no longer uses Inter Bold, so `src/fonts/inter-700.ttf` is removed.

### D7. Structured data logo

`Organization.logo` becomes `https://docs.getlooma.io/brand/looma-icon-512-v1.png`: a square
raster file, as search engines require (they ignore SVG logos). The `docs-discoverability` check
reads the PNG header to verify the size.

### D8. Keeping this repository public-safe

Every source named here is a public URL on getlooma.io or a public npm package. The change
describes the kit only by what is published: no source repository, tool chain or internal path.
`scripts/check-public` runs as usual. Brand files are images and SVG markup, and `sources.json`
holds only public URLs and hashes.

## Risks / Trade-offs

- [A future `-v2` kit] → The copies stay on `-v1` until a change moves `sources.json` to the new
  names. Nothing breaks in the meantime, because `-v1` stays published.
- [Starlight renames a theme variable in an upgrade] → The contrast test fails if a pair loses
  its variable, and the header-logo and icon checks run on every build.
- [Font weight grows page weight] → About 100 KB of woff2 across three families, cached across
  pages. No JavaScript is added, so `scripts/budget.json` is unchanged.
- [The vendored Inter TTF has no `⌘` glyph] → A description with `⌘` shows a missing-glyph box in
  its Open Graph image. That was already true before this change, which keeps the same Inter file.
  Left for a follow-up.
- [Dark-mode favicon support varies by browser] → Browsers that ignore the media query show the
  ink icon, which is the kit's default.

## Migration Plan

A normal docs release: merge, and the deploy workflow publishes. Rollback is a revert. The vendored
`-v1` files stay valid forever, so a revert never leaves a broken reference.
