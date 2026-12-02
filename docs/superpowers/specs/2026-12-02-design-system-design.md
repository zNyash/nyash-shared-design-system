# Nyash Shared Design System: design

**Date:** 2026-12-02 · **Status:** draft, waiting for the user's approval
**Mockups:** `.superpowers/brainstorm/` (rounds 1–15; the most current are `rings-round-15.html` for layout/layers, `type-round-11.html` for type, and `colors-round-7.html` for status and category colors)

## 1. Intent

The user builds a lot of apps and wants one visual style for most of them. Each app shouldn't re-decide colors, density and components, and the result shouldn't look like generic AI-generated UI (rounded corners everywhere, roomy padding, soft and anonymous). The style already exists informally in BR_Skins_Hub (`~/Projects/BR_Skins_Hub/src/routes/layout.css`). This project formalizes it, fixes its inconsistencies (hand-picked layer values, shadcn leftovers) and packages it so every new app starts from it.

The first app to use it is an **installment and expense tracker** (BRL, credit card statements, installments). Its needs decide which components the first version must include.

**Success looks like:**
- A new SvelteKit app can install the package, import one CSS file, set three variables (`--hue`, `--step`, `--k`) and get the full look.
- It also gets ready components for everything the tracker needs.
- Before starting an app, the user can open the **tuning playground**, drag sliders and see the whole system update live, then copy the three values.

## 2. Goals, non-goals, anti-goals

**Goals**
- Tokens: color layers computed from a formula, status and category colors, text scale, spacing, radius, shadows, focus.
- Svelte 5 components built on those tokens, covering the tracker's needs (section 6).
- A tuning playground and component gallery in the same repo.
- One place to fix things: updating the package updates every app.

**Non-goals**
- Light mode. **Dark only, always.** Don't build theme switching or light tokens.
- i18n. Component text defaults are English. Currency formatting is passed in by the app.
- Building the installment tracker itself. That's a separate project and spec; this one only delivers what it needs.
- Publishing to the public npm registry.
- Supporting other frameworks (React etc.).

**Anti-goals** (a technically working result that looks like any of these is a failure)
- Rounded, pill-shaped or "friendly" components, and roomy padding.
- Rings or borders on everything. Rings are a special case (section 4.6).
- Muddy colors from mixing hues (section 4.4).
- Components that each app copies and edits until they drift apart.

## 3. Approach

Three options were considered:

| | Approach | Trade-off |
|---|---|---|
| **A (picked)** | **One shared package**: `theme.css` + Svelte components + playground in one repo. Apps install it as a git dependency. | A fix in one place reaches every app. Changing a component for a single app means adding an option or variant to the package. |
| B | A personal shadcn-svelte registry. Apps copy the components in (the BR_Skins_Hub workflow). | Each app can freely edit its copies, but the copies drift and fixes don't spread. |
| C | Only `theme.css`; each app writes its own components. | The least to build, but every app reimplements components and re-decides the rules. |

**The user picked A**, because the system is meant for most of their apps and fixes should spread. Having the playground in the same repo also delivers the required tuning page.

## 4. The visual language (decided)

All of this was decided with the user through mockups. Treat it as fixed. Values marked *knob* are meant to be tuned per app.

### 4.1 Theme inputs (per app)

| variable | meaning | system default | installment tracker |
|---|---|---|---|
| `--hue` | primary hue (0–360) | 250 | the user picks it in the playground |
| `--step` | lightness step between layers, in L% | 5 | **6** |
| `--k` | chroma multiplier | 0.0011 | **0.0013** |

### 4.2 Layers

There are seven layers. Index `n` runs from 0 to 6: crust, surface, layer-1, layer-2, layer-3, layer-4, layer-5.

```
L(n) = 12 + step × n          (in %)
C(n) = L(n) × k               (L as a number, e.g. 18 × 0.0013)
color(n) = oklch(L(n)% C(n) hue)
```

These must be **computed in CSS** from the three variables, not hard-coded, so that changing a variable restyles everything live.

**Roles:**
- **`surface` is the page background.** `crust` is one step *below* it and is only for recessed chrome: the desktop sidebar, the phone bottom tab bar, a header strip. Never use crust as the page.
- **Nesting rule: anything placed inside a container sits one layer above it.** The page (surface) holds cards (layer-1), which hold inputs, secondary buttons and nested tiles (layer-2), and so on. A secondary button is never the same color as what it sits on. Components should handle this themselves (see 9.2).
- Text `oklch(92% 0.02 hue)`, muted text `oklch(70% 0.03 hue)`.

### 4.3 Accent and status colors

- **Accent:** `oklch(75% 0.16 hue)`. Text on it: `oklch(16% 0.06 hue)`.
- **Status colors** use the same L and C as the accent, at fixed hues: **danger 25**, **warning 85**, **success 150**. The accent doubles as "info". Text on each: `oklch(16% 0.06 <its hue>)`.
- **Collision boost:** if the primary hue is within 30° of a status hue, that status color's chroma rises so it stays distinct from the accent:
  `d = circular distance(hue, statusHue)`, `C = 0.16 + 0.02 × max(0, 1 − d/30)` (0.18 at most).

### 4.4 Category (chart) palette

- 8 fixed hues, 45° apart: **25, 70, 110, 155, 200, 245, 290, 335**, at `oklch(72% 0.12 H)`. They're calmer than the status colors and **never change with the primary hue**.
- The package exposes them as generic `cat-1` … `cat-8`. Apps map their own meanings onto them. For example, the tracker uses Food, Groceries, Transport, Health, Bills, Shopping, Fun and Other, in that order.
- Charts use these colors for their series.

### 4.5 Tints

Badges, soft buttons and banners use a **color plus a transparent version of the same color**:
- The text or icon uses the color.
- The background is the **same color at 10% alpha**: `oklch(from var(--c) l c h / 0.10)`.
- An outline, where one is needed (e.g. a banner), uses about 35% alpha.
- **Never** `color-mix(in oklch, <color>, <layer>)`. It blends hues and gives muddy results, which the user rejected.

### 4.6 Rings, focus, hover

Rings are 1px outer rings (box-shadow, Tailwind `ring` style, no layout shift). **In general a ring appears only for keyboard focus (`:focus-visible`).** There are two exceptions:
- **Text inputs:** also show a ring on hover and while focused (the user's decision).
- **Opt-in:** components that can be containers (Card, Stat tile, list row) take an opt-in prop for a ring in special cases where one looks right (e.g. a selectable card). It's off by default.

| element | at rest | hover | keyboard focus (`:focus-visible`) |
|---|---|---|---|
| Text inputs (search, form fields) | none | primary ring | primary ring (also while focused by mouse/typing) |
| Primary button | none | `filter: brightness(0.85)`, no ring | primary ring |
| Secondary / ghost button | none | background one layer up | primary ring |
| Cards, tiles, panels | none, no shadow (ring only if opted in) | none | primary ring if focusable |
| List rows (even clickable) | none | background one layer up | primary ring |
| Sidebar item | none | background = surface | primary ring |
| Selected sidebar item | layer-1 + 2px inset accent bar on the left + accent icon | same | primary ring |

Mouse clicks and taps never leave a focus ring on buttons, rows or sidebar items. Only text inputs show a ring while focused.

### 4.7 Shapes, density, spacing

- **Radius:** 0 for small things (badges, progress bars, chart bars, color dots) · **2px** for controls (buttons, inputs, toggles, list-row hover, menu items) · **4px** for containers (cards, dialogs, popovers, sheets).
- **Density:** controls are **28px** tall with 13px text. Button padding is always **sides = 2 × top/bottom** (5px / 10px).
- **List rows:** 6px top/bottom, 8px left/right, with a −8px side margin so the text lines up with the card edge while the hover background extends past it.
- **Spacing scale (4px grid plus a 2px half-step):** 2 · 4 · 6 · 8 · 12 · 16 · 24 · 32. This matches Tailwind's default `--spacing: 0.25rem` steps 0.5/1/1.5/2/3/4/6/8.
  - 2: inside badges, between segmented-toggle segments
  - 4: label to input
  - 6: icon to text
  - 8: controls in a row, tiles, gaps inside cards
  - 12: card padding, between form fields
  - 16: between cards/sections, phone page padding
  - 24: desktop page padding
  - 32: rare (empty states)

### 4.8 Typography

**Inter** (variable), with **tabular figures** on everywhere numbers appear.

| token | size / line-height (px) | weight | notes |
|---|---|---|---|
| page-title | 24 / 32 | 600 | |
| section-title | 16 / 22 | 600 | |
| card-title | 14 / 20 | 600 | |
| value | 28 / 34 | 700 | the biggest thing on screen (e.g. statement total) |
| value-sm | 15 / 20 | 600 | stat-tile amounts |
| body | 13 / 18 | 400 | |
| body-strong | 13 / 18 | 500 | |
| label | 12 / 16 | 500 | muted |
| caption | 11 / 14 | 400 | muted |
| overline | 11 / 14 | 600 | uppercase, +0.05em, muted |

### 4.9 Shadows (from BR_Skins_Hub)

- `--shadow-float: 0 8px 32px oklch(0% 0 0 / 0.6)`: anything floating (popovers, menus, selects, toasts, dialogs, bottom sheets, the floating New button).
- `--shadow-bar: 0 1px 8px var(--crust)`: sticky headers. The bottom tab bar uses the same shadow pointing up (`0 -1px 8px`).
- Cards and tiles never get a shadow.

### 4.10 Icons and charts

- **Icons:** Lucide.
- **Charts:** series use the category palette. Use bars or a pie/donut depending on context. Where both make sense, a small segmented toggle switches between them. Bars have square ends (radius 0).

### 4.11 Motion (added after v1 review)

Every value is a CSS variable in `theme.css` (`--motion-*`), so apps and the `/motion` page can tune them.

| element | motion |
|---|---|
| Segmented toggle | one selected background slides and resizes to the clicked segment (`--motion-slide`, 180ms); enabled↔disabled fades opacity over 150ms |
| Hover on rows, buttons, sidebar | instant |
| Modal (desktop) | scale 0.95 → 1 and opacity 0.5 → 1, 150ms |
| Modal (phone) | drawer slides up from the bottom edge |
| Popover, click mode | fade |
| Popover, hover mode | rises from below (100% of its height) with opacity 0.5 → 1, 150ms; closes 120ms after the pointer leaves |
| Select, Menu | grow down (or up when flipped) from empty until every option shows |
| Everything else (pickers, autocomplete, backdrop) | quick fade |
| Toast | no motion change; default cursor and no text selection |

Ease: `cubic-bezier(0.16, 1, 0.3, 1)`, except small overlays opening (dropdowns, popovers, fade-ins), which use `--motion-ease-in: cubic-bezier(0.5, 1, 0.89, 1)` so the movement is visible instead of done in the first frame. `prefers-reduced-motion: reduce` makes all of it near-instant.

## 5. Package shape

- **One repo** (this folder) containing a SvelteKit **library** project:
  - `src/lib` is the published package: `theme.css` plus the components.
  - `src/routes` is the playground and component gallery.
- **Stack:** Svelte 5 (runes), TypeScript, Tailwind CSS 4, bits-ui for accessible behavior (dialogs, selects, popovers, comboboxes, focus trapping), Lucide (`@lucide/svelte`), Inter via `@fontsource-variable/inter`, bun. This is the same family as BR_Skins_Hub.
- **How apps use it:**
  1. Install as a git dependency.
  2. In the app's main CSS: `@import "tailwindcss"; @import "<package>/theme.css";`, plus whatever `@source` line Tailwind 4 needs to find the classes used inside the package's components.
  3. Set `--hue`, `--step` and `--k` on `:root`.
  4. Import components from the package.
- **`theme.css`** defines the computed colors as CSS variables and registers them with Tailwind 4 (`@theme`). Apps can then write classes like `bg-layer-1`, `text-muted`, `text-cat-3`, `rounded-control`, `text-value`, `shadow-float` instead of raw values. The package exposes tokens **by role** (layers, accent, status, cat-1…8, text styles, radius roles, shadows). Exact class names are left to the builder, but they must follow the vocabulary in section 4.
- It also sets the base styles: Inter, tabular numbers, page background = surface, text color, scrollbar styling in the accent like BR_Skins_Hub, and `color-scheme: dark`.

## 6. Components, version 1

The list is driven by the installment tracker, with each component made generic. Each one follows section 4 (layers, nesting, rings, density). Variants are listed where they were discussed.

**Actions and inputs**
- **Button**: primary · secondary · ghost · danger (filled with the danger color) · soft (tint). Optional icon on either side, plus an icon-only form. Sizes: default 28px only, for now.
- **Input**: text input, with optional leading icon (search).
- **Field**: label (label style) + control + optional hint/error caption, 4px apart.
- **Currency input**: the value is a number in cents. The display is formatted by an `Intl.NumberFormat` locale and currency the app passes in (the tracker passes `pt-BR` / `BRL`, giving "R$ 1.240,50"). It's bindable both ways, so the app can link "total" and "each installment" fields. Editing is **ATM-style** (the user's decision): digits fill from the right, so typing 1, 2, 4, 0, 5, 0 shows R$ 0,01 → R$ 0,12 → … → R$ 1.240,50. Backspace removes the last digit. There's no separator typing, and it uses `inputmode="numeric"` so phones show a number pad. Empty means 0. Negative values aren't supported in v1.
- **Number input / stepper**: for the installment count.
- **Segmented toggle**: 2–4 options, single choice. Used for Expense | Installment, Credit | Debit and the chart-type toggle. It supports disabling one option (Installment forces Credit).
- **Select / dropdown**: e.g. the bank/card picker.
- **Autocomplete (combobox)**: free text plus suggestions the app supplies (places typed before).
- **Date picker**: day precision, plus a month-only mode.

**Overlays**
- **Modal**: **one component that shows as a centered dialog on desktop and a bottom sheet on phone**, so the "New" form is written once. Includes a title, a close button and a footer for actions.
- **Popover / menu**.
- **Toast**.

**Display**
- **Card**: container, layer-1 by default, following the nesting rule.
- **Stat tile**: label + value (value or value-sm) + optional progress bar + caption. The statement total uses it, with the limit bar.
- **Progress bar**: square ends, accent or status color.
- **Badge / tag**: tint style, any status or category color. Square (radius 0).
- **Banner**: tint style, with an icon, for warnings like "statement closes in 3 days".
- **List**: overline group headers (e.g. "Today", "Yesterday"), plus **list rows** with an optional leading tinted icon square, a title + caption, and a right-aligned amount. Hover is one layer up, and the row can be clickable.
- **Empty state**.

**Navigation / layout**
- **App shell**: one component that switches by screen width.
  - **Desktop:** a 200px **sidebar** on crust, with a primary "New" button at the top, nav items, a divider, secondary nav items and an optional slot at the bottom (e.g. the "closes in 8 days" card).
  - **Phone:** a **bottom tab bar** on crust with 2–5 tabs, plus a **floating "+ New" button** with a label, above the tab bar on the right, using shadow-float.
- **Page header**: page title + actions. It's sticky on phone, with shadow-bar.

**Charts**
- **Bar list**: a labeled horizontal bar per item, with amounts, sorted.
- **Column chart**: e.g. installment commitments for the next 6 statements, with the current one highlighted in the accent.
- **Donut / pie**.
- **Chart toggle**: the segmented toggle wired to switch between bar list and donut.

## 7. The tuning playground (required)

A route in this repo the user opens before starting each app:
- **Sliders** for hue, step and k (the controls from brainstorm rounds 13–15). Everything on the page updates live.
- **A swatch strip** of all 7 layers, showing their L and C values.
- **A nesting demo:** surface → card → input/secondary button → nested tile.
- **Status and category colors** shown as swatches, badges, a banner and a chart, including the collision boost as the hue slider passes 25, 85 and 150.
- **Sample screens:** the tracker's Home on a phone frame (tab bar + floating New) and on a desktop frame (sidebar), plus an open modal and a menu, so overlays and shadows are visible.
- **A copy button** that outputs the CSS to paste into an app, e.g. `:root { --hue: 250; --step: 6; --k: 0.0013; }`.

A second route, **component gallery**, shows every component in every variant and state (rest, hover, focus-visible, disabled, selected).

## 8. Constraints

- **Dark only.** Set `color-scheme: dark`.
- **Target runtimes:** current Chromium/Firefox/Safari, plus Tauri 2 webviews (Android System WebView, desktop WebKitGTK on Linux, WebView2 on Windows). The color math relies on `oklch()`, `calc()` inside color functions, and relative color syntax (`oklch(from …)`), all available in these.
- **Accessibility:** keyboard navigable, focus-visible rings, bits-ui handling ARIA and focus trapping in overlays, and touch targets that are usable on phones even though controls are 28px tall (see 9.4).
- Visual changes to anything in section 4 need the user's sign-off. This is their personal style.

## 9. Decided by the builder (marked as my calls; the user can override)

1. **Class and token names, and file layout inside `src/lib`.** Follow section 4's vocabulary (crust, surface, layer-N, accent, danger/warning/success, cat-N, page-title … overline, control/container radius, float/bar shadows).
2. **How the nesting rule is applied:** either automatic (containers expose their own layer level, e.g. through a CSS variable or Svelte context, and children render one above it) or explicit props. My call: automatic, because the rule should hold without the app having to remember it. An explicit override prop is fine to add.
3. **The status-color collision boost:** in pure CSS if `abs()`/`mod()` work in all target runtimes, otherwise a tiny exported TS helper that writes the boosted status variables when the hue is set. Either is fine as long as changing `--hue` live (as in the playground) updates them.
4. **Touch targets:** on phones, keep the 28px visual height but extend the hit area to about 40px with padding or a pseudo-element, rather than making controls taller.
5. **Phone/desktop breakpoint** for the app shell and modal: around 768px.
6. **Chart rendering:** hand-written SVG Svelte components or a Svelte chart library (e.g. LayerChart). Whichever is used, colors, radius and type must come from the tokens.
7. **Testing:** the gallery and playground serve as visual checks. Add component tests where there's logic (currency formatting/parsing, the segmented toggle's disabled-option rule).
8. **Package name and versioning** (git tags).
9. **Visuals the user didn't decide** (date picker, select, combobox, toast, modal backdrop, sheet handle, dividers, disabled and error states, chart highlight): the builder designs them by section 4's principles (flat, near-square, layers not rings, tints for color, compact). The mockups in `.superpowers/brainstorm/` are a reference, not pixel specs. Section 4 is binding. **Review checkpoints:** the user reviews the gallery twice, after the core set (tokens, playground, buttons, inputs, card, list) and after overlays and charts, before the plan moves on.
10. **Overlay layers:** popovers, menus, selects, dialogs, sheets and toasts sit on **layer-2** (as in BR_Skins_Hub) with shadow-float, and their contents nest from there (an input in the "New" modal is layer-3). The nesting level must survive portals, so each overlay sets its layer level on its own root (for example a `--level` CSS variable) rather than relying on Svelte context from the trigger.
11. **Linked total ↔ per-installment fields** are **app logic** (the tracker), not the package. The package only ships a currency input with two-way binding; rounding rules live in the tracker spec.
12. **Runtimes:** only current versions of the targets are supported (the user runs a rolling Linux distro and current Android). No fallbacks for browsers that lack relative color syntax or `calc()` in color functions.

## 10. Name and repo

- **Name:** Nyash Shared Design System. The package/repo slug is `nyash-shared-design-system`.
- **Repo:** this folder, `~/Projects/nyash-shared-design-system`, as its own git repo. The remote host for git-dependency installs isn't set yet; it's only needed when the first app installs the package, and a local `file:`/link install works until then.
