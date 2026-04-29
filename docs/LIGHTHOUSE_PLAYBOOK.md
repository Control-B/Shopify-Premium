# Lighthouse Optimization Playbook

## Performance

- Prioritize single LCP element per template.
- Preload LCP image only when deterministic.
- Avoid slider-heavy hero implementations on first viewport.
- Inline only critical CSS; defer non-critical stylesheet fragments.
- Load section JS only when section exists in DOM.
- Use passive listeners and avoid long main-thread tasks.

## Accessibility

- Audit focus order after each interactive section addition.
- Verify button labels, form labels, and landmark regions.
- Use heading hierarchy checks on all templates.
- Test with keyboard-only and screen reader pass.

## Best Practices

- Serve modern image formats with fallback strategy.
- Use secure links and safe target handling.
- Avoid deprecated browser APIs.

## SEO

- Consistent semantic landmarks.
- Product and article metadata completeness.
- Internal linking between editorial and commerce surfaces.

## Runbook

1. Capture mobile Lighthouse on Home, Product, Collection, Cart, Search.
2. Record regressions and tie to section/asset ownership.
3. Fix highest impact first: LCP -> CLS -> INP.
4. Re-test with realistic network/CPU throttling.
