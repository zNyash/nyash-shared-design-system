# Built-in theming and the theme editor

Date: 2026-12-03. Status: draft, waiting for approval.

## Why

Today the installment tracker builds its own per-device theme (`src/lib/client/theme.ts`, an inline script in `app.html`, an extra `:root` block for `--base`, and a Theme card in Settings). Every new app would have to copy that. The goal is a UI library you import and use as is: the library owns the components, their behavior and their motion, while **how they look is set entirely by CSS variables (tokens)**. Each app gets its look from a block of variables made in a live editor, and can optionally let its users switch themes on their device. New themes and fixes added to the library reach every app when it updates the dependency.

The model is shadcn's tokens without shadcn's copying: components are never copied into apps.

## Goals

1. **Everything visual is a token.** Colors, radii, control sizes, paddings and text roles are CSS variables. Components read only tokens, never hard-coded sizes.
2. **Themes are objects.** One readable object defines a theme; one function turns any theme into CSS variables. The editor, the picker, `theme.set` and the export all use that function.
3. **Live theme editor** (this repo's site, grown from today's `/` playground): change knobs, any single color, radii, sizes and text roles, see the whole demo app redraw live, and copy the result.
4. **Optional in-app picker.** Apps that want it drop in `<ThemeSettings />` (preset select, Custom sliders, accent override, Reset) and get the library's presets. Apps that don't simply use their pasted block.
5. **Plug and play.** Install, import `theme.css`, paste the app's block, done. The picker adds a store and a small fixed script, nothing app-specific.

## Non-goals

- Light mode (still dark only).
- Theming status colors (danger/warning/success) or category colors. They stay fixed.
- Theming motion. Motion is the library's decision.
- Spacing/gap tokens. Deferred (see Later).
- Copying components into apps (no shadcn-style CLI).
- Syncing a user's theme across devices. Saving is per device by default; an app may plug in its own storage.

## Anti-goals

- A theme script in `app.html` that contains theme logic and must be kept in step by hand (the tracker's current problem).
- A preset changing an app's density, radius or text sizes. Presets are colors only.
- Two descriptions of the same theme (e.g. a CSS block and a TS object written separately).

## Constraints

- SvelteKit + Svelte 5 + Tailwind v4 apps; packaged with Tauri 2 and as a PWA, so it must work with static builds (no server at runtime).
- Existing locked rules in `CLAUDE.md` (layer formula, nesting, rings, tints, text scale) stay as they are. Their values become token defaults.
- The repo becomes public. The package name may change later, so the name appears in one place (`package.json`) and the docs, nowhere in code logic. Distribution stays a git dependency for now.

## Approaches considered

1. **Presets as hand-written CSS blocks** (`[data-theme="gruvbox"] { … }`), switched by an attribute. Simplest switch, but the editor, picker list and export need themes as data, so every theme would be described twice; Custom sliders still need extra code.
2. **Theme objects applied as inline variables.** *Picked.* One object per theme, one resolve function. The device saves the **resolved variable list**, so the pre-paint script only applies a saved map and never changes when themes change. Trade-off: after a library update changes a preset, a device shows the old values for one page load, then corrects itself.
3. **Objects plus a build step generating CSS blocks.** Single source and attribute switch, but adds a generation step and a generated file to keep in sync for little gain over 2.

## Design

### Token groups

| Group | Tokens | Set by |
|---|---|---|
| Knobs | `--hue`, `--step`, `--k`, `--base`; accent hue and strength | editor, Custom picker |
| Colors | `--crust`, `--surface`, `--layer-1…5`, `--text`, `--text-muted`, `--accent`, `--on-accent` | editor, presets, picker |
| Shape & size | `--radius-small` (0), `--radius-control` (2), `--radius-container` (4); `--control-height` (28px); `--control-py` / `--control-px` (5/10px); `--card-padding` (12px); `--row-py` / `--row-px` (6/8px) | editor only |
| Text | the scale (page-title … overline, unchanged) and **role tokens** components use | editor only |
| Fixed | status colors (plus their computed chroma boost), category colors, motion | library only |

- Knobs generate the colors (existing formula, now with `--base` replacing the hard-coded 12). Any color can then be set by hand, which is how fixed-color themes like Gruvbox are made.
- `--muted` is renamed `--text-muted` (Tailwind class `text-text-muted`; the builder may add a shorter alias if it reads badly).
- **Text role tokens:** each component's text points at a role, and each role defaults to a step of the scale. Initial roles: `text-button`, `text-input`, `text-badge`, `text-title`, `text-subtitle` (list/row title and secondary line), `text-tab` (segmented toggle / tab bar). Each role carries size, line-height and weight, like the scale tokens. Example: `--text-button` defaults to body-strong (13/18/500). The builder may add roles where a component needs one, and should not add roles no component uses.
- **Every token must be a runtime variable.** Today radii and the text scale sit in `@theme inline`, which bakes the literal values into the utilities, so overriding them on `:root` does nothing. Their values move to `:root` and `@theme` only references them. Text tokens follow Tailwind's shape (`--text-button`, `--text-button--line-height`, `--text-button--font-weight`).
- Status chroma boost is computed from the **effective accent hue** (fixes the tracker pinning it at 0.16).

### Theme objects

```ts
type Theme = {
  id: string;
  label: string;
  knobs?: Partial<{ hue: number; step: number; k: number; base: number }>;
  accent?: { hue: number; chroma: number };
  colors?: Partial<Record<ColorToken, string>>; // exact overrides, e.g. Gruvbox hex values
};
resolveTheme(theme): Record<string, string>   // CSS variable → value
```

Resolution order: knob defaults → theme knobs → generated colors → accent → exact color overrides → status chroma. Presets live in one file in the library (`default`, `gruvbox-material` to start; `default` resolves to nothing, i.e. the app's pasted block). Each knob's label, min, max and slider step are defined once as data and used by both the editor and `<ThemeSettings />`.

### In-app picker (opt-in)

```ts
import { createThemeStore } from 'nyash-shared-design-system/theme';
export const theme = createThemeStore({ key: 'inst.theme' }); // optional: presets, load/save for own storage
theme.presets   // [{ id, label }]
theme.set('gruvbox-material'); theme.setCustom({ hue: 120 }); theme.setAccent({ hue, chroma }); theme.reset();
```

```svelte
<ThemeSettings {theme} />   <!-- preset select, Custom sliders, accent override, Reset; "This device only." -->
```

- Saved value: `{ v: 1, id, custom?, accent?, vars }`. `vars` is the resolved list.
- **Pre-paint script:** a fixed snippet the library exports (and the README shows) that reads the key and applies `vars` to `<html>`, plus the `theme-color` meta. No theme logic. On hydration the store re-resolves from the library and rewrites `vars` if it differs.
- The custom accent overrides any preset, as in the tracker today.

### Theme editor (this repo's `/`)

- Left panel: Knobs; Colors (every color token, generated value shown, override with a color input, reset per token); Shape & size; Text roles. Right: the existing phone and desktop demo previews, updating live.
- **Export as CSS:** a `:root { … }` block with **only the tokens that differ from library defaults**, so later changes to library defaults still reach the app.
- **Export as theme object:** the same edit as a `Theme` object, to paste into the library's presets file when making a new preset.
- **Import:** paste an existing block back in to keep editing an app's theme.

### Motion: switch to shadcn's animations

Separate part, done last. Replace the current motion (eases, modal 0.95 scale, hover-rise popovers, clip-path dropdowns) with shadcn's current animations for the same components (dialog, sheet/drawer, popover, dropdown/select, tooltip-style hover). Keep `prefers-reduced-motion`. Update the Motion section of `CLAUDE.md` and the `/motion` page to match.

### Tracker migration

Delete `theme.ts`, the inline script, and the extra layer block; use the store, the snippet and `<ThemeSettings />`; paste its block (step 6 / k 0.0013) from the editor; rename `muted` usages. Previously saved device themes are dropped (reset to default) rather than migrated (my call: one device, cheap to redo).

## Later

- Spacing: Tailwind v4 computes every spacing class from `--spacing`, so a single spacing-base knob could scale all gaps and paddings. To discuss before adding.
- Publishing to npm and the final package name.

## Left to the builder

- File layout inside `src/lib` (keep theme engine, presets, store and components clearly separated).
- How the pre-paint snippet is delivered (pasted in `app.html` or injected by a helper), as long as it contains no theme logic.
- Exact editor layout and controls.
