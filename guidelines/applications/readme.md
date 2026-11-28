# Shared README conventions

## Confirmed decisions

- Keep the product's name, including its HL prefix where chosen.
- Explain what the product does and how to use it.
- Omit explanations of what HL stands for and HL-series promotional paragraphs.
- Link the author normally when useful; authorship does not require a brand manifesto.

## Initial defaults

These are editable starting rules for new products, not claims that the user approved a fixed layout for every repository.

- Start with the product name, then a short concrete purpose statement.
- Show only useful, accurate badges. Prefer CI and license when they exist.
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
