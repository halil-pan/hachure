---
name: hachure
description: Maintain Hachure brand guidelines for HL products, including README conventions, website design tokens, and selected cross-product documentation updates. Use when defining HL brand rules, applying them to a new product, or migrating shared copy across registered products.
---

# Hachure

Hachure is a personal, cross-product brand guidelines skill. Keep its source independent of any single product repository. Resolve all paths from this SKILL.md directory, not the active project's working directory.

The maintained source is [halil-pan/hachure](https://github.com/halil-pan/hachure). For shared rule changes, work in its editable Git checkout (which may be this directory or the target of its symlink), rather than maintaining divergent installed copies. Ordinary product work can use the installed snapshot. See [README.md](README.md#持续维护规则链接同一份源码) when installing a shared source; local checkout mappings stay outside version control.

Read [references/brand.json](references/brand.json) first. It separates confirmed user decisions, provisional defaults and pending visual choices. Pending fonts or colors are not defaults to invent or silently apply.

## Maintain the rules

Record explicit user decisions in brand.json and update the relevant reference. Preserve the distinction between an approved choice and a proposal. When shared rules change, increment brandVersion and record a short change in decisions. Record known project exceptions rather than forcing different products into identical content.

The user has confirmed that product names may reuse HL. Public READMEs should explain the product; they should not explain HL's initials or advertise an HL series. A private brand-maintenance reference can document identity without putting that explanation into every product.

The font families and brand colors are currently pending by user choice. Ask about them only when a requested task depends on a concrete visual choice. Their pending state does not block naming, README work or registering products.

## Apply to a product

- For README work, read [references/readme.md](references/readme.md). Use [assets/README.template.md](assets/README.template.md) as an adaptable starting point, not a requirement to duplicate every section.
- For a website, read [references/website.md](references/website.md). Reuse confirmed tokens and inspect the existing implementation. Preserve current font and color choices while shared values remain pending. Never invent a product website or treat documentation edits as website validation.
- Register selected products in [references/products.json](references/products.json). Store machine-specific checkout paths in local-products.json beside this SKILL.md; that file is local and excluded from shareable exports. Add only products the user selected. Do not crawl or rewrite every GitHub repository owned by the user.

Keep product-specific functionality, installation commands, license, supported environments and verification evidence accurate. The shared profile governs presentation, not those product facts.

## Batch update README copy

Updating this skill does not itself modify product repositories. After the user requests an application or migration, select the registered projects and describe the intended shared change.

Read [references/batch-updates.md](references/batch-updates.md). The bundled Node.js helper supports exact text replacement and named Markdown blocks in registered README files. It does not update websites, commit or push.

```sh
node <skill-directory>/scripts/brand-sync.mjs plan \
  --recipe /absolute/path/to/recipe.json \
  --project hl-converge --out /absolute/path/to/plan.json
node <skill-directory>/scripts/brand-sync.mjs apply /absolute/path/to/plan.json
```

Inspect the concrete before/after content in the plan. If the user already authorized the selected edits, apply within that scope without another approval loop. A request for a preview stops at the plan. Commit or push only when separately authorized in the active task.

For website or structural changes the helper does not support, edit the selected project through its normal workflow. Use its registered surfaces, preserve unrelated work and validate the actual result.

Report the profile version, selected products, files changed, validation and any skipped or pending decisions. A font or color remains pending until the user decides it, even when other migration work is complete.
