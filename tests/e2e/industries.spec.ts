import { expect, test } from './support/test';

test.describe('industry pages', () => {
  test('Healthcare: top, case studies, specifics with tags, reviews, FAQ, explore', async ({
    page,
  }) => {
    await page.goto('/industries/healthcare');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Healthcare UI/UX design for complex products',
    );
    const crumbs = page.getByRole('navigation', { name: 'Breadcrumb' });
    await expect(crumbs.getByRole('link', { name: 'Industries' })).toHaveAttribute(
      'href',
      '/industries',
    );
    await expect(crumbs.getByText('Healthcare')).toHaveAttribute('aria-current', 'page');

    // Four case rows; none of these cases has a page yet, so nothing is linked.
    await expect(page.locator('.ed-case')).toHaveCount(4);
    await expect(
      page.locator('.ed-case').getByRole('link', { name: 'View case study' }),
    ).toHaveCount(0);

    await expect(page.locator('.ed-col')).toHaveCount(5);
    const roles = page.locator('.ed-spec__c').nth(1).locator('.ed-tags li');
    await expect(roles).toHaveText([
      'Doctors',
      'Nurses',
      'Clinic managers',
      'Pharmacists',
      'Patients',
      'Admins',
    ]);
    await expect(page.locator('#types .ed-row')).toHaveCount(4);
    await expect(page.locator('.ed-qa')).toHaveCount(4);
    await expect(page.locator('.ed-qa').first()).toHaveAttribute('open', '');

    const stage = page.locator('.ed-rev__stage');
    await stage.scrollIntoViewIfNeeded();
    await expect(stage.locator('.ed-q.is-on figcaption b')).toHaveText('Mark Feinberg');

    // Explore: 5 service cards (no pages yet), the 3 platforms, 11 other industries.
    const explore = page.locator('#explore');
    await expect(explore.locator('.ed-ex__grp')).toHaveCount(3);
    const platforms = explore.locator('.ed-ex__grp').nth(1).locator('.ed-card');
    await expect(platforms).toHaveCount(3);
    await expect(platforms.first()).toHaveAttribute('href', '/platforms/saas');
    await expect(explore.locator('.ed-tile')).toHaveCount(11);
  });

  test('the list page and the Healthcare tile of the SaaS page lead to the industry', async ({
    page,
  }) => {
    await page.goto('/industries');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Industries we design for');
    await expect(page.locator('a.ed-tile', { hasText: 'Healthcare' })).toHaveAttribute(
      'href',
      '/industries/healthcare',
    );

    await page.goto('/platforms/saas');
    await expect(page.locator('#industries a.ed-tile')).toHaveCount(1);
    await expect(page.locator('#industries a.ed-tile')).toHaveAttribute(
      'href',
      '/industries/healthcare',
    );
  });
});
