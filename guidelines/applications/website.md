# Shared website design

## Current decision state

Use the confirmed semantic colors for the light and dark themes, including hover, active, focus, disabled and feedback roles. Dark primary buttons use dark text on a light-blue fill. Apply the Hampe type scale and fallbacks, then use the shared spacing, radii, target sizes and focus dimensions. Apply the shared rules to products selected for the task. [Colors](../colors.md) · [Typography](../typography.md) · [Layout](../layout.md)

Import the generated CSS or map the DTCG light and dark files into the product's design system. Match semantic roles as well as values. Choose breakpoints from the product's content. [Token exports](../../tokens/README.md#设计工具与网页)

Use Kubai Line outline icons for common interface actions. Select the icons the product needs and let inline SVGs follow the control color through `currentColor`. The icon guideline covers custom shapes, source records and distribution. [Icon usage and customization](../imagery.md)

For appearances of Hachure, use the Cutlines wordmark or mark suited to the available space and background. Read the size and clear space values in `tokens/logo.json`. Choose the wide or compact Workbench illustration to suit its container. [Logo guideline](../logo.md) · [Illustration guideline](../imagery.md#品牌插画)

## When a product has a website

1. Confirm its real website repository and entry point with the user or existing project source.
2. Register that surface in products.json. A product without a site keeps website null.
3. Inspect the site's current typography, tokens, components and theme handling.
4. Map approved shared values to its existing design system. Use semantic roles such as brand color, body font and monospace font rather than scattering literal values.
5. While a role remains pending, retain the site's current value or present a clearly labeled proposal when visual design is requested.
6. Check the actual desktop and mobile layout, light/dark modes where supported, font fallbacks and text contrast after applying approved changes.

Keep framework choices, page structure and product-specific illustrations independent unless the user asks for a common implementation. Before selecting third-party fonts, icons or assets, verify availability and permitted use from their owning sources.

The README batch helper intentionally does not modify website code. Use the product's ordinary development workflow for those changes; record shared decisions here once confirmed.
