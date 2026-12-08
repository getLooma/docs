## MODIFIED Requirements

### Requirement: Licensing is split between text and code

The repository SHALL contain `LICENSE` (MIT) and `LICENSE-docs` (CC BY 4.0, full legal text).
`README.md` and `CONTRIBUTING.md` SHALL state that everything under `src/content/` and every image
under `src/assets/` is licensed under CC BY 4.0, that the files under `src/brand/` and
`public/brand/` are Looma's trademarks and licensed under neither, and that every other file is
licensed under MIT. The site footer SHALL show the CC BY 4.0 notice with a link to the license.

#### Scenario: Both license files exist

- **WHEN** `just check` runs
- **THEN** it fails if `LICENSE` does not contain the MIT license text or `LICENSE-docs` does not
  contain the CC BY 4.0 legal code

#### Scenario: The footer carries the docs license

- **WHEN** any built page is inspected
- **THEN** its footer links to the CC BY 4.0 license

#### Scenario: The trademark exception is stated

- **WHEN** `just check` runs
- **THEN** it fails if `README.md` or `CONTRIBUTING.md` does not name `src/brand/` and
  `public/brand/` as excluded from both licenses
