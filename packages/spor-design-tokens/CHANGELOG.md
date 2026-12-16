# Changelog

## 8.1.1

### Patch Changes

- 8d090fc: Update the colortokens icon.caution.highlight, outline.critical.highlight, and surface.subtle

## 8.1.0

### Minor Changes

- 07c6223: Remove Style Dictionary metadata from the transition and shadow tokens.

  `time.transition.*` and `depth.shadow.*` in the JS, ESM and React Native exports no longer include `keepDetails`, `filePath`, `isSource`, `original`, `name`, `attributes` or `path`. Their values, and fields like `duration`, `timing`, `elevation` and `offset`, are unchanged. If you read any of the removed fields, use the token JSON in `tokens/` instead.

  The type declarations are now generated without `json-to-ts`. They describe the same shape as the runtime export, and the internal `RootObject` interface names are gone.

- 0d96b03: Add ukjent linjetag color and update surfarce.transport.other color in vy-digital, vy-teknologi and cargonet themes

### Patch Changes

- 8db9d43: Update the neutral colors in the vy-teknologi theme to get a green tone in darkmode

## 8.0.1

### Patch Changes

- e6116c9: Update surface.service.highlight tokens for the vy-digital and cargonet theme. Also update the ServiceAlert to use surface.service.highlight token to make it darker

## 8.0.0

### Major Changes

- f4e458b: Remove the generated SCSS (`dist/_tokens.scss`) and Less (`dist/tokens.less`) token files. They were never exposed through the package `exports`. If you rely on them, use `@vygruppen/spor-design-tokens/tokens.css` (CSS variables) instead.

### Minor Changes

- ce24281: Add new tog linjetag color
- f36ec90: Design tokens: Update all status outlines (outline.[status].default) to become darker in lightmode, and lighter in darkmode. This is to prevent the colors to blend in with the surface.[status].hover colors

  Badge and Alert: Update styling from using outline.default to outline.core.highlight

## 7.0.1

### Patch Changes

- cbc7d01: Update outline.highlight in CargoNet with new colorvalues

## 7.0.0

### Major Changes

- 7fbbc5c: Update cargonet, teknologi, and utvikling theme to include new tokens. Add chakra's tooltip props to the Tooltip component

## 6.0.0

### Major Changes

- e09458f: Adds the `data-color` property to all Spor components. Set it to a status (`success`, `info`, `warning`, `critical`, `caution`, `neutral`, `notice`, or `service`) to change the default values of the `accent`, `brand`, `core`, `ghost`, and `floating` color tokens on that component and its children. For example, `data-color="info"` makes `surface.accent` resolve to `surface.info`.

  Breaking changes:
  - In `Alert`, replace the `variant` prop with `data-color` (for example, change `variant="info"` to `data-color="info"`).
  - Components that used the `colorPalette` prop, such as `Badge` and `StaticCard`, now use `data-color` instead.
  - Feedback icons (such as info, error, and success ) no longer have a preset color, so their color can follow the `data-color` value.
  - The Toast `error` variant has been renamed to `critical`.

  Migration
  A new script has been added to the spor-codemods package. Please read the Readme for instructions on how to use it.

## 5.1.2

### Patch Changes

- 32d1fc4: Update linjetag colours for fjerntog, ferge, trikk and tbane

## 5.1.1

### Patch Changes

- 783c84f: Add icon.subtle to the vy-teknologi theme, and adjust the darkmode-value of the token in the vy-digital and cargonet theme

## 5.1.0

### Minor Changes

- ce5b9e0: Add new VyTeknologi brand theme and deprecate VyUtvikling
  - New `Brand.VyTeknologi` theme, usable with `<SporProvider theme={themes[Brand.VyTeknologi]}>`
  - Three new color palettes with 12 steps each: `teal`, `pink` and `violet`, with named aliases (e.g. `grape` → `violet.900`, `moss` → `teal.700`, `jam` → `pink.800`)
  - The existing `pink` alias (→ `red.50`) still resolves as before; the new range is available as `pink.50`–`pink.1100`
  - `Brand.VyUtvikling` and `vyUtviklingColors` are marked as `@deprecated` — migrate to `Brand.VyTeknologi`
  - The MCP server's `get_spor_tokens` tool now accepts `vyTeknologi` as a theme

## 5.0.6

### Patch Changes

- cc9028e: Update bg.accent token to be darkTeal in darkmode for vy-digital theme

## 5.0.5

### Patch Changes

- 3b905c8: Adjust dark mode colors for shadow-token
- 5aabe19: add icon.subtle as a colortoken
- dc7f5af: Add paddingleft to textarea and change the color of surface.ghost.hover in Vy-Digital theme

## 5.0.4

### Patch Changes

- 0a35c66: Correct the color of text.disabled in vy-digital theme

## 5.0.3

### Patch Changes

- 37467a9: Add a direct `./react-native` export to `@vygruppen/spor-design-tokens`.
- b91bffd: Update token values for CargoNet dark theme

## 5.0.2

### Patch Changes

- 65651f0: Correct wrong values on new colortokens in cargonet-theme

## 5.0.1

### Patch Changes

- 106ee0f: Patches to new color tokens and add support to badge-inverted back

## 5.0.0

### Major Changes

- 6c7d7d3: Update to new colortoken structure

## 4.3.3

### Patch Changes

- be48428: Add deeper dark- and lightmode support for Vy-logo.

## 4.3.2

### Patch Changes

- 2899114: change lineheight to support WCAG requirements

## 4.3.1

### Patch Changes

- ef1c670: Add inverted colors for badge component

## 4.3.0

### Minor Changes

- d8fd719: Add ESLint rule to disallow unnecessary curly braces in JSX props.
  Also add rule to prevent abbreviations

### Patch Changes

- 1ed4bc2: Added colors that support darkmode to shadow-token

## 4.2.0

### Minor Changes

- cdb40ce: Add new fontsizes, md-lg and 2xs. Md on desktop adjusts from 24px to 21px.

## 4.1.0

### Minor Changes

- d3d78a3: Add spacing 13

## 4.0.9

### Patch Changes

- abfaff8: Update bg.tertiary.dark from darkTeal to jungle

## 4.0.8

### Patch Changes

- 33ffcc7: Update floating surface active dark color from jungle to darkTeal

## 4.0.7

### Patch Changes

- 7489e4a: Export raw tokens as js module from design tokens to be used in spor in stead of json files. Fixes issue with esm json import.

## 4.0.6

### Patch Changes

- 0087607: Fix lint issues

## 4.0.5

### Patch Changes

- 5e6da7b: Update colors from figma

## 4.0.4

### Patch Changes

- b1c49c8: - Removed unused `patch-package` from `spor-design-tokens`.
  - Refactored theme setup in `spor-react` for type support and extending theme support.
  - Updated `eslint-config` to better support React 17+ adding jsx runtime rules.

## 4.0.3

### Patch Changes

- 4a2fac8: include tokens in files for package export

## 4.0.2

### Patch Changes

- a9b02f6: Fix error where tokens were not exported and imported correctly from spor-design-tokens

## 4.0.1

### Patch Changes

- 3e7f39b: Added eslint rules. Run auto fix

## 4.0.0

### Major Changes

- fcd6f80: Name update: "base" is now "core" on all platforms. Colors and variants.
- fcd6f80: **spor-design-tokens: major**
  - teal has been removed from the palette. Use the green palette instead
  - Some aliases are removed to make way for new ones

  **spor-design-tokens: minor**
  - The palette has been extended from 50-600 to 50-1100 with new values
  - New aliases has been added to support the extended color palette
  - New tokens has been added to themes; detail.color, surface.color and alert
  - Some values for tokens has changed to support the new palette

  **spor-react: patch**
  - Updated darkGreen Badge with new alias

### Minor Changes

- fcd6f80: New alert variants and tokens.
- fcd6f80: New tokens for vy utvikling
- fcd6f80: remove support for elm
- fcd6f80: Color-tokens: Fix typos from last update
- fcd6f80: ProgressBar: You can now use showValueText to show the percentage done
- fcd6f80: Popover component
- fcd6f80: Update badge and add new borderradius, xxs
- fcd6f80: Upgrade to pnpm

### Patch Changes

- fcd6f80: ProgressLoader: No big changes
- fcd6f80: Watch mode for packages
- fcd6f80: **Color tokens**: Update structure for alias and themes
  **scripts**: Add typegen, typegen:watch and typegen:strict as run commands
  **tokens**: Update structure for import to support colors
- fcd6f80: ProgressIndicator: No big changes
- fcd6f80: Button: no big changes
- fcd6f80: Update button colors

## 3.10.0

### Minor Changes

- 000e30a: - Replace npm with pnpm as package manager.
  - Update CI pipelines and Docker to use pnpm.
  - Update Docker to install from frozen lockfile to ensure exact dependency versions.
  - Fix dependency cycle between spor-react-icons and spor-package.
  - Update docs to use pnpm.
  - Install correct npm packages in apps/packages in monorepo.
  - Replace npm-feed installs with direct "workspace:\*" installs for better local development.
  - Replace inline commands for tsup with tsup.config.ts files.

## 3.9.0

### Minor Changes

- 2453bf1: Added 2.5 to spacing

## 3.8.2

### Patch Changes

- e6e8b1a: **Color tokens**: Updated disabled text color

## 3.8.1

### Patch Changes

- 7a97829: Update Cargonet accent tokens with correct value

## 3.8.0

### Minor Changes

- 74dc777: Update tokens for Cargonet light/dark and Vy digital darkmode

## 3.7.0

### Minor Changes

- 5d80df3: Updated packages

## 3.6.1

### Patch Changes

- c29f006: Added tokens for outline values.

## 3.6.0

### Minor Changes

- 2bc3e94: Update color-tokens for CargoNet and Vy Digital

## 3.5.4

### Patch Changes

- 7c6c056: Change hex values of tokens to match designsystem in Figma
- e9dfee0: Add text-highlight and icon-highlight to tokens.

## 3.5.3

### Patch Changes

- df1ae12: Edit color value for VyDigital outline.default.dark

## 3.5.2

### Patch Changes

- c82f7eb: Set the text color of card selects"

## 3.5.1

### Patch Changes

- 84b4bbf: Change the way cards and card selects are rendered

## 3.5.0

### Minor Changes

- 6fe2534: Add support for Brand.CargoNet

## 3.4.0

### Minor Changes

- d2cc084: Add support for semantic tokens and multibrand

## 3.3.0

### Minor Changes

- cec9b038: React Native icons now works as expected

### Patch Changes

- d5ad66c1: Format all code and content with Prettier

## 3.2.1

### Patch Changes

- 4c078f92: Design tokens: Change the color for lokalbuss
  InfoTag: Add dark mode support

## 3.2.0

### Minor Changes

- 349fe0a5: Implement new breakpoint structure

  This change introduces a new breakpoint between sm and md, and changes the breakpoint values slightly.

  When upgrading, please make sure to check your responsive layouts.

## 3.1.1

### Patch Changes

- a520757b: Change the amount of blur on the smallest shadow token to be in line with what's in Figma

## 3.1.0

### Minor Changes

- 2d59b9b9: Add a whole new range of reds

  This change introduces all the inbetween colors in the red range. Where we previously had Red 600 and Red 50, we now have all colors in between.

  Note that palette.red.50 is renamed to palette.red.100. You probably should be using aliases, but if you haven't for some reason, this will be a breaking change you'll have to address.

## 3.0.2

### Patch Changes

- 9731b589: Fix an issue where tokens didn't get their px units attached

## 3.0.1

### Patch Changes

- 1b58e2ff: Fix a bug where some design tokens lost some nice-to-have details

## 3.0.0

### Major Changes

- d2c64617: This change removes some subgroupings of color tokens, removing the need for writing alias.colorName or palette.scaleName in front of everything.

  This is a major breaking change, but it's easy enough to migrate. Do a search replace for "alias.", "palette.", ".alias" and ".palette", and replace them with an empty string. If you've used other subgroupings as well, you might have to do a search replace for "background", "error", "outline", "main" etc as well.

  If you're a TypeScript user, the required changes will be highlighted by the type checker.

## 2.5.0

### Minor Changes

- 80e771e5: Change the spacing tokens

  This change removes the "px" spacing tokens, as well as the t-shirt size tokens, in favor of a scale. This conforms better with how The React and React Native implementations are set up.

  To migrate, upgrade and fix all typing errors in your application. This is what you should change from and to:
  - 3xs or px[3] -> 0.5
  - 2xs or px[6] -> 1
  - xs or px[9] -> 1.5
  - sm or px[12] -> 2
  - md or px[18] -> 3
  - lg or px[24] -> 4
  - xl or px[30] -> 5
  - 2xl or px[36] -> 6
  - 3xl or px[42] -> 7
  - 4xl or px[56] -> 8
  - 5xl or px[72] -> 9
  - 6xl or px[90] -> 10
  - 7xl or px[120] -> 11

## 2.4.4

### Patch Changes

- 4337f0f4: Make library more tree-shakeable than before

## 2.4.3

### Patch Changes

- cdf4c2d: Update cards with Active and Selected state as well as enhancing card shadows on android.

## 2.4.2

### Patch Changes

- f52e583: Improve elm design token code generation

## 2.4.1

### Patch Changes

- 9ba66ca: Add shadow color ("color") to the set of shadow tokens
- b47d697: Tweak the shadow tokens for mobile

## 2.4.0

### Minor Changes

- d09d725: Add new color lines for linjetags

## 2.3.7

### Patch Changes

- f49b13d: Fix an issue where the React Native types weren't typed correctly
- 382173f: Remove unneccesary prod dependencies, creating lots of extra items to consumer's package lock files

## 2.3.6

### Patch Changes

- c428f71: Add support for React Native tokens

## 2.3.5

### Patch Changes

- 7394e9a: Move the design tokens repo into the spor mono-repo

### [2.3.4](https://www.github.com/nsbno/spor-design-tokens/compare/v2.3.3...v2.3.4) (2022-02-10)

### Bug Fixes

- **colors:** move the mint color one step up ([1e0c55a](https://www.github.com/nsbno/spor-design-tokens/commit/1e0c55ab66d0fdf50096d9ecafdb971b2d502a68))

### [2.3.3](https://www.github.com/nsbno/spor-design-tokens/compare/v2.3.2...v2.3.3) (2022-02-10)

### Bug Fixes

- **colors:** fix an invalid JSON snafoo ([0b8e864](https://www.github.com/nsbno/spor-design-tokens/commit/0b8e864351c67d5da61ba6812127c334f044ec1c))

### [2.3.2](https://www.github.com/nsbno/spor-design-tokens/compare/v2.3.1...v2.3.2) (2022-02-10)

### Bug Fixes

- **colors:** change the name of the background colors ([a989218](https://www.github.com/nsbno/spor-design-tokens/commit/a9892187b83c5483781556fa59c0cf427c4cfaf6))
- **colors:** change the sorting order of main colors ([bf402fd](https://www.github.com/nsbno/spor-design-tokens/commit/bf402fdc18d8a078a09b5481231326c417a988ac))

### [2.3.1](https://www.github.com/nsbno/spor-design-tokens/compare/v2.3.0...v2.3.1) (2022-02-10)

### Bug Fixes

- **colors:** fix bug in background color naming scheme ([dcd60fc](https://www.github.com/nsbno/spor-design-tokens/commit/dcd60fc3e498e7c8637c36af4fb7efefcf639c40))

## [2.3.0](https://www.github.com/nsbno/spor-design-tokens/compare/v2.2.1...v2.3.0) (2022-02-03)

### Features

- **colors:** add white and black transparent colors ([0fcaadd](https://www.github.com/nsbno/spor-design-tokens/commit/0fcaadddcf8ebe1c495a4b356962636b1cf8e636))

### [2.2.1](https://www.github.com/nsbno/spor-design-tokens/compare/v2.2.0...v2.2.1) (2022-01-24)

### Bug Fixes

- **size:** make line heights work as expected in JavaScript ([755b634](https://www.github.com/nsbno/spor-design-tokens/commit/755b634b05b065eeaea9e5c99639b16b4ab36514))

## [2.2.0](https://www.github.com/nsbno/spor-design-tokens/compare/v2.1.1...v2.2.0) (2022-01-11)

### Features

- **spacing:** add new spacing tokens ([0ff63d8](https://www.github.com/nsbno/spor-design-tokens/commit/0ff63d82fb40b6353a5ffe21bd8ebd0c12cc8556))

### [2.1.1](https://www.github.com/nsbno/spor-design-tokens/compare/v2.1.0...v2.1.1) (2021-12-16)

### Bug Fixes

- **color:** fix typo in an alias ([dd5e9b2](https://www.github.com/nsbno/spor-design-tokens/commit/dd5e9b299dc178b39ecc0822ce0e2298b19b1344))
- **color:** fix typo in text color token ([4af8ba3](https://www.github.com/nsbno/spor-design-tokens/commit/4af8ba3b9b6f45b5bb301b214e58cea1b56a4de2))
- **z-indices:** improve the z-index tokens ([012ffe9](https://www.github.com/nsbno/spor-design-tokens/commit/012ffe950b7b4e47aa6b0c5f69828c02a0eee4c4))

## [2.1.0](https://www.github.com/nsbno/spor-design-tokens/compare/v2.0.0...v2.1.0) (2021-12-14)

### Features

- add LESS variable tokens ([197f37f](https://www.github.com/nsbno/spor-design-tokens/commit/197f37f1f9e8cc3c38302eec41eebdb86d05f311))

## [2.0.0](https://www.github.com/nsbno/ds-tokens/compare/v1.5.1...v2.0.0) (2021-12-10)

### ⚠ BREAKING CHANGES

- Change your dependency name from @nsbno/ds-tokens to @vygruppen/spor-design-tokens
- We are moving to npm because github packages is hard
- **revamp the spacing scale:** This change removes the old spacing scale, and replaces it with a t-shirt size based one, as well as an aliased pixel based scale.
- **color:** This change introduces a more complete color palette than we had. The new color palette has a complete scale between 600 (dark) and 50 (light), which makes it easy to find different state colors.

### Features

- **color:** add color aliases ([e4ce434](https://www.github.com/nsbno/ds-tokens/commit/e4ce4346f82fdc42016261e4bda9278f00751e7a))
- **color:** introdue new color schemes and naming scheme for colors ([a47d6b5](https://www.github.com/nsbno/ds-tokens/commit/a47d6b5df30048f42a406cd9631636cb7ef210be))
- first pass of an Elm formatter ([28f449f](https://www.github.com/nsbno/ds-tokens/commit/28f449f7b2d372230268a532016b75df91f748fc))
- **revamp the spacing scale:** add new and improved spacing scale ([4b79a71](https://www.github.com/nsbno/ds-tokens/commit/4b79a71b47cb2354536098cde42def1430cdfbdd))
- **size:** add new token for strokes ([d4bca6d](https://www.github.com/nsbno/ds-tokens/commit/d4bca6da9987d085faa7b1a52960ebc9c5acd6ed))
- **time:** add transition tokens ([4acd275](https://www.github.com/nsbno/ds-tokens/commit/4acd275f63d3820e172d0582c11f4973a0ada85d))

### Bug Fixes

- **color:** reference the correct color namespace ([5f46811](https://www.github.com/nsbno/ds-tokens/commit/5f46811f7ca0d9a602f264d8e02d2cc2c659619a))
- fix indentation in Elm formatter. Output now accepted by Elm compiler ([52af501](https://www.github.com/nsbno/ds-tokens/commit/52af501c83c90b761d40107eca9e6c4bf7399c1b))
- **readme:** import the correct package in CSS examples ([9951069](https://www.github.com/nsbno/ds-tokens/commit/9951069b0f4ac314ae751803b635f4814e916eb7))

### Continuous Integration

- prepare to release packages to npm instead of github ([dad8e58](https://www.github.com/nsbno/ds-tokens/commit/dad8e58d8c27b5ec94672bfb79dbb4f3b7088d62))

### Code Refactoring

- change name to @vygruppen/spor-design-tokens ([41cb413](https://www.github.com/nsbno/ds-tokens/commit/41cb4138cbaf2b335adfd6e7ecb8aff06b3a090f))

### [1.5.1](https://www.github.com/nsbno/ds-tokens/compare/v1.5.0...v1.5.1) (2021-11-08)

### Bug Fixes

- **color:** fix wrong color code ([0ccd519](https://www.github.com/nsbno/ds-tokens/commit/0ccd5196a198def493db43268a85ee6828fc71ad))

## [1.5.0](https://www.github.com/nsbno/ds-tokens/compare/v1.4.2...v1.5.0) (2021-10-29)

### Features

- **color:** add background color tokens ([16d8c20](https://www.github.com/nsbno/ds-tokens/commit/16d8c207d997c8678f0861761130b10d8f4f0ec1))
- **color:** add dark green hover color ([75500ca](https://www.github.com/nsbno/ds-tokens/commit/75500ca787a604a796409587fbc43297bf27921d))

### [1.4.2](https://www.github.com/nsbno/ds-tokens/compare/v1.4.1...v1.4.2) (2021-10-27)

### Bug Fixes

- include built files in the release ([0f0ccd7](https://www.github.com/nsbno/ds-tokens/commit/0f0ccd7dd984a28e5df8f554f88e788f5ab91d84))

### [1.4.1](https://www.github.com/nsbno/ds-tokens/compare/v1.4.0...v1.4.1) (2021-10-27)

### Bug Fixes

- add a tiny change ([d8c03ea](https://www.github.com/nsbno/ds-tokens/commit/d8c03eaaccb8680f3d4701ec80ab20ab7622f2f6))
- **font-style:** fix typo ([f8c0a5b](https://www.github.com/nsbno/ds-tokens/commit/f8c0a5b2dcb12765325259fa183429a9df53c652))
