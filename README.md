# Nyash Shared Design System

Dark-only design system for my apps: one hue → OKLCH layers, near-square corners, compact controls, Inter, Svelte 5 components.

- **Theme editor** (`bun run dev`, then `/`): change the knobs, any color, radii, sizes and text, watch the tracker demo restyle on phone and desktop, then **Copy CSS**.
- **Gallery** (`/gallery`): every component and state.
- **Specs**: `docs/superpowers/specs/2026-12-02-design-system-design.md`, theming: `docs/superpowers/specs/2026-12-03-theming-design.md`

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

/* paste the block from the theme editor's Copy CSS (only what differs from the defaults) */
:root {
	--step: 6;
	--k: 0.0013;
}
```

`theme.css` already points Tailwind at the package's components (`@source`), so no extra config is needed. If the app pre-bundles dependencies (Vite), exclude Svelte component libraries: `optimizeDeps: { exclude: ['nyash-shared-design-system', 'bits-ui'] }`.

```svelte
<script>
	import { AppShell, Button, Card, CurrencyInput } from 'nyash-shared-design-system';
</script>
```

## Theming

Every visual value is a CSS variable (a token) that can change while the app runs. Components only read tokens.

| Group | Tokens | Set by |
|---|---|---|
| Knobs | `--hue`, `--step`, `--k`, `--base` (layer `L = base + step·n`, `C = L·k`) | editor, Custom picker |
| Colors | `--crust`, `--surface`, `--layer-1…5`, `--text`, `--text-muted`, `--accent`, `--on-accent` | editor, presets, picker |
| Shape & size | `--small-radius`, `--control-radius`, `--container-radius`, `--control-height`, `--control-py`, `--control-px`, `--card-padding`, `--row-py`, `--row-px` | editor |
| Text | scale `--text-<style>-size / -line-height / -weight` (page-title … overline) and roles `button`, `input`, `option`, `tab`, `badge`, `title`, `subtitle` (each follows a scale step unless set) | editor |
| Fixed | status and category colors, motion | the library |

Tailwind classes stay the same (`bg-layer-2`, `text-muted`, `rounded-control`, `text-button`…).

### Give an app its look

Open the editor (`/`), change what you want, **Copy CSS**, and paste it after the `theme.css` import. **Import** loads a pasted block back in to keep editing it later.

### Let users pick a theme (optional)

Apps that skip this just use their pasted block. To offer presets (Default, Gruvbox Material…) and Custom sliders on the device:

```ts
// src/lib/theme.svelte.ts
import { createThemeStore } from 'nyash-shared-design-system/theme';
export const theme = createThemeStore({ key: 'app.theme' }); // a key unique to the app
```

Import that file in the root `+layout.svelte` (`import '$lib/theme.svelte';`) so the store runs on every page and refreshes a saved theme after a library update, not only on Settings.

```svelte
<!-- Settings page -->
<Card class="flex flex-col gap-3">
	<h2 class="text-card-title">Theme</h2>
	<ThemeSettings {theme} />
</Card>
```

Apply the saved theme before the page draws: paste the output of `themeScript('app.theme')` into `src/app.html`'s `<head>` (it has no theme logic, so it never needs updating). For `app.theme` it is:

```html
<script>
	(function(){try{var s=JSON.parse(localStorage.getItem("app.theme"));if(!s||typeof s.vars!=='object'||!s.vars)return;var r=document.documentElement;for(var k in s.vars)if(k.slice(0,2)==='--')r.style.setProperty(k,String(s.vars[k]));}catch(e){}})();
</script>
```

Presets only change colors, never the app's sizes or radii. The choice is saved on the device (`localStorage`); pass `storage: { load, save }` to keep it elsewhere.

### Add a library preset

In the editor, **Copy theme object**, give it an id and label, and add it to `src/lib/theme/presets.ts`. Every app that updates the package gets it in its picker.

## Components

| Group | Components |
|---|---|
| Actions & inputs | `Button` (primary · secondary · ghost · danger · soft), `Input`, `Field`, `CurrencyInput` (ATM-style, cents), `NumberInput`, `SegmentedToggle`, `Select`, `Combobox`, `DatePicker`, `MonthPicker` |
| Overlays | `Modal` (dialog on desktop, bottom sheet on phones), `Popover`, `Menu`, `Toaster` + `toast()` |
| Display | `Card`, `StatTile`, `ProgressBar`, `Badge`, `Banner`, `ListGroup`, `ListRow`, `EmptyState`, `PageHeader` |
| Layout | `AppShell` (sidebar ≥ 768px; tab bar + floating New below) |
| Charts | `BarList`, `ColumnChart`, `Donut`, `ChartToggle` |
| Theming | `ThemeSettings`, `createThemeStore`, `themeScript`, `resolveTheme`, `applyVars`, `PRESETS`, `TOKENS` (also from `nyash-shared-design-system/theme`) |
| Helpers | layer/status math, `formatCents`, `donutSegments`, `cn`, level and tone maps |

## The rules (short)

- **Layers:** `L = base + step·n` (base 12), `C = L·k`. The page is `surface`; `crust` is only for recessed chrome (sidebar, tab bar).
- **Nesting:** everything sits one layer above its container. Components do this themselves; overlays start at layer-2.
- **Rings:** only on keyboard focus, plus text inputs on hover/focus. Cards, tiles and rows can opt in with `ring`. Buttons never get one on hover.
- **Hover:** secondary/ghost buttons and rows go one layer up; primary darkens (`brightness(0.85)`).
- **Tints:** color text on the same color at 10% alpha. Never `color-mix` a color with a layer.
- **Shape:** radius 0 / 2 / 4 (small / controls / containers); controls 28px, 13px text, button sides = 2 × top/bottom.
- **Status colors:** danger 25, warning 85, success 150 at the accent's L and C, boosted when the hue is close. **Categories:** `cat-1…8`, fixed hues.

## Develop

```bash
bun run dev       # theme editor + gallery
bun run test      # node + Chromium component tests
bun run check     # svelte-check
bun run package   # dist/ + publint
```
