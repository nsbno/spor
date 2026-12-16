# @vygruppen/spor-icon-react-native

## 2.19.1

### Patch Changes

- 429b466: Replace `case` with native string manipulation in the icon generators.

## 2.19.0

### Minor Changes

- 38ddc31: Add icons for alt transport fallback

### Patch Changes

- 07c6223: Remove peer dependencies the icons don't use, and widen the `react-native-svg` peer range.

  `@vygruppen/spor-icon-react-native` no longer lists `react-native` or `@shopify/restyle` as peers. The icons only import `react`, `react-native-svg` and your app's `app/spor` module. `react-native-svg` still requires `react-native` itself.

  The `react-native-svg` peer range now covers versions 12.3 through 15, so apps on newer versions no longer get a peer warning.

  `@vygruppen/spor-icon-react` no longer lists `react-dom` as a peer. It only imports `react` and `@chakra-ui/react`.

## 2.18.0

### Minor Changes

- 3cb26f9: Add "send" icon

### Patch Changes

- 1983ec0: Build with tsup 8 and target ES2024. The output was previously built for `node16` (`spor-icon-react`: ES2017, `spor-icon-react-native`: ES2020).

## 2.17.1

### Patch Changes

- 224c251: Add caution icon

## 2.17.0

### Minor Changes

- 9812e49: Add gift card icons (fill and outline, 18, 24, 30 sizes)

## 2.16.5

### Patch Changes

- ee08c36: Add "log out" icon

## 2.16.4

### Patch Changes

- 1272e1d: RadioCard bug: make the children of a RadioCard to by default be placed in a column instead of a row.

## 2.16.3

### Patch Changes

- 9ba3d5b: Fix duotone status icons rendering with the wrong color in React Native

  The duotone "Fill" status icons (`InformationFill*`, `ErrorFill*`, `SuccessFill*`)
  shipped with web CSS variables (e.g. `var(--spor-colors-icon-info)`) as their SVG
  `fill` values. `react-native-svg` cannot parse these, which produced warnings like
  `"var(--spor-colors-icon-info)" is not a valid color or brush` and caused the icons
  to fall back to a default color, losing their two-tone appearance.

  The icon generator now maps these CSS variables to the corresponding theme colors
  (e.g. `theme.colors["icon.info"]`), so the icons resolve their colors from the
  active Spor theme instead.

## 2.16.2

### Patch Changes

- 5535288: New colors for the info, success, and error icons.
- 4d64409: Add icons for thumbs up and down

## 2.16.1

### Patch Changes

- 8e99af8: Updates `@vygruppen/spor-icon-react-native` so the package is published with the latest icons from `@vygruppen/spor-icon`.

## 2.16.0

### Minor Changes

- d8fd719: Add ESLint rule to disallow unnecessary curly braces in JSX props.
  Also add rule to prevent abbreviations

## 2.15.5

### Patch Changes

- e55df03: Fix path for main file

## 2.15.4

### Patch Changes

- 9746c98: Switched the default icon color in React Native to use a semantic color token.

## 2.15.3

### Patch Changes

- ac8f61d: Add type module to all packages, update entries and outputs for ESM/CJS compatibility.

## 2.15.2

### Patch Changes

- 0087607: Fix lint issues

## 2.15.1

### Patch Changes

- 3e7f39b: Added eslint rules. Run auto fix

## 2.15.0

### Minor Changes

- fcd6f80: ProgressBar: You can now use showValueText to show the percentage done

### Patch Changes

- fcd6f80: ProgressLoader: No big changes
- fcd6f80: ProgressIndicator: No big changes

## 2.14.0

### Minor Changes

- 0d3debd: Added and updates icons

## 2.13.0

### Minor Changes

- 000e30a: - Replace npm with pnpm as package manager.
  - Update CI pipelines and Docker to use pnpm.
  - Update Docker to install from frozen lockfile to ensure exact dependency versions.
  - Fix dependency cycle between spor-react-icons and spor-package.
  - Update docs to use pnpm.
  - Install correct npm packages in apps/packages in monorepo.
  - Replace npm-feed installs with direct "workspace:\*" installs for better local development.
  - Replace inline commands for tsup with tsup.config.ts files.

## 2.12.0

### Minor Changes

- 6c3e196: new variant for ServiceAlert

## 2.11.0

### Minor Changes

- b772371: Update tickets and QR code icons, add icons for Cargonet

## 2.10.0

### Minor Changes

- 5d80df3: Updated packages

## 2.9.0

### Minor Changes

- 8b386fd: Add icons for media controller

## 2.8.0

### Minor Changes

- 5503c91: Added new fancy outline icons for Dropdown

## 2.7.0

### Minor Changes

- 46ee976: Fixing bug where Metro can't find the index.mjs-file.

## 2.6.0

### Minor Changes

- 1266efd: Adds folder icon to the communication category

## 2.5.0

### Minor Changes

- 2564f46: Add new play icons

## 2.4.0

### Minor Changes

- cec9b038: React Native icons now works as expected

### Patch Changes

- d5ad66c1: Format all code and content with Prettier

## 2.3.0

### Minor Changes

- 88d6fc75: Add new icons:
  - No wifi
  - Reclining seat
  - Sleep 6 beds

  Modify icons:
  - Wifi
  - Baby changing

## 2.2.1

### Patch Changes

- 6ca2f865: Update internal dependencies"

## 2.2.0

### Minor Changes

- 9f84f18f: Add mountain and forest icons.

## 2.1.0

### Minor Changes

- fb1b899e: add new town icon

## 2.0.0

### Major Changes

- f48edb9f: BREAKING: Remove all colored icons

  Icons should not come with a default color other than black (well, dark grey, to be specific). However, a few of our icons have had a different color. These are now removed, and the color-neutral version of those icons have been renamed to reflect this change.

  To migrate, please check if you're using any GreenJourney icons, Campaign icons or Smartprice icons. If you are, please change your import to the freshly renamed icons and set the color yourself.

  The deleted icons are:
  - SmartpriceColorFill18Icon
  - SmartpriceColorFill24Icon
  - SmartpriceColorFill30Icon
  - SmartpriceColorOutline18Icon
  - SmartpriceColorOutline24Icon
  - SmartpriceColorOutline30Icon

  - CampaignColorFill18Icon
  - CampaignColorFill24Icon
  - CampaignColorFill30Icon
  - CampaignColorOutline18Icon
  - CampaignColorOutline24Icon
  - CampaignColorOutline30Icon

  - GreenJourneyColor18Icon
  - GreenJourneyColor24Icon
  - GreenJourneyColor30Icon

  The renamed icons are:
  - SmartpriceBlackFill18Icon -> SmartpriceFill18Icon
  - SmartpriceBlackFill24Icon -> SmartpriceFill24Icon
  - SmartpriceBlackFill30Icon -> SmartpriceFill30Icon
  - SmartpriceBlackOutline18Icon -> SmartpriceOutline18Icon
  - SmartpriceBlackOutline24Icon -> SmartpriceOutline24Icon
  - SmartpriceBlackOutline30Icon - SmartpriceOutline30Icon

  - CampaignBlackFill18Icon -> CampaignFill18Icon
  - CampaignBlackFill24Icon -> CampaignFill24Icon
  - CampaignBlackFill30Icon -> CampaignFill30Icon
  - CampaignBlackOutline18Icon -> CampaignOutline18Icon
  - CampaignBlackOutline24Icon -> CampaignOutline24Icon
  - CampaignBlackOutline30Icon - CampaignOutline30Icon

  - GreenJourneyBlack18Icon -> GreenJourneyOutline18Icon
  - GreenJourneyBlack24Icon -> GreenJourneyOutline24Icon
  - GreenJourneyBlack30Icon -> GreenJourneyOutline30Icon

  If you want the Green journey icon to stay green, use the color token "greenHaze".
  If you want the Campaign icon to stay green, use the color token "pine"
  If you want the Smartprice icon to stay blue, use the color token "ocean"

## 1.0.3

### Patch Changes

- 7daa5891: Update URL for documentation website

## 1.0.2

### Patch Changes

- 38b0e7c9: Slight redesign of the sound off outline icon

## 1.0.1

### Patch Changes

- 86a84f32: Reimplement the departure icon in a simpler way

## 1.0.0

### Major Changes

- fbe0808b: Delete and rename some icons

  This breaking change removes a few icons, and renames yet other ones.

  Removed icons:
  - FigmaColor18Icon
  - FigmaColor24Icon
  - FigmaColor30Icon
  - GithubColor18Icon
  - GithubColor24Icon
  - GithubColor30Icon

  If you were using one of these, migrate to using their outline or fill alternatives

  Renamed icons (same goes for all sizes):
  - Position -> PositionDot (i.e. PositionFill24Icon -> PositionDotFill24Icon)
  - MyPosition -> Position (i.e. MyPositionFill24Icon -> PositionFill24Icon)
    (I know, this is confusing, but we have to do it to avoid confusion with the PositionDot icon)
  - DogAllowed -> PetAllowed (i.e. DogAllowedFill24Icon -> PetAllowedFill24Icon)
  - DogNotAllowed -> PetNotAllowed (i.e. DogNotAllowedFill24Icon -> PetNotAllowedFill24Icon)
  - Toalett -> Toilet (i.e. ToalettFill24Icon -> ToiletFill24Icon)

  To migrate, please do a search replace for the renamed icons, and change the removed icons to a different variant

## 0.5.0

### Minor Changes

- 199ad3da: Legg til ikonene "baby changing", "coffee cart", "play room"
  Endre ikoene "dog allowed", "dog not allowed", "toalett"

## 0.4.0

### Minor Changes

- 9a26a7c5: Remove default colors from success and error icons

## 0.3.0

### Minor Changes

- 1afc13f3: New notification icons

### Patch Changes

- 15af4ea9: Update the design of check mark icons

## 0.2.7

### Patch Changes

- f6305a33: Small fixes

## 0.2.6

### Patch Changes

- ceadf7dc: Fix a bug where resizing the icons directly through height or width didn't work as expected

## 0.2.5

### Patch Changes

- 4a572371: Improve the icon implementation

## 0.2.4

### Patch Changes

- cff44b63: Fix react native releases

## 0.2.3

### Patch Changes

- 9b989ba5: Add support for treeshaking icons

## 0.2.2

### Patch Changes

- 9a9449da: Trigger update of icon dependency

## 0.2.1

### Patch Changes

- feb421b4: Fix build bug for react-native

## 0.2.0

### Minor Changes

- bc687eb4: Add support for using color names

## 0.1.5

### Patch Changes

- 13e5bd03: Update warning, error and info icons

## 0.1.4

### Patch Changes

- 4337f0f4: Make library more tree-shakeable than before

## 0.1.3

### Patch Changes

- 2521824: Endre fra dependencies til devDependencies for react-native-svg

## 0.1.2

### Patch Changes

- 50b9bb1: Fixes a bug where specifying the color of an icon wouldn't work as expected

## 0.1.1

### Patch Changes

- e361222: Oppdaterer Button-komponent
- e9d084d: Oppdaterer Button-komponent
- 4c2f201: Set the correct types path

## 0.1.0

### Minor Changes

- 4c4efad: Add new Vy icon

### Patch Changes

- 211b815: Add a color prop to all icons

## 0.0.2

### Patch Changes

- 6ed2440: Add a first iteration of icons to React Native
