# Accessibility Standards — StickerGiant Next.js

## Standard
Target: WCAG 2.2 Level AA
Reference: https://www.w3.org/TR/WCAG22/

## Automated tooling
- axe-core via @axe-core/playwright for component and page-level audits
- Run against localhost dev server or staging URL
- Run Lighthouse accessibility audit as a secondary pass

## Severity mapping
Apply this classification to all axe violations:

| Severity | axe impact value | Definition |
|----------|-----------------|------------|
| Critical | critical | Blocks keyboard or screen reader users from completing a flow |
| High     | serious  | WCAG AA violation with no viable workaround |
| Medium   | moderate | WCAG AA violation with partial workaround |
| Low      | minor    | Best practice or AAA deviation |

## On every new component
1. Check for missing or non-descriptive accessible names (buttons, links, inputs, images)
2. Verify keyboard focus order is logical and visible (no outline: none without replacement)
3. Confirm color contrast meets 4.5:1 for normal text, 3:1 for large text and UI components
4. Ensure interactive elements are reachable and operable by keyboard alone
5. Run axe-core against the component in isolation before marking work complete

## On every PR touching UI
- Run the full axe audit against affected pages
- Include a11y findings in the PR description under an "Accessibility" heading
- Critical or High violations must be resolved before merge
- Medium violations must have a filed issue before merge

## Critical user flows — require manual screen reader test before release
- Product configurator (sticker customization)
- Add to cart and checkout funnel
- Account creation and login
- Search and filtering

## Do not use
- Accessibility overlays (EqualWeb, accessiBe, UserWay) — they patch rendered HTML
  and do not fix source-level issues
- aria-label as a substitute for visible labels on form inputs
- Positive tabindex values
- outline: none or outline: 0 without a replacement focus indicator

## Preferred patterns
- Use semantic HTML elements before reaching for ARIA
- Prefer <button> over <div role="button"> for interactive elements
- All images: meaningful alt text or alt="" for decorative images
- Form inputs: always paired with a visible <label> or aria-labelledby
- Modals and drawers: trap focus on open, restore focus on close
- Toast notifications: use role="status" or role="alert" as appropriate
- Loading states: announce to screen readers via aria-live regions
