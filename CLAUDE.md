# Nyash Shared Design System

A reusable design system for most of the user's apps. **Status: v1.1 (theming)** built 2026-12-03 on branch `plan/theming`: every visual value is a runtime token, `/` is a live theme editor, and apps can opt into a device theme picker. v1 was built 2026-12-02. Code lives in `src/lib`; README has the install and theming steps. Mockups from the sessions are in `.superpowers/brainstorm/`. The repo is public; the package name may change later (it only appears in `package.json` and the docs).

Stack for the apps that use it: SvelteKit + TypeScript. Web-first, packaged with Tauri 2 (Android/desktop), with a PWA as fallback. Style reference: `~/Projects/BR_Skins_Hub/src/routes/layout.css`.

## Locked decisions

**Theme:** dark mode only, never light. One primary `--hue` drives everything.

**Layers:** crust, surface, layer-1 … layer-5
- `L = base + step × n` (base 12% by default, n = 0 crust … 6 layer-5). `--base` is a knob too.
- `C = L × k`, with a single knob **k = 0.0011** (the chroma multiplier, the same as BR_Skins_Hub). It's linear, and can be tuned per app. This replaced the earlier `min(L × 0.0015, 0.030)` cap, which looked too saturated on cards (round 13).
- **Step and k are per-app knobs.** The system default is step 5 / k 0.0011. **The installment tracker uses step 6 / k 0.0013.**
- **Tuning playground (required deliverable):** the design system must ship a ready page with hue, step and k sliders that shows every layer, nested components, the sidebar, lists and overlays. The user tunes step and k there before starting each app (like brainstorm rounds 13–14).
- **Nesting rule:** anything placed inside a container sits **one layer above it**.
  - surface → layer-1 → layer-2 → …
  - Search bars, secondary buttons, nested cards and tiles all follow this.
  - Secondary buttons are never the same color as their container.
  - Ghost buttons stay transparent and show the layer above on hover.
  - Sidebar/tab bar sit on crust, so their items' hover uses surface.
  - **Selected sidebar item = layer-1** (two steps above crust), so it's clearly brighter than static things in the sidebar (e.g. the "closes in N days" card on surface).
- **List rows:** 6px top/bottom and 8px left/right padding, with a -8px side margin so the text stays aligned with the card while the hover background bleeds past it. 2px radius on hover.
- **Page background = `surface`**, not crust. Cards sit one step up (layer-1), so they stay close to the page. The layer step does the separating; there are no rings. `crust` is one step *below* the surface, for recessed chrome (sidebar, bottom tab bar, top header strip). Never use crust as the page.
- Text `oklch(92% 0.02 H)`, muted `oklch(70% 0.03 H)` (variable `--text-muted`; the Tailwind class is still `text-muted`).

**Accent:** `oklch(75% 0.16 H)`, with text on it at `oklch(16% 0.06 H)`. Primary buttons never get a ring. Their hover is `filter: brightness(0.85)`.

**Status colors:** same L and C as the accent, at fixed hues. Danger H25, warning H85, success H150. The accent doubles as "info".
- When the primary hue is within 30° of a status hue, that status color's chroma goes up: `C = 0.16 + 0.02 × max(0, 1 − d/30)` (0.18 at most).

**Category colors:** 8 fixed hues 45° apart at `oklch(72% ~0.12 H)`, calmer than the status colors. They never change with the primary hue.
- Food 25 · Groceries 70 · Transport 110 · Health 155 · Bills 200 · Shopping 245 · Fun 290 · Other 335

**Tints** (badges, soft buttons, banners): the text is the color. The background is the **same color at 10% alpha**, `oklch(from var(--c) l c h / 0.10)`. Outlines use the same color at about 35% alpha.
- Never use `color-mix(in oklch, color, layer)`. It blends the hues and gives muddy colors.

**Radius:** 0 for small things (badges, bars) · 2 for controls · 4 for containers.

**Density:** controls are 28px tall with 13px text. Button padding: sides = 2 × top/bottom (5px / 10px).

**Rings are for special cases only** (decided in round 15, for consistency). They're always 1px, drawn as an outer ring (Tailwind `ring` style) so layout never shifts. **In general they appear only on keyboard focus.** Exceptions: text inputs (below), plus an opt-in ring for specific cards or tiles where it looks right (off by default).
- **Text inputs (search, form fields):** a primary ring on hover and focus, never at rest. This is the main place rings appear.
- **Buttons (secondary, ghost, primary):** no ring ever.
  - Secondary/ghost hover = background one layer up.
  - Primary hover = `brightness(0.85)`.
- **Containers (cards, tiles, panels):** no rings. The nesting layer separates them.
- **List rows:** no rings. Hover = background one layer up.
- **Keyboard focus:** every focusable element gets a 1px primary ring on `:focus-visible` only (keyboard), never on mouse click or tap.
- **Sidebar:** no rings (option A1). Hover = surface. Selected = layer-1 + 2px inset accent bar on the left + accent icon.

**Shadows** (copied from BR_Skins_Hub, used sparingly):
- `--shadow-float: 0 8px 32px oklch(0% 0 0 / 0.6)`: anything floating (popovers, selects, dropdowns, toasts, bottom sheets, the floating New button, floating action bars).
- `--shadow-bar: 0 1px 8px var(--crust)`: sticky headers. The bottom tab bar uses the same shadow pointing up (`0 -1px 8px`).
- Cards and tiles get no shadow; the layers do that job.

**Tokens and theming** (decided 2026-12-03, spec `docs/superpowers/specs/2026-12-03-theming-design.md`):
- Every visual value is a CSS variable that can change at runtime. Raw tokens live on `:root` in `theme.css`; Tailwind's `@theme inline` only references them (a raw name must never equal a Tailwind theme name, or it points at itself). `src/lib/theme/tokens.ts` lists them all with defaults.
- Groups: knobs (`--hue --step --k --base`), colors (`--crust --surface --layer-1…5 --text --text-muted --accent --on-accent`), shape and size (`--small-radius --control-radius --container-radius --control-height --control-py --control-px --card-padding --row-py --row-px`), text (scale `--text-<style>-size/-line-height/-weight`; roles `button input option tab badge title subtitle`, each following a scale step). Status colors, category colors and motion are never themed.
- A theme is an object (`Theme`: knobs, accent, exact colors). `resolveTheme` turns it into variables. Presets live in `src/lib/theme/presets.ts` and set **colors only**.
- Each app pastes a block from the editor (only tokens that differ from defaults) as its look. The picker (`createThemeStore` + `<ThemeSettings />` + `themeScript(key)` in `app.html`) is opt-in; the store saves the resolved variables so the pre-paint script has no theme logic.
- Gaps/spacing are not tokens yet. Idea for later: Tailwind's `--spacing` could be a single spacing-base knob.

**Font:** Inter, with tabular figures for numbers.

**Text scale** (size / line-height / weight), picked in round 11:

| token | size | line-height | weight |
|---|---|---|---|
| page-title | 24 | 32 | 600 |
| section-title | 16 | 22 | 600 |
| card-title | 14 | 20 | 600 |
| value | 28 | 34 | 700 |
| value-sm | 15 | 20 | 600 |
| body | 13 | 18 | 400 |
| body-strong | 13 | 18 | 500 |
| label | 12 | 16 | 500, muted |
| caption | 11 | 14 | 400, muted |
| overline | 11 | 14 | 600, uppercase, +0.05em, muted |

The total (value 28, bold) is the biggest thing on screen. The page title is semibold so it doesn't compete with it.

**Spacing:** a 4px grid with a 2px half-step: 2 · 4 · 6 · 8 · 12 · 16 · 24 · 32.
- 2: inside badges, between segmented-toggle buttons
- 4: label to input
- 6: icon to text
- 8: controls in a row, tiles, gaps inside cards
- 12: card padding, between form fields
- 16: between cards/sections, phone page padding
- 24: desktop page padding
- 32: rarely (empty states)

**Icons:** Lucide, as in all the user's apps.

**Charts:** series use the category colors (calm enough for charts). Pick the chart type for the context: bars or a pie/donut. Where both make sense, a small segmented toggle can switch between them.

**Motion** (switched to shadcn's animations 2026-12-03; knobs are CSS variables in `theme.css`, tuned on `/motion`). Motion belongs to the library and is never themed per app.
- Ease: `ease` (`--motion-ease`) for everything except the phone drawer. `--motion-fast` 150ms, `--motion-dialog` 200ms, `--motion-drawer` 500ms, `--motion-zoom` 0.95, `--motion-offset` 0.5rem.
- **Floating content** (Select, Menu, both Popover modes, date/month pickers, the autocomplete list): fades in from 0 and zooms from 0.95, sliding 0.5rem in from the trigger's side (`pop-from-side` utility, scaling from bits-ui's transform origin). Closing fades out and zooms to 0.95.
- **Modal, desktop:** fades in and zooms from 0.95 over 200ms; the backdrop fades. **Phone:** a drawer that slides up from the bottom edge over 500ms with vaul's curve `cubic-bezier(0.32, 0.72, 0, 1)`.
- **Popover:** `click` and `hover` modes animate the same; hover closes 120ms after the pointer leaves.
- **Segmented toggle (tabs):** ours, not shadcn's: one selected background that slides and resizes to the clicked segment (`--motion-slide` 180ms). A segment turning enabled/disabled fades its opacity over 150ms.
- **Hover states (rows, buttons, sidebar):** instant. No motion.
- **Toast:** default cursor, no text selection.
- `prefers-reduced-motion` turns all of it down to ~instant.

**Avoid the "AI look":** rounded corners and spacious padding.

## First app that will use it: installment tracker

- **Language:** English only (no i18n for now). App name: "Installments" (placeholder).
  - Terms: fatura → **statement**; fechamento → **statement closing date** ("closes 10 Dec"); vencimento → **payment due date** ("due 17 Dec"); parcela → **installment** ("4/10").
- **Currency:** BRL.
- **Navigation (picked in round 8):**
  - Phone: bottom tab bar with 2 tabs (Home · Analytics) plus a floating labeled "+ New" button above it.
  - Desktop: 200px sidebar with "New" at the top, then Home and Analytics, then Cards and Settings, and a "closes in N days" card at the bottom.
- **"New" entry:** opens a bottom sheet on the phone and a dialog on desktop.
  - Toggles: Expense | Installment, and Credit | Debit. Installment forces Credit.
  - Fields: where (autocompletes from history: iFood, Uber, Mercado Livre…) and the amount.
  - Installments: total and per-installment are linked, plus the count and the purchase date. Already-running installments get their position (e.g. 4/10) from the purchase date.
- **Analysis:** spending by place and by category.
- **Spending limit:** the user types in a monthly limit by hand (usually what they expect to earn; nothing automated). Home shows a bar of how much of the limit is used.
- **Bank/card picker:** a small dropdown at the top. It's rarely changed, since Nubank is the default.
- **Cards:** each has a closing day (fechamento da fatura) and a due day. "This period" means the current fatura.
- **Pages:** home (spent this period) and analytics (category/place, debit vs credit, future installment commitments). These may be merged.
- **Components needed:** segmented toggle, currency input, linked number fields, date/month picker, autocomplete, bottom sheet/dialog, stat tiles, transaction list, 2-tab nav, charts.

## Next topics

Theming plan: `docs/superpowers/plans/2026-12-03-theming.md` (all 9 tasks done, including the switch to shadcn's motion). Build approach picked: **A, one shared package** (theme.css + Svelte 5 components on bits-ui + playground, installed as a git dependency). Spec approved 2026-12-02: `docs/superpowers/specs/2026-12-02-design-system-design.md`. Implementation plan: `docs/superpowers/plans/2026-12-02-design-system-v1.md` (all 13 tasks done on branch `plan/design-system-v1`). The currency input is ATM-style. Package slug: `nyash-shared-design-system`.
