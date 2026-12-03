import '../../app.css';
import { afterEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import ShellFixture from './__fixtures__/ShellFixture.svelte';
afterEach(async () => {
    await page.viewport(1024, 768);
});
describe('AppShell on desktop', () => {
    it('shows the sidebar, not the tab bar', async () => {
        await page.viewport(1024, 768);
        const s = await render(ShellFixture, {});
        await expect.element(s.getByRole('navigation', { name: 'Sidebar' })).toBeVisible();
        await expect.element(s.getByRole('navigation', { name: 'Tabs', includeHidden: true })).not.toBeVisible();
        await expect.element(s.getByTestId('fab')).not.toBeVisible();
    });
    it('marks the current item on layer-1, others hover to surface', async () => {
        const s = await render(ShellFixture, {});
        const side = s.getByRole('navigation', { name: 'Sidebar' });
        await expect.element(side.getByRole('link', { name: 'Home' })).toHaveClass('bg-layer-1');
        await expect.element(side.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
        await expect.element(side.getByRole('link', { name: 'Cards' })).toHaveClass('hover:bg-surface');
    });
    it('the sidebar New button calls onNew once', async () => {
        const s = await render(ShellFixture, {});
        await s.getByRole('navigation', { name: 'Sidebar' }).getByRole('button', { name: 'New' }).click();
        await expect.element(s.getByTestId('created')).toHaveTextContent('1');
    });
    it('long labels truncate', async () => {
        const s = await render(ShellFixture, { analyticsLabel: 'Analytics and long reports overview' });
        const link = s
            .getByRole('navigation', { name: 'Sidebar' })
            .getByRole('link', { name: 'Analytics and long reports overview' });
        const label = link.element().querySelector('span');
        expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
        expect(getComputedStyle(label).textOverflow).toBe('ellipsis');
    });
});
describe('AppShell on phones', () => {
    it('shows the tab bar with primary items only, and the floating New', async () => {
        await page.viewport(375, 700);
        const s = await render(ShellFixture, {});
        await expect.element(s.getByRole('navigation', { name: 'Sidebar', includeHidden: true })).not.toBeVisible();
        const tabs = s.getByRole('navigation', { name: 'Tabs' });
        await expect.element(tabs).toBeVisible();
        expect(tabs.element().querySelectorAll('a')).toHaveLength(2);
        await expect.element(tabs.getByRole('link', { name: 'Cards' })).not.toBeInTheDocument();
        await s.getByTestId('fab').click();
        await expect.element(s.getByTestId('created')).toHaveTextContent('1');
    });
});
