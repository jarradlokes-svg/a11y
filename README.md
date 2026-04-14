# StickerGiant Next.js — Accessibility Setup

Pre-built workflow ready to drop into the Next.js repo when access is available.

## What's here

```
CLAUDE-accessibility.md        ← Append to the project's CLAUDE.md
.github/workflows/
  accessibility.yml            ← CI workflow — blocks PRs on Critical/Serious violations
scripts/
  a11y-audit.js                ← Audit script — runs axe-core against key pages
```

## How to wire it in

### 1. Copy files into the Next.js repo root
```bash
cp -r nextjs-a11y-setup/.github <nextjs-repo>/
cp -r nextjs-a11y-setup/scripts <nextjs-repo>/
```

### 2. Append accessibility standards to project CLAUDE.md
```bash
cat nextjs-a11y-setup/CLAUDE-accessibility.md >> <nextjs-repo>/CLAUDE.md
```

### 3. Install dependencies
```bash
cd <nextjs-repo>
npm install --save-dev @axe-core/playwright axe-playwright playwright
npx playwright install chromium
```

### 4. Verify the audit script runs
```bash
npm run dev &
node scripts/a11y-audit.js
```

## Coverage ceiling

Automated (axe-core): ~57% of WCAG issues by volume
Manual (checklist below): covers the remaining ~43% on critical flows

## Manual testing checklist — run before release on critical flows

- [ ] Navigate entire page using Tab and Shift+Tab only — no pointer
- [ ] All interactive elements reachable and operable by keyboard
- [ ] Visible focus indicator present on every focused element
- [ ] Complete checkout funnel using NVDA + Firefox (Windows) or VoiceOver + Safari (Mac)
- [ ] Form errors announced to screen reader on submit
- [ ] Modal/drawer focus trap works: focus stays inside, Escape closes and restores focus
- [ ] Product image alt text is descriptive and product-specific
- [ ] Color contrast passes on all text
- [ ] Custom sticker configurator fully operable by keyboard

## Critical flows requiring manual screen reader sign-off
1. Product configurator (sticker customization)
2. Add to cart and checkout funnel
3. Account creation and login
4. Search and filtering

## Standard
WCAG 2.2 Level AA — https://www.w3.org/TR/WCAG22/
