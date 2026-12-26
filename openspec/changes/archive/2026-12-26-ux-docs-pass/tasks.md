## 1. Text

- [x] 1.1 Correct the FAQ (front matter and body), the privacy page and the AI switch page. Verify:
      read against `ai/ai-answers-in-chat.md`; `just check` (Vale, FAQPage).
- [x] 1.2 Reading order (`sidebar.order`) in five sections. Verify: a test that no section repeats an
      order; the sidebar and Previous/Next in the build.
- [x] 1.3 Home page cards and the 404 page. Verify: tests first for the two `check-site` checks.
- [x] 1.4 Two-column macro variables table, no-result search text. Verify: at 390 wide.

## 2. Components

- [x] 2.1 Page actions (`PageTitle.astro`, `PageActions.astro`, `Footer.astro`). Verify: tests first
      for the `check-site` checks; searches for "chatgpt" and "snooze"; the menu by keyboard.
- [x] 2.2 Sidebar groups and script. Verify: the current item is in view on every page at 1440x900
      and in the phone menu.
- [x] 2.3 Changelog table of contents, heading links and spacing. Verify: tests first for the
      `check-site` check.
- [x] 2.4 Licence line. Verify: its text and colour in the build.

## 3. Styles

- [x] 3.1 Fallback fonts. Verify: layout shift under 0.1 on every page at 390 with the fonts held back;
      first paint on simulated slow 4G not later than before.
- [x] 3.2 Focus ring, badges, ligatures, tap areas, table shadows. Verify: contrast tests;
      screenshots in both themes.

## 4. Finish

- [x] 4.1 No sideways scroll at 320, 390, 768, 1024 and 1440 on every page; screenshots at 390, 768
      and 1280 in both themes.
- [x] 4.2 `openspec validate ux-docs-pass --strict` and `just check`.
