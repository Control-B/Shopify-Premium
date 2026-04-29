# 10/10 Shopify Theme Build Prompt

Use this prompt verbatim when delegating implementation:

```text
Build a production-grade Shopify Online Store 2.0 premium theme using Shopify Skeleton Theme as the ONLY foundation (no Dawn patterns, structure, or layout conventions).

GOAL METRICS
- Lighthouse Performance: 90-95+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+
- WCAG 2.2 AA compliance
- Mobile-first UX quality suitable for Theme Store review

POSITIONING
Create a luxury conversion-focused commerce theme for fashion, swimwear, beauty, and lifestyle brands. It must feel meaningfully differentiated from default Dawn customization outcomes.

HARD REQUIREMENTS
1) Architecture
- OS 2.0 JSON templates for home, collection, product, cart, search, 404, article, blog, page variants (about, faq, lookbook, campaign, contact, policy).
- Modular sections with reusable snippets and blocks.
- App blocks supported in:
  - main product
  - featured product
  - cart drawer
  - homepage AI placement sections
- No hardcoded merchant content.

2) Merchant Flexibility
- Every section includes grouped settings in this order:
  - Content
  - Typography
  - Layout
  - Colors
  - Spacing
  - Advanced
- Non-technical labels and safe defaults.
- Multiple layout variants for key sections.

3) Premium UX
- Strong collection filtering/sorting + filter chip UX.
- PDP trust, fit/size, shipping confidence, storytelling modules.
- Cart drawer with cross-sell zone, free-shipping progress, urgency messaging.
- Predictive search UX with richer result cards.

4) Design System
- Editorial-luxury aesthetic.
- Serif + modern sans pairing.
- Spacious layout rhythm.
- Soft neutral palette controls with charcoal default text.
- Elegant micro-interactions in vanilla JS only.

5) Performance Engineering
- Minimal JS, code-split by section.
- Responsive images (srcset/sizes), lazy loading, CLS-safe media dimensions.
- No render-blocking non-critical assets.
- Critical CSS strategy per template.
- Optimize LCP, INP, CLS.

6) Accessibility
- Keyboard navigability for all key flows.
- Visible focus states and skip links.
- Semantic HTML landmarks/headings.
- ARIA where required.
- 4.5:1 contrast minimum.
- Reduced motion support.

7) Global Commerce
- Shopify Markets ready.
- Multi-currency and multilingual friendly.
- RTL-safe spacing/alignment patterns where possible.

8) AI-ready Differentiation
- Optional AI concierge/video presenter/guided shopping embed zones.
- Theme remains fully functional without AI apps.

9) Required Section Inventory (30+)
- cinematic-hero
- split-value-hero
- trust-proof-strip
- feature-grid-conversion
- comparison-table
- testimonials-story
- faq-accordion
- ugc-gallery
- shop-the-look-hotspots
- lookbook-editorial
- product-bundles
- sticky-atc-bar
- product-upsell-blocks
- free-shipping-progress
- cart-urgency-banner
- main-product
- featured-product
- cart-drawer
- ai-concierge-zone
- guided-shopping-assistant
- conversion-assistant-callouts
- video-presenter-zone
- campaign-hero
- image-hotspot-story
- ingredients-material-tabs
- shipping-trust-content
- press-mentions
- before-after-gallery
- countdown-offer-banner
- editorial-marquee
- brand-values-grid
- store-locator-cta

10) Deliverables
- Theme architecture and file map
- Section system and schema strategy
- Demo luxury swimwear storefront configuration
- Lighthouse optimization checklist
- Theme Store approval checklist mapped to review criteria

QUALITY GATE
If a feature could be reproduced by simple Dawn setting tweaks, redesign it for stronger differentiation and conversion impact.
```
