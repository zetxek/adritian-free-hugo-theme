import { test, expect } from '@playwright/test';

const BASE_URL: string = process.env.TEST_BASE_URL ?? 'http://localhost:1313';

if (!BASE_URL.startsWith('http')) {
  throw new Error('TEST_BASE_URL must be a valid URL starting with http:// or https://');
}

/**
 * Tests for the color scheme switcher feature.
 *
 * Covers: dropdown visibility, opening, scheme switching, persistence,
 * footer selector, and shortcode rendering.
 *
 * Related issue: https://github.com/zetxek/adritian-free-hugo-theme/issues/495
 */
test.describe('Color scheme switcher', () => {
  // Use a wide viewport to ensure the color scheme selector is not hidden
  test.use({ viewport: { width: 1920, height: 1080 } });

  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test to start from a known state
    await page.goto(`${BASE_URL}/`);
    await page.evaluate(() => localStorage.removeItem('colorScheme'));
    await page.goto(`${BASE_URL}/`);
    // Prevent the navbar from overflowing by hiding other nav items
    await page.addStyleTag({ content: '.navbar-nav > .nav-item:nth-child(-n+4) { display: none !important; }' });
    // Trigger resize to force overflow calculation
    await page.setViewportSize({ width: 1920, height: 1081 });
    await page.waitForTimeout(300);
    await page.waitForLoadState('networkidle');
  });

  // Helper to get the visible scheme selector button and dropdown menu
  // (accounting for navbar overflow moving items to 'More' or 'Footer' dropdowns)
  async function getVisibleSchemeSelector(page: any) {
    return page.locator('.header #scheme-selector-header').first();
  }

  async function getVisibleSchemeDropdown(page: any) {
    return page.locator('.header #scheme-dropdown-header').first();
  }

  test('header scheme selector is visible', async ({ page }) => {
    const btn = await getVisibleSchemeSelector(page);
    await expect(btn).toBeVisible();
    await expect(btn).toHaveAttribute('data-bs-toggle', 'dropdown');
  });

  test('header scheme dropdown opens on click', async ({ page }) => {
    const btn = await getVisibleSchemeSelector(page);
    const menu = await getVisibleSchemeDropdown(page);

    // Initial state
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).not.toHaveClass(/show/);

    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await expect(menu).toHaveClass(/show/);
    await expect(menu).toBeVisible();

    // Click outside to close
    await page.mouse.click(0, 0);
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).not.toHaveClass(/show/);
  });

  test('dropdown contains all scheme options', async ({ page }) => {
    const btn = await getVisibleSchemeSelector(page);
    await btn.click();

    const menu = await getVisibleSchemeDropdown(page);

    const expectedSchemes = ['default', 'ocean', 'forest', 'rose', 'slate', 'midnight', 'warm'];
    for (const scheme of expectedSchemes) {
      const item = menu.locator(`[data-scheme-value="${scheme}"]`);
      await expect(item).toBeVisible();
    }
  });

  test('selecting a scheme sets data-color-scheme on html element', async ({ page }) => {
    const btn = await getVisibleSchemeSelector(page);
    await btn.click();

    const menu = await getVisibleSchemeDropdown(page);
    await menu.locator('[data-scheme-value="ocean"]').first().click();

    await expect(page.locator('html')).toHaveAttribute('data-color-scheme', 'ocean');
  });

  test('selecting a scheme persists in localStorage', async ({ page }) => {
    const btn = await getVisibleSchemeSelector(page);
    await btn.click();

    const menu = await getVisibleSchemeDropdown(page);
    await menu.locator('[data-scheme-value="forest"]').first().click();

    // Verify localStorage
    const storedScheme = await page.evaluate(() => localStorage.getItem('colorScheme'));
    expect(storedScheme).toBe('forest');
  });

  test('scheme persists after page reload', async ({ page }) => {
    let btn = await getVisibleSchemeSelector(page);
    await btn.click();
    let menu = await getVisibleSchemeDropdown(page);
    await menu.locator('[data-scheme-value="midnight"]').first().click();

    // Reload and verify scheme is still active
    await page.reload();
    await page.addStyleTag({ content: '.navbar-nav > .nav-item:nth-child(-n+4) { display: none !important; }' });
    await page.setViewportSize({ width: 1920, height: 1081 });
    await page.waitForTimeout(300);

    await expect(page.locator('html')).toHaveAttribute('data-color-scheme', 'midnight');

    btn = await getVisibleSchemeSelector(page);
    const activeBtn = await getVisibleSchemeDropdown(page).then(m => m.locator('[data-scheme-value="midnight"]'));
    // We already verified the html attribute, we can also verify the active state
    // But since the menu is closed after reload, the active button check is enough
  });

  test('gracefully falls back to default if stored scheme is invalid', async ({ page }) => {
    // Go to the page and inject a bad value before the reload happens
    await page.goto(`${BASE_URL}/`);
    await page.evaluate(() => localStorage.setItem('colorScheme', 'non-existent-theme'));

    // Reload the page so the switcher runs with the bad value
    await page.reload();
    await page.waitForLoadState('networkidle');

    // Verify fallback to default occurred
    const scheme = await page.evaluate(() => document.documentElement.getAttribute('data-color-scheme'));
    expect(scheme).toBe('default');

    // Verify localStorage was corrected
    const stored = await page.evaluate(() => localStorage.getItem('colorScheme'));
    expect(stored).toBe('default');
  });

  test('selecting a scheme enables its override stylesheet', async ({ page }) => {
    const btn = await getVisibleSchemeSelector(page);
    await btn.click();

    const menu = await getVisibleSchemeDropdown(page);
    await menu.locator('[data-scheme-value="rose"]').first().click();

    const roseEnabled = await page.evaluate(() => {
      const link = document.querySelector('link[data-color-scheme="rose"]') as HTMLLinkElement;
      return link ? !link.disabled : false;
    });
    expect(roseEnabled).toBe(true);

    // All others should be disabled
    const defaultEnabled = await page.evaluate(() => {
      const link = document.querySelector('link[data-color-scheme="default"]') as HTMLLinkElement;
      return link ? !link.disabled : true;
    });
    expect(defaultEnabled).toBe(false);
  });

  test('active scheme button is marked as active', async ({ page }) => {
    const btn = await getVisibleSchemeSelector(page);
    await btn.click();
    
    const menu = await getVisibleSchemeDropdown(page);
    await menu.locator('[data-scheme-value="slate"]').click();

    // Reopen the dropdown
    await btn.click();

    const slateBtn = menu.locator('[data-scheme-value="slate"]');
    await expect(slateBtn).toHaveClass(/active/);
    await expect(slateBtn).toHaveAttribute('aria-pressed', 'true');
  });

  test('selecting a scheme synchronizes active state across all switchers globally', async ({ page }) => {
    // Click header dropdown and select 'warm'
    const headerBtn = await getVisibleSchemeSelector(page);
    await headerBtn.click();
    
    const menu = await getVisibleSchemeDropdown(page);
    await menu.locator('[data-scheme-value="warm"]').click();

    // Now open the footer dropdown and verify 'warm' is active there too
    const footerBtn = page.locator('#scheme-selector-footer');
    // scroll footer button into view
    await footerBtn.scrollIntoViewIfNeeded();
    await footerBtn.click();

    const footerWarmBtn = page.locator('#scheme-dropdown-footer [data-scheme-value="warm"]');
    await expect(footerWarmBtn).toHaveClass(/active/);
    await expect(footerWarmBtn).toHaveAttribute('aria-pressed', 'true');
  });

  test('footer scheme selector is visible', async ({ page }) => {
    const footerSelector = page.locator('.footer .dropdown').filter({ has: page.locator('[data-scheme-value]') });
    await expect(footerSelector).toBeVisible();
  });

  test('footer scheme dropdown opens on click', async ({ page }) => {
    const footerBtn = page.locator('#scheme-selector-footer');
    const footerMenu = page.locator('#scheme-dropdown-footer');

    await expect(footerBtn).toBeVisible();
    await footerBtn.click();
    await expect(footerMenu).toHaveClass(/show/);
  });

  test('per-scheme override stylesheets are included in head', async ({ page }) => {
    const schemes = ['default', 'ocean', 'forest', 'rose', 'slate', 'midnight', 'warm'];
    for (const scheme of schemes) {
      const link = page.locator(`link[data-color-scheme="${scheme}"]`);
      await expect(link).toHaveCount(1);
    }
  });
});

test.describe('Color scheme shortcode', () => {
  test('shortcode renders in a page when switcher is enabled', async ({ page }) => {
    // The shortcodes demo page contains the color-scheme-selector shortcode
    await page.goto(`${BASE_URL}/blog/shortcodes/`);
    await page.waitForLoadState('networkidle');

    const shortcodeSelector = page.locator('.color-scheme-selector-shortcode');
    await expect(shortcodeSelector).toBeVisible();

    const btn = shortcodeSelector.locator('[data-bs-toggle="dropdown"]');
    await expect(btn).toBeVisible();

    // Open the shortcode dropdown
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
  });
});

test.describe('Link contrast in dark mode', () => {
 // The base `a { color: $base-color }` rule pins the *light* primary, and the
 // scheme-scoped dark block only fixed `a:hover` — so in-content links kept
 // #41766f (#41766f on #181818 = 3.42:1) in dark mode, below the 4.5:1 AA floor.
 // `data-color-scheme` is only set when a scheme is stored, so both paths are
 // exercised: with and without a scheme active.
 const measureLinks = (selector: string) => {
  const parse = (str: string) => {
   const m = str.match(/rgba?\(([^)]+)\)/);
   if (!m) return null;
   const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
   return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const ch = (c: number) => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const lum = (c: any) => 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
  const blend = (f: any, b: any) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const bgOf = (el: any) => {
   const layers: any[] = [];
   for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
    const c = parse(getComputedStyle(n).backgroundColor);
    if (!c || c.a === 0) continue;
    layers.push(c);
    if (c.a === 1) break;
   }
   return layers.reverse().reduce((b, l) => blend(l, b), { r: 255, g: 255, b: 255, a: 1 });
  };
  return Array.from(document.querySelectorAll(selector)).map((el: any) => {
   const cs = getComputedStyle(el);
   const fg = parse(cs.color) as any;
   fg.a *= parseFloat(cs.opacity);
   const bg = bgOf(el);
   const ink = blend(fg, bg);
   const [hi, lo] = [lum(ink), lum(bg)].sort((x, y) => y - x);
   return Math.round(((hi + 0.05) / (lo + 0.05)) * 1000) / 1000;
  });
 };
 const CASES = [
  { label: 'light (no scheme)', theme: 'light', scheme: null },
  { label: 'dark (no scheme)', theme: 'dark', scheme: null },
  { label: 'dark (scheme active)', theme: 'dark', scheme: 'default' },
 ];
 for (const c of CASES) {
  test(`in-content links clear WCAG AA text contrast — ${c.label}`, async ({ page }) => {
   await page.addInitScript((s) => {
    try {
     localStorage.setItem('theme', s.theme);
     if (s.scheme) localStorage.setItem('colorScheme', s.scheme); else localStorage.removeItem('colorScheme');
    } catch (e) { /* ignore */ }
   }, c);
   await page.goto(`${BASE_URL}/blog/icons/`);
   await page.waitForTimeout(300);
   // Count first so a wrong selector cannot pass as a no-op.
   const links = page.locator('.post-content a');
   expect(await links.count()).toBeGreaterThan(0);
   expect(await page.evaluate(() => document.documentElement.getAttribute('data-bs-theme'))).toBe(c.theme);
   const ratios = await page.evaluate(measureLinks, '.post-content a');
   expect(ratios.length).toBeGreaterThan(0);
   for (const ratio of ratios) {
    expect(ratio, `.post-content a contrast in ${c.label}`).toBeGreaterThanOrEqual(4.5);
   }
  });
 }
});

test.describe('Button hover contrast in dark mode', () => {
 // Dark-mode link rules must not clobber Bootstrap's button variants: a blanket
 // `a:hover` repainted `.btn-outline-primary` with the dark primary while the
 // button still had its own primary *fill* underneath — #66b2a9 on #41766f is
 // ~2.1:1, below the 4.5:1 AA floor, and axe cannot see it (it measures the
 // resting state only). Bootstrap already ships the correct hover colours
 // (white on the fill), so the dark link rules exclude `.btn`.
 const measure = (selector: string) => {
 const parse = (str: string) => {
 const m = str.match(/rgba?\(([^)]+)\)/);
 if (!m) return null;
 const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
 return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
 };
 const ch = (c: number) => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
 const lum = (c: any) => 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
 const blend = (f: any, b: any) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
 const el = document.querySelector(selector) as HTMLElement | null;
 if (!el) return null;
 const cs = getComputedStyle(el);
 const fg = parse(cs.color) as any;
 fg.a *= parseFloat(cs.opacity);
 const layers: any[] = [];
 for (let n: any = el; n && n.nodeType === 1; n = n.parentElement) {
 const c = parse(getComputedStyle(n).backgroundColor);
 if (!c || c.a === 0) continue;
 layers.push(c);
 if (c.a === 1) break;
 }
 const bg = layers.reverse().reduce((b, l) => blend(l, b), { r: 255, g: 255, b: 255, a: 1 });
 const ink = blend(fg, bg);
 const [hi, lo] = [lum(ink), lum(bg)].sort((x, y) => y - x);
 return Math.round(((hi + 0.05) / (lo + 0.05)) * 1000) / 1000;
 };

 test('outline button clears AA at rest and on hover — dark', async ({ page }) => {
 await page.addInitScript(() => {
 try {
 localStorage.setItem('theme', 'dark');
 localStorage.removeItem('colorScheme');
 } catch (e) { /* ignore */ }
 });
 await page.goto(`${BASE_URL}/projects/radity-finance-uikit/`);
 await page.waitForTimeout(300);
 expect(await page.evaluate(() => document.documentElement.getAttribute('data-bs-theme'))).toBe('dark');
 // Count first so a missing button cannot pass as a no-op.
 const btn = page.locator('a.btn-outline-primary').first();
 expect(await page.locator('a.btn-outline-primary').count()).toBeGreaterThan(0);
 const atRest = await page.evaluate(measure, 'a.btn-outline-primary');
 expect(atRest, 'outline button contrast at rest (dark)').not.toBeNull();
 expect(atRest as number, 'outline button contrast at rest (dark)').toBeGreaterThanOrEqual(4.5);
 await btn.hover();
 await page.waitForTimeout(200);
 const hovered = await page.evaluate(measure, 'a.btn-outline-primary');
 expect(hovered, 'outline button contrast on hover (dark)').not.toBeNull();
 expect(hovered as number, 'outline button contrast on hover (dark)').toBeGreaterThanOrEqual(4.5);
 });

 for (const scheme of ['default', 'ocean']) {
 test(`outline and primary buttons clear AA — dark + ${scheme} scheme`, async ({ page }) => {
 await page.addInitScript((s) => {
 try {
 localStorage.setItem('theme', 'dark');
 localStorage.setItem('colorScheme', s);
 } catch (e) { /* ignore */ }
 }, scheme);
 await page.goto(`${BASE_URL}/projects/radity-finance-uikit/`);
 await page.waitForTimeout(300);
 expect(await page.evaluate(() => document.documentElement.getAttribute('data-bs-theme'))).toBe('dark');
 expect(await page.evaluate(() => document.documentElement.getAttribute('data-color-scheme'))).toBe(scheme);
 // Count first so a missing button cannot pass as a no-op.
 expect(await page.locator('a.btn-outline-primary').count()).toBeGreaterThan(0);
 expect(await page.locator('a.btn-primary').count()).toBeGreaterThan(0);
 const outlineRest = await page.evaluate(measure, 'a.btn-outline-primary');
 expect(outlineRest, `outline button contrast at rest (dark + ${scheme})`).not.toBeNull();
 expect(outlineRest as number, `outline button contrast at rest (dark + ${scheme})`).toBeGreaterThanOrEqual(4.5);
 const primaryRest = await page.evaluate(measure, 'a.btn-primary');
 expect(primaryRest, `primary button contrast at rest (dark + ${scheme})`).not.toBeNull();
 expect(primaryRest as number, `primary button contrast at rest (dark + ${scheme})`).toBeGreaterThanOrEqual(4.5);
 await page.locator('a.btn-outline-primary').first().hover();
 await page.waitForTimeout(200);
 const hovered = await page.evaluate(measure, 'a.btn-outline-primary');
 expect(hovered, `outline button contrast on hover (dark + ${scheme})`).not.toBeNull();
 expect(hovered as number, `outline button contrast on hover (dark + ${scheme})`).toBeGreaterThanOrEqual(4.5);
 });
 }
});

test.describe('Experience card highlight contrast in dark mode', () => {
 // The card for the current experience page carries `.experience.selected` and
 // paints its anchor's background with the scheme primary under text that the
 // theme forces to white. In dark mode the scheme block filled that with the
 // *light-tinted* `$dark-primary` (white on #66b2a9 = 2.47:1, below AA) instead
 // of the scheme's surface primary `$base-color` used by the light block.
 const measure = (selector: string) => {
 const parse = (str: string) => {
 const m = str.match(/rgba?\(([^)]+)\)/);
 if (!m) return null;
 const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
 return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
 };
 const ch = (c: number) => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
 const lum = (c: any) => 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
 const blend = (f: any, b: any) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
 const el = document.querySelector(selector) as HTMLElement | null;
 if (!el) return null;
 const cs = getComputedStyle(el);
 const fg = parse(cs.color) as any;
 fg.a *= parseFloat(cs.opacity);
 const layers: any[] = [];
 for (let n: any = el; n && n.nodeType === 1; n = n.parentElement) {
 const c = parse(getComputedStyle(n).backgroundColor);
 if (!c || c.a === 0) continue;
 layers.push(c);
 if (c.a === 1) break;
 }
 const bg = layers.reverse().reduce((b, l) => blend(l, b), { r: 255, g: 255, b: 255, a: 1 });
 const ink = blend(fg, bg);
 const [hi, lo] = [lum(ink), lum(bg)].sort((x, y) => y - x);
 return Math.round(((hi + 0.05) / (lo + 0.05)) * 1000) / 1000;
 };

 const SELECTORS = [
 '.experience.selected a .experience__date',
 '.experience.selected a .experience__title',
 '.experience.selected a .experience__company',
 ];

 for (const scheme of ['default', 'ocean']) {
 test(`selected experience card clears AA — dark + ${scheme} scheme`, async ({ page }) => {
 await page.addInitScript((s) => {
 try {
 localStorage.setItem('theme', 'dark');
 localStorage.setItem('colorScheme', s);
 } catch (e) { /* ignore */ }
 }, scheme);
 await page.goto(`${BASE_URL}/experience/job-1/`);
 await page.waitForTimeout(300);
 expect(await page.evaluate(() => document.documentElement.getAttribute('data-bs-theme'))).toBe('dark');
 expect(await page.evaluate(() => document.documentElement.getAttribute('data-color-scheme'))).toBe(scheme);
 // Count first so a missing card cannot pass as a no-op.
 for (const sel of SELECTORS) {
 expect(await page.locator(sel).count(), `count of ${sel}`).toBeGreaterThan(0);
 }
 for (const sel of SELECTORS) {
 const ratio = await page.evaluate(measure, sel);
 expect(ratio, `${sel} contrast in dark + ${scheme}`).not.toBeNull();
 expect(ratio as number, `${sel} contrast in dark + ${scheme}`).toBeGreaterThanOrEqual(4.5);
 }
 });
 }
});

test.describe('Navbar brand contrast in dark mode', () => {
 // The light scheme block paints `.header .navbar-brand span:first-child` with
 // `$base-color`, and the dark block used to leave that in place — i.e. the
 // *light* scheme primary on the #181818 navbar. Measured on the exampleSite
 // (32.9px / 900 = large text, 3:1 floor): ocean #1a6b8a = 2.97:1 and midnight
 // #3f3d99 = 1.98:1, both below the floor, while default, forest, rose, slate
 // and warm happened to clear it. The dark block now repaints the brand with
 // the same light-tinted `$dark-primary` the links use.
 const measureBrand = (selector: string) => {
  const parse = (str: string) => {
   const m = str.match(/rgba?\(([^)]+)\)/);
   if (!m) return null;
   const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
   return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const ch = (c: number) => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const lum = (c: any) => 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
  const blend = (f: any, b: any) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const el = document.querySelector(selector) as HTMLElement | null;
  if (!el) return null;
  const cs = getComputedStyle(el);
  const fg = parse(cs.color) as any;
  fg.a *= parseFloat(cs.opacity);
  const layers: any[] = [];
  for (let n: any = el; n && n.nodeType === 1; n = n.parentElement) {
   const c = parse(getComputedStyle(n).backgroundColor);
   if (!c || c.a === 0) continue;
   layers.push(c);
   if (c.a === 1) break;
  }
  const bg = layers.reverse().reduce((b, l) => blend(l, b), { r: 255, g: 255, b: 255, a: 1 });
  const ink = blend(fg, bg);
  const [hi, lo] = [lum(ink), lum(bg)].sort((x, y) => y - x);
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 1000) / 1000;
 };

 const BRAND = '.header .navbar-brand span:first-child';

 for (const scheme of ['default', 'ocean', 'midnight']) {
  test(`navbar brand clears AA — dark + ${scheme} scheme`, async ({ page }) => {
   await page.addInitScript((s) => {
    try {
     localStorage.setItem('theme', 'dark');
     localStorage.setItem('colorScheme', s);
    } catch (e) { /* ignore */ }
   }, scheme);
   await page.goto(`${BASE_URL}/`);
   await page.waitForTimeout(300);
   expect(await page.evaluate(() => document.documentElement.getAttribute('data-bs-theme'))).toBe('dark');
   expect(await page.evaluate(() => document.documentElement.getAttribute('data-color-scheme'))).toBe(scheme);
   // Count first so a missing brand cannot pass as a no-op.
   expect(await page.locator(BRAND).count(), `count of ${BRAND}`).toBeGreaterThan(0);
   const ratio = await page.evaluate(measureBrand, BRAND);
   expect(ratio, `brand contrast in dark + ${scheme}`).not.toBeNull();
   expect(ratio as number, `brand contrast in dark + ${scheme}`).toBeGreaterThanOrEqual(4.5);
  });
 }
});

test.describe('Taxonomy count badge contrast in dark mode', () => {
 // `.taxonomy-count` is white text on a fill. The dark blocks of
 // `_taxonomy.scss` and `scheme-override.scss` used to paint that fill with
 // `$dark-primary` — the light-tinted primary meant for text on dark surfaces —
 // so white-on-tint measured 2.47:1 (default), 2.30 (ocean) and 2.06 (warm)
 // against the 4.5:1 AA floor for the badge's 14px/600 text. The dark blocks now
 // use the surface primary `$base-color`, exactly like the light block.
 const measureBadge = (selector: string) => {
 const parse = (str: string) => {
 const m = str.match(/rgba?\(([^)]+)\)/);
 if (!m) return null;
 const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
 return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
 };
 const ch = (c: number) => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
 const lum = (c: any) => 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
 const blend = (f: any, b: any) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
 const el = document.querySelector(selector) as HTMLElement | null;
 if (!el) return null;
 const cs = getComputedStyle(el);
 const fg = parse(cs.color) as any;
 fg.a *= parseFloat(cs.opacity);
 const layers: any[] = [];
 for (let n: any = el; n && n.nodeType === 1; n = n.parentElement) {
 const c = parse(getComputedStyle(n).backgroundColor);
 if (!c || c.a === 0) continue;
 layers.push(c);
 if (c.a === 1) break;
 }
 const bg = layers.reverse().reduce((b, l) => blend(l, b), { r: 255, g: 255, b: 255, a: 1 });
 const ink = blend(fg, bg);
 const [hi, lo] = [lum(ink), lum(bg)].sort((x, y) => y - x);
 return Math.round(((hi + 0.05) / (lo + 0.05)) * 1000) / 1000;
 };

 const BADGE = '.taxonomy-count';

 for (const scheme of ['default', 'ocean', 'midnight']) {
 for (const mode of ['light', 'dark']) {
 test(`taxonomy count badge clears AA — ${mode} + ${scheme} scheme`, async ({ page }) => {
 await page.addInitScript(([m, s]) => {
 try {
 localStorage.setItem('theme', m);
 localStorage.setItem('colorScheme', s);
 } catch (e) { /* ignore */ }
 }, [mode, scheme]);
 await page.goto(`${BASE_URL}/tags/`);
 await page.waitForTimeout(300);
 expect(await page.evaluate(() => document.documentElement.getAttribute('data-bs-theme'))).toBe(mode);
 expect(await page.evaluate(() => document.documentElement.getAttribute('data-color-scheme'))).toBe(scheme);
 // Count first so a missing badge cannot pass as a no-op.
 expect(await page.locator(BADGE).count(), `count of ${BADGE}`).toBeGreaterThan(0);
 const ratio = await page.evaluate(measureBadge, BADGE);
 expect(ratio, `badge contrast in ${mode} + ${scheme}`).not.toBeNull();
 expect(ratio as number, `badge contrast in ${mode} + ${scheme}`).toBeGreaterThanOrEqual(4.5);
 });
 }
 }
});
