# Shared website design

## Current decision state

Brand colors and font families are pending in `brand.json`; their values are maintained in `tokens/colors.json` and `tokens/typography.json` at the repository root. No canonical logo asset is available. Do not promote an example color, system fallback or temporary design experiment to an approved brand choice.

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
