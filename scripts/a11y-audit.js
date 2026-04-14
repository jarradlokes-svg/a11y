const { chromium } = require('playwright');
const { injectAxe, checkA11y, getViolations } = require('axe-playwright');
const fs = require('fs');

const PAGES_TO_AUDIT = [
  { name: 'Home', path: '/' },
  { name: 'Product listing', path: '/stickers' },
  { name: 'Product detail', path: '/stickers/custom-stickers' },
  { name: 'Cart', path: '/cart' },
  { name: 'Checkout', path: '/checkout' },
  { name: 'Account login', path: '/account/login' },
];

const SEVERITY_ORDER = ['critical', 'serious', 'moderate', 'minor'];

async function runAudit() {
  const browser = await chromium.launch();
  const context = await browser.newContext();

  const allViolations = [];
  let hasBlockingViolation = false;

  for (const page of PAGES_TO_AUDIT) {
    const tab = await context.newPage();
    await tab.goto(`http://localhost:3000${page.path}`, { waitUntil: 'networkidle' });
    await injectAxe(tab);

    const violations = await getViolations(tab, null, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] },
    });

    for (const v of violations) {
      allViolations.push({ page: page.name, path: page.path, ...v });
      if (v.impact === 'critical' || v.impact === 'serious') {
        hasBlockingViolation = true;
      }
    }

    await tab.close();
  }

  allViolations.sort(
    (a, b) => SEVERITY_ORDER.indexOf(a.impact) - SEVERITY_ORDER.indexOf(b.impact)
  );

  fs.writeFileSync('a11y-report.json', JSON.stringify(allViolations, null, 2));

  console.log(`\n=== Accessibility audit results ===`);
  console.log(`Total violations: ${allViolations.length}`);

  for (const sev of SEVERITY_ORDER) {
    const count = allViolations.filter((v) => v.impact === sev).length;
    if (count > 0) console.log(`  ${sev}: ${count}`);
  }

  if (hasBlockingViolation) {
    console.error('\nBuild blocked: Critical or Serious violations found. See a11y-report.json.');
    process.exit(1);
  } else {
    console.log('\nNo blocking violations. Medium and Low findings saved to a11y-report.json.');
  }

  await browser.close();
}

runAudit().catch((err) => {
  console.error(err);
  process.exit(1);
});
