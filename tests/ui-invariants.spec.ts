import { test, expect } from '@playwright/test';

test('Reality Workspace full-screen shell, navigation, and global search work without overflow', async ({ page }, testInfo) => {
  await page.goto('/workspace.html');
  await expect(page).toHaveTitle('Reality Workspace · Crossover');
  await expect(page.getByRole('heading', { name: 'Reality Workspace' })).toBeVisible();
  await expect(page.locator('body')).not.toContainText('New note');

  // Overview focus cards and Animal Services Data Explorer link
  await expect(page.locator('.ws-focus-card')).toHaveCount(3);
  await expect(page.locator('#page')).toContainText('Community Cats');
  await expect(page.locator('#page')).toContainText('Street Dogs');
  await expect(page.locator('#page')).toContainText('Pet-Friendly Housing');
  await expect(page.locator('#page a[href="/explore/animal-care/"]').first()).toBeVisible();

  const width = testInfo.project.use.viewport!.width;
  const size = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth
  }));
  expect(size.scroll, `Page overflows at ${width}px`).toBeLessThanOrEqual(size.viewport + 1);

  if (width < 900) {
    // Mobile: bottom navigation (Home, Tasks, Calendar, Records, More), hamburger drawer, and autofocus global search overlay
    await expect(page.locator('#ws-bottom-nav .ws-bottom-item')).toHaveCount(5);
    await expect(page.locator('#ws-bottom-nav')).toContainText('Home');
    await expect(page.locator('#ws-bottom-nav')).toContainText('Tasks');
    await expect(page.locator('#ws-bottom-nav')).toContainText('Calendar');
    await expect(page.locator('#ws-bottom-nav')).toContainText('Records');
    await expect(page.locator('#ws-bottom-nav')).toContainText('More');

    await page.locator('#ws-menu-btn').click();
    await expect(page.locator('#ws-sidebar')).toHaveClass(/is-open/);
    await page.locator('#ws-nav a[href="#focus/community-cats"]').click();
    await expect(page).toHaveURL(/workspace\.html#focus\/community-cats$/);
    await expect(page.locator('#ws-sidebar')).not.toHaveClass(/is-open/);

    await page.locator('#ws-mobile-search-btn').click();
    await expect(page.locator('#ws-search-overlay')).toBeVisible();
    await expect(page.locator('#ws-mobile-search-input')).toBeFocused();
    await page.locator('#ws-mobile-search-input').fill('Ripon');
    await expect(page).toHaveURL(/workspace\.html#search$/);
    await expect(page.locator('#page')).toContainText('The Ripon Dilemma');
  } else {
    // Desktop: Crossover brand link to /, Reality Workspace pill, persistent sidebar, and global search
    await expect(page.locator('.ws-brand')).toHaveAttribute('href', '/');
    await expect(page.locator('.ws-topbar-pill')).toHaveText('Reality Workspace');
    await expect(page.locator('#ws-nav .ws-nav-item')).toHaveCount(7);
    await page.locator('#ws-global-search').fill('Ripon');
    await expect(page).toHaveURL(/workspace\.html#search$/);
    await expect(page.locator('#page')).toContainText('The Ripon Dilemma');
  }
});

test('Focus area pages, Tasks, Calendar, and legacy redirects work cleanly', async ({ page }) => {
  await page.goto('/workspace.html#focus/community-cats');
  await expect(page.locator('[data-action="back"]')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Community Cats');
  await expect(page.locator('#page')).toContainText('Current Focus');
  await expect(page.locator('#page')).toContainText('Tasks & Calendar');
  await expect(page.locator('#page')).toContainText('Publications & Resources');
  await expect(page.locator('#page')).toContainText('The Community Cat');

  // Opening an article from inside the workspace renders it within the workspace shell
  await page.locator('#page a[href="#records/PUB-2026-001"]').first().click();
  await expect(page).toHaveURL(/workspace\.html#records\/PUB-2026-001$/);
  await expect(page.locator('#page [data-action="back"]')).toBeVisible();
  await expect(page.locator('#page .ws-public-link')).toHaveAttribute('href', '/community-cat');
  await expect(page.locator('#page .ws-article-body')).toContainText('Section 6.04.020');
  await expect(page.locator('#page .ws-article-body')).toContainText('becoming aware of our own escapes');
  await expect(page.locator('#page')).toContainText('Related tasks');

  // Street Dogs features Our first visit to Stockton Animal Services (FLD-2026-001) and renders full field report
  await page.goto('/workspace.html#focus/stray-dogs');
  await expect(page.locator('#page a[href="#records/FLD-2026-001"]').first()).toBeVisible();
  await page.locator('#page a[href="#records/FLD-2026-001"]').first().click();
  await expect(page).toHaveURL(/workspace\.html#records\/FLD-2026-001$/);
  await expect(page.locator('#page .ws-figure figcaption')).toContainText('AI-generated reconstruction');
  await expect(page.locator('#page .ws-article-body')).toContainText('Why we went');
  await expect(page.locator('#page .ws-article-body')).toContainText('Visitor information');

  // The Ripon Dilemma renders centered article layout, dated update, CBS Sacramento video embed, and all sources
  await page.goto('/workspace.html#records/PUB-2026-003');
  await expect(page.locator('#page .ws-article-shell')).toBeVisible();
  await expect(page.locator('#page .ws-updates-box')).toContainText('Temporary Restraining Order');
  await expect(page.locator('#page .ws-article-body')).toContainText('Court pauses Ordinance 941');
  await expect(page.locator('#page .ws-article-body iframe[src*="x7_BDjM662k"]')).toBeVisible();
  await expect(page.locator('#page .ws-video-fallback a')).toHaveAttribute('href', 'https://www.youtube.com/watch?v=x7_BDjM662k');
  await expect(page.locator('#page')).toContainText('Stocktonia (Nov. 19, 2026)');
  await expect(page.locator('#page')).toContainText('Alley Cat Allies (Dec. 8, 2026)');
  await expect(page.locator('#page')).toContainText('City of Ripon');

  // Public /ripon-dilemma route shows the same dated update and video from the canonical Markdown source
  await page.goto('/ripon-dilemma');
  await expect(page.locator('main')).toContainText('Temporary Restraining Order');
  await expect(page.locator('main iframe[src*="x7_BDjM662k"]')).toBeVisible();

  // Tasks view & search
  await page.goto('/workspace.html#tasks');
  await expect(page).toHaveTitle('Tasks · Reality Workspace');
  await expect(page.locator('#page')).toContainText('9 open');
  await page.locator('[data-task-search]').fill('CBS');
  await expect(page.locator('#page')).toContainText('Contact CBS reporter Charlie Lapastora');
  await page.locator('a[href="#tasks/WORK-2026-007"]').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contact CBS reporter Charlie Lapastora');
  await expect(page.locator('#page')).toContainText('Instructions');
  await expect(page.locator('#page')).toContainText('Related records');

  // Calendar view distinguishes confirmed vs unscheduled
  await page.goto('/workspace.html#calendar');
  await expect(page.locator('#page')).toContainText('Confirmed & Upcoming');
  await expect(page.locator('#page')).toContainText('Animal Balance scheduled Stockton spay/neuter clinic');
  await expect(page.locator('#page')).toContainText('Ripon Ordinance 941 preliminary injunction hearing (reported)');
  await expect(page.locator('#page')).toContainText('To be scheduled');
  await expect(page.locator('#page')).toContainText("St. Mary's field visit");

  // Legacy evidence link redirects cleanly to records
  await page.goto('/workspace.html#evidence/r/SHEL-2024-001');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('2024 animal intake and outcome report');
  await expect(page.locator('#page')).toContainText('SHEL-2024-001');
});

test('Record Explorer filter and search work cleanly', async ({ page }) => {
  await page.goto('/workspace.html#records');
  await expect(page).toHaveTitle('Record Explorer · Reality Workspace');
  await page.locator('[data-record-type]').selectOption('Crossover article');
  await expect(page.locator('#page')).toContainText('The Community Cat');
  await page.locator('[data-record-type]').selectOption('Proposal');
  await expect(page.locator('#page')).toContainText('The Community Animal Park');
  await page.locator('[data-record-type]').selectOption('all');
  await page.locator('[data-record-search]').fill('Community Cat');
  await expect(page.locator('#page')).toContainText('PUB-2026-001');
  await page.locator('[data-record-search]').fill('planetary');
  await expect(page.locator('#page')).toContainText('Planetary Stewardship');
  await page.locator('#page a[href="#records/VID-2026-001"]').click();
  await expect(page.locator('#page iframe[src*="K9VX_vF_rpU"]')).toBeVisible();
});
