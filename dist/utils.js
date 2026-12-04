import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';
/**
 * Teaches tailwind-merge the theme's custom utilities. Without this it reads `text-body` as a
 * color and drops it next to `text-muted`, losing the font size.
 */
const twMerge = extendTailwindMerge({
    extend: {
        theme: {
            radius: ['small', 'control', 'container'],
            shadow: ['float', 'bar', 'bar-up']
        },
        classGroups: {
            'font-size': [
                {
                    text: [
                        'page-title',
                        'section-title',
                        'card-title',
                        'value',
                        'value-sm',
                        'body',
                        'body-strong',
                        'label',
                        'caption',
                        'overline',
                        'button',
                        'input',
                        'option',
                        'tab',
                        'badge',
                        'title',
                        'subtitle'
                    ]
                }
            ]
        }
    }
});
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}
