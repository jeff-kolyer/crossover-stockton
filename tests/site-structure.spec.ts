import { test, expect } from '@playwright/test';

test('editorial pages, sources, and tracker routes remain usable', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Wanting to help is simpler than knowing how.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'An overlooked challenge of planetary stewardship.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Community cats. Stray dogs.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'From a burden to a purpose.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'From awareness to action.' })).toBeVisible();
  await expect(page.locator('main')).toContainText('30–40M');
  await expect(page.locator('main')).toContainText('27.7%');
  await expect(page.locator('main')).toContainText('7,183');
  await expect(page.locator('.identity')).toContainText('crossover');
  await expect(page.locator('.identity svg')).toBeVisible();

  for (const [route, heading] of [
    ['/crossover', 'The Crossover'],
    ['/post-scarcity', 'Capacity gives us a choice.'],
    ['/stewardship', 'Care for the whole living system.'],
    ['/community-animal-park', 'The Community Animal Park'],
    ['/community-cat', 'The Community Cat'],
    ['/ripon-dilemma', 'The Ripon Dilemma'],
    ['/work', 'See clearly. Act locally.'],
    ['/about', 'How Crossover works in Stockton.']
  ]) {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(heading);
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toContainText(heading);
  }
  await expect(page.locator('a[href="https://www.linkedin.com/in/jeff-kolyer"]')).toBeVisible();
  await expect(page.locator('.site-footer a[href="/about"]')).toBeVisible();
  await page.goto('/stewardship');
  await expect(page.locator('iframe[title="CBS News Sacramento report on Ripon cat-feeding restrictions"]')).toHaveAttribute('src', /x7_BDjM662k/);
  await expect(page.locator('main')).toContainText('The Ripon dilemma');

  await page.goto('/workspace.html#pathways');
  await expect(page.locator('#page')).toContainText('Tracked pathways');
  await expect(page.locator('.site-header')).toContainText('Home');
  await expect(page.locator('.site-header')).toContainText('The Work');
  await expect(page.locator('.site-header')).not.toContainText('← The Work');
  await expect(page.locator('#work-tabs a')).toHaveCount(3);
  await page.reload();
  await expect(page.locator('#page')).toContainText('Tracked pathways');
  await page.locator('#work-tabs a[href="#tasks"]').click();
  await expect(page).toHaveURL(/workspace\.html#tasks$/);
  await expect(page.locator('#page')).toContainText('Tasks');
  await page.locator('#work-tabs a[href="#evidence"]').click();
  await expect(page).toHaveURL(/workspace\.html#evidence$/);
  await expect(page.locator('#page')).toContainText('Evidence');
});

test('public navigation and layout fit each viewport', async ({ page }, testInfo) => {
  await page.goto('/');
  if (await page.locator('.menu-button').isVisible()) {
    await page.locator('.menu-button').click();
    await expect(page.locator('.menu-button')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'About' })).toBeVisible();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'The Work' }).click();
  } else {
    await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'About' })).toBeHidden();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'The Work' }).click();
  }
  await expect(page).toHaveURL(/\/work$/);
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
  expect(dimensions.scroll, `Public site overflows at ${testInfo.project.name}`).toBeLessThanOrEqual(dimensions.width + 1);

  const publicHeader = await page.evaluate(() => {
    const h = document.querySelector('.site-header')?.getBoundingClientRect();
    const s = document.querySelector('.identity-text strong');
    const a = document.querySelector('.public-nav a');
    return {
      height: Math.round(h?.height || 0),
      brandFont: s ? getComputedStyle(s).fontSize : '',
      navFont: a ? getComputedStyle(a).fontSize : ''
    };
  });
  await page.goto('/workspace.html#pathways');
  const workHeader = await page.evaluate(() => {
    const h = document.querySelector('.site-header')?.getBoundingClientRect();
    const s = document.querySelector('.identity-text strong');
    const a = document.querySelector('.public-nav a');
    return {
      height: Math.round(h?.height || 0),
      brandFont: s ? getComputedStyle(s).fontSize : '',
      navFont: a ? getComputedStyle(a).fontSize : ''
    };
  });
  expect(workHeader).toEqual(publicHeader);
});

test('homepage links to Animal Services Explorer and CSV dataset is accessible', async ({ page, request }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', err => errors.push(err.message));

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Community cats. Stray dogs.' })).toBeVisible();
  const exploreLink = page.getByRole('link', { name: 'Open the Animal Services Data Explorer' });
  await expect(exploreLink).toHaveAttribute('href', '/explore/animal-care/');
  await expect(exploreLink).not.toHaveAttribute('target', '_blank');

  await page.getByRole('link', { name: /Read The Community Cat/i }).click();
  await expect(page).toHaveURL(/\/community-cat$/);
  await expect(page.getByRole('heading', { name: 'The Community Cat' })).toBeVisible();
  await expect(page.locator('main')).toContainText('Section 6.04.020');

  await page.goto('/explore/animal-care/');
  await expect(page.locator('header .brand-link')).toContainText('crossover');
  await expect(page.locator('header .brand-link')).toHaveAttribute('href', '/');
  await expect(page.locator('header')).toContainText('Stockton, CA');
  await expect(page.locator('header')).toContainText('Animal Services Data Explorer');
  await expect(page.locator('header')).toContainText('Understanding the lives of animals through public records.');
  await expect(page.locator('main')).toContainText('Key findings (2025 kennel reports)');
  await expect(page.locator('main')).toContainText('4,068 / 4,042');
  await expect(page.locator('main')).toContainText('1,073 cats returned or released');

  await page.goto('/post-scarcity');
  await expect(page.getByRole('heading', { name: 'Three hopes as machines take on routine work' })).toBeVisible();
  await expect(page.locator('main')).toContainText('Post-scarcity engineering in practice.');
  await expect(page.locator('main').getByRole('link', { name: 'The Ripon Dilemma' })).toHaveAttribute('href', '/ripon-dilemma');
  await expect(page.locator('main').getByRole('link', { name: 'The Community Animal Park' })).toHaveAttribute('href', '/community-animal-park');

  await page.goto('/explore/animal-care/');
  await page.locator('#nav').getByRole('link', { name: 'Field records' }).click();
  await expect(page).toHaveURL(/\/explore\/animal-care\/#field-records$/);
  await expect(page.locator('main')).toContainText('7,183');

  await page.locator('#f_type').selectOption('Stray');
  await expect(page).toHaveURL(/\/explore\/animal-care\/#field-records\?type=Stray$/);
  await expect(page.locator('main')).toContainText('2,540');

  await page.locator('#nav').getByRole('link', { name: 'Investigations' }).click();
  await expect(page).toHaveURL(/\/explore\/animal-care\/#investigations$/);
  await expect(page.locator('main')).toContainText('Identifying sterilized animals');

  await page.goBack();
  await expect(page).toHaveURL(/\/explore\/animal-care\/#field-records\?type=Stray$/);
  await expect(page.locator('main')).toContainText('2,540');

  await page.reload();
  await expect(page.locator('main')).toContainText('2,540');

  await page.locator('#nav').getByRole('link', { name: 'Sources' }).click();
  await expect(page).toHaveURL(/\/explore\/animal-care\/#sources$/);
  const csvLink = page.getByRole('link', { name: /Download redacted field-call dataset/i });
  await expect(csvLink).toBeVisible();
  await expect(csvLink).toHaveAttribute('href', './stockton-animal-services-field-calls.csv');

  const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
  expect(dimensions.scroll, `Explorer overflows at ${testInfo.project.name}`).toBeLessThanOrEqual(dimensions.width + 1);

  const csvRes = await request.get('/explore/animal-care/stockton-animal-services-field-calls.csv');
  expect(csvRes.status()).toBe(200);
  const csvLines = (await csvRes.text()).trimEnd().split('\n');
  expect(csvLines.length).toBe(7184);
  expect(csvLines[0]).toBe('"Date","Type","Subtype","Status","Resolution","ZIP","Animals"');

  await page.goto('/workspace.html#pathways/p/PW-04/t/WORK-2026-011');
  const taskExplorerLink = page.locator('#panel').getByRole('link', { name: 'Open Animal Services Explorer' });
  await expect(taskExplorerLink).toBeVisible();
  await expect(taskExplorerLink).toHaveAttribute('href', '/explore/animal-care/');

  await page.goto('/workspace.html#evidence');
  await page.locator('#record-filter').selectOption('Crossover article');
  await expect(page.locator('#record-results')).toContainText('The Community Cat');
  await page.locator('#record-filter').selectOption('Proposal');
  await expect(page.locator('#record-results')).toContainText('The Community Animal Park');
  await page.locator('#record-filter').selectOption('All');
  await page.locator('#record-q').fill('Community Cat');
  await expect(page.locator('#record-results')).toContainText('PUB-2026-001');
  expect(errors).toEqual([]);
});
