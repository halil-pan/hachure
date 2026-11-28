# Applying shared changes across products

## Scope and source of truth

Update the shared rule first, record the approved decision and bump brandVersion when the rule changes. Then apply that rule to explicitly selected registered products. Adding a decision never launches a background migration.

Use products.json for public product identities and registered README paths. Use the private local-products.json at the skill root for local checkouts:

```json
{"hl-converge":"/absolute/path/to/checkout"}
```

`plan --roots FILE` can use another mapping for the current run. No local path mapping belongs in a public export of this skill.

## Recipe

The helper requires Node.js 20+ and Git. It accepts a JSON recipe with schemaVersion 1 and changes. Supported operations:

```json
{
  "schemaVersion": 1,
  "changes": [
    {
      "op": "replace",
      "find": "Exact existing paragraph",
      "replace": "New shared paragraph",
      "expectedMatches": 1
    },
    {
      "op": "upsert-block",
      "id": "feedback",
      "content": "## Feedback\n\nReport issues at {{repository}}/issues."
    }
  ]
}
```

Without file, each change targets the product's registered README files. An explicit file must also be registered for that product and be a relative .md path. Website files, configuration, licenses and arbitrary repository files are outside this helper's scope.

Allowed substitutions in recipe text are `{{productName}}`, `{{repository}}` and `{{githubOwner}}`. They come from the selected product and the shared profile; no code is evaluated.

Exact replacements require the stated occurrence count. If the old text is absent but the complete nonempty replacement already exists, that change is reported unchanged. A block operation updates exactly one valid marker pair or appends a new block. Duplicate or incomplete marker pairs are blockers.

## Plan, apply, review

The commands below run from the installed skill directory, which contains SKILL.md. When working in the full Hachure checkout, use the prefix `skills/hachure/` for the script and bundled recipe paths. Shared guideline and token changes are authored in the repository-root sources and regenerated before planning.

```sh
node scripts/brand-sync.mjs plan --recipe /path/change.json \
  --project hl-converge --out /path/plan.json
node scripts/brand-sync.mjs apply /path/plan.json
```

Use repeated `--project ID` for selected products. `--all` is an explicit request to include the current registry. No selection means no operation.

Planning reads the files and saves before/after content, hashes, repository identity and the current branch/commit. It does not modify a README. Review those concrete changes; a preview request stops here. A clear request to make the selected edits already authorizes applying that scope without another confirmation.

Applying checks that the shared policy, registered products, Git identity and target files still match the plan. It preflights the entire batch before writing, locks participating repositories for this helper, and uses atomic file replacement. A stale target blocks the batch before changes begin. Reapplying an unchanged completed plan is a no-op.

The lock does not control other editors or Git clients. Keep other writers away from the selected README files during application. If a write fails mid-batch, rollback restores only files that still contain this helper's own output; concurrent external changes are preserved and reported for manual review.

The helper never commits, pushes, publishes a site, changes a branch or removes a repository. Keep per-product Git changes visible for review. Commit and push when the active user instruction authorizes them.

Report the policy version, changed/unchanged/skipped products, files, checks and outstanding exceptions. Do not label a website migrated when only its README changed.
