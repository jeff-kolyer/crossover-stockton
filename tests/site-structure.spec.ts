import { test, expect } from '@playwright/test';

test('editorial pages, sources, and tracker routes remain usable', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'From survival to stewardship.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'The Crossover' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Post-scarcity' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Stewardship', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'The Stockton Chapter' })).toBeVisible();
  await expect(page.locator('.identity')).toContainText('crossover');
  await expect(page.locator('.identity svg')).toBeVisible();

  for (const [route, heading] of [
    ['/crossover', 'A mind built for survival.'],
    ['/post-scarcity', 'The possibility of abundance.'],
    ['/stewardship', 'The care of existence itself.'],
    ['/teachings', 'The teachings of Crossover.'],
    ['/community-animal-park', 'The Community Animal Park'],
    ['/community-cat', 'The Community Cat'],
    ['/cat-at-the-door', 'The Cat at the Door'],
    ['/ripon-dilemma', 'The Ripon Dilemma'],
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
  await expect(page.getByRole('heading', { name: 'Three possibilities.' })).toBeVisible();
  await expect(page.locator('main')).toContainText('Stewardship in practice.');

  await page.goto('/workspace.html');
  await expect(page.locator('#page')).toContainText('Reality Workspace');
  await expect(page.locator('.ws-topbar')).toContainText('crossover');
  await expect(page.locator('#ws-nav .ws-nav-item')).toHaveCount(7);
  await page.reload();
  await expect(page.locator('#page')).toContainText('Reality Workspace');
  await page.locator('#page a[href="#tasks"]').first().click();
  await expect(page).toHaveURL(/workspace\.html#tasks$/);
  await expect(page.locator('#page')).toContainText('Tasks');
  await page.goto('/workspace.html#records');
  await expect(page).toHaveURL(/workspace\.html#records$/);
  await expect(page.locator('#page')).toContainText('Record Explorer');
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
  await expect(page).toHaveURL(/\/workspace\.html$/);
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
  expect(dimensions.scroll, `Workspace overflows at ${testInfo.project.name}`).toBeLessThanOrEqual(dimensions.width + 1);

  await page.goto('/work');
  await expect(page).toHaveURL(/\/workspace\.html$/);
  await page.goto('/about');
  await expect(page.locator('.site-header')).toBeVisible();
  await page.goto('/workspace.html');
  await expect(page.locator('.ws-topbar')).toBeVisible();
});

test('homepage links to Animal Services Explorer and CSV dataset is accessible', async ({ page, request }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', err => errors.push(err.message));

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Teachings' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Explore the teachings/i })).toHaveAttribute('href', '/teachings');
  await expect(page.getByRole('heading', { name: 'The Stockton Chapter' })).toBeVisible();
  const workLink = page.getByRole('link', { name: /Explore the work/i });
  await expect(workLink).toHaveAttribute('href', '/workspace.html');

  await page.goto('/teachings');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('The teachings of Crossover.');
  await expect(page.locator('a[href="/crossover/crossover-teachings1.html"]')).toBeVisible();
  await expect(page.locator('a[href="/crossover/crossover-teachings2.html"]')).toBeVisible();
  await expect(page.locator('a[href="/religion/crossover-religion-to-reality.html"]')).toBeVisible();
  await expect(page.locator('a[href="/transformation/"]')).toBeVisible();
  await expect(page.locator('a[href="/scrooge/"]')).toBeVisible();

  await page.goto('/transformation/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('From disconnection');
  const transformDims = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
  expect(transformDims.scroll, `Transformation overflows at ${testInfo.project.name}`).toBeLessThanOrEqual(transformDims.width + 1);
  await expect(page.locator('.brand')).toHaveAttribute('href', '/teachings');
  await expect(page.getByRole('link', { name: '← Teachings' })).toHaveAttribute('href', '/teachings');

  await page.goto('/scrooge/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const scroogeDims = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
  expect(scroogeDims.scroll, `Scrooge overflows at ${testInfo.project.name}`).toBeLessThanOrEqual(scroogeDims.width + 1);
  await expect(page.locator('.brand')).toHaveAttribute('href', '/teachings');

  await page.goto('/community-cat');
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
  await expect(page.getByRole('heading', { name: 'The enabling technologies' })).toBeVisible();
  await expect(page.locator('main')).toContainText('Artificial intelligence');
  await expect(page.locator('main').getByRole('link', { name: /Explore stewardship/i })).toHaveAttribute('href', '/stewardship');

  await page.goto('/stewardship');
  await expect(page.locator('main').getByRole('link', { name: /The Ripon Dilemma/i })).toHaveAttribute('href', '/ripon-dilemma');
  await expect(page.locator('main').getByRole('link', { name: /The Community Animal Park/i }).first()).toHaveAttribute('href', '/community-animal-park');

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

  await page.goto('/workspace.html#records/DATA-2026-002');
  const taskExplorerLink = page.locator('#page').getByRole('link', { name: /Open Animal Services Explorer/ });
  await expect(taskExplorerLink).toBeVisible();
  await expect(taskExplorerLink).toHaveAttribute('href', '/explore/animal-care/');

  await page.goto('/workspace.html#records');
  await page.locator('[data-record-type]').selectOption('Crossover article');
  await expect(page.locator('#page')).toContainText('The Community Cat');
  await page.locator('[data-record-type]').selectOption('Proposal');
  await expect(page.locator('#page')).toContainText('The Community Animal Park');
  await page.locator('[data-record-type]').selectOption('all');
  await page.locator('[data-record-search]').fill('Community Cat');
  await expect(page.locator('#page')).toContainText('PUB-2026-001');
  expect(errors).toEqual([]);
});
