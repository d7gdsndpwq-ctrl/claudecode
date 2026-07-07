# DQ Rule Review Checklist

Run before a new Ataccama rule goes live, and periodically (e.g. every two
quarters) on the existing rule set. See `skills/ataccama-dq-rule-design.md`
for the reasoning.

## Business impact
- [ ] The rule is tied to a named, specific business impact if it fails
      (a regulatory submission, a downstream reconciliation break, a
      customer-facing error) — not a generic "data quality" justification.
- [ ] The attribute the rule covers is confirmed business-critical (on
      the short list, not added because it was easy to reach in the
      schema).

## Dimension correctness
- [ ] The rule is mapped to the correct DQ dimension — completeness,
      validity, consistency, timeliness, or uniqueness — and the mapping
      is written down, not implicit.
- [ ] The rule actually tests that dimension (e.g. a "validity" rule
      checks against the governed code set, it doesn't just check
      non-null, which would really be a completeness rule mislabeled).

## Thresholds
- [ ] Threshold was set from baseline profiling (stated period, e.g. 90
      days of history), not gut feel.
- [ ] The rationale for the threshold value is written next to the rule
      (e.g. "0.6pp above measured baseline") — a future reviewer shouldn't
      have to re-derive it.
- [ ] Threshold is periodically re-validated against current baseline —
      a threshold set two years ago on old volumes may no longer be
      meaningful.

## Remediation
- [ ] Rule has a named remediation owner (individual or specific role),
      not a general DQ inbox.
- [ ] The action on breach is defined (quarantine, ticket, block publish,
      escalation) — not just "an alert fires."
- [ ] Remediation owner has confirmed they can actually action the breach
      type (e.g. an MDM steward for a merge/dedupe issue, not a generic
      data quality analyst).

## Avoid rule sprawl
- [ ] Rule has had at least one breach in the review window, OR is a
      new rule still within its bake-in period.
- [ ] Rules with zero acted-on breaches over the defined review window are
      flagged as retirement candidates and taken to the governance forum
      (`skills/running-governance-forums.md`), not left running silently.
- [ ] No two rules on the same attribute test the same dimension in
      overlapping ways (consolidate duplicates).

## Sign-off
- [ ] All items checked, or an explicit named owner and date exists for
      any gap — do not go live with an unresolved threshold or
      remediation owner.
