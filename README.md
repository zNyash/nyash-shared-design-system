# Nyash Shared Design System

Dark-only design system for my apps: one hue → OKLCH layers, near-square corners, compact controls, Inter, Svelte 5 components.

- **Playground** (`bun run dev`, then `/`): drag hue / step / k, see every layer and the tracker demo on phone and desktop, then **Copy CSS**.
- **Gallery** (`/gallery`): every component and state.
- **Spec**: `docs/superpowers/specs/2026-12-02-design-system-design.md`

## Install in an app

```bash
bun add github:<user>/nyash-shared-design-system
```

Until it's on a remote, link the local folder instead:

```bash
bun add file:../nyash-shared-design-system
```

In the app's main CSS, in this order:

```css
@import 'tailwindcss';
@import 'nyash-shared-design-system/theme.css';

/* paste the block from the playground's Copy CSS */
:root {
	--hue: 250;
	--step: 6;
	--k: 0.0013;
	--danger-c: 0.16;
	--warning-c: 0.16;
	--success-c: 0.16;
}
```

`theme.css` already points Tailwind at the package's components (`@source`), so no extra config is needed. If the app pre-bundles dependencies (Vite), exclude Svelte component libraries: `optimizeDeps: { exclude: ['nyash-shared-design-system', 'bits-ui'] }`.

```svelte
<script>
	import { AppShell, Button, Card, CurrencyInput } from 'nyash-shared-design-system';
</script>
```

## Components

| Group | Components |
|---|---|
| Actions & inputs | `Button` (primary · secondary · ghost · danger · soft), `Input`, `Field`, `CurrencyInput` (ATM-style, cents), `NumberInput`, `SegmentedToggle`, `Select`, `Combobox`, `DatePicker`, `MonthPicker` |
| Overlays | `Modal` (dialog on desktop, bottom sheet on phones), `Popover`, `Menu`, `Toaster` + `toast()` |
| Display | `Card`, `StatTile`, `ProgressBar`, `Badge`, `Banner`, `ListGroup`, `ListRow`, `EmptyState`, `PageHeader` |
| Layout | `AppShell` (sidebar ≥ 768px; tab bar + floating New below) |
| Charts | `BarList`, `ColumnChart`, `Donut`, `ChartToggle` |
| Helpers | `applyTheme`, `themeCss`, `themeVars`, layer/status math, `formatCents`, `donutSegments`, `cn`, level and tone maps |

## The rules (short)

- **Layers:** `L = 12 + step·n`, `C = L·k`. The page is `surface`; `crust` is only for recessed chrome (sidebar, tab bar).
- **Nesting:** everything sits one layer above its container. Components do this themselves; overlays start at layer-2.
- **Rings:** only on keyboard focus, plus text inputs on hover/focus. Cards, tiles and rows can opt in with `ring`. Buttons never get one on hover.
- **Hover:** secondary/ghost buttons and rows go one layer up; primary darkens (`brightness(0.85)`).
- **Tints:** color text on the same color at 10% alpha. Never `color-mix` a color with a layer.
- **Shape:** radius 0 / 2 / 4 (small / controls / containers); controls 28px, 13px text, button sides = 2 × top/bottom.
- **Status colors:** danger 25, warning 85, success 150 at the accent's L and C, boosted when the hue is close. **Categories:** `cat-1…8`, fixed hues.

## Develop

```bash
bun run dev       # playground + gallery
bun run test      # node + Chromium component tests
bun run check     # svelte-check
bun run package   # dist/ + publint
```
