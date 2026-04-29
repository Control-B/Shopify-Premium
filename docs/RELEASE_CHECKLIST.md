# Release Checklist (Execution Order)

Use this as the final runbook before Theme Store submission.

## 1) Static Validation

- [ ] Run `./scripts/run-theme-check.sh`
- [ ] Resolve all critical and high-severity findings
- [ ] Ensure no dead sections/snippets/assets remain

## 2) Functional QA (Core Journeys)

- [ ] Home: hero, editorial, trust, featured, AI-ready blocks render cleanly
- [ ] Product: media gallery, add to cart, fit/trust blocks, sticky ATC
- [ ] Collection: sorting and filter chip removal
- [ ] Cart: cart page actions and drawer interactions
- [ ] Search: standard + predictive results behavior

## 3) Accessibility QA

- [ ] Keyboard-only pass on Home/Product/Collection/Cart/Search
- [ ] Focus order and visible focus ring verified
- [ ] Dialog behaviors verified (open/close/escape/focus trap)
- [ ] Contrast checks with default palette and one alternate merchant palette
- [ ] Reduced-motion preference respected

## 4) Performance QA

- [ ] Run Lighthouse on live preview URLs:
  - [ ] Home
  - [ ] Product
  - [ ] Collection
  - [ ] Cart
  - [ ] Search
- [ ] Validate target thresholds:
  - [ ] Performance >= 90
  - [ ] Accessibility >= 95
  - [ ] Best Practices >= 90
  - [ ] SEO >= 90
- [ ] Optimize largest offenders (usually LCP image payload and blocking work)

## 5) Commerce and International Readiness

- [ ] Markets/multi-currency display verified
- [ ] Locale strings verified in non-default locale
- [ ] RTL sanity check for critical layout surfaces

## 6) Merchant Experience QA

- [ ] Section settings labels are clear and non-technical
- [ ] Core sections provide layout/color/spacing controls
- [ ] No hardcoded brand-locked demo copy in required merchant areas

## 7) Submission Evidence Pack

- [ ] Save Lighthouse reports
- [ ] Capture short QA notes and known constraints
- [ ] Reference:
  - `docs/PRE_SUBMISSION_QA_REPORT.md`
  - `docs/SUBMISSION_GO_NO_GO.md`
- [ ] Final decision: GO / NO-GO documented with date
