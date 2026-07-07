# Collibra Hygiene Checklist

Run quarterly on any domain you own, and before any certification review.
See `skills/metadata-as-product.md` and `skills/attestation-first-governance.md`
for the reasoning.

## Lineage
- [ ] Every physical asset (table/column) has lineage linked to its
      producing job/pipeline, not just a manually asserted "source system"
      tag.
- [ ] Lineage links to the actual code set / reference data asset used in
      transformation, not just the source table — a join to an unlinked
      code set is a hidden dependency.
- [ ] Lineage is validated against the real pipeline at least once a
      quarter (automated scan preferred; manual spot-check if not
      available) — stale lineage is worse than no lineage because it's
      trusted.

## Glossary linkage
- [ ] Every physical column of business significance is linked to a
      business term in the glossary — no orphan columns with no term.
- [ ] Every business term has a business definition a non-technical reader
      can act on (apply the one-sentence test from
      `skills/metadata-as-product.md`).
- [ ] No duplicate/near-duplicate terms exist for the same concept across
      domains (spot-check for domains inventing their own version of
      "Customer," "Party," etc.).
- [ ] Term ownership is attestable (named individual, not a team).

## Version pinning for reference data
- [ ] Every code set sourced from an external standard (ISO 3166 country
      codes, ANZSCO occupation codes, currency codes, etc.) has its
      specific edition/version recorded as an asset attribute — not just
      "ISO 3166," but "ISO 3166-1:2020."
- [ ] A documented process exists for adopting a new edition (who
      approves, how consumers are notified, how the old version is
      deprecated) — not an ad hoc overwrite.
- [ ] Consumers are pinned to a version explicitly, or documented as
      "always latest" with the risk accepted in writing.
- [ ] Last version change (if any) has a dated changelog entry on the
      asset.

## General hygiene
- [ ] No assets in "Draft" or "Under Review" status older than 90 days
      with no activity — either progress them or archive them.
- [ ] Search for the top 5 business terms used in your last forum pack and
      confirm they resolve to a single, current, correctly-linked entry.
