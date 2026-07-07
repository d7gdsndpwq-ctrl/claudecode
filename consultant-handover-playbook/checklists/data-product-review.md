# Data Product Review Checklist

Run before certifying, or re-certifying, any data product. See
`skills/data-product-design-judgment.md` for the reasoning behind each item.

## Grain
- [ ] The product publishes at a single, explicitly documented grain
      (e.g. facility-level, not "facility and customer roll-up").
- [ ] Any requested second grain has been pushed back as a consumer-side
      concern (a view, a downstream aggregation) rather than absorbed into
      this product.
- [ ] Primary key / natural key at that grain is documented and enforced
      (no silent duplicates at the stated grain).

## Ownership
- [ ] Owner is a named individual with a role title, not a team alias or
      distribution list.
- [ ] The owner can state, in one sentence, what they're attesting to
      (see `skills/attestation-first-governance.md`).
- [ ] Attestation has a recurring cadence (e.g. quarterly) with a dated
      record of the last confirmation, not a one-time sign-off at launch.
- [ ] A backup/delegate owner is named for continuity if the primary
      leaves or rotates.

## Reference data — codes only
- [ ] Every categorical attribute (status, type, code fields) uses a
      governed code set, not free text.
- [ ] Each code set is version-pinned to a specific edition/release (see
      `checklists/collibra-hygiene.md`).
- [ ] No known "shadow" values exist outside the governed set (spot-check
      distinct values against the code set list).

## Consumption patterns
- [ ] Known consumers are listed by name/team, not just "various."
- [ ] Access/request path is documented (how a new consumer onboards).
- [ ] At least one consumption pattern the product explicitly does NOT
      support is documented (the "won't do" list) to pre-empt scope creep.
- [ ] Breaking-change process for consumers is defined (notice period,
      versioning approach).

## Stability / change cadence
- [ ] Expected change cadence is stated (e.g. "schema stable, reference
      data may update monthly").
- [ ] Freshness/latency contract is documented and matches actual
      pipeline behavior (spot-check, don't just trust the doc).
- [ ] Last three schema or contract changes were communicated to listed
      consumers before they landed, not after.

## Sign-off
- [ ] All items above checked or has a named remediation owner and date
      for the gap — do not certify with an unresolved "N/A" on ownership
      or reference data items.
