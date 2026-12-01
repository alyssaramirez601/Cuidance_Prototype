# Cuidance components (Week 8 design system)

Text copy of the main components on the team's Figma Week 8 page ("W08 S02 · Main Components (source)"). Claude Code cannot open Figma, so build from this file. If this file and Figma ever differ, Figma wins. Flag the difference.

## Rules

- **Same names as Figma.** The component name in code matches Figma: `Button`, `AnswerOption`, `Chip`, `TextInput`, `Checkbox`, `QuizProgress`, `HelpButton`, `DisclosureLabel`, `Toast`, `TabItem`, `TabBar`, `TopBar`, `GuidanceResultCard`, `ProductCard`, `HelpPanel`, `Icon`.
- **Props mirror Figma variant properties.** Figma `Style=Primary, State=Disabled` becomes `<Button style="primary" state="disabled" />`. Prop names and values are the Figma property names and values in lowercase.
- **Tokens only.** Every value below is a token from `constants/tokens.ts`. Figma `color/accent` = `colors.light.accent`, `color/on-accent` = `colors.light.onAccent`, `color/border-strong` = `colors.light.borderStrong` (kebab-case in Figma, camelCase in code). `radius/pill` = `radius.pill`. Text styles `Cuidance/Label`, `Cuidance/Body`, `Cuidance/Caption`, `Cuidance/Heading` = `type.label`, `type.body`, `type.caption`, `type.heading`.
- **Pressed** in code is the press state (Pressable). **Hover** only applies on web; mobile can skip it but the `/dev` screen still shows it.
- Example text below is Figma sample copy, not app copy. Real quiz and result copy comes from `docs/quiz-outcomes/`.
- Sizes are the Figma frame sizes. Widths like 343 mean "full width inside 16px screen padding on a 375 screen"; in code use full width, not a fixed 343.

## Icon

11 icons, 24x24, stroke-only, stroke width 1.75, round caps and joins. Stroke color comes from a token passed in (default `ink`). Path data is in `icons.md`.

Names: `home`, `explore`, `saved`, `shop`, `profile`, `help`, `check`, `alert`, `back`, `close`, `arrow`.

## Button

Props: `style` = `primary` | `secondary` | `ghost`; `state` = `default` | `hover` | `pressed` | `disabled`.

Layout: height 48, padding 12 vertical / 24 horizontal, gap 8, radius `pill`, horizontal. Text style `label`.

| style | state | Fill | Border | Text |
| --- | --- | --- | --- | --- |
| primary | default | accent | none | onAccent |
| primary | hover | accentHover | none | onAccent |
| primary | pressed | accentPressed | none | onAccent |
| primary | disabled | disabledSurface | none | disabledInk |
| secondary | default | surface | accent, 1 | accent |
| secondary | hover | background | accent, 1 | accent |
| secondary | pressed | border | accent, 1 | accent |
| secondary | disabled | surface | disabledInk, 1 | disabledInk |
| ghost | default | none | none | accent |
| ghost | hover | background | none | accent |
| ghost | pressed | border | none | accent |
| ghost | disabled | none | none | disabledInk |

## AnswerOption

Props: `indicator` = `radio` | `checkbox`; `state` = `default` | `pressed` | `selected` | `disabled`.

Layout: min height 56, padding 16, gap 12, radius `medium`, horizontal. Indicator 22x22 (radio: radius `pill`; checkbox: radius `small`). Label text style `body`.

| state | Fill | Border | Indicator | Label |
| --- | --- | --- | --- | --- |
| default | surface | borderStrong, 1 | surface fill, borderStrong 1 border | ink |
| pressed | background | borderStrong, 1 | surface fill, borderStrong 1 border | ink |
| selected | selectedSurface | selected, 2 | selected fill; radio shows an 8x8 surface-colored dot, checkbox shows the `check` icon (16) in surface color | ink |
| disabled | disabledSurface | border, 1 | disabledSurface fill, disabledInk 1 border | disabledInk |

Use `radio` for "Choose one" questions and `checkbox` for "Choose up to N" and "Select all that apply".

## Chip

Props: `state` = `default` | `pressed` | `selected` | `disabled`.

Layout: height 40, padding 8 vertical / 16 horizontal, gap 8, radius `pill`. Text style `label`.

| state | Fill | Border | Text | Extra |
| --- | --- | --- | --- | --- |
| default | surface | borderStrong, 1 | ink | |
| pressed | background | borderStrong, 1 | ink | |
| selected | selectedSurface | selected, 2 | selected | `check` icon (16) before the text |
| disabled | disabledSurface | border, 1 | disabledInk | |

## TextInput

Props: `state` = `default` | `focus` | `error` | `disabled`.

Layout: vertical, gap 8: label (text `label`, ink), field (height 48, padding 12 vertical / 16 horizontal, radius `small`, text `body`), helper row (text `caption`, gap 4).

| state | Label | Field fill | Field border | Field text | Helper |
| --- | --- | --- | --- | --- | --- |
| default | ink | surface | borderStrong, 1 | placeholder inkMuted | inkMuted |
| focus | ink | surface | accent, 2 | ink | inkMuted |
| error | ink | surface | error, 2 | ink | `alert` icon (16) + message in error |
| disabled | disabledInk | disabledSurface | border, 1 | disabledInk | disabledInk |

## Checkbox

Props: `state` = `unchecked` | `checked` | `error` | `disabled`.

Layout: horizontal, gap 12. Box 22x22, radius `small`. Text column (gap 4): label text `body`.

| state | Box | Label | Extra |
| --- | --- | --- | --- |
| unchecked | surface fill, borderStrong 1 border | ink | |
| checked | accent fill, `check` icon (16) | ink | |
| error | surface fill, error 2 border | ink | error message below in `caption`, error |
| disabled | disabledSurface fill, disabledInk 1 border | disabledInk | |

## QuizProgress

Props: `step` (1 to 4 in Figma; in code take `current` and `total`) plus the label text.

Layout: vertical, gap 8. Label text `caption`, inkMuted. Track height 6, fill `border`, radius `pill`. Progress bar fill `accent`, radius `pill`, width = current / total of the track.

Note: the Figma sample label says "Question 1 of 4". The real label comes from `docs/quiz-outcomes/01-quiz-content.md` (for example "Getting started · 1 of 4"). The quiz content wins.

## HelpButton

Props: `state` = `default` | `pressed`.

Layout: height 44, padding 8 vertical / 12 horizontal, gap 4, radius `pill`, border borderStrong 1. `help` icon (20) + "Help" in `label`, ink. Fill: default surface, pressed border.

## DisclosureLabel

Props: `type` = `partner` | `sponsored`.

Layout: height 28, padding 4 vertical / 8 horizontal, radius `small`. Fill partnerSurface, border partner 1, text `caption` in partner. Text: "Partner content" or "Sponsored".

## Toast

Props: `type` = `success` | `error`.

Layout: min height 56, padding 12 vertical / 16 horizontal, gap 12, radius `medium`, horizontal: icon (20), message (`body`, ink), action (`label`, accent).

| type | Fill | Border | Icon |
| --- | --- | --- | --- |
| success | successSurface | success, 1 | `check` |
| error | errorSurface | error, 1 | `alert` |

## TabItem

Props: `state` = `default` | `active`.

Layout: vertical, gap 4, 68x56. Icon pill 48x32, padding 4 vertical / 12 horizontal, radius `pill`, icon 24. Label `caption`.

| state | Icon pill fill | Label |
| --- | --- | --- |
| default | none | inkMuted |
| active | selectedSurface | selected |

## TabBar

Height 72, fill surface, top border `border`, padding 8 vertical / 16 horizontal, horizontal. Five TabItems in this order: Home (`home`), Explore (`explore`), Saved (`saved`), Shop (`shop`), Profile (`profile`).

## TopBar

Height 60, fill background, padding 8 vertical / 16 horizontal, horizontal, space between. Left: Back (`back` icon 24 + "Back" in `label`, ink, gap 4). Right: HelpButton.

## GuidanceResultCard

Fill surface, border `border` 1, radius `medium`, padding 24, vertical, gap 12.
- Eyebrow "YOUR GUIDANCE" in `label`, color `highlight`.
- Headline in `heading`, ink.
- Subtitle in `body`, inkMuted.
- "Why this fits you" link: `label` in accent + `arrow` icon (20), gap 4.

## ProductCard

Width 164, fill surface, border `border` 1, radius `medium`, padding 12, vertical, gap 8.
- Image area 140x120, fill surfaceWarm, radius `small`.
- Brand line `caption`, inkMuted. Product name `label`, ink.
- Fit tag: fill successSurface, radius `small`, padding 4 / 8, text `caption` ink ("May fit your guidance").
- "View product" in `label`, accent.

## HelpPanel

Bottom sheet. Fill surface, top border `border`, radius `medium` (top corners), padding 24, vertical, gap 16.
- Title "Need help?" in `heading`, ink.
- Body in `body`, ink.
- A secondary Button (full width).
- "Close" in `label`, accent.

## Home v2 components (Nov 25, 2026, not in Figma yet)

Built for Home v2 "Editorial Care". Esme should add them to Figma under the same names. All use `makeStyles`, follow light and dark, keep targets at 44 x 44 and draw a 2 px `accent` focus outline on the web. Tokens marked PROVISIONAL in `constants/tokens.ts` need Esme's review before main.

| Component | Props | Look |
| --- | --- | --- |
| `SectionHeader` | `title`, `eyebrow?`, `actionLabel?`, `onAction?`, `tone` = `page` \| `partnerBand` | `heading` title, optional `eyebrow` caps line in `highlight`, link in `label` + `arrow` (20) in `accent`. Wraps so the link drops under the title at large text |
| `FeatureCard` | `title`, `onPress`, `actionLabel`, `eyebrow?`, `body?`, `art?`, `artRatio?` | Fill `featureSurface`, radius `medium`, padding 24 (top and sides), `shadowPaper`. Eyebrow `featureEyebrow`, title `heading` and body `body` in `onFeature`, full width. Below: pill (`onFeature` fill, `featureSurface` text) on the left, art slot (96 to 144 wide, `artRatio`) running to the card's right and bottom edges; the art moves under the pill only when under 96 px is left. The whole card is one button |
| `CareAreaTile` | `label`, `art`, `onPress` | Fill `surface`, border `border`, radius `medium`, `shadowLift`. Art fills a 240:276 frame (`surfaceWarm` behind) edge to edge across the top, then the label in `caption` semibold, centered, wrapping to any number of lines; tiles in a row stretch to the tallest |
| `ContinuationBand` | `title`, `icon`, `onPress`, `detail?`, `actionLabel?`, `secondary?` | Fill `continueSurface`, radius `medium`, a `blueBold` wave in the corner. Icon in a 48 circle, title `editorialTitle`. Unfinished items get an `accent` pill; places to revisit get a round `accent` arrow. Optional quieter second row |
| `EditorialProductCard` | `product`, `onPress` | Fill `surface`, radius `medium`, `shadowLift`. 120 framed art, product type as `eyebrow`, name `editorialTitle`, brand `caption` |
| `GuideRow` | `title`, `eyebrow`, `art`, `onPress`, `divider?` | A row, not a card: 72 arch-topped `ArtFrame`, `eyebrow` in `highlight`, `editorialTitle` title, 44 round arrow. Line under each row but the last |
| `EmptyState` | `body`, `title?`, `art?`, `actionLabel?`, `onAction?` | Fill `surfaceWarm`, radius `medium`, padding 16, secondary Button |
| `Skeleton` | `height`, `width?`, `shape` = `small` \| `medium` \| `pill` | Fill `disabledSurface`. Never animates |
| `ArtFrame` | `source`, `fit`, `shape` = `rounded` \| `arch`, `style` | Fill `surfaceWarm`, border `border`, radius `medium` (arch: pill top corners). For light-only library art on dark pages |

Restyled: `HomeHeader` (logo, greeting on the page color, bell and profile on a clear page; a 120 x 120 art slot beside the greeting, cropped by the screen's right edge, empty until the final art arrives and hidden for long names; first names with a word over 11 letters use `heading` instead of `display` so they wrap between words) and `PartnerHighlightCard` (144 wide, `shadowLift`, label on one line). Partner Highlights on Home is an inset `partnerBand` card with padding 16 and a 72 x 72 art slot beside its title. `SwipeRow` has a new optional `header` slot; without it, it looks as before.

## SettingRow (Dec 1, 2026 blend)

- One on/off setting: icon circle (graphic tint, decoration only), title, optional detail, and the phone's own `Switch`.
- Used on Profile › Notifications and Profile › Privacy. The switch carries the meaning and sets `accessibilityState.checked`.
