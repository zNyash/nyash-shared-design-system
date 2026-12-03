import { themeVars } from './math';
/** Writes the theme knobs (and boosted status chroma) as inline custom properties. */
export function applyTheme(s, el = document.documentElement) {
    for (const [name, value] of Object.entries(themeVars(s)))
        el.style.setProperty(name, value);
}
