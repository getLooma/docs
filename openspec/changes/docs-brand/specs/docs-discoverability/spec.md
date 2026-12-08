## MODIFIED Requirements

### Requirement: Pages carry canonical, social and language metadata

Every page SHALL have `<html lang="en">`, a `<link rel="canonical">` with the absolute,
trailing-slash URL of the page, Open Graph tags (`og:title`, `og:description`, `og:url`,
`og:type`, `og:image`, `og:site_name`) and Twitter tags (`twitter:card` = `summary_large_image`).
`og:image` SHALL be a 1200×630 PNG generated per page at build time (`astro-og-canvas`), carrying
the Looma wordmark (the `docs-brand` capability).

#### Scenario: Canonical and Open Graph tags are present

- **WHEN** `just check` inspects every built page
- **THEN** each has `lang="en"`, a canonical URL equal to its own absolute URL, all listed Open
  Graph and Twitter tags, and an `og:image` file that exists in `dist/` and is 1200×630

### Requirement: Pages carry structured data

Every page SHALL include JSON-LD with an `Organization` (Looma, its site URL, its logo) and a
`BreadcrumbList` matching the page's section path. The `Organization` logo SHALL be an absolute
URL on the docs site to a square PNG of at least 112×112 pixels that exists in `dist/`. Every
content page SHALL also include a `TechArticle` with its headline, description and last-modified
date. A page whose frontmatter sets `faq` (a list of questions and answers) SHALL include an
`FAQPage` built from that list, and the same questions SHALL appear as headings on the page.

#### Scenario: JSON-LD parses and matches the page

- **WHEN** `just check` inspects every built page
- **THEN** every `application/ld+json` block parses as JSON, the `BreadcrumbList` items match the
  page's URL segments, and the `TechArticle` headline equals the page title

#### Scenario: The organization logo is a raster image

- **WHEN** `just check` inspects every built page
- **THEN** the `Organization` logo URL points to a PNG in `dist/` whose width and height are equal
  and at least 112

#### Scenario: FAQ page emits FAQPage

- **WHEN** the FAQ page with a `faq` frontmatter list is built
- **THEN** it includes an `FAQPage` whose questions equal the list's questions
