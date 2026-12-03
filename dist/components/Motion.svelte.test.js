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
/** Freezes an element's first animation at `fraction` of its duration and reads its style. */
function at(el, fraction) {
    const a = el.getAnimations()[0];
    a.pause();
    a.currentTime = a.effect.getTiming().duration * fraction;
    return getComputedStyle(el);
}
const duration = (el) => el.getAnimations()[0].effect.getTiming().duration;
/** shadcn's floating content: starts invisible, at 95%, and 8px toward its trigger. */
const FROM = { bottom: '0px -8px', top: '0px 8px', left: '8px 0px', right: '-8px 0px' };
function expectPopIn(el) {
    expect(anim(el)).toBe('nsds-pop-in');
    expect(duration(el)).toBe(150);
    const start = at(el, 0);
    expect(Number(start.opacity)).toBe(0);
    expect(start.scale).toBe('0.95');
    expect(start.translate).toBe(FROM[el.getAttribute('data-side') ?? 'bottom']);
}
describe('overlay motion (shadcn)', () => {
    it('desktop modal fades and zooms in from 95% over 200ms', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('button', { name: 'Open' }).click();
        await expect.element(page.getByRole('dialog')).toBeVisible();
        const el = page.getByRole('dialog').element();
        expect(anim(el)).toBe('nsds-modal-in');
        expect(duration(el)).toBe(200);
        const start = at(el, 0);
        expect(Number(start.opacity)).toBe(0);
        expect(start.scale).toBe('0.95');
    });
    it('phone modal is a drawer that slides up with the vaul curve over 500ms', async () => {
        await page.viewport(375, 700);
        const s = await render(MotionFixture, {});
        await s.getByRole('button', { name: 'Open' }).click();
        await expect.element(page.getByRole('dialog')).toBeVisible();
        const el = page.getByRole('dialog').element();
        expect(anim(el)).toBe('nsds-drawer-in');
        expect(duration(el)).toBe(500);
        expect(getComputedStyle(el).animationTimingFunction).toBe('cubic-bezier(0.32, 0.72, 0, 1)');
    });
    it('the select list pops in from the trigger', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('combobox', { name: 'Card' }).click();
        await expect.element(page.getByRole('listbox')).toBeVisible();
        expectPopIn(contentOf('listbox'));
    });
    it('the menu pops in too', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('button', { name: 'Actions' }).click();
        await expect.element(page.getByRole('menu')).toBeVisible();
        expectPopIn(page.getByRole('menu').element());
    });
    it('a click popover pops in', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('button', { name: 'Click popover' }).click();
        await expect.element(page.getByText('clicked')).toBeVisible();
        expectPopIn(page.getByText('clicked').element().closest('[data-state]'));
    });
    it('a hover popover opens on hover and pops in the same way', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('button', { name: 'Hover popover' }).hover();
        await expect.element(page.getByText('hovered')).toBeVisible();
        expectPopIn(page.getByText('hovered').element().closest('[data-state]'));
    });
    it('floating content is still fading in a quarter of the way through', async () => {
        const s = await render(MotionFixture, {});
        await s.getByRole('combobox', { name: 'Card' }).click();
        await expect.element(page.getByRole('listbox')).toBeVisible();
        expect(Number(at(contentOf('listbox'), 0.25).opacity)).toBeLessThan(0.6);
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
