# docs-brand Specification

## Purpose
The docs site's visual identity: the Looma brand files it uses and where they come from, its
logo, icons, palette, fonts and social images, and the checks that keep them identical to the
published brand kit.

## Requirements

### Requirement: Brand files are pinned copies of the published kit

Every brand file the site uses SHALL be a byte copy of a file published under
`https://getlooma.io/brand/` with a versioned name (`-v1`), or SHALL be generated reproducibly
from such copies. `src/brand/sources.json` SHALL list, for each copied file, its repository path,
its public URL and its sha256. `just check` SHALL verify every listed file against its recorded
sha256 without network access. `just brand` SHALL fetch every listed URL, refuse to write a file
whose content differs from its recorded sha256, and regenerate the derived favicon.

#### Scenario: An edited brand file fails the check

- **WHEN** a file listed in `src/brand/sources.json` is changed by even one byte
- **THEN** `just check` fails, naming the file and both hashes

#### Scenario: The check needs no network

- **WHEN** `just check` runs with no network access
- **THEN** the brand-file verification passes for an unmodified checkout

#### Scenario: The derived favicon cannot drift

- **WHEN** `public/favicon.svg` differs from what `scripts/brand` generates from the vendored
  favicons
- **THEN** `just check` fails and says to run `just brand`

### Requirement: Every page shows the Looma wordmark

Every built page SHALL show the Looma wordmark in its header as an image named "Looma", in place
of the site title text: the ink wordmark when the light theme is active and the paper wordmark
when the dark theme is active. The wordmark SHALL be 24px tall, and no visible text "Looma" SHALL
sit next to it in the header.

#### Scenario: Header logo on every page

- **WHEN** `just check` inspects every built page
- **THEN** each header contains the ink and the paper wordmark images, each with alternative text
  "Looma" and a source under the site's own origin

### Requirement: The site icons are the Looma ring icon

Every built page SHALL link `/favicon.svg` as its icon and `/apple-touch-icon.png` as its Apple
touch icon. `/favicon.svg` SHALL be the small ring icon, drawn in ink when the browser prefers a
light color scheme and in paper when it prefers a dark one. `/apple-touch-icon.png` SHALL be the
published square ring icon.

#### Scenario: Icon links resolve

- **WHEN** `just check` inspects every built page
- **THEN** each links `rel="icon"` to `/favicon.svg` and `rel="apple-touch-icon"` to
  `/apple-touch-icon.png`, and both files exist in `dist/`

### Requirement: The palette is the brand palette and meets WCAG AA

The site's light theme SHALL use ink text on paper and the dark theme paper text on the brand's
dark ink surface, with iris for links and the focus ring in both. Every text color pair the theme
defines SHALL reach a contrast ratio of 4.5:1, and the focus ring and borders of form controls
3:1, in both themes. Ratios SHALL be computed with WCAG 2.x relative luminance and truncated, never
rounded up.

#### Scenario: A low-contrast color fails

- **WHEN** a theme color is changed so that a listed text pair falls below 4.5:1
- **THEN** `just check` fails, naming the pair, the theme and the ratio

### Requirement: Fonts are the brand fonts, self-hosted

Headings SHALL be set in Sora, body text in Inter and code in JetBrains Mono. Every font file SHALL
be served from the site's own origin. No built page SHALL request a font, stylesheet or image from
another origin.

#### Scenario: No third-party font request

- **WHEN** `just check` inspects every built page and stylesheet
- **THEN** every `@font-face` source, stylesheet link and image source is same-origin

### Requirement: Social images carry the brand

Every page's Open Graph image SHALL show the paper wordmark on the brand's ink background, with the
page title in Sora and the description in Inter.

#### Scenario: Open Graph images are generated from vendored files only

- **WHEN** the site is built with no network access
- **THEN** every Open Graph image is generated, using only the vendored wordmark and fonts

### Requirement: The brand files are marked as trademarks

`src/brand/` SHALL contain a `NOTICE` stating that the files in `src/brand/` and `public/brand/`
are Looma's trademarks, are not licensed under CC BY 4.0 or MIT, and may be used only to refer to
Looma.

#### Scenario: The notice is present

- **WHEN** `just check` runs
- **THEN** it fails if `src/brand/NOTICE` is missing or does not name both directories

### Requirement: Loading the fonts does not move the page

The site SHALL declare fallback faces for Inter and Sora over fonts installed on the device, with
metrics adjusted to the brand fonts, ahead of the system fonts.

#### Scenario: The fallbacks are present and used

- **WHEN** `just check` reads `src/styles/brand.css`
- **THEN** every fallback face sets `size-adjust`, `ascent-override` and `descent-override` and
  loads only `local()` fonts, and the body and heading font lists name them after Inter and Sora

### Requirement: Badges use the brand palette

Badges SHALL take their colours from the brand palette and their type from the body font. Their
text SHALL reach 4.5:1 in both themes.

#### Scenario: A low-contrast badge fails

- **WHEN** a palette colour is changed so that a badge's text falls below 4.5:1
- **THEN** `just check` fails, naming the badge, the theme and the ratio

### Requirement: Code is shown as it is typed

Code SHALL be rendered without ligatures, so that `===` and `//` keep their characters.

#### Scenario: Ligatures are off

- **WHEN** `just check` reads `src/styles/brand.css`
- **THEN** it sets `font-variant-ligatures: none` on code
