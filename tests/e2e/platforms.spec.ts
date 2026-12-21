import { expect, test } from './support/test';

test.describe('platform pages', () => {
  test('SaaS: top, case studies, process stages, reviews, FAQ, other platforms', async ({
    page,
  }) => {
    await page.goto('/platforms/saas');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('SaaS UI/UX design agency');
    const crumbs = page.getByRole('navigation', { name: 'Breadcrumb' });
    await expect(crumbs.getByRole('link', { name: 'Platforms' })).toHaveAttribute(
      'href',
      '/platforms',
    );
    await expect(crumbs.getByText('SaaS & web apps')).toHaveAttribute('aria-current', 'page');

    // Four case rows; only existing case pages are linked.
    await expect(page.locator('.ed-case')).toHaveCount(4);
    await expect(
      page.locator('.ed-case').nth(1).getByRole('link', { name: 'View case study' }),
    ).toHaveAttribute('href', '/cases/signal-sigma');
    await expect(
      page.locator('.ed-case').first().getByRole('link', { name: 'View case study' }),
    ).toHaveCount(0);
    // An empty result is not shown.
    await expect(page.locator('.ed-case').nth(2).getByText('Result', { exact: true })).toHaveCount(
      0,
    );

    await expect(page.locator('.ed-col')).toHaveCount(5);
    await expect(page.locator('.ed-tile')).toHaveCount(12);
    await expect(page.locator('.ed-qa')).toHaveCount(4);
    await expect(page.locator('.ed-qa').first()).toHaveAttribute('open', '');

    // The other platforms are offered, not this one.
    const others = page.locator('#next .ed-card');
    await expect(others).toHaveCount(2);
    await expect(others.first()).toHaveAttribute('href', '/platforms/mobile');
  });

  test('the product stage swaps the first steps of the process', async ({ page }) => {
    await page.goto('/platforms/saas');
    const line = page.locator('.ed-proc__set');
    await expect(line.locator('h3').first()).toHaveText('Discovery');
    const redesign = page.getByRole('radio', { name: /Redesign/ });
    await redesign.click();
    await expect(redesign).toHaveAttribute('aria-checked', 'true');
    await expect(line.locator('h3').first()).toHaveText('UX/UI audit');
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('radio', { name: /New features/ })).toBeFocused();
    await expect(line.locator('h3').first()).toHaveText('Requirements');
  });

  test('reviews change with the arrows; "Discuss your project" opens the booking panel', async ({
    page,
  }) => {
    await page.goto('/platforms/saas');
    const stage = page.locator('.ed-rev__stage');
    await stage.scrollIntoViewIfNeeded();
    await expect(stage.locator('.ed-q.is-on figcaption b')).toHaveText('Benn Eames');
    await page.getByRole('button', { name: 'Next review' }).click();
    await expect(stage.locator('.ed-q.is-on figcaption b')).toHaveText('Mike Hapner');
    await page.getByRole('button', { name: 'Previous review' }).click();
    await expect(stage.locator('.ed-q.is-on figcaption b')).toHaveText('Benn Eames');

    await page.waitForLoadState('networkidle');
    await page.locator('.ed-hero').getByRole('link', { name: 'Discuss your project' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
  });
});
