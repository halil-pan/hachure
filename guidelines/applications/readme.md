# Shared README conventions

## Confirmed decisions

- Keep the product's name, including its HL prefix where chosen.
- Explain what the product does and how to use it.
- Omit explanations of what HL stands for and HL-series promotional paragraphs.
- Link the author normally when useful; authorship does not require a brand manifesto.
- Add [Halio badges](https://github.com/halil-pan/halio-badges) to every public project README, including public translations. Use the approved **Wave / 潮线** style with a text-only signature and automatic GitHub light/dark themes.

## Required Halio badges

Place one concise badge row below the product title or short introduction. Keep `HL / open source` as the signature unless the user has selected different wording. Keep the ocean-blue capsule shape and the two supplied themes; the personal logo remains pending, so the signature is text-only.

Choose the remaining badges from real project facts:

- Include CI status when the repository has a suitable workflow. Use its actual filename, top-level workflow name and monitored branch. Keep status updates connected to the latest run rather than a hard-coded passing value.
- Include npm version when the project publishes an npm package. A private `package.json` or a font distributed through GitHub Releases does not establish an npm package. Omit npm when it does not apply.
- Show the repository's actual license and link to its license file. Preserve font-specific licenses such as OFL; do not replace them with MIT to match another project.
- Use static Halio exports for signature and license-only rows when there is no CI or npm source. A static badge row does not require a new pipeline or a runtime in the product.

Generate SVGs with Halio's maintained renderer. An installed `halio-badges` Skill can collect project information and invoke it; otherwise use the [manual generator or online editor](https://github.com/halil-pan/halio-badges#手动使用). For a static subset, retain the selected Halio SVGs and their generated markup; record the source and selected badge IDs so a later update can reproduce the row. Keep images in the product's own repository.

Use Halio's GitHub theme markup, including `#gh-light-mode-only` and `#gh-dark-mode-only`. Verify that only the matching theme appears and that all image URLs load after publishing. On another Markdown platform, Halio's `picture` option follows the browser/system preference instead.

Use a managed `hl-brand:block:halio-badges` block for updates. Remove replaced CI or license badges so the same information is not repeated. Keep the row small and preserve the product introduction, installation commands, license wording and validation claims.

The Halio palette also defines Hachure's shared light/dark theme. Use Hampe Sans for headings and body, and Hampe Mono for code where the format supports font selection. For web layouts, use the confirmed type styles, logo rules and component dimensions. [Colors](../colors.md) · [Typography](../typography.md) · [Logo](../logo.md) · [Layout](../layout.md)

## Initial defaults

These are editable starting rules for new products, not claims that the user approved a fixed layout for every repository.

- Start with the product name, then a short concrete purpose statement.
- Keep the required Halio row useful and accurate; add only applicable data badges.
- Make the main installation path easy to copy. Distinguish CLI, Skill and optional alternatives.
- Follow with a minimal quick start, required configuration and material limitations.
- Add development, contribution and license sections when useful for the product.
- State what is implemented, tested or still unverified without mixing those states.
- Use consistent terminology and command names across languages. Preserve supported install commands and project-specific warnings that affect use.
- Adapt section depth to the product. Do not add empty headings or repeat the introduction at the end.
- Do not require a decorative banner, a shared slogan or a visible series paragraph.

GitHub README typography is controlled mainly by the renderer. A website font choice does not mean a README can force the same font. Shared README design is chiefly hierarchy, spacing, diagrams, badge choices and image assets.

## Shared content blocks

For an explicitly requested shared paragraph, optional hidden Markdown markers can identify the managed region:

```md
<!-- hl-brand:block:feedback -->
## Feedback

Use this product's issue tracker for questions and bugs.
<!-- /hl-brand:block:feedback -->
```

The `hl-brand:block` marker namespace is retained for compatibility with existing managed README content after the Hachure rename.

Only the content between the markers is shared. Keep installation, product claims, test results, author attribution and license project-specific unless the user explicitly requests changing them.

The helper's exact replacement mode is suitable for existing text without markers. Missing or ambiguous matches should be reviewed rather than guessed.
