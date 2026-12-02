# Nyash Shared Design System v1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a SvelteKit library package with a computed dark-only theme (`theme.css`), Svelte 5 components for everything the installment tracker needs, and a tuning playground plus component gallery.

**Architecture:**
- **One repo:** `src/lib` is the published package, and `src/routes` holds the playground (`/`) and the gallery (`/gallery`).
- **Colors:** every color comes from three CSS variables (`--hue`, `--step`, `--k`) through CSS math in `theme.css`.
- **Theme math:** the same math lives in pure TS (`theme/math.ts`) for the playground, tests and the status-color boost.
- **Nesting rule:** enforced by a Svelte context holding the current layer level. Each component renders one level above its parent.

**Tech Stack:** Svelte 5 (runes) · SvelteKit 2 library template (`@sveltejs/package`) · TypeScript · Tailwind CSS 4 (`@tailwindcss/vite`) · bits-ui 2 · `@lucide/svelte` · `@fontsource-variable/inter` · `@internationalized/date` · svelte-sonner · clsx + tailwind-merge + tailwind-variants · Vitest 4 (node project and browser project via `@vitest/browser-playwright` + `vitest-browser-svelte`) · bun. Use the same major versions as `~/Projects/BR_Skins_Hub/package.json`.

**Spec:** `docs/superpowers/specs/2026-12-02-design-system-design.md` (section numbers below refer to it). `CLAUDE.md` mirrors its locked decisions.

## Global Constraints

- Dark only: `color-scheme: dark`. No light tokens and no theme switching.
- Layers n = 0…6 (crust, surface, layer-1…layer-5): `L = 12 + step×n` (%), `C = L × k`, `oklch(L% C hue)`. Defaults are hue 250, step 5, k 0.0011.
- Page background = surface. Crust is only for recessed chrome (sidebar, tab bar).
- Accent `oklch(75% 0.16 hue)`, on-accent `oklch(16% 0.06 hue)`. Status hues: danger 25, warning 85, success 150, each at L 75%, C 0.16, boosted by `0.16 + 0.02 × max(0, 1 − d/30)` where d = circular hue distance.
- Category hues: 25, 70, 110, 155, 200, 245, 290, 335 at `oklch(72% 0.12 H)`, exposed as `cat-1`…`cat-8`.
- Tints: color text on `oklch(from <c> l c h / 0.10)`, with optional outline at `/ 0.35`. Never use `color-mix(in oklch, …)` between a color and a layer.
- Rings: 1px box-shadow, accent. Shown on `:focus-visible` for everything. Text inputs also get one on hover and focus. Cards, tiles and list rows only get one when the `ring` prop is opted in. Buttons never get one on hover.
- Hover: secondary/ghost buttons and list rows go one layer up. Primary uses `brightness(0.85)`.
- Radius: 0 for small things (badge, bar, dot), 2px for controls, 4px for containers.
- Controls are 28px tall, with 13px/18px text and 5px/10px padding. Button sides are always 2× top/bottom.
- Text tokens (size/line-height/weight):
  - page-title 24/32/600
  - section-title 16/22/600
  - card-title 14/20/600
  - value 28/34/700
  - value-sm 15/20/600
  - body 13/18/400
  - body-strong 13/18/500
  - label 12/16/500 muted
  - caption 11/14/400 muted
  - overline 11/14/600 uppercase +0.05em muted
- Inter Variable, with tabular figures everywhere.
- Spacing uses only 2·4·6·8·12·16·24·32 px (Tailwind 0.5/1/1.5/2/3/4/6/8).
- Shadows: `--shadow-float: 0 8px 32px oklch(0% 0 0 / 0.6)` for floating things, `--shadow-bar: 0 1px 8px var(--crust)` for sticky headers (`0 -1px 8px` for the tab bar). Cards never get a shadow.
- Overlays sit on layer-2 (level 3), and their contents nest from there.
- Icons are Lucide only.
- Phone/desktop breakpoint is Tailwind `md` (768px). On phones, keep the 28px look but give a ~40px hit area.
- Runtimes: only current Chromium, Firefox, Safari and Tauri 2 webviews. No fallbacks.
- Package name is `nyash-shared-design-system`. Component text defaults to English.

## Review Focus

1. **Android virtual keyboards in the currency input.** Android keyboards send `keydown` with key `Unidentified` (keyCode 229), so typing must work through `beforeinput` (`insertText`, `deleteContentBackward`). Pinned in Task 6.
2. **Pasting or over-typing in the currency input.** Pasting "R$ 1.240,50" or "abc12" keeps only the digits, and more than 12 digits stops at `MAX_CENTS` instead of growing or showing exponent notation. Pinned in Task 6.
3. **Nesting deeper than layer-5.** A card inside a card inside a modal… clamps at layer-5 and never produces an invalid color. Pinned in Task 3.
4. **Hue wrap-around.** Hue 355 is 30° from danger (25), and hue 0 is treated the same as 360. The boost uses the circular distance. Pinned in Task 2.
5. **Long text in rows and the sidebar.** "Mercado Livre Marketplace Eletrônicos Ltda" truncates with an ellipsis. Amounts never wrap or shrink. Pinned in Tasks 8 and 12.

---

## File map

```
package.json, svelte.config.js, vite.config.ts, tsconfig.json, README.md
src/app.css                      test/dev entry: @import "tailwindcss"; @import "./lib/theme.css";
src/lib/index.ts                 public exports (every component, types, theme helpers)
src/lib/theme.css                tokens, Tailwind @theme registration, utilities, base styles
src/lib/theme/math.ts            pure theme math + themeVars/themeCss
src/lib/theme/apply.ts           applyTheme() for runtime use (playground)
src/lib/level.ts                 nesting-level context + class maps
src/lib/tone.ts                  Tone type + class maps
src/lib/utils.ts                 cn()
src/lib/currency/atm.ts          ATM-style cents logic
src/lib/charts/donut.ts          donut segment math
src/lib/components/*.svelte      one file per component (names below)
src/routes/+layout.svelte        imports app.css, Toaster
src/routes/+page.svelte          tuning playground
src/routes/gallery/+page.svelte  component gallery
src/routes/_demo/*.svelte        shared sample screens (TrackerHome etc.) used by both routes
```

Tests sit next to their source: `*.test.ts` runs in Node, and `*.svelte.test.ts` runs in the Chromium browser project.

---

### Task 1: Scaffold the library and test setup

**Files:**
- Create: the project from the SvelteKit library template, then `vite.config.ts`, `svelte.config.js`, `src/app.css`, `src/lib/utils.ts`, `src/lib/utils.test.ts`
- Modify: `package.json`, `.gitignore` (keep the existing entries), `CLAUDE.md` (status line)

**Interfaces:**
- Produces: `cn(...inputs: ClassValue[]): string` in `src/lib/utils.ts`. Scripts: `dev`, `check`, `test` (all projects, `--run`), `package` (`svelte-package && publint`).

- [ ] **Step 1:** Scaffold into the existing folder with `bunx sv create . --template library --types ts --no-add-ons --install bun`. Keep `CLAUDE.md`, `docs/` and `.gitignore`. Merge, don't overwrite.
- [ ] **Step 2:** Add the dependencies listed in the Tech Stack. `svelte` and `tailwindcss` are `peerDependencies` (`^5` / `^4`). bits-ui, @lucide/svelte, @fontsource-variable/inter, @internationalized/date, svelte-sonner, clsx, tailwind-merge and tailwind-variants are `dependencies`. Set `"name": "nyash-shared-design-system"`. Set `exports` to `"."` (types + svelte → `./dist/index.js`) and `"./theme.css": "./dist/theme.css"`. Add `"sideEffects": ["**/*.css"]`.
- [ ] **Step 3:** Copy BR_Skins_Hub's `vite.config.ts` test layout: a `client` browser project (Chromium headless, `src/**/*.svelte.{test,spec}.ts`) and a `server` node project (`src/**/*.{test,spec}.ts` excluding `.svelte.test`), with `expect.requireAssertions: true`, plus `tailwindcss()` before `sveltekit()`. Copy the runes `compilerOptions` from its `svelte.config.js`.
- [ ] **Step 4:** Write `src/lib/utils.test.ts`, with the test `cn merges and dedupes tailwind classes`, asserting `cn('px-2', false && 'x', 'px-4') === 'px-4'`. Run `bun run test`: it fails because `cn` is missing.
- [ ] **Step 5:** Implement `cn` (clsx + tailwind-merge). Run `bun run test` and `bun run check`: they pass with 0 errors.
- [ ] **Step 6:** In `CLAUDE.md` "Next topics", replace the status with: "Spec approved 2026-12-02. Implementing `docs/superpowers/plans/2026-12-02-design-system-v1.md` on branch `plan/design-system-v1`." Also change the header status from "brainstorming" to "implementing v1".
- [ ] **Step 7:** Commit with `git add -A && git commit -m "chore: scaffold sveltekit library with vitest projects"`. Include the spec, the plan and `CLAUDE.md` in this first commit.

### Task 2: Theme math

**Files:**
- Create: `src/lib/theme/math.ts`, `src/lib/theme/math.test.ts`, `src/lib/theme/apply.ts`

**Interfaces:**
- Produces:
  - `interface ThemeSettings { hue: number; step: number; k: number }`
  - `DEFAULT_THEME: ThemeSettings = { hue: 250, step: 5, k: 0.0011 }`
  - `LAYER_NAMES = ['crust','surface','layer-1','layer-2','layer-3','layer-4','layer-5'] as const`
  - `layerLightness(n: number, step: number): number` (percent number)
  - `layerChroma(n: number, step: number, k: number): number`
  - `hueDistance(a: number, b: number): number` (0…180)
  - `STATUS_HUES = { danger: 25, warning: 85, success: 150 } as const`
  - `statusChroma(primaryHue: number, statusHue: number): number`
  - `CATEGORY_HUES = [25,70,110,155,200,245,290,335] as const`
  - `themeVars(s: ThemeSettings): Record<string, string>` (keys `--hue --step --k --danger-c --warning-c --success-c`; chroma values rounded to 3 decimals, numbers as plain strings)
  - `themeCss(s: ThemeSettings): string` (a `:root { … }` block, one `--name: value;` per line, in the key order above)
  - `applyTheme(s: ThemeSettings, el?: HTMLElement): void` in `apply.ts` (sets `themeVars` as inline custom properties, default `document.documentElement`)

- [ ] **Step 1: Write the failing tests** in `math.test.ts`:
  ```ts
  expect(layerLightness(0, 6)).toBe(12); expect(layerLightness(6, 6)).toBe(48);
  expect(layerChroma(2, 6, 0.0013)).toBeCloseTo(0.0312, 6);
  expect(hueDistance(355, 25)).toBe(30); expect(hueDistance(10, 350)).toBe(20); expect(hueDistance(0, 360)).toBe(0);
  expect(statusChroma(25, 25)).toBeCloseTo(0.18); expect(statusChroma(40, 25)).toBeCloseTo(0.17);
  expect(statusChroma(55, 25)).toBeCloseTo(0.16); expect(statusChroma(355, 25)).toBeCloseTo(0.16);
  expect(statusChroma(250, 150)).toBeCloseTo(0.16);
  expect(themeVars({ hue: 150, step: 6, k: 0.0013 })).toEqual({ '--hue': '150', '--step': '6', '--k': '0.0013', '--danger-c': '0.16', '--warning-c': '0.16', '--success-c': '0.18' });
  expect(themeCss({ hue: 250, step: 6, k: 0.0013 })).toBe(':root {\n  --hue: 250;\n  --step: 6;\n  --k: 0.0013;\n  --danger-c: 0.16;\n  --warning-c: 0.16;\n  --success-c: 0.16;\n}');
  ```
- [ ] **Step 2:** Run `bun run test -- math`. Expected: FAIL (module not found).
- [ ] **Step 3:** Implement `math.ts` and `apply.ts` with the signatures above. Use `Number(x.toFixed(3)).toString()` for chroma strings so 0.160 prints as `0.16`.
- [ ] **Step 4:** Run `bun run test -- math`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: theme math (layers, status boost, themeCss)`.

### Task 3: theme.css, nesting levels, tones, Card

**Files:**
- Create: `src/lib/theme.css`, `src/lib/level.ts`, `src/lib/tone.ts`, `src/lib/components/Card.svelte`, `src/lib/theme.svelte.test.ts`, `src/lib/components/Card.svelte.test.ts`, `src/lib/index.ts`

**Interfaces:**
- Consumes: `cn` (Task 1).
- Produces:
  - **CSS variables** on `:root`, declared inside `@layer base` so an app's unlayered `:root` overrides them: `--hue --step --k --danger-c --warning-c --success-c` with the default values. Also `--crust --surface --layer-1…--layer-5`, each `oklch(calc((12 + var(--step) * n) / 100) calc((12 + var(--step) * n) * var(--k)) var(--hue))`. Also `--text oklch(92% 0.02 var(--hue))`, `--muted oklch(70% 0.03 var(--hue))`, `--accent oklch(75% 0.16 var(--hue))`, `--on-accent oklch(16% 0.06 var(--hue))`, `--danger oklch(75% var(--danger-c) 25)` (likewise warning/success, each with `--on-*` at `oklch(16% 0.06 <hue>)`), and `--cat-1…--cat-8` at `oklch(72% 0.12 <hue>)`.
  - **`@theme inline` registration:**
    - Colors: `--color-{crust,surface,layer-1…5,text,muted,accent,on-accent,danger,on-danger,warning,on-warning,success,on-success,cat-1…8}`.
    - Radius: `--radius-control: 2px; --radius-container: 4px`.
    - Text: `--text-{page-title,section-title,card-title,value,value-sm,body,body-strong,label,caption,overline}`, each with its `--line-height` / `--font-weight` (and `--letter-spacing` for overline) from Global Constraints.
    - Shadows: `--shadow-float`, `--shadow-bar: 0 1px 8px var(--crust)`, `--shadow-bar-up: 0 -1px 8px var(--crust)`.
    - Font: `--font-sans: "Inter Variable", sans-serif`.
  - **Utilities:**
    - `tint-*` (functional over `--color-*`): sets `--c`, `color: var(--c)` and `background-color: oklch(from var(--c) l c h / 0.10)`.
    - `tint-outline`: `box-shadow: 0 0 0 1px oklch(from var(--c) l c h / 0.35)`.
    - `focus-ring`: on `:focus-visible`, `outline: none; box-shadow: 0 0 0 1px var(--color-accent)`.
    - `hit-area`: below `md`, a `position:relative` element gets a `::after` at `inset: -6px`.
  - **Base styles:** `html { color-scheme: dark }`, a body background of surface, text color, Inter, 13px/18px, `font-variant-numeric: tabular-nums`, and BR_Skins_Hub's scrollbar styling with a 30% accent tint written as `oklch(from var(--accent) l c h / 0.3)`.
  - **Imports and sources:** `@import "@fontsource-variable/inter";` and `@source "./";` so apps pick up the package's classes.
  - **`level.ts`:**
    - `type Level = 0|1|2|3|4|5|6`
    - `clampLevel(n: number): Level`
    - `getLevel(): Level` (context, default 1 = surface)
    - `setLevel(l: Level): void`
    - `above(by = 1): Level` = `clampLevel(getLevel() + by)`
    - `LEVEL_BG: Record<Level, string>` (`'bg-crust'`, `'bg-surface'`, `'bg-layer-1'`…`'bg-layer-5'`, written as literal strings so Tailwind finds them)
    - `LEVEL_HOVER_BG: Record<Level, string>` (`'hover:bg-…'`, same pattern)
  - **`tone.ts`:**
    - `type Tone = 'accent'|'danger'|'warning'|'success'|'cat-1'|…|'cat-8'`
    - `TONE_TINT: Record<Tone,string>` (`'tint-accent'`…)
    - `TONE_BG` and `TONE_TEXT` (`'bg-accent'`, `'text-accent'`…)
  - **`Card.svelte`:** props `{ ring?: boolean = false; padded?: boolean = true; class?: string; children: Snippet }`.
    - Background is `LEVEL_BG[above()]`, with `rounded-container`, `p-3` when padded, and no shadow.
    - It calls `setLevel(above())` for its children.
    - When `ring` is set, it adds `ring-1 ring-layer-5` at rest and `ring-accent` on hover.

- [ ] **Step 1: Write the failing browser tests.**
  - `theme.svelte.test.ts` (import `../app.css`): after `applyTheme({hue:250, step:6, k:0.0013})`, a div with `style="background: var(--layer-1)"` has computed `backgroundColor` `oklch(0.24 0.0312 250)`.
  - Same file: a `bg-crust` div is `oklch(0.12 0.0156 250)`.
  - Same file: after `applyTheme({hue:25, step:5, k:0.0011})`, `var(--danger)` gives `oklch(0.75 0.18 25)`.
  - `Card.svelte.test.ts`: a Card has class `bg-layer-1`, a Card in a Card has `bg-layer-2`, and seven nested Cards → the innermost has `bg-layer-5` (clamp).
- [ ] **Step 2:** Run `bun run test`. Expected: FAIL.
- [ ] **Step 3:** Implement `theme.css`, `level.ts`, `tone.ts` and `Card.svelte` as specified. Export everything from `index.ts`, including `theme/math` and `theme/apply`.
- [ ] **Step 4:** Run `bun run test`. Expected: PASS. If Chromium serializes with different precision, parse the L/C/H numbers out of the string and compare them with `toBeCloseTo`. Never change the formula to fit a test.
- [ ] **Step 5:** Commit: `feat: computed theme tokens, nesting levels, Card`.

### Task 4: Button

**Files:**
- Create: `src/lib/components/Button.svelte`, `Button.svelte.test.ts`

**Interfaces:**
- Consumes: `above`, `LEVEL_BG`, `LEVEL_HOVER_BG`, `Tone`, `TONE_TINT`, `cn`.
- Produces: `Button` with props `{ variant?: 'primary'|'secondary'|'ghost'|'danger'|'soft' = 'secondary'; tone?: Tone = 'accent' (soft only); icon?: Component; iconRight?: Component; label?: string (required when iconOnly); iconOnly?: boolean; href?: string; disabled?: boolean; class?: string; children?: Snippet; ...rest (button/anchor attrs) }`.
  - Renders `<a>` when `href` is set.
  - Sizing: 28px (`py-[5px] px-2.5 text-body leading-[18px]`), `iconOnly` is `size-7`, icons are 16px with a 6px gap, `rounded-control`, `focus-ring`, `hit-area`.
  - Primary: `bg-accent text-on-accent font-semibold hover:brightness-[.85]`.
  - Danger: same, with danger.
  - Secondary: `LEVEL_BG[above()]` + `LEVEL_HOVER_BG[above(2)]`.
  - Ghost: transparent, with `LEVEL_HOVER_BG[above()]` and muted text that turns to text color on hover.
  - Soft: `TONE_TINT[tone]`.
  - Disabled: `opacity-50 pointer-events-none`.
  - No ring on hover in any variant.

- [ ] **Step 1: Write failing tests:**
  - `secondary on page uses bg-layer-1`, and `secondary inside Card uses bg-layer-2 and hover:bg-layer-3`.
  - `primary has bg-accent`.
  - `keyboard focus shows accent ring`: after `userEvent.tab()`, the computed `boxShadow` contains the computed `--accent` color.
  - `mouse click shows no ring`: after `userEvent.click()`, the `boxShadow` is `none`.
  - `iconOnly` with `label="Close"` renders `aria-label="Close"`.
  - `href renders an anchor`.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Implement with `tailwind-variants` (`tv`) for the variant map. Use `$props()` rest spreading.
- [ ] **Step 4:** Run them. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: Button`.

### Task 5: Input, Field, NumberInput, SegmentedToggle

**Files:**
- Create: `Input.svelte`, `Field.svelte`, `NumberInput.svelte`, `SegmentedToggle.svelte` (all in `src/lib/components/`), plus `Input.svelte.test.ts` and `SegmentedToggle.svelte.test.ts`

**Interfaces:**
- Produces:
  - **`Input`**: props `{ value?: string = $bindable(''); icon?: Component; invalid?: boolean; class?: string; ...rest input attrs }`.
    - Background `LEVEL_BG[above()]`, 28px tall, `rounded-control`.
    - Rest: no ring. Hover and focus: `ring-1 ring-accent`. When `invalid`: `ring-1 ring-danger` always.
    - Placeholder in muted.
    - A leading icon in muted with 8px padding.
  - **`Field`**: props `{ label: string; hint?: string; error?: string; id?: string; children: Snippet<[{ id: string }]> }`.
    - Shows the label (`text-label`), then 4px of gap, then the control, then the error (`text-caption text-danger`) or the hint (`text-caption`).
    - Generates an `id` if one isn't given and passes it to the child.
  - **`NumberInput`**: props `{ value?: number = $bindable(1); min?: number = 1; max?: number = 99; label: string }`.
    - Ghost icon buttons (Minus/Plus) around a centered input.
    - The value is clamped to `[min, max]` on blur and on button press.
  - **`SegmentedToggle`**: props `{ options: { value: string; label: string; disabled?: boolean }[]; value?: string = $bindable(); label: string; class?: string }`.
    - Built on bits-ui `RadioGroup` for single choice, which can't be deselected.
    - Container: `LEVEL_BG[above()]`, 2px padding, 2px gap, `rounded-control`.
    - Selected segment: `LEVEL_BG[above(2)]`, text color.
    - Unselected: muted, with `LEVEL_HOVER_BG[above(2)]` on hover.
    - Disabled segments: `opacity-50`, can't be clicked.

- [ ] **Step 1: Write failing tests:**
  - `Input: ring on hover, none at rest, danger ring when invalid`, checking `boxShadow` before and after `userEvent.hover`.
  - `SegmentedToggle: click selects`.
  - `SegmentedToggle: disabled option cannot be selected by click or arrow keys`: options Expense/Installment and Credit/Debit with Debit disabled. Starting at Credit, pressing ArrowRight keeps the value `credit`.
  - `SegmentedToggle: value can't become undefined by clicking the selected option`.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Implement the four components.
- [ ] **Step 4:** Run them. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: Input, Field, NumberInput, SegmentedToggle`.

### Task 6: CurrencyInput (ATM-style)

**Files:**
- Create: `src/lib/currency/atm.ts`, `atm.test.ts`, `src/lib/components/CurrencyInput.svelte`, `CurrencyInput.svelte.test.ts`

**Interfaces:**
- Produces:
  - `MAX_CENTS = 999_999_999_999`
  - `pushDigit(cents: number, digit: number): number` (returns `cents` unchanged if the result would pass `MAX_CENTS`)
  - `popDigit(cents: number): number`
  - `digitsToCents(text: string): number` (keeps digits only and caps at `MAX_CENTS` by dropping extra trailing digits)
  - `formatCents(cents: number, locale: string, currency: string): string` (`Intl.NumberFormat` currency style, 2 decimals)
  - **`CurrencyInput`**: props `{ value?: number = $bindable(0) /* cents */; locale: string; currency: string; label?: string; invalid?: boolean; class?: string }`.
    - Looks like `Input` (same classes).
    - `inputmode="numeric"`, right-aligned, tabular numbers.
    - The displayed text is always `formatCents(value)`, with the caret forced to the end.

- [ ] **Step 1: Write failing node tests (`atm.test.ts`):**
  - `pushDigit(0,1)=1`, `pushDigit(12,4)=124`.
  - `popDigit(124050)=12405`, `popDigit(0)=0`.
  - `digitsToCents('R$ 1.240,50')=124050`, `digitsToCents('abc12')=12`, `digitsToCents('9'.repeat(15))=999999999999`.
  - `pushDigit(MAX_CENTS, 9)=MAX_CENTS`.
  - `formatCents(124050,'pt-BR','BRL').replace(/\s/g,' ')='R$ 1.240,50'` (Intl uses a no-break space).
  - `formatCents(0,'pt-BR','BRL')` → `'R$ 0,00'` after the same normalizing.
- [ ] **Step 2: Write failing browser tests (`CurrencyInput.svelte.test.ts`):**
  - Typing `124050` via `userEvent.type` → the bound value is `124050` and the display is `R$ 1.240,50` (normalized).
  - Backspace → `12405`.
  - Pasting `R$ 99,90` → `9990`.
  - Letters are ignored.
  - **Android path:** dispatch `new InputEvent('beforeinput', { inputType: 'insertText', data: '7', cancelable: true })` → the value gains a digit. `deleteContentBackward` → it pops one.
- [ ] **Step 3:** Run them. Expected: FAIL.
- [ ] **Step 4:** Implement `atm.ts`.
  - In the component, handle **`beforeinput`** (call `preventDefault()`, then map `insertText`/`insertReplacementText` digits through `pushDigit`, `deleteContentBackward`/`deleteContentForward` through `popDigit`, and `insertFromPaste` with `digitsToCents` on `event.data ?? dataTransfer text`).
  - Ignore `keydown` except for keys like Tab and Enter.
  - After each update, set `input.value` and call `setSelectionRange(len, len)`.
- [ ] **Step 5:** Run them. Expected: PASS.
- [ ] **Step 6:** Commit: `feat: ATM-style CurrencyInput`.

### Task 7: Display components

**Files:**
- Create in `src/lib/components/`: `Badge.svelte`, `Banner.svelte`, `ProgressBar.svelte`, `StatTile.svelte`, `EmptyState.svelte`, `PageHeader.svelte`, `Display.svelte.test.ts`

**Interfaces:**
- Produces:
  - **`Badge`**: `{ tone?: Tone = 'accent'; children: Snippet }`. Uses `TONE_TINT[tone]`, `rounded-none`, `h-[18px] px-1.5 text-[11px] font-semibold`, inline-flex.
  - **`Banner`**: `{ tone?: Tone = 'warning'; icon?: Component; children: Snippet }`. Uses `TONE_TINT[tone] tint-outline rounded-control px-2.5 py-2`, with the icon in the tone color and body text in `text-text`.
  - **`ProgressBar`**: `{ value: number /* 0..1, clamped */; tone?: Tone = 'accent'; label?: string }`.
    - Track: `h-1 rounded-none` in `LEVEL_BG[above()]`.
    - Fill: `TONE_BG[tone]`.
    - `role="progressbar"` with aria values 0–100.
  - **`StatTile`**: `{ label: string; value: string; size?: 'lg'|'sm' = 'sm'; progress?: number; progressTone?: Tone; caption?: string; ring?: boolean }`.
    - It's a `Card` containing: the label (`text-label`), the value (`text-value` for lg, `text-value-sm` for sm), an optional `ProgressBar`, and an optional caption.
  - **`EmptyState`**: `{ icon?: Component; title: string; caption?: string; action?: Snippet }`. Centered, with `py-8`.
  - **`PageHeader`**: `{ title: string; actions?: Snippet }`.
    - Title in `text-page-title`.
    - Below `md`: sticky top, `bg-surface shadow-bar`, `px-4 py-2.5`.
    - At `md` and up: static, no shadow.

- [ ] **Step 1: Write failing tests:**
  - Badge with `tone="cat-3"`: computed `color` equals `var(--cat-3)`, and `backgroundColor` has alpha 0.1. Parse the `oklch(... / 0.1)` string.
  - `ProgressBar value=1.4` → width `100%` and `aria-valuenow="100"`. `value=-1` → 0.
  - StatTile `size="lg"` value has class `text-value`.
  - StatTile inside a Card renders `bg-layer-2`.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Implement the components.
- [ ] **Step 4:** Run them. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: Badge, Banner, ProgressBar, StatTile, EmptyState, PageHeader`.

### Task 8: List

**Files:**
- Create: `src/lib/components/ListGroup.svelte`, `ListRow.svelte`, `List.svelte.test.ts`

**Interfaces:**
- Produces:
  - **`ListGroup`**: `{ label?: string; children: Snippet }`. The label is in `text-overline`, with 4px space above the first row.
  - **`ListRow`**: `{ title: string; caption?: string; amount?: string; icon?: string | Component; tone?: Tone = 'accent'; href?: string; onclick?: () => void; ring?: boolean; trailing?: Snippet }`.
    - Layout: grid `28px 1fr auto`, 8px gap, `py-1.5 px-2 -mx-2 rounded-control`.
    - Icon square: 28×28, `TONE_TINT[tone]`, `rounded-none`. A string icon shows its first letter, bold.
    - Title: `text-body truncate`. Caption: `text-caption truncate`. Amount: `text-body-strong whitespace-nowrap`.
    - When clickable (`href` or `onclick`): `LEVEL_HOVER_BG[above()]`, `focus-ring`, `cursor-pointer`. Renders `<a>` for `href` and `<button>` for `onclick`.
    - No ring unless `ring` is set.

- [ ] **Step 1: Write failing tests:**
  - A row with `href` renders an anchor with class `hover:bg-layer-1` on the page.
  - **Long title:** with the title "Mercado Livre Marketplace Eletrônicos Ltda" inside a 240px-wide container, the title's `scrollWidth > clientWidth` and its computed `textOverflow` is `ellipsis`. The amount's `offsetHeight` equals a single line (18px).
  - A non-clickable row has no `button` or `a` element.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Implement the components.
- [ ] **Step 4:** Run them. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: ListGroup, ListRow`.

### Task 9: Playground and gallery, core set (checkpoint 1)

**Files:**
- Create: `src/routes/+layout.svelte`, `src/routes/+page.svelte`, `src/routes/gallery/+page.svelte`, `src/routes/_demo/TrackerHome.svelte`, `src/routes/_demo/Swatches.svelte`, `src/routes/playground.svelte.test.ts`

**Interfaces:**
- Consumes: `applyTheme`, `themeCss`, `layerLightness`, `layerChroma`, `LAYER_NAMES`, `CATEGORY_HUES`, `STATUS_HUES`, and all components so far.
- Produces: `TrackerHome.svelte`, the tracker Home screen built only from package components. It takes a `{ compact?: boolean }` prop. The playground reuses it in Task 13 inside the phone and desktop frames.

The playground (`/`) contains:
- **Sliders:** hue (0–360, step 1), step (2–8, step 0.5) and k (0.0004–0.0018, step 0.0001). They default to `DEFAULT_THEME`, and moving them calls `applyTheme` live.
- **A swatch strip** of the 7 layers, labelled with L and C from `math.ts`.
- **A nesting demo:** surface → Card → Input + secondary Button → Card → StatTile.
- **Status and category swatches**, plus Badges and a Banner.
- **`TrackerHome`.**
- **A "Copy CSS" button:** writes `themeCss(settings)` to the clipboard and shows the text in a `<pre>`.

The gallery (`/gallery`) shows every component in every variant: rest, disabled, invalid and selected are rendered side by side. Hover and focus-visible are left live (hover or Tab through the page), with a one-line note at the top saying so.

- [ ] **Step 1: Write the failing test:** render `+page.svelte`. Set the step slider to 6 and the k slider to 0.0013 (with `userEvent.fill` or by setting value + input event). The `<pre>` text then equals `themeCss({hue:250, step:6, k:0.0013})`, and `document.documentElement.style.getPropertyValue('--step')` is `'6'`.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Implement the routes and demos. Wrap phone-sized demos in a 320×640 frame and desktop demos in a full-width frame.
- [ ] **Step 4:** Run `bun run test` and `bun run check`. Expected: PASS and 0 errors.
- [ ] **Step 5:** Commit: `feat: tuning playground and gallery (core set)`.
- [ ] **Step 6: Checkpoint 1.** Start `bun run dev` and ask the user to review `/` and `/gallery` against spec section 4. Don't start Task 10 until they approve. Apply their changes as extra commits within this task.

### Task 10: Overlays (Modal, Popover, Menu, Select, Toast)

**Files:**
- Create in `src/lib/components/`: `Modal.svelte`, `Popover.svelte`, `Menu.svelte`, `Select.svelte`, `Toaster.svelte`, `Overlays.svelte.test.ts`
- Modify: `src/lib/index.ts` (also re-export `toast` from svelte-sonner)

**Interfaces:**
- Shared rule: each overlay content root calls `setLevel(3)` and gets `bg-layer-2 shadow-float rounded-container`. A Card inside an overlay is therefore layer-3.
- Produces:
  - **`Modal`**: `{ open?: boolean = $bindable(false); title: string; children: Snippet; footer?: Snippet; onclose?: () => void }`.
    - Built on bits-ui `Dialog`.
    - Backdrop: `bg-[oklch(0%_0_0/0.6)]`.
    - Desktop (`md:`): centered, `w-[440px] max-h-[85dvh]`.
    - Below `md`: fixed to the bottom, full width, `rounded-t-container rounded-b-none max-h-[90dvh]`, a 32×4 handle bar in layer-4 at the top, and a scrolling body.
    - Header: title (`text-section-title`) + ghost icon-only close button (X, label "Close").
    - The footer is right-aligned with an 8px gap. On phones it's sticky to the bottom of the sheet.
  - **`Popover`**: `{ open?: boolean = $bindable(false); trigger: Snippet<[props]>; children: Snippet }`. bits-ui `Popover`, `p-2`.
  - **`Menu`**: `{ trigger: Snippet<[props]>; items: { label: string; icon?: Component; tone?: 'danger'; onSelect: () => void }[] }`. bits-ui `DropdownMenu`. Items are 28px tall with `rounded-control`, highlighted at `bg-layer-3`, and danger items are `text-danger`.
  - **`Select`**: `{ value?: string = $bindable(); items: { value: string; label: string }[]; placeholder?: string; label: string }`.
    - bits-ui `Select`.
    - The trigger looks like `Input` (level+1, with a ring on hover/focus) and has a ChevronDown icon.
    - The list items look like Menu items, with a Check icon on the selected one.
  - **`Toaster`**: svelte-sonner `Toaster` with toasts styled `bg-layer-2 shadow-float rounded-container text-body`, `position="bottom-right"` on desktop and `top-center` on phones.

- [ ] **Step 1: Write failing tests:**
  - Opening the Modal renders a dialog role with a `bg-layer-2` root.
  - A Card inside the Modal has `bg-layer-3`.
  - Esc closes it and sets `open` back to false.
  - **Phone:** with `page.viewport(375, 700)`, the dialog content's computed `bottom` is `0px`. At 1024 it's not `0px`.
  - Choosing an option in Select updates the bound value.
  - Selecting a Menu item calls `onSelect` once.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Implement the components.
- [ ] **Step 4:** Run them. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: Modal (dialog/sheet), Popover, Menu, Select, Toaster`.

### Task 11: Combobox, DatePicker, MonthPicker

**Files:**
- Create in `src/lib/components/`: `Combobox.svelte`, `DatePicker.svelte`, `MonthPicker.svelte`, `Pickers.svelte.test.ts`

**Interfaces:**
- Produces:
  - **`Combobox`**: `{ value?: string = $bindable(''); suggestions: string[]; label: string; placeholder?: string; max?: number = 8 }`.
    - Free text is allowed (what's typed is the value).
    - Suggestions are filtered case- and accent-insensitively: normalize with `.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()`, `startsWith` matches come first, then `includes` matches.
    - bits-ui `Combobox` with an overlay level-3 list.
  - **`DatePicker`**: `{ value?: CalendarDate = $bindable(); label: string; locale?: string = 'en-US' }`.
    - bits-ui `DatePicker`, with the Input-styled trigger showing the formatted date and a Calendar icon.
    - Calendar grid: day cells 28×28 `rounded-control`, today underlined, selected `bg-accent text-on-accent`.
  - **`MonthPicker`**: `{ value?: { year: number; month: number /* 1-12 */ } = $bindable(); label: string; locale?: string = 'en-US' }`.
    - A Popover with year navigation (ghost chevrons) and a 3×4 grid of short month names from `Intl.DateTimeFormat(locale,{month:'short'})`.

- [ ] **Step 1: Write failing tests:**
  - With suggestions `['iFood','Uber','Mercado Livre','Farmácia']`, typing `farm` shows `Farmácia`, and typing `m` lists `Mercado Livre` before `Farmácia`.
  - Typing `Padaria` (no match) and blurring keeps the value `Padaria`.
  - Clicking day 15 in DatePicker sets `value.toString()` to the right date.
  - MonthPicker: going to the next year and clicking `Mar` gives `{year: y+1, month: 3}`.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Implement the components.
- [ ] **Step 4:** Run them. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: Combobox, DatePicker, MonthPicker`.

### Task 12: AppShell (sidebar, tab bar, floating New)

**Files:**
- Create: `src/lib/components/AppShell.svelte`, `AppShell.svelte.test.ts`

**Interfaces:**
- Produces:
  - `interface NavItem { href: string; label: string; icon: Component; group?: 'primary' | 'secondary' /* default primary */ }`, exported from `index.ts`.
  - **`AppShell`** props: `{ brand: string; nav: NavItem[]; current: string; newLabel?: string = 'New'; onNew: () => void; sidebarFooter?: Snippet; children: Snippet }`.
  - **Desktop (`md:`):** a 200px sidebar on `bg-crust`, at level 0 (`setLevel(0)` inside it).
    - From top to bottom: the brand (an accent 10px square + `font-bold`), a full-width primary New button, primary nav, a 1px layer-4 divider, secondary nav, and `sidebarFooter` pinned at the bottom.
    - The main area is on surface, with 24px padding, at level 1.
  - **Sidebar item:** 28px tall, `rounded-control`, muted text, hover `bg-surface` + text color.
    - The current item (`current === href`) gets `bg-layer-1 text-text shadow-[inset_2px_0_0_var(--color-accent)]` and an accent icon.
    - No rings except `focus-ring`.
    - The label truncates.
  - **Phone (below `md`):**
    - The sidebar is hidden.
    - A bottom tab bar (`bg-crust shadow-bar-up`, 52px) shows the **primary** items only. Each tab is icon above label (11px, 500 weight). The current tab is accent, with a 2px accent bar on its top edge.
    - A floating "+ New" button (primary Button with a Plus icon) sits `fixed right-3 bottom-[64px] shadow-float rounded-container`.
    - The content gets `pb-[120px]` so the tab bar and button never cover the last list row.
    - Page padding is 16px.

- [ ] **Step 1: Write failing tests:**
  - At 1024px, the sidebar is visible and the tab bar is hidden.
  - At 375px, the reverse, and the floating button is visible.
  - The current item has class `bg-layer-1`. Others hover to `bg-surface`.
  - Secondary-group items don't appear in the tab bar.
  - Clicking the New button (desktop) or the floating button (phone) calls `onNew` once.
  - **Long label:** the nav label "Analytics and long reports overview" truncates (`scrollWidth > clientWidth`).
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Implement the component.
- [ ] **Step 4:** Run them. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: AppShell with sidebar, tab bar and floating New`.

### Task 13: Charts, complete playground (checkpoint 2), packaging

**Files:**
- Create: `src/lib/charts/donut.ts`, `donut.test.ts`, `src/lib/components/BarList.svelte`, `ColumnChart.svelte`, `Donut.svelte`, `ChartToggle.svelte`, `Charts.svelte.test.ts`, `README.md`
- Modify: `src/routes/+page.svelte`, `src/routes/gallery/+page.svelte`, `src/routes/_demo/TrackerHome.svelte`, `src/lib/index.ts`

**Interfaces:**
- Produces:
  - `donutSegments(values: number[]): { start: number; end: number }[]`: fractions 0–1, cumulative. Negative values count as 0, and a zero total returns `[]`.
  - **`BarList`**: `{ items: { label: string; value: number; tone: Tone }[]; format: (v: number) => string }`.
    - Sorted descending.
    - Row: grid `minmax(0,110px) 1fr auto` with a dot (8×8, `rounded-none`) + label, a 6px track in `LEVEL_BG[above()]` with a `TONE_BG` fill at `value/max`, and the formatted value.
  - **`ColumnChart`**: `{ items: { label: string; value: number }[]; highlight?: number = 0; height?: number = 96 }`.
    - Flex columns with square tops, `LEVEL_BG[above(2)]`, and the highlighted column `bg-accent`.
    - Captions underneath.
  - **`Donut`**: `{ items: { label: string; value: number; tone: Tone }[]; size?: number = 140; thickness?: number = 18; center?: Snippet }`.
    - SVG arcs from `donutSegments`, using `var(--<tone>)` strokes, butt line caps and a 1px gap between segments.
    - When there are no segments, it draws an empty track ring at level+1.
  - **`ChartToggle`**: `{ value?: 'bars' | 'donut' = $bindable('bars'); children: Snippet<['bars' | 'donut']> }`. A SegmentedToggle labelled Bars/Donut, plus `children(value)`.

- [ ] **Step 1: Write failing node tests:** `donutSegments([1,1,2])` equals `[{start:0,end:.25},{start:.25,end:.5},{start:.5,end:1}]`, `donutSegments([0,0])` equals `[]`, and `donutSegments([-5, 5])` equals `[{start:0,end:0},{start:0,end:1}]`.
- [ ] **Step 2: Write failing browser tests:**
  - BarList renders items sorted by value, with the first bar's fill width at 100%.
  - Donut with all zeros renders the track circle and no segment paths.
  - ChartToggle switching to donut renders the Donut child.
- [ ] **Step 3:** Run them. Expected: FAIL.
- [ ] **Step 4:** Implement the charts.
- [ ] **Step 5:** Run them. Expected: PASS.
- [ ] **Step 6: Finish the playground.**
  - Phone frame (320×640) with `AppShell` + `TrackerHome` + an open "New" Modal button. The form is built from SegmentedToggle ×2, Combobox, CurrencyInput, NumberInput and DatePicker. Selecting Installment disables Debit and forces Credit.
  - Desktop frame with `AppShell` + `TrackerHome` + an Analytics panel showing BarList, Donut via ChartToggle, and ColumnChart.
  - A Menu and a Select on the page.
- [ ] **Step 7:** Finish the gallery with all overlay, picker, shell and chart variants.
- [ ] **Step 8: Write `README.md`:**
  - Install: `bun add github:<user>/nyash-shared-design-system`, or `bun add file:../nyash-shared-design-system` until a remote exists.
  - The CSS import order (`@import "tailwindcss"; @import "nyash-shared-design-system/theme.css";`).
  - Pasting the playground's `:root` block.
  - The component list, and the rules from spec section 4.6 in short form.
- [ ] **Step 9:** Run `bun run test`, `bun run check` and `bun run package`. Expected: all pass, `publint` reports no errors, and `dist/theme.css` exists.
- [ ] **Step 10: Consumer smoke check.** In the scratchpad, create a minimal SvelteKit app (`bunx sv create`), `bun add file:<repo>`, import the theme, render `<Button variant="primary">Save</Button>` inside a `Card`, and run `bun run build`. Expected: the build succeeds, and the built CSS contains `.bg-accent` (this proves `@source "./"` works from `node_modules`).
- [ ] **Step 11:** Commit: `feat: charts, complete playground, README, packaging`.
- [ ] **Step 12: Checkpoint 2.** Ask the user to review `/` and `/gallery` (overlays, pickers, shell, charts). Apply their changes as extra commits. Once they approve, update the `CLAUDE.md` status to "v1 implemented", and ask whether to merge `plan/design-system-v1`.
