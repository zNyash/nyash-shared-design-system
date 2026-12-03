/**
 * Themes every app can offer in its picker. Presets set colors only, never sizes or radii.
 * Make a new one in the theme editor (`/`, "Copy theme object") and add it here.
 */
export const PRESETS = [
    { id: 'default', label: 'Default' },
    {
        id: 'gruvbox-material',
        label: 'Gruvbox Material',
        accent: { hue: 117, chroma: 0.11 },
        colors: {
            crust: '#282828',
            surface: '#32302f',
            'layer-1': '#373432',
            'layer-2': '#3c3836',
            'layer-3': '#45403d',
            'layer-4': '#504945',
            'layer-5': '#5a524c',
            text: '#ddc7a1',
            'text-muted': '#a89984',
            accent: '#a9b665',
            'on-accent': '#32302f'
        }
    }
];
