import { themeVars, type ThemeSettings } from './math';

/** Writes the theme knobs (and boosted status chroma) as inline custom properties. */
export function applyTheme(s: ThemeSettings, el: HTMLElement = document.documentElement): void {
	for (const [name, value] of Object.entries(themeVars(s))) el.style.setProperty(name, value);
}
