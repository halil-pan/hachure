---
name: hachure
description: Maintain Hachure brand guidelines for HL products, including visual choices, README conventions, website design tokens, and selected cross-product documentation updates. Use when defining brand rules, applying them to a product, or updating shared copy across registered products.
---

# Hachure

This is an independently installable skill from [halil-pan/hachure](https://github.com/halil-pan/hachure). Resolve runtime files relative to this SKILL.md directory, regardless of the active project's working directory.

Read [references/brand.json](references/brand.json) and [references/guidelines/overview.md](references/guidelines/overview.md) first. The profile distinguishes confirmed decisions, provisional defaults and pending visual choices. Color, typography and layout values live in the bundled [references/tokens](references/tokens/README.md). Empty `values` and `pending` status mean that no approved values exist.

The profile's `visual.*.source` paths name repository-root sources. This installed bundle carries token snapshots in `references/tokens/`; full visual assets remain in the maintained repository.

## Maintain shared rules

Use the maintained Git checkout for shared changes. The authoritative sources are its root `brand.json`, `guidelines/` and `tokens/`; the copies in this skill's references are generated. In that checkout, follow `docs/contributing.md`. Regenerate token exports with `npm run build:tokens` when token values change, then run `npm run build:skill` and `npm run check`. An installed snapshot supports applying its bundled version; obtain the editable source to change shared rules.

Record explicit user decisions and relevant product exceptions. Increment `brandVersion` when shared rules change; packaging-only changes keep that rules version. Preserve `pending` choices until the user confirms them. An existing personal font or an exploratory name is not automatically an approved brand font.

## Apply to a product

- For README work, read [references/guidelines/applications/readme.md](references/guidelines/applications/readme.md). Use [assets/README.template.md](assets/README.template.md) as an adaptable starting point.
- Public project READMEs require the approved, logo-free Halio Wave badges and automatic GitHub themes. Use an available `halio-badges` Skill or the maintained generator linked in the README guideline. Select CI, npm and license badges from the actual project; use static exports when only signature and license apply.
- For a website, read [references/guidelines/applications/website.md](references/guidelines/applications/website.md). Reuse approved values and retain the product's current choices where the shared profile is pending. Verify the actual website when editing it.
- Resolve confirmed colors through the `themes` map in the color token file. A confirmed base palette may still have `pendingRoles`; preserve product values for those unresolved roles.
- For visual choices, consult the relevant page in [references/guidelines](references/guidelines/overview.md) and its token file. A placeholder states missing work; it does not define a usable visual rule.
- Register only selected products in [references/products.json](references/products.json). Store machine-specific checkout paths in `local-products.json` beside this file, or use an external `--roots` mapping. Keep that data local.

Keep product functionality, installation commands, licensing, supported environments and verification claims accurate. The shared profile governs presentation, not those product facts.

## Batch update README copy

Read [references/batch-updates.md](references/batch-updates.md). The bundled helper supports exact replacement and managed Markdown blocks in registered README files:

```sh
node <skill-directory>/scripts/brand-sync.mjs plan \
  --recipe <skill-directory>/assets/add-feedback.example.json \
  --project hl-converge --out /absolute/path/to/plan.json
node <skill-directory>/scripts/brand-sync.mjs apply /absolute/path/to/plan.json
```

Inspect the before/after content. Apply within the user's authorized scope; a preview request stops at the plan. Commit or push only when the active task authorizes it. Updating the skill itself never starts a product migration.

For website or structural edits beyond this helper, use the selected project's normal workflow, preserve unrelated work and validate the actual result. Report the profile version, selected products, files changed, checks and outstanding decisions.
