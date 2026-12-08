## 1. Brand files

- [x] 1.1 Write `src/brand/sources.json` (the seven public `-v1` files of design.md, with their
      repository paths and sha256 taken from the live URLs) and `src/brand/NOTICE`; verify each
      hash with `curl -s <url> | shasum -a 256`
- [x] 1.2 Write `scripts/brand.mjs` and the `just brand` recipe: fetch, refuse on a hash mismatch,
      write, generate the adaptive `public/favicon.svg` (D2); verify with a test in
      `scripts/test/brand.test.mjs` that serves a tampered file and expects a refusal, and that
      generation is byte-stable across two runs
- [x] 1.3 Run `just brand` and commit the copies; delete `src/assets/logo.svg`; verify the
      offline hash check in `scripts/check-site.mjs` passes and fails after editing one byte

## 2. Logo, icons and structured data

- [x] 2.1 Set Starlight's `logo` (D3) and the 24px height in `src/styles/brand.css`; verify with a
      `check-site` assertion that every page's header has both wordmarks with alt "Looma" and no
      header text "Looma"
- [x] 2.2 Link `/apple-touch-icon.png` in `src/components/Head.astro` and keep `/favicon.svg`;
      verify with a `check-site` assertion on both links and files
- [x] 2.3 Point `Organization.logo` at `/brand/looma-icon-512-v1.png`; verify with the
      `check-site` assertion that the PNG is square and at least 112px

## 3. Palette and fonts

- [x] 3.1 Add `@fontsource-variable/inter`, `/sora` and `/jetbrains-mono` at exactly 5.3.0 with
      `pnpm add -E`; verify `package.json` and `pnpm-lock.yaml` pin 5.3.0
- [x] 3.2 Write `src/styles/brand.css` (D4 variables, D5 fonts and headings) and add it to
      `customCss`; verify by building and checking in a browser, in light and dark, that the
      wordmark, headings, links and code show the brand colors and fonts
- [x] 3.3 Write the contrast test (D4) in `scripts/test/brand.test.mjs`; verify it fails when a
      text color is set to a value below 4.5:1, then passes on the real values
- [x] 3.4 Add the same-origin check (no remote `@font-face` source, stylesheet or image) to
      `scripts/check-site.mjs`; verify it fails on a page with an injected remote font URL

## 4. Open Graph images

- [x] 4.1 Instance `src/fonts/sora-600.ttf` (D6), record the command and sha256 in
      `src/fonts/README.md`, and add Sora's copyright to `src/fonts/OFL.txt`; verify the sha256
      matches when the command is run again
- [x] 4.2 Restyle `src/pages/og/[...route].ts` (D6); verify the images build offline at
      1200×630 and look right for the home page and one content page

## 5. Licensing and docs

- [x] 5.1 Update `README.md`, `CONTRIBUTING.md` and `CLAUDE.md` with the trademark exception for
      `src/brand/` and `public/brand/` and the `just brand` recipe; verify with the
      `check-repo` assertion added for the `docs-site` scenario
- [x] 5.2 Run `just check` and verify it passes
