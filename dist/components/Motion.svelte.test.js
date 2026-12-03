import '../../app.css';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { toast } from 'svelte-sonner';
import MotionFixture from './__fixtures__/MotionFixture.svelte';
afterEach(async () => {
    await page.viewport(1024, 768);
});
const anim = (el) => getComputedStyle(el).animationName;
const contentOf = (role) => page.getByRole(role).element().closest('[data-state]');
describe('SegmentedToggle motion', () => {
    it('has one indicator that slides to the selected segment and takes its width', async () => {
        const s = await render(MotionFixture, {});
        const group = s.getByRole('radiogroup', { name: 'Kind' }).element();
        const indicator = group.querySelector('[data-indicator]');
        expect(indicator).not.toBeNull();
        await expect.poll(() => getComputedStyle(indicator).transitionDuration).not.toBe('0s');
        await s.getByRole('radio', { name: 'Installment' }).click();
        const item = s.getByRole('radio', { name: 'Installment' }).element();
        await expect.poll(() => indicator.style.width).toBe(`${item.offsetWidth}px`);
        await expect.poll(() => indicator.style.translate).toBe(`${item.offsetLeft}px`);
    });
    it('still slides when the tab is in the background (no animation frames)', async () => {
        vi.stubGlobal('requestAnimationFrame', () => 0);
        try {
            const s = await render(MotionFixture, {});
            const indicator = s.getByRole('radiogroup', { name: 'Kind' }).element().querySelector('[data-indicator]');
            await expect.poll(() => getComputedStyle(indicator).transitionDuration).not.toBe('0s');
        }
        finally {
            vi.unstubAllGlobals();
        }
    });
    it('fades a segment between enabled and disabled over 150ms', async () => {
        const s = await render(MotionFixture, {});
        const debit = s.getByRole('radio', { name: 'Debit' }).element();
        const style = getComputedStyle(debit);
        expect(style.transitionProperty).toContain('opacity');
        expect(style.transitionDuration).toContain('0.15s');
    });
});
describe('overlay motion', () => {
    it('desktop modal scales and fades in', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('button', { name: 'Open' }).click();
        await expect.element(page.getByRole('dialog')).toBeVisible();
        expect(anim(page.getByRole('dialog').element())).toBe('nsds-modal-in');
    });
    it('phone modal is a drawer that slides up', async () => {
        await page.viewport(375, 700);
        const s = await render(MotionFixture, {});
        await s.getByRole('button', { name: 'Open' }).click();
        await expect.element(page.getByRole('dialog')).toBeVisible();
        expect(anim(page.getByRole('dialog').element())).toBe('nsds-drawer-in');
    });
    it('select list grows down from the trigger', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('combobox', { name: 'Card' }).click();
        await expect.element(page.getByRole('listbox')).toBeVisible();
        expect(anim(contentOf('listbox'))).toBe('nsds-dropdown-in');
    });
    it('menu grows down too', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('button', { name: 'Actions' }).click();
        await expect.element(page.getByRole('menu')).toBeVisible();
        expect(anim(page.getByRole('menu').element())).toBe('nsds-dropdown-in');
    });
    it('a click popover fades in', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('button', { name: 'Click popover' }).click();
        await expect.element(page.getByText('clicked')).toBeVisible();
        expect(anim(page.getByText('clicked').element().closest('[data-state]'))).toBe('nsds-fade-in');
    });
    it('a hover popover opens on hover and rises into place', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('button', { name: 'Hover popover' }).hover();
        await expect.element(page.getByText('hovered')).toBeVisible();
        expect(anim(page.getByText('hovered').element().closest('[data-state]'))).toBe('nsds-rise-in');
    });
});
/**
 * Freezes an element's animation at a quarter of its duration and reads how far it has gone.
 * The enter must still be visibly moving there, not already mostly done in the first frames.
 */
function quarterway(el, read) {
    const a = el.getAnimations()[0];
    a.pause();
    a.currentTime = a.effect.getTiming().duration / 4;
    return read(getComputedStyle(el));
}
// inset(0 -48px calc(A% - Bpx)): A is the hidden share of the box, 100 → 0 as it grows
const revealed = (s) => 1 - Number(/calc\(([\d.e-]+)%/.exec(s.clipPath)[1]) / 100;
describe('enter motion is visible, not over in the first frame', () => {
    it('the select list is less than 60% grown a quarter of the way in', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('combobox', { name: 'Card' }).click();
        await expect.element(page.getByRole('listbox')).toBeVisible();
        expect(quarterway(contentOf('listbox'), revealed)).toBeLessThan(0.6);
    });
    it('a click popover is less than 60% faded in a quarter of the way in', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('button', { name: 'Click popover' }).click();
        await expect.element(page.getByText('clicked')).toBeVisible();
        const el = page.getByText('clicked').element().closest('[data-state]');
        expect(quarterway(el, (st) => Number(st.opacity))).toBeLessThan(0.6);
    });
    it('a hover popover has risen less than 60% of the way a quarter of the way in', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('button', { name: 'Hover popover' }).hover();
        await expect.element(page.getByText('hovered')).toBeVisible();
        const el = page.getByText('hovered').element().closest('[data-state]');
        // translate goes from 100% of its height to 0
        const left = quarterway(el, (st) => {
            const y = st.translate.split(' ')[1] ?? '0';
            return y.endsWith('%') ? parseFloat(y) / 100 : parseFloat(y) / el.offsetHeight;
        });
        expect(1 - left).toBeLessThan(0.6);
    });
});
describe('toast', () => {
    it('keeps the default cursor and no text selection', async () => {
        await render(MotionFixture, {});
        toast('Saved iFood');
        await expect.element(page.getByText('Saved iFood')).toBeVisible();
        const el = page.getByText('Saved iFood').element().closest('[data-sonner-toast]');
        expect(getComputedStyle(el).userSelect).toBe('none');
        expect(getComputedStyle(el).cursor).toBe('default');
    });
});
