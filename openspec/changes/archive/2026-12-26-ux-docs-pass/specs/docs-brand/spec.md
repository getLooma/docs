## ADDED Requirements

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
