# @vygruppen/spor-react

## 15.1.2

### Patch Changes

- 6348f4e: Update the major deviation TravelTag with the caution icon and outline.
- 9021818: Restored the critical outline on TravelTag and added a background to the cancellation icon's center.

## 15.1.1

### Patch Changes

- 616703e: Remove injected css to fix styling issue when doing SSR

## 15.1.0

### Minor Changes

- add608b: Add "other" line tag variant

### Patch Changes

- 425a814: Fix bug where table columns shift when opening and expanded table row
- 9b80fc8: Adjust input autofill background color
- Updated dependencies [8d090fc]
- Updated dependencies [429b466]
  - @vygruppen/spor-design-tokens@8.1.1
  - @vygruppen/spor-icon-react@5.3.1

## 15.0.0

### Major Changes

- 05241b0: `@chakra-ui/react` is now a peer dependency (`^3.38.0`), so your app and Spor share one copy. Chakra's provider and theme live in React context, so two copies break theming.

  npm and pnpm install peers automatically. On Yarn, or if your app uses a Chakra version below 3.38, install or upgrade it yourself:

  ```sh
  npm install @chakra-ui/react@^3.38.0
  ```

### Minor Changes

- d53572a: Add new default train variant for line tags

### Patch Changes

- 07c6223: Internal modules import each other directly instead of through the package index, and `package.json` exports gain a `@vygruppen/source` condition for the Spor monorepo's dev server. Nothing changes for consumers.
- b1e9c10: Updated patch and minor tooling dependencies to the latest compatible versions.
- 07c6223: `CountryCodeSelect` now has its calling codes built in, so `awesome-phonenumber` is no longer a dependency.
- 56933bf: Dialog and Drawer: add a outline.floating and adjust the boxshadow to be a bit smaller
- 07c6223: - Drop the `react-icons` dependency. `ColorModeButton` now uses the Spor `ThemeOutline24Icon` and `ThemeFill24Icon` instead of `LuSun` and `LuMoon`.
  - Add `useDebounceCallback` (from `usehooks-ts`) to the exports.
- 7d632d4: TravelTag, InfoTag, and LineIcon: Improve styling in disabled state.
- Updated dependencies [38ddc31]
- Updated dependencies [07c6223]
- Updated dependencies [07c6223]
- Updated dependencies [07c6223]
- Updated dependencies [8db9d43]
- Updated dependencies [0d96b03]
  - @vygruppen/spor-icon-react@5.3.0
  - @vygruppen/spor-loader@0.7.2
  - @vygruppen/spor-design-tokens@8.1.0

## 14.2.1

### Patch Changes

- e6116c9: Update surface.service.highlight tokens for the vy-digital and cargonet theme. Also update the ServiceAlert to use surface.service.highlight token to make it darker
- d5fa685: - Update the primary variant of TextLink to use the current text-color instead of text.core.
  - Update AlertIcon to use the icon token for its color. Remove the styling that applies the icon token to all SVGs within Alert, as this overrides the styling of icons inside other components placed in the Alert.
- Updated dependencies [e6116c9]
  - @vygruppen/spor-design-tokens@8.0.1

## 14.2.0

### Minor Changes

- 3369b8e: Make `@emotion/react` a peer dependency instead of a regular dependency.

  Previously `spor-react` could load its own copy of `@emotion/react`, separate from the app's copy. When that happened, `SporProvider` and Chakra used a different Emotion context than the app's `CacheProvider`, so SSR style extraction and custom Emotion caches silently missed spor's styles.

  If your app does not already depend on `@emotion/react`, add it:

  ```sh
  npm install @emotion/react
  ```

  npm 7+ and pnpm 8+ install missing peer dependencies automatically.

- b26eb75: Add optional "useSporFonts" prop to the SporProvider that will decide whether font-faces are defined or not in the provider. Default value is true.

### Patch Changes

- 1983ec0: Build with tsup 8 and target ES2024. The output was previously built for `node16` (`spor-icon-react`: ES2017, `spor-icon-react-native`: ES2020).
- f36ec90: Design tokens: Update all status outlines (outline.[status].default) to become darker in lightmode, and lighter in darkmode. This is to prevent the colors to blend in with the surface.[status].hover colors

  Badge and Alert: Update styling from using outline.default to outline.core.highlight

- c37ec21: Clean up package dependencies.
  - **`@vygruppen/spor-react`**: Move `@react-types/datepicker` and `@react-types/shared` to `dependencies`. The published type declarations import from them, so consumers need them to type-check.
  - **`@vygruppen/spor-codemods`**: Stop installing `@vygruppen/spor-react` with the codemods, since only the test fixtures use it. Remove the `jscodeshift` peer dependency, since the package already depends on `jscodeshift` directly.
  - **`@vygruppen/spor-mcp-server`**: Remove the unused `@sanity/client` dependency.
  - **`@vygruppen/oxlint-config`**: Add `@vygruppen/spor-design-tokens` as a dev dependency.

- 46d6a65: Checkbox: Cursor becomes a pointer on hover. Remove focus-outline after interacting with the element.
- 6d1383e: Change Input to use minHeight instead of height to improve accessibility
- 06b024d: StaticCard: spread the css-prop with the recipe styling
- dc51ede: Dialog: remove pointerevents on DialogPositioner and animation if dialog is non-modal
- Updated dependencies [1983ec0]
- Updated dependencies [ce24281]
- Updated dependencies [f36ec90]
- Updated dependencies [f4e458b]
- Updated dependencies [3cb26f9]
  - @vygruppen/spor-loader@0.7.1
  - @vygruppen/spor-icon-react@5.2.0
  - @vygruppen/spor-design-tokens@8.0.0

## 14.1.1

### Patch Changes

- d697199: Fix `createToast({ variant: "critical" })` crashing by requiring `@chakra-ui/react` 3.38 or newer. The `@zag-js/toast` version bundled with Chakra 3.35–3.37 threw on toast types it didn't know, and `critical` is a Spor-only type.
- aa582ae: Export the SporStatusToken type, which represents all possible values that can be assigned to data-color.
- Updated dependencies [d697199]
  - @vygruppen/spor-icon-react@5.1.2

## 14.1.0

### Minor Changes

- 7a92bed: Checkbox: Add indeterminate state for checkbox when checked="indeterminate"

### Patch Changes

- 586073f: Date and Timepicker: Adjust the styling so they follow the size standard where the height is 54px (md) and 42px (small).
- fd052cb: Autocomplete: fix spacing between icon and label when using autocomplete in size small
- Updated dependencies [cbc7d01]
  - @vygruppen/spor-design-tokens@7.0.1
  - @vygruppen/spor-icon-react@5.1.1

## 14.0.2

### Patch Changes

- 7fbbc5c: Update cargonet, teknologi, and utvikling theme to include new tokens. Add chakra's tooltip props to the Tooltip component
- Updated dependencies [7fbbc5c]
  - @vygruppen/spor-design-tokens@7.0.0

## 14.0.1

### Patch Changes

- 224c251: Add caution icon
- Updated dependencies [224c251]
  - @vygruppen/spor-icon-react@5.1.1

## 14.0.0

### Major Changes

- e09458f: Adds the `data-color` property to all Spor components. Set it to a status (`success`, `info`, `warning`, `critical`, `caution`, `neutral`, `notice`, or `service`) to change the default values of the `accent`, `brand`, `core`, `ghost`, and `floating` color tokens on that component and its children. For example, `data-color="info"` makes `surface.accent` resolve to `surface.info`.

  Breaking changes:
  - In `Alert`, replace the `variant` prop with `data-color` (for example, change `variant="info"` to `data-color="info"`).
  - Components that used the `colorPalette` prop, such as `Badge` and `StaticCard`, now use `data-color` instead.
  - Feedback icons (such as info, error, and success ) no longer have a preset color, so their color can follow the `data-color` value.
  - The Toast `error` variant has been renamed to `critical`.

  Migration
  A new script has been added to the spor-codemods package. Please read the Readme for instructions on how to use it.

- 540ec49: Update table with new design. Adds expandable table rows, stripes and new variant - accent.
  Breaking! Removes core variant

### Patch Changes

- Updated dependencies [e09458f]
  - @vygruppen/spor-design-tokens@6.0.0
  - @vygruppen/spor-icon-react@5.1.0

## 13.8.2

### Patch Changes

- 86d5ce7: ServiceAlert: use text.service and icon.service tokens instead of text.brand and icon.brand
- Updated dependencies [9812e49]
  - @vygruppen/spor-icon-react@5.1.0

## 13.8.1

### Patch Changes

- f54a9cd: Dialog: Remove backdrop background when dialog is set to be a modal
- bafddc3: Datepicker: Improve accessibility by solving focus-order issue in calendar navigation
- c205685: AttachedInputs: remove override on zIndex on child components to solve bugs where elements such as errorText and selectItems got placed behind the inputfield
- Updated dependencies [32d1fc4]
  - @vygruppen/spor-design-tokens@5.1.2

## 13.8.0

### Minor Changes

- d5a0149: RadioGroup: Introduce invalid state for RadioGroup, Radio, and RadioCard.

### Patch Changes

- 988b0ad: Select: adjust the styling of select-items to make them similar to the ones in Autocomplete
- 64589d0: Tabs: Added indicator with animation when navigating between tabtriggers.
- Updated dependencies [ee08c36]
  - @vygruppen/spor-icon-react@5.0.4

## 13.7.2

### Patch Changes

- ff28880: RadioCard: Make children take 100% width

## 13.7.1

### Patch Changes

- 15a6c48: Badge: Added outline on badges
- e4c369c: truncate long select labels when selected
- ac7ec72: Remove aria-hidden property from Field component to support better screen reading of form elements.
- 1272e1d: RadioCard bug: make the children of a RadioCard to by default be placed in a column instead of a row.
- Updated dependencies [1272e1d]
  - @vygruppen/spor-icon-react@5.0.3

## 13.7.0

### Minor Changes

- b80fda2: Toast: Introduce "inverted" as a prop, that uses darkmode colors in lightmode, and lightmode colors in darkmode.
- a1d5a12: Autocomplete: add a size-prop that can be set to either 'md' or 'sm'.

### Patch Changes

- e6bfa69: override safari autofill for input fields with spor colors
- 6d0bf57: TextLink: Add non-breaking space for external icon so that it never breaks over to a newline alone.
- 022e894: Separator: Change borderColor of the dashed separator to use the outline.default token
  InputChip: Adjust the height of the different sizes to match with design.
  TextLink: Change the ExternalLink-Icon to be of size 30x30 when TextLink is of size "lg"
- Updated dependencies [783c84f]
  - @vygruppen/spor-design-tokens@5.1.1

## 13.6.0

### Minor Changes

- ce5b9e0: Add new VyTeknologi brand theme and deprecate VyUtvikling
  - New `Brand.VyTeknologi` theme, usable with `<SporProvider theme={themes[Brand.VyTeknologi]}>`
  - Three new color palettes with 12 steps each: `teal`, `pink` and `violet`, with named aliases (e.g. `grape` → `violet.900`, `moss` → `teal.700`, `jam` → `pink.800`)
  - The existing `pink` alias (→ `red.50`) still resolves as before; the new range is available as `pink.50`–`pink.1100`
  - `Brand.VyUtvikling` and `vyUtviklingColors` are marked as `@deprecated` — migrate to `Brand.VyTeknologi`
  - The MCP server's `get_spor_tokens` tool now accepts `vyTeknologi` as a theme

### Patch Changes

- Updated dependencies [ce5b9e0]
  - @vygruppen/spor-design-tokens@5.1.0

## 13.5.0

### Minor Changes

- 44c4594: Date and time picker: Add `size` prop with `"sm"` and `"md"` variants (defaults to `"md"`)
- bc0f4b4: RadioCards: Add "showIndicator" as an optional prop. If true, show a radiobutton-indicator on the left side of the content.
- 3ca4098: Toast: Add action and closable props to Toast component for enhanced functionality

## 13.4.6

### Patch Changes

- 4500a7b: Select: Fix border radius and spacing when dropdown opens above the trigger
- Updated dependencies [cc9028e]
- Updated dependencies [5ee8079]
  - @vygruppen/spor-design-tokens@5.0.6
  - @vygruppen/spor-icon-react@5.0.2

## 13.4.5

### Patch Changes

- 5b62e2e: Time/Date-picker: Make the fontsize of the label smaller

## 13.4.4

### Patch Changes

- 5535288: New colors for the info, success, and error icons.
- Updated dependencies [5535288]
- Updated dependencies [4d64409]
  - @vygruppen/spor-icon-react@5.0.1

## 13.4.3

### Patch Changes

- dea15ec: Solve accessibility problems: 1) adjust width of calendar-view in DatePicker to not overflow the screens view. 2) add asterisk to TimePicker when set to required. 3) Remove aria-assertive on errormessage in TimePicker.
- 3426845: Add aria-labels to dateTime segments in TimePicker
- dc7f5af: Add paddingleft to textarea and change the color of surface.ghost.hover in Vy-Digital theme
- Updated dependencies [3b905c8]
- Updated dependencies [5aabe19]
- Updated dependencies [dc7f5af]
  - @vygruppen/spor-design-tokens@5.0.5

## 13.4.2

### Patch Changes

- 5e1ff50: Dialog: add possibility to send positioner-props to Chakra's positioner
- b395020: Add brightRed colorPalette to Badge
- c976a77: Breadcrumb: change styling of links to have an underline
- 5a65a8e: AttachedInputs: removed "!important"-tag on styling, and added "flipButtonProps" as a prop to the AttahcedInput component to make it possible to override the styling of the button.

## 13.4.1

### Patch Changes

- e5b9c5e: Added customization option for travel and info tags `descriptionProps` & `titleProps`
- b6495d6: Update TravelTag background colours and walk LineIcon dark mode colour

## 13.4.0

### Minor Changes

- 6412d40: Add size variant with options between small and medium for form elements, including Input, PasswordInput, PhonenumberInput, SearchInput, and Select

### Patch Changes

- e864f09: Phonenumber input: remove red border from countrycode select when invalid
- 17a00b7: Remove padding around link in breadcrumb to prevent text from moving 3px when navigating between elements
  - @vygruppen/spor-icon-react@5.0.0

## 13.3.2

### Patch Changes

- b1e5186: Add disabled colorPalette to badge
- d6eddea: Add Chakra's AccordionItem-props to the ExpandableItem
- Updated dependencies [0a35c66]
  - @vygruppen/spor-design-tokens@5.0.4

## 13.3.1

### Patch Changes

- 55e243a: add maxWidth to Tooltip
- b365786: Update focus colour for date time segments
  - @vygruppen/spor-icon-react@5.0.0

## 13.3.0

### Minor Changes

- 6bdd89f: New component: ErrorSummary can be used to show an overview of user-triggered errors.

### Patch Changes

- 0004541: Remove jscodeshift as it is not used in this package

## 13.2.1

### Patch Changes

- b6f6c99: NumericStepper: Highlight the inputfield with an outline, and adjust width of textfield when withInput-prop is false
- 6ee3004: Add brightRed to badge's colorPalette
- 4c85213: Badge: adjust the fontsize down to match design
- b91bffd: Update token values for CargoNet dark theme
- ac0c26f: Alert: Add role="alert" and aria-label that reflects the level of severity based on the variant
- Updated dependencies [37467a9]
- Updated dependencies [b91bffd]
  - @vygruppen/spor-design-tokens@5.0.3

## 13.2.0

### Minor Changes

- 305f387: Introduces two new Chip-components: ChoiceChip and FilterChip. ChoiceChip becomes a singleselect chip, where the user can only select a singluar item among the chips that are grouped together. FilterChip is introduced as the new multipleselect chip, where the user can select multiple items among the chips that are grouped together.

## 13.1.4

### Patch Changes

- ab364d0: Fix positioning of popover/tooltip-content when used together with more advanced components as triggers.
- 126094e: Table: fix table cells width to avoid render conflict with tableLayout fixed
- cd92694: Make cursor showing pointer in the menu component

## 13.1.3

### Patch Changes

- 15b5e35: Update Vy-logo to use correct colors in darkmode
- Updated dependencies [65651f0]
  - @vygruppen/spor-design-tokens@5.0.2

## 13.1.2

### Patch Changes

- 976b64a: Add border to toast

## 13.1.1

### Patch Changes

- 106ee0f: Patches to new color tokens and add support to badge-inverted back
- 448f4e5: add props for button-variant and withChevron to menutrigger
- Updated dependencies [106ee0f]
  - @vygruppen/spor-design-tokens@5.0.1

## 13.1.0

### Minor Changes

- 6c7d7d3: Update to new colortoken structure

### Patch Changes

- 6e1b6f1: Add translation of 'Loading'-text in spinners and loaders
- 35a30e9: Refactor Lottie implementation to work with Vite 8.
- 221a86e: Added disabled colors to checkboxes that are not in checked state
- Updated dependencies [6c7d7d3]
  - @vygruppen/spor-design-tokens@5.0.0
  - @vygruppen/spor-icon-react@5.0.0

## 13.0.3

### Patch Changes

- d10648c: Add InputChip component, and style adjustments to Select

## 13.0.2

### Patch Changes

- 0eee096: remove inline padding in text links
- bc4d10e: Added width parameter to toast
- 0ac2838: Remove visuallyhidden voiceover helper and rely on title to explain the content
- 29cf1ac: Improved aria-label for Swtich and added aria-hidden for decorative Separator

## 13.0.1

### Patch Changes

- ce9b9f1: replace RefObject with Ref for ref prop type

## 13.0.0

### Major Changes

- 28d1e87: Upgrade design system to React 19.

  ### Breaking Changes
  - React 19 is now required as a peer dependency
  - Internal usage of `useRef` has been removed and refactored

  ### Migration
  - Ensure your application is upgraded to React 19 before updating these packages

### Patch Changes

- Updated dependencies [28d1e87]
  - @vygruppen/spor-icon-react@5.0.0

## 12.24.16

### Patch Changes

- b90fd20: Design adjustments to the menu component
- 80a1fda: Add new menu-component

## 12.24.15

### Patch Changes

- 2efa3ee: fix(calendar): iOS 26 pointer bug with range selection
- f7f40c2: feat(autocomplete): Added ref and css props

## 12.24.14

### Patch Changes

- a79c7e3: Fix contrast on stepper in darkmode

## 12.24.13

### Patch Changes

- 36f8706: Avoid passing defaultOpen to controlled Nudge popovers
- fd6a463: Fix bg color for floating datepicker

## 12.24.12

### Patch Changes

- 91f17bd: support custom styling with data-part and css prop for most components

## 12.24.11

### Patch Changes

- 4b468fb: Autocomplete - Empty result text now does not display when input is empty
- ecdcdba: Improve voiceover support on RadioCards
- e73653c: Improve voiceover support on Accordion
- Updated dependencies [3c08bf8]
  - @vygruppen/spor-icon-react@4.5.3

## 12.24.10

### Patch Changes

- 4d11f81: Fix closetrigger tabbable autocomplete

## 12.24.9

### Patch Changes

- 795555b: Revert radiocard VO fix. Created other issues with voice-over

## 12.24.8

### Patch Changes

- 65d79ba: add padding to numeric stepper when stepSize is visible
- e83b70a: improve the support of voiceover for RadioCards
  - @vygruppen/spor-icon-react@4.5.2

## 12.24.7

### Patch Changes

- 17c0938: Ensure onFocus is passed to Autocomplete

## 12.24.6

### Patch Changes

- ddaed5e: Fix autocomplete dropdown not closing on iphone VO
- 7f312de: fix sizing of Switch variants to match design
- 5bc8e7a: Fix so all parts of select can be selected by the data-part css query

## 12.24.5

### Patch Changes

- 3b8f859: Add css prop to Select to make it easier to style

## 12.24.4

### Patch Changes

- be48428: Add deeper dark- and lightmode support for Vy-logo.
- Updated dependencies [be48428]
  - @vygruppen/spor-design-tokens@4.3.3

## 12.24.3

### Patch Changes

- 5194171: Revert changes to attached inputs that created bugs for combobox borderradius.

## 12.24.2

### Patch Changes

- 8047512: Add icons for tiktok. Rename twitter-icon to "x"
- f8656b9: fix(UU): Input field label being announced twice
- 2bf118b: fix: Not able to change borderRadius when using AttachedInputs
- Updated dependencies [8047512]
  - @vygruppen/spor-icon-react@4.5.2

## 12.24.1

### Patch Changes

- c9487f9: Fix issue with dynamic children not working for table sort, and fix column header no longer needing `children: string` to work

## 12.24.0

### Minor Changes

- 5afeedd: Updated the Table sortable styling

### Patch Changes

- @vygruppen/spor-icon-react@4.5.1

## 12.23.0

### Minor Changes

- b179f2f: Added a props `sortable` to Table that lets you sort columns by clicking on them.

### Patch Changes

- a8cfc72: UU fixes on input, phonenumber input, and textarea components. Fix double announcement of labels, order when navigating with voiceover, and connect textarea-id to textarea-label.
  - @vygruppen/spor-icon-react@4.5.1

## 12.22.2

### Patch Changes

- 815694c: Improvements to Autocomplete accessibility and bugfixes.

  Also fix floatingLabel fontSize not being set to 2xs.

- 877bd20: Remove unessesary ids from numeric stepper buttons
- 98504fe: Change from using aria-label in Box to adding a VisuallyHidden elements for better screen reader support of AlertIcon.
- 3bfb2b1: Align Text font-size breakpoint with other components

  Changed responsive font-size steps so Text switches size at sm (568px) instead of lg (1025px). This fixes visual size mismatches across the design system.

## 12.22.1

### Patch Changes

- 150818c: add mono-color variant of vylogo

## 12.22.0

### Minor Changes

- 287df68: Add new Autocomplete component based on Chakra UI's official Combobox

  The new Autocomplete component replaces the overly complex custom combobox implementation with a simpler, more accessible solution built on Chakra UI's well-maintained Combobox component.

  **Features:**
  - Supports both core and floating label variants
  - Integrates seamlessly with existing Input and Field components
  - Handles internal/external filtering, loading states, multiple selection, and grouped items
  - Improved accessibility and universal design standards compliance
  - Modern UI with refined design and animations
  - Adds flip-switch support in AttachedInputs to simplify travel search implementation

### Patch Changes

- 375c0a8: replaced aria-selected with aria-current to fix uu error

## 12.21.2

### Patch Changes

- 166d9d3: - Fix props not being forwarded correctly in NumericStepper component
  - Rename "usb-charging" icon to "usb charging" (using space instead of "-")
    → aligns with existing icon naming convention where type/variant is separated by space rather than hyphen
- 0a43f61: fix wrong borderRadius CardSelect
- 1c9db69: Added focus on radio buttons
- Updated dependencies [2899114]
  - @vygruppen/spor-design-tokens@4.3.2
  - @vygruppen/spor-icon-react@4.5.1

## 12.21.1

### Patch Changes

- 7b2b1a4: New icon for usb-charging on board
- Updated dependencies [7b2b1a4]
  - @vygruppen/spor-icon-react@4.5.1

## 12.21.0

### Minor Changes

- 680088f: Restore correct fill color for feedback icons to improve appearance in dark mode.

### Patch Changes

- 71ff08b: Fix console warnings caused by forwardRef usage
- ef1c670: Add inverted colors for badge component
- 4cef922: Possibility to change fontsize in input and search input field
- dc87d26: Revert non-working portalled logic for SelectContent
- Updated dependencies [ef1c670]
- Updated dependencies [680088f]
  - @vygruppen/spor-design-tokens@4.3.1
  - @vygruppen/spor-icon-react@4.5.0

## 12.20.2

### Patch Changes

- 322ba1b: Improve check for ssr for Select content

## 12.20.1

### Patch Changes

- b3659ad: Don't render SelectContent portalled on server side"

## 12.20.0

### Minor Changes

- d8fd719: Add ESLint rule to disallow unnecessary curly braces in JSX props.
  Also add rule to prevent abbreviations

### Patch Changes

- 1ed4bc2: Added colors that support darkmode to shadow-token
- Updated dependencies [1ed4bc2]
- Updated dependencies [d8fd719]
  - @vygruppen/spor-design-tokens@4.3.0
  - @vygruppen/spor-icon-react@4.4.0

## 12.19.1

### Patch Changes

- 0174855: ** Calendar **

  Added a generic Calendar component using react-aria and react-stately from Adobe
  Added a CalendarContext/CalendarProvider to handle control of the calendar, and implemented logic for supporting both single trips and round trips
  Added a ScrollCalendar to support mobile views

- Updated dependencies [3079071]
  - @vygruppen/spor-icon-react@4.3.1
  - @vygruppen/spor-design-tokens@4.2.0

## 12.19.0

### Minor Changes

- fbf18ea: Update all eslint config dependencies to their latest versions.
  This may introduce breaking changes due to major version upgrades.

### Patch Changes

- @vygruppen/spor-design-tokens@4.2.0
- @vygruppen/spor-icon-react@4.3.0

## 12.18.0

### Minor Changes

- cd46711: **Separator**
  - Fix dashed style not rendering correctly on vertical orientation
  - Enable responsive values by removing compound variants from recipe
  - Simplify component types

  **Button**
  - Fix types to properly support responsive style props

  **Checkbox**
  - Remove `onChange` prop to prevent confusion with `onValueChange`

- 9c3987d: Add a variant to accordion to display it with a border bottom line

## 12.17.0

### Minor Changes

- 4ffbd64: Upgrade Chakra UI to v3.28.1

  This update brings the latest Chakra UI improvements and bug fixes to our components.

### Patch Changes

- Updated dependencies [4ffbd64]
  - @vygruppen/spor-icon-react@4.3.0

## 12.16.5

### Patch Changes

- af8d74a: Update font weights for different button variants and sizes.

## 12.16.4

### Patch Changes

- 641c3a4: Fix text color on text to inherit from parent.

## 12.16.3

### Patch Changes

- d51339d: Fix label not floating with edgecase in React Hook Form

## 12.16.2

### Patch Changes

- 05b99e9: Fix icon color of Toast to support dark mode.

## 12.16.1

### Patch Changes

- ce1417f: Fix labels not floating with values set by react-hook-form

## 12.16.0

### Minor Changes

- 8865c20: ## Breaking Changes
  - **API Consistency**: Standardized event handler naming to `onValueChange` for DatePicker, TimePicker, DateRangePicker, ChoiceChip, and NumericStepper components (previously `onChange`)

  ## Bug Fixes
  - **TextInput**: Reverted color changes to restore original color styling

  ## Improvements
  - **PhoneNumberInput**: Updated styling for better visual consistency

### Patch Changes

- 5eae150: Add default text color for Text component

## 12.15.0

### Minor Changes

- a07b8f6: Prevent calendar cell button from performing form submittion by setting type to button.

### Patch Changes

- 181fdcd: Update design of Alerts to support darkmode.
- b422895: Add props showText to DrawerCloseTrigger and hideHandle to DrawerContent

## 12.14.2

### Patch Changes

- 02bdd99: Fix issue where switch without label has empty space on right
- 2b611fa: Fix layout on full screen drawer header.

## 12.14.1

### Patch Changes

- f582d9c: Resolved padding and overflow issues in the ServiceAlert component

  Also adjust some stylings that were inconsistent with figma for other components.

- 86345da: Correct icon color for alt-transport LineTags.

## 12.14.0

### Minor Changes

- cdb40ce: Add new fontsizes, md-lg and 2xs. Md on desktop adjusts from 24px to 21px.

### Patch Changes

- Updated dependencies [cdb40ce]
  - @vygruppen/spor-design-tokens@4.2.0

## 12.13.5

### Patch Changes

- ae25c85: Fix cover modal not handling overflow with scroll

## 12.13.4

### Patch Changes

- 3200ed0: datepicker - exposed onClick & changed hover style to be focus color when isActive=true

## 12.13.3

### Patch Changes

- 1457051: Added isActive and noCalendar props for datepicker
- a8b04df: Label: Fix bug where it was always floating in safari.

## 12.13.2

### Patch Changes

- 0714df2: Fix min height on datepicker popover, making sure it fits content.
- 5829615: Revert combobox fix
- 59306ea: Fix Collapsible to allow a minor overflow for border and shadow

## 12.13.1

### Patch Changes

- 63931d2: Remove casting SelectItem to option in phonenumber-input. Does not work in in Safari.
- 16807cd: Remove casting SelectItem to option in phonenumber-input. Does not work in in Safari.
- 699acdf: Fix changeset error

## 12.13.0

### Minor Changes

- 7ee3d63: Update design for NumericStepper, disable not hide buttons.

### Patch Changes

- 39d7fd8: Fix floating button use floating background.

## 12.12.1

### Patch Changes

- 8dee5a5: Fix hidden prop not hiding label on input

## 12.12.0

### Minor Changes

- d3d78a3: Add spacing 13

### Patch Changes

- f714920: Fix error with double label on textArea
- Updated dependencies [d3d78a3]
  - @vygruppen/spor-design-tokens@4.1.0

## 12.11.1

### Patch Changes

- Updated dependencies [abfaff8]
  - @vygruppen/spor-design-tokens@4.0.9

## 12.11.0

### Minor Changes

- c095719: Drawer: Change title in DrawerFullScreenHeader from being type string, to being child.

## 12.10.6

### Patch Changes

- a11fd6a: attached-input: Fix errorLabel so it properly overlaps other elements
  textarea: Prevent missing props warning in console
  drawer: Ensure start and end drawers have full height

## 12.10.5

### Patch Changes

- 2710738: Fix correct duration of toast.
- d6ab343: Add backgroundColor to travelTag

## 12.10.4

### Patch Changes

- 220e413: Update border style for LineIcon and adjust travel tag position

## 12.10.3

### Patch Changes

- 3329fa1: TextLink: Open in a new tab when `external` is true
  Drawer: Correct close button placement and mobile padding. Add prop to conditionally show closeTrigger on fullscreeen drawer.
- 2be55a9: TimePicker: Fix label overlapping buttons and center it
  RadioCard: Fix value read by screen reader, not content of radio button.

## 12.10.2

### Patch Changes

- a35e94b: - ServiceAlert text is now left-aligned
  - DateField displays required indicator correctly
  - Combobox padding issues resolved
  - PhoneNumberInput border rendering fixed
  - Floating PhoneNumberInput shows correct invalid border
  - Switch no longer has unwanted left padding
  - TimePicker functionality improved

## 12.10.1

### Patch Changes

- e690a57: New use-semantic-tokens linting rule to enforce semantic color tokens in Spor components.
  - @vygruppen/spor-design-tokens@4.0.8
  - @vygruppen/spor-icon-react@4.2.1

## 12.10.0

### Minor Changes

- c367662: Bump to 12.10.0 - error with previous changeset.

## 12.9.0

### Minor Changes

- 5e4f450: Drawer: Make it possible to close a drawer by swiping

### Patch Changes

- e375b23: Make it possible to turn off automatic system detection for color mode
- a4ed71b: Add gap between icon and text in ChoiceChip
- Updated dependencies [33ffcc7]
  - @vygruppen/spor-design-tokens@4.0.8

## 12.8.10

### Patch Changes

- 6fc5a24: Export some more externals from chakra-ui

## 12.8.9

### Patch Changes

- 979903e: Fix bug where specifying id on inputs gives missing label error.

## 12.8.8

### Patch Changes

- 7f7c933: field: Render RequiredIndicator when required is true
  heading: Fix bug where autoId was used when externalId was specified

## 12.8.7

### Patch Changes

- f697959: - Checkbox: Prevent input control box from shrinking.
  - TextLink: Simplify styling and ensure underline appears correctly on multiline links.

## 12.8.6

### Patch Changes

- fb78407: Fix accessibility issues in DatePicker and TimePicker.

## 12.8.5

### Patch Changes

- e8d7d4d: Fix: Combobox, make sure combobox-props do not get spread to input.

## 12.8.4

### Patch Changes

- 736a159: Fix Broken ARIA reference in combobox.

## 12.8.3

### Patch Changes

- d76d180: Add new component, Tooltip, that looks similar to Popover, but is triggered on hover.

## 12.8.2

### Patch Changes

- 286dbdc: Improve type definitions for Field and CheckboxGroup components:
  - CheckboxGroup: Make `direction` optional.
  - Field: Ensure `onClick` is included in props.

## 12.8.1

### Patch Changes

- 59720eb: Fix positioning of errorText in field so it does not overlap input.
- 1203222: Fix an issue where CheckboxGroup did not correctly expose its props.

## 12.8.0

### Minor Changes

- 1424baf: Refactor: Replace the "rightSideSquare" and "leftSideSquare" variants with a new sideRadiusVariant prop. This improves consistency between floating and core styles for both square and standard radius variants.

## 12.7.1

### Patch Changes

- 3e21810: Make label optional in inputprops, so i.e. SearchInput and PhoneNumber, not required.
- 6a454d2: Use key for recipes, to allow customizing recipes. Also fix recipe for collapsible

## 12.7.0

### Minor Changes

- ac8f61d: Add type module to all packages, update entries and outputs for ESM/CJS compatibility.

### Patch Changes

- Updated dependencies [ac8f61d]
  - @vygruppen/spor-loader@0.7.0
  - @vygruppen/spor-icon-react@4.2.1
  - @vygruppen/spor-design-tokens@4.0.7

## 12.6.4

### Patch Changes

- f88c33b: Field: Fix styling for multi line errorText, where arrow collided with the error box.
  DateRangePicker: Use same value type as DatePicker.
  Button: Update style from figma, different padding and font sizes.

## 12.6.3

### Patch Changes

- 552118e: Combobox: Fix forwarding of props so styles, like background, can be applied
  Dialog: Fix resonspive sizes, and shrink margin of fullscreen, "cover", modal
  Tabs: Fix hover style for active tab
- Updated dependencies [3414328]
  - @vygruppen/spor-icon-react@4.2.1

## 12.6.2

### Patch Changes

- cad7ba5: Fix NumericStepper props: onChange correct type and children not mandatory.

## 12.6.1

### Patch Changes

- 476e905: export chakra function as spor to allow for custom components

## 12.6.0

### Minor Changes

- 3e41769: Expose date range calendar as a standalone component

### Patch Changes

- ae0baf8: Fix bug where no specified variant crashed alert
- 1af8166: Allow fontSize and lineHeight for <Text/>
- 86770e3: Fix support for overriding slot recipes for components

## 12.5.6

### Patch Changes

- be1c7e9: Correctly fix type of expandable

## 12.5.5

### Patch Changes

- 6fc249b: Fix type for expandable, so title can be ReactNode.

## 12.5.4

### Patch Changes

- 24caa33: Fix conflicting types for inputprops and update chakra to newest minor version

## 12.5.3

### Patch Changes

- d6fbc6c: Fix visual bug in numerstepper when withInput is false

## 12.5.2

### Patch Changes

- 0e56389: Fix typing of value field on PhoneNumberInput

## 12.5.1

### Patch Changes

- 395a22b: Pass listbox props to autocomplete listbox

## 12.5.0

### Minor Changes

- e92b9a2: Update chakra to newest version.

### Patch Changes

- e92b9a2: - Remove 100% width from field as this caused visual errors.
  - Fix sizes for textlinks.
- Updated dependencies [e92b9a2]
  - @vygruppen/spor-icon-react@4.2.0

## 12.4.15

### Patch Changes

- 27b895d: NumericStepper: Remove white outline

## 12.4.14

### Patch Changes

- 1d54a59: - Remove 100% width from field as this caused visual errors.
  - Fix sizes for textlinks.

## 12.4.13

### Patch Changes

- 321972c: Changed lefticon to leftIcon and added it to Input

## 12.4.12

### Patch Changes

- a37407a: Remove maxWidth of 300px for alerts

## 12.4.11

### Patch Changes

- 021a1ff: Remove default text color from text

## 12.4.10

### Patch Changes

- 09f2bef: remove base breakpoint value for correct array syntax

## 12.4.9

### Patch Changes

- 9d8b38c: Fix types for vy logo
- d7609c2: Dark mode support with classname "dark" for searchinput. Also support for no chevron in accordion

## 12.4.8

### Patch Changes

- 0781619: Remove unnecessary box wrapper from table to allow props to be inserted directly to table root.

## 12.4.7

### Patch Changes

- 5b6e4fa: Export ClientOnly and fix types for ProgressBar
- 727a771: Fix variant type in timepicker

## 12.4.6

### Patch Changes

- 15b6def: TravelTag, InfoTag, LineIcon: Size is no longer required and variants have been added to recipe
- e249e04: Accordion: Fixed styling on different variants

## 12.4.5

### Patch Changes

- 9f9f9c0: Replace style utils with tokens for better maintainability
  - @vygruppen/spor-design-tokens@4.0.7
  - @vygruppen/spor-icon-react@4.1.0

## 12.4.4

### Patch Changes

- 94e9282: Nudge, WizardNudge and Toast does not work after updating chakra in a previous version of spor.
  Fixed:
  - Toast needed an id for each toast. Auto generated if not supplied from user.
  - Nudge imported usePopoverContext from ark. Now imports from chakra and works.

- 7489e4a: Export raw tokens as js module from design tokens to be used in spor in stead of json files. Fixes issue with esm json import.
- Updated dependencies [7489e4a]
  - @vygruppen/spor-design-tokens@4.0.7

## 12.4.3

### Patch Changes

- 144aca1: Support exporting icons directly from spor, which seems to fix SSR issues for icons.

## 12.4.2

### Patch Changes

- d96b924: Revert exporting icons, which caused issues with tokens with remix.

## 12.4.1

### Patch Changes

- 184803a: Support exporting icons directly from spor, which seems to fix SSR issues for icons.
- 812afc9: CountryCodeSelect: Fixed onValueChange and UU styling in select.

## 12.4.0

### Minor Changes

- 404114d: **spor-icon-react**:
  - Upgraded Chakra UI to the latest version
  - Removed `ClientOnlyWrapper` from all icons

  **spor-react**:
  - Upgraded Chakra UI to the latest version
  - Fixed minor styling issues in the `Select` component

### Patch Changes

- Updated dependencies [404114d]
  - @vygruppen/spor-icon-react@4.1.0

## 12.3.5

### Patch Changes

- 8575c1b: make @chakra-ui/cli a dependency in package.json to run postinstall script

## 12.3.4

### Patch Changes

- 646f611: PhoneNumberInput: Wrapped CountryCodeSelect and Input in Box and added Flex values
- 3d79d62: Patch lottie-web to work with newer versions of node (node > 20)

## 12.3.3

### Patch Changes

- b9fca8b: build: simplify typegen

## 12.3.2

### Patch Changes

- a1eb48e: Add positioning props for calendar
- a72d19f: Fix Issues with unused ref in forwardref functions creating console errors for users.
- a7b9a27: Fix scaling of loading indicator.

## 12.3.1

### Patch Changes

- d137429: Table: Fix width styling on tableCell.

## 12.3.0

### Minor Changes

- d7eabb1: Enhance form components to accept `invalid` and `errorText` props, leveraging Chakra UI's `Field` component for improved validation and error handling.

### Patch Changes

- 0087607: Fix lint issues
- Updated dependencies [0087607]
  - @vygruppen/spor-design-tokens@4.0.6

## 12.2.1

### Patch Changes

- 9bc98dd: Rewrite choice-chip. Fixes error where it stalls applications. No breaking changes to props.
- Updated dependencies [04498c3]
  - @vygruppen/spor-icon-react@4.0.4

## 12.2.0

### Minor Changes

- b1fe230: Add filter for available country codes for PhoneNumberInput

## 12.1.2

### Patch Changes

- 4b8e4f4: `asChild` support for Button and TextLink #1669

## 12.1.1

### Patch Changes

- Updated dependencies [5e6da7b]
  - @vygruppen/spor-design-tokens@4.0.5

## 12.1.0

### Minor Changes

- b1c49c8: - Removed unused `patch-package` from `spor-design-tokens`.
  - Refactored theme setup in `spor-react` for type support and extending theme support.
  - Updated `eslint-config` to better support React 17+ adding jsx runtime rules.

### Patch Changes

- Updated dependencies [b1c49c8]
  - @vygruppen/spor-design-tokens@4.0.4
  - @vygruppen/spor-icon-react@4.0.3

## 12.0.7

### Patch Changes

- Updated dependencies [8c18ea0]
  - @vygruppen/spor-icon-react@4.0.3

## 12.0.6

### Patch Changes

- c46ed68: ExpandableAlert: Fix hover styling
- 4db8289: Field: Added Field to index.ts

## 12.0.5

### Patch Changes

- Updated dependencies [4a2fac8]
  - @vygruppen/spor-design-tokens@4.0.3

## 12.0.4

### Patch Changes

- Updated dependencies [a9b02f6]
  - @vygruppen/spor-design-tokens@4.0.2

## 12.0.3

### Patch Changes

- 3e7f39b: Added eslint rules. Run auto fix
- Updated dependencies [3e7f39b]
  - @vygruppen/spor-design-tokens@4.0.1
  - @vygruppen/spor-icon-react@4.0.2

## 12.0.2

### Patch Changes

- 6d33265: Tables: fix for horizontal scroll for tables on mobile version

## 12.0.1

### Patch Changes

- 14720c4: Update peer dependencies to support all versions of react 18. Fix type errors with NativeSelect and Heading
- Updated dependencies [14720c4]
  - @vygruppen/spor-icon-react@4.0.1

## 12.0.0

### Major Changes

- fcd6f80: Checkbox:
  - Updated props, `onChange` is now `onCheckedChange`
  - "`is`" removed from props names. `invalid`, `disabled` and `checked`

  CheckboxGroup:
  - `defaultChecked` > `defaultValue`

- fcd6f80: Separator: Changed name from Divider to Separator. Fixed styling on separators to match Figma styling
- fcd6f80: Line Tag: isDisabled prop is now disabled
- fcd6f80: Line Icon: added label prop to enable aria-label for voice-over
- fcd6f80: useDisclosure hooks has changed prop from isOpen to open
- fcd6f80: Name update: "base" is now "core" on all platforms. Colors and variants.
- fcd6f80: Lists: UnorderedList is removed, use List with prop as="ul"; OrderedList is removed, use List with prop as="ol"
- fcd6f80: Table:
  - Thead is now TableHeader,
  - Tbody is now TableBody,
  - Tr is now TableRow,
  - Th is now TableCell,
  - isNumeric is now textAlign="end"
  - "line" > "ghost"
  - "outline" > "core"

- fcd6f80: Breadcrumb: isCurrentPage prop is deprecated. Use BreadcrumbCurrentLink instead. BreadcrumbLink is deprecated. BreadcrumbItem will act as link and item.
- fcd6f80: Stepper: isDisabled is now disabled, variants are now `core` and `accent`
- fcd6f80: **Pagination:**
  Pagination has changed and been converted to composition pattern. Please see docs for info.

  Prop changes:
  - `totalPages` > `count`
  - `selectedPage` > `page`

  New props: `pageSize`, `siblingsCount`, `defaultPage`, `onPageChange`, `onPageSizeChage`, `page`
  See docs for more info

- fcd6f80: Media controller: isDisabled is deprecated, use disabled, isPlaying is deprecated, use now playing
- fcd6f80: ## Migrate to Chakra 3

  Spor is getting a major update with Chakra 3.

  ## Updated variants
  - `base` is now `core`

  ### Update props
  - `isDisabled` is now `disabled`
  - `isLoading` is now `loading`
  - `sx` and `__css` is gone, use `css` or `style` instead
  - `colorScheme` is now `colorPalette`
  - `onClose` is now `close`
  - `isOpen` is now `open`
  - `isFitted` is now `fitted`
  - `isPlaying` is now `playing`
  - `isAttached` is now `attached`

  ### Updated components
  - `Dialog` replaces `Modal` - And all sizes and placements are now available from the same component
  - `Accordion`, `Pagination`, `Tabs`, `RadioCard` and `RadioCardGroup` now have a different syntax. Please consult the documentation for name changes.
  - `Table` components has many changes. Instead of the generic HTML names (Td, Tr etc.), it will now work with full names. Please see docs. Variant `simple` is now `line`.
  - `Toast` prop `isClosable` is now `closable`. `useToast` is now `createToaster`.
  - `FormControl`, `FormLabel` and `FormErrorMessage` are removed and replaced by `Field`. `Field` supports the necessary props to support this.
  - `Separator` replaces `Divider`.
  - `UnorderedList` and `OrderedList` is deprecated. Use `List` and `as` prop instead.
  - `Tab` is now `TabsTrigger`, `TabList` is now `TabsList`, `TabsPanel` and `TabPanel` are now `TabsContent`.
  - `ClosableAlert` and `StaticAlert` are deprecated. Use component `Alert` and prop `closable` instead
  - `InfoSelect` is now `Select` and has two more variants `rightSideSquare` and `leftSideSquare`
  - `AttachedInputs` has deprecate FlexDirection prop which is now `orientation`
  - `PhoneNumberInputs`an `invalid` prop is send for validation purpose, and `errorText` prop is send to give feedback on error
  - `CardSelect` has new variant: `core`, `ghost` and `floating`
  - `NumericStepper`isDisabled prop is deprecated, use disabled
  - `createToast` replaces `useToast`. Now does not support closable toasts or toasts with actions.
  - `Popover`replaces `ToolTip`. Props are different.
  - `MediaController`isPlaying prop is now playing
  - `Nudge` has different props. `WizardNudge`is no longer its own component, but can be easily built with `Nudge`and `NudgeWizardStep`s
  - `ButtonGroup` has deprecate variant and size since the reference component in Chakra is now Group, variant and size is sent as children
  - `Alert`: The `indicator` prop has been renamed to `showIndicator`.
    - New variants: `important`, `alt`, `neutral`, `error-secondary`, and `service`.
    - Removed variants: `warning` and `alt-transport`.
    - Unchanged variants: `success`, `info`, and `error`.
  - `CardSelect` new implementation. Uses same setup as `Popover`. See docs

  ### Darkmode

  `DarkMode` and `LightMode` has been removed. Use `className="dark"` instead.

  The `useColorMode` hook exports the state (`colorMode`) and toggle (`toggleColorMode`).

  ### Externals from Chakra:

  Removed (as they have been removed from Chakra): `DarkMode, LightMode, defineStyleConfig, useColorModePreference, useMergeRefs, usePreferReducedMotion, CSSWithMultiValues, ComponentStyleConfig, UseClipboardOptions, UseOutsideClickProps, useSize`

  Added: `defineRecipe, defineStyle, For, FormatNumber, FormatByte, LocaleProvider, Show, VisuallyHidden, useMap, useOnClickOutside, useIsClient`

- fcd6f80: Combobox: default variant is no longer base but core
- fcd6f80: Dialog: previous Modal component, and props, is removed and Dialog replace it
- fcd6f80: Accordion: Update syntax and props.

  Changes for component:
  - `AccordionButton` > `AccordionItemTrigger`
  - `AccordionPanel` > `AccordionItemContent`
  - `AccordionIcon` is deprecated and used in all Accordions
  - `leftIcon` > `startElement`
  - `defaultIndex` > `defaultValue`

- fcd6f80: Radio: can no longer be used without RadioGroup, for accessibility reasons.
- fcd6f80: Button Group: variant and size are no longer props of ButtonGroup, these props are passed from children. isAttached is now attached
- fcd6f80: RadioCardGroup and RadioCard:
  - Updated props: `onChange` is now `onValueChange`
  - Deleted props: `name`, `groupLabel` is replaced by `<RadioCardLabel />`
  - `core` replaces the `base` variant

- fcd6f80: Numeric stepper: isDisabled is deprecated use now disabled
- fcd6f80: Tabs: Tab is now TabsTrigger, TabList is now TabsList, TabsPanel and TabPanel are now TabsContent, isFitted is now fitted, colorScheme is now variant
- fcd6f80: TimePicker: isInvalid and isDisabled is deprecated - use invalid and disabled instead
- fcd6f80: Popover component
- fcd6f80: Drawer: mainly component and some sub component has changed including their props

  SimpleDrawer is deprecated
  FullPageDrawer is deprecated and replaced by a prop customVariant="full" in DrawerContent

- fcd6f80: NativeSelect: isDisabled and isInvalid is now disabled and invalid. It is no longer necessary to define true or false.
- fcd6f80: Alert & ExpandableAlert
  - `Alert`: `ClosableAlert` and `StaticAlert` are deprecated. Use component `Alert` and prop `closable` instead
  - `ExpandableAlert`: New colorscheme and styling
  - `Accordion`: Some styling updates
  - variant `warning` is now `important` for Alert and ExpandableAlert
  - `onToggle` is now `onValueChange`
  - `onFocusChange` is added as prop

- fcd6f80: Switch: FormLabel is depricated, use label prop. isDisabled, isChecked and isInvalid is now disabled, checked and invalid.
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

- fcd6f80: CardSelect: the variant are now: core, ghost and floating
- fcd6f80: ChoiceChip: isChecked and isDisabled is now checked and disabled
- fcd6f80: Floating Action button: isDisabled is now disabled
- fcd6f80: AttachedInputs: FlexDirection is deprecated and it is now orientation
  Select: previously InfoSelect now just Select, disabledKeys is deprecated, onChange is now onValueChange,
  placeholder is deprecated use label instead, ItemLabel and ItemDescription are deprecated, two more variants are added:
  rightSideSquare and leftSideSquare to better use Select in AttachedInputs
  PhoneNumberInputs: invalid prop is send for validation, default is false, and errorText is send to give feedback on error
- fcd6f80: TextLink: isExternal prop is now external

### Minor Changes

- fcd6f80: Change lottie package
- fcd6f80: Textarea: New props `label`, `invalid`, `errorText` and `helperText`
- fcd6f80: New alert variants and tokens.
- fcd6f80: remove support for elm
- fcd6f80: ProgressBar: You can now use showValueText to show the percentage done
- fcd6f80: ### Changed
  - Changed the way the theme is switched to work with Chakra 3.
  - Removed the `theme` prop and its value from `SporProvider`. Specifying brand should be sufficient.

- fcd6f80: ### Skeleton Component Updates
  - **Skeleton**: Introduced new props. The `isLoaded` prop has been replaced with `loading`, which is its opposite.
  - **SkeletonCircle**: The `boxSize` prop has been replaced with `size`.

- fcd6f80: New toast chakra 3
- fcd6f80: DatePicker: FormControl is depricated, you may use form
- fcd6f80: Update badge and add new borderradius, xxs
- fcd6f80: Upgrade to pnpm

### Patch Changes

- fcd6f80: ProgressLoader: No big changes
- fcd6f80: Button: fix outline width to align with design
- fcd6f80: Watch mode for packages
- fcd6f80: Update style and code quality in breadcrumbs
- fcd6f80: PhoneNumberInput: Fix styling
- fcd6f80: Field: fix helper text color
- fcd6f80: Simplify styling button
- fcd6f80: **Color tokens**: Update structure for alias and themes
  **scripts**: Add typegen, typegen:watch and typegen:strict as run commands
  **tokens**: Update structure for import to support colors
- fcd6f80: New setup CardSelect.
- fcd6f80: Button: fix tertiary styling
- fcd6f80: Separator: changed separator to use color token to fix darkmode
- fcd6f80: Rename props in alert from `indicator` to `showIndicator`
- fcd6f80: NativeSelect: Fix innvalid and disabled
- fcd6f80: Datepicker: added active state
- fcd6f80: ProgressIndicator: No big changes
- fcd6f80: PressableCard: moved \_active inside \_hover. Defaults to core now
- fcd6f80: Button: no big changes
- fcd6f80: Stepper: update design for active step
- fcd6f80: Checkbox: fix outline stroke for focus state
- fcd6f80: ServiceAlert: Updated styling with correct tokens
- fcd6f80: StaticCard: Changed color values of grey, red, yellow and orange to reflect Figma design.
- fcd6f80: Floating Action Button: fix problems with outline stroke
- fcd6f80: Update button colors
- fcd6f80: Merge main
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
- Updated dependencies [fcd6f80]
  - @vygruppen/spor-design-tokens@4.0.0
  - @vygruppen/spor-icon-react@4.0.0
  - @vygruppen/spor-loader@0.6.0

## 11.3.10

### Patch Changes

- a3f39e5: Update RadioCard to specify input value

## 11.3.9

### Patch Changes

- d05f2af: Fix white text on white background in NativeSelect's options on Windows

## 11.3.8

### Patch Changes

- Updated dependencies [0d3debd]
  - @vygruppen/spor-icon-react@3.14.0

## 11.3.7

### Patch Changes

- d4cfe80: Update PhoneNumberInput name prop

## 11.3.6

### Patch Changes

- 3a3ded3: Service Alert: component does not show any icon if there are more than one warning message

## 11.3.5

### Patch Changes

- 90a025f: Simplify export of FormControl

## 11.3.4

### Patch Changes

- 702300a: Update checkbox export

## 11.3.3

### Patch Changes

- bea336d: Update checkbox export

## 11.3.2

### Patch Changes

- bb11775: Update styling for checkbox

## 11.3.1

### Patch Changes

- 6ac14ad: Fixed bug where externalId on Heading was ignored

## 11.3.0

### Minor Changes

- 000e30a: - Replace npm with pnpm as package manager.
  - Update CI pipelines and Docker to use pnpm.
  - Update Docker to install from frozen lockfile to ensure exact dependency versions.
  - Fix dependency cycle between spor-react-icons and spor-package.
  - Update docs to use pnpm.
  - Install correct npm packages in apps/packages in monorepo.
  - Replace npm-feed installs with direct "workspace:\*" installs for better local development.
  - Replace inline commands for tsup with tsup.config.ts files.

### Patch Changes

- Updated dependencies [000e30a]
  - @vygruppen/spor-design-tokens@3.10.0
  - @vygruppen/spor-icon-react@3.13.0
  - @vygruppen/spor-loader@0.5.0

## 11.2.1

### Patch Changes

- f11e119: Set htmlFor correctly for label in ChoiceButton to link it to input

## 11.2.0

### Minor Changes

- 2453bf1: Added 2.5 to spacing

### Patch Changes

- Updated dependencies [2453bf1]
  - @vygruppen/spor-design-tokens@3.9.0

## 11.1.5

### Patch Changes

- 7c47e93: Fix(TextArea): Overlapping of label and text

## 11.1.4

### Patch Changes

- cd49b43: Set correct position of label for input elements that caused the dance during hydration step

## 11.1.3

### Patch Changes

- edb4b4d: Disable pointer-events on input labels

## 11.1.2

### Patch Changes

- 902cd66: Removed lazy from phone number input

## 11.1.1

### Patch Changes

- c0e50b7: Fixed searchinput so it is more SSR friendly

## 11.1.0

### Minor Changes

- c0a8332: Button: Update props to support margins

## 11.0.5

### Patch Changes

- 793e13f: Changed color of the ServiceAlert varient global-deviation to be the same as a regular service alert

## 11.0.4

### Patch Changes

- a10004c: Added deprecated warning on useMediaQuery

## 11.0.3

### Patch Changes

- 5fe5e88: Add boxProps to ClosaleAlert"

## 11.0.2

### Patch Changes

- 89d1702: Text for multiple notifications

## 11.0.1

### Patch Changes

- e2d26fd: Fix isDisabled for RadioCard and ChoiceChip

## 11.0.0

### Major Changes

- 137bc96: The Button component has been updated to remove SpaceProps from its ButtonProps interface. This change eliminates direct support for spacing-related properties (e.g., margin, padding).
- 70b1a86: Theme container tokens: Update values to mirror breakpoint values

  You will need to update your implementation if you have static values related to the container sizes.

### Minor Changes

- 47dc850: Update styling for dashed divider
- 7c1ab44: CardSelect: adjust css values and component logic to adapt to new design
- 717158c: SearchInput: Added support for width-related props

### Patch Changes

- e9b34da: ExpandableAlert: made some updates in the styling for different states
- f87a8f7: Skeletons: add aria attributes and role

## 10.9.2

### Patch Changes

- 96e8a8a: TravelTag: updated disabled variant colors

## 10.9.1

### Patch Changes

- 0299f59: Fix import bug in file for ServiceAlert

## 10.9.0

### Minor Changes

- 6c3e196: new variant for ServiceAlert

### Patch Changes

- Updated dependencies [6c3e196]
  - @vygruppen/spor-icon-react@3.12.0

## 10.8.2

### Patch Changes

- 96f0dca: Fixed buggy label logic for PhoneNumberInput

## 10.8.1

### Patch Changes

- 9031c6e: Fix input label style bug caused by LastPass extension

## 10.8.0

### Minor Changes

- cd0f5b8: Exports type TranslationObject

## 10.7.0

### Minor Changes

- 13a1c22: ProgressBar: New isActive prop

### Patch Changes

- 4603ee1: Divider: Update styling for dashed variant

## 10.6.2

### Patch Changes

- 297ab85: ServiceAlert: Fix bug with border

## 10.6.1

### Patch Changes

- 22459d4: Added outline color of ExpandableAlert like the design

## 10.6.0

### Minor Changes

- be4754b: PhoneNumberInput: Added the option to display the input as optional

## 10.5.0

### Minor Changes

- 8184ed1: ### New component
  - ServiceAlert added to the bunch
  - Alert: New variant "service"

## 10.4.1

### Patch Changes

- aeefe3f: Changed styling of LineTag deviation icons to be more similar to the design
- 72b88be: adjusted z-index of the TravelTag deviation icon, so that it does not end atop banners and dropdowns e.t.c

## 10.4.0

### Minor Changes

- 5c24b42: Add variants to all form components

  Components: Input, Textarea, PasswordInput, PhoneNumberInput, Textarea, NativeSelect, InfoSelect, Combobox

### Patch Changes

- 80669c3: Switch: Update accessibility

## 10.3.0

### Minor Changes

- d3cd54d: Added input field ariaLabelContext to NummericStepper to improve functionality with screen readers.

## 10.2.0

### Minor Changes

- 0a56c3b: Added variant floating to input component.

### Patch Changes

- da227b9: Modal: Add h1 tag to title

## 10.1.0

### Minor Changes

- d63e3c6: ChoiceChip: Fix isChecked bug

## 10.0.0

### Major Changes

- 1e3a7bd: Major update: Card is removed

  Card is replaced by StaticCard, PressableCard and RadioCard.

- ec68649: Breaking change: Accordion

  The `size` prop is no longer supported, and replaced by responsive sizes (sm on mobile, md on desktop).

  The sizing will happen automatically according to breakpoints.

  `allowMultiple` is also removed as default (Accordion will ignore allowToggle when allowMultiple is allowed).

### Minor Changes

- 35427e9: DatePicker: Fix warnings and accessibility
- 1c030d2: Input: Rearranging the accessibility labels

### Patch Changes

- 94ecba7: ExpandableAlert: Fix warning in console for kebab-case
- 3211116: LineTag: Fix bugs with props
- bb0ded9: NumericStepper: Fix type error in console
- 5935a32: ChoiceChip: Minor bugfix on types

## 9.16.0

### Minor Changes

- f7c43e4: Combobox & ListBox: Add semantics for accessibility

## 9.15.0

### Minor Changes

- 9fb5ab7: Remove Pride design

## 9.14.1

### Patch Changes

- c71b156: Vertical align for infoselect

## 9.14.0

### Minor Changes

- 4481b5a: Add logo file for Cargonet
- 98968e7: FullScreenDrawer: Added back button as default view. Title gets more space on mobile.

## 9.13.3

### Patch Changes

- bec48fc: Add font-family to global CSS file
- e606bf3: RadioCardGroup & RadioCard: Add documentation for props

## 9.13.2

### Patch Changes

- 59c1cc8: RadioCard: Fix accessibility features
- 4aa7c96: Added body prop for FullScreenDrawer and SimpleDrawer for accessability reasons

## 9.13.1

### Patch Changes

- 366d1f9: Adds onChange and fixes bug on RadioCard

## 9.13.0

### Minor Changes

- 5d80df3: Updated packages

### Patch Changes

- Updated dependencies [5d80df3]
  - @vygruppen/spor-design-tokens@3.7.0
  - @vygruppen/spor-icon-react@3.9.0

## 9.12.0

### Minor Changes

- 892067c: Update RadioCard to support accessibility and more styling

## 9.11.4

### Patch Changes

- 99eba82: Clean up colors with mode and px to rem

## 9.11.3

### Patch Changes

- c644d2e: Bump versions

## 9.11.2

### Patch Changes

- 2de6b4d: Remove type declaration

## 9.11.1

### Patch Changes

- 33a6ee0: Update versions and add types for modules

## 9.11.0

### Minor Changes

- 4129826: Added support for Pride colors for VyDigital theme

## 9.10.1

### Patch Changes

- 47c0496: Changed icons used in MediaController component

## 9.10.0

### Minor Changes

- c29f006: Fixed crusial error with RadioCard and updated styling.
- c29f006: Fix values on PressableCard

### Patch Changes

- Updated dependencies [c29f006]
  - @vygruppen/spor-design-tokens@3.6.1

## 9.9.0

### Minor Changes

- 70e5a92: InfoSelect: bugfixes. #1043
- d4f8abf: Added possibility for title with ClosableAlert and StaticAlert. Some minor bugfixes with colors on darkmode.

### Patch Changes

- 0baf753: PressableCard: Make variant optional. Fix background on darkmode.

## 9.8.3

### Patch Changes

- 50a42b2: Fix render of RadioCardGroup and RadioCard
- 72afbd7: Removed static values Table styles

## 9.8.2

### Patch Changes

- 5503c91: Fixes on new Cards
  - Make PressableCard more scalable (removed as)
  - Edit "white" colorScheme on StaticCard to support darkmode

## 9.8.1

### Patch Changes

- 6852a42: Update docs for PressableCard and RadioCard

## 9.8.0

### Minor Changes

- 37c8580: Card is deprecated
  - Update styling for PressableCard
  - Update styling for StaticCard
  - Make Card deprecated, is replaced by the above components

## 9.7.0

### Minor Changes

- a3d2ca4: New component: RadioCard & RadioCardGroup
  - Should be used togehter for optimal functionality

### Patch Changes

- eade049: Remove vertical align from table. Can be added manually if other value is needed.

## 9.6.5

### Patch Changes

- 50935a3: Added dark color variants to static card

## 9.6.4

### Patch Changes

- 457fd2a: Stop Card from disregarding allowed styling related props

## 9.6.3

### Patch Changes

- d998cb8: Improve layout of tables when content overflow and in responsive views

## 9.6.2

### Patch Changes

- f5c9213: Added pressable card, small changes to default color in static card and bumped package version

## 9.6.1

### Patch Changes

- b83b35f: Require minimum versions of spor dependencies

## 9.6.0

### Minor Changes

- 074a3d3: Added pressable card, and small changes to default color in static card

### Patch Changes

- 0def6ed: remove pressable card

## 9.5.0

### Minor Changes

- 03f9162: ## New component update

  New component for Pagination has been added.

### Patch Changes

- 4a4f271: Added missing floating background color and floating border to datepicker.

## 9.4.1

### Patch Changes

- 043fc98: All text tokens are now using rem instead of px
- Updated dependencies [7c6c056]
- Updated dependencies [e9dfee0]
  - @vygruppen/spor-design-tokens@3.5.4

## 9.4.0

### Minor Changes

- 8a0e47b: Added static card
- 18ffc37: FullScreenDrawer: New component for lots of inline information

### Patch Changes

- cb05030: ComboBox: Fix a bug where left icons didn't work as expected.

## 9.3.0

### Minor Changes

- d660370: CardSelect: Add fontWeight prop

### Patch Changes

- 7838d12: Removed baseBackground from base variant on most of the components.
- 162650e: CardSelect: Improve JSDoc
- Updated dependencies [df1ae12]
  - @vygruppen/spor-design-tokens@3.5.3

## 9.2.1

### Patch Changes

- c82f7eb: Set the text color of card selects"
- Updated dependencies [c82f7eb]
  - @vygruppen/spor-design-tokens@3.5.2

## 9.2.0

### Minor Changes

- 8568d79: CardSelect: Add support for not having a visual label, by passing in aria-label instead of label prop

### Patch Changes

- 84b4bbf: Change the way cards and card selects are rendered
- Updated dependencies [84b4bbf]
  - @vygruppen/spor-design-tokens@3.5.1

## 9.1.0

### Minor Changes

- 6fe2534: Add support for Brand.CargoNet

### Patch Changes

- Updated dependencies [6fe2534]
  - @vygruppen/spor-design-tokens@3.5.0

## 9.0.3

### Patch Changes

- 51ff0e7: Card: Fix wrong colors on white card outlines in dark mode

## 9.0.2

### Patch Changes

- 6bd954e: Use CSS variable to avoid possible nullpointer"

## 9.0.1

### Patch Changes

- ce90ed5: Use the newest version of our design tokens
- Updated dependencies [d2cc084]
  - @vygruppen/spor-design-tokens@3.4.0

## 9.0.0

### Major Changes

- e4945e6: ### Major Changes

  There was a need to change some sizing props to be consistent through the designsystem.

  Sizes that used to be "sm, md, lg, xl" are now "xs, sm, md, lg".

  To migrate, change size
  - "sm" to "xs",
  - "md" to "sm",
  - "lg" to "md",
  - and "xl" to "lg".

  Affected components are:
  - ChoiceChip
  - Tabs

- f5194ff: Tabs: The `colorScheme` prop is removed. The `variant` prop is now either `base` or `accent`. To migrate, remove the `colorScheme` prop, and set the `variant` prop to either `base` (the default) or `accent`.

  Switch: The `variant` prop is removed. To migrate, remove the `variant` prop.

## 8.3.0

### Minor Changes

- f984752: Expandable: Add defaultOpen, isOpen and onChange props, and remove undocumented defaultIndex and index props.

  This might be breaking if you were using these props, so make sure to double check while updating.

## 8.2.1

### Patch Changes

- 6c2a831: Fixes bug where Button component did not have a default type.
- f259d1d: Checkbox: Facelift and dark mode support
  Radio: Facelift and dark mode support

## 8.2.0

### Minor Changes

- f96483c: ListBox: Fix a focus bug

### Patch Changes

- 5c87f0c: ListBox: Fix focus styles for listbox
- 7011328: TextLink: Updated colors for primary and secondary variants to align with Figma

## 8.1.0

### Minor Changes

- 3c599d7: Combobox: Add inputRef prop

### Patch Changes

- c084847: ExpandableAlerts: added new hover and active styling for this component

## 8.0.1

### Patch Changes

- 0488e4a: Tooltip, Nudge: Fix some bugs

## 8.0.0

### Major Changes

- 28af053: background.utils: updated active background for ghost

  Accordion: The variation prop has been updated. It now accepts three values: ghost, base, and floating.
  old list is now ghost,
  old outline is now base,
  old card is now floating.
  bug fixes

- e97614b: utils:
  added (accent og brand) to background, border,
  added text

  choiceChip:
  - We have renamed the variant prop to chipType. This prop now accepts three values: choice, icon, and filter.
    Please update your components to use chipType instead of variant.
  - We have introduced a new variant prop. This prop accepts three values: base, accent, and floating.
    You can use this prop to change the appearance of the ChoiceChip.
  - We have added a new disabled prop. You can use this prop to disable the ChoiceChip. When disabled is true, the ChoiceChip will be grayed out and won't respond to user interactions.
    Please update your components to use these new props and options. If you have any questions or run into any issues, feel free to reach out to us.

- fdd37ac: Tooltip: Change how the API works, so that it's more aligned with Nudges.

  To migrate, you need to put the content of the tooltip in the `content` prop. The `triggerElement` prop is now renamed to `children`, so you can wrap whatever should trigger your tooltip in the `Tooltip` component:

  ```tsx
  <Tooltip content="This is my tooltip">
    <IconButton
      icon={<QuestionMark24FillIcon />}
      variant="secondary"
      aria-label="What's this?"
    />
  </Tooltip>
  ```

- a31e788: Popover, PopoverWizard:

  The Popover component is now known as Nudge.
  The PopoverWizard component is now known as WizardNudge.

  The APIs have changed dramatically. Migrating shouldn't be too terrible though. Please refer to the new docs for the new ways to use it.

### Patch Changes

- 037412f: Accordion: bugfix, forgot to change to the new names

## 7.2.2

### Patch Changes

- a36e39c: Lower the zIndex of form error messages

## 7.2.1

### Patch Changes

- a3159e5: Stepper: Change input to onBackButtonClick

## 7.2.0

### Minor Changes

- 672d254: Heading: New prop "autoId" lets you autogenerate an ID based on the content
  slugify: New export that lets you slugify a string

## 7.1.1

### Patch Changes

- 10fbe0c: fix issue where icons are not vertically aligned in button component

## 7.1.0

### Minor Changes

- cd07ee5: Stepper: Redesign and re-implement the Stepper component.

  This change also introduces a new prop – onBackButtonClick – which is called whenever the back button is clicked on smaller screen. It receives a boolean argument outlining whether or not the current step is the first one or not. If you don't pass this prop, the back button will be hidden on the first step.

## 7.0.1

### Patch Changes

- 1e960e1: Button, FAB: Tweak disabled state
- a7590c8: ProgressIndicator: Change colors of inactive dots
- 0ccf0c5: Stepper: Change the breakpoint for when the stepper changes from one design to another

## 7.0.0

### Major Changes

- 6e1c175: New focus styles!

  This release simplifies our focus styles a bunch, making it easier to use our components with your keyboard or other assistive technologies.

  The change isn't breaking per-se, but it's a pretty big visual change, so you might want to look through your application before you upgrade.

### Patch Changes

- 78b1cd0: Button: Make the text centered when the width is full

## 6.2.3

### Patch Changes

- b3b8e17: Added missing semicolon to font-faces

## 6.2.2

### Patch Changes

- d14a70f: Button: Fix bug with broken buttons when there were links

## 6.2.1

### Patch Changes

- e97dddd: Card, NumericStepper: Fix a bug with the focus styles that showed up when it shouldn't have.

  DatePicker, DateRangePicker: Fix a bug where you wouldn't automatically jump to the next field once a field was filled out

## 6.2.0

### Minor Changes

- 51b98a9: LineTag, TravelTag, LineIcon: Add new variant="custom" option.

  This new variant lets you specify custom foreground and background colors, as well as an icon variant.

- 5c729e5: Button: The Button component is all new and shiny – and with no breaking changes at all. However, since the implementation is completely different, you might want to double check that everything looks as it should.

  A new feature is that the right icon is now always right aligned, which makes this component much more versatile than before. The variant="control" is now deprecated as well.

## 6.1.0

### Minor Changes

- 81e1ae6: cardselect: removed some code by mistake, adding it back in

## 6.0.0

### Major Changes

- d8be7e4: CardSelect: _Breaking change_: We have changed some variant prop names, so it's aligned with the rest of the design system.
  To migrate,. old "outline" has become "base" and old "card" is now "floating".

## 5.5.0

### Minor Changes

- 9be3b2c: cardSelect: darkmode quick fix for background color

### Patch Changes

- 762592e: Breadcrumb: Fixed a darkmode bug where the arrow icons between crumbs were always black

## 5.4.0

### Minor Changes

- 3781bb2: CardSelect: added dark mode update and new prop for background also changed outline to base and card to float in variants

## 5.3.0

### Minor Changes

- 2559f03: ProgressIndicator: Brand new component for showing progress across multiple steps
- fc1b71d: DateRangePicker: Make full date range type nullable in onChange

### Patch Changes

- e0703c8: InfoSelect: Fixes colors slightly to adhere to intended design
  SporProvider: Added brand-prop to select brand theme customizations
- a5b9922: ProgressIndicator: Remove ProgressDot import, as it wasn't meant for public exposure.
- 9d31d59: general: Fix a bug with brand styles overriding all colors

## 5.2.0

### Minor Changes

- 54c05a9: DatePicker, DateRangePicker, TimePicker: Add null as an onChange value

### Patch Changes

- 18fb096: NumericStepper: Fixed the Icon-color for NumericStepper on dark mode

## 5.1.1

### Patch Changes

- 9b62a230: Change color of listbox from mint to green

## 5.1.0

### Minor Changes

- a16a9972: Expose new methods and components from Chakra:
  - defineStyleConfig
  - Collapse
  - useSize
  - ComponentStyleConfig (type)
  - CSSWithMultiValues (type)

### Patch Changes

- f3394fb3: DatePicker: Fix bug where field went from uncontrolled to controleld
- 1a6eb2f8: TimePicker: Allow for null values (so the time can be reset)
- 6043ebfb: Button, IconButton: Fix a bug that broke loading states

## 5.0.0

### Major Changes

- 24963270: Breaking: Rename <Button variant="additional" /> to <Button variant="tertiary" />

  Due to a… minor screwup on ~our~ @selbekk's side, we deprecated the wrong name earlier on.

  To mitigate my screwup, please search through your code base for "additional", and replace it with "tertiary". It should be a simple enough upgrade. Make sure to do this with all Button and IconButton components.

  Sorry. - @selbekk.

### Patch Changes

- 799d47bb: Button: bugfix changed primary button color to pine

## 4.1.1

### Patch Changes

- 85264001: DatePicker, DateRangePicker: Upgrade dependencies

## 4.1.0

### Minor Changes

- 84ba515b: Card: Add a new colorScheme – "red". This is great for showing erronous stuff.
- b411b6b0: PhoneNumberInput: Add label prop

### Patch Changes

- 77e31ebc: Button: Fix a bug where certain variants got the wrong colors in dark mode
- d5ad66c1: Format all code and content with Prettier
- d3ae50b2: spinner: added darkmode for Darkspinner
- fc6371c1: Stepper: added dark mode
- Updated dependencies [4ac80a10]
- Updated dependencies [d5ad66c1]
- Updated dependencies [9cf88825]
- Updated dependencies [cec9b038]
  - @vygruppen/spor-icon-react@3.4.0
  - @vygruppen/spor-design-tokens@3.3.0

## 4.0.3

### Patch Changes

- 1cd9939e: TimePicker: Make defaultValue=null a valid value
- 8b4ab3ac: spinner: added darkmode for Darkspinner

## 4.0.2

### Patch Changes

- 0f59ee68: InfoSelect: Added dark mode
- 573f649a: Input, PasswordInput, SearchInput, InfoSelect, NativeSelect: Tweak disabled state styling.
- d9c2de51: docs: update links
- 0cc70e7e: Fix some issues with the styling of lists"

## 4.0.1

### Patch Changes

- 0450ca0a: DatePicker, DateRangePicker: Fix visual regressions

## 4.0.0

### Major Changes

- 8d9d381c: This major version removes a bunch of deprecated properties, and revamps our Datepicker component.

  To migrate, please follow the following instructions:

  DatePicker, DateRangePicker: `variant="simple"` and `variant="with-trigger"` has been removed (without a deprecation warning – sorry! 🙈). In their place, you'll find "base", "floating" and "ghost".

  Button: The deprecated `variant="tertiary" is removed. To migrate, use `variant="secondary"` instead.

  TextLink: The deprecated `variant="tertiary" is removed. To migrate, use `variant="secondary"` instead.

  FloatingActionButton: The deprecated variants "green", "light" and "dark" are deprecated. To migrate, use "accent" for all three versions.

  Tabs: The deprecated color schemes "dark", "light", "green" and "grey" are all removed. For "dark" and "green", please use "accent". For "light" and "grey", please use "default"

### Minor Changes

- 8d9d381c: Add new Portal component

### Patch Changes

- 7b828801: Drawer: added dark mode support
- 342931bc: Popover: Add dark mode support

## 3.8.1

### Patch Changes

- c1e025e0: Card: add support for clickable labels, and .is-clickable override

## 3.8.0

### Minor Changes

- d709b8b0: NumericStepper: Add two new props – `stepSize` (which sets the number to increment at a time) and `showZero` ( which decides whether you should show the digit 0 when the count is 0)

### Patch Changes

- bd1d64b1: close-button: added dark mode
- c999ff24: DatePicker: add new variations, dark mode and deprecated some old designs
- 8c44575c: General: Downgrade framer-motion because of race condition bug
- edb3b106: Modal: Add Dark Mode support

## 3.7.7

### Patch Changes

- 2ffdd3b7: Tabs: changed from default to base
- d12c315d: travelTag: add support for dark mode
- b6884fa6: Tabs: Update variants and design for tabs
- fb6605c6: Card: Add dark mode support
- 4c078f92: Design tokens: Change the color for lokalbuss
  InfoTag: Add dark mode support
- eaf12b4b: Link: Add dark mode support
- e103af4b: Button: Make buttons break on several lines if there isn't space
- bc846dd5: Fab:Add dark mode support
- Updated dependencies [4c078f92]
  - @vygruppen/spor-design-tokens@3.2.1

## 3.7.6

### Patch Changes

- 9e78f2f0: BreadcrumbLink: Fix a bug where the current page got a different amount of padding than other breadcrumbs

## 3.7.5

### Patch Changes

- fde28bf1: Input: Changed active-color to mint for light mode
- 6778a4cf: Breadcrumb: Fix focus
- e9fdce39: Fix bug where you couldn't use FAB as a link

## 3.7.4

### Patch Changes

- 637d713b: Accordion, ExpandableItem: Set the correct minimum height
- 75971916: Dark mode support for Accordion
- 6854e54a: Updated buttons to support dark mode with some minor touch ups to the current styles.
  Variant `tertiary`-buttons are now deprecated as we are updating our visual structure
  with a more minimalistic selection; please use `secondary` instead.
- 1a88ad5a: Tweaked ChoiceChip colors, and added dark mode
- e48e91d5: Breadcrumb: Add dark mode support
- 5012de56: FloatingActionButton: Make the isTextVisible prop work as expected

## 3.7.3

### Patch Changes

- 05f55861: Updated styles for TextLink, and added dark mode support.
  Variant `tertiary` is now deprecated as we are updating our visual structure
  with a more minimalistic selection; please use `secondary` instead.
- 6cef81ca: Add font family to list and accordion button

## 3.7.2

### Patch Changes

- 0e5ef35c: Adjust active color on Ghost-btn and add dark mode to Floating-btn
- bd1c6655: Added missing colors for Input in darkmode
- Updated dependencies [88d6fc75]
  - @vygruppen/spor-icon-react@3.3.0

## 3.7.1

### Patch Changes

- eb87e2ee: Global color supports both light and dark ColorMode
- 9358f2a3: Add fallback for fonts"

## 3.7.0

### Minor Changes

- 3b6597ae: Add new components – UnorderedList, OrderedList and ListItem

### Patch Changes

- 6d1b0a5e: Datepicker, Timepicker: Use regular font for numbers"

## 3.6.1

### Patch Changes

- 6fc147dc: Breadcrumb: Ensure the breadcrumbs scale correctly

## 3.6.0

### Minor Changes

- 8d2cf4d3: Divider: Implement size and variant props

### Patch Changes

- 1d30e122: Icons: Re-add viewBox prop to all icons, making them scalable
  ExpandableAlert: Ensure the text size is equal across title and content
- Updated dependencies [1d30e122]
  - @vygruppen/spor-icon-react@3.2.3

## 3.5.2

### Patch Changes

- cfa3ebb1: ExpandableAlert: Fix double padding bug
  Other:
  - Set the document-level line height to a valid value
  - Fix a bug with icon generation

- Updated dependencies [cfa3ebb1]
  - @vygruppen/spor-icon-react@3.2.2

## 3.5.1

### Patch Changes

- 6ca2f865: Update internal dependencies"
- 01f4a68c: FloatingActionButton: Enable server rendering
- Updated dependencies [6ca2f865]
  - @vygruppen/spor-icon-react@3.2.1
  - @vygruppen/spor-loader@0.3.2

## 3.5.0

### Minor Changes

- e05d6093: New components: Breadcrumb, BreadcrumbItem and BreadcrumbLink

## 3.4.4

### Patch Changes

- 548d9b9f: Input: Make hover-effect work as expected over icons

## 3.4.3

### Patch Changes

- 6a74c8ab: Change when we use desktop font sizes

## 3.4.2

### Patch Changes

- f5fb6ae6: Card: Improve the way card outlines are generated
- 5b33fdc5: Card: Correct the colors of white cards

## 3.4.1

### Patch Changes

- 83976e0a: Card: Fix a bug with clickable cards that had to have the display property set to not break
- 4787d9e9: Hotfix breakpoints

## 3.4.0

### Minor Changes

- 349fe0a5: Implement new breakpoint structure

  This change introduces a new breakpoint between sm and md, and changes the breakpoint values slightly.

  When upgrading, please make sure to check your responsive layouts.

### Patch Changes

- b18e847b: Card: Update design for non-interactive cards
- Updated dependencies [349fe0a5]
  - @vygruppen/spor-design-tokens@3.2.0

## 3.3.4

### Patch Changes

- afebaf34: Override minimum left padding in ComboBox and InfoSelect popovers
- 309d4e18: Change type of calendar trigger button to "button"
- 2c7f2004: IconButton: Add missing floating variant
- Updated dependencies [9f84f18f]
  - @vygruppen/spor-icon-react@3.2.0

## 3.3.3

### Patch Changes

- 3a95bedd: Accordion: Make the text size responsive

## 3.3.2

### Patch Changes

- 1209e991: Add workaround for click throughs on mobile devices in CalendarCell and ListBox

## 3.3.1

### Patch Changes

- 07066ecb: Make font size in DateTime dynamic.
- 160c0566: Improve accessibility for DatePicker

## 3.3.0

### Minor Changes

- 81c256bc: Accordion: Add new prop "spacing" for adding spacing between items.
  Accordion: Do some design tweaks

## 3.2.0

### Minor Changes

- 37b40a9b: Adds withInput prop to numericStepper

## 3.1.2

### Patch Changes

- a19a1e80: Heading: Fix a bug with variants

## 3.1.1

### Patch Changes

- ffaf999e: Add the possibility to not use overlay in PopOver.
- fc9d0b88: Fix paddings and text color in DatePicker and TimePicker
- 81aed3c7: Fix Expandable title
- dec74c7d: Update react-aria
- 615e1a46: Propagate Box props through ExpandableAlert

## 3.1.0

### Minor Changes

- a522876f: Adds floating label variant on TextArea

### Patch Changes

- 003cefc9: Combobox: Fix some behavioral issues with opening and closing
- 0a6ddedb: SkeletonText: export props directly from Chakra

## 3.0.4

### Patch Changes

- 6cbe41ca: Combobox: Remove popover backdrop
- 3d852b87: Datepicker: Add ref support

## 3.0.3

### Patch Changes

- 7e9b8990: DatePicker, TimePicker: Use cursor: text; everywhere inside of the date input field
- 7e9b8990: Combobox: Make padding-right apply to the loading indicator as well

## 3.0.2

### Patch Changes

- ed4dc214: NumericStepper: Make label work as "add one" button if the value is zero
- 0e951ddf: Input: Display text cursor for form labels inside of inputs.

## 3.0.1

### Patch Changes

- 828e4f38: Fix a typing issue with Heading

## 3.0.0

### Major Changes

- d0f0c5ff: Remove deprecated components SelectItem, SelectItemLabel and SelectItemDescription.

  To migrate, use Item, ItemLabel and ItemDescription, respectively.

- 6c1f3d08: Heading: Make `as` prop required

  This is a breaking change. Previously, this defaulted to "h2". Go through all usages and add `as="h1"` or whatever is correct for your context.

### Patch Changes

- 08b926e3: DatePicker: Make it possible to override width of datepicker

## 2.5.3

### Patch Changes

- 2481b7f5: Use correct cursor for listbox items

## 2.5.2

### Patch Changes

- a884fea5: Combobox: Make the width of the attached listbox never outgrow its input field

## 2.5.1

### Patch Changes

- 28a772f4: Datepicker, Timepicker: Changed color to meet contrast minimum requriement
- f49fa9d2: TimePicker: Fixes typing bug in onChange prop
- 643afb0d: Combobox: Fix glitchy loading state

## 2.5.0

### Minor Changes

- 042dba35: Make accordions and cards default to the sm size

### Patch Changes

- f9d6bd34: Combobox: Fix a bug where menuTrigger="focus" wouldn't work
- 76914a15: Remove non-working Autosuggest component

## 2.4.3

### Patch Changes

- 5640417f: Autosuggest: Fix a bug where the onSelectionChanged was called with no item on nested lists

## 2.4.2

### Patch Changes

- a5f843bc: Autosuggest: Return the entire item selected, not just the list

## 2.4.1

### Patch Changes

- 3dfeccd7: Add some spacing and styling props to both Combobox and Autosuggest

## 2.4.0

### Minor Changes

- 7d5fc2e8: Add Combobox and Autosuggest components

### Patch Changes

- 062a4e70: Change the placement of the FormErrorMessage relative to the input fields they address.

## 2.3.4

### Patch Changes

- 517c5aad: Fix an issue with the onChange handler for NumericStepper and PhoneNumberInput

## 2.3.3

### Patch Changes

- 8f76c59f: Implement all of i18n locally instead of using an external library.

  This also adds support for nested hierarchies of keys, as well as fetching the current language through the useTranslation hook

## 2.3.2

### Patch Changes

- 785671da: NumericStepper: Hide the input field / numeric value if the value is zero (0)

## 2.3.1

### Patch Changes

- bab5015d: Rename Counter to NumericStepper before anyone gets to use it

## 2.3.0

### Minor Changes

- 7687d9a3: Add new component - Counter

### Patch Changes

- f5f641e5: Add support for dark mode for Date Picker
- 00730969: Fix a bug where the content of tabs would break onto two lines"

## 2.2.1

### Patch Changes

- 84f2911d: Improve the phone number input by only allowing digits, spaces and hyphens

## 2.2.0

### Minor Changes

- 5bd65c9e: Export some new transition components from Chakra

  This change adds the following components:
  - Fade
  - ScaleFade
  - Slide
  - SldeFade
  - Collapse

### Patch Changes

- Updated dependencies [fb1b899e]
- Updated dependencies [a520757b]
  - @vygruppen/spor-icon-react@3.1.0
  - @vygruppen/spor-design-tokens@3.1.1

## 2.1.2

### Patch Changes

- e405193d: Address some feedback from real life usage

## 2.1.1

### Patch Changes

- 0559a3f9: Fix broken dependency

## 2.1.0

### Minor Changes

- 29ace9be: Add new components – PhoneNumberInput and AttachedInputs

### Patch Changes

- 08cf2ccc: Set the correct text size on all inputs and selects
- Updated dependencies [f48edb9f]
  - @vygruppen/spor-icon-react@3.0.0

## 2.0.1

### Patch Changes

- 6b3cdd17: Add `startName` and `endName` props to `DateRangePicker` component

## 2.0.0

### Major Changes

- cdd8e1a3: Welcome to v2 of Spor!

  Spor 2.0.0 introduces a few breaking changes, but none that should take you more than a few minutes to deal with.

  The biggest change in this release, is the removal of most sub-packages. Previously, we had a package per type of component, like spor-button-react and spor-i18n-react. Now, there is only `spor-react`. Well, almost – The icons still live in `spor-icon-react`. If you've imported all your code from `spor-react`, there shouldn't be any problems.

  The design tokens were previously also exported from `spor-react` - they should now be imported from `spor-design-tokens` directly instead.

  Some deprecated components and props have also been removed or replaced:
  - `Link` is replaced by `TextLink`
  - `Select` is replaced by `NativeSelect`
  - `Spinner` is replaced by `ColorSpinner`
  - The `variant` prop is removed from `Stack`
  - The `direction` prop is replaced by `flexDirection` on `Stack`
  - The `green` and `blue` colorScheme props for `Badge` is replaced by `light-green` and `light-blue`, respectively
  - The `size` prop is removed from `Badge` (it's now automatic)
  - The `textStyle` prop is replaced by `variant` on both `Heading` and `Text`

  If you have any questions for this migration, or if you find any bugs, please let us know through GitHub issues or Slack.

## 1.3.4

### Patch Changes

- 7daa5891: Update URL for documentation website
- Updated dependencies [11acb8ec]
- Updated dependencies [7daa5891]
  - @vygruppen/spor-linjetag-react@1.0.4
  - @vygruppen/spor-media-controller-react@0.1.4
  - @vygruppen/spor-datepicker-react@1.2.5
  - @vygruppen/spor-button-react@1.1.2
  - @vygruppen/spor-input-react@1.3.5
  - @vygruppen/spor-icon-react@2.0.3
  - @vygruppen/spor-tab-react@1.0.2

## 1.3.3

### Patch Changes

- e7228767: Upgrade React Aria
- Updated dependencies [e7228767]
  - @vygruppen/spor-datepicker-react@1.2.1
  - @vygruppen/spor-input-react@1.3.4
  - @vygruppen/spor-loader-react@1.1.1

## 1.3.2

### Patch Changes

- deb3934d: Changes in the datepicker and input packages
- Updated dependencies [12202232]
- Updated dependencies [1d2de067]
- Updated dependencies [12202232]
- Updated dependencies [12202232]
- Updated dependencies [f6fec340]
- Updated dependencies [78b7dd54]
  - @vygruppen/spor-datepicker-react@1.2.0
  - @vygruppen/spor-typography-react@1.1.2
  - @vygruppen/spor-input-react@1.3.3

## 1.3.1

### Patch Changes

- 0c360f40: Bump

## 1.3.0

### Minor Changes

- 22f1772e: New hook: useToast!

### Patch Changes

- Updated dependencies [22f1772e]
  - @vygruppen/spor-toast-react@0.1.0
  - @vygruppen/spor-theme-react@1.0.9

## 1.2.0

### Minor Changes

- 1b0d28d6: Add new alert component

### Patch Changes

- Updated dependencies [9a26a7c5]
- Updated dependencies [1b0d28d6]
  - @vygruppen/spor-icon-react@1.2.0
  - @vygruppen/spor-alert-react@0.1.0
  - @vygruppen/spor-theme-react@1.0.8

## 1.1.0

### Minor Changes

- 43acbc1d: Add new package media-controller-react

### Patch Changes

- 6fd2530c: Add new package spor-util-react
- Updated dependencies [43acbc1d]
- Updated dependencies [6fd2530c]
  - @vygruppen/spor-media-controller-react@0.1.0
  - @vygruppen/spor-theme-react@1.0.3
  - @vygruppen/spor-util-react@0.1.0

## 1.0.0

### Major Changes

- e6158c62: Velkommen til den første stabile major-versjonen av Vy sitt komponentbibliotek for React - `@vygruppen/spor-react`.

  Det er kun én breaking change i denne releasen - at vi nå krever en avhengighet på React 18.2 eller høyere.

  Du kan også fjerne avhengighetene til `@chakra-ui/react`, `@emotion/*` og `framer-motion`, med mindre du bruker dem direkte.

### Patch Changes

- Updated dependencies [7e8052a8]
- Updated dependencies [e6158c62]
  - @vygruppen/spor-typography-react@1.0.0
  - @vygruppen/spor-accordion-react@1.0.0
  - @vygruppen/spor-button-react@1.0.0
  - @vygruppen/spor-card-react@1.0.0
  - @vygruppen/spor-datepicker-react@1.0.0
  - @vygruppen/spor-i18n-react@1.0.0
  - @vygruppen/spor-icon-react@1.0.0
  - @vygruppen/spor-image-react@1.0.0
  - @vygruppen/spor-input-react@1.0.0
  - @vygruppen/spor-layout-react@1.0.0
  - @vygruppen/spor-linjetag-react@1.0.0
  - @vygruppen/spor-link-react@1.0.0
  - @vygruppen/spor-loader-react@1.0.0
  - @vygruppen/spor-logo-react@1.0.0
  - @vygruppen/spor-modal-react@1.0.0
  - @vygruppen/spor-popover-react@1.0.0
  - @vygruppen/spor-provider-react@1.0.0
  - @vygruppen/spor-stepper-react@1.0.0
  - @vygruppen/spor-tab-react@1.0.0
  - @vygruppen/spor-table-react@1.0.0
  - @vygruppen/spor-theme-react@1.0.0

## 0.14.6

### Patch Changes

- Updated dependencies [09448ca8]
  - @vygruppen/spor-button-react@0.2.11
  - @vygruppen/spor-datepicker-react@0.1.9
  - @vygruppen/spor-popover-react@0.1.19
  - @vygruppen/spor-stepper-react@0.1.19

## 0.14.5

### Patch Changes

- Updated dependencies [9731b589]
  - @vygruppen/spor-design-tokens@3.0.2
  - @vygruppen/spor-theme-react@0.6.7
  - @vygruppen/spor-typography-react@0.4.9
  - @vygruppen/spor-datepicker-react@0.1.8

## 0.14.4

### Patch Changes

- Updated dependencies [1b58e2ff]
  - @vygruppen/spor-design-tokens@3.0.1
  - @vygruppen/spor-theme-react@0.6.6
  - @vygruppen/spor-typography-react@0.4.8
  - @vygruppen/spor-datepicker-react@0.1.7

## 0.14.3

### Patch Changes

- Updated dependencies [d2c64617]
  - @vygruppen/spor-design-tokens@3.0.0
  - @vygruppen/spor-datepicker-react@0.1.6
  - @vygruppen/spor-icon-react@0.6.4
  - @vygruppen/spor-layout-react@0.3.3
  - @vygruppen/spor-loader-react@0.2.4
  - @vygruppen/spor-modal-react@0.1.4
  - @vygruppen/spor-popover-react@0.1.18
  - @vygruppen/spor-provider-react@0.0.9
  - @vygruppen/spor-table-react@0.0.7
  - @vygruppen/spor-theme-react@0.6.5
  - @vygruppen/spor-typography-react@0.4.7
  - @vygruppen/spor-input-react@0.5.5
  - @vygruppen/spor-linjetag-react@0.1.1
  - @vygruppen/spor-link-react@0.1.13
  - @vygruppen/spor-stepper-react@0.1.18
  - @vygruppen/spor-card-react@0.3.2
  - @vygruppen/spor-button-react@0.2.10

## 0.14.2

### Patch Changes

- Updated dependencies [2ec31319]
  - @vygruppen/spor-theme-react@0.6.4

## 0.14.1

### Patch Changes

- Updated dependencies [12383632]
  - @vygruppen/spor-theme-react@0.6.3

## 0.14.0

### Minor Changes

- 6c05d5ac: Add new package - spor-linjetag-react

### Patch Changes

- Updated dependencies [6c05d5ac]
- Updated dependencies [13e5bd03]
- Updated dependencies [e8aaeb07]
  - @vygruppen/spor-linjetag-react@0.1.0
  - @vygruppen/spor-theme-react@0.6.2
  - @vygruppen/spor-icon-react@0.6.3
  - @vygruppen/spor-datepicker-react@0.1.5
  - @vygruppen/spor-input-react@0.5.4
  - @vygruppen/spor-link-react@0.1.12
  - @vygruppen/spor-popover-react@0.1.17
  - @vygruppen/spor-stepper-react@0.1.17

## 0.13.24

### Patch Changes

- Updated dependencies [77bf8c23]
  - @vygruppen/spor-datepicker-react@0.1.4

## 0.13.23

### Patch Changes

- Updated dependencies [8f6053e0]
- Updated dependencies [0a128d66]
  - @vygruppen/spor-theme-react@0.6.1
  - @vygruppen/spor-loader-react@0.2.3
  - @vygruppen/spor-button-react@0.2.9
  - @vygruppen/spor-datepicker-react@0.1.3
  - @vygruppen/spor-popover-react@0.1.16
  - @vygruppen/spor-stepper-react@0.1.16

## 0.13.22

### Patch Changes

- Updated dependencies [80e771e5]
- Updated dependencies [ae157f1b]
- Updated dependencies [8a170ece]
  - @vygruppen/spor-design-tokens@2.5.0
  - @vygruppen/spor-theme-react@0.6.0
  - @vygruppen/spor-modal-react@0.1.3
  - @vygruppen/spor-typography-react@0.4.6
  - @vygruppen/spor-provider-react@0.0.8
  - @vygruppen/spor-datepicker-react@0.1.2

## 0.13.21

### Patch Changes

- 4337f0f4: Make library more tree-shakeable than before
- Updated dependencies [4337f0f4]
  - @vygruppen/spor-accordion-react@0.1.4
  - @vygruppen/spor-button-react@0.2.8
  - @vygruppen/spor-card-react@0.3.1
  - @vygruppen/spor-datepicker-react@0.1.1
  - @vygruppen/spor-design-tokens@2.4.4
  - @vygruppen/spor-i18n-react@0.0.6
  - @vygruppen/spor-icon-react@0.6.2
  - @vygruppen/spor-image-react@0.1.2
  - @vygruppen/spor-input-react@0.5.3
  - @vygruppen/spor-layout-react@0.3.2
  - @vygruppen/spor-link-react@0.1.11
  - @vygruppen/spor-loader-react@0.2.2
  - @vygruppen/spor-logo-react@0.1.4
  - @vygruppen/spor-modal-react@0.1.2
  - @vygruppen/spor-popover-react@0.1.15
  - @vygruppen/spor-provider-react@0.0.7
  - @vygruppen/spor-stepper-react@0.1.15
  - @vygruppen/spor-tab-react@0.1.3
  - @vygruppen/spor-table-react@0.0.6
  - @vygruppen/spor-theme-react@0.5.6
  - @vygruppen/spor-typography-react@0.4.5

## 0.13.20

### Patch Changes

- Updated dependencies [93725fa]
  - @vygruppen/spor-theme-react@0.5.5

## 0.13.19

### Patch Changes

- Updated dependencies [20e7e2e]
  - @vygruppen/spor-theme-react@0.5.4

## 0.13.18

### Patch Changes

- Updated dependencies [0f7bdb7]
  - @vygruppen/spor-datepicker-react@0.1.0

## 0.13.17

### Patch Changes

- Updated dependencies [d2b9f7e]
  - @vygruppen/spor-icon-react@0.6.1
  - @vygruppen/spor-provider-react@0.0.6
  - @vygruppen/spor-input-react@0.5.2
  - @vygruppen/spor-link-react@0.1.10
  - @vygruppen/spor-popover-react@0.1.14
  - @vygruppen/spor-stepper-react@0.1.14

## 0.13.16

### Patch Changes

- Updated dependencies [2514283]
  - @vygruppen/spor-accordion-react@0.1.3

## 0.13.15

### Patch Changes

- Updated dependencies [a3c38ac]
  - @vygruppen/spor-accordion-react@0.1.2
  - @vygruppen/spor-theme-react@0.5.3

## 0.13.14

### Patch Changes

- Updated dependencies [cdf4c2d]
  - @vygruppen/spor-design-tokens@2.4.3
  - @vygruppen/spor-theme-react@0.5.2
  - @vygruppen/spor-typography-react@0.4.4

## 0.13.13

### Patch Changes

- Updated dependencies [f52e583]
  - @vygruppen/spor-design-tokens@2.4.2
  - @vygruppen/spor-theme-react@0.5.1
  - @vygruppen/spor-typography-react@0.4.3
  - @vygruppen/spor-loader-react@0.2.1
  - @vygruppen/spor-button-react@0.2.7
  - @vygruppen/spor-popover-react@0.1.13
  - @vygruppen/spor-stepper-react@0.1.13

## 0.13.12

### Patch Changes

- Updated dependencies [f4943ef]
  - @vygruppen/spor-accordion-react@0.1.1

## 0.13.11

### Patch Changes

- Updated dependencies [d263565]
  - @vygruppen/spor-button-react@0.2.6
  - @vygruppen/spor-popover-react@0.1.12
  - @vygruppen/spor-stepper-react@0.1.12

## 0.13.10

### Patch Changes

- Updated dependencies [4c4efad]
- Updated dependencies [305c3ba]
- Updated dependencies [4019f27]
  - @vygruppen/spor-icon-react@0.6.0
  - @vygruppen/spor-accordion-react@0.1.0
  - @vygruppen/spor-input-react@0.5.1
  - @vygruppen/spor-link-react@0.1.9
  - @vygruppen/spor-popover-react@0.1.11
  - @vygruppen/spor-stepper-react@0.1.11

## 0.13.9

### Patch Changes

- Updated dependencies [0541729]
  - @vygruppen/spor-card-react@0.3.0
  - @vygruppen/spor-theme-react@0.5.0
  - @vygruppen/spor-provider-react@0.0.5

## 0.13.8

### Patch Changes

- Updated dependencies [2f59ba3]
- Updated dependencies [9ba66ca]
- Updated dependencies [7bcedd2]
- Updated dependencies [b47d697]
  - @vygruppen/spor-provider-react@0.0.4
  - @vygruppen/spor-design-tokens@2.4.1
  - @vygruppen/spor-button-react@0.2.5
  - @vygruppen/spor-theme-react@0.4.14
  - @vygruppen/spor-typography-react@0.4.2
  - @vygruppen/spor-popover-react@0.1.10
  - @vygruppen/spor-stepper-react@0.1.10

## 0.13.7

### Patch Changes

- Updated dependencies [d09d725]
  - @vygruppen/spor-design-tokens@2.4.0
  - @vygruppen/spor-theme-react@0.4.13
  - @vygruppen/spor-typography-react@0.4.1

## 0.13.6

### Patch Changes

- Updated dependencies [4dc266d]
- Updated dependencies [aac513e]
  - @vygruppen/spor-theme-react@0.4.12
  - @vygruppen/spor-modal-react@0.1.1

## 0.13.5

### Patch Changes

- Updated dependencies [66336f0]
- Updated dependencies [45b11e8]
- Updated dependencies [51b1847]
- Updated dependencies [874099f]
  - @vygruppen/spor-card-react@0.2.0
  - @vygruppen/spor-input-react@0.5.0
  - @vygruppen/spor-modal-react@0.1.0

## 0.13.4

### Patch Changes

- Updated dependencies [9e25325]
  - @vygruppen/spor-theme-react@0.4.11
  - @vygruppen/spor-input-react@0.4.5

## 0.13.3

### Patch Changes

- Updated dependencies [911e40b]
  - @vygruppen/spor-loader-react@0.2.0
  - @vygruppen/spor-button-react@0.2.4
  - @vygruppen/spor-popover-react@0.1.9
  - @vygruppen/spor-stepper-react@0.1.9

## 0.13.2

### Patch Changes

- Updated dependencies [8ceb63f]
- Updated dependencies [8d559a6]
- Updated dependencies [db6ecd3]
- Updated dependencies [b1d0e3e]
- Updated dependencies [83d0026]
  - @vygruppen/spor-button-react@0.2.3
  - @vygruppen/spor-theme-react@0.4.10
  - @vygruppen/spor-loader-react@0.1.0
  - @vygruppen/spor-popover-react@0.1.8
  - @vygruppen/spor-stepper-react@0.1.8

## 0.13.1

### Patch Changes

- Updated dependencies [08904d1]
- Updated dependencies [ebd918f]
  - @vygruppen/spor-theme-react@0.4.9
  - @vygruppen/spor-loader-react@0.0.3

## 0.13.0

### Minor Changes

- 36ebbf2: Add new package spor-loader-react

### Patch Changes

- Updated dependencies [629c381]
- Updated dependencies [36ebbf2]
  - @vygruppen/spor-icon-react@0.5.0
  - @vygruppen/spor-loader-react@0.0.2
  - @vygruppen/spor-theme-react@0.4.8
  - @vygruppen/spor-input-react@0.4.4
  - @vygruppen/spor-link-react@0.1.8
  - @vygruppen/spor-popover-react@0.1.7
  - @vygruppen/spor-stepper-react@0.1.7

## 0.12.9

### Patch Changes

- Updated dependencies [ac60336]
- Updated dependencies [469768f]
  - @vygruppen/spor-i18n-react@0.0.5
  - @vygruppen/spor-table-react@0.0.5
  - @vygruppen/spor-theme-react@0.4.7
  - @vygruppen/spor-button-react@0.2.2
  - @vygruppen/spor-input-react@0.4.3
  - @vygruppen/spor-popover-react@0.1.6
  - @vygruppen/spor-provider-react@0.0.3
  - @vygruppen/spor-stepper-react@0.1.6

## 0.12.8

### Patch Changes

- Updated dependencies [a8376b2]
- Updated dependencies [004548d]
  - @vygruppen/spor-theme-react@0.4.6
  - @vygruppen/spor-input-react@0.4.2
  - @vygruppen/spor-typography-react@0.4.0

## 0.12.7

### Patch Changes

- 6df4714: Refactor SporProvider into its own package, so it can be used without the spor-react package
- Updated dependencies [6df4714]
  - @vygruppen/spor-provider-react@0.0.2

## 0.12.6

### Patch Changes

- Updated dependencies [48cf74b]
- Updated dependencies [de67c09]
  - @vygruppen/spor-theme-react@0.4.5
  - @vygruppen/spor-icon-react@0.4.0
  - @vygruppen/spor-input-react@0.4.1
  - @vygruppen/spor-link-react@0.1.7
  - @vygruppen/spor-popover-react@0.1.5
  - @vygruppen/spor-stepper-react@0.1.5

## 0.12.5

### Patch Changes

- Updated dependencies [d1af49c]
- Updated dependencies [ac8bf51]
- Updated dependencies [ff3ca57]
  - @vygruppen/spor-link-react@0.1.6
  - @vygruppen/spor-theme-react@0.4.4

## 0.12.4

### Patch Changes

- Updated dependencies [a64bcad]
  - @vygruppen/spor-theme-react@0.4.3
  - @vygruppen/spor-card-react@0.1.5

## 0.12.3

### Patch Changes

- Updated dependencies [21bc292]
- Updated dependencies [1615828]
  - @vygruppen/spor-input-react@0.4.0

## 0.12.2

### Patch Changes

- Updated dependencies [3709143]
- Updated dependencies [683e7f6]
  - @vygruppen/spor-logo-react@0.1.3
  - @vygruppen/spor-theme-react@0.4.2
  - @vygruppen/spor-tab-react@0.1.2

## 0.12.1

### Patch Changes

- Updated dependencies [a486c26]
- Updated dependencies [82eb6b2]
- Updated dependencies [1b995bf]
  - @vygruppen/spor-tab-react@0.1.1
  - @vygruppen/spor-theme-react@0.4.1

## 0.12.0

### Minor Changes

- 57f4182: Added tabs component

### Patch Changes

- Updated dependencies [57f4182]
- Updated dependencies [896b898]
  - @vygruppen/spor-tab-react@0.1.0
  - @vygruppen/spor-theme-react@0.4.0
  - @vygruppen/spor-logo-react@0.1.2

## 0.11.11

### Patch Changes

- Updated dependencies [8b711ac]
- Updated dependencies [95e34b1]
  - @vygruppen/spor-link-react@0.1.5
  - @vygruppen/spor-theme-react@0.3.15
  - @vygruppen/spor-card-react@0.1.4

## 0.11.10

### Patch Changes

- Updated dependencies [6c8ad0e]
  - @vygruppen/spor-theme-react@0.3.14
  - @vygruppen/spor-card-react@0.1.3

## 0.11.9

### Patch Changes

- Updated dependencies [5bde18f]
- Updated dependencies [c61ef00]
  - @vygruppen/spor-input-react@0.3.3
  - @vygruppen/spor-theme-react@0.3.13

## 0.11.8

### Patch Changes

- Updated dependencies [2524c7c]
  - @vygruppen/spor-table-react@0.0.4

## 0.11.7

### Patch Changes

- Updated dependencies [e783ba9]
  - @vygruppen/spor-accordion-react@0.0.4

## 0.11.6

### Patch Changes

- Updated dependencies [f49b13d]
- Updated dependencies [382173f]
  - @vygruppen/spor-design-tokens@2.3.7
  - @vygruppen/spor-theme-react@0.3.12
  - @vygruppen/spor-typography-react@0.3.4

## 0.11.5

### Patch Changes

- Updated dependencies [7dc9c0e]
  - @vygruppen/spor-theme-react@0.3.11
  - @vygruppen/spor-button-react@0.2.1
  - @vygruppen/spor-popover-react@0.1.4
  - @vygruppen/spor-stepper-react@0.1.4

## 0.11.4

### Patch Changes

- Updated dependencies [c428f71]
  - @vygruppen/spor-design-tokens@2.3.6
  - @vygruppen/spor-theme-react@0.3.10
  - @vygruppen/spor-typography-react@0.3.3

## 0.11.3

### Patch Changes

- Updated dependencies [68b7928]
  - @vygruppen/spor-icon-react@0.3.0
  - @vygruppen/spor-link-react@0.1.4
  - @vygruppen/spor-popover-react@0.1.3
  - @vygruppen/spor-stepper-react@0.1.3

## 0.11.2

### Patch Changes

- Updated dependencies [936b4ed]
  - @vygruppen/spor-button-react@0.2.0
  - @vygruppen/spor-theme-react@0.3.9
  - @vygruppen/spor-popover-react@0.1.2
  - @vygruppen/spor-stepper-react@0.1.2

## 0.11.1

### Patch Changes

- Updated dependencies [772cb45]
- Updated dependencies [ec876eb]
  - @vygruppen/spor-popover-react@0.1.1
  - @vygruppen/spor-stepper-react@0.1.1
  - @vygruppen/spor-theme-react@0.3.8

## 0.11.0

### Minor Changes

- 4ec0fcc: Add new popover package

### Patch Changes

- Updated dependencies [4ec0fcc]
  - @vygruppen/spor-popover-react@0.1.0
  - @vygruppen/spor-theme-react@0.3.7

## 0.10.1

### Patch Changes

- Updated dependencies [d40d8e8]
  - @vygruppen/spor-theme-react@0.3.6
  - @vygruppen/spor-link-react@0.1.3

## 0.10.0

### Minor Changes

- 6f8e5d6: Add stepper component

### Patch Changes

- 6f8e5d6: Fix bug where icons were not included
- Updated dependencies [6f8e5d6]
  - @vygruppen/spor-stepper-react@0.1.0
  - @vygruppen/spor-theme-react@0.3.5

## 0.9.2

### Patch Changes

- Updated dependencies [ed97c76]
  - @vygruppen/spor-icon-react@0.2.0
  - @vygruppen/spor-link-react@0.1.2

## 0.9.1

### Patch Changes

- Updated dependencies [c2681e9]
  - @vygruppen/spor-theme-react@0.3.4
  - @vygruppen/spor-link-react@0.1.1

## 0.9.0

### Minor Changes

- efc463d: Add a link package

### Patch Changes

- Updated dependencies [efc463d]
  - @vygruppen/spor-link-react@0.1.0
  - @vygruppen/spor-theme-react@0.3.3

## 0.8.4

### Patch Changes

- Updated dependencies [f33e8b8]
- Updated dependencies [aaf0b69]
  - @vygruppen/spor-theme-react@0.3.2
  - @vygruppen/spor-input-react@0.3.2

## 0.8.3

### Patch Changes

- Updated dependencies [cb68026]
  - @vygruppen/spor-theme-react@0.3.1

## 0.8.2

### Patch Changes

- Updated dependencies [d351027]
  - @vygruppen/spor-input-react@0.3.1

## 0.8.1

### Patch Changes

- Updated dependencies [362b163]
- Updated dependencies [4c7ed37]
- Updated dependencies [d603d3c]
- Updated dependencies [b54f699]
- Updated dependencies [68ac994]
- Updated dependencies [39b6fc6]
  - @vygruppen/spor-input-react@0.3.0
  - @vygruppen/spor-button-react@0.1.5
  - @vygruppen/spor-theme-react@0.3.0
  - @vygruppen/spor-accordion-react@0.0.3

## 0.8.0

### Minor Changes

- 548e736: Add new accordion package with lots of new components

### Patch Changes

- Updated dependencies [548e736]
- Updated dependencies [7835a53]
- Updated dependencies [7394e9a]
  - @vygruppen/spor-accordion-react@0.0.2
  - @vygruppen/spor-theme-react@0.2.3
  - @vygruppen/spor-input-react@0.2.3
  - @vygruppen/spor-design-tokens@2.3.5
  - @vygruppen/spor-typography-react@0.3.2

## 0.7.8

### Patch Changes

- Updated dependencies [1a01e54]
  - @vygruppen/spor-theme-react@0.2.2

## 0.7.7

### Patch Changes

- 37f7c2e: Fix some issues with dependencies
- Updated dependencies [37f7c2e]
  - @vygruppen/spor-button-react@0.1.4
  - @vygruppen/spor-card-react@0.1.2
  - @vygruppen/spor-icon-react@0.1.1
  - @vygruppen/spor-input-react@0.2.2
  - @vygruppen/spor-layout-react@0.3.1
  - @vygruppen/spor-logo-react@0.1.1
  - @vygruppen/spor-theme-react@0.2.1
  - @vygruppen/spor-i18n-react@0.0.4
  - @vygruppen/spor-image-react@0.1.1
  - @vygruppen/spor-modal-react@0.0.3
  - @vygruppen/spor-table-react@0.0.3
  - @vygruppen/spor-typography-react@0.3.1

## 0.7.6

### Patch Changes

- Updated dependencies [72126f0]
- Updated dependencies [793a557]
  - @vygruppen/spor-theme-react@0.2.0

## 0.7.5

### Patch Changes

- 60facc6: Bump dependencies
- Updated dependencies [f041db8]
  - @vygruppen/spor-theme-react@0.1.3
  - @vygruppen/spor-button-react@0.1.3

## 0.7.4

### Patch Changes

- 8a80f1d: This bugfix comes down from heaven and makes dependencies work like they should!
- Updated dependencies [8a80f1d]
- Updated dependencies [c22d76c]
  - @vygruppen/spor-button-react@0.1.2
  - @vygruppen/spor-card-react@0.1.1
  - @vygruppen/spor-icon-react@0.1.0
  - @vygruppen/spor-input-react@0.2.1

## 0.7.3

### Patch Changes

- Updated dependencies [bed34b9]
- Updated dependencies [bed34b9]
  - @vygruppen/spor-typography-react@0.3.0
  - @vygruppen/spor-theme-react@0.1.2

## 0.7.2

### Patch Changes

- Updated dependencies [011cdd8]
- Updated dependencies [3a9746a]
  - @vygruppen/spor-icon-react@0.0.5

## 0.7.1

### Patch Changes

- Updated dependencies [b6c6e3c]
  - @vygruppen/spor-theme-react@0.1.1

## 0.7.0

### Minor Changes

- ee14582: Add new package spor-table-react

### Patch Changes

- Updated dependencies [b81bc05]
- Updated dependencies [8758549]
- Updated dependencies [b78c8b7]
- Updated dependencies [90ca75c]
- Updated dependencies [ee14582]
- Updated dependencies [28976df]
  - @vygruppen/spor-card-react@0.1.0
  - @vygruppen/spor-image-react@0.1.0
  - @vygruppen/spor-input-react@0.2.0
  - @vygruppen/spor-layout-react@0.3.0
  - @vygruppen/spor-logo-react@0.1.0
  - @vygruppen/spor-theme-react@0.1.0
  - @vygruppen/spor-typography-react@0.2.0
  - @vygruppen/spor-icon-react@0.0.4
  - @vygruppen/spor-table-react@0.0.2

## 0.6.0

### Minor Changes

- d379b43: Add new package for modals - spor-modal-react

### Patch Changes

- Updated dependencies [d379b43]
  - @vygruppen/spor-modal-react@0.0.2
  - @vygruppen/spor-theme-react@0.0.9

## 0.5.0

### Minor Changes

- 6511380: Add new spor-card-react package

### Patch Changes

- Updated dependencies [6511380]
- Updated dependencies [b5613c9]
  - @vygruppen/spor-card-react@0.0.2
  - @vygruppen/spor-theme-react@0.0.8

## 0.4.0

### Minor Changes

- 56494f9: Add new package - spor-image-react

### Patch Changes

- Updated dependencies [5837857]
- Updated dependencies [35b4962]
- Updated dependencies [560259d]
- Updated dependencies [016681e]
- Updated dependencies [6bed16f]
- Updated dependencies [22cf05b]
- Updated dependencies [7934fe0]
- Updated dependencies [56494f9]
  - @vygruppen/spor-typography-react@0.1.1
  - @vygruppen/spor-theme-react@0.0.7
  - @vygruppen/spor-button-react@0.1.1
  - @vygruppen/spor-layout-react@0.2.0
  - @vygruppen/spor-icon-react@0.0.3
  - @vygruppen/spor-image-react@0.0.2

## 0.3.0

### Minor Changes

- be877b9: Add packages for the icons library, and the react implementation of it
- 1dd2c79: Expose `tokens` - all design tokens

### Patch Changes

- 45c285a: Rename spor-icons and spor-icons-react to their singular form.
- Updated dependencies [be877b9]
- Updated dependencies [45c285a]
- Updated dependencies [8aa80c5]
- Updated dependencies [a68f2cc]
- Updated dependencies [737d071]
- Updated dependencies [e34a588]
- Updated dependencies [217a776]
  - @vygruppen/spor-icon-react@0.0.2
  - @vygruppen/spor-theme-react@0.0.6
  - @vygruppen/spor-button-react@0.1.0
  - @vygruppen/spor-layout-react@0.1.0

## 0.2.1

### Patch Changes

- Updated dependencies [61549d5]
  - @vygruppen/spor-theme-react@0.0.5

## 0.2.0

### Minor Changes

- 7dfe259: Add typography package
- 2eac310: Add layout package

### Patch Changes

- Updated dependencies [2eac310]
  - @vygruppen/spor-layout-react@0.0.2

## 0.1.2

### Patch Changes

- Updated dependencies [fb429ab]
- Updated dependencies [65feebf]
- Updated dependencies [ee71c70]
- Updated dependencies [24b0a72]
- Updated dependencies [91e50b0]
- Updated dependencies [8d088e0]
  - @vygruppen/spor-input-react@0.1.0
  - @vygruppen/spor-theme-react@0.0.4

## 0.1.1

### Patch Changes

- 099d492: Add repository and home page metadata to all packages
- Updated dependencies [6f145b6]
- Updated dependencies [099d492]
- Updated dependencies [146bdda]
  - @vygruppen/spor-theme-react@0.0.3
  - @vygruppen/spor-button-react@0.0.3
  - @vygruppen/spor-i18n-react@0.0.3
  - @vygruppen/spor-input-react@0.0.3
  - @vygruppen/spor-logo-react@0.0.3

## 0.1.0

### Minor Changes

- a8d2de3: Add peer dependencies to `@vygruppen/spor-react`

  In order to optimize for flexibility, the `spor-react` package loses a few direct dependencies, and adds them as peer dependencies.

  This is a **breaking change**. To upgrade, please run:

  ```bash
  $ npm install @chakra-ui/react @emotion/styled @emotion/react framer-motion
  ```

  or:

  ```bash
  $ yarn add @chakra-ui/react @emotion/styled @emotion/react framer-motion
  ```

## 0.0.2

### Patch Changes

- 8e5444a: Fix a bug where the published packages specified the source files, instead of the built dist files
- Updated dependencies [8e5444a]
  - @vygruppen/spor-button-react@0.0.2
  - @vygruppen/spor-i18n-react@0.0.2
  - @vygruppen/spor-input-react@0.0.2
  - @vygruppen/spor-logo-react@0.0.2
  - @vygruppen/spor-theme-react@0.0.2
