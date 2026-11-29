# DDS troubleshooting

Notes on how the DDS 2.0 Figma tokens map to the Panda CSS preset in `packages/dds-core`. Use
this file to find a Figma variable in code, or a code token in Figma.

## Source

The Figma export lives in `packages/dds-core/raw/tokens/` in W3C DTCG format. We wrote every
Panda token by hand from these files. No converter runs in the build.

Figma names follow Tailwind class names and Estonian words. We renamed them when porting. The
original Figma name of a renamed color stays in the token's `description`, so the `dds-core`
Storybook and the generated `styled-system/specs/design-system.json` show it next to the new name.

A later stage can automate the sync. A job reads the variables through the Figma Variables REST
API, and a parser maps them onto the Panda theme using the rename dictionary below. The current
stage leaves both out of scope: a Figma change reaches code through a new export in
`raw/tokens/` and a manual update of the preset.

## Why the names are in English

- English is the de facto standard for identifiers in code and in the design-system tooling we
  use. Panda, React Aria, Storybook and their docs all name tokens in English.
- An international team reads `grey.900` and `brand.bays.main` without knowing Estonian.
  `grey.900-mustkivi` or `brand.beaches.võsu` makes each developer learn Estonian words first.
- ASCII names remove a dependency on how each tool handles non-ASCII characters. A token name
  turns into a CSS variable (`--colors-brand-beaches-võsu`), a class name, a TypeScript string
  literal and a search term. Panda 2.6 accepted `õ` and `ü` in this repo. CSS minifiers,
  class-name escaping, file names, shell scripts and grep across keyboard layouts and encodings
  each need Unicode support for them.
- Tailwind prefixes (`w-`, `max-w-`, `rounded-`, `opacity-`) repeat the CSS property. In Panda
  you write the token as the property value: `rounded: "md"`, not `rounded: "rounded-md"`.

## Rename dictionary

### Brand colors

Figma names the brand colors after Estonian places. Each brand group holds six colors in the
same order, and `2- Colour • theme.Illustrations` assigns each position a role. We named the
colors after those roles.

| Role        | `bays`          | `parks`     | `beaches`      | `islands`  | `bogs`       |
| ----------- | --------------- | ----------- | -------------- | ---------- | ------------ |
| `main`      | `estonian-blue` | `vilsandi`  | `kabli`        | `naissaar` | `parika`     |
| `dark`      | `liivi`         | `matsalu`   | `pirita`       | `prangli`  | `meenikunno` |
| `highlight` | `paldiski`      | `lahemaa`   | `võsu`         | `abruka`   | `marimetsa`  |
| `accent`    | `narva`         | `karula`    | `narva-joesuu` | `kihnu`    | `mukri`      |
| `light`     | `parnu`         | `alutaguse` | `roosta`       | `ruhnu`    | `kakerdaja`  |
| `lightest`  | `haapsalu`      | `soomaa`    | `ristna`       | `aegna`    | `viru`       |

Example: Figma `brand.bays.estonian-blue` is `colors.brand.bays.main` in code.

### Neutral, status and alpha colors

| Figma                                                          | Panda                                            |
| -------------------------------------------------------------- | ------------------------------------------------ |
| `grey.100-pahkla`                                              | `grey.100`                                       |
| `grey.300-hellamaa`                                            | `grey.300`                                       |
| `grey.500-kabelikivi`                                          | `grey.500`                                       |
| `grey.700-majakivi`                                            | `grey.700`                                       |
| `grey.900-mustkivi`                                            | `grey.900`                                       |
| `grey.black-süsimust`                                          | `black`                                          |
| `white-a.white-ehakivi`                                        | `white`                                          |
| `<status>.50-light`                                            | `<status>.50`                                    |
| `<status>.500-dark`                                            | `<status>.500`                                   |
| `<group>-a.<n>`                                                | `<group>-alpha.<n>`                              |
| `grey-a.100-pahkla`, `grey-a.300-hellamaa`                     | `grey-alpha.100`, `grey-alpha.300`               |
| `other.white-a-0`                                              | `white-alpha.0`                                  |
| `other.grey-900-a-0`, `other.grey-850-a-0`, `other.pahkla-a-0` | `transparent.grey-900`, `.grey-850`, `.grey-100` |

`<status>` is `error`, `success`, `info`, `warning` or `yellow`. `<group>` is `grey`, `white`,
`black` or a status. Colors without a suffix in Figma (`grey.450`, `error.600`,
`accessibility.focus`) keep their names.

Color values stay as `rgba(r, g, b, a)` with the Figma numbers.

### Dimensions

Sizes are in rem (px / 16). Border widths, strokes and blurs stay in px.

| Figma                                      | Panda                                          |
| ------------------------------------------ | ---------------------------------------------- |
| `spacing.1-5`                              | `spacing.1.5`                                  |
| `width.w-4`, `height.h-4`                  | `sizes.4` (one scale for width and height)     |
| `min-width.min-w-xs`, `max-width.max-w-xs` | `sizes.container.xs`                           |
| `max-width.max-w-none`, `*-px`             | `sizes.0`, `sizes.px`                          |
| `breakpoint.<name>`                        | `sizes.breakpoint-<name>` (Panda generates it) |
| `border-radius.rounded-md`                 | `radii.md`                                     |
| `border-width.border`                      | `borderWidths.1`                               |
| `border-width.border-2`                    | `borderWidths.2`                               |
| `stroke-[1-17] • 14px icon`                | `borderWidths.icon.14`                         |
| `stroke-0`                                 | `borderWidths.0`                               |
| `opacity-50`                               | `opacity.50`                                   |
| `6- Blur.md`                               | `blurs.md`                                     |

Icon strokes sit in `borderWidths` because the Panda `strokeWidth` utility reads that category:
`strokeWidth: "icon.24"`.

### Typography

| Figma                         | Panda                                                                 |
| ----------------------------- | --------------------------------------------------------------------- |
| `font.font-sans`              | `fonts.sans` (`var(--font-aino, Aino), sans-serif`)                   |
| `font-weight.headline`        | `fonts.headline` (`var(--font-aino-headline, "Aino Headline"), ...`)  |
| `font.font-keyboard-symbols`  | `fonts.keyboard-symbols` (`var(--font-inter, "Inter Variable"), ...`) |
| `font-weight.normal`, `.bold` | `fontWeights.normal`, `.bold`                                         |
| `text.<size>.font-size`       | `fontSizes.<size>`                                                    |
| `text.<size>.line-height`     | `lineHeights.<size>`                                                  |
| `text.6xl(new)`               | `fontSizes.6xl`, `lineHeights.6xl`                                    |

We added the generic `sans-serif` fallback. Figma stores only the family name.

`@eis/dds-fonts` loads the files. Under Next.js, `next/font` sets `--font-aino`,
`--font-aino-headline` and `--font-inter` on `<html>`. Under Vite, the variables stay unset and
the `var()` fallback picks the family from `@eis/dds-fonts/fonts.css`.

The preset sets `--global-font-body` to `fonts.sans` on `html`. The Panda reset reads this
variable for the `html` font family, so text without a text style or recipe renders in Aino.

Figma treats Aino Headline as the weight `headline` of `Aino`. The Headline file has weight
`400`, the same as Regular, and CSS can't select two faces with one family, weight and style.
Code makes Headline its own family, `fonts.headline`. The semantic fonts `display-max`,
`display-md`, `heading-max` and `heading-xxl` point to it, because their Figma weight is
`font-weight.headline`. Their `fontWeights.*` tokens stay `400`.

### Brand themes

The modes of `2- Colour • theme` became Panda themes. `Bay` is the default and lives in
`theme.semanticTokens`. The other seven are entries in `themes`, and you switch them with
`data-panda-theme` on `<html>`.

| Figma mode    | Panda theme           | Palette group   |
| ------------- | --------------------- | --------------- |
| `Bay`         | default, no attribute | `brand.bays`    |
| `Park`        | `park`                | `brand.parks`   |
| `Beach`       | `beach`               | `brand.beaches` |
| `Waterfall`   | `waterfall`           | `brand.islands` |
| `Bog`         | `bog`                 | `brand.bogs`    |
| `Neutral`     | `neutral`             | `grey`          |
| `EIS (old)`   | `eis-old`             | `brand.bays`    |
| `E-residency` | `e-residency`         | `brand.bays`    |

The theme roles keep their Figma names under `colors.theme`, with two changes:

| Figma                               | Panda                                                   |
| ----------------------------------- | ------------------------------------------------------- |
| `Illustrations.<role>`              | `theme.illustrations.<role>`                            |
| `dark-main-a-0`, `dark-darkest-a-0` | `theme.dark-main-alpha-0`, `theme.dark-darkest-alpha-0` |

`src/lib/theme-contract.ts` lists the 27 roles with `defineThemeContract`. Each theme file goes
through it, so TypeScript reports a theme that misses a role.

### Color modes

The three modes of `1- Colour • mode` became conditions inside each semantic color:

| Figma mode                       | Panda condition | Selector                              |
| -------------------------------- | --------------- | ------------------------------------- |
| `Default`                        | `base`          | `:root`                               |
| `Bold -> CTA sections & present` | `_bold`         | `[data-color-mode="bold"]`            |
| `Dark mode`                      | `_dark`         | `.dark` or `[data-color-mode="dark"]` |

The roles keep their Figma names. Group names change where Figma uses characters a token key
should not carry:

| Figma                        | Panda                       |
| ---------------------------- | --------------------------- |
| `Illustrations.<role>`       | `illustrations.<role>`      |
| `graph(experimental).<role>` | `graph-experimental.<role>` |
| `map(experimental).<role>`   | `map-experimental.<role>`   |
| `map(experimental).light 2`  | `map-experimental.light-2`  |

References follow the primitive and theme renames above: Figma `grey.900-mustkivi` in a mode
value is `{colors.grey.900}`, Figma `2- Colour • theme.dark-main` is `{colors.theme.dark-main}`.

### Devices

The three modes of `7- Device` became responsive semantic tokens. Figma defines the ranges in
`layout.min-width` and `layout.max-width`, and the breakpoints match them:

| Figma mode | Viewport width | Panda key |
| ---------- | -------------- | --------- |
| `Mobile`   | 0 to 639px     | `base`    |
| `Tablet`   | 640 to 1279px  | `xs`      |
| `Desktop`  | from 1280px    | `lg`      |

A token carries a key only where the value changes, so `{ base: "{spacing.4}", xs: "{spacing.8}" }`
means Tablet and Desktop share `spacing.8`. Panda emits the keys as `@media (width >= 40rem)`
and `@media (width >= 80rem)` on `:root`.

| Figma                                                     | Panda                                        |
| --------------------------------------------------------- | -------------------------------------------- |
| `<style>.font-family`                                     | `fonts.<style>`                              |
| `<style>.font-size`                                       | `fontSizes.<style>`                          |
| `<style>.line-height`                                     | `lineHeights.<style>`                        |
| `<style>.font-weight`                                     | `fontWeights.<style>`                        |
| `<style>.letter-spacing`                                  | `letterSpacings.<style>` (px)                |
| `heading-lg(new).*`                                       | `<category>.heading-lg`                      |
| `layout.page-padding-x`, `section-padding-y`, `stack-gap` | `spacing.layout.*`                           |
| `layout.content-max-width.*`                              | `sizes.layout.content-max-width.*`           |
| `component.*`                                             | `spacing.component.*`                        |
| `application-layout.page-page-padding-*`                  | `spacing.application-layout.page-padding-*`  |
| `application-layout.content-max-width`                    | `sizes.application-layout.content-max-width` |

`<style>` is `display-max`, `display-md`, `display-sm`, `heading-max`, `heading-xxl`,
`heading-xl`, `heading-lg`, `heading-md` or `heading-sm`.

We did not port `layout.preview-width`, `layout.min-width` and `layout.max-width`. Figma
describes the first as a preview frame width and "not an implementation constraint". The other
two define the device ranges, which live in the breakpoints.

### Text styles

`Typography-styles` became Panda `textStyles` in `src/styles/text-styles.ts`. You apply one with
`textStyle: "heading.md"`. Display and heading styles reference the device tokens, so they
change size at the breakpoints with no extra code.

| Figma                        | Panda                        |
| ---------------------------- | ---------------------------- |
| `Display.display-<size>`     | `display.<size>`             |
| `Heading.heading-<size>`     | `heading.<size>`             |
| `Heading.heading-lg (new)`   | `heading.lg`                 |
| `Text-<size>.normal`         | `text.<size>` (`DEFAULT`)    |
| `Text-<size>.bold`           | `text.<size>.bold`           |
| `Text-<size>.bold underline` | `text.<size>.bold-underline` |
| `Text-<size>.italic`         | `text.<size>.italic`         |
| `Text-<size>.underline`      | `text.<size>.underline`      |
| `Text-<size>.UPPERCASE`      | `text.<size>.uppercase`      |
| `Text-xs.Kbd-symbols`        | `text.xs.kbd-symbols`        |

The style name and the font size token differ for one size: `text.2xl` uses `fontSizes.3xl`
(24px), as in Figma. The other `text.<size>` styles use `fontSizes.<size>`.

How the Figma properties map to CSS:

| Figma property              | CSS                                                            |
| --------------------------- | -------------------------------------------------------------- |
| `letterSpacing` in `%`      | `letter-spacing` in `em` (`0.5%` → `0.005em`, `1%` → `0.01em`) |
| `letterSpacing` in px       | `letter-spacing` in px (`0.20000000298023224px` → `0.2px`)     |
| `textCase: UPPER`           | `text-transform: uppercase`                                    |
| `textDecoration: UNDERLINE` | `text-decoration: underline`                                   |
| `fontStyle: italic`         | `font-style: italic`                                           |
| `paragraphSpacing`          | not ported: CSS has no paragraph spacing property              |
| `paragraphIndent`           | not ported: `0px` in every style                               |

CSS `letter-spacing` rejects `%`. Figma computes the percentage from the font size, which is
what `em` does in CSS. A style sets `font-style`, `text-decoration` and `text-transform` only
when the value differs from the CSS default.

### Effects

`Effect-styles` and `Color-styles` became shadows, a gradient and layer styles.

| Figma                         | Panda                                     | Usage                               |
| ----------------------------- | ----------------------------------------- | ----------------------------------- |
| `Shadow.default`              | `shadows.default` (two layers)            | `boxShadow: "default"`              |
| `Focus.Default`               | `shadows.focus` (`DEFAULT`)               | `boxShadow: "focus"`                |
| `Focus.Forms`, `Forms-strong` | `shadows.focus.forms`, `.forms-strong`    | `boxShadow: "focus.forms"`          |
| `Content-overflow.<side>`     | `shadows.content-overflow.<side>` (inset) | `boxShadow: "content-overflow.top"` |
| `Gradient.vertical`           | `gradients.vertical`                      | `bgGradient: "vertical"`            |
| `Blur-ui.blur-<name>`         | `layerStyles.blur-ui.<name>`              | `layerStyle: "blur-ui.glass"`       |
| `Blur-bg.blur-<size>`         | `layerStyles.blur-bg.<size>`              | `layerStyle: "blur-bg.md"`          |

- Shadows reference mode colors (`accessibility.focus-ring`, `custom.shadow`, `bg.surface`). Each
  shadow carries the same value under `base`, `_bold` and `_dark`. The values do not differ, but
  Panda then declares the shadow again in the bold and dark blocks, so the browser resolves its
  color on the section that sets `data-color-mode`. A shadow declared only on `:root` keeps the
  `:root` color inside a bold section. We checked this in a browser.
- `Blur-ui` has the Figma role `background` and maps to `backdrop-filter`. `Blur-bg` has the role
  `layer` and maps to `filter`. Layer styles accept `filter` and `backdropFilter` but not the
  Panda `blur` / `backdropBlur` utilities, so the styles write `blur({blurs.md})`. The output
  has no `-webkit-backdrop-filter`: Safari before 18 does not apply `blur-ui.*`.
- Figma exports no direction for `Gradient.vertical`. Code uses `to bottom` from the style name
  and the stop order (`grey.900` at 0%, transparent at 100%).

### Layout grids

`Grid-styles` became two recipes, `pageGrid` and `grid`, and the grid gap tokens.

| Figma                                                 | Panda                                    | Usage                             |
| ----------------------------------------------------- | ---------------------------------------- | --------------------------------- |
| `Mobile`, `Tablet`, `Desktop`, `Desktop wide` presets | `pageGrid` recipe                        | `pageGrid()`                      |
| page grid gutter                                      | `spacing.grid.page.gap`                  | set by `pageGrid`                 |
| page grid margin                                      | `spacing.grid.page.margin`               | set by `pageGrid`                 |
| `container.gap-<size>.<N>col`                         | `grid` recipe, `spacing.grid.gap.<size>` | `grid({ columns: 3, gap: "md" })` |

The page grid presets map to the device breakpoints:

| Figma preset            | Panda key | Columns                  | Gutter | Margin |
| ----------------------- | --------- | ------------------------ | ------ | ------ |
| `Mobile • 375px`        | `base`    | 4                        | 16px   | 16px   |
| `Tablet • 834px`        | `xs`      | 6                        | 32px   | 32px   |
| `Desktop • 1440px`      | `lg`      | 12                       | 32px   | 104px  |
| `Desktop wide • 1920px` | `xl`      | 12, max 1432px, centered | 32px   | 0      |

The page margins equal `spacing.layout.page-padding-x.default` on Mobile, Tablet and Desktop.
From 1920px the grid keeps the 12 Desktop columns and the 32px gutter, and caps its width at
`sizes.container.7xl` (1432px) with `marginInline: auto`. Figma draws this preset as one 1432px
column. We read it as the content width, a project decision recorded below.

The `grid` recipe has two variants: `columns` (2, 3, 4, 6, 12) and `gap` (`xs` 16px, `sm` 24px,
`md` 32px, `lg` 48px). Figma defines these combinations: `gap-xs` and `gap-sm` with 2, 3, 4, 6
or 12 columns, `gap-md` and `gap-lg` with 2, 3 or 4 columns. The recipe does not restrict the
combinations and has no default variants, because Figma defines none.

Panda 2.6 writes the media blocks of responsive semantic tokens in the order a breakpoint first
appears, not in breakpoint order. An earlier `spacing.grid.page.gap` with the keys `base`, `xs`,
`xl` put the `120rem` block before `80rem`, so at 1920px the `lg` margin of 104px won over the
`xl` margin of 0. Keep keys in breakpoint order and check the `@media` order in the generated
CSS after adding a token with a new breakpoint.

## Known issues in the Figma export

- `7- Device` references `font-weight.headline` 16 times, and the export does not contain that
  variable. Figma resolved it to `400` in every text style that uses it, so we defined
  `fontWeights.headline` as `400`. Open question: [Open design questions](#open-design-questions).
- `height.h-4,5` uses a comma where every other key uses a dash. We read it as `4.5`.
- `stroke-0` and `border-width.border-0` hold the same `0px`. Code has one token,
  `borderWidths.0`.
- In `EIS (old)` and `E-residency`, `highlight-20` has alpha `0.4`, the same as
  `highlight-40`. The other six themes use `0.2`. We copied the Figma values. Open question: [Open design questions](#open-design-questions).
- The `Waterfall` theme takes its colors from the `brand.islands` group. No `waterfalls` group
  exists.
- The Figma descriptions of `highlight-40`, `highlight-20` and `dark-focus-alpha` say
  "buttoons". The code descriptions say "buttons". `ui.glass.light` says "thumnail", the code
  says "thumbnail".
- In the `Bold` mode, `Illustrations.accent` points to `brand.bays.narva` (`brand.bays.accent`)
  instead of a theme role. It stays the Bay accent under every brand theme. We copied the Figma
  value. Open question: [Open design questions](#open-design-questions).
- `application-layout.page-page-padding-with-sidebar` and `-without-sidebar` repeat `page`.
  Code drops the duplicate: `spacing.application-layout.page-padding-with-sidebar`.
- `Text-2xl.italic`, `Text-xl.italic` and `Text-xs.italic` have `fontStyle: normal`, so they
  render the same as `text.2xl`, `text.xl` and `text.xs`. The `lg`, `base` and `sm` italic
  styles have `italic`. We copied the Figma values. Open question: [Open design questions](#open-design-questions).
- Text styles store letter spacing in three forms: device tokens in px (`-0.5px`), `%`
  (`0%`, `0.5%`, `1%`) and a px float (`0.20000000298023224px` in `Text-sm.UPPERCASE`). CSS
  `letter-spacing` rejects `%`, so code converts it to `em` (`0.5%` → `0.005em`) and rounds the
  float to `0.2px`. Open question: [Open design questions](#open-design-questions).
- `Heading.heading-max`, `heading-xxl`, `Display.display-max` and `display-md` store the literal
  weight `400`, while their device tokens point to `font-weight.headline`. Code uses the device
  token (`fontWeights.heading-max` and so on), which resolves to `400`.
- `Display.display-sm` takes its font family from `display-md` and its weight from
  `font-weight.normal`. Code points `display-md` to Aino Headline, so the text style
  `display.sm` uses `fonts.display-sm` (Aino) instead. That matches the `normal` weight. Open question: [Open design questions](#open-design-questions).
- `Text-2xl.*` styles use `text.3xl` (24px / 34px), not `text.2xl` (22px / 32px). Every other
  `Text-<size>` style uses the `text.<size>` scale step of its own name. Only `heading-sm` on
  Mobile (`7- Device`) uses `text.2xl`. Code copies Figma: `text.2xl` takes `fontSizes.3xl`.
  Open question: [Open design questions](#open-design-questions).
- `Content-overflow.top` has spread `-16px`, its mirror `Content-overflow.bottom` has `16px`.
  We copied the Figma values. Open question: [Open design questions](#open-design-questions).
- `Desktop wide • Preset : 1920px` defines one column of 1432px with no gutter and no margin.
  Taken literally, a 12-column layout would stack into one column from 1920px. We read the
  preset as the content width: `pageGrid` keeps 12 columns with the 32px gutter and caps the
  width at 1432px. Between 1440px and 1919px the grid has no cap, as in Figma. Open question: [Open design questions](#open-design-questions).

## Open design questions

Values that were copied from Figma and need a designer decision. Until the designer answers,
the code keeps the Figma value, listed here as a known limitation with its current behavior.

| #   | Question                                                                                 | Current behavior                                     |
| --- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| 1   | `font-weight.headline` is missing from the export (16 references in `7- Device`).        | Defined as `400`.                                    |
| 2   | `highlight-20` has alpha `0.4` in `EIS (old)` and `E-residency`.                         | `0.4`, same as `highlight-40`.                       |
| 3   | `Illustrations.accent` in `Bold` mode points to `brand.bays.narva`.                      | Stays the Bay accent under every brand theme.        |
| 4   | `Text-2xl.italic`, `Text-xl.italic` and `Text-xs.italic` have `fontStyle: normal`.       | Render like the non-italic styles.                   |
| 5   | Letter spacing is stored as px, `%` and a px float.                                      | `%` converted to `em`, the float rounded to `0.2px`. |
| 6   | `Display.display-sm` takes its font family from `display-md`.                            | Uses Aino Headline with weight `normal`.             |
| 7   | `Text-2xl.*` uses `text.3xl` (24px / 34px), not `text.2xl` (22px / 32px).                | `text.2xl` takes `fontSizes.3xl`.                    |
| 8   | `Content-overflow.bottom` has spread `16px`, its mirror `top` has `-16px`.               | `16px`.                                              |
| 9   | `Desktop wide • Preset : 1920px` defines one 1432px column with no gutter and no margin. | 12 columns, 32px gutter, width capped at 1432px.     |

## Pixel values in hero blocks

The three hero blocks (`block-hero`, `block-hero-service`, `block-hero-with-numbers`) keep 21
values in the `[…px]` form. They are the geometry of decorative illustrations and blurred shapes,
copied from Figma: positions with fractional or negative offsets (`-179px`, `-165.71px`,
`calc(50% - 180.5px)`), shape sizes (`240px × 147px`, `736px × 507px`, `1162px × 808px`) and the
visual heights (`415.38px`, `588px`). None of them sits on the DDS size scale (a 4px step up to
`96`), and a rounded token would shift the artwork against the Figma frame. The lead width
`693px` and the pattern box `377px / 389px × 160px` follow the same rule.

Four values were close to a token and now use it: the hero search field gap `11px` → `3` (12px),
the numbers topics minimum height `114px` → `28` (112px) and the secondary boulder `96px × 58px`
→ `24 × 14` (96px × 56px).
