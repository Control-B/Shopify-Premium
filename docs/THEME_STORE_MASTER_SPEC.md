# Theme Store Master Spec (10/10 Target)

## 1) Architecture Standards

- OS 2.0 JSON templates across all pages.
- Section-first composition, blocks where reusable, snippets for atomic UI.
- No hardcoded merchant content in Liquid.
- Every section has grouped settings:
  - Typography
  - Layout
  - Colors
  - Spacing
  - Content
- App blocks (`@app`) supported in:
  - `main-product`
  - `featured-product`
  - `cart-drawer`
  - homepage AI placement zone section

## 2) Premium UX Baseline

- Collection:
  - sticky filter/sort bar
  - filter chips with clear-all
  - product quick add where appropriate
- Product detail:
  - rich media (image, video, model)
  - sticky add to cart on mobile
  - size/fit and shipping trust modules
  - editorial storytelling zone between media and recommendations
- Cart drawer:
  - free shipping progress
  - cart upsell/cross-sell
  - urgency messaging toggle
- Search:
  - predictive search with image, price, and collection context

## 3) Visual Language Rules

- Serif + modern sans type system.
- Generous whitespace with configurable spacing scale.
- Soft neutral palette defaults with configurable contrast-safe options.
- Charcoal text token (default body).
- Micro-interactions:
  - opacity and transform only
  - reduced motion support

## 4) Performance Requirements

- Target metrics:
  - Performance 90-95+
  - Accessibility 95+
  - Best Practices 90+
  - SEO 90+
- Technical strategy:
  - critical above-the-fold CSS
  - defer non-critical JS
  - responsive media with `srcset`/`sizes`
  - lazy loading except LCP candidate
  - minimal third-party scripts
  - section-level conditional asset loading

## 5) Accessibility + WCAG 2.2 AA

- Full keyboard flow with visible focus ring.
- Semantic heading hierarchy and landmarks.
- 4.5:1 minimum text contrast.
- Skip link + accessible nav, drawers, modals.
- Correct button/link semantics and form labeling.
- `prefers-reduced-motion` support.

## 6) Global Commerce Readiness

- Localization-ready strings in locale files.
- Shopify Markets compatible price and currency display.
- RTL-safe spacing and alignment conventions.
- Language-safe microcopy and no hardcoded region assumptions.

## 7) Required Templates

- Home
- Product
- Collection
- Cart
- Search
- About/Brand Story
- Editorial/Journal
- Contact
- FAQ
- Lookbook Landing
- Campaign Landing
- 404
- Policy pages

## 8) Section Inventory (30+)

1. cinematic-hero  
2. split-value-hero  
3. trust-proof-strip  
4. feature-grid-conversion  
5. comparison-table  
6. testimonials-story  
7. faq-accordion  
8. ugc-gallery  
9. shop-the-look-hotspots  
10. lookbook-editorial  
11. product-bundles  
12. sticky-atc-bar  
13. product-upsell-blocks  
14. free-shipping-progress  
15. cart-urgency-banner  
16. main-product (rich commerce)  
17. featured-product  
18. cart-drawer  
19. ai-concierge-zone  
20. guided-shopping-assistant  
21. conversion-assistant-callouts  
22. video-presenter-zone  
23. campaign-hero  
24. image-hotspot-story  
25. ingredients-material-tabs  
26. shipping-trust-content  
27. press-mentions  
28. before-after-gallery  
29. countdown-offer-banner  
30. editorial-marquee  
31. brand-values-grid  
32. store-locator-cta  

## 9) Distinctive Innovation Requirements

- Design and interaction patterns must not feel Dawn-configurable.
- Unique:
  - split-editorial narratives
  - AI-ready placement system
  - lookbook to cart bridge via hotspot quick add
  - luxury motion language with strict reduced-motion fallback

## 10) Merchant Flexibility Minimum

- Section layout variants (at least 2 each on key hero/feature sections).
- Color and typography overrides per section.
- Spacing controls with safe min/max ranges.
- Toggles for trust content, urgency messaging, and mobile sticky behavior.
