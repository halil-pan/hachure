# Shared website design

## Current decision state

The base light/dark palette is confirmed in `brand.json`, using the Halio ocean-blue colors. Resolve colors through the semantic roles under `themes` in `tokens/colors.json`. The heading and body use Hampe Sans, and monospace text uses Hampe Mono. Append each role's fallback list from `tokens/typography.json`. Retain each product's values for pending interaction colors, type scale and layout.

The color guideline defines button/text, background/text and subtle-container pairings. In particular, the dark theme uses dark text on the light-blue primary fill. The family and fallback decisions do not approve specimen sizes, and Halio badge geometry is not the default website component geometry. Apply shared choices only to products selected for the task.

Use Kubai Line outline icons for common interface actions. Select the icons the product needs and let inline SVGs follow the control color through `currentColor`. The icon guideline covers custom shapes, source records and distribution. [Icon usage and customization](../imagery.md)

For appearances of Hachure, use the Cutlines wordmark or mark suited to the available space and background. Read the size and clear space values in `tokens/logo.json`. Choose the wide or compact Workbench illustration to suit its container. [Logo guideline](../logo.md) · [Illustration guideline](../imagery.md#品牌插画)

## When a product has a website

1. Confirm its real website repository and entry point with the user or existing project source.
2. Register that surface in products.json. A product without a site keeps website null.
3. Inspect the site's current typography, tokens, components and theme handling.
4. Map approved shared values to its existing design system. Use semantic roles such as brand color, body font and monospace font rather than scattering literal values.
5. While a role remains pending, retain the site's current value or present a clearly labeled proposal when visual design is requested.
6. Check the actual desktop and mobile layout, light/dark modes where supported, font fallbacks and text contrast after applying approved changes.

## Candidate shared elements

These are design topics to settle when a real site is created, not finalized specifications:

- Product-name treatment and optional HL mark.
- Type hierarchy for body text, headings and code.
- Brand and neutral color roles in light and dark themes.
- Buttons, links, focus states and common navigation patterns.
- A restrained author/source link area without a mandatory series manifesto.

Keep framework choices, page structure and product-specific illustrations independent unless the user asks for a common implementation. Before selecting third-party fonts, icons or assets, verify availability and permitted use from their owning sources.

The README batch helper intentionally does not modify website code. Use the product's ordinary development workflow for those changes; record shared decisions here once confirmed.
